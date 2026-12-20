'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const { collectLabFiles, buildMetaList } = require('../tools/split-labs');
const checkDeploy = require('../tools/check-deploy');

test('B5: js/labs-index.js matches all js/labs/*.js files 1-to-1 without drift (34 labs, 12 teacher)', () => {
  const files = collectLabFiles();
  assert.equal(files.length, 34);
  const expected = buildMetaList();

  let captured = null;
  const box = {
    window: {
      KL: {
        labs: { registerMeta(items) { captured = items; } }
      }
    }
  };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'js/labs-index.js'), 'utf8'), box);
  assert.ok(Array.isArray(captured));
  assert.equal(captured.length, 34);
  assert.deepEqual(JSON.parse(JSON.stringify(captured)), JSON.parse(JSON.stringify(expected)), 'js/labs-index.js drifted from js/labs/*.js');

  const teachers = captured.filter(x => x.kind === 'teacher');
  assert.equal(teachers.length, 12, 'must preserve all 12 teacher activities');
  const distinctId = captured.filter(x => x.id !== x.lesson);
  assert.equal(distinctId.length, 14, 'must preserve all 14 distinct lab.id !== lab.lesson entries');
});

test('B5: check-deploy wanted() lists all 34 js/labs/*.js via js/labs-index.js and fails on missing lab file', async () => {
  const indexHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const manifest = fs.readFileSync(path.join(ROOT, 'lessons/manifest.js'), 'utf8');
  const mockExams = fs.readFileSync(path.join(ROOT, 'js/mock-exams.js'), 'utf8');
  const synIndex = fs.readFileSync(path.join(ROOT, 'js/synthesis/index.js'), 'utf8');
  const labsIndex = fs.readFileSync(path.join(ROOT, 'js/labs-index.js'), 'utf8');

  const w = checkDeploy.wanted(indexHtml, manifest, mockExams, synIndex, labsIndex);
  assert.ok(w.files.includes('js/labs-index.js'));
  for (const f of collectLabFiles()) {
    assert.ok(w.files.includes('js/labs/' + f), 'wanted() must include js/labs/' + f);
  }

  // Missing tc-m3-measure.js must cause check-deploy check() to fail
  const server = http.createServer((req, res) => {
    const rel = req.url.replace(/^\/+/, '').split('?')[0];
    if (rel === 'js/labs/tc-m3-measure.js') { res.writeHead(404); res.end('missing'); return; }
    const full = path.join(ROOT, rel);
    if (!fs.existsSync(full) || fs.statSync(full).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200);
    res.end(fs.readFileSync(full));
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  try {
    const r = await checkDeploy.check('http://127.0.0.1:' + server.address().port, { commit: 'HEAD' });
    assert.equal(r.ok, false);
    assert.ok(r.missing.some(m => m.startsWith('js/labs/tc-m3-measure.js')));
  } finally {
    server.close();
  }
});
