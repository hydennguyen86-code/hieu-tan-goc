/* Pure model (monomials, polynomials, tiles), drawn algebra tiles (measured from the SVG strings) and answer consistency
 * for the m8-polynomials lesson. No Vietnamese wording is checked here: only numbers, structure and answers. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['m8-polynomials'] });
const m = KL.widgets['m8-polynomials/tile-board'].model;
const lesson = KL.lessons['m8-polynomials'];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const questions = [...steps.practice.questions, ...steps.apply.questions];
const qOf = (id) => questions.find((q) => q.id === id);
const checkOf = (id) => blocks.find((b) => b.type === 'check' && b.question.id === id).question;
const MINUS = '−';
/* arrays made inside the vm context are from another realm: compare them as plain JSON */
const plain = (a) => JSON.parse(JSON.stringify(a));
const same = (a, b, msg) => assert.deepStrictEqual(plain(a), plain(b), msg);

const T = (c, x, y) => ({ c, x: x || 0, y: y || 0 });
/** "−5" or "8x + y" as written in an option: the true minus sign becomes a plain one. */
const num = (s) => Number(String(s).replace(MINUS, '-'));
const correctOption = (q) => { const c = q.options.filter((o) => o.correct); assert.equal(c.length, 1, q.id + ' has one correct option'); return c[0]; };

/* seeded random numbers (mulberry32), so a failure can be replayed */
function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const pick = (r, lo, hi) => lo + Math.floor(r() * (hi - lo + 1));
function randomTerms(r) {
  const n = pick(r, 0, 9), out = [];
  for (let i = 0; i < n; i++) out.push(T(pick(r, -5, 5), pick(r, 0, 3), pick(r, 0, 3)));
  return out;
}
function shuffle(r, a) {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i--) { const j = pick(r, 0, i); [b[i], b[j]] = [b[j], b[i]]; }
  return b;
}
/* an independent reference for "collect like terms": coefficient per (x,y) */
function reference(terms) {
  const map = new Map();
  terms.forEach((t) => map.set(t.x + ',' + t.y, (map.get(t.x + ',' + t.y) || 0) + t.c));
  return map;
}

/* ================= 1. the pure model ================= */
test('monoDegree: sum of the exponents; the zero monomial and only it has no degree', () => {
  assert.equal(m.monoDegree(T(-5, 1, 3)), 4, '−5xy³');
  assert.equal(m.monoDegree(T(6, 2, 1)), 3, '6x²y');
  assert.equal(m.monoDegree(T(1, 1, 0)), 1);
  assert.equal(m.monoDegree(T(7, 0, 0)), 0, 'a non-zero number has degree 0');
  assert.equal(m.monoDegree(T(-4, 2, 3)), 5);
  assert.equal(m.monoDegree(T(0, 0, 0)), null, 'the number 0 has no degree');
  assert.equal(m.monoDegree(T(0, 3, 2)), null, 'a zero coefficient makes the monomial 0');
  for (let x = 0; x <= 4; x++) for (let y = 0; y <= 4; y++) assert.equal(m.monoDegree(T(2, x, y)), x + y);
});

test('alike: same variable part (exponent of x AND of y), both non-zero', () => {
  assert.equal(m.alike(T(2, 1, 0), T(3, 1, 0)), true, '2x and 3x');
  assert.equal(m.alike(T(2, 1, 0), T(-3, 1, 0)), true, 'signs do not matter');
  assert.equal(m.alike(T(2, 1, 0), T(3, 0, 1)), false, '2x and 3y');
  assert.equal(m.alike(T(1, 2, 1), T(1, 1, 2)), false, 'x²y and xy²');
  assert.equal(m.alike(T(1, 2, 1), T(5, 2, 1)), true);
  assert.equal(m.alike(T(4, 0, 0), T(-9, 0, 0)), true, 'two numbers are like terms');
  assert.equal(m.alike(T(4, 0, 0), T(4, 1, 0)), false, 'a number and 4x');
  assert.equal(m.alike(T(0, 1, 0), T(3, 1, 0)), false, 'zero is not like anything');
  assert.equal(m.alike(T(3, 1, 0), T(0, 1, 0)), false);
  assert.equal(m.alike(T(0, 1, 0), T(0, 1, 0)), false);
  // symmetric and reflexive for non-zero terms
  for (let x = 0; x <= 2; x++) for (let y = 0; y <= 2; y++) for (let p = 0; p <= 2; p++) for (let q = 0; q <= 2; q++) {
    const a = T(2, x, y), b = T(-3, p, q);
    assert.equal(m.alike(a, b), m.alike(b, a));
    assert.equal(m.alike(a, b), x === p && y === q);
  }
});

test('normalize: collects like terms, drops zero coefficients, highest degree first, then higher power of x', () => {
  same(m.normalize([T(2, 1), T(3, 1)]), [T(5, 1)], '2x + 3x');
  same(m.normalize([T(2, 1), T(3, 0, 1)]), [T(2, 1), T(3, 0, 1)], '2x + 3y stay apart (not 5xy)');
  same(m.normalize([T(1, 2, 1), T(3, 1, 1), T(-1, 2, 1)]), [T(3, 1, 1)], 'x²y + 3xy − x²y = 3xy');
  same(m.normalize([T(1, 1), T(-1, 1)]), [], 'x − x = 0 gives the empty polynomial');
  same(m.normalize([]), []);
  same(m.normalize(), [], 'no argument');
  same(m.normalize([T(0, 2, 2), T(0, 0, 0)]), [], 'zero terms vanish');
  same(m.normalize([T(1, 2), T(1, 0, 0), T(1, 1), T(1, 0, 1)]), [T(1, 2), T(1, 1), T(1, 0, 1), T(1)], 'x² , x , y , 1');
  same(m.normalize([T(2, 1), T(3, 2), T(1, 1, 1), T(-5)]), [T(3, 2), T(1, 1, 1), T(2, 1), T(-5)], 'degree 2: x² before xy; then x; then the number');
  same(m.normalize([T(1, 2, 1), T(1, 1, 2), T(1, 3), T(1, 0, 3)]), [T(1, 3), T(1, 2, 1), T(1, 1, 2), T(1, 0, 3)], 'degree 3, powers of x going down');
  // the worked tile example: x² + 2x + 2x² − x + 1 = 3x² + x + 1
  same(m.normalize([T(1, 2), T(1, 1), T(1, 1), T(1, 2), T(1, 2), T(-1, 1), T(1)]), [T(3, 2), T(1, 1), T(1)]);
  // 4x² + 3x − 4x² − 2x = x
  same(m.normalize([T(4, 2), T(3, 1), T(-4, 2), T(-2, 1)]), [T(1, 1)]);
  // the input is not changed and the result is a new array of new objects
  const input = [T(2, 1), T(3, 1)], copy = plain(input);
  const out = m.normalize(input);
  same(input, copy, 'input untouched');
  assert.notEqual(out, input);
  out[0].c = 99;
  same(input, copy, 'result objects are copies');
});

test('normalize: fractions are added exactly enough (0.5 + 0.5 = 1, 0.1 + 0.2 - 0.3 = 0)', () => {
  same(m.normalize([T(0.5, 1), T(0.5, 1)]), [T(1, 1)]);
  same(m.normalize([T(0.1, 1), T(0.2, 1), T(-0.3, 1)]), [], 'floating point noise does not leave a tiny term');
});

test('degree: collect first; the zero polynomial has none (null)', () => {
  assert.equal(m.degree([T(-5, 1, 3)]), 4, '−5xy³');
  assert.equal(m.degree([T(1, 2, 1), T(3, 1, 1), T(-1, 2, 1)]), 2, 'x²y + 3xy − x²y: the degree-3 terms cancel');
  assert.equal(m.degree([T(3, 2, 3), T(-1, 1, 1), T(7)]), 5, '3x²y³ − xy + 7');
  assert.equal(m.degree([T(1, 3), T(2, 1), T(-1, 3)]), 1, 'x³ + 2x − x³ = 2x');
  assert.equal(m.degree([T(1, 2), T(2, 2), T(1, 2, 0)]), 2, 'x² + 2x² + x² has degree 2, not 6');
  assert.equal(m.degree([T(5)]), 0, 'a non-zero number has degree 0');
  assert.equal(m.degree([T(1, 1), T(-1, 1)]), null, 'x − x');
  assert.equal(m.degree([]), null);
  assert.equal(m.degree(), null);
  assert.equal(m.degree([T(0, 4, 4)]), null, 'only a zero term');
  assert.equal(m.degree([T(2, 1), T(3, 0, 1)]), 1, '2x + 3y has degree 1, not 2 (it is not 5xy)');
  // the degree is NOT the sum of the degrees of the terms
  assert.notEqual(m.degree([T(1, 2, 1), T(3, 1, 1), T(-4)]), 3 + 2 + 0);
  assert.equal(m.degree([T(1, 2, 1), T(3, 1, 1), T(-4)]), 3, 'x²y + 3xy − 4');
});

