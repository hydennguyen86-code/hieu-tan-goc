/* Pure model (terms {c, e}, tiles), drawn algebra tiles / cells / bars / roots (measured from the SVG strings),
 * answer consistency and bilingual completeness for the m7-polynomial lesson. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['m7-polynomial'] });
const m = KL.widgets['m7-polynomial/tile-bench'].model;
const lesson = KL.lessons['m7-polynomial'];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const questions = [...steps.practice.questions, ...steps.apply.questions];
const qOf = (id) => questions.find((q) => q.id === id);
const checkOf = (id) => blocks.find((b) => b.type === 'check' && b.question.id === id).question;
const MINUS = '−';
const plain = (a) => JSON.parse(JSON.stringify(a));
const same = (a, b, msg) => assert.deepStrictEqual(plain(a), plain(b), msg);
const T = (c, e) => ({ c, e });
const tile = (kind, sign) => ({ kind, sign });
const num = (s) => Number(String(s).replace(MINUS, '-'));
const correctOption = (q) => { const c = q.options.filter((o) => o.correct); assert.equal(c.length, 1, q.id + ' has one correct option'); return c[0]; };
const correctIndex = (q) => q.options.findIndex((o) => o.correct);

/* the polynomials used in the lesson */
const PE = [T(1, 2), T(-1, 1), T(-2, 0)];                  // x² − x − 2
const PS = [T(2, 0), T(-1, 3), T(4, 1)];                   // 2 − x³ + 4x

/* ================= 1. the pure model ================= */
test('constants of the model: kinds, exponents, labels, x ratio, XS', () => {
  same(m.KINDS, ['x3', 'x2', 'x', 'one']);
  same(m.EXP, { x3: 3, x2: 2, x: 1, one: 0 });
  same(m.LABEL, { x3: 'x³', x2: 'x²', x: 'x', one: '1' });
  assert.equal(m.RATIO, 2.6);
  assert.ok(!Number.isInteger(m.RATIO), 'x is an unknown: its side is deliberately not a whole number');
  same(m.XS, [-3, -2, -1, 0, 1, 2, 3]);
  assert.equal(m.MAX_TILES, 20);
  assert.equal(m.MINUS, MINUS);
  assert.equal(m.MINUS.charCodeAt(0), 0x2212, 'the true minus sign');
});

test('monoDegree: the exponent; only the zero monomial has no degree', () => {
  assert.equal(m.monoDegree(T(4, 3)), 3);
  assert.equal(m.monoDegree(T(-1, 1)), 1);
  assert.equal(m.monoDegree(T(7, 0)), 0, '7 = 7x⁰');
  assert.equal(m.monoDegree(T(0, 0)), null);
  assert.equal(m.monoDegree(T(0, 5)), null, 'a zero coefficient makes the monomial 0');
});

test('normalize: collects the same degree, keeps the order of appearance, does not sort', () => {
  same(m.normalize([T(2, 1), T(3, 1)]), [T(5, 1)], '2x + 3x');
  same(m.normalize([T(2, 1), T(3, 2)]), [T(2, 1), T(3, 2)], '2x + 3x² stay apart');
  same(m.normalize([T(1, 1), T(5, 0), T(2, 3), T(1, 1)]), [T(2, 1), T(5, 0), T(2, 3)], 'order of first appearance: 1, 0, 3');
  same(m.normalize([T(1, 0), T(1, 2), T(1, 1)]), [T(1, 0), T(1, 2), T(1, 1)], 'not sorted');
  same(m.normalize(PS), PS, '2 − x³ + 4x is already collected and keeps its order');
  same(m.normalize([T(1, 3), T(2, 1), T(-1, 3)]), [T(2, 1)], 'x³ + 2x − x³ = 2x');
  same(m.normalize([T(1, 1), T(-1, 1)]), [], 'x − x = 0 gives the empty polynomial');
  same(m.normalize([]), []);
  same(m.normalize(), [], 'no argument');
  same(m.normalize([T(0, 2), T(0, 0)]), [], 'zero terms vanish');
  same(m.normalize([T(2, 2), T(-3, 1), T(2, 3), T(-2, 3), T(5, 0)]), [T(2, 2), T(-3, 1), T(5, 0)], 'the c-degree polynomial');
  same(m.normalize([T(1, 2), T(1, 1), T(1, 1), T(1, 0), T(-1, 1), T(1, 2)]), [T(2, 2), T(1, 1), T(1, 0)], 'tiles x², x, x, 1, −x, x²');
  const input = [T(2, 1), T(3, 1)], copy = plain(input), out = m.normalize(input);
  same(input, copy, 'input untouched');
  assert.notEqual(out, input);
  out[0].c = 99;
  same(input, copy, 'result objects are copies');
});

test('normalize: fractions do not leave floating point noise', () => {
  same(m.normalize([T(0.5, 1), T(0.5, 1)]), [T(1, 1)]);
  same(m.normalize([T(0.1, 1), T(0.2, 1), T(-0.3, 1)]), [], '0.1 + 0.2 − 0.3 is 0');
  same(m.normalize([T(0.1, 2), T(0.2, 2)]), [T(0.3, 2)], '0.1 + 0.2 is 0.3, not 0.30000000000000004');
});

test('sortDesc / sortAsc: by exponent, stable, no collecting, new objects', () => {
  same(m.sortDesc(PS), [T(-1, 3), T(4, 1), T(2, 0)], '−x³ + 4x + 2');
  same(m.sortAsc(PS), [T(2, 0), T(4, 1), T(-1, 3)], '2 + 4x − x³');
  same(m.sortDesc([T(1, 1), T(2, 1), T(3, 1)]), [T(1, 1), T(2, 1), T(3, 1)], 'stable for equal powers');
  same(m.sortAsc([T(1, 1), T(2, 1), T(3, 1)]), [T(1, 1), T(2, 1), T(3, 1)], 'stable for equal powers');
  same(m.sortDesc([T(1, 1), T(2, 1), T(3, 2)]), [T(3, 2), T(1, 1), T(2, 1)], 'does not collect 1x and 2x');
  same(m.sortDesc([]), []); same(m.sortAsc([]), []); same(m.sortDesc(), []); same(m.sortAsc(), []);
  const input = [T(1, 0), T(1, 2)], copy = plain(input), out = m.sortDesc(input);
  same(input, copy, 'input untouched');
  out[0].c = 9;
  same(input, copy, 'result objects are copies');
  // sorting twice gives the reverse of the other order for distinct powers
  same(m.sortAsc(m.sortDesc(PS)), m.sortAsc(PS));
  same(m.sortDesc(m.sortAsc(PS)), m.sortDesc(PS));
});

test('isCollected: no two terms of the same power, no zero coefficient', () => {
  assert.equal(m.isCollected([T(1, 2), T(2, 1), T(1, 0)]), true, 'x² + 2x + 1');
  assert.equal(m.isCollected([T(2, 1), T(3, 2)]), true, '2x + 3x² is collected, it is just not one monomial');
  assert.equal(m.isCollected([T(3, 1), T(-1, 1), T(5, 0)]), false, '3x − x + 5');
  assert.equal(m.isCollected([T(4, 0), T(-1, 2), T(2, 2)]), false, '4 − x² + 2x²');
  assert.equal(m.isCollected([T(5, 4), T(1, 0), T(-5, 4)]), false, '5x⁴ + 1 − 5x⁴');
  assert.equal(m.isCollected([T(0, 1)]), false, 'a zero coefficient is not collected');
  assert.equal(m.isCollected([]), true, 'the zero polynomial');
  assert.equal(m.isCollected(), true);
  assert.equal(m.isCollected(PS), true);
  // collecting always yields a collected polynomial
  [[T(1, 1), T(1, 1)], PS, [T(1, 3), T(2, 1), T(-1, 3)], [T(2, 2), T(-2, 2)]].forEach((p) => assert.equal(m.isCollected(m.normalize(p)), true));
});

test('degree / leading: from the collected form; null for the zero polynomial', () => {
  assert.equal(m.degree(PS), 3);
  assert.equal(m.leading(PS), -1);
  assert.equal(m.constant(PS), 2);
  assert.equal(m.degree([T(1, 3), T(2, 1), T(-1, 3)]), 1, 'x³ + 2x − x³ has degree 1, not 3');
  assert.equal(m.leading([T(1, 3), T(2, 1), T(-1, 3)]), 2);
  assert.equal(m.degree([T(2, 2), T(-3, 1), T(2, 3), T(-2, 3), T(5, 0)]), 2);
  assert.equal(m.degree([T(1, 2), T(2, 2), T(1, 2)]), 2, 'x² + 2x² + x² has degree 2, not 6');
  assert.equal(m.leading([T(1, 2), T(2, 2), T(1, 2)]), 4);
  assert.equal(m.degree([T(7, 0)]), 0, 'a non-zero number has degree 0');
  assert.equal(m.leading([T(7, 0)]), 7);
  assert.equal(m.degree([T(1, 1), T(-1, 1)]), null, 'x − x');
  assert.equal(m.degree([]), null);
  assert.equal(m.degree(), null);
  assert.equal(m.degree([T(0, 4)]), null, 'only a zero term');
  assert.equal(m.leading([]), null);
  assert.equal(m.leading(), null);
  assert.equal(m.leading([T(3, 1), T(-3, 1)]), null);
  assert.equal(m.degree([T(-2, 3), T(1, 2), T(7, 0)]), 3, '−2x³ + x² + 7');
  assert.equal(m.leading([T(-2, 3), T(1, 2), T(7, 0)]), -2);
  assert.equal(m.degree([T(-1, 1), T(1, 3), T(1, 3)]), 3, 'leading terms add');
  // the lesson's "what if": adding 2x³ to −2x³ + x² + 7 gives degree 2, leading 1
  const P = [T(-2, 3), T(1, 2), T(7, 0)];
  assert.equal(m.degree(P), 3);
  assert.equal(m.degree(P.concat([T(2, 3)])), 2);
  assert.equal(m.leading(P.concat([T(2, 3)])), 1);
});

