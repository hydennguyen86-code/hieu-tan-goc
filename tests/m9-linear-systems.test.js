/* m9-linear-systems: pure model, answers worked out again, figures read back from the SVG, and the four guessing games with real button presses.
 * Expected values come from an exact-fraction Cramer's rule written here, not from the lesson's code. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'm9-linear-systems';
const H = require('./lesson-rules')(ID);

const lesson = H.readLesson(), S = lesson.steps, Q = H.questions(lesson);
const m = load({ lessons: [ID] }).KL.widgets[ID + '/line-lab'].model;
const MINUS = '−';
const PLACES = { 'c-count': 0, 'c-add': 0, 'p-bracket': 0, 'p-pair': 0, 'p-change-c': 0, 'p-read': 0, 'p-cancel': 0, 'a-rabbits': 0, 'm9-ls-apply-two-clubs': 0 };
const same = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);
const num = (v) => parseFloat(v);
const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, (msg || '') + ' expected ' + b + ' got ' + a);
const attrsOf = (s) => { const a = {}; for (const x of s.matchAll(/([\w:-]+)="([^"]*)"/g)) a[x[1]] = x[2]; return a; };

/* ---- small exact-fraction toolbox (BigInt), independent of the widget code ---- */
const bgcd = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) { [a, b] = [b, a % b]; } return a; };
function fr(n, d) { n = BigInt(n); d = BigInt(d); if (d < 0n) { n = -n; d = -d; } const g = bgcd(n, d) || 1n; return { n: Number(n / g), d: Number(d / g) }; }
/** Cramer's rule with exact fractions */
function cramer(a1, b1, c1, a2, b2, c2) {
  const D = a1 * b2 - a2 * b1, Dx = c1 * b2 - c2 * b1, Dy = a1 * c2 - a2 * c1;
  if (D !== 0) return { kind: 'one', x: fr(Dx, D), y: fr(Dy, D) };
  return Dx === 0 && Dy === 0 ? { kind: 'many' } : { kind: 'none' };
}
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const ri = (r, lo, hi) => lo + Math.floor(r() * (hi - lo + 1));
const eq = (a, b, c) => ({ a, b, c });

const ratio = (f) => f.n / f.d;

/* ================= 1. the pure model ================= */
test('solve: the five worked systems of the lesson, exactly', () => {
  const cases = [
    [[1, 1, 4, 1, -1, 2], [3, 1]],        // x + y = 4, x - y = 2: add: 2x = 6
    [[1, 1, 36, 2, 4, 100], [22, 14]],    // hens and dogs: 2y = 100 - 72 = 28
    [[2, 3, 13, 1, 2, 8], [2, 3]],        // 4 + 9 = 13, 2 + 6 = 8
    [[3, 2, 12, 1, -2, 4], [4, 0]],       // 12 + 0 = 12, 4 - 0 = 4
    [[2, 3, 7, 3, -2, 4], [2, 1]]         // 4 + 3 = 7, 6 - 2 = 4
  ];
  for (const [args, [x, y]] of cases) {
    const r = m.solve(...args);
    assert.equal(r.kind, 'one', args.join());
    same(r.x, { n: x, d: 1 }, 'x of ' + args.join());
    same(r.y, { n: y, d: 1 }, 'y of ' + args.join());
  }
});

test('solve: a fractional answer is a reduced fraction with a positive denominator', () => {
  // 2x + y = 1, x - y = 1: adding gives 3x = 2, x = 2/3, y = 2/3 - 1 = -1/3
  const r = m.solve(2, 1, 1, 1, -1, 1);
  assert.equal(r.kind, 'one');
  same(r.x, { n: 2, d: 3 });
  same(r.y, { n: -1, d: 3 });
  // x + 2y = 1, 2x - y = 3: x = 7/5, y = -1/5 (7/5 + 2(-1/5) = 1, 14/5 + 1/5 = 3)
  const s = m.solve(1, 2, 1, 2, -1, 3);
  same(s.x, { n: 7, d: 5 }); same(s.y, { n: -1, d: 5 });
  // 2x + 4y = 6, 4x - 2y = 2 has x = 1, y = 1 (a whole answer written as n/1, never 2/2)
  const t = m.solve(2, 4, 6, 4, -2, 2);
  same(t.x, { n: 1, d: 1 }); same(t.y, { n: 1, d: 1 });
  // negative determinant: the minus sign ends up in the numerator
  const u = m.solve(1, 1, 0, 1, -2, 3);   // x = 1, y = -1
  same(u.x, { n: 1, d: 1 }); same(u.y, { n: -1, d: 1 });
  // never -0
  const z = m.solve(1, 1, 4, 1, -1, 4);   // x = 4, y = 0
  assert.ok(Object.is(z.y.n, 0), 'y.n is +0');
});

test('solve: whole-line equations (x = c, y = c) and the examples used in the lesson', () => {
  const v = m.solve(1, 0, 1, 0, 1, 3);          // x = 1 and y = 3
  same(v.x, { n: 1, d: 1 }); same(v.y, { n: 3, d: 1 });
  // y = 2x, x + y = 9 -> (3; 6)
  const a = m.solve(-2, 1, 0, 1, 1, 9); same([a.x, a.y], [{ n: 3, d: 1 }, { n: 6, d: 1 }]);
  // x - y = 1, 2x + 3y = 12 -> (3; 2)
  const b = m.solve(1, -1, 1, 2, 3, 12); same([b.x, b.y], [{ n: 3, d: 1 }, { n: 2, d: 1 }]);
  // 2x + y = 5, x - y = 1 -> (2; 1)
  const c = m.solve(2, 1, 5, 1, -1, 1); same([c.x, c.y], [{ n: 2, d: 1 }, { n: 1, d: 1 }]);
  // x + 2y = 7, 3x - 2y = 5 -> (3; 2)
  const d = m.solve(1, 2, 7, 3, -2, 5); same([d.x, d.y], [{ n: 3, d: 1 }, { n: 2, d: 1 }]);
  // tickets: x + y = 9, 60x + 40y = 440 -> (4; 5)
  const e = m.solve(1, 1, 9, 60, 40, 440); same([e.x, e.y], [{ n: 4, d: 1 }, { n: 5, d: 1 }]);
  // rabbits: x + y = 20, 2x + 4y = 56 -> (12; 8)
  const f = m.solve(1, 1, 20, 2, 4, 56); same([f.x, f.y], [{ n: 12, d: 1 }, { n: 8, d: 1 }]);
  // shop: 2x + 3y = 34, x + y = 14 -> (8; 6)
  const g = m.solve(2, 3, 34, 1, 1, 14); same([g.x, g.y], [{ n: 8, d: 1 }, { n: 6, d: 1 }]);
  // secret numbers: sum 10, difference 4 -> 7 and 3
  const h = m.solve(1, 1, 10, 1, -1, 4); same([h.x, h.y], [{ n: 7, d: 1 }, { n: 3, d: 1 }]);
});

