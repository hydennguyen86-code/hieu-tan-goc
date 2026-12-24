/* Pure model, drawn-to-scale 3D figures and answer consistency for the m8-cubes lesson.
 * No Vietnamese wording is checked here: only numbers, structure, SVG attributes and the English strings used as math.
 * Blocks are located by structure/index (chains in order, items by position), never by wording. */
'use strict';
const fs = require('fs');
const path = require('path');
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, ROOT } = require('./helpers');

const { KL } = load({ lessons: ['m8-cubes'] });
const M = KL.widgets['m8-cubes/cube-lab'].model;
const lesson = KL.lessons['m8-cubes'];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const chains = blocks.filter((b) => b.type === 'chain');   // 0 plus, 1 minus, 2 difference, 3 sum, 4 mental maths
const same = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);
const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, (msg || '') + ' ' + a + ' vs ' + b + ' (tol ' + tol + ')');
const checkOf = (id) => blocks.find((b) => b.type === 'check' && b.question.id === id).question;
const practiceOf = (id) => steps.practice.questions.find((q) => q.id === id);
const applyOf = (id) => steps.apply.questions.find((q) => q.id === id);
const correctOption = (q) => { const c = q.options.filter((o) => o.correct); assert.equal(c.length, 1, q.id + ' has exactly one correct option'); return c[0]; };
const A_RANGE = [1, 2, 3, 4, 5, 6];

/* ---- a tiny expression evaluator for the English math strings (variables a, b, x) ---- */
function toFn(text) {
  let s = text.replace(/[−–]/g, '-').replace(/[·×]/g, '*').replace(/²/g, '**2').replace(/³/g, '**3').replace(/\s+/g, '');
  s = s.replace(/(\d|[abx]|\))(?=[abx(])/g, '$1*').replace(/\)(?=\d)/g, ')*');
  if (!/^[0-9abx+\-*()]+$/.test(s)) throw new Error('not a math string: ' + text);
  return new Function('a', 'b', 'x', 'return (' + s + ');');   // eslint-disable-line no-new-func
}
const POINTS = Array.from({ length: 24 }, (_, i) => ({ a: ((i * 7) % 11) - 5, b: ((i * 5 + 3) % 9) - 4, x: i - 11 }));
const val = (f, p) => f(p.a, p.b, p.x);
const fnsEqual = (f, g) => POINTS.every((p) => val(f, p) === val(g, p));
const textsEqual = (t1, t2) => fnsEqual(toFn(t1), toFn(t2));
/** "lhs = rhs [= ...]": true when every side agrees at all sample points */
const holds = (eq) => { const sides = eq.split('=').map(toFn); return POINTS.every((p) => sides.every((f) => val(f, p) === val(sides[0], p))); };
const T = (o) => o.text.en;

/* ---- SVG reading ---- */
function parseFig(svg) {
  const out = { boxes: [], ghosts: [], cuts: [], bars: [], edgeC: [] };
  const attrs = (s) => { const r = {}; s.replace(/data-(\w+)="([^"]*)"/g, (_, k, v) => { r[k] = v; }); return r; };
  const num = (v) => (v === undefined ? undefined : Number(v));
  const lineLen = (s) => { const g = (n) => Number(s.match(new RegExp(' ' + n + '="([-\\d.]+)"'))[1]); return Math.hypot(g('x2') - g('x1'), g('y2') - g('y1')); };
  svg.replace(/<g class="(box|ghost|cut)"([^>]*)>([\s\S]*?)<\/g>/g, (_, cls, at, inner) => {
    const d = attrs(at);
    const o = { w: num(d.w), d: num(d.d), h: num(d.h), x: num(d.x), y: num(d.y), z: num(d.z), units: num(d.units), k: d.k };
    o.polys = []; inner.replace(/<polygon points="([^"]+)"/g, (__, p) => { o.polys.push(p.trim().split(/\s+/).map((q) => q.split(',').map(Number))); });
    o.lines = (inner.match(/<line [^>]*\/>/g) || []).map(lineLen);
    (cls === 'box' ? out.boxes : cls === 'ghost' ? out.ghosts : out.cuts).push(o);
  });
  (svg.match(/<line class="bar"[^>]*\/>/g) || []).forEach((l) => out.bars.push(lineLen(l)));
  (svg.match(/<line class="edge-c"[^>]*\/>/g) || []).forEach((l) => out.edgeC.push(lineLen(l)));
  return out;
}
/** screen scale implied by one drawn box along its three edges (top face p0->p1 is the x edge, p0->p3 the y edge, right face p0->p3 the z edge) */
function boxScale(b) {
  const [top, right] = b.polys;
  const e1 = [top[1][0] - top[0][0], top[1][1] - top[0][1]], e2 = [top[3][0] - top[0][0], top[3][1] - top[0][1]], e3 = [right[3][0] - right[0][0], right[3][1] - right[0][1]];
  return { ux: Math.hypot(...e1) / b.w, uy: Math.hypot(...e2) / b.d, uz: Math.hypot(...e3) / b.h, e1, e2, e3 };
}
const vol = (b) => b.w * b.d * b.h;
const overlap = (p, q, eps) => {
  eps = eps || 1e-9;
  const o = (a0, al, b0, bl) => Math.min(a0 + al, b0 + bl) - Math.max(a0, b0);
  return o(p.x, p.w, q.x, q.w) > eps && o(p.y, p.d, q.y, q.d) > eps && o(p.z, p.h, q.z, q.h) > eps;
};
const sortedDims = (b) => [b.w, b.d, b.h].sort((p, q) => p - q);
const dimsOf = (kind, a, b) => ({ a3: [a, a, a], a2b: [a, a, b], ab2: [a, b, b], b3: [b, b, b] }[kind]).slice().sort((p, q) => p - q);
const frontOf = (A, B, e) => A.x >= B.x + B.w - e || A.y >= B.y + B.d - e || A.z >= B.z + B.h - e;

/* ---- every picture of the lesson, by structure ---- */
const FIG = {
  hook: steps.hook.figure.svg,
  plusCube: chains[0].items[0].svg, plusLayers: chains[0].items[1].svg, plusEight: chains[0].items[2].svg, plusCount: chains[0].items[3].svg, plusMul: chains[0].items[4].svg,
  minusSigns: chains[1].items[0].svg, minusPowers: chains[1].items[1].svg, minusNum: chains[1].items[2].svg,
  diffCorner: chains[2].items[0].svg, diffSlabs: chains[2].items[1].svg, diffFlat: chains[2].items[2].svg, diffNum: chains[2].items[3].svg,
  sumKeep: chains[3].items[0].svg, sumAlg: chains[3].items[1].svg, sumMul: chains[3].items[2].svg, sumNum: chains[3].items[3].svg,
  mental11: chains[4].items[0].svg, mental9: chains[4].items[1].svg, mental99: chains[4].items[2].svg,
  apply: steps.apply.figure.svg, rubik: applyOf('a-rubik').figure.svg,
  kp0: steps.summary.keyPoints[0].svg, kp1: steps.summary.keyPoints[1].svg, kp2: steps.summary.keyPoints[2].svg, kp3: steps.summary.keyPoints[3].svg,
  kp4: steps.summary.keyPoints[4].svg, kp5: steps.summary.keyPoints[5].svg, map: steps.summary.figure.svg
};
/* pictures made of several separate little scenes (each has its own origin): per-box checks only */
const MULTI = new Set(['minusSigns', 'kp1', 'map']);
const P = {}; Object.keys(FIG).forEach((k) => { P[k] = parseFig(FIG[k]); });
const WITH_BOXES = Object.keys(FIG).filter((k) => P[k].boxes.length);
/** scale u of a single-scene picture (all boxes agree, see the test below) */
const uOf = (name) => boxScale(P[name].boxes[0]).ux;

/* ================= 1. projection and scene ================= */
test('proj: X = (x - y) cos30, Y = (x + y) sin30 - z, linear, same unit length on x, y and z', () => {
  const C = Math.cos(Math.PI / 6);
  same(M.proj(0, 0, 0).map((v) => Math.abs(v)), [0, 0]);
  for (const [x, y, z] of [[1, 0, 0], [0, 1, 0], [0, 0, 1], [3, 2, 5], [-2, 4, 1.5]]) {
    const p = M.proj(x, y, z);
    near(p[0], (x - y) * C, 1e-12); near(p[1], (x + y) * 0.5 - z, 1e-12);
  }
  for (const e of [[1, 0, 0], [0, 1, 0], [0, 0, 1]]) { const p = M.proj(...e); near(Math.hypot(p[0], p[1]), 1, 1e-12, 'unit axis ' + e); }
  // x goes down-right at 30 degrees, y down-left at 30 degrees, z straight up
  const px = M.proj(1, 0, 0), py = M.proj(0, 1, 0), pz = M.proj(0, 0, 1);
  near(Math.atan2(px[1], px[0]) * 180 / Math.PI, 30, 1e-9); near(Math.atan2(py[1], -py[0]) * 180 / Math.PI, 30, 1e-9);
  assert.ok(px[0] > 0 && py[0] < 0); near(pz[0], 0, 1e-12); assert.ok(pz[1] < 0);
  // linearity
  const p1 = [2, 3, 1], p2 = [4, -1, 2.5], s = M.proj(p1[0] + p2[0], p1[1] + p2[1], p1[2] + p2[2]);
  const q1 = M.proj(...p1), q2 = M.proj(...p2);
  near(s[0], q1[0] + q2[0], 1e-12); near(s[1], q1[1] + q2[1], 1e-12);
  const k = M.proj(3 * p1[0], 3 * p1[1], 3 * p1[2]); near(k[0], 3 * q1[0], 1e-12); near(k[1], 3 * q1[1], 1e-12);
});

test('scene: one scale u on the three axes, everything inside the rectangle, fixed u honoured', () => {
  const rect = { x: 52, y: 18, w: 176, h: 168 };
  for (const [a, b] of [[3, 2], [2, 1], [4, 1], [1, 1]]) {
    const boxes = M.cubeParts(a, b).pieces, sc = M.scene(boxes, rect);
    for (const e of [[1, 0, 0], [0, 1, 0], [0, 0, 1]]) {
      const o = sc.P(0, 0, 0), t = sc.P(...e);
      near(Math.hypot(t[0] - o[0], t[1] - o[1]), sc.u, 0.15, 'axis ' + e + ' ' + a + ',' + b);
    }
    boxes.forEach((p) => [0, p.w].forEach((i) => [0, p.d].forEach((j) => [0, p.h].forEach((k) => {
      const q = sc.P(p.x + i, p.y + j, p.z + k);
      assert.ok(q[0] >= rect.x - 0.2 && q[0] <= rect.x + rect.w + 0.2 && q[1] >= rect.y - 0.2 && q[1] <= rect.y + rect.h + 0.2, 'corner inside rect');
    }))));
    assert.equal(M.scene(boxes, rect, { u: 7 }).u, 7);
  }
  const fu = M.fitU([M.cubeParts(2, 1).pieces, M.cubeParts(4, 3).pieces], rect);
  assert.ok(fu <= M.scene(M.cubeParts(4, 3).pieces, rect).u + 1e-9 && fu <= M.scene(M.cubeParts(2, 1).pieces, rect).u + 1e-9);
});

test('order: painter order never draws a box that is behind a later one on top of it', () => {
  const lists = [];
  for (const a of [1, 2, 3, 4]) for (const b of [1, 2, 3]) {
    lists.push(M.cubeParts(a, b).pieces, M.layersApart(a, b), M.layersApart(a, b, 0), M.grouped(a, b).boxes);
    if (a > b) lists.push(M.diffParts(a, b).slabs, M.diffParts(a, b).apart, M.diffParts(a, b).flat);
  }
  lists.forEach((list) => {
    const o = M.order(list);
    assert.equal(o.length, list.length);
    assert.ok(list.every((b) => o.includes(b)), 'permutation');
    for (let i = 0; i < o.length; i++) for (let j = i + 1; j < o.length; j++) {
      // o[i] is drawn first, o[j] on top: o[i] must not be strictly in front of o[j]
      assert.ok(!(frontOf(o[i], o[j], 1e-9) && !frontOf(o[j], o[i], 1e-9)), 'order ' + i + ',' + j);
    }
  });
});

