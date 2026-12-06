/* "Hôm nay học gì?" (js/today.js), pilot for Toán 7: the skill table, the picking rules, the follow-up question
 * a few days after a fix, the parent rows, profile separation and the store round trip. Fake profiles only. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, memoryStorage } = require('./helpers');

const NOW = '2027-01-10T09:00:00';
function setup(storage) {
  const env = load({ lessons: true, exams: true, now: NOW, storage });
  env.run('js/today.js');
  const KL = env.KL;
  return Object.assign(env, { T: KL.today, p7: KL.store.profile('p7'), p3: KL.store.profile('p3') });
}
const day = (n) => new Date(new Date(NOW).getTime() + n * 864e5);
const M7 = (KL) => KL.graph.forGrade(7).filter((id) => KL.nodes[id].subject === 'math' && KL.lessons[id]);
function wrong(KL, p, lesson, q, at) {
  const e = KL.guard.logMistake(p, { lesson, step: 'practice', q, opt: 0, type: 'mcq' });
  if (at) e.t = at.toISOString();
  return e;
}
function seenCard(KL, p, lesson, cardId, due) {
  const rec = KL.srs.ensure(p, lesson, cardId);
  rec.seen = 1; rec.fsrs.due = due.toISOString();
  return rec;
}

test('skill table: every question id exists, each Toán 7 question belongs to exactly one skill', () => {
  const { KL, T } = setup();
  const seen = {};
  T.SKILLS.forEach((s) => {
    assert.ok(KL.lessons[s.lesson], s.id + ': lesson ' + s.lesson);
    assert.ok(s.name.vi && s.name.en && !/[ăâđêôơư]/i.test(s.name.en), s.id + ' bilingual');
    s.qs.forEach((q) => {
      const hit = KL.guard.findQuestion(s.lesson, q);
      assert.ok(hit && hit.q, s.id + ': ' + s.lesson + '/' + q + ' exists');
      assert.ok(!seen[s.lesson + '/' + q], s.lesson + '/' + q + ' is in two skills');
      seen[s.lesson + '/' + q] = s.id;
    });
  });
  M7(KL).forEach((id) => {
    const st = KL.lessons[id].steps;
    const qs = st.why.blocks.filter((b) => b.type === 'check').map((b) => b.question).concat(st.practice.questions, st.apply.questions);
    qs.forEach((q) => assert.ok(seen[id + '/' + q.id], 'unmapped Toán 7 question ' + id + '/' + q.id));
  });
});

test('new grade-7 profile: start the first Toán 7 lesson; grade 3 is outside the pilot', () => {
  const { KL, T, p7, p3 } = setup();
  const tip = T.pick(p7);
  assert.equal(tip.kind, 'start');
  assert.equal(tip.href, '#/lesson/' + tip.lesson);
  assert.equal(KL.mastery.state(p7, tip.lesson), 'available');
  assert.match(tip.reason.vi, /^Bắt đầu Toán 7 với bài “.+”, khoảng \d+ phút\.$/);
  assert.equal(T.applies(p7), true); assert.equal(T.applies(p3), false);
});

test('a lesson half done: continue at the first step not done', () => {
  const { KL, T, p7 } = setup();
  const id = T.pick(p7).lesson;
  KL.mastery.start(p7, id);
  ['hook', 'explore'].forEach((s) => KL.mastery.stepDone(p7, id, s));
  const tip = T.pick(p7);
  assert.equal(tip.kind, 'resume');
  assert.equal(tip.href, '#/lesson/' + id + '/why');
  assert.match(tip.reason.vi, /đang học dở bài .+ tới bước Vì sao\?/);
});

test('open mistakes beat everything else: the heaviest skill, with the number of questions and minutes', () => {
  const { KL, T, p7 } = setup();
  const id = T.pick(p7).lesson;
  KL.mastery.start(p7, id);
  wrong(KL, p7, 'm7-polynomial', 'p-error'); wrong(KL, p7, 'm7-polynomial', 'p-value'); wrong(KL, p7, 'm7-polynomial', 'p-value');
  wrong(KL, p7, 'm7-angles', 'p-bisect', day(-40));   // old and single: lighter
  const tip = T.pick(p7);
  assert.equal(tip.kind, 'drill');
  assert.equal(tip.skill, 'poly-value');
  assert.equal(tip.href, '#/drill/m7-polynomial');
  assert.equal(tip.count, 2);   // the drill asks the two open questions of that lesson
  assert.equal(tip.reason.vi, 'Con còn nhầm dấu khi thay số âm vào đa thức. Luyện 2 câu, khoảng 3 phút.');
  assert.ok(!/[ăâđêôơư]/i.test(tip.reason.en));
  /* fixing them hands over to the next skill */
  KL.guard.markFixed(p7, 'm7-polynomial', 'p-error'); KL.guard.markFixed(p7, 'm7-polynomial', 'p-value');
  assert.equal(T.pick(p7).skill, 'ang-bisect');
  /* other subjects and grades never drive the Toán 7 card */
  KL.guard.markFixed(p7, 'm7-angles', 'p-bisect');
  wrong(KL, p7, 'b7-photosynthesis', KL.lessons['b7-photosynthesis'].steps.practice.questions[0].id);
  assert.equal(T.pick(p7).kind, 'resume');
});