test('solve: parallel lines give none, the same line gives many, a degenerate equation is invalid', () => {
  assert.equal(m.solve(1, 1, 3, 1, 1, 5).kind, 'none');            // x + y = 3 and x + y = 5
  assert.equal(m.solve(1, 1, 3, 2, 2, 8).kind, 'none');            // 2x + 2y = 8 is x + y = 4
  assert.equal(m.solve(1, 1, 4, 1, 1, 6).kind, 'none');
  assert.equal(m.solve(-1, 1, 1, -1, 1, -1).kind, 'none');        // y = x + 1 and y = x - 1
  assert.equal(m.solve(1, 0, 1, 1, 0, 2).kind, 'none');            // x = 1 and x = 2
  assert.equal(m.solve(0, 1, 3, 0, 2, 7).kind, 'none');
  assert.equal(m.solve(1, 1, 3, 2, 2, 6).kind, 'many');            // 2x + 2y = 6 is x + y = 3
  assert.equal(m.solve(1, 1, 4, 2, 2, 8).kind, 'many');
  assert.equal(m.solve(1, -1, 1, 2, -2, 2).kind, 'many');
  assert.equal(m.solve(1, 1, 1, 1, 1, 1).kind, 'many');
  assert.equal(m.solve(1, 1, 3, -1, -1, -3).kind, 'many');         // multiplied by a negative number
  assert.equal(m.solve(1, 1, 3, -1, -1, 3).kind, 'none');
  for (const r of [m.solve(1, 1, 3, 1, 1, 5), m.solve(1, 1, 4, 2, 2, 8)]) { assert.equal(r.x, null); assert.equal(r.y, null); }
  assert.equal(m.solve(0, 0, 1, 1, 1, 2).kind, 'invalid');
  assert.equal(m.solve(1, 1, 2, 0, 0, 0).kind, 'invalid');
  assert.equal(m.solveSystem([1, 1, 4], [1, -1, 2]).kind, 'one', 'arrays work too');
  same(m.solveSystem(eq(1, 1, 4), eq(1, -1, 2)).x, { n: 3, d: 1 });
});

test('solve: 20000 random integer systems agree with Cramer\'s rule computed with exact BigInt fractions', () => {
  const r = rng(2026);
  let one = 0, none = 0, many = 0;
  for (let i = 0; i < 20000; i++) {
    const v = [ri(r, -12, 12), ri(r, -12, 12), ri(r, -30, 30), ri(r, -12, 12), ri(r, -12, 12), ri(r, -30, 30)];
    const got = m.solve(...v);
    if ((v[0] === 0 && v[1] === 0) || (v[3] === 0 && v[4] === 0)) { assert.equal(got.kind, 'invalid', v.join()); continue; }
    const want = cramer(...v);
    assert.equal(got.kind, want.kind, v.join());
    if (want.kind === 'one') {
      one++;
      same(got.x, want.x, 'x ' + v.join()); same(got.y, want.y, 'y ' + v.join());
      assert.ok(got.x.d > 0 && got.y.d > 0);
      assert.equal(Number(bgcd(BigInt(got.x.n), BigInt(got.x.d))), 1, 'x is reduced ' + v.join());
      assert.equal(Number(bgcd(BigInt(got.y.n), BigInt(got.y.d))), 1, 'y is reduced ' + v.join());
      // the answer really satisfies both equations (float check, independent of the exact one)
      near(v[0] * ratio(got.x) + v[1] * ratio(got.y), v[2], 1e-9, 'eq1 ' + v.join());
      near(v[3] * ratio(got.x) + v[4] * ratio(got.y), v[5], 1e-9, 'eq2 ' + v.join());
    } else if (want.kind === 'none') none++; else many++;
  }
  assert.ok(one > 15000 && none > 100 && many >= 1, 'the sample covers all three kinds: ' + [one, none, many]);
});

test('solve: dependent systems built on purpose are classified correctly (k times an equation)', () => {
  const r = rng(77);
  for (let i = 0; i < 2000; i++) {
    const a = ri(r, -9, 9), b = ri(r, -9, 9), c = ri(r, -20, 20);
    if (a === 0 && b === 0) continue;
    let k = ri(r, -4, 4); if (k === 0) k = 2;
    assert.equal(m.solve(a, b, c, k * a, k * b, k * c).kind, 'many', [a, b, c, k].join());
    const delta = ri(r, 1, 5) * (r() < 0.5 ? -1 : 1);
    assert.equal(m.solve(a, b, c, k * a, k * b, k * c + delta).kind, 'none', [a, b, c, k, delta].join());
  }
});

test('onLine: exact membership, with whole numbers and fractions', () => {
  assert.equal(m.onLine(1, 1, 4, 3, 1), true);
  assert.equal(m.onLine(1, 1, 4, 0, 4), true);
  assert.equal(m.onLine(1, 1, 4, 1, 1), false, '1 + 1 = 2, not 4');
  assert.equal(m.onLine(1, 1, 4, 5, -1), true, 'negative coordinates');
  assert.equal(m.onLine(2, 1, 7, 3, 1), true);
  assert.equal(m.onLine(2, 1, 7, 1, 3), false, 'order matters: (1; 3) gives 5');
  assert.equal(m.onLine(2, 1, 7, 2, 2), false);
  assert.equal(m.onLine(2, 1, 1, { n: 2, d: 3 }, { n: -1, d: 3 }), true, '4/3 - 1/3 = 1');
  assert.equal(m.onLine(1, -1, 1, { n: 2, d: 3 }, { n: -1, d: 3 }), true, '2/3 + 1/3 = 1');
  assert.equal(m.onLine(1, -1, 1, { n: 2, d: 3 }, { n: 1, d: 3 }), false);
  assert.equal(m.onLine(3, 0, 6, 2, 123), true, 'x = 2 whatever y is');
  assert.equal(m.onLine(0, 2, 6, -7, 3), true);
  // a tiny difference must not be rounded away: 1/3 + 1/3 + 1/3 type traps
  assert.equal(m.onLine(3, 3, 1, { n: 1, d: 6 }, { n: 1, d: 6 }), true);
  assert.equal(m.onLine(3, 3, 1, { n: 1, d: 6 }, { n: 1, d: 7 }), false);
});

test('onLine: the solution of every random system lies on both lines and a moved point does not', () => {
  const r = rng(5);
  let n = 0;
  for (let i = 0; i < 5000; i++) {
    const v = [ri(r, -9, 9), ri(r, -9, 9), ri(r, -20, 20), ri(r, -9, 9), ri(r, -9, 9), ri(r, -20, 20)];
    if ((v[0] === 0 && v[1] === 0) || (v[3] === 0 && v[4] === 0)) continue;
    const s = m.solve(...v);
    if (s.kind !== 'one') continue;
    n++;
    assert.ok(m.onLine(v[0], v[1], v[2], s.x, s.y) && m.onLine(v[3], v[4], v[5], s.x, s.y), v.join());
    // push x or y by 1 along a variable that really appears in equation 1
    const nx = v[0] !== 0 ? { n: s.x.n + s.x.d, d: s.x.d } : s.x, ny = v[0] !== 0 ? s.y : { n: s.y.n + s.y.d, d: s.y.d };
    assert.equal(m.onLine(v[0], v[1], v[2], nx, ny), false, 'moved ' + v.join());
  }
  assert.ok(n > 3000);
});

