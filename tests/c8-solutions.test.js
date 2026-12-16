'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'c8-solutions';
const WIDGET = 'c8-solutions/mix-lab';

test('c8-solutions/mix-lab: percent, molar, solubility, saturation and tasksDone', () => {
  const { KL } = load({ lessons: [ID] });
  const M = KL.widgets[WIDGET].model;

  assert.equal(M.SOLUTES.length, 2);
  /* 10 g salt + 90 g water = 100 g solution -> 10% */
  assert.equal(M.percent(10, 100), 10);
  /* 4.5 g salt in 500 g saline -> 0.9% */
  assert.equal(M.percent(4.5, 500), 0.9);
  /* 20 g sugar + 80 g water = 100 g -> 20% */
  assert.equal(M.percent(20, 20 + 80), 20);

  /* 58.5 g NaCl (1 mol) in 0.5 L -> 2 M; 0.2 mol in 0.25 L -> 0.8 M */
  assert.equal(M.molar(58.5 / 58.5, 0.5), 2);
  assert.equal(M.molar(0.2, 0.25), 0.8);

  /* SGK p.21: 53 g Na2CO3 in 250 g water -> S = 21.2 */
  assert.equal(M.solubility(53, 250), 21.2);
  assert.equal(M.isSaturated(20, 100, 36), false);
  assert.equal(M.isSaturated(40, 100, 36), true);
  assert.equal(M.dissolvedMass(40, 100, 36), 36);

  const done = M.tasksDone({ testedPercent: true, testedSaturated: true, testedMolar: true });
  assert.deepEqual(Array.from(Object.keys(done)).sort(), ['t-molar', 't-percent', 't-saturated']);
});

test('c8-solutions lesson: crystal/solute counts, safety callout, connect SVG, mole link', () => {
  const { KL } = load({ lessons: [ID] });
  const L = KL.lessons[ID];

  const satSvg = L.steps.why.blocks[0].items[0].svg;
  assert.equal((satSvg.match(/class="solute"/g) || []).length, 10);
  assert.equal((satSvg.match(/class="crystal"/g) || []).length, 4);

  const hasWarn = L.steps.why.blocks.some((b) => b.type === 'callout' && b.kind === 'warning');
  assert.equal(hasWarn, true);

  const connectQ = L.steps.practice.questions.find((q) => q.kind === 'connect');
  assert.ok(connectQ && connectQ.figure && connectQ.figure.svg.includes('<svg'));

  assert.ok(L.steps.summary.links.some((x) => x.lesson === 'c8-mole'));
});
