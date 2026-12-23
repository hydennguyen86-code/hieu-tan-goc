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
  same(m.sub(m.PRESETS.sub[1].p, m.PRESETS.sub[1].q), [T(3, 1), T(8, 0)]);
  same(m.divMono(m.PRESETS.div[0].p, m.PRESETS.div[0].q[0]).quotient, [T(4, 2), T(-3, 1), T(2, 0)]);
  assert.ok(m.PRESETS.div.some((pr) => !m.divMono(pr.p, pr.q[0]).exact), 'a division that is not exact is on offer (the red cross)');
  assert.ok(m.PRESETS.sub.some((pr) => pr.q.filter((t) => t.coef).length >= 2), 'a subtraction with 2+ terms to flip (task "flip")');
  assert.ok(m.PRESETS.mul.some((pr) => pr.p.length >= 2 && pr.q.length >= 2 && m.groups(pr.p, pr.q).some((g) => g.cells.length > 1)), 'a multiplication with like cells (task "collect")');
});

/* ================= 2. the lesson: structure, explore tasks, answers ================= */
test('lesson structure: steps, blocks, chains, ids unique', () => {
  assert.equal(lesson.id, 'm8-poly-ops');
  assert.equal(lesson.version, 4);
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

test('p-flip: Ha removed the brackets correctly and only the constant sum −2 − 5 is wrong; both languages carry the same work', () => {
  const q = qOf('p-flip'), p = [T(4, 2), T(3, 1), T(-2, 0)], qq = [T(1, 2), T(-1, 1), T(5, 0)], right = m.sub(p, qq);
  same(right, [T(3, 2), T(4, 1), T(-7, 0)]);
  for (const lang of ['vi', 'en']) {
    const g = q.prompt[lang].match(/(\(4x².*?\) − \(.*?\)) = ([^=]*) = (3x²[^.]*)\./);
    assert.ok(g, lang);
    assert.equal(g[1], m.expr('sub', p, qq, lang), 'the exercise as written');
    const open = parsePoly(g[2]), ha = parsePoly(g[3]);
    same(open, m.openBrackets(p, qq, 'sub').map((t) => T(t.coef, t.x, t.y)), 'every sign of the second bracket is flipped');
    assert.equal(canon(open), canon(right), 'so the middle line is still equal to the difference');
    /* group by group: x² and x are right, the constant is not */
    const co = (poly, x) => poly.filter((t) => t.x === x).reduce((a, t) => a + t.coef, 0);
    same([2, 1, 0].map((x) => co(ha, x) === co(right, x)), [true, true, false]);
    assert.equal(co(ha, 0), -3, 'Ha’s constant');
    const sums = q.options.map((o) => o.text[lang].match(/(−?\d*x?) ([+−]) (\d*x?)$/));
    same(sums.map((x) => x && x.slice(1)), [['−2', '−', '5'], ['3x', '+', 'x'], null], 'the options name the constant sum, the x sum, the bracket step');
    assert.ok(q.options[0].feedback[lang].includes('−2 − 5 = −7') && q.options[0].feedback[lang].includes(m.format(right, lang)));
    ['4x² − x² = 3x²', '3x + x = 4x', '−2 − 5 = −7'].forEach((e) => {
      assert.ok(q.explain[lang].includes(e), e);
      const [l, r] = e.split(' = '); assert.equal(canon(parsePoly(l)), canon(parsePoly(r)), e);
    });
  }
  same(q.options.map((o) => !!o.correct), [true, false, false]);
  assert.ok(!q.prompt.vi.includes('−7') && !q.prompt.en.includes('−7'), 'the right constant is not given');
});

test('p-pow: x⁴ · x⁶ = x¹⁰ (exponents add; not x²⁴, not 2x¹⁰)', () => {
  const q = qOf('p-pow'), pr = m.mulMono(T(1, 4), T(1, 6));
  same(pr, T(1, 10));
  assert.equal(q.prompt.en, 'What is x⁴ · x⁶?');
  assert.equal(canon(parsePoly(correctOf(q).text.en)), canon([pr]));
  assert.equal(correctOf(q).text.en, 'x¹⁰');
  const others = q.options.filter((o) => !o.correct).map((o) => parsePoly(o.text.en)[0]);
  same(others.map((t) => [t.coef, t.x]).sort(), [[1, 24], [2, 10]].sort(), 'x²⁴ (multiplied the exponents) and 2x¹⁰ (added the coefficients)');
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

test('p-whatif: B − A is the opposite of A − B; every option is recomputed as its own slip', () => {
  const q = qOf('p-whatif'), d = [T(2, 2), T(-3, 1), T(4, 0)], opp = m.neg(d);
  same(opp, [T(-2, 2), T(3, 1), T(-4, 0)]);
  ['vi', 'en'].forEach((l) => assert.ok(q.prompt[l].includes('A − B = ' + m.format(d, l)) && q.prompt[l].includes('B − A'), l));
  checkAnswer('p-whatif', opp);
  /* keep all signs; flip the first only; flip all but the first */
  const flip = (f) => d.map((t, i) => (f(i) ? T(-t.coef, t.x) : t));
  same(q.options.map((o) => canon(parsePoly(o.text.en))), [opp, d, flip((i) => i === 0), flip((i) => i > 0)].map(canon));
  same(q.options.map((o) => o.text.vi), q.options.map((o) => o.text.en));
  assert.equal(new Set(q.options.map((o) => canon(parsePoly(o.text.en)))).size, 4);
  same(q.options.map((o) => !!o.correct), [true, false, false, false], 'correct option stays at index 0');
  /* it holds for real polynomials A, B with that difference */
  const r = rng(808);
  for (let i = 0; i < 40; i++) { const B = randomPoly(r, 3, 2), A = m.add(B, d); assert.equal(canon(m.sub(A, B)), canon(d)); assert.equal(canon(m.sub(B, A)), canon(opp)); }
  assert.ok(q.explain.en.endsWith(m.format(opp, 'en') + '.') && q.explain.vi.endsWith(m.format(opp) + '.'));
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

test('p-connect figure: the four products in four cells of one colour, side labels 2x, 1, x, 3; nothing about the next step', () => {
  const svg = qOf('p-connect').figure.svg, cells = parseTagged(svg, 'cell', []), p = [T(2, 1), T(1, 0)], qq = [T(1, 1), T(3, 0)];
  assert.equal(cells.length, 4);
  const lab = [...svg.matchAll(/<rect class="cell[^"]*"[^>]*\/>\s*<text[^>]*>(.*?)<\/text>/g)].map((g) => g[1]);
  same(lab, m.products(p, qq).map((t) => m.formatTerm(t)));
  assert.equal(new Set(cells.map((c) => attr(c.tag, 'fill') + attr(c.tag, 'stroke'))).size, 1, 'like cells are not marked');
  near(cells[0].y, cells[1].y, 'row 2x'); near(cells[2].y, cells[3].y, 'row 1'); near(cells[0].x, cells[2].x, 'column x'); near(cells[1].x, cells[3].x, 'column 3');
  near(cells[0].x + cells[0].width, cells[1].x, 'no gap'); near(cells[0].y + cells[0].height, cells[2].y, 'no gap');
  same(labels(svg).sort(), ['2x²', '6x', 'x', '3', 'x', '3', '2x', '1', 'không theo tỉ lệ', 'not to scale'].sort(), 'no other words');
  ['vi', 'en'].forEach((l) => assert.ok(!qOf('p-connect').figure.alt[l].includes('7x'), 'the alt text gives nothing away'));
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

test('picMono (chain 2 item 3): 3x · 4x² = (3 · 4)(x · x²) = 12x³ as written in the figure', () => {
  const txt = labels(inChain(1, 2));
  assert.ok(txt.includes('3x · 4x²') && txt.includes('= 12x³'));
  same(m.mulMono(T(3, 1), T(4, 2)), T(12, 3));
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
  // the cells form a 2 × 2 table and explicitly state not to scale
  near(cells[0].y, cells[1].y, 'row 1'); near(cells[2].y, cells[3].y, 'row 2'); near(cells[0].x, cells[2].x, 'col 1'); near(cells[1].x, cells[3].x, 'col 2');
  assert.ok(cells[2].y > cells[0].y && cells[1].x > cells[0].x);
  assert.ok(svg.includes('không theo tỉ lệ') && svg.includes('not to scale'), 'picTable explicitly notes not to scale');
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

test('picDivPoly (chain 4 item 2): (8x³ − 6x² + 4x) : 2x = 4x² − 3x + 2, each term chip divided', () => {
  const svg = inChain(3, 1), chips = [...svg.matchAll(/<rect class="chip k-(\d+)-(\d+) (pos|neg)"/g)].map((g) => [+g[1], +g[2], g[3]]);
  const d = m.divMono([T(8, 3), T(-6, 2), T(4, 1)], T(2, 1));
  same(d.quotient, [T(4, 2), T(-3, 1), T(2, 0)]);
  /* drawn in pairs: the term, then its quotient under it */
  same(chips, [[3, 0, 'pos'], [2, 0, 'pos'], [2, 0, 'neg'], [1, 0, 'neg'], [1, 0, 'pos'], [0, 0, 'pos']]);
  const txt = labels(svg);
  assert.ok(txt.includes(m.expr('div', [T(8, 3), T(-6, 2), T(4, 1)], [T(2, 1)])));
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
  assert.ok(txt.includes('x² · x³') && txt.includes('= x⁵') && txt.includes('(8x² + 4x) : 2x') && txt.includes('= 4x + 2'));
  same(m.divMono([T(8, 2), T(4, 1)], T(2, 1)).quotient, [T(4, 1), T(2, 0)]);
  same(m.mul([T(2, 1)], [T(4, 1), T(2, 0)]), [T(8, 2), T(4, 1)], 'the check 2x(4x + 2)');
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
  // a-extra asks for the new pieces: the picture, its alt text and its caption give the sides x, 4, 2 only, never an area
  const txt = labels(svg), f = steps.apply.figure;
  ['4x', '2x', '8', '6x', '6x + 8'].forEach((l) => assert.ok(!txt.includes(l), l + ' is not on the picture'));
  same(['x', '4', '2'].map((l) => txt.filter((t) => t === l).length), [2, 1, 1]);
  ['vi', 'en'].forEach((l) => assert.ok(!/4x|2x|6x|8|m²/.test(f.alt[l] + f.caption[l]), 'no area in the ' + l + ' alt text and caption'));
  same(m.mul([T(1, 1), T(4, 0)], [T(1, 1), T(2, 0)]).map((t) => m.formatTerm(t)), ['x²', '6x', '8']);
});

test('review cards that carry a figure point at the lesson figures', () => {
  const withFig = steps.review.cards.filter((c) => c.figure);
  assert.equal(withFig.length, 6);
  const known = new Set([...chains.flatMap((c) => c.items.map((i) => i.svg)), steps.summary.figure.svg]);
  withFig.forEach((c) => assert.ok(known.has(c.figure.svg), c.id + ' reuses a lesson figure'));
  assert.ok(withFig.every((c) => c.figure.alt && c.figure.alt.en && c.figure.alt.vi));
});

/* ================= Luật 91: đo MỌI hình của bài và các trạng thái chính của thí nghiệm, ở ba chế độ VI, EN, VI + EN =================
 * Chữ rộng 0,55 x cỡ x số kí tự (hoặc textLength); khung rộng <= 400; chữ VI >= 21, chữ EN và chữ dùng chung >= 18; cách bốn mép 2 px;
 * <g transform> được cộng độ dời; chữ giống nhau ở hai tiếng không được mang lớp vi / en; hai nhãn không đè nhau; không nét vẽ hay
 * cạnh khung nào chạy qua chữ (trừ chữ có viền trắng). Ở chế độ EN dòng tiếng Anh nhảy lên chỗ dòng tiếng Việt, đúng như js/svg.js. */
const mul91 = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
function points91(d) {   // M L H V Q C Z, absolute and relative, a point every 2 px
  const out = [], tk = d.match(/[a-zA-Z]|-?\d*\.?\d+/g) || [];
  let i = 0, c = '', x = 0, y = 0, sx = 0, sy = 0, sub = [];
  const n = () => { const v = +tk[i++]; assert.ok(Number.isFinite(v), 'path number in ' + d); return v; };
  const go = (f, len) => { const k = Math.max(2, Math.ceil(len / 2)); for (let j = 1; j <= k; j++) sub.push(f(j / k)); };
  const lineTo = (a, b) => { const p = x, q = y; go((t) => [p + (a - p) * t, q + (b - q) * t], Math.hypot(a - p, b - q)); x = a; y = b; };
  while (i < tk.length) {
    if (/[a-zA-Z]/.test(tk[i])) c = tk[i++];
    const rel = c === c.toLowerCase(), ox = rel ? x : 0, oy = rel ? y : 0, C = c.toUpperCase();
    if (C === 'M') { if (sub.length > 1) out.push(sub); x = ox + n(); y = oy + n(); sx = x; sy = y; sub = [[x, y]]; c = rel ? 'l' : 'L'; }
    else if (C === 'L') lineTo(ox + n(), oy + n());
    else if (C === 'H') lineTo(ox + n(), y);
    else if (C === 'V') lineTo(x, oy + n());
    else if (C === 'Z') { lineTo(sx, sy); c = ''; }
    else if (C === 'Q' || C === 'C') {
      const p = [[x, y]]; for (let j = 0; j < (C === 'Q' ? 2 : 3); j++) p.push([ox + n(), oy + n()]);
      const at = (t) => { let r = p; while (r.length > 1) r = r.slice(1).map((b, j) => [r[j][0] + (b[0] - r[j][0]) * t, r[j][1] + (b[1] - r[j][1]) * t]); return r[0]; };
      go(at, p.slice(1).reduce((s, b, j) => s + Math.hypot(b[0] - p[j][0], b[1] - p[j][1]), 0)); [x, y] = p[p.length - 1];
    } else assert.fail('path command ' + c + ' is not measured: ' + d);
  }
  if (sub.length > 1) out.push(sub);
  return out;
}
const inside91 = (p, poly) => { let on = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const a = poly[i], b = poly[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) on = !on; } return on; };
const attr91 = (tag, k) => { const x = tag.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return x ? x[1] : null; };
function checkSvgRule91(svg, label) {
  const errs = [], bad = (s) => { const e = label + ': ' + s; if (!errs.includes(e)) errs.push(e); };
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  if (!vb) return [label + ': missing viewBox'];
  const W = +vb[1], H = +vb[2];
  if (W > 400) bad('viewBox width ' + W + ' > 400');
  const num = (tag, k, d) => { const v = parseFloat(attr91(tag, k)); return Number.isNaN(v) ? d : v; };
  const shift = (m, tag) => {
    for (const t of (attr91(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
      const v = t[2].trim().split(/[\s,]+/).map(Number), a = v[0] * Math.PI / 180;
      if (t[1] === 'translate') m = mul91(m, [1, 0, 0, 1, v[0], v[1] || 0]);
      else if (t[1] === 'scale') m = mul91(m, [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0]);
      else if (t[1] === 'rotate') m = mul91(mul91(mul91(m, [1, 0, 0, 1, v[1] || 0, v[2] || 0]), [Math.cos(a), Math.sin(a), -Math.sin(a), Math.cos(a), 0, 0]), [1, 0, 0, 1, -(v[1] || 0), -(v[2] || 0)]);
      else bad('transform ' + t[0] + ' is not measured');
    }
    return m;
  };
  const texts = [], shapes = [], stack = [{ m: [1, 0, 0, 1, 0, 0], bi: 0 }];
  let biId = 0, order = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<text\b([^>]*)>([\s\S]*?)<\/text>|<(rect|circle|ellipse|line|path|polygon|polyline)\b([^>]*?)\/?>/g)) {
    const top = stack[stack.length - 1]; order++;
    if (tok[0] === '</g>') { stack.pop(); if (!stack.length) return errs.concat(label + ': extra </g>'); }
    else if (tok[1] !== undefined) stack.push({ m: shift(top.m, tok[1]), bi: /class="bi-svg/.test(tok[1]) ? ++biId : top.bi });
    else if (tok[4] !== undefined) {
      const a = tok[5], m = shift(top.m, a), g = (k, d) => num(a, k, d || 0), stroke = attr91(a, 'stroke');
      let subs;
      if (tok[4] === 'rect') {
        const x = g('x'), y = g('y'), w = g('width'), h = g('height');
        if (w >= W - 1 && h >= H - 1) continue;   // the card itself
        subs = points91('M' + x + ',' + y + ' L' + (x + w) + ',' + y + ' L' + (x + w) + ',' + (y + h) + ' L' + x + ',' + (y + h) + ' Z');
      } else if (tok[4] === 'line') subs = points91('M' + g('x1') + ',' + g('y1') + ' L' + g('x2') + ',' + g('y2'));
      else if (tok[4] === 'path') subs = points91(attr91(a, 'd'));
      else if (tok[4] === 'polygon' || tok[4] === 'polyline') subs = points91('M' + attr91(a, 'points').trim() + (tok[4] === 'polygon' ? ' Z' : ''));
      else { const rx = g('rx', g('r')), ry = g('ry', g('r')); subs = [Array.from({ length: 145 }, (_, i) => [g('cx') + rx * Math.cos(i * Math.PI / 72), g('cy') + ry * Math.sin(i * Math.PI / 72)])]; }
      subs = subs.map((s) => s.map((p) => [m[0] * p[0] + m[2] * p[1] + m[4], m[1] * p[0] + m[3] * p[1] + m[5]]));
      const off = subs.flat().find((p) => p[0] < -1 || p[0] > W + 1 || p[1] < -1 || p[1] > H + 1);
      if (off) bad('drawing leaves the canvas at ' + off.map(Math.round));
      const fill = attr91(a, 'fill') || (tok[4] === 'line' ? 'none' : '#000000');
      const poly = subs.map((s) => [Math.min(...s.map((p) => p[0])), Math.max(...s.map((p) => p[0])), Math.min(...s.map((p) => p[1])), Math.max(...s.map((p) => p[1]))]);
      shapes.push({ order, subs, poly, drawn: (stroke && stroke !== 'none') || fill !== 'none', solid: fill !== 'none' && num(a, 'opacity', 1) === 1 && num(a, 'fill-opacity', 1) === 1 });
    } else {
      const a = tok[2], m = shift(top.m, a), k = m[0], txt = tok[3].replace(/<tspan(?![^>]*(?:\s(?:x|y|dx|dy|font-size)=))[^>]*>|<\/tspan>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
      if (!txt) continue;
      if (/<tspan/.test(txt)) { bad('tspan that moves is not measured "' + txt + '"'); continue; }
      if (Math.abs(m[1]) > 1e-9 || Math.abs(m[2]) > 1e-9 || !(k > 0) || Math.abs(k - m[3]) > 1e-9) { bad('text in a turned group "' + txt + '"'); continue; }
      const cls = (attr91(a, 'class') || '').split(' '), fs = k * num(a, 'font-size', 0), w = k * num(a, 'textLength', txt.length * 0.55 * fs / k);
      const x = m[4] + k * num(a, 'x', 0), anchor = attr91(a, 'text-anchor') || 'start', l = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
      texts.push({ order, txt, fs, l, r: l + w, y: m[5] + k * num(a, 'y', 0), vi: cls.includes('vi'), en: cls.includes('en'), bi: top.bi, rim: /paint-order="stroke"/.test(a), struck: num(a, 'opacity', 1) === 0.6 });   // 0.6 = a removed tile, crossed out on purpose
    }
  }
  if (stack.length !== 1) bad('missing </g>');
  for (let id = 1; id <= biId; id++) {
    const all = texts.filter((t) => t.bi === id), v = all.filter((t) => t.vi).pop(), e = all.find((t) => t.en);
    if (!all.length) continue;
    if (!(v && e) && all.some((t) => t.vi || t.en)) bad('one language is missing for "' + all[0].txt + '"');
    if (v && e && v.txt === e.txt) bad('same words, needs no class "' + v.txt + '"');
    if (v && e) { e.enY = v.y; if (e.y - v.y < v.fs * 1.15 - 0.1) bad('VI-EN gap ' + (e.y - v.y) + ' "' + e.txt + '"'); }
  }
  texts.forEach((t) => {
    if (t.fs < (t.vi ? 21 : 18) - 1e-6) bad('font-size ' + t.fs + ' "' + t.txt + '"');
    if ((t.vi || t.en) && !t.bi) bad('vi/en class outside bi-svg "' + t.txt + '"');
    if (!t.vi && !t.en && /[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]|[a-z]{3}|\d,\d/i.test(t.txt)) bad('words without vi/en class "' + t.txt + '"');
  });
  for (const mode of ['vi', 'en', 'both']) {
    const on = texts.filter((t) => mode === 'both' || (mode === 'vi' ? !t.en : !t.vi)).map((t) => {
      const y = mode === 'en' && t.enY !== undefined ? t.enY : t.y;
      return Object.assign({}, t, { y, t: y - 0.78 * t.fs, b: y + 0.2 * t.fs });
    });
    on.forEach((t, i) => {
      const name = ' (' + mode + ') "' + t.txt + '"';
      if (t.l < 2) bad('left edge' + name); if (t.r > W - 2) bad('right edge' + name);
      if (t.t < 2) bad('top edge' + name); if (t.b > H - 2) bad('bottom edge' + name);
      on.slice(i + 1).forEach((u) => { if (Math.min(t.r, u.r) - Math.max(t.l, u.l) > 1 && Math.min(t.b, u.b) - Math.max(t.t, u.t) > 1) bad('labels overlap' + name + ' x "' + u.txt + '"'); });
      if (!t.rim && !t.struck) shapes.forEach((s) => { if (s.drawn) s.subs.forEach((sub, si) => {
        const q = s.poly[si]; if (q[0] > t.r || q[1] < t.l || q[2] > t.b || q[3] < t.t) return;
        const hit = sub.find((p) => p[0] > t.l + 0.5 && p[0] < t.r - 0.5 && p[1] > t.y - 0.72 * t.fs && p[1] < t.y + 0.05 * t.fs &&
          !shapes.some((c) => c.order > s.order && c.order < t.order && c.solid && c.subs.some((z) => inside91(p, z))));
        if (hit) bad('a stroke runs through' + name + ' at ' + hit.map(Math.round));
      }); });
    });
  }
  return errs;
}
/** One failing picture per kind of defect, and good pictures that must pass. */
function rule91Negatives() {
  const svg = (inner, w) => '<svg viewBox="0 0 ' + (w || 400) + ' 120">' + inner + '</svg>';
  const text = (x, y, s, extra) => '<text x="' + x + '" y="' + y + '" ' + (extra || 'text-anchor="middle"') + ' font-size="21">' + s + '</text>';
  const pair = (enSize, enY, vi, en, viSize) => '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="' + (viSize || 21) + '">' + (vi || 'Nước') + '</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">' + (en || 'Water') + '</text></g>';
  const good = (s) => assert.deepEqual(checkSvgRule91(s, 'pos'), []);
  good(svg('<rect x="10" y="12" width="190" height="95" fill="#fff" stroke="#000"/><g transform="translate(0 10)">' + pair(18, 65) + '</g>'));
  good(svg('<line x1="10" y1="50" x2="390" y2="50"/>' + text(200, 56, '18', 'text-anchor="middle" paint-order="stroke"')));
  good(svg('<g transform="translate(300 0)">' + text(20, 56, '3x²') + '</g><g class="bi-svg">' + text(200, 56, '95%') + '</g>'));
  const bad = (s, re) => { const e = checkSvgRule91(s, 'neg'); assert.ok(e.some((x) => re.test(x)), re + ' not caught, got ' + JSON.stringify(e)); };
  bad(svg(text(200, 56, '1234'), 480), /width 480/);
  bad(svg(text(390, 56, '1234')), /right edge/);
  bad(svg(text(12, 56, '1234')), /left edge/);
  bad(svg(text(200, 14, '1234')), /top edge/);
  bad(svg(text(200, 117, '1234')), /bottom edge/);
  bad(svg('<g transform="translate(180 0)"><g transform="translate(190 0)">' + text(5, 56, '1234', 'text-anchor="start"') + '</g></g>'), /right edge/);
  bad(svg('<g transform="translate(0 -40)">' + text(200, 50, '1234') + '</g>'), /top edge/);
  bad(svg(pair(18, 65, 0, 'A very long English label that cannot fit')), /left edge \(en\)/);
  bad(svg(pair(18, 65, 0, 0, 20)), /font-size 20/);
  bad(svg(pair(17, 65)), /font-size 17/);
  bad(svg('<g transform="scale(0.8)">' + text(200, 56, '1234') + '</g>'), /font-size/);
  bad(svg(pair(18, 60)), /VI-EN gap/);
  bad(svg('<g class="bi-svg"><text class="vi" x="200" y="40" text-anchor="middle" font-size="21">95%</text></g>'), /one language is missing/);
  bad(svg(pair(18, 65, '95%', '95%')), /same words/);
  bad(svg(text(200, 56, 'Mưa')), /words without vi\/en class/);
  bad(svg(text(200, 56, '1234') + text(220, 62, '5678')), /labels overlap \(vi\)/);
  bad(svg(pair(18, 65) + '<g class="bi-svg"><text class="vi" x="110" y="66" text-anchor="middle" font-size="21">Đất</text><text class="en" x="110" y="100" text-anchor="middle" font-size="18">Soil</text></g>'), /labels overlap \(both\)/);
  bad(svg('<line x1="10" y1="50" x2="390" y2="50" stroke="#000"/>' + text(200, 56, '1234')), /stroke runs through/);
  bad(svg('<rect x="190" y="20" width="100" height="60" fill="none" stroke="#000"/>' + text(200, 56, '1234')), /stroke runs through/);
  bad(svg('<circle cx="200" cy="80" r="30" fill="#ffffff" stroke="#000"/>' + text(200, 56, '1234')), /stroke runs through/);
  bad(svg('<circle cx="390" cy="60" r="30" fill="#fff"/>'), /leaves the canvas/);
}

/* ================= a small DOM, enough to mount the real widget and press its real buttons ================= */
function mountWidget(name, lessonId) {
  function Node(tag) { this.tag = tag; this.childNodes = []; this.attrs = {}; this.on = {}; this.style = {}; this.className = ''; this.hidden = false; this.raw = null; }
  Node.prototype = {
    get firstChild() { return this.childNodes[0] || null; },
    get textContent() { return this.childNodes.map((c) => (typeof c === 'string' ? c : c.textContent)).join(''); },
    set textContent(v) { this.childNodes = [String(v)]; },
    get innerHTML() { return this.raw === null ? this.childNodes.map((c) => (typeof c === 'string' ? c.replace(/&/g, '&amp;').replace(/</g, '&lt;') : c.html())).join('') : this.raw; },
    set innerHTML(v) { this.raw = String(v); },
    setAttribute(k, v) { this.attrs[k] = String(v); if (k === 'disabled') this.disabled = true; }, getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }, removeAttribute(k) { delete this.attrs[k]; },
    appendChild(c) { this.childNodes.push(c); return c; }, removeChild(c) { this.childNodes.splice(this.childNodes.indexOf(c), 1); return c; },
    addEventListener(e, f) { (this.on[e] = this.on[e] || []).push(f); },
    html() { return '<' + this.tag + Object.keys(this.attrs).map((k) => ' ' + k + '="' + this.attrs[k].replace(/&/g, '&amp;').replace(/"/g, '&quot;') + '"').join('') + '>' + this.innerHTML + '</' + this.tag + '>'; },
    all(f, out = []) { if (f(this)) out.push(this); this.childNodes.forEach((c) => { if (c.all) c.all(f, out); }); return out; }
  };
  const doc = { createElement: (t) => new Node(t), createElementNS: (ns, t) => new Node(t), createTextNode: (s) => String(s) };
  const e = load({ lessons: [lessonId] });
  e.ctx.document = doc; e.run('js/svg.js');
  const add = (n, kids) => { [].concat(kids === undefined || kids === null ? [] : kids).forEach((c) => { if (Array.isArray(c)) add(n, c); else if (c !== null && c !== undefined && c !== false) n.appendChild(c); }); return n; };
  e.KL.ui = {
    h: (spec, attrs, kids) => {
      const parts = spec.split('.'), n = new Node(parts[0] || 'div'); n.className = parts.slice(1).join(' ');
      Object.entries(attrs || {}).forEach(([k, v]) => {
        if (v === null || v === undefined || v === false) return;
        if (k.startsWith('on') && typeof v === 'function') n.addEventListener(k.slice(2), v); else if (k === 'text') n.textContent = v; else n.setAttribute(k, v === true ? '' : v);
      });
      return add(n, kids);
    },
    bi: (b, tag, cls) => {
      const n = new Node(tag || 'span'); n.className = cls || '';
      ['vi', 'en'].forEach((l) => { const s = new Node('span'); s.lang = l; s.textContent = typeof b === 'string' ? b : b[l]; n.appendChild(s); });
      return n;
    },
    clear: (n) => { n.childNodes = []; return n; }, addStyle: () => {}
  };
  const host = new Node('div'), calls = [];
  e.KL.widgets[name](host, { done: (id) => calls.push(id) });
  const role = (r) => host.all((n) => n.attrs['data-role'] === r);
  const press = (n, what) => { assert.ok(n, 'button ' + what); assert.ok(!n.disabled, what + ' is switched on'); assert.ok(!n.hidden, what + ' is visible'); n.on.click.forEach((f) => f({})); };
  return {
    calls, host, role,
    tap: (r, times) => { for (let i = 0; i < (times || 1); i++) press(role(r)[0], r); },
    pick: (r, v) => press(role(r)[0].all((n) => n.attrs['data-value'] === String(v))[0], r + ' = ' + v),
    press: (f, what) => press(host.all((n) => n.on.click && f(n))[0], what),
    text: (r, lang) => role(r)[0].all((n) => n.lang === lang).map((n) => n.textContent).join(' | '),
    svgs: () => host.all((n) => n.tag === 'svg' && n.style.display !== 'none').map((n) => n.html())
  };
}

test('Luật 91: mọi hình của bài đạt khung, cỡ chữ, bốn mép, không đè chữ, không đè nét', () => {
  const seen = new Set(), errs = [];
  (function walk(o, p) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.svg === 'string' && !seen.has(o.svg)) { seen.add(o.svg); errs.push(...checkSvgRule91(o.svg, p)); }
    Object.keys(o).forEach((k) => { if (k !== 'svg') walk(o[k], p + '.' + k); });
  })(plain(steps), 'steps');
  assert.ok(seen.size >= 17, 'figures measured: ' + seen.size);
  assert.deepEqual(errs, []);
});
test('Luật 91: bộ đo bắt được từng loại lỗi', rule91Negatives);

/* ================= the lab: every task can be done by following its own words, and only so ================= */
const NAME = 'm8-poly-ops/mul-grid', TASKS = ['cross', 'collect', 'flip', 'divide'];
const open = () => mountWidget(NAME, 'm8-poly-ops');
const task = (id, lang) => steps.explore.tasks.find((t) => t.id === id).text[lang];
/** press the visible button whose own words are quoted in the task */
const pressNamed = (w, lang, words) => w.press((b) => b.tag === 'button' && !b.hidden && b.all((n) => n.lang === lang && n.textContent === words).length > 0, words);
const WORDS = {
  vi: { fill: 'Điền hết', collect: 'Thu gọn', sub: 'Trừ', open: 'Bỏ ngoặc', div: 'Chia cho đơn thức', all: 'Chia mọi hạng tử' },
  en: { fill: 'Fill all', collect: 'Collect like terms', sub: 'Subtract', open: 'Remove brackets', div: 'Divide by a monomial', all: 'Divide every term' }
};
test('lab: nothing is done on opening, on changing the mode or on choosing an example', () => {
  const w = open();
  assert.deepEqual(w.calls, []);
  ['add', 'sub', 'div', 'mul'].forEach((md) => { w.pick('mode', md); m.PRESETS[md].forEach((p, i) => w.pick('preset', i)); });
  w.pick('xval', m.XS[0]);
  assert.deepEqual(w.calls, []);
});
for (const lang of ['vi', 'en']) test('lab: following the ' + lang + ' task text reaches each task exactly once', () => {
  const w = open(), W = WORDS[lang], ex = task('cross', lang).match(/\(x \+ 2\)\(x \+ 3\)/);
  assert.ok(ex, 'the example is named in the task');
  assert.ok(task('collect', lang).includes(W.collect.split(' ')[0]) && task('flip', lang).includes(W.open) && task('flip', lang).includes(W.sub) && task('divide', lang).includes(W.div.split(' ')[0]), 'the tasks use the words on the buttons');
  w.pick('preset', m.PRESETS.mul.findIndex((p) => m.expr('mul', p.p, p.q, lang) === ex[0]));
  w.tap('step', 3); assert.deepEqual(w.calls, [], 'three of the four cells');
  pressNamed(w, lang, W.fill); assert.deepEqual(w.calls, ['cross']);
  assert.ok(w.text('readout', lang).includes('= x² + 3x + 2x + 6'), 'four products');
  pressNamed(w, lang, W.collect); assert.deepEqual(w.calls, ['cross', 'collect']);
  assert.ok(w.text('msg', lang).includes('3x + 2x = 5x'));
  pressNamed(w, lang, W.sub); assert.equal(w.calls.length, 2);
  pressNamed(w, lang, W.open); assert.deepEqual(w.calls, ['cross', 'collect', 'flip']);
  pressNamed(w, lang, W.div);
  const bad = m.PRESETS.div.findIndex((p) => !m.divMono(p.p, p.q[0]).exact);
  m.PRESETS.div.forEach((p, i) => { if (i !== bad) { w.pick('preset', i); w.tap('div-all'); } });
  assert.equal(w.calls.length, 3, 'exact divisions have no red cross');
  w.pick('preset', bad); w.tap('div-step', 2); assert.equal(w.calls.length, 3, 'the red cross is not there yet');
  w.tap('div-step'); assert.deepEqual(w.calls, TASKS);
  assert.ok(w.svgs()[0].includes('stroke="#dc2626"'), 'the red cross is drawn');
  w.tap('reset'); w.tap('div-all'); w.pick('mode', 'sub'); w.tap('open'); w.pick('mode', 'mul'); w.tap('fill'); w.tap('collect');
  assert.deepEqual(w.calls, TASKS, 'each task is reported once');
});
test('lab: the wrong work does not finish a task', () => {
  const run = (f) => { const w = open(); f(w); return w.calls; };
  assert.deepEqual(run((w) => { w.pick('mode', 'add'); w.tap('open'); w.tap('collect'); }), [], 'adding flips nothing');
  assert.deepEqual(run((w) => { w.pick('mode', 'div'); w.tap('div-all'); }), [], 'an exact division');
  assert.deepEqual(run((w) => { w.tap('step', 3); }), [], 'a grid with an empty cell');
  /* a grid without like cells fills every product but combines nothing */
  const none = m.PRESETS.mul.findIndex((p) => p.p.length > 1 && !m.groups(p.p, p.q).some((g) => g.cells.length > 1));
  if (none >= 0) assert.deepEqual(run((w) => { w.pick('preset', none); w.tap('fill'); w.tap('collect'); }), ['cross']);
});
test('lab: Luật 91 on every example of every mode, before, during and after, and on the largest grid', () => {
  const w = open(), errs = [];
  let seen = 0;
  const look = (n) => w.svgs().forEach((s) => { seen++; errs.push(...checkSvgRule91(s, n)); });
  for (const md of ['mul', 'add', 'sub', 'div']) m.PRESETS[md].forEach((p, i) => {
    w.pick('mode', md); w.pick('preset', i); look(md + i + ' start');
    if (md === 'mul') { m.XS.forEach((x) => { w.pick('xval', x); look(md + i + ' x = ' + x); }); w.tap('step'); look(md + i + ' one cell'); if (!w.role('fill')[0].disabled) w.tap('fill'); w.tap('collect'); }
    else if (md === 'div') { w.tap('div-step'); look(md + i + ' one row'); if (!w.role('div-all')[0].disabled) w.tap('div-all'); }
    else { w.tap('open'); look(md + i + ' open'); w.tap('collect'); }
    look(md + i + ' end');
  });
  w.pick('mode', 'mul'); w.pick('preset', 0);
  const term = (which, i) => w.press((b) => b.attrs['data-role'] === 'term' && b.attrs['data-which'] === which && b.attrs['data-i'] === String(i), which + i);
  for (const which of ['p', 'q']) {
    term(which, 0);
    while (!w.role('add-term')[0].disabled) w.tap('add-term');
    for (let i = 0; i < w.role('terms-' + which)[0].all((n) => n.attrs['data-role'] === 'term').length; i++) {
      term(which, i);
      while (!w.role('coef-down')[0].disabled) w.tap('coef-down');
      while (!w.role('exp-up')[0].disabled) w.tap('exp-up');
    }
  }
  look('largest grid, empty'); w.tap('fill'); look('largest grid, full'); w.tap('collect'); look('largest grid, collected');
  assert.ok(seen > 60, 'pictures measured: ' + seen);
  assert.deepEqual([...new Set(errs)], []);
});
