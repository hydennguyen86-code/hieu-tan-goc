'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'c8-oxides';
const WIDGET = 'c8-oxides/oxide-sort';

test('c8-oxides/oxide-sort: isOxide, 4-class classification and tasksDone', () => {
  const { KL } = load({ lessons: [ID] });
  const M = KL.widgets[WIDGET].model;

  assert.ok(M.OXIDES.length >= 8);
  assert.equal(M.isOxide('CaO'), true);
  assert.equal(M.isOxide('Fe₂O₃'), true);
  assert.equal(M.isOxide('NaOH'), false);
  assert.equal(M.isOxide('H₂SO₄'), false);
  assert.equal(M.isOxide('O₂'), false);

  assert.equal(M.classify('CaO'), 'base');
  assert.equal(M.classify('CuO'), 'base');
  assert.equal(M.classify('SO₂'), 'acid');
  assert.equal(M.classify('CO₂'), 'acid');
  assert.equal(M.classify('P₂O₅'), 'acid');
  assert.equal(M.classify('Al₂O₃'), 'amphoteric');
  assert.equal(M.classify('ZnO'), 'amphoteric');
  assert.equal(M.classify('CO'), 'neutral');
  assert.equal(M.classify('NO'), 'neutral');
  assert.equal(M.classify('H₂SO₄'), 'not-oxide');

  const done = M.tasksDone({ sortedBase: true, sortedAcid: true, sortedSpecial: true });
  assert.deepEqual(Array.from(Object.keys(done)).sort(), ['t-acid', 't-base', 't-special']);
});

test('c8-oxides lesson: countable elements in hook SVG, balanced equations, safety callout, connect SVG & links', () => {
  const { KL } = load({ lessons: [ID] });
  const L = KL.lessons[ID];

  /* Hook SVG: 2 elements in CaO vs 3 elements in NaOH */
  const hookSvg = L.steps.hook.figure.svg;
  assert.equal((hookSvg.match(/class="elem-oxide"/g) || []).length, 2);
  assert.equal((hookSvg.match(/class="elem-nonoxide"/g) || []).length, 3);

  /* Balanced equations in SVGs */
  const labSvg = L.steps.why.blocks[0].items[1].svg;
  assert.ok(labSvg.includes('CuO + 2HCl → CuCl₂ + H₂O'));

  const connectQ = L.steps.practice.questions.find((q) => q.kind === 'connect');
  assert.ok(connectQ && connectQ.figure && connectQ.figure.svg.includes('4P + 5O₂ → 2P₂O₅'));

  /* Safety callout */
  assert.equal(L.steps.why.blocks.some((b) => b.type === 'callout' && b.kind === 'warning'), true);

  /* Summary links cover prerequisite c8-acids-bases and related c8-conservation */
  assert.ok(L.steps.summary.links.some((x) => x.lesson === 'c8-acids-bases'));
  assert.ok(L.steps.summary.links.some((x) => x.lesson === 'c8-conservation'));
});
