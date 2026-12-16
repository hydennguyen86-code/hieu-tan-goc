'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['p8-buoyancy'] });
const model = KL.widgets['p8-buoyancy/float-sink'].model;
const lesson = KL.lessons['p8-buoyancy'];

test('p8-buoyancy widget model: buoyant force F_A = d*V and weight P = 10*D*V', () => {
  assert.equal(model.buoyant(10000, 80), 0.8);
  assert.equal(model.buoyant(8000, 100), 0.8);
  assert.equal(model.buoyant(10000, 100), 1);
  assert.equal(model.buoyant(10300, 100), 1.03);

  assert.equal(model.weight(600, 100), 0.6);
  assert.equal(model.weight(2700, 100), 2.7);
});

test('p8-buoyancy widget model: floats, submergedFraction, and tasksDone', () => {
  assert.equal(model.floats(600, 1000), true);
  assert.equal(model.submergedFraction(600, 1000), 0.6);

  /* Plastic (950) sinks in oil (800) but floats in water (1000) */
  assert.equal(model.floats(950, 800), false);
  assert.equal(model.submergedFraction(950, 800), 1);
  assert.equal(model.floats(950, 1000), true);
  assert.equal(model.submergedFraction(950, 1000), 0.95);

  assert.deepEqual(
    Array.from(model.tasksDone({ sawFloat: true, sawSink: true, plasticInOil: true, plasticInWater: true })),
    ['float', 'sink', 'switch']
  );
});

test('p8-buoyancy SVG scale verification: hook spring scales (2.0 N vs 1.2 N -> 80 px vs 48 px)', () => {
  const hookSvg = lesson.steps.hook.figure.svg;
  const hAir = Number(hookSvg.match(/class="scale-air"[^>]*height="(\d+)"/)[1]);
  const hWater = Number(hookSvg.match(/class="scale-water"[^>]*height="(\d+)"/)[1]);
  assert.equal(hAir, 80);
  assert.equal(hWater, 48);
  assert.equal(hWater / hAir, 1.2 / 2.0);
});

test('p8-buoyancy SVG scale verification: overflow (80 cm³ = 80 px), wood 60% submerged, connect arrows 40:50', () => {
  const overSvg = lesson.steps.why.blocks[0].items[0].svg;
  const hDisp = Number(overSvg.match(/class="displaced-water"[^>]*height="(\d+)"/)[1]);
  assert.equal(hDisp, 80);

  /* Wood block height=50, water line y=110, block y=90..140 -> 30/50 = 60% submerged */
  const fsSvg = lesson.steps.why.blocks[0].items[1].svg;
  const woodMatch = fsSvg.match(/class="wood-block"[^>]*y="(\d+)"[^>]*height="(\d+)"/);
  const woodY = Number(woodMatch[1]);
  const woodH = Number(woodMatch[2]);
  const submergedPx = (woodY + woodH) - 110;
  assert.equal(submergedPx / woodH, 0.6);

  /* Iron block: P arrow (60 px) strictly longer than F_A arrow (20 px) */
  const ironFa = fsSvg.match(/class="iron-fa"[^>]*y1="(\d+)"[^>]*y2="(\d+)"/);
  const ironP = fsSvg.match(/class="iron-p"[^>]*y1="(\d+)"[^>]*y2="(\d+)"/);
  assert.ok(Math.abs(Number(ironP[2]) - Number(ironP[1])) > Math.abs(Number(ironFa[2]) - Number(ironFa[1])));

  /* Connect arrows: oil (8000 -> 40 px) vs water (10000 -> 50 px), ratio 1.25 */
  const connSvg = lesson.steps.practice.questions[0].figure.svg;
  const oilA = connSvg.match(/class="conn-oil"[^>]*y1="(\d+)"[^>]*y2="(\d+)"/);
  const waterA = connSvg.match(/class="conn-water"[^>]*y1="(\d+)"[^>]*y2="(\d+)"/);
  const lenOil = Math.abs(Number(oilA[2]) - Number(oilA[1]));
  const lenWater = Math.abs(Number(waterA[2]) - Number(waterA[1]));
  assert.equal(lenWater / lenOil, 10000 / 8000);
});

test('p8-buoyancy curriculum check: links cover prerequisites + related and numeric answers match model', () => {
  const linked = new Set(lesson.steps.summary.links.map(l => l.lesson));
  assert.ok(linked.has('p8-fluid-pressure'));
  assert.ok(linked.has('p8-density'));
  assert.ok(linked.has('p8-thermal-expansion'));

  const p1 = lesson.steps.practice.questions.find(q => q.id === 'p8bu-p1');
  assert.equal(p1.answer, model.buoyant(8000, 100));
});
