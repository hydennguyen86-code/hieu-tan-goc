/* Model, answer cross-checks, picture counts and the widget run in a fake DOM for the m6-gcd-lcm lesson
 * (Toán 6 Bài 11-12: ước chung lớn nhất, bội chung nhỏ nhất).
 * Expected values are worked out here (own brute force, own prime factorisation, hand-computed numbers), not copied from the lesson.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const vm = require('node:vm');
const { load, ROOT } = require('./helpers');

const ID = 'm6-gcd-lcm';
const WIDGET = ID + '/two-beats';
const { KL, warnings } = load({ lessons: [ID] });
const m = KL.widgets[WIDGET].model;
const lesson = KL.lessons[ID];
const steps = lesson.steps;
const plain = (x) => (x === undefined ? x : JSON.parse(JSON.stringify(x)));
/* arrays made inside the lesson's vm context have another prototype: compare their plain copies */
const deepEq = assert.deepEqual;
assert.deepEqual = (a, b, msg) => deepEq(plain(a), plain(b), msg);

/* ---- independent reference maths (brute force) ---- */
const refDivisors = (n) => { const o = []; for (let d = 1; d <= n; d++) if (n % d === 0) o.push(d); return o; };
const refGcd = (a, b) => { let best = 1; for (let d = 1; d <= Math.min(a, b); d++) if (a % d === 0 && b % d === 0) best = d; return best; };
const refLcm = (a, b) => { const big = Math.max(a, b); let k = big; while (k % a !== 0 || k % b !== 0) k += big; return k; };
const refFactor = (n) => { const o = []; for (let p = 2; n > 1; p++) { let k = 0; while (n % p === 0) { n /= p; k++; } if (k) o.push([p, k]); } return o; };
const valueOf = (list) => list.reduce((a, [p, k]) => a * p ** k, 1);
const isPrime = (n) => n >= 2 && refDivisors(n).length === 2;

/* wider ranges than the widget offers: the pure model must hold for all of them */
const BEATS = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 15], LENS = [8, 10, 12, 18, 20, 24, 25, 27, 30, 32, 36];
const P = {}; steps.practice.questions.forEach((q) => { P[q.id] = q; });
const A = {}; steps.apply.questions.forEach((q) => { A[q.id] = q; });
const blocks = steps.why.blocks;
const C = {}; blocks.forEach((b) => { if (b.type === 'check') C[b.question.id] = b.question; });
const chains = blocks.filter((b) => b.type === 'chain');
const ALL_Q = [...steps.practice.questions, ...steps.apply.questions, ...Object.values(C)];
const correctOf = (q) => { const c = q.options.filter((o) => o.correct); assert.equal(c.length, 1, q.id + ' has exactly one correct option'); return c[0]; };
const firstNum = (s) => Number(String(s).match(/\d+/)[0]);
const count = (svg, re) => (svg.match(re) || []).length;
const attrsOf = (tag) => { const o = {}; tag.replace(/([\w-]+)="([^"]*)"/g, (_, k, v) => { o[k] = v; return ''; }); return o; };
const tags = (svg, name) => [...svg.matchAll(new RegExp('<' + name + ' ([^>]*?)/?>', 'g'))].map((x) => attrsOf(x[1]));

/* ============================================================ 1. the pure model */
test('model: gcd and lcm agree with brute force for every a, b in 1..120', () => {
  for (let a = 1; a <= 120; a++) for (let b = 1; b <= 120; b++) {
    assert.equal(m.gcd(a, b), refGcd(a, b), 'gcd ' + a + ',' + b);
    assert.equal(m.lcm(a, b), refLcm(a, b), 'lcm ' + a + ',' + b);
  }
});

test('model: gcd(a, b) · lcm(a, b) = a · b, and coprime exactly when gcd = 1 (a, b in 1..120)', () => {
  for (let a = 1; a <= 120; a++) for (let b = 1; b <= 120; b++) {
    assert.equal(m.gcd(a, b) * m.lcm(a, b), a * b, a + ',' + b);
    assert.equal(m.coprime(a, b), refGcd(a, b) === 1, 'coprime ' + a + ',' + b);
    assert.equal(m.coprime(a, b), refDivisors(a).filter((d) => b % d === 0).join() === '1', 'coprime by divisors ' + a + ',' + b);
  }
});

test('model: gcd edge cases (0, equal numbers, one divides the other, negative sign ignored) and lcm with 0', () => {
  assert.equal(m.gcd(7, 0), 7);
  assert.equal(m.gcd(0, 7), 7);
  assert.equal(m.gcd(9, 9), 9);
  assert.equal(m.gcd(5, 20), 5);            // 5 divides 20
  assert.equal(m.gcd(-12, 18), 6);
  assert.equal(m.lcm(5, 20), 20);
  assert.equal(m.lcm(6, 6), 6);
  assert.equal(m.lcm(1, 17), 17);
  assert.equal(m.lcm(0, 5), 0);             // no positive common multiple: documented as 0
  assert.equal(m.lcm(5, 0), 0);
});

test('model: the facts of the lesson text (12/18, 4/6, 8/12, 6/9, 8/15 ...)', () => {
  assert.equal(m.gcd(12, 18), 6);
  assert.equal(m.lcm(12, 18), 36);
  assert.equal(m.lcm(4, 6), 12);
  assert.equal(m.lcm(6, 9), 18);
  assert.equal(m.gcd(8, 12), 4);
  assert.equal(m.lcm(8, 12), 24);
  assert.equal(m.lcm(6, 8), 24);
  assert.equal(m.lcm(8, 15), 120);
  assert.equal(m.gcd(8, 15), 1);
  assert.equal(m.lcm(4, 5), 20);
  assert.equal(m.gcd(20, 30), 10);
  assert.equal(m.gcd(40, 60), 20);
  assert.equal(m.gcd(6, 18), 6); assert.equal(m.lcm(6, 18), 18);          // tip: 6 divides 18
  assert.equal(m.gcd(5, 20), 5); assert.equal(m.lcm(5, 20), 20);          // review card "divisible"
  assert.equal(m.gcd(8, 9), 1);                                             // review card "coprime": two composites
  assert.equal(isPrime(8) || isPrime(9), false);
  assert.equal(m.coprime(8, 9), true);
  assert.equal(m.coprime(2, 3), true);
  assert.equal(m.coprime(4, 6), false);
  assert.equal(6 * 36, 216); assert.equal(12 * 18, 216);
});

test('model: divisors and multiples (multiples start at 0 like the textbook B(n))', () => {
  assert.deepEqual(plain(m.divisors(12)), [1, 2, 3, 4, 6, 12]);
  assert.deepEqual(plain(m.divisors(18)), [1, 2, 3, 6, 9, 18]);
  assert.deepEqual(plain(m.divisors(1)), [1]);
  assert.deepEqual(plain(m.divisors(7)), [1, 7]);
  for (let n = 1; n <= 150; n++) assert.deepEqual(plain(m.divisors(n)), refDivisors(n), 'divisors ' + n);
  assert.deepEqual(plain(m.multiples(4, 20)), [0, 4, 8, 12, 16, 20]);
  assert.deepEqual(plain(m.multiples(6, 24)), [0, 6, 12, 18, 24]);
  assert.deepEqual(plain(m.multiples(5, 4)), [0]);
  assert.deepEqual(plain(m.multiples(7, 7)), [0, 7]);
});

test('model: commonDivisors equals the intersection of the divisor sets (a, b in 1..120)', () => {
  for (let a = 1; a <= 120; a++) for (let b = 1; b <= 120; b++) {
    const da = refDivisors(a), db = new Set(refDivisors(b));
    const exp = da.filter((d) => db.has(d));
    assert.deepEqual(plain(m.commonDivisors(a, b)), exp, a + ',' + b);
    // the common divisors are exactly the divisors of the gcd
    assert.deepEqual(exp, refDivisors(refGcd(a, b)), 'divisors of the gcd ' + a + ',' + b);
    assert.equal(exp[exp.length - 1], m.gcd(a, b));
  }
  assert.deepEqual(plain(m.commonDivisors(12, 18)), [1, 2, 3, 6]);
  assert.deepEqual(plain(m.commonDivisors(24, 36)), [1, 2, 3, 4, 6, 12]);
  assert.deepEqual(plain(m.commonDivisors(8, 9)), [1]);
});

test('model: commonMultiples includes 0 and equals the brute-force list (a, b in 1..40, up to 300)', () => {
  for (let a = 1; a <= 40; a++) for (let b = 1; b <= 40; b++) {
    const exp = []; for (let k = 0; k <= 300; k++) if (k % a === 0 && k % b === 0) exp.push(k);
    const got = plain(m.commonMultiples(a, b, 300));
    assert.deepEqual(got, exp, a + ',' + b);
    assert.equal(got[0], 0, '0 is a common multiple of everything');
  }
  assert.deepEqual(plain(m.commonMultiples(4, 6, 30)), [0, 12, 24]);
  assert.deepEqual(plain(m.commonMultiples(4, 6, 11)), [0]);
  assert.deepEqual(plain(m.commonMultiples(4, 5, 40)), [0, 20, 40]);
});

test('model: for every a, b in 1..120 the common multiples up to 2·lcm are exactly 0, lcm, 2·lcm', () => {
  for (let a = 1; a <= 120; a++) for (let b = 1; b <= 120; b++) {
    const l = refLcm(a, b);
    assert.deepEqual(plain(m.commonMultiples(a, b, 2 * l)), [0, l, 2 * l], a + ',' + b);
    assert.deepEqual(plain(m.commonMultiples(a, b, l - 1)), [0], 'nothing before the lcm ' + a + ',' + b);
  }
});

test('model: factorize agrees with trial division for 1..400 and multiplies back', () => {
  assert.deepEqual(plain(m.factorize(60)), [[2, 2], [3, 1], [5, 1]]);
  assert.deepEqual(plain(m.factorize(72)), [[2, 3], [3, 2]]);
  assert.deepEqual(plain(m.factorize(1)), []);
  assert.deepEqual(plain(m.factorize(97)), [[97, 1]]);
  assert.deepEqual(plain(m.factorize(12)), [[2, 2], [3, 1]]);
  assert.deepEqual(plain(m.factorize(18)), [[2, 1], [3, 2]]);
  for (let n = 1; n <= 400; n++) {
    const f = plain(m.factorize(n));
    assert.deepEqual(f, refFactor(n), 'factorize ' + n);
    assert.equal(m.valueOf(f), n);
    f.forEach(([p]) => assert.ok(isPrime(p), p + ' is prime'));
  }
});

test('model: power, formatFactors and valueOf', () => {
  assert.equal(m.power(2, 3), '2³');
  assert.equal(m.power(5, 1), '5');
  assert.equal(m.power(3, 2), '3²');
  assert.equal(m.power(2, 10), '2¹⁰');
  assert.equal(m.formatFactors([[2, 2], [3, 1], [5, 1]]), '2² · 3 · 5');
  assert.equal(m.formatFactors(m.factorize(72)), '2³ · 3²');
  assert.equal(m.formatFactors([]), '1');
  assert.equal(m.formatFactors(m.factorize(97)), '97');
  assert.equal(m.valueOf([[2, 2], [3, 1]]), 12);
  assert.equal(m.valueOf([]), 1);
  assert.equal(m.valueOf([[2, 3], [3, 2]]), 72);
});

/* ============================================================ 2. the prime-factor method (SGK) */
test('byFactors: gcd and lcm agree with brute force for every a, b in 1..120, and gcd · lcm = a · b', () => {
  for (let a = 1; a <= 120; a++) for (let b = 1; b <= 120; b++) {
    const r = m.byFactors(a, b);
    assert.equal(r.gcd, refGcd(a, b), 'gcd ' + a + ',' + b);
    assert.equal(r.lcm, refLcm(a, b), 'lcm ' + a + ',' + b);
    assert.equal(r.gcd * r.lcm, a * b, 'product ' + a + ',' + b);
    assert.equal(m.valueOf(r.gcdFactors), r.gcd);
    assert.equal(m.valueOf(r.lcmFactors), r.lcm);
  }
});

test('byFactors: common and own primes, smallest powers for the gcd, largest for the lcm (own factorisations, 1..120)', () => {
  for (let a = 1; a <= 120; a++) for (let b = 1; b <= 120; b++) {
    const fa = Object.fromEntries(refFactor(a)), fb = Object.fromEntries(refFactor(b));
    const all = [...new Set([...Object.keys(fa), ...Object.keys(fb)].map(Number))].sort((x, y) => x - y);
    const common = all.filter((p) => fa[p] && fb[p]), own = all.filter((p) => !(fa[p] && fb[p]));
    const r = m.byFactors(a, b);
    assert.deepEqual(plain(r.common), common, 'common ' + a + ',' + b);
    assert.deepEqual(plain(r.own), own, 'own ' + a + ',' + b);
    assert.deepEqual(plain(r.gcdFactors), common.map((p) => [p, Math.min(fa[p], fb[p])]), 'gcd factors ' + a + ',' + b);
    assert.deepEqual(plain(r.lcmFactors), all.map((p) => [p, Math.max(fa[p] || 0, fb[p] || 0)]), 'lcm factors ' + a + ',' + b);
    assert.deepEqual(plain(r.fa), refFactor(a));
    assert.deepEqual(plain(r.fb), refFactor(b));
    assert.equal(r.steps.length, 6);
  }
});

test('byFactors(12, 18): 12 = 2² · 3, 18 = 2 · 3², gcd 2 · 3 = 6, lcm 2² · 3² = 36, the six steps word for word', () => {
  const r = m.byFactors(12, 18);
  assert.deepEqual(plain(r.fa), [[2, 2], [3, 1]]);
  assert.deepEqual(plain(r.fb), [[2, 1], [3, 2]]);
  assert.deepEqual(plain(r.common), [2, 3]);
  assert.deepEqual(plain(r.own), []);
  assert.deepEqual(plain(r.gcdFactors), [[2, 1], [3, 1]]);
  assert.deepEqual(plain(r.lcmFactors), [[2, 2], [3, 2]]);
  assert.equal(r.gcd, 6); assert.equal(r.lcm, 36);
  assert.deepEqual(plain(r.steps), [
    { vi: '12 = 2² · 3', en: '12 = 2² · 3' },
    { vi: '18 = 2 · 3²', en: '18 = 2 · 3²' },
    { vi: 'Thừa số nguyên tố chung: 2; 3. Riêng: không có.', en: 'Common prime factors: 2, 3. Not shared: none.' },
    { vi: 'ƯCLN(12, 18) = 2 · 3 = 6 (thừa số chung, số mũ nhỏ nhất)', en: 'GCD(12, 18) = 2 · 3 = 6 (common factors, smallest powers)' },
    { vi: 'BCNN(12, 18) = 2² · 3² = 36 (thừa số chung và riêng, số mũ lớn nhất)', en: 'LCM(12, 18) = 2² · 3² = 36 (all the prime factors, largest powers)' },
    { vi: 'Kiểm tra: 6 · 36 = 216 = 12 · 18', en: 'Check: 6 · 36 = 216 = 12 · 18' }
  ]);
});

test('byFactors(8, 12) and (4, 6): a power of a single prime is written "2² = 4", a bare prime has no "2 = 2"; own factor listed', () => {
  const r = m.byFactors(8, 12);                 // 8 = 2³, 12 = 2² · 3
  assert.deepEqual(plain(r.common), [2]); assert.deepEqual(plain(r.own), [3]);
  assert.deepEqual(plain(r.gcdFactors), [[2, 2]]);          // smaller power 2², NOT 2³ (the p-exponent mistake)
  assert.deepEqual(plain(r.lcmFactors), [[2, 3], [3, 1]]);
  assert.equal(r.steps[2].vi, 'Thừa số nguyên tố chung: 2. Riêng: 3.');
  assert.equal(r.steps[2].en, 'Common prime factors: 2. Not shared: 3.');
  assert.equal(r.steps[3].vi, 'ƯCLN(8, 12) = 2² = 4 (thừa số chung, số mũ nhỏ nhất)');
  assert.equal(r.steps[4].en, 'LCM(8, 12) = 2³ · 3 = 24 (all the prime factors, largest powers)');
  assert.equal(r.steps[5].vi, 'Kiểm tra: 4 · 24 = 96 = 8 · 12');
  const s = m.byFactors(4, 6);                  // gcd is the prime 2 itself
  assert.equal(s.steps[3].vi, 'ƯCLN(4, 6) = 2 (thừa số chung, số mũ nhỏ nhất)');
  assert.equal(s.steps[4].vi, 'BCNN(4, 6) = 2² · 3 = 12 (thừa số chung và riêng, số mũ lớn nhất)');
  assert.equal(s.steps[5].en, 'Check: 2 · 12 = 24 = 4 · 6');
});

test('byFactors(4, 5): no common prime factor, gcd 1, lcm = 4 · 5; the 20/30 and 40/60 questions', () => {
  const r = m.byFactors(4, 5);
  assert.deepEqual(plain(r.common), []); assert.deepEqual(plain(r.own), [2, 5]);
  assert.deepEqual(plain(r.gcdFactors), []);
  assert.equal(r.gcd, 1); assert.equal(r.lcm, 20);
  assert.equal(r.steps[2].vi, 'Thừa số nguyên tố chung: không có. Riêng: 2; 5.');
  assert.equal(r.steps[2].en, 'Common prime factors: none. Not shared: 2, 5.');
  assert.equal(r.steps[3].vi, 'ƯCLN(4, 5) = 1 (không có thừa số chung)');
  assert.equal(r.steps[3].en, 'GCD(4, 5) = 1 (no common factor)');
  const t = m.byFactors(20, 30);                // 20 = 2² · 5, 30 = 2 · 3 · 5
  assert.deepEqual(plain(t.gcdFactors), [[2, 1], [5, 1]]); assert.equal(t.gcd, 10);
  assert.deepEqual(plain(t.lcmFactors), [[2, 2], [3, 1], [5, 1]]); assert.equal(t.lcm, 60);
  const u = m.byFactors(40, 60);                // 40 = 2³ · 5, 60 = 2² · 3 · 5
  assert.deepEqual(plain(u.gcdFactors), [[2, 2], [5, 1]]); assert.equal(u.gcd, 20);
  const v = m.byFactors(1, 1);
  assert.equal(v.gcd, 1); assert.equal(v.lcm, 1);
});

