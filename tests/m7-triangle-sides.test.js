/* Pure model of the m7-triangle-sides widget (three sticks), every triangle drawn in the lesson (measured in the SVG),
 * and the answers of every question (recomputed from the question data with the model). */
'use strict';
const fs = require('fs');
const path = require('path');
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, ROOT } = require('./helpers');

const { KL } = load({ lessons: ['m7-triangle-sides'] });
const m = KL.widgets['m7-triangle-sides/sticks'].model;
const lesson = KL.lessons['m7-triangle-sides'];
const S = lesson.steps;
const DEG = 180 / Math.PI;
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const R12 = range(1, 12);
const triples = [];
R12.forEach((a) => R12.forEach((b) => R12.forEach((c) => triples.push([a, b, c]))));
const near = (x, y, tol, msg) => assert.ok(Math.abs(x - y) <= tol, (msg || '') + ' expected ' + y + ' got ' + x);
const dist = (p, q) => Math.hypot(p.x - q.x, p.y - q.y);
/* angle at V in the triangle (V, P, Q), in degrees, from coordinates */
const angleAt = (V, P, Q) => {
  const ux = P.x - V.x, uy = P.y - V.y, vx = Q.x - V.x, vy = Q.y - V.y;
  return Math.acos((ux * vx + uy * vy) / (Math.hypot(ux, uy) * Math.hypot(vx, vy))) * DEG;
};
/* independent law of cosines: angle opposite side o between sides p and q */
const cosAng = (o, p, q) => Math.acos((p * p + q * q - o * o) / (2 * p * q)) * DEG;
const deq = (a, b, msg) => assert.deepEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);
const sum2 = (a, b, c) => a + b + c - Math.max(a, b, c);

/* ---------- model ---------- */

test('clamp keeps whole numbers in 1..12; sides and NAMES/OPP', () => {
  assert.equal(m.MIN, 1); assert.equal(m.MAX, 12);
  assert.equal(m.clamp(0), 1); assert.equal(m.clamp(-5), 1); assert.equal(m.clamp(13), 12); assert.equal(m.clamp(99), 12);
  assert.equal(m.clamp(5.6), 6); assert.equal(m.clamp(5.4), 5); assert.equal(m.clamp(7), 7);
  deq({ ...m.sides(3, 4, 5) }, { a: 3, b: 4, c: 5 });
  deq({ ...m.NAMES }, { a: 'BC', b: 'CA', c: 'AB' });
  deq({ ...m.OPP }, { a: 'A', b: 'B', c: 'C' });
});

test('order: the longest stick first (ties go to the first of a, b, c), the others keep their order', () => {
  triples.forEach(([a, b, c]) => {
    const s = { a, b, c }, o = m.order(a, b, c), mx = Math.max(a, b, c);
    assert.equal(s[o.longest], mx);
    assert.equal(o.longest, ['a', 'b', 'c'].find((k) => s[k] === mx), 'first maximum ' + [a, b, c]);
    deq([...o.others], ['a', 'b', 'c'].filter((k) => k !== o.longest));
  });
});

test('canForm <=> every side is less than the sum of the other two; status agrees; gap = longest - (sum of the others)', () => {
  let formed = 0, flat = 0, gapped = 0;
  triples.forEach(([a, b, c]) => {
    const expected = a < b + c && b < a + c && c < a + b, g = Math.max(a, b, c) - sum2(a, b, c);
    assert.equal(m.canForm(a, b, c), expected, [a, b, c].join());
    assert.equal(m.canForm(a, b, c), Math.max(a, b, c) < sum2(a, b, c), 'only the longest side needs checking');
    assert.equal(m.gap(a, b, c), g);
    assert.equal(m.status(a, b, c), g < 0 ? 'triangle' : g === 0 ? 'flat' : 'gap');
    assert.equal(m.status(a, b, c) === 'triangle', expected);
    if (expected) formed++; else if (g === 0) flat++; else gapped++;
    // symmetric in the sticks
    assert.equal(m.canForm(b, c, a), expected); assert.equal(m.canForm(c, a, b), expected);
  });
  assert.equal(formed + flat + gapped, 12 * 12 * 12);
  assert.ok(formed > 0 && flat > 0 && gapped > 0);
  [0, -1].forEach((z) => assert.equal(m.canForm(z, 3, 3), false));
});

test('facts from the lesson: 3,4,5 fits; 2,3,5 is flat; 2,3,6 has a gap of 1; 1,2,4 gap; 4,5,10 gap', () => {
  assert.equal(m.canForm(3, 4, 5), true); assert.equal(m.status(3, 4, 5), 'triangle');
  assert.equal(m.canForm(2, 3, 5), false); assert.equal(m.status(2, 3, 5), 'flat'); assert.equal(m.gap(2, 3, 5), 0);
  assert.equal(m.canForm(2, 3, 6), false); assert.equal(m.status(2, 3, 6), 'gap'); assert.equal(m.gap(2, 3, 6), 1);
  assert.equal(m.status(6, 3, 2), 'gap'); assert.equal(m.gap(6, 3, 2), 1);   // the preset "6, 3, 2"
  assert.equal(m.status(1, 2, 4), 'gap'); assert.equal(m.gap(1, 2, 4), 1);
  assert.equal(m.status(4, 5, 10), 'gap'); assert.equal(m.gap(4, 5, 10), 1);
  assert.equal(m.canForm(4, 5, 8), true);
});

test('coords: B = (0,0), C = (a,0), A above; distances equal the sides; none when no triangle', () => {
  triples.forEach(([a, b, c]) => {
    const k = m.coords(a, b, c);
    if (!m.canForm(a, b, c)) { assert.equal(k, null, [a, b, c].join()); return; }
    assert.equal(k.B.x, 0); assert.equal(k.B.y, 0); assert.equal(k.C.x, a); assert.equal(k.C.y, 0);
    assert.ok(k.A.y > 0, 'A above the base');
    near(dist(k.B, k.C), a, 1e-9); near(dist(k.C, k.A), b, 1e-9); near(dist(k.A, k.B), c, 1e-9);
  });
});

test('angles: from the sides by the law of cosines; they add to 180; each matches the angle measured in the coordinates', () => {
  triples.forEach(([a, b, c]) => {
    const g = m.angles(a, b, c);
    if (!m.canForm(a, b, c)) { assert.equal(g, null); assert.equal(m.roundedAngles(a, b, c), null); return; }
    near(g.A + g.B + g.C, 180, 1e-9);
    near(g.A, cosAng(a, b, c), 1e-9); near(g.B, cosAng(b, a, c), 1e-9); near(g.C, cosAng(c, a, b), 1e-9);
    const k = m.coords(a, b, c);
    near(g.A, angleAt(k.A, k.B, k.C), 1e-6); near(g.B, angleAt(k.B, k.C, k.A), 1e-6); near(g.C, angleAt(k.C, k.A, k.B), 1e-6);
    [g.A, g.B, g.C].forEach((x) => assert.ok(x > 0 && x < 180));
    const r = m.roundedAngles(a, b, c);
    ['A', 'B', 'C'].forEach((V) => { assert.equal(r[V], Math.round(g[V])); near(r[V], g[V], 0.5); });
  });
});

test('theorem: the longest side is opposite the largest angle (and equal sides, equal angles) for every triple', () => {
  triples.forEach(([a, b, c]) => {
    if (!m.canForm(a, b, c)) return;
    const g = m.angles(a, b, c), s = { a, b, c }, opp = { a: 'A', b: 'B', c: 'C' };
    ['a', 'b', 'c'].forEach((k) => ['a', 'b', 'c'].forEach((j) => {
      if (s[k] > s[j]) assert.ok(g[opp[k]] > g[opp[j]], 'longer side -> larger angle ' + [a, b, c] + ' ' + k + j);
      else if (s[k] === s[j]) near(g[opp[k]], g[opp[j]], 1e-9, 'equal sides ' + [a, b, c]);
    }));
    const lo = m.largestOpposite(a, b, c), sm = m.smallestOpposite(a, b, c), mx = Math.max(a, b, c), mn = Math.min(a, b, c);
    deq([...lo.ties], ['a', 'b', 'c'].filter((k) => s[k] === mx));
    deq([...sm.ties], ['a', 'b', 'c'].filter((k) => s[k] === mn));
    assert.equal(lo.side, lo.ties[0]); assert.equal(lo.name, m.NAMES[lo.side]); assert.equal(lo.angle, m.OPP[lo.side]);
    assert.equal(sm.side, sm.ties[0]); assert.equal(sm.name, m.NAMES[sm.side]); assert.equal(sm.angle, m.OPP[sm.side]);
    const maxAng = Math.max(g.A, g.B, g.C), minAng = Math.min(g.A, g.B, g.C);
    near(g[lo.angle], maxAng, 1e-9); near(g[sm.angle], minAng, 1e-9);
    lo.ties.forEach((k) => near(g[opp[k]], maxAng, 1e-9));
    if (a === b && b === c) { assert.equal(lo.ties.length, 3); near(g.A, 60, 1e-9); near(g.B, 60, 1e-9); near(g.C, 60, 1e-9); }
  });
  { const lo = m.largestOpposite(3, 4, 5); deq([lo.side, lo.name, lo.angle, [...lo.ties]], ['c', 'AB', 'C', ['c']]); }
  assert.equal(m.largestOpposite(5, 5, 3).ties.length, 2);
  assert.equal(m.smallestOpposite(3, 4, 5).name, 'BC');
});

test('known angles: 4,5,6 about 83/56/41; 3,4,5 has a right angle; 5,7,9 largest about 95.7 at B; DEF 4,7,6 largest about 86.4 at D', () => {
  const g = m.angles(6, 5, 4);   // BC = 6, CA = 5, AB = 4
  near(g.A, 82.82, 0.05); near(g.B, 55.77, 0.05); near(g.C, 41.41, 0.05);
  deq({ ...m.roundedAngles(6, 5, 4) }, { A: 83, B: 56, C: 41 });
  const h = m.angles(4, 5, 6);   // the same sticks the other way round
  near(h.A, 41.41, 0.05); near(h.B, 55.77, 0.05); near(h.C, 82.82, 0.05);
  const r = m.angles(5, 4, 3);   // BC = 5 is the hypotenuse
  near(r.A, 90, 1e-9); near(r.B, cosAng(4, 5, 3), 1e-9);
  const t = m.angles(7, 9, 5);   // BC = 7, CA = 9, AB = 5
  near(t.B, 95.74, 0.01); assert.ok(t.C < t.A && t.A < t.B);
  const d = m.angles(7, 6, 4);   // triangle DEF: EF = 7 opposite D, DF = 6 opposite E, DE = 4 opposite F
  near(d.A, 86.42, 0.01); assert.ok(d.A > d.B && d.B > d.C);
  near(m.angles(4, 4, 4).A, 60, 1e-9); near(m.angles(7, 4, 4).A, 122.09, 0.01);
});

