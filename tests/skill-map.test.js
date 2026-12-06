/* Shared skill codes (js/skill-map.js + SKILLS in js/today.js): every tag points at a real exam or drill question and a real skill,
 * the start-check clusters exist, and docs/LO-TRINH-TOAN.md (tools/skill-coverage.js) is up to date. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { load, ROOT } = require('./helpers');

function setup() {
  const env = load({ lessons: true, exams: true, now: '2027-01-10T09:00:00' });
  ['drills/toan7-skills.js', 'js/drills.js', 'js/skill-map.js', 'js/today.js'].forEach(env.run);
  return env;
}

test('skill ids are unique, and every tag names a real question and a real skill of the same course', () => {
  const { KL } = setup();
  const T = KL.today, ids = new Set();
  T.SKILLS.forEach((s) => { assert.ok(!ids.has(s.id), 'duplicate skill ' + s.id); ids.add(s.id); });
  Object.entries(KL.skillMap.tags).forEach(([set, map]) => {
    Object.entries(map).forEach(([q, sid]) => {
      const s = T.skill(sid);
      assert.ok(s, set + '/' + q + ': unknown skill ' + sid);
      if (set.startsWith('exam:')) {
        const exam = KL.mockExams.get(set.slice(5));
        assert.ok(exam, 'exam ' + set);
        assert.ok(KL.mockExams.items(exam).some((it) => !it.lesson && it.key === q), set + '/' + q + ' is an own question of the exam');
        assert.equal(s.course, exam.course, set + '/' + q + ' -> ' + sid + ' same course');
      } else {
        const ex = KL.semesterExams[set];
        assert.ok(ex && ex.drill, 'drill set ' + set);
        assert.ok(ex.groups.some((g) => g.items.some((it) => it.question.id === q)), set + '/' + q + ' exists');
        assert.equal(s.course, ex.course, set + '/' + q + ' same course');
      }
    });
  });
});

test('start-check clusters name real skills of their course', () => {
  const { KL } = setup();
  Object.entries(KL.skillMap.clusters).forEach(([course, list]) => list.forEach((c) => c.skills.forEach((sid) => {
    assert.equal(KL.today.skill(sid) && KL.today.skill(sid).course, course, course + '/' + c.id + ': ' + sid);
  })));
});

test('docs/LO-TRINH-TOAN.md is generated from the current data (node tools/skill-coverage.js --write)', () => {
  const { table } = require('../tools/skill-coverage.js');
  const want = table();
  const have = fs.readFileSync(path.join(ROOT, 'docs/LO-TRINH-TOAN.md'), 'utf8');
  assert.equal(have, want, 'run: node tools/skill-coverage.js --write');
});
