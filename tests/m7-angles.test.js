/* [Sonnet-A] Pure model of the m7-angles widget: supplementary (adjacent) and vertical angles. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['m7-angles'] });
const m = KL.widgets['m7-angles/crossing'].model;
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const mod360 = (x) => ((x % 360) + 360) % 360;

test('adjacent angles add to 180 and the four angles to 360, for every position', () => {
  range(m.MIN, m.MAX).forEach((t) => {
    const a = m.angles(t);
    m.ADJACENT.forEach(([p, q]) => assert.equal(a[p] + a[q], 180, p + '+' + q + ' @' + t));
    assert.equal(a.AOB + a.BOC + a.COD + a.DOA, 360);
  });
});

test('vertical angles are equal, and neighbours differ unless the lines are perpendicular', () => {
  range(m.MIN, m.MAX).forEach((t) => {
    const a = m.angles(t);
    m.VERTICAL.forEach(([p, q]) => assert.equal(a[p], a[q]));
    assert.equal(a.AOB === a.BOC, t === 90);
  });
  const r = m.angles(90);
  m.NAMES.forEach((n) => assert.equal(r[n], 90));
});

test('sector sizes match the angle values and the sectors tile the full turn', () => {
  range(m.MIN, m.MAX).forEach((t) => {
    const a = m.angles(t);
    let prevEnd = 0;
    m.NAMES.forEach((n) => {
      const [s0, s1] = m.sector(n, t);
      assert.equal(s1 - s0, a[n], n + ' @' + t);
      assert.equal(s0, prevEnd);
      prevEnd = s1;
    });
    assert.equal(prevEnd, 360);
  });
});

test('geometry: adjacent angles share a ray and their other rays are opposite; vertical angles are opposite rays pairwise', () => {
  const ray = { AOB: ['OA', 'OB'], BOC: ['OB', 'OC'], COD: ['OC', 'OD'], DOA: ['OD', 'OA'] };
  range(m.MIN, m.MAX).forEach((t) => {
    const d = m.rays(t);
    const opposite = (r1, r2) => mod360(d[r1] - d[r2]) === 180;
    m.ADJACENT.forEach(([p, q]) => {
      const common = ray[p].filter((r) => ray[q].includes(r));
      assert.equal(common.length, 1, p + '/' + q + ' share exactly one side');
      const [o1] = ray[p].filter((r) => r !== common[0]);
      const [o2] = ray[q].filter((r) => r !== common[0]);
      assert.ok(opposite(o1, o2), p + '/' + q + ' outer sides are opposite rays @' + t);
    });
    m.VERTICAL.forEach(([p, q]) => {
      assert.ok(ray[p].every((r) => ray[q].some((s) => opposite(r, s))), p + '/' + q + ' sides are opposite rays @' + t);
    });
  });
});

test('a half-turn about O carries each angle onto its vertical partner', () => {
  range(m.MIN, m.MAX).forEach((t) => {
    m.NAMES.forEach((n) => {
      const [s0, s1] = m.sector(n, t), [p0, p1] = m.sector(m.partner(n), t);
      assert.equal(mod360(s0 + 180), mod360(p0), n + ' start @' + t);
      assert.equal(mod360(s1 + 180), mod360(p1 === 360 ? 0 : p1), n + ' end @' + t);
    });
  });
  assert.deepEqual(Array.from(m.VERTICAL, ([p]) => m.partner(p)), ['COD', 'DOA']);
});

test('dragging: a point on the line gives back its angle, clamped to 10..170', () => {
  range(m.MIN, m.MAX).forEach((t) => {
    const x = 100 * Math.cos(t * Math.PI / 180), y = -100 * Math.sin(t * Math.PI / 180);   // screen coordinates, y down
    assert.equal(m.fromPoint(x, y), t);
    assert.equal(m.fromPoint(-x, -y), t, 'the other end of the line gives the same angle');
  });
  assert.equal(m.fromPoint(100, -1), m.MIN);
  assert.equal(m.fromPoint(-100, -1), m.MAX);
  assert.equal(m.clamp(4), 10);
  assert.equal(m.clamp(177.6), 170);
});

test('the guessing challenge accepts exactly the correct three angles', () => {
  m.TARGETS.forEach((t) => {
    assert.ok(t >= m.MIN && t <= m.MAX && t !== 90);
    const a = m.angles(t);
    assert.equal(m.checkGuess(t, { BOC: a.BOC, COD: a.COD, DOA: a.DOA }).all, true);
    assert.equal(m.checkGuess(t, { BOC: String(a.BOC), COD: String(a.COD), DOA: String(a.DOA) }).all, true);
    const confused = m.checkGuess(t, { BOC: t, COD: 180 - t, DOA: t });   // the classic mix-up
    assert.equal(confused.all, false);
    assert.equal(confused.BOC, false); assert.equal(confused.COD, false); assert.equal(confused.DOA, false);
  });
  assert.equal(m.checkGuess(30, { BOC: '', COD: '', DOA: '' }).all, false);
});