test('linePoints: known lines in the default box -6..6', () => {
  const B = m.BOX;
  same(B, { xmin: -6, xmax: 6, ymin: -6, ymax: 6 });
  const key = (p) => p.map((q) => q.x + ';' + q.y).sort();
  same(key(m.linePoints(1, 1, 4, B)), ['-2;6', '6;-2'].sort());        // y = 4 - x: x = -2 at y = 6, x = 6 at y = -2
  same(key(m.linePoints(1, -1, 2, B)), ['-4;-6', '6;4'].sort());       // y = x - 2: x = -4 at y = -6, x = 6 at y = 4
  same(key(m.linePoints(2, 0, 6, B)), ['3;-6', '3;6'].sort());         // x = 3
  same(key(m.linePoints(0, 1, 2, B)), ['-6;2', '6;2'].sort());         // y = 2
  same(key(m.linePoints(1, 1, 0, B)), ['-6;6', '6;-6'].sort());        // through the corners
  assert.equal(m.linePoints(1, 1, 13, B), null, 'x + y = 13 misses the box');
  assert.equal(m.linePoints(0, 1, 7, B), null, 'y = 7 misses the box');
  assert.equal(m.linePoints(0, 0, 3, B), null, 'a = b = 0 is no line');
  same(key(m.linePoints(1, 1, 4)), key(m.linePoints(1, 1, 4, B)), 'the box defaults to BOX');
  // hens and dogs box 0..40
  const HB = { xmin: 0, xmax: 40, ymin: 0, ymax: 40 };
  same(key(m.linePoints(1, 1, 36, HB)), ['0;36', '36;0'].sort());
  same(key(m.linePoints(2, 4, 100, HB)), ['0;25', '40;5'].sort());     // x = 0: y = 25; x = 40: y = 5
  // a line along an edge keeps both corners
  same(key(m.linePoints(0, 1, 6, B)), ['-6;6', '6;6'].sort());
});

test('linePoints: random lines and boxes - both ends are on the line, on the border of the box, and the line is only cut when it crosses', () => {
  const r = rng(99);
  let hit = 0, miss = 0;
  for (let i = 0; i < 6000; i++) {
    const a = ri(r, -6, 6), b = ri(r, -6, 6), c = ri(r, -30, 30);
    const x0 = ri(r, -8, 2), y0 = ri(r, -8, 2), box = { xmin: x0, xmax: x0 + ri(r, 3, 12), ymin: y0, ymax: y0 + ri(r, 3, 12) };
    const p = m.linePoints(a, b, c, box);
    if (a === 0 && b === 0) { assert.equal(p, null); continue; }
    const corners = [[box.xmin, box.ymin], [box.xmin, box.ymax], [box.xmax, box.ymin], [box.xmax, box.ymax]].map(([x, y]) => a * x + b * y - c);
    const lo = Math.min(...corners), hi = Math.max(...corners);
    const tag = [a, b, c, box.xmin, box.xmax, box.ymin, box.ymax].join();
    if (lo < 0 && hi > 0) {
      hit++;
      assert.ok(p && p.length === 2, 'crossing line gives two ends ' + tag);
    } else if (lo > 0 || hi < 0) { miss++; assert.equal(p, null, 'line outside the box ' + tag); }
    if (!p) continue;
    p.forEach((q) => {
      near(a * q.x + b * q.y, c, 1e-9, 'on the line ' + tag);
      assert.ok(q.x >= box.xmin - 1e-9 && q.x <= box.xmax + 1e-9 && q.y >= box.ymin - 1e-9 && q.y <= box.ymax + 1e-9, 'inside ' + tag);
      const onBorder = Math.abs(q.x - box.xmin) < 1e-9 || Math.abs(q.x - box.xmax) < 1e-9 || Math.abs(q.y - box.ymin) < 1e-9 || Math.abs(q.y - box.ymax) < 1e-9;
      assert.ok(onBorder, 'on the border ' + tag);
    });
    assert.ok(Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) > 1e-6, 'two different points ' + tag);
  }
  assert.ok(hit > 2000 && miss > 100, [hit, miss].join());
});

test('eliminate: k1 * (1) + k2 * (2), equations as objects or as arrays', () => {
  same(m.eliminate(eq(1, 1, 4), eq(1, -1, 2), 1, 1), eq(2, 0, 6));          // x + y + x - y = 4 + 2
  same(m.eliminate(eq(2, 3, 13), eq(1, 2, 8), 1, -2), eq(0, -1, -3));       // 2x - 2x, 3y - 4y, 13 - 16
  same(m.eliminate(eq(2, 3, 13), eq(1, 2, 8), 2, -3), eq(1, 0, 2));         // y goes: 4x - 3x, 6y - 6y, 26 - 24
  same(m.eliminate(eq(3, 2, 12), eq(1, -2, 4), 1, 1), eq(4, 0, 16));        // 4x = 16
  same(m.eliminate(eq(1, 1, 36), eq(2, 4, 100), -2, 1), eq(0, 2, 28));      // 2y = 28
  same(m.eliminate(eq(2, 3, 13), eq(1, 2, 8), 1, 1), eq(3, 5, 21), 'adding straight away keeps two unknowns');
  same(m.eliminate([1, 1, 4], [1, -1, 2], 1, 1), eq(2, 0, 6), 'array form');
  same(m.eliminate(eq(1, 1, 3), eq(1, 1, 5), 1, -1), eq(0, 0, -2), 'parallel lines: 0 = -2');
  same(m.eliminate(eq(1, 1, 3), eq(2, 2, 6), 2, -1), eq(0, 0, 0), 'the same line: 0 = 0');
  same(m.scale(eq(1, 2, 8), -2), eq(-2, -4, -16));
});

test('eliminate: the new line always passes through the solution of the system (random multipliers)', () => {
  const r = rng(11);
  let n = 0;
  for (let i = 0; i < 4000; i++) {
    const v = [ri(r, -6, 6), ri(r, -6, 6), ri(r, -15, 15), ri(r, -6, 6), ri(r, -6, 6), ri(r, -15, 15)];
    if ((v[0] === 0 && v[1] === 0) || (v[3] === 0 && v[4] === 0)) continue;
    const s = m.solve(...v);
    if (s.kind !== 'one') continue;
    const k1 = ri(r, -4, 4) || 1, k2 = ri(r, -4, 4) || 1;
    const e = m.eliminate(eq(v[0], v[1], v[2]), eq(v[3], v[4], v[5]), k1, k2);
    assert.ok(m.onLine(e.a, e.b, e.c, s.x, s.y), v.join() + ' k ' + k1 + ',' + k2);
    n++;
  }
  assert.ok(n > 2500);
});

test('multipliers: the smallest pair that makes one unknown cancel', () => {
  same(m.multipliers(eq(2, 3, 13), eq(1, 2, 8), 'x'), [1, -2]);
  same(m.multipliers(eq(2, 3, 13), eq(1, 2, 8), 'y'), [2, -3]);
  same(m.multipliers(eq(1, 1, 36), eq(2, 4, 100), 'x'), [2, -1]);
  same(m.multipliers(eq(1, 1, 4), eq(1, -1, 2), 'y'), [1, 1]);
  same(m.multipliers(eq(3, 2, 12), eq(1, -2, 4), 'y'), [1, 1]);
  same(m.multipliers(eq(2, 3, 7), eq(3, -2, 4), 'x'), [3, -2]);            // 6x - 6x
  same(m.multipliers(eq(2, 3, 7), eq(3, -2, 4), 'y'), [2, 3]);             // 6y - 6y
  assert.equal(m.multipliers(eq(0, 1, 3), eq(1, 1, 5), 'x'), null, 'no x in equation 1');
  // property: with these multipliers the chosen unknown disappears and k1 > 0
  const r = rng(3);
  for (let i = 0; i < 3000; i++) {
    const e1 = eq(ri(r, -9, 9), ri(r, -9, 9), ri(r, -9, 9)), e2 = eq(ri(r, -9, 9), ri(r, -9, 9), ri(r, -9, 9));
    for (const v of ['x', 'y']) {
      const k = m.multipliers(e1, e2, v), key = v === 'x' ? 'a' : 'b';
      if (e1[key] === 0 || e2[key] === 0) { assert.equal(k, null); continue; }
      assert.ok(k[0] > 0);
      assert.equal(m.eliminate(e1, e2, k[0], k[1])[key], 0, JSON.stringify([e1, e2, v]));
    }
  }
});

