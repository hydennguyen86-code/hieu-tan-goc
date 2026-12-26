/* Khung thi thử học kỳ 2 (js/mock-exams.js): chấm điểm, đếm giờ, khóa theo tháng, lưu lượt làm,
 * câu sai vào "Lỗi hay sai", Huy chương Vàng, và validate báo lỗi khi đề sai cấu trúc. Nội dung từng đề: tests/exams-t1.test.js. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

/** deepEqual across the vm realm (objects built inside the app context have other prototypes). */
function same(a, b, msg) { assert.deepEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg); }
const SVG = '<svg viewBox="0 0 400 220"><rect width="10" height="10"/></svg>';
function bi(vi, en) { return { vi, en }; }
function mcq(id, opts) {
  opts = opts || {};
  const q = { id, type: 'mcq', kind: 'compute', prompt: bi('Câu ' + id + '?', 'Question ' + id + '?'), explain: bi('Vì thế này.', 'Because.'),
    options: [
      { text: bi('Một', 'One'), feedback: bi('Đúng.', 'Right.'), correct: true },
      { text: bi('Hai', 'Two'), feedback: bi('Sai vì hai.', 'Wrong: two.') },
      { text: bi('Ba', 'Three'), feedback: bi('Sai vì ba.', 'Wrong: three.') }
    ] };
  if (opts.figure) q.figure = { svg: SVG, alt: bi('Hình', 'Picture') };
  return q;
}
/** A valid grade-3 exam: n questions, the first third with pictures. */
function young(n, extra) {
  const items = [];
  for (let i = 0; i < n; i++) items.push(mcq('q' + i, { figure: i < Math.ceil(n / 3) }));
  return Object.assign({ id: 'toan3-t9', course: 'toan3', grade: 3, month: 2, minutes: 30, title: bi('Đề thử', 'Test'),
    groups: [{ title: bi('Phần 1', 'Part 1'), items: items.slice(0, 5) }, { title: bi('Phần 2', 'Part 2'), items: items.slice(5) }] }, extra || {});
}
function old(n, written, extra) {
  const items = [];
  for (let i = 0; i < n; i++) items.push(mcq('q' + i));
  const w = [];
  for (let i = 0; i < written; i++) w.push({ id: 'w' + i, points: 1, prompt: bi('Bài ' + i, 'Problem ' + i), solution: bi('Lời giải', 'Solution') });
  return Object.assign({ id: 'toan7-t9', course: 'toan7', grade: 7, month: 3, minutes: 45, title: bi('Đề thử', 'Test'),
    groups: [{ title: bi('Phần 1', 'Part 1'), items }], written: w }, extra || {});
}
function setup(now) {
  const env = load({ lessons: true, exams: true, now: now || '2027-01-10T09:00:00' });
  return Object.assign(env, { M: env.KL.mockExams });
}
function allRight(M, exam) {
  const picks = {};
  M.items(exam).forEach((it) => { picks[it.key] = it.question.options.findIndex((o) => o.correct); });
  return picks;
}

test('the exams for all five months are registered, valid, and listed by month for their course', () => {
  const { M } = setup();
  ['toan3', 'tnxh3', 'toan7', 'khtn7', 'toan8', 'khtn8', 'toan6', 'toan9', 'khtn6', 'khtn9'].forEach((course) => {
    const rows = M.forCourse(course);
    same(rows.map((r) => r.month), [1, 2, 3, 4, 5]);
    assert.ok(rows.every((r) => r.scope && r.scope.vi && r.scope.en), 'every month has a planned scope');
    [1, 2, 3, 4, 5].forEach((month) => {
      const exam = M.get(course + '-t' + month);
      assert.ok(exam, course + '-t' + month);
      same(M.validate(exam), [], exam.id);
      assert.equal(exam.month, month);
      assert.equal(rows[month - 1].exam, exam);
    });
  });
  same(Object.keys(M.PLAN).sort(), ['khtn6', 'khtn7', 'khtn8', 'khtn9', 'tnxh3', 'toan3', 'toan6', 'toan7', 'toan8', 'toan9']);
});