/* ================= 2. (a + b)^3 ================= */
test('cubeParts: 8 blocks 1/3/3/1 with volumes a3, a2b, ab2, b3, total (a + b)^3, for all a, b in 1..6', () => {
  for (const a of A_RANGE) for (const b of A_RANGE) {
    const cp = M.cubeParts(a, b);
    assert.equal(cp.a3, a ** 3); assert.equal(cp.a2b, a * a * b); assert.equal(cp.ab2, a * b * b); assert.equal(cp.b3, b ** 3);
    same(cp.count, { a3: 1, a2b: 3, ab2: 3, b3: 1 });
    assert.equal(cp.pieces.length, 8);
    assert.equal(cp.total, (a + b) ** 3);
    assert.equal(cp.sum, cp.total, a + ',' + b);
    assert.equal(cp.pieces.reduce((t, p) => t + p.vol, 0), (a + b) ** 3);
    assert.equal(cp.a3 + 3 * cp.a2b + 3 * cp.ab2 + cp.b3, (a + b) ** 3);
    ['a3', 'a2b', 'ab2', 'b3'].forEach((k) => {
      const ps = cp.pieces.filter((p) => p.k === k);
      assert.equal(ps.length, cp.count[k], k + ' count ' + a + ',' + b);
      ps.forEach((p) => { assert.equal(p.vol, cp[k], k); assert.equal(p.w * p.d * p.h, p.vol); same(sortedDims(p), dimsOf(k, a, b), k + ' dims ' + a + ',' + b); });
    });
    assert.equal(cp.side, a + b);
  }
  assert.equal(M.cubeParts(3, 2).total, 125);
});

test('cubeParts: the 8 blocks tile the cube [0, a + b]^3 exactly (inside bounds, no pairwise overlap)', () => {
  for (const a of A_RANGE) for (const b of A_RANGE) {
    const s = a + b, ps = M.cubeParts(a, b).pieces;
    ps.forEach((p) => {
      assert.ok(p.x >= 0 && p.y >= 0 && p.z >= 0 && p.x + p.w <= s && p.y + p.d <= s && p.z + p.h <= s, 'inside ' + a + ',' + b);
      assert.ok(p.w > 0 && p.d > 0 && p.h > 0);
    });
    for (let i = 0; i < ps.length; i++) for (let j = i + 1; j < ps.length; j++) assert.ok(!overlap(ps[i], ps[j]), 'overlap ' + i + ',' + j + ' for ' + a + ',' + b);
    // unit-cell cover: every unit cube of the big cube is in exactly one block
    if (s <= 8) {
      for (let x = 0; x < s; x++) for (let y = 0; y < s; y++) for (let z = 0; z < s; z++) {
        const n = ps.filter((p) => x >= p.x && x < p.x + p.w && y >= p.y && y < p.y + p.d && z >= p.z && z < p.z + p.h).length;
        assert.equal(n, 1, 'cell ' + [x, y, z] + ' of ' + a + ',' + b);
      }
    }
    // two layers: bottom thickness b, top thickness a, four blocks each
    assert.equal(ps.filter((p) => p.layer === 'top').length, 4); assert.equal(ps.filter((p) => p.layer === 'bottom').length, 4);
    ps.filter((p) => p.layer === 'top').forEach((p) => assert.equal(p.h, a));
    ps.filter((p) => p.layer === 'bottom').forEach((p) => assert.equal(p.h, b));
    assert.equal(ps.filter((p) => p.layer === 'top').reduce((t, p) => t + p.vol, 0), a * (a + b) ** 2);
    assert.equal(ps.filter((p) => p.layer === 'bottom').reduce((t, p) => t + p.vol, 0), b * (a + b) ** 2);
  }
});

test('layersApart: pure translations of the same 8 blocks, never overlapping, for any gap', () => {
  for (const a of [1, 2, 3, 4]) for (const b of [1, 2, 3]) for (const g of [undefined, 0, 0.6, 1.5]) {
    const base = M.cubeParts(a, b).pieces, ap = M.layersApart(a, b, g);
    assert.equal(ap.length, 8);
    ap.forEach((p, i) => { assert.equal(p.k, base[i].k); assert.equal(p.w, base[i].w); assert.equal(p.d, base[i].d); assert.equal(p.h, base[i].h); });
    for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) assert.ok(!overlap(ap[i], ap[j]), 'layersApart overlap ' + [a, b, g, i, j]);
    assert.equal(ap.reduce((t, p) => t + p.w * p.d * p.h, 0), (a + b) ** 3);
  }
});

test('grouped and row: blocks sorted by kind keep their sizes and do not overlap', () => {
  for (const a of [1, 2, 3, 4]) for (const b of [1, 2, 3]) {
    const gp = M.grouped(a, b);
    assert.equal(gp.boxes.length, 8);
    same(gp.groups.map((g) => [g.k, g.n, g.boxes.length]), [['a3', 1, 1], ['a2b', 3, 3], ['ab2', 3, 3], ['b3', 1, 1]]);
    gp.groups.forEach((g) => g.boxes.forEach((p) => same(sortedDims(p), dimsOf(g.k, a, b), g.k)));
    assert.equal(gp.boxes.reduce((t, p) => t + p.w * p.d * p.h, 0), (a + b) ** 3);
    for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) assert.ok(!overlap(gp.boxes[i], gp.boxes[j]), 'grouped overlap ' + [a, b, i, j]);
  }
  const list = [{ w: 3, d: 2, h: 1 }, { w: 1, d: 1, h: 4 }, { w: 2, d: 2, h: 2 }], r = M.row(list, 1);
  assert.equal(r.length, 3);
  r.forEach((p, i) => { assert.equal(p.z, 0); assert.equal(p.w, list[i].w); assert.equal(p.d, list[i].d); assert.equal(p.h, list[i].h); });
  for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) assert.ok(!overlap(r[i], r[j]), 'row overlap');
});

test('expand: (a + b)^3 and (a - b)^3 are true identities for a, b in 1..6, with the right terms and signs', () => {
  for (const a of A_RANGE) for (const b of A_RANGE) {
    const p = M.expand(a, b, 'plus'), m = M.expand(a, b, 'minus'), d = M.expand(a, b);
    assert.equal(p.equal, true); assert.equal(p.left, (a + b) ** 3); assert.equal(p.right, (a + b) ** 3); assert.equal(p.kind, 'plus');
    same(p.terms, [a ** 3, 3 * a * a * b, 3 * a * b * b, b ** 3]);
    assert.equal(d.kind, 'plus', 'default kind is plus');
    assert.equal(m.equal, true); assert.equal(m.left, (a - b) ** 3); assert.equal(m.right, (a - b) ** 3); assert.equal(m.kind, 'minus');
    same(m.terms, [a ** 3, -3 * a * a * b, 3 * a * b * b, -(b ** 3)]);
    // the usual mistake a^3 +- b^3 is different (a - b equal only when a = b)
    assert.equal(p.naive, a ** 3 + b ** 3); assert.notEqual(p.naive, p.left, 'plus naive ' + a + ',' + b);
    assert.equal(m.naive, a ** 3 - b ** 3);
    if (a !== b) assert.notEqual(m.naive, m.left, 'minus naive ' + a + ',' + b);
  }
  assert.equal(M.expand(3, 2, 'plus').left, 125); assert.equal(M.expand(3, 1, 'minus').left, 8);
});

test('checkSum / checkDiff: left = right, and the usual mix-ups and wrong versions differ', () => {
  for (const a of A_RANGE) for (const b of A_RANGE) {
    const s = M.checkSum(a, b);
    assert.equal(s.left, a ** 3 + b ** 3); assert.equal(s.equal, true); assert.equal(s.left, s.right);
    same(s.factors, [a + b, a * a - a * b + b * b]);
    assert.equal(s.viaCube, s.left, 'a3 + b3 = (a + b)^3 - 3ab(a + b)');
    assert.notEqual(s.naive, s.left, 'sum naive (a + b)^3 ' + a + ',' + b);
    assert.notEqual(s.mixUp, s.left, 'sum mixUp ' + a + ',' + b);
    assert.equal(s.naive, (a + b) ** 3); assert.equal(s.mixUp, (a + b) * (a - b) ** 2);
    const d = M.checkDiff(a, b);
    assert.equal(d.left, a ** 3 - b ** 3); assert.equal(d.equal, true); assert.equal(d.left, d.right);
    same(d.factors, [a - b, a * a + a * b + b * b]);
    assert.equal(d.naive, (a - b) ** 3); assert.equal(d.mixUp, (a - b) * (a + b) ** 2);
    if (b < a) { assert.notEqual(d.naive, d.left, 'diff naive ' + a + ',' + b); assert.notEqual(d.mixUp, d.left, 'diff mixUp ' + a + ',' + b); }
  }
  assert.equal(M.checkSum(2, 1).left, 9); assert.equal(M.checkSum(2, 1).mixUp, 3);
});

/* ================= 3. a^3 - b^3 and a^3 + b^3 ================= */
test('diffParts: slabs a*a*c, c*a*b, b*c*b with c = a - b sum to a^3 - b^3; with the cut corner they tile [0, a]^3', () => {
  for (let a = 2; a <= 6; a++) for (let b = 1; b < a; b++) {
    const dp = M.diffParts(a, b), c = a - b;
    assert.equal(dp.c, c);
    same(dp.vols, [a * a * c, c * a * b, b * c * b]);
    assert.equal(dp.vols[0] + dp.vols[1] + dp.vols[2], a ** 3 - b ** 3, a + ',' + b);
    assert.equal(dp.sum, a ** 3 - b ** 3); assert.equal(dp.left, a ** 3 - b ** 3);
    assert.equal(c * (a * a + a * b + b * b), a ** 3 - b ** 3);
    same(dp.factors, [c, a * a + a * b + b * b]);
    assert.equal(dp.slabs.length, 3);
    dp.slabs.forEach((s, i) => assert.equal(s.w * s.d * s.h, dp.vols[i]));
    // every slab has an edge c
    dp.slabs.forEach((s) => assert.ok([s.w, s.d, s.h].includes(c), 'slab has an edge a - b'));
    assert.equal(dp.cut.w * dp.cut.d * dp.cut.h, b ** 3); assert.equal(dp.cut.cut, true);
    const all = dp.slabs.concat([dp.cut]);
    all.forEach((p) => assert.ok(p.x >= 0 && p.y >= 0 && p.z >= 0 && p.x + p.w <= a && p.y + p.d <= a && p.z + p.h <= a, 'inside the cube ' + a + ',' + b));
    for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) assert.ok(!overlap(all[i], all[j]), 'diff overlap ' + [a, b, i, j]);
    assert.equal(all.reduce((t, p) => t + p.w * p.d * p.h, 0), a ** 3, 'slabs + corner fill the cube');
    // laid flat: all slabs have height c, tops a^2, ab, b^2
    dp.flat.forEach((p) => assert.equal(p.h, c));
    same(dp.flat.map((p) => p.w * p.d), [a * a, a * b, b * b]);
    for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) { assert.ok(!overlap(dp.flat[i], dp.flat[j]), 'flat overlap'); assert.ok(!overlap(dp.apart[i], dp.apart[j]), 'apart overlap'); }
    dp.apart.forEach((p, i) => same([p.w, p.d, p.h], [dp.slabs[i].w, dp.slabs[i].d, dp.slabs[i].h]));
  }
  assert.equal(M.diffParts(5, 2).sum, 117);
});

test('sumParts: a^3 and b^3 sit in opposite corners of (a + b)^3, the 6 mixed blocks are removed', () => {
  for (const a of A_RANGE) for (const b of A_RANGE) {
    const sp = M.sumParts(a, b), s = a + b, cp = M.cubeParts(a, b);
    assert.equal(sp.keep.length, 2); assert.equal(sp.gone.length, 6);
    same(sp.keep.map((p) => p.k).sort(), ['a3', 'b3']);
    assert.equal(sp.gone.filter((p) => p.k === 'a2b').length, 3); assert.equal(sp.gone.filter((p) => p.k === 'ab2').length, 3);
    assert.equal(sp.left, a ** 3 + b ** 3); assert.equal(sp.total, (a + b) ** 3);
    assert.equal(sp.removed, 3 * a * b * (a + b)); assert.equal(sp.total - sp.removed, sp.left);
    assert.equal(sp.keep.reduce((t, p) => t + p.vol, 0), sp.left);
    same([sp.outline.ghost, sp.outline.w, sp.outline.d, sp.outline.h], [true, s, s, s]);
    assert.equal(cp.total, sp.total);
    // opposite corners: a^3 touches (0, 0, top), b^3 touches (s, s, 0)
    const A = sp.keep.find((p) => p.k === 'a3'), B = sp.keep.find((p) => p.k === 'b3');
    assert.ok(A.x === 0 && A.y === 0 && A.z + A.h === s, 'a3 corner'); assert.ok(B.x + B.w === s && B.y + B.d === s && B.z === 0, 'b3 corner');
    assert.ok(!overlap(A, B));
  }
});