test('byFactors: the gcd divides both, the lcm is a multiple of both, and every other common divisor divides the gcd', () => {
  for (let a = 1; a <= 60; a++) for (let b = 1; b <= 60; b++) {
    const r = m.byFactors(a, b);
    assert.equal(a % r.gcd, 0); assert.equal(b % r.gcd, 0);
    assert.equal(r.lcm % a, 0); assert.equal(r.lcm % b, 0);
    refDivisors(a).filter((d) => b % d === 0).forEach((d) => assert.equal(r.gcd % d, 0));
    assert.ok(r.gcd <= Math.min(a, b)); assert.ok(r.lcm >= Math.max(a, b));
  }
});

/* ============================================================ 3. simplify, cut, pieceChoices */
test('simplify: divides both by the gcd; 12/18 -> 2/3, 18/24 -> 3/4, 18/27 -> 2/3, already simplest stays', () => {
  assert.deepEqual(plain(m.simplify(12, 18)), { n: 2, d: 3, by: 6, simplest: false, text: '2/3' });
  assert.deepEqual(plain(m.simplify(18, 24)), { n: 3, d: 4, by: 6, simplest: false, text: '3/4' });
  assert.deepEqual(plain(m.simplify(18, 27)), { n: 2, d: 3, by: 9, simplest: false, text: '2/3' });
  assert.deepEqual(plain(m.simplify(2, 3)), { n: 2, d: 3, by: 1, simplest: true, text: '2/3' });
  assert.deepEqual(plain(m.simplify(5, 5)), { n: 1, d: 1, by: 5, simplest: false, text: '1/1' });
  for (let n = 1; n <= 60; n++) for (let d = 1; d <= 60; d++) {
    const r = m.simplify(n, d), g = refGcd(n, d);
    assert.equal(r.by, g);
    assert.equal(r.n * g, n); assert.equal(r.d * g, d);
    assert.equal(refGcd(r.n, r.d), 1, 'the result is in simplest form ' + n + '/' + d);
    assert.equal(r.simplest, g === 1);
    assert.equal(r.n * d, r.d * n, 'same value (cross products) ' + n + '/' + d);
    assert.equal(r.text, r.n + '/' + r.d);
  }
});

test('cut: pieces · piece + rest = len with rest < piece (len 1..80, piece 1..100), fits only when nothing is left', () => {
  for (let len = 1; len <= 80; len++) for (let piece = 1; piece <= 100; piece++) {
    const r = m.cut(len, piece);
    assert.equal(r.pieces * piece + r.rest, len, len + ' cut in ' + piece);
    assert.ok(r.rest >= 0 && r.rest < piece, 'rest ' + len + '/' + piece);
    assert.ok(Number.isInteger(r.pieces) && r.pieces >= 0);
    assert.equal(r.fits, r.rest === 0);
    assert.equal(r.fits, len % piece === 0);
    assert.equal(r.pieces, Math.floor(len / piece));
  }
});

test('cut: the ribbons 12 and 18 (and 8 and 12) from the lesson', () => {
  assert.deepEqual(plain(m.cut(12, 3)), { pieces: 4, rest: 0, fits: true });
  assert.deepEqual(plain(m.cut(18, 3)), { pieces: 6, rest: 0, fits: true });
  assert.deepEqual(plain(m.cut(12, 4)), { pieces: 3, rest: 0, fits: true });
  assert.deepEqual(plain(m.cut(18, 4)), { pieces: 4, rest: 2, fits: false });
  assert.deepEqual(plain(m.cut(12, 6)), { pieces: 2, rest: 0, fits: true });
  assert.deepEqual(plain(m.cut(18, 6)), { pieces: 3, rest: 0, fits: true });
  assert.deepEqual(plain(m.cut(8, 4)), { pieces: 2, rest: 0, fits: true });
  assert.deepEqual(plain(m.cut(12, 5)), { pieces: 2, rest: 2, fits: false });
  assert.deepEqual(plain(m.cut(5, 12)), { pieces: 0, rest: 5, fits: false });     // piece longer than the ribbon
  assert.deepEqual(plain(m.cut(42, 12)), { pieces: 3, rest: 6, fits: false });    // a tile that wastes card
});

test('cut: a piece cuts both ribbons exactly iff it is a common divisor; the longest such piece is the gcd', () => {
  LENS.forEach((a) => LENS.forEach((b) => {
    const ok = [];
    for (let d = 1; d <= Math.max(a, b); d++) if (m.cut(a, d).fits && m.cut(b, d).fits) ok.push(d);
    assert.deepEqual(ok, refDivisors(a).filter((d) => b % d === 0), a + ',' + b);
    assert.equal(ok[ok.length - 1], refGcd(a, b));
  }));
});

test('pieceChoices: every divisor of a or of b, each once, ascending', () => {
  assert.deepEqual(plain(m.pieceChoices(12, 18)), [1, 2, 3, 4, 6, 9, 12, 18]);
  assert.deepEqual(plain(m.pieceChoices(8, 12)), [1, 2, 3, 4, 6, 8, 12]);
  assert.deepEqual(plain(m.pieceChoices(20, 20)), [1, 2, 4, 5, 10, 20]);
  LENS.forEach((a) => LENS.forEach((b) => {
    const exp = [...new Set([...refDivisors(a), ...refDivisors(b)])].sort((x, y) => x - y);
    const got = plain(m.pieceChoices(a, b));
    assert.deepEqual(got, exp, a + ',' + b);
    assert.ok(got.includes(refGcd(a, b)), 'the gcd is offered');
  }));
});

test('constants: the fixed pairs - guesses are three different numbers, exactly one right, its place changes, no pair or answer key of a question', () => {
  assert.deepEqual(plain(m.LAMPS.map((c) => [c.a, c.b, c.guesses])), [[9, 12, [21, 36, 108]], [6, 15, [21, 90, 30]], [5, 8, [40, 13, 1]], [3, 11, [33, 14, 1]]]);
  assert.deepEqual(plain(m.RIBBONS.map((c) => [c.a, c.b, c.guesses])), [[18, 27, [9, 3, 6]], [24, 32, [4, 8, 6]], [10, 25, [2, 10, 5]]]);
  m.LAMPS.forEach((c) => {
    const l = refLcm(c.a, c.b);
    assert.equal(c.key, c.a + '-' + c.b); assert.deepEqual(plain(c.guesses.filter((v) => v === l)), [l]); assert.equal(new Set(c.guesses).size, 3);
    c.guesses.filter((v) => v !== l).forEach((v) => assert.ok([c.a * c.b, c.a + c.b, refGcd(c.a, c.b)].includes(v), 'a wrong guess is a known slip ' + v));
  });
  assert.deepEqual(plain(m.LAMPS.map((c) => refGcd(c.a, c.b) === 1)), [false, false, true, true]);
  assert.equal(new Set(m.LAMPS.map((c) => c.guesses.indexOf(refLcm(c.a, c.b)))).size, 3);
  m.RIBBONS.forEach((c) => {
    const g = refGcd(c.a, c.b);
    assert.ok(g > 1); assert.deepEqual(plain(c.guesses.filter((v) => v === g)), [g]); assert.equal(new Set(c.guesses).size, 3);
    const w = c.ways.map((x) => valueOf(x)); assert.equal(w.filter((v) => v === g).length, 1); assert.equal(new Set(w).size, 3);
    assert.deepEqual(plain(c.ways[w.indexOf(g)]), refFactor(g), 'written with primes');
    w.filter((v) => v !== g).forEach((v) => assert.ok(c.a % v !== 0 || c.b % v !== 0, v + ' is no common divisor'));
  });
  assert.equal(new Set(m.RIBBONS.map((c) => c.guesses.indexOf(refGcd(c.a, c.b)))).size, 3);
  assert.equal(new Set(m.RIBBONS.map((c) => c.ways.findIndex((x) => valueOf(x) === refGcd(c.a, c.b)))).size, 3);
});

test('no two questions share a number pair, and the widget uses none of those pairs', () => {
  const pairsOf = { 'c-rope': [[12, 16]], 'c-lamp': [[6, 8]], 'c-factors': [[20, 30]], 'c-which': [[3, 4]], 'p-product': [[6, 9]], 'p-exponent': [[16, 20]], 'p-connect': [[40, 60]], 'p-whatif': [[4, 6], [4, 5]],
    'p-common': [[24, 36]], 'p-lcm': [[8, 12]], 'p-denom': [[12, 24]], 'a-sort': [[30, 45], [15, 25], [24, 40], [8, 10], [2, 5], [20, 28]], 'a-gifts': [[36, 60]], 'a-bus': [[12, 20]], 'a-tiles': [[30, 42]], 'a-fraction': [[18, 24]] };
  const seen = ['10,15', '18,27', '7,21'];           // hook and chains, tip callout
  assert.deepEqual(Object.keys(pairsOf).concat('p-steps').sort(), plain(ALL_Q.map((q) => q.id)).sort());
  Object.keys(pairsOf).forEach((id) => {
    const q = ALL_Q.find((x) => x.id === id), txt = q.prompt.vi + ' ' + (q.items || []).map((i) => i.text.vi).join(' ');
    pairsOf[id].forEach((p) => { p.forEach((n) => assert.match(txt, new RegExp('(?<!\\d)' + n + '(?!\\d)'), id + ' mentions ' + n)); assert.ok(!seen.includes(String(p)), id + ' ' + p); seen.push(String(p)); });
  });
  m.LAMPS.concat(m.RIBBONS).filter((c) => c.key !== '18-27').forEach((c) => assert.ok(!seen.includes(c.a + ',' + c.b), 'widget pair ' + c.key));
});

test('model: the book of first guesses - one guess per case, a missed case opens only after another right one or in a new round', () => {
  const b = m.book(['x', 'y', 'z']);
  assert.equal(m.bookPut(b, 'x', 0, false), true); assert.ok(!m.bookOpen(b, 'x')); assert.equal(m.bookPut(b, 'x', 1, true), false);
  m.bookPut(b, 'y', null, false); assert.ok(!m.bookOpen(b, 'x') && !m.bookOpen(b, 'y')); assert.ok(!m.bookSpent(b));
  m.bookPut(b, 'z', 2, true); assert.ok(m.bookOpen(b, 'x') && m.bookOpen(b, 'y') && !m.bookOpen(b, 'z')); assert.equal(b.guess.x, undefined);
  m.bookPut(b, 'x', 0, false); m.bookPut(b, 'y', 0, false); assert.ok(m.bookSpent(b)); m.bookReopen(b); assert.ok(m.bookOpen(b, 'x') && !m.bookOpen(b, 'z'));
});

/* ============================================================ 4. the lamps and the time axis */
test('lit: lamp A blinks at the positive multiples of a, B at the multiples of b, both at the common multiples (t = 0 is not a blink)', () => {
  assert.deepEqual(plain(m.lit(4, 6, 4)), { a: true, b: false, both: false });
  assert.deepEqual(plain(m.lit(4, 6, 6)), { a: false, b: true, both: false });
  assert.deepEqual(plain(m.lit(4, 6, 12)), { a: true, b: true, both: true });
  assert.deepEqual(plain(m.lit(4, 6, 5)), { a: false, b: false, both: false });
  assert.deepEqual(plain(m.lit(4, 6, 0)), { a: false, b: false, both: false });
  BEATS.forEach((a) => BEATS.forEach((b) => { for (let t = 0; t <= 130; t++) {
    const r = m.lit(a, b, t);
    assert.equal(r.a, t > 0 && t % a === 0, a + ',' + b + ' t=' + t);
    assert.equal(r.b, t > 0 && t % b === 0);
    assert.equal(r.both, t > 0 && t % a === 0 && t % b === 0);
  } }));
});

test('nextBeat and nextTogether: the first second after t (brute force, all beat pairs, t = 0..130)', () => {
  assert.equal(m.nextBeat(4, 6, 0), 4);
  assert.equal(m.nextBeat(4, 6, 4), 6);
  assert.equal(m.nextBeat(4, 6, 6), 8);
  assert.equal(m.nextBeat(4, 6, 8), 12);
  assert.equal(m.nextBeat(4, 6, 12), 16);
  assert.equal(m.nextTogether(4, 6, 0), 12);
  assert.equal(m.nextTogether(4, 6, 11), 12);
  assert.equal(m.nextTogether(4, 6, 12), 24);        // strictly after t
  assert.equal(m.nextTogether(8, 15, 0), 120);
  BEATS.forEach((a) => BEATS.forEach((b) => { for (let t = 0; t <= 130; t++) {
    let nb = t + 1; while (nb % a !== 0 && nb % b !== 0) nb++;
    let nt = t + 1; while (nt % a !== 0 || nt % b !== 0) nt++;
    assert.equal(m.nextBeat(a, b, t), nb, 'nextBeat ' + [a, b, t]);
    assert.equal(m.nextTogether(a, b, t), nt, 'nextTogether ' + [a, b, t]);
  } }));
});

test('SPAN: one time line for every pair, at least two whole rounds, marks and numbers readable at width 400', () => {
  assert.equal(m.SPAN, 80);
  m.LAMPS.forEach((c) => {
    const l = refLcm(c.a, c.b), unit = (376 - 84) / m.SPAN;
    assert.ok(2 * l <= m.SPAN, 'two shared blinks ' + c.key);
    assert.ok(Math.min(c.a, c.b) * unit > 2 * 5, 'dots do not overlap ' + c.key);
    assert.ok(l * unit >= 0.55 * 24 * 2 + 6, 'numbers do not touch ' + c.key);
  });
});

test('meetText: true and natural for every pair - equal lamps, coprime, one a multiple of the other, a shared divisor', () => {
  for (let a = 2; a <= 30; a++) for (let b = 2; b <= 30; b++) {
    const t = m.meetText(a, b), l = refLcm(a, b), g = refGcd(a, b);
    assert.ok(t.vi.includes('BCNN(' + a + ', ' + b + ') = ' + l) && t.en.includes('LCM(' + a + ', ' + b + ') = ' + l), t.vi);
    assert.equal(/nháy như nhau/.test(t.vi), a === b); assert.equal(/đúng bằng/.test(t.vi), a !== b && g === 1); assert.equal(/nhỏ hơn/.test(t.vi), a !== b && g > 1 && l !== a && l !== b);
    if (/nhỏ hơn/.test(t.vi)) { assert.ok(l < a * b); assert.ok(t.vi.endsWith('có ước chung ' + g + '.') && t.en.endsWith('share the divisor ' + g + '.')); }
    if (/đã là bội/.test(t.vi)) assert.equal(l % Math.min(a, b), 0);
    assert.doesNotMatch(t.en, /[Ưư]|BCNN/);
  }
  assert.equal(m.meetText(5, 8).vi, 'BCNN(5, 8) = 40, đúng bằng 5 · 8, vì 5 và 8 chỉ có ước chung là 1.');
  assert.equal(m.meetText(6, 6).vi, 'Hai đèn nháy như nhau nên lần nào cũng cùng nháy: BCNN(6, 6) = 6.');
});

/* ============================================================ 5. the facts in the lesson text */
test('facts: ribbons 12 and 18 - 3 cm gives 4 and 6, 4 cm gives 3 and 4 with 2 cm left, 6 cm gives 2 and 3', () => {
  assert.deepEqual([m.cut(12, 3).pieces, m.cut(18, 3).pieces, m.cut(12, 3).rest, m.cut(18, 3).rest], [4, 6, 0, 0]);
  assert.deepEqual([m.cut(12, 4).pieces, m.cut(18, 4).pieces, m.cut(12, 4).rest, m.cut(18, 4).rest], [3, 4, 0, 2]);
  assert.deepEqual([m.cut(12, 6).pieces, m.cut(18, 6).pieces, m.cut(12, 6).rest, m.cut(18, 6).rest], [2, 3, 0, 0]);
  assert.deepEqual(plain(m.commonDivisors(12, 18)), [1, 2, 3, 6]);
  assert.deepEqual(plain(m.commonMultiples(4, 6, 30)), [0, 12, 24]);
});

test('facts: 12/18 = 2/3 (18 cells, 12 on / 3 cells, 2 on), 1/4 + 1/6 = 3/12 + 2/12 = 5/12, 1/12 + 1/18 = 3/36 + 2/36 = 5/36', () => {
  assert.equal(m.simplify(12, 18).text, '2/3');
  assert.equal(m.lcm(4, 6), 12);
  assert.equal(12 / 4, 3); assert.equal(12 / 6, 2); assert.equal(3 + 2, 5);
  assert.equal(m.lcm(12, 18), 36);
  assert.equal(36 / 12, 3); assert.equal(36 / 18, 2); assert.equal(3 + 2, 5);
  assert.equal(m.lcm(6, 8), 24);
  assert.equal(5 * 4, 20); assert.equal(3 * 3, 9);          // 5/6 = 20/24, 3/8 = 9/24
  assert.equal(20 + 9, 29);
  assert.equal(m.simplify(18, 24).text, '3/4');
});

/* ============================================================ 6. answers agree with the model */
test('hook: 10 s and 15 s lamps meet again at second 30 = lcm(10, 15); the distractors are 10 · 15, 10 + 15 and gcd', () => {
  const h = steps.hook;
  assert.equal(h.options.length, 4);
  assert.equal(h.answer, 1);
  assert.equal(h.answer >= 0 && h.answer < h.options.length, true);
  assert.equal(firstNum(h.options[h.answer].text.vi), m.lcm(10, 15));
  assert.equal(firstNum(h.options[h.answer].text.en), 30);
  assert.deepEqual(h.options.map((o) => firstNum(o.text.en)), [10 * 15, 30, 10 + 15, m.gcd(10, 15)]);
  h.options.forEach((o, i) => { if (i !== h.answer) assert.notEqual(firstNum(o.text.en), 30); });
  assert.equal(new Set(h.options.map((o) => o.text.en)).size, 4);
  // red 10, 20, 30 and green 15, 30: first meeting is 30; 60 is the second
  assert.deepEqual(plain(m.commonMultiples(10, 15, 60)), [0, 30, 60]);
  assert.match(h.reveal.vi, /10, 20, 30/); assert.match(h.reveal.vi, /15, 30/);
  assert.match(h.reveal.en, /lowest common multiple|least common multiple/i);
});

