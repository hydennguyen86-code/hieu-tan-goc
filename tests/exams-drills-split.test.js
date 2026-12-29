'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const { COURSE_DRILL_FILES, buildMockExamMeta, buildDrillMeta } = require('../tools/split-exams');
const checkDeploy = require('../tools/check-deploy');

test('B6: js/mock-exams-index.js matches all 70 exams/*.js without drift', () => {
  const expected = buildMockExamMeta();
  assert.equal(expected.length, 70);
  let captured = null;
  const box = { window: { KL: { mockExams: { registerMeta(items) { captured = items; } } } } };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'js/mock-exams-index.js'), 'utf8'), box);
  assert.deepEqual(JSON.parse(JSON.stringify(captured)), JSON.parse(JSON.stringify(expected)), 'mock-exams-index.js drifted');
});

test('B6: js/drills-index.js matches all 296 drills/*.js (833 sets) without drift', () => {
  const expected = buildDrillMeta();
  assert.equal(expected.sets.length, 833);
  let capturedSets = null, capturedFiles = null;
  const box = { window: { KL: { drills: { registerMeta(s, cf) { capturedSets = s; capturedFiles = cf; } } } } };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'js/drills-index.js'), 'utf8'), box);
  assert.deepEqual(JSON.parse(JSON.stringify(capturedSets)), JSON.parse(JSON.stringify(expected.sets)), 'drills-index.js sets drifted');
  assert.deepEqual(JSON.parse(JSON.stringify(capturedFiles)), COURSE_DRILL_FILES);
});

test('B6: check-deploy wanted() lists all 70 exams/*.js and 296 drills/*.js via indexes', () => {
  const indexHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const manifest = fs.readFileSync(path.join(ROOT, 'lessons/manifest.js'), 'utf8');
  const mockExams = fs.readFileSync(path.join(ROOT, 'js/mock-exams.js'), 'utf8');
  const synIndex = fs.readFileSync(path.join(ROOT, 'js/synthesis/index.js'), 'utf8');
  const labsIndex = fs.readFileSync(path.join(ROOT, 'js/labs-index.js'), 'utf8');
  const drillsIndex = fs.readFileSync(path.join(ROOT, 'js/drills-index.js'), 'utf8');

  const w = checkDeploy.wanted(indexHtml, manifest, mockExams, synIndex, labsIndex, drillsIndex);
  assert.equal(w.exams, 70);
  assert.ok(w.files.includes('js/mock-exams-index.js'));
  assert.ok(w.files.includes('js/drills-index.js'));
  const allDrills = Array.from(new Set(Object.values(COURSE_DRILL_FILES).flat()));
  assert.equal(allDrills.length, 296);
  for (const d of allDrills) {
    assert.ok(w.files.includes('drills/' + d + '.js'), 'wanted() must include drills/' + d + '.js');
  }
});