test('grading: score out of 10, parts, unanswered questions count as wrong', () => {
  const { M } = setup();
  const exam = young(16);
  const picks = allRight(M, exam);
  let g = M.grade(exam, picks);
  assert.equal(g.right, 16); assert.equal(g.score10, 10); assert.equal(g.wrong.length, 0);
  same(g.parts, [{ right: 5, total: 5 }, { right: 11, total: 11 }]);
  picks.q0 = 1;             // wrong choice
  delete picks.q6;          // unanswered
  g = M.grade(exam, picks);
  assert.equal(g.right, 14); assert.equal(g.unanswered, 1);
  assert.equal(g.score10, 8.8);   // 14/16 * 10 = 8.75 -> 8.8
  same(g.parts, [{ right: 4, total: 5 }, { right: 10, total: 11 }]);
  same(g.wrong.map((w) => [w.lesson, w.q, w.opt]), [['exam:toan3-t9', 'q0', 1], ['exam:toan3-t9', 'q6', null]]);
  assert.equal(M.grade(exam, {}).score10, 0);
  same(M.num(8.75), { vi: '8,75', en: '8.75' });
});

test('grading: grade 7 splits multiple choice and self-marked written points', () => {
  const { M } = setup();
  const exam = old(20, 3);   // 3 written x 1 point -> 7 points multiple choice
  same(M.points(exam), { written: 3, mcq: 7 });
  const picks = allRight(M, exam);
  picks.q1 = 2; picks.q2 = 2; picks.q3 = 2; picks.q4 = 2; picks.q5 = 2;   // 15/20 right
  let g = M.grade(exam, picks);
  assert.equal(g.mcqScore, 5.25); assert.equal(g.score10, 5.3);   // 15 * 7/20 = 5.25
  g = M.grade(exam, picks, { w0: 'full', w1: 'half', w2: 'none' });
  assert.equal(g.writtenScore, 1.5); assert.equal(g.writtenMarked, 3); assert.equal(g.score10, 6.8);   // 5.25 + 1.5 = 6.75
  g = M.grade(exam, allRight(M, exam), { w0: 'full', w1: 'full', w2: 'full' });
  assert.equal(g.score10, 10);
});

test('clock: elapsed, remaining and "over time"', () => {
  const { M } = setup();
  const exam = young(15);
  const attempt = { started: '2027-01-10T09:00:00.000Z' };
  let c = M.clock(attempt, exam, new Date('2027-01-10T09:12:30.000Z'));
  same(c, { elapsed: 750, limit: 1800, remaining: 1050, over: false });
  c = M.clock(attempt, exam, new Date('2027-01-10T09:30:00.000Z'));
  assert.equal(c.over, false, 'exactly on the limit is still on time');
  c = M.clock(attempt, exam, new Date('2027-01-10T09:31:05.000Z'));
  assert.equal(c.over, true); assert.equal(c.remaining, -65);
  assert.equal(M.mmss(c.remaining), '1:05'); assert.equal(M.mmss(1800), '30:00'); assert.equal(M.mmss(9), '0:09');
  assert.equal(M.clock(attempt, exam, new Date('2027-01-10T08:59:00.000Z')).elapsed, 0, 'a clock set back never goes negative');
});

test('month lock: an exam opens on the 1st of its month; parents can open early', () => {
  const { M, KL } = setup('2026-12-20T10:00:00');
  const p = KL.store.profile('p3');
  const jan = M.get('toan3-t1'), feb = young(15);
  assert.equal(M.unlockDate(jan).getTime(), new Date(2027, 0, 1).getTime());
  assert.equal(M.isOpen(p, jan), false);
  assert.equal(M.status(p, jan), 'locked');
  assert.equal(M.isOpen(p, jan, new Date(2026, 11, 31, 23, 59)), false);
  assert.equal(M.isOpen(p, jan, new Date(2027, 0, 1, 0, 0)), true);
  assert.equal(M.isOpen(p, feb, new Date(2027, 0, 31)), false, 'February is still locked in January');
  assert.equal(M.isOpen(p, feb, new Date(2027, 1, 1)), true);
  p.mock.early = true;
  assert.equal(M.isOpen(p, feb, new Date(2026, 11, 20)), true, 'parent opened tests early');
  p.mock.early = false; p.unlockAll = true;
  assert.equal(M.isOpen(p, feb, new Date(2026, 11, 20)), true, '"unlock every lesson" also opens tests');
});