test('evaluate: substitute the numbers; collecting first never changes the value', () => {
  assert.equal(m.evaluate([T(1, 2), T(-2, 1, 1), T(1, 0, 2)], 5, 3), 4, 'x² − 2xy + y² at (5, 3)');
  assert.equal(m.evaluate([T(1, 2), T(2, 1)], 3, 0), 15, 'x² + 2x at x = 3');
  assert.equal(m.evaluate([T(1, 2), T(2, 1)], 4, 0), 24, 'x² + 2x at x = 4');
  assert.equal(m.evaluate([T(1, 2), T(2, 1, 1), T(-1, 0, 2)], 3, 2), 17, 'x² + 2xy − y² at (3, 2)');
  assert.equal(m.evaluate([T(1, 2), T(1, 1, 1), T(-1, 0, 2)], 4, 3), 19, 'x² + xy − y² at (4, 3)');
  assert.equal(m.evaluate([T(1, 2), T(2, 1), T(1)], 3, 0), 16, 'x² + 2x + 1 at x = 3 (the lab task)');
  assert.equal(m.evaluate([T(1, 2), T(-2, 1), T(1)], 3, 0), 4, 'x² − 2x + 1 at x = 3');
  assert.equal(m.evaluate([T(2, 1), T(3, 0, 1)], 10, 5), 35, '2x + 3y at (10, 5)');
  assert.equal(m.evaluate([T(5, 1, 1)], 10, 5), 250, '5xy at (10, 5)');
  assert.equal(m.evaluate([T(1, 1, 0)], -2, 3), -2);
  assert.equal(m.evaluate([T(1, 2, 0)], -2, 3), 4, 'negative x squared is positive');
  assert.equal(m.evaluate([T(1, 3, 0)], -2, 3), -8);
  assert.equal(m.evaluate([T(1, 0, 3)], 1, -2), -8);
  assert.equal(m.evaluate([T(-4), T(1, 2, 1)], 0, 7), -4, 'a variable that is 0 kills the terms containing it');
  assert.equal(m.evaluate([], 3, 4), 0);
  assert.equal(m.evaluate([T(0, 2, 2)], 3, 4), 0);
  assert.equal(m.evaluate([T(1, 0, 0)], 0, 0), 1, 'the number 1 is 1 even when x = y = 0');
  assert.equal(m.evaluate([T(2, 1)], 0.5, 0), 1);
});

test('format: true minus sign U+2212, coefficient 1 hidden, superscript exponents, terms in the order given, empty is "0"', () => {
  assert.equal(m.format([T(2, 2), T(-1, 1), T(1)]), '2x² ' + MINUS + ' x + 1');
  assert.equal(m.format([T(1, 2), T(-2, 1), T(1)]), 'x² ' + MINUS + ' 2x + 1');
  assert.equal(m.format([T(-1, 3, 1)]), MINUS + 'x³y');
  assert.equal(m.format([T(-5, 1, 3)]), MINUS + '5xy³');
  assert.equal(m.format([T(1, 2, 1), T(3, 1, 1), T(-4)]), 'x²y + 3xy ' + MINUS + ' 4');
  assert.equal(m.format([T(3, 2, 3), T(-1, 1, 1), T(7)]), '3x²y³ ' + MINUS + ' xy + 7');
  assert.equal(m.format([T(1, 2), T(2, 1, 1), T(-1, 0, 2)]), 'x² + 2xy ' + MINUS + ' y²');
  assert.equal(m.format([T(8, 1), T(1, 0, 1)]), '8x + y');
  assert.equal(m.format([T(4, 1), T(2, 0, 1)]), '4x + 2y');
  assert.equal(m.format([T(1)]), '1', 'the number 1 keeps its digit');
  assert.equal(m.format([T(-1)]), MINUS + '1');
  assert.equal(m.format([T(7)]), '7');
  assert.equal(m.format([T(1, 1)]), 'x');
  assert.equal(m.format([T(1, 0, 1)]), 'y');
  assert.equal(m.format([T(1, 1, 1)]), 'xy');
  assert.equal(m.format([T(1, 0, 2)]), 'y²');
  assert.equal(m.format([T(1, 9, 0)]), 'x⁹');
  assert.equal(m.format([T(1, 10, 0)]), 'x¹⁰', 'two-digit exponents');
  assert.equal(m.format([T(-3), T(2, 1)]), MINUS + '3 + 2x', 'order is kept, not sorted');
  assert.equal(m.format([T(1, 1), T(1, 2)]), 'x + x²', 'format does not re-order');
  assert.equal(m.format([]), '0');
  assert.equal(m.format(), '0');
  assert.equal(m.format([T(0, 1), T(0, 2)]), '0', 'only zero terms');
  assert.equal(m.format([T(0, 1), T(2, 2)]), '2x²', 'a zero term is skipped without a stray sign');
  assert.equal(m.format([T(2, 2), T(0, 1), T(-1)]), '2x² ' + MINUS + ' 1');
  // never an ASCII hyphen, never a doubled sign
  [[T(-1, 1), T(-2, 2), T(-3)], [T(1, 2), T(-1, 1)], [T(-1)]].forEach((ts) => {
    const s = m.format(ts);
    assert.ok(!s.includes('-'), 'no ASCII hyphen in ' + s);
    assert.ok(!/[+−]\s*[+−]/.test(s), 'no doubled sign in ' + s);
  });
  // decimals: a comma in Vietnamese, a point in English
  assert.equal(m.format([T(0.5, 1)]), '0,5x');
  assert.equal(m.format([T(0.5, 1)], 'en'), '0.5x');
  assert.equal(m.format([T(1, 2), T(-1.5)], 'en'), 'x² ' + MINUS + ' 1.5');
  assert.equal(m.format([T(2, 1)], 'en'), m.format([T(2, 1)]), 'whole numbers are the same in both languages');
});

test('format of a collected polynomial matches the answers shown in the lesson', () => {
  assert.equal(m.format(m.normalize([T(5, 1), T(2, 0, 1), T(3, 1), T(-1, 0, 1)])), '8x + y', '(5x + 2y) + (3x − y)');
  assert.equal(m.format(m.normalize([T(2, 1), T(1, 0, 1), T(2, 1), T(1, 0, 1)])), '4x + 2y', '2x + y + 2x + y');
  assert.equal(m.format(m.normalize([T(1, 3), T(2, 1), T(-1, 3)])), '2x');
  assert.equal(m.format(m.normalize([T(4, 2), T(3, 1), T(-4, 2), T(-2, 1)])), 'x');
  assert.equal(m.format(m.normalize([T(1, 1), T(-1, 1)])), '0', 'x − x = 0');
  assert.equal(m.format(m.normalize([T(2, 2), T(3, 2)])), '5x²');
});

/* ---- tiles ---- */
const tile = (kind, sign) => ({ kind, sign });
const KINDS = ['x2', 'xy', 'y2', 'x', 'y', 'one'];

test('tiles: each kind is one monomial; a red tile is the same monomial with coefficient −1', () => {
  same(m.KINDS, KINDS);
  same(m.tileTerm(tile('x2', 1)), T(1, 2, 0));
  same(m.tileTerm(tile('xy', 1)), T(1, 1, 1));
  same(m.tileTerm(tile('y2', 1)), T(1, 0, 2));
  same(m.tileTerm(tile('x', 1)), T(1, 1, 0));
  same(m.tileTerm(tile('y', 1)), T(1, 0, 1));
  same(m.tileTerm(tile('one', 1)), T(1));
  same(m.tileTerm(tile('x', -1)), T(-1, 1, 0));
  KINDS.forEach((k) => assert.equal(m.tileTerm(tile(k, -1)).c, -1));
  same(m.termsOf([tile('x2', 1), tile('x', -1)]), [T(1, 2), T(-1, 1)]);
  same(m.termsOf([]), []);
  // the name written on a tile is the monomial's own writing
  KINDS.forEach((k) => {
    assert.equal(m.label(k, 1), m.format([m.tileTerm(tile(k, 1))]), k);
    assert.equal(m.label(k, -1), m.format([m.tileTerm(tile(k, -1))]), 'red ' + k);
  });
});

test('counts: positives minus negatives for every kind', () => {
  const c = m.counts([tile('x', 1), tile('x', 1), tile('x', -1), tile('x2', -1), tile('one', 1)]);
  same(c, { x2: -1, xy: 0, y2: 0, x: 1, y: 0, one: 1 });
  same(m.counts([]), { x2: 0, xy: 0, y2: 0, x: 0, y: 0, one: 0 });
});