test('reduced and backSubstitute: read what is left after adding, then find the other unknown', () => {
  same(m.reduced(eq(2, 0, 6)), { left: 'x', value: { n: 3, d: 1 } });
  same(m.reduced(eq(0, -1, -3)), { left: 'y', value: { n: 3, d: 1 } });
  same(m.reduced(eq(4, 0, 16)), { left: 'x', value: { n: 4, d: 1 } });
  same(m.reduced(eq(2, 0, 3)), { left: 'x', value: { n: 3, d: 2 } });
  same(m.reduced(eq(0, 2, 28)), { left: 'y', value: { n: 14, d: 1 } });
  same(m.reduced(eq(3, 5, 21)), { left: 'both' });
  same(m.reduced(eq(0, 0, 0)), { left: 'none', truth: true });
  same(m.reduced(eq(0, 0, -2)), { left: 'none', truth: false });
  // y = 3 into x + 2y = 8 gives x = 2
  const b1 = m.backSubstitute(eq(1, 2, 8), 'y', 3);
  assert.equal(b1.other, 'x'); assert.equal(b1.coef, 1); same(b1.rest, { n: 2, d: 1 }); same(b1.value, { n: 2, d: 1 });
  // x = 4 into 3x + 2y = 12 gives y = 0
  const b2 = m.backSubstitute(eq(3, 2, 12), 'x', 4);
  assert.equal(b2.other, 'y'); assert.equal(b2.coef, 2); same(b2.rest, { n: 0, d: 1 }); same(b2.value, { n: 0, d: 1 });
  // x = 3 into 2x + 3y = 13: 3y = 7, y = 7/3
  const b3 = m.backSubstitute(eq(2, 3, 13), 'x', 3);
  same(b3.rest, { n: 7, d: 1 }); same(b3.value, { n: 7, d: 3 });
  // fractional known value: x = 2/3 into 2x + y = 1: y = 1 - 4/3 = -1/3
  same(m.backSubstitute(eq(2, 1, 1), 'x', { n: 2, d: 3 }).value, { n: -1, d: 3 });
  assert.equal(m.backSubstitute(eq(1, 0, 3), 'x', 3), null, 'no other unknown');
});

test('formatEq, checkStr, substituted: the strings the lab shows (true minus sign)', () => {
  assert.equal(m.formatEq(eq(1, 1, 4)), 'x + y = 4');
  assert.equal(m.formatEq(eq(1, -1, 2)), 'x ' + MINUS + ' y = 2');
  assert.equal(m.formatEq(eq(2, 3, 13)), '2x + 3y = 13');
  assert.equal(m.formatEq(eq(3, -2, 4)), '3x ' + MINUS + ' 2y = 4');
  assert.equal(m.formatEq(eq(-1, 3, 0)), MINUS + 'x + 3y = 0');
  assert.equal(m.formatEq(eq(0, -1, -3)), MINUS + 'y = ' + MINUS + '3');
  assert.equal(m.formatEq(eq(4, 0, 16)), '4x = 16');
  assert.equal(m.formatEq(eq(0, 0, 5)), '0 = 5');
  assert.equal(m.formatEq(eq(0, 0, 0)), '0 = 0');
  assert.equal(m.formatEq([2, -1, 3]), '2x ' + MINUS + ' y = 3');
  assert.ok(!m.formatEq(eq(1, -1, -2)).includes('-'), 'no ASCII hyphen-minus');
  assert.equal(m.checkStr(eq(1, 1, 4), 3, 1), '3 + 1 = 4');
  assert.equal(m.checkStr(eq(1, -1, 2), 3, 1), '3 ' + MINUS + ' 1 = 2');
  assert.equal(m.checkStr(eq(2, 3, 13), 2, 3), '2 · 2 + 3 · 3 = 13');
  assert.equal(m.checkStr(eq(3, 2, 12), 4, 0), '3 · 4 + 2 · 0 = 12');
  assert.equal(m.checkStr(eq(1, -2, 4), 4, 0), '4 ' + MINUS + ' 2 · 0 = 4');
  assert.equal(m.checkStr(eq(1, 1, 36), 22, 14), '22 + 14 = 36');
  assert.equal(m.checkStr(eq(2, 4, 100), 22, 14), '2 · 22 + 4 · 14 = 100');
  assert.equal(m.checkStr(eq(1, 1, 4), -1, 5), '(' + MINUS + '1) + 5 = 4');
  assert.equal(m.substituted(eq(1, 2, 8), 'y', 3), 'x + 2 · 3 = 8');
  assert.equal(m.substituted(eq(2, 3, 13), 'x', 3), '2 · 3 + 3y = 13');
  assert.equal(m.substituted(eq(1, -1, 2), 'x', 3), '3 ' + MINUS + ' y = 2');
  assert.equal(m.substituted(eq(1, 1, 36), 'y', 14), 'x + 14 = 36');
  assert.equal(m.substituted(eq(2, 1, 1), 'x', { n: 2, d: 3 }), '2 · (2/3) + y = 1');
  // every check string is arithmetic that is true
  const r = rng(8);
  for (let i = 0; i < 500; i++) {
    const e = eq(ri(r, -5, 5), ri(r, -5, 5), 0), x = ri(r, -6, 6), y = ri(r, -6, 6);
    if (!e.a && !e.b) continue;
    const s = m.checkStr(e, x, y), [l, rr] = s.split(' = ');
    const val = Function('return (' + l.replace(/−/g, '-').replace(/·/g, '*') + ')')();
    assert.ok(val === e.a * x + e.b * y, s);                       // === : -0 equals 0
    assert.ok(Number(rr.replace(MINUS, '-')) === e.a * x + e.b * y, s);
  }
});

test('pairStr: Vietnamese (3; 1), English (3, 1), fractions and negative numbers', () => {
  assert.equal(m.pairStr(m.frac(3, 1), m.frac(1, 1), 'vi'), '(3; 1)');
  assert.equal(m.pairStr(m.frac(3, 1), m.frac(1, 1), 'en'), '(3, 1)');
  assert.equal(m.pairStr(3, 1, 'vi'), '(3; 1)', 'plain numbers are accepted');
  assert.equal(m.pairStr(22, 14, 'en'), '(22, 14)');
  assert.equal(m.pairStr(m.frac(2, 3), m.frac(-1, 3), 'vi'), '(2/3; ' + MINUS + '1/3)');
  assert.equal(m.pairStr(m.frac(2, 3), m.frac(-1, 3), 'en'), '(2/3, ' + MINUS + '1/3)');
  assert.equal(m.pairStr(m.frac(-4, 2), m.frac(0, 5), 'en'), '(' + MINUS + '2, 0)');
  assert.equal(m.pairStr(3, 1), '(3; 1)', 'Vietnamese is the default');
  assert.ok(!m.pairStr(m.frac(-1, 2), 1, 'vi').includes('-'));
});