test('mentalCube: the four parts add up to n^3 for every n in MENTAL (and 1..120)', () => {
  same(M.MENTAL, [11, 9, 31, 19, 101, 99]);
  const ns = M.MENTAL.concat(Array.from({ length: 120 }, (_, i) => i + 1));
  ns.forEach((n) => {
    const mc = M.mentalCube(n);
    assert.equal(mc.total, n ** 3, 'total ' + n);
    assert.equal(mc.parts.length, 4);
    assert.equal(mc.parts[0] + mc.parts[1] + mc.parts[2] + mc.parts[3], n ** 3, 'sum of parts ' + n);
    assert.equal(mc.sum, n ** 3);
    assert.equal(mc.base % 10, 0); assert.equal(mc.base + mc.d, n); assert.ok(Math.abs(mc.d) <= 5);
    same(mc.parts, [mc.base ** 3, 3 * mc.base * mc.base * mc.d, 3 * mc.base * mc.d * mc.d, mc.d ** 3]);
  });
  same(M.mentalCube(11).parts, [1000, 300, 30, 1]);
  same(M.mentalCube(9).parts, [1000, -300, 30, -1]);
  same(M.mentalCube(21).parts, [8000, 1200, 60, 1]);
  same(M.mentalCube(19).parts, [8000, -1200, 60, -1]);
  same(M.mentalCube(101).parts, [1000000, 30000, 300, 1]);
  same(M.mentalCube(99).parts, [1000000, -30000, 300, -1]);
  M.MENTAL.forEach((n) => assert.ok(Math.abs(M.mentalCube(n).d) === 1, 'MENTAL numbers are one away from a round number'));
  assert.equal(M.mentalCube(99).total, 970299);
  assert.equal(M.fmt(970299), '970 299'); assert.equal(M.fmt(-30000), '−30 000'); assert.equal(M.fmt(300), '300'); assert.equal(M.fmt(1000), '1 000'); assert.equal(M.fmt(1000000), '1 000 000');
});

test('fitsB: only the a^3 - b^3 picture needs b < a', () => {
  for (const a of A_RANGE) for (const b of A_RANGE) {
    assert.equal(M.fitsB(a, b, 'diff'), b < a, a + ',' + b);
    for (const mode of ['plus', 'sum', 'mental']) assert.equal(M.fitsB(a, b, mode), true, mode);
  }
});

/* ================= 4. the drawn pictures ================= */
test('every picture: boxes are drawn to scale (same unit on x, y, z; x and y edges at 30 degrees), data-k is a known colour', () => {
  assert.ok(WITH_BOXES.length >= 14, 'pictures with boxes: ' + WITH_BOXES.join());
  WITH_BOXES.forEach((name) => P[name].boxes.forEach((b, i) => {
    assert.ok(M.PAL[b.k], name + ' box ' + i + ' has a palette entry for k=' + b.k);
    assert.equal(b.polys.length, 3, name + ' box ' + i + ' draws top, right and left face');
    const sc = boxScale(b), tol = 0.35 / Math.min(b.w, b.d, b.h);
    near(sc.ux, sc.uy, tol, name + '#' + i + ' ux/uy'); near(sc.ux, sc.uz, tol, name + '#' + i + ' ux/uz');
    assert.ok(sc.e1[0] > 0 && sc.e1[1] > 0 && sc.e2[0] < 0 && sc.e2[1] > 0, name + ' x goes down-right, y down-left');
    near(Math.atan2(sc.e1[1], sc.e1[0]) * 180 / Math.PI, 30, 3, name + ' x angle'); near(Math.atan2(sc.e2[1], -sc.e2[0]) * 180 / Math.PI, 30, 3, name + ' y angle');
    near(sc.e3[0], 0, 0.15, name + ' z is vertical'); assert.ok(sc.e3[1] < 0);
  }));
});

test('every single-scene picture: all boxes share one scale, boxes do not overlap, painter order is valid, data-units = w*d*h', () => {
  WITH_BOXES.filter((n) => !MULTI.has(n)).forEach((name) => {
    const bs = P[name].boxes, u = boxScale(bs[0]).ux;
    bs.forEach((b, i) => {
      const sc = boxScale(b);
      near(sc.ux, u, 0.4 / Math.min(b.w, b.d, b.h) + 0.4 / Math.min(bs[0].w, bs[0].d, bs[0].h), name + ' box ' + i + ' same u as box 0');
      if (b.units !== undefined) assert.equal(b.units, b.w * b.d * b.h, name + ' data-units');
    });
    const withU = bs.filter((b) => b.units !== undefined).length;
    assert.ok(withU === 0 || withU === bs.length, name + ': unit grid on all boxes or on none');
    for (let i = 0; i < bs.length; i++) for (let j = i + 1; j < bs.length; j++) assert.ok(!overlap(bs[i], bs[j], 0.11), name + ': boxes ' + i + ' and ' + j + ' overlap');
    P[name].cuts.forEach((c) => bs.forEach((b, i) => assert.ok(!overlap(Object.assign({}, c, { x: boxCutPos(name, c) .x, y: boxCutPos(name, c).y, z: boxCutPos(name, c).z }), b, 0.11), name + ': cut corner overlaps box ' + i)));
    // painter order as written in the SVG: a box drawn earlier is never strictly in front of a box drawn later
    for (let i = 0; i < bs.length; i++) for (let j = i + 1; j < bs.length; j++) {
      assert.ok(!(frontOf(bs[i], bs[j], 0.11) && !frontOf(bs[j], bs[i], 0.11)), name + ': box ' + i + ' drawn before ' + j + ' but is in front of it');
    }
  });
});
/* the cut corner has no data-x/y/z (only w, d, h): it sits at the corner x >= c, y <= b, z >= c of the notched cube, see diffParts */
function boxCutPos(name, c) {
  const s = Math.max(...P[name].boxes.map((b) => Math.max(b.x + b.w, b.y + b.d, b.z + b.h))), bsz = c.w;
  return { x: s - bsz, y: 0, z: s - bsz };
}

test('ghost and cut outlines: data-w/d/h match their dashed edges in the same scale', () => {
  const names = WITH_BOXES.filter((n) => !MULTI.has(n) && (P[n].ghosts.length || P[n].cuts.length));
  assert.ok(names.length >= 4, 'hook, diffCorner, sumKeep, rubik, kp3: ' + names.join());
  names.forEach((name) => {
    const u = uOf(name);
    P[name].ghosts.concat(P[name].cuts).forEach((g) => {
      assert.equal(g.lines.length, 9, name + ' draws 9 visible edges');
      near(g.lines[0], g.w * u, 0.4, name + ' x edge'); near(g.lines[1], g.d * u, 0.4, name + ' y edge'); near(g.lines[6], g.h * u, 0.4, name + ' z edge');
    });
  });
});

test('measure bars: lengths are whole numbers of units in the picture scale (bar = n*u - 6 px)', () => {
  const expected = { plusCube: [3, 2, 3, 2, 2, 3], plusLayers: [3, 2], diffCorner: [5, 2, 3, 5], diffFlat: [3], apply: [10, 1, 10, 1, 1, 10] };
  Object.keys(expected).forEach((name) => {
    const u = uOf(name);
    assert.equal(P[name].bars.length, expected[name].length, name + ' bar count');
    P[name].bars.forEach((len, i) => near(len, expected[name][i] * u - 6, 0.5, name + ' bar ' + i + ' = ' + expected[name][i] + ' units'));
  });
  // no bar is drawn backwards (a 1-unit segment must still be longer than the 6 px of end gaps)
  Object.keys(P).forEach((n) => { if (P[n].boxes.length && P[n].bars.length) { const u = uOf(n); P[n].bars.forEach((len) => assert.ok(len > 0.5, n + ': bar visible')); assert.ok(u > 6, n + ': unit longer than the 6px gap'); } });
});

test('hook picture: 2x2x2 block (8 units) inside a dashed 3x3x3 cube, answer 19 = 27 - 8', () => {
  const f = P.hook;
  assert.equal(f.boxes.length, 1); assert.equal(f.ghosts.length, 1);
  same([f.boxes[0].w, f.boxes[0].d, f.boxes[0].h, f.boxes[0].units], [2, 2, 2, 8]);
  same([f.ghosts[0].w, f.ghosts[0].d, f.ghosts[0].h], [3, 3, 3]);
  const need = f.ghosts[0].w ** 3 - f.boxes[0].units;
  assert.equal(need, 19);
  const h = steps.hook;
  assert.equal(h.options.length, 3); assert.equal(h.answer, 2);
  assert.equal(Number(T(h.options[h.answer]).match(/^\d+/)[0]), need, 'the right option states 19');
  h.options.forEach((o, i) => { if (i !== h.answer) assert.notEqual(Number(T(o).match(/^\d+/)[0]), need, 'distractor ' + i + ' differs'); });
  assert.ok(holds('3³-2³=19'));
  assert.ok(T(h.options[0]).includes('2³ + 1³ = 9') && holds('2³+1³=9'), 'the tempting wrong option states a true sum, just not the right model');
});

const KIND_COUNTS = { a3: 1, a2b: 3, ab2: 3, b3: 1 };
function assertEightBlocks(name, a, b, withVol) {
  const bs = P[name].boxes;
  assert.equal(bs.length, 8, name + ' has 8 boxes');
  Object.keys(KIND_COUNTS).forEach((k) => {
    const ks = bs.filter((x) => x.k === k);
    assert.equal(ks.length, KIND_COUNTS[k], name + ' ' + k + ' count');
    ks.forEach((x) => same(sortedDims(x), dimsOf(k, a, b), name + ' ' + k + ' dims'));
  });
  if (withVol) same(bs.map(vol).sort((p, q) => p - q), [b ** 3, a * b * b, a * b * b, a * b * b, a * a * b, a * a * b, a * a * b, a ** 3].sort((p, q) => p - q));
  assert.equal(bs.reduce((t, x) => t + vol(x), 0), (a + b) ** 3, name + ' total volume');
}
test('plus pictures (a = 3, b = 2): the cube, the two layers and the sorted blocks each show 8 blocks of volume 27/18/12/8', () => {
  ['plusCube', 'plusLayers', 'plusEight', 'kp0'].forEach((n) => assertEightBlocks(n, 3, 2, true));
  same([27, 18, 12, 8], [3 ** 3, 3 * 3 * 2, 3 * 2 * 2, 2 ** 3]);
  // the whole cube: tiling [0, 5]^3 with the blocks as drawn
  ['plusCube', 'kp0'].forEach((n) => {
    const bs = P[n].boxes;
    bs.forEach((b) => assert.ok(b.x >= 0 && b.y >= 0 && b.z >= 0 && b.x + b.w <= 5 && b.y + b.d <= 5 && b.z + b.h <= 5, n + ' inside [0,5]^3'));
    assert.equal(bs.reduce((t, b) => t + vol(b), 0), 125);
  });
  // the layers picture: 4 blocks stand 3 high (the a layer) and 4 stand 2 high (the b layer)
  assert.equal(P.plusLayers.boxes.filter((b) => b.h === 3).length, 4); assert.equal(P.plusLayers.boxes.filter((b) => b.h === 2).length, 4);
  assert.equal(P.plusLayers.boxes.filter((b) => b.h === 3).reduce((t, b) => t + vol(b), 0), 3 * 25);
  assert.equal(P.plusLayers.boxes.filter((b) => b.h === 2).reduce((t, b) => t + vol(b), 0), 2 * 25);
  // the sorted picture: a3 3x3x3, 3 a2b, 3 ab2, b3 2x2x2; the three of one kind stand in a stack with the same footprint
  const e = P.plusEight.boxes;
  same(sortedDims(e.find((b) => b.k === 'a3')), [3, 3, 3]); same(sortedDims(e.find((b) => b.k === 'b3')), [2, 2, 2]);
  ['a2b', 'ab2'].forEach((k) => { const ks = e.filter((b) => b.k === k); assert.equal(ks.length, 3); assert.equal(new Set(ks.map((b) => [b.x, b.y, b.w, b.d, b.h].join())).size, 1, k + ' stacked'); assert.equal(new Set(ks.map((b) => b.z)).size, 3); });
});

