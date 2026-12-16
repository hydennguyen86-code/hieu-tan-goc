'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'c8-conservation';
const WIDGET = 'c8-conservation/balance-eq';

test('c8-conservation/balance-eq: atom counting, balancing 3 equations, massAfter and tasksDone', () => {
  const { KL } = load({ lessons: [ID] });
  const M = KL.widgets[WIDGET].model;

  assert.equal(M.EQUATIONS.length, 3);
  assert.equal(M.isBalanced('h2-o2', [1, 1, 1]), false);
  assert.equal(M.isBalanced('h2-o2', [2, 1, 2]), true);
  assert.equal(M.isBalanced('al-o2', [4, 3, 2]), true);
  assert.equal(M.isBalanced('al-o2', [2, 3, 2]), false);
  assert.equal(M.isBalanced('fe-o2', [3, 2, 1]), true);

  /* SGK p.25: 20.8 + 14.2 = 35.0; practice p4: 12 + 18 - 19 = 11 */
  assert.equal(M.massAfter([20.8, 14.2]), 35);
  assert.equal(M.massAfter([23.3, 11.7]), 35);
  assert.equal(M.massAfter([12, 18]) - 19, 11);

  const done = M.tasksDone({ solved: { 'h2-o2': true, 'al-o2': true, 'fe-o2': true } });
  assert.deepEqual(Array.from(Object.keys(done)).sort(), ['t-al2o3', 't-fe3o4', 't-h2o']);
});

test('c8-conservation lesson: atom counts in 2H2+O2->2H2O, safety callout, connect SVG & links', () => {
  const { KL } = load({ lessons: [ID] });
  const L = KL.lessons[ID];

  const atomSvg = L.steps.why.blocks[0].items[0].svg;
  /* 4 H on left + 4 H on right = 8; 2 O on left + 2 O on right = 4 */
  assert.equal((atomSvg.match(/class="atom-H"/g) || []).length, 8);
  assert.equal((atomSvg.match(/class="atom-O"/g) || []).length, 4);

  const hasWarn = L.steps.why.blocks.some((b) => b.type === 'callout' && b.kind === 'warning');
  assert.equal(hasWarn, true);

  const connectQ = L.steps.practice.questions.find((q) => q.kind === 'connect');
  assert.ok(connectQ && connectQ.figure && connectQ.figure.svg.includes('<svg'));

  assert.ok(L.steps.summary.links.some((x) => x.lesson === 'c8-reactions'));
  assert.ok(L.steps.summary.links.some((x) => x.lesson === 'c8-mole'));
});