test('an attempt: start, pick, stable option order, submit, history', () => {
  const { M, KL } = setup();
  const p = KL.store.profile('p3'), exam = M.get('toan3-t1');
  assert.equal(M.status(p, exam), 'new');
  const cur = M.start(p, exam, new Date('2027-01-10T09:00:00Z'));
  assert.equal(M.start(p, exam), cur, 'starting again keeps the attempt in progress');
  assert.equal(M.status(p, exam), 'doing');
  const it = M.items(exam)[0];
  const order = M.order(cur, 0, it.question);
  same(order.slice().sort(), it.question.options.map((o, i) => i));
  same(M.order(cur, 0, it.question), order, 'same seed, same order (survives a reload)');
  const picks = allRight(M, exam);
  Object.keys(picks).forEach((k) => M.pick(p, exam, k, picks[k]));
  const out = M.submit(p, exam, new Date('2027-01-10T09:20:00Z'));
  assert.equal(out.result.score10, 10);
  assert.equal(out.attempt.over, false); assert.equal(out.attempt.seconds, 1200);
  assert.equal(M.status(p, exam), 'done');
  assert.equal(M.record(p, exam.id).current, null);
  assert.equal(M.best(p, exam).score10, 10);
  assert.throws(() => M.submit(p, exam), /no attempt/);
});

test('over time is recorded but the child can still finish and get a score', () => {
  const { M, KL } = setup();
  const p = KL.store.profile('p7'), exam = M.get('toan7-t1');
  M.start(p, exam, new Date('2027-01-10T09:00:00Z'));
  const out = M.submit(p, exam, new Date('2027-01-10T09:50:00Z'));
  assert.equal(out.attempt.over, true);
  assert.equal(out.attempt.limit, 45 * 60);
  assert.equal(out.result.score10, 0);
});

test('wrong answers go to "My mistakes": own questions under exam:<id>, borrowed ones under their lesson', () => {
  const { M, KL } = setup();
  const p = KL.store.profile('p3'), exam = M.get('tnxh3-t1');
  const items = M.items(exam);
  const own = items.find((it) => !it.lesson), borrowed = items.find((it) => it.lesson);
  M.start(p, exam);
  const picks = allRight(M, exam);
  picks[own.key] = own.question.options.findIndex((o) => !o.correct);
  picks[borrowed.key] = borrowed.question.options.findIndex((o) => !o.correct);
  Object.keys(picks).forEach((k) => M.pick(p, exam, k, picks[k]));
  M.submit(p, exam);
  const logged = p.mistakes.map((m) => [m.lesson, m.q, m.step]);
  same(logged, [['exam:tnxh3-t1', own.key, 'exam'], [borrowed.lesson, borrowed.ref, 'exam']]);
  const hit = KL.guard.findQuestion('exam:tnxh3-t1', own.key);
  assert.equal(hit.q, own.question); assert.equal(hit.step, 'exam');
  const groups = KL.guard.byLesson(p).map((L) => L.lesson).sort();
  same(groups, ['exam:tnxh3-t1', borrowed.lesson].sort());
  assert.equal(KL.sourceNode('exam:tnxh3-t1').course, 'tnxh3');
  const course = KL.courses.get('tnxh3');
  assert.equal(KL.courses.inCourse(course, 'exam:tnxh3-t1'), true);
  assert.equal(KL.courses.inCourse(KL.courses.get('toan3'), 'exam:tnxh3-t1'), false, 'exam mistakes stay in their own subject');
});

