/* "Hôm nay học gì?" (js/today.js), pilot for Toán 7: the skill table, the picking rules, the follow-up question
 * a few days after a fix, the parent rows, profile separation and the store round trip. Fake profiles only. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, memoryStorage } = require('./helpers');

const NOW = '2027-01-10T09:00:00';
/* fresh: keep "Con đang ở đâu?" pending; otherwise both fake profiles have skipped it, as the older tests assume. */
function setup(storage, fresh) {
  const env = load({ lessons: true, exams: true, now: NOW, storage });
  ['js/skill-map.js', 'js/gen.js', 'js/gen-toan3.js', 'js/today.js'].forEach(env.run);
  const KL = env.KL, p7 = KL.store.profile('p7'), p3 = KL.store.profile('p3');
  if (!fresh) [p7, p3].forEach((p) => { if (!KL.today.placement(p)) KL.today.skipWhere(p, KL.today.courseOf(p)); });
  return Object.assign(env, { T: KL.today, p7, p3 });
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

test('new grade-7 profile: after skipping "Con đang ở đâu?", start the first Toán 7 lesson; grade 3 has the card too', () => {
  const { KL, T, p7, p3 } = setup();
  const tip = T.pick(p7);
  assert.equal(tip.kind, 'start');
  assert.equal(tip.href, '#/lesson/' + tip.lesson);
  assert.equal(KL.mastery.state(p7, tip.lesson), 'available');
  assert.match(tip.reason.vi, /^Bắt đầu Toán 7 với bài “.+”, khoảng \d+ phút\.$/);
  assert.equal(T.applies(p7), true); assert.equal(T.applies(p3), true);
  const t3 = T.pick(p3);
  assert.equal(t3.kind, 'start');
  assert.match(t3.reason.vi, /^Bắt đầu Toán 3 với bài “.+”/);
  assert.equal(KL.nodes[t3.lesson].grade, 3);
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

test('Toán 7 mock exam mistakes count too: a tagged question names its skill, an untagged one falls back to the exam', () => {
  const { KL, T, p7 } = setup();
  wrong(KL, p7, 'exam:toan7-t1', 'm7-find-x');
  let tip = T.pick(p7);
  assert.equal(tip.kind, 'drill'); assert.equal(tip.href, '#/drill/exam%3Atoan7-t1'); assert.equal(tip.skill, 'prop-cross');
  assert.equal(tip.reason.vi, 'Con còn nhầm nhân chéo trong tỉ lệ thức. Luyện 1 câu, khoảng 2 phút.');
  KL.guard.markFixed(p7, 'exam:toan7-t1', 'm7-find-x');
  // Every Toán 7 exam question has a skill now (06/12): untag one to stand for a topic without a lesson.
  delete KL.skillMap.tags['exam:toan7-t2']['m7-mono-div'];
  wrong(KL, p7, 'exam:toan7-t2', 'm7-mono-div');
  tip = T.pick(p7);
  assert.equal(tip.skill, 'lesson:exam:toan7-t2');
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

test('no variant when the bank has no other question of that skill', () => {
  const { KL, T, p7 } = setup();
  wrong(KL, p7, 'm7-triangle-sides', 'p-perp');
  KL.guard.markFixed(p7, 'm7-triangle-sides', 'p-perp');
  // tri-perp now has other questions (06/12): the re-check uses one of them, never p-perp itself.
  const f = T.noteFixed(p7, 'm7-triangle-sides', 'p-perp');
  assert.ok(f && f.q !== 'p-perp' && T.skill('tri-perp').qs.includes(f.q), JSON.stringify(f));
  // A skill whose other questions are missing from the bank books nothing.
  const real = KL.guard.findQuestion;
  KL.guard.findQuestion = (lesson, q) => (lesson === 'm7-triangle-sides' && q !== 'p-perp' ? null : real(lesson, q));
  try {
    p7.today.followups = [];
    assert.equal(T.noteFixed(p7, 'm7-triangle-sides', 'p-perp'), null);
  } finally { KL.guard.findQuestion = real; }
  assert.equal(T.noteFixed(p7, 'b7-photosynthesis', 'x'), null, 'outside the math courses');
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

/* ---------- Toán 3, start check, evidence, mixed re-check (lộ trình PR A) ---------- */
const M3 = (KL) => KL.graph.forGrade(3).filter((id) => KL.nodes[id].subject === 'math' && KL.lessons[id]);

test('Toán 3 skill table: every question of every Toán 3 lesson belongs to exactly one skill', () => {
  const { KL, T } = setup();
  const seen = {};
  T.SKILLS.filter((s) => s.course === 'toan3').forEach((s) => s.qs.forEach((q) => { seen[s.lesson + '/' + q] = s.id; }));
  assert.ok(M3(KL).length >= 14);
  M3(KL).forEach((id) => {
    const st = KL.lessons[id].steps;
    st.why.blocks.filter((b) => b.type === 'check').map((b) => b.question).concat(st.practice.questions, st.apply.questions)
      .forEach((q) => assert.ok(seen[id + '/' + q.id], 'unmapped Toán 3 question ' + id + '/' + q.id));
  });
});

test('a fresh profile is offered "Con đang ở đâu?" first; skipping it gives the first lesson; an older profile never sees it', () => {
  const { KL, T, p7, p3 } = setup(undefined, true);
  for (const p of [p3, p7]) {
    const tip = T.pick(p);
    assert.equal(tip.kind, 'where'); assert.equal(tip.href, '#/today/where');
    assert.equal(tip.count, T.placementPlan(T.courseOf(p)).length);
    assert.match(tip.reason.vi, /^Con đang ở đâu\? Làm 6 câu ngắn/);
    T.skipWhere(p, T.courseOf(p));
    assert.equal(T.pick(p).kind, 'start');
  }
  const { T: T2, KL: KL2, p7: q7 } = setup(undefined, true);
  KL2.mastery.start(q7, M7(KL2)[0]);   // progress from before this feature: keep it, do not test again
  assert.equal(T2.pick(q7).kind, 'resume');
});

test('start check plan: numbers and operations to 100 000 for Toán 3, clusters of the card for Toán 7; each skill keeps 2 more questions', () => {
  const { T } = setup();
  const p3 = T.placementPlan('toan3'), p7 = T.placementPlan('toan7');
  assert.deepEqual(Array.from(p3, (x) => x.cluster), ['n100k', 'n100k', 'as100k', 'as100k', 'md100k', 'md100k']);
  assert.ok(p3.every((x) => /^m3-(numbers|ops|muldiv)-100000$/.test(x.lesson)));
  assert.deepEqual([...new Set(p7.map((x) => x.cluster))], ['rational', 'proportion', 'polynomial']);
  [...p3, ...p7].forEach((x) => {
    assert.ok(x.question && x.question.prompt, x.skill + ' has a question');
    assert.ok(T.poolOf(T.skill(x.skill)).filter((y) => y.q !== x.q).length >= 2, x.skill + ' keeps 2 questions for practice and re-check');
  });
});

test('after the start check: at most 3 skills, missed ones first, each with a short Vietnamese reason and a practice link', () => {
  const { T, p3 } = setup(undefined, true);
  const plan = T.placementPlan('toan3');
  const answers = plan.map((x, i) => ({ skill: x.skill, cluster: x.cluster, q: x.q, ok: i !== 2 }));   // only o5-add wrong
  const recs = T.saveWhere(p3, 'toan3', answers);
  assert.ok(recs.length >= 1 && recs.length <= 3);
  assert.equal(recs[0].skill, 'o5-add'); assert.equal(recs[0].kind, 'missed');
  assert.match(recs[0].reason.vi, /^Câu về phép cộng có nhớ trong phạm vi 100 000 con chưa làm đúng\. Luyện 3 câu ngắn/);
  assert.ok(recs.slice(1).every((r) => r.kind === 'next'), 'all-right clusters offer their next skill');
  assert.ok(!recs.some((r) => r.skill.startsWith('o5-') && r.kind === 'next'), 'a cluster with a miss offers nothing harder');
  const tip = T.pick(p3);
  assert.equal(tip.kind, 'skill'); assert.equal(tip.href, '#/today/skill/o5-add');
  assert.equal(T.skillStatus(p3, 'o5-add').status, 'needs');
  assert.equal(T.skillStatus(p3, 'n5-read').status, 'unknown', 'one right answer is not enough: needs more checking');
  /* practising it moves the card on to the next proposed skill */
  T.addEvidence(p3, 'o5-add', { r: 'solo', q: 'p-add', lesson: 'm3-ops-100000', src: 'skill' });
  assert.notEqual(T.pick(p3).skill, 'o5-add');
});

test('evidence: on its own, after a hint, still to practise, later re-check; older profiles only from the mistake log', () => {
  const { KL, T, p3, p7 } = setup();
  const L = 'm3-numbers-100000';
  T.noteAnswer(p3, L, 'p-read', { first: true, tries: 1, done: true });
  assert.equal(T.skillStatus(p3, 'n5-read').status, 'unknown');
  T.noteAnswer(p3, L, 'p-write', { first: false, tries: 1, done: false });
  assert.equal(T.skillStatus(p3, 'n5-read').status, 'needs');
  T.noteAnswer(p3, L, 'p-write', { first: false, tries: 2, done: true });
  let st = T.skillStatus(p3, 'n5-read');
  assert.equal(st.status, 'hint'); assert.equal(st.hint, 1); assert.equal(st.miss, 0);
  T.noteAnswer(p3, L, 'p-value', { first: true, tries: 1, done: true });
  T.noteAnswer(p3, L, 'p-expand', { first: true, tries: 1, done: true });
  assert.equal(T.skillStatus(p3, 'n5-read').status, 'solid');
  T.addEvidence(p3, 'n5-read', { r: 're-miss', q: 'a-line', lesson: L, src: 'variant' });
  st = T.skillStatus(p3, 'n5-read');
  assert.equal(st.status, 'needs'); assert.deepEqual(st.recheck.ok, false);
  /* untagged lesson (every real lesson is now tagged): nothing */
  assert.equal(T.noteAnswer(p3, 'no-such-lesson', 'p-x', { first: true, tries: 1 }), null);
  /* an older profile: lesson progress alone says nothing; an open mistake says "needs" */
  KL.mastery.start(p7, 'm7-polynomial');
  assert.equal(T.skillStatus(p7, 'poly-value').status, 'unknown');
  wrong(KL, p7, 'm7-polynomial', 'p-value');
  st = T.skillStatus(p7, 'poly-value');
  assert.equal(st.status, 'needs'); assert.equal(st.legacy, true);
  KL.guard.markFixed(p7, 'm7-polynomial', 'p-value');
  assert.equal(T.skillStatus(p7, 'poly-value').status, 'unknown', 'fixed, but not checked again: more checking needed');
});

test('practice session: re-check booked with ANOTHER question 3 days later, the result becomes a re-check evidence', () => {
  const { T, p3 } = setup();
  const s = T.skill('m5-div');
  const qs = T.chooseQuestions(p3, s, T.SESSION);
  assert.equal(qs.length, 3);
  qs.forEach((x) => T.addEvidence(p3, s.id, { r: 'solo', q: x.q, lesson: x.lesson, src: 'skill' }));
  const f = T.afterSession(p3, s.id, qs.map((x) => x.q));
  assert.ok(f && !qs.some((x) => x.q === f.q), 'another question');
  assert.equal(T.afterSession(p3, s.id, []), null, 'one open re-check per skill');
  const tip = T.pick(p3, day(3));
  assert.equal(tip.kind, 'variant'); assert.match(tip.reason.vi, /^Mấy hôm trước con đã luyện chia số có năm chữ số/);
  T.recordFollowup(p3, f, true, day(3));
  assert.equal(T.skillStatus(p3, s.id).recheck.ok, true);
  assert.equal(T.skillStatus(p3, s.id).status, 'solid');
});

test('mixed re-check: skills done right 3+ days ago, one per lesson, new questions first', () => {
  const { T, p3 } = setup();
  const ids = ['n5-read', 'o5-add', 'm5-mul', 'n5-compare'];
  ids.forEach((sid) => { const s = T.skill(sid); T.addEvidence(p3, sid, { r: 'solo', q: s.qs[0], lesson: s.lesson, src: 'skill', at: day(-4) }); });
  const mix = T.mixCandidates(p3, 'toan3');
  assert.deepEqual(Array.from(mix, (s) => s.lesson).sort(), ['m3-muldiv-100000', 'm3-numbers-100000', 'm3-ops-100000']);
  const tip = T.pick(p3);
  assert.equal(tip.kind, 'mix'); assert.equal(tip.href, '#/today/mix'); assert.equal(tip.count, 3);
  mix.forEach((s) => assert.notEqual(T.chooseQuestions(p3, s, 1)[0].q, s.qs[0], 'not the question answered last'));
  /* too recent: no mix */
  const { T: T2, p3: q3 } = setup();
  ids.forEach((sid) => { const s = T2.skill(sid); T2.addEvidence(q3, sid, { r: 'solo', q: s.qs[0], lesson: s.lesson, src: 'skill', at: day(-1) }); });
  assert.notEqual(T2.pick(q3).kind, 'mix');
});

test('mock exams feed the evidence: tagged questions only; the most-missed skill comes first', () => {
  const { KL, T, p3 } = setup();
  const exam = KL.mockExams.get('toan3-t3');
  KL.mockExams.start(p3, exam);
  KL.mockExams.items(exam).forEach((it) => {
    const right = it.question.options.findIndex((o) => o.correct);
    const miss = /^t3-(add5|mental|round1000)$/.test(it.key);
    KL.mockExams.pick(p3, exam, it.key, miss ? (right + 1) % it.question.options.length : right);
  });
  const out = KL.mockExams.submit(p3, exam);
  assert.equal(out.result.wrong.length, 3);
  const ex = T.examSkills(exam, out.result);
  assert.equal(ex.skills[0].skill, 'o5-add'); assert.equal(ex.skills[0].wrong, 2);
  assert.equal(ex.untagged.length, 0);
  assert.equal(T.skillStatus(p3, 'o5-add').status, 'needs');
  assert.equal(T.evidence(p3)['n5-read'].length, 6);
  assert.ok(T.evidence(p3)['n5-read'].every((e) => e.src === 'exam' && e.r === 'solo'));
});

test('two children on one device: start check, evidence and re-checks stay in their own profile', () => {
  const storage = memoryStorage();
  let env = setup(storage, true);
  env.T.saveWhere(env.p3, 'toan3', env.T.placementPlan('toan3').map((x) => ({ skill: x.skill, cluster: x.cluster, q: x.q, ok: false })));
  env.KL.store.save();
  env = setup(storage, true);
  assert.equal(env.T.pick(env.p7).kind, 'where', 'the grade-7 child is still new');
  assert.equal(env.T.pick(env.p3).kind, 'skill');
  assert.equal(Object.keys(env.T.evidence(env.p7)).length, 0);
  assert.equal(Object.keys(env.T.evidence(env.p3)).length, 6);
});

/* ---------- parent report and exam -> practice (lộ trình PR B) ---------- */
test('parent report: can do alone, repeating mistakes, last re-check, next step; little data says "check more"', () => {
  const { KL, T, p3, p7 } = setup();
  let r = T.report(p3);
  assert.equal(r.course, 'toan3'); assert.equal(r.solid.length, 0); assert.equal(r.repeating.length, 0); assert.equal(r.lastReview, null);
  assert.ok(r.seen < 2, 'a new profile has too little data');
  assert.equal(r.next.kind, 'start');
  const s = T.skill('n5-round');
  ['p-round-sort', 'p-whatif', 'a-crowd'].forEach((q) => T.addEvidence(p3, 'n5-round', { r: 'solo', q, lesson: s.lesson, src: 'skill', at: day(-5) }));
  wrong(KL, p3, 'm3-ops-100000', 'p-add-error'); wrong(KL, p3, 'm3-ops-100000', 'p-add');
  T.noteAnswer(p3, 'm3-ops-100000', 'p-add', { first: false, tries: 1, done: false });
  T.addEvidence(p3, 'o5-sub', { r: 're-miss', q: 'a-check', lesson: 'm3-ops-100000', src: 'mix', at: day(-1) });
  r = T.report(p3);
  assert.deepEqual(Array.from(r.solid, (x) => x.skill), ['n5-round']);
  assert.equal(r.repeating[0].skill, 'o5-add'); assert.equal(r.repeating[0].open, 2);
  assert.equal(r.lastReview.skill, 'o5-sub'); assert.equal(r.lastReview.ok, false); assert.equal(r.lastReview.kind, 'mix');
  assert.equal(r.next.kind, 'drill'); assert.equal(r.next.skill, 'o5-add');
  /* the other child is untouched */
  const r7 = T.report(p7);
  assert.equal(r7.course, 'toan7'); assert.equal(r7.solid.length + r7.repeating.length, 0); assert.equal(r7.lastReview, null);
});

test('an old grade-7 profile (lessons done, mistakes, no evidence): progress kept, skills only from the mistake log', () => {
  const { KL, T, p7 } = setup();
  const id = 'm7-polynomial';
  KL.mastery.start(p7, id);
  KL.STEPS.forEach((s) => KL.mastery.stepDone(p7, id, s));
  const before = JSON.stringify(p7.lessons[id]);
  wrong(KL, p7, id, 'p-value'); wrong(KL, p7, id, 'p-value');
  const r = T.report(p7);
  assert.equal(JSON.stringify(p7.lessons[id]), before, 'lesson progress untouched');
  assert.equal(r.solid.length, 0, 'finished lessons alone prove no skill');
  assert.equal(r.repeating[0].skill, 'poly-value');
});

test('exam result: tagged questions name their lesson for "Xem lại bài"; untagged ones have none', () => {
  const { KL } = setup();
  const items = KL.mockExams.items(KL.mockExams.get('toan7-t2'));
  assert.equal(items.find((it) => it.key === 'm7-value').review, 'm7-polynomial');
  assert.equal(items.find((it) => it.key === 'm7-mono-div').review, 'm7-polynomial-division');
  delete KL.skillMap.tags['exam:toan7-t2']['m7-mono-div'];   // a topic without a lesson: no "Xem lại bài"
  assert.equal(KL.mockExams.items(KL.mockExams.get('toan7-t2')).find((it) => it.key === 'm7-mono-div').review, null);
});

for (const [grade, lesson, base, target] of [
  [3, 'm3-muldiv-100000', 'md-rem', 'm5-div'],
  [7, 'm7-proportional', 'prop-cross', 'pq-direct']
]) test('skill bridge grade ' + grade + ' uses distinct questions and follows recovery', () => {
  const env = setup(), { T } = env, p = env['p' + grade];
  const read = () => T.bridge(p, lesson);
  const add = (skill, q, r = 'miss', src = 'lesson') => T.addEvidence(p, skill, { q, r, src });
  add(target, 'a'); add(target, 'a'); add(target, 'b', 'miss', 'exam');
  assert.equal(read(), null);
  add(target, 'b');
  assert.equal(read().state, 'check');
  assert.equal(read().next, base);
  assert.equal(T.bridge(env[grade === 3 ? 'p7' : 'p3'], lesson), null);
  add(base, 'c'); add(base, 'd');
  assert.equal(read().state, 'review');
  add(base, 'e', 'hint');
  assert.equal(read().state, 'check');
  add(base, 'f', 'solo'); add(base, 'g', 'solo');
  assert.equal(read().next, target);
  add(target, 'h', 're-ok');
  assert.equal(read(), null);
});