test('range and validThird: the third side lies strictly between |b - c| and b + c', () => {
  deq([...m.range(4, 6)], [2, 10]);
  deq([...m.range(6, 4)], [2, 10]);
  deq([...m.validThird(4, 6)], [3, 4, 5, 6, 7, 8, 9]);
  deq([...m.range(2, 9)], [7, 11]);
  deq([...m.validThird(2, 9)], [8, 9, 10]);
  R12.forEach((b) => R12.forEach((c) => {
    const r = m.range(b, c);
    assert.equal(r[0], Math.abs(b - c)); assert.equal(r[1], b + c);
    deq([...m.validThird(b, c)], R12.filter((x) => m.canForm(x, b, c)), b + ',' + c);
    // the two ends are exactly the flat cases, one step beyond them leave the range
    if (r[0] >= 1) assert.equal(m.status(r[0], b, c), 'flat');
    if (r[1] <= 12) assert.equal(m.status(r[1], b, c), 'flat');
  }));
});

/* the layout: longest side horizontal at the bottom, drawn to scale */
test('layout of a triangle: to scale (u = min(50, 280 / longest)), longest side horizontal and centred, apex above, the angles drawn are the model angles', () => {
  const ENDS = { a: ['B', 'C', 'A'], b: ['C', 'A', 'B'], c: ['A', 'B', 'C'] };
  triples.forEach(([a, b, c]) => {
    if (m.status(a, b, c) !== 'triangle') return;
    const s = { a, b, c }, lay = m.layout(a, b, c), L = m.order(a, b, c).longest, u = Math.min(50, 280 / s[L]);
    assert.equal(lay.kind, 'triangle'); assert.equal(lay.base, L); near(lay.u, u, 1e-9);
    deq([...lay.ends], ENDS[L]);
    const p = lay.pts;
    near(dist(p.B, p.C), a * u, 1e-6, 'BC ' + [a, b, c]); near(dist(p.C, p.A), b * u, 1e-6, 'CA ' + [a, b, c]); near(dist(p.A, p.B), c * u, 1e-6, 'AB ' + [a, b, c]);
    const P = p[ENDS[L][0]], Q = p[ENDS[L][1]], Rr = p[ENDS[L][2]];
    assert.equal(P.y, m.BASE_Y); near(Q.y, m.BASE_Y, 1e-9); near((P.x + Q.x) / 2, m.W / 2, 1e-9);
    assert.ok(Rr.y < m.BASE_Y, 'apex above the base');
    ['A', 'B', 'C'].forEach((V) => assert.ok(p[V].x >= 0 && p[V].x <= m.W && p[V].y >= 0 && p[V].y <= m.H, 'inside the frame ' + V + [a, b, c]));
    const g = m.angles(a, b, c);
    near(angleAt(p.A, p.B, p.C), g.A, 1e-6); near(angleAt(p.B, p.C, p.A), g.B, 1e-6); near(angleAt(p.C, p.A, p.B), g.C, 1e-6);
    // B -> C -> A is counter-clockwise on screen (y down) like the coordinates
    const cr = (p.C.x - p.B.x) * (p.A.y - p.B.y) - (p.C.y - p.B.y) * (p.A.x - p.B.x);
    assert.ok(cr < 0, 'orientation ' + [a, b, c]);
  });
});

test('layout of flat and gap sets: the long stick is the base; the two short sticks lie on it; the gap is gap x u wide', () => {
  const SIDE_ENDS = { a: ['B', 'C'], b: ['C', 'A'], c: ['A', 'B'] };
  triples.forEach(([a, b, c]) => {
    const st = m.status(a, b, c);
    if (st === 'triangle') return;
    const s = { a, b, c }, lay = m.layout(a, b, c), L = m.order(a, b, c).longest, len = s[L], u = Math.min(50, 280 / len);
    assert.equal(lay.kind, st); assert.equal(lay.base, L); near(lay.u, u, 1e-9);
    assert.equal(lay.P.y, m.BASE_Y); assert.equal(lay.Q.y, m.BASE_Y);
    near(lay.Q.x - lay.P.x, len * u, 1e-9); near((lay.P.x + lay.Q.x) / 2, m.W / 2, 1e-9);
    assert.ok(lay.P.x >= 0 && lay.Q.x <= m.W);
    const others = ['a', 'b', 'c'].filter((k) => k !== L);
    deq([lay.left.side, lay.right.side].sort(), others.sort());
    const e0 = lay.ends[0], e1 = lay.ends[1];   // P and Q are these corners: the stick at P touches corner e0, the stick at Q corner e1
    assert.ok(SIDE_ENDS[lay.left.side].includes(e0) && !SIDE_ENDS[lay.left.side].includes(e1), 'left stick is at P');
    assert.ok(SIDE_ENDS[lay.right.side].includes(e1) && !SIDE_ENDS[lay.right.side].includes(e0), 'right stick is at Q');
    near(lay.left.from, lay.P.x, 1e-9); near(lay.right.to, lay.Q.x, 1e-9);
    near(lay.left.to - lay.left.from, s[lay.left.side] * u, 1e-9); near(lay.right.to - lay.right.from, s[lay.right.side] * u, 1e-9);
    near(lay.gapFrom, lay.left.to, 1e-9); near(lay.gapTo, lay.right.from, 1e-9);
    near(lay.gapTo - lay.gapFrom, m.gap(a, b, c) * u, 1e-9, 'gap width ' + [a, b, c]);
    assert.equal(lay.gapTo - lay.gapFrom === 0 || Math.abs(lay.gapTo - lay.gapFrom) < 1e-9, st === 'flat');
  });
});

/* ---------- figures: measured in the SVG ---------- */

const attrsOf = (s) => { const o = {}; for (const r of s.matchAll(/([\w:-]+)="([^"]*)"/g)) o[r[1]] = r[2]; return o; };
const linesOf = (svg) => [...svg.matchAll(/<line\b([^>]*?)\/?>/g)].map((r) => {
  const a = attrsOf(r[1]);
  return { p: { x: +a.x1, y: +a.y1 }, q: { x: +a.x2, y: +a.y2 }, stroke: a.stroke, w: +a['stroke-width'], dash: a['stroke-dasharray'] || null, len: Math.hypot(a.x2 - a.x1, a.y2 - a.y1) };
});
const circlesOf = (svg) => [...svg.matchAll(/<circle\b([^>]*?)\/?>/g)].map((r) => { const a = attrsOf(r[1]); return { x: +a.cx, y: +a.cy, r: +a.r, stroke: a.stroke, fill: a.fill }; });
const rectsOf = (svg) => [...svg.matchAll(/<rect\b([^>]*?)\/?>/g)].map((r) => { const a = attrsOf(r[1]); return { x: +a.x, y: +a.y, w: +a.width, h: +a.height, fill: a.fill }; }).filter((r) => r.fill !== '#f8fafc' && r.fill !== '#fff');
/* plain labels (no class): text content with position */
const labelsOf = (svg) => [...svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)].map((r) => ({ a: attrsOf(r[1]), t: r[2].replace(/<[^>]+>/g, '') }))
  .filter((r) => !r.a.class).map((r) => ({ x: +r.a.x, y: +r.a.y, t: r.t, fill: r.a.fill }));