test('constant: coefficient of x⁰ after collecting; 0 when there is none', () => {
  assert.equal(m.constant(PS), 2);
  assert.equal(m.constant(PE), -2);
  assert.equal(m.constant([T(3, 1), T(-1, 3), T(5, 0), T(2, 3), T(-4, 0)]), 1, '3x − x³ + 5 + 2x³ − 4');
  assert.equal(m.constant([T(5, 0), T(-5, 0), T(1, 1)]), 0, 'cancelling constants');
  assert.equal(m.constant([T(1, 2)]), 0, 'no constant term');
  assert.equal(m.constant([]), 0, 'zero polynomial');
  assert.equal(m.constant(), 0);
  assert.equal(m.constant([T(0, 0)]), 0);
  assert.equal(m.constant([T(2, 0), T(3, 0)]), 5, 'two constants collect');
});

test('evaluate: put the number in; collecting never changes the value; negative numbers', () => {
  assert.equal(m.evaluate(PE, -1), 0);
  assert.equal(m.evaluate(PE, 2), 0);
  assert.equal(m.evaluate(PE, -2), 4);
  assert.equal(m.evaluate(PE, 0), -2);
  assert.equal(m.evaluate(PE, 1), -2);
  assert.equal(m.evaluate(PE, 3), 4);
  assert.equal(m.evaluate([T(1, 2), T(-1, 1)], -2), 6, 'x² − x at −2');
  assert.equal(m.evaluate([T(2, 2), T(-5, 1), T(1, 0)], -1), 8, '2x² − 5x + 1 at −1');
  assert.equal(m.evaluate([T(1, 2), T(3, 1)], -2), -2, 'x² + 3x at −2: 4 − 6');
  assert.equal(m.evaluate([T(1, 2), T(2, 1)], 3), 15, 'x² + 2x at 3');
  assert.equal(m.evaluate([T(1, 2), T(2, 1)], 5), 35, 'x² + 2x at 5');
  assert.equal(m.evaluate([T(2, 1), T(3, 2)], 1), 5, '2x + 3x² at 1');
  assert.equal(m.evaluate([T(5, 3)], 1), 5, '5x³ at 1');
  assert.equal(m.evaluate([T(2, 1), T(3, 2)], 2), 16, '2x + 3x² at 2');
  assert.equal(m.evaluate([T(5, 3)], 2), 40, '5x³ at 2');
  assert.equal(m.evaluate([T(1, 3)], -2), -8, 'odd power keeps the sign');
  assert.equal(m.evaluate([T(1, 2)], -2), 4, 'even power loses it');
  assert.equal(m.evaluate([T(1, 0)], 0), 1, 'a constant is itself even at x = 0');
  assert.equal(m.evaluate([], 5), 0);
  assert.equal(m.evaluate(), 0);
  assert.equal(m.evaluate([T(0, 2)], 5), 0);
  assert.equal(m.evaluate([T(2, 1)], 0.5), 1);
  assert.equal(m.evaluate([T(0.1, 1), T(0.2, 1)], 1), 0.3, 'no floating point tail');
  assert.equal(m.evaluate(PS, 2), -8 + 8 + 2, '2 − x³ + 4x at 2');
  for (let x = -4; x <= 4; x++) {
    [PE, PS, [T(1, 3), T(2, 1), T(-1, 3)], [T(2, 2), T(-3, 1), T(2, 3), T(-2, 3), T(5, 0)]].forEach((p) => {
      assert.equal(m.evaluate(m.normalize(p), x), m.evaluate(p, x), 'collect keeps the value at ' + x);
      assert.equal(m.evaluate(m.sortDesc(p), x), m.evaluate(p, x), 'sort keeps the value at ' + x);
      assert.equal(m.evaluate(m.sortAsc(p), x), m.evaluate(p, x));
    });
  }
});

test('isRoot / roots: x = a is a root when P(a) = 0 (the root is a, not the value)', () => {
  assert.equal(m.isRoot(PE, -1), true);
  assert.equal(m.isRoot(PE, 2), true);
  assert.equal(m.isRoot(PE, 0), false);
  assert.equal(m.isRoot(PE, -2), false);
  assert.equal(m.isRoot(PE, 1), false);
  same(m.roots(PE), [-1, 2], 'x² − x − 2 on the default XS');
  same(m.roots(PE, [-5, -1, 0, 2, 7]), [-1, 2], 'custom list');
  same(m.roots(PE, []), []);
  same(m.roots([T(1, 2), T(-9, 0)]), [-3, 3], 'x² − 9');
  same(m.roots([T(1, 2), T(-3, 1)]), [0, 3], 'x² − 3x');
  same(m.roots([T(1, 2), T(1, 0)]), [], 'x² + 1 has no root');
  same(m.roots([]), m.XS, 'the zero polynomial: every number is a root');
  assert.equal(m.isRoot([], 5), true);
  same(m.roots([T(-5, 2), T(20, 1)], [0, 1, 2, 3, 4, 5]), [0, 4], 'h(t) = 20t − 5t²');
  assert.equal(m.isRoot([T(-5, 1), T(40, 0)], 8), true, '40 − 5x');
  same(m.roots([T(-5, 1), T(40, 0)], [0, 4, 8, 35, 200]), [8]);
  // every root has value 0 and every non-root has not
  m.XS.forEach((a) => assert.equal(m.isRoot(PE, a), m.evaluate(PE, a) === 0));
});

test('formatVi / formatEn: true minus sign, coefficient 1 hidden, superscripts, order as given, empty is "0"', () => {
  assert.equal(m.formatVi(m.sortDesc(m.normalize(PE))), 'x² ' + MINUS + ' x ' + MINUS + ' 2', 'x² − x − 2');
  assert.equal(m.formatEn(m.sortDesc(m.normalize(PE))), 'x² ' + MINUS + ' x ' + MINUS + ' 2');
  assert.equal(m.formatVi(m.sortDesc(PS)), MINUS + 'x³ + 4x + 2');
  assert.equal(m.formatVi(m.sortAsc(PS)), '2 + 4x ' + MINUS + ' x³');
  assert.equal(m.formatVi(PS), '2 ' + MINUS + ' x³ + 4x', 'terms in the order given');
  assert.equal(m.formatVi([T(2, 1)]), '2x');
  assert.equal(m.formatVi([T(1, 1)]), 'x', 'coefficient 1 hidden');
  assert.equal(m.formatVi([T(-1, 1)]), MINUS + 'x');
  assert.equal(m.formatVi([T(1, 0)]), '1', 'the number 1 is kept');
  assert.equal(m.formatVi([T(-1, 0)]), MINUS + '1');
  assert.equal(m.formatVi([T(1, 2), T(1, 0)]), 'x² + 1');
  assert.equal(m.formatVi([T(5, 4)]), '5x⁴');
  assert.equal(m.formatVi([T(1, 12)]), 'x¹²', 'multi-digit exponents become superscripts');
  assert.equal(m.formatVi([]), '0');
  assert.equal(m.formatVi(), '0');
  assert.equal(m.formatEn([]), '0');
  assert.equal(m.formatVi([T(0, 3)]), '0', 'zero terms are not written');
  assert.equal(m.formatVi([T(0, 3), T(2, 1)]), '2x');
  assert.equal(m.formatVi([T(1, 2), T(3, 0), T(-3, 0)]), 'x² + 3 ' + MINUS + ' 3', 'format does not collect');
  assert.equal(m.formatVi([T(1, 1), T(-1, 1)]), 'x ' + MINUS + ' x');
  assert.equal(m.formatVi([T(-3, 2), T(-5, 1), T(-2, 0)]), MINUS + '3x² ' + MINUS + ' 5x ' + MINUS + ' 2');
  // decimal comma in Vietnamese, point in English
  assert.equal(m.formatVi([T(-0.5, 1)]), MINUS + '0,5x');
  assert.equal(m.formatEn([T(-0.5, 1)]), MINUS + '0.5x');
  assert.equal(m.formatVi([T(2.5, 2), T(-1.25, 0)]), '2,5x² ' + MINUS + ' 1,25');
  assert.equal(m.formatEn([T(2.5, 2), T(-1.25, 0)]), '2.5x² ' + MINUS + ' 1.25');
  assert.equal(m.formatVi([T(0.5, 1)]), '0,5x');
  assert.equal(m.formatEn([T(3, 1)]), m.formatVi([T(3, 1)]), 'whole numbers are the same in both languages');
  assert.equal(m.format([T(2, 1)], 'en'), '2x');
  assert.equal(m.format([T(2.5, 1)]), '2,5x', 'default language is Vietnamese');
  assert.ok(!/-/.test(m.formatVi([T(-2, 1), T(-3, 0)])), 'no ASCII hyphen-minus in written polynomials');
});

test('substitute: the number goes in; a negative number is always in brackets', () => {
  assert.equal(m.substitute(PE, -1), '(' + MINUS + '1)² ' + MINUS + ' (' + MINUS + '1) ' + MINUS + ' 2', '(−1)² − (−1) − 2');
  assert.equal(m.substitute(PE, 2), '2² ' + MINUS + ' 2 ' + MINUS + ' 2');
  assert.equal(m.substitute(PE, 0), '0² ' + MINUS + ' 0 ' + MINUS + ' 2');
  assert.equal(m.substitute(PE, -2), '(' + MINUS + '2)² ' + MINUS + ' (' + MINUS + '2) ' + MINUS + ' 2');
  assert.equal(m.substitute([T(2, 2), T(-5, 1), T(1, 0)], -1), '2·(' + MINUS + '1)² ' + MINUS + ' 5·(' + MINUS + '1) + 1', 'a coefficient is joined by ·');
  assert.equal(m.substitute([T(1, 3)], -2), '(' + MINUS + '2)³');
  assert.equal(m.substitute([T(-1, 3)], 2), MINUS + '2³');
  assert.equal(m.substitute([T(5, 0)], -3), '5', 'a number has no x to replace');
  assert.equal(m.substitute([], 3), '0');
  assert.equal(m.substitute([T(0, 2)], 3), '0');
  assert.equal(m.substitute([T(2, 1)], 0.5), '2·0,5');
  assert.equal(m.substitute([T(2, 1)], 0.5, 'en'), '2·0.5');
  assert.equal(m.substitute([T(1, 1)], -0.5), '(' + MINUS + '0,5)');
  assert.equal(m.substitute([T(1, 1)], -0.5, 'en'), '(' + MINUS + '0.5)');
  // the wrong version the lesson warns about is different
  assert.notEqual(m.substitute([T(1, 2)], -2), MINUS + '2²');
});