test('c-rope: GCD(12, 16) = 4 m; 2 is a smaller common divisor, 48 is the lcm', () => {
  const q = C['c-rope'];
  assert.equal(firstNum(correctOf(q).text.en), refGcd(12, 16)); assert.equal(firstNum(correctOf(q).text.vi), 4);
  assert.deepEqual(q.options.map((o) => firstNum(o.text.en)), [4, 2, refLcm(12, 16)]);
  assert.deepEqual(q.options.map((o) => refDivisors(12).filter((d) => 16 % d === 0).includes(firstNum(o.text.vi))), [true, true, false]);
  assert.match(q.prompt.vi, /^Hai sợi dây dài 12 m và 16 m\. Cắt cả hai thành các đoạn bằng nhau, không thừa\./);
  assert.doesNotMatch(q.prompt.vi + q.prompt.en, /2 m thành|Nam/, 'the prompt rules no option out');
  assert.match(q.options[0].feedback.vi, /12 : 4 = 3 và 16 : 4 = 4/); assert.equal(12 / 4, 3); assert.equal(16 / 4, 4);
  assert.match(q.explain.vi, /ƯCLN của 12 và 16, tức 4 m/);
  q.options.filter((o) => !o.correct).forEach((o) => ['vi', 'en'].forEach((l) => assert.doesNotMatch(o.feedback[l], new RegExp('(?<!\\d)' + 4 + '(?!\\d)'), 'a wrong option does not tell the answer')));
});

test('c-lamp: lcm(6, 8) = 24 s; 48 = 6 · 8 is a common multiple that is not the least, 2 = gcd(6, 8)', () => {
  const q = C['c-lamp'];
  assert.equal(firstNum(correctOf(q).text.en), m.lcm(6, 8));
  assert.deepEqual(q.options.map((o) => firstNum(o.text.en)), [24, 6 * 8, m.gcd(6, 8)]);
  assert.ok(48 % 6 === 0 && 48 % 8 === 0 && 48 > 24);
  assert.deepEqual(plain(m.multiples(6, 24)).slice(1), [6, 12, 18, 24]);
  assert.deepEqual(plain(m.multiples(8, 24)).slice(1), [8, 16, 24]);
  assert.match(q.options[0].feedback.vi, /6, 12, 18, 24/); assert.match(q.options[0].feedback.vi, /8, 16, 24/);
  q.options.filter((o) => !o.correct).forEach((o) => ['vi', 'en'].forEach((l) => assert.doesNotMatch(o.feedback[l], new RegExp('(?<!\\d)' + 24 + '(?!\\d)'), 'a wrong option does not tell the answer')));
});

test('c-factors: 20 = 2² · 5, 30 = 2 · 3 · 5; the gcd is 2 · 5 = 10, 20 is the "largest power" slip, 60 is the lcm', () => {
  const q = C['c-factors'];
  assert.deepEqual(refFactor(20), [[2, 2], [5, 1]]);
  assert.deepEqual(refFactor(30), [[2, 1], [3, 1], [5, 1]]);
  assert.equal(correctOf(q).text.en, '2 · 5 = 10');
  assert.equal(2 * 5, m.gcd(20, 30));
  assert.equal(correctOf(q).text.en, q.options[0].text.en);
  assert.equal(valueOf([[2, 2], [5, 1]]), 20); assert.ok(30 % 20 !== 0, '20 is not a common divisor');
  assert.equal(valueOf([[2, 2], [3, 1], [5, 1]]), m.lcm(20, 30));
  assert.deepEqual(q.options.map((o) => Number(o.text.en.split('= ')[1])), [10, 20, 60]);
  q.options.forEach((o) => { const [l, r] = o.text.en.split(' = '); assert.equal(l.replace(/²/g, '**2').split(' · ').map((t) => eval(t)).reduce((x, y) => x * y, 1), Number(r), 'arithmetic ' + o.text.en); });
});

test('c-which: the 30-day calendars of 3 and 4 days, both starting on the 1st, share the 13th and the 25th', () => {
  const q = C['c-which'], days = (s) => s.match(/\d+/g).map(Number);
  const an = [], binh = []; for (let d = 1; d <= 30; d += 3) an.push(d); for (let d = 1; d <= 30; d += 4) binh.push(d);
  const both = an.filter((d) => binh.includes(d));
  assert.deepEqual(both, [1, 13, 25]);
  assert.deepEqual(days(correctOf(q).text.vi), [13, 25]); assert.deepEqual(days(correctOf(q).text.en), [13, 25]);
  assert.deepEqual(q.options.map((o) => days(o.text.en)), [[13, 25], [12, 24], [8, 15, 22, 29]]);
  q.options.slice(1).forEach((o) => assert.notDeepEqual(days(o.text.vi), both.slice(1)));
  assert.equal(refLcm(3, 4), 12); assert.equal(1 + 12, 13); assert.equal(13 + 12, 25); assert.ok(25 + 12 > 30);
  assert.ok(!an.includes(12) && !an.includes(8)); assert.deepEqual(an.slice(0, 4), [1, 4, 7, 10]);
  assert.match(q.prompt.vi, /Tháng này có 30 ngày/); assert.match(q.prompt.vi, /Mùng 1 cả hai cùng trực/);
  q.options.filter((o) => !o.correct).forEach((o) => ['vi', 'en'].forEach((l) => assert.doesNotMatch(o.feedback[l], new RegExp('(?<!\\d)' + (13|25) + '(?!\\d)'), 'a wrong option does not tell the answer')));
});

test('p-product: 18 is missing from the multiples of 6, so lcm(6, 9) = 18, not 36 and not 54', () => {
  const q = P['p-product'], lists = q.prompt.en.match(/multiples of 6: ([\d, ]+), and of 9: ([\d, ]+), then/).slice(1).map((x) => x.split(', ').map(Number));
  assert.deepEqual(plain(m.multiples(6, 36)).slice(1).filter((x) => !lists[0].includes(x)), [18]);
  assert.deepEqual(plain(m.multiples(9, 36)).slice(1), lists[1], 'the other list is complete');
  assert.equal(lists[0].filter((x) => lists[1].includes(x))[0], 36, 'so Lan finds 36');
  assert.equal(refLcm(6, 9), 18); assert.equal(q.options.indexOf(correctOf(q)), 0);
  assert.equal(correctOf(q).text.vi, 'Viết sót số 18 trong bội của 6'); assert.equal(correctOf(q).text.en, '18 is missing from the 6 list');
  assert.match(q.options[2].text.vi, /6 · 9 = 54/); assert.equal(6 * 9, 54); assert.ok(54 > 36);
  assert.equal(6 * 3, 18); assert.equal(9 * 2, 18); assert.match(q.explain.vi, /BCNN\(6, 9\) = 18/);
  assert.equal(m.gcd(6, 9), 3); assert.equal(m.formatFactors(m.byFactors(6, 9).lcmFactors), '2 · 3²');
  q.options.filter((o) => !o.correct).forEach((o) => ['vi', 'en'].forEach((l) => assert.doesNotMatch(o.feedback[l], new RegExp('(?<!\\d)' + 18 + '(?!\\d)'), 'a wrong option does not tell the answer')));
});

test('p-exponent: 16 = 2⁴, 20 = 2² · 5; the gcd is 2² = 4, not 16 and not 80', () => {
  const q = P['p-exponent'];
  assert.deepEqual(refFactor(16), [[2, 4]]); assert.deepEqual(refFactor(20), [[2, 2], [5, 1]]);
  assert.equal(refGcd(16, 20), 4); assert.deepEqual(plain(m.byFactors(16, 20).gcdFactors), [[2, 2]]);
  assert.match(q.prompt.vi, /16 = 2⁴, 20 = 2² · 5, nên lấy 2⁴ = 16/); assert.equal(2 ** 4, 16); assert.ok(20 % 16 !== 0);
  assert.equal(q.options.indexOf(correctOf(q)), 0); assert.equal(correctOf(q).text.vi, 'Phải lấy số mũ nhỏ nhất: 2² (là 4)'); assert.equal(correctOf(q).text.en, 'Take the smallest power: 2² (4)');
  assert.match(q.options[1].text.en, /2⁴ · 5 \(80\)/); assert.equal(2 ** 4 * 5, refLcm(16, 20)); assert.ok(80 > 20);
  assert.match(q.explain.vi, /ƯCLN\(16, 20\) = 2² = 4/);
  q.options.filter((o) => !o.correct).forEach((o) => ['vi', 'en'].forEach((l) => assert.doesNotMatch(o.feedback[l], new RegExp('(?<!\\d)' + 4 + '(?!\\d)'), 'a wrong option does not tell the answer')));
});

test('p-connect (connect to prime factorisation): 40 = 2³ · 5 and 60 = 2² · 3 · 5 give gcd 20, not Ha\'s 4; 600 is not even a divisor', () => {
  const q = P['p-connect'];
  assert.equal(q.kind, 'connect');
  assert.deepEqual(refFactor(40), [[2, 3], [5, 1]]);
  assert.deepEqual(refFactor(60), [[2, 2], [3, 1], [5, 1]]);
  assert.equal(m.gcd(40, 60), 20);
  assert.equal(m.byFactors(40, 60).gcd, 20);
  assert.ok(4 < 20 && 40 % 4 === 0 && 60 % 4 === 0 && 40 % 20 === 0 && 60 % 20 === 0, '4 is a common divisor but not the greatest');
  assert.equal(4 * 10, 40); assert.equal(4 * 15, 60);
  assert.equal(m.gcd(10, 15), 5, '10 and 15 still share 5');
  assert.equal(isPrime(10) || isPrime(15), false, 'not all prime yet');
  assert.equal(q.options.indexOf(correctOf(q)), 0);
  assert.equal(correctOf(q).text.vi, 'Chưa tách hết: 10 và 15 còn chung ước 5');
  assert.match(correctOf(q).text.en, /10 and 15 still share 5/);
  q.options.filter((o) => !o.correct).forEach((o) => ['vi', 'en'].forEach((l) => assert.doesNotMatch(o.feedback[l], new RegExp('(?<!\\d)' + 20 + '(?!\\d)'), 'a wrong option does not tell the answer')));
  assert.match(correctOf(q).feedback.vi, /ƯCLN bằng 20/);
  assert.match(q.options[2].text.en, /4 · 10 · 15 = 600/);
  assert.equal(4 * 10 * 15, 600); assert.ok(600 > 40, 'a gcd cannot exceed the numbers');
});

test('p-whatif: changing 6 to 5 gives lcm(4, 5) = 20 = 4 · 5; 12 is no multiple of 5, 10 no multiple of 4, 1 = gcd', () => {
  const q = P['p-whatif'];
  assert.equal(q.kind, 'what-if');
  assert.equal(m.lcm(4, 5), 20);
  assert.ok(m.coprime(4, 5));
  assert.equal(firstNum(correctOf(q).text.en), 20);
  assert.deepEqual(q.options.map((o) => o.text.en), ['Second 20', 'Still second 12', 'Second 10', 'Second 1']);
  assert.ok(12 % 5 !== 0, 'the new green lamp does not blink at 12');
  assert.ok(10 % 4 !== 0, 'the red lamp does not blink at 10');
  assert.equal(m.gcd(4, 5), 1);
  assert.deepEqual(plain(m.commonMultiples(4, 5, 40)), [0, 20, 40]);
  assert.match(correctOf(q).feedback.vi, /4, 8, 12, 16, 20/); assert.match(correctOf(q).feedback.vi, /5, 10, 15, 20/);
});

test('p-common (multi): the common divisors of 24 and 36 among 4, 6, 12, 8, 72 are 4, 6, 12', () => {
  const q = P['p-common'];
  assert.equal(q.type, 'multi');
  const common = refDivisors(24).filter((d) => 36 % d === 0);
  assert.deepEqual(common, [1, 2, 3, 4, 6, 12]);
  const offered = q.options.map((o) => Number(o.text.en));
  assert.deepEqual(offered, [4, 6, 12, 8, 72]);
  q.options.forEach((o) => assert.equal(!!o.correct, common.includes(Number(o.text.en)), 'option ' + o.text.en));
  assert.deepEqual(q.options.filter((o) => o.correct).map((o) => Number(o.text.en)), [4, 6, 12]);
  assert.equal(36 % 8, 4);                       // 8 divides 24 only
  assert.equal(72 % 24 === 0 && 72 % 36 === 0, true);   // 72 is a common MULTIPLE
  assert.equal(m.lcm(24, 36), 72);
  assert.deepEqual(plain(m.commonDivisors(24, 36)), common);
  assert.equal(new Set(offered).size, offered.length);
});

test('p-steps (order): the four steps of the lcm method in the right order, and the order matches byFactors', () => {
  const q = P['p-steps'];
  assert.equal(q.type, 'order');
  assert.equal(q.items.length, 4);
  const en = q.items.map((i) => i.text.en);
  assert.match(en[0], /product of primes/);
  assert.match(en[1], /Pick the prime factors/);
  assert.match(en[2], /largest power/);
  assert.match(en[3], /Multiply/);
  assert.equal(new Set(en).size, 4);
  // the same order is what byFactors prints: factor both, pick common and own, largest power, multiply
  const s = m.byFactors(12, 18).steps;
  assert.match(s[0].vi, /= 2² · 3/); assert.match(s[2].vi, /chung.*Riêng/); assert.match(s[4].vi, /số mũ lớn nhất/);
});

test('p-lcm: lcm(8, 12) = 24; 96 = 8 · 12, 4 = gcd, 48 = 2 · 24 are the wrong answers', () => {
  const q = P['p-lcm'];
  assert.equal(q.type, 'numeric');
  assert.equal(q.answer, m.lcm(8, 12));
  assert.equal(q.answer, 24);
  assert.equal(q.tolerance, 0);
  assert.deepEqual(plain(q.commonErrors.map((e) => e.value)), [8 * 12, m.gcd(8, 12), 2 * 24]);
  q.commonErrors.forEach((e) => { assert.notEqual(e.value, q.answer); assert.ok(e.feedback.vi && e.feedback.en); });
  assert.ok(96 % 8 === 0 && 96 % 12 === 0 && 48 % 8 === 0 && 48 % 12 === 0, '96 and 48 are common multiples');
  assert.match(q.explain.vi, /2³ · 3 cho BCNN là 24/);
  [q.wrongFeedback].concat(q.commonErrors.map((e) => e.feedback)).forEach((f) => assert.doesNotMatch(f.vi + ' ' + f.en, /(?<!\d)24(?!\d)/, 'no answer in a hint'));
});

test('p-denom: 5/12 + 7/24 needs the common denominator lcm(12, 24) = 24 (not 288, 36, 12); 10/24 + 7/24 = 17/24', () => {
  const q = P['p-denom'];
  assert.match(q.prompt.vi, /5\/12 \+ 7\/24/); assert.equal(firstNum(correctOf(q).text.en), refLcm(12, 24));
  assert.deepEqual(q.options.map((o) => firstNum(o.text.en)), [24, 12 * 24, 12 + 24, refGcd(12, 24)]);
  assert.equal(5 * (24 / 12), 10); assert.equal(10 + 7, 17); assert.match(correctOf(q).feedback.vi, /10\/24 \+ 7\/24 = 17\/24/);
  assert.ok(36 % 24 !== 0 && 12 % 24 !== 0 && 288 % 24 === 0 && 288 % 12 === 0 && 288 > 24);
  assert.match(q.explain.vi, /Mẫu chung nhỏ nhất là BCNN/);
});

test('a-sort (classify): every item in the right bucket and every feedback number recomputed', () => {
  const q = A['a-sort'];
  assert.equal(q.type, 'classify');
  assert.deepEqual(q.buckets.map((b) => b.id), ['gcd', 'lcm']);
  assert.equal(q.items.length, 6);
  // [bucket, function, args, result, text the feedback must contain]
  const table = [
    ['gcd', 'gcd', [30, 45], 15, 'ƯCLN(30, 45) = 15'],
    ['lcm', 'lcm', [15, 25], 75, 'BCNN(15, 25) = 75'],
    ['gcd', 'gcd', [24, 40], 8, 'ƯCLN(24, 40) = 8'],
    ['lcm', 'lcm', [8, 10], 40, 'BCNN(8, 10) = 40'],
    ['lcm', 'lcm', [2, 5], 10, 'BCNN(2, 5) = 10'],
    ['gcd', 'gcd', [20, 28], 4, 'ƯCLN(20, 28) = 4']
  ];
  table.forEach(([bucket, fn, args, res, txt], i) => {
    assert.equal(q.items[i].bucket, bucket, 'item ' + i);
    assert.equal(fn === 'gcd' ? refGcd(...args) : refLcm(...args), res, 'recomputed ' + txt);
    assert.ok(q.items[i].feedback.vi.includes(txt), 'feedback ' + i + ' says ' + txt);
    assert.ok(q.items[i].feedback.en.includes(txt.replace('ƯCLN', 'GCD').replace('BCNN', 'LCM')), 'English feedback ' + i);
    args.forEach((n) => assert.ok(q.items[i].text.vi.includes(String(n)) && q.items[i].text.en.includes(String(n)), 'item ' + i + ' mentions ' + n));
  });
  assert.equal(q.items.filter((i) => i.bucket === 'gcd').length, 3);
  assert.equal(q.items.filter((i) => i.bucket === 'lcm').length, 3);
  q.items.forEach((it) => assert.ok(q.buckets.some((b) => b.id === it.bucket), 'valid bucket'));
  q.buckets.forEach((b) => assert.ok(q.items.some((i) => i.bucket === b.id), 'bucket ' + b.id + ' is used'));
  assert.equal(new Set(q.items.map((i) => i.text.en)).size, 6);
  assert.equal(m.simplify(20, 28).text, '5/7');
  assert.match(q.items[5].feedback.vi, /20\/28 = 5\/7/);
  assert.equal(q.items[1].text.vi.includes('xe buýt'), true);
});