test('picture a = 2, b = 1 with unit cubes: 8 + 12 + 6 + 1 = 27 = 3^3', () => {
  const bs = P.plusCount.boxes;
  assertEightBlocks('plusCount', 2, 1, true);
  bs.forEach((b) => assert.equal(b.units, vol(b)));
  assert.equal(bs.reduce((t, b) => t + b.units, 0), 27);
  const byKind = (k) => bs.filter((b) => b.k === k).reduce((t, b) => t + b.units, 0);
  same([byKind('a3'), byKind('a2b'), byKind('ab2'), byKind('b3')], [8, 12, 6, 1]);
  same(bs.map((b) => b.units).sort((p, q) => q - p), [8, 4, 4, 4, 2, 2, 2, 1]);
  assert.equal(27, 3 ** 3);
});

test('minus pictures: sign chips draw one block of each kind (3, 3x3x2, 3x2x2, 2); (3 - 1)^3 picture is the 2^3 cube of 8 units', () => {
  [P.minusSigns, P.kp1].forEach((f) => {
    assert.equal(f.boxes.length, 4);
    same(f.boxes.map((b) => b.k), ['a3', 'a2b', 'ab2', 'b3']);
    f.boxes.forEach((b) => same(sortedDims(b), dimsOf(b.k, 3, 2)));
    const us = f.boxes.map((b) => boxScale(b).ux); us.forEach((u) => near(u, us[0], 0.3, 'chips share the scale'));
  });
  same([P.minusNum.boxes.length, P.minusNum.boxes[0].units, vol(P.minusNum.boxes[0])], [1, 8, 8]);
  assert.equal(2 ** 3, (3 - 1) ** 3);
});

test('difference pictures (a = 5, b = 2): the notched cube is 117 = 125 - 8, the slabs sum to (a - b)(a^2 + ab + b^2)', () => {
  const c = P.diffCorner;
  assert.equal(c.boxes.length, 3); assert.equal(c.cuts.length, 1);
  same([c.cuts[0].w, c.cuts[0].d, c.cuts[0].h], [2, 2, 2]);
  assert.equal(c.boxes.reduce((t, b) => t + vol(b), 0), 117);
  assert.equal(c.boxes.reduce((t, b) => t + vol(b), 0) + vol(c.cuts[0]), 125);
  assert.equal(117, 125 - 8);
  const cp = M.cubeParts(1, 1); assert.ok(cp); // model reachable
  // the slabs picture: three slabs, an edge a - b = 3 on each, three red bars of equal length
  const s = P.diffSlabs;
  same(s.boxes.map((b) => b.k), ['slab-a2', 'slab-ab', 'slab-b2']);
  same(s.boxes.map(vol), [75, 30, 12]);
  s.boxes.forEach((b) => assert.ok([b.w, b.d, b.h].includes(3), 'edge a - b'));
  assert.equal(s.edgeC.length, 3);
  const u = uOf('diffSlabs');
  s.edgeC.forEach((len) => near(len, 3 * u, 0.4, 'edge-c is 3 units long'));
  assert.equal(3 * (25 + 10 + 4), 117);
  // laid flat: heights 3, tops a^2 = 25, ab = 10, b^2 = 4; the bar is c = 3 units
  const f = P.diffFlat;
  same(f.boxes.map((b) => b.h), [3, 3, 3]); same(f.boxes.map((b) => b.w * b.d), [25, 10, 4]);
  assert.equal(f.boxes.reduce((t, b) => t + vol(b), 0), 117);
  // flat with unit cubes (a = 3, b = 1): 18 + 6 + 2 = 26 = 3^3 - 1^3
  const n = P.diffNum;
  same(n.boxes.map((b) => b.units), [18, 6, 2]); same(n.boxes.map((b) => b.h), [2, 2, 2]); same(n.boxes.map((b) => b.w * b.d), [9, 3, 1]);
  assert.equal(n.boxes.reduce((t, b) => t + b.units, 0), 26); assert.equal(26, 3 ** 3 - 1 ** 3); assert.equal(2 * (9 + 3 + 1), 26);
  // key point: same three slabs laid flat
  same(P.kp2.boxes.map((b) => b.w * b.d), [25, 10, 4]); same(P.kp2.boxes.map((b) => b.h), [3, 3, 3]);
});

test('sum pictures (a = 3, b = 2): a3 and b3 in opposite corners of the dashed 5x5x5 cube', () => {
  [P.sumKeep, P.kp3].forEach((f) => {
    assert.equal(f.ghosts.length, 1); same([f.ghosts[0].w, f.ghosts[0].d, f.ghosts[0].h], [5, 5, 5]);
    assert.equal(f.boxes.length, 2);
    const A = f.boxes.find((b) => b.k === 'a3'), B = f.boxes.find((b) => b.k === 'b3');
    same(sortedDims(A), [3, 3, 3]); same(sortedDims(B), [2, 2, 2]);
    assert.ok(A.x === 0 && A.y === 0 && A.z + A.h === 5, 'a3 in the back-top corner');
    assert.ok(B.x + B.w === 5 && B.y + B.d === 5 && B.z === 0, 'b3 in the front-bottom corner');
    assert.equal(vol(A) + vol(B), 35);
  });
  assert.equal(125 - 35, 90); assert.equal(3 * 3 * 2 * 5, 90);
});

test('apply figure: the cube (10 + 1)^3 in 8 blocks, a = 10, b = 1, growth 331 = 1331 - 1000', () => {
  assertEightBlocks('apply', 10, 1, true);
  const bs = P.apply.boxes;
  same(sortedDims(bs.find((b) => b.k === 'a3')), [10, 10, 10]); same(sortedDims(bs.find((b) => b.k === 'b3')), [1, 1, 1]);
  assert.equal(bs.reduce((t, b) => t + vol(b), 0), 1331);
  assert.equal(bs.filter((b) => b.k !== 'a3').reduce((t, b) => t + vol(b), 0), 331);
  bs.forEach((b) => assert.ok(b.x >= 0 && b.y >= 0 && b.z >= 0 && b.x + b.w <= 11 && b.y + b.d <= 11 && b.z + b.h <= 11));
});

test('rubik figure: 4x4x4 with a 2x2x2 corner taken away leaves 56 = 4^3 - 2^3 unit cubes', () => {
  const f = P.rubik;
  assert.equal(f.cuts.length, 1); same([f.cuts[0].w, f.cuts[0].d, f.cuts[0].h], [2, 2, 2]);
  assert.equal(f.boxes.length, 3);
  f.boxes.forEach((b) => assert.equal(b.units, vol(b)));
  const left = f.boxes.reduce((t, b) => t + vol(b), 0);
  assert.equal(left, 56); assert.equal(left, 4 ** 3 - 2 ** 3); assert.equal(left + vol(f.cuts[0]), 64);
  assert.equal(f.boxes.reduce((t, b) => t + b.units, 0), 56);
  const rb = Math.max(...f.boxes.map((b) => Math.max(b.x + b.w, b.y + b.d, b.z + b.h)));
  assert.equal(rb, 4, 'bounding cube is 4');
});

test('summary map: draws the 8-block cube, the 3 flat slabs and the two opposite corners', () => {
  const f = P.map;
  assert.equal(f.boxes.length, 13); assert.equal(f.ghosts.length, 1);
  assert.equal(f.boxes.filter((b) => b.k.startsWith('slab')).length, 3);
  assert.equal(f.boxes.slice(0, 8).reduce((t, b) => t + vol(b), 0), 125);
  same(f.boxes.slice(8, 11).map((b) => b.w * b.d), [25, 10, 4]);
});

test('mental-maths cards print the parts the model computes', () => {
  [[11, 'mental11'], [9, 'mental9'], [99, 'mental99']].forEach(([n, name]) => {
    const mc = M.mentalCube(n), txt = FIG[name].replace(/<[^>]+>/g, ' ');
    mc.parts.forEach((p) => assert.ok(txt.includes(M.fmt(Math.abs(p))), name + ' shows ' + M.fmt(Math.abs(p))));
    assert.ok(txt.includes(M.fmt(n ** 3)), name + ' shows the total ' + M.fmt(n ** 3));
    assert.ok(txt.includes(String(n) + '³'), name + ' shows ' + n + '³');
  });
});

test('arithmetic printed inside the figures is true (every pure-number equation in any <text>)', () => {
  let checked = 0;
  Object.keys(FIG).forEach((name) => {
    (FIG[name].match(/<text[^>]*>[\s\S]*?<\/text>/g) || []).forEach((t) => {
      let s = t.replace(/<[^>]+>/g, '');
      if (/[A-Za-zÀ-ỹ]/.test(s) || !s.includes('=')) return;
      s = s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1');
      const sides = s.split('=').map((x) => x.trim());
      if (sides.some((x) => !x)) return;
      let vals;
      try { vals = sides.map((x) => toFn(x)(0, 0, 0)); } catch (e) { return; }
      checked++;
      vals.forEach((v) => assert.equal(v, vals[0], name + ': "' + s + '"'));
    });
  });
  assert.ok(checked >= 8, 'checked ' + checked + ' printed equations');
});

/* ================= 5. questions and answers ================= */
test('c-plus: (x + 1)^3 = x^3 + 3x^2 + 3x + 1 and the distractors are wrong', () => {
  const q = checkOf('c-plus'), ok = correctOption(q);
  assert.equal(T(ok), 'x³ + 3x² + 3x + 1');
  const prompt = q.prompt.en.match(/expand (.+)\?$/)[1];
  assert.equal(prompt, '(x + 1)³');
  assert.ok(textsEqual(T(ok), prompt));
  assert.ok(holds('(x+1)³=x³+3x²+3x+1'));
  q.options.filter((o) => !o.correct).forEach((o) => assert.ok(!textsEqual(T(o), prompt), 'distractor differs: ' + T(o)));
});

test('c-minus: (x - 2)^3 = x^3 - 6x^2 + 12x - 8 and the distractors are wrong', () => {
  const q = checkOf('c-minus'), ok = correctOption(q);
  assert.equal(T(ok).replace(/ - /g, ' − '), 'x³ − 6x² + 12x − 8');
  const prompt = q.prompt.en.match(/expand (.+)\?$/)[1];
  assert.ok(textsEqual(T(ok), prompt));
  assert.ok(holds('(x-2)³=x³-6x²+12x-8'));
  q.options.filter((o) => !o.correct).forEach((o) => assert.ok(!textsEqual(T(o), prompt), 'distractor differs: ' + T(o)));
});

test('c-sum: (x + 2)(x^2 - 2x + 4) = x^3 + 8 and the distractors are wrong', () => {
  const q = checkOf('c-sum'), ok = correctOption(q);
  const prompt = q.prompt.en.match(/equal to (.+)\?$/)[1];
  assert.equal(prompt, 'x³ + 8');
  assert.equal(T(ok).replace(/ - /g, ' − '), '(x + 2)(x² − 2x + 4)');
  assert.ok(textsEqual(T(ok), prompt));
  q.options.filter((o) => !o.correct).forEach((o) => assert.ok(!textsEqual(T(o), prompt), 'distractor differs: ' + T(o)));
});