test('collapse: a tile and its red twin make a zero pair; the rest is gathered by kind', () => {
  let r = m.collapse([tile('x', 1), tile('x', -1)]);
  same(r.tiles, []); same(r.pairs, { x: 1 });
  r = m.collapse([tile('x2', 1), tile('x', 1), tile('x', -1)]);
  same(r.tiles, [tile('x2', 1)]); same(r.pairs, { x: 1 });
  // 5 xy and 2 red xy -> 3 xy, 2 zero pairs
  r = m.collapse([...Array(5).fill(tile('xy', 1)), ...Array(2).fill(tile('xy', -1))]);
  same(r.tiles, Array(3).fill(tile('xy', 1))); same(r.pairs, { xy: 2 });
  // more red than normal: red ones are left
  r = m.collapse([tile('y', 1), tile('y', -1), tile('y', -1), tile('y', -1)]);
  same(r.tiles, [tile('y', -1), tile('y', -1)]); same(r.pairs, { y: 1 });
  // different kinds never cancel each other: 2 x and 3 y stay 2 x and 3 y
  r = m.collapse([tile('y', 1), tile('x', 1), tile('y', 1), tile('x', 1), tile('y', 1)]);
  same(r.tiles, [tile('x', 1), tile('x', 1), tile('y', 1), tile('y', 1), tile('y', 1)]); same(r.pairs, {});
  assert.equal(m.degree(m.termsOf(r.tiles)), 1, '2x + 3y has degree 1');
  assert.equal(m.normalize(m.termsOf(r.tiles)).length, 2, 'two different terms, not 5xy');
  // the x² + 2x + 2x² − x + 1 example of the lesson: 7 tiles in, 3 x², 1 x, 1 one (and one zero pair) out
  const seven = [tile('x2', 1), tile('x', 1), tile('x', 1), tile('x2', 1), tile('x2', 1), tile('x', -1), tile('one', 1)];
  r = m.collapse(seven);
  assert.equal(seven.length, 7);
  same(r.tiles, [tile('x2', 1), tile('x2', 1), tile('x2', 1), tile('x', 1), tile('one', 1)]); same(r.pairs, { x: 1 });
  // empty board
  r = m.collapse([]); same(r.tiles, []); same(r.pairs, {});
  r = m.collapse(); same(r.tiles, []);
  // kind order in the result follows KINDS; the input is not changed
  const mixed = [tile('one', 1), tile('y', 1), tile('x', 1), tile('y2', 1), tile('xy', 1), tile('x2', 1)], copy = plain(mixed);
  same(m.collapse(mixed).tiles.map((t) => t.kind), KINDS);
  same(mixed, copy);
});

test('collapse (random, seeded): counts, polynomial and value do not change; no kind keeps both colours; pairs add up', () => {
  const r = rng(8082026);
  for (let run = 0; run < 300; run++) {
    const tiles = [];
    for (let i = pick(r, 0, m.MAX_TILES); i > 0; i--) tiles.push(tile(KINDS[pick(r, 0, 5)], r() < 0.5 ? 1 : -1));
    const res = m.collapse(tiles);
    same(m.counts(res.tiles), m.counts(tiles), 'run ' + run + ': net count of each kind');
    same(m.normalize(m.termsOf(res.tiles)), m.normalize(m.termsOf(tiles)), 'run ' + run + ': same polynomial');
    for (let k = 0; k < 6; k++) {
      const x = pick(r, -3, 3), y = pick(r, -3, 3);
      assert.equal(m.evaluate(m.termsOf(res.tiles), x, y), m.evaluate(m.termsOf(tiles), x, y), 'run ' + run + ' value at ' + x + ',' + y);
    }
    KINDS.forEach((k) => {
      const kept = res.tiles.filter((t) => t.kind === k);
      assert.ok(kept.every((t) => t.sign === kept[0].sign), 'run ' + run + ': ' + k + ' tiles all one colour');
      const before = tiles.filter((t) => t.kind === k).length, after = kept.length, p = res.pairs[k] || 0;
      assert.equal(before, after + 2 * p, 'run ' + run + ': ' + k + ' tiles = kept + 2 per pair');
    });
    assert.equal(tiles.length, res.tiles.length + 2 * Object.values(res.pairs).reduce((a, b) => a + b, 0));
    same(m.collapse(res.tiles).tiles, res.tiles, 'collapsing twice changes nothing');
    assert.equal(Object.keys(m.collapse(res.tiles).pairs).length, 0);
  }
});

/* ---- random checks of the polynomial model ---- */
test('random (seeded): evaluate(normalize(t)) = evaluate(t) for many x, y; normalize agrees with an independent reference', () => {
  const r = rng(20261203);
  for (let run = 0; run < 400; run++) {
    const terms = randomTerms(r), norm = m.normalize(terms);
    for (let k = 0; k < 12; k++) {
      const x = pick(r, -6, 6), y = pick(r, -6, 6);
      assert.equal(m.evaluate(norm, x, y), m.evaluate(terms, x, y), 'run ' + run + ' at x=' + x + ', y=' + y + ' ' + m.format(terms));
    }
    // shape of the result
    assert.ok(norm.every((t) => t.c !== 0), 'no zero coefficient');
    assert.equal(new Set(norm.map((t) => t.x + ',' + t.y)).size, norm.length, 'no two like terms left');
    for (let i = 1; i < norm.length; i++) {
      const a = norm[i - 1], b = norm[i];
      assert.ok(a.x + a.y > b.x + b.y || (a.x + a.y === b.x + b.y && a.x > b.x), 'ordered: ' + m.format(norm));
    }
    for (let i = 0; i < norm.length; i++) for (let j = i + 1; j < norm.length; j++) assert.equal(m.alike(norm[i], norm[j]), false);
    const ref = reference(terms);
    const want = [...ref].filter(([, c]) => c !== 0);
    assert.equal(norm.length, want.length, 'same number of terms as the reference');
    norm.forEach((t) => assert.equal(ref.get(t.x + ',' + t.y), t.c, 'coefficient of ' + t.x + ',' + t.y));
    same(m.normalize(norm), norm, 'normalize is idempotent');
    // degree: highest degree among the collected terms (reference), or null
    const refDeg = want.length ? Math.max(...want.map(([k]) => k.split(',').reduce((a, b) => a + Number(b), 0))) : null;
    assert.equal(m.degree(terms), refDeg, 'degree of ' + m.format(terms));
    assert.equal(m.degree(norm), m.degree(terms));
    // formatting a collected polynomial never shows a zero term
    if (!norm.length) assert.equal(m.format(norm), '0'); else assert.ok(!/(^|\s)0[xy]/.test(m.format(norm)));
  }
});

test('random (seeded): shuffling the order of the terms changes neither the degree, the collected form nor any value', () => {
  const r = rng(424242);
  for (let run = 0; run < 300; run++) {
    const terms = randomTerms(r);
    const base = m.degree(terms), baseNorm = m.normalize(terms);
    for (let s = 0; s < 5; s++) {
      const mixed = shuffle(r, terms);
      assert.equal(m.degree(mixed), base, 'run ' + run + ' shuffle ' + s);
      same(m.normalize(mixed), baseNorm, 'collected form is the same whatever the order');
      const x = pick(r, -4, 4), y = pick(r, -4, 4);
      assert.equal(m.evaluate(mixed, x, y), m.evaluate(terms, x, y));
    }
    // splitting a coefficient into two like terms changes nothing either
    const split = [];
    terms.forEach((t) => { split.push(T(t.c - 1, t.x, t.y)); split.push(T(1, t.x, t.y)); });
    assert.equal(m.degree(split), base, 'run ' + run + ' split');
    same(m.normalize(split), baseNorm);
    // adding a term and its opposite never changes the degree of what is left
    const extra = T(pick(r, 1, 5), pick(r, 0, 4), pick(r, 0, 4));
    assert.equal(m.degree([...terms, extra, T(-extra.c, extra.x, extra.y)]), base, 'a zero pair is invisible');
  }
});

test('tileSize and the tile drawing kit: x² is a square, x : y = 3.2 : 2.2, the "1" tile is the unit', () => {
  assert.equal(m.RATIO.x, 3.2); assert.equal(m.RATIO.y, 2.2);
  same(m.tileSize('x2'), { w: 3.2, h: 3.2 });
  same(m.tileSize('xy'), { w: 3.2, h: 2.2 });
  same(m.tileSize('y2'), { w: 2.2, h: 2.2 });
  same(m.tileSize('x'), { w: 1, h: 3.2 });
  same(m.tileSize('y'), { w: 1, h: 2.2 });
  same(m.tileSize('one'), { w: 1, h: 1 });
  const v = { x: 3, y: 2 };
  same(m.tileSize('x2', v), { w: 3, h: 3 }); same(m.tileSize('xy', v), { w: 3, h: 2 }); same(m.tileSize('y2', v), { w: 2, h: 2 });
  // with x and y given, the number of unit cells is the value of the monomial: x² = 9, xy = 6, y² = 4, x = 3, y = 2, 1 = 1
  const cells = (k) => (m.tileSvg(k, 1, 0, 0, 20, { vals: v }).match(/class="cell"/g) || []).length;
  same(KINDS.map(cells), [9, 6, 4, 3, 2, 1]);
  KINDS.forEach((k) => assert.equal(cells(k), m.evaluate([m.tileTerm(tile(k, 1))], 3, 2), 'cells of ' + k + ' = its value at x = 3, y = 2'));
  assert.equal((m.tileSvg('x2', 1, 0, 0, 20).match(/class="cell"/g) || []).length, 0, 'no grid without chosen values');
  assert.match(m.tileSvg('x', -1, 0, 0, 20), /class="tile k-x neg"/);
  assert.match(m.tileSvg('x', 1, 0, 0, 20), /class="tile k-x pos"/);
  assert.match(m.tileSvg('x', 1, 0, 0, 20, { ghost: true }), /class="tile k-x pos ghost"/);
});