test('Toán 7 mock exam mistakes count too (skill falls back to the exam)', () => {
  const { KL, T, p7 } = setup();
  const exam = KL.mockExams.get('toan7-t1');
  const qid = KL.mockExams.items(exam).find((it) => !it.lesson).key;
  wrong(KL, p7, 'exam:toan7-t1', qid);
  const tip = T.pick(p7);
  assert.equal(tip.kind, 'drill'); assert.equal(tip.href, '#/drill/exam%3Atoan7-t1');
  assert.match(tip.reason.vi, /^Con còn nhầm phần “.+”\. Luyện 1 câu, khoảng 2 phút\.$/);
});

test('many due cards come before a half-done lesson; a few come after it', () => {
  const { KL, T, p7 } = setup();
  const ids = M7(KL);
  const id = T.pick(p7).lesson;
  KL.mastery.start(p7, id); KL.mastery.stepDone(p7, id, 'hook');
  const cards = [];
  ids.forEach((l) => KL.lessons[l].steps.review.cards.forEach((c) => cards.push([l, c.id])));
  cards.slice(0, 2).forEach(([l, c]) => seenCard(KL, p7, l, c, day(-1)));
  assert.equal(T.pick(p7).kind, 'resume');
  cards.slice(2, T.MANY_DUE).forEach(([l, c]) => seenCard(KL, p7, l, c, day(-1)));
  const tip = T.pick(p7);
  assert.equal(tip.kind, 'review'); assert.equal(tip.count, T.MANY_DUE); assert.equal(tip.href, '#/review');
  assert.match(tip.reason.vi, /^Có 5 thẻ Toán 7 của \d+ bài đến hạn ôn\./);
  /* cards of another subject do not count */
  const bio = KL.lessons['b7-photosynthesis'].steps.review.cards;
  bio.forEach((c) => seenCard(KL, p7, 'b7-photosynthesis', c.id, day(-1)));
  assert.equal(T.pick(p7).count, T.MANY_DUE);
});

test('a fix in a drill schedules ANOTHER question of the same skill 3 days later; the result reaches the parent rows', () => {
  const { KL, T, p7 } = setup();
  wrong(KL, p7, 'm7-polynomial', 'p-error', day(-1));
  KL.guard.markFixed(p7, 'm7-polynomial', 'p-error');
  const f = T.noteFixed(p7, 'm7-polynomial', 'p-error');
  assert.ok(f);
  assert.notEqual(f.q, 'p-error');
  assert.ok(T.SKILLS.find((s) => s.id === 'poly-value').qs.includes(f.q), 'same skill');
  assert.equal(new Date(f.dueAt) - new Date(f.fixedAt), 3 * 864e5);
  assert.equal(T.noteFixed(p7, 'm7-polynomial', 'p-error'), null, 'one open follow-up per skill');
  assert.notEqual(T.pick(p7).kind, 'variant', 'not due yet');
  assert.equal(T.stuckSkills(p7)[0].followup, f);
  assert.equal(T.pick(p7, day(3)).kind, 'variant');
  assert.match(T.pick(p7, day(3)).reason.vi, /đã sửa lỗi dấu khi thay số âm vào đa thức\. Làm 1 câu mới/);
  T.recordFollowup(p7, f, true, day(3));
  assert.notEqual(T.pick(p7, day(3)).kind, 'variant');
  const row = T.stuckSkills(p7).find((r) => r.skill === 'poly-value');
  assert.equal(row.open, 0); assert.equal(row.wrong, 1); assert.equal(row.followup.result.first, true);
});

test('no variant when the bank has no other question of that skill (p-perp is alone)', () => {
  const { KL, T, p7 } = setup();
  wrong(KL, p7, 'm7-triangle-sides', 'p-perp');
  KL.guard.markFixed(p7, 'm7-triangle-sides', 'p-perp');
  assert.equal(T.noteFixed(p7, 'm7-triangle-sides', 'p-perp'), null);
  assert.equal(T.noteFixed(p7, 'b7-photosynthesis', 'x'), null, 'outside Toán 7');
});

test('profiles stay apart, and the follow-ups survive a save and reload', () => {
  const storage = memoryStorage();
  let env = setup(storage);
  wrong(env.KL, env.p7, 'm7-proportion', 'p-x');
  env.KL.guard.markFixed(env.KL.store.profile('p7'), 'm7-proportion', 'p-x');
  const f = env.T.noteFixed(env.p7, 'm7-proportion', 'p-x');
  assert.ok(f);
  env.KL.store.save();
  assert.equal((env.p3.today.followups || []).length, 0, 'the grade-3 profile has nothing');
  env = setup(storage);
  assert.equal(env.p7.today.followups.length, 1);
  assert.equal(env.p7.today.followups[0].q, f.q);
  assert.equal(env.T.pick(env.p7, day(3)).kind, 'variant');
  assert.equal(env.T.stuckSkills(env.p3).length, 0);
});
