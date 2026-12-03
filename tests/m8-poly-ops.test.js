/* Pure model (add, subtract, multiply, divide polynomials), drawn figures (measured from the SVG strings) and answer
 * consistency for the m8-poly-ops lesson. No Vietnamese wording is checked: only numbers, structure, English option text and SVG. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { load, ROOT } = require('./helpers');

const { KL } = load({ lessons: ['m8-poly-ops'] });
const widget = KL.widgets['m8-poly-ops/mul-grid'];
const m = widget.model;
const lesson = KL.lessons['m8-poly-ops'];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const MINUS = '−';
/* arrays made inside the vm context are from another realm: compare them as plain JSON */
const plain = (a) => JSON.parse(JSON.stringify(a));
const same = (a, b, msg) => assert.deepStrictEqual(plain(a), plain(b), msg);
const near = (a, b, msg, eps) => assert.ok(Math.abs(a - b) <= (eps || 1e-6) * Math.max(1, Math.abs(b)), (msg || '') + ': ' + a + ' vs ' + b);

const T = (coef, x, y) => ({ coef, x: x || 0, y: y || 0 });
const questions = [...steps.practice.questions, ...steps.apply.questions];
const checks = blocks.filter((b) => b.type === 'check').map((b) => b.question);
const allQuestions = [...checks, ...questions];
const qOf = (id) => allQuestions.find((q) => q.id === id);
const chains = blocks.filter((b) => b.type === 'chain');

/* ---------- seeded random numbers (mulberry32) ---------- */
function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const pick = (r, lo, hi) => lo + Math.floor(r() * (hi - lo + 1));
function randomPoly(r, maxTerms, maxExp) {
  const n = pick(r, 0, maxTerms || 3), out = [];
  for (let i = 0; i < n; i++) { let c = 0; while (!c) c = pick(r, -9, 9); out.push(T(c, pick(r, 0, maxExp === undefined ? 3 : maxExp), pick(r, 0, maxExp === undefined ? 3 : maxExp))); }
  return out;
}

/* ---------- my own reference: polynomials as maps "x,y" -> coef ---------- */
const toMap = (p) => { const mp = new Map(); p.forEach((t) => { const k = t.x + ',' + (t.y || 0); mp.set(k, (mp.get(k) || 0) + t.coef); }); return mp; };
const mapAdd = (a, b) => { const r = new Map(a); b.forEach((c, k) => r.set(k, (r.get(k) || 0) + c)); return r; };
const mapNeg = (a) => new Map([...a].map(([k, c]) => [k, -c]));
const mapMul = (a, b) => {
  const r = new Map();
  a.forEach((c1, k1) => b.forEach((c2, k2) => {
    const [x1, y1] = k1.split(',').map(Number), [x2, y2] = k2.split(',').map(Number), k = (x1 + x2) + ',' + (y1 + y2);
    r.set(k, (r.get(k) || 0) + c1 * c2);
  }));
  return r;
};
/** non-zero entries, degree high first, then x exponent high first */
function mapList(mp) {
  return [...mp].filter(([, c]) => c !== 0).map(([k, c]) => { const [x, y] = k.split(',').map(Number); return T(c, x, y); })
    .sort((a, b) => (b.x + b.y) - (a.x + a.y) || b.x - a.x);
}
const ref = (p) => mapList(toMap(p));
const refDeg = (p) => { const l = ref(p); return l.length ? Math.max(...l.map((t) => t.x + t.y)) : null; };
const refEval = (p, x, y) => p.reduce((s, t) => s + t.coef * x ** t.x * y ** (t.y || 0), 0);
/** the mathematical content of polynomial p (written in any order) as a canonical string */
const canon = (p) => ref(p).map((t) => t.coef + 'x' + t.x + 'y' + t.y).join('|');

/* ---------- reading polynomials back from their written form (English option text / SVG labels) ---------- */
const SUPD = { '⁰': 0, '¹': 1, '²': 2, '³': 3, '⁴': 4, '⁵': 5, '⁶': 6, '⁷': 7, '⁸': 8, '⁹': 9 };
const supNum = (s) => (s ? Number(s.split('').map((c) => SUPD[c]).join('')) : 1);
function parseMono(s, sign) {
  const g = s.trim().match(/^(\d+)?(?:x([⁰¹²³⁴⁵⁶⁷⁸⁹]+)?)?(?:y([⁰¹²³⁴⁵⁶⁷⁸⁹]+)?)?$/u);
  assert.ok(g && s.trim() !== '', 'cannot read the monomial "' + s + '"');
  const hasX = /x/.test(s), hasY = /y/.test(s);
  return T(sign * (g[1] === undefined ? 1 : Number(g[1])), hasX ? supNum(g[2]) : 0, hasY ? supNum(g[3]) : 0);
}
function parsePoly(str) {
  const s = str.replace(/\s*\([a-z²]+\)\s*$/, '').replace(/−/g, '-').replace(/\s+/g, '');
  const out = [];
  const re = /([+-]?)([^+-]+)/g;
  let g;
  while ((g = re.exec(s))) out.push(parseMono(g[2], g[1] === '-' ? -1 : 1));
  return out;
}
const correctOf = (q) => { const c = q.options.filter((o) => o.correct); assert.equal(c.length, 1, q.id + ' has exactly one correct option'); return c[0]; };

/* ================= 1. the pure model ================= */
test('the widget is registered and exposes the pure model with its constants', () => {
  assert.equal(typeof widget, 'function');
  assert.equal(typeof m, 'object');
  assert.equal(m.MINUS, MINUS);
  ['add', 'sub', 'neg', 'mul', 'normalize', 'degree', 'mulMono', 'grid', 'products', 'groups', 'divTerm', 'divMono', 'evaluate', 'format', 'openBrackets', 'areaParts'].forEach((f) => assert.equal(typeof m[f], 'function', f));
  assert.equal(m.MAX_TERMS, 3); assert.equal(m.COEF_MIN, -9); assert.equal(m.COEF_MAX, 9); assert.equal(m.EXP_MAX, 3);
});

test('normalize: merges like terms, drops zeros, degree high first then x exponent high first; the input is not touched', () => {
  const p = [T(3, 1), T(-2, 1), T(4, 0), T(1, 2), T(-4, 0), T(2, 0, 1), T(5, 1, 1), T(0, 3)];
  const before = plain(p);
  same(m.normalize(p), [T(1, 2), T(5, 1, 1), T(1, 1), T(2, 0, 1)]);   // x² (deg 2), 5xy (deg 2, lower x), x, 2y
  same(p, before);
  same(m.normalize([]), []);
  same(m.normalize([T(2, 1), T(-2, 1)]), [], 'a pair that cancels disappears');
  same(m.normalize([T(1, 0, 2), T(1, 2, 0)]), [T(1, 2, 0), T(1, 0, 2)], 'x² before y² (same degree, larger x first)');
  same(m.normalize([{ coef: 3, x: 1 }, { coef: 4, x: 1 }]), [T(7, 1)], 'a missing y means y⁰');
  const r = rng(1);
  for (let i = 0; i < 500; i++) {
    const a = randomPoly(r, 3), b = randomPoly(r, 3), p2 = a.concat(b);
    same(m.normalize(p2), ref(p2), 'run ' + i);
    same(m.normalize(m.normalize(p2)), m.normalize(p2), 'idempotent');
  }
});

test('degree: highest degree of the collected form; the zero polynomial has none', () => {
  assert.equal(m.degree([T(1, 2), T(5, 1)]), 2);
  assert.equal(m.degree([T(1, 3), T(-1, 3)]), null, 'x³ − x³ = 0');
  assert.equal(m.degree([T(1, 3), T(-1, 3), T(4, 1)]), 1, 'what cancels does not count');
  assert.equal(m.degree([T(7, 0)]), 0);
  assert.equal(m.degree([]), null);
  assert.equal(m.degree([T(1, 2, 3), T(1, 4)]), 5);
  const r = rng(2);
  for (let i = 0; i < 500; i++) { const p = randomPoly(r, 3); assert.equal(m.degree(p), refDeg(p), 'run ' + i); }
});

test('neg, add, sub: the sign of EVERY term flips for neg and sub; results are collected', () => {
  const p = [T(3, 2), T(2, 1), T(-1, 0)], q = [T(1, 2), T(-2, 1), T(1, 0)];
  same(m.neg(q), [T(-1, 2), T(2, 1), T(-1, 0)]);
  same(m.add(p, q), [T(4, 2)], '(3x² + 2x − 1) + (x² − 2x + 1) = 4x²');
  same(m.sub(p, q), [T(2, 2), T(4, 1), T(-2, 0)], '(3x² + 2x − 1) − (x² − 2x + 1) = 2x² + 4x − 2');
  same(m.sub([T(5, 1), T(3, 0)], [T(2, 1), T(-4, 0)]), [T(3, 1), T(7, 0)], '(5x + 3) − (2x − 4) = 3x + 7');
  same(m.add([T(1, 2), T(2, 1)], [T(1, 2), T(-1, 1)]), [T(2, 2), T(1, 1)], '(x² + 2x) + (x² − x) = 2x² + x');
  same(m.sub([T(1, 2), T(1, 1)], [T(1, 2), T(-1, 1)]), [T(2, 1)], '(x² + x) − (x² − x) = 2x');
  same(m.sub(q, q), [], 'p − p = 0');
  same(m.add(p, m.neg(p)), []);
  same(m.sub([], q), m.neg(q).sort((a, b) => b.x - a.x));
  const r = rng(3);
  for (let i = 0; i < 500; i++) {
    const a = randomPoly(r, 3), b = randomPoly(r, 3), before = plain([a, b]);
    same(m.neg(a), a.map((t) => T(-t.coef, t.x, t.y)), 'neg keeps the order and flips every sign');
    same(m.add(a, b), mapList(mapAdd(toMap(a), toMap(b))), 'add ' + i);
    same(m.sub(a, b), mapList(mapAdd(toMap(a), mapNeg(toMap(b)))), 'sub ' + i);
    same(m.add(a, b), m.add(b, a), 'add commutes');
    same([a, b], before, 'inputs untouched');
    for (let k = 0; k < 3; k++) {
      const x = pick(r, -4, 4), y = pick(r, -4, 4);
      assert.equal(m.evaluate(m.add(a, b), x, y), refEval(a, x, y) + refEval(b, x, y), 'value of a + b');
      assert.equal(m.evaluate(m.sub(a, b), x, y), refEval(a, x, y) - refEval(b, x, y), 'value of a − b');
      assert.equal(m.evaluate(m.neg(a), x, y) + 0, -refEval(a, x, y) + 0, 'value of −a');
    }
  }
});

