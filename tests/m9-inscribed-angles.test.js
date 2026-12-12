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
  const expected = ['On the circle', 'It stays the same', 'The angle is half the arc measure', 'The major arc AB', (360 - 100) / 2 + '°', 'A right angle', 2 * 110 + '°', 'A diameter of the tabletop'];
  [...steps.practice.questions, ...steps.apply.questions].forEach((q, i) => {
    assert.equal(q.options.filter(o => o.correct).length, 1, q.id);
    assert.equal(q.options.find(o => o.correct).text.en, expected[i], q.id);
  });
});

/* Nguồn mở đợt 3 (tự soạn theo SGK Toán 9 KNTT, Bài 27): dời đỉnh C sang cung nhỏ; ê-ke trên mặt bàn tròn. */
const viFontsAtLeast18 = (svg) => [...svg.matchAll(/<text([^>]*)>/g)].forEach((t) => {
  if (/class="en"/.test(t[1])) return;
  assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= 18, t[0]);
});
const xy = (s) => { const [x, y] = s.split(',').map(Number); return { x, y }; };

test('nguồn mở đợt 3: moved vertex really sees the 260° arc, the set-square chord passes through the centre', () => {
  const L = KL.lessons['m9-inscribed-angles'], s = L.steps;
  assert.ok(L.version >= 6);
  const Q = (id) => [...s.practice.questions, ...s.apply.questions].find((q) => q.id === id);
  const mv = Q('m9-ia-whatif-move-vertex');
  assert.equal(mv.kind, 'what-if');
  const g = mv.figure.svg.match(/class="ia-pts" data-a="([^"]+)" data-b="([^"]+)" data-c="([^"]+)"/);
  const A = xy(g[1]), B = xy(g[2]), C = xy(g[3]), O = { x: 220, y: 112 };
  [A, B, C].forEach((p) => assert.ok(Math.abs(Math.hypot(p.x - O.x, p.y - O.y) - 76) < 0.02));
  assert.ok(Math.abs(angle(A, O, B) - 100) < 0.05);              // minor arc AB = 100°
  assert.ok(Math.abs(angle(A, C, B) - 130) < 0.05);              // drawn angle = (360 − 100) / 2
  assert.equal(mv.options.find((o) => o.correct).text.vi, '130°');
  assert.match(mv.figure.svg, />\?°</);
  assert.ok(!/130/.test(mv.figure.svg));
  const sq = Q('m9-ia-apply-set-square');
  assert.equal(sq.kind, 'real-world');
  const ab = sq.figure.svg.match(/class="ia-ab" x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"/).slice(1).map(Number);
  const tri = sq.figure.svg.match(/class="ia-square" d="M([\d.]+) ([\d.]+) L/).slice(1).map(Number);
  const a = { x: ab[0], y: ab[1] }, b = { x: ab[2], y: ab[3] }, c = { x: tri[0], y: tri[1] };
  assert.ok(Math.abs(angle(a, c, b) - 90) < 0.05);               // the set-square corner is a right angle
  assert.ok(Math.abs((a.x + b.x) / 2 - 200) < 0.02 && Math.abs((a.y + b.y) / 2 - 110) < 0.02);   // AB through the centre
  assert.ok(!/đường kính|diameter|>O</i.test(sq.figure.svg));
  assert.equal(sq.options.find((o) => o.correct).text.vi, 'Một đường kính của mặt bàn');
  [mv.figure.svg, sq.figure.svg].forEach(viFontsAtLeast18);
});