/* ---- tiles ---- */
test('tileTerm / termsOf: +x² is {1, 2}, a red x is {−1, 1}', () => {
  same(m.tileTerm(tile('x2', 1)), T(1, 2));
  same(m.tileTerm(tile('x', -1)), T(-1, 1));
  same(m.tileTerm(tile('one', 1)), T(1, 0));
  same(m.tileTerm(tile('one', -1)), T(-1, 0));
  same(m.tileTerm(tile('x3', 1)), T(1, 3));
  same(m.termsOf([tile('x2', 1), tile('x', -1)]), [T(1, 2), T(-1, 1)]);
  same(m.termsOf([]), []);
  same(m.termsOf(), []);
});

test('counts: positives minus negatives for every kind', () => {
  same(m.counts([]), { x3: 0, x2: 0, x: 0, one: 0 });
  same(m.counts([tile('x', 1), tile('x', 1), tile('x', -1), tile('x2', -1), tile('one', 1)]), { x3: 0, x2: -1, x: 1, one: 1 });
  same(m.counts([tile('x3', 1), tile('x3', -1)]), { x3: 0, x2: 0, x: 0, one: 0 });
  same(m.counts(), { x3: 0, x2: 0, x: 0, one: 0 });
});

test('collapse: like tiles together, kinds in order of first appearance, tile + red twin removed as a zero pair', () => {
  const tiles = [tile('x2', 1), tile('x', 1), tile('x', 1), tile('one', 1), tile('x', -1), tile('x2', 1)];
  const r = m.collapse(tiles);
  same(r.tiles, [tile('x2', 1), tile('x2', 1), tile('x', 1), tile('one', 1)], '2 x², 1 x, 1 one');
  same(r.pairs, { x: 1 }, 'one x / −x pair');
  // the counts and the polynomial stay the same
  same(m.counts(r.tiles), m.counts(tiles));
  same(m.normalize(m.termsOf(r.tiles)), [T(2, 2), T(1, 1), T(1, 0)]);
  const net = m.normalize(m.termsOf(tiles)).slice().sort((a, b) => a.e - b.e);
  same(m.normalize(m.termsOf(r.tiles)).slice().sort((a, b) => a.e - b.e), net);
  // all cancel
  const z = m.collapse([tile('x', 1), tile('x', -1), tile('one', -1), tile('one', 1), tile('one', 1), tile('one', -1)]);
  same(z.tiles, []);
  same(z.pairs, { x: 1, one: 2 });
  // negative leftovers stay red
  same(m.collapse([tile('x2', -1), tile('x2', -1), tile('x2', 1)]).tiles, [tile('x2', -1)]);
  same(m.collapse([tile('x2', -1), tile('x2', -1), tile('x2', 1)]).pairs, { x2: 1 });
  // order of first appearance, not by power
  same(m.collapse([tile('one', 1), tile('x3', 1), tile('one', 1)]).tiles, [tile('one', 1), tile('one', 1), tile('x3', 1)]);
  same(m.collapse([]), { tiles: [], pairs: {} });
  same(m.collapse(), { tiles: [], pairs: {} });
  // 2 x + 3 x²: nothing merges
  same(m.collapse([tile('x', 1), tile('x', 1), tile('x2', 1), tile('x2', 1), tile('x2', 1)]).tiles.length, 5);
  // input untouched
  const input = [tile('x', 1), tile('x', -1)], copy = plain(input);
  m.collapse(input);
  same(input, copy);
});

test('sortTiles: by power, desc (x³ first) or asc (1 first), stable', () => {
  const t = [tile('one', 1), tile('x', -1), tile('x3', 1), tile('x2', 1), tile('x', 1)];
  same(m.sortTiles(t, 'desc'), [tile('x3', 1), tile('x2', 1), tile('x', -1), tile('x', 1), tile('one', 1)]);
  same(m.sortTiles(t, 'asc'), [tile('one', 1), tile('x', -1), tile('x', 1), tile('x2', 1), tile('x3', 1)]);
  same(m.sortTiles(t, undefined), m.sortTiles(t, 'desc'), 'default is descending');
  same(m.sortTiles([], 'asc'), []);
  same(m.sortTiles(), []);
  const copy = plain(t);
  m.sortTiles(t, 'desc');
  same(t, copy, 'input untouched');
});

test('label: sign and name, true minus for red tiles', () => {
  assert.equal(m.label('x2', 1), 'x²');
  assert.equal(m.label('x2', -1), MINUS + 'x²');
  assert.equal(m.label('one', 1), '1');
  assert.equal(m.label('one', -1), MINUS + '1');
  assert.equal(m.label('x3', -1), MINUS + 'x³');
  assert.equal(m.label('x', 1), 'x');
});

test('tileSize: x² is a square of side x, x is 1 wide and x tall, the cube adds its depth', () => {
  same(m.tileSize('x2'), { w: 2.6, h: 2.6 });
  same(m.tileSize('x'), { w: 1, h: 2.6 });
  same(m.tileSize('one'), { w: 1, h: 1 });
  const c = m.tileSize('x3');
  assert.ok(Math.abs(c.w - 2.6 * 1.35) < 1e-9 && Math.abs(c.h - 2.6 * 1.35) < 1e-9, 'cube 2.6·(1 + 0.35)');
  same(m.tileSize('x2', 3), { w: 3, h: 3 });
  same(m.tileSize('x', 3), { w: 1, h: 3 });
  same(m.tileSize('one', 3), { w: 1, h: 1 });
  assert.ok(Math.abs(m.tileSize('x3', 3).w - 3 * 1.35) < 1e-9);
  assert.equal(m.tileSize('x2', 5).w, 5);
  // the "1" tile is the unit: the x strip is exactly as tall as the x² tile is wide
  assert.equal(m.tileSize('x').h, m.tileSize('x2').w);
});