test('gold: +1 per right answer once ever, +5 for the first finished test', () => {
  const { M, KL } = setup();
  const p = KL.store.profile('p3'), exam = M.get('toan3-t1'), n = M.items(exam).length;
  const picks = allRight(M, exam);
  const firstKey = M.items(exam)[0].key;
  M.start(p, exam);
  Object.keys(picks).forEach((k) => M.pick(p, exam, k, k === firstKey ? (picks[k] + 1) % 3 : picks[k]));
  let out = M.submit(p, exam);
  assert.equal(out.medals, n - 1); assert.equal(out.bonus, M.BONUS);
  assert.equal(KL.quickGold.today(p), n - 1 + M.BONUS);
  M.start(p, exam);
  Object.keys(picks).forEach((k) => M.pick(p, exam, k, picks[k]));
  out = M.submit(p, exam);
  assert.equal(out.medals, 1, 'only the newly right question earns gold on a retake');
  assert.equal(out.bonus, 0, 'the finishing bonus is given once');
  assert.equal(KL.quickGold.today(p), n + M.BONUS);
});

test('gold: no finishing bonus for a blank or half-empty test; the bonus waits for a real try', () => {
  const { M, KL } = setup();
  const p = KL.store.profile('p3'), exam = M.get('toan3-t1'), items = M.items(exam);
  M.start(p, exam);
  let out = M.submit(p, exam);                       // pressed Submit twice on an empty paper
  assert.equal(out.bonus, 0); assert.equal(out.medals, 0);
  M.start(p, exam);
  items.slice(0, Math.floor(items.length / 2) - 1).forEach((it) => M.pick(p, exam, it.key, 0));
  assert.equal(M.submit(p, exam).bonus, 0, 'fewer than half answered');
  M.start(p, exam);
  items.slice(0, Math.ceil(items.length / 2)).forEach((it) => M.pick(p, exam, it.key, 0));
  assert.equal(M.submit(p, exam).bonus, M.BONUS, 'half answered: the bonus, once');
});

test('gold: a question borrowed from a lesson earns gold once, in the lesson or in the test', () => {
  const { M, KL } = setup();
  const p = KL.store.profile('p3'), exam = M.get('tnxh3-t1');
  const borrowed = M.items(exam).filter((it) => it.lesson);
  assert.ok(borrowed.length >= 2);
  const [inLesson, notYet] = borrowed;
  // the child already answered one of them in the lesson (quick-gold key of a lesson question, first run)
  assert.equal(KL.quickGold.award(p, inLesson.lesson + '|q|' + inLesson.ref, { kind: 'question', lessonId: inLesson.lesson }), true);
  assert.equal(M.goldKey(exam, inLesson), inLesson.lesson + '|q|' + inLesson.ref);
  M.start(p, exam);
  const picks = allRight(M, exam);
  Object.keys(picks).forEach((k) => M.pick(p, exam, k, picks[k]));
  const out = M.submit(p, exam);
  assert.equal(out.medals, M.items(exam).length - 1, 'the question already rewarded in the lesson gives no second medal');
  assert.equal(KL.quickGold.has(p, notYet.lesson + '|q|' + notYet.ref), true, 'the lesson will not reward it again either');
});

test('self-marking a written problem updates the stored score', () => {
  const { M, KL } = setup();
  const p = KL.store.profile('p7'), exam = M.get('khtn7-t1');
  M.start(p, exam);
  const picks = allRight(M, exam);
  Object.keys(picks).forEach((k) => M.pick(p, exam, k, picks[k]));
  const out = M.submit(p, exam);
  assert.equal(out.attempt.score10, 7);
  M.mark(p, exam, out.index, 'w1', 'full');
  assert.equal(M.mark(p, exam, out.index, 'w2', 'half').score10, 9.3);   // 7 + 1.5 + 0.75 = 9.25 -> 9.3
  assert.equal(M.record(p, exam.id).attempts[0].score10, 9.3);
  assert.equal(M.mark(p, exam, out.index, 'w2', 'maybe'), null, 'unknown mark is refused');
});

test('progress survives export and import (profile.mock is kept)', () => {
  const { M, KL } = setup();
  const p = KL.store.profile('p3'), exam = M.get('toan3-t1');
  M.start(p, exam); M.submit(p, exam);
  p.mock.early = true;
  KL.store.save();
  const again = load({ storage: KL.store.backend, lessons: true, exams: true });
  const q = again.KL.store.profile('p3');
  assert.equal(q.mock.early, true);
  assert.equal(q.mock.exams['toan3-t1'].attempts.length, 1);
});