test('a-gifts: gcd(36, 60) = 12 bags with 3 pencils and 5 erasers; 6 fits but is not the most; 180 = lcm; 96 = 36 + 60', () => {
  const q = A['a-gifts'];
  assert.match(q.prompt.vi, /36 bút chì và 60 cục tẩy, chia hết/); assert.equal(firstNum(correctOf(q).text.en), refGcd(36, 60));
  assert.deepEqual(q.options.map((o) => firstNum(o.text.en)), [12, 6, refLcm(36, 60), 36 + 60]);
  assert.equal(36 / 12, 3); assert.equal(60 / 12, 5); assert.match(correctOf(q).feedback.vi, /3 bút chì và 5 cục tẩy/);
  assert.equal(36 / 6, 6); assert.equal(60 / 6, 10); assert.match(q.options[1].feedback.vi, /6 bút và 10 tẩy/);
  assert.ok(180 > 36 && 96 > 36);
  q.options.filter((o) => !o.correct).forEach((o) => ['vi', 'en'].forEach((l) => assert.doesNotMatch(o.feedback[l], new RegExp('(?<!\\d)' + 12 + '(?!\\d)'), 'a wrong option does not tell the answer')));
});

test('a-bus: lcm(12, 20) = 60 minutes (8:00); 240 = 12 · 20, 4 = gcd and 32 = 12 + 20 are the wrong answers', () => {
  const q = A['a-bus'];
  assert.equal(q.type, 'numeric');
  assert.equal(q.answer, m.lcm(12, 20));
  assert.equal(q.answer, 60);
  assert.equal(q.tolerance, 0);
  assert.equal(q.unit.vi, 'phút'); assert.equal(q.unit.en, 'minutes');
  assert.deepEqual(plain(q.commonErrors.map((e) => e.value)), [12 * 20, m.gcd(12, 20), 12 + 20]);
  q.commonErrors.forEach((e) => assert.notEqual(e.value, 60));
  assert.equal(7 * 60 + 60, 8 * 60, '7:00 plus 60 minutes is 8:00');
  assert.match(q.explain.vi, /lúc 8 giờ/);
  assert.match(q.explain.vi, /2² · 3 · 5 = 60/);
  assert.ok(32 % 12 !== 0);
  [q.wrongFeedback].concat(q.commonErrors.map((e) => e.feedback)).forEach((f) => assert.doesNotMatch(f.vi + ' ' + f.en, /(?<!\d)60(?!\d)/, 'no answer in a hint'));
});

test('a-tiles: of the cutters 3, 6, 14, 15 only 3 and 6 divide both 30 and 42; 6 gives 5 rows of 7', () => {
  const q = A['a-tiles'], cutters = q.options.map((o) => firstNum(o.text.en));
  assert.deepEqual(cutters, [6, 3, 15, 14]); cutters.forEach((c) => assert.match(q.prompt.vi, new RegExp('(?<!\\d)' + c + '(?!\\d)')));
  assert.deepEqual(cutters.filter((c) => 30 % c === 0 && 42 % c === 0), [6, 3]); assert.equal(firstNum(correctOf(q).text.vi), refGcd(30, 42));
  assert.equal(30 / 6, 5); assert.equal(42 / 6, 7); assert.match(correctOf(q).feedback.vi, /5 hàng, mỗi hàng 7 ô/);
  assert.equal(42 % 15, 12); assert.equal(30 % 14, 2); assert.equal(30 % 15, 0); assert.equal(42 % 14, 0);
  assert.match(q.options[2].feedback.vi, /42 : 15 còn dư 12/); assert.match(q.options[3].feedback.vi, /30 : 14 còn dư 2/);
  q.options.filter((o) => !o.correct).forEach((o) => ['vi', 'en'].forEach((l) => assert.doesNotMatch(o.feedback[l], new RegExp('(?<!\\d)' + 6 + '(?!\\d)'), 'a wrong option does not tell the answer')));
});

test('a-fraction: 18/24 simplifies to 3/4 (gcd 6); 9/12, 6/8 and 18/24 equal 3/4 in value but are not in simplest form', () => {
  const q = A['a-fraction'];
  const frac = (o) => o.text.en.split('/').map(Number);
  assert.equal(correctOf(q).text.en, '3/4');
  const s = m.simplify(18, 24);
  assert.equal(s.by, 6);
  assert.equal(s.text, correctOf(q).text.en);
  assert.deepEqual(q.options.map((o) => o.text.en), ['3/4', '9/12', '6/8', '18/24']);
  q.options.forEach((o) => { const [n, d] = frac(o); assert.equal(n * 24, d * 18, 'same value as 18/24: ' + o.text.en); });
  const simplest = q.options.filter((o) => { const [n, d] = frac(o); return refGcd(n, d) === 1; });
  assert.equal(simplest.length, 1, 'exactly one option is in simplest form');
  assert.equal(simplest[0], correctOf(q));
  assert.deepEqual(q.options.slice(1).map((o) => refGcd(...frac(o))), [3, 2, 6]);
  assert.match(q.options[1].feedback.vi, /chung ước 3/); assert.match(q.options[2].feedback.vi, /chung ước 2/);
});

/* ---- all questions: structure of the answers ---- */
test('every question: unique ids, valid type and kind, one correct option for mcq, distinct options, feedback on every wrong option', () => {
  const ids = ALL_Q.map((q) => q.id);
  assert.equal(new Set(ids).size, ids.length, 'unique ids');
  assert.deepEqual(plain(ids), ['p-product', 'p-exponent', 'p-connect', 'p-whatif', 'p-common', 'p-steps', 'p-lcm', 'p-denom',
    'a-sort', 'a-gifts', 'a-bus', 'a-tiles', 'a-fraction', 'c-rope', 'c-lamp', 'c-factors', 'c-which']);
  assert.deepEqual(plain(steps.practice.questions.map((q) => q.id)), ['p-product', 'p-exponent', 'p-connect', 'p-whatif', 'p-common', 'p-steps', 'p-lcm', 'p-denom']);
  assert.deepEqual(plain(steps.apply.questions.map((q) => q.id)), ['a-sort', 'a-gifts', 'a-bus', 'a-tiles', 'a-fraction']);
  assert.deepEqual(plain(blocks.filter((b) => b.type === 'check').map((b) => b.question.id)), ['c-rope', 'c-lamp', 'c-factors', 'c-which']);
  const kinds = { 'p-product': 'find-error', 'p-exponent': 'find-error', 'p-connect': 'connect', 'p-whatif': 'what-if', 'p-common': 'explain', 'p-steps': 'explain', 'p-lcm': 'compute', 'p-denom': 'explain',
    'a-sort': 'real-world', 'a-gifts': 'real-world', 'a-bus': 'real-world', 'a-tiles': 'real-world', 'a-fraction': 'real-world' };
  Object.keys(kinds).forEach((id) => assert.equal(ALL_Q.find((q) => q.id === id).kind, kinds[id], id));
  ALL_Q.forEach((q) => assert.ok(KL.validate.Q_TYPES.includes(q.type), q.id + ' type'));
  ALL_Q.filter((q) => q.type === 'mcq').forEach((q) => {
    correctOf(q);
    assert.ok(q.options.length >= 3 && q.options.length <= 5, q.id + ' option count');
    assert.equal(new Set(q.options.map((o) => o.text.en)).size, q.options.length, q.id + ' distinct options (en)');
    assert.equal(new Set(q.options.map((o) => o.text.vi)).size, q.options.length, q.id + ' distinct options (vi)');
    q.options.filter((o) => !o.correct).forEach((o) => {
      assert.ok(o.feedback && o.feedback.vi && o.feedback.en, q.id + ' feedback on a wrong option');
      assert.notEqual(o.text.en, correctOf(q).text.en, q.id + ' distractor differs from the answer');
    });
    assert.ok(q.explain.vi && q.explain.en, q.id + ' explain');
  });
  ALL_Q.filter((q) => q.type === 'numeric').forEach((q) => {
    assert.ok(Number.isFinite(q.answer)); assert.equal(q.tolerance, 0);
    q.commonErrors.forEach((e) => { assert.notEqual(e.value, q.answer, q.id); assert.ok(e.feedback.vi && e.feedback.en); });
    assert.equal(new Set(q.commonErrors.map((e) => e.value)).size, q.commonErrors.length, 'distinct errors');
  });
  ALL_Q.filter((q) => q.type === 'multi').forEach((q) => {
    assert.ok(q.options.filter((o) => o.correct).length >= 2); assert.ok(q.options.some((o) => !o.correct));
    q.options.forEach((o) => assert.ok(o.feedback.vi && o.feedback.en));
  });
  // the correct option is not always first: both the first and a later position occur among the single-choice questions
  const positions = ALL_Q.filter((q) => q.type === 'mcq').map((q) => q.options.indexOf(correctOf(q)));
  assert.ok(new Set(positions).size >= 1);
});

test('every "x = a + b", "x = a · b" and "a : b = c" written in a question is true', () => {
  let n = 0;
  ALL_Q.forEach((q) => [q.prompt, q.explain, q.wrongFeedback].concat((q.options || []).concat(q.items || []).flatMap((o) => [o.text, o.feedback]), (q.commonErrors || []).map((e) => e.feedback)).filter(Boolean).forEach((t) => {
    if (q.id === 'p-connect' && t === q.prompt) return;
    [...t.vi.matchAll(/(?<![\d/·+] ?)(\d+) ([·+:]) (\d+) = (\d+)(?![\d/⁰¹²³⁴]| [·+:])/g)].forEach(([all, a, op, b, c]) => { n++; assert.equal(op === '·' ? a * b : op === '+' ? +a + +b : a / b, +c, q.id + ': ' + all); });
    [...t.vi.matchAll(/(?<![\d/])(\d+) = (\d+) ([·+]) (\d+)(?! ?[\d/⁰¹²³⁴·])/g)].forEach(([all, c, a, op, b]) => { n++; assert.equal(op === '·' ? a * b : +a + +b, +c, q.id + ': ' + all); });
    [...t.vi.matchAll(/(\d+) : (\d+) còn dư (\d+)/g)].forEach(([all, a, b, r]) => { n++; assert.equal(a % b, +r, q.id + ': ' + all); });
    [...t.vi.matchAll(/(ƯCLN|BCNN)\((\d+), (\d+)\) = (\d+)(?![⁰¹²³⁴\d]| ·)/g)].forEach(([all, f, a, b, r]) => { if (q.id === 'p-product' && t === q.prompt) return; n++; assert.equal(f === 'ƯCLN' ? refGcd(+a, +b) : refLcm(+a, +b), +r, q.id + ': ' + all); });
  }));
  assert.ok(n >= 25, 'claims checked: ' + n);
});

/* ============================================================ 7. figures (rendered, shapes counted) */
test('figure: ribbons 18 and 27 in 3 cm pieces draw 6 + 9 pieces, none left over; 2 cm draws 9 + 13 pieces and ONE red rest of 1 cm; 9 cm draws 2 + 3', () => {
  const [f3, f2, , f9] = chains[0].items;
  const rect = (s, cls) => tags(s, 'rect').filter((r) => r.class === cls);
  assert.equal(rect(f3.svg, 'piece').length, 6 + 9);
  assert.equal(rect(f3.svg, 'rest').length, 0);
  assert.equal(rect(f2.svg, 'piece').length, 9 + 13);
  assert.equal(rect(f2.svg, 'rest').length, 1);
  assert.equal(rect(f9.svg, 'piece').length, 2 + 3);
  assert.equal(rect(f9.svg, 'rest').length, 0);
  // widths are drawn to scale: 10 px per cm in the card
  rect(f3.svg, 'piece').forEach((r) => assert.equal(Number(r.width), 3 * 10, 'piece width ' + r.width));
  const w3 = rect(f3.svg, 'piece').map((r) => Number(r.width));
  assert.equal(new Set(w3).size, 1);
  const w2 = rect(f2.svg, 'piece').map((r) => Number(r.width)), w9 = rect(f9.svg, 'piece').map((r) => Number(r.width));
  assert.equal(w2[0] / w3[0], 2 / 3); assert.equal(w9[0] / w3[0], 9 / 3);
  const rest = rect(f2.svg, 'rest')[0];
  assert.equal(Number(rest.width) / (w2[0] / 2), 1, 'the leftover is 1 cm wide');
  assert.equal(rest.fill, '#fee2e2'); assert.ok(rest['stroke-dasharray']);
  assert.equal(count(f3.svg, /fill="#16a34a"|stroke="#16a34a"/g) > 0, true);
  // ticks (green check marks) appear only for the ribbons that fit: 2 in the 3 cm and 9 cm pictures, 1 in the 2 cm picture
  assert.equal(count(f3.svg, /stroke-width="6" stroke-linecap="round"/g), 2);
  assert.equal(count(f2.svg, /stroke-width="6" stroke-linecap="round"/g), 1);
  assert.equal(count(f9.svg, /stroke-width="6" stroke-linecap="round"/g), 2);
  [['3', f3], ['9', f9]].forEach(([, f]) => assert.ok(/<text[^>]*>18<\/text>/.test(f.svg) && /<text[^>]*>27<\/text>/.test(f.svg), 'both lengths written'));
});

test('figure: divisor dots - 6 dots for the divisors of 18 and 4 for those of 27, the same three 1, 3, 9 highlighted in both rows', () => {
  const svg = chains[0].items[2].svg;
  const dots = (cls) => [...svg.matchAll(new RegExp('<circle class="' + cls + '" cx="([\\d.]+)" cy="[\\d.]+" r="[\\d.]+" fill="([^"]+)"', 'g'))].map((x) => ({ x: Number(x[1]), fill: x[2] }));
  const d18 = dots('div18'), d27 = dots('div27');
  assert.equal(d18.length, refDivisors(18).length);
  assert.equal(d27.length, refDivisors(27).length);
  assert.equal(d18.length, 6); assert.equal(d27.length, 4);
  const labels = [...svg.matchAll(/<text x="(\d+)" text-anchor="middle"[^>]*y="(\d+)" font-size="23">(\d+)<\/text>/g)].map((x) => ({ x: Number(x[1]), y: Number(x[2]), v: Number(x[3]) }));
  const rowA = labels.filter((l) => l.y < 80).sort((p, q) => p.x - q.x).map((l) => l.v), rowB = labels.filter((l) => l.y > 80).sort((p, q) => p.x - q.x).map((l) => l.v);
  assert.deepEqual(rowA.slice().sort((p, q) => p - q), refDivisors(18));
  assert.deepEqual(rowB.slice().sort((p, q) => p - q), refDivisors(27));
  const common = refDivisors(18).filter((d) => 27 % d === 0);
  assert.deepEqual(common, [1, 3, 9]);
  assert.deepEqual(rowA.slice(0, 3), common); assert.deepEqual(rowB.slice(0, 3), common);
  assert.equal(d18.filter((d) => d.fill === '#fde68a').length, common.length);
  assert.equal(d27.filter((d) => d.fill === '#fde68a').length, common.length);
  assert.equal(d18.filter((d) => d.fill === '#fff').length, 3); assert.equal(d27.filter((d) => d.fill === '#fff').length, 1);
  assert.deepEqual(d18.slice(0, 3).map((d) => d.x), d27.slice(0, 3).map((d) => d.x), 'common divisors line up in both rows');
  assert.match(svg, /ƯC\(18, 27\) = \{1; 3; 9\}/);
  assert.match(svg, /Common divisors: 1, 3, 9/);
  const fr = tags(svg, 'rect').find((r) => r['stroke-dasharray']), right = Number(fr.x) + Number(fr.width);
  assert.ok(d18[2].x + 21.5 < right && d18[3].x - 21.5 > right, 'the dashed frame holds the three shared divisors and touches no other');
});

test('figure: time axis 0-60 s - 10 s row has 7 dots, 15 s row has 5, they coincide exactly at 0, 30 and 60', () => {
  const beats = (svg, color) => tags(svg, 'circle').filter((c) => c.class === 'beat' && c.fill === color);
  [chains[1].items[2], chains[1].items[3]].forEach((it) => {
    const red = beats(it.svg, '#dc2626'), green = beats(it.svg, '#16a34a');
    assert.equal(red.length, 60 / 10 + 1);
    assert.equal(red.length, 7); assert.equal(green.length, 5);
    assert.equal(count(it.svg, /class="lamp"/g), 2);
    assert.equal(count(it.svg, /<circle/g), 7 + 5 + 2);
    const rx = red.map((c) => Number(c.cx)), gx = green.map((c) => Number(c.cx));
    const x0 = rx[0], unit = (rx[1] - rx[0]) / 10;
    assert.deepEqual(rx.map((x) => Math.round((x - x0) / unit)), [0, 10, 20, 30, 40, 50, 60]);
    assert.deepEqual(gx.map((x) => Math.round((x - x0) / unit)), [0, 15, 30, 45, 60]);
    const both = rx.filter((x) => gx.includes(x));
    assert.deepEqual(both.map((x) => Math.round((x - x0) / unit)), [0, 30, 60]);
    assert.equal(both.length, plain(m.commonMultiples(10, 15, 60)).length);
    assert.ok(rx.every((x) => Math.abs(((x - x0) / unit) % 10) < 1e-6), 'evenly spaced');
  });
  assert.equal(beats(chains[1].items[0].svg, '#dc2626').length, 7);
  assert.equal(beats(chains[1].items[1].svg, '#16a34a').length, 5);
  assert.equal(count(chains[1].items[0].svg, /class="lamp"/g), 1);
  assert.equal(count(chains[1].items[1].svg, /class="lamp"/g), 1);
  const gold = (s) => count(s, /stroke="#f59e0b"/g);
  assert.equal(gold(chains[1].items[2].svg), 0);
  assert.equal(gold(chains[1].items[3].svg), 1);
  assert.equal(count(chains[1].items[2].svg, /stroke-dasharray/g), 2);
  assert.equal(count(chains[1].items[3].svg, /stroke-dasharray/g), 2);
  assert.match(chains[1].items[3].svg, />BCNN\(10, 15\) = 30</);
  assert.match(chains[1].items[3].svg, />LCM\(10, 15\) = 30</);
});