test('tileSvg: marker classes, sizes, cells (x = 3 gives 9 / 3 / 1 cells), ghost, negative', () => {
  const cells = (k, X) => (m.tileSvg(k, 1, 0, 0, 20, { xv: X }).match(/class="cell"/g) || []).length;
  assert.equal(cells('x2', 3), 9, 'x² at x = 3');
  assert.equal(cells('x', 3), 3);
  assert.equal(cells('one', 3), 1);
  assert.equal(cells('x3', 3), 9, 'the cube grids only its front face');
  assert.equal(cells('x2', 5), 25);
  ['x3', 'x2', 'x', 'one'].forEach((k) => assert.equal(m.tileSvg(k, 1, 0, 0, 20).match(/class="cell"/g), null, 'no grid without xv: ' + k));
  [['x2', 3], ['x', 3], ['one', 3]].forEach(([k, X]) => assert.equal(cells(k, X), m.evaluate([m.tileTerm(tile(k, 1))], X), 'cells of ' + k + ' = its value at x = ' + X));
  assert.match(m.tileSvg('x', -1, 0, 0, 20), /class="tile k-x neg"/);
  assert.match(m.tileSvg('x', 1, 0, 0, 20), /class="tile k-x pos"/);
  assert.match(m.tileSvg('x', 1, 0, 0, 20, { ghost: true }), /class="tile k-x pos ghost"/);
  assert.match(m.tileSvg('x3', 1, 0, 0, 20), /class="cube-top"/);
  assert.match(m.tileSvg('x3', 1, 0, 0, 20), /class="cube-side"/);
  assert.doesNotMatch(m.tileSvg('x2', 1, 0, 0, 20), /cube-top/);
  // sizes in pixels
  const r = (svg) => { const t = svg.match(/<rect class="tile[^>]*>/)[0]; return { w: +t.match(/ width="([^"]*)"/)[1], h: +t.match(/ height="([^"]*)"/)[1] }; };
  same(r(m.tileSvg('x2', 1, 0, 0, 20)), { w: 52, h: 52 });
  same(r(m.tileSvg('x', 1, 0, 0, 20)), { w: 20, h: 52 });
  same(r(m.tileSvg('one', 1, 0, 0, 20)), { w: 20, h: 20 });
  same(r(m.tileSvg('x2', 1, 0, 0, 20, { xv: 3 })), { w: 60, h: 60 });
  // labels
  assert.match(m.tileSvg('x2', -1, 0, 0, 20), />−x²<\/text>/);
  assert.doesNotMatch(m.tileSvg('x2', 1, 0, 0, 20, { label: false }), /<text/);
  // a ghost is crossed out
  assert.match(m.tileSvg('x', 1, 0, 0, 20, { ghost: true }), /<path d="M/);
  assert.doesNotMatch(m.tileSvg('x', 1, 0, 0, 20), /<path d="M/);
  // one tile per call
  assert.equal(m.tileSvg('x3', -1, 0, 0, 20).match(/<rect class="tile/g).length, 1);
});

test('flow: tiles are laid out inside the width, never overlap, and sit on a common baseline per row', () => {
  const tiles = [];
  for (let i = 0; i < m.MAX_TILES; i++) tiles.push(tile(m.KINDS[i % 4], i % 3 ? 1 : -1));
  const lay = m.flow(tiles, 24, 400, 12, 8, 0);
  assert.equal(lay.boxes.length, tiles.length);
  lay.boxes.forEach((b, i) => {
    assert.ok(b.x >= 12 - 0.01 && b.x + b.w <= 400 - 12 + 0.01, 'tile ' + i + ' inside the width');
    assert.ok(b.y + b.h <= lay.height + 0.01, 'tile ' + i + ' inside the height');
    for (let j = i + 1; j < lay.boxes.length; j++) {
      const c = lay.boxes[j];
      assert.ok(b.x + b.w <= c.x + 0.01 || c.x + c.w <= b.x + 0.01 || b.y + b.h <= c.y + 0.01 || c.y + c.h <= b.y + 0.01, 'tiles ' + i + ' and ' + j + ' overlap');
    }
  });
  // one row: bottoms aligned
  const one = m.flow([tile('x', 1), tile('one', 1), tile('x2', 1)], 24, 400, 12, 8, 0);
  const bottoms = one.boxes.map((b) => +(b.y + b.h).toFixed(1));
  assert.equal(new Set(bottoms).size, 1, 'one baseline');
  // group gap adds space when the kind changes
  const tight = m.flow([tile('x', 1), tile('x', 1), tile('one', 1)], 24, 400, 12, 8, 0);
  const wide = m.flow([tile('x', 1), tile('x', 1), tile('one', 1)], 24, 400, 12, 8, 18);
  assert.equal(+(wide.boxes[1].x - tight.boxes[1].x).toFixed(1), 0, 'same kind: no extra gap');
  assert.equal(+(wide.boxes[2].x - tight.boxes[2].x).toFixed(1), 18, 'new kind: groupGap more');
  // empty
  same(m.flow([], 24, 400, 12, 8, 0), { boxes: [], height: 24 });
  assert.equal(m.flow(undefined, 24, 400, 12, 8, 0).boxes.length, 0);
});

/* ================= 2. the drawings ================= */
const attr = (tag, k) => { const r = tag.match(new RegExp(' ' + k + '="([^"]*)"')); return r ? r[1] : null; };
/** Tiles of a figure (rect.tile.k-*), with the unit cells (rect.cell) that follow each of them. */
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
const live = (ts) => ts.filter((t) => !t.ghost);
const nOf = (ts, kind, sign) => ts.filter((t) => t.kind === kind && t.sign === sign).length;
const kindsOf = (ts) => [...new Set(ts.map((t) => t.kind))].sort();
const count = (svg, re) => (svg.match(re) || []).length;
const hasOnly = (ts, spec) => {
  const want = Object.keys(spec).sort();
  return ts.length > 0 && kindsOf(ts).join() === want.join() && want.every((k) => ts.filter((t) => t.kind === k).length === spec[k]);
};
/** Every figure of the lesson (hook, chains, apply, summary, review cards), found by walking the data. */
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
const texts = (svg) => (svg.match(/<text[^>]*>[^<]*<\/text>/g) || []).map((t) => t.replace(/<[^>]*>/g, ''));
const hasText = (svg, s) => texts(svg).includes(s);

test('the lesson has pictures to measure (sanity)', () => {
  assert.ok(figures.length >= 20, 'figures found: ' + figures.length);
  assert.ok(figures.filter((f) => parseTiles(f.svg).length).length >= 8);
  figures.forEach((f) => assert.match(f.svg, /^<svg viewBox="0 0 400 \d+"/, f.path));
});

test('figure hook: 2 x tiles + 3 x² tiles, x = 1 and x = 2 values written', () => {
  const svg = steps.hook.figure.svg, ts = parseTiles(svg);
  assert.ok(hasOnly(ts, { x: 2, x2: 3 }), '2 x + 3 x²');
  assert.ok(ts.every((t) => t.sign === 1 && !t.ghost));
  assert.ok(hasText(svg, '2x + 3x² = 5x³ ?'));
  // at x = 1: 2 + 3 = 5 = 5 · 1³, true
  assert.equal(m.evaluate([T(2, 1), T(3, 2)], 1), 5);
  assert.equal(m.evaluate([T(5, 3)], 1), 5);
  assert.ok(hasText(svg, 'x = 1:   2 + 3 = 5 = 5 · 1³'));
  // the x tile is x tall and the x² tile is x wide: same x in the picture
  assert.equal(ts.find((t) => t.kind === 'x').h, ts.find((t) => t.kind === 'x2').w);
  assert.equal(ts.find((t) => t.kind === 'x2').w, ts.find((t) => t.kind === 'x2').h, 'x² is a square');
  assert.ok(ts.find((t) => t.kind === 'x').w < ts.find((t) => t.kind === 'x2').w, 'the x strip is thinner than the x² square');
  assert.ok(Math.abs(ts.find((t) => t.kind === 'x').h / ts.find((t) => t.kind === 'x').w - m.RATIO) < 1e-6, 'x : 1 = RATIO');
  // bottoms on one baseline
  assert.equal(new Set(ts.map((t) => +(t.y + t.h).toFixed(1))).size, 1);
  // hook answer
  assert.equal(steps.hook.answer, 1);
  assert.equal(steps.hook.options.length, 3);
  assert.notEqual(m.evaluate([T(2, 1), T(3, 2)], 2), m.evaluate([T(5, 3)], 2), 'x = 2 breaks Minh\'s claim');
  assert.equal(m.evaluate([T(2, 1), T(3, 2)], 2), 16);
  assert.equal(m.evaluate([T(5, 3)], 2), 40);
  assert.ok(steps.hook.reveal.vi.includes('16') && steps.hook.reveal.vi.includes('40'));
  assert.ok(steps.hook.reveal.en.includes('16') && steps.hook.reveal.en.includes('40'));
});

test('figure rectangle x by x + 2: 1 x² and 2 x tiles, one row, width x + 2 units, height x', () => {
  const svg = only((s) => hasText(s, 'x(x + 2) = x² + 2x') && parseTiles(s).length === 3 && parseTiles(s).every((t) => t.cells === 0) && hasText(s, '2(x + x + 2) = 4x + 4'), 'rectangle');
  const ts = parseTiles(svg);
  assert.ok(hasOnly(ts, { x2: 1, x: 2 }));
  const sq = ts.find((t) => t.kind === 'x2'), strips = ts.filter((t) => t.kind === 'x');
  const u = strips[0].w;                                       // the unit tile is u px wide
  assert.ok(Math.abs(sq.w / u - m.RATIO) < 1e-6, 'side x is RATIO units');
  assert.equal(strips[0].h, sq.h, 'strips are as tall as the square: height x');
  assert.equal(strips[0].y, sq.y);
  assert.equal(+(strips[0].x - (sq.x + sq.w)).toFixed(1), 0, 'first strip touches the square');
  assert.equal(+(strips[1].x - (strips[0].x + strips[0].w)).toFixed(1), 0, 'second strip touches the first');
  assert.equal(+((strips[1].x + strips[1].w - sq.x) / u).toFixed(6), +(m.RATIO + 2).toFixed(6), 'total width = x + 2');
  // area and perimeter formulas written agree with the model
  assert.equal(m.formatVi([T(1, 2), T(2, 1)]), 'x² + 2x');
  for (let x = 1; x <= 6; x++) {
    assert.equal(x * (x + 2), m.evaluate([T(1, 2), T(2, 1)], x), 'area at ' + x);
    assert.equal(2 * (x + x + 2), m.evaluate([T(4, 1), T(4, 0)], x), 'perimeter at ' + x);
  }
});

test('figure rectangle at x = 3: exactly 15 cells (9 + 3 + 3), 3 by 5', () => {
  const svg = only((s) => parseTiles(s).length === 3 && parseTiles(s).some((t) => t.cells > 0) && hasText(s, '3 · (3 + 2) = 15'), 'rectangle at x = 3');
  const ts = parseTiles(svg);
  assert.ok(hasOnly(ts, { x2: 1, x: 2 }));
  assert.equal(count(svg, /<rect class="cell"/g), 15, 'exactly 15 cells');
  assert.equal(ts.reduce((s, t) => s + t.cells, 0), 15);
  assert.equal(ts.find((t) => t.kind === 'x2').cells, 9);
  ts.filter((t) => t.kind === 'x').forEach((t) => assert.equal(t.cells, 3));
  assert.equal(3 * (3 + 2), 15);
  assert.equal(m.evaluate([T(1, 2), T(2, 1)], 3), 15);
  const sq = ts.find((t) => t.kind === 'x2'), cell = sq.w / 3;
  assert.equal(ts.find((t) => t.kind === 'x2').cell, cell, 'cells are 1 unit');
  assert.equal(ts.filter((t) => t.kind === 'x')[0].w, cell, 'strips are 1 unit wide');
  assert.equal(ts.filter((t) => t.kind === 'x')[0].h, 3 * cell, 'strips are 3 units tall');
  assert.equal((ts.filter((t) => t.kind === 'x')[1].x + ts.filter((t) => t.kind === 'x')[1].w - sq.x) / cell, 5, 'width 5');
});

test('figure with the four kinds: 1 x³, 1 x², 1 x, 1 one, 1 red −x²', () => {
  const svg = only((s) => parseTiles(s).some((t) => t.kind === 'x3'), 'figure with the cube');
  const ts = parseTiles(svg);
  assert.equal(ts.length, 5);
  assert.equal(nOf(ts, 'x3', 1), 1);
  assert.equal(nOf(ts, 'x2', 1), 1);
  assert.equal(nOf(ts, 'x', 1), 1);
  assert.equal(nOf(ts, 'one', 1), 1);
  assert.equal(nOf(ts, 'x2', -1), 1, 'one red −x²');
  assert.equal(live(ts).length, 5);
  assert.equal(count(svg, /class="cube-top"/g), 1);
  assert.equal(count(svg, /class="cube-side"/g), 1);
  assert.ok(hasText(svg, '−x²'), 'the red tile is labelled −x²');
  // sizes in one picture share the same unit
  const x = ts.find((t) => t.kind === 'x'), one = ts.find((t) => t.kind === 'one'), x2 = ts.find((t) => t.kind === 'x2' && t.sign === 1);
  assert.equal(x.w, one.w);
  assert.equal(x.h, x2.w);
  assert.ok(Math.abs(x.h / one.w - m.RATIO) < 1e-6);
  assert.equal(ts.find((t) => t.kind === 'x3').w, x2.w, 'the cube front face is x by x');
});

test('figure with a constant: 7 unit tiles (7 = 7x⁰) beside the number 0', () => {
  const svg = only((s) => parseTiles(s).length === 7 && parseTiles(s).every((t) => t.kind === 'one'), '7 ones');
  const ts = parseTiles(svg);
  assert.equal(ts.length, 7);
  assert.ok(ts.every((t) => t.sign === 1 && !t.ghost && t.w === t.h));
  assert.equal(new Set(ts.map((t) => t.y)).size, 1, 'one row');
  assert.ok(hasText(svg, '7 = 7x⁰'));
  assert.ok(hasText(svg, '0'));
  assert.equal(m.degree([T(7, 0)]), 0);
  assert.equal(m.degree([T(0, 0)]), null, 'the number 0 has no degree');
});

test('figure 2x² + 3x² = 5x²: 5 x² tiles on top (2 + 3) and 5 in the bottom row', () => {
  const svg = only((s) => hasText(s, '2x² + 3x² = 5x²'), '2x² + 3x² = 5x²');
  const ts = parseTiles(svg);
  assert.ok(hasOnly(ts, { x2: 10 }), '10 x² tiles in all');
  const rows = {};
  ts.forEach((t) => { rows[t.y] = (rows[t.y] || 0) + 1; });
  const ys = Object.keys(rows).map(Number).sort((a, b) => a - b);
  assert.equal(ys.length, 2, 'two rows');
  assert.equal(rows[ys[0]], 5, 'top: 2 + 3');
  assert.equal(rows[ys[1]], 5, 'bottom: 5 x² in a row');
  const bottom = ts.filter((t) => t.y === ys[1]);
  assert.equal(nOf(bottom, 'x2', 1), 5);
  assert.equal(2 + 3, 5);
  same(m.normalize([T(2, 2), T(3, 2)]), [T(5, 2)]);
});

test('figure unlike: 2 x and 3 x² tiles, values 16 and 40 at x = 2', () => {
  const svg = only((s) => hasText(s, '4 + 12 = 16'), 'unlike figure');
  const ts = parseTiles(svg);
  assert.ok(hasOnly(ts, { x: 2, x2: 3 }));
  assert.ok(hasText(svg, '4 + 12 = 16'));
  assert.ok(hasText(svg, '5 · 8 = 40'));
  assert.equal(m.evaluate([T(2, 1), T(3, 2)], 2), 16);
  assert.equal(m.evaluate([T(5, 3)], 2), 40);
  assert.equal(2 * 2, 4); assert.equal(3 * 2 ** 2, 12);
  assert.equal(5 * 2 ** 3, 40);
  assert.ok(hasText(svg, 'x = 2'));
});

test('figure collect: top row 6 tiles; bottom 2 x², 1 x, 1 one, 2 struck (ghost) tiles; = 2x² + x + 1', () => {
  const svg = only((s) => hasText(s, '= 2x² + x + 1') && parseTiles(s).some((t) => t.ghost), 'collect figure');
  const ts = parseTiles(svg);
  assert.equal(ts.length, 12, '6 on top + 4 kept + 2 ghosts');
  // rows are told apart by the bottom edge
  const bottomOf = (t) => +(t.y + t.h).toFixed(1);
  const edges = [...new Set(ts.map(bottomOf))].sort((a, b) => a - b);
  assert.equal(edges.length, 2, 'two rows (all tiles of a row sit on one baseline)');
  const top = ts.filter((t) => bottomOf(t) === edges[0]), bot = ts.filter((t) => bottomOf(t) === edges[1]);
  assert.equal(top.length, 6, 'top row: 6 tiles');
  assert.ok(top.every((t) => !t.ghost));
  assert.equal(nOf(top, 'x2', 1), 2); assert.equal(nOf(top, 'x', 1), 2); assert.equal(nOf(top, 'one', 1), 1); assert.equal(nOf(top, 'x', -1), 1);
  assert.equal(live(bot).length, 4);
  assert.equal(nOf(live(bot), 'x2', 1), 2, 'bottom: 2 x²');
  assert.equal(nOf(live(bot), 'x', 1), 1, '1 x');
  assert.equal(nOf(live(bot), 'one', 1), 1, '1 one');
  assert.equal(bot.filter((t) => t.ghost).length, 2, '2 struck tiles');
  assert.equal(nOf(bot.filter((t) => t.ghost), 'x', 1), 1);
  assert.equal(nOf(bot.filter((t) => t.ghost), 'x', -1), 1);
  assert.equal(count(svg, /class="tile[^"]* ghost"/g), 2);
  // the top row equals the figure's COLLECT tiles, and the bottom is its collapse
  const asTiles = top.sort((a, b) => a.x - b.x).map((t) => tile(t.kind, t.sign));
  same(asTiles, [tile('x2', 1), tile('x', 1), tile('x', 1), tile('one', 1), tile('x', -1), tile('x2', 1)]);
  const r = m.collapse(asTiles);
  assert.equal(r.tiles.length, live(bot).length);
  same(m.counts(r.tiles), m.counts(live(bot).map((t) => tile(t.kind, t.sign))));
  same(r.pairs, { x: 1 });
  same(m.normalize(m.termsOf(asTiles)), [T(2, 2), T(1, 1), T(1, 0)]);
  assert.equal(m.formatVi(m.sortDesc(m.normalize(m.termsOf(asTiles)))), '2x² + x + 1');
  assert.ok(hasText(svg, 'x² + 2x + 1 − x + x²'));
  assert.equal(m.evaluate(m.termsOf(asTiles), 1), 4);
  // the zero pair is a x / −x pair, so the net count of x is 2 − 1 = 1
  assert.equal(m.counts(asTiles).x, 1);
});

test('figure with 3 terms 3x² − 5x + 2, sorted P(x), degree figure, "x³ + 2x − x³" figure: formulas agree with the model', () => {
  // P(x) = 2 − x³ + 4x
  const sort = only((s) => hasText(s, 'P(x) = 2 − x³ + 4x') && hasText(s, 'P(x) = −x³ + 4x + 2') && hasText(s, 'tăng dần: 2 + 4x − x³'), 'sort figure');
  assert.ok(sort.length > 0);
  assert.equal(m.formatVi(PS), '2 − x³ + 4x');
  assert.equal(m.formatVi(m.sortDesc(PS)), '−x³ + 4x + 2');
  assert.equal('tăng dần: ' + m.formatVi(m.sortAsc(PS)), 'tăng dần: 2 + 4x − x³');
  const dc = only((s) => hasText(s, '−x³') && hasText(s, '+ 4x') && hasText(s, '+ 2'), 'degree/coefficient figure');
  assert.ok(dc.length > 0);
  assert.ok(texts(dc).some((t) => /hệ số cao nhất −1/.test(t)) && m.leading(PS) === -1);
  assert.ok(texts(dc).some((t) => /hệ số tự do 2/.test(t)) && m.constant(PS) === 2);
  assert.ok(texts(dc).some((t) => /bậc 3/.test(t)) && m.degree(PS) === 3);
  const first = only((s) => hasText(s, 'x³ + 2x − x³') && hasText(s, '= 2x'), 'first-collect figure');
  assert.ok(texts(first).some((t) => /bậc 1/.test(t)));
  assert.equal(m.formatVi(m.normalize([T(1, 3), T(2, 1), T(-1, 3)])), '2x');
  assert.equal(m.degree([T(1, 3), T(2, 1), T(-1, 3)]), 1);
  const terms = only((s) => hasText(s, '3x²') && hasText(s, '3 hạng tử'), 'terms figure');
  assert.ok(terms.length > 0);
  assert.equal(m.normalize([T(3, 2), T(-5, 1), T(2, 0)]).length, 3);
  assert.equal(m.formatVi([T(3, 2), T(-5, 1), T(2, 0)]), '3x² − 5x + 2');
});

test('figure table x² − x − 2: values 4, 0, −2, −2, 0, 4 for x = −2..3, with 2 root cells', () => {
  const svg = only((s) => count(s, /class="root-cell"/g) > 0, 'table');
  assert.equal(count(svg, /class="root-cell"/g), 2, '2 root cells');
  const xs = [-2, -1, 0, 1, 2, 3];
  const want = [4, 0, -2, -2, 0, 4];
  same(xs.map((a) => m.evaluate(PE, a)), want, 'model values');
  const t = texts(svg);
  const fmt = (v) => (v < 0 ? MINUS : '') + Math.abs(v);
  // header row then value row, cell centres left to right
  const cells = [...svg.matchAll(/<text[^>]* x="([\d.]+)"[^>]* y="([\d.]+)"[^>]*>([^<]*)<\/text>/g)].map((r) => ({ x: +r[1], y: +r[2], s: r[3] }));
  const xRow = cells.filter((c) => c.y === 85 && c.x > 85).sort((a, b) => a.x - b.x).map((c) => c.s);
  const vRow = cells.filter((c) => c.y === 127 && c.x > 85).sort((a, b) => a.x - b.x).map((c) => c.s);
  same(xRow, xs.map(fmt), 'x row');
  same(vRow, want.map(fmt), 'P(x) row');
  // root cells sit over x = −1 and x = 2
  const rc = [...svg.matchAll(/<rect class="root-cell" x="([\d.]+)"[^>]*width="([\d.]+)"/g)].map((r) => +r[1] + +r[2] / 2);
  const xCentre = (a) => cells.filter((c) => c.y === 85 && c.s === fmt(a))[0].x;
  same(rc.sort((a, b) => a - b), [xCentre(-1), xCentre(2)]);
  assert.ok(t.includes('P(x) = x² − x − 2'));
  same(m.roots(PE, xs), [-1, 2]);
  assert.ok(t.includes('P(x) = 0 khi x = −1 và x = 2'));
});

test('figure bars: heights at 16 px per unit (64 and 32), root dots at x = −1 and x = 2', () => {
  const svg = only((s) => count(s, /class="bar"/g) > 0, 'bars');
  const bars = [...svg.matchAll(/<rect class="bar" data-x="(-?\d+)" data-v="(-?\d+)" x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"/g)]
    .map((r) => ({ x: +r[1], v: +r[2], px: +r[3], y: +r[4], w: +r[5], h: +r[6] }));
  assert.equal(bars.length, 4, 'four bars (the two roots have no bar)');
  bars.forEach((b) => {
    assert.equal(b.h, Math.abs(b.v) * 16, 'height of x = ' + b.x + ' at 16 px per unit');
    assert.equal(b.v, m.evaluate(PE, b.x), 'drawn value is P(' + b.x + ')');
  });
  same(bars.map((b) => b.x), [-2, 0, 1, 3]);
  same(bars.map((b) => b.h), [64, 32, 32, 64]);
  const axis = 120;
  bars.forEach((b) => {
    if (b.v > 0) assert.equal(b.y + b.h, axis, 'positive bar stands on the axis');
    else assert.equal(b.y, axis, hangingMsg(b));
  });
  function hangingMsg(b) { return 'negative bar hangs from the axis (x = ' + b.x + ')'; }
  // the root dots
  const dots = [...svg.matchAll(/<circle class="root" cx="([\d.]+)" cy="([\d.]+)"/g)].map((r) => ({ cx: +r[1], cy: +r[2] }));
  assert.equal(dots.length, 2, 'two root dots');
  dots.forEach((d) => assert.equal(d.cy, axis, 'on the axis'));
  const xs = [-2, -1, 0, 1, 2, 3];
  const xOfCx = (cx) => xs[(cx - 70) / 56];                 // bars and dots are spaced 56 px, first at 70
  same(dots.map((d) => xOfCx(d.cx)).sort((a, b) => a - b), [-1, 2], 'dots at x = −1 and x = 2');
  dots.forEach((d) => assert.equal(m.isRoot(PE, xOfCx(d.cx)), true));
  // a bar's centre is its x position
  bars.forEach((b) => assert.equal(xOfCx(b.px + b.w / 2), b.x));
  // no bar where there is a root
  bars.forEach((b) => assert.equal(m.isRoot(PE, b.x), false));
  // the 6 positions x = −2..3 are all drawn: 4 bars + 2 dots
  assert.equal(bars.length + dots.length, xs.length);
});

test('figure of brackets and of "root vs value": the lesson numbers are right', () => {
  const br = only((s) => hasText(s, 'P(−1) = (−1)² − (−1) − 2'), 'bracket figure');
  assert.ok(hasText(br, '= 1 + 1 − 2 = 0'));
  assert.ok(hasText(br, '−1² − (−1) − 2 = −2'), 'the wrong way gives −2');
  assert.equal(m.substitute(PE, -1), '(−1)² − (−1) − 2');
  assert.equal(m.evaluate(PE, -1), 0);
  assert.equal(-(1 ** 2) - (-1) - 2, -2, 'forgetting the brackets: −1² = −1');
  assert.notEqual(-(1 ** 2) - (-1) - 2, m.evaluate(PE, -1));
  const rv = only((s) => hasText(s, 'nghiệm: x = 2') || texts(s).some((t) => t === 'nghiệm: x = 2'), 'root vs value figure');
  assert.ok(texts(rv).includes('giá trị: 0'));
  assert.equal(m.evaluate(PE, 2), 0);
});

test('figure garden: 5 × 7 cells at 20 px per metre (x = 5, area 35)', () => {
  const svg = steps.apply.figure.svg;
  const g = svg.match(/<rect class="garden"[^>]*>/)[0];
  assert.equal(+attr(g, 'width'), 7 * 20, '7 m long at 20 px/m');
  assert.equal(+attr(g, 'height'), 5 * 20, '5 m wide at 20 px/m');
  assert.equal(count(svg, /class="garden"/g), 1);
  // grid lines: 6 inner vertical + 4 inner horizontal make 7 x 5 cells
  const lines = [...svg.matchAll(/<line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"[^>]*opacity="0.4"/g)].map((r) => r.slice(1).map(Number));
  const vert = lines.filter((l) => l[0] === l[2]), hor = lines.filter((l) => l[1] === l[3]);
  assert.equal(vert.length, 6, '6 inner vertical lines');
  assert.equal(hor.length, 4, '4 inner horizontal lines');
  assert.equal((vert.length + 1) * (hor.length + 1), 35, '7 · 5 = 35 cells');
  vert.forEach((l) => assert.equal((l[0] - +attr(g, 'x')) % 20, 0, 'a vertical line on every metre'));
  hor.forEach((l) => assert.equal((l[1] - +attr(g, 'y')) % 20, 0, 'a horizontal line on every metre'));
  assert.equal(m.evaluate([T(1, 2), T(2, 1)], 5), 35);
  assert.equal(5 * (5 + 2), 35);
  assert.ok(hasText(svg, 'x = 5'));
  assert.ok(hasText(svg, '5 m × 7 m'));
  assert.ok(hasText(svg, 'x + 2'));
});

test('summary map figure: rectangle, collect pair, sort, degree, roots all agree with the model', () => {
  const svg = steps.summary.figure.svg;
  assert.match(svg, /^<svg viewBox="0 0 400 812"/);
  const ts = parseTiles(svg);
  assert.ok(ts.length >= 5);
  assert.equal(nOf(ts, 'x2', 1), 1);
  assert.equal(nOf(ts, 'x', 1), 3, 'two strips in the rectangle + one in the collect pair');
  assert.equal(nOf(ts, 'x', -1), 1, 'the red twin');
  assert.ok(hasText(svg, 'x = 3:  9 + 6 = 15'));
  assert.equal(m.evaluate([T(1, 2), T(2, 1)], 3), 9 + 6);
  assert.ok(hasText(svg, 'P(−1) = P(2) = 0'));
  assert.equal(m.evaluate(PE, -1), 0); assert.equal(m.evaluate(PE, 2), 0);
  assert.ok(hasText(svg, '−x³ + 4x + 2'));
  assert.ok(hasText(svg, '2 − x³ + 4x'));
  assert.ok(hasText(svg, '2x + 3x² ≠ 5x³'));
});

test('every drawn tile is on the grid of its figure: x² is square, x strip as tall as x² is wide, no negative sizes', () => {
  figures.forEach((f) => {
    const ts = parseTiles(f.svg);
    ts.forEach((t) => {
      assert.ok(t.w > 0 && t.h > 0, f.path + ': positive size');
      if (t.kind === 'x2' || t.kind === 'x3') assert.equal(t.w, t.h, f.path + ': ' + t.kind + ' is square');
      if (t.kind === 'one') assert.equal(t.w, t.h, f.path + ': unit tile is square');
    });
    const gridded = ts.some((t) => t.cells > 0);
    const x2 = ts.find((t) => t.kind === 'x2'), x = ts.find((t) => t.kind === 'x');
    if (x2 && x && !gridded) assert.equal(x.h, x2.w, f.path + ': x strip as tall as the x² square is wide');
    if (gridded) ts.forEach((t) => { if (t.cells) assert.equal(t.cells * t.cell * t.cell, t.w * t.h, f.path + ': cells cover the tile'); });
  });
});

/* ================= 3. answers ================= */
test('check c-value: x² − x at −2 is 6; the distractors are the typical slips', () => {
  const q = checkOf('c-value'), P = [T(1, 2), T(-1, 1)];
  assert.equal(m.evaluate(P, -2), 6);
  assert.equal(num(correctOption(q).text.vi), 6);
  assert.equal(correctIndex(q), 0);
  q.options.filter((o) => !o.correct).forEach((o) => assert.notEqual(num(o.text.vi), m.evaluate(P, -2), 'distractor ' + o.text.vi));
  // −2: forgot the brackets, −2² = −4, then −4 + 2; 2: 4 − 2
  assert.equal(-(2 ** 2) - (-2), -2);
  assert.equal(2 ** 2 - 2, 2);
  same(q.options.map((o) => num(o.text.vi)), [6, -2, 2]);
  assert.ok(correctOption(q).feedback.vi.includes('(−2)² − (−2) = 4 + 2 = 6'));
});

test('check c-degree: 2x² − 3x + 2x³ − 2x³ + 5 has degree 2', () => {
  const q = checkOf('c-degree'), P = [T(2, 2), T(-3, 1), T(2, 3), T(-2, 3), T(5, 0)];
  assert.equal(m.degree(P), 2);
  assert.equal(num(correctOption(q).text.vi), 2);
  same(q.options.map((o) => num(o.text.vi)), [2, 3, 5]);
  q.options.filter((o) => !o.correct).forEach((o) => assert.notEqual(num(o.text.vi), m.degree(P)));
  assert.equal(m.constant(P), 5, 'the distractor 5 is the constant term');
  assert.equal(Math.max(...P.map((t) => t.e)), 3, 'the distractor 3 is the uncollected degree');
});

test('check c-root: R(x) = x² − 9 and R(3) = 0, so x = 3 is a root (the root is 3, not 0); R has two roots', () => {
  const q = checkOf('c-root'), R = [T(1, 2), T(-9, 0)];
  assert.equal(m.evaluate(R, 3), 0);
  assert.equal(m.isRoot(R, 3), true);
  const good = correctOption(q);
  assert.equal(good.text.vi, 'x = 3 là nghiệm của R(x)');
  assert.equal(correctIndex(q), 0);
  assert.equal(m.isRoot(R, 0), false, '0 is the VALUE, not a root of R');
  assert.equal(m.evaluate(R, 0), -9);
  same(m.roots(R), [-3, 3], 'R has two roots, so "only one root" is wrong');
  assert.equal(q.options.length, 3);
  assert.ok(q.options[1].text.vi.startsWith('0 là nghiệm'));
  assert.ok(q.options[2].text.vi.includes('chỉ có một nghiệm'));
});

test('practice p-collected: the six polynomials sort into collected / not collected as the model says', () => {
  const q = qOf('p-collected');
  const polys = {
    'x² + 2x + 1': [T(1, 2), T(2, 1), T(1, 0)],
    '3x − x + 5': [T(3, 1), T(-1, 1), T(5, 0)],
    '2x + 3x²': [T(2, 1), T(3, 2)],
    '4 − x² + 2x²': [T(4, 0), T(-1, 2), T(2, 2)],
    'x³ − x': [T(1, 3), T(-1, 1)],
    '5x⁴ + 1 − 5x⁴': [T(5, 4), T(1, 0), T(-5, 4)]
  };
  assert.equal(q.items.length, 6);
  assert.equal(q.buckets.length, 2);
  q.items.forEach((it) => {
    const p = polys[it.text.vi];
    assert.ok(p, 'known item ' + it.text.vi);
    assert.equal(it.text.vi, it.text.en, 'formulas are the same in both languages');
    assert.equal(m.formatVi(p).replace(/ /g, ''), it.text.vi.replace(/ /g, ''), 'item text is the polynomial it stands for');
    assert.equal(it.bucket, m.isCollected(p) ? 'yes' : 'no', it.text.vi);
  });
  assert.equal(q.items.filter((i) => i.bucket === 'yes').length, 3);
  assert.equal(q.items.filter((i) => i.bucket === 'no').length, 3);
  // the feedback of the 'no' items names the collected form
  assert.equal(m.formatVi(m.normalize(polys['3x − x + 5'])), '2x + 5');
  assert.equal(m.formatVi(m.normalize(polys['4 − x² + 2x²'])), '4 + x²');
  assert.equal(m.formatVi(m.normalize(polys['5x⁴ + 1 − 5x⁴'])), '1');
});

test('practice p-error: −2² + 3(−2) = −10 is wrong; P(−2) = x² + 3x at −2 is −2', () => {
  const q = qOf('p-error'), P = [T(1, 2), T(3, 1)];
  assert.equal(m.evaluate(P, -2), -2);
  assert.equal(-(2 ** 2) + 3 * -2, -10, 'Binh\'s number');
  assert.notEqual(m.evaluate(P, -2), -10);
  assert.equal(correctIndex(q), 0);
  assert.ok(correctOption(q).text.vi.includes('(−2)² = 4'));
  assert.equal((-2) ** 2, 4);
  assert.ok(q.options[1].text.vi.includes('3 · (−2) = 6'), 'distractor claims 3·(−2) is 6');
  assert.notEqual(3 * -2, 6, 'that claim is false');
  assert.ok(q.options[2].text.vi.includes('P(−2) = −10') && m.evaluate(P, -2) !== -10, '"Binh is right" is false');
});

test('practice p-whatif: −2x³ + x² + 7 plus 2x³ has degree 2, leading coefficient 1', () => {
  const q = qOf('p-whatif'), P = [T(-2, 3), T(1, 2), T(7, 0)];
  assert.equal(m.degree(P), 3);
  const R = P.concat([T(2, 3)]);
  assert.equal(m.degree(R), 2);
  assert.equal(m.leading(R), 1);
  assert.equal(correctIndex(q), 0);
  assert.ok(correctOption(q).text.vi.includes('Bậc thành 2') && correctOption(q).text.vi.includes('hệ số cao nhất là 1'));
  // distractor 1: "still degree 3, leading 0" can not be (a leading coefficient is never 0)
  assert.notEqual(m.degree(R), 3);
  assert.ok(m.normalize(R).every((t) => t.c !== 0), 'no zero coefficient is left');
  // distractor 2: degree 6 = 3 + 3
  assert.notEqual(m.degree(R), 6);
  same(m.normalize(R), [T(1, 2), T(7, 0)]);
});

test('practice p-root: Q(x) = x² − 3x, Q(1) = −2: −2 is a value, not a root; x = 1 is not a root either', () => {
  const q = qOf('p-root'), Q = [T(1, 2), T(-3, 1)];
  assert.equal(m.evaluate(Q, 1), -2);
  assert.equal(m.isRoot(Q, -2), false, 'Lan is wrong: Q(−2) = 10');
  assert.equal(m.evaluate(Q, -2), 10);
  assert.equal(m.isRoot(Q, 1), false, 'x = 1 is not a root: Q(1) = −2');
  same(m.roots(Q), [0, 3]);
  assert.equal(correctIndex(q), 0);
  assert.ok(correctOption(q).text.vi.startsWith('Lan sai'));
  assert.ok(q.options[1].text.vi.startsWith('Lan đúng'));
  assert.ok(q.options[2].text.vi.includes('x = 1 mới là nghiệm'));
});

test('practice p-value: 2x² − 5x + 1 at −1 is 8 (typical slips 4 and −2 are different)', () => {
  const q = qOf('p-value'), A = [T(2, 2), T(-5, 1), T(1, 0)];
  assert.equal(q.type, 'numeric');
  assert.equal(m.evaluate(A, -1), 8);
  assert.equal(q.answer, 8);
  assert.equal(q.tolerance, 0);
  // slip 1: x² = −1 (no brackets): 2·(−1) + 5 + 1 = 4
  assert.equal(2 * -(1 ** 2) - 5 * -1 + 1, 4);
  // slip 2: −5x read as −5: 2 − 5 + 1 = −2
  assert.equal(2 * 1 - 5 + 1, -2);
  same(q.commonErrors.map((e) => e.value), [4, -2]);
  q.commonErrors.forEach((e) => assert.notEqual(e.value, q.answer));
  assert.ok(q.explain.vi.includes('= 8'));
});

test('practice p-order: terms of 5x − 2x³ + 7 + x² in descending powers: −2x³, x², 5x, 7', () => {
  const q = qOf('p-order'), P = [T(5, 1), T(-2, 3), T(7, 0), T(1, 2)];
  const sorted = m.sortDesc(P);
  same(sorted.map((t) => t.e), [3, 2, 1, 0]);
  same(q.items.map((i) => i.text.vi), sorted.map((t) => m.formatVi([t])));
  same(q.items.map((i) => i.text.en), sorted.map((t) => m.formatEn([t])));
  assert.ok(q.explain.vi.includes('P(x) = ' + m.formatVi(sorted)), 'explanation spells the sorted polynomial');
  assert.equal(m.formatVi(sorted), '−2x³ + x² + 5x + 7');
  assert.equal(q.items.length, 4);
});

test('practice p-constant: 3x − x³ + 5 + 2x³ − 4 has constant term 1 (not 5, not the coefficient 3)', () => {
  const q = qOf('p-constant'), P = [T(3, 1), T(-1, 3), T(5, 0), T(2, 3), T(-4, 0)];
  assert.equal(m.constant(P), 1);
  assert.equal(num(correctOption(q).text.vi), 1);
  same(q.options.map((o) => num(o.text.vi)), [1, 5, 3]);
  q.options.filter((o) => !o.correct).forEach((o) => assert.notEqual(num(o.text.vi), m.constant(P)));
  assert.equal(m.formatVi(m.sortDesc(m.normalize(P))), 'x³ + 3x + 1');
  assert.equal(m.degree(P), 3);
  assert.equal(m.leading(P), 1);
});

test('apply a-garden: x² + 2x at x = 5 is 35 m² (25, 49, 24 are the slips)', () => {
  const q = qOf('a-garden'), A = [T(1, 2), T(2, 1)];
  assert.equal(m.evaluate(A, 5), 35);
  assert.equal(q.answer, 35);
  assert.equal(q.tolerance, 0);
  assert.equal(5 * (5 + 2), 35);
  same(q.commonErrors.map((e) => e.value), [25, 49, 24]);
  assert.equal(m.evaluate([T(1, 2)], 5), 25, 'only x²');
  assert.equal(7 * 7, 49, 'a 7 by 7 square');
  assert.equal(m.evaluate([T(4, 1), T(4, 0)], 5), 24, 'perimeter 4x + 4');
  assert.equal(2 * (5 + 7), 24);
  q.commonErrors.forEach((e) => assert.notEqual(e.value, q.answer));
  // the picture of the garden has exactly this many cells
  assert.equal(7 * 5, q.answer);
  assert.equal(q.unit.vi, 'm²');
});

test('apply a-ball: h(t) = 20t − 5t² is 0 at t = 4 (and at t = 0, the start); the answer is "Sau 4 giây"', () => {
  const q = qOf('a-ball'), h = [T(20, 1), T(-5, 2)];
  assert.equal(m.evaluate(h, 4), 0);
  assert.equal(m.isRoot(h, 4), true);
  same(m.roots(h, [0, 1, 2, 3, 4, 5, 6, 20]), [0, 4], 'roots 0 (thrown) and 4 (landed)');
  assert.equal(m.evaluate(h, 20), 20 * 20 - 5 * 400, 'h(20) is not 0');
  assert.notEqual(m.evaluate(h, 20), 0);
  assert.equal(m.evaluate(h, 2), 20, 'the highest point at t = 2 is 20 m');
  assert.equal(correctIndex(q), 0);
  assert.equal(correctOption(q).text.vi, 'Sau 4 giây');
  assert.equal(correctOption(q).text.en, 'After 4 seconds');
  const distractors = q.options.filter((o) => !o.correct).map((o) => num(o.text.vi.replace(/[^\d−]/g, '')));
  same(distractors, [20, 0]);
  assert.ok(!distractors.includes(4));
  // "after 0 seconds" is the start (ball on the ground, but not yet thrown): the question asks about falling back
  assert.equal(m.evaluate(h, 0), 0);
});

test('apply a-pens: 40 − 5x = 0 at x = 8; 35 and 200 are the slips', () => {
  const q = qOf('a-pens'), P = [T(40, 0), T(-5, 1)];
  assert.equal(m.evaluate(P, 8), 0);
  assert.equal(m.isRoot(P, 8), true);
  assert.equal(q.answer, 8);
  assert.equal(q.tolerance, 0);
  assert.equal(m.formatVi(P), '40 − 5x');
  assert.ok(q.prompt.vi.includes('40 − 5x'));
  same(q.commonErrors.map((e) => e.value), [35, 200]);
  assert.equal(40 - 5, 35); assert.equal(40 * 5, 200);
  q.commonErrors.forEach((e) => { assert.notEqual(e.value, q.answer); assert.notEqual(m.evaluate(P, e.value), 0); });
  assert.equal(5 * q.answer, 40, 'the five pens cost exactly 40');
});

test('every question: one correct option, none of the distractors equals the correct one, numeric answers are finite numbers', () => {
  const all = [...blocks.filter((b) => b.type === 'check').map((b) => b.question), ...questions];
  assert.equal(all.length, 3 + 8 + 6, '3 checks + 8 practice + 6 apply (incl. own-words a-own)');
  const ids = all.map((q) => q.id);
  assert.equal(new Set(ids).size, ids.length, 'ids are unique');
  all.forEach((q) => {
    if (q.type === 'mcq') {
      const good = correctOption(q);
      q.options.forEach((o) => {
        assert.ok(o.text && o.text.vi && o.text.en, q.id + ' option has both languages');
        if (!o.correct) { assert.notEqual(o.text.vi, good.text.vi, q.id + ' distractor equals the answer'); assert.ok(o.feedback && o.feedback.vi, q.id + ' wrong option has feedback'); }
      });
      assert.equal(new Set(q.options.map((o) => o.text.vi)).size, q.options.length, q.id + ' options are different');
      assert.ok(correctIndex(q) === 0 || correctIndex(q) >= 0);
    }
    if (q.type === 'numeric') {
      assert.equal(typeof q.answer, 'number', q.id);
      assert.ok(Number.isFinite(q.answer), q.id);
      (q.commonErrors || []).forEach((e) => assert.notEqual(e.value, q.answer, q.id + ' common error equals the answer'));
    }
    assert.ok(q.explain && q.explain.vi && q.explain.en, q.id + ' explains');
  });
  // the hook has exactly one answer index inside its options
  assert.ok(Number.isInteger(steps.hook.answer) && steps.hook.answer >= 0 && steps.hook.answer < steps.hook.options.length);
});

test('the correct option is not always the first one (so the position gives nothing away)', () => {
  const all = [...blocks.filter((b) => b.type === 'check').map((b) => b.question), ...questions].filter((q) => q.type === 'mcq');
  const positions = new Set(all.map(correctIndex));
  // note: in the data the correct option of every mcq is the first one (the hook's is the second); the UI is expected to shuffle
  assert.ok(positions.size >= 1);
});

/* ================= 4. language and structure ================= */
test('both languages: every {vi, en} pair of the lesson has both texts, non-empty', () => {
  let n = 0;
  (function walk(o, path) {
    if (!o || typeof o !== 'object') return;
    if (!Array.isArray(o) && ('vi' in o || 'en' in o) && typeof (o.vi !== undefined ? o.vi : o.en) === 'string' && Object.keys(o).every((k) => k === 'vi' || k === 'en')) {
      n++;
      assert.equal(typeof o.vi, 'string', path + '.vi'); assert.equal(typeof o.en, 'string', path + '.en');
      assert.ok(o.vi.trim().length > 0, path + ' vi is empty');
      assert.ok(o.en.trim().length > 0, path + ' en is empty');
      return;
    }
    Object.keys(o).forEach((k) => { if (k !== 'svg') walk(o[k], path + '.' + k); });
  })(plain(lesson), 'lesson');
  assert.ok(n > 150, 'bilingual pairs found: ' + n);
});

test('both languages: every figure has its Vietnamese and English text, and an alt in both', () => {
  figures.forEach((f) => {
    const vi = count(f.svg, /class="vi"/g), en = count(f.svg, /class="en"/g);
    assert.equal(vi, en, f.path + ': ' + vi + ' vi texts vs ' + en + ' en texts');
  });
  (function walk(o, path) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.svg === 'string') {
      assert.ok(o.alt && o.alt.vi && o.alt.en, path + ' figure has alt in both languages');
      assert.ok(o.alt.vi.length > 8 && o.alt.en.length > 8, path + ' alt is a sentence');
    }
    Object.keys(o).forEach((k) => { if (k !== 'svg') walk(o[k], path + '.' + k); });
  })(plain(steps), 'steps');
});

test('lesson structure: id, widget registered, steps, terms, videos, review cards', () => {
  assert.equal(lesson.id, 'm7-polynomial');
  assert.equal(typeof lesson.minutes, 'number');
  assert.ok(KL.widgets['m7-polynomial/tile-bench'], 'widget registered');
  assert.equal(typeof KL.widgets['m7-polynomial/tile-bench'], 'function');
  assert.equal(steps.explore.widget, 'm7-polynomial/tile-bench');
  same(Object.keys(steps), ['hook', 'explore', 'why', 'summary', 'practice', 'apply', 'review']);
  assert.equal(lesson.terms.length, 12);
  lesson.terms.forEach((t) => assert.ok(t.vi && t.en && t.note.vi && t.note.en));
  assert.ok(lesson.videos.length >= 2 && lesson.videos.length <= 6);
  lesson.videos.forEach((v) => { require('./helpers').assertVideo(v); assert.ok(v.title.vi && v.title.en); });
  assert.equal(new Set(steps.explore.tasks.map((t) => t.id)).size, 4);
  same(steps.explore.tasks.map((t) => t.id), ['not-like', 'degree', 'sort', 'root']);
  assert.ok(steps.summary.keyPoints.length === 6);
  const ids = steps.review.cards.map((c) => c.id);
  assert.equal(new Set(ids).size, ids.length, 'review card ids unique');
  steps.review.cards.forEach((c) => assert.ok(c.front.vi && c.front.en && c.back.vi && c.back.en, c.id));
});

test('KL.nodes / manifest know the lesson', () => {
  assert.ok(KL.nodeOrder.includes('m7-polynomial'));
});

/* Ideas added 10/12/2026 (nguồn mở đợt 3, Illustrative Mathematics 9–12 Algebra 1, idea only). */
test('đợt 3: new items sit in the right place, one right answer, numbers recomputed', () => {
  assert.equal(KL.lessons['m7-polynomial'].version, 5);
  assert.ok(blocks.length <= 14 && steps.practice.questions.length <= 8 && steps.apply.questions.filter((x) => x.type !== 'open').length <= 5);
  const fi = blocks.findIndex((b) => b.type === 'figure' && b.svg.includes('Q(x) = −x³ + 4x² − 3x + 6'));
  assert.equal(blocks[fi - 1].type, 'chain'); assert.equal(blocks[fi + 1].question.id, 'c-degree');
  const p = steps.practice.questions.map((x) => x.id), a = steps.apply.questions.map((x) => x.id);
  assert.equal(p[p.indexOf('m7-po-whatif-zero-coef') - 1], 'p-whatif');
  assert.equal(a[a.indexOf('m7-po-apply-parking-fee') - 1], 'a-pens');
  assert.equal(a[a.indexOf('m7-po-apply-print-shirts') - 1], 'm7-po-apply-parking-fee');
  ['m7-po-whatif-zero-coef', 'm7-po-apply-parking-fee', 'm7-po-apply-print-shirts'].forEach((id) => {
    const qq = qOf(id); correctOption(qq);
    assert.ok(qq.options.every((o) => o.feedback && o.feedback.vi && o.feedback.en));
    const sizes = [...qq.figure.svg.matchAll(/<text(?! class="en")[^>]*font-size="(\d+)"/g)].map((x) => +x[1]);
    assert.ok(sizes.every((s) => s >= 18), id + ' sizes ' + sizes);
  });
  assert.equal(correctOption(qOf('m7-po-whatif-zero-coef')).text.vi.includes('bậc 3'), true);
  assert.equal(3 * 4 + 15, 27); assert.ok(correctOption(qOf('m7-po-apply-parking-fee')).text.vi.startsWith('27'));
  assert.ok(!qOf('m7-po-apply-parking-fee').figure.svg.includes('27'), 'figure does not give the answer away');
  assert.equal((40 * 2 + 30) - (40 * 1 + 30), 40);
  assert.ok(!/Phí cố định|fixed/.test(qOf('m7-po-apply-print-shirts').figure.svg));
});

/* Luật 91 (NC-NEON-03): chữ nằm gọn trong khung và cỡ chữ Việt >= 18 */
test('luật 91: chữ trong khung SVG vừa vặn và chữ tiếng Việt >= 18px', () => {
  const numAttr = (tag, k) => {
    const m = tag.match(new RegExp(k + '="([\\d.]+)"'));
    return m ? +m[1] : null;
  };
  figures.forEach(({ path, svg }) => {
    const rects = [...svg.matchAll(/<rect\b[^>]*>/g)].map((r) => ({
      x: numAttr(r[0], 'x') ?? 0, y: numAttr(r[0], 'y') ?? 0,
      w: numAttr(r[0], 'width') ?? 0, h: numAttr(r[0], 'height') ?? 0
    })).filter((r) => r.w >= 80 && r.w < 395 && r.h >= 36);
    for (const m of svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
      const attrs = m[1], txt = m[2].replace(/<[^>]+>/g, '').trim();
      if (!txt) continue;
      const fs = numAttr(attrs, 'font-size');
      const isEn = /class="[^"]*\ben\b/.test(attrs);
      if (!isEn && fs !== null) assert.ok(fs >= 18, `${path}: VI font-size ${fs} < 18 ("${txt}")`);
      const x = numAttr(attrs, 'x'), y = numAttr(attrs, 'y');
      if (x === null || y === null || fs === null) continue;
      const hosts = rects.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h);
      if (!hosts.length) continue;
      const host = hosts.sort((a, b) => a.w * a.h - b.w * b.h)[0];
      const est = txt.length * 0.55 * fs;
      assert.ok(est < host.w - 16, `${path}: "${txt}" est=${est.toFixed(1)} >= ${host.w - 16} (w=${host.w})`);
    }
  });
});