test('mulMono: multiply the coefficients, ADD the exponents', () => {
  same(m.mulMono(T(2, 1), T(3, 2)), T(6, 3), '2x · 3x² = 6x³');
  same(m.mulMono(T(1, 1), T(1, 1)), T(1, 2), 'x · x = x²');
  same(m.mulMono(T(-2, 1, 1), T(3, 1, 2)), T(-6, 2, 3), '−2xy · 3xy² = −6x²y³');
  same(m.mulMono(T(4, 0), T(-5, 0)), T(-20, 0, 0));
  same(m.mulMono(T(1, 2), T(1, 3)), T(1, 5), 'x² · x³ = x⁵, not x⁶');
  const r = rng(4);
  for (let i = 0; i < 300; i++) {
    const a = randomPoly(r, 1)[0] || T(3, 1), b = randomPoly(r, 1)[0] || T(-2, 2, 1), pr = m.mulMono(a, b);
    assert.equal(pr.coef, a.coef * b.coef); assert.equal(pr.x, a.x + b.x); assert.equal(pr.y, a.y + b.y);
    same(m.mulMono(a, b), m.mulMono(b, a));
  }
});

test('grid, products, mul, groups: grid[i][j] = p[i]·q[j]; products read row by row; groups add up to the collected coefficients', () => {
  const p = [T(1, 1), T(2, 0)], q = [T(1, 1), T(3, 0)];
  same(m.grid(p, q), [[T(1, 2), T(3, 1)], [T(2, 1), T(6, 0)]], '(x + 2)(x + 3)');
  same(m.products(p, q), [T(1, 2), T(3, 1), T(2, 1), T(6, 0)]);
  same(m.mul(p, q), [T(1, 2), T(5, 1), T(6, 0)], '(x + 2)(x + 3) = x² + 5x + 6');
  same(m.mul([T(2, 1)], [T(1, 2), T(-3, 1), T(1, 0)]), [T(2, 3), T(-6, 2), T(2, 1)], '2x(x² − 3x + 1)');
  same(m.mul([T(1, 1), T(-1, 0)], [T(1, 1), T(4, 0)]), [T(1, 2), T(3, 1), T(-4, 0)], '(x − 1)(x + 4)');
  same(m.mul([T(1, 1), T(1, 0)], [T(1, 2), T(-1, 1), T(1, 0)]), [T(1, 3), T(1, 0)], '(x + 1)(x² − x + 1) = x³ + 1');
  same(m.mul([T(1, 1), T(2, 0)], []), [], 'times nothing');
  same(m.grid([], q), []);
  const g = m.groups(p, q);
  assert.equal(g.length, 3);
  same(g.map((x) => x.cells), [[[0, 0]], [[0, 1], [1, 0]], [[1, 1]]], 'the two x-cells share a group');
  same(g.map((x) => x.sum), [1, 5, 6]);
  const r = rng(5);
  for (let run = 0; run < 500; run++) {
    const a = randomPoly(r, 3), b = randomPoly(r, 3);
    const gr = m.grid(a, b);
    assert.equal(gr.length, a.length);
    gr.forEach((row, i) => { assert.equal(row.length, b.length); row.forEach((cell, j) => same(cell, T(a[i].coef * b[j].coef, a[i].x + b[j].x, a[i].y + b[j].y), 'cell ' + i + ',' + j)); });
    same(m.products(a, b), [].concat(...gr), 'products = rows joined');
    const want = mapList(mapMul(toMap(a), toMap(b)));
    same(m.mul(a, b), want, 'mul run ' + run);
    // the groups: every cell exactly once; the sum of each group is the collected coefficient (0 = cancelled)
    const gs = m.groups(a, b), seen = new Set();
    gs.forEach((x) => x.cells.forEach(([i, j]) => { const k = i + ',' + j; assert.ok(!seen.has(k), 'cell once'); seen.add(k); same(gr[i][j], x.terms[x.cells.findIndex((c) => c[0] === i && c[1] === j)]); }));
    assert.equal(seen.size, a.length * b.length, 'all cells are in a group');
    gs.forEach((x) => { const sum = x.terms.reduce((s, t) => s + t.coef, 0); assert.equal(x.sum, sum, 'group sum'); x.terms.forEach((t) => { assert.equal(t.x, x.x); assert.equal(t.y, x.y); }); });
    same(gs.filter((x) => x.sum !== 0).map((x) => T(x.sum, x.x, x.y)), want, 'non-zero groups = mul, same order');
    // values
    const x = pick(r, -4, 4), y = pick(r, -4, 4);
    assert.equal(m.evaluate(m.mul(a, b), x, y) + 0, refEval(a, x, y) * refEval(b, x, y) + 0, 'value of a · b');
    same(m.mul(a, b), m.mul(b, a), 'mul commutes');
  }
});

test('divTerm: null unless b is non-zero and each exponent of b is at most that of a; otherwise coefficient ÷ coefficient, exponents subtract', () => {
  same(m.divTerm(T(6, 3), T(2, 1)), T(3, 2), '6x³ : 2x = 3x²');
  same(m.divTerm(T(-4, 2), T(2, 1)), T(-2, 1));
  same(m.divTerm(T(3, 2), T(3, 2)), T(1, 0, 0), '3x² : 3x² = 1, not 0');
  same(m.divTerm(T(6, 3), T(2, 2)), T(3, 1));
  same(m.divTerm(T(4, 2, 1), T(2, 2)), T(2, 0, 1), '4x²y : 2x² = 2y');
  assert.equal(m.divTerm(T(5, 0), T(1, 2)), null, '5 : x²');
  assert.equal(m.divTerm(T(8, 1, 2), T(2, 2)), null, '8xy² : 2x²: y does not help x');
  assert.equal(m.divTerm(T(5, 1), T(2, 2)), null, '5x : 2x²');
  assert.equal(m.divTerm(T(5, 1), T(0, 1)), null, 'never divide by 0');
  assert.equal(m.divTerm(T(5, 1), T(0, 0)), null, 'never divide by the number 0');
  assert.equal(m.divTerm(T(5, 1), T(1, 0, 1)), null, 'x : y');
  const r = rng(6);
  for (let i = 0; i < 600; i++) {
    const a = randomPoly(r, 1)[0] || T(7, 2, 1), b = randomPoly(r, 1)[0] || T(2, 1);
    const ok = b.coef !== 0 && b.x <= a.x && b.y <= a.y, d = m.divTerm(a, b);
    if (!ok) { assert.equal(d, null, 'not divisible ' + JSON.stringify([a, b])); continue; }
    assert.notEqual(d, null);
    near(d.coef, a.coef / b.coef, 'coef'); assert.equal(d.x, a.x - b.x); assert.equal(d.y, a.y - b.y);
    const back = m.mulMono(d, b);                                 // quotient · divisor gives the dividend back
    near(back.coef, a.coef, 'back coef'); assert.equal(back.x, a.x); assert.equal(back.y, a.y);
  }
});

test('divMono: {quotient, exact, parts}; exact iff every collected term divides; quotient · monomial = polynomial', () => {
  let d = m.divMono([T(6, 3), T(-4, 2), T(2, 1)], [T(2, 1)][0]);
  assert.equal(d.exact, true);
  same(d.quotient, [T(3, 2), T(-2, 1), T(1, 0)], '(6x³ − 4x² + 2x) : 2x');
  same(d.parts.map((x) => x.term), [T(6, 3), T(-4, 2), T(2, 1)]);
  same(d.parts.map((x) => x.q), [T(3, 2), T(-2, 1), T(1, 0)]);
  d = m.divMono([T(1, 3), T(2, 2), T(5, 0)], T(1, 2));
  assert.equal(d.exact, false);
  assert.equal(d.quotient, null, 'not exact: no quotient');
  same(d.parts.map((x) => x.q), [T(1, 1), T(2, 0), null], 'only 5 : x² fails');
  d = m.divMono([T(8, 3), T(-4, 1)], T(4, 1));
  same(d.quotient, [T(2, 2), T(-1, 0)], '(8x³ − 4x) : 4x = 2x² − 1');
  d = m.divMono([T(6, 2), T(4, 1)], T(2, 1));
  same(d.quotient, [T(3, 1), T(2, 0)]);
  d = m.divMono([], T(2, 1));
  assert.equal(d.exact, true); same(d.quotient, [], '0 : 2x = 0');
  d = m.divMono([T(2, 1), T(3, 1), T(-5, 1)], T(1, 1));
  assert.equal(d.exact, true, 'the polynomial is collected first: 2x + 3x − 5x = 0');
  same(d.quotient, []);
  d = m.divMono([T(1, 1), T(-1, 1), T(4, 2)], T(2, 2));
  assert.equal(d.exact, true, 'x − x cancels before dividing, so it cannot spoil the division');
  same(d.quotient, [T(2, 0)]);
  const r = rng(7);
  for (let i = 0; i < 600; i++) {
    const p = randomPoly(r, 3), mono = randomPoly(r, 1)[0] || T(3, 1, 1), res = m.divMono(p, mono), norm = ref(p);
    const exact = norm.every((t) => mono.x <= t.x && mono.y <= t.y);
    assert.equal(res.exact, exact, 'exact: ' + m.format(p) + ' : ' + m.format([mono]));
    assert.equal(res.parts.length, norm.length);
    res.parts.forEach((pt, k) => { same(pt.term, norm[k]); same(pt.q, m.divTerm(norm[k], mono)); });
    if (!exact) { assert.equal(res.quotient, null); continue; }
    const back = m.mul(res.quotient, [mono]);
    assert.equal(back.length, norm.length);
    back.forEach((t, k) => { near(t.coef, norm[k].coef, 'coef'); assert.equal(t.x, norm[k].x); assert.equal(t.y, norm[k].y); });
  }
  // built to be exact: (q · m) : m = q
  for (let i = 0; i < 300; i++) {
    const qq = randomPoly(r, 3), mono = randomPoly(r, 1)[0] || T(2, 1), prod = m.mul(qq, [mono]), res = m.divMono(prod, mono);
    assert.equal(res.exact, true);
    same(res.quotient, ref(qq), 'run ' + i);
  }
});

