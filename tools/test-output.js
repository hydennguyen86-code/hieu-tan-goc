#!/usr/bin/env node
'use strict';
/* [AD] Per-run test output manager outside the git worktree.
 * Prevents screenshots/reports from bloating worktrees while preserving:
 *   - explicit path selection (--dir, HTG_TEST_OUT, or CI's SHOTS env var),
 *   - evidence pinning (--keep / KEEP marker),
 *   - dry-run default for cleanup (lists only unless --apply is passed),
 *   - strict out-of-scope path and symlink rejection.
 */
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const REPO_ROOT = path.resolve(__dirname, '..');
const DEFAULT_BASE = path.join(os.tmpdir(), 'htg-test-output');
const META_FILE = 'run-meta.json';
const KEEP_FILE = '.keep';

function sanitizeLabel(label) {
  const clean = String(label || 'run').toLowerCase().replace(/[^a-z0-9_-]+/g, '-').replace(/^-+|-+$/g, '');
  return clean.slice(0, 48) || 'run';
}

/** Resolve output root. Honors explicit dir -> HTG_TEST_OUT -> SHOTS (CI) -> os.tmpdir()/htg-test-output. */
function resolveBaseDir(opts) {
  opts = opts || {};
  const env = opts.env || process.env;
  const chosen = opts.dir || env.HTG_TEST_OUT || env.SHOTS || DEFAULT_BASE;
  return path.resolve(chosen);
}

/** Strict containment guard: rejects traversal outside baseDir and any symlink pointing outside baseDir. */
function assertSafeTarget(baseDir, targetPath) {
  const baseAbs = path.resolve(baseDir);
  if (!fs.existsSync(baseAbs)) {
    throw new Error('Base directory does not exist: ' + baseAbs);
  }
  const baseLstat = fs.lstatSync(baseAbs);
  if (baseLstat.isSymbolicLink() || !baseLstat.isDirectory()) {
    throw new Error('Base directory must be a real directory (not a symlink): ' + baseAbs);
  }
  const baseReal = fs.realpathSync(baseAbs);
  const targetAbs = path.resolve(baseReal, path.relative(baseAbs, path.resolve(targetPath)));
  const rel = path.relative(baseReal, targetAbs);
  if (!rel || rel === '.' || rel.startsWith('..') || path.isAbsolute(rel)) {
    throw new Error('Path escapes base directory: ' + targetPath);
  }
  // Walk each segment from baseReal to targetAbs and reject any symlink
  const parts = rel.split(path.sep);
  let cur = baseReal;
  for (const part of parts) {
    cur = path.join(cur, part);
    if (!fs.existsSync(cur)) break;
    const st = fs.lstatSync(cur);
    if (st.isSymbolicLink()) {
      throw new Error('Refusing symlink inside test output root: ' + cur);
    }
  }
  if (fs.existsSync(targetAbs)) {
    const targetReal = fs.realpathSync(targetAbs);
    const realRel = path.relative(baseReal, targetReal);
    if (!realRel || realRel === '.' || realRel.startsWith('..') || path.isAbsolute(realRel)) {
      throw new Error('Resolved realpath escapes base directory: ' + targetPath);
    }
  }
  return targetAbs;
}

/** Recursively check if a directory tree contains any symlinks; also returns { files, bytes }. */
function inspectTree(dirPath) {
  let files = 0, bytes = 0, hasSymlink = false;
  const stack = [dirPath];
  while (stack.length) {
    const cur = stack.pop();
    const lst = fs.lstatSync(cur);
    if (lst.isSymbolicLink()) { hasSymlink = true; continue; }
    if (lst.isDirectory()) {
      for (const name of fs.readdirSync(cur)) stack.push(path.join(cur, name));
    } else if (lst.isFile()) {
      files++;
      bytes += lst.size;
    }
  }
  return { files, bytes, hasSymlink };
}

function createRunDir(opts) {
  opts = opts || {};
  const baseDir = resolveBaseDir(opts);
  const now = opts.now ? new Date(opts.now) : new Date();
  const day = now.toISOString().slice(0, 10);
  const stamp = now.toISOString().replace(/[:.]/g, '-').slice(11, 19);
  const rand = Math.random().toString(36).slice(2, 6);
  const label = sanitizeLabel(opts.label);
  fs.mkdirSync(baseDir, { recursive: true });
  const dayDir = path.join(baseDir, day);
  fs.mkdirSync(dayDir, { recursive: true });
  const runDir = path.join(dayDir, stamp + '-' + rand + '-' + label);
  assertSafeTarget(baseDir, runDir);
  fs.mkdirSync(runDir, { recursive: true });
  const meta = {
    createdAt: now.toISOString(),
    label,
    keep: Boolean(opts.keep),
    repo: REPO_ROOT
  };
  fs.writeFileSync(path.join(runDir, META_FILE), JSON.stringify(meta, null, 2) + '\n', 'utf8');
  if (opts.keep) fs.writeFileSync(path.join(runDir, KEEP_FILE), 'evidence\n', 'utf8');
  return { baseDir, runDir, meta };
}

