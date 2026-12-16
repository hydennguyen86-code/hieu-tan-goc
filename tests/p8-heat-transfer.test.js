'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'p8-heat-transfer';
const WIDGET = 'p8-heat-transfer/heat-paths';

test('p8-heat-transfer: model 3 cách truyền nhiệt, chân không và tasksDone', () => {
  const { KL } = load({ lessons: [ID] });
  const m = KL.widgets[WIDGET].model;

  assert.equal(m.CASES.length, 3);
  assert.equal(m.mainWay('metal-rod'), 'conduction');
  assert.equal(m.mainWay('water-pot'), 'convection');
  assert.equal(m.mainWay('sun-earth'), 'radiation');

  assert.equal(m.canTravelInVacuum('radiation'), true);
  assert.equal(m.canTravelInVacuum('conduction'), false);
  assert.equal(m.canTravelInVacuum('convection'), false);

  assert.equal(m.check('metal-rod', 'conduction'), true);
  assert.equal(m.check('metal-rod', 'convection'), false);
  assert.equal(m.check('sun-earth', 'radiation'), true);

  const done = m.tasksDone({ solved: { 'metal-rod': true, 'water-pot': true, 'sun-earth': true } });
  assert.deepEqual(Object.keys(done).sort(), ['t-conduction', 't-convection', 't-radiation']);
});

test('p8-heat-transfer: đếm 5 đinh trên thanh đồng, cảnh báo an toàn, summary.links và connect SVG', () => {
  const { KL } = load({ lessons: [ID] });
  const L = KL.lessons[ID];

  const condSvg = L.steps.why.blocks[0].items[0].svg;
  const pins = (condSvg.match(/class="pin"/g) || []).length;
  assert.equal(pins, 5, 'Thanh đồng dẫn nhiệt phải có đúng 5 chiếc đinh a, b, c, d, e');

  const hasWarn = L.steps.why.blocks.some((b) => b.type === 'callout' && b.kind === 'warning');
  assert.equal(hasWarn, true, 'Phải có callout cảnh báo an toàn nhiệt trong bước why');

  assert.ok(L.steps.summary.links.some((x) => x.lesson === 'p8-thermal-energy'));
  const connects = L.steps.practice.questions.filter((q) => q.kind === 'connect');
  assert.ok(connects.length >= 1);
  assert.ok(connects[0].figure && connects[0].figure.svg.includes('<svg'));
});
