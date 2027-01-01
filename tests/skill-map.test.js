/* Shared skill codes (js/skill-map.js + SKILLS in js/today.js): every tag points at a real exam or drill question and a real skill,
 * the start-check clusters exist, and docs/LO-TRINH-TOAN.md (tools/skill-coverage.js) is up to date. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { load, ROOT, pathScripts } = require('./helpers');

function setup() {
  const env = load({ lessons: true, exams: true, now: '2027-01-10T09:00:00' });
  ['drills/toan7-skills.js', 'drills/toan-ky-nang-them.js', 'drills/vatly7-on-tap.js', 'drills/hoahoc7-on-tap.js', 'drills/toan3-bang-so-lieu.js', 'drills/toan7-on-tap.js', 'drills/tnxh3-hinh-1.js', 'drills/tnxh3-hinh-2.js', 'drills/tnxh3-hinh-3.js', 'drills/tnxh3-hinh-4.js', 'drills/tnxh3-on-tap.js', 'drills/sinh7-doi-song.js', 'drills/toan8-dai-so-1.js', 'drills/toan8-hinh-1.js', 'drills/toan8-dai-so.js', 'drills/toan8-hinh-xac-suat.js', 'drills/toan8-bai-moi.js', 'drills/hoa8-on-tap.js', 'drills/vatly8-on-tap.js', 'drills/sinh8-co-the.js', 'drills/sinh8-moi-truong.js', 'drills/toan3-bo-sung.js', 'drills/toan7-bo-sung.js', 'drills/sinh7-bo-sung.js', 'drills/tnxh3-bo-sung-1.js', 'drills/tnxh3-bo-sung-2.js', 'drills/tnxh3-bo-sung-3.js', 'drills/toan3-ung-dung-1.js', 'drills/toan3-ung-dung-2.js', 'drills/toan3-ung-dung-3.js', 'drills/toan7-ung-dung-1.js', 'drills/toan7-ung-dung-2.js', 'drills/toan7-ung-dung-3.js', 'drills/vatly7-ung-dung-1.js', 'drills/vatly7-ung-dung-2.js', 'drills/hoahoc7-ung-dung-1.js', 'drills/sinhhoc7-ung-dung-1.js', 'drills/sinhhoc7-ung-dung-2.js', 'drills/sinhhoc7-ung-dung-3.js', 'drills/tnxh3-ung-dung-1.js', 'drills/tnxh3-ung-dung-2.js', 'drills/tnxh3-ung-dung-3.js', 'drills/tnxh3-ung-dung-4.js', 'drills/tnxh3-ung-dung-5.js', 'drills/toan4-ung-dung-1.js', 'drills/khoahoc4-ung-dung-1.js', 'drills/toan5-ung-dung-1.js', 'drills/khoahoc5-ung-dung-1.js', 'drills/toan6-ung-dung-1.js', 'drills/toan6-ung-dung-2.js', 'drills/vatly6-ung-dung-1.js', 'drills/vatly6-ung-dung-2.js', 'drills/hoahoc6-ung-dung-1.js', 'drills/sinhhoc6-ung-dung-1.js', 'drills/sinhhoc6-ung-dung-2.js', 'drills/toan8-ung-dung-1.js', 'drills/toan8-ung-dung-2.js', 'drills/toan8-ung-dung-3.js', 'drills/toan8-ung-dung-4.js', 'drills/toan2-ung-dung-1.js', 'drills/tnxh2-ung-dung-1.js', 'drills/toan3-hai-buoc-1.js', 'drills/toan7-hai-buoc-1.js', 'drills/toan3-hai-buoc-2.js', 'drills/toan7-hai-buoc-2.js', 'drills/vatly7-hai-buoc-1.js', 'drills/sinhhoc7-hai-buoc-1.js', 'drills/hoahoc7-hai-buoc-1.js', 'drills/vatly7-hai-buoc-2.js', 'drills/tnxh3-hai-buoc-1.js', 'drills/tnxh3-hai-buoc-2.js', 'drills/sinhhoc7-hai-buoc-2.js', 'drills/tnxh3-hai-buoc-3.js', 'drills/toan3-hai-buoc-3.js', 'drills/toan7-hai-buoc-3.js', 'drills/toan4-hai-buoc-1.js', 'drills/khoahoc4-hai-buoc-1.js', 'drills/toan5-hai-buoc-1.js', 'drills/khoahoc5-hai-buoc-1.js', 'drills/toan6-hai-buoc-1.js', 'drills/toan6-hai-buoc-2.js', 'drills/sinhhoc6-hai-buoc-1.js', 'drills/hoahoc6-hai-buoc-1.js', 'drills/vatly6-hai-buoc-1.js', 'drills/toan8-hai-buoc-1.js', 'drills/toan8-hai-buoc-2.js', 'drills/toan8-hai-buoc-3.js', 'drills/toan8-hai-buoc-4.js', 'drills/toan1-on-tap.js', 'drills/toan2-on-tap.js', 'drills/tnxh1-on-tap.js', 'drills/toan2-hai-buoc-1.js', 'drills/tnxh2-hai-buoc-1.js', 'drills/toan1-ung-dung-1.js', 'drills/tnxh1-ung-dung-1.js', 'drills/toan3-ket-hop-1.js', 'drills/toan7-ket-hop-1.js', 'drills/toan3-ket-hop-2.js', 'drills/toan7-ket-hop-2.js', 'drills/toan3-ket-hop-3.js', 'drills/toan7-ket-hop-3.js', 'drills/tnxh3-ket-hop-1.js', 'drills/vatly7-ket-hop-1.js', 'drills/tnxh3-ket-hop-2.js', 'drills/hoahoc7-ket-hop-1.js', 'drills/vatly7-ket-hop-2.js', 'drills/tnxh3-ket-hop-3.js', 'drills/sinhhoc7-ket-hop-1.js', 'drills/sinhhoc7-ket-hop-2.js', 'drills/tnxh3-ket-hop-4.js', 'drills/vatly7-ket-hop-3.js', 'drills/toan4-ket-hop-1.js', 'drills/khoahoc4-ket-hop-1.js', 'drills/toan5-ket-hop-1.js', 'drills/khoahoc5-ket-hop-1.js', 'drills/toan6-ket-hop-1.js', 'drills/toan6-ket-hop-2.js', 'drills/hoahoc6-ket-hop-1.js', 'drills/vatly6-ket-hop-1.js', 'drills/sinhhoc6-ket-hop-1.js', 'drills/toan8-ket-hop-1.js', 'drills/toan8-ket-hop-2.js', 'drills/toan2-ket-hop-1.js', 'drills/tnxh2-ket-hop-1.js', 'drills/toan1-ung-dung-2.js', 'drills/tnxh1-ung-dung-2.js', 'drills/toan3-uoc-luong-1.js', 'drills/toan3-uoc-luong-2.js', 'drills/toan7-uoc-luong-1.js', 'drills/toan7-uoc-luong-2.js', 'drills/tnxh3-uoc-luong-1.js', 'drills/vatly7-uoc-luong-1.js', 'drills/tnxh3-uoc-luong-2.js', 'drills/hoahoc7-uoc-luong-1.js', 'drills/vatly7-uoc-luong-2.js', 'drills/tnxh3-uoc-luong-3.js', 'drills/sinhhoc7-uoc-luong-1.js', 'drills/sinhhoc7-uoc-luong-2.js', 'drills/tnxh3-uoc-luong-4.js', 'drills/toan4-uoc-luong-1.js', 'drills/vatly7-uoc-luong-3.js', 'drills/khoahoc4-uoc-luong-1.js', 'drills/toan5-uoc-luong-1.js', 'drills/khoahoc5-uoc-luong-1.js', 'drills/toan6-uoc-luong-1.js', 'drills/toan6-uoc-luong-2.js', 'drills/hoahoc6-uoc-luong-1.js', 'drills/vatly6-uoc-luong-1.js', 'drills/sinhhoc6-uoc-luong-1.js', 'drills/toan8-uoc-luong-1.js', 'drills/toan8-uoc-luong-2.js', 'drills/toan2-uoc-luong-1.js', 'drills/tnxh2-uoc-luong-1.js', 'drills/toan1-uoc-luong-1.js', 'drills/tnxh1-uoc-luong-1.js', 'drills/toan3-tim-loi-1.js', 'drills/toan3-tim-loi-2.js', 'drills/toan7-tim-loi-1.js', 'drills/toan7-tim-loi-2.js', 'drills/tnxh3-tim-loi-1.js', 'drills/tnxh3-tim-loi-2.js', 'drills/tnxh3-tim-loi-3.js', 'drills/tnxh3-tim-loi-4.js', 'drills/vatly7-tim-loi-1.js', 'drills/hoahoc7-tim-loi-1.js', 'drills/vatly7-tim-loi-2.js', 'drills/vatly7-tim-loi-3.js', 'drills/toan4-tim-loi-1.js', 'drills/toan4-tim-loi-2.js', 'drills/toan4-tim-loi-3.js', 'drills/toan4-tim-loi-4.js', 'drills/khoahoc4-tim-loi-1.js', 'drills/khoahoc4-tim-loi-2.js', 'drills/khoahoc4-tim-loi-3.js', 'drills/toan5-tim-loi-1.js', 'drills/toan5-tim-loi-2.js', 'drills/toan5-tim-loi-3.js', 'drills/toan5-tim-loi-4.js', 'drills/toan5-tim-loi-5.js', 'drills/khoahoc5-tim-loi-1.js', 'drills/khoahoc5-tim-loi-2.js', 'drills/khoahoc5-tim-loi-3.js', 'drills/khoahoc5-tim-loi-4.js', 'drills/toan6-tim-loi-1.js', 'drills/toan6-tim-loi-2.js', 'drills/hoahoc6-tim-loi-1.js', 'drills/vatly6-tim-loi-1.js', 'drills/sinhhoc6-tim-loi-1.js', 'drills/toan8-tim-loi-1.js', 'drills/toan8-tim-loi-2.js', 'drills/toan2-tim-loi-1.js', 'drills/toan2-tim-loi-2.js', 'drills/toan2-tim-loi-3.js', 'drills/toan2-tim-loi-4.js', 'drills/toan2-tim-loi-5.js', 'drills/tnxh2-tim-loi-1.js', 'drills/toan1-tim-loi-1.js', 'drills/tnxh1-tim-loi-1.js', 'drills/toan2-bai-moi-1.js', 'drills/tnxh2-bai-moi-1.js', 'drills/toan1-bai-moi-1.js', 'drills/tnxh1-bai-moi-1.js', 'drills/toan2-bai-moi-2.js', 'drills/tnxh2-bai-moi-2.js', 'drills/toan1-bai-moi-2.js', 'drills/tnxh1-bai-moi-2.js', 'drills/toan1-bai-moi-3.js', 'drills/tnxh1-bai-moi-3.js', 'drills/toan1-bai-moi-4.js', 'drills/tnxh1-bai-moi-4.js', 'drills/toan1-bai-moi-5.js', 'drills/toan1-bai-moi-6.js', 'drills/toan1-bai-moi-7.js', 'drills/toan1-bai-moi-8.js', 'drills/tnxh1-bai-moi-6.js', 'drills/tnxh1-bai-moi-7.js', 'drills/tnxh1-bai-moi-8.js', 'drills/toan1-bai-moi-9.js', 'drills/toan1-bai-moi-10.js', 'drills/toan1-bai-moi-11.js', 'drills/toan1-bai-moi-12.js', 'drills/toan1-bai-moi-13.js', 'drills/toan1-bai-moi-14.js', 'drills/toan1-bai-moi-15.js', 'drills/toan1-bai-moi-16.js', 'drills/toan1-bai-moi-17.js', 'drills/toan1-bai-moi-18.js', 'drills/toan1-bai-moi-19.js', 'drills/toan1-bai-moi-20.js', 'drills/tnxh1-bai-moi-9.js', 'drills/tnxh1-bai-moi-10.js', 'drills/tnxh1-bai-moi-11.js', 'drills/tnxh1-bai-moi-12.js', 'drills/tnxh1-bai-moi-13.js', 'drills/tnxh1-bai-moi-14.js', 'drills/tnxh1-bai-moi-15.js', 'drills/tnxh1-bai-moi-16.js', 'drills/tnxh1-bai-moi-17.js', 'drills/tnxh1-bai-moi-5.js', 'drills/toan2-bai-moi-3.js', 'drills/tnxh2-bai-moi-3.js', 'drills/toan2-bai-moi-4.js', 'drills/tnxh2-bai-moi-4.js', 'drills/toan2-bai-moi-5.js', 'drills/tnxh2-bai-moi-5.js', 'drills/toan2-bai-moi-6.js', 'drills/tnxh2-bai-moi-6.js', 'drills/toan2-bai-moi-7.js', 'drills/toan4-bai-moi-1.js', 'drills/khoahoc4-bai-moi-1.js', 'drills/toan5-bai-moi-1.js', 'drills/toan5-bai-moi-2.js', 'drills/khoahoc5-bai-moi-1.js', 'drills/toan4-bai-moi-2.js', 'drills/khoahoc4-bai-moi-2.js', 'drills/toan5-bai-moi-3.js', 'drills/khoahoc5-bai-moi-2.js', 'drills/toan4-bai-moi-3.js', 'drills/khoahoc4-bai-moi-3.js', 'drills/toan4-bai-moi-4.js', 'drills/toan5-bai-moi-4.js', 'drills/khoahoc5-bai-moi-3.js', 'drills/toan5-bai-moi-5.js', 'drills/khoahoc5-bai-moi-4.js', 'drills/toan4-bai-moi-5.js', 'drills/khoahoc4-bai-moi-4.js', 'drills/toan4-bai-moi-6.js', 'drills/toan5-bai-moi-6.js', 'drills/khoahoc5-bai-moi-5.js', 'drills/toan4-bai-moi-7.js', 'drills/toan5-bai-moi-7.js', 'drills/khoahoc4-bai-moi-5.js', 'drills/khoahoc5-bai-moi-6.js', 'drills/toan4-bai-moi-8.js', 'drills/toan5-bai-moi-8.js', 'drills/khoahoc4-bai-moi-6.js', 'drills/toan4-bai-moi-9.js', 'drills/toan5-bai-moi-9.js', 'drills/toan4-bai-moi-10.js', 'drills/toan5-bai-moi-10.js', 'drills/khoahoc4-bai-moi-7.js', 'drills/khoahoc5-bai-moi-7.js', 'drills/toan4-bai-moi-11.js', 'drills/toan5-bai-moi-11.js', 'drills/khoahoc4-bai-moi-8.js', 'drills/khoahoc5-bai-moi-8.js', 'drills/toan4-bai-moi-12.js', 'drills/toan5-bai-moi-12.js', 'drills/khoahoc4-bai-moi-9.js', 'drills/khoahoc5-bai-moi-9.js', 'drills/toan4-bai-moi-13.js', 'drills/toan5-bai-moi-13.js', 'drills/khoahoc4-bai-moi-10.js', 'drills/khoahoc5-bai-moi-10.js', 'drills/toan4-bai-moi-14.js', 'drills/toan5-bai-moi-14.js', 'drills/khoahoc4-bai-moi-11.js', 'drills/khoahoc5-bai-moi-11.js', 'drills/toan4-bai-moi-15.js', 'drills/toan5-bai-moi-15.js', 'drills/khoahoc4-bai-moi-12.js', 'drills/khoahoc5-bai-moi-12.js', 'drills/toan4-bai-moi-16.js', 'drills/toan5-bai-moi-16.js', 'drills/khoahoc5-bai-moi-13.js', 'drills/toan4-bai-moi-17.js', 'drills/toan5-bai-moi-17.js', 'drills/khoahoc5-bai-moi-14.js', 'drills/toan4-bai-moi-18.js', 'drills/toan5-bai-moi-18.js', 'drills/khoahoc5-bai-moi-15.js', 'drills/toan2-bai-moi-8.js', 'drills/toan2-bai-moi-9.js', 'drills/toan2-bai-moi-10.js', 'drills/toan2-bai-moi-11.js', 'drills/tnxh2-bai-moi-7.js', 'drills/tnxh2-bai-moi-8.js', 'drills/tnxh2-bai-moi-9.js', 'drills/tnxh2-bai-moi-10.js', 'drills/tnxh2-tim-loi-2.js', 'drills/tnxh2-tim-loi-3.js', 'drills/tnxh2-tim-loi-4.js', 'drills/sinhhoc7-tim-loi-1.js', 'drills/sinhhoc7-tim-loi-2.js', 'drills/tnxh2-on-tap.js', 'drills/toan4-on-tap.js', 'drills/toan5-on-tap.js', 'drills/khoahoc4-on-tap.js', 'drills/khoahoc5-on-tap.js', 'drills/sinh9-on-tap.js', 'drills/vatly9-on-tap.js', 'drills/hoa9-on-tap.js', 'drills/sinh6-on-tap.js', 'drills/vatly6-on-tap.js', 'drills/hoa6-on-tap.js', 'drills/toan6-hoc-ki-1.js', 'drills/toan6-hoc-ki-2.js', 'drills/toan9-hoc-ki-1.js', 'drills/toan9-hoc-ki-2.js', 'js/drills.js', 'drills/toan3-on-cuoi-nam.js', 'drills/toan3-hoc-ki-1.js', 'drills/toan7-dinh-li-do-day.js', ...pathScripts()].forEach(env.run);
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
        assert.ok(T.inCourse('exam:' + exam.id, s.course) && KL.nodes[s.lesson].grade === exam.grade, set + '/' + q + ' -> ' + sid + ' matches the exam');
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

test('all chemistry and physics lesson questions have one skill and a separate review question', () => {
  const { KL } = setup();
  const T = KL.today;
  for (const [course, prefix] of [['hoahoc7', 'c7-'], ['vatly7', 'p7-'], ['sinhhoc7', 'b7-']]) {
    const skills = T.SKILLS.filter((s) => s.course === course);
    const lessons = KL.nodeOrder.filter((id) => id.startsWith(prefix));
    assert.ok(lessons.length > 0, 'manifest has lessons for ' + prefix);
    assert.ok(T.placementPlan(course).length);
    for (const id of lessons) {
      assert.ok(KL.lessons[id], 'missing loaded lesson ' + id);
      const { why, practice, apply } = KL.lessons[id].steps;
      const expected = why.blocks.filter((b) => b.question).map((b) => b.question.id)
        .concat(practice.questions.concat(apply.questions).map((q) => q.id));
      const actual = skills.filter((s) => s.lesson === id).flatMap((s) => s.qs);
      assert.deepEqual(actual.sort(), expected.sort(), id);
    }
    for (const skill of skills) assert.ok(T.poolOf(skill).length > T.practiceCount(skill), skill.id);
  }
});

test('science placement, practice and review stay separated from each other and Toán 7', () => {
  const { KL } = setup();
  const T = KL.today, p = { grade: 7, lessons: {}, mistakes: [], cards: {} };
  const date = '2027-01-10T09:00:00', later = '2027-01-14T09:00:00';
  const courses = ['hoahoc7', 'vatly7', 'sinhhoc7'];
  for (const course of courses) {
    const q = T.placementPlan(course)[0];
    T.saveWhere(p, course, [{ skill: q.skill, cluster: q.cluster, q: q.q, ok: false }], date);
    const rule = T.pick(p, date, course);
    assert.equal(rule.skill, q.skill);
    const skill = T.skill(q.skill);
    const used = T.chooseQuestions(p, skill, T.practiceCount(skill)).map((x) => x.q);
    const follow = T.afterSession(p, skill.id, used, date);
    assert.ok(!used.includes(follow.q));
    assert.equal(T.dueFollowup(p, later, course), follow);
    T.recordFollowup(p, follow, true, later);
    assert.equal(T.report(p, later, course).lastReview.skill, skill.id);
  }
  assert.equal(T.placement(p), null);
  assert.equal(T.report(p, later).lastReview, null);
  assert.equal(T.placement(p, 'hoahoc7').course, 'hoahoc7');
  assert.equal(T.placement(p, 'sinhhoc7').course, 'sinhhoc7');
  assert.equal(T.placement(p, 'vatly7').course, 'vatly7');
});

test('a practice session always books a re-check while a lesson question is left, even when unseen drill questions come first', () => {
  const { KL } = setup();
  const T = KL.today, at = '2027-01-10T09:00:00';
  let checked = 0;
  T.SKILLS.forEach((s) => T.poolOf(s, {}).filter((x) => x.src === 'lesson').slice(0, 2).forEach((first) => {
    const p = { grade: 7, lessons: {}, mistakes: [], cards: {} };
    T.saveWhere(p, s.course, [{ skill: s.id, cluster: 'x', q: first.q, ok: false }], at);   // this question now goes to the back of the list
    const used = T.chooseQuestions(p, s, T.practiceCount(s)).map((x) => x.q);
    const left = T.poolOf(s, p).filter((x) => x.src !== 'drill' && !used.includes(x.q)).map((x) => x.q);
    const f = T.afterSession(p, s.id, used, at);
    if (!left.length) { assert.equal(f, null, s.id); return; }
    assert.ok(f && left.includes(f.q), s.id + ' after ' + first.q);
    checked++;
  }));
  assert.ok(checked > 500, String(checked));
});

test('the KHTN 7 skill coverage is generated from the current data', () => {
  const { table } = require('../tools/skill-coverage.js');
  assert.equal(fs.readFileSync(path.join(ROOT, 'docs/LO-TRINH-KHTN7.md'), 'utf8'), table(true));
});

test('monthly KHTN 7 wrong answers route to the magnetism skill without assigning biology to physics', () => {
  const { KL } = setup();
  const T = KL.today, exam = KL.mockExams.get('khtn7-t1');
  const p = { grade: 7, lessons: {}, mistakes: [], cards: {} };
  const result = { wrong: [{ key: 'k7-break' }, { key: 'k7-metab' }] };
  T.noteExam(p, exam, result);
  assert.equal(T.examSkills(exam, result).skills[0].skill, 'p7-magnet-poles');
  // biology questions of the same exam go to Sinh 7 skills (js/skill-map-sinh7.js), never to a physics skill
  Object.keys(T.evidence(p)).forEach((sid) => { const s = T.skill(sid); assert.ok(s.course === 'vatly7' ? s.lesson.startsWith('p7-') : s.course === 'sinhhoc7' && s.lesson.startsWith('b7-'), sid); });
  assert.ok(T.examSkills(exam, result).skills.some((x) => x.skill === 'b7-mt-exchange'), 'k7-metab goes to the Bài 21 skill');
});