test('p-forget: Lan writes 9x for 27x in (x + 3)^3; exactly one term is wrong and it is the marked one', () => {
  const q = practiceOf('p-forget'), ok = correctOption(q);
  assert.equal(q.kind, 'find-error');
  for (const lang of ['vi', 'en']) {
    const [, claim, sum] = q.prompt[lang].match(/(\(x \+ 3\)³) = ([^.]+)\./);
    assert.ok(!textsEqual(claim, sum), 'Lan is wrong');
    const right = [1, 9, 27, 27], written = sum.split(' + ');
    assert.ok(textsEqual(claim, 'x³+9x²+27x+27'));
    const terms = ['x³', '9x²', '27x', '27'], bad = written.filter((t, i) => !textsEqual(t, terms[i]));
    assert.equal(written.length, right.length); same(bad, ['9x']);
    const named = q.options.map((o) => (o.text[lang].match(/(?:Hạng tử|The term) (.+)$/) || [])[1]);
    same(named, ['9x', undefined, '9x²', '27']);
    named.forEach((t, i) => { if (t) { assert.ok(written.includes(t)); assert.equal(bad.includes(t), q.options[i].correct === true, t); } });
  }
  assert.ok(ok);
  // the numbers of the feedback: x = 1
  assert.equal((1 + 3) ** 3, 64); assert.equal(1 + 9 + 9 + 27, 46);
  assert.ok(q.options[1].feedback.en.includes('= 64') && q.options[1].feedback.en.includes('= 46'));
});

test('p-minus: (2x - 1)^3 = 8x^3 - 12x^2 + 6x - 1', () => {
  const q = practiceOf('p-minus'), ok = correctOption(q);
  assert.equal(q.kind, 'explain');
  const prompt = q.prompt.en.match(/expand (.+)\?$/)[1];
  assert.equal(prompt, '(2x − 1)³');
  assert.ok(textsEqual(T(ok), prompt)); assert.equal(T(ok).replace(/ - /g, ' − '), '8x³ − 12x² + 6x − 1');
  q.options.filter((o) => !o.correct).forEach((o) => assert.ok(!textsEqual(T(o), prompt), 'distractor differs: ' + T(o)));
});

test('p-sort: each expression is equal to its bucket identity (and to no other bucket)', () => {
  const q = practiceOf('p-sort');
  assert.equal(q.type, 'classify');
  same(q.buckets.map((b) => b.id), ['plus', 'minus', 'sum', 'diff']);
  const fn = {}; q.buckets.forEach((b) => { fn[b.id] = toFn(b.label.en); });
  const ids = q.buckets.map((b) => b.id);
  ids.forEach((i) => ids.forEach((j) => { if (i < j) assert.ok(!fnsEqual(fn[i], fn[j]), 'buckets ' + i + ' and ' + j + ' are different expressions'); }));
  assert.equal(q.items.length, 6);
  /* what a and b are in each item: the item must equal its bucket form for that a, b and no other bucket form */
  const AB = [['x', '5'], ['2', 'x'], ['x', '4'], ['x', '5'], ['3x', '1'], ['5', 'x']], forms = {};
  q.buckets.forEach((b) => { forms[b.id] = b.label.en; });
  const put = (form, a, b) => form.replace(/[ab]/g, (c) => '(' + (c === 'a' ? a : b) + ')');
  same(q.items.map((i) => i.bucket), ['plus', 'minus', 'sum', 'diff', 'plus', 'sum']);
  q.items.forEach((it, i) => {
    assert.equal(it.text.vi, it.text.en);
    ids.forEach((id) => assert.equal(textsEqual(it.text.en, put(forms[id], ...AB[i])), id === it.bucket, it.text.en + ' vs bucket ' + id));
    assert.ok(it.feedback && it.feedback.en && it.feedback.vi, 'item feedback');
    // the closed form named in the feedback is the same expression, in both languages
    ['vi', 'en'].forEach((l) => { const f = it.feedback[l].match(/(?:đây là|this is|tích bằng|product is) ([^.]+)\.$/); assert.ok(f, it.feedback[l]); assert.ok(textsEqual(f[1], it.text.en), it.feedback[l]); });
    // not one of the letter formulas printed in the map or the chains
    assert.ok(!/[ab]/.test(it.text.en), 'the item uses x, not the formula itself');
  });
  ids.forEach((id) => assert.ok(q.items.filter((i) => i.bucket === id).length >= 1, 'bucket ' + id + ' is used'));
});

test('p-swap: b^3 - a^3 is computed for every option; only the marked one is equal', () => {
  const q = practiceOf('p-swap'), ok = correctOption(q);
  assert.equal(q.kind, 'what-if');
  for (const lang of ['vi', 'en']) {
    assert.ok(q.prompt[lang].includes('b³ − a³')); const given = q.prompt[lang].match(/a³ − b³ = \(a − b\)\(a² \+ ab \+ b²\)/);
    assert.ok(given && holds(given[0]), 'the identity given in the question is true');
    same(q.options.map((o) => textsEqual(o.text[lang], 'b³ − a³')), q.options.map((o) => o.correct === true));
  }
  // values quoted in the feedback, at a = 2, b = 1
  const at = (t) => toFn(t)(2, 1, 0);
  same(q.options.map((o) => at(T(o))), [-7, 7, -3, 9]); assert.equal(at(T(ok)), 1 - 8);
  assert.ok(q.options[1].feedback.en.includes('−7') && q.options[1].feedback.en.includes('is 7.')); assert.ok(q.options[2].feedback.en.includes('−3') && q.options[2].feedback.en.includes('−7'));
  assert.ok(textsEqual(T(q.options[3]), 'a³ + b³'), 'the last option is the sum of two cubes');
  assert.ok(textsEqual('b² + ba + a²', 'a² + ab + b²'));
});

test('p-layer: the layer a thick has volume a(a + b)^2 = a(a^2 + 2ab + b^2); kind is connect', () => {
  const q = practiceOf('p-layer'), ok = correctOption(q);
  assert.equal(q.kind, 'connect');
  const layer = toFn('a(a+b)²');
  assert.ok(fnsEqual(toFn(T(ok)), layer));
  q.options.filter((o) => !o.correct).forEach((o) => assert.ok(!fnsEqual(toFn(T(o)), layer), 'distractor differs: ' + T(o)));
  for (const a of A_RANGE) for (const b of A_RANGE) assert.equal(M.cubeParts(a, b).pieces.filter((p) => p.layer === 'top').reduce((t, p) => t + p.vol, 0), a * (a * a + 2 * a * b + b * b));
});

test('p-mixup: x^3 - 8 = (x - 2)(x^2 + 2x + 4), Ha wrote x^2 + 4x + 4', () => {
  const q = practiceOf('p-mixup'), ok = correctOption(q);
  assert.equal(q.kind, 'find-error');
  const claim = q.prompt.en.replace(/^.*writes /, '').replace(/\. What.*$/, '').replace(/ What.*$/, '');
  const [lhs, rhs] = claim.split(' = ');
  assert.equal(lhs, 'x³ − 8'); assert.equal(rhs, '(x − 2)(x² + 4x + 4)');
  assert.ok(!holds(claim), 'Ha is wrong');
  assert.ok(holds('x³-8=(x-2)(x²+2x+4)'));
  const second = (o) => (T(o).match(/second bracket must be (.+)$/) || [])[1];
  assert.equal(second(ok), 'x² + 2x + 4');
  q.options.filter((o) => second(o)).forEach((o) => assert.equal(textsEqual('(x-2)(' + second(o) + ')', lhs), o.correct === true, 'second bracket ' + second(o)));
  const first = q.options.find((o) => /first bracket must be (.+)$/.test(T(o)));
  assert.ok(first && !first.correct);
  same([q.options[3].text.en, q.options[3].text.vi], ['Nothing is wrong', 'Không sai chỗ nào']); // the option gives no reason
  same([0, 1].map((x) => [x ** 3 - 8, (x - 2) * (x + 2) ** 2]), [[-8, -8], [-7, -9]]); // the two trials in its feedback
  assert.ok(!textsEqual('(x+2)(x²+4x+4)', lhs));
  // x^2 + 4x + 4 is (x + 2)^2, which is what Ha mixed up
  assert.ok(textsEqual('x²+4x+4', '(x+2)²'));
});

test('p-21: 21^3 = 9261 = 8000 + 1200 + 60 + 1; each common error is a real slip', () => {
  const q = practiceOf('p-21');
  assert.equal(q.kind, 'compute'); assert.equal(q.type, 'numeric');
  assert.equal(q.answer, 9261); assert.equal(q.answer, 21 ** 3); assert.equal(q.tolerance || 0, 0);
  same(M.mentalCube(21).parts, [8000, 1200, 60, 1]); assert.equal(M.mentalCube(21).total, q.answer);
  const wrong = q.commonErrors.map((e) => e.value);
  assert.ok(!wrong.includes(9261)); assert.equal(new Set(wrong).size, wrong.length);
  same(wrong, [8001, 8461, 9201, 6859]);
  assert.equal(8000 + 1, 8001); assert.equal(8000 + 400 + 60 + 1, 8461); assert.equal(8000 + 1200 + 1, 9201); assert.equal(19 ** 3, 6859);
  q.commonErrors.forEach((e) => assert.ok(e.feedback && e.feedback.en && e.feedback.vi, 'feedback for ' + e.value));
  assert.ok(q.wrongFeedback.en && q.wrongFeedback.vi);
  assert.ok(q.prompt.vi.includes('21 dm') && q.prompt.en.includes('21 dm')); same(q.unit, { vi: 'dm³', en: 'dm³' });
});

test('p-order: the steps for x^3 - 27 in order; the last line is (x - 3)(x^2 + 3x + 9) = x^3 - 27', () => {
  const q = practiceOf('p-order');
  assert.equal(q.type, 'order'); assert.equal(q.items.length, 4);
  assert.ok(holds('27=3³'), 'step 1');
  assert.ok(/a³\s*[-−]\s*b³/.test(T(q.items[1])) && /a = x/.test(T(q.items[1])) && /b = 3/.test(T(q.items[1])), 'step 2 names the form with a = x, b = 3');
  const rule = T(q.items[2]).replace(/^Apply /, '');
  assert.ok(holds('(a-b)(a²+ab+b²)=a³-b³'));
  assert.ok(textsEqual(rule.replace(/ - /g, '-'), '(a-b)(a²+ab+b²)'), 'step 3 states the identity factor form');
  const last = T(q.items[3]).replace(/^Result: /, '');
  assert.ok(textsEqual(last, 'x³-27')); assert.ok(!textsEqual(last, 'x³+27'));
  assert.ok(holds(last + '=x³-27'));
  assert.ok(q.wrongFeedback.en && q.wrongFeedback.vi);
});

test('a-shell: growing a 10 cm cube by 1 cm adds 331 cm^3 = 3a^2b + 3ab^2 + b^3', () => {
  const q = applyOf('a-shell');
  assert.equal(q.type, 'numeric'); assert.equal(q.kind, 'real-world'); assert.ok(q.unit);
  assert.equal(q.answer, 331); assert.equal(q.tolerance || 0, 0);
  assert.equal(q.answer, 11 ** 3 - 10 ** 3);
  const e = M.expand(10, 1, 'plus');
  assert.equal(e.left - 10 ** 3, 331); assert.equal(e.terms[1] + e.terms[2] + e.terms[3], 331);
  assert.equal(P.apply.boxes.filter((b) => b.k !== 'a3').reduce((t, b) => t + vol(b), 0), q.answer, 'the picture agrees');
  const wrong = q.commonErrors.map((x) => x.value);
  same(wrong, [1, 300, 330, 1331]);
  assert.equal(3 * 10 * 10 * 1, 300); assert.equal(331 - 1, 330); assert.equal(11 ** 3, 1331);
  q.commonErrors.forEach((x) => assert.ok(x.feedback.en && x.feedback.vi));
  assert.ok(q.wrongFeedback.en && q.wrongFeedback.vi);
});

test('a-rubik: (4 - 2)(16 + 8 + 4) evaluates to 56 and matches the picture; each distractor evaluates to a distinct wrong value', () => {
  const q = applyOf('a-rubik'), ok = correctOption(q);
  assert.equal(q.kind, 'real-world'); assert.ok(q.figure && q.figure.svg && q.figure.alt);
  const valOf = (o) => toFn(T(o))(0, 0, 0);
  const r = valOf(ok);
  assert.equal(r, 56); assert.equal(r, 4 ** 3 - 2 ** 3);
  assert.equal(P.rubik.boxes.reduce((t, b) => t + vol(b), 0), r, 'the figure leaves 56 cubes');
  q.options.filter((o) => !o.correct).forEach((o) => assert.notEqual(valOf(o), 56));
  assert.equal(new Set(q.options.map(valOf)).size, q.options.length, 'distinct results');
  assert.equal(M.checkDiff(4, 2).right, 56);
});