test('frac, gcd, value, fracStr', () => {
  same(m.frac(6, 4), { n: 3, d: 2 }); same(m.frac(-6, 4), { n: -3, d: 2 }); same(m.frac(6, -4), { n: -3, d: 2 }); same(m.frac(-6, -4), { n: 3, d: 2 });
  same(m.frac(0, 7), { n: 0, d: 1 }); assert.equal(m.frac(1, 0), null);
  assert.equal(m.gcd(12, -18), 6); assert.equal(m.gcd(0, 5), 5);
  assert.equal(m.value(m.frac(7, 5)), 1.4); assert.equal(m.value(3), 3);
  assert.equal(m.fracStr(m.frac(-1, 3)), MINUS + '1/3'); assert.equal(m.fracStr(m.frac(4, 2)), '2'); assert.equal(m.fracStr(-5), MINUS + '5');
});

test('PRESETS: every system of the step-by-step mode has the solution the lesson says, and its lines fit the drawn box', () => {
  const want = { 'sum-diff': [3, 1], 'times-2': [2, 3], opposite: [4, 0], both: [2, 1], 'hens-dogs': [22, 14] };
  same(m.PRESETS.map((p) => p.id), Object.keys(want));
  m.PRESETS.forEach((p) => {
    const s = m.solveSystem(p.eqs[0], p.eqs[1]);
    assert.equal(s.kind, 'one', p.id);
    same([s.x, s.y], [{ n: want[p.id][0], d: 1 }, { n: want[p.id][1], d: 1 }], p.id);
    // the crossing point is inside the box, and each line is drawn
    assert.ok(want[p.id][0] >= p.box.xmin && want[p.id][0] <= p.box.xmax && want[p.id][1] >= p.box.ymin && want[p.id][1] <= p.box.ymax, p.id + ' point in box');
    p.eqs.forEach((e) => assert.ok(m.linePoints(e.a, e.b, e.c, p.box), p.id + ' line visible'));
    // multipliers for one unknown lead to a one-unknown equation, and back-substitution finds the other
    for (const v of ['x', 'y']) {
      const k = m.multipliers(p.eqs[0], p.eqs[1], v);
      if (!k) continue;
      const sum = m.eliminate(p.eqs[0], p.eqs[1], k[0], k[1]), red = m.reduced(sum);
      assert.equal(red.left, v === 'x' ? 'y' : 'x', p.id + ' ' + v + ' cancelled');
      const known = red.left === 'x' ? s.x : s.y;
      same(red.value, known, p.id);
      const back = m.backSubstitute(p.eqs[0], red.left, red.value) || m.backSubstitute(p.eqs[1], red.left, red.value);
      same(back.value, red.left === 'x' ? s.y : s.x, p.id + ' back');
    }
  });
  same(m.START, [eq(1, 1, 4), eq(1, -1, 2)]);
});

test('view and string-SVG helpers: svgLine, svgPoint and svgGrid are exact', () => {
  const v = m.view(m.BOX, 34, 30, 25);
  assert.equal(v.px(-6), 34); assert.equal(v.px(0), 184); assert.equal(v.px(6), 334);
  assert.equal(v.py(6), 30); assert.equal(v.py(0), 180); assert.equal(v.py(-6), 330);
  assert.equal(v.px(0.5), 196.5);
  const line = m.svgLine(v, 1, 1, 4, '#2563eb');
  assert.match(line, /class="eq-line" data-a="1" data-b="1" data-c="4"/);
  const a = attrsOf(line);
  // x + y = 4 from (-2; 6) to (6; -2)
  const ends = [[num(a.x1), num(a.y1)], [num(a.x2), num(a.y2)]].map(([x, y]) => [x, y].join()).sort();
  same(ends, [[v.px(-2), v.py(6)].join(), [v.px(6), v.py(-2)].join()].sort());
  assert.equal(m.svgLine(v, 1, 1, 13, '#000'), '', 'a line outside the box draws nothing');
  assert.match(m.svgLine(v, 1, 1, 4, '#000', { dash: '9 7' }), /stroke-dasharray="9 7"/);
  const dot = attrsOf(m.svgPoint(v, m.frac(2, 3), m.frac(-1, 3), '#dc2626'));
  assert.equal(dot['data-x'], '2/3'); assert.equal(dot['data-y'], MINUS + '1/3');
  near(num(dot.cx), v.px(2 / 3), 0.06); near(num(dot.cy), v.py(-1 / 3), 0.06);
  assert.match(m.svgPoint(v, 3, 1, '#dc2626', { guides: true }), /stroke-dasharray="5 4"/);
  const grid = m.svgGrid(v, { xLabels: [1, 2], yLabels: [1] });
  assert.equal([...grid.matchAll(/stroke="#cbd5e1"/g)].length, 26, '13 vertical + 13 horizontal grid lines for -6..6');
  assert.ok(grid.includes('>x<') && grid.includes('>y<') && grid.includes('>O<'));
});

test('substitution omits terms whose coefficients are zero', () => {
  assert.equal(m.substituted({ a: 0, b: 2, c: 8 }, 'x', -2), '2y = 8');
  assert.equal(m.substituted({ a: 2, b: 0, c: 8 }, 'y', -2), '2x = 8');
  assert.equal(m.substituted({ a: 2, b: 0, c: 8 }, 'x', 4), '2 · 4 = 8');
});


