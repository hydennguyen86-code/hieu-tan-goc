'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['m9-inscribed-angles'] });
const m = KL.widgets['m9-inscribed-angles/arc-lab'].model;
function angle(a, c, b) {
  const u = [a.x - c.x, a.y - c.y], v = [b.x - c.x, b.y - c.y];
  return Math.acos((u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v))) * 180 / Math.PI;
}
test('moving a vertex along the opposite arc preserves half the intercepted angle', () => {
  for (const arc of [40, 80, 120, 180]) {
    for (const offset of [-50, 0, 45]) {
      const g = m.geometry(arc, offset);
      assert.ok(Math.abs(angle(g.a, g.c, g.b) - arc / 2) < 0.02);
      assert.equal(g.angle, arc / 2);
    }
  }
  assert.equal(m.angleForArc(220), 110);
});

test('the diagram really subtends a right angle and all questions have the intended answer', () => {
  const { steps } = KL.lessons['m9-inscribed-angles'];
  const chord = steps.hook.figure.svg.match(/M([\d.]+) ([\d.]+) L([\d.]+) ([\d.]+) L([\d.]+) ([\d.]+)" fill="none" stroke="#0369a1"/);
  assert.ok(chord);
  const p = chord.slice(1).map(Number);
  assert.ok(Math.abs(angle({ x: p[0], y: p[1] }, { x: p[2], y: p[3] }, { x: p[4], y: p[5] }) - 90) < 0.01);
  const expected = ['On the circle', 'It stays the same', 'The angle is half the arc measure', 'The major arc AB', 'A right angle', 2 * 110 + '°'];
  [...steps.practice.questions, ...steps.apply.questions].forEach((q, i) => {
    assert.equal(q.options.filter(o => o.correct).length, 1, q.id);
    assert.equal(q.options.find(o => o.correct).text.en, expected[i], q.id);
  });
});