test('flow: tiles are laid out inside the width and never overlap', () => {
  const tiles = [];
  for (let i = 0; i < m.MAX_TILES; i++) tiles.push(tile(KINDS[i % 6], i % 3 ? 1 : -1));
  const lay = m.flow(tiles, 22, 400, 12, 8, 0);
  assert.equal(lay.boxes.length, tiles.length);
  lay.boxes.forEach((b, i) => {
    assert.ok(b.x >= 12 - 0.01 && b.x + b.w <= 400 - 12 + 0.01, 'tile ' + i + ' inside the width');
    assert.ok(b.y + b.h <= lay.height + 0.01, 'tile ' + i + ' inside the height');
    for (let j = i + 1; j < lay.boxes.length; j++) {
      const c = lay.boxes[j];
      assert.ok(b.x + b.w <= c.x + 0.01 || c.x + c.w <= b.x + 0.01 || b.y + b.h <= c.y + 0.01 || c.y + c.h <= b.y + 0.01, 'tiles ' + i + ' and ' + j + ' overlap');
    }
  });
});

/* ================= 2. the drawings ================= */
const attr = (tag, k) => { const r = tag.match(new RegExp(' ' + k + '="([^"]*)"')); return r ? r[1] : null; };
/** Tiles of a figure with the unit cells that follow each of them. */
function parseTiles(svg) {
  const out = [];
  const re = /<rect class="(tile|cell)([^"]*)"[^>]*>/g;
  let g;
  while ((g = re.exec(svg))) {
    if (g[1] === 'cell') { assert.ok(out.length, 'a cell comes after its tile'); out[out.length - 1].cells++; out[out.length - 1].cell = +attr(g[0], 'width'); continue; }
    const cls = g[2].trim().split(/\s+/);
    out.push({
      kind: cls.find((c) => c.startsWith('k-')).slice(2), sign: cls.includes('neg') ? -1 : 1, ghost: cls.includes('ghost'),
      x: +attr(g[0], 'x'), y: +attr(g[0], 'y'), w: +attr(g[0], 'width'), h: +attr(g[0], 'height'), cells: 0
    });
  }
  return out;
}
const count = (svg, re) => (svg.match(re) || []).length;
const notes = (svg, kind) => count(svg, new RegExp('<rect class="note ' + kind + '"', 'g'));
const live = (ts) => ts.filter((t) => !t.ghost);
const nOf = (ts, kind, sign) => ts.filter((t) => t.kind === kind && t.sign === sign).length;
const kindsOf = (ts) => [...new Set(ts.map((t) => t.kind))].sort();
/** Every figure of the lesson (steps, chains, questions, review cards), found by walking the data. */
function allFigures() {
  const out = [];
  (function walk(o, path) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.svg === 'string') out.push({ svg: o.svg, path });
    Object.keys(o).forEach((k) => { if (k !== 'svg') walk(o[k], path + '.' + k); });
  })(plain(steps), 'steps');
  return out;
}
const figures = allFigures();
const only = (pred, what) => {
  const f = [...new Set(figures.filter((x) => pred(x.svg)).map((x) => x.svg))];   // a figure shown twice counts once
  assert.equal(f.length, 1, what + ': exactly one figure matches, found ' + f.length);
  return f[0];
};
const hasOnly = (ts, spec) => {
  const want = Object.keys(spec).sort();
  return ts.length > 0 && kindsOf(ts).join() === want.join() && want.every((k) => ts.filter((t) => t.kind === k).length === spec[k]);
};

test('the lesson has pictures of tiles to measure (sanity)', () => {
  assert.ok(figures.length >= 15, 'figures found: ' + figures.length);
  assert.ok(figures.filter((f) => parseTiles(f.svg).length).length >= 7);
});

test('every figure: x² and y² tiles are squares, and the sides keep x : y = 3.2 : 2.2 (or 4 : 3 when x = 4, y = 3 is written)', () => {
  const R = m.RATIO, near = (a, b, msg) => assert.ok(Math.abs(a - b) <= 0.02 * b, msg + ': ' + a + ' vs ' + b);
  figures.forEach((f) => {
    const ts = parseTiles(f.svg), gridded = ts.some((t) => t.cells > 0);
    ts.forEach((t, i) => {
      const where = f.path + ' tile #' + (i + 1) + ' ' + t.kind;
      const long = Math.max(t.w, t.h), short = Math.min(t.w, t.h);
      assert.ok(short > 0, where + ' has a size');
      if (t.kind === 'x2' || t.kind === 'y2' || t.kind === 'one') near(long / short, 1, where + ' is a square');
      if (t.cells > 0) {
        // a gridded tile: whole unit squares, count = width cells x height cells, and the grid is exactly the chosen x, y
        assert.equal(t.cells, Math.round(t.w / t.cell) * Math.round(t.h / t.cell), where + ' cells fill the tile');
        assert.equal(t.cells, (/summary\.figure/.test(f.path) ? { x2: 9 } : { x2: 16, xy: 12, y2: 9 })[t.kind], where + ' cells = value at x = 4, y = 3 (summary map: x = 3)');
        return;
      }
      if (gridded && (t.kind === 'x2' || t.kind === 'xy' || t.kind === 'y2')) return;   // mixed figure: its own scale
      // tiles drawn at the shared ratio
      near(long / short, { x2: 1, xy: R.x / R.y, y2: 1, x: R.x, y: R.y, one: 1 }[t.kind], where + ' long/short side');
    });
    // in one ungridded figure the same unit is used everywhere: x tile is 1 wide, so x2 side = x tile height
    if (!gridded) {
      const x2 = ts.find((t) => t.kind === 'x2'), xt = ts.find((t) => t.kind === 'x'), xy = ts.find((t) => t.kind === 'xy'), y2 = ts.find((t) => t.kind === 'y2'), yt = ts.find((t) => t.kind === 'y');
      if (x2 && xt) near(x2.w, Math.max(xt.w, xt.h), f.path + ': side of x² = height of the x tile');
      if (x2 && xy) near(x2.w, Math.max(xy.w, xy.h), f.path + ': side of x² = long side of xy');
      if (y2 && xy) near(y2.w, Math.min(xy.w, xy.h), f.path + ': side of y² = short side of xy');
      if (y2 && yt) near(y2.w, Math.max(yt.w, yt.h), f.path + ': side of y² = height of the y tile');
    }
  });
});

test('the shared figure of the three kinds: x² square, xy rectangle, y² square, side x / side y = 3.2 / 2.2', () => {
  const svg = only((s) => { const ts = parseTiles(s); return hasOnly(ts, { xy: 1, y2: 1, y: 1 }) && ts.every((t) => t.sign === 1); }, 'xy + y² + y');
  const ts = parseTiles(svg);
  const xy = ts.find((t) => t.kind === 'xy'), y2 = ts.find((t) => t.kind === 'y2');
  assert.equal(y2.w, y2.h, 'y² square');
  const sideX = Math.max(xy.w, xy.h), sideY = y2.w;
  assert.ok(Math.abs(Math.min(xy.w, xy.h) - sideY) < 0.1, 'xy is x by y');
  assert.ok(Math.abs(sideX / sideY - 3.2 / 2.2) < 0.01, 'x / y = ' + (sideX / sideY));
  const sq = only((s) => { const t = parseTiles(s); return hasOnly(t, { x2: 1, x: 1, one: 1 }); }, 'x², x, 1');
  const [a] = parseTiles(sq).filter((t) => t.kind === 'x2');
  assert.equal(a.w, a.h, 'x² square');
  assert.ok(Math.abs(a.w / parseTiles(sq).find((t) => t.kind === 'one').w - 3.2) < 0.01, 'x² side is 3.2 units');
});

test('figure "x = 4, y = 3": x² has 16 cells, xy 12, y² 9', () => {
  const svg = only((s) => { const ts = parseTiles(s); return hasOnly(ts, { x2: 1, xy: 1, y2: 1 }) && ts.every((t) => t.sign === 1 && t.cells > 0); }, 'three gridded tiles');
  const ts = parseTiles(svg);
  assert.equal(count(svg, /<rect class="cell"/g), 16 + 12 + 9);
  const by = Object.fromEntries(ts.map((t) => [t.kind, t]));
  assert.equal(by.x2.cells, 16); assert.equal(by.xy.cells, 12); assert.equal(by.y2.cells, 9);
  assert.equal(by.x2.w, by.x2.h); assert.equal(by.y2.w, by.y2.h);
  assert.equal(by.x2.w / by.y2.w, 4 / 3, 'sides 4 and 3');
  assert.equal(by.xy.w, by.x2.w); assert.equal(by.xy.h, by.y2.h);
  KINDS.slice(0, 3).forEach((k) => assert.equal(by[k].cells, m.evaluate([m.tileTerm(tile(k, 1))], 4, 3)));
  ['x = 4, y = 3', 'x² = 16', 'xy = 12', 'y² = 9'].forEach((s) => assert.ok(svg.includes('>' + s + '<'), s));
});