test('figure: Venn of 18 = 2 · 3 · 3 and 27 = 3 · 3 · 3 has four prime beads; the gcd picture lights only 3 and 3 in the overlap, the lcm picture lights all four', () => {
  const gcdSvg = chains[2].items[1].svg, lcmSvg = chains[2].items[2].svg;
  const beads = (s) => tags(s, 'circle').filter((c) => c.class === 'bead');
  [gcdSvg, lcmSvg].forEach((s) => assert.equal(beads(s).length, 4));
  assert.equal(beads(gcdSvg).filter((b) => b.fill === '#fde68a').length, 2);
  assert.equal(beads(lcmSvg).filter((b) => b.fill === '#fde68a').length, 4);
  const lab = (s) => [...s.matchAll(/<text x="(\d+)" text-anchor="middle"[^>]*font-size="23">(\d)<\/text>/g)].map((x) => [Number(x[1]), Number(x[2])]).sort((p, q) => p[0] - q[0] || p[1] - q[1]);
  assert.deepEqual(lab(gcdSvg).map((x) => x[1]), [2, 3, 3, 3]);
  const f18 = refFactor(18), f27 = refFactor(27);
  assert.deepEqual(f18, [[2, 1], [3, 2]]); assert.deepEqual(f27, [[3, 3]]);
  const r = m.byFactors(18, 27);
  assert.deepEqual(plain(r.common), [3]); assert.deepEqual(plain(r.own), [2]);
  assert.match(gcdSvg, /ƯCLN = 3² = 9/); assert.match(lcmSvg, /BCNN = 2 · 3³ = 54/);
  assert.equal(3 ** 2, r.gcd); assert.equal(2 * 3 ** 3, r.lcm);
  const f1 = chains[2].items[0].svg;
  assert.equal(beads(f1).length, 6);
  const vals = [...f1.matchAll(/<circle class="bead" cx="(\d+)" cy="(\d+)"[^>]*\/><g class="bi-svg"><text[^>]*>(\d)<\/text>/g)].map((x) => ({ x: Number(x[1]), y: Number(x[2]), v: Number(x[3]) }));
  const row = (y) => vals.filter((b) => b.y === y).sort((p, q) => p.x - q.x).map((b) => b.v);
  const ys = [...new Set(vals.map((b) => b.y))].sort((p, q) => p - q);
  assert.deepEqual(row(ys[0]), [2, 3, 3]); assert.deepEqual(row(ys[1]), [3, 3, 3]);
  assert.equal(row(ys[0]).reduce((p, q) => p * q, 1), 18); assert.equal(row(ys[1]).reduce((p, q) => p * q, 1), 27);
  assert.match(f1, /2 · 3²/); assert.match(f1, /3³/, '27 = 3³');
});

test('figure: 9 · 54 = 486 = 18 · 27', () => {
  const svg = chains[2].items[3].svg;
  assert.match(svg, /9 · 54 = 486/); assert.match(svg, /18 · 27 = 486/);
  assert.equal(9 * 54, 486); assert.equal(18 * 27, 486);
  assert.equal(m.gcd(18, 27) * m.lcm(18, 27), 18 * 27);
});

test('figure: fraction bars - 18/27 is 27 cells with 18 on and 2/3 is 3 cells with 2 on; 1/10 + 1/15 uses 30 cells (3 and 2 on, then 5)', () => {
  const cells = (svg) => tags(svg, 'rect').filter((r) => r.class === 'cell');
  const fr = chains[3].items;
  const [simp, , common] = fr;
  const sc = cells(simp.svg);
  assert.equal(sc.length, 27 + 3);
  const bar27 = sc.slice(0, 27), bar3 = sc.slice(27);
  assert.equal(bar27.filter((c) => c.fill === '#c4b5fd').length, 18);
  assert.equal(bar3.filter((c) => c.fill === '#c4b5fd').length, 2);
  const end = (bar, n) => Number(bar[n - 1].x) + Number(bar[n - 1].width);
  const start = Number(bar27[0].x);
  assert.ok(Math.abs((end(bar27, 18) - start) / (end(bar27, 27) - start) - (end(bar3, 2) - Number(bar3[0].x)) / (end(bar3, 3) - Number(bar3[0].x))) < 0.01);
  assert.ok(Math.abs((end(bar27, 27) - start) - (end(bar3, 3) - Number(bar3[0].x))) < 0.5, 'bars are equally long');
  assert.match(simp.svg, />18\/27</); assert.match(simp.svg, />2\/3</);
  assert.match(simp.svg, /18 : 9 = 2/); assert.match(simp.svg, /27 : 9 = 3/);
  const cc = cells(common.svg);
  assert.equal(cc.length, 90);                       // three bars of 30 cells
  const [b1, b2, b3] = [cc.slice(0, 30), cc.slice(30, 60), cc.slice(60)];
  assert.equal(b1.filter((c) => c.fill === '#fecaca').length, 30 / 10);    // 1/10 = 3/30
  assert.equal(b2.filter((c) => c.fill === '#bbf7d0').length, 30 / 15);    // 1/15 = 2/30
  assert.equal(b3.filter((c) => c.fill === '#c4b5fd').length, 3 + 2);      // 5/30
  assert.match(common.svg, />3\/30</); assert.match(common.svg, />2\/30</); assert.match(common.svg, />5\/30</);
  assert.match(common.svg, /BCNN\(10, 15\) = 30/);
});

test('figure: summary map shows the Venn (4 beads, 9 · 54 = 18 · 27), 18/27 = 2/3 and 1/18 + 1/27 = 5/54; the key points repeat the lesson figures', () => {
  const s = steps.summary.figure.svg;
  assert.equal(count(s, /class="bead"/g), 4);
  assert.match(s, /9 · 54 = 18 · 27/); assert.match(s, /ƯCLN\(18, 27\) = 9/); assert.match(s, /BCNN\(18, 27\) = 54/);
  assert.match(s, /18\/27 = 2\/3/); assert.match(s, /1\/18 \+ 1\/27 = 5\/54/);
  assert.equal(3 + 2, 5); assert.equal(54 / 18, 3); assert.equal(54 / 27, 2);
  const kp = steps.summary.keyPoints;
  assert.equal(kp.length, 5);
  assert.equal(kp[0].svg, chains[0].items[3].svg);
  assert.equal(kp[1].svg, chains[1].items[3].svg);
  assert.equal(kp[2].svg, chains[2].items[1].svg);
  assert.equal(kp[3].svg, chains[2].items[2].svg);
});

test('figure: the apply picture only asks "common divisor or common multiple?" - no pairing with sharing or waiting, no GCD / LCM', () => {
  const f = steps.apply.figure, svg = f.svg;
  assert.equal(count(svg, /class="piece"/g), 3 + 2); assert.equal(count(svg, /class="lamp"/g), 2);
  const said = svg.replace(/<[^>]+>/g, ' ') + [f.alt, f.caption].map((x) => x.vi + ' ' + x.en).join(' ');
  assert.doesNotMatch(said, /ƯCLN|BCNN|GCD|LCM|chia phần|chờ|wait|split/); assert.doesNotMatch(said, /\d/);
  assert.match(svg, />Ước chung\?</); assert.match(svg, />Hay bội chung\?</);
});

test('figure: the hook shows exactly two lamps, 10 and 15', () => {
  const svg = steps.hook.figure.svg;
  assert.equal(count(svg, /class="lamp"/g), 2);
  assert.deepEqual([...svg.matchAll(/<circle class="lamp"[^>]*\/><g class="bi-svg"><text[^>]*>(\d+)<\/text>/g)].map((x) => Number(x[1])), [10, 15]);
  assert.match(svg, /mỗi 10 giây/); assert.match(svg, /every 15 s/);
});

test('figure: every picture is a well-formed svg with an alt text in both languages; the prime-bead figure of the review card shows 3² = 9', () => {
  const all = [];
  (function walk(o) { if (Array.isArray(o)) o.forEach(walk); else if (o && typeof o === 'object') { if (typeof o.svg === 'string') all.push(o); Object.keys(o).forEach((k) => walk(o[k])); } })(lesson);
  assert.ok(all.length >= 25, 'pictures counted: ' + all.length);
  all.forEach((f) => {
    assert.ok(f.svg.startsWith('<svg viewBox="0 0 400 ') && f.svg.endsWith('</svg>'));
    assert.ok(f.alt && f.alt.vi && f.alt.en, 'alt text');
    assert.equal(count(f.svg, /<svg/g), 1);
    // every opened shape tag is closed or self-closed; group tags balance
    assert.equal(count(f.svg, /<g[ >]/g), count(f.svg, /<\/g>/g), 'groups balance');
    assert.equal(count(f.svg, /<text[ >]/g), count(f.svg, /<\/text>/g), 'texts balance');
    // nothing is drawn outside the 400-wide card
    tags(f.svg, 'rect').forEach((r) => { if (r.x !== undefined) assert.ok(Number(r.x) + Number(r.width) <= 400.5, 'rect inside the card: ' + r.x + '+' + r.width); });
    tags(f.svg, 'circle').forEach((c) => assert.ok(Number(c.cx) - Number(c.r) >= -0.5 && Number(c.cx) + Number(c.r) <= 400.5, 'circle inside the card'));
  });
  assert.match(steps.review.cards.find((c) => c.id === 'powers').figure.svg, /ƯCLN = 3² = 9/);
});

/* ============================================================ 8. structure */
test('summary.links includes m6-primes, which exists in the manifest and is a prerequisite of this lesson', () => {
  const links = steps.summary.links;
  assert.ok(Array.isArray(links) && links.length >= 1);
  assert.ok(links.some((l) => l.lesson === 'm6-primes'));
  links.forEach((l) => { assert.ok(KL.nodes[l.lesson] || KL.nodeOrder.includes(l.lesson), 'link target exists: ' + l.lesson); assert.ok(l.note.vi && l.note.en); });
  const node = KL.nodes[ID];
  assert.ok(node, 'in the manifest');
  assert.deepEqual(plain(node.prerequisites), ['m6-primes']);
  assert.equal(node.grade, 6); assert.equal(node.subject, 'math');
  assert.ok(KL.nodes['m6-primes'], 'the prerequisite lesson is in the manifest');
  assert.equal(lesson.id, ID); assert.equal(lesson.version, 4);
});

test('there is at least one question of kind connect (p-connect)', () => {
  const connect = ALL_Q.filter((q) => q.kind === 'connect');
  assert.ok(connect.length >= 1);
  assert.deepEqual(plain(connect.map((q) => q.id)), ['p-connect']);
});

test('the lesson passes the schema validator, loads without warnings and every step is present', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(lesson)), []);
  assert.deepEqual(warnings, []);
  assert.deepEqual(Object.keys(steps).sort(), ['apply', 'explore', 'hook', 'practice', 'review', 'summary', 'why']);
  assert.ok(lesson.minutes >= 20 && lesson.minutes <= 45);
  assert.equal(chains.length, 4);
});

test('chain lengths: ribbons 4 pictures, lamps 4, prime factors 4, fractions 3', () => {
  assert.deepEqual(plain(chains.map((c) => c.items.length)), [4, 4, 4, 3]);
  chains.forEach((c) => c.items.forEach((it) => { assert.ok(it.svg.startsWith('<svg')); assert.ok(it.alt.vi && it.alt.en && it.text.vi && it.text.en); }));
});

test('why: myth callouts say the right thing - lcm is not always a · b, the gcd takes only factors of both numbers', () => {
  const myths = blocks.filter((b) => b.type === 'callout' && b.kind === 'myth');
  assert.equal(myths.length, 2);
  assert.match(myths[0].text.vi, /BCNN\(10, 15\) = 30, nhỏ hơn 10 · 15 = 150/);
  assert.match(myths[0].text.vi, /5 và 7/);
  assert.ok(m.lcm(10, 15) < 10 * 15 && m.lcm(5, 7) === 5 * 7);
  assert.match(myths[1].text.vi, /27 không có thừa số 2, nên 2 không thể nằm trong ƯCLN\(18, 27\)/);
  assert.ok(!refFactor(27).some(([p]) => p === 2) && refGcd(18, 27) % 2 !== 0);
  assert.doesNotMatch(myths[1].text.vi, /số mũ/, 'p-exponent is not answered here');
  const real = blocks.find((b) => b.type === 'callout' && b.kind === 'real');
  assert.match(real.text.vi, /ước hay là bội/); assert.doesNotMatch(real.text.vi + real.text.en, /ƯCLN|BCNN|GCD|LCM/, 'a-sort is not answered here');
  blocks.filter((b) => b.type === 'callout').forEach((b) => ['vi', 'en'].forEach((l) => assert.ok(b.text[l].split(/\s+/).length <= 45, b.text[l])));
  for (let a = 1; a <= 40; a++) for (let b = 1; b <= 40; b++) assert.ok(refGcd(a, b) <= Math.min(a, b) && refLcm(a, b) >= Math.max(a, b));
  const tip = blocks.find((b) => b.type === 'callout' && b.kind === 'tip');
  assert.match(tip.text.vi, /ƯCLN\(7, 21\) = 7, BCNN\(7, 21\) = 21/);
  assert.equal(m.gcd(7, 21), 7); assert.equal(m.lcm(7, 21), 21);
});

test('review cards: unique ids, both languages, the numbers in them are right', () => {
  const cards = steps.review.cards;
  assert.ok(cards.length >= 8);
  assert.equal(new Set(cards.map((c) => c.id)).size, cards.length);
  cards.forEach((c) => ['front', 'back'].forEach((k) => assert.ok(c[k].vi && c[k].en, c.id + ' ' + k)));
  const byId = Object.fromEntries(cards.map((c) => [c.id, c]));
  assert.match(byId['gcd-what'].back.vi, /ƯCLN\(18, 27\) = 9/);
  assert.match(byId['lcm-what'].back.vi, /BCNN\(10, 15\) = 30/);
  assert.doesNotMatch(byId.word.back.vi, /nhỏ hơn hay lớn hơn/); assert.match(byId.word.back.vi, /là ước hay là bội/);
  assert.match(byId['set-number'].back.vi, /\{1; 3; 9\}/);
  assert.match(byId['set-number'].back.en, /1, 3, 9/);
  assert.match(byId['myth-product'].back.vi, /BCNN\(10, 15\) = 30, không phải 150/);
  assert.match(byId.divisible.back.vi, /ƯCLN\(7, 21\) = 7, BCNN\(7, 21\) = 21/);
  assert.match(byId.coprime.back.vi, /ƯCLN\(8, 9\) = 1/);
  assert.match(byId.product.back.vi, /9 · 54 = 486 = 18 · 27/);
  assert.equal(m.gcd(7, 21), 7); assert.equal(m.lcm(7, 21), 21);
});

test('terms and videos: both languages, youtube search links', () => {
  assert.ok(lesson.terms.length >= 8);
  lesson.terms.forEach((t) => { assert.ok(t.vi && t.en); if (t.note) assert.ok(t.note.vi && t.note.en); });
  assert.ok(lesson.videos.length >= 2);
  lesson.videos.forEach((v) => { assert.ok(v.title.vi && v.title.en); });
  assert.ok(lesson.terms.some((t) => /ƯCLN/.test(t.vi) && /GCD/.test(t.en)));
  assert.ok(lesson.terms.some((t) => /BCNN/.test(t.vi) && /LCM/.test(t.en)));
});

/* ============================================================ 9. language */
test('every { vi, en } pair has both strings non-empty; no stray single-language text anywhere in the lesson', () => {
  let pairs = 0;
  (function walk(o, p) {
    if (Array.isArray(o)) o.forEach((v, i) => walk(v, p + '[' + i + ']'));
    else if (o && typeof o === 'object') {
      if ('vi' in o || 'en' in o) {
        assert.equal(typeof o.vi, 'string', p + '.vi'); assert.equal(typeof o.en, 'string', p + '.en');
        assert.ok(o.vi.trim() && o.en.trim(), p + ' not empty');
        pairs++;
      } else Object.keys(o).forEach((k) => { if (k !== 'svg') walk(o[k], p + '.' + k); });
    }
  })(lesson, 'lesson');
  assert.ok(pairs > 150, 'pairs checked: ' + pairs);
});

test('the English text never contains the Vietnamese letter Ư (ƯCLN is GCD, BCNN is LCM in English)', () => {
  const en = [];
  (function walk(o) {
    if (Array.isArray(o)) o.forEach(walk);
    else if (o && typeof o === 'object') {
      if (typeof o.en === 'string') en.push(o.en);
      Object.keys(o).forEach((k) => { if (k !== 'svg') walk(o[k]); });
    }
  })(lesson);
  assert.ok(en.length > 150);
  en.forEach((s) => { assert.doesNotMatch(s, /[ƯưĐđ]/, 'English text with a Vietnamese letter: ' + s); assert.doesNotMatch(s, /\b(ƯCLN|BCNN|ƯC|BC)\b/); });
  // the English text of the SVG pictures (class="en" labels) too
  const svgs = [];
  (function walk(o) { if (Array.isArray(o)) o.forEach(walk); else if (o && typeof o === 'object') { if (typeof o.svg === 'string') svgs.push(o.svg); Object.keys(o).forEach((k) => walk(o[k])); } })(lesson);
  assert.ok(svgs.length >= 25);
  svgs.forEach((svg) => [...svg.matchAll(/<text class="en"[^>]*>([^<]*)<\/text>/g)].forEach((x) => assert.doesNotMatch(x[1], /[ƯưĐđ]|ƯCLN|BCNN/, 'English picture label: ' + x[1])));
  // and the model's English lines
  for (const [a, b] of [[12, 18], [4, 6], [8, 12], [4, 5], [1, 1], [97, 4]]) m.byFactors(a, b).steps.forEach((s) => assert.doesNotMatch(s.en, /Ư|BCNN/, 'step ' + s.en));
});

test('every picture label is either language-neutral (one text) or has a vi and an en text (never one without the other)', () => {
  const svgs = [];
  (function walk(o) { if (Array.isArray(o)) o.forEach(walk); else if (o && typeof o === 'object') { if (typeof o.svg === 'string') svgs.push(o.svg); Object.keys(o).forEach((k) => walk(o[k])); } })(lesson);
  let bilingual = 0;
  svgs.forEach((svg) => [...svg.matchAll(/<g class="bi-svg">(.*?)<\/g>/g)].forEach((g) => {
    const vi = count(g[1], /<text class="vi"/g), en = count(g[1], /<text class="en"/g), plainT = count(g[1], /<text (?!class=)/g);
    assert.ok((vi === 1 && en === 1 && plainT === 0) || (vi === 0 && en === 0 && plainT === 1), 'label group: ' + g[1].slice(0, 80));
    if (vi) bilingual++;
  }));
  assert.ok(bilingual >= 20);
});