test('a-clay: 3 cm and 1 cm cubes of clay together are 3^3 + 1^3 = 28 cm^3 = (3 + 1)(9 - 3 + 1)', () => {
  const q = applyOf('a-clay');
  assert.equal(q.type, 'numeric'); assert.equal(q.answer, 28); assert.equal(q.tolerance || 0, 0);
  assert.equal(q.answer, 3 ** 3 + 1 ** 3); assert.equal(q.answer, (3 + 1) * (9 - 3 + 1)); assert.equal(M.checkSum(3, 1).left, 28); assert.equal(M.checkSum(3, 1).right, 28);
  const wrong = q.commonErrors.map((e) => e.value);
  same(wrong, [64, 10, 52]);
  assert.equal(wrong[0], (3 + 1) ** 3); assert.equal(wrong[1], 3 ** 2 + 1 ** 2); assert.equal(wrong[2], 4 * (9 + 3 + 1));
  assert.ok(!wrong.includes(28));
  q.commonErrors.forEach((e) => assert.ok(e.feedback.en && e.feedback.vi));
});

test('every mcq has exactly one correct option and feedback on every wrong one; numeric errors are never the answer', () => {
  const all = [...steps.practice.questions, ...steps.apply.questions, ...blocks.filter((b) => b.type === 'check').map((b) => b.question)];
  const ids = all.map((q) => q.id);
  assert.equal(new Set(ids).size, ids.length, 'unique ids'); assert.ok(ids.length >= 14);
  all.filter((q) => q.type === 'mcq').forEach((q) => {
    correctOption(q);
    assert.ok(q.options.length >= 3 && q.options.length <= 5, q.id + ' option count');
    assert.equal(new Set(q.options.map((o) => o.text.en)).size, q.options.length, q.id + ' distinct options');
    q.options.filter((o) => !o.correct).forEach((o) => assert.ok(o.feedback && o.feedback.en && o.feedback.vi, q.id + ' feedback on a wrong option'));
    assert.ok(q.explain && q.explain.en && q.explain.vi, q.id + ' explain');
  });
  all.filter((q) => q.type === 'numeric').forEach((q) => {
    assert.ok(Number.isFinite(q.answer), q.id);
    q.commonErrors.forEach((e) => assert.notEqual(e.value, q.answer, q.id));
  });
  same(all.filter((q) => q.id.startsWith('c-')).map((q) => q.id), ['c-plus', 'c-minus', 'c-sum']);
  const kinds = { 'p-forget': 'find-error', 'p-minus': 'explain', 'p-sort': 'explain', 'p-swap': 'what-if', 'p-layer': 'connect', 'p-mixup': 'find-error', 'p-21': 'compute', 'p-order': 'explain', 'a-shell': 'real-world', 'a-rubik': 'real-world', 'a-clay': 'real-world' };
  Object.keys(kinds).forEach((id) => assert.equal(all.find((q) => q.id === id).kind, kinds[id], id));
  same(steps.practice.questions.map((q) => q.id), ['p-forget', 'p-minus', 'p-sort', 'p-swap', 'p-layer', 'p-mixup', 'p-21', 'p-order']);
  same(steps.apply.questions.map((q) => q.id), ['a-shell', 'a-rubik', 'a-clay']);
});

/* ================= 6. lesson structure ================= */
test('explore: the four task ids are reported by the widget (ctx.done) and the widget is registered', () => {
  const ex = steps.explore;
  assert.equal(ex.widget, 'm8-cubes/cube-lab'); assert.ok(KL.widgets[ex.widget]); assert.equal(typeof KL.widgets[ex.widget].model.cubeParts, 'function');
  same(ex.tasks.map((t) => t.id), ['plus-split', 'diff-slabs', 'sum-remove', 'mental']);
  ex.tasks.forEach((t) => assert.equal(t.auto, true, t.id));
  const src = fs.readFileSync(path.join(ROOT, 'lessons/m8-cubes/widgets.js'), 'utf8');
  ex.tasks.forEach((t) => assert.ok(src.includes("ctx.done('" + t.id + "')"), 'widgets.js calls ctx.done(' + t.id + ')'));
  const done = [...src.matchAll(/ctx\.done\('([^']+)'\)/g)].map((m) => m[1]);
  same(done.slice().sort(), ex.tasks.map((t) => t.id).sort(), 'no other task ids are reported');
});

test('why: chain order is plus, minus, difference, sum, mental; every picture has an alt text', () => {
  assert.equal(chains.length, 5);
  same(chains.map((c) => c.items.length), [5, 3, 4, 4, 3]);
  chains.forEach((c) => c.items.forEach((it) => { assert.ok(it.svg.startsWith('<svg')); assert.ok(it.alt.vi && it.alt.en); assert.ok(it.text.vi && it.text.en); }));
  assert.ok(steps.hook.figure.alt.en && steps.hook.figure.alt.vi && steps.apply.figure.alt.en && steps.summary.figure.alt.en);
  steps.summary.keyPoints.forEach((k) => { assert.ok(k.svg && k.alt.en && k.alt.vi && k.text.en && k.text.vi); });
  assert.equal(steps.summary.keyPoints.length, 6);
  // each 3D figure of the lesson uses only the pure scene code: boxes are never hand-written
  assert.ok(WITH_BOXES.length >= 18);
});

test('terms: every identity written in a term note is a true identity', () => {
  let n = 0;
  lesson.terms.forEach((t) => {
    const s = t.note && t.note.en;
    if (s && /^[ab0-9²³+\-−·() =]+$/.test(s) && s.includes('=') && /[ab]/.test(s)) { assert.ok(holds(s), s); n++; }
  });
  assert.equal(n, 4, 'four identities in the glossary');
  ['(a + b)³ = a³ + 3a²b + 3ab² + b³', '(a - b)³ = a³ - 3a²b + 3ab² - b³', 'a³ + b³ = (a + b)(a² - ab + b²)', 'a³ - b³ = (a - b)(a² + ab + b²)'].forEach((s) => {
    assert.ok(lesson.terms.some((t) => t.note && t.note.en === s.replace(/-/g, '−')), 'glossary has ' + s);
  });
});

test('summary.links point at m8-identities (and m8-polynomials) and the manifest lists m8-identities as a prerequisite', () => {
  const links = steps.summary.links;
  assert.ok(Array.isArray(links) && links.length >= 1);
  assert.ok(links.some((l) => l.lesson === 'm8-identities'), 'links m8-identities');
  links.forEach((l) => { assert.ok(KL.nodes[l.lesson] || KL.nodeOrder.includes(l.lesson), 'link target exists: ' + l.lesson); assert.ok(l.note.vi && l.note.en); });
  const node = KL.nodes && KL.nodes['m8-cubes'];
  assert.ok(node, 'm8-cubes is in the manifest');
  assert.ok((node.prerequisites || []).includes('m8-identities'));
  assert.equal(lesson.id, 'm8-cubes'); assert.equal(lesson.version, 5);
});

test('review cards and videos: unique ids, both languages present', () => {
  const cards = steps.review.cards;
  assert.ok(cards.length >= 6);
  assert.equal(new Set(cards.map((c) => c.id)).size, cards.length);
  cards.forEach((c) => { ['front', 'back'].forEach((k) => assert.ok(c[k].vi && c[k].en, c.id + ' ' + k)); });
  assert.ok(lesson.videos.length >= 2);
  lesson.videos.forEach((v) => { assert.ok(v.title.vi && v.title.en); });
  // the English review card for the 11^3 / 9^3 mental maths states the model's numbers
  const mc = cards.find((c) => c.id === 'mental-cube').back.en;
  assert.ok(mc.includes('1 331') && mc.includes('729')); assert.equal(M.mentalCube(11).total, 1331); assert.equal(M.mentalCube(9).total, 729);
});

test('the sign labels sit beside their matching power rows', () => {
  const item = blocks.flatMap(b => b.items || []).find(card => card.alt.vi.includes('(−b)¹ = −b'));
  const labels = [...item.svg.matchAll(/<text\b([^>]+)>(.*?)<\/text>/g)].filter(m => !m[1].includes('class="en"'));
  const row = match => Number(match[1].match(/ y="(\d+)"/)[1]);
  const signs = labels.filter(m => /mũ (?:lẻ|chẵn)/.test(m[2]));
  const powers = labels.filter(m => /\(−b\)[¹²³]/.test(m[2]));
  assert.equal(signs.length, 3);
  assert.equal(powers.length, 3);
  signs.forEach((m, i) => {
    assert.ok(Math.abs(row(m) - row(powers[i])) <= 2);
    assert.ok(m[2].endsWith(i === 1 ? '+' : '−'));
  });
});

/* ================= 7. The widget played for real, and rule 91 ================= */
/** Mọi chuỗi vi / en và chữ trong hình của một đối tượng. */
const unesc = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
function allStrings(o, out) {
  out = out || [];
  if (typeof o === 'string') { if (o.indexOf('<svg') === 0) [...o.matchAll(/<text[^>]*>([\s\S]*?)<\/text>/g)].forEach((m) => out.push(unesc(m[1].replace(/<[^>]+>/g, '')))); else out.push(o); }
  else if (o && typeof o === 'object') Object.keys(o).forEach((k) => { if (['id', 'url', 'type', 'kind', 'source'].indexOf(k) < 0) allStrings(o[k], out); });
  return out;
}

/* ---------- DOM tối thiểu để bấm thí nghiệm thật trong Node ---------- */
function openWidget(id, file) {
  function node(tag) {
    return { tag, attrs: {}, kids: [], on: {}, style: {}, disabled: false, value: '',
      get firstChild() { return this.kids[0] || null; },
      set textContent(v) { this.kids = [{ txt: String(v) }]; },
      get textContent() { return this.kids.map((k) => (k.txt !== undefined ? k.txt : k.textContent)).join(''); },
      set className(v) { this.attrs.class = v; }, get className() { return this.attrs.class || ''; },
      setAttribute(k, v) { this.attrs[k] = String(v); }, getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; },
      removeAttribute(k) { delete this.attrs[k]; },
      appendChild(c) { this.kids.push(c); return c; }, insertBefore(c, b) { this.kids.splice(Math.max(0, this.kids.indexOf(b)), 0, c); return c; },
      removeChild(c) { this.kids.splice(this.kids.indexOf(c), 1); return c; },
      addEventListener(e, f) { (this.on[e] = this.on[e] || []).push(f); },
      querySelector() { return null; },
      fire(e) { (this.on[e] || []).slice().forEach((f) => f({ target: this, currentTarget: this, preventDefault() {}, key: '' })); } };
  }
  const doc = { createElement: node, createElementNS: (ns, t) => node(t), createTextNode: (s) => ({ txt: String(s) }), getElementById: () => null };
  const ctx = { document: doc, console }; ctx.window = ctx; ctx.globalThis = ctx;
  const reg = {}, bi = (b, tag, cls) => {
    const n = node(tag || 'span'); n.className = ('bi ' + (cls || '')).trim();
    if (typeof b === 'string') b = { vi: b, en: b };
    [['vi', b.vi], ['en', b.en]].forEach(([k, s]) => { const x = node('span'); x.className = k; x.textContent = s; n.appendChild(x); });
    n.isBi = b; return n;
  };
  const flat = (el, c) => { if (Array.isArray(c)) c.forEach((x) => flat(el, x)); else if (c != null && c !== false) el.appendChild(typeof c === 'object' ? c : { txt: String(c) }); };
  ctx.KL = { registerWidget: (k, f) => { reg[k] = f; }, widgets: reg, i18n: { plain: (b) => (typeof b === 'string' ? b : b.vi), strip: (s) => String(s || '') },
    ui: { bi, addStyle() {}, clear(n) { n.kids = []; return n; }, h(spec, a, kids) {
      const p = spec.split('.'), n = node(p[0] || 'div'); if (p.length > 1) n.className = p.slice(1).join(' ');
      Object.keys(a || {}).forEach((k) => { const v = a[k]; if (v == null || v === false) return; if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), v); else if (k === 'text') n.textContent = v; else n.setAttribute(k, v === true ? '' : v); });
      flat(n, kids); return n;
    } } };
  const vm = require('node:vm'); vm.createContext(ctx);
  ['js/svg.js', file].forEach((f) => vm.runInContext(fs.readFileSync(path.join(__dirname, '..', f), 'utf8'), ctx));
  const host = node('div'), done = [];
  reg[id](host, { done: (t) => done.push(t) });
  const all = (f, n, out) => { out = out || []; n = n || host; if (n.tag && f(n)) out.push(n); (n.kids || []).forEach((k) => all(f, k, out)); return out; };
  const label = (n) => { const b = all((x) => x.isBi, n)[0]; return b ? b.isBi : { vi: n.textContent, en: n.textContent }; };
  const ser = (n) => (n.txt !== undefined ? n.txt.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    : '<' + n.tag + Object.keys(n.attrs).map((k) => ' ' + k + '="' + n.attrs[k] + '"').join('') + '>' + n.kids.map(ser).join('') + '</' + n.tag + '>');
  const w = { host, done, all, label, buttons: () => all((n) => n.tag === 'button'),
    button(s, lang) { return w.buttons().find((b) => label(b)[lang || 'vi'] === s); },
    click(s, lang) { const b = w.button(s, lang); assert.ok(b, 'không có nút "' + s + '", chỉ có: ' + w.buttons().map((x) => label(x)[lang || 'vi']).join(' | ')); assert.ok(!b.disabled, 'nút bị khoá: ' + s); b.fire('click'); },
    svgs: () => all((n) => n.tag === 'svg').map(ser), words: () => all((n) => n.isBi).map((n) => n.isBi) };
  return w;
}