function listRuns(opts) {
  opts = opts || {};
  const baseDir = resolveBaseDir(opts);
  const nowMs = (opts.now ? new Date(opts.now) : new Date()).getTime();
  if (!fs.existsSync(baseDir)) return { baseDir, runs: [], skipped: [] };
  const baseLstat = fs.lstatSync(baseDir);
  if (baseLstat.isSymbolicLink() || !baseLstat.isDirectory()) {
    throw new Error('Base directory must be a real directory: ' + baseDir);
  }
  const runs = [], skipped = [];
  for (const dayEntry of fs.readdirSync(baseDir)) {
    if (!/^\d{4}-\d\d-\d\d$/.test(dayEntry)) continue;
    const dayPath = path.join(baseDir, dayEntry);
    const dayStat = fs.lstatSync(dayPath);
    if (dayStat.isSymbolicLink()) { skipped.push({ path: dayPath, reason: 'symlink' }); continue; }
    if (!dayStat.isDirectory()) continue;
    for (const runEntry of fs.readdirSync(dayPath)) {
      const runPath = path.join(dayPath, runEntry);
      const runStat = fs.lstatSync(runPath);
      if (runStat.isSymbolicLink()) { skipped.push({ path: runPath, reason: 'symlink' }); continue; }
      if (!runStat.isDirectory()) continue;
      let meta = null;
      const metaPath = path.join(runPath, META_FILE);
      if (fs.existsSync(metaPath) && !fs.lstatSync(metaPath).isSymbolicLink()) {
        try { meta = JSON.parse(fs.readFileSync(metaPath, 'utf8')); } catch {}
      }
      if (!meta || typeof meta.createdAt !== 'string' || !Number.isFinite(Date.parse(meta.createdAt)) ||
          !meta.createdAt.startsWith(dayEntry + 'T') || typeof meta.keep !== 'boolean' ||
          typeof meta.repo !== 'string' || !meta.label || !runEntry.endsWith('-' + meta.label)) {
        skipped.push({ path: runPath, reason: 'unverified-run' });
        continue;
      }
      const keep = Boolean((meta && meta.keep) || fs.existsSync(path.join(runPath, KEEP_FILE)));
      const createdMs = meta && meta.createdAt ? Date.parse(meta.createdAt) : runStat.mtimeMs;
      const ageDays = (nowMs - createdMs) / 86400000;
      const stats = inspectTree(runPath);
      runs.push({
        path: runPath,
        day: dayEntry,
        name: runEntry,
        keep,
        ageDays,
        files: stats.files,
        bytes: stats.bytes,
        hasSymlink: stats.hasSymlink
      });
    }
  }
  runs.sort((a, b) => a.path.localeCompare(b.path));
  return { baseDir, runs, skipped };
}

/** Cleanup defaults to dry-run (list only). Only quarantines when opts.apply === true. */
function cleanRuns(opts) {
  opts = opts || {};
  const apply = opts.apply === true;
  const maxAgeDays = opts.days === undefined ? 7 : opts.days;
  if (!Number.isFinite(maxAgeDays) || maxAgeDays < 0) throw new Error('Invalid days');
  const { baseDir, runs, skipped } = listRuns(opts);
  const candidates = [];
  const removed = [];
  const rejected = skipped.slice();

  for (const r of runs) {
    if (r.keep) continue;
    if (!Number.isFinite(r.ageDays) || r.ageDays < maxAgeDays) continue;
    if (r.hasSymlink) {
      rejected.push({ path: r.path, reason: 'contains-symlink' });
      continue;
    }
    try {
      const safe = assertSafeTarget(baseDir, r.path);
      candidates.push(r);
      if (apply) {
        const slot = fs.mkdtempSync(path.join(baseDir, '.quarantine-'));
        const destination = path.join(slot, r.name);
        fs.writeFileSync(path.join(slot, 'restore.json'), JSON.stringify({ original: safe, destination }), { flag: 'wx' });
        fs.renameSync(safe, destination);
        removed.push({ ...r, destination });
      }
    } catch (e) {
      rejected.push({ path: r.path, reason: e.message });
    }
  }
  return { baseDir, dryRun: !apply, maxAgeDays, candidates, removed, rejected };
}

function parseCli(argv) {
  const cmd = argv[0] || 'list';
  const opts = { cmd, apply: false, keep: false };
  for (let i = 1; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--apply') opts.apply = true;
    else if (a === '--keep') opts.keep = true;
    else if (a === '--dir' && argv[i + 1]) opts.dir = argv[++i];
    else if (a === '--label' && argv[i + 1]) opts.label = argv[++i];
    else if (a === '--days' && argv[i + 1]) opts.days = Number(argv[++i]);
  }
  return opts;
}

if (require.main === module) {
  const opts = parseCli(process.argv.slice(2));
  if (opts.cmd === 'new') {
    const res = createRunDir(opts);
    console.log(res.runDir);
  } else if (opts.cmd === 'list') {
    const res = listRuns(opts);
    console.log('Base:', res.baseDir, '| Runs:', res.runs.length, '| Skipped:', res.skipped.length);
    for (const r of res.runs) {
      console.log(`  ${r.keep ? '[KEEP]' : '[TEMP]'} ${r.ageDays}d  ${r.bytes}B  ${r.path}`);
    }
  } else if (opts.cmd === 'clean') {
    const res = cleanRuns(opts);
    console.log((res.dryRun ? '[DRY-RUN] ' : '[APPLIED] ') + 'Base:', res.baseDir, '| Eligible:', res.candidates.length, '| Quarantined:', res.removed.length, '| Rejected:', res.rejected.length);
    for (const item of res.removed) console.log('  restore:', item.destination, '->', item.path);
    for (const c of res.candidates) console.log('  -', c.path, `(${c.ageDays}d, ${c.bytes}B)`);
    for (const r of res.rejected) console.log('  ! skipped:', r.path, '—', r.reason);
  } else {
    console.error('Usage: node tools/test-output.js <new|list|clean> [--dir <path>] [--label <name>] [--keep] [--days <n>] [--apply]');
    process.exit(2);
  }
}

module.exports = { DEFAULT_BASE, resolveBaseDir, assertSafeTarget, createRunDir, listRuns, cleanRuns, parseCli };