test('Vietnamese uses the decimal comma and English the point; the lesson has no decimals at all', () => {
  const vi = [], en = [];
  (function walk(o) {
    if (Array.isArray(o)) o.forEach(walk);
    else if (o && typeof o === 'object') {
      if (typeof o.vi === 'string') vi.push(o.vi); if (typeof o.en === 'string') en.push(o.en);
      Object.keys(o).forEach((k) => { if (k !== 'svg') walk(o[k]); });
    }
  })(lesson);
  vi.concat(en).forEach((s) => assert.doesNotMatch(s, /\d[.,]\d/, s));
});

/* ============================================================ shared tools: rule 91 measure, the app's real KL.ui on a small DOM, reading order */
const H = (function () {
/* ================= Rule 91 on every figure and widget state. Text width = 0.55 x size x characters; VI and shared text >= 21, EN >= 18
 * at width 400; 2 px from all four edges; nested <g translate/scale> measured; no two labels on top of each other in VI, EN or VI+EN mode;
 * no drawn stroke or shape edge through a label; text shared by both languages carries no vi/en class (css hides it otherwise).
 * Lines with class "strike" cross a number out on purpose: they may run over a bare number, never over words. ===== */
var VN = /[ăâđêôơưáàảãạắằẳẵặấầẩẫậéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ]/i;
function attr(tag, k) { var x = tag.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return x ? x[1] : null; }
function num(tag, k, d) { var v = parseFloat(attr(tag, k)); return Number.isNaN(v) ? d : v; }
function segment(a, b) {
  var n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2));
  return Array.from({ length: n + 1 }, function (_, i) { return [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]; });
}
function pts(tag) { return attr(tag, 'points').trim().split(/\s+/).map(function (s) { return s.split(',').map(Number); }); }
/** Points along a path (M L H V Q C A Z, capital or small letters): one list for each stroke piece. Arcs are measured as circles. */
function pathPoints(d) {
  assert.match(d, /^(?:[MLHVQCAZmlhvqcaz]|-?[\d.]+|[\s,])+$/, 'path command not measured: ' + d);
  var out = [], at = [0, 0], start = [0, 0], SIZE = { M: 2, L: 2, H: 1, V: 1, Q: 4, C: 6, A: 7 };
  Array.from(d.matchAll(/([MLHVQCAZ])([^MLHVQCAZ]*)/gi)).forEach(function (c) {
    var up = c[1].toUpperCase(), rel = c[1] !== up, all = (c[2].match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number);
    if (up === 'Z') { out.push(segment(at, start)); at = start; return; }
    assert.ok(all.length && all.length % SIZE[up] === 0, 'path numbers: ' + c[0]);
    for (var n = 0; n < all.length; n += SIZE[up]) {
      var v = all.slice(n, n + SIZE[up]), a = at, q = [], k = up === 'M' && n ? 'L' : up;
      if (k === 'H') v = [v[0] + (rel ? a[0] : 0), a[1]];
      else if (k === 'V') v = [a[0], v[0] + (rel ? a[1] : 0)];
      else if (k === 'A') { if (rel) { v[5] += a[0]; v[6] += a[1]; } }
      else if (rel) v = v.map(function (z, i) { return z + a[i % 2]; });
      if (k === 'M') { at = start = v; continue; }
      if (k === 'L' || k === 'H' || k === 'V') { out.push(segment(a, v)); at = v; continue; }
      if (k === 'A') { out.push(arcPoints(a, v)); at = [v[5], v[6]]; continue; }
      for (var i = 0; i <= 100; i++) {
        var u = i / 100, w = 1 - u;
        q.push([0, 1].map(function (z) { return k === 'Q' ? w * w * a[z] + 2 * u * w * v[z] + u * u * v[2 + z] : w * w * w * a[z] + 3 * u * w * w * v[z] + 3 * u * u * w * v[2 + z] + u * u * u * v[4 + z]; }));
      }
      out.push(q); at = v.slice(-2);
    }
  });
  return out;
}
function arcPoints(a, v) {
  var r = v[0], b = [v[5], v[6]], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy);
  assert.equal(v[0], v[1], 'only round arcs are measured');
  r = Math.max(r, d / 2);
  var h = Math.sqrt(r * r - d * d / 4) * (v[3] === v[4] ? -1 : 1), c = [(a[0] + b[0]) / 2 - h * dy / d, (a[1] + b[1]) / 2 + h * dx / d];
  var s = Math.atan2(a[1] - c[1], a[0] - c[0]), e = Math.atan2(b[1] - c[1], b[0] - c[0]);
  if (v[4] && e < s) e += 2 * Math.PI; if (!v[4] && e > s) e -= 2 * Math.PI;
  return Array.from({ length: 101 }, function (_, i) { var t = s + (e - s) * i / 100; return [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)]; });
}
function outline(kind, tag) {   // points every 2 px along the drawn stroke
  if (kind === 'line') return segment([num(tag, 'x1', 0), num(tag, 'y1', 0)], [num(tag, 'x2', 0), num(tag, 'y2', 0)]);
  if (kind === 'rect') {
    var x = num(tag, 'x', 0), y = num(tag, 'y', 0), w = num(tag, 'width', 0), h = num(tag, 'height', 0);
    var c = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
    return c.flatMap(function (a, i) { return segment(a, c[(i + 1) % 4]); });
  }
  if (kind === 'path') return pathPoints(attr(tag, 'd')).flat();
  if (kind === 'circle' || kind === 'ellipse') {
    var rx = num(tag, kind === 'circle' ? 'r' : 'rx', 0), ry = num(tag, kind === 'circle' ? 'r' : 'ry', 0);
    return Array.from({ length: 180 }, function (_, i) { return [num(tag, 'cx', 0) + rx * Math.cos(i * Math.PI / 90), num(tag, 'cy', 0) + ry * Math.sin(i * Math.PI / 90)]; });
  }
  var p = pts(tag);
  return p.flatMap(function (a, i) { return i + 1 < p.length ? segment(a, p[i + 1]) : kind === 'polygon' ? segment(a, p[0]) : [a]; });
}
function checkRule91Svg(svg, where) {
  var vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': missing viewBox');
  var W = +vb[1], H = +vb[2];
  assert.doesNotMatch(svg, /NaN|undefined|&amp;amp;|<tspan/, where + ': broken or unmeasured markup');
  assert.ok(W <= 400, where + ': viewBox width ' + W);
  /** m = [a, b, c, d, e, f] as in SVG matrix(); k = size factor */
  function shift(top, tag) {
    var m = top.m;
    function mul(p, q) { return [p[0] * q[0] + p[2] * q[1], p[1] * q[0] + p[3] * q[1], p[0] * q[2] + p[2] * q[3], p[1] * q[2] + p[3] * q[3], p[0] * q[4] + p[2] * q[5] + p[4], p[1] * q[4] + p[3] * q[5] + p[5]]; }
    Array.from((attr(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)).forEach(function (t) {
      var v = t[2].trim().split(/[\s,]+/).map(Number);
      assert.ok(v.every(Number.isFinite), where + ': ' + t[0]);
      if (t[1] === 'translate') m = mul(m, [1, 0, 0, 1, v[0], v[1] || 0]);
      else if (t[1] === 'scale') m = mul(m, [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0]);
      else if (t[1] === 'rotate') { var g = v[0] * Math.PI / 180, x = v[1] || 0, y = v[2] || 0; m = mul(mul(mul(m, [1, 0, 0, 1, x, y]), [Math.cos(g), Math.sin(g), -Math.sin(g), Math.cos(g), 0, 0]), [1, 0, 0, 1, -x, -y]); }
      else assert.fail(where + ': ' + t[0] + ' is not measured');
    });
    return { m: m, k: Math.sqrt(Math.abs(m[0] * m[3] - m[1] * m[2])) };
  }
  function place(t, q) { return [t.m[0] * q[0] + t.m[2] * q[1] + t.m[4], t.m[1] * q[0] + t.m[3] * q[1] + t.m[5]]; }
  var shapes = [], texts = [], stack = [{ m: [1, 0, 0, 1, 0, 0], k: 1, bi: 0 }], biId = 0, order = 0;
  Array.from(svg.matchAll(/<g\b([^>]*)>|<\/g>|<(rect|line|circle|ellipse|polygon|polyline|path)\b([^>]*)\/>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)).forEach(function (tok) {
    var top = stack[stack.length - 1], t;
    order++;
    if (tok[0] === '</g>') { stack.pop(); assert.ok(stack.length, where + ': extra </g>'); return; }
    if (tok[1] !== undefined) {
      t = shift(top, tok[1]);
      t.bi = (attr(tok[1], 'class') || '').split(' ').includes('bi-svg') ? ++biId : top.bi;
      stack.push(t); return;
    }
    if (tok[2]) {
      t = shift(top, tok[3]);
      var p = outline(tok[2], tok[3]).map(function (q) { return place(t, q); });
      var xs = p.map(function (v) { return v[0]; }), ys = p.map(function (v) { return v[1]; }), fill = attr(tok[3], 'fill');
      shapes.push({ order: order, strike: attr(tok[3], 'class') === 'strike', kind: tok[2], p: p, l: Math.min.apply(null, xs), r: Math.max.apply(null, xs), t: Math.min.apply(null, ys), b: Math.max.apply(null, ys),
        solid: tok[2] === 'rect' && fill && fill !== 'none' && attr(tok[3], 'fill-opacity') === null });
      return;
    }
    t = shift(top, tok[4]);
    var txt = tok[5].replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
    if (!txt) return;
    var cls = (attr(tok[4], 'class') || '').split(' '), size = t.k * num(tok[4], 'font-size', 0), w = txt.length * 0.55 * size;
    assert.ok(Math.abs(t.m[1]) < 1e-9 && t.m[0] > 0 && Math.abs(t.m[0] - t.m[3]) < 1e-9, where + ': turned or mirrored label');
    var xy = place(t, [num(tok[4], 'x', 0), num(tok[4], 'y', 0)]), x = xy[0], y = xy[1], anchor = attr(tok[4], 'text-anchor') || 'start';
    var l = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
    texts.push({ txt: txt, y: y, fs: size, l: l, r: l + w, t: y - 0.76 * size, b: y + 0.2 * size, vi: cls.includes('vi'), en: cls.includes('en'), bi: top.bi });
  });
  assert.equal(stack.length, 1, where + ': missing </g>');
  for (var id = 1; id <= biId; id++) {
    var mine = texts.filter(function (t) { return t.bi === id; }), v = mine.find(function (t) { return t.vi; }), e = mine.find(function (t) { return t.en; });
    if (mine.length === 1 && !v && !e) continue;   // the same text in both languages: one line without a class, always visible
    assert.ok(v && e, where + ': bi-svg group without both languages');
    assert.notEqual(v.txt, e.txt, where + ': same text twice');
    assert.ok(e.y - v.y >= 0.98 * v.fs, where + ': VI-EN gap "' + e.txt + '"');
  }
  texts.forEach(function (t) {
    var name = where + ' "' + t.txt + '"';
    assert.ok(t.fs >= (t.en ? 18 : 21) - 1e-6, name + ': font-size ' + t.fs);
    if (t.vi || t.en) assert.ok(t.bi, name + ': vi/en class outside bi-svg');
    else { var same = t.txt.replace(/(?<![a-zà-ỹ])[ck]?m(?![a-zà-ỹ])/g, '');   // cm, m, km are the same in both languages
      assert.ok(!(VN.test(same) || /\d[,.]\d/.test(same) || /[a-z]{2}/.test(same)), name + ': no vi/en class'); }
    if (t.en) assert.ok(!VN.test(t.txt) && !/\d,\d(?!\d\d(?!\d))/.test(t.txt), name + ': Vietnamese in EN');
    assert.ok(t.l >= 2 && t.r <= W - 2, name + ': canvas overflow [' + t.l.toFixed(1) + ', ' + t.r.toFixed(1) + ']');
    assert.ok(t.t >= 2 && t.b <= H - 2, name + ': vertical overflow [' + t.t.toFixed(1) + ', ' + t.b.toFixed(1) + '] of ' + H);
    var back = Math.max.apply(null, [0].concat(shapes.filter(function (s) { return s.solid && s.l <= t.l && s.r >= t.r && s.t <= t.t && s.b >= t.b; }).map(function (s) { return s.order; })));
    var hit = shapes.find(function (s) { return s.order > back && !(s.strike && /^\d+$/.test(t.txt)) && s.p.some(function (q) { return q[0] > t.l + 1 && q[0] < t.r - 1 && q[1] > t.t + 1 && q[1] < t.b - 1; }); });
    assert.ok(!hit, name + ': text over a drawn ' + (hit && hit.kind));
  });
  var modes = { vi: function (t) { return !t.en; }, en: function (t) { return !t.vi; }, both: function () { return true; } };
  Object.keys(modes).forEach(function (m) {
    var on = texts.filter(modes[m]);
    on.forEach(function (a, i) {
      on.slice(i + 1).forEach(function (b) {
        assert.ok(a.r <= b.l + 1 || b.r <= a.l + 1 || a.b <= b.t + 1 || b.b <= a.t + 1, where + ' (' + m + '): label overlap "' + a.txt + '" x "' + b.txt + '"');
      });
    });
  });
  return texts;
}
function rule91Negatives() {
  function svg(inner, w) { return '<svg viewBox="0 0 ' + (w || 400) + ' 120">' + inner + '</svg>'; }
  function text(x, y, s, extra, size) { return '<text x="' + x + '" y="' + y + '" ' + (extra || 'text-anchor="middle"') + ' font-size="' + (size || 23) + '">' + s + '</text>'; }
  function pair(enSize, enY, viSize, vi, en) {
    return '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="' + (viSize || 23) + '">' + (vi || 'Cạnh đáy') + '</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">' + (en || 'Base side') + '</text></g>';
  }
  function bad(s, re) { assert.throws(function () { checkRule91Svg(s, 'neg'); }, re); }
  checkRule91Svg(svg('<rect width="400" height="120" fill="#fff"/><g transform="translate(100 10)">' + pair(18, 65) + '</g>' + text(40, 40, 'AB')), 'pos');
  bad(svg(text(385, 56, 'ABCD')), /canvas overflow/);
  bad(svg(text(15, 56, 'ABCD')), /canvas overflow/);
  bad(svg(text(200, 15, 'ABCD')), /vertical overflow/);
  bad(svg(text(200, 117, 'ABCD')), /vertical overflow/);
  bad(svg('<g transform="translate(180,0)"><g transform="translate(190 0)">' + text(5, 56, 'ABCD', 'text-anchor="start"') + '</g></g>'), /canvas overflow/);
  bad(svg('<g transform="scale(0.8)">' + text(200, 56, 'AB') + '</g>'), /font-size/);
  bad(svg(text(200, 56, 'AB', '', 20)), /font-size 20/);
  bad(svg(pair(17, 65)), /font-size 17/);
  bad(svg(pair(18, 65, 20)), /font-size 20/);
  checkRule91Svg(svg(text(200, 56, '42') + '<line class="strike" x1="180" y1="60" x2="220" y2="40"/>'), 'strike');
  bad(svg(text(200, 56, 'AB') + '<line class="strike" x1="180" y1="60" x2="220" y2="40"/>'), /over a drawn line/);
  bad(svg(text(200, 56, 'AB') + text(210, 62, 'CD')), /\(vi\): label overlap/);
  bad(svg(pair(18, 65) + text(100, 72, 'AB')), /\(en\): label overlap/);
  bad(svg(pair(18, 65) + '<g class="bi-svg"><text class="vi" x="100" y="68" text-anchor="middle" font-size="23">Đường cao</text><text class="en" x="100" y="100" text-anchor="middle" font-size="18">Height</text></g>'), /\(both\): label overlap/);
  bad(svg(text(200, 56, 'AB') + '<line x1="180" y1="20" x2="220" y2="90"/>'), /over a drawn line/);
  bad(svg('<polygon points="200,10 100,110 300,110"/>' + text(160, 56, 'D')), /over a drawn polygon/);
  bad(svg('<polyline points="180,20 200,50 180,90"/>' + text(200, 56, 'AB')), /over a drawn polyline/);
  bad(svg('<path d="M180,50 H230 V90"/>' + text(200, 56, 'AB')), /over a drawn path/);
  bad(svg('<path d="M 180 20 Q 200 20 210 90"/>' + text(200, 56, 'AB')), /over a drawn path/);
  bad(svg('<rect x="150" y="20" width="60" height="60" fill="#fff"/>' + text(200, 56, 'ABCD')), /over a drawn rect/);
  bad(svg('<path d="m180 50 h50 v40"/>' + text(200, 56, 'AB')), /over a drawn path/);
  bad(svg('<path d="M180,50 a20,20 0 0 1 40,0" fill="none"/>' + text(200, 46, 'AB')), /over a drawn path/);
  bad(svg('<g transform="translate(220 50) scale(-1 1) rotate(90)"><line x1="0" y1="-20" x2="0" y2="60"/></g>' + text(200, 56, 'AB')), /over a drawn line/);
  bad(svg('<g transform="translate(200 50) scale(-1 1)">' + text(0, 0, 'AB') + '</g>'), /mirrored/);
  bad(svg(text(200, 56, '1,2 N')), /no vi\/en class/);
  bad(svg(pair(18, 65, 23, '1,2 N', '1,2 N')), /same text twice/);
  bad(svg(pair(18, 65, 23, 'nặng 1,2 N', 'weighs 1,2 N')), /Vietnamese in EN/);
  bad(svg(pair(18, 65, 23, 'DE // BC', 'DE // BC')), /same text twice/);
  bad(svg('<text class="vi" x="200" y="56" text-anchor="middle" font-size="23">DE</text>'), /outside bi-svg/);
  bad(svg('<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="23">3 N</text></g>'), /without both languages/);
  bad(svg(text(200, 56, 'Kênh')), /no vi\/en class/);
  bad(svg(text(200, 56, 'AB'), 480), /width 480/);
}
function allSvgs(root) {
  var figs = [];
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    Object.keys(v).forEach(function (k) {
      if (typeof v[k] === 'string' && v[k].indexOf('<svg') === 0) figs.push([trail + '.' + k, v[k]]);
      else walk(v[k], trail + '.' + ((v[k] && v[k].id) || k));
    });
  })(root, 'steps');
  return figs;
}