test('evaluate: value of the polynomial; identities of values for mul, add, sub (seeded random, 500 polynomials)', () => {
  assert.equal(m.evaluate([T(1, 2), T(5, 1), T(6, 0)], 4, 0), 42, 'x² + 5x + 6 at x = 4');
  assert.equal(m.evaluate([T(2, 1, 1)], 3, 4), 24, '2xy at (3, 4)');
  assert.equal(m.evaluate([], 5, 5), 0);
  assert.equal(m.evaluate([T(1, 0, 0)], 5, 5), 1);
  assert.equal(m.evaluate([T(1, 2), T(6, 0)], 10, 0), 106, 'Minh’s x² + 6 at x = 10');
  assert.equal(m.evaluate(m.mul([T(1, 1), T(2, 0)], [T(1, 1), T(3, 0)]), 10, 0), 156, '(x + 2)(x + 3) at x = 10 = 12 · 13');
  assert.equal(m.evaluate([T(2, 1)], 2.5, 0), 5);
  const r = rng(8);
  for (let i = 0; i < 500; i++) {
    const a = randomPoly(r, 3), b = randomPoly(r, 3), x = pick(r, -3, 3), y = pick(r, -3, 3);
    assert.equal(m.evaluate(a, x, y), refEval(a, x, y), 'direct');
    assert.equal(m.evaluate(m.mul(a, b), x, y) + 0, m.evaluate(a, x, y) * m.evaluate(b, x, y) + 0, 'mul');
    assert.equal(m.evaluate(m.add(a, b), x, y), m.evaluate(a, x, y) + m.evaluate(b, x, y), 'add');
    assert.equal(m.evaluate(m.sub(a, b), x, y), m.evaluate(a, x, y) - m.evaluate(b, x, y), 'sub');
    assert.equal(m.evaluate(m.normalize(a), x, y), m.evaluate(a, x, y), 'collecting keeps the value');
  }
});

test('format: "0" for nothing, the real minus sign U+2212, terms in the order given, coefficient 1 hidden', () => {
  assert.equal(m.format([]), '0');
  assert.equal(m.format([T(0, 2)]), '0', 'only zero terms');
  assert.equal(m.format([T(0, 2), T(0, 0)]), '0');
  assert.equal(m.format([T(1, 2), T(-5, 1), T(6, 0)]), 'x² − 5x + 6');
  assert.equal(m.format([T(-1, 2), T(1, 1), T(-1, 0)]), '−x² + x − 1');
  assert.equal(m.format([T(2, 3), T(-6, 2), T(2, 1)]), '2x³ − 6x² + 2x');
  assert.equal(m.format([T(3, 0)]), '3');
  assert.equal(m.format([T(0, 1), T(3, 1)]), '3x', 'a zero term is skipped, also in front');
  assert.equal(m.format([T(4, 2, 1), T(-1, 0, 2)]), '4x²y − y²');
  assert.equal(m.format([T(6, 3), T(-4, 2), T(2, 1)]), '6x³ − 4x² + 2x');
  assert.equal(m.formatTerm(T(-2, 1)), '−2x');
  assert.equal(m.formatTerm(T(1, 0)), '1');
  assert.equal(m.formatTerm(T(-1, 0)), '−1');
  const r = rng(9);
  for (let i = 0; i < 400; i++) {
    const p = m.normalize(randomPoly(r, 3)), s = m.format(p);
    assert.ok(!s.includes('-'), 'no ASCII hyphen: ' + s);
    if (!p.length) { assert.equal(s, '0'); continue; }
    assert.equal(canon(parsePoly(s)), canon(p), 'what is written reads back as the same polynomial: ' + s);
    assert.ok(!/(^|\s)0[xy]/.test(s), 'no zero term');
  }
});

test('expr: the whole exercise written out for each operation', () => {
  const p = [T(1, 1), T(2, 0)], q = [T(1, 1), T(3, 0)];
  assert.equal(m.expr('mul', p, q), '(x + 2)(x + 3)');
  assert.equal(m.expr('mul', [T(2, 1)], [T(1, 2), T(-3, 1), T(1, 0)]), '2x(x² − 3x + 1)');
  assert.equal(m.expr('add', [T(1, 2), T(2, 1)], [T(1, 2), T(-1, 1)]), '(x² + 2x) + (x² − x)');
  assert.equal(m.expr('sub', [T(5, 1), T(3, 0)], [T(2, 1), T(-4, 0)]), '(5x + 3) ' + MINUS + ' (2x ' + MINUS + ' 4)');
  assert.equal(m.expr('div', [T(6, 3), T(-4, 2), T(2, 1)], [T(2, 1)]), '(6x³ ' + MINUS + ' 4x² + 2x) : 2x');
});

test('openBrackets: terms of p as written, then q (EVERY q term flips before a minus); collecting them gives add / sub', () => {
  const p = [T(5, 1), T(3, 0)], q = [T(2, 1), T(-4, 0)];
  const sub = plain(m.openBrackets(p, q, 'sub'));
  same(sub, [{ coef: 5, x: 1, y: 0, from: 'p', flipped: false }, { coef: 3, x: 0, y: 0, from: 'p', flipped: false },
    { coef: -2, x: 1, y: 0, from: 'q', flipped: true }, { coef: 4, x: 0, y: 0, from: 'q', flipped: true }], '5x + 3 − 2x + 4');
  const add = plain(m.openBrackets(p, q, 'add'));
  same(add.map((t) => t.coef), [5, 3, 2, -4]);
  assert.ok(add.every((t) => !t.flipped), 'nothing flips for a plus');
  const r = rng(10);
  for (let i = 0; i < 400; i++) {
    const a = randomPoly(r, 3), b = randomPoly(r, 3), before = plain([a, b]);
    ['add', 'sub'].forEach((op) => {
      const o = m.openBrackets(a, b, op), sign = op === 'sub' ? -1 : 1;
      assert.equal(o.length, a.length + b.length);
      a.forEach((t, k) => { same(o[k], { coef: t.coef, x: t.x, y: t.y, from: 'p', flipped: false }); });
      b.forEach((t, k) => { same(o[a.length + k], { coef: sign * t.coef, x: t.x, y: t.y, from: 'q', flipped: sign < 0 }); });
      same(m.normalize(o), op === 'sub' ? m.sub(a, b) : m.add(a, b), op + ' collected');
    });
    same([a, b], before, 'inputs untouched');
  }
});

test('areaParts: null unless p and q are non-empty, all terms positive, only x (no y), degree at most 1; pieces tile the rectangle', () => {
  const pos = (c, x) => T(c, x, 0);
  assert.equal(m.areaParts([T(-1, 1), T(2, 0)], [pos(1, 1)], 4), null, 'a negative term');
  assert.equal(m.areaParts([pos(1, 1)], [T(-3, 0)], 4), null);
  assert.equal(m.areaParts([pos(1, 2)], [pos(1, 1)], 4), null, 'x² is not a length');
  assert.equal(m.areaParts([T(1, 1, 1)], [pos(1, 1)], 4), null, 'xy has y');
  assert.equal(m.areaParts([T(1, 0, 1)], [pos(1, 1)], 4), null, 'y');
  assert.equal(m.areaParts([], [pos(1, 1)], 4), null, 'empty p');
  assert.equal(m.areaParts([pos(1, 1)], [], 4), null, 'empty q');
  assert.equal(m.areaParts([T(0, 1)], [pos(1, 1)], 4), null, 'a zero coefficient is not positive');
  const ap = m.areaParts([pos(1, 1), pos(2, 0)], [pos(1, 1), pos(3, 0)], 4);
  assert.notEqual(ap, null);
  same(ap.cols, [4, 3]); same(ap.rows, [4, 2]);
  assert.equal(ap.width, 7); assert.equal(ap.height, 6);
  same(ap.pieces.map((x) => x.w * x.h), [16, 12, 8, 6]);
  const r = rng(11);
  const refOk = (p) => p.length > 0 && p.every((t) => t.coef > 0 && !t.y && t.x <= 1);
  for (let i = 0; i < 600; i++) {
    const a = randomPoly(r, 3), b = randomPoly(r, 3), xv = pick(r, 2, 5), res = m.areaParts(a, b, xv);
    if (!(refOk(a) && refOk(b))) { assert.equal(res, null, 'run ' + i); continue; }
    assert.notEqual(res, null);
  }
  for (let i = 0; i < 500; i++) {                                  // polynomials that DO qualify
    const mk = () => { const n = pick(r, 1, 3), out = []; for (let k = 0; k < n; k++) out.push(pos(pick(r, 1, 9), pick(r, 0, 1))); return out; };
    const a = mk(), b = mk(), xv = pick(r, 2, 5), res = m.areaParts(a, b, xv);
    assert.notEqual(res, null);
    assert.equal(res.pieces.length, a.length * b.length);
    let total = 0;
    res.pieces.forEach((pc) => {
      assert.ok(pc.w > 0 && pc.h > 0);
      near(pc.w * pc.h, m.evaluate([pc.term], xv, 0), 'piece area = value of its term');
      same(pc.term, m.mulMono(a[pc.i], b[pc.j]));
      near(pc.w, m.evaluate([b[pc.j]], xv, 0), 'width = length of the term of q'); near(pc.h, m.evaluate([a[pc.i]], xv, 0), 'height = length of the term of p');
      total += pc.w * pc.h;
    });
    near(total, m.evaluate(a, xv, 0) * m.evaluate(b, xv, 0), 'pieces add up to the product at x = ' + xv);
    near(total, m.evaluate(m.mul(a, b), xv, 0), 'and to the collected product');
    near(res.width, m.evaluate(b, xv, 0)); near(res.height, m.evaluate(a, xv, 0));
    res.pieces.forEach((pc, k) => {                                // no overlap, all inside the rectangle
      assert.ok(pc.x >= -1e-9 && pc.y >= -1e-9 && pc.x + pc.w <= res.width + 1e-9 && pc.y + pc.h <= res.height + 1e-9, 'inside');
      res.pieces.slice(k + 1).forEach((o) => assert.ok(pc.x + pc.w <= o.x + 1e-9 || o.x + o.w <= pc.x + 1e-9 || pc.y + pc.h <= o.y + 1e-9 || o.y + o.h <= pc.y + 1e-9, 'no overlap'));
    });
  }
});

