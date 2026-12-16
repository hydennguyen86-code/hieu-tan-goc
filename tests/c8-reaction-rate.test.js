'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'c8-reaction-rate';
const WIDGET = 'c8-reaction-rate/rate-lab';

test('c8-reaction-rate/rate-lab: monotonic rate model across all 4 factors', () => {
  const { KL } = load({ lessons: [ID] });
  const M = KL.widgets[WIDGET].model;

  const base = { conc: 'low', temp: 'cold', surface: 'chunk', catalyst: false };
  const rBase = M.rate(base);
  assert.equal(rBase, 1);

  assert.equal(M.compare({ ...base, conc: 'high' }, base), 'faster');
  assert.equal(M.compare({ ...base, temp: 'warm' }, base), 'faster');
  assert.equal(M.compare({ ...base, temp: 'hot' }, { ...base, temp: 'warm' }), 'faster');
  assert.equal(M.compare({ ...base, surface: 'powder' }, base), 'faster');
  assert.equal(M.compare({ ...base, catalyst: true }, base), 'faster');
  assert.equal(M.compare(base, base), 'same');
  assert.equal(M.compare(base, { ...base, catalyst: true }), 'slower');

  const done = M.tasksDone({ testedConc: true, testedSurface: true, testedCatalyst: true });
  assert.deepEqual(Array.from(Object.keys(done)).sort(), ['t-cat', 't-conc', 't-surface']);
});

test('c8-reaction-rate lesson: bubble counts, crushed pieces, safety warning, connect SVG, links', () => {
  const { KL } = load({ lessons: [ID] });
  const L = KL.lessons[ID];

  /* Hook SVG: 1 M HCl has more bubbles than 0.1 M HCl */
  const hookSvg = L.steps.hook.figure.svg;
  const lowBubbles = (hookSvg.match(/class="bubble-low"/g) || []).length;
  const highBubbles = (hookSvg.match(/class="bubble-high"/g) || []).length;
  assert.equal(lowBubbles, 3);
  assert.equal(highBubbles, 9);
  assert.ok(highBubbles > lowBubbles);

  /* Surface area SVG: 1 whole lump vs 4 crushed pieces */
  const surfSvg = L.steps.why.blocks[0].items[2].svg;
  const wholeCount = (surfSvg.match(/class="piece-whole"/g) || []).length;
  const crushedCount = (surfSvg.match(/class="piece-crushed"/g) || []).length;
  assert.equal(wholeCount, 1);
  assert.equal(crushedCount, 4);

  /* Safety callout in Step 3 */
  const hasWarn = L.steps.why.blocks.some((b) => b.type === 'callout' && b.kind === 'warning');
  assert.equal(hasWarn, true);

  /* Connect question with SVG linking p8-thermal-energy */
  const connectQ = L.steps.practice.questions.find((q) => q.kind === 'connect');
  assert.ok(connectQ && connectQ.figure && connectQ.figure.svg.includes('<svg'));

  /* Summary links include prerequisite c8-reactions and related p8-thermal-energy */
  assert.ok(L.steps.summary.links.some((x) => x.lesson === 'c8-reactions'));
  assert.ok(L.steps.summary.links.some((x) => x.lesson === 'p8-thermal-energy'));
});