test('validate: a well-formed exam has no errors', () => {
  const { M } = setup();
  same(M.validate(young(15)), []);
  same(M.validate(old(20, 2)), []);
});

test('validate: broken exams are reported', () => {
  const { M } = setup();
  const cases = [
    ['no correct option', () => { const e = young(15); e.groups[0].items[0].options[0].correct = false; return e; }, /exactly one correct/],
    ['two correct options', () => { const e = young(15); e.groups[0].items[0].options[1].correct = true; return e; }, /exactly one correct/],
    ['too few questions', () => young(10), /needs 15–20 multiple-choice/],
    ['too many questions', () => young(21), /needs 15–20 multiple-choice/],
    ['grade 7 without written part', () => old(20, 0), /needs 2–3 written/],
    ['written part on a grade 3 test', () => { const e = young(15); e.written = old(20, 1).written; return e; }, /needs 0–0 written/],
    ['grade does not match the course', () => young(15, { grade: 7 }), /course toan3 is grade 3/],
    ['unknown course', () => young(15, { course: 'no-such-course' }), /unknown course/],
    ['bad month', () => young(15, { month: 6 }), /month/],
    ['no time limit', () => young(15, { minutes: undefined }), /minutes/],
    ['duplicate question id', () => { const e = young(15); e.groups[1].items[0].id = 'q0'; return e; }, /duplicate id "q0"/],
    ['Vietnamese in English', () => { const e = young(15); e.groups[0].items[0].prompt.en = 'Câu hỏi'; return e; }, /en contains Vietnamese/],
    ['missing feedback', () => { const e = young(15); delete e.groups[0].items[0].options[2].feedback; return e; }, /feedback/],
    ['figure without viewBox', () => { const e = young(15); e.groups[0].items[0].figure.svg = '<svg><rect/></svg>'; return e; }, /viewBox/],
    ['script in a figure', () => { const e = young(15); e.groups[0].items[0].figure.svg = '<svg viewBox="0 0 1 1"><script>x()</script></svg>'; return e; }, /no scripts/],
    ['not picture-first enough for grade 3', () => { const e = young(15); e.groups.forEach((g) => g.items.forEach((q) => { delete q.figure; })); return e; }, /picture-first/],
    ['borrowed question that does not exist', () => { const e = young(15); e.groups[0].items[0] = { lesson: 'm3-clock', ref: 'no-such-question' }; return e; }, /has no practice\/apply question/],
    ['borrowed question that is not mcq', () => { const e = young(15); e.groups[0].items[0] = { lesson: 'm3-clock', ref: 'p-order' }; return e; }, /must be mcq/],
    ['written points leave too little for multiple choice', () => { const e = old(20, 2); e.written[0].points = 5; return e; }, /written points/],
    ['two options read the same', () => { const e = young(15); e.groups[0].items[0].options[1].text = bi('Một', 'One again'); return e; }, /two options read the same/],
    ['review link to an unknown lesson', () => { const e = young(15); e.groups[0].items[0].review = 'no-such-lesson'; return e; }, /review: unknown lesson "no-such-lesson"/],
    ['review link to a lesson of another grade', () => { const e = young(15); e.groups[0].items[0].review = 'm7-probability'; return e; }, /lesson m7-probability is not grade 3/]
  ];
  cases.forEach(([label, make, re]) => {
    const errs = M.validate(make());
    assert.ok(errs.some((x) => re.test(x)), label + ': ' + JSON.stringify(errs));
  });
});

test('review links: own questions point at their lesson, borrowed ones at the lesson they come from', () => {
  const { M } = setup();
  const e = young(15);
  e.groups[0].items[0].review = 'm3-numbers-10000';
  e.groups[0].items[1] = { lesson: 'm3-clock', ref: 'p-read' };
  same(M.validate(e), []);
  const list = M.items(e);
  assert.equal(list[0].review, 'm3-numbers-10000');
  assert.equal(list[0].lesson, null, 'a review link does not move the question into the lesson (mistakes and gold stay with the test)');
  assert.equal(list[1].review, 'm3-clock');
  assert.equal(list[2].review, null);
});