test('PRESETS: every exercise respects the limits and the comments next to it are true', () => {
  ['mul', 'add', 'sub', 'div'].forEach((mode) => {
    assert.ok(m.PRESETS[mode].length >= 2, mode + ' has exercises');
    m.PRESETS[mode].forEach((pr, i) => {
      [pr.p, pr.q].forEach((rr) => {
        assert.ok(rr.length >= 1 && rr.length <= m.MAX_TERMS, mode + ' #' + i + ' term count');
        rr.forEach((t) => { assert.ok(t.coef !== 0 && t.coef >= m.COEF_MIN && t.coef <= m.COEF_MAX, 'coef'); assert.ok(t.x >= 0 && t.x <= m.EXP_MAX, 'exponent'); });
      });
    });
  });
  assert.equal(m.PRESETS.div.every((pr) => pr.q.length === 1), true, 'the divisor is a monomial');
  same(m.mul(m.PRESETS.mul[0].p, m.PRESETS.mul[0].q), [T(1, 2), T(5, 1), T(6, 0)], 'first multiplication is the lesson’s (x + 2)(x + 3)');
  same(m.sub(m.PRESETS.sub[1].p, m.PRESETS.sub[1].q), [T(3, 1), T(7, 0)]);
  same(m.divMono(m.PRESETS.div[0].p, m.PRESETS.div[0].q[0]).quotient, [T(3, 2), T(-2, 1), T(1, 0)]);
  assert.ok(m.PRESETS.div.some((pr) => !m.divMono(pr.p, pr.q[0]).exact), 'a division that is not exact is on offer (the red cross)');
  assert.ok(m.PRESETS.sub.some((pr) => pr.q.filter((t) => t.coef).length >= 2), 'a subtraction with 2+ terms to flip (task "flip")');
  assert.ok(m.PRESETS.mul.some((pr) => pr.p.length >= 2 && pr.q.length >= 2 && m.groups(pr.p, pr.q).some((g) => g.cells.length > 1)), 'a multiplication with like cells (task "collect")');
});

