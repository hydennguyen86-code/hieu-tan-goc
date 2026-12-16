'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'm3-two-step';
const WIDGET = 'm3-two-step/two-step-builder';

test('m3-two-step: model problems, step1, step2, check, tasksDone', () => {
  const { KL } = load({ lessons: [ID] });
  const M = KL.widgets[WIDGET].model;

  const probs = M.problems();
  assert.equal(probs.length, 4);

  const expected = [
    { id: 'p-more', r1: 17, r2: 29 },
    { id: 'p-times', r1: 24, r2: 32 },
    { id: 'p-less', r1: 26, r2: 61 },
    { id: 'p-share', r1: 24, r2: 6 }
  ];

  probs.forEach((p, i) => {
    assert.equal(p.id, expected[i].id);
    const r1 = M.step1(p);
    const r2 = M.step2(p, r1);
    assert.equal(r1, expected[i].r1);
    assert.equal(r2, expected[i].r2);

    const good = M.check(p, { subQId: p.correctSubQ, op1Id: p.correctOp1Id, op2Id: p.correctOp2Id });
    assert.equal(good.ok, true);
    assert.equal(good.expectedR1, expected[i].r1);
    assert.equal(good.expectedR2, expected[i].r2);

    const badSub = M.check(p, { subQId: 'wrong', op1Id: p.correctOp1Id, op2Id: p.correctOp2Id });
    assert.equal(badSub.ok, false);
    assert.equal(badSub.subQOk, false);
  });

  const partial = M.tasksDone(['p-more', 'p-times']);
  assert.equal(partial['t-more'], true);
  assert.equal(partial['t-times'], true);
  assert.equal(partial['t-less'], undefined);

  const full = M.tasksDone(['p-more', 'p-times', 'p-less', 'p-share']);
  assert.equal(Object.keys(full).length, 4);
});

test('m3-two-step: numeric answers, summary.links, and connect SVG bridges', () => {
  const { KL } = load({ lessons: [ID] });
  const L = KL.lessons[ID];

  assert.ok(L.steps.summary.links.length >= 2);
  const allQ = [].concat(L.steps.practice.questions, L.steps.apply.questions);
  const connects = allQ.filter((q) => q.kind === 'connect');
  assert.ok(connects.length >= 2);
  connects.forEach((q) => {
    assert.ok(q.figure && q.figure.svg && q.figure.svg.includes('<svg'), `connect ${q.id} needs SVG`);
  });

  /* Kiểm lại câu m3ts-p3: 25 + (25 - 7) = 43 */
  const p3 = L.steps.practice.questions.find((q) => q.id === 'm3ts-p3');
  assert.equal(p3.answer, 25 + (25 - 7));

  /* Kiểm lại câu m3ts-p5: 9 + 9 * 4 = 45 */
  const p5 = L.steps.practice.questions.find((q) => q.id === 'm3ts-p5');
  const p5Right = p5.options.find((o) => o.correct);
  assert.ok(p5Right.text.vi.includes(String(9 + 9 * 4)));

  /* Kiểm lại câu m3ts-a1: 16 + (16 + 8) = 40 */
  const a1 = L.steps.apply.questions.find((q) => q.id === 'm3ts-a1');
  const a1Right = a1.options.find((o) => o.correct);
  assert.ok(a1Right.text.vi.includes(String(16 + (16 + 8))));
});