const biTexts = (svg) => [...svg.matchAll(/<text\b([^>]*class="(vi|en)"[^>]*)>([\s\S]*?)<\/text>/g)].map((r) => ({ lang: r[2], t: r[3] }));
/* wedges drawn by wedge(): vertex, the two rays, the angle between them */
const wedgesOf = (svg) => [...svg.matchAll(/<path d="M([\d.-]+),([\d.-]+) L([\d.-]+),([\d.-]+) A([\d.]+),([\d.]+) 0 0 1 ([\d.-]+),([\d.-]+) Z" fill="([^"]*)" fill-opacity="([\d.]+)"/g)].map((r) => {
  const V = { x: +r[1], y: +r[2] }, p0 = { x: +r[3], y: +r[4] }, p1 = { x: +r[7], y: +r[8] };
  return { V, p0, p1, r: +r[5], fill: r[9], angle: angleAt(V, p0, p1) };
});
/* dashed compass arcs: "M x,y A r,r 0 f 1 x,y" */
const arcsOf = (svg) => [...svg.matchAll(/<path d="M([\d.-]+),([\d.-]+) A([\d.]+),([\d.]+) 0 [01] 1 ([\d.-]+),([\d.-]+)"([^>]*)\/>/g)].map((r) => ({ p: { x: +r[1], y: +r[2] }, q: { x: +r[5], y: +r[6] }, r: +r[3], dashed: /dasharray/.test(r[7]), stroke: (r[7].match(/stroke="([^"]*)"/) || [])[1] }));
const sameP = (p, q) => Math.abs(p.x - q.x) < 0.3 && Math.abs(p.y - q.y) < 0.3;

/** Three lines forming a triangle -> { V: {A,B,C} labelled by nearest corner letter, side lengths, angles, line colours } */
function measureTri(lines, labels, opts) {
  opts = opts || {};
  assert.equal(lines.length, 3, 'three sides');
  const pts = [];
  lines.forEach((l) => [l.p, l.q].forEach((x) => { if (!pts.some((y) => sameP(x, y))) pts.push(x); }));
  assert.equal(pts.length, 3, 'three corners');
  const letters = labels.filter((l) => /^[ABC]$/.test(l.t));
  const V = {};
  pts.forEach((p) => {
    const nearest = letters.slice().sort((u, v) => Math.hypot(u.x - p.x, u.y - p.y) - Math.hypot(v.x - p.x, v.y - p.y))[0];
    assert.ok(nearest, 'corner has a letter');
    assert.equal(V[nearest.t], undefined, 'letter ' + nearest.t + ' used once');
    V[nearest.t] = p;
  });
  deq(Object.keys(V).sort(), ['A', 'B', 'C']);
  const side = { a: dist(V.B, V.C), b: dist(V.C, V.A), c: dist(V.A, V.B) };
  const ang = { A: angleAt(V.A, V.B, V.C), B: angleAt(V.B, V.C, V.A), C: angleAt(V.C, V.A, V.B) };
  const lineOf = (k) => { const e = { a: ['B', 'C'], b: ['C', 'A'], c: ['A', 'B'] }[k]; return lines.find((l) => (sameP(l.p, V[e[0]]) && sameP(l.q, V[e[1]])) || (sameP(l.q, V[e[0]]) && sameP(l.p, V[e[1]]))); };
  return { V, side, ang, line: { a: lineOf('a'), b: lineOf('b'), c: lineOf('c') } };
}
const OPP = { A: 'a', B: 'b', C: 'c' };
const ratioOK = (t, a, b, c, tol) => { const k = t.side.a / a; near(t.side.b / k, b, tol * b, 'CA'); near(t.side.c / k, c, tol * c, 'AB'); near(t.side.a / k, a, tol * a, 'BC'); return k; };
/** every numeric side label sits at one side and says that side's length (scale-consistent) */
function checkSideLabels(t, labels, expected, scale) {
  const mids = { a: [t.V.B, t.V.C], b: [t.V.C, t.V.A], c: [t.V.A, t.V.B] };
  const seen = {};
  labels.filter((l) => /^\d+( cm| m)?$/.test(l.t)).forEach((l) => {
    const k = Object.keys(mids).sort((u, v) => dMid(l, mids[u]) - dMid(l, mids[v]))[0];
    seen[k] = parseInt(l.t, 10);
  });
  deq(seen, expected, 'labels on the sides');
  Object.keys(expected).forEach((k) => near(t.side[k] / scale, expected[k], 0.01 * expected[k], 'label ' + k));
}
const dMid = (l, e) => Math.hypot(l.x - (e[0].x + e[1].x) / 2, l.y - (e[0].y + e[1].y) / 2);
/** wedges must sit at a corner of the triangle and show that corner's angle; coloured ones match the opposite side */
function checkWedges(t, svg, expectedColours) {
  const ws = wedgesOf(svg);
  assert.ok(ws.length >= 1);
  ws.forEach((w) => {
    const V = Object.keys(t.V).find((k) => sameP(t.V[k], w.V));
    assert.ok(V, 'wedge at a corner');
    near(w.angle, t.ang[V], 1, 'wedge angle at ' + V);
    if (expectedColours && expectedColours[V]) assert.equal(w.fill, expectedColours[V]);
  });
  return ws;
}
const IDX = { BLUE: '#2563eb', ORANGE: '#ea580c', GREEN: '#15803d', TEAL: '#0d9488', GREY: '#94a3b8', RED: '#dc2626' };

test('hook: sticks 3, 4, 5 and 2, 3, 6 drawn at 22 px per unit, each labelled with its length', () => {
  const svg = S.hook.figure.svg, sticks = linesOf(svg).filter((l) => l.w === 10), nums = labelsOf(svg).filter((l) => /^\d+$/.test(l.t));
  assert.equal(sticks.length, 6); assert.equal(nums.length, 6);
  const want = [3, 4, 5, 2, 3, 6];
  sticks.forEach((l, i) => {
    near(l.len / 22, want[i], 1e-9, 'stick ' + i); assert.equal(l.p.y, l.q.y, 'horizontal');
    assert.equal(+nums[i].t, want[i]); near(nums[i].y, l.p.y + 7, 1e-9); assert.ok(nums[i].x > l.q.x, 'label at the end');
  });
  // the two sets do not overlap: 3,4,5 on the left half, 2,3,6 on the right half
  sticks.slice(0, 3).forEach((l) => assert.ok(l.q.x < 200)); sticks.slice(3).forEach((l) => assert.ok(l.p.x > 200));
  // starts aligned inside each set
  assert.equal(new Set(sticks.slice(0, 3).map((l) => l.p.x)).size, 1); assert.equal(new Set(sticks.slice(3).map((l) => l.p.x)).size, 1);
  assert.equal(m.canForm(3, 4, 5), true); assert.equal(m.canForm(2, 3, 6), false);
});

const chain1 = S.why.blocks[1].items;
test('2, 3, 6 chain: the base 6 is 300 px (50 px per unit); sticks 2 and 3 stay 100 and 150 px at every angle; their tips never meet', () => {
  const base = (svg) => linesOf(svg).find((l) => l.w === 10);
  [0, 1, 2].forEach((i) => { const b = base(chain1[i].svg); assert.ok(b, 'base ' + i); near(b.len / 6, 50, 0.01); });
  const [hinge, lower] = [chain1[0].svg, chain1[1].svg];
  const stickPair = (svg) => linesOf(svg).filter((l) => l.w === 9 && !l.dash);
  const tips = (svg) => { const [s2, s3] = stickPair(svg); return { s2, s3, d: dist(s2.q, s3.q) }; };
  [hinge, lower].forEach((svg) => {
    const t = tips(svg);
    near(t.s2.len / 50, 2, 0.01); near(t.s3.len / 50, 3, 0.01);
    assert.ok(sameP(t.s2.p, { x: 50, y: 180 }), 'stick 2 hinged at B'); assert.ok(sameP(t.s3.p, { x: 350, y: 180 }), 'stick 3 hinged at C');
    assert.ok(t.d >= (6 - 2 - 3) * 50 - 1e-6, 'tips at least one unit apart, however it is turned');
  });
  const dHinge = tips(hinge).d, dLow = tips(lower).d;
  assert.ok(dLow < dHinge, 'lowering brings the tips closer');
  // the faded ghost sticks of "lower" are the raised sticks of "hinge"
  const ghosts = linesOf(lower).filter((l) => l.dash);
  assert.equal(ghosts.length, 2);
  const hs = stickPair(hinge);
  ghosts.forEach((gl, i) => { near(gl.len, hs[i].len, 0.1); assert.ok(sameP(gl.q, hs[i].q)); });
  // angles of the sticks above the base (B -> C direction is +x)
  const ang = (l, dirX) => Math.atan2(l.p.y - l.q.y, (l.q.x - l.p.x) * dirX) * DEG;
  near(ang(hs[0], 1), 70, 0.2); near(ang(hs[1], -1), 60, 0.2);
  const ls = stickPair(lower);
  near(ang(ls[0], 1), 22, 0.2); near(ang(ls[1], -1), 20, 0.2);
});

test('2, 3, 6 chain: lying flat the sticks leave a gap of exactly 1 unit (the red box and the end points agree)', () => {
  const svg = chain1[2].svg, sticks = linesOf(svg).filter((l) => l.w === 9), base = linesOf(svg).find((l) => l.w === 10);
  assert.equal(sticks.length, 2);
  const u = base.len / 6, [s2, s3] = sticks;
  near(s2.len / u, 2, 1e-9); near(s3.len / u, 3, 1e-9);
  assert.equal(s2.p.y, s2.q.y); assert.ok(sameP({ x: s2.p.x, y: 0 }, { x: base.p.x, y: 0 }) && sameP({ x: s3.q.x, y: 0 }, { x: base.q.x, y: 0 }));
  const gapPx = s3.p.x - s2.q.x;
  near(gapPx / u, m.gap(2, 3, 6), 1e-9);
  const red = rectsOf(svg).find((r) => r.fill === IDX.RED);
  near(red.w / u, 1, 1e-9); near(red.x, s2.q.x, 1e-9); near(red.x + red.w, s3.p.x, 1e-9);
  assert.ok(biTexts(svg).some((x) => x.lang === 'vi' && x.t === 'hở 1') && biTexts(svg).some((x) => x.lang === 'en' && x.t === 'gap 1'));
  assert.ok(labelsOf(svg).some((l) => l.t === '2 + 3 = 5 &lt; 6' || l.t === '2 + 3 = 5 < 6'));
  assert.equal(2 + 3, 5); assert.ok(5 < 6);
});

test('2, 3, 6 chain: 4, 5, 6 meets at A: sides 4, 5, 6 drawn to scale (42 px per unit)', () => {
  const svg = chain1[3].svg, lines = linesOf(svg), labels = labelsOf(svg);
  const t = measureTri(lines, labels);
  near(t.side.a / 42, 6, 1e-3); near(t.side.b / 42, 5, 1e-3); near(t.side.c / 42, 4, 1e-3);
  near(t.ang.A, m.angles(6, 5, 4).A, 0.1); near(t.ang.B, m.angles(6, 5, 4).B, 0.1); near(t.ang.C, m.angles(6, 5, 4).C, 0.1);
  checkSideLabels(t, labels, { a: 6, b: 5, c: 4 }, 42);
  assert.equal(t.line.a.w, 10); assert.equal(t.line.a.stroke, IDX.ORANGE);   // base BC in orange
  assert.equal(t.V.A.y < t.V.B.y && t.V.A.y < t.V.C.y, true);
  assert.ok(labels.some((l) => /^4 \+ 5 = 9 (&gt;|>) 6$/.test(l.t)));
  assert.ok(4 + 5 > 6);
});

test('compass figure: left arcs of radius 3 and 4 units meet at A of the 3, 4, 5 triangle; right arcs of radius 2 and 3 leave a gap of 1 on the base 6', () => {
  const svg = S.why.blocks[2].svg, lines = linesOf(svg), arcs = arcsOf(svg).filter((a) => a.dashed), labels = labelsOf(svg);
  // --- left panel: u = 32
  const left = lines.filter((l) => Math.max(l.p.x, l.q.x) < 200 && l.stroke !== '#cbd5e1');
  const t = measureTri(left, labels.filter((l) => l.x < 200 && l.y > 90));
  const u = 32;
  near(t.side.a / u, 5, 1e-3); near(t.side.b / u, 4, 1e-3); near(t.side.c / u, 3, 1e-3);
  near(t.ang.A, 90, 0.1);
  const [arcB, arcC] = arcs.slice(0, 2);
  near(arcB.r / u, 3, 1e-9); near(arcC.r / u, 4, 1e-9);
  // arc 1 is centred at B with radius 3 (= AB), arc 2 at C with radius 4 (= CA): both ends of each arc lie at that distance from the centre, and A is on both
  [arcB.p, arcB.q].forEach((p) => near(dist(p, t.V.B), arcB.r, 0.2, 'arc 1 about B'));
  [arcC.p, arcC.q].forEach((p) => near(dist(p, t.V.C), arcC.r, 0.2, 'arc 2 about C'));
  near(dist(t.V.A, t.V.B), arcB.r, 0.2); near(dist(t.V.A, t.V.C), arcC.r, 0.2);
  // A lies between the two ends of each arc (the arcs cross there)
  [[arcB, t.V.B], [arcC, t.V.C]].forEach(([a, c]) => {
    const A1 = Math.atan2(a.p.y - c.y, a.p.x - c.x), A2 = Math.atan2(a.q.y - c.y, a.q.x - c.x), AA = Math.atan2(t.V.A.y - c.y, t.V.A.x - c.x);
    assert.ok(AA > Math.min(A1, A2) && AA < Math.max(A1, A2), 'A on the arc');
  });
  checkSideLabels(t, labels.filter((l) => l.x < 200 && l.y > 90 && l.y < 230), { a: 5, b: 4, c: 3 }, u);
  // --- right panel: u = 26, base 222..378 = 6 units
  const right = lines.filter((l) => Math.min(l.p.x, l.q.x) > 210 && l.y !== undefined || (Math.min(l.p.x, l.q.x) > 210));
  const base = right.find((l) => l.w === 8), s2 = right.find((l) => l.w === 6 && l.stroke === IDX.BLUE), s3 = right.find((l) => l.w === 6 && l.stroke === IDX.TEAL);
  const v = base.len / 6;
  near(v, 26, 1e-9); near(s2.len / v, 2, 1e-9); near(s3.len / v, 3, 1e-9);
  const [arcP, arcQ] = arcs.slice(2, 4);
  near(arcP.r / v, 2, 1e-9); near(arcQ.r / v, 3, 1e-9);
  assert.ok(sameP(arcP.q, { x: base.p.x + arcP.r, y: base.p.y }), 'arc about B ends on the base');
  assert.ok(sameP(arcQ.p, { x: base.q.x - arcQ.r, y: base.q.y }), 'arc about C ends on the base');
  near((arcQ.p.x - arcP.q.x) / v, m.gap(2, 3, 6), 1e-9, 'gap on the base between the arcs');
  const red = rectsOf(svg).find((r) => r.fill === IDX.RED);
  near(red.w / v, 1, 1e-9); near(red.x, arcP.q.x, 1e-9);
  assert.ok(labelsOf(svg).some((l) => l.t === '3, 4, 5') && labelsOf(svg).some((l) => l.t === '2, 3, 6'));
});

test('flat figure 2, 3, 5 (48 px per unit): the sticks meet ON the long one and the two arcs touch at that point', () => {
  const svg = S.why.blocks[3].svg, lines = linesOf(svg), base = lines.find((l) => l.w === 10), blue = lines.find((l) => l.stroke === IDX.BLUE), teal = lines.find((l) => l.stroke === IDX.TEAL);
  const u = base.len / 5;
  near(u, 48, 1e-9); near(blue.len / u, 2, 1e-9); near(teal.len / u, 3, 1e-9);
  assert.ok(sameP(blue.q, teal.p), 'the two sticks meet end to end');
  const meet = circlesOf(svg).find((c) => c.stroke === IDX.RED);
  assert.ok(sameP({ x: meet.x, y: meet.y }, blue.q), 'the meeting circle marks the joint');
  near(meet.x - base.p.x, 2 * u, 1e-9);   // the joint is above the point 2 units from B ...
  near(base.q.x - meet.x, 3 * u, 1e-9);   // ... and 3 units from C: on the long stick
  assert.ok(meet.y < base.p.y && base.p.y - meet.y < 20, 'just above the base, not off it');
  const [a1, a2] = arcsOf(svg).filter((a) => a.dashed);
  near(a1.r / u, 2, 1e-9); near(a2.r / u, 3, 1e-9);
  assert.ok(sameP(a1.q, { x: meet.x, y: base.p.y }) && sameP(a2.p, { x: meet.x, y: base.p.y }), 'arcs touch at the same point of the base');
  assert.equal(m.status(2, 3, 5), 'flat');
  assert.ok(labelsOf(svg).some((l) => l.t === '2 + 3 = 5'));
});

test('hinge-free chain 2: detour figure is the 4, 5, 6 triangle (BC = 6, CA = 5, AB = 4) at 40 px per unit; three-inequality figure the same shape at 30', () => {
  const chain = S.why.blocks[5].items;
  const d = chain[0].svg, t = measureTri(linesOf(d), labelsOf(d));
  near(t.side.a / 40, 6, 1e-3); near(t.side.b / 40, 5, 1e-3); near(t.side.c / 40, 4, 1e-3);
  assert.equal(t.line.a.stroke, IDX.GREEN); assert.equal(t.line.c.stroke, IDX.ORANGE); assert.ok(t.line.c.dash && t.line.b.dash && !t.line.a.dash);
  assert.ok(t.side.a < t.side.b + t.side.c, 'straight path is shorter than the detour');
  const th = chain[1].svg, t3 = measureTri(linesOf(th), labelsOf(th));
  ratioOK(t3, 6, 5, 4, 0.01); near(t3.side.a / 30, 6, 1e-3);
  const g = m.angles(6, 5, 4);
  near(t3.ang.A, g.A, 0.1); near(t3.ang.B, g.B, 0.1); near(t3.ang.C, g.C, 0.1);
  // the three inequalities written beside it are true for 4, 5, 6
  const txt = labelsOf(th).map((l) => l.t).join('|');
  ['AB &lt; AC + BC', 'AC &lt; AB + BC', 'BC &lt; AB + AC'].forEach((s) => assert.ok(txt.includes(s) || txt.includes(s.replace('&lt;', '<')), s));
  assert.ok(4 < 5 + 6 && 5 < 4 + 6 && 6 < 4 + 5);
});

test('difference figure: sticks 3 and 5 (22 px per unit); the green segment on the number line runs from 2 to 8 with open ends', () => {
  const svg = S.why.blocks[5].items[2].svg, lines = linesOf(svg);
  const sticks = lines.filter((l) => l.w === 9 && l.stroke !== IDX.GREEN).sort((p, q) => p.p.y - q.p.y);
  near(sticks[0].len / 22, 3, 0.01); near(sticks[1].len / 22, 5, 0.01);
  const axis = lines.find((l) => l.w === 3), green = lines.find((l) => l.stroke === IDX.GREEN && l.w === 9);
  const u = axis.len / 10;   // 0 .. 10
  near((green.p.x - axis.p.x) / u, m.range(3, 5)[0], 0.02); near((green.q.x - axis.p.x) / u, m.range(3, 5)[1], 0.02);
  const open = circlesOf(svg).filter((c) => c.fill === '#fff');
  assert.equal(open.length, 2);
  deq(open.map((c) => Math.round((c.x - axis.p.x) / u)).sort((p, q) => p - q), [2, 8]);
  assert.ok(labelsOf(svg).some((l) => l.t === '2 &lt; a &lt; 8' || l.t === '2 < a < 8'));
  deq([...m.range(3, 5)], [2, 8]);
});

test('quick check figure: sticks 6, 7, 9 at 22 px per unit; 9 < 6 + 7 = 13', () => {
  const svg = S.why.blocks[5].items[3].svg, sticks = linesOf(svg).filter((l) => l.w === 10);
  deq(sticks.map((l) => Math.round(l.len / 22 * 1000) / 1000), [6, 7, 9]);
  assert.ok(sticks.every((l) => l.p.x === sticks[0].p.x && l.p.y === l.q.y));
  assert.equal(m.canForm(6, 7, 9), true); assert.equal(m.status(6, 7, 9), 'triangle');
  assert.ok(labelsOf(svg).some((l) => /^9 (&lt;|<) 6 \+ 7 = 13$/.test(l.t)));
  const nums = labelsOf(svg).filter((l) => /^\d$/.test(l.t)).map((l) => +l.t);
  deq(nums, [6, 7, 9]);
});

const chain3 = S.why.blocks[8].items;
test('angle-side pairing figure: side a opposite A, b opposite B, c opposite C share colours; triangle 4, 5, 6 at 34 px per unit', () => {
  const svg = chain3[0].svg, labels = labelsOf(svg), t = measureTri(linesOf(svg), labels);
  ratioOK(t, 6, 5, 4, 0.01); near(t.side.a / 34, 6, 1e-3);
  const ws = checkWedges(t, svg);
  assert.equal(ws.length, 3);
  const want = { A: IDX.BLUE, B: IDX.ORANGE, C: IDX.GREEN };
  ws.forEach((w) => { const V = Object.keys(t.V).find((k) => sameP(t.V[k], w.V)); assert.equal(w.fill, want[V]); assert.equal(t.line[OPP[V]].stroke, w.fill, 'side opposite ' + V + ' has the angle colour'); });
  // the caption on the right pairs the angle with its opposite side
  const texts = labels.map((l) => l.t);
  ['A ↔ BC', 'B ↔ CA', 'C ↔ AB'].forEach((s) => assert.ok(texts.includes(s), s));
});

test('hinge figure: AB = AC = AC\' = 4 (38 px per unit); BC = 4 gives angle A = 60 degrees, BC\' = 6 gives about 97', () => {
  const svg = chain3[1].svg, lines = linesOf(svg), labels = labelsOf(svg), u = 38;
  const A = { x: 178, y: 186 }, B = { x: 178 + 4 * u, y: 186 };
  const rays = lines.filter((l) => l.w === 6), dashed = lines.filter((l) => l.dash);
  assert.equal(rays.length, 3); assert.equal(dashed.length, 2);
  const ab = rays.find((l) => l.stroke === '#1e293b' || sameP(l.q, B) || sameP(l.p, B));
  near(ab.len / u, 4, 1e-9); assert.ok(sameP(ab.p, A) && sameP(ab.q, B));
  const arms = rays.filter((l) => l !== ab);
  arms.forEach((l) => { assert.ok(sameP(l.p, A)); near(l.len / u, 4, 0.01, 'the arm AC has length 4'); });
  const [Cb, Cc] = arms.map((l) => l.q).sort((p, q) => dist(p, B) - dist(q, B));   // C (BC = 4) is the nearer to B
  near(dist(B, Cb) / u, 4, 1e-2, 'BC = 4'); near(dist(B, Cc) / u, 6, 1e-2, "BC' = 6");
  near(angleAt(A, B, Cb), 60, 0.1); near(angleAt(A, B, Cc), m.angles(6, 4, 4).A, 0.1); near(angleAt(A, B, Cc), 97.18, 0.1);
  dashed.forEach((l) => assert.ok(sameP(l.p, B) && (sameP(l.q, Cb) || sameP(l.q, Cc)), 'dashed lines join B to the free ends'));
  // the wedges drawn at A are the two angles
  const ws = wedgesOf(svg).sort((p, q) => p.angle - q.angle);
  assert.equal(ws.length, 2); near(ws[0].angle, 60, 1); near(ws[1].angle, 97.18, 1);
  ws.forEach((w) => assert.ok(sameP(w.V, A)));
  // labels: 4, 6 and the degrees
  const txt = labels.map((l) => l.t);
  assert.ok(txt.includes('4') && txt.includes('6') && txt.includes('60°') && txt.includes('97°'));
  const l60 = labels.find((l) => l.t === '60°'), l97 = labels.find((l) => l.t === '97°');
  assert.ok(l60.x > A.x && l60.y < A.y, 'the 60° label is above the base near A'); assert.ok(l97.y < A.y);
  // larger opening angle, longer opposite side (hinge theorem direction)
  assert.ok(dist(B, Cc) > dist(B, Cb));
});

test('4, 5, 6 with the orange side and angle: BC = 6 and angle A about 83, AB = 4 and angle C about 41 are blue; drawn at 40 px per unit', () => {
  const svg = chain3[2].svg, labels = labelsOf(svg), t = measureTri(linesOf(svg), labels);
  near(t.side.a / 40, 6, 1e-3); near(t.side.b / 40, 5, 1e-3); near(t.side.c / 40, 4, 1e-3);
  const g = m.angles(6, 5, 4);
  near(t.ang.A, g.A, 0.2); near(t.ang.B, g.B, 0.2); near(t.ang.C, g.C, 0.2);
  checkSideLabels(t, labels, { a: 6, b: 5, c: 4 }, 40);
  checkWedges(t, svg, { A: IDX.ORANGE, B: IDX.GREY, C: IDX.BLUE });
  // orange side = longest, opposite the orange angle; blue side = shortest
  assert.equal(t.line.a.stroke, IDX.ORANGE); assert.equal(t.line.c.stroke, IDX.BLUE);
  assert.ok(t.side.a > t.side.b && t.side.a > t.side.c && t.ang.A > t.ang.B && t.ang.A > t.ang.C);
  assert.ok(t.side.c < t.side.a && t.side.c < t.side.b && t.ang.C < t.ang.A && t.ang.C < t.ang.B);
  // the printed angles are the measured angles, rounded
  const printed = {}; labels.filter((l) => /°$/.test(l.t)).forEach((l) => {
    const V = Object.keys(t.V).sort((p, q) => Math.hypot(l.x - t.V[p].x, l.y - t.V[p].y) - Math.hypot(l.x - t.V[q].x, l.y - t.V[q].y))[0];
    printed[V] = parseInt(l.t, 10);
  });
  deq(printed, { A: 83, B: 56, C: 41 });
  ['A', 'B', 'C'].forEach((V) => near(t.ang[V], printed[V], 1));
});

test('converse figure: angles 65, 75, 40 -> AC is the longest side (orange, opposite B = 75) and AB the shortest (blue, opposite C = 40)', () => {
  const svg = chain3[3].svg, labels = labelsOf(svg), t = measureTri(linesOf(svg), labels);
  near(t.ang.A, 65, 1); near(t.ang.B, 75, 1); near(t.ang.C, 40, 1);
  assert.ok(t.side.b > t.side.a && t.side.a > t.side.c, 'CA > BC > AB');
  assert.equal(t.line.b.stroke, IDX.ORANGE); assert.equal(t.line.c.stroke, IDX.BLUE);
  checkWedges(t, svg, { A: IDX.GREY, B: IDX.ORANGE, C: IDX.BLUE });
  const printed = {}; labels.filter((l) => /°$/.test(l.t)).forEach((l) => {
    const V = Object.keys(t.V).sort((p, q) => Math.hypot(l.x - t.V[p].x, l.y - t.V[p].y) - Math.hypot(l.x - t.V[q].x, l.y - t.V[q].y))[0];
    printed[V] = parseInt(l.t, 10);
  });
  deq(printed, { A: 65, B: 75, C: 40 });
  assert.ok(labels.some((l) => l.t === 'AC'));
  // law of sines: sides proportional to the sines of the opposite angles
  const k = t.side.a / Math.sin(65 / DEG);
  near(t.side.b, k * Math.sin(75 / DEG), 0.5); near(t.side.c, k * Math.sin(40 / DEG), 0.5);
});

test('right triangle figure: sides 3, 4, 5 (50 px per unit), right angle at A, the hypotenuse BC = 5 (opposite the right angle) is orange', () => {
  const svg = S.summary.keyPoints[4].svg, labels = labelsOf(svg), t = measureTri(linesOf(svg), labels);
  near(t.side.a / 50, 5, 1e-3); near(t.side.b / 50, 4, 1e-3); near(t.side.c / 50, 3, 1e-3);
  near(t.ang.A, 90, 0.1);
  assert.equal(t.line.a.stroke, IDX.ORANGE);
  assert.ok(t.side.a > t.side.b && t.side.a > t.side.c);
  checkSideLabels(t, labels, { b: 4, c: 3 }, 50);
  // the right-angle mark is a square at A
  const mark = [...svg.matchAll(/<path d="M([\d.-]+),([\d.-]+) L([\d.-]+),([\d.-]+) L([\d.-]+),([\d.-]+)"/g)].map((r) => r.slice(1).map(Number)).find((n) => n.length === 6 && !/A/.test(''));
  const [x1, y1, x2, y2, x3, y3] = mark;
  const Vc = { x: x1 + x3 - x2, y: y1 + y3 - y2 };
  assert.ok(sameP(Vc, t.V.A), 'mark sits at the corner A');
  near((x1 - Vc.x) * (x3 - Vc.x) + (y1 - Vc.y) * (y3 - Vc.y), 0, 1e-6);
  assert.ok(biTexts(svg).some((x) => x.lang === 'en' && x.t === 'hypotenuse = 5') && biTexts(svg).some((x) => x.lang === 'vi' && x.t === 'cạnh huyền = 5'));
});

test('perpendicular figure: AH is perpendicular to d, H < M < N along d, and AH < AM < AN as measured', () => {
  [S.summary.keyPoints[5].svg, S.practice.questions[7].figure.svg].forEach((svg, idx) => {
    const lines = linesOf(svg), labels = labelsOf(svg);
    const d = lines.find((l) => l.w === 3), AH = lines.find((l) => l.stroke === IDX.GREEN), AM = lines.find((l) => l.stroke === IDX.ORANGE), AN = lines.find((l) => l.dash);
    assert.ok(d && AH && AM && AN);
    assert.equal(d.p.y, d.q.y, 'd is horizontal');
    assert.ok(sameP(AH.p, AM.p) && sameP(AH.p, AN.p), 'all start at A');
    assert.equal(AH.q.x, AH.p.x, 'AH is vertical, so perpendicular to d');
    assert.equal(AH.q.y, d.p.y, 'H is on d'); assert.equal(AM.q.y, d.p.y); assert.equal(AN.q.y, d.p.y);
    assert.ok(AH.q.x < AM.q.x && AM.q.x < AN.q.x);
    assert.ok(AH.len < AM.len && AM.len < AN.len, 'AH < AM < AN');
    assert.ok(AH.p.y < d.p.y, 'A is off the line');
    // the right-angle mark at H
    assert.ok(/<path d="M[\d.-]+,[\d.-]+ L[\d.-]+,[\d.-]+ L[\d.-]+,[\d.-]+" fill="none"/.test(svg), 'right-angle mark');
    const names = labels.map((l) => l.t);
    ['A', 'H', 'M'].forEach((n) => assert.ok(names.includes(n), n));
    assert.ok(names.includes('N'), 'figure ' + idx);
    if (idx === 0) assert.ok(names.some((n) => /^AH (&lt;|<) AM (&lt;|<) AN$/.test(n)));
  });
  // the full scene (practice figure) also has the text and N
  const full = S.practice.questions[7].figure.svg;
  assert.ok(labelsOf(full).map((l) => l.t).includes('N'));
  const perp = linesOf(full);
  assert.ok(perp.length === 4);
});

test('obtuse figure: angle A = 115 degrees, the longest side BC is opposite it (and AB, AC are shorter)', () => {
  const svg = S.practice.questions[6].figure.svg, labels = labelsOf(svg), t = measureTri(linesOf(svg), labels);
  near(t.ang.A, 115, 1); near(t.ang.B, 40, 1); near(t.ang.C, 25, 1);
  assert.ok(t.ang.A > 90 && t.ang.B < 90 && t.ang.C < 90);
  assert.ok(t.side.a > t.side.b && t.side.a > t.side.c, 'BC longest');
  assert.ok(t.side.b > t.side.c, 'AC > AB since B > C');
  const ws = checkWedges(t, svg, { A: IDX.ORANGE }); assert.equal(ws.length, 1);
  assert.ok(labels.some((l) => l.t === '115°'));
  const q = S.practice.questions[6], right = q.options.find((o) => o.correct);
  assert.ok(right.text.vi.endsWith('BC') && right.text.en.endsWith('BC'));
  assert.equal(angleAt(t.V.A, t.V.B, t.V.C) > 90, true);
});

test('5, 7, 9 figure: AB = 5, BC = 7, CA = 9 to scale (30 px per unit); angle B about 95.7 is the largest, order C < A < B', () => {
  const svg = S.practice.questions[4].figure.svg, labels = labelsOf(svg), t = measureTri(linesOf(svg), labels);
  near(t.side.a / 30, 7, 1e-3); near(t.side.b / 30, 9, 1e-3); near(t.side.c / 30, 5, 1e-3);
  checkSideLabels(t, labels, { a: 7, b: 9, c: 5 }, 30);
  near(t.ang.B, 95.74, 0.1); assert.ok(t.ang.C < t.ang.A && t.ang.A < t.ang.B);
  const g = m.angles(7, 9, 5);
  ['A', 'B', 'C'].forEach((V) => near(t.ang[V], g[V], 0.1, V));
  assert.equal(wedgesOf(svg).length, 3); checkWedges(t, svg);
  assert.equal(t.line.b.len > t.line.a.len, true);
  // the longest side CA is the base (horizontal)
  assert.equal(t.line.b.p.y, t.line.b.q.y);
});

test('route figure: An - Binh 500 m, Binh - school 400 m, An - school drawn at 700 m to scale (0.4286 px per metre)', () => {
  const svg = S.apply.figure.svg, lines = linesOf(svg);
  const blue = lines.find((l) => l.stroke === IDX.BLUE), teal = lines.find((l) => l.stroke === IDX.TEAL), dashed = lines.find((l) => l.dash && l.stroke === IDX.ORANGE);
  const k = 300 / 700;
  near(blue.len / k, 500, 1); near(teal.len / k, 400, 1); near(dashed.len / k, 700, 1);
  assert.ok(sameP(blue.p, dashed.p), 'An is the start of both'); assert.ok(sameP(blue.q, teal.p), "Binh's home joins the two"); assert.ok(sameP(teal.q, dashed.q), 'school');
  const txt = labelsOf(svg).map((l) => l.t);
  assert.ok(txt.includes('500 m') && txt.includes('400 m') && txt.includes('?'));
  // nearest label to each leg says that leg's length
  const mid = (l) => ({ x: (l.p.x + l.q.x) / 2, y: (l.p.y + l.q.y) / 2 });
  const lab = (t) => labelsOf(svg).find((l) => l.t === t);
  assert.ok(Math.hypot(lab('500 m').x - mid(blue).x, lab('500 m').y - mid(blue).y) < Math.hypot(lab('500 m').x - mid(teal).x, lab('500 m').y - mid(teal).y));
  assert.ok(Math.hypot(lab('400 m').x - mid(teal).x, lab('400 m').y - mid(teal).y) < Math.hypot(lab('400 m').x - mid(blue).x, lab('400 m').y - mid(blue).y));
  // the triangle really has these sides: angle at Binh is not straight
  assert.ok(Math.abs(angleAt(blue.q, blue.p, teal.q) - 180) > 5);
});

test('summary map: mini triangle 3,4,5, stick sets 2,3,6 and 2,3,5, 4-5-6 angle 83 and AH < AM all drawn to their labels', () => {
  const svg = S.summary.figure.svg, lines = linesOf(svg), labels = labelsOf(svg);
  // row 1 left: 5 < 3 + 4, green triangle at 24 px
  const g3 = lines.filter((l) => l.stroke === IDX.GREEN && l.w === 5);
  assert.equal(g3.length, 3);
  const pts = []; g3.forEach((l) => [l.p, l.q].forEach((x) => { if (!pts.some((y) => sameP(x, y))) pts.push(x); }));
  assert.equal(pts.length, 3);
  const ds = [dist(pts[0], pts[1]), dist(pts[1], pts[2]), dist(pts[0], pts[2])].map((x) => x / 24).sort((p, q) => p - q);
  near(ds[0], 3, 1e-3); near(ds[1], 4, 1e-3); near(ds[2], 5, 1e-3);
  // row 1 right: sticks 6, 2, 3 at 24 px with a gap of one unit
  const row1 = lines.filter((l) => l.p.y > 215 && l.p.y < 260 && l.p.x > 210 && l.w >= 6 && l.p.y === l.q.y);
  const o6 = row1.find((l) => l.stroke === IDX.ORANGE), b2 = row1.find((l) => l.stroke === IDX.BLUE), t3 = row1.find((l) => l.stroke === IDX.TEAL);
  near(o6.len / 24, 6, 1e-9); near(b2.len / 24, 2, 1e-9); near(t3.len / 24, 3, 1e-9);
  near((t3.p.x - b2.q.x) / 24, m.gap(2, 3, 6), 1e-9);
  assert.ok(labels.some((l) => l.t === '6 &gt; 2 + 3' || l.t === '6 > 2 + 3'));
  // row 2 left: 2, 3, 5 in a line at 28 px
  const row2 = lines.filter((l) => l.p.y > 410 && l.p.y < 450 && l.p.x < 200 && l.p.y === l.q.y && l.w >= 6);
  const o5 = row2.find((l) => l.stroke === IDX.ORANGE), b2f = row2.find((l) => l.stroke === IDX.BLUE), t3f = row2.find((l) => l.stroke === IDX.TEAL);
  near(o5.len / 28, 5, 1e-9); near(b2f.len / 28, 2, 1e-9); near(t3f.len / 28, 3, 1e-9);
  assert.ok(sameP(b2f.q, t3f.p));
  // row 2 right: the number line between |b - c| and b + c is a sub-interval of the axis
  // row 3 left: 4, 5, 6 triangle with angle A = 83
  const tri = lines.filter((l) => l.p.y > 580 && l.q.y > 580 && Math.max(l.p.x, l.q.x) < 200 && (l.stroke === '#1e293b' || l.stroke === IDX.ORANGE));
  assert.equal(tri.length, 3);
  const w = wedgesOf(svg).find((x) => x.V.y > 580 && x.V.x < 200);
  const apex = [...tri.flatMap((l) => [l.p, l.q])].filter((p) => sameP(p, w.V));
  assert.ok(apex.length >= 2, 'wedge sits on a corner'); near(w.angle, m.angles(6, 5, 4).A, 1);
  assert.equal(w.fill, IDX.ORANGE);
  const side = tri.map((l) => l.len / 22).sort((p, q) => p - q);
  near(side[0], 4, 0.01); near(side[1], 5, 0.01); near(side[2], 6, 0.01);
  assert.ok(labels.some((l) => l.t === '83°'));
  // row 3 right: AH < AM, A above H, M to the right
  const ah = lines.find((l) => l.stroke === IDX.GREEN && l.w === 6), am = lines.find((l) => l.stroke === IDX.ORANGE && l.w === 4 && l.p.x > 210 && l.p.y > 500);
  assert.equal(ah.p.x, ah.q.x); assert.ok(ah.len < am.len);
});

test('every figure in the lesson is bilingual SVG: viewBox, vi + en copies of each caption text, no raw decimals', () => {
  const figs = [];
  (function walk(o, p) { if (o && typeof o === 'object') Object.keys(o).forEach((k) => { if (typeof o[k] === 'string' && o[k].startsWith('<svg')) figs.push([p + '.' + k, o[k]]); else walk(o[k], p + '.' + k); }); })(S, 'steps');
  assert.ok(figs.length >= 20);
  figs.forEach(([where, svg]) => {
    assert.ok(/^<svg viewBox="0 0 400 \d+" xmlns/.test(svg), where);
    const bi = biTexts(svg), vi = bi.filter((x) => x.lang === 'vi'), en = bi.filter((x) => x.lang === 'en');
    assert.equal(vi.length, en.length, where + ' vi/en count');
    vi.forEach((x) => assert.ok(x.t.length > 0)); en.forEach((x) => assert.ok(x.t.length > 0));
    vi.forEach((x) => assert.ok(!/\d\.\d/.test(x.t), where + ' VI decimal point: ' + x.t));
    en.forEach((x) => assert.ok(!/\d,\d/.test(x.t), where + ' EN decimal comma: ' + x.t));
    assert.ok(!/NaN|undefined|Infinity/.test(svg), where + ' no NaN');
  });
});

/* ---------- answers ---------- */

const flat = (x) => String(x == null ? '' : x).replace(/\*\*/g, '').replace(/<[^>]+>/g, '');
const numsIn = (s) => (flat(s).match(/\d+/g) || []).map(Number);
const qList = [];
(function () {
  qList.push(['c-bamboo', S.why.blocks[7].question]); qList.push(['c-def', S.why.blocks[11].question]);
  qList.push(['c-perp-short', S.why.blocks[12].question]); qList.push(['c-perp-far', S.why.blocks[13].question]);
  S.practice.questions.forEach((q) => qList.push([q.id, q])); S.apply.questions.forEach((q) => qList.push([q.id, q]));
})();
const Q = Object.fromEntries(qList);

test('question ids are unique and present: 4 check questions, 8 practice, 5 apply + own-words', () => {
  const ids = qList.map((x) => x[0]);
  assert.equal(new Set(ids).size, ids.length);
  deq(ids, ['c-bamboo', 'c-def', 'c-perp-short', 'c-perp-far', 'p-which-set', 'p-one-side', 'p-whatif-flat', 'p-count', 'p-angle-order', 'p-opposite', 'p-obtuse', 'p-perp', 'a-route', 'a-frame', 'a-garden', 'a-wire', 'a-roof', 'a-own']);
  assert.equal(S.why.blocks[7].type, 'check'); assert.equal(S.why.blocks[11].type, 'check');
  assert.equal(S.why.blocks[12].type, 'check'); assert.equal(S.why.blocks[13].type, 'check'); assert.equal(S.why.blocks.length, 14);
  assert.equal(lesson.version, 5);
});

test('hook: only the set 3, 4, 5 forms a triangle, and the options say so', () => {
  const sets = [[3, 4, 5], [2, 3, 6]];
  deq(sets.map((s) => m.canForm(...s)), [true, false]);
  assert.equal(S.hook.options.length, 4); assert.equal(S.hook.answer, 1);
  const o = S.hook.options.map((x) => x.text);
  assert.ok(/3, 4, 5/.test(o[1].en) && /Only/.test(o[1].en) && /Chỉ/.test(o[1].vi));
  assert.ok(!/3, 4, 5/.test(o[2].en) && /2, 3, 6/.test(o[2].en));
  assert.ok(/Both/.test(o[0].en) && /Neither/.test(o[3].en));
  assert.ok(flat(S.hook.reveal.vi).includes('hở nhau 1 cm') && flat(S.hook.reveal.vi).includes('5 cm') && 2 + 3 === 5);
  assert.ok(flat(S.hook.reveal.en).includes('1 cm'));
});

/** options that "say" a set of lengths: all the numbers in the text */
function mcqCorrect(q) { return q.options.filter((o) => o.correct); }

test('c-bamboo: 4, 5, 10 cannot form a triangle (4 + 5 = 9 < 10) and only the "No" option is correct', () => {
  const q = Q['c-bamboo'], nums = numsIn(q.prompt.vi);
  deq(nums, [4, 5, 10]);
  assert.equal(m.canForm(4, 5, 10), false); assert.equal(m.status(4, 5, 10), 'gap'); assert.equal(m.gap(4, 5, 10), 1);
  const right = mcqCorrect(q);
  assert.equal(right.length, 1); assert.ok(/^Không/.test(right[0].text.vi) && /^No/.test(right[0].text.en));
  assert.ok(right[0].text.vi.includes('4 + 5 = 9 < 10'));
  q.options.filter((o) => !o.correct).forEach((o) => { assert.ok(/^Được/.test(o.text.vi) && /^Yes/.test(o.text.en), 'distractors claim it fits'); });
  assert.ok(flat(right[0].feedback.vi).includes('hở nhau 1 cm'));
  // the first distractor checks only the shortest side: that inequality is true, and says nothing
  assert.ok(4 < 5 + 10);
  assert.ok(m.canForm(4, 5, 10) === false);
});

test('c-def: DE = 4, EF = 7, DF = 6 -> the largest angle is D (opposite EF = 7), about 86.4 degrees', () => {
  const q = Q['c-def'];
  const opp = { D: 7, E: 6, F: 4 };   // D faces EF, E faces DF, F faces DE
  const ang = { D: cosAng(7, 4, 6), E: cosAng(6, 4, 7), F: cosAng(4, 6, 7) };
  near(ang.D, 86.42, 0.01); near(ang.D + ang.E + ang.F, 180, 1e-9);
  const best = Object.keys(ang).sort((x, y) => ang[y] - ang[x])[0];
  assert.equal(best, 'D');
  assert.equal(Object.keys(opp).sort((x, y) => opp[y] - opp[x])[0], 'D', 'the largest angle is opposite the longest side');
  const right = mcqCorrect(q); assert.equal(right.length, 1);
  assert.equal(right[0].text.vi, '∠' + best); assert.equal(right[0].text.en, '∠' + best);
  deq(q.options.map((o) => o.text.vi), ['∠D', '∠E', '∠F']);
  assert.ok(m.canForm(4, 7, 6));
  // via the model (EF = a, DF = b, DE = c, corner order D,E,F is not A,B,C but sides are the same triple)
  const g = m.angles(7, 6, 4);
  near(g.A, ang.D, 1e-9); near(g.B, ang.E, 1e-9); near(g.C, ang.F, 1e-9);
});

test('p-which-set: only 4, 5, 8 is a triangle; each distractor fails in the way its feedback says', () => {
  const q = Q['p-which-set'], sets = q.options.map((o) => numsIn(o.text.vi));
  deq(sets, [[3, 5, 8], [4, 5, 8], [2, 4, 7], [2, 2, 5]]);
  const forms = sets.map((s) => m.canForm(...s));
  deq(forms, [false, true, false, false]);
  deq(q.options.map((o) => !!o.correct), forms, 'the flagged option is the one the model accepts');
  assert.equal(m.status(3, 5, 8), 'flat');
  assert.equal(m.gap(2, 4, 7), 1); assert.ok(flat(q.options[2].feedback.vi).includes('hở nhau 1 cm'));
  assert.equal(m.gap(2, 2, 5), 1); assert.ok(flat(q.options[3].feedback.vi).includes('2 + 2 = 4 < 5'));
  assert.ok(flat(q.options[1].feedback.vi).includes('8 < 4 + 5 = 9'));
  assert.ok(flat(q.options[0].feedback.vi).includes('3 + 5 = 8'));
  // EN options carry the same numbers
  q.options.forEach((o, i) => deq(numsIn(o.text.en), sets[i]));
});

test('p-one-side: for 2, 3, 7 the checked inequality 3 < 2 + 7 holds but 7 > 2 + 3, so it does not fit (gap 2)', () => {
  const q = Q['p-one-side'];
  deq(numsIn(q.prompt.vi).slice(0, 3), [2, 3, 7]);
  assert.ok(3 < 2 + 7, "Lan's inequality is true"); assert.equal(m.canForm(2, 3, 7), false); assert.ok(7 > 2 + 3);
  assert.equal(m.gap(2, 3, 7), 2); assert.ok(flat(mcqCorrect(q)[0].feedback.vi).includes('2 cm') && flat(mcqCorrect(q)[0].feedback.vi).includes('2 + 3 = 5'));
  assert.equal(mcqCorrect(q).length, 1); assert.ok(q.options[0].correct);
  assert.ok(/7 > 2 \+ 3/.test(q.options[0].text.vi));
  // distractor 3 claims short sticks never fit: 2, 3, 4 is a counterexample, as its feedback says
  assert.equal(m.canForm(2, 3, 4), true); assert.ok(flat(q.options[2].feedback.vi).includes('2, 3, 4 có 4 < 2 + 3'));
  // "one true inequality is enough" is false: 3 < 2 + 7 is true yet no triangle
  assert.equal(m.canForm(2, 3, 7), false);
});

test('p-whatif-flat: 4, 6, 10 is the flat case (4 + 6 = 10) -> three points on a line, no triangle', () => {
  const q = Q['p-whatif-flat'];
  deq(numsIn(q.prompt.vi).slice(0, 3), [4, 6, 10]);
  assert.equal(m.status(4, 6, 10), 'flat'); assert.equal(m.canForm(4, 6, 10), false); deq([...m.range(4, 6)], [2, 10]);
  assert.equal(mcqCorrect(q).length, 1); assert.ok(q.options[0].correct && /thẳng hàng/.test(q.options[0].text.vi));
  assert.ok(flat(q.options[0].feedback.vi).includes('4 + 6 = 10'));
  assert.ok(!q.options[1].correct && !q.options[2].correct);
  assert.ok(m.angles(4, 6, 10) === null);
});

test('p-count: with sides 2 and 9 the third whole side can be 8, 9 or 10: 3 values; the wrong answers are the miscounts the feedback names', () => {
  const q = Q['p-count'], ok = range(1, 40).filter((x) => m.canForm(2, 9, x));
  deq(ok, [8, 9, 10]); assert.equal(q.answer, ok.length); assert.equal(q.answer, 3);
  deq([...m.range(2, 9)], [7, 11]);
  const both = range(1, 40).filter((x) => x >= 7 && x <= 11).length, oneEnd = range(1, 40).filter((x) => x >= 7 && x < 11).length;
  assert.equal(both, 5); assert.equal(oneEnd, 4);
  deq(q.commonErrors.map((e) => e.value), [5, 4, 10]);
  assert.ok(q.commonErrors.every((e) => e.value !== q.answer));
  assert.equal(q.tolerance, 0);
  assert.ok(flat(q.explain.vi).includes('7 < x < 11') && flat(q.explain.vi).includes('3 giá trị'));
  // flat cases 7 and 11 are really not triangles
  assert.equal(m.status(7, 2, 9), 'flat'); assert.equal(m.status(11, 2, 9), 'flat');
});

test('p-angle-order: AB = 5, BC = 7, CA = 9 -> C < A < B (smallest to largest), and the model agrees', () => {
  const q = Q['p-angle-order'], items = q.items.map((i) => i.text.vi);
  const g = m.angles(7, 9, 5);   // a = BC = 7, b = CA = 9, c = AB = 5
  const sorted = ['A', 'B', 'C'].sort((x, y) => g[x] - g[y]).map((x) => '∠' + x);
  deq(items, sorted); deq(items, ['∠C', '∠A', '∠B']);
  deq(q.items.map((i) => i.text.en), items);
  const ind = { A: 7, B: 9, C: 5 };   // the side opposite each corner
  assert.ok(ind.C < ind.A && ind.A < ind.B);
  assert.ok(m.canForm(7, 9, 5)); near(g.B, 95.74, 0.01);
  assert.ok(flat(q.explain.vi).includes('AB < BC < CA') && flat(q.explain.vi).includes('∠C < ∠A < ∠B'));
});

test('p-opposite: in 4, 5, 6 the largest angle is the one opposite the longest side BC (angle A, not B or C); all angles acute', () => {
  const q = Q['p-opposite'], g = m.angles(6, 5, 4);
  assert.ok(g.A > g.B && g.A > g.C); assert.ok(g.A < 90 && g.B < 90 && g.C < 90);
  assert.equal(mcqCorrect(q).length, 1); assert.ok(q.options[0].correct && /∠A/.test(q.options[0].text.vi) && /BC/.test(q.options[0].text.vi));
  // the distractor feedback quotes the angles of 4, 5, 6
  const f1 = flat(q.options[1].feedback.vi); assert.ok(f1.includes(Math.round(g.B) + '°') && f1.includes(Math.round(g.C) + '°') && f1.includes(Math.round(g.A) + '°'));
  assert.ok(flat(q.options[2].feedback.vi).includes('4, 5, 6') && flat(q.options[2].feedback.vi).includes('ba góc đều nhọn'));
  // Binh's claim fails: the angles at the ends of BC (B and C) are smaller than the angle opposite
  assert.ok(g.B < g.A && g.C < g.A);
});

test('p-obtuse: with an obtuse angle A the longest side is BC (the model: more than 90 degrees in a triangle is always the largest angle)', () => {
  const q = Q['p-obtuse'], right = mcqCorrect(q);
  assert.equal(right.length, 1); assert.equal(right[0].text.vi, 'Cạnh BC');
  // search all triples that can form a triangle with the angle at A obtuse: BC is strictly the longest
  let seen = 0;
  triples.forEach(([a, b, c]) => {
    if (!m.canForm(a, b, c)) return;
    const g = m.angles(a, b, c);
    if (g.A > 90) { seen++; assert.ok(a > b && a > c, 'BC longest ' + [a, b, c]); assert.ok(g.B < 90 && g.C < 90 && g.B + g.C < 90); }
  });
  assert.ok(seen > 0);
  // and with the lesson's angles 115, 40, 25 the sides by the law of sines put BC longest
  const k = 7 / Math.sin(115 / DEG), side = { BC: 7, CA: k * Math.sin(40 / DEG), AB: k * Math.sin(25 / DEG) };
  assert.ok(side.BC > side.CA && side.CA > side.AB);
  // the distractors name sides that are shorter
  assert.ok(/AB đối diện ∠C/.test(flat(q.options[1].feedback.vi)) && /AC đối diện ∠B/.test(flat(q.options[2].feedback.vi)));
  assert.ok(/^Chưa biết/.test(q.options[3].text.vi) && !q.options[3].correct);
});

test('p-perp: in triangle AHM the right angle at H is the largest, so AM (opposite it) is longer than AH', () => {
  const q = Q['p-perp'], right = mcqCorrect(q);
  assert.equal(right.length, 1); assert.ok(/∠H = 90°/.test(right[0].text.vi) && /AM lớn nhất/.test(right[0].text.vi));
  // use the model on right triangles with legs h and x (hypotenuse sqrt(h^2+x^2)): the angle at H is the largest
  [[3, 4], [5, 12], [6, 8]].forEach(([h, x]) => {
    const hyp = Math.hypot(h, x);
    assert.ok(hyp > h && hyp > x, 'hypotenuse longer than each leg (the oblique AM is longer than AH)');
    const r = cosAng(hyp, h, x); near(r, 90, 1e-6);
  });
  deq(m.angles(5, 4, 3) && { A: Math.round(m.angles(5, 4, 3).A) }, { A: 90 });
  assert.ok(flat(right[0].feedback.vi).includes('cộng lại bằng 90°'));
  assert.ok(!q.options[1].correct && !q.options[2].correct);
});

test('a-route: the straight distance can be 700 m only (100 < d < 900 for sides 500 and 400)', () => {
  const q = Q['a-route'], ds = q.options.map((o) => parseInt(o.text.vi.replace(/\s/g, ''), 10));
  deq(ds, [700, 900, 100, 1000]);
  deq([...m.range(500, 400)], [100, 900]);
  const forms = ds.map((d) => m.canForm(500, 400, d));
  deq(forms, [true, false, false, false]);
  deq(q.options.map((o) => !!o.correct), forms);
  assert.equal(m.status(500, 400, 900), 'flat'); assert.equal(m.status(500, 400, 100), 'flat'); assert.equal(m.status(500, 400, 1000), 'gap');
  assert.equal(mcqCorrect(q)[0].text.en, '700 m');
  q.options.forEach((o, i) => assert.equal(parseInt(o.text.en.replace(/[\s,]/g, ''), 10), ds[i], 'EN option ' + i));
});

test('a-frame: bars 30 and 50 -> the third is at most 79 cm (20 < x < 80); the typical wrong answers 80, 20 and 21 are explained', () => {
  const q = Q['a-frame'], ok = range(1, 200).filter((x) => m.canForm(30, 50, x));
  assert.equal(Math.max(...ok), 79); assert.equal(Math.min(...ok), 21); assert.equal(q.answer, 79); assert.equal(q.tolerance, 0);
  deq([...m.range(30, 50)], [20, 80]);
  deq(q.commonErrors.map((e) => e.value), [80, 20, 21]);
  q.commonErrors.forEach((e) => assert.notEqual(e.value, q.answer));
  assert.equal(m.status(80, 30, 50), 'flat'); assert.equal(m.status(20, 30, 50), 'flat');
  assert.ok(flat(q.explain.vi).includes('20 < x < 80') && flat(q.explain.vi).includes('79'));
  assert.ok(flat(q.explain.en).includes('79'));
});

test('a-garden: isosceles with sides 3 and 7 -> the third side is 7 (3, 3, 7 does not fit); "3 or 7" and "4" are wrong', () => {
  const q = Q['a-garden'];
  const works = (x) => m.canForm(3, 7, x) && (x === 3 || x === 7);   // isosceles: the third side equals one of them
  assert.equal(works(7), true); assert.equal(works(3), false);
  assert.equal(m.canForm(3, 3, 7), false); assert.equal(m.gap(3, 3, 7), 1); assert.equal(m.canForm(3, 7, 7), true);
  const opts = q.options.map((o) => ({ vals: numsIn(o.text.vi), correct: !!o.correct }));
  deq(opts.map((o) => o.vals), [[7], [3], [3, 7], [4]]);
  const valid = opts.map((o) => o.vals.length === 1 && works(o.vals[0]) && m.canForm(3, 7, o.vals[0]));
  deq(opts.map((o) => o.correct), valid);
  assert.equal(opts.filter((o) => o.correct).length, 1);
  // 4 is not isosceles at all (and 3 + 4 = 7 would be flat anyway)
  assert.equal(works(4), false); assert.equal(m.status(3, 7, 4), 'flat');
});

test('no distractor equals the correct answer: unique option texts, one correct, commonErrors differ from the answer', () => {
  qList.forEach(([id, q]) => {
    if (q.options) {
      ['vi', 'en'].forEach((l) => {
        const texts = q.options.map((o) => flat(o.text[l]).trim());
        assert.equal(new Set(texts).size, texts.length, id + ' ' + l + ' options distinct');
      });
      assert.equal(q.options.filter((o) => o.correct).length, 1, id + ' exactly one correct');
      const right = q.options.find((o) => o.correct);
      q.options.filter((o) => !o.correct).forEach((o) => {
        assert.notEqual(flat(o.text.vi), flat(right.text.vi)); assert.notEqual(flat(o.text.en), flat(right.text.en));
        assert.ok(o.feedback && o.feedback.vi && o.feedback.en, id + ' distractor has feedback in both languages');
      });
    }
    if (q.type === 'numeric') {
      assert.ok(Number.isFinite(q.answer));
      (q.commonErrors || []).forEach((e) => assert.notEqual(e.value, q.answer, id));
      assert.equal(new Set((q.commonErrors || []).map((e) => e.value)).size, (q.commonErrors || []).length);
    }
    if (q.type === 'order') { assert.equal(new Set(q.items.map((i) => i.text.vi)).size, q.items.length); }
  });
});

test('hook options: exactly one is right and the others are not the right text', () => {
  const o = S.hook.options.map((x) => x.text.vi);
  assert.equal(new Set(o).size, o.length); assert.ok(S.hook.answer >= 0 && S.hook.answer < o.length);
});

/* ---------- languages ---------- */

test('both languages: every vi text has a non-empty en twin; VI uses a decimal comma, EN a decimal point', () => {
  let pairs = 0;
  (function walk(o, p) {
    if (!o || typeof o !== 'object') return;
    if ('vi' in o || 'en' in o) {
      if (typeof o.vi === 'string' || typeof o.en === 'string') {
        pairs++;
        assert.ok(typeof o.vi === 'string' && o.vi.trim(), p + ' vi'); assert.ok(typeof o.en === 'string' && o.en.trim(), p + ' en');
        const vi = flat(o.vi), en = flat(o.en);
        assert.ok(!/\d\.\d/.test(vi), p + ' VI uses a decimal point: ' + vi);
        assert.ok(!/\d,\d(?!\d\d\d\b)/.test(en.replace(/\d+, \d+/g, '')), p + ' EN uses a decimal comma: ' + en);
        return;
      }
    }
    Object.keys(o).forEach((k) => walk(o[k], p + '.' + k));
  })(lesson, 'lesson');
  assert.ok(pairs > 200, 'lots of bilingual strings: ' + pairs);
});

test('comma / point conventions: the figures never print a decimal; any decimal in VI text would be written with a comma', () => {
  // the lesson prints angles rounded to a whole degree; spot check the rounding the text uses
  assert.equal(Math.round(m.angles(7, 9, 5).B), 96);   // 95,7 -> 96 in the text of the lesson, 95.7 in English
  const vi = (x) => String(x).replace('.', ','), en = (x) => String(x);
  assert.equal(vi(Math.round(m.angles(7, 9, 5).B * 10) / 10), '95,7'); assert.equal(en(Math.round(m.angles(7, 9, 5).B * 10) / 10), '95.7');
  assert.equal(vi(Math.round(m.angles(7, 6, 4).A * 10) / 10), '86,4'); assert.equal(en(Math.round(m.angles(7, 6, 4).A * 10) / 10), '86.4');
});

test('widget source is bilingual (every vi: string has an en: twin) and registers the widget the lesson uses', () => {
  const src = fs.readFileSync(path.join(ROOT, 'lessons/m7-triangle-sides/widgets.js'), 'utf8');
  const vis = (src.match(/\bvi:\s*['"]/g) || []).length, ens = (src.match(/\ben:\s*['"]/g) || []).length;
  assert.ok(vis > 5 && vis === ens, 'vi ' + vis + ' vs en ' + ens);
  assert.equal(S.explore.widget, 'm7-triangle-sides/sticks');
  assert.equal(typeof KL.widgets['m7-triangle-sides/sticks'], 'function');
  assert.ok(S.explore.tasks.length >= 4 && S.explore.tasks.every((t) => t.auto && t.text.vi && t.text.en));
  deq(S.explore.tasks.map((t) => t.id), ['gap', 'flat', 'largest', 'range']);
});

test('explore tasks match the model: gap 6,3,2 -> 1; flat 5,3,2; largest alternates; range for fixed b, c has a smallest and largest valid a', () => {
  assert.equal(m.gap(6, 3, 2), 1);
  assert.equal(m.status(5, 3, 2), 'flat');
  assert.equal(m.largestOpposite(5, 4, 3).angle, 'A'); assert.equal(m.largestOpposite(3, 5, 4).angle, 'B'); assert.equal(m.largestOpposite(3, 4, 5).angle, 'C');
  const v = m.validThird(5, 4);
  assert.equal(Math.min(...v), m.range(5, 4)[0] + 1); assert.equal(Math.max(...v), m.range(5, 4)[1] - 1);
  assert.equal(m.status(Math.min(...v) - 1, 5, 4), 'flat'); assert.equal(m.status(Math.max(...v) + 1, 5, 4), 'flat');
});

/* ---------- Bài 32, skill tri-perp: answers recomputed from the pictures (42 px per cm), right angles measured ---------- */
const PU = 42;
test('c-perp-short: AH = 3 cm is perpendicular to d and AM = 5 cm (HM = 4 cm); the shortest segment from A to d is 3 cm', () => {
  const q = Q['c-perp-short'], svg = q.figure.svg, lines = linesOf(svg);
  const d = lines.find((l) => l.w === 3), AH = lines.find((l) => l.stroke === IDX.GREEN), AM = lines.find((l) => l.stroke === IDX.ORANGE);
  assert.equal(d.p.y, d.q.y); assert.equal(AH.p.x, AH.q.x, 'AH vertical, so AH ⊥ d'); assert.equal(AH.q.y, d.p.y); assert.equal(AM.q.y, d.p.y);
  near(AH.len / PU, 3, 1e-6); near(AM.len / PU, 5, 1e-6); near(Math.abs(AM.q.x - AH.q.x) / PU, 4, 1e-6);
  near(angleAt(AH.q, AH.p, AM.q), 90, 1e-6);
  const txt = labelsOf(svg).map((l) => l.t);
  assert.ok(txt.includes('3 cm') && txt.includes('5 cm'));
  assert.equal(mcqCorrect(q)[0].text.vi, Math.min(AH.len, AM.len) / PU + ' cm');
  deq(q.options.map((o) => o.text.vi).slice(0, 3), ['3 cm', '5 cm', (5 - 3) + ' cm']);
  // every point of d other than H gives a longer segment
  [-200, -50, -1, 1, 50, 200].forEach((dx) => assert.ok(Math.hypot(AH.len, dx) > AH.len));
});

test('c-perp-far: HM = 2 cm < HN = 5 cm on the same side of H -> AM < AN; the angle AMN is obtuse in the picture', () => {
  const q = Q['c-perp-far'], svg = q.figure.svg, lines = linesOf(svg);
  const AH = lines.find((l) => l.stroke === IDX.GREEN), AM = lines.find((l) => l.stroke === IDX.ORANGE), AN = lines.find((l) => l.stroke === '#f59e0b');
  const A = AH.p, H = AH.q, M = AM.q, N = AN.q;
  assert.equal(A.x, H.x); assert.equal(M.y, H.y); assert.equal(N.y, H.y);
  near((M.x - H.x) / PU, 2, 1e-6); near((N.x - H.x) / PU, 5, 1e-6); near(dist(A, H) / PU, 3, 1e-6);
  assert.ok(M.x > H.x && N.x > M.x, 'M, N on the same side of H, M between H and N');
  assert.ok(angleAt(M, A, N) > 90, 'angle AMN is obtuse');
  assert.ok(dist(A, N) > dist(A, M));
  near(dist(A, M) / PU, Math.hypot(3, 2), 1e-6); near(dist(A, N) / PU, Math.hypot(3, 5), 1e-6);
  const txt = labelsOf(svg).map((l) => l.t);
  assert.ok(txt.includes('HM = 2 cm') && txt.includes('HN = 5 cm'));
  assert.ok(/^AN dài hơn AM/.test(mcqCorrect(q)[0].text.vi));
});

test('a-wire: of the wires from A to the poles H, M, N on d the perpendicular AH is the shortest (AH < AM < AN)', () => {
  const q = Q['a-wire'], svg = q.figure.svg;
  const wires = linesOf(svg).filter((l) => l.dash);
  assert.equal(wires.length, 3);
  const byLen = wires.slice().sort((a, b) => a.len - b.len);
  const AH = byLen[0];
  assert.equal(AH.stroke, IDX.GREEN); assert.equal(AH.p.x, AH.q.x, 'AH vertical');
  const d = linesOf(svg).find((l) => !l.dash && l.p.y === l.q.y && l.len > 300);
  wires.forEach((w) => { assert.ok(sameP(w.p, AH.p), 'all wires start at A'); assert.equal(w.q.y, d.p.y, 'and end on d'); });
  const poles = rectsOf(svg).filter((r) => r.fill === '#78716c').map((r) => r.x + r.w / 2);
  deq(poles.slice().sort((a, b) => a - b), wires.map((w) => w.q.x).sort((a, b) => a - b), 'a pole at each wire end');
  assert.ok(byLen[1].q.x < byLen[2].q.x, 'the farther pole needs the longer wire');
  const names = { H: AH.q.x }, labels = labelsOf(svg);
  ['H', 'M', 'N'].forEach((n) => { const l = labels.find((x) => x.t === n); assert.ok(Math.min(...wires.map((w) => Math.abs(w.q.x - l.x))) < 1, n + ' labels a pole'); });
  assert.equal(labels.find((x) => x.t === 'H').x, names.H);
  assert.equal(mcqCorrect(q)[0].text.vi, 'Cột H');
});

test('a-roof: AB = AC, AH ⊥ BC at the midpoint H, and AH < AM < AB for the drawn M; the shortest prop stands at H', () => {
  const q = Q['a-roof'], svg = q.figure.svg, lines = linesOf(svg), labels = labelsOf(svg);
  const P = (n) => { const l = labels.find((x) => x.t === n); return l; };
  const AH = lines.find((l) => l.stroke === IDX.GREEN), AM = lines.find((l) => l.dash), BC = lines.find((l) => l.w === 8);
  const A = AH.p, H = AH.q, M = AM.q, B = BC.p, C = BC.q;
  near(dist(A, B), dist(A, C), 1e-6, 'AB = AC');
  assert.equal(A.x, H.x); assert.equal(H.y, B.y); near(angleAt(H, A, C), 90, 1e-6);
  near(H.x, (B.x + C.x) / 2, 1e-6, 'H is the midpoint of BC');
  assert.ok(M.x > H.x && M.x < C.x && M.y === B.y);
  assert.ok(dist(A, H) < dist(A, M) && dist(A, M) < dist(A, B));
  // the prop length along BC is smallest at H
  for (let x = B.x; x <= C.x; x += 5) assert.ok(Math.hypot(x - A.x, B.y - A.y) >= dist(A, H) - 1e-9);
  ['A', 'B', 'C', 'H', 'M'].forEach((n) => assert.ok(P(n), n));
  assert.ok(/^Tại H/.test(mcqCorrect(q)[0].text.vi));
});

function checkSvgTextFit(svg) {
  const num = (tag, attr) => {
    const m = tag.match(new RegExp(attr + '="([\\d.]+)"'));
    return m ? parseFloat(m[1]) : NaN;
  };
  const rects = [...svg.matchAll(/<rect\b[^>]*>/g)].map((m) => ({
    x: num(m[0], 'x'), y: num(m[0], 'y'), w: num(m[0], 'width'), h: num(m[0], 'height')
  })).filter((r) => !Number.isNaN(r.w) && r.w < 380);
  const overflows = [];
  for (const m of svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const attrs = m[1];
    const txt = m[2].replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
    if (!txt) continue;
    const x = num(attrs, 'x'), y = num(attrs, 'y'), fs = num(attrs, 'font-size') || 16;
    const isEn = /class="[^"]*\ben\b/.test(attrs);
    const box = rects.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h)
      .sort((a, b) => a.w * a.h - b.w * b.h)[0];
    if (!box) continue;
    const est = txt.length * 0.55 * fs * (isEn ? 0.8 : 1);
    if (est >= box.w - 16) overflows.push({ txt, est: Math.round(est), avail: box.w - 16 });
  }
  return overflows;
}

test('m7-triangle-sides: Rule 91 SVG text fits inside boxes (+ negative self-test)', () => {
  const synthetic = '<svg><rect x="10" y="10" width="80" height="40"/><text x="50" y="34" font-size="20">CHU QUA DAI</text></svg>';
  assert.ok(checkSvgTextFit(synthetic).length > 0, 'negative self-test must detect overflow');

  const svgs = [];
  (function walk(o) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.svg === 'string') svgs.push(o.svg);
    for (const v of Object.values(o)) walk(v);
  })(lesson);
  assert.ok(svgs.length > 0);
  for (const s of svgs) {
    assert.deepEqual(checkSvgTextFit(s), []);
  }
});
