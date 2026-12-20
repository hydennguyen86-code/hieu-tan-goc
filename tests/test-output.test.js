'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const M = require('../tools/test-output');
const REPO_ROOT = path.resolve(__dirname, '..');

function mkTmp(prefix) {
  return fs.mkdtempSync(path.join(os.tmpdir(), prefix));
}

test('default base directory stays outside the git worktree, while SHOTS and --dir override cleanly (CI compatible)', () => {
  const def = M.resolveBaseDir({ env: {} });
  const relToRepo = path.relative(REPO_ROOT, def);
  assert.ok(relToRepo.startsWith('..') || path.isAbsolute(relToRepo), 'default output dir must be outside repo worktree');

  const ciShots = path.join(os.tmpdir(), 'runner-temp-shots');
  assert.equal(M.resolveBaseDir({ env: { SHOTS: ciShots } }), path.resolve(ciShots));
  assert.equal(M.resolveBaseDir({ dir: '/tmp/custom-out', env: { SHOTS: ciShots } }), path.resolve('/tmp/custom-out'));
});

test('cleanRuns defaults to dry-run (list only), respects --keep evidence pin, and quarantines expired temp runs only with apply=true', () => {
  const base = mkTmp('htg-out-test-');
  try {
    const now = new Date('2026-12-19T12:00:00Z');
    const oldDate = new Date('2026-12-01T12:00:00Z');
    const freshDate = new Date('2026-12-18T12:00:00Z');

    const oldTemp = M.createRunDir({ dir: base, label: 'old-temp', now: oldDate });
    const oldKeep = M.createRunDir({ dir: base, label: 'old-evidence', now: oldDate, keep: true });
    const fresh = M.createRunDir({ dir: base, label: 'fresh', now: freshDate });

    const other = path.join(path.dirname(oldTemp.runDir), 'unmanaged');
    fs.mkdirSync(other);
    fs.writeFileSync(path.join(oldTemp.runDir, 'proof.txt'), 'evidence');
    assert.throws(() => M.cleanRuns({ dir: base, days: -1, apply: true }), /Invalid days/);
    // Default clean MUST be dry-run (delete nothing)
    const dry = M.cleanRuns({ dir: base, now });
    assert.equal(dry.dryRun, true);
    assert.equal(dry.candidates.length, 1);
    assert.equal(dry.candidates[0].path, oldTemp.runDir);
    assert.equal(dry.removed.length, 0);
    assert.ok(fs.existsSync(oldTemp.runDir), 'dry-run must never delete files');

    // Explicit apply removes ONLY oldTemp; oldKeep and fresh stay intact
    const applied = M.cleanRuns({ dir: base, now, apply: true });
    assert.equal(applied.dryRun, false);
    assert.equal(applied.removed.length, 1);
    assert.equal(fs.existsSync(oldTemp.runDir), false);
    assert.ok(fs.existsSync(other));
    const dest = applied.removed[0].destination;
    const manifest = JSON.parse(fs.readFileSync(path.join(path.dirname(dest), 'restore.json')));
    assert.equal(M.cleanRuns({ dir: base, now, apply: true }).removed.length, 0);
    fs.renameSync(manifest.destination, manifest.original);
    assert.equal(fs.readFileSync(path.join(oldTemp.runDir, 'proof.txt'), 'utf8'), 'evidence');
    assert.equal(fs.existsSync(oldKeep.runDir), true, 'pinned evidence run must be preserved');
    assert.equal(fs.existsSync(fresh.runDir), true, 'fresh run (<7d) must be preserved');
  } finally {
    fs.rmSync(base, { recursive: true, force: true });
  }
});

test('assertSafeTarget rejects out-of-scope paths and symlinks pointing outside baseDir', () => {
  const base = mkTmp('htg-out-base-');
  const outside = mkTmp('htg-out-outside-');
  try {
    fs.writeFileSync(path.join(outside, 'precious.txt'), 'do not touch', 'utf8');

    // Out-of-scope paths must throw
    assert.throws(() => M.assertSafeTarget(base, outside), /escapes base directory/);
    assert.throws(() => M.assertSafeTarget(base, path.join(base, '..', path.basename(outside))), /escapes base directory/);
    assert.throws(() => M.assertSafeTarget(base, base), /escapes base directory/);
    assert.throws(() => M.assertSafeTarget(base, REPO_ROOT), /escapes base directory/);

    // Symlink at run directory pointing outside must be rejected & skipped by cleanRuns (never deletes target!)
    const dayDir = path.join(base, '2026-12-01');
    fs.mkdirSync(dayDir, { recursive: true });
    const linkRun = path.join(dayDir, '00-00-00-sym-escape');
    fs.symlinkSync(outside, linkRun);

    assert.throws(() => M.assertSafeTarget(base, linkRun), /symlink/i);

    const res = M.cleanRuns({ dir: base, days: 0, apply: true, now: new Date('2026-12-19T12:00:00Z') });
    assert.equal(res.removed.length, 0);
    assert.ok(res.rejected.some(r => r.path === linkRun && r.reason === 'symlink'));
    assert.ok(fs.existsSync(path.join(outside, 'precious.txt')), 'external symlink target must remain untouched');

    // Symlink nested INSIDE a run directory must also block deletion of that run
    const nestedRun = M.createRunDir({ dir: base, label: 'nested-sym', now: new Date('2026-12-01T12:00:00Z') });
    fs.symlinkSync(outside, path.join(nestedRun.runDir, 'escape-link'));
    const res2 = M.cleanRuns({ dir: base, days: 7, apply: true, now: new Date('2026-12-19T12:00:00Z') });
    assert.equal(res2.removed.length, 0);
    assert.ok(res2.rejected.some(r => r.path === nestedRun.runDir && r.reason === 'contains-symlink'));
    assert.ok(fs.existsSync(path.join(outside, 'precious.txt')), 'nested symlink target must remain untouched');
  } finally {
    fs.rmSync(base, { recursive: true, force: true });
    fs.rmSync(outside, { recursive: true, force: true });
  }
});

test('tests/e2e/lib.js shotsDir() writes outside worktree by default and respects SHOTS env var', () => {
  const lib = require('./e2e/lib');
  const orig = process.env.SHOTS;
  try {
    delete process.env.SHOTS;
    const def = lib.shotsDir('unit-check');
    const rel = path.relative(REPO_ROOT, def);
    assert.ok(rel.startsWith('..') || path.isAbsolute(rel), 'default shotsDir must stay outside worktree: ' + def);
    process.env.SHOTS = '/tmp/ci-shots-custom';
    assert.equal(lib.shotsDir('unit-check'), '/tmp/ci-shots-custom');
  } finally {
    if (orig === undefined) delete process.env.SHOTS;
    else process.env.SHOTS = orig;
  }
});