test('figure P = x² + xy − y²: 37 cells in all, and P(4, 3) = 19', () => {
  const svg = only((s) => { const ts = parseTiles(s); return ts.some((t) => t.cells > 0) && nOf(ts, 'xy', 1) === 1 && nOf(ts, 'y2', -1) === 1; }, 'P figure');
  const ts = parseTiles(svg);
  assert.equal(ts.length, 3);
  assert.equal(nOf(ts, 'x2', 1), 1); assert.equal(nOf(ts, 'xy', 1), 1); assert.equal(nOf(ts, 'y2', -1), 1);
  assert.equal(count(svg, /<rect class="cell"/g), 37);
  const cellsOf = (sign) => ts.filter((t) => t.sign === sign).reduce((a, t) => a + t.cells, 0);
  assert.equal(cellsOf(1), 16 + 12); assert.equal(cellsOf(-1), 9);
  const P = [T(1, 2), T(1, 1, 1), T(-1, 0, 2)];
  assert.equal(m.evaluate(P, 4, 3), 19);
  assert.equal(cellsOf(1) - cellsOf(-1), m.evaluate(P, 4, 3), 'counting squares gives the value');
  assert.equal(m.evaluate(m.termsOf(ts.map((t) => tile(t.kind, t.sign))), 4, 3), 19);
  const shown = m.format(m.normalize(m.termsOf(ts.map((t) => tile(t.kind, t.sign)))));
  assert.equal(shown, 'x² + xy ' + MINUS + ' y²'); assert.ok(svg.includes('P = ' + shown));
  assert.equal(count(svg, />\+<\/text>/g), 2, 'a red tile is already negative, so the tiles are added'); assert.equal(count(svg, />−<\/text>/g), 0);
  assert.ok(svg.includes('P = 16 + 12 − 9 = 19'));
});

test('figure 3x² + 4x² = 7x²: 14 positive x² tiles (3 + 4, then 7 in a row twice)', () => {
  const svg = only((s) => { const ts = parseTiles(s); return hasOnly(ts, { x2: 14 }) && ts.every((t) => t.sign === 1); }, '14 x² tiles');
  const ts = parseTiles(svg);
  assert.equal(ts.length, 14);
  assert.equal(nOf(ts, 'x2', 1), 14); assert.equal(nOf(ts, 'x2', -1), 0);
  ts.forEach((t) => assert.equal(t.w, t.h, 'square'));
  assert.equal(new Set(ts.map((t) => t.w)).size, 1, 'all the same size');
  const rows = {};
  ts.forEach((t) => { const k = Math.round(t.y); rows[k] = (rows[k] || 0) + 1; });
  same(Object.values(rows).sort(), [7, 7]);
  assert.equal(m.degree([T(3, 2), T(4, 2)]), 2);
  assert.equal(m.format(m.normalize([T(3, 2), T(4, 2)])), '7x²');
});

test('figure 5xy − 2xy = 3xy: 5 positive xy tiles and 2 red ones', () => {
  const svg = only((s) => { const ts = parseTiles(s); return hasOnly(ts, { xy: 7 }); }, 'xy tiles only');
  const ts = parseTiles(svg);
  assert.equal(ts.length, 7);
  assert.equal(nOf(ts, 'xy', 1), 5); assert.equal(nOf(ts, 'xy', -1), 2);
  assert.equal(ts.filter((t) => t.ghost).length, 0);
  const net = nOf(ts, 'xy', 1) - nOf(ts, 'xy', -1);
  same(m.normalize(m.termsOf(ts.map((t) => tile(t.kind, t.sign)))), [T(net, 1, 1)]);
  assert.equal(net, 3);
  // each red tile sits under a positive one: they are the zero pairs
  ts.filter((t) => t.sign === -1).forEach((t) => assert.ok(ts.some((p) => p.sign === 1 && Math.abs(p.x - t.x) < 0.1 && p.y < t.y), 'red tile under a normal tile'));
});

test('figure "collect": x² + 2x + 2x² − x + 1 is 7 tiles, becomes 3 x² + 1 x + 1 one and 2 crossed-out ghosts', () => {
  const svg = only((s) => parseTiles(s).some((t) => t.ghost), 'figure with ghost tiles');
  const ts = parseTiles(svg);
  const rowOf = (t) => Math.round(t.y + t.h);
  const rows = [...new Set(ts.filter((t) => !t.ghost).map(rowOf))].sort((a, b) => a - b);
  assert.equal(rows.length, 2, 'two rows');
  const top = ts.filter((t) => rowOf(t) === rows[0]), bottom = ts.filter((t) => rowOf(t) === rows[1]);
  assert.equal(top.length, 7, 'top row: 7 tiles');
  assert.ok(top.every((t) => !t.ghost));
  assert.equal(nOf(top, 'x2', 1), 3); assert.equal(nOf(top, 'x', 1), 2); assert.equal(nOf(top, 'x', -1), 1); assert.equal(nOf(top, 'one', 1), 1);
  const keep = live(bottom), ghosts = bottom.filter((t) => t.ghost);
  assert.equal(keep.length, 5, 'bottom row keeps 3 + 1 + 1 tiles');
  assert.equal(nOf(keep, 'x2', 1), 3); assert.equal(nOf(keep, 'x', 1), 1); assert.equal(nOf(keep, 'one', 1), 1);
  assert.equal(keep.filter((t) => t.sign === -1).length, 0);
  assert.equal(ghosts.length, 2, 'two ghosts');
  assert.equal(nOf(ghosts, 'x', 1), 1); assert.equal(nOf(ghosts, 'x', -1), 1);
  // the drawing agrees with the model
  const before = top.map((t) => tile(t.kind, t.sign)), res = m.collapse(before);
  same(res.tiles, keep.map((t) => tile(t.kind, t.sign)));
  same(res.pairs, { x: 1 });
  assert.equal(ghosts.length, 2 * res.pairs.x);
  assert.equal(m.format(m.normalize(m.termsOf(before))), '3x² + x + 1');
  assert.equal(m.degree(m.termsOf(before)), 2);
  // same tile sizes before and after
  const a = top.find((t) => t.kind === 'x2'), b = keep.find((t) => t.kind === 'x2');
  assert.equal(a.w, b.w); assert.equal(a.h, b.h);
});

