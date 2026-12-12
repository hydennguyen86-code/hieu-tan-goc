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

test('every figure: x² and y² tiles are squares, and the sides keep x : y = 3.2 : 2.2 (or 3 : 2 when x = 3, y = 2 is written)', () => {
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
        assert.equal(t.cells, { x2: 9, xy: 6, y2: 4 }[t.kind], where + ' cells = value at x = 3, y = 2');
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

test('figure "x = 3, y = 2": x² has 9 cells, xy 6, y² 4', () => {
  const svg = only((s) => { const ts = parseTiles(s); return hasOnly(ts, { x2: 1, xy: 1, y2: 1 }) && ts.every((t) => t.sign === 1 && t.cells > 0); }, 'three gridded tiles');
  const ts = parseTiles(svg);
  assert.equal(count(svg, /<rect class="cell"/g), 19);
  const by = Object.fromEntries(ts.map((t) => [t.kind, t]));
  assert.equal(by.x2.cells, 9); assert.equal(by.xy.cells, 6); assert.equal(by.y2.cells, 4);
  assert.equal(by.x2.w, by.x2.h); assert.equal(by.y2.w, by.y2.h);
  assert.equal(by.x2.w / by.y2.w, 3 / 2, 'sides 3 and 2');
  assert.equal(by.xy.w, by.x2.w); assert.equal(by.xy.h, by.y2.h);
  KINDS.slice(0, 3).forEach((k) => assert.equal(by[k].cells, m.evaluate([m.tileTerm(tile(k, 1))], 3, 2)));
});

test('figure P = x² + 2xy − y²: 25 cells in all, and P(3, 2) = 17', () => {
  const svg = only((s) => { const ts = parseTiles(s); return ts.some((t) => t.cells > 0) && nOf(ts, 'xy', 1) === 2 && nOf(ts, 'y2', -1) === 1; }, 'P figure');
  const ts = parseTiles(svg);
  assert.equal(ts.length, 4);
  assert.equal(nOf(ts, 'x2', 1), 1); assert.equal(nOf(ts, 'xy', 1), 2); assert.equal(nOf(ts, 'y2', -1), 1);
  assert.equal(count(svg, /<rect class="cell"/g), 25);
  const cellsOf = (sign) => ts.filter((t) => t.sign === sign).reduce((a, t) => a + t.cells, 0);
  assert.equal(cellsOf(1), 9 + 6 + 6); assert.equal(cellsOf(-1), 4);
  const P = [T(1, 2), T(2, 1, 1), T(-1, 0, 2)];
  assert.equal(m.evaluate(P, 3, 2), 17);
  assert.equal(cellsOf(1) - cellsOf(-1), m.evaluate(P, 3, 2), 'counting squares gives the value');
  // the model's own picture of the same tiles
  assert.equal(m.evaluate(m.termsOf(ts.map((t) => tile(t.kind, t.sign))), 3, 2), 17);
  assert.equal(m.format(m.normalize(m.termsOf(ts.map((t) => tile(t.kind, t.sign))))), 'x² + 2xy ' + MINUS + ' y²');
});

test('figure 2x² + 3x² = 5x²: 10 positive x² tiles (2 + 3, then 5 in a row twice)', () => {
  const svg = only((s) => { const ts = parseTiles(s); return hasOnly(ts, { x2: 10 }) && ts.every((t) => t.sign === 1); }, '10 x² tiles');
  const ts = parseTiles(svg);
  assert.equal(ts.length, 10);
  assert.equal(nOf(ts, 'x2', 1), 10); assert.equal(nOf(ts, 'x2', -1), 0);
  ts.forEach((t) => assert.equal(t.w, t.h, 'square'));
  assert.equal(new Set(ts.map((t) => t.w)).size, 1, 'all the same size');
  // top: 2 and 3 (5 tiles), bottom: 5 tiles
  const rows = {};
  ts.forEach((t) => { const k = Math.round(t.y); rows[k] = (rows[k] || 0) + 1; });
  same(Object.values(rows).sort(), [5, 5]);
  assert.equal(m.degree([T(2, 2), T(3, 2)]), 2);
  assert.equal(m.format(m.normalize([T(2, 2), T(3, 2)])), '5x²');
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

test('figure with money: 2 notes of x, 3 notes of y (hook); 10 notes of 10 000 for 2 + 3 + 5 (like terms)', () => {
  const hook = steps.hook.figure.svg;
  assert.equal(notes(hook, 'nx'), 2); assert.equal(notes(hook, 'ny'), 3); assert.equal(notes(hook, 'n10'), 0);
  assert.equal(count(hook, /<rect class="note /g), 5);
  const t = m.normalize([T(2, 1), T(3, 0, 1)]);
  assert.equal(t.length, 2, '2x + 3y cannot be gathered');
  assert.equal(t.map((x) => x.c).join(), '2,3');
  assert.equal(m.evaluate([T(2, 1), T(3, 0, 1)], 10, 5), 35); assert.equal(m.evaluate([T(5, 1, 1)], 10, 5), 250);
  assert.notEqual(m.evaluate([T(2, 1), T(3, 0, 1)], 10, 5), m.evaluate([T(5, 1, 1)], 10, 5), 'so 2x + 3y is not 5xy');
  // same-value notes gather: 2 + 3 = 5 notes of the same sort; the figure draws 2, 3 and the 5 gathered ones (10 in all)
  const bank = only((s) => notes(s, 'n10') > 0, 'figure of 10 000 notes');
  assert.equal(notes(bank, 'n10'), 10);
  assert.equal(notes(bank, 'nx') + notes(bank, 'ny'), 0);
  assert.equal(10, 2 + 3 + 5);
});

test('figure of degrees x²y + 3xy − 4: three degree circles 3, 2, 0 and the highest is 3', () => {
  const svg = only((s) => count(s, /<circle class="deg"/g) > 0, 'degree circles');
  assert.equal(count(svg, /<circle class="deg"/g), 3);
  const P = [T(1, 2, 1), T(3, 1, 1), T(-4)];
  same(P.map(m.monoDegree), [3, 2, 0]);
  assert.equal(m.degree(P), 3);
  ['3', '2', '0'].forEach((d) => assert.ok(new RegExp('>' + d + '</text>').test(svg), 'the number ' + d + ' is written'));
  assert.equal(P.map(m.monoDegree).reduce((a, b) => a + b, 0), 5, 'the wrong answer would be the sum 5');
  assert.notEqual(m.degree(P), 5);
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

test('figure Q = 4x² + 3x − 4x² − 2x = x, Q(7) = 7 and the summary values x = 3: 9 + 6 = 15', () => {
  const Q = [T(4, 2), T(3, 1), T(-4, 2), T(-2, 1)];
  same(m.normalize(Q), [T(1, 1)]);
  assert.equal(m.format(m.normalize(Q)), 'x');
  assert.equal(m.evaluate(Q, 7, 0), 7);
  assert.equal(m.evaluate(m.normalize(Q), 7, 0), 7);
  const svg = only((s) => /Q = 7/.test(s), 'figure of Q');
  assert.match(svg, /Q = x/);
  assert.equal(m.degree(Q), 1);
  assert.equal(m.evaluate([T(1, 2), T(2, 1)], 3, 0), 9 + 6);
});

/* ================= 3. answers, from the model ================= */
test('c-degree: the degree of −5xy³ is 4', () => {
  const q = checkOf('c-degree');
  assert.equal(q.type, 'mcq');
  const want = m.monoDegree(T(-5, 1, 3));
  assert.equal(want, 4);
  assert.equal(num(correctOption(q).text.vi), want); assert.equal(num(correctOption(q).text.en), want);
  // the wrong options are the lesson's named mistakes: forgetting x (3) and taking the coefficient (−5)
  const shown = q.options.map((o) => num(o.text.vi)).sort((a, b) => a - b);
  same(shown, [-5, 3, 4]);
  assert.equal(3, 3, 'only the exponent of y'); assert.notEqual(want, 3); assert.notEqual(want, -5);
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

test('hook: 2x + 3y is not 5xy (answer index 1 of 3); the counter-example x = 10, y = 5 gives 35 and 250', () => {
  const h = steps.hook;
  assert.equal(h.options.length, 3);
  assert.equal(h.answer, 1);
  assert.equal(m.alike(T(2, 1), T(3, 0, 1)), false, '2x and 3y are not like terms');
  const left = m.evaluate([T(2, 1), T(3, 0, 1)], 10, 5), right = m.evaluate([T(5, 1, 1)], 10, 5);
  assert.equal(left, 35); assert.equal(right, 250);
  assert.notEqual(left, right);
  const card = steps.review.cards.find((c) => c.id === 'myth-5xy');
  assert.ok(card.back.vi.includes(String(left)) && card.back.vi.includes(String(right)), 'Vietnamese card shows 35 and 250');
  assert.ok(card.back.en.includes(String(left)) && card.back.en.includes(String(right)), 'English card shows 35 and 250');
  // 2x + 3y = 5xy is true only for a few special pairs, so one counter-example is enough
  let equalCount = 0;
  for (let x = -6; x <= 6; x++) for (let y = -6; y <= 6; y++) if (m.evaluate([T(2, 1), T(3, 0, 1)], x, y) === m.evaluate([T(5, 1, 1)], x, y)) equalCount++;
  assert.ok(equalCount < 169 / 4, 'equal only for a few pairs, not an identity (' + equalCount + ' of 169)');
});

test('review: like terms need the same variable part: x²y and xy² are not alike (x = 2, y = 1 gives 4 and 2)', () => {
  assert.equal(m.alike(T(1, 2, 1), T(1, 1, 2)), false);
  assert.equal(m.evaluate([T(1, 2, 1)], 2, 1), 4); assert.equal(m.evaluate([T(1, 1, 2)], 2, 1), 2);
  const fig = only((s) => /2·2·1 = 4/.test(s) && /2·1·1 = 2/.test(s), 'x²y and xy² figure');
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
  assert.ok(lesson.version >= 5);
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