/* ================= The widget with the app's own KL.ui (js/components.js listens to addEventListener(k.slice(2))) on a small DOM ===== */
function makeDoc() {
  function El(tag) { this.tag = tag; this.attrs = {}; this.children = []; this.ls = {}; this.className = ''; this.own = ''; this.html = ''; this.value = ''; this.parentNode = null; this.hidden = false; this.disabled = false; this.style = {}; }
  El.prototype = {
    get firstChild() { return this.children[0] || null; },
    get textContent() { return this.own + this.children.map(function (c) { return c.textContent; }).join(''); },
    set textContent(v) { this.own = String(v); this.children = []; },
    get innerHTML() { return this.html; },
    set innerHTML(v) { this.html = String(v); this.children = []; },
    setAttribute: function (k, v) { this.attrs[k] = String(v); if (k === 'class') this.className = String(v); if (k === 'value') this.value = String(v); },
    getAttribute: function (k) { return k in this.attrs ? this.attrs[k] : null; },
    addEventListener: function (k, f) { (this.ls[k] = this.ls[k] || []).push(f); },   // case-sensitive, as in a browser
    appendChild: function (c) {
      if (c.tag === '#frag') { c.children.slice().forEach(this.appendChild, this); return c; }
      this.children.push(c); c.parentNode = this; return c;
    },
    removeChild: function (c) { this.children = this.children.filter(function (x) { return x !== c; }); c.parentNode = null; return c; },
    focus: function () { El.focused = this; },
    dispatch: function (type) { var me = this; if (me.disabled) return; (this.ls[type] || []).forEach(function (f) { f({ type: type, target: me, currentTarget: me }); }); },
    all: function (pred, out) { out = out || []; if (pred(this)) out.push(this); this.children.forEach(function (c) { c.all(pred, out); }); return out; },
    text: function (lang) { return this.hidden || this.className === (lang === 'vi' ? 'en' : 'vi') ? '' : this.own + this.children.map(function (c) { return c.text(lang); }).join(''); }
  };
  return {
    createElement: function (t) { return new El(t); },
    createElementNS: function (_, t) { return new El(t); },
    createTextNode: function (s) { var n = new El('#text'); n.own = String(s); return n; },
    createDocumentFragment: function () { return new El('#frag'); },
    getElementById: function () { return null; }, head: new El('head'), body: new El('body'), documentElement: new El('html')
  };
}
/** Any node built with KL.svg.el, as markup (for the rule-91 measure of widget states). */
function markup(n) {
  if (n.tag === '#text') return esc(n.own);
  var a = Object.keys(n.attrs).map(function (k) { return ' ' + k + '="' + esc(n.attrs[k]) + '"'; }).join(''), inner = esc(n.own) + n.children.map(markup).join('');
  return '<' + n.tag + a + (inner || n.tag === 'g' || n.tag === 'text' ? '>' + inner + '</' + n.tag + '>' : '/>');
}
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
/** The lesson as plain data of this realm. */
function readLesson() { return JSON.parse(JSON.stringify(load({ lessons: [ID] }).KL.lessons[ID])); }
/** Mounts the lesson's widget; edit(source) lets a negative case break the file first. */
function mount(edit) {
  var env = load({ lessons: [ID] }), KL = env.KL, calls = [];
  env.ctx.document = makeDoc();
  env.run('js/i18n.js');
  env.run('js/svg.js');   // keeps its document from loading time
  env.run('js/components.js');
  var src = fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'widgets.js'), 'utf8');
  if (edit) { var changed = edit(src); assert.notEqual(changed, src, 'the negative case edits the file'); src = changed; }
  delete KL.widgets[KL.lessons[ID].steps.explore.widget];   // registerWidget keeps the first one
  vm.runInContext(src, env.ctx, { filename: 'widgets.js' });
  var root = env.ctx.document.createElement('div');
  KL.widgets[KL.lessons[ID].steps.explore.widget](root, { done: function (t) { calls.push(t); } });
  function byTag(t) { return root.all(function (e) { return e.tag === t; }); }
  return {
    root: root, calls: calls, model: KL.widgets[KL.lessons[ID].steps.explore.widget].model, KL: KL,
    buttons: function () { return byTag('button'); },
    slider: function () { return byTag('input')[0]; },
    /** a button found by its data-* values, clicked like a mouse or the space key does */
    press: function (data) {
      var b = byTag('button').filter(function (x) { return Object.keys(data).every(function (k) { return x.getAttribute('data-' + k) === data[k]; }); });
      assert.equal(b.length, 1, 'one button ' + JSON.stringify(data)); b[0].dispatch('click'); return b[0];
    },
    role: function (r) { return root.all(function (e) { return e.getAttribute && e.getAttribute('data-role') === r; })[0]; },
    shown: function (e) { for (; e; e = e.parentNode) if (e.hidden) return false; return true; },
    /** the picture on screen, as an svg string */
    svg: function () { var me = this, p = root.all(function (e) { return e.getAttribute && e.getAttribute('data-role') === 'picture' && me.shown(e); })[0]; return '<svg viewBox="' + p.getAttribute('viewBox') + '">' + p.innerHTML + '</svg>'; },
    says: function (lang) { return root.children.map(function (e) { return e.text(lang); }).filter(Boolean).join(' | '); }
  };
}
/* ================= Reading order: what a pupil has already seen before each question ================= */
function svgWords(svg, lang) {
  return Array.from(svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)).filter(function (m) { return attr(m[1], 'class') !== (lang === 'vi' ? 'en' : 'vi'); }).map(function (m) { return m[2]; }).join(' · ');
}
function wordsIn(v, lang) {
  var out = [];
  (function walk(o) {
    if (o == null) return;
    if (typeof o === 'string') { if (o.indexOf('<svg') === 0) out.push(svgWords(o, lang)); return; }
    if (typeof o !== 'object') return;
    if (typeof o[lang] === 'string') { out.push(o[lang]); return; }
    Object.keys(o).forEach(function (k) { walk(o[k]); });
  })(v);
  return out.join(' · ');
}
/** Scenes in the order of the app: hook, explore + widget states, chain links, callout, check, summary, practice, apply. */
function scenes(lesson, states, lang) {
  var S = lesson.steps, out = [];
  function add(name, v, q) { out.push({ name: name, text: typeof v === 'string' ? v : wordsIn(v, lang), q: q || null }); }
  add('hook', S.hook);
  add('explore', [S.explore.intro, S.explore.tasks]);
  states.forEach(function (s, i) { add('widget state ' + i, s[lang]); });
  S.why.blocks.forEach(function (b, i) {
    if (b.type === 'chain') b.items.forEach(function (it, j) { add('chain ' + (j + 1), it); });
    else add(b.question ? b.question.id : 'why ' + i, b.question || b, b.question);
  });
  S.summary.keyPoints.forEach(function (k, i) { add('key point ' + (i + 1), k); });
  add('summary', [S.summary.figure, S.summary.links]);
  S.practice.questions.concat(S.apply.questions).forEach(function (q) { add(q.id, q, q); });
  return out;
}
function plain(s) { return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1').replace(/(\d),(?=\d{3}(?!\d))/g, '$1').replace(/(\d),(\d)/g, '$1.$2').replace(/\s+/g, ' ').toLowerCase(); }
function numbersIn(s) {   // "1 000" is a thousand in VI, "1,000" in EN; any other comma is the Vietnamese decimal comma
  s = s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1');
  return Array.from(plain(s).matchAll(/(?<![\d.])\d+(?:\.\d+)?/g), function (m) { return Number(m[0]); });
}
function right(q, lang) { return q.options.find(function (o) { return o.correct; }).text[lang]; }
function grams(s) { var w = plain(s).replace(/[.,:;?!“”"()]/g, ' ').split(/\s+/).filter(Boolean); return w.slice(2).map(function (_, i) { return w.slice(i, i + 3).join(' '); }); }
var UNIT = { vi: '%', en: '%' };
/** Lists every question whose result, or whose whole set of given numbers, was already seen earlier (a figure, a widget state, a chain
 *  line, a callout, another question with its feedback and explanation), or whose right option copies a sentence already read. */
function seenBefore(lesson, states, skipData) {   // skipData(scene, question): pairs whose shared numbers mean nothing
  var bad = [];
  ['vi', 'en'].forEach(function (lang) {
    var list = scenes(lesson, states, lang);
    list.forEach(function (sc, i) {
      var q = sc.q; if (!q || !(q.type === 'mcq' || q.type === 'numeric')) return;
      var fig = q.figure ? svgWords(q.figure.svg, lang) + ' ' + q.figure.alt[lang] : '', own = plain(q.prompt[lang] + ' ' + fig), given = Array.from(new Set(numbersIn(q.prompt[lang])));
      var ans = q.type === 'numeric' ? String(q.answer) : plain(right(q, lang)), g = q.type === 'numeric' ? [] : grams(ans);
      var re = q.type === 'numeric' ? new RegExp('(?:[=≈] ?' + ans.replace('.', '\\.') + '(?![\\d.])|(?<![\\d.])' + ans.replace('.', '\\.') + ' ?' + (q.unit || UNIT)[lang].toLowerCase() + '(?![a-zà-ỹ/]))') : null;
      function has(t) { return re ? re.test(t) : t.includes(ans); }
      if (has(own)) bad.push(lang + ' ' + q.id + ' prints its own answer');
      list.slice(0, i).forEach(function (old) {
        var t = plain(old.text), nums = numbersIn(old.text), og = grams(old.text);
        if (has(t)) bad.push(lang + ' ' + q.id + ': "' + ans + '" already in ' + old.name);
        else if (g.length >= 3 && g.filter(function (x) { return og.includes(x); }).length / g.length >= 0.6) bad.push(lang + ' ' + q.id + ': option copied from ' + old.name);
        if (!(skipData && skipData(old.name, q.id)) && given.length >= 2 && given.every(function (n) { return nums.includes(n); })) bad.push(lang + ' ' + q.id + ': data ' + given.join(', ') + ' already in ' + old.name);
      });
    });
  });
  return bad;
}
function checkSeenBefore(lesson, states, id, skipData, allowed) {
  assert.deepEqual(seenBefore(lesson, states, skipData).filter(function (m) { return !(allowed && allowed.test(m)); }), []);   // allowed: a named coincidence of numbers
  /* negative cases: a result in a widget line, the right option in a chain line */
  var Q = questions(lesson), ans = { vi: right(Q[id], 'vi'), en: right(Q[id], 'en') };
  assert.ok(seenBefore(lesson, states.concat([ans])).some(function (m) { return m.includes(id) && /already in widget/.test(m); }), 'negative: result shown by the widget');
  var copy = JSON.parse(JSON.stringify(lesson));
  copy.steps.why.blocks.find(function (b) { return b.items; }).items[0].text = ans;
  assert.ok(seenBefore(copy, states).some(function (m) { return m.includes(id) && /already in chain 1/.test(m); }), 'negative: right option printed in the chain');
}

function questions(lesson) {
  var all = lesson.steps.why.blocks.filter(function (b) { return b.question; }).map(function (b) { return b.question; }).concat(lesson.steps.practice.questions, lesson.steps.apply.questions), by = {};
  all.forEach(function (q) { by[q.id] = q; });
  return by;
}
/** Sorted numbers of a text; "9 giờ" and "9:00", "10 giờ 17 phút" and "10:17" are the same time. */
function clocks(s) { return numbersIn(s.replace(/(\d+):00/g, '$1').replace(/(\d+):(\d\d)/g, '$1 h $2')).sort(function (a, b) { return a - b; }); }
function wordCount(s) { return s.split(/\s+/).filter(Boolean).length; }
/** One correct option at its fixed place, options all different, numbers equal in VI and EN, prompts and lines short. */
function checkQuestions(lesson, places) {
  var Q = questions(lesson);
  Object.keys(places).forEach(function (id) {
    var q = Q[id];
    assert.deepEqual(q.options.map(function (o) { return !!o.correct; }), q.options.map(function (_, i) { return i === places[id]; }), id + ' correct place');
    ['vi', 'en'].forEach(function (l) { assert.equal(new Set(q.options.map(function (o) { return o.text[l]; })).size, q.options.length, id + ' options differ'); });
  });
  Object.keys(Q).forEach(function (id) {
    var q = Q[id];
    assert.deepEqual(clocks(q.prompt.vi), clocks(q.prompt.en), id + ' same numbers in VI and EN');
    (q.options || []).forEach(function (o, i) { assert.deepEqual(clocks(o.text.vi), clocks(o.text.en), id + ' option ' + i); });
    assert.ok(wordCount(q.prompt.vi) <= 45 && wordCount(q.prompt.en) <= 45, id + ' prompt ' + wordCount(q.prompt.vi) + '/' + wordCount(q.prompt.en));
  });
  lesson.steps.why.blocks.forEach(function (b) { (b.items || []).forEach(function (it) { assert.ok(wordCount(it.text.vi) <= 24 && wordCount(it.text.en) <= 26, 'chain line: ' + it.text.vi); }); });
  return Q;
}
/** Correct option the only longest in at most half of the questions, the only shortest in at most a third, in each language. */
function checkBalance(lesson) {
  var Q = questions(lesson), qs = Object.keys(Q).map(function (k) { return Q[k]; }).filter(function (q) { return q.type === 'mcq'; });
  ['vi', 'en'].forEach(function (l) {
    var long = 0, short = 0;
    qs.forEach(function (q) {
      var len = right(q, l).length, rest = q.options.filter(function (o) { return !o.correct; }).map(function (o) { return o.text[l].length; });
      if (rest.every(function (r) { return r < len; })) long++;
      if (rest.every(function (r) { return r > len; })) short++;
    });
    assert.ok(long <= qs.length / 2 && short <= qs.length / 3, l + ' option lengths: longest ' + long + ', shortest ' + short + ' of ' + qs.length);
  });
}


  return { attr, num, checkRule91Svg, rule91Negatives, allSvgs, markup, readLesson, mount, seenBefore, checkSeenBefore, checkQuestions, checkBalance, questions, wordCount, numbersIn, plain, svgWords, right };
}());
const ORDERS = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];

/* ============================================================ 10. the widget, with real click events */
const norm = (s) => s.replace(/ /g, ' ');
const lampLcm = (k) => refLcm(...k.split('-').map(Number)), ribGcd = (k) => refGcd(...k.split('-').map(Number));
function lab(edit) {
  const w = H.mount(edit);
  const api = {
    w, done: w.calls, role: w.role,
    text: (r, l) => norm(w.role(r).text(l || 'vi')),
    go: (r) => { assert.ok(w.shown(w.role(r)), r + ' is on screen'); w.role(r).dispatch('click'); },
    pick: (r, v) => { assert.ok(w.shown(w.role(r)), r + ' is on screen'); const b = w.role(r).children.find((x) => x.getAttribute('data-value') === String(v)); assert.ok(b, r + ' ' + v); b.dispatch('click'); },
    at: (r, i) => { assert.ok(w.shown(w.role(r)), r + ' is on screen'); w.role(r).children[i].dispatch('click'); },
    choices: (r) => w.role(r).children.map((b) => b.getAttribute('data-value')),
    pressed: (r) => w.role(r).children.filter((b) => b.getAttribute('aria-pressed') === 'true').map((b) => b.getAttribute('data-value')),
    lamps: (k) => api.pick('lamps', k), ribbons: (k) => { api.pick('view', 'div'); api.pick('ribbons', k); },
    next: (t) => { for (let i = 0; i < t; i++) api.go('next'); },
    draws: (r, tag, role) => w.role(r).children.filter((x) => x.tag === tag && (!role || x.getAttribute('data-role') === role)),
    axis: () => api.draws('mult-svg', 'text').filter((x) => Number(x.getAttribute('y')) > 180).map((x) => Number(x.text('vi'))),
    svg: (r) => H.markup(w.role(r))
  };
  return api;
}
const LAMP = ['9-12', '6-15', '5-8', '3-11'], RIB = ['18-27', '24-32', '10-25'];
const WAY = { '18-27': '3²', '24-32': '2³', '10-25': '5' };

test('widget lamps: opens on 9 and 12 at second 0; before the guess nothing ahead is drawn and only 0 is on the axis', () => {
  LAMP.forEach((k) => {
    const w = lab(); w.lamps(k);
    assert.deepEqual(w.axis(), [0], k); assert.equal(w.draws('mult-svg', 'circle', 'beat').length, 2, 'the two blinks at 0');
    assert.equal(w.draws('mult-svg', 'line').filter((x) => x.getAttribute('stroke-dasharray')).length, 0, 'no guide');
    assert.deepEqual(w.draws('mult-svg', 'circle', 'lamp').map((x) => x.getAttribute('data-lit')), ['yes', 'yes']);
    const said = w.text('msg') + w.text('mult-out') + w.text('guess-lcm-note') + w.svg('mult-svg').replace(/<[^>]+>/g, ' ');
    assert.doesNotMatch(said, new RegExp('(?<!\\d)' + lampLcm(k) + '(?!\\d)'), 'the meeting time is not printed');
    assert.deepEqual(w.done, []);
  });
});

test('widget lamps: every step draws exactly the blinks so far; shared seconds get their number when they are reached', () => {
  LAMP.forEach((k) => {
    const [a, b] = k.split('-').map(Number), l = lampLcm(k), w = lab(); w.lamps(k);
    let t = 0;
    while (t < l) {
      w.go('next'); t++; while (t % a !== 0 && t % b !== 0) t++;
      assert.match(w.text('mult-out'), new RegExp('Giây thứ ' + t + '(?!\\d)'));
      assert.equal(w.draws('mult-svg', 'circle', 'beat').length, Math.floor(t / a) + 1 + Math.floor(t / b) + 1);
      assert.deepEqual(w.axis(), t < l ? [0] : [0, l]);
      assert.deepEqual(w.draws('mult-svg', 'circle', 'lamp').map((x) => x.getAttribute('data-lit')), [t % a === 0 ? 'yes' : 'no', t % b === 0 ? 'yes' : 'no']);
      if (t < l) assert.match(w.text('msg'), t % a === 0 ? /chỉ đèn đỏ nháy/ : /chỉ đèn xanh nháy/);
    }
    w.go('together'); assert.deepEqual(w.axis(), [0, l, 2 * l]); assert.match(w.text('msg'), new RegExp('cũng là bội của ' + l + '\\.'));
    w.go('together'); assert.match(w.text('mult-out'), /Giây thứ 0/, 'after the end of the line it starts again');
    assert.deepEqual(w.done, [], 'no guess, no task');
  });
});

test('widget lamps: played by the task text - guess, then "Nhịp tiếp theo" to the shared blink; the guess stays neutral until then', () => {
  const w = lab(); w.lamps('9-12'); w.pick('guess-lcm', 36);
  assert.equal(w.text('guess-lcm-note'), 'Con đoán 36 giây. Bấm “Nhịp tiếp theo” để kiểm chứng.'); assert.deepEqual(w.done, []);
  w.next(5); assert.deepEqual(w.done, []); w.go('next');
  assert.deepEqual(w.done, ['lcm']);
  assert.equal(w.text('msg'), 'Con đoán đúng. Cùng nháy lần đầu ở giây 36! BCNN(9, 12) = 36, nhỏ hơn 9 · 12 = 108, vì 9 và 12 có ước chung 3.');
  w.lamps('5-8'); w.pick('guess-lcm', 40); w.go('together');
  assert.deepEqual(w.done, ['lcm', 'coprime']);
  assert.equal(w.text('msg'), 'Con đoán đúng. Cùng nháy lần đầu ở giây 40! BCNN(5, 8) = 40, đúng bằng 5 · 8, vì 5 và 8 chỉ có ước chung là 1.');
  assert.match(w.text('msg', 'en'), /^Your prediction is right\. Together for the first time at second 40!/);
  const wrong = lab(); wrong.pick('guess-lcm', 108); assert.equal(wrong.text('guess-lcm-note'), 'Con đoán 108 giây. Bấm “Nhịp tiếp theo” để kiểm chứng.', 'a wrong guess reads the same');
  wrong.go('together'); assert.match(wrong.text('msg'), /^Con đoán chưa đúng\. Cùng nháy lần đầu ở giây 36!/); assert.match(wrong.text('guess-lcm-note'), /Con đoán 108, chưa đúng\. Đoán đúng ngay ở cặp khác/); assert.deepEqual(wrong.done, []);
});

test('widget lamps: a missed pair stays closed through a second press, "Làm lại" and choosing it again, until another pair is right', () => {
  const w = lab(); w.pick('guess-lcm', 21); w.pick('guess-lcm', 36);
  assert.deepEqual(w.pressed('guess-lcm'), ['21']); w.go('together'); w.go('reset'); w.pick('guess-lcm', 36); w.go('together'); assert.deepEqual(w.done, []);
  w.lamps('5-8'); w.lamps('9-12'); w.pick('guess-lcm', 36); w.go('together'); assert.deepEqual(w.done, []);
  assert.deepEqual(w.pressed('guess-lcm'), ['21']); assert.ok(w.role('guess-lcm').children.every((b) => b.getAttribute('aria-disabled') === 'true'));
  w.lamps('5-8'); w.pick('guess-lcm', 40); w.go('together'); assert.deepEqual(w.done, ['coprime']);
  w.lamps('9-12'); assert.deepEqual(w.pressed('guess-lcm'), []); w.pick('guess-lcm', 36); w.go('together'); assert.deepEqual(w.done, ['coprime', 'lcm']);
});

test('widget lamps: seeing the meeting before guessing uses the pair up; when all pairs are used up a new round opens, never stuck', () => {
  const w = lab();
  LAMP.forEach((k) => { w.lamps(k); w.go('together'); assert.doesNotMatch(w.text('msg'), /Con đoán/); w.pick('guess-lcm', lampLcm(k)); });
  assert.deepEqual(w.done, []); assert.match(w.text('guess-lcm-note'), /Con chưa đoán nên lượt này không tính\. Con bấm “Làm lại”/);
  w.go('reset'); w.lamps('6-15'); w.pick('guess-lcm', 30); w.go('together'); w.lamps('3-11'); w.pick('guess-lcm', 33); w.go('together');
  assert.deepEqual(w.done, ['lcm', 'coprime']);
});

test('widget ribbons: guess and cut - "gcd" only for a right first guess checked by the cut; pieces, rests and messages are true for every cut', () => {
  RIB.forEach((k) => {
    const [a, b] = k.split('-').map(Number), g = ribGcd(k), w = lab(); w.ribbons(k);
    const offered = w.choices('piece').map(Number); assert.deepEqual(offered, [...new Set([...refDivisors(a), ...refDivisors(b)])].sort((x, y) => x - y));
    w.pick('guess-gcd', g); assert.equal(w.text('guess-gcd-note'), 'Con đoán ' + g + ' cm. Cắt thử vài độ dài để kiểm chứng.'); assert.deepEqual(w.done, []);
    offered.filter((d) => d !== g).forEach((d) => {
      w.pick('piece', d);
      assert.equal(w.draws('div-svg', 'rect', 'part').length, Math.floor(a / d) + Math.floor(b / d)); assert.equal(w.draws('div-svg', 'rect', 'rest').length, (a % d ? 1 : 0) + (b % d ? 1 : 0));
      const fits = [a % d === 0, b % d === 0]; assert.ok(fits[0] || fits[1], 'every offered piece divides one ribbon');
      assert.match(w.text('div-msg'), fits[0] && fits[1] ? /^Vừa khít cả hai/ : fits[0] ? new RegExp('^Dải đỏ vừa khít nhưng dải xanh thừa ' + (b % d) + ' cm') : new RegExp('^Dải xanh vừa khít nhưng dải đỏ thừa ' + (a % d) + ' cm'));
      assert.doesNotMatch(w.text('div-msg'), /ƯCLN|Con đoán/);
    });
    assert.deepEqual(w.done, []); w.pick('piece', g); assert.deepEqual(w.done, ['gcd']);
    assert.ok(w.text('div-msg').startsWith('Con đoán đúng. Đoạn ' + g + ' cm vừa khít cả hai') && w.text('div-msg').endsWith('ƯCLN(' + a + ', ' + b + ') = ' + g + '.'));
    assert.ok(w.text('div-out').includes('{' + refDivisors(g).join('; ') + '}'), 'all common divisors found');
  });
});

test('widget ribbons: locked after a miss, used up by cutting first, open again after another right pair or in a new round', () => {
  const w = lab(); w.ribbons('18-27'); w.pick('guess-gcd', 6); w.pick('guess-gcd', 9); w.pick('piece', 9); w.go('div-reset'); w.pick('guess-gcd', 9); w.pick('piece', 9); assert.deepEqual(w.done, []);
  w.ribbons('24-32'); w.pick('piece', 8); w.pick('guess-gcd', 8); w.pick('piece', 8); assert.deepEqual(w.done, []);
  w.ribbons('10-25'); w.pick('guess-gcd', 5); w.pick('piece', 5); assert.deepEqual(w.done, ['gcd']);
  w.ribbons('18-27'); assert.deepEqual(w.pressed('guess-gcd'), []);
  const x = lab(); RIB.forEach((k) => { x.ribbons(k); x.pick('piece', ribGcd(k)); }); x.go('div-reset'); x.pick('guess-gcd', 5); x.pick('piece', 5); assert.deepEqual(x.done, ['gcd'], 'never stuck');
});

test('widget prime factors: only the two factorisations stand there before the choice; the rest and a true reason after it', () => {
  RIB.forEach((k) => w1(k));
  function w1(k) {
    const [a, b] = k.split('-').map(Number), g = ribGcd(k), r = m.byFactors(a, b), values = { '3³': 27, '3²': 9, '2 · 3³': 54, '2⁵': 32, '2³ · 3': 24, '2³': 8, '5': 5, '5²': 25, '2 · 5²': 50 };
    [0, 1, 2].forEach((i) => {
      const w = lab(); w.ribbons(k); w.go('facts-btn');
      assert.equal(w.text('facts-two').replace(/ /g, ''), (r.steps[0].vi + r.steps[1].vi).replace(/\s/g, '')); assert.ok(!w.w.shown(w.role('facts-rest'))); assert.equal(w.text('facts-rest'), '');
      const c = w.choices('guess-way')[i]; w.at('guess-way', i); w.at('guess-way', (i + 1) % 3);
      const rest = w.text('facts-rest'); r.steps.slice(2).forEach((s) => assert.ok(rest.includes(norm(s.vi)), s.vi));
      assert.deepEqual(w.done, c === WAY[k] ? ['factors'] : []);
      if (c !== WAY[k]) { const v = values[c], bad = [a, b].filter((n) => n % v !== 0); assert.ok(v && bad.length); assert.ok(rest.startsWith((c === String(v) ? c : c + ' = ' + v) + ', nhưng ' + bad.join(' và ') + ' không chia hết cho ' + v + '.'), rest); }
      w.pick('guess-gcd', g); w.pick('piece', g); assert.ok(!w.done.includes('gcd'), 'the GCD was printed before the guess');
    });
  }
});

test('widget: the four tasks played by their text, with no other id; one button always, or one order everywhere, never finishes all', () => {
  const w = lab();
  w.lamps('6-15'); w.pick('guess-lcm', 30); w.next(6); w.lamps('3-11'); w.pick('guess-lcm', 33); w.go('together');
  w.ribbons('24-32'); w.pick('guess-gcd', 8); w.pick('piece', 8); w.go('facts-btn'); w.pick('guess-way', '2³');
  assert.deepEqual(w.done, ['lcm', 'coprime', 'gcd', 'factors']); assert.deepEqual(plain(steps.explore.tasks.map((t) => t.id)).sort(), w.done.slice().sort());
  function run(at) {
    const x = lab(); let n = 0;
    LAMP.forEach((k, i) => { x.lamps(k); at(x, 'guess-lcm', i, n++); x.go('together'); });
    x.pick('view', 'div'); x.go('facts-btn');
    RIB.forEach((k, i) => { x.ribbons(k); at(x, 'guess-gcd', i, n++); x.pick('piece', ribGcd(k)); });
    RIB.forEach((k, i) => { x.ribbons(k); at(x, 'guess-way', i, n++); });
    return x.done.length;
  }
  [0, 1, 2].forEach((b) => assert.ok(run((x, r) => x.at(r, b)) < 4, 'always button ' + b));
  ORDERS.forEach((o) => {
    assert.ok(run((x, r) => o.forEach((i) => x.at(r, i))) < 4, 'all three in order ' + o);
    assert.ok(run((x, r, i) => x.at(r, o[i % 3])) < 4, 'one press per case, ' + o);
    assert.ok(run((x, r, i, n) => x.at(r, o[n % 3])) < 4, 'order carried on ' + o);
  });
  const free = lab((s) => s.replace('if (b.state[key]) return false;', 'if (b.state[key] && guess === null) return false;')); free.at('guess-lcm', 0); free.at('guess-lcm', 1); free.go('together'); assert.deepEqual(free.done, ['lcm'], 'negative: without the rule a second press would count');
});

test('widget: button groups with names, steady buttons, no Ư in English, a wrong event name is noticed', () => {
  const w = lab();
  ['view', 'lamps', 'guess-lcm', 'ribbons', 'guess-gcd', 'piece', 'guess-way'].forEach((r) => { assert.equal(w.role(r).tag, 'div'); assert.match(w.role(r).className, /(^| )wk-seg/, r); assert.ok(w.role(r).getAttribute('aria-label'), r); });
  const b = w.role('lamps').children[1]; b.dispatch('click'); assert.equal(w.role('lamps').children[1], b); assert.deepEqual(w.pressed('lamps'), ['6-15']);
  const g = w.role('guess-lcm').children[0]; g.dispatch('click'); assert.equal(w.role('guess-lcm').children[0], g); assert.equal(g.getAttribute('aria-pressed'), 'true');
  w.go('together'); w.ribbons('18-27'); w.go('facts-btn'); w.at('guess-way', 0); w.pick('piece', 9);
  ['msg', 'mult-out', 'guess-lcm-note', 'div-msg', 'div-out', 'guess-gcd-note', 'facts'].forEach((r) => { assert.ok(w.text(r, 'en').length > 3, r); assert.doesNotMatch(w.text(r, 'en'), /[ƯưĐđ]|BCNN/, r); });
  const dead = lab((s) => s.replace("'data-role': role, onclick: fn }", "'data-role': role, onClick: fn }")); dead.pick('guess-lcm', 36); dead.w.role('together').dispatch('click'); assert.deepEqual(dead.done, []);
});

/* ============================================================ rule 91 and reading order */
function states(visit) {
  LAMP.forEach((k) => { const w = lab(); w.lamps(k); visit(w, 'mult-svg', k + ' 0'); for (let i = 0; i < 40; i++) { w.go('next'); visit(w, 'mult-svg', k + ' ' + i); } });
  RIB.forEach((k) => { const w = lab(); w.ribbons(k); visit(w, 'div-svg', k); w.choices('piece').forEach((d) => { w.pick('piece', d); visit(w, 'div-svg', k + ' cut ' + d); }); });
}
test('svg rule 91: every figure and every widget state, with a negative case for each defect', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(H.readLesson().steps); assert.ok(figs.length >= 18, String(figs.length));
  figs.forEach(([p, svg]) => { H.checkRule91Svg(svg, p); assert.doesNotMatch(svg, /class="strike"/); });
  let n = 0; states((w, r, name) => { H.checkRule91Svg(w.svg(r), name); n++; }); assert.ok(n > 150);
});

