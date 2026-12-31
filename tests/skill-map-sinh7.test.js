/* Sinh học 7 skill codes (js/skill-map-sinh7.js): every lesson of the course is covered, every scored question (why checks,
 * practice, apply) has exactly one skill, ids are unique app-wide, clusters and yêu cầu cần đạt point at real things. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

function setup() {
  const env = load({ lessons: true, exams: true, now: '2027-01-10T09:00:00' });
  ['drills/toan7-skills.js', 'drills/toan-ky-nang-them.js', 'drills/vatly7-on-tap.js', 'drills/hoahoc7-on-tap.js', 'drills/toan3-bang-so-lieu.js', 'drills/toan7-on-tap.js', 'drills/tnxh3-hinh-1.js', 'drills/tnxh3-hinh-2.js', 'drills/tnxh3-hinh-3.js', 'drills/tnxh3-hinh-4.js', 'drills/tnxh3-on-tap.js', 'drills/sinh7-doi-song.js', 'drills/toan8-dai-so-1.js', 'drills/toan8-hinh-1.js', 'drills/toan8-dai-so.js', 'drills/toan8-hinh-xac-suat.js', 'drills/toan8-bai-moi.js', 'drills/hoa8-on-tap.js', 'drills/vatly8-on-tap.js', 'drills/sinh8-co-the.js', 'drills/sinh8-moi-truong.js', 'drills/toan3-bo-sung.js', 'drills/toan7-bo-sung.js', 'drills/sinh7-bo-sung.js', 'drills/tnxh3-bo-sung-1.js', 'drills/tnxh3-bo-sung-2.js', 'drills/tnxh3-bo-sung-3.js', 'drills/toan3-ung-dung-1.js', 'drills/toan3-ung-dung-2.js', 'drills/toan3-ung-dung-3.js', 'drills/toan7-ung-dung-1.js', 'drills/toan7-ung-dung-2.js', 'drills/toan7-ung-dung-3.js', 'drills/vatly7-ung-dung-1.js', 'drills/vatly7-ung-dung-2.js', 'drills/hoahoc7-ung-dung-1.js', 'drills/sinhhoc7-ung-dung-1.js', 'drills/sinhhoc7-ung-dung-2.js', 'drills/sinhhoc7-ung-dung-3.js', 'drills/tnxh3-ung-dung-1.js', 'drills/tnxh3-ung-dung-2.js', 'drills/tnxh3-ung-dung-3.js', 'drills/tnxh3-ung-dung-4.js', 'drills/tnxh3-ung-dung-5.js', 'drills/toan4-ung-dung-1.js', 'drills/khoahoc4-ung-dung-1.js', 'drills/toan5-ung-dung-1.js', 'drills/khoahoc5-ung-dung-1.js', 'drills/toan6-ung-dung-1.js', 'drills/toan6-ung-dung-2.js', 'drills/vatly6-ung-dung-1.js', 'drills/vatly6-ung-dung-2.js', 'drills/hoahoc6-ung-dung-1.js', 'drills/sinhhoc6-ung-dung-1.js', 'drills/sinhhoc6-ung-dung-2.js', 'drills/toan8-ung-dung-1.js', 'drills/toan8-ung-dung-2.js', 'drills/toan8-ung-dung-3.js', 'drills/toan8-ung-dung-4.js', 'drills/toan2-ung-dung-1.js', 'drills/tnxh2-ung-dung-1.js', 'drills/toan3-hai-buoc-1.js', 'drills/toan7-hai-buoc-1.js', 'drills/toan3-hai-buoc-2.js', 'drills/toan7-hai-buoc-2.js', 'drills/vatly7-hai-buoc-1.js', 'drills/sinhhoc7-hai-buoc-1.js', 'drills/hoahoc7-hai-buoc-1.js', 'drills/vatly7-hai-buoc-2.js', 'drills/tnxh3-hai-buoc-1.js', 'drills/tnxh3-hai-buoc-2.js', 'drills/sinhhoc7-hai-buoc-2.js', 'drills/tnxh3-hai-buoc-3.js', 'drills/toan3-hai-buoc-3.js', 'drills/toan7-hai-buoc-3.js', 'drills/toan4-hai-buoc-1.js', 'drills/khoahoc4-hai-buoc-1.js', 'drills/toan5-hai-buoc-1.js', 'drills/khoahoc5-hai-buoc-1.js', 'drills/toan6-hai-buoc-1.js', 'drills/toan6-hai-buoc-2.js', 'drills/sinhhoc6-hai-buoc-1.js', 'drills/hoahoc6-hai-buoc-1.js', 'drills/vatly6-hai-buoc-1.js', 'drills/toan8-hai-buoc-1.js', 'drills/toan8-hai-buoc-2.js', 'drills/toan8-hai-buoc-3.js', 'drills/toan8-hai-buoc-4.js', 'drills/toan1-on-tap.js', 'drills/toan2-on-tap.js', 'drills/tnxh1-on-tap.js', 'drills/toan2-hai-buoc-1.js', 'drills/tnxh2-hai-buoc-1.js', 'drills/toan1-ung-dung-1.js', 'drills/tnxh1-ung-dung-1.js', 'drills/toan3-ket-hop-1.js', 'drills/toan7-ket-hop-1.js', 'drills/toan3-ket-hop-2.js', 'drills/toan7-ket-hop-2.js', 'drills/toan3-ket-hop-3.js', 'drills/toan7-ket-hop-3.js', 'drills/tnxh3-ket-hop-1.js', 'drills/vatly7-ket-hop-1.js', 'drills/tnxh3-ket-hop-2.js', 'drills/hoahoc7-ket-hop-1.js', 'drills/vatly7-ket-hop-2.js', 'drills/tnxh3-ket-hop-3.js', 'drills/sinhhoc7-ket-hop-1.js', 'drills/sinhhoc7-ket-hop-2.js', 'drills/tnxh3-ket-hop-4.js', 'drills/vatly7-ket-hop-3.js', 'drills/toan4-ket-hop-1.js', 'drills/khoahoc4-ket-hop-1.js', 'drills/toan5-ket-hop-1.js', 'drills/khoahoc5-ket-hop-1.js', 'drills/toan6-ket-hop-1.js', 'drills/toan6-ket-hop-2.js', 'drills/hoahoc6-ket-hop-1.js', 'drills/vatly6-ket-hop-1.js', 'drills/sinhhoc6-ket-hop-1.js', 'drills/toan8-ket-hop-1.js', 'drills/toan8-ket-hop-2.js', 'drills/toan2-ket-hop-1.js', 'drills/tnxh2-ket-hop-1.js', 'drills/toan1-ung-dung-2.js', 'drills/tnxh1-ung-dung-2.js', 'drills/toan3-uoc-luong-1.js', 'drills/toan3-uoc-luong-2.js', 'drills/toan7-uoc-luong-1.js', 'drills/toan7-uoc-luong-2.js', 'drills/tnxh3-uoc-luong-1.js', 'drills/vatly7-uoc-luong-1.js', 'drills/tnxh3-uoc-luong-2.js', 'drills/hoahoc7-uoc-luong-1.js', 'drills/vatly7-uoc-luong-2.js', 'drills/tnxh3-uoc-luong-3.js', 'drills/sinhhoc7-uoc-luong-1.js', 'drills/sinhhoc7-uoc-luong-2.js', 'drills/tnxh3-uoc-luong-4.js', 'drills/toan4-uoc-luong-1.js', 'drills/vatly7-uoc-luong-3.js', 'drills/khoahoc4-uoc-luong-1.js', 'drills/toan5-uoc-luong-1.js', 'drills/khoahoc5-uoc-luong-1.js', 'drills/toan6-uoc-luong-1.js', 'drills/toan6-uoc-luong-2.js', 'drills/hoahoc6-uoc-luong-1.js', 'drills/vatly6-uoc-luong-1.js', 'drills/sinhhoc6-uoc-luong-1.js', 'drills/toan8-uoc-luong-1.js', 'drills/toan8-uoc-luong-2.js', 'drills/toan2-uoc-luong-1.js', 'drills/tnxh2-uoc-luong-1.js', 'drills/toan1-uoc-luong-1.js', 'drills/tnxh1-uoc-luong-1.js', 'drills/toan3-tim-loi-1.js', 'drills/toan3-tim-loi-2.js', 'drills/toan7-tim-loi-1.js', 'drills/toan7-tim-loi-2.js', 'drills/tnxh3-tim-loi-1.js', 'drills/tnxh3-tim-loi-2.js', 'drills/tnxh3-tim-loi-3.js', 'drills/tnxh3-tim-loi-4.js', 'drills/vatly7-tim-loi-1.js', 'drills/hoahoc7-tim-loi-1.js', 'drills/vatly7-tim-loi-2.js', 'drills/vatly7-tim-loi-3.js', 'drills/toan4-tim-loi-1.js', 'drills/toan4-tim-loi-2.js', 'drills/toan4-tim-loi-3.js', 'drills/toan4-tim-loi-4.js', 'drills/khoahoc4-tim-loi-1.js', 'drills/khoahoc4-tim-loi-2.js', 'drills/khoahoc4-tim-loi-3.js', 'drills/toan5-tim-loi-1.js', 'drills/toan5-tim-loi-2.js', 'drills/toan5-tim-loi-3.js', 'drills/toan5-tim-loi-4.js', 'drills/toan5-tim-loi-5.js', 'drills/khoahoc5-tim-loi-1.js', 'drills/khoahoc5-tim-loi-2.js', 'drills/khoahoc5-tim-loi-3.js', 'drills/khoahoc5-tim-loi-4.js', 'drills/toan6-tim-loi-1.js', 'drills/toan6-tim-loi-2.js', 'drills/hoahoc6-tim-loi-1.js', 'drills/vatly6-tim-loi-1.js', 'drills/sinhhoc6-tim-loi-1.js', 'drills/toan8-tim-loi-1.js', 'drills/toan8-tim-loi-2.js', 'drills/toan2-tim-loi-1.js', 'drills/toan2-tim-loi-2.js', 'drills/toan2-tim-loi-3.js', 'drills/toan2-tim-loi-4.js', 'drills/toan2-tim-loi-5.js', 'drills/tnxh2-tim-loi-1.js', 'drills/toan1-tim-loi-1.js', 'drills/tnxh1-tim-loi-1.js', 'drills/toan2-bai-moi-1.js', 'drills/tnxh2-bai-moi-1.js', 'drills/toan1-bai-moi-1.js', 'drills/tnxh1-bai-moi-1.js', 'drills/toan2-bai-moi-2.js', 'drills/tnxh2-bai-moi-2.js', 'drills/toan1-bai-moi-2.js', 'drills/tnxh1-bai-moi-2.js', 'drills/toan1-bai-moi-3.js', 'drills/tnxh1-bai-moi-3.js', 'drills/toan1-bai-moi-4.js', 'drills/tnxh1-bai-moi-4.js', 'drills/toan1-bai-moi-5.js', 'drills/toan1-bai-moi-6.js', 'drills/toan1-bai-moi-7.js', 'drills/toan1-bai-moi-8.js', 'drills/tnxh1-bai-moi-6.js', 'drills/tnxh1-bai-moi-7.js', 'drills/tnxh1-bai-moi-8.js', 'drills/toan1-bai-moi-9.js', 'drills/toan1-bai-moi-10.js', 'drills/toan1-bai-moi-11.js', 'drills/toan1-bai-moi-12.js', 'drills/toan1-bai-moi-13.js', 'drills/toan1-bai-moi-14.js', 'drills/toan1-bai-moi-15.js', 'drills/toan1-bai-moi-16.js', 'drills/toan1-bai-moi-17.js', 'drills/toan1-bai-moi-18.js', 'drills/toan1-bai-moi-19.js', 'drills/toan1-bai-moi-20.js', 'drills/tnxh1-bai-moi-9.js', 'drills/tnxh1-bai-moi-10.js', 'drills/tnxh1-bai-moi-11.js', 'drills/tnxh1-bai-moi-12.js', 'drills/tnxh1-bai-moi-13.js', 'drills/tnxh1-bai-moi-14.js', 'drills/tnxh1-bai-moi-15.js', 'drills/tnxh1-bai-moi-16.js', 'drills/tnxh1-bai-moi-17.js', 'drills/tnxh1-bai-moi-5.js', 'drills/toan2-bai-moi-3.js', 'drills/tnxh2-bai-moi-3.js', 'drills/toan2-bai-moi-4.js', 'drills/tnxh2-bai-moi-4.js', 'drills/toan2-bai-moi-5.js', 'drills/tnxh2-bai-moi-5.js', 'drills/toan2-bai-moi-6.js', 'drills/tnxh2-bai-moi-6.js', 'drills/toan2-bai-moi-7.js', 'drills/toan4-bai-moi-1.js', 'drills/khoahoc4-bai-moi-1.js', 'drills/toan5-bai-moi-1.js', 'drills/toan5-bai-moi-2.js', 'drills/khoahoc5-bai-moi-1.js', 'drills/toan4-bai-moi-2.js', 'drills/khoahoc4-bai-moi-2.js', 'drills/toan5-bai-moi-3.js', 'drills/khoahoc5-bai-moi-2.js', 'drills/toan4-bai-moi-3.js', 'drills/khoahoc4-bai-moi-3.js', 'drills/toan4-bai-moi-4.js', 'drills/toan5-bai-moi-4.js', 'drills/khoahoc5-bai-moi-3.js', 'drills/toan5-bai-moi-5.js', 'drills/khoahoc5-bai-moi-4.js', 'drills/toan4-bai-moi-5.js', 'drills/khoahoc4-bai-moi-4.js', 'drills/toan4-bai-moi-6.js', 'drills/toan5-bai-moi-6.js', 'drills/khoahoc5-bai-moi-5.js', 'drills/toan4-bai-moi-7.js', 'drills/toan5-bai-moi-7.js', 'drills/khoahoc4-bai-moi-5.js', 'drills/khoahoc5-bai-moi-6.js', 'drills/toan4-bai-moi-8.js', 'drills/toan5-bai-moi-8.js', 'drills/khoahoc4-bai-moi-6.js', 'drills/toan4-bai-moi-9.js', 'drills/toan5-bai-moi-9.js', 'drills/toan4-bai-moi-10.js', 'drills/toan5-bai-moi-10.js', 'drills/khoahoc4-bai-moi-7.js', 'drills/khoahoc5-bai-moi-7.js', 'drills/toan4-bai-moi-11.js', 'drills/toan5-bai-moi-11.js', 'drills/khoahoc4-bai-moi-8.js', 'drills/khoahoc5-bai-moi-8.js', 'drills/toan4-bai-moi-12.js', 'drills/toan5-bai-moi-12.js', 'drills/khoahoc4-bai-moi-9.js', 'drills/khoahoc5-bai-moi-9.js', 'drills/toan4-bai-moi-13.js', 'drills/toan5-bai-moi-13.js', 'drills/khoahoc4-bai-moi-10.js', 'drills/khoahoc5-bai-moi-10.js', 'drills/toan4-bai-moi-14.js', 'drills/toan5-bai-moi-14.js', 'drills/khoahoc4-bai-moi-11.js', 'drills/khoahoc5-bai-moi-11.js', 'drills/toan4-bai-moi-15.js', 'drills/toan5-bai-moi-15.js', 'drills/khoahoc4-bai-moi-12.js', 'drills/khoahoc5-bai-moi-12.js', 'drills/toan4-bai-moi-16.js', 'drills/toan5-bai-moi-16.js', 'drills/khoahoc5-bai-moi-13.js', 'drills/toan4-bai-moi-17.js', 'drills/toan5-bai-moi-17.js', 'drills/khoahoc5-bai-moi-14.js', 'drills/toan4-bai-moi-18.js', 'drills/toan5-bai-moi-18.js', 'drills/khoahoc5-bai-moi-15.js', 'drills/toan2-bai-moi-8.js', 'drills/toan2-bai-moi-9.js', 'drills/toan2-bai-moi-10.js', 'drills/toan2-bai-moi-11.js', 'drills/tnxh2-bai-moi-7.js', 'drills/tnxh2-bai-moi-8.js', 'drills/tnxh2-bai-moi-9.js', 'drills/tnxh2-bai-moi-10.js', 'drills/tnxh2-tim-loi-2.js', 'drills/tnxh2-tim-loi-3.js', 'drills/tnxh2-tim-loi-4.js', 'drills/sinhhoc7-tim-loi-1.js', 'drills/sinhhoc7-tim-loi-2.js', 'drills/tnxh2-on-tap.js', 'drills/toan4-on-tap.js', 'drills/toan5-on-tap.js', 'drills/khoahoc4-on-tap.js', 'drills/khoahoc5-on-tap.js', 'drills/sinh9-on-tap.js', 'drills/vatly9-on-tap.js', 'drills/hoa9-on-tap.js', 'drills/sinh6-on-tap.js', 'drills/vatly6-on-tap.js', 'drills/hoa6-on-tap.js', 'drills/toan6-hoc-ki-1.js', 'drills/toan6-hoc-ki-2.js', 'drills/toan9-hoc-ki-1.js', 'drills/toan9-hoc-ki-2.js', 'js/drills.js', 'drills/toan3-on-cuoi-nam.js', 'drills/toan3-hoc-ki-1.js', 'drills/toan7-dinh-li-do-day.js', 'js/skill-map.js', 'js/skill-map-sinh7.js', 'js/gen.js', 'js/gen-toan3.js', 'js/today.js'].forEach(env.run);
  return env;
}
const scored = (L) => L.steps.why.blocks.filter((b) => b.question).map((b) => b.question)
  .concat(L.steps.practice.questions, L.steps.apply.questions);
const lessonsOf = (KL) => KL.courses.get('sinhhoc7').chapters.flatMap((c) => c.ids);

test('every Sinh 7 lesson is covered: each scored question belongs to exactly one skill, 2-3 skills per lesson', () => {
  const { KL } = setup();
  const skills = KL.skillMap.sinhhoc7, ids = lessonsOf(KL);
  assert.ok(ids.length >= 9);
  skills.forEach((s) => assert.ok(ids.includes(s.lesson), s.id + ': lesson ' + s.lesson + ' is in sinhhoc7'));
  for (const id of ids) {
    const L = KL.lessons[id];
    assert.ok(L, 'lesson ' + id);
    const mine = skills.filter((s) => s.lesson === id);
    assert.ok(mine.length >= 2 && mine.length <= 3, id + ': ' + mine.length + ' skills');
    const expected = scored(L).map((q) => q.id), actual = mine.flatMap((s) => s.qs);
    actual.forEach((q) => assert.ok(expected.includes(q), id + '/' + q + ' is a real scored question'));
    assert.deepEqual([...actual].sort(), [...expected].sort(), id + ': each scored question in exactly one skill');
    mine.forEach((s) => assert.ok(s.qs.length >= 2, s.id + ' has a question to practise and one to re-check'));
  }
});

test('skill ids are unique, b7- prefixed, named in both languages, and do not clash with other courses', () => {
  const { KL } = setup();
  const others = new Set(KL.today.SKILLS.filter((s) => s.course !== 'sinhhoc7').map((s) => s.id)), seen = new Set();
  KL.skillMap.sinhhoc7.forEach((s) => {
    assert.match(s.id, /^b7-[a-z0-9-]+$/);
    assert.ok(!seen.has(s.id), 'duplicate ' + s.id); seen.add(s.id);
    assert.ok(!others.has(s.id), s.id + ' clashes with another course');
    assert.ok(s.name.vi && s.name.en && !/[ăâđêôơưạảãáàặẳẵắằậẩẫấầẹẻẽéèệểễếềịỉĩíìọỏõóòộổỗốồợởỡớờụủũúùựửữứừỵỷỹýỳ]/i.test(s.name.en), s.id + ' name');
  });
});

test('start-check clusters name real Sinh 7 skills, and each cluster can ask at least one skill', () => {
  const { KL } = setup();
  const byId = new Map(KL.skillMap.sinhhoc7.map((s) => [s.id, s]));
  const clusters = KL.skillMap.clusters.sinhhoc7;
  assert.ok(clusters.length >= 3);
  assert.ok(KL.skillMap.clusters.vatly7 && KL.skillMap.clusters.hoahoc7 && KL.skillMap.clusters.toan3, 'other clusters kept');
  const cids = new Set();
  clusters.forEach((c) => {
    assert.ok(!cids.has(c.id)); cids.add(c.id);
    assert.ok(c.name.vi && c.name.en);
    c.skills.forEach((sid) => assert.ok(byId.has(sid), c.id + ': ' + sid));
    // same rule as KL.today.placementPlan: one question to ask now, two left for practice and a later re-check
    const askable = c.skills.filter((sid) => {
      const s = byId.get(sid), L = KL.lessons[s.lesson];
      const qs = scored(L).filter((q) => s.qs.includes(q.id));
      return qs.length >= 3 && qs.some((q) => q.type === 'mcq' || q.type === 'numeric');
    });
    assert.ok(askable.length >= 1, c.id + ' has an askable skill');
  });
});

test('yêu cầu cần đạt: verbatim entries, one code per skill, codes exist, other courses kept', () => {
  const { KL } = setup();
  const list = KL.skillMap.yccd.sinhhoc7, of = KL.skillMap.yccdOf.sinhhoc7;
  assert.ok(KL.skillMap.yccd.toan3 && KL.skillMap.yccd.toan3.length, 'Toán 3 yccd kept');
  assert.ok(list.length >= 8, 'one code per "Nội dung" cell of the Vật sống part');
  const codes = new Set();
  list.forEach((y, i) => {
    assert.match(y.id, /^K7-VS-\d+$/);
    assert.equal(y.id, 'K7-VS-' + (i + 1), 'codes follow the order of the text');
    assert.ok(!codes.has(y.id), 'duplicate ' + y.id); codes.add(y.id);
    assert.ok(typeof y.strand === 'string' && y.strand, y.id + ' strand');
    assert.ok(typeof y.content === 'string' && y.content, y.id + ' content');
    assert.ok(Array.isArray(y.vi) && y.vi.length, y.id + ' vi is a non-empty list');
    y.vi.forEach((v) => assert.ok(typeof v === 'string' && v.trim().length > 0, y.id + ' sentence'));
    assert.equal(typeof y.checked, 'boolean');
  });
  const skills = KL.skillMap.sinhhoc7;
  assert.equal(skills.length, 52);   // + 2 của b7-tree-rings; 22 + 2 của Bài 21 (b7-metabolism, PR #54) + 10 của năm bài liên môn (b7-meal-energy, b7-seed-germination, b7-fish-tank, b7-leaf-water, b7-cutting-roots) + 4 của b7-light-bend, b7-height-chart (L37-7, L37-8) + 2 của b7-egg-incubator (L378-LM6) + 4 của b7-sweat-refill, b7-dragonfruit-lights (L377-LM7) + 2 của b7-water-budget (L37-CODEX-09) + 4 của b7-dog-bite, b7-sting-insects (L-NEON-04)
  assert.deepEqual([...Object.keys(of)].sort(), [...skills.map((s) => s.id)].sort(), 'every skill has a code');
  Object.keys(of).forEach((sid) => assert.ok(codes.has(of[sid]), sid + ' -> ' + of[sid] + ' is a real code'));
  skills.forEach((s) => assert.equal(s.yccd, of[s.id]));
});
