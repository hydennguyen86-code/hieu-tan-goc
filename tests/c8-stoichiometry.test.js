'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'c8-stoichiometry';
const WIDGET = 'c8-stoichiometry/stoich-calc';

test('c8-stoichiometry/stoich-calc: recompute all lesson answers at 25 C 1 bar (24.79 L/mol)', () => {
  const { KL } = load({ lessons: [ID] });
  const M = KL.widgets[WIDGET].model;

  assert.equal(M.V_MOL, 24.79);
  assert.equal(M.REACTIONS.length, 3);

  /* Hook: 6.5 g Zn (M=65) -> 0.1 mol H2 -> 2.479 L */
  const nZn = M.toMol(6.5, 'g', 65);
  assert.equal(nZn, 0.1);
  assert.equal(M.fromMol(M.byRatio(nZn, 1, 1), 'L', 2), 2.479);

  /* Practice p1: 0.1 mol Fe2O3 -> 0.2 mol Fe (11.2 g) */
  const nFe = M.byRatio(0.1, 1, 2);
  assert.equal(nFe, 0.2);
  assert.equal(M.fromMol(nFe, 'g', 56), 11.2);

  /* Practice p4: 4.8 g Mg (M=24) -> 0.2 mol H2 -> 4.958 L */
  const nMg = M.toMol(4.8, 'g', 24);
  assert.equal(M.fromMol(M.byRatio(nMg, 1, 1), 'L', 2), 4.958);

  /* Apply a1: 100 g CaCO3 -> 56 g CaO theory -> 80% yield = 44.8 g */
  const mCaOTheory = M.fromMol(M.byRatio(M.toMol(100, 'g', 100), 1, 1), 'g', 56);
  assert.equal(mCaOTheory, 56);
  assert.equal(M.actualAmount(mCaOTheory, 80), 44.8);

  /* Apply a2: 8.4 g / 11.2 g = 75%; SGK p.30: 4.2 g / 5.6 g = 75% */
  assert.equal(M.yieldPct(8.4, 11.2), 75);
  assert.equal(M.yieldPct(4.2, 5.6), 75);

  const done = M.tasksDone({ seenZn: true, seenFe: true, seenYield: true });
  assert.deepEqual(Array.from(Object.keys(done)).sort(), ['t-fe', 't-yield', 't-zn']);
});

test('c8-stoichiometry lesson: bar scale 75%, safety callout, connect SVG, both prerequisite links', () => {
  const { KL } = load({ lessons: [ID] });
  const L = KL.lessons[ID];

  const yieldSvg = L.steps.why.blocks[0].items[1].svg;
  const wTheory = Number((yieldSvg.match(/class="bar-theory"[^>]*width="(\d+)"/) || [])[1]);
  const wActual = Number((yieldSvg.match(/class="bar-actual"[^>]*width="(\d+)"/) || [])[1]);
  assert.equal(wActual / wTheory, 0.75);

  const hasWarn = L.steps.why.blocks.some((b) => b.type === 'callout' && b.kind === 'warning');
  assert.equal(hasWarn, true);

  const connectQ = L.steps.practice.questions.find((q) => q.kind === 'connect');
  assert.ok(connectQ && connectQ.figure && connectQ.figure.svg.includes('<svg'));

  assert.ok(L.steps.summary.links.some((x) => x.lesson === 'c8-conservation'));
  assert.ok(L.steps.summary.links.some((x) => x.lesson === 'c8-mole'));
});
