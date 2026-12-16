'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['b8-ecological-factors'] });
const m = KL.widgets['b8-ecological-factors/tolerance-curve'].model;
const lesson = KL.lessons['b8-ecological-factors'];

test('b8-ecological-factors tolerance-curve uses exact SGK tilapia limits and evenly divided temperature axis', () => {
  assert.equal(m.TILAPIA.min, 5.6);
  assert.equal(m.TILAPIA.opt, 30);
  assert.equal(m.TILAPIA.max, 42);

  /* Strictly linear (evenly divided) temperature axis: 6.4 px per 1 °C */
  const step1 = m.xOf(10) - m.xOf(0);
  const step2 = m.xOf(20) - m.xOf(10);
  const step3 = m.xOf(30) - m.xOf(20);
  const step4 = m.xOf(40) - m.xOf(30);
  const step5 = m.xOf(50) - m.xOf(40);
  assert.equal(step1, 64);
  assert.equal(step2, step1);
  assert.equal(step3, step1);
  assert.equal(step4, step1);
  assert.equal(step5, step1);

  assert.ok(Math.abs(m.xOf(5.6) - 75.84) < 0.01);
  assert.equal(m.xOf(30), 232);
  assert.ok(Math.abs(m.xOf(42) - 308.8) < 0.01);

  assert.equal(m.zone(4), 'lethal');
  assert.equal(m.zone(5.5), 'lethal');
  assert.equal(m.zone(15), 'stress');
  assert.equal(m.zone(30), 'optimal');
  assert.equal(m.zone(39), 'stress');
  assert.equal(m.zone(43), 'lethal');
});

test('b8-ecological-factors lesson SVG axis ticks and tilapia markers match linear scale', () => {
  const tolSvg = lesson.steps.why.blocks[0].items[2].svg;
  const x0 = Number(tolSvg.match(/class="tick-0"[^>]*x1="([\d.]+)"/)[1]);
  const x10 = Number(tolSvg.match(/class="tick-10"[^>]*x1="([\d.]+)"/)[1]);
  const x20 = Number(tolSvg.match(/class="tick-20"[^>]*x1="([\d.]+)"/)[1]);
  const x30 = Number(tolSvg.match(/class="tick-30"[^>]*x1="([\d.]+)"/)[1]);
  const x40 = Number(tolSvg.match(/class="tick-40"[^>]*x1="([\d.]+)"/)[1]);
  const x50 = Number(tolSvg.match(/class="tick-50"[^>]*x1="([\d.]+)"/)[1]);
  assert.equal(x10 - x0, 64);
  assert.equal(x20 - x10, 64);
  assert.equal(x30 - x20, 64);
  assert.equal(x40 - x30, 64);
  assert.equal(x50 - x40, 64);

  const xMin = Number(tolSvg.match(/class="tol-min"[^>]*x1="([\d.]+)"/)[1]);
  const xOpt = Number(tolSvg.match(/class="tol-opt"[^>]*x1="([\d.]+)"/)[1]);
  const xMax = Number(tolSvg.match(/class="tol-max"[^>]*x1="([\d.]+)"/)[1]);
  assert.ok(Math.abs(xMin - (40 + 5.6 * 6.4)) < 0.1);
  assert.equal(xOpt, 40 + 30 * 6.4);
  assert.ok(Math.abs(xMax - (40 + 42 * 6.4)) < 0.1);
});

test('b8-ecological-factors tasksDone and summary links are complete', () => {
  assert.deepEqual(Array.from(m.tasksDone({})), []);
  assert.deepEqual(
    Array.from(m.tasksDone({ sawOptimal: true, sawStress: true, sawLethal: false })),
    ['optimal', 'stress']
  );
  assert.deepEqual(
    Array.from(m.tasksDone({ sawOptimal: true, sawStress: true, sawLethal: true })),
    ['optimal', 'stress', 'lethal']
  );

  const linked = new Set(lesson.steps.summary.links.map(l => l.lesson));
  assert.ok(linked.has('b8-populations-communities'));
});
