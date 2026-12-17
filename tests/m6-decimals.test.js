/* Lesson tests: m6-decimals */
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const eqJson = (a, b) => assert.equal(JSON.stringify(a), JSON.stringify(b));

test('m6-decimals: model roundTo and compare verify all lesson answers', () => {
  const { KL } = load({ lessons: ['m6-decimals'] });
  const m = KL.widgets['m6-decimals/round-line'].model;

  // Hook: -3.8 < -3.25
  assert.equal(m.compare(-3.8, -3.25), -1);
  // Practice 3: -7.52 > -7.6
  assert.equal(m.compare(-7.52, -7.6), 1);

  // Check c1: 24.037 to tenths = 24.0
  assert.equal(m.roundTo(24.037, 0.1), 24);
  // Practice 4: 1.448 to tenths = 1.4 (not 1.5!)
  assert.equal(m.roundTo(1.448, 0.1), 1.4);
  // Negative rounding (half away from zero)
  assert.equal(m.roundTo(-6.5, 1), -7);
  assert.equal(m.roundTo(-6.4, 1), -6);
  // Tens place
  assert.equal(m.roundTo(2156.8, 10), 2160);

  // Arithmetic checks for practice & apply
  assert.equal(Number((-2.4 + 5.15).toFixed(2)), 2.75);
  assert.equal(Number((1.2 * 0.4).toFixed(2)), 0.48);
  assert.equal(Number(((-3.6) / (-0.9)).toFixed(2)), 4);
  assert.equal(Number(((-4.5) / (-0.01)).toFixed(2)), 450);
  assert.equal(Number((2.9 * 38000).toFixed(0)), 110200);
  assert.equal(Number((-0.25 + 0.08).toFixed(2)), -0.17);
  assert.equal(Number((11.5 + 8 * 1.4).toFixed(1)), 22.7);

  eqJson(m.tasksDone({ triedDown: true, triedUp: true, triedNeg: true }), ['round-down', 'round-up', 'round-neg']);
});

test('m6-decimals: hook number line coordinates match exact scale and differ from why-chain', () => {
  const { KL } = load({ lessons: ['m6-decimals'] });
  const L = KL.lessons['m6-decimals'];
  const hookSvg = L.steps.hook.figure.svg;

  // -3.8 at x=104, -3.25 at x=280 on scale x=40 (-4.0) to x=360 (-3.0)
  assert.ok(hookSvg.includes('cx="104"'), '-3.8 should sit at x=104');
  assert.ok(hookSvg.includes('cx="280"'), '-3.25 should sit at x=280');

  const chainSvgs = L.steps.why.blocks
    .filter((b) => b.type === 'chain')
    .flatMap((b) => b.items.map((it) => it.svg));
  assert.ok(!chainSvgs.includes(hookSvg), 'hook.figure must differ from why-chain figures');
});