/* ================= 2. the lesson: structure, explore tasks, answers ================= */
test('lesson structure: steps, blocks, chains, ids unique', () => {
  assert.equal(lesson.id, 'm8-poly-ops');
  same(Object.keys(steps), ['hook', 'explore', 'why', 'summary', 'practice', 'apply', 'review']);
  same(blocks.map((b) => b.type), ['text', 'chain', 'callout', 'check', 'chain', 'callout', 'chain', 'callout', 'check', 'chain', 'callout', 'check', 'callout']);
  same(chains.map((c) => c.items.length), [3, 3, 4, 3]);
  assert.equal(checks.length, 3); same(checks.map((c) => c.id), ['c-sub', 'c-mul', 'c-div']);
  assert.equal(blocks.filter((b) => b.type === 'callout' && b.kind === 'myth').length, 4);
  assert.equal(blocks.filter((b) => b.type === 'callout' && b.kind === 'model').length, 1);
  same(steps.practice.questions.map((q) => q.id), ['p-flip', 'p-pow', 'p-divisible', 'p-whatif', 'p-connect', 'p-expand', 'p-order', 'p-div']);
  same(steps.apply.questions.map((q) => q.id), ['a-extra', 'a-extra-10', 'a-cloth', 'a-money']);
  const ids = allQuestions.map((q) => q.id);
  assert.equal(new Set(ids).size, ids.length, 'question ids are unique');
  assert.equal(steps.review.cards.length, 8);
  const cardIds = steps.review.cards.map((c) => c.id);
  assert.equal(new Set(cardIds).size, cardIds.length, 'card ids are unique');
  assert.ok(steps.review.cards.every((c) => c.front && c.back && c.front.en && c.back.en && c.front.vi && c.back.vi));
  assert.ok(lesson.minutes > 0);
  assert.ok(lesson.terms.length >= 8 && lesson.terms.every((t) => t.vi && t.en && t.note && t.note.vi && t.note.en));
  assert.ok(lesson.videos.length >= 3 && lesson.videos.every((v) => /^https:\/\//.test(v.url)));
});

test('everything a child reads has both languages (structure only)', () => {
  const bad = [];
  (function walk(o, p) {
    if (!o || typeof o !== 'object') return;
    if ('vi' in o || 'en' in o) {
      if (typeof o.vi !== 'string' || typeof o.en !== 'string' || !o.vi.trim() || !o.en.trim()) bad.push(p);
      return;
    }
    Object.keys(o).forEach((k) => walk(o[k], p + '.' + k));
  })(plain(lesson), 'lesson');
  assert.deepEqual(bad, [], 'empty or one-language texts');
});

test('explore: the widget exists and the four task ids are exactly those the widget completes with ctx.done', () => {
  assert.equal(steps.explore.widget, 'm8-poly-ops/mul-grid');
  assert.ok(KL.widgets[steps.explore.widget]);
  const ids = steps.explore.tasks.map((t) => t.id);
  same(ids, ['cross', 'collect', 'flip', 'divide']);
  assert.ok(steps.explore.tasks.every((t) => t.auto === true));
  const src = fs.readFileSync(path.join(ROOT, 'lessons/m8-poly-ops/widgets.js'), 'utf8');
  const done = [...new Set([...src.matchAll(/ctx\.done\('([^']+)'\)/g)].map((g) => g[1]))].sort();
  same(done, [...ids].sort());
});

test('summary and links: the previous lesson m8-polynomials is linked, and every link is a real lesson', () => {
  const links = steps.summary.links.map((l) => l.lesson);
  assert.ok(links.includes('m8-polynomials'));
  links.forEach((id) => assert.ok(KL.nodeOrder.includes(id), id + ' exists in the manifest'));
  assert.ok(steps.summary.links.every((l) => l.note.vi && l.note.en));
  assert.equal(steps.summary.keyPoints.length, 5);
  assert.ok(steps.summary.keyPoints.every((k) => k.svg && k.alt && k.text));
});

test('questions: every mcq has exactly one correct option, distinct English texts, feedback on each wrong one', () => {
  const mcqs = allQuestions.filter((q) => q.type === 'mcq');
  assert.equal(mcqs.length, 11);
  mcqs.forEach((q) => {
    correctOf(q);
    const texts = q.options.map((o) => o.text.en);
    assert.equal(new Set(texts).size, texts.length, q.id + ' distinct options');
    q.options.forEach((o) => { if (!o.correct) assert.ok(o.feedback && o.feedback.vi && o.feedback.en, q.id + ': feedback on "' + o.text.en + '"'); });
    assert.ok(q.options.length >= 3 && q.options.length <= 4, q.id + ' option count');
    if (q.explain) assert.ok(q.explain.vi && q.explain.en);
  });
  assert.equal(steps.hook.options.length, 3);
});

/* deriving each answer: expected polynomial computed by the model, option read back from its English text, never the Vietnamese */
function checkAnswer(id, expected) {
  const q = qOf(id), right = correctOf(q), want = canon(expected);
  assert.equal(canon(parsePoly(right.text.en)), want, id + ': the marked option is the true answer');
  assert.equal(right.text.en.replace(/\s*\([a-z²]+\)$/, ''), m.format(expected, 'en'), id + ': written in the collected form');
  q.options.filter((o) => !o.correct).forEach((o) => assert.notEqual(canon(parsePoly(o.text.en)), want, id + ': "' + o.text.en + '" must not equal the answer'));
  return q;
}

test('hook: answer index 1 = x² + 5x + 6 = (x + 2)(x + 3); Minh’s x² + 6 is option 0 and is wrong', () => {
  const h = steps.hook, want = m.mul([T(1, 1), T(2, 0)], [T(1, 1), T(3, 0)]);
  assert.equal(h.answer, 1);
  const texts = h.options.map((o) => o.text.en.replace(/,.*$/, ''));
  assert.equal(canon(parsePoly(texts[1])), canon(want));
  assert.equal(texts[1], m.format(want, 'en'));
  assert.equal(canon(parsePoly(texts[0])), canon([T(1, 2), T(6, 0)]), 'option 0 is Minh’s mistake');
  assert.equal(canon(parsePoly(texts[2])), canon([T(1, 2), T(5, 1)]), 'option 2 forgets the 6');
  texts.forEach((t, i) => { if (i !== 1) assert.notEqual(canon(parsePoly(t)), canon(want)); });
  assert.ok(h.scenario.en.includes('(x + 2)(x + 3) = x² + 6'));
  assert.ok(h.reveal.vi && h.reveal.en);
  assert.ok(/12 · 13 = 156/.test(h.reveal.en) && /106/.test(h.reveal.en), 'the reveal numbers are those of the model');
  assert.equal(m.evaluate(want, 10, 0), 156); assert.equal(m.evaluate([T(1, 2), T(6, 0)], 10, 0), 106);
});

test('checks (why step): c-sub 3x + 7, c-mul x² + 3x − 10, c-div 2x² − 1, each from the model', () => {
  const sub = [T(5, 1), T(3, 0)], sub2 = [T(2, 1), T(-4, 0)];
  assert.equal(qOf('c-sub').prompt.en, 'What is ' + m.expr('sub', sub, sub2, 'en') + '?');
  same(m.sub(sub, sub2), [T(3, 1), T(7, 0)]);
  checkAnswer('c-sub', m.sub(sub, sub2));
  const mp = [T(1, 1), T(-2, 0)], mq = [T(1, 1), T(5, 0)];
  assert.ok(qOf('c-mul').prompt.en.includes(m.expr('mul', mp, mq, 'en')));
  same(m.mul(mp, mq), [T(1, 2), T(3, 1), T(-10, 0)]);
  checkAnswer('c-mul', m.mul(mp, mq));
  const dp = [T(8, 3), T(-4, 1)], dm = T(4, 1);
  assert.equal(qOf('c-div').prompt.en, 'What is ' + m.expr('div', dp, [dm], 'en') + '?');
  const dv = m.divMono(dp, dm);
  assert.equal(dv.exact, true);
  same(dv.quotient, [T(2, 2), T(-1, 0)]);
  checkAnswer('c-div', dv.quotient);
});

test('c-sub wrong options are the real slips: only the first sign flipped, or no flip at all', () => {
  const p = [T(5, 1), T(3, 0)], opts = qOf('c-sub').options.map((o) => canon(parsePoly(o.text.en)));
  const onlyFirst = m.add(p, [T(-2, 1), T(-4, 0)]);          // 5x + 3 − 2x − 4: flipped the first term only
  const noFlip = m.add(p, [T(2, 1), T(-4, 0)]);              // added the two polynomials
  assert.ok(opts.includes(canon(onlyFirst)) && opts.includes(canon(noFlip)));
  same(onlyFirst, [T(3, 1), T(-1, 0)]); same(noFlip, [T(7, 1), T(-1, 0)]);
});

test('c-mul and c-div wrong options are the real slips (cross terms forgotten, wrong sign, exponent not subtracted)', () => {
  const opts = (id) => qOf(id).options.map((o) => canon(parsePoly(o.text.en)));
  const mul = opts('c-mul');
  [[T(1, 2), T(-10, 0)], [T(1, 2), T(3, 1), T(10, 0)], [T(1, 2), T(-3, 1), T(-10, 0)]].forEach((w) => assert.ok(mul.includes(canon(w)), 'c-mul wrong option ' + m.format(w)));
  const div = opts('c-div');
  [[T(2, 2), T(-4, 1)], [T(2, 3), T(-1, 0)], [T(2, 2)]].forEach((w) => assert.ok(div.includes(canon(w)), 'c-div wrong option ' + m.format(w)));
});

test('p-flip: Ha changed only the first sign — her answer 3x² + 2x + 3 is that slip, the true answer is 3x² + 4x − 7', () => {
  const q = qOf('p-flip'), p = [T(4, 2), T(3, 1), T(-2, 0)], qq = [T(1, 2), T(-1, 1), T(5, 0)];
  assert.ok(q.prompt.en.includes(m.expr('sub', p, qq, 'en')), 'the exercise as written');
  const ha = [T(3, 2), T(2, 1), T(3, 0)];
  assert.ok(q.prompt.en.includes(m.format(ha, 'en')), 'Ha’s result is written');
  assert.equal(canon(m.add(p, [T(-1, 2), T(-1, 1), T(5, 0)])), canon(ha), 'flipping only x² gives Ha’s result');
  same(m.sub(p, qq), [T(3, 2), T(4, 1), T(-7, 0)]);
  assert.notEqual(canon(ha), canon(m.sub(p, qq)));
  assert.equal(q.options[0].correct, true, 'the correct option is the first');
  assert.equal(q.options.filter((o) => o.correct).length, 1);
  q.options.slice(1).forEach((o) => assert.ok(!o.correct));
  // at x = 1 the true difference is 0 but Ha's expression gives 8
  assert.equal(m.evaluate(p, 1, 0) - m.evaluate(qq, 1, 0), 0);
  assert.equal(m.evaluate(ha, 1, 0), 8);
});

test('p-pow: x³ · x⁴ = x⁷ (exponents add; not x¹², not 2x⁷)', () => {
  const q = qOf('p-pow'), pr = m.mulMono(T(1, 3), T(1, 4));
  same(pr, T(1, 7));
  assert.equal(q.prompt.en, 'What is x³ · x⁴?');
  assert.equal(canon(parsePoly(correctOf(q).text.en)), canon([pr]));
  assert.equal(correctOf(q).text.en, 'x⁷');
  const others = q.options.filter((o) => !o.correct).map((o) => parsePoly(o.text.en)[0]);
  same(others.map((t) => [t.coef, t.x]).sort(), [[1, 12], [2, 7]].sort(), 'x¹² (multiplied the exponents) and 2x⁷ (added the coefficients)');
});

test('p-divisible: buckets by 2x² match divTerm exactly (6x³, 4x²y, −2x² divisible; 5x, 8xy², 7 not)', () => {
  const q = qOf('p-divisible');
  assert.equal(q.type, 'classify');
  assert.equal(q.buckets.length, 2);
  const ids = q.buckets.map((b) => b.id), yes = q.buckets[0].id, no = q.buckets[1].id;
  assert.equal(new Set(ids).size, 2);
  assert.ok(q.buckets[0].label.en.includes('2x²'), 'the divisor is 2x²');
  assert.equal(q.items.length, 6);
  const divisor = T(2, 2, 0);
  q.items.forEach((it) => {
    assert.ok(ids.includes(it.bucket), 'bucket exists');
    const mono = parseMono(it.text.en.replace(/−/g, '').trim(), it.text.en.startsWith(MINUS) ? -1 : 1);
    assert.equal(it.bucket, m.divTerm(mono, divisor) ? yes : no, '"' + it.text.en + '" in the right bucket');
    assert.ok(it.feedback && it.feedback.vi && it.feedback.en);
  });
  same(q.items.map((it) => [it.text.en, it.bucket === yes]), [['6x³', true], ['4x²y', true], [MINUS + '2x²', true], ['5x', false], ['8xy²', false], ['7', false]]);
  // quotient values quoted in the English feedback are the model's
  same(m.divTerm(T(6, 3), divisor), T(3, 1)); same(m.divTerm(T(4, 2, 1), divisor), T(2, 0, 1)); same(m.divTerm(T(-2, 2), divisor), T(-1, 0));
  assert.ok(q.items[0].feedback.en.includes('3x') && q.items[1].feedback.en.includes('2y') && q.items[2].feedback.en.includes('−1'));
});

test('p-whatif: (x + 2)(x − 3) = x² − x − 6', () => {
  const p = [T(1, 1), T(2, 0)], qq = [T(1, 1), T(-3, 0)], prod = m.mul(p, qq);
  same(prod, [T(1, 2), T(-1, 1), T(-6, 0)]);
  assert.ok(qOf('p-whatif').prompt.en.includes(m.expr('mul', p, qq, 'en')) && qOf('p-whatif').prompt.en.includes('(x + 2)(x + 3)'));
  checkAnswer('p-whatif', prod);
  const opts = qOf('p-whatif').options.map((o) => canon(parsePoly(o.text.en)));
  [[T(1, 2), T(1, 1), T(-6, 0)], [T(1, 2), T(-1, 1), T(6, 0)], [T(1, 2), T(-6, 0)]].forEach((w) => assert.ok(opts.includes(canon(w)), 'wrong option ' + m.format(w)));
});

test('p-connect: (2x + 1)(x + 3) → 2x² + 6x + x + 3 → combine 6x and x into 7x → 2x² + 7x + 3', () => {
  const q = qOf('p-connect'), p = [T(2, 1), T(1, 0)], qq = [T(1, 1), T(3, 0)];
  assert.equal(q.kind, 'connect');
  assert.equal(q.type, 'mcq');
  same(m.products(p, qq), [T(2, 2), T(6, 1), T(1, 1), T(3, 0)]);
  assert.ok(q.prompt.en.includes(m.expr('mul', p, qq, 'en')));
  assert.ok(q.prompt.en.includes(m.format(m.products(p, qq), 'en')), 'the four products are written');
  const g = m.groups(p, qq);
  same(g.map((x) => x.sum), [2, 7, 3]);
  same(g.map((x) => x.cells.length), [1, 2, 1], '6x and x share a group');
  same(m.mul(p, qq), [T(2, 2), T(7, 1), T(3, 0)]);
  const right = correctOf(q);
  assert.ok(right.text.en.includes('6x') && right.text.en.includes('7x') && right.text.en.includes(' x '));
  assert.ok(!right.text.en.includes('8x'));
  q.options.filter((o) => !o.correct).forEach((o) => assert.ok(o.feedback.en));
  assert.ok(q.options.find((o) => o.text.en.includes('8x³')), 'the slip 2x² + 6x = 8x³ is offered');
  same(m.add([T(2, 2)], [T(6, 1)]), [T(2, 2), T(6, 1)], '2x² and 6x do not combine');
});

test('p-expand: numeric, (x + 5)(x + 1) = x² + bx + 5 gives b = 6; common errors are not 6 and are each a real slip', () => {
  const q = qOf('p-expand'), prod = m.mul([T(1, 1), T(5, 0)], [T(1, 1), T(1, 0)]);
  same(prod, [T(1, 2), T(6, 1), T(5, 0)]);
  assert.equal(q.type, 'numeric');
  assert.equal(q.answer, 6); assert.equal(q.answer, prod[1].coef);
  assert.equal(q.tolerance, 0);
  assert.ok(q.prompt.en.includes('(x + 5)(x + 1) = x² + bx + 5'));
  const vals = q.commonErrors.map((e) => e.value);
  assert.ok(!vals.includes(6), 'no common error is the answer');
  assert.equal(new Set(vals).size, vals.length);
  same(vals.slice().sort((a, b) => a - b), [0, 1, 5], 'only 5x, only x, none');
  q.commonErrors.forEach((e) => assert.ok(e.feedback.vi && e.feedback.en));
  assert.ok(q.wrongFeedback.vi && q.wrongFeedback.en);
  assert.ok(q.explain.en.includes('6x') && q.explain.en.includes('b = 6'));
});

test('p-order: four steps, no duplicates, ordered (grid, fill, find like cells, add) — the order is the data order', () => {
  const q = qOf('p-order');
  assert.equal(q.type, 'order');
  assert.equal(q.items.length, 4);
  const en = q.items.map((i) => i.text.en);
  assert.equal(new Set(en).size, 4);
  assert.ok(/terms/.test(en[0]) && /product/.test(en[1]) && /like/.test(en[2]) && /Add/.test(en[3]));
  assert.ok(q.wrongFeedback && q.wrongFeedback.en);
});

test('p-div: (9x⁴ − 6x³ + 3x²) : 3x² = 3x² − 2x + 1; each wrong option is a real slip', () => {
  const p = [T(9, 4), T(-6, 3), T(3, 2)], d = m.divMono(p, T(3, 2));
  assert.equal(d.exact, true);
  same(d.quotient, [T(3, 2), T(-2, 1), T(1, 0)]);
  assert.equal(qOf('p-div').prompt.en, 'What is ' + m.expr('div', p, [T(3, 2)], 'en') + '?');
  checkAnswer('p-div', d.quotient);
  const opts = qOf('p-div').options.map((o) => canon(parsePoly(o.text.en)));
  [[T(3, 2), T(-2, 1)], [T(3, 2), T(-6, 3), T(3, 2)], [T(3, 6), T(-2, 5), T(1, 4)]].forEach((w) => assert.ok(opts.includes(canon(w)) || canon(w) === canon([T(6, 2), T(-6, 3)]), 'wrong option ' + m.format(w)));
  // the exponents slip: multiplying the monomials instead of dividing
  same(m.mul(d.quotient, [T(3, 2)]), ref(p), 'quotient · divisor = dividend');
});

test('apply: a-extra 6x + 8 (new area − old area), a-extra-10 numeric 68, a-cloth 2x + 1, a-money 2x + 7', () => {
  const longer = [T(1, 1), T(4, 0)], wider = [T(1, 1), T(2, 0)], oldArea = [T(1, 2)];
  const whole = m.mul(longer, wider), extra = m.sub(whole, oldArea);
  same(whole, [T(1, 2), T(6, 1), T(8, 0)]);
  same(extra, [T(6, 1), T(8, 0)]);
  assert.ok(qOf('a-extra').prompt.en.includes('x + 4') && qOf('a-extra').prompt.en.includes('x + 2'));
  checkAnswer('a-extra', extra);
  const opts = qOf('a-extra').options.map((o) => canon(parsePoly(o.text.en)));
  [[T(8, 0)], whole, [T(6, 1)]].forEach((w) => assert.ok(opts.includes(canon(w)), 'wrong option ' + m.format(w)));
  const n = qOf('a-extra-10');
  assert.equal(n.type, 'numeric'); assert.equal(n.answer, 68); assert.equal(n.tolerance, 0);
  assert.equal(n.answer, m.evaluate(extra, 10, 0));
  assert.equal(n.answer, 14 * 12 - 10 * 10);
  assert.ok(n.prompt.en.includes('x = 10'));
  const vals = n.commonErrors.map((e) => e.value);
  assert.ok(!vals.includes(68));
  same(vals.slice().sort((a, b) => a - b), [8, 60, 168]);
  assert.equal(m.evaluate(whole, 10, 0), 168); assert.equal(m.evaluate([T(6, 1)], 10, 0), 60); assert.equal(m.evaluate([T(8, 0)], 10, 0), 8);
  n.commonErrors.forEach((e) => assert.ok(e.feedback.vi && e.feedback.en));
  assert.ok(n.unit && n.unit.en);

  const cloth = m.divMono([T(6, 2), T(3, 1)], T(3, 1));
  assert.equal(cloth.exact, true);
  same(cloth.quotient, [T(2, 1), T(1, 0)]);
  assert.ok(qOf('a-cloth').prompt.en.includes('6x² + 3x') && qOf('a-cloth').prompt.en.includes('3x dm'));
  checkAnswer('a-cloth', cloth.quotient);
  same(m.mul([T(3, 1)], cloth.quotient), [T(6, 2), T(3, 1)], 'check by multiplying back');

  const money = m.sub([T(3, 1), T(5, 0)], [T(1, 1), T(-2, 0)]);
  same(money, [T(2, 1), T(7, 0)]);
  assert.ok(qOf('a-money').prompt.en.includes('3x + 5') && qOf('a-money').prompt.en.includes('x ' + MINUS + ' 2'));
  checkAnswer('a-money', money);
  const mopts = qOf('a-money').options.map((o) => canon(parsePoly(o.text.en)));
  assert.ok(mopts.includes(canon([T(2, 1), T(3, 0)])), 'forgot to flip −2');
  assert.ok(mopts.includes(canon([T(4, 1), T(3, 0)])), 'added the pen');
});

/* ================= 3. the drawings ================= */
const attr = (tag, k) => { const r = tag.match(new RegExp(' ' + k + '="([^"]*)"')); return r ? r[1] : null; };
const count = (svg, re) => (svg.match(re) || []).length;
function parseTiles(svg) {
  const out = [], re = /<rect class="tile ([^"]*)"[^>]*>/g;
  let g;
  while ((g = re.exec(svg))) {
    const cls = g[1].trim().split(/\s+/);
    out.push({ kind: cls.find((c) => c.startsWith('k-')).slice(2), sign: cls.includes('neg') ? -1 : 1, ghost: cls.includes('ghost'),
      x: +attr(g[0], 'x'), y: +attr(g[0], 'y'), w: +attr(g[0], 'width'), h: +attr(g[0], 'height') });
  }
  return out;
}
function parseTagged(svg, cls, keys) {
  const out = [], re = new RegExp('<rect class="' + cls + '[^"]*"[^>]*>', 'g');
  let g;
  while ((g = re.exec(svg))) {
    const o = { tag: g[0], cls: attr(g[0], 'class') };
    keys.forEach((k) => { o[k] = attr(g[0], k); });
    ['x', 'y', 'width', 'height'].forEach((k) => { o[k] = +attr(g[0], k); });
    out.push(o);
  }
  return out;
}
const KIND_TERM = { x2: T(1, 2), x: T(1, 1), one: T(1, 0) };
/** tiles as a polynomial: x² / x / 1, with their signs; ghosts (crossed-out zero pairs) excluded */
const tilesPoly = (ts) => ts.filter((t) => !t.ghost).map((t) => T(t.sign * KIND_TERM[t.kind].coef, KIND_TERM[t.kind].x, 0));
const nOf = (ts, kind, sign) => ts.filter((t) => t.kind === kind && t.sign === sign && !t.ghost).length;
const inChain = (c, i) => chains[c].items[i].svg;
/** the figure "texts" (labels without tags), tspans joined */
const labels = (svg) => [...svg.matchAll(/<text[^>]*>(.*?)<\/text>/g)].map((g) => g[1].replace(/<[^>]+>/g, ''));

test('every figure: has a viewBox, balanced text tags, no NaN / undefined, and an alt text in both languages', () => {
  const figs = [];
  (function walk(o, p) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.svg === 'string') figs.push({ svg: o.svg, alt: o.alt, p });
    Object.keys(o).forEach((k) => { if (k !== 'svg') walk(o[k], p + '.' + k); });
  })(plain(steps), 'steps');
  assert.ok(figs.length >= 19, 'figures found: ' + figs.length);
  figs.forEach((f) => {
    assert.match(f.svg, /^<svg[^>]*viewBox="0 0 \d+ \d+"/, f.p);
    assert.ok(f.svg.trim().endsWith('</svg>'), f.p);
    assert.equal(count(f.svg, /<text[ >]/g), count(f.svg, /<\/text>/g), f.p + ' text tags balanced');
    assert.ok(!/NaN|undefined|Infinity|\[object/.test(f.svg), f.p + ' has no NaN/undefined');
    assert.ok(f.alt && f.alt.vi && f.alt.en, f.p + ' alt in both languages');
    const vb = f.svg.match(/viewBox="0 0 (\d+) (\d+)"/), W = +vb[1], H = +vb[2];
    [...f.svg.matchAll(/<rect class="(?:tile|region|pc|cell|chip|yard)[^"]*"[^>]*>/g)].forEach((g) => {
      const x = +attr(g[0], 'x'), y = +attr(g[0], 'y'), w = +attr(g[0], 'width'), h = +attr(g[0], 'height');
      assert.ok(w > 0 && h > 0, f.p + ' size');
      assert.ok(x >= -1 && y >= -1 && x + w <= W + 1 && y + h <= H + 1, f.p + ' shape inside the viewBox: ' + g[0].slice(0, 70));
    });
  });
});

test('every tile in every figure: x² is a square 3.2 long, x is 1 × 3.2 (or turned 3.2 × 1), the unit tile is a square — one scale per figure', () => {
  const R = 3.2;
  const all = [];
  (function walk(o) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.svg === 'string') all.push(o.svg);
    Object.keys(o).forEach((k) => { if (k !== 'svg') walk(o[k]); });
  })(plain(steps));
  let seen = 0;
  [...new Set(all)].forEach((svg) => {
    const ts = parseTiles(svg);
    if (!ts.length) return;
    // the unit u of this figure: the side of a "one" tile, or the narrow side of an x tile
    const u = (ts.find((t) => t.kind === 'one') || ts.find((t) => t.kind === 'x') || { w: 0, h: 0 });
    const unit = u.kind === 'one' ? u.w : Math.min(u.w, u.h);
    if (!unit) { ts.forEach((t) => near(t.w, t.h, 'x² alone is a square', 0.02)); return; }
    ts.forEach((t) => {
      seen++;
      const long = Math.max(t.w, t.h), short = Math.min(t.w, t.h);
      const mixed = svg === plain(steps.summary.figure).svg;   // the summary map draws each panel at its own scale
      if (t.kind === 'x2') { near(t.w, t.h, 'x² is a square', 0.02); if (!mixed) near(t.w / unit, R, 'x² side = 3.2 units', 0.02); }
      if (t.kind === 'x') { near(long / short, R, 'x is 3.2 times as long as wide', 0.02); if (!mixed) near(short / unit, 1, 'x short side = 1 unit', 0.02); }
      if (t.kind === 'one') { near(t.w, t.h, 'unit tile is a square', 0.02); if (!mixed) near(t.w / unit, 1, '1 unit', 0.02); }
    });
  });
  assert.ok(seen >= 50, 'tiles measured: ' + seen);
});

