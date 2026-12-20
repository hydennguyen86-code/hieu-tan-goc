'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const { buildLessonMeta } = require('../tools/build-lesson-meta');
const checkDeploy = require('../tools/check-deploy');

test('B7a/D1: lessons/meta.js covers every lesson in lessons/manifest.js without drift (catches forgotten metadata when new lessons are added)', () => {
  const expected = buildLessonMeta();
  const expectedIds = Object.keys(expected).sort();

  const box = { window: { KL: {} } };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'lessons/meta.js'), 'utf8'), box);
  const actual = box.window.KL.lessonMeta;
  const actualIds = Object.keys(actual || {}).sort();

  const missing = expectedIds.filter(id => !actual || !actual[id]);
  const extra = actualIds.filter(id => !expected[id]);
  assert.deepEqual(missing, [], 'New lesson(s) in manifest missing from lessons/meta.js — run `node tools/build-lesson-meta.js`: ' + missing.join(', '));
  assert.deepEqual(extra, [], 'Stale lesson(s) in lessons/meta.js not in manifest — run `node tools/build-lesson-meta.js`: ' + extra.join(', '));
  assert.deepEqual(JSON.parse(JSON.stringify(actual)), JSON.parse(JSON.stringify(expected)), 'lessons/meta.js drifted from lessons/*/lesson.js — run `node tools/build-lesson-meta.js`');
});

test('B7a: index.html loads lessons/meta.js and check-deploy wanted() includes it', () => {
  const indexHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const manifest = fs.readFileSync(path.join(ROOT, 'lessons/manifest.js'), 'utf8');
  const mockExams = fs.readFileSync(path.join(ROOT, 'js/mock-exams.js'), 'utf8');
  assert.ok(indexHtml.includes('lessons/meta.js'));
  const w = checkDeploy.wanted(indexHtml, manifest, mockExams);
  assert.ok(w.files.includes('lessons/meta.js'));
});