/* ================= 2. the lesson ================= */
/** "2x + 3(y − 1) = 13", "y = 2x + 1", "x = 3y" … -> [a, b, c] of ax + by = c: the difference of the two sides is linear, so three values fix it */
function parse(text) {
  const f = text.replace(/−/g, '-').replace(/·/g, '*').replace(/(\d),(\d)/g, '$1.$2').replace(/(\d|\))\s*(?=[xy(])/g, '$1*').split('=').map((s) => Function('x', 'y', '"use strict"; return (' + s + ');'));
  const d = (x, y) => f[0](x, y) - f[1](x, y), k = d(0, 0);
  return [d(1, 0) - k, d(0, 1) - k, -k];
}
const EQ = /[−\d(]*[xy(][\dxy\s+−·(),]*=\s*[−\d(xy][\dxy\s+−·()]*/g;
const eqsIn = (s) => (s.replace(/\([12]\)( \S+ \S+:)? (?=[\dxy−(])/g, '; ').match(EQ) || []).map((e) => e.replace(/[\s(+−·]+$/, '').trim()).filter((e) => { try { return parse(e).every(Number.isFinite); } catch (x) { return false; } });
const system = (s) => eqsIn(s).slice(0, 2).map(parse);
const sol = (sys) => { const r = cramer(...sys[0], ...sys[1]); return r.kind === 'one' ? [ratio(r.x), ratio(r.y)] : r.kind; };
const pair = (t) => t.replace(/−/g, '-').match(/-?\d+/g).map(Number);
const chain = S.why.blocks.filter((b) => b.type === 'chain').map((b) => b.items);
const opt = (id, i) => Q[id].options[i].text.vi;

test('version 6, valid, right options at their places, balanced lengths, short lines', () => {
  assert.equal(lesson.version, 6);
  const KL = load({ lessons: [ID] }).KL; same(KL.validate.lesson(KL.lessons[ID]), []);
  H.checkQuestions(lesson, PLACES); H.checkBalance(lesson);
  assert.equal(S.hook.answer, 1); assert.equal(S.hook.options.length, 3);
  same(S.explore.tasks.map((t) => [t.id, t.auto]), [['cross', true], ['parallel', true], ['same', true], ['steps', true]]);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi));
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 3);
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
});

test('systems of the questions: the prompts are solved again in both languages', () => {
  ['vi', 'en'].forEach((l) => {
    const of = (id) => sol(system(Q[id].prompt[l])), P = (id) => Q[id].prompt[l];
    same(of('c-add'), [2, 1]); same(of('p-bracket'), [5, 1]); same(of('p-change-c'), [5, 2]); same(of('p-read'), [4, 2]); same(of('p-cancel'), [2, 3]); same(of('p-find-y'), [3, 7]); same(of('p-order'), [4, -1]);
    assert.equal(of('p-find-y')[1], Q['p-find-y'].answer);
    /* tickets: 9 tickets, 440, prices 60 and 40 */
    const t = H.numbersIn(P('a-tickets')); same(t, [60, 40, 9, 440]); same(sol([[1, 1, t[2]], [t[0], t[1], t[3]]]), [4, Q['a-tickets'].answer]);
    /* road: d apart, meeting after t1, caught after t2 */
    const [d, t1, t2] = H.numbersIn(P('a-shop')); same([d, t1, t2], [12, 0.5, 1.5]); same(sol([[1, 1, d / t1], [1, -1, d / t2]]), [Q['a-shop'].answer, 8]);
    /* ages */
    const [k1, yr, k2] = H.numbersIn(P('a-rabbits')); const age = sol([[1, -k1, 0], [1, -k2, (k2 - 1) * yr]]); same(age, [36, 12]);
    Q['a-rabbits'].options.forEach((o, i) => { const e = system(o.text[l]); assert.equal(e.every((q) => q[0] * age[0] + q[1] * age[1] === q[2]), i === 0, o.text[l]); });
    /* clubs */
    const c = H.numbersIn(P('m9-ls-apply-two-clubs')); same(c, [10, 5, 20, 3, 8, 3]);
    const cost = (n) => [c[0] + c[1] * n, c[2] + c[3] * n], best = (n) => (cost(n)[0] < cost(n)[1] ? 'A' : 'B');
    same([best(c[4]), best(c[5])], ['B', 'A']); same([cost(8), cost(3), cost(5)], [[50, 44], [25, 29], [35, 35]]);
  });
  assert.match(opt('m9-ls-apply-two-clubs', 0), /An chọn B, Bình chọn A/);
});

test('each mcq has one defensible answer', () => {
  /* c-count: x − 2y = 3, 3x − 6y = m has a solution only for m = 9 */
  for (let k = -30; k <= 30; k++) assert.equal(cramer(1, -2, 3, 3, -6, k).kind, k === 9 ? 'many' : 'none');
  assert.match(opt('c-count', 0), /9$/);
  /* c-add: only the first pair of multipliers removes x */
  const [e, f] = system(Q['c-add'].prompt.vi); same([e, f], [[3, 4, 10], [2, -5, -1]]);
  Q['c-add'].options.forEach((o, i) => { const k = pair(o.text.vi.replace(/\(\d\)/g, '')); assert.equal(k[0] * e[0] + k[1] * f[0] === 0, i === 0, o.text.vi); });
  same([5 * e[1] + 4 * f[1], 5 * e[0] + 4 * f[0]], [0, 23]);
  /* p-pair, p-read */
  Q['p-pair'].options.slice(0, 3).forEach((o, i) => { const [x, y] = pair(o.text.vi); assert.equal(3 * x - 2 * y === 8, i === 0, o.text.vi); });
  Q['p-read'].options.forEach((o, i) => { const [x, y] = pair(o.text.vi); assert.equal(x + 2 * y === 8 && 2 * x - y === 6, i === 0, o.text.vi); });
  /* p-bracket: the wrong line gives x = 21, y = 17, which fits one equation and not the other */
  const x = 13 + 8, y = x - 4; same([x, y, 3 * x - 2 * y], [21, 17, 29]); for (const t of [2, 7]) assert.equal(-2 * (t - 4), -2 * t + 8);
  /* p-change-c: both sides or one side times 5 */
  const [x0, y0] = pair(Q['p-change-c'].prompt.vi.match(/\((\d); (\d)\)/)[0]); same([x0 + 3 * y0, 2 * x0 - y0, 10 * x0 - 5 * y0], [11, 8, 40]);
  /* p-cancel: only the y step is wrong */
  same([5 - 5, 3 - -2, 19 - 4], [0, 5, 15]);
});

test('p-sort and p-order', () => {
  const kind = { one: 'one', none: 'none', many: 'many' };
  assert.equal(Q['p-sort'].items.length, 6);
  Q['p-sort'].items.forEach((it) => ['vi', 'en'].forEach((l) => { const s = it.text[l].split(/ (?:và|and) /).map(parse); assert.equal(cramer(...s[0].map(Math.round), ...s[1].map(Math.round)).kind, kind[it.bucket], it.text[l]); }));
  const [a, b] = system(Q['p-order'].prompt.vi), x = 4, y = 11 - 3 * x;
  assert.equal(y, -1); assert.equal(a[0] * x + a[1] * y, a[2]); assert.equal(5 * x + 2 * (11 - 3 * x), b[2]);
  assert.match(Q['p-order'].items[3].text.vi, /y = −1$/);
});

test('hook: 35 ways with at least one of each animal; 100 legs leave one way', () => {
  const ways = []; for (let g = 1; g < 36; g++) ways.push(g);
  assert.equal(ways.length, 35); assert.match(S.hook.reveal.vi, /35 cách/); same(ways.filter((g) => 2 * g + 4 * (36 - g) === 100), [22]);
  assert.equal((S.hook.figure.svg.match(/class="head"/g) || []).length, 36);
  assert.doesNotMatch(S.hook.reveal.vi, /22|14/);
});

test('feedback of wrong options, common errors and hints does not give the answer', () => {
  Object.values(Q).forEach((q) => ['vi', 'en'].forEach((l) => {
    if (q.options) q.options.filter((o) => !o.correct).forEach((o) => assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id + ' ' + o.feedback[l]));
    if (q.type === 'numeric') q.commonErrors.map((c) => c.feedback).concat(q.wrongFeedback).forEach((f) => assert.ok(!H.numbersIn(f[l]).includes(q.answer) || /^4 .*2y/.test(f[l]) || /2y/.test(f[l]), q.id + ' ' + f[l]));
  }));
});

/** every "sum = number" written with digits only is true */
test('arithmetic written out in the texts is true', () => {
  let seen = 0;
  (function walk(v) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.vi === 'string') { [v.vi, v.en].forEach((s) => Array.from(s.matchAll(/(?<![\dxy)(,.·+−] ?|[a-z(])(−?\d+(?: [+−·] (?:\(−\d+\)|\d+))+) = (−?\d+)(?![\dxy]| [+−·])/g)).forEach((x) => { seen++; const js = (t) => t.replace(/−/g, '-').replace(/·/g, '*'); assert.equal(Function('return ' + js(x[1]).replace(/- ?-/g, '- -'))(), Number(js(x[2])), x[0]); })); return; }
    Object.values(v).forEach(walk);
  })(S);
  assert.ok(seen >= 20, 'sums found: ' + seen);
});

