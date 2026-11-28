/* [Opus-A] Model of the stopping-distance lab (lessons/p7-braking/widgets.js). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['p7-braking'] });
const m = KL.widgets['p7-braking/stop-lab'].model;
const close = (a, b, eps) => assert.ok(Math.abs(a - b) < (eps || 1e-9), a + ' != ' + b);

test('thinking distance = speed x reaction time (36 km/h = 10 m/s, 1 s -> 10 m)', () => {
  close(m.reaction({ speed: 36, road: 'dry', react: 1 }), 10);
  close(m.reaction({ speed: 54, road: 'dry', react: 1 }), 15);
  close(m.reaction({ speed: 36, road: 'dry', react: 2 }), 20);
});

test('double the speed: thinking distance x2, braking distance x4', () => {
  ['dry', 'wet'].forEach((road) => [20, 30, 40, 50].forEach((s) => {
    const a = { speed: s, road, react: 1 }, b = { speed: 2 * s, road, react: 1 };
    close(m.reaction(b) / m.reaction(a), 2, 1e-9);
    close(m.braking(b) / m.braking(a), 4, 1e-9);
    assert.ok(m.total(b) > 2 * m.total(a));
  }));
});

test('wet road: braking distance longer, thinking distance unchanged', () => {
  const dry = { speed: 50, road: 'dry', react: 1 }, wet = { speed: 50, road: 'wet', react: 1 };
  close(m.reaction(dry), m.reaction(wet));
  assert.ok(m.braking(wet) > m.braking(dry));
  close(m.braking(wet) / m.braking(dry), 0.7 / 0.4, 1e-9);
});

test('distraction changes the thinking distance only', () => {
  const ok = { speed: 50, road: 'dry', react: 1 }, phone = { speed: 50, road: 'dry', react: 2 };
  close(m.braking(ok), m.braking(phone));
  close(m.reaction(phone), 2 * m.reaction(ok));
});

test('the "wet-max" task is solvable: 50 km/h stops, 60 km/h does not (wet, 1 s, 40 m)', () => {
  assert.equal(m.maxSafe('wet', 1), 50);
  assert.ok(m.stops({ speed: 50, road: 'wet', react: 1 }));
  assert.ok(!m.stops({ speed: 60, road: 'wet', react: 1 }));
  assert.ok(m.maxSafe('dry', 1) > m.maxSafe('wet', 1));
  assert.ok(m.maxSafe('dry', 0.5) >= m.maxSafe('dry', 1) && m.maxSafe('dry', 1) >= m.maxSafe('dry', 2));
});

test('motion: full speed during reaction, then slows evenly to a stop at the predicted spot', () => {
  const c = { speed: 72, road: 'dry', react: 1 };       // 20 m/s, a = 7 m/s^2
  const r = m.at(c, 0.5); assert.equal(r.phase, 'react'); close(r.v, 20); close(r.x, 10);
  const b = m.at(c, 2); assert.equal(b.phase, 'brake'); close(b.v, 13); close(b.x, 20 + 20 - 3.5);
  const end = m.at(c, 1 + m.brakeTime(c) + 1); assert.equal(end.phase, 'stopped'); assert.equal(end.v, 0);
  close(end.x, m.total(c), 1e-9);
  // average speed while braking is half the starting speed (even slowing) -> distance = v/2 x time
  close(m.braking(c), (20 / 2) * m.brakeTime(c), 1e-9);
});

test('impact speed: 0 when stopping in time, full speed if the obstacle is inside the thinking distance', () => {
  assert.equal(m.impactSpeed({ speed: 40, road: 'dry', react: 1 }), 0);
  assert.equal(m.impactSpeed({ speed: 100, road: 'dry', react: 2 }), 100);
  const v = m.impactSpeed({ speed: 70, road: 'wet', react: 1 });
  assert.ok(v > 0 && v < 70);
});

test('hook numbers: 40 -> 80 km/h on a dry road with 1 s reaction makes the stopping distance almost 3x', () => {
  const r = m.total({ speed: 80, road: 'dry', react: 1 }) / m.total({ speed: 40, road: 'dry', react: 1 });
  assert.ok(r > 2.7 && r < 3.0, String(r));
});
