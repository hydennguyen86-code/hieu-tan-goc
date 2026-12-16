'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'm8-probability';
const WIDGET = 'm8-probability/trial-lab';

test('m8-probability: pure model outcomes, favourable, probability, deterministic rng & simulate', () => {
  const { KL } = load({ lessons: [ID] });
  const M = KL.widgets[WIDGET].model;

  assert.equal(M.setups().length, 3);
  assert.equal(M.outcomes('die').length, 6);
  assert.equal(M.outcomes('spinner').length, 8);
  assert.equal(M.outcomes('cards').length, 10);

  /* Favourable counts */
  assert.equal(M.favourable('die', 'even').length, 3);
  assert.equal(M.favourable('die', 'gt4').length, 2);
  assert.equal(M.favourable('spinner', 'prime').length, 4); /* 2, 3, 5, 7 */
  assert.equal(M.favourable('cards', 'prime').length, 4);   /* 2, 3, 5, 7 */

  /* Reduced probability */
  const p1 = M.probability(2, 6);
  assert.equal(p1.num, 1);
  assert.equal(p1.den, 3);
  const p2 = M.probability(4, 8);
  assert.equal(p2.num, 1);
  assert.equal(p2.den, 2);

  /* Deterministic seeded simulation */
  const s1 = M.simulate('die', 'even', 200, 42);
  const s2 = M.simulate('die', 'even', 200, 42);
  assert.equal(s1.hits, s2.hits);
  assert.equal(s1.n, 200);
  assert.ok(s1.pExp >= 0.35 && s1.pExp <= 0.65);

  /* Estimate count */
  assert.equal(M.estimateCount(6 / 200, 5000), 150);
  assert.equal(M.estimateCount(488 / 1000, 1000), 488);

  /* Explore tasks */
  const done = M.tasksDone({ changedEvent: true, changedSetup: true, ran20: true, ran200: true });
  assert.equal(Object.keys(done).length, 4);
});

test('m8-probability: arithmetic verification of lesson answers, links, and connect SVG', () => {
  const { KL } = load({ lessons: [ID] });
  const L = KL.lessons[ID];

  assert.ok(L.steps.summary.links.length >= 1);
  assert.equal(L.steps.summary.links[0].lesson, 'm7-probability');

  const allQ = [].concat(L.steps.practice.questions, L.steps.apply.questions);
  const connects = allQ.filter((q) => q.kind === 'connect');
  assert.ok(connects.length >= 1);
  connects.forEach((q) => {
    assert.ok(q.figure && q.figure.svg && q.figure.svg.includes('<svg'));
  });

  /* Verify p3: 4 primes in 1..8 => 1/2 */
  const p3 = L.steps.practice.questions.find((q) => q.id === 'm8pr-p3');
  const p3Right = p3.options.find((o) => o.correct);
  assert.equal(p3Right.text.vi, '1/2');

  /* Verify a1: (6/200) * 5000 = 150 */
  const a1 = L.steps.apply.questions.find((q) => q.id === 'm8pr-a1');
  const a1Right = a1.options.find((o) => o.correct);
  assert.ok(a1Right.text.vi.includes(String((6 / 200) * 5000)));

  /* Verify a2: (1000 - 512) / 1000 = 0.488 */
  const a2 = L.steps.apply.questions.find((q) => q.id === 'm8pr-a2');
  const a2Right = a2.options.find((o) => o.correct);
  assert.equal(a2Right.text.en, String((1000 - 512) / 1000));
});