/* ================= 3. figures ================= */
const figs = H.allSvgs(lesson);
/** grids of a figure: every maths line and dot read back from pixels through the drawn axes and grid */
function grids(svg) {
  const out = []; let g = null;
  for (const t of svg.matchAll(/<(rect|line|circle)\b([^>]*?)\/?>/g)) {
    const a = attrsOf(t[2]);
    if (t[1] === 'rect' && a.fill === '#ffffff' && !a.rx) { g = { v: [], lines: [], dots: [], box: a }; out.push(g); } else if (!g) continue;
    else if (a.stroke === '#cbd5e1' && a.x1 === a.x2) g.v.push(num(a.x1));
    else if (a.stroke === '#475569') { if (a.y1 === a.y2) g.oy = num(a.y1); else g.ox = num(a.x1); }
    else if (a.class === 'eq-line') g.lines.push(a);
    else if (a.class === 'pt') g.dots.push(a);
  }
  out.forEach((q) => { q.u = q.v[1] - q.v[0]; q.at = (x, y) => [(x - q.ox) / q.u, (q.oy - y) / q.u]; });
  return out;
}
test('every drawn line lies on its equation from edge to edge, every dot on its coordinates', () => {
  let n = 0;
  figs.map((f) => f[1]).concat(states().svgs).forEach((svg) => grids(svg).forEach((g) => {
    g.lines.forEach((a) => { n++; [[a.x1, a.y1], [a.x2, a.y2]].forEach(([x, y]) => { const [X, Y] = g.at(num(x), num(y)); near(a['data-a'] * X + a['data-b'] * Y, num(a['data-c']), 0.03, JSON.stringify(a));
      const b = g.box, e = [num(x) - num(b.x), num(y) - num(b.y), num(b.x) + num(b.width) - num(x), num(b.y) + num(b.height) - num(y)]; assert.ok(Math.min(...e) > -0.2 && Math.min(...e) < 0.2, 'ends at the edge'); }); });
    g.dots.forEach((a) => { const [X, Y] = g.at(num(a.cx), num(a.cy)), f = (s) => { const t = s.replace(MINUS, '-').split('/'); return t[0] / (t[1] || 1); }; near(X, f(a['data-x']), 0.03); near(Y, f(a['data-y']), 0.03); });
  }));
  assert.ok(n > 60);
});
test('figures agree with the numbers of the lesson', () => {
  const lines = (svg) => grids(svg)[0].lines.map((a) => [a['data-a'], a['data-b'], a['data-c']].map(Number));
  same(lines(Q['p-read'].figure.svg).sort(), system(Q['p-read'].prompt.vi).sort());
  same(lines(chain[1][0].svg), [[1, 1, 4], [1, -1, 2]]); same(sol(lines(chain[1][0].svg)), [3, 1]);
  same(grids(chain[1][2].svg).map((g) => cramer(...g.lines.flatMap((a) => [a['data-a'], a['data-b'], a['data-c']].map(Number))).kind), ['one', 'none', 'many']);
  same(grids(S.summary.keyPoints[4].svg).map((g) => cramer(...g.lines.flatMap((a) => [a['data-a'], a['data-b'], a['data-c']].map(Number))).kind), ['one', 'none', 'many']);
  /* five pairs of x + y = 4 */
  const p = [...chain[0][0].svg.matchAll(/data-x="(\d)" data-y="(\d)"/g)].map((x) => +x[1] + +x[2]); same(p, [4, 4, 4, 4, 4]);
  /* balances: y = 2x and x + y = 9 with x = 3: boxes, bags and unit weights */
  const n = (svg, c) => (svg.match(new RegExp('class="' + c + '"', 'g')) || []).length, [b1, b2, b3] = chain[2].map((c) => c.svg);
  same([n(b1, 'w-x'), n(b1, 'w-y'), n(b1, 'unit')], [3, 2, 9]); same([n(b2, 'w-x'), n(b2, 'unit')], [3, 9]); assert.equal(3 * n(b2, 'w-x'), 9); assert.equal(n(b3, 'unit'), 18);
  same(sol([[-2, 1, 0], [1, 1, 9]]), [3, 6]); same(sol([[1, -1, 1], [2, 3, 12]]), [3, 2]); same(sol([[2, 3, 13], [1, 2, 8]]), [2, 3]); same(sol([[1, 1, 36], [2, 4, 100]]), [22, 14]);
  const last = chain[4]; same([n(last[2].svg, 'hen'), n(last[2].svg, 'dog')], [22, 14]);
  const seg = [...last[1].svg.matchAll(/class="seg" data-legs="(\d+)"[^>]*? width="([\d.]+)"/g)].map((x) => [+x[1], +x[2]]); same(seg.map((s) => s[0]), [72, 28]); near(seg[0][1] / seg[1][1], 72 / 28, 0.001);
  /* clubs: 3 units per thousand, 30 per session; the meeting point is on both lines and carries no number */
  const svg = Q['m9-ls-apply-two-clubs'].figure.svg, l = (c) => svg.match(new RegExp('class="' + c + '" d="M([\\d.]+) ([\\d.]+) L([\\d.]+) ([\\d.]+)"')).slice(1).map(Number), A = l('club-a'), B = l('club-b');
  same([A, B].map((k) => [(196 - k[1]) / 3, (196 - k[3]) / 3, (k[2] - k[0]) / 30]), [[10, 10 + 5 * 9, 9], [20, 20 + 3 * 9, 9]]);
  const meet = svg.match(/class="club-meet" cx="([\d.]+)" cy="([\d.]+)"/).slice(1).map(Number); same([(meet[0] - 62) / 30, (196 - meet[1]) / 3], [5, 35]);
  same(H.numbersIn(H.svgWords(svg, 'vi')).sort(), [10, 20]);
});
test('rule 91 on every figure and every widget state', () => {
  H.rule91Negatives();
  assert.ok(figs.length >= 25); figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
  states().svgs.forEach((svg, i) => H.checkRule91Svg(svg, 'widget ' + i));
});