/* ---------- Luật 91: đo MỌI hình của bài và các trạng thái chính của thí nghiệm. Khung rộng ≤ 400; chữ VI ≥ 21, EN và chữ chung ≥ 18;
 * bề rộng chữ ước lượng 0,55 × cỡ × số kí tự; chừa 2 px ở cả bốn mép; cộng dồn <g transform>; chữ giống nhau ở hai tiếng không mang lớp vi / en
 * (nếu không thì mất ở chế độ chỉ tiếng Anh); hai nhãn không đè nhau ở cả ba chế độ; không nét vẽ hay khung nào chạy qua chữ. ---------- */
const VN91 = /[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i;
const mul91 = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
function path91(d) {   // M L H V Z, tuyệt đối và tương đối, mỗi 2 px một điểm
  const out = [], tk = d.match(/[a-zA-Z]|-?\d*\.?\d+/g) || []; let i = 0, c = '', x = 0, y = 0, sx = 0, sy = 0, sub = [];
  const n = () => { const v = +tk[i++]; assert.ok(Number.isFinite(v), 'số trong path ' + d); return v; };
  const to = (a, b) => { const k = Math.max(2, Math.ceil(Math.hypot(a - x, b - y) / 2)), p = x, q = y; for (let j = 1; j <= k; j++) sub.push([p + (a - p) * j / k, q + (b - q) * j / k]); x = a; y = b; };
  while (i < tk.length) {
    if (/[a-zA-Z]/.test(tk[i])) c = tk[i++];
    const rel = c === c.toLowerCase(), ox = rel ? x : 0, oy = rel ? y : 0, C = c.toUpperCase();
    if (C === 'M') { if (sub.length > 1) out.push(sub); x = ox + n(); y = oy + n(); sx = x; sy = y; sub = [[x, y]]; c = rel ? 'l' : 'L'; }
    else if (C === 'L') { const a = ox + n(), b = oy + n(); to(a, b); } else if (C === 'H') to(ox + n(), y); else if (C === 'V') to(x, oy + n()); else if (C === 'Z') to(sx, sy);
    else assert.fail('lệnh path ' + c + ' trong ' + d);
  }
  if (sub.length > 1) out.push(sub);
  return out;
}
const inside91 = (p, poly) => { let on = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const a = poly[i], b = poly[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) on = !on; } return on; };
function checkRule91Svg(svg) {
  const errs = [], vb = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(svg);
  if (!vb) return ['thiếu viewBox'];
  const W = +vb[1], H = +vb[2], texts = [], shapes = [], stack = [{ m: [1, 0, 0, 1, 0, 0], bi: 0 }];
  if (W > 400) errs.push('viewBox rộng ' + W + ' > 400');
  const attr = (a, k) => { const x = new RegExp('(?:^|\\s)' + k + '="([^"]*)"').exec(a); return x ? x[1] : null; };
  const num = (a, k, d) => { const v = parseFloat(attr(a, k)); return Number.isNaN(v) ? (d || 0) : v; };
  const shift = (m, a) => {
    for (const t of (attr(a, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
      const v = t[2].trim().split(/[\s,]+/).map(Number);
      if (t[1] === 'translate') m = mul91(m, [1, 0, 0, 1, v[0], v[1] || 0]);
      else if (t[1] === 'scale') m = mul91(m, [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0]);
      else errs.push('transform chưa đo: ' + t[0]);
    }
    return m;
  };
  let biId = 0, order = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<text\b([^>]*)>([\s\S]*?)<\/text>|<(rect|circle|ellipse|line|path|polygon|polyline)\b([^>]*?)\/?>/g)) {
    const top = stack[stack.length - 1]; order++;
    if (tok[0] === '</g>') { if (stack.length < 2) errs.push('thừa </g>'); else stack.pop(); continue; }
    if (tok[1] !== undefined) { stack.push({ m: shift(top.m, tok[1]), bi: /class="bi-svg/.test(tok[1]) ? ++biId : top.bi }); continue; }
    if (tok[4] !== undefined) {
      if (/stroke-opacity="0\.55"/.test(tok[5])) continue;   // lưới khối đơn vị: nét mảnh mờ, chữ có viền trắng nên vẫn đọc rõ
      if (/class="strike"/.test(tok[5])) continue;   // nét gạch bỏ cố ý (hai hạng tử triệt tiêu)
      const a = tok[5], m = shift(top.m, a), k = tok[4]; let subs;
      if (k === 'rect') { const x = num(a, 'x'), y = num(a, 'y'), w = num(a, 'width'), h = num(a, 'height'); if (w >= W - 1 && h >= H - 1) continue; subs = path91('M' + x + ',' + y + ' L' + (x + w) + ',' + y + ' L' + (x + w) + ',' + (y + h) + ' L' + x + ',' + (y + h) + ' Z'); }
      else if (k === 'line') subs = path91('M' + num(a, 'x1') + ',' + num(a, 'y1') + ' L' + num(a, 'x2') + ',' + num(a, 'y2'));
      else if (k === 'path') subs = path91(attr(a, 'd'));
      else if (k === 'polygon' || k === 'polyline') subs = path91('M' + attr(a, 'points').trim() + (k === 'polygon' ? ' Z' : ''));
      else { const rx = num(a, 'rx', num(a, 'r')), ry = num(a, 'ry', num(a, 'r')); subs = [Array.from({ length: 73 }, (_, i) => [num(a, 'cx') + rx * Math.cos(i * Math.PI / 36), num(a, 'cy') + ry * Math.sin(i * Math.PI / 36)])]; }
      subs = subs.map((s) => s.map((p) => [m[0] * p[0] + m[2] * p[1] + m[4], m[1] * p[0] + m[3] * p[1] + m[5]]));
      if (subs.some((s) => s.some((p) => p[0] < -1 || p[0] > W + 1 || p[1] < -1 || p[1] > H + 1))) errs.push('hình vẽ ra ngoài khung: ' + k);
      const fill = attr(a, 'fill') || (k === 'line' ? 'none' : '#000000');
      shapes.push({ order, subs, solid: fill !== 'none' && num(a, 'opacity', 1) === 1 && num(a, 'fill-opacity', 1) === 1 });
      continue;
    }
    const a = tok[2], m = shift(top.m, a), txt = unesc(tok[3].replace(/<[^>]+>/g, '')).trim(); if (!txt) continue;
    if (/<tspan[^>]*\s(x|y|dx|dy|font-size)=/.test(tok[3])) errs.push('tspan chưa đo: ' + txt);   // tspan chỉ đổi màu thì chữ vẫn liền một dòng
    const cls = (attr(a, 'class') || '').split(' '), fs91 = m[0] * num(a, 'font-size'), w = txt.length * 0.55 * fs91, x = m[4] + m[0] * num(a, 'x'), y = m[5] + m[3] * num(a, 'y');
    const an = attr(a, 'text-anchor') || 'start', l = an === 'middle' ? x - w / 2 : an === 'end' ? x - w : x;
    texts.push({ order, txt, y, fs: fs91, l, r: l + w, t: y - 0.76 * fs91, b: y + 0.2 * fs91, vi: cls.includes('vi'), en: cls.includes('en'), bi: top.bi });
  }
  if (stack.length !== 1) errs.push('thiếu </g>');
  for (let id = 1; id <= biId; id++) {
    const all = texts.filter((t) => t.bi === id), v = all.filter((t) => t.vi).pop(), e = all.find((t) => t.en);
    if (!!v !== !!e) errs.push('nhãn thiếu bản kia: ' + all.map((t) => t.txt).join());
    if (v && e) { if (v.txt === e.txt) errs.push('nhãn song ngữ trùng VI=EN: ' + v.txt); if (e.y - v.y < 1.15 * v.fs - 0.5) errs.push('giãn dòng VI-EN hẹp: ' + v.txt); }
  }
  texts.forEach((t) => {
    if (t.fs < (t.vi ? 21 : 18) - 1e-6) errs.push('cỡ chữ ' + t.fs + (t.vi ? ' (VI): ' : t.en ? ' (EN): ' : ' (chung): ') + t.txt);
    if ((t.vi || t.en) && !t.bi) errs.push('lớp vi/en ngoài nhóm song ngữ, mất ở một chế độ: ' + t.txt);
    if (!t.vi && !t.en && (VN91.test(t.txt) || /[a-z]{3}/i.test(t.txt))) errs.push('chữ một thứ tiếng: ' + t.txt);
    if (t.en && VN91.test(t.txt)) errs.push('tiếng Việt trong dòng EN: ' + t.txt);
    if (t.l < 2 || t.r > W - 2) errs.push('tràn mép trái/phải [' + t.l.toFixed(0) + ', ' + t.r.toFixed(0) + ']: ' + t.txt);
    if (t.t < 2) errs.push('tràn mép trên: ' + t.txt);
    if (t.b > H - 2) errs.push('tràn mép dưới: ' + t.txt);
    const hit = shapes.some((s) => s.subs.some((sub) => sub.some((p) => p[0] > t.l + 1 && p[0] < t.r - 1 && p[1] > t.y - 0.7 * t.fs && p[1] < t.y &&
      !shapes.some((c) => c.order > s.order && c.order < t.order && c.solid && c.subs.some((q) => inside91(p, q))))));
    if (hit) errs.push('nét vẽ chạy qua chữ: ' + t.txt);
  });
  [['vi', (t) => !t.en], ['en', (t) => !t.vi], ['vi+en', () => true]].forEach(([mode, f]) => {
    const on = texts.filter(f);
    on.forEach((p, i) => on.slice(i + 1).forEach((q) => { if (!(p.r <= q.l + 1 || q.r <= p.l + 1 || p.b <= q.t + 1 || q.b <= p.t + 1)) errs.push('đè chữ (' + mode + '): "' + p.txt + '" và "' + q.txt + '"'); }));
  });
  return errs;
}
function rule91Negatives() {   // mỗi loại lỗi ít nhất một hình hỏng, kèm hình đúng để chắc bộ kiểm không báo bừa
  const svg = (s, w) => '<svg viewBox="0 0 ' + (w || 400) + ' 120">' + s + '</svg>';
  const tx = (x, y, s, size, extra) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (size || 20) + '"' + (extra || '') + '>' + s + '</text>';
  const pair = (vs, es, ey, v, e, x) => '<g class="bi-svg">' + tx(x || 100, 40, v || 'phần bìa', vs, ' class="vi"') + tx(x || 100, ey, e || 'the card', es, ' class="en"') + '</g>';
  const good = (s) => assert.deepEqual(checkRule91Svg(svg(s)), []);
  good('<rect x="100" y="12" width="200" height="90" fill="#fff"/><g transform="translate(100 10)">' + pair(21, 18, 65) + '</g>');
  good('<line x1="10" y1="80" x2="390" y2="80"/>' + tx(200, 56, 'x² + 1'));
  const bad = (s, re, w) => { const e = checkRule91Svg(svg(s, w)); assert.ok(e.some((x) => re.test(x)), 'bộ kiểm bỏ lọt ' + re + ': ' + e.join(' | ')); };
  bad(tx(200, 56, 'x'), /viewBox rộng/, 460);
  bad(pair(20, 18, 65), /cỡ chữ 20 \(VI\)/); bad(pair(21, 17, 65), /cỡ chữ 17 \(EN\)/); bad(tx(200, 56, 'x²', 17), /cỡ chữ 17 \(chung\)/);
  bad(tx(392, 56, '1234'), /mép trái\/phải/); bad(tx(8, 56, '1234'), /mép trái\/phải/); bad(tx(200, 14, '1234'), /mép trên/); bad(tx(200, 118, '1234'), /mép dưới/);
  bad('<g transform="translate(180 0)"><g transform="translate(205 0)">' + tx(0, 56, '1234') + '</g></g>', /mép trái\/phải/);
  bad('<g transform="translate(0,-40)">' + tx(200, 50, '1234') + '</g>', /mép trên/); bad('<g transform="scale(0.8)">' + tx(200, 56, '1234') + '</g>', /cỡ chữ 16/);
  bad(tx(200, 56, '1234') + tx(215, 62, '5678'), /đè chữ \(vi\)/);
  bad(pair(21, 18, 65) + pair(21, 18, 65, 'x', 'the other card', 190), /đè chữ \(en\)/);
  bad(pair(21, 18, 65, 'x²', 'x²'), /trùng VI=EN/); bad(pair(21, 18, 60), /giãn dòng/);
  bad(tx(200, 56, 'x²', 21, ' class="vi"'), /mất ở một chế độ/); bad('<g class="bi-svg">' + tx(200, 56, 'x²', 21, ' class="vi"') + '</g>', /thiếu bản kia/);
  bad(tx(200, 56, 'còn lại'), /một thứ tiếng/);
  bad('<rect x="180" y="20" width="60" height="60" fill="none"/>' + tx(180, 56, '1234'), /nét vẽ chạy qua/);
  bad('<line x1="10" y1="50" x2="390" y2="50"/>' + tx(200, 56, '1234'), /nét vẽ chạy qua/); bad('<polygon points="150,20 250,50 150,90" fill="#fff"/>' + tx(240, 56, '1234'), /nét vẽ chạy qua/);
  bad('<text x="390" y="56" font-size="20"><tspan fill="#000">12</tspan><tspan fill="#111">34</tspan></text>', /mép trái\/phải/); bad('<text x="200" y="56" font-size="20"><tspan dy="9">12</tspan></text>', /tspan chưa đo/);
  bad('<rect x="360" y="20" width="60" height="60"/>', /ra ngoài khung/);
}

/** Mọi trạng thái có hình của ba tab, với một số cặp a, b: [[nơi, svg đầy đủ]]. innerHTML của <g> được ghép lại vì DOM thử không phân tích HTML. */
function pickValue(w, role, v) {
  const g = w.all((n) => n.getAttribute('data-role') === role)[0], b = w.all((n) => n.tag === 'button', g).find((x) => x.getAttribute('data-value') === String(v));
  assert.ok(b, 'không có nút ' + role + ' = ' + v); assert.ok(b.getAttribute('disabled') === null, 'nút bị khoá: ' + role + ' = ' + v); b.fire('click');
}
function drawing(w) {
  const s = w.all((n) => n.tag === 'svg')[0], g = s.kids.find((k) => k.tag === 'g'), out = w.svgs()[0];
  assert.ok(out.includes('<g></g>'), 'lớp vẽ'); return out.replace('<g></g>', '<g>' + (g.innerHTML || '') + '</g>');
}
function widgetStates(pairs) {
  const out = [];
  [['(a + b)³', 2], ['a³ − b³', 3], ['a³ + b³', 2]].forEach(([tab, n]) => {
    for (const a of M.VALUES) for (const b of M.VALUES) {
      if (tab === 'a³ − b³' && b >= a) continue;
      if (pairs && !pairs.includes(a + ',' + b)) continue;
      const w = openWidget('m8-cubes/cube-lab', 'lessons/m8-cubes/widgets.js');
      w.click(tab); pickValue(w, 'a', a); pickValue(w, 'b', b);
      for (let i = 0; i < n; i++) { if (i) w.all((x) => x.getAttribute('data-role') === 'split')[0].fire('click'); out.push([tab + ' a=' + a + ' b=' + b + ' bước ' + i, drawing(w), w.words()]); }
    }
  });
  return out;
}

const splitOf = (w) => w.all((n) => n.getAttribute('data-role') === 'split')[0];
/** Bước làm lấy từ chính lời nhiệm vụ: tên mục và phép tính phải có trong lời, rồi bấm đúng nút mang tên đó. */
function playTask(id, lang) {
  const text = steps.explore.tasks.find((t) => t.id === id).text[lang], w = openWidget('m8-cubes/cube-lab', 'lessons/m8-cubes/widgets.js');
  assert.deepEqual(w.done, [], 'vừa mở thì chưa có nhiệm vụ nào xong');
  const tab = { 'plus-split': '(a + b)³', 'diff-slabs': 'a³ − b³', 'sum-remove': 'a³ + b³', mental: lang === 'vi' ? 'Tính nhẩm' : 'Mental maths' }[id];
  assert.ok(text.includes(tab), id + ': lời nêu tên mục ' + tab); w.click(tab, lang); assert.deepEqual(w.done, [], id + ': mới mở mục thì chưa xong');
  return { w, text };
}
test('explore: following the words of each task, in both languages, finishes exactly that task once; stopping early does not', () => {
  for (const lang of ['vi', 'en']) {
    let { w, text } = playTask('plus-split', lang);
    const split = lang === 'vi' ? 'Tách' : 'Split';
    assert.ok(text.includes(split) && text.includes('2'));
    w.click(split, lang); w.click(lang === 'vi' ? 'Ghép lại' : 'Put it back', lang); w.click(split, lang); assert.deepEqual(w.done, [], 'cùng một cặp a, b thì chưa đủ');
    pickValue(w, 'a', 3); assert.deepEqual(w.done, []); w.click(split, lang); assert.deepEqual(w.done, ['plus-split']);
    pickValue(w, 'b', 2); w.click(split, lang); assert.deepEqual(w.done, ['plus-split'], 'không báo hai lần');

    ({ w, text } = playTask('diff-slabs', lang));
    w.click(split, lang); assert.deepEqual(w.done, [], 'mới tách thì chưa nằm'); w.click(lang === 'vi' ? 'Đặt nằm' : 'Lay them flat', lang); assert.deepEqual(w.done, ['diff-slabs']);

    ({ w, text } = playTask('sum-remove', lang));
    assert.ok(text.includes('6')); w.click(lang === 'vi' ? 'Bỏ 6 khối giữa' : 'Take out the 6 middle blocks', lang); assert.deepEqual(w.done, ['sum-remove']);

    ({ w, text } = playTask('mental', lang));
    const ns = [...text.matchAll(/(\d+)³/g)].map((m) => m[1] + '³'); same(ns, ['11³', '9³']);
    w.click(ns[0], lang); assert.deepEqual(w.done, []); w.click(ns[1], lang); assert.deepEqual(w.done, ['mental']);
  }
  // hai số đều cộng (11 và 31) thì chưa thấy dấu trừ, nhiệm vụ chưa xong
  const { w } = playTask('mental', 'vi'); w.click('31³'); assert.deepEqual(w.done, []); w.click('19³'); assert.deepEqual(w.done, ['mental']);
});

test('widget: every name printed on a block sits inside the top face of a block of that kind, and nothing hangs over it', () => {
  const NAME = { a3: 'a³', a2b: 'a²b', ab2: 'ab²', b3: 'b³', 'slab-a2': 'a²', 'slab-ab': 'ab', 'slab-b2': 'b²' };
  let n = 0;
  widgetStates().forEach(([where, svg]) => {
    const boxes = parseFig(svg).boxes;
    [...svg.matchAll(/<text x="([-\d.]+)" y="([-\d.]+)"[^>]*font-size="(\d+)"[^>]*>([^<]*)</g)].forEach((m) => {
      const p = [Number(m[1]), Number(m[2]) - Number(m[3]) * 0.35];
      const on = boxes.filter((b) => b.polys.some((q) => inside91(p, q))).pop();   // the block drawn last at this point is the one seen
      assert.ok(on && inside91(p, on.polys[0]), where + ': ' + m[4] + ' trên một mặt trên'); assert.equal(NAME[on.k], m[4], where + ': tên khối'); n++;
    });
  });
  assert.ok(n >= 60, 'đã kiểm ' + n + ' nhãn');
  // trạng thái cuối của a³ − b³ luôn đủ ba tên
  widgetStates().filter(([w]) => /^a³ − b³.*bước 2/.test(w)).forEach(([w, svg]) => same([...svg.matchAll(/>(a²|ab|b²)<\/text>/g)].map((m) => m[1]).sort(), ['a²', 'ab', 'b²'].sort(), w));
});

test('questions: the answers of p-forget, p-swap, p-sort and p-21 are not printed anywhere before the practice step, nor in the widget', () => {
  const before = allStrings([steps.hook, steps.explore, steps.why, steps.summary, lesson.terms, lesson.summary]);
  const w = openWidget('m8-cubes/cube-lab', 'lessons/m8-cubes/widgets.js');
  w.click('Tính nhẩm'); M.MENTAL.forEach((n) => { w.click(n + '³'); w.words().forEach((b) => before.push(b.vi, b.en)); });
  widgetStates().forEach(([, svg, words]) => { words.forEach((b) => before.push(b.vi, b.en)); allStrings(svg, before); });
  const sq = (s) => s.replace(/[\s\u00a0]/g, '');
  const all = before.map(sq);
  assert.ok(all.some((s) => s.includes(sq('x³ + 3x² + 3x + 1'))), 'bộ đọc thấy được chữ của bài');
  const secret = ['(x + 3)³', '27x', '(b − a)', 'b³ − a³', '9 261', '9261', '21³', '6x² + 12x'].concat(practiceOf('p-sort').items.map((i) => i.text.en));
  secret.forEach((x) => { const hit = all.find((s) => s.includes(sq(x)) && !(x === '6x² + 12x' && s.includes('−6x²+12x'))); assert.equal(hit, undefined, x + ' đã có ở: ' + hit); });
});

test('hook picture: the 2 stands between the lower edge of the blue block and the dashed line of the big cube', () => {
  const svg = FIG.hook, m = svg.match(/<text x="([-\d.]+)" y="([-\d.]+)"[^>]*font-size="(\d+)"[^>]*>2<\/text>/), b = P.hook.boxes[0], u = uOf('hook');
  assert.ok(m); const p = [Number(m[1]), Number(m[2]) - 0.35 * Number(m[3])], left = b.polys[2], A = left[0], B = left[1];
  const d = ((B[0] - A[0]) * (p[1] - A[1]) - (B[1] - A[1]) * (p[0] - A[0])) / Math.hypot(B[0] - A[0], B[1] - A[1]);   // distance below the bottom-left edge
  const gap = u * Math.cos(Math.PI / 6);   // the dashed edge is one unit further
  near(d, gap / 2, 1.5, 'halfway between the block and the dashed line');
});

test('Rule 91 SVG: every picture of the lesson and every widget state', () => {
  const svgs = [];
  (function walk(o, p) {
    if (typeof o === 'string') { if (o.startsWith('<svg')) svgs.push([p, o]); return; }
    if (o && typeof o === 'object') Object.keys(o).forEach((k) => walk(o[k], p + '.' + k));
  })(steps, 'steps');
  assert.equal(svgs.length, 1 + 19 + 1 + 6 + 1 + 2, 'hook, 19 chain pictures, map, 6 key points, apply, p-layer and a-rubik');
  const st = widgetStates(); assert.equal(st.length, 16 * 2 + 6 * 3 + 16 * 2);
  const errs = []; svgs.concat(st).forEach(([where, svg]) => checkRule91Svg(svg).forEach((e) => errs.push(where + ': ' + e)));
  assert.deepEqual(errs, [], errs.join('\n'));
});

test('Rule 91 SVG validator catches each kind of defect', rule91Negatives);