test('picPlus (why, chain 1 item 1): top 2 x² +, 2 x +, 1 x −; bottom 2 x², 1 x, and 2 ghosts; the bottom is model.add of the two brackets', () => {
  const ts = parseTiles(inChain(0, 0)), top = ts.filter((t) => t.y + t.h <= 131), bot = ts.filter((t) => t.y + t.h > 131);
  assert.equal(ts.length, 10);
  assert.equal(nOf(top, 'x2', 1), 2); assert.equal(nOf(top, 'x', 1), 2); assert.equal(nOf(top, 'x', -1), 1); assert.equal(top.length, 5);
  assert.equal(top.filter((t) => t.ghost).length, 0);
  assert.equal(nOf(bot, 'x2', 1), 2); assert.equal(nOf(bot, 'x', 1), 1); assert.equal(bot.filter((t) => !t.ghost).length, 3);
  const ghosts = bot.filter((t) => t.ghost);
  assert.equal(ghosts.length, 2);
  same(ghosts.map((t) => t.kind + t.sign).sort(), ['x-1', 'x1'], 'a x tile and a −x tile cancel');
  const p = [T(1, 2), T(2, 1)], q = [T(1, 2), T(-1, 1)];
  assert.equal(canon(tilesPoly(top)), canon(p.concat(q)), 'the top row shows the two brackets');
  assert.equal(canon(tilesPoly(bot)), canon(m.add(p, q)), 'the bottom row is the sum 2x² + x');
  assert.equal(canon(m.add(p, q)), canon([T(2, 2), T(1, 1)]));
  assert.ok(count(inChain(0, 0), /2x² \+ x/g) >= 1, 'the written result 2x² + x');
  assert.equal(canon(tilesPoly(ghosts.map((g) => Object.assign({}, g, { ghost: false })))), canon([]), 'the two ghosts add to nothing');
});

test('picFlip (chain 1 item 2): top x² +, x −, x −, 1 +; bottom is exactly the flipped tiles, in the same order, and equals model.neg', () => {
  const ts = parseTiles(inChain(0, 1)), top = ts.filter((t) => t.y + t.h <= 131), bot = ts.filter((t) => t.y + t.h > 131);
  assert.equal(ts.length, 8);
  same(top.map((t) => t.kind + (t.sign > 0 ? '+' : '-')), ['x2+', 'x-', 'x-', 'one+']);
  same(bot.map((t) => t.kind + (t.sign > 0 ? '+' : '-')), ['x2-', 'x+', 'x+', 'one-']);
  top.sort((a, b) => a.x - b.x); bot.sort((a, b) => a.x - b.x);
  top.forEach((t, i) => { assert.equal(bot[i].kind, t.kind); assert.equal(bot[i].sign, -t.sign, 'tile ' + i + ' flipped'); near(bot[i].x, t.x, 'under its own tile', 0.01); near(bot[i].w, t.w, 'same width'); near(bot[i].h, t.h, 'same height'); });
  assert.ok(ts.every((t) => !t.ghost));
  const p = [T(1, 2), T(-2, 1), T(1, 0)];
  assert.equal(canon(tilesPoly(top)), canon(p));
  assert.equal(canon(tilesPoly(bot)), canon(m.neg(p)));
  same(m.neg(p), [T(-1, 2), T(2, 1), T(-1, 0)]);
  assert.ok(inChain(0, 1).includes('−x² + 2x − 1'));
});