test('figure with money: 3 notes of x, 6 notes of y (hook); 14 notes of 10 000 for 3 + 4 + 7 (like terms)', () => {
  const hook = steps.hook.figure.svg;
  assert.equal(notes(hook, 'nx'), 3); assert.equal(notes(hook, 'ny'), 6); assert.equal(notes(hook, 'n10'), 0);
  assert.equal(count(hook, /<rect class="note /g), 9);
  const t = m.normalize([T(3, 1), T(6, 0, 1)]);
  assert.equal(t.length, 2, '3x + 6y cannot be gathered');
  assert.equal(t.map((x) => x.c).join(), '3,6');
  assert.equal(m.evaluate([T(3, 1), T(6, 0, 1)], 20, 10), 120); assert.equal(m.evaluate([T(9, 1, 1)], 20, 10), 1800);
  assert.notEqual(m.evaluate([T(3, 1), T(6, 0, 1)], 20, 10), m.evaluate([T(9, 1, 1)], 20, 10), 'so 3x + 6y is not 9xy');
  // same-value notes gather: 3 + 4 = 7 notes of the same sort; the figure draws 3, 4 and the 7 gathered ones (14 in all)
  const bank = only((s) => notes(s, 'n10') > 0, 'figure of 10 000 notes');
  assert.equal(notes(bank, 'n10'), 14);
  assert.equal(notes(bank, 'nx') + notes(bank, 'ny'), 0);
  assert.equal(14, 3 + 4 + 7);
});

test('figure of degrees x⁵y + 3x²y − 7: three degree circles 6, 3, 0 and the highest is 6', () => {
  const svg = only((s) => count(s, /<circle class="deg"/g) > 0, 'degree circles');
  assert.equal(count(svg, /<circle class="deg"/g), 3);
  const P = [T(1, 5, 1), T(3, 2, 1), T(-7)];
  same(P.map(m.monoDegree), [6, 3, 0]);
  assert.equal(m.degree(P), 6);
  ['6', '3', '0'].forEach((d) => assert.ok(new RegExp('>' + d + '</text>').test(svg), 'the number ' + d + ' is written'));
  assert.equal(P.map(m.monoDegree).reduce((a, b) => a + b, 0), 9, 'the wrong answer would be the sum 9');
  assert.notEqual(m.degree(P), 9);
});

test('figure of the room (a-area): 36 px per metre, x = 4: room 144 x 144, hallway 72 x 144 next to it', () => {
  const svg = steps.apply.figure.svg;
  const rects = (svg.match(/<rect [^>]*>/g) || []).map((r) => ({ x: +attr(r, 'x'), y: +attr(r, 'y'), w: +attr(r, 'width'), h: +attr(r, 'height') })).filter((r) => r.w < 400);
  assert.equal(rects.length, 2, 'room and hallway');
  const room = rects.find((r) => r.w === 144), hall = rects.find((r) => r.w === 72);
  assert.ok(room && hall);
  assert.equal(room.w, room.h, 'the room is a square');
  assert.equal(room.w, 36 * 4, 'x = 4 metres at 36 px per metre');
  assert.equal(hall.h, 36 * 4, 'the hallway is x = 4 metres long');
  assert.equal(hall.w, 36 * 2, 'the hallway is 2 metres wide');
  assert.equal(hall.x, room.x + room.w, 'the hallway touches the room'); assert.equal(hall.y, room.y);
  const S = 36 * 36;
  assert.equal(room.w * room.h / S, 16, 'room = x² = 16 m²');
  assert.equal(hall.w * hall.h / S, 8, 'hallway = 2x = 8 m²');
  assert.equal((room.w * room.h + hall.w * hall.h) / S, m.evaluate([T(1, 2), T(2, 1)], 4, 0), 'the whole floor = x² + 2x at x = 4');
});

test('figure Q = 4x² + 3x − 4x² − 2x = x, Q(7) = 7 and the summary values x = 3: 9 + 12 = 21', () => {
  const Q = [T(4, 2), T(3, 1), T(-4, 2), T(-2, 1)];
  same(m.normalize(Q), [T(1, 1)]);
  assert.equal(m.format(m.normalize(Q)), 'x');
  assert.equal(m.evaluate(Q, 7, 0), 7);
  assert.equal(m.evaluate(m.normalize(Q), 7, 0), 7);
  const svg = only((s) => /Q = 7/.test(s), 'figure of Q');
  assert.match(svg, /Q = x/);
  assert.equal(m.degree(Q), 1);
  assert.equal(m.evaluate([T(1, 2), T(4, 1)], 3, 0), 9 + 12);
  assert.ok(steps.summary.figure.svg.includes('x²+4x = 9+12') && steps.review.cards.find((c) => c.id === 'value').back.vi.includes('9 + 12 = 21'));
});

/* ================= 3. answers, from the model ================= */
test('c-degree: the degree of −9x⁴y³ is 7', () => {
  const q = checkOf('c-degree');
  assert.equal(q.type, 'mcq');
  const want = m.monoDegree(T(-9, 4, 3));
  assert.equal(want, 7);
  assert.equal(num(correctOption(q).text.vi), want); assert.equal(num(correctOption(q).text.en), want);
  const shown = q.options.map((o) => num(o.text.vi)).sort((a, b) => a - b);
  same(shown, [-9, 4, 7]);
  assert.notEqual(want, 4); assert.notEqual(want, -9);
});

test('c-poly-degree: x²y + 3xy − x²y has degree 2 (collect first); 3 and 8 are the two mistakes', () => {
  const q = checkOf('c-poly-degree');
  const P = [T(1, 2, 1), T(3, 1, 1), T(-1, 2, 1)];
  assert.equal(m.degree(P), 2);
  assert.equal(num(correctOption(q).text.vi), m.degree(P));
  assert.equal(Math.max(...P.map(m.monoDegree)), 3, 'without collecting the highest degree looks like 3');
  assert.equal(P.map(m.monoDegree).reduce((a, b) => a + b, 0), 8, 'adding the degrees gives 8');
  same(q.options.map((o) => num(o.text.vi)).sort((a, b) => a - b), [2, 3, 8]);
  same(m.normalize(P), [T(3, 1, 1)]);
});

test('p-degree: 3x²y³ − xy + 7 has degree 5', () => {
  const q = qOf('p-degree'), P = [T(3, 2, 3), T(-1, 1, 1), T(7)];
  assert.equal(q.type, 'numeric');
  assert.equal(m.degree(P), 5);
  assert.equal(q.answer, m.degree(P)); assert.equal(q.tolerance, 0);
  same(P.map(m.monoDegree), [5, 2, 0]);
  const wrong = q.commonErrors.map((e) => e.value).sort((a, b) => a - b);
  same(wrong, [3, 7]);
  assert.equal(Math.max(2, 3), 3, 'largest single exponent');
  assert.equal(5 + 2 + 0, 7, 'sum of the term degrees');
  wrong.forEach((w) => assert.notEqual(w, q.answer));
});

test('p-value: x² − 2xy + y² at x = 5, y = 3 is 4; 64 and −14 are the two mistakes', () => {
  const q = qOf('p-value'), P = [T(1, 2), T(-2, 1, 1), T(1, 0, 2)];
  assert.equal(m.evaluate(P, 5, 3), 4);
  assert.equal(q.answer, 4); assert.equal(q.tolerance, 0);
  assert.equal(m.evaluate(P, 5, 3), 25 - 30 + 9);
  assert.equal(m.evaluate([T(1, 2), T(2, 1, 1), T(1, 0, 2)], 5, 3), 64, 'adding 2xy instead of subtracting it');
  assert.equal(2 * 5 - 30 + 2 * 3, -14, 'x² as 2·5 and y² as 2·3');
  assert.equal(2 * 5 - 30 + 3 ** 2, -11, 'only x² as 2·5');
  same(q.commonErrors.map((e) => e.value).sort((a, b) => a - b), [-14, -11, 64]);
  // (x − y)² gives the same value
  assert.equal((5 - 3) ** 2, 4);
});

test('p-coef: the coefficient of −x³y is −1', () => {
  const q = qOf('p-coef'), t = T(-1, 3, 1);
  assert.equal(q.type, 'mcq');
  assert.equal(m.format([t]), MINUS + 'x³y');
  assert.equal(m.monoDegree(t), 4);
  assert.equal(num(correctOption(q).text.vi), t.c);
  assert.equal(num(correctOption(q).text.en), t.c);
  same(q.options.map((o) => num(o.text.vi)).sort((a, b) => a - b), [-3, -1, 0, 1], 'wrong: 1 (lost the sign), 0, −3 (the exponent)');
});

test('a-area: x² + 2x at x = 4 is 24 m²; 16 and 36 are the mistakes', () => {
  const q = qOf('a-area'), P = [T(1, 2), T(2, 1)];
  assert.equal(m.evaluate(P, 4, 0), 24);
  assert.equal(q.answer, 24); assert.equal(q.tolerance, 0);
  assert.equal(m.evaluate([T(1, 2)], 4, 0), 16, 'the room only');
  assert.equal((4 + 2) ** 2, 36, 'as if it were a square of side x + 2');
  same(q.commonErrors.map((e) => e.value).sort((a, b) => a - b), [16, 36]);
  assert.notEqual(m.evaluate(P, 4, 0), (4 + 2) ** 2);
});

test('a-sales: (5x + 2y) + (3x − y) = 8x + y', () => {
  const q = qOf('a-sales');
  const sum = m.normalize([T(5, 1), T(2, 0, 1), T(3, 1), T(-1, 0, 1)]);
  same(sum, [T(8, 1), T(1, 0, 1)]);
  assert.equal(correctOption(q).text.vi, m.format(sum)); assert.equal(correctOption(q).text.en, m.format(sum));
  // 8x + 3y: the minus in front of y was lost; 9xy: unlike terms lumped together
  const lostMinus = m.normalize([T(5, 1), T(2, 0, 1), T(3, 1), T(1, 0, 1)]);
  assert.ok(q.options.some((o) => o.text.vi === m.format(lostMinus) && !o.correct), m.format(lostMinus));
  assert.ok(q.options.some((o) => o.text.vi === '9xy' && !o.correct));
  assert.equal(q.options.length, 3);
  // the real thing: values at some prices agree with the collected answer, 9xy does not
  assert.equal(m.evaluate(sum, 10, 5), 85); assert.equal(m.evaluate([T(9, 1, 1)], 10, 5), 450);
});

test('a-frame: perimeter of a 2x by y rectangle is 4x + 2y', () => {
  const q = qOf('a-frame');
  const sides = [T(2, 1), T(1, 0, 1), T(2, 1), T(1, 0, 1)];
  const per = m.normalize(sides);
  same(per, [T(4, 1), T(2, 0, 1)]);
  assert.equal(correctOption(q).text.vi, m.format(per)); assert.equal(correctOption(q).text.en, m.format(per));
  assert.ok(q.options.some((o) => o.text.vi === '2x + 2y' && !o.correct), 'x taken as the length');
  assert.ok(q.options.some((o) => o.text.vi === '2xy' && !o.correct), 'the area, not the perimeter');
  // area is 2x·y = 2xy: a monomial of degree 2, the perimeter has degree 1
  assert.equal(m.degree(per), 1);
  assert.equal(m.evaluate(per, 5, 3), 2 * (2 * 5 + 3));
});

test('hook: 3x + 6y is not 9xy (answer index 1 of 3); the counter-example x = 20, y = 10 gives 120 and 1 800', () => {
  const h = steps.hook;
  assert.equal(h.options.length, 3);
  assert.equal(h.answer, 1);
  assert.equal(m.alike(T(3, 1), T(6, 0, 1)), false, '3x and 6y are not like terms');
  const left = m.evaluate([T(3, 1), T(6, 0, 1)], 20, 10), right = m.evaluate([T(9, 1, 1)], 20, 10);
  assert.equal(left, 120); assert.equal(right, 1800);
  assert.notEqual(left, right);
  const card = steps.review.cards.find((c) => c.id === 'myth-5xy');
  const myth = blocks.find((b) => b.type === 'callout' && b.text.vi.includes('3x + 6y = 9xy')).text;
  [['card', card.back], ['hook', h.reveal], ['callout', myth]].forEach(([n, s]) => ['vi', 'en'].forEach((l) => {
    assert.ok(s[l].includes('x = 20, y = 10') && s[l].includes(String(left)) && s[l].includes('1 800'), n + ' (' + l + ') shows 120 and 1 800');
  }));
  let equalCount = 0;
  for (let x = -6; x <= 6; x++) for (let y = -6; y <= 6; y++) if (m.evaluate([T(3, 1), T(6, 0, 1)], x, y) === m.evaluate([T(9, 1, 1)], x, y)) equalCount++;
  assert.ok(equalCount < 169 / 4, 'equal only for a few pairs, not an identity (' + equalCount + ' of 169)');
});

test('review: like terms need the same variable part: x²y and xy² are not alike (x = 3, y = 2 gives 18 and 12)', () => {
  assert.equal(m.alike(T(1, 2, 1), T(1, 1, 2)), false);
  assert.equal(m.evaluate([T(1, 2, 1)], 3, 2), 18); assert.equal(m.evaluate([T(1, 1, 2)], 3, 2), 12);
  const fig = only((s) => /3·3·2 = 18/.test(s) && /3·2·2 = 12/.test(s), 'x²y and xy² figure');
  assert.ok(fig.length > 0);
  const c = steps.review.cards.find((c) => c.id === 'constant');
  assert.equal(m.degree([T(7)]), 0); assert.equal(m.degree([T(0)]), null);
  assert.ok(c);
  const idCard = steps.review.cards.find((x) => x.id === 'to-identities');
  const ts = parseTiles(idCard.figure.svg);
  assert.ok(hasOnly(ts, { x2: 1, xy: 2, y2: 1 }), '1 x², 2 xy, 1 y²');
  const side = ts.find((t) => t.kind === 'x2').w + ts.find((t) => t.kind === 'y2').w;
  const wide = ts.filter((t) => t.kind === 'xy').map((t) => t.w + t.h);
  assert.ok(Math.abs(side - Math.max(...ts.map((t) => t.x + t.w)) + Math.min(...ts.map((t) => t.x))) < 0.5, 'they fill a square of side x + y');
  assert.ok(wide.length === 2);
});

test('every multiple-choice question of the lesson has exactly one correct option; numeric answers are numbers', () => {
  const all = [...blocks.filter((b) => b.type === 'check').map((b) => b.question), ...questions];
  assert.ok(all.length >= 9);
  all.forEach((q) => {
    if (q.type === 'mcq') {
      assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
      q.options.forEach((o) => assert.ok(o.text && o.text.vi && o.text.en, q.id + ' option has both languages'));
    }
    if (q.type === 'numeric') { assert.equal(typeof q.answer, 'number', q.id); assert.ok(Number.isFinite(q.answer), q.id); }
  });
  [['c-degree', 'check'], ['c-poly-degree', 'check']].forEach(([id]) => assert.ok(checkOf(id)));
});

/* ================= nguồn mở đợt 3 (nhóm N) ================= */
test('nguồn mở đợt 3: m8-poly-whatif-change-coef — (x² + 3x) + 2x² = 3x² + 3x, degree 2; tiles 3 x² and 3 x, answer hidden', () => {
  assert.equal(lesson.version, 6);
  const q = qOf('m8-poly-whatif-change-coef');
  assert.ok(q && q.kind === 'what-if' && q.type === 'mcq');
  const pq = steps.practice.questions;
  assert.equal(pq.indexOf(q), pq.findIndex((x) => x.id === 'p-steps') + 1, 'after p-steps');
  assert.ok(pq.length <= 8);
  // the marked answer, from the model: collect x² + 3x + 2x²
  const sum = m.normalize([T(1, 2, 0), T(3, 1, 0), T(2, 2, 0)]);
  same(sum.map((t) => [t.c, t.x, t.y]), [[3, 2, 0], [3, 1, 0]]);
  assert.match(correctOption(q).text.en, /^3x² \+ 3x, degree stays 2$/);
  // the picture: one x² and three x, then two more x², all at the shared ratio; the result is only "?"
  const ts = parseTiles(q.figure.svg);
  assert.equal(nOf(ts, 'x2', 1), 3); assert.equal(nOf(ts, 'x', 1), 3); assert.equal(ts.length, 6);
  assert.doesNotMatch(q.figure.svg, /3x²|3x⁴|6x³/, 'no answer in the picture');
  assert.match(q.figure.svg, />\(x² \+ 3x\) \+ 2x²</);
  [...q.figure.svg.matchAll(/<text([^>]*)>/g)].forEach((t) => {
    if (/class="en"/.test(t[1])) return;
    assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= 18, t[0]);
  });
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
  figures.forEach((f) => { if (!seen.has(f.svg)) { seen.add(f.svg); errs.push(...checkSvgRule91(f.svg, f.path)); } });
  assert.ok(seen.size >= 22, 'figures measured: ' + seen.size);
  assert.deepEqual(errs, []);
});
test('Luật 91: bộ đo bắt được từng loại lỗi', rule91Negatives);
test('Luật 91: thẻ 10 000 đồng: chữ nằm lọt trong khung trong của tờ tiền (nếu có khung trong)', () => {
  const bank = only((s) => notes(s, 'n10') > 0, 'figure of 10 000 notes');
  assert.equal(count(bank, /<rect class="note n10"[^>]*>/g), count(bank, />10 000<\/text>/g));
});

/* ================= the lab: every task can be done by following its own words, and only so ================= */
const NAME = 'm8-polynomials/tile-board', TASKS = ['not-like', 'zero-pair', 'degree', 'value'];
const taskText = (id, lang) => steps.explore.tasks.find((t) => t.id === id).text[lang];
/** "3 thẻ x và 6 thẻ y" / "3 x tiles and 6 y tiles" -> [['x', 3], ['y', 6]] */
function tilesInTask(lang) {
  const s = taskText('not-like', lang);
  return [...s.matchAll(lang === 'vi' ? /(\d+) thẻ ([xy])(?!²)/g : /(\d+) ([xy]) tiles/g)].map((g) => [g[2], +g[1]]);
}
/** "x² + 2x + 1" as written in the task -> { x2: 1, x: 2, one: 1 } */
function polyInTask(lang) {
  const g = taskText('value', lang).match(/x² \+ (\d+)x \+ (\d+)/), x = taskText('value', lang).match(/x = (\d+)/);
  assert.ok(g && x, 'polynomial and x in the ' + lang + ' task');
  return { text: g[0], x2: 1, x: +g[1], one: +g[2], xv: +x[1] };
}
const kind = (w, k, n) => { for (let i = 0; i < (n || 1); i++) w.press((b) => b.attrs['data-role'] === 'add' && b.attrs['data-kind'] === k, 'tile ' + k); };

test('lab: the tasks are the four the code knows, and nothing is done on opening', () => {
  same(steps.explore.tasks.map((t) => t.id), TASKS);
  const w = mountWidget(NAME, 'm8-polynomials');
  assert.deepEqual(w.calls, []);
  w.tap('collapse'); w.pick('xval', 3); w.pick('yval', 2); w.tap('clear');
  assert.deepEqual(w.calls, [], 'an empty board does nothing');
});
for (const lang of ['vi', 'en']) test('lab: following the ' + lang + ' task text reaches each task exactly once', () => {
  const w = mountWidget(NAME, 'm8-polynomials'), want = tilesInTask(lang);
  same(want, [['x', 3], ['y', 6]], 'numbers in the task');
  want.forEach(([k, n]) => kind(w, k, n));
  assert.deepEqual(w.calls, [], 'not before pressing Collect');
  w.tap('collapse'); assert.deepEqual(w.calls, ['not-like']);
  assert.ok(w.text('readout', lang).includes('3x + 6y'), 'the tiles stay apart');
  w.tap('clear'); kind(w, 'x2'); w.pick('sign', -1); kind(w, 'x2');
  assert.deepEqual(w.calls, ['not-like']);
  w.tap('collapse'); assert.deepEqual(w.calls, ['not-like', 'zero-pair']);
  w.tap('clear'); kind(w, 'x2'); w.pick('sign', 1); kind(w, 'x2'); kind(w, 'x');
  w.tap('collapse'); assert.deepEqual(w.calls, ['not-like', 'zero-pair', 'degree']);
  const p = polyInTask(lang);
  w.tap('clear'); kind(w, 'x2', p.x2); kind(w, 'x', p.x); kind(w, 'one', p.one);
  assert.equal(w.calls.length, 3, 'the value task still needs x = 3');
  w.pick('xval', p.xv); assert.deepEqual(w.calls, TASKS);
  assert.equal(p.xv ** 2 + p.x * p.xv + p.one, 16);
  assert.ok(w.text('readout', lang).includes('16'), 'the value is shown');
  w.tap('collapse'); w.pick('xval', 1); w.pick('xval', 3); w.tap('clear'); want.forEach(([k, n]) => kind(w, k, n)); w.tap('collapse');
  assert.deepEqual(w.calls, TASKS, 'each task is reported once');
});
test('lab: a wrong board does not finish a task', () => {
  const run = (f) => { const w = mountWidget(NAME, 'm8-polynomials'); f(w); return w.calls; };
  assert.deepEqual(run((w) => { kind(w, 'x', 2); kind(w, 'y', 3); w.tap('collapse'); }), [], '2 x tiles and 3 y tiles');
  assert.deepEqual(run((w) => { kind(w, 'x', 6); kind(w, 'y', 3); w.tap('collapse'); }), [], '6 x tiles and 3 y tiles');
  assert.deepEqual(run((w) => { kind(w, 'x2', 2); w.tap('collapse'); }), [], 'two blue tiles do not vanish');
  assert.deepEqual(run((w) => { kind(w, 'x'); w.tap('collapse'); }), [], 'degree 1 without an x² tile');
  assert.deepEqual(run((w) => { w.pick('sign', -1); kind(w, 'x', 2); w.pick('sign', 1); kind(w, 'x2'); kind(w, 'one'); w.pick('xval', 3); }), [], 'x² − 2x + 1 is another polynomial');
  assert.deepEqual(run((w) => { kind(w, 'x2'); kind(w, 'x', 2); kind(w, 'one'); w.pick('xval', 2); }), [], 'x = 2');
});
test('lab: Luật 91 on the board: empty, all kinds, collected with crossed-out tiles, full', () => {
  const w = mountWidget(NAME, 'm8-polynomials'), errs = [], look = (n) => w.svgs().forEach((s) => errs.push(...checkSvgRule91(s, n)));
  look('empty');
  KINDS.forEach((k) => kind(w, k)); look('six kinds');
  w.pick('sign', -1); KINDS.forEach((k) => kind(w, k)); look('six kinds and their red twins');
  w.tap('collapse'); look('all crossed out');
  w.tap('clear'); w.pick('sign', 1); for (let i = 0; i < 4; i++) KINDS.forEach((k) => kind(w, k)); look('full board'); kind(w, 'x'); w.tap('collapse'); look('full board collected');
  assert.deepEqual(errs, []);
});

/* ================= the new texts: numbers recomputed from the words themselves ================= */
/** "2x²y − 5xy + 3" -> terms of the model */
function parsePoly(s) {
  const up = { '²': 2, '³': 3, '⁴': 4, '⁵': 5 };
  return [...s.replace(/\s/g, '').matchAll(/([+−]?)(\d*)((?:[xy][²³⁴⁵]?)*)/g)].filter((g) => g[0]).map((g) => {
    const t = T((g[1] === '−' ? -1 : 1) * (g[2] === '' ? 1 : +g[2]), 0, 0);
    [...g[3].matchAll(/([xy])([²³⁴⁵]?)/g)].forEach((v) => { t[v[1]] += up[v[2]] || 1; });
    return t;
  });
}
test('p-error: the split is right, one sum is wrong, and only the marked option names it', () => {
  const q = qOf('p-error');
  for (const lang of ['vi', 'en']) {
    const g = q.prompt[lang].match(/(2x²y[^=]*) = \(([^)]*)\) \+ \(([^)]*)\) = (x²y − 8xy)\./);
    assert.ok(g, lang);
    const [, start, one, two, end] = g, N = (s) => m.normalize(parsePoly(s));
    same(N(start), m.normalize(parsePoly(one).concat(parsePoly(two))), 'gathering keeps the polynomial');
    same(N(one), [T(1, 2, 1)]); same(N(two), [T(-2, 1, 1)]);
    const written = N(end); assert.ok(written.some((t) => t.c === N(one)[0].c && t.x === 2 && t.y === 1), 'the first sum is right in the answer');
    assert.ok(!written.some((t) => t.x === 1 && t.y === 1 && t.c === N(two)[0].c), 'the second sum is wrong in the answer');
    assert.ok(correctOption(q).text[lang].endsWith(two)); assert.ok(q.options[1].text[lang].endsWith(one));
    assert.ok(q.explain[lang].includes(m.format(N(start), lang)), 'the explanation ends with the right polynomial');
    assert.ok(!q.prompt[lang].includes('−2xy') && !q.prompt[lang].includes('− 2xy'), 'the prompt does not give the right sum');
  }
});
test('p-whatif: adding −4x³ and only −4x³ leaves degree 1', () => {
  const q = qOf('p-whatif'), P = parsePoly('4x³ + 2x − 1');
  assert.ok(q.prompt.vi.includes('4x³ + 2x − 1') && q.prompt.en.includes('4x³ + 2x − 1')); assert.equal(m.degree(P), 3);
  q.options.forEach((o) => {
    assert.equal(o.text.vi, o.text.en); assert.match(o.text.vi, /^−\d*x[²³]$/, 'a bare monomial, no reason');
    assert.equal(m.degree(P.concat(parsePoly(o.text.vi))) === 1, !!o.correct, o.text.vi);
  });
});
test('feedback on a wrong answer does not print the answer (c-degree, p-degree)', () => {
  const c = checkOf('c-degree').options.find((o) => o.text.vi === '4');
  ['vi', 'en'].forEach((l) => {
    assert.doesNotMatch(c.feedback[l], /7/);
    qOf('p-degree').commonErrors.forEach((e) => assert.doesNotMatch(e.feedback[l], /5/));
  });
});
test('a-area: the pupil writes the expression: neither the prompt, the pictures nor any caption gives x² + 2x', () => {
  const q = qOf('a-area'), A = steps.apply;
  const said = JSON.stringify([q.prompt, q.figure.alt, A.intro, A.figure.alt, A.figure.caption]) + q.figure.svg + A.figure.svg;
  assert.doesNotMatch(said, /x²|2x/);
  const r = (q.figure.svg.match(/<rect [^>]*>/g) || []).map((s) => ({ x: +attr(s, 'x'), y: +attr(s, 'y'), w: +attr(s, 'width'), h: +attr(s, 'height') })).filter((s) => s.w < 400);
  assert.equal(r.length, 2); const [room, hall] = r, px = room.w / 4;
  assert.equal(room.w, room.h); assert.equal(hall.h, room.h); assert.equal(hall.w, 2 * px, 'to scale for x = 4'); assert.equal(hall.x, room.x + room.w); assert.equal(hall.y, room.y);
  same([...q.figure.svg.matchAll(/<text[^>]*>([^<]*)</g)].map((g) => g[1]), ['x', 'x', '2 m']);
  assert.equal((room.w * room.h + hall.w * hall.h) / px ** 2, q.answer);
  assert.ok(!/x²\s?\+\s?2x/.test(steps.summary.figure.svg + JSON.stringify(steps.summary.figure.alt)), 'the summary map uses another polynomial');
  assert.ok(!JSON.stringify(steps.review.cards.find((c) => c.id === 'value')).includes('x² + 2x'));
});
test('a-sales: the afternoon expression matches the story (3 kg sold, 1 kg refunded)', () => {
  const q = qOf('a-sales');
  for (const lang of ['vi', 'en']) { assert.ok(q.prompt[lang].includes('5x + 2y') && q.prompt[lang].includes('3x − y')); assert.match(q.prompt[lang], /3 kg/); assert.match(q.prompt[lang], /1 kg/); }
  same(m.normalize([T(3, 1), T(-1, 0, 1)]), parsePoly('3x − y'));
});
test('examples of values use x and y that tell every monomial apart (x²y, xy², x², xy, y² all different)', () => {
  const all = JSON.stringify(plain(steps));
  assert.ok(!/(?<!\w)y = 1(?!\d)/.test(all), 'y = 1 hides the exponent of y');
  assert.ok(!/(?<!\d)3 000/.test(all), 'no made-up bank note');
  [[3, 2], [4, 3]].forEach(([x, y]) => { const v = [x * x * y, x * y * y, x * x, x * y, y * y]; assert.equal(new Set(v).size, 5, v.join()); });
});
