'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'p8-thermal-expansion';
const WIDGET = 'p8-thermal-expansion/expand-lab';

test('p8-thermal-expansion/expand-lab: expansion order air > water > aluminum > copper > iron', () => {
  const { KL } = load({ lessons: [ID] });
  const M = KL.widgets[WIDGET].model;

  assert.equal(M.MATERIALS.length, 5);
  assert.equal(M.lengthAt('air', 20), 100);
  assert.equal(M.lengthAt('iron', 20), 100);

  const lAir = M.lengthAt('air', 70);
  const lWater = M.lengthAt('water', 70);
  const lAl = M.lengthAt('aluminum', 70);
  const lCu = M.lengthAt('copper', 70);
  const lFe = M.lengthAt('iron', 70);

  assert.ok(lAir > lWater && lWater > lAl && lAl > lCu && lCu > lFe);
  assert.equal(M.lengthAt('unknown', 50), null);
});

test('p8-thermal-expansion/expand-lab: water density anomaly 0-8 C & bimetallic strip', () => {
  const { KL } = load({ lessons: [ID] });
  const M = KL.widgets[WIDGET].model;

  assert.equal(M.densityTrend(0), 'increase');
  assert.equal(M.densityTrend(3), 'increase');
  assert.equal(M.densityTrend(4), 'max');
  assert.equal(M.densityTrend(5), 'decrease');
  assert.equal(M.densityTrend(8), 'decrease');
  assert.equal(M.densityTrend(15), null);

  assert.equal(M.bimetallicBend(65), 'iron');
  assert.equal(M.bimetallicBend(20), 'straight');
  assert.equal(M.bimetallicBend(5), 'copper');

  assert.equal(M.check('most-expand', 'air'), true);
  assert.equal(M.check('bimetallic-heat', 'iron'), true);
  assert.equal(M.check('water-max-density', 4), true);
  assert.equal(M.check('water-max-density', 0), false);

  const done = M.tasksDone({ testedHot: true, testedBimetallic: true, foundWater4C: true });
  assert.deepEqual(Array.from(Object.keys(done)).sort(), ['t-bimetallic', 't-compare', 't-water4c']);
});

test('p8-thermal-expansion lesson: safety callout, connect figure, and density & thermal-energy links', () => {
  const { KL } = load({ lessons: [ID] });
  const L = KL.lessons[ID];
  assert.ok(L);

  const hasWarning = L.steps.why.blocks.some((b) => b.type === 'callout' && b.kind === 'warning');
  assert.equal(hasWarning, true);

  const connectQ = L.steps.practice.questions.find((q) => q.kind === 'connect');
  assert.ok(connectQ && connectQ.figure && connectQ.figure.svg.includes('<svg'));

  assert.ok(Array.isArray(L.steps.summary.links) && L.steps.summary.links.some((x) => x.lesson === 'p8-thermal-energy'));
  assert.ok(L.steps.summary.links.some((x) => x.lesson === 'p8-density'));
});
