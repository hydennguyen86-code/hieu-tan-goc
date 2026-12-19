'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const { buildIndexEntry } = require('../tools/split-synthesis');
const checkDeploy = require('../tools/check-deploy');

test('B4: js/synthesis/index.js and per-grade chunks match js/synthesis-content.js 1-to-1 without drift', () => {
  const srcBox = { window: { KL: {} } };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'js/synthesis-content.js'), 'utf8'), srcBox);
  const canonical = srcBox.window.KL.synthesisContent;

  const idxBox = { window: { KL: {} } };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'js/synthesis/index.js'), 'utf8'), idxBox);
  const index = idxBox.window.KL.synthesisIndexData;

  assert.equal(index.length, canonical.length, 'index entry count must match canonical synthesis-content.js');
  const expectedIndex = canonical.map(buildIndexEntry);
  assert.deepEqual(JSON.parse(JSON.stringify(index)), JSON.parse(JSON.stringify(expectedIndex)), 'js/synthesis/index.js drifted from tools/split-synthesis.js output');

  const registered = [];
  const grades = [...new Set(canonical.map(d => d.grade))].sort((a, b) => a - b);
  for (const g of grades) {
    const chunkPath = path.join(ROOT, 'js/synthesis/g' + g + '.js');
    assert.ok(fs.existsSync(chunkPath), 'missing chunk ' + chunkPath);
    const chunkBox = {
      window: {
        KL: {
          registerSynthesis(items) { registered.push(...items); }
        }
      }
    };
    vm.runInNewContext(fs.readFileSync(chunkPath, 'utf8'), chunkBox);
  }
  assert.equal(registered.length, canonical.length, 'sum of grade chunks must match canonical count');
  const byId = new Map(registered.map(d => [d.id, d]));
  for (const d of canonical) {
    assert.deepEqual(JSON.parse(JSON.stringify(byId.get(d.id))), JSON.parse(JSON.stringify(d)), 'chunk content drifted for ' + d.id);
  }

  const srcBytes = fs.statSync(path.join(ROOT, 'js/synthesis-content.js')).size;
  const idxBytes = fs.statSync(path.join(ROOT, 'js/synthesis/index.js')).size;
  assert.ok(idxBytes < srcBytes * 0.15, `index (${idxBytes} B) should be <15% of canonical (${srcBytes} B)`);
});

test('B4: KL.loader.ensureSynthesis loads grade chunk and registers eager synthesis-content.js', async () => {
  const seen = [];
  let registeredCount = 0;
  const win = {
    KL: {
      synthesisIndexData: [
        { id: 's57', grade: 3, course: 'cross' },
        { id: 's73', grade: 7, course: 'cross' }
      ],
      synthesisContent: [],
      registerSynthesis(items) { registeredCount += (items || []).length; }
    },
    location: { search: '' },
    document: {
      head: {
        appendChild(el) {
          seen.push(el.src);
          if (el.src === 'js/synthesis-content.js') {
            win.KL.synthesisContent = [{ id: 's57', grade: 3 }, { id: 's73', grade: 7 }];
          }
          setImmediate(() => el.onload && el.onload());
        }
      },
      createElement() { return {}; }
    }
  };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'js/loader.js'), 'utf8'), { window: win, document: win.document, Promise, setTimeout });
  await win.KL.loader.ensureSynthesis('s73');
  assert.deepEqual(seen, ['js/synthesis/g7.js']);
  await win.KL.loader.ensureSynthesis(3);
  assert.deepEqual(seen, ['js/synthesis/g7.js', 'js/synthesis/g3.js']);
  await win.KL.loader.ensureSynthesis('all');
  assert.deepEqual(seen, ['js/synthesis/g7.js', 'js/synthesis/g3.js', 'js/synthesis-content.js']);
  assert.equal(registeredCount, 2, 'eager synthesis-content.js must trigger registerSynthesis');
});

test('B4: check-deploy wanted() lists g1..g9 + synthesis-content.js for split build and stays legacy-compatible', () => {
  const splitIndex = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const manifest = fs.readFileSync(path.join(ROOT, 'lessons/manifest.js'), 'utf8');
  const mockExams = fs.readFileSync(path.join(ROOT, 'js/mock-exams.js'), 'utf8');
  const synIndex = fs.readFileSync(path.join(ROOT, 'js/synthesis/index.js'), 'utf8');

  const w = checkDeploy.wanted(splitIndex, manifest, mockExams, synIndex);
  assert.ok(w.files.includes('js/synthesis/index.js'));
  assert.ok(w.files.includes('js/synthesis-content.js'), 'must include eager fallback synthesis-content.js');
  for (let g = 1; g <= 9; g++) {
    assert.ok(w.files.includes('js/synthesis/g' + g + '.js'), 'must include js/synthesis/g' + g + '.js');
  }

  const legacyIndex = splitIndex.replace('js/synthesis/index.js', 'js/synthesis-content.js');
  const wLegacy = checkDeploy.wanted(legacyIndex, manifest, mockExams);
  assert.ok(wLegacy.files.includes('js/synthesis-content.js'));
  assert.ok(!wLegacy.files.includes('js/synthesis/g7.js'), 'legacy build must not require g7.js');
});

test('B4: check-deploy check() fails when g7.js is missing or serves wrong bytes', async () => {
  let mode = 'missing';
  const server = http.createServer((req, res) => {
    const rel = req.url.replace(/^\/+/, '').split('?')[0];
    if (rel === 'js/synthesis/g7.js') {
      if (mode === 'missing') { res.writeHead(404); res.end('not found'); return; }
      if (mode === 'stale') { res.writeHead(200); res.end('// stale g7 chunk'); return; }
    }
    const full = path.join(ROOT, rel);
    if (!fs.existsSync(full) || fs.statSync(full).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200);
    res.end(fs.readFileSync(full));
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const base = 'http://127.0.0.1:' + server.address().port;
  try {
    const rMissing = await checkDeploy.check(base, { commit: 'HEAD' });
    assert.equal(rMissing.ok, false);
    assert.ok(rMissing.missing.some(m => m.startsWith('js/synthesis/g7.js')), 'missing g7.js must be reported');

    mode = 'stale';
    const rStale = await checkDeploy.check(base, { commit: 'HEAD' });
    assert.equal(rStale.ok, false);
    assert.ok(rStale.differ.includes('js/synthesis/g7.js'), 'stale g7.js must be reported in differ');
  } finally {
    server.close();
  }
});