/* ================= 4. the widget ================= */
const TASKS = ['cross', 'parallel', 'same', 'steps'], ALL = [0, 1, 2, 3];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => Array.from(m.GAMES[g].cases, (c) => c.answer);
/** all states seen by the child: before, after a right guess, after each wrong guess */
function states() {
  const text = [], svgs = [];
  ALL.forEach((g) => ALL.forEach((c) => ALL.forEach((p) => {
    const w = H.mount(), snap = () => { svgs.push(w.svg()); text.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
    press(w, 'mode', g); press(w, 'case', c); if (!p) snap(); press(w, 'pick', p); snap();
  })));
  return { text, svgs };
}

test('games: one right option each, worked out here', () => {
  const [cross, par, eqs, add] = m.GAMES.map((g) => g.cases), v = (e) => [e.a, e.b, e.c], place = (c) => c.options.map((o, i) => i);
  cross.forEach((c) => {
    const [x, y] = sol(c.to.map(v)); same(place(c).filter((i) => c.options[i][0] === x && c.options[i][1] === y), [c.answer], c.id);
    c.options.forEach((o, i) => assert.equal(c.to.every((e) => e.a * o[0] + e.b * o[1] === e.c), i === c.answer, c.id));
    assert.equal(c.from.filter((e, i) => e.c !== c.to[i].c).length, 1); c.from.forEach((e, i) => same([e.a, e.b], [c.to[i].a, c.to[i].b]));
    assert.ok([...sol(c.from.map(v)), x, y].every((k) => Math.abs(k) < 6), 'inside the picture');
  });
  [[par, 'none'], [eqs, 'many']].forEach(([list, want]) => list.forEach((c) => same(place(c).filter((i) => cramer(...v(c.eq), ...v(m.fill(c, c.options[i]))).kind === want), [c.answer], c.id)));
  par.concat(eqs).forEach((c) => c.options.forEach((o) => { const e = m.fill(c, o), r = cramer(...v(c.eq), ...v(e)); assert.ok(m.linePoints(e.a, e.b, e.c), c.id + ' ' + o + ' is visible'); if (r.kind === 'one') assert.ok(Math.abs(ratio(r.x)) < 6 && Math.abs(ratio(r.y)) < 6, c.id + ' ' + o); }));
  add.forEach((c) => { const s = [0, 1, 2].map((k) => c.k[0] * v(c.eqs[0])[k] + c.k[1] * v(c.eqs[1])[k]); c.options.forEach((o, i) => assert.equal(o.every((x, k) => x === s[k]), i === c.answer, c.id)); assert.ok((s[0] === 0) !== (s[1] === 0), 'one unknown goes'); });
  /* the back-substituted values written in the explanations */
  add.forEach((c) => { const [x, y] = sol(c.eqs.map(v)), got = (t) => Number(c.why.vi.match(new RegExp('(?:.*)' + t + ' = (−?\\d+)'))[1].replace(MINUS, '-')); same([got('x'), got('y')], [x, y], c.id); });
  same([m.blank(par[0]), m.blank(par[1]), m.blank(eqs[0])], ['2x + □y = 2', '□x + 2y = 4', '−4x + 2y = □']);
});

test('nothing is done at the start; the right path does each task after 3 systems, as the task text says', () => {
  const w = H.mount(); same(w.calls, []);
  S.explore.tasks.forEach((t, g) => { assert.match(t.text.vi, /ngay lần đầu ở 3 hệ/); assert.ok(t.text.vi.includes(m.GAMES[g].name.vi) && t.text.en.includes(m.GAMES[g].name.en)); });
  ALL.forEach((g) => { const a = answers(g); press(w, 'mode', g); guess(w, 0, a[0]); press(w, 'pick', a[0]); guess(w, 0, a[0]); guess(w, 1, a[1]); assert.ok(!w.calls.includes(TASKS[g])); guess(w, 2, a[2]); assert.ok(w.calls.includes(TASKS[g])); });
  same(Array.from(new Set(w.calls)), TASKS);
});

test('the result is hidden before the guess', () => {
  ALL.forEach((g) => ALL.forEach((c) => {
    const w = H.mount(); press(w, 'mode', g); press(w, 'case', c); const k = m.GAMES[g].cases[c], n = grids(w.svg())[0];
    assert.equal(n.lines.length, g === 1 || g === 2 ? 1 : 2); assert.ok(!w.says('vi').includes(k.why.vi));
    press(w, 'pick', k.answer); assert.ok(w.says('vi').includes(k.why.vi)); assert.ok(grids(w.svg())[0].lines.length > n.lines.length);
  }));
});

test('a wrong first guess locks the system; right ones stay; all wrong finishes nothing and is never stuck', () => {
  ALL.forEach((g) => {
    const a = answers(g); let w = H.mount(); press(w, 'mode', g);
    guess(w, 0, (a[0] + 1) % 4); press(w, 'pick', a[0]); assert.match(w.says('vi'), /đã hiện kết quả/); guess(w, 0, a[0]); assert.equal(find(w, 'case', 0).getAttribute('data-mark'), 'lock');
    guess(w, 1, a[1]); assert.match(w.says('vi'), /đã mở lại/); guess(w, 2, a[2]); same(w.calls, []); guess(w, 0, a[0]); same(w.calls, [TASKS[g]]);
    w = H.mount(); press(w, 'mode', g); guess(w, 0, a[0]); [1, 2, 3].forEach((c) => guess(w, c, (a[c] + 1) % 4));
    assert.match(w.says('vi'), /còn lại đã mở lại/); assert.equal(find(w, 'case', 0).getAttribute('data-mark'), 'ok'); same(w.calls, []);
    guess(w, 1, a[1]); guess(w, 2, a[2]); same(w.calls, [TASKS[g]]);
  });
});

test('blind pressing does not finish a task; no simple rhythm of places reaches the target', () => {
  [[0, 1, 2, 3], [3, 2, 1, 0]].forEach((order) => {
    ALL.forEach((p) => { const w = H.mount(); ALL.forEach((g) => { press(w, 'mode', g); order.forEach((c) => guess(w, c, p)); }); same(w.calls, [], 'same place ' + p); });
    [ALL, [3, 2, 1, 0]].forEach((picks) => { const w = H.mount(); ALL.forEach((g) => { press(w, 'mode', g); order.forEach((c) => { press(w, 'case', c); picks.forEach((p) => press(w, 'pick', p)); }); }); same(w.calls, [], 'every button once'); });
  });
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  ALL.forEach((g) => assert.ok(most(answers(g), 4) < m.NEED, String(answers(g)))); assert.ok(most([0, 1, 2, 3], 4) >= 3, 'negative');
  assert.equal(new Set(ALL.map((g) => answers(g).join())).size, 4);
});

test('buttons are made once; negative: a widget that never locks is caught', () => {
  const w = H.mount(), before = w.buttons(); guess(w, 0, 0); press(w, 'mode', 3); guess(w, 1, 1);
  const now = w.buttons(); assert.equal(now.length, before.length); now.forEach((b, i) => assert.equal(b, before[i]));
  const x = H.mount((s) => s.replace('lock[id] = true;', '')); guess(x, 0, (answers(0)[0] + 1) % 4); press(x, 'case', 0); assert.notEqual(find(x, 'case', 0).getAttribute('data-mark'), 'lock');
});

test('no answer and no system of a question is seen before it', () => {
  const st = states().text;
  /* Small whole numbers are on every screen of a lesson on systems, so shared digits mean nothing (skipData). The numeric answers 7, 5, 16 may also stand
   * in lines such as x + y = 5; what counts is that the whole system of a question never appears earlier, checked just below. */
  H.checkSeenBefore(lesson, st, 'p-read', () => true, /^(vi|en) (p-find-y|a-tickets|a-shop): "(5|7|16)" already in /);
  const key = (e) => { const p = parse(e), k = p.find((v) => Math.abs(v) > 1e-9); return p.map((v) => (v / k + 0).toFixed(4)).join(); };
  ['vi', 'en'].forEach((l) => {
    const words = (o) => { const out = []; (function walk(v) { if (typeof v === 'string') { if (v.startsWith('<svg')) out.push(...Array.from(v.matchAll(/<text\b[^>]*>([^<]*)</g), (x) => x[1])); } else if (v && typeof v === 'object') { if (typeof v[l] === 'string') out.push(v[l]); else Object.values(v).forEach(walk); } })(o); return out.join(' ; '); };
    const scenes = [S.hook, ...S.why.blocks.map((b) => b.question || b), S.summary, ...S.practice.questions, ...S.apply.questions], sets = st.map((x) => new Set(eqsIn(x[l]).map(key)));
    const has = (sys) => sets.some((set) => sys.every((e) => set.has(key(e))));
    scenes.forEach((sc) => { if (sc.prompt && sc.id) { const sys = eqsIn(sc.prompt[l]).slice(0, 2); if (sys.length) assert.ok(!has(sys), l + ' ' + sc.id + ' ' + sys); } sets.push(new Set(eqsIn(words(sc)).map(key))); });
    [['x + y = 4', 'x − y = 2'], ['x + y = 36', '2x + 4y = 100'], ['3x + y = −5', 'x − y = 1'], ['5x − 2y = 4', '5x + 3y = 19']].forEach((sys) => assert.ok(has(sys), 'negative: a system that was shown is found: ' + sys));
  });
});