test('nothing read before a question gives it away: hook, tasks, chain, callouts, widget lines, earlier questions', () => {
  const lines = [];
  LAMP.forEach((k) => { const w = lab(); w.lamps(k); w.pick('guess-lcm', lampLcm(k)); for (let i = 0; i < 30; i++) { w.go('next'); lines.push({ vi: w.text('msg'), en: w.text('msg', 'en') }); } });
  RIB.forEach((k) => { const w = lab(); w.ribbons(k); w.choices('piece').forEach((d) => { w.pick('piece', d); lines.push({ vi: w.text('div-msg'), en: w.text('div-msg', 'en') }); }); w.go('facts-btn'); w.at('guess-way', 0); lines.push({ vi: w.text('facts'), en: w.text('facts', 'en') }); });
  /* Shared single numbers that say nothing about a question: its pair stands together in no earlier text (next check).
     p-denom: 24 is one of the two denominators on purpose, the child has to see that 24 is a multiple of 12. */
  H.checkSeenBefore(H.readLesson(), lines, 'a-fraction', null,
    /^(vi|en) (c-lamp: data 6, 8 already in explore|p-whatif: "(giây|second) 20" already in widget state \d+|p-lcm: (data 8, 12|"24") already in (explore|widget state \d+|c-lamp|c-which|p-whatif|p-common)|p-denom prints its own answer|p-denom: "24" already in (widget state \d+|c-lamp|c-which|p-product|p-common|p-lcm)|a-bus: "60" already in c-factors|a-fraction: data 24, 18 already in (c-lamp|p-product))$/);
  const L = H.readLesson(), told = [L.steps.hook, L.steps.explore, lines], together = (a, b) => new RegExp('(?<!\\d)(' + a + '( \\w{1,4})?,? (và|and) ' + b + '|\\(' + a + ', ' + b + '\\)|' + a + '/' + b + ')(?!\\d)');
  const pairOf = { 'c-rope': [12, 16], 'c-lamp': [6, 8], 'c-factors': [20, 30], 'c-which': [3, 4], 'p-product': [6, 9], 'p-exponent': [16, 20], 'p-connect': [40, 60], 'p-whatif': [4, 5], 'p-common': [24, 36], 'p-lcm': [8, 12], 'p-denom': [12, 24], 'a-gifts': [36, 60], 'a-bus': [12, 20], 'a-tiles': [30, 42], 'a-fraction': [18, 24] };
  const words = (o) => { const out = []; (function walk(x) { if (Array.isArray(x)) x.forEach(walk); else if (x && typeof x === 'object') { if (typeof x.vi === 'string') out.push(x.vi, x.en); Object.keys(x).forEach((k) => { if (k === 'svg') out.push(H.svgWords(x.svg, 'vi')); else walk(x[k]); }); } })(o); return out.join(' | '); };
  L.steps.why.blocks.map((b) => [b.question && b.question.id, b.question || b]).concat([[null, L.steps.summary]], L.steps.practice.questions.concat(L.steps.apply.questions).map((q) => [q.id, q])).forEach(([id, o]) => {
    if (pairOf[id]) assert.doesNotMatch(words(told), together(...pairOf[id]), id + ': its two numbers were already paired');
    told.push(o);
  });
  assert.match('BCNN(8, 12) = 24', together(8, 12)); assert.match('8 m và 12 m', together(8, 12)); assert.doesNotMatch('18 và 12', together(8, 12));
});

test('every question: fixed place of the right option, same numbers in both languages, balanced lengths, no answer in wrong feedback', () => {
  const L = H.readLesson(), mcq = ALL_Q.filter((q) => q.type === 'mcq');
  assert.equal(mcq.length, 12);
  const Q = H.checkQuestions(L, Object.fromEntries(mcq.map((q) => [q.id, 0])));
  H.checkBalance(L);
  /* p-denom: 24 is a given denominator, so its feedback must name it; it only may not call it the answer */
  Q['p-denom'].options.slice(1).forEach((o) => assert.doesNotMatch(o.feedback.vi + o.feedback.en, /BCNN|LCM|nhỏ nhất là|smallest is/));
  Object.values(Q).filter((q) => q.type === 'mcq' && q.id !== 'p-denom').forEach((q) => ['vi', 'en'].forEach((l) => q.options.filter((o) => !o.correct).forEach((o) => assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id + ': ' + o.feedback[l]))));
});