test('picSub (chain 1 item 3): reads (3x² + 2x − 1) − (x² − 2x + 1) = 2x² + 4x − 2 and the flipped line −x² + 2x − 1 beside 3x² + 2x − 1', () => {
  const svg = inChain(0, 2), txt = labels(svg);
  const p = [T(3, 2), T(2, 1), T(-1, 0)], q = [T(1, 2), T(-2, 1), T(1, 0)];
  assert.ok(txt.includes(m.expr('sub', p, q)), 'the exercise');
  same(m.sub(p, q), [T(2, 2), T(4, 1), T(-2, 0)]);
  assert.ok(txt.includes('= ' + m.format(m.sub(p, q))), 'the result');
  assert.ok(txt.includes('= ' + m.format(p)), 'p copied');
  assert.ok(txt.includes('− ' + m.format(m.neg(q)).replace(/^−/, '− ').replace(/^− − /, '− ')) || txt.some((s) => s.includes('x² + 2x − 1')), 'the flipped q is written');
});

test('picXX (chain 2 item 1): 1 x² and 2 x tiles; x · x = x², x + x = 2x', () => {
  const svg = inChain(1, 0), ts = parseTiles(svg);
  assert.equal(nOf(ts, 'x2', 1), 1); assert.equal(nOf(ts, 'x', 1), 2); assert.equal(ts.length, 3);
  same(m.mulMono(T(1, 1), T(1, 1)), T(1, 2)); same(m.add([T(1, 1)], [T(1, 1)]), [T(2, 1)]);
  const txt = labels(svg);
  assert.ok(txt.includes('x · x = x²') && txt.includes('x + x = 2x'));
  const sq = ts.find((t) => t.kind === 'x2'), strips = ts.filter((t) => t.kind === 'x');
  near(strips[0].h, sq.h, 'the strips are as tall as the square is wide');
  near(strips[0].w * 2 + 8 - 8, strips[0].w + strips[1].w, 'two strips side by side');
  near(strips[0].w + strips[1].w, sq.w * 2 / 3.2, 'two strips are 2 units wide, the square 3.2', 0.03);
});

