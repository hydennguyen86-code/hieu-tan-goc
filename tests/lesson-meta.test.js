'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const { buildLessonMeta } = require('../tools/build-lesson-meta');
const checkDeploy = require('../tools/check-deploy');

test('B7a: lessons/meta.js covers all 331 lessons in manifest without drift', () => {
  const expected = buildLessonMeta();
  const ids = Object.keys(expected);
  assert.equal(ids.length, 331);

  const box = { window: { KL: {} } };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'lessons/meta.js'), 'utf8'), box);
  const actual = box.window.KL.lessonMeta;
  assert.deepEqual(JSON.parse(JSON.stringify(actual)), JSON.parse(JSON.stringify(expected)), 'lessons/meta.js drifted from lessons/*/lesson.js');
});

test('B7a: index.html loads lessons/meta.js and check-deploy wanted() includes it', () => {
  const indexHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const manifest = fs.readFileSync(path.join(ROOT, 'lessons/manifest.js'), 'utf8');
  const mockExams = fs.readFileSync(path.join(ROOT, 'js/mock-exams.js'), 'utf8');
  assert.ok(indexHtml.includes('lessons/meta.js'));
  const w = checkDeploy.wanted(indexHtml, manifest, mockExams);
  assert.ok(w.files.includes('lessons/meta.js'));
});
