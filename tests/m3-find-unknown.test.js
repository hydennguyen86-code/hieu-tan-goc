'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'm3-find-unknown';
const WIDGET = 'm3-find-unknown/missing-box';

test('m3-find-unknown: model items, inverse, solve, check, tasksDone', () => {
  const { KL } = load({ lessons: [ID] });
  const M = KL.widgets[WIDGET].model;

  const list = M.items();
  assert.equal(list.length, 6);

  const expected = {
    addend: 38,
    minuend: 82,
    subtrahend: 54,
    factor: 7,
    dividend: 32,
    divisor: 8
  };

  list.forEach((it) => {
    const inv = M.inverse(it);
    assert.ok(inv && inv.op && inv.expr);
    const ans = M.solve(it);
    assert.equal(ans, expected[it.id]);

    const okRes = M.check(it, ans);
    assert.equal(okRes.ok, true);
    assert.equal(okRes.expected, ans);
    assert.equal(okRes.substitutedResult, it.b);

    const badRes = M.check(it, ans + 1);
    assert.equal(badRes.ok, false);
  });

  const partial = M.tasksDone(['addend', 'minuend']);
  assert.equal(partial['t-add'], true);
  assert.equal(partial['t-sub'], undefined);

  const full = M.tasksDone(['addend', 'minuend', 'subtrahend', 'factor', 'dividend', 'divisor']);
  assert.equal(full['t-add'], true);
  assert.equal(full['t-sub'], true);
  assert.equal(full['t-mul'], true);
  assert.equal(full['t-div'], true);
});

test('m3-find-unknown: numeric answers, summary.links, and connect SVG bridges', () => {
  const { KL } = load({ lessons: [ID] });
  const L = KL.lessons[ID];

  assert.ok(L.steps.summary.links.length >= 2);
  const allQ = [].concat(L.steps.practice.questions, L.steps.apply.questions);
  const connects = allQ.filter((q) => q.kind === 'connect');
  assert.ok(connects.length >= 2);
  connects.forEach((q) => {
    assert.ok(q.figure && q.figure.svg && q.figure.svg.includes('<svg'), `connect ${q.id} needs SVG`);
  });

  /* Kiểm lại p2: 56 / 7 = 8 */
  const p2 = L.steps.practice.questions.find((q) => q.id === 'm3fu-p2');
  assert.equal(p2.answer, 56 / 7);

  /* Kiểm lại p3: 128 + 75 = 203 */
  const p3 = L.steps.practice.questions.find((q) => q.id === 'm3fu-p3');
  assert.equal(p3.answer, 128 + 75);

  /* Kiểm lại p5: 63 / 7 = 9 */
  const p5 = L.steps.practice.questions.find((q) => q.id === 'm3fu-p5');
  const p5Right = p5.options.find((o) => o.correct);
  assert.ok(p5Right.text.vi.includes(String(63 / 7)));

  /* Kiểm lại a1: 60 - 25 = 35 */
  const a1 = L.steps.apply.questions.find((q) => q.id === 'm3fu-a1');
  const a1Right = a1.options.find((o) => o.correct);
  assert.ok(a1Right.text.vi.includes(String(60 - 25)));

  /* Kiểm lại a2: (40 - 15) / 5 = 5 */
  const a2 = L.steps.apply.questions.find((q) => q.id === 'm3fu-a2');
  const a2Right = a2.options.find((o) => o.correct);
  assert.ok(a2Right.text.vi.includes(String((40 - 15) / 5)));
});