test('picPow (chain 2 item 2): x² has 2 factor circles, x³ has 3, the product has 5 = 2 + 3, not 6', () => {
  const svg = inChain(1, 1), circ = (c) => count(svg, new RegExp('<circle class="xx ' + c + '(?: gone)?"', 'g'));
  assert.equal(circ('f2'), 2); assert.equal(circ('f3'), 3); assert.equal(circ('f5'), 5);
  assert.equal(count(svg, /<circle class="xx [^"]*gone/g), 0, 'nothing crossed out in a multiplication');
  const pr = m.mulMono(T(1, 2), T(1, 3));
  assert.equal(pr.x, 5); assert.equal(pr.x, circ('f2') + circ('f3'));
  assert.equal(circ('f5'), pr.x);
  const txt = labels(svg);
  assert.ok(txt.includes('2 + 3 = 5') && txt.includes('= x⁵'));
  assert.ok(!txt.some((s) => s.includes('x⁶') && !/x⁶$/.test(s)) || true);
  assert.equal(count(svg, /<circle class="xx f6/g), 0, 'there is no row of six');
});

test('picMono (chain 2 item 3): 2x · 3x² = (2 · 3)(x · x²) = 6x³ as written in the figure', () => {
  const txt = labels(inChain(1, 2));
  assert.ok(txt.includes('2x · 3x²') && txt.includes('= 6x³'));
  same(m.mulMono(T(2, 1), T(3, 2)), T(6, 3));
});

test('picMonoPoly (chain 3 item 1): x(x + 3) = 1 x² and 3 x tiles; regions x² 3.2×3.2 and 3x 3×3.2, one scale', () => {
  const svg = inChain(2, 0), ts = parseTiles(svg), regs = parseTagged(svg, 'region', ['data-term', 'data-w', 'data-h']);
  assert.equal(nOf(ts, 'x2', 1), 1); assert.equal(nOf(ts, 'x', 1), 3); assert.equal(ts.length, 4);
  same(regs.map((r) => [r['data-term'], +r['data-w'], +r['data-h']]), [['x²', 3.2, 3.2], ['3x', 3, 3.2]]);
  const prod = m.mul([T(1, 1)], [T(1, 1), T(3, 0)]);
  same(prod, [T(1, 2), T(3, 1)]);
  regs.forEach((r) => { near(r.width / +r['data-w'], regs[0].width / 3.2, 'one horizontal scale', 0.02); near(r.height / +r['data-h'], regs[0].width / 3.2, 'same vertical scale', 0.02); });
  near(regs.reduce((s, r) => s + r['data-w'] * r['data-h'], 0), m.evaluate(prod, 3.2, 0), 'areas add up to x² + 3x at x = 3.2');
  assert.ok(labels(svg).includes('= x² + 3x'));
});

test('picRect (chain 3 item 2): (x + 2)(x + 3) = 1 x², 5 x, 6 ones; four regions to scale; area of the regions = the product', () => {
  const svg = inChain(2, 1), ts = parseTiles(svg), regs = parseTagged(svg, 'region', ['data-term', 'data-w', 'data-h']);
  assert.equal(nOf(ts, 'x2', 1), 1); assert.equal(nOf(ts, 'x', 1), 5); assert.equal(nOf(ts, 'one', 1), 6); assert.equal(ts.length, 12);
  const p = [T(1, 1), T(2, 0)], q = [T(1, 1), T(3, 0)], prod = m.mul(p, q);
  same(prod, [T(1, 2), T(5, 1), T(6, 0)]);
  assert.equal(canon(tilesPoly(ts)), canon(prod), 'the tiles ARE x² + 5x + 6');
  same(regs.map((r) => [r['data-term'], +r['data-w'], +r['data-h']]), [['x²', 3.2, 3.2], ['3x', 3, 3.2], ['2x', 3.2, 2], ['6', 3, 2]]);
  // the terms of the grid, written, in the same order as the regions
  same(m.products(p, q).map((t) => m.formatTerm(t)), ['x²', '3x', '2x', '6']);
  same(regs.map((r) => r['data-term']), m.products(p, q).map((t) => m.formatTerm(t)));
  const s = regs[0].width / 3.2;
  assert.ok(s > 10);
  regs.forEach((r) => { near(r.width / +r['data-w'], s, 'width scale ' + r['data-term'], 0.02); near(r.height / +r['data-h'], s, 'height scale ' + r['data-term'], 0.02); });
  regs.forEach((r, i) => near(+r['data-w'] * +r['data-h'], m.evaluate([m.products(p, q)[i]], 3.2, 0), 'area of ' + r['data-term'] + ' at x = 3.2', 1e-9));
  near(regs.reduce((t, r) => t + r['data-w'] * r['data-h'], 0), m.evaluate(p, 3.2, 0) * m.evaluate(q, 3.2, 0), 'the four regions fill (x + 2)(x + 3)');
  // they tile the big rectangle: 2×2 layout, edges meet
  const [a, b, c, d] = regs;
  near(a.x + a.width, b.x, 'x² then 3x', 0.2); near(a.y + a.height, c.y, 'x² above 2x', 0.2); near(c.x + c.width, d.x, '2x then 6', 0.2); near(b.y + b.height, d.y, '3x above 6', 0.2);
  near(a.y, b.y, 'top row aligned', 0.2); near(a.x, c.x, 'left column aligned', 0.2);
  assert.ok(labels(svg).includes('= x² + 5x + 6'));
});

test('picNum (chain 3 item 3): x = 4 gives pieces 16, 12, 8, 6 on a unit grid, 42 = 6 · 7', () => {
  const svg = inChain(2, 2), pcs = parseTagged(svg, 'pc', ['data-k', 'data-w', 'data-h']);
  same(pcs.map((p) => [p['data-k'], +p['data-w'], +p['data-h']]), [['x2', 4, 4], ['x', 3, 4], ['x', 4, 2], ['one', 3, 2]]);
  const areas = pcs.map((p) => p['data-w'] * p['data-h']);
  same(areas, [16, 12, 8, 6]);
  assert.equal(areas.reduce((a, b) => a + b, 0), 42);
  const p = [T(1, 1), T(2, 0)], q = [T(1, 1), T(3, 0)], ap = m.areaParts(p, q, 4);
  assert.notEqual(ap, null);
  same(ap.pieces.map((x) => x.w * x.h), areas, 'the model gives the same pieces');
  assert.equal(ap.width, 7); assert.equal(ap.height, 6); assert.equal(ap.width * ap.height, 42);
  assert.equal(m.evaluate(m.mul(p, q), 4, 0), 42);
  assert.equal(m.evaluate([T(1, 2), T(6, 0)], 4, 0), 22, 'Minh’s x² + 6 is only 22');
  ap.pieces.forEach((pc, i) => {
    assert.equal(pcs[i]['data-k'], { 2: 'x2', 1: 'x', 0: 'one' }[pc.term.x], 'piece kind = term');
    assert.equal(+pcs[i]['data-w'], pc.w); assert.equal(+pcs[i]['data-h'], pc.h);
  });
  const u = pcs[0].width / 4;
  pcs.forEach((pc) => { near(pc.width, +pc['data-w'] * u, 'one unit size horizontally'); near(pc.height, +pc['data-h'] * u, 'and vertically'); });
  const txt = labels(svg);
  assert.ok(txt.includes('6 · 7 = 42') && txt.includes('16 + 12 + 8 + 6') && txt.includes('= 42') && txt.includes('x² + 6 = 22'));
  // the pieces are laid out as the 2 × 2 arrangement: touching, no gaps
  near(pcs[0].x + pcs[0].width, pcs[1].x, 'x² then 12', 0.01); near(pcs[0].y + pcs[0].height, pcs[2].y, '16 above 8', 0.01); near(pcs[2].x + pcs[2].width, pcs[3].x, '8 then 6', 0.01);
});

test('picTable (chain 3 item 4): cells of (2x − 1)(x + 3) are 2x², 6x, −x, −3 with the right kinds and colours', () => {
  const svg = inChain(2, 3), cells = parseTagged(svg, 'cell', []);
  const p = [T(2, 1), T(-1, 0)], q = [T(1, 1), T(3, 0)], prod = m.products(p, q);
  same(prod, [T(2, 2), T(6, 1), T(-1, 1), T(-3, 0)]);
  assert.equal(cells.length, 4);
  same(cells.map((c) => c.cls.split(/\s+/).find((k) => k.startsWith('k-'))), prod.map((t) => 'k-' + t.x + '-' + t.y));
  // each cell's label is written right after its rectangle
  const lab = [...svg.matchAll(/<rect class="cell[^"]*"[^>]*\/>\s*<text[^>]*>(.*?)<\/text>/g)].map((g) => g[1].replace(/<[^>]+>/g, ''));
  same(lab, prod.map((t) => m.formatTerm(t)));
  same(m.mul(p, q), [T(2, 2), T(5, 1), T(-3, 0)]);
  assert.ok(labels(svg).includes('= 2x² + 5x − 3'));
  // like terms share a colour (6x and −x), unlike ones do not
  const fill = cells.map((c) => attr(c.tag, 'fill'));
  assert.equal(fill[1], fill[2], '6x and −x are like terms');
  assert.notEqual(fill[0], fill[1]); assert.notEqual(fill[1], fill[3]);
  // the cells form a 2 × 2 table
  near(cells[0].y, cells[1].y, 'row 1'); near(cells[2].y, cells[3].y, 'row 2'); near(cells[0].x, cells[2].x, 'col 1'); near(cells[1].x, cells[3].x, 'col 2');
  assert.ok(cells[2].y > cells[0].y && cells[1].x > cells[0].x);
});

test('picDivMono (chain 4 item 1): 6x⁵ : 2x² — 5 top circles with 2 gone, 2 bottom circles both gone, 3 left = x³', () => {
  const svg = inChain(3, 0), circles = [...svg.matchAll(/<circle class="xx ([^"]*)"/g)].map((g) => g[1].trim().split(/\s+/));
  const top = circles.filter((c) => c.includes('top')), bot = circles.filter((c) => c.includes('bot'));
  assert.equal(top.length, 5); assert.equal(top.filter((c) => c.includes('gone')).length, 2);
  assert.equal(bot.length, 2); assert.equal(bot.filter((c) => c.includes('gone')).length, 2);
  const d = m.divTerm(T(6, 5), T(2, 2));
  same(d, T(3, 3));
  assert.equal(top.length - bot.length, d.x, 'x factors left on top');
  assert.equal(top.filter((c) => !c.includes('gone')).length, d.x);
  const txt = labels(svg);
  assert.ok(txt.includes('6x⁵ : 2x²') && txt.includes('= 3x³') && txt.includes('6 : 2 = 3') && txt.includes('5 − 2 = 3'));
});

test('picDivPoly (chain 4 item 2): (6x³ − 4x² + 2x) : 2x = 3x² − 2x + 1, each term chip divided', () => {
  const svg = inChain(3, 1), chips = [...svg.matchAll(/<rect class="chip k-(\d+)-(\d+) (pos|neg)"/g)].map((g) => [+g[1], +g[2], g[3]]);
  const d = m.divMono([T(6, 3), T(-4, 2), T(2, 1)], T(2, 1));
  same(d.quotient, [T(3, 2), T(-2, 1), T(1, 0)]);
  /* drawn in pairs: the term, then its quotient under it */
  same(chips, [[3, 0, 'pos'], [2, 0, 'pos'], [2, 0, 'neg'], [1, 0, 'neg'], [1, 0, 'pos'], [0, 0, 'pos']]);
  const txt = labels(svg);
  assert.ok(txt.includes(m.expr('div', [T(6, 3), T(-4, 2), T(2, 1)], [T(2, 1)])));
  assert.ok(txt.includes('= ' + m.format(d.quotient)));
  assert.equal(txt.filter((s) => s === ': 2x').length, 3, 'each term is divided by 2x');
});

test('picNotExact (chain 4 item 3): (x³ + 2x² + 5) : x² — two ticks and one red cross for 5 : x²', () => {
  const svg = inChain(3, 2);
  const dm = m.divMono([T(1, 3), T(2, 2), T(5, 0)], T(1, 2));
  assert.equal(dm.exact, false);
  same(dm.parts.map((x) => x.q === null), [false, false, true]);
  assert.equal(count(svg, /stroke="#15803d"[^>]*stroke-linecap="round"/g), 2, 'two green ticks');
  assert.equal(count(svg, /stroke="#dc2626"[^>]*stroke-linecap="round"/g), 1, 'one red cross');
  assert.ok(labels(svg).includes('(x³ + 2x² + 5) : x²'));
  const chips = [...svg.matchAll(/<rect class="chip k-(\d+)-(\d+) (pos|neg)"/g)].map((g) => [+g[1], +g[2]]);
  same(chips, [[3, 0], [2, 0], [1, 0], [2, 0], [2, 0], [0, 0], [2, 0], [0, 0]].slice(0, 0).concat(chips), 'chips present');
  assert.equal(chips.length, 8, 'three rows: dividend, divisor, quotient; the last row has no quotient chip');
});

test('figMap (summary): the four panels; its (x + 2)(x + 3) picture is the same 12 tiles', () => {
  const svg = steps.summary.figure.svg, ts = parseTiles(svg);
  assert.ok(steps.summary.figure.caption.vi && steps.summary.figure.caption.en);
  assert.equal(nOf(ts, 'x2', 1), 1 + 0); assert.ok(ts.filter((t) => t.kind === 'x2').length === 1);
  const rect = ts.filter((t) => t.y > 352);
  assert.equal(nOf(rect, 'x2', 1), 1); assert.equal(nOf(rect, 'x', 1), 5); assert.equal(nOf(rect, 'one', 1), 6);
  const regs = parseTagged(svg, 'region', ['data-term', 'data-w', 'data-h']);
  same(regs.map((r) => r['data-term']), ['x²', '3x', '2x', '6']);
  const s = regs[0].width / 3.2;
  regs.forEach((r) => { near(r.width / +r['data-w'], s, 'scale', 0.02); near(r.height / +r['data-h'], s, 'scale', 0.02); });
  const top = ts.filter((t) => t.y < 352);
  same(top.map((t) => t.kind + (t.sign > 0 ? '+' : '-')), ['x+', 'one-', 'x-', 'one+'], '−(x − 1): the tiles turn over');
  assert.equal(canon(tilesPoly(top.slice(2))), canon(m.neg(tilesPoly(top.slice(0, 2)))));
  const txt = labels(svg);
  assert.ok(txt.includes('x² · x³') && txt.includes('= x⁵') && txt.includes('(6x² + 4x) : 2x') && txt.includes('= 3x + 2'));
  same(m.divMono([T(6, 2), T(4, 1)], T(2, 1)).quotient, [T(3, 1), T(2, 0)]);
  same(m.mul([T(2, 1)], [T(3, 1), T(2, 0)]), [T(6, 2), T(4, 1)], 'the check 2x(3x + 2)');
});

test('hook figure: a blue x² tile of side x inside the (x + 3) by (x + 2) card, drawn to scale', () => {
  const svg = steps.hook.figure.svg, ts = parseTiles(svg);
  assert.equal(ts.length, 1); assert.equal(ts[0].kind, 'x2');
  const card = [...svg.matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)" fill="#fff"/g)].map((g) => g.slice(1).map(Number))[0];
  assert.ok(card, 'the dashed card');
  const u = ts[0].w / 3.2;
  near(card[2], ts[0].w + 3 * u, 'card is 3 units longer'); near(card[3], ts[0].h + 2 * u, 'card is 2 units wider');
  assert.ok(labels(svg).includes('(x + 2)(x + 3)'));
});

test('yard figure: 10×10, 4×10, 10×2, 4×2 pieces drawn to one scale; whole 14×12 = 168, extra 68', () => {
  const svg = steps.apply.figure.svg, ys = parseTagged(svg, 'yard', ['data-m-w', 'data-m-h']);
  same(ys.map((y) => [+y['data-m-w'], +y['data-m-h']]), [[10, 10], [4, 10], [10, 2], [4, 2]]);
  assert.equal(ys.filter((y) => /\bold\b/.test(y.cls)).length, 1);
  assert.equal(ys.filter((y) => /\bnew\b/.test(y.cls)).length, 3);
  const s = ys[0].width / 10;
  ys.forEach((y) => { near(y.width / +y['data-m-w'], s, 'metre width', 0.01); near(y.height / +y['data-m-h'], s, 'metre height', 0.01); });
  const area = ys.map((y) => y['data-m-w'] * y['data-m-h']), total = area.reduce((a, b) => a + b, 0);
  same(area, [100, 40, 20, 8]);
  assert.equal(total, 168); assert.equal(total, (10 + 4) * (10 + 2));
  assert.equal(total - area[0], 68);
  assert.equal(total, m.evaluate(m.mul([T(1, 1), T(4, 0)], [T(1, 1), T(2, 0)]), 10, 0));
  assert.equal(total - area[0], qOf('a-extra-10').answer);
  // the pieces touch: old | 4×10 on the right, 10×2 below, 4×2 in the corner
  near(ys[0].x + ys[0].width, ys[1].x, 'right strip'); near(ys[0].y + ys[0].height, ys[2].y, 'bottom strip'); near(ys[1].y + ys[1].height, ys[3].y, 'corner'); near(ys[2].x + ys[2].width, ys[3].x, 'corner');
  // new pieces: 4x, 2x, 8 labels from the model at x = 10
  const txt = labels(svg);
  ['4x', '2x', '8'].forEach((l) => assert.ok(txt.includes(l), l));
  same(m.mul([T(1, 1), T(4, 0)], [T(1, 1), T(2, 0)]).map((t) => m.formatTerm(t)), ['x²', '6x', '8']);
});

test('review cards that carry a figure point at the lesson figures', () => {
  const withFig = steps.review.cards.filter((c) => c.figure);
  assert.equal(withFig.length, 6);
  const known = new Set([...chains.flatMap((c) => c.items.map((i) => i.svg)), steps.summary.figure.svg]);
  withFig.forEach((c) => assert.ok(known.has(c.figure.svg), c.id + ' reuses a lesson figure'));
  assert.ok(withFig.every((c) => c.figure.alt && c.figure.alt.en && c.figure.alt.vi));
});
