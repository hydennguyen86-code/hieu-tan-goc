'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'm3-times-more-less';
const WIDGET = 'm3-times-more-less/scale-machine';

test('m3-times-more-less: model apply, timesAsMany, check, tasksDone', () => {
  const { KL } = load({ lessons: [ID] });
  const M = KL.widgets[WIDGET].model;

  assert.equal(M.apply(6, 'mul', 3), 18);
  assert.equal(M.apply(6, 'add', 3), 9);
  assert.equal(M.apply(24, 'div', 4), 6);
  assert.equal(M.apply(24, 'sub', 4), 20);
  assert.equal(M.apply(25, 'div', 4), null);
  assert.equal(M.apply(3, 'sub', 5), null);

  assert.equal(M.timesAsMany(32, 8), 4);
  assert.equal(M.timesAsMany(45, 9), 5);
  assert.equal(M.timesAsMany(25, 6), null);
  assert.equal(M.timesAsMany(8, 32), null);

  const okApply = M.check({ kind: 'apply', x: 12, op: 'mul', n: 3 }, 36);
  assert.equal(okApply.ok, true);
  assert.equal(okApply.expected, 36);

  const badApply = M.check({ kind: 'apply', x: 12, op: 'mul', n: 3 }, 15);
  assert.equal(badApply.ok, false);

  const okRatio = M.check({ kind: 'ratio', big: 20, small: 5 }, 4);
  assert.equal(okRatio.ok, true);
  assert.equal(okRatio.expected, 4);

  const partial = M.tasksDone([{ kind: 'apply', x: 12, op: 'mul', n: 3, result: 36 }]);
  assert.equal(partial['t-mul'], true);
  assert.equal(partial['t-div'], undefined);

  const full = M.tasksDone([
    { kind: 'apply', x: 12, op: 'mul', n: 3, result: 36 },
    { kind: 'apply', x: 24, op: 'div', n: 4, result: 6 },
    { kind: 'apply', x: 12, op: 'add', n: 3, result: 15 },
    { kind: 'ratio', big: 24, small: 6, result: 4 }
  ]);
  assert.equal(full['t-mul'], true);
  assert.equal(full['t-div'], true);
  assert.equal(full['t-contrast'], true);
  assert.equal(full['t-ratio'], true);
});

test('m3-times-more-less: numeric answers, summary.links, and connect SVG bridges', () => {
  const { KL } = load({ lessons: [ID] });
  const L = KL.lessons[ID];

  assert.ok(L.steps.summary.links.length >= 2);
  const allQ = [].concat(L.steps.practice.questions, L.steps.apply.questions);
  const connects = allQ.filter((q) => q.kind === 'connect');
  assert.ok(connects.length >= 2);
  connects.forEach((q) => {
    assert.ok(q.figure && q.figure.svg && q.figure.svg.includes('<svg'), `connect ${q.id} needs SVG`);
  });

  /* Kiểm lại p2: 45 / 9 = 5 */
  const p2 = L.steps.practice.questions.find((q) => q.id === 'm3tm-p2');
  assert.equal(p2.answer, 45 / 9);

  /* Kiểm lại p3: 48 / 6 = 8 */
  const p3 = L.steps.practice.questions.find((q) => q.id === 'm3tm-p3');
  assert.equal(p3.answer, 48 / 6);

  /* Kiểm lại p5: 7 * 8 = 56 */
  const p5 = L.steps.practice.questions.find((q) => q.id === 'm3tm-p5');
  const p5Right = p5.options.find((o) => o.correct);
  assert.ok(p5Right.text.vi.includes(String(7 * 8)));

  /* Kiểm lại a1: 20 / 5 = 4 */
  const a1 = L.steps.apply.questions.find((q) => q.id === 'm3tm-a1');
  const a1Right = a1.options.find((o) => o.correct);
  assert.ok(a1Right.text.vi.includes(String(20 / 5)));

  /* Kiểm lại a2: 8 + 8 * 4 = 40 */
  const a2 = L.steps.apply.questions.find((q) => q.id === 'm3tm-a2');
  const a2Right = a2.options.find((o) => o.correct);
  assert.ok(a2Right.text.vi.includes(String(8 + 8 * 4)));
});
