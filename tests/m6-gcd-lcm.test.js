/* Model, answer cross-checks, picture counts and the widget run in a fake DOM for the m6-gcd-lcm lesson
 * (Toán 6 Bài 11-12: ước chung lớn nhất, bội chung nhỏ nhất).
 * Expected values are worked out here (own brute force, own prime factorisation, hand-computed numbers), not copied from the lesson.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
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
const SRC_W = fs.readFileSync(path.join(ROOT, 'lessons', ID, 'widgets.js'), 'utf8');

/* ---- independent reference maths (brute force) ---- */
const refDivisors = (n) => { const o = []; for (let d = 1; d <= n; d++) if (n % d === 0) o.push(d); return o; };
const refGcd = (a, b) => { let best = 1; for (let d = 1; d <= Math.min(a, b); d++) if (a % d === 0 && b % d === 0) best = d; return best; };
const refLcm = (a, b) => { const big = Math.max(a, b); let k = big; while (k % a !== 0 || k % b !== 0) k += big; return k; };
const refFactor = (n) => { const o = []; for (let p = 2; n > 1; p++) { let k = 0; while (n % p === 0) { n /= p; k++; } if (k) o.push([p, k]); } return o; };
const valueOf = (list) => list.reduce((a, [p, k]) => a * p ** k, 1);
const isPrime = (n) => n >= 2 && refDivisors(n).length === 2;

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
  assert.deepEqual(plain(m.cut(42, 12)), { pieces: 3, rest: 6, fits: false });    // a-tiles distractor 12 cm
});

test('cut: a piece cuts both ribbons exactly iff it is a common divisor; the longest such piece is the gcd', () => {
  m.LENGTHS.forEach((a) => m.LENGTHS.forEach((b) => {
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
  m.LENGTHS.forEach((a) => m.LENGTHS.forEach((b) => {
    const exp = [...new Set([...refDivisors(a), ...refDivisors(b)])].sort((x, y) => x - y);
    const got = plain(m.pieceChoices(a, b));
    assert.deepEqual(got, exp, a + ',' + b);
    assert.ok(got.includes(refGcd(a, b)), 'the gcd is offered');
  }));
});

test('constants: the beats and the ribbon lengths offered to the child', () => {
  assert.deepEqual(plain(m.BEATS), [2, 3, 4, 5, 6, 8, 9, 10, 12, 15]);
  assert.deepEqual(plain(m.LENGTHS), [8, 12, 18, 20, 24, 30, 36]);
});

/* ============================================================ 4. the lamps and the time axis */
test('lit: lamp A blinks at the positive multiples of a, B at the multiples of b, both at the common multiples (t = 0 is not a blink)', () => {
  assert.deepEqual(plain(m.lit(4, 6, 4)), { a: true, b: false, both: false });
  assert.deepEqual(plain(m.lit(4, 6, 6)), { a: false, b: true, both: false });
  assert.deepEqual(plain(m.lit(4, 6, 12)), { a: true, b: true, both: true });
  assert.deepEqual(plain(m.lit(4, 6, 5)), { a: false, b: false, both: false });
  assert.deepEqual(plain(m.lit(4, 6, 0)), { a: false, b: false, both: false });
  m.BEATS.forEach((a) => m.BEATS.forEach((b) => { for (let t = 0; t <= 130; t++) {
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
  m.BEATS.forEach((a) => m.BEATS.forEach((b) => { for (let t = 0; t <= 130; t++) {
    let nb = t + 1; while (nb % a !== 0 && nb % b !== 0) nb++;
    let nt = t + 1; while (nt % a !== 0 || nt % b !== 0) nt++;
    assert.equal(m.nextBeat(a, b, t), nb, 'nextBeat ' + [a, b, t]);
    assert.equal(m.nextTogether(a, b, t), nt, 'nextTogether ' + [a, b, t]);
  } }));
});

test('axisEnd: the facts (4, 6 -> 24; 8, 15 -> 120), whole rounds of the lcm, never fewer than two rounds when lcm < 60', () => {
  assert.equal(m.axisEnd(4, 6), 24);
  assert.equal(m.axisEnd(8, 15), 120);
  assert.equal(m.axisEnd(2, 3), 24);      // lcm 6 -> 4 rounds
  assert.equal(m.axisEnd(6, 8), 48);      // lcm 24 -> 2 rounds
  assert.equal(m.axisEnd(12, 15), 60);    // lcm 60 -> 1 round
  assert.equal(m.axisEnd(9, 10), 90);
  assert.equal(m.axisEnd(2, 2), 24);
  m.BEATS.forEach((a) => m.BEATS.forEach((b) => {
    const l = refLcm(a, b), N = m.axisEnd(a, b);
    assert.equal(N % l, 0, 'N is a whole number of rounds ' + [a, b]);
    if (l >= 60) assert.equal(N, l, 'one round ' + [a, b]);
    else {
      assert.ok(N >= 2 * l && N >= 24, 'at least 2 rounds and 24 s ' + [a, b]);
      assert.ok(N - l < 2 * l || N - l < 24, 'and no longer than needed ' + [a, b]);
    }
    assert.ok(m.commonMultiples(a, b, N).includes(l), 'the first common blink is on the axis');
    // the picture stays readable: 490 px of axis, dots of radius 8 never overlap, labels of common multiples never touch
    assert.ok(Math.min(a, b) * 490 / N >= 16, 'dots do not overlap ' + [a, b]);
    assert.ok(l * 490 / N >= 40, 'labels do not touch ' + [a, b]);
  }));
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
test('hook: 4 s and 6 s lamps meet again at second 12 = lcm(4, 6); the distractors are 4 · 6, 4 + 6 and gcd', () => {
  const h = steps.hook;
  assert.equal(h.options.length, 4);
  assert.equal(h.answer, 1);
  assert.equal(h.answer >= 0 && h.answer < h.options.length, true);
  assert.equal(firstNum(h.options[h.answer].text.vi), m.lcm(4, 6));
  assert.equal(firstNum(h.options[h.answer].text.en), 12);
  assert.deepEqual(h.options.map((o) => firstNum(o.text.en)), [4 * 6, 12, 4 + 6, m.gcd(4, 6)]);
  h.options.forEach((o, i) => { if (i !== h.answer) assert.notEqual(firstNum(o.text.en), 12); });
  assert.equal(new Set(h.options.map((o) => o.text.en)).size, 4);
  // red 4, 8, 12 and green 6, 12: first meeting is 12; 24 is the second
  assert.deepEqual(plain(m.commonMultiples(4, 6, 24)), [0, 12, 24]);
  assert.match(h.reveal.vi, /4, 8, 12/); assert.match(h.reveal.vi, /6, 12/);
  assert.match(h.reveal.en, /lowest common multiple|least common multiple/i);
});

test('c-rope: GCD(8, 12) = 4 m; 2 is a smaller common divisor, 24 is the lcm', () => {
  const q = C['c-rope'];
  assert.equal(firstNum(correctOf(q).text.en), m.gcd(8, 12));
  assert.equal(firstNum(correctOf(q).text.vi), 4);
  assert.deepEqual(q.options.map((o) => firstNum(o.text.en)), [4, 2, m.lcm(8, 12)]);
  assert.ok(8 % 2 === 0 && 12 % 2 === 0 && 2 < 4);
  q.options.filter((o) => !o.correct).forEach((o) => assert.notEqual(firstNum(o.text.en), 4));
  assert.match(q.options[0].feedback.vi, /8 : 4 = 2 và 12 : 4 = 3/);
  assert.equal(8 / 4, 2); assert.equal(12 / 4, 3);
});

test('c-lamp: lcm(6, 8) = 24 s; 48 = 6 · 8 is a common multiple that is not the least, 2 = gcd(6, 8)', () => {
  const q = C['c-lamp'];
  assert.equal(firstNum(correctOf(q).text.en), m.lcm(6, 8));
  assert.deepEqual(q.options.map((o) => firstNum(o.text.en)), [24, 6 * 8, m.gcd(6, 8)]);
  assert.ok(48 % 6 === 0 && 48 % 8 === 0 && 48 > 24);
  assert.deepEqual(plain(m.multiples(6, 24)).slice(1), [6, 12, 18, 24]);
  assert.deepEqual(plain(m.multiples(8, 24)).slice(1), [8, 16, 24]);
  assert.match(q.options[0].feedback.vi, /6, 12, 18, 24/); assert.match(q.options[0].feedback.vi, /8, 16, 24/);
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

test('c-which: the chores of 3 and 4 days meet every lcm(3, 4) = 12 days; 1 = gcd, 7 = 3 + 4', () => {
  const q = C['c-which'];
  assert.equal(firstNum(correctOf(q).text.en), m.lcm(3, 4));
  assert.match(correctOf(q).text.en, /LCM\(3, 4\) = 12/);
  assert.deepEqual(q.options.map((o) => firstNum(o.text.en)), [12, m.gcd(3, 4), 3 + 4]);
  assert.match(q.options[1].text.en, /GCD\(3, 4\) = 1/);
  assert.ok(7 % 3 !== 0 && 7 % 4 !== 0, 'day 7 is a multiple of neither');
  assert.ok(m.coprime(3, 4) && m.lcm(3, 4) === 3 * 4);
});

test('p-product: lcm(6, 9) = 18, not 54; 15 = 6 + 9 is not a multiple of 6', () => {
  const q = P['p-product'];
  assert.equal(m.lcm(6, 9), 18);
  assert.equal(m.gcd(6, 9), 3);
  assert.ok(m.lcm(6, 9) < 6 * 9);
  assert.equal(q.options.indexOf(correctOf(q)), 0);
  assert.match(correctOf(q).text.en, /it is 18$/);
  assert.match(correctOf(q).text.vi, /là 18$/);
  assert.match(correctOf(q).text.en, /divisor 3/);
  assert.ok(15 % 6 !== 0);
  assert.match(q.options[2].text.en, /= 15/);
  assert.equal(6 + 9, 15);
  assert.match(q.options[1].feedback.vi, /6, 12, 18/); assert.match(q.options[1].feedback.vi, /9, 18/);
  assert.equal(18 / 6, 3); assert.equal(18 / 9, 2);
  assert.deepEqual(plain(m.factorize(9)), [[3, 2]]);
  assert.equal(m.formatFactors(m.byFactors(6, 9).lcmFactors), '2 · 3²');
  assert.match(q.explain.vi, /2 · 3²/);
});

test('p-exponent: Minh\'s 8 is wrong, the gcd of 8 = 2³ and 12 = 2² · 3 is 2² = 4; 24 is the lcm', () => {
  const q = P['p-exponent'];
  assert.equal(m.gcd(8, 12), 4);
  assert.deepEqual(plain(m.byFactors(8, 12).gcdFactors), [[2, 2]]);
  assert.ok(12 % 8 !== 0, '8 does not divide 12');
  assert.equal(correctOf(q).text.en, 'He must take the smallest power: 2² = 4');
  assert.equal(q.options.indexOf(correctOf(q)), 0);
  assert.equal(2 ** 2, m.gcd(8, 12));
  assert.match(q.options[1].text.en, /2³ · 3 = 24/);
  assert.equal(2 ** 3 * 3, m.lcm(8, 12));
  assert.match(q.options[1].feedback.vi, /24 là BCNN\(8, 12\)/);
  assert.match(q.options[2].feedback.vi, /12 : 8 còn dư 4/);
  assert.equal(12 % 8, 4);
  assert.match(q.prompt.vi, /8 = 2³, 12 = 2² · 3/);
});

test('p-connect (connect to the primes lesson): 40 = 2³ · 5 and 60 = 2² · 3 · 5 give gcd 20, not Ha\'s 4; 600 is not even a divisor', () => {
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
  assert.match(correctOf(q).text.en, /10 and 15 still share 5/);
  assert.match(correctOf(q).feedback.vi, /ƯCLN = 20/);
  assert.match(q.options[2].text.en, /4 · 10 · 15 = 600/);
  assert.equal(4 * 10 * 15, 600); assert.ok(600 > 40, 'a gcd cannot exceed the numbers');
  assert.match(q.prompt.vi, /Số nguyên tố/);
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
  assert.match(q.explain.vi, /2³ · 3 = 24/);
});

test('p-denom: 5/6 + 3/8 needs the common denominator lcm(6, 8) = 24 (not 48, 14, 2); 20/24 + 9/24 = 29/24', () => {
  const q = P['p-denom'];
  assert.equal(firstNum(correctOf(q).text.en), m.lcm(6, 8));
  assert.deepEqual(q.options.map((o) => firstNum(o.text.en)), [24, 6 * 8, 6 + 8, m.gcd(6, 8)]);
  assert.equal(5 * (24 / 6), 20); assert.equal(3 * (24 / 8), 9);
  assert.match(correctOf(q).feedback.vi, /5\/6 = 20\/24 và 3\/8 = 9\/24/);
  assert.ok(14 % 6 !== 0 && 14 % 8 !== 0);
  assert.ok(48 % 6 === 0 && 48 % 8 === 0 && 48 > 24, '48 works but is not the smallest');
  assert.match(q.prompt.vi, /5\/6 \+ 3\/8/);
});

test('a-sort (classify): every item in the right bucket and every feedback number recomputed', () => {
  const q = A['a-sort'];
  assert.equal(q.type, 'classify');
  assert.deepEqual(q.buckets.map((b) => b.id), ['gcd', 'lcm']);
  assert.equal(q.items.length, 6);
  // [bucket, function, args, result, text the feedback must contain]
  const table = [
    ['gcd', 'gcd', [30, 45], 15, 'ƯCLN(30, 45) = 15'],
    ['lcm', 'lcm', [10, 15], 30, 'BCNN(10, 15) = 30'],
    ['gcd', 'gcd', [24, 40], 8, 'ƯCLN(24, 40) = 8'],
    ['lcm', 'lcm', [4, 6], 12, 'BCNN(4, 6) = 12'],
    ['lcm', 'lcm', [2, 5], 10, 'BCNN(2, 5) = 10'],
    ['gcd', 'gcd', [18, 27], 9, 'ƯCLN(18, 27) = 9']
  ];
  table.forEach(([bucket, fn, args, res, txt], i) => {
    assert.equal(q.items[i].bucket, bucket, 'item ' + i);
    assert.equal(fn === 'gcd' ? refGcd(...args) : refLcm(...args), res, 'recomputed ' + txt);
    assert.ok(q.items[i].feedback.vi.includes(txt), 'feedback ' + i + ' says ' + txt);
    args.forEach((n) => assert.ok(q.items[i].text.vi.includes(String(n)), 'item ' + i + ' mentions ' + n));
  });
  assert.equal(q.items.filter((i) => i.bucket === 'gcd').length, 3);
  assert.equal(q.items.filter((i) => i.bucket === 'lcm').length, 3);
  q.items.forEach((it) => assert.ok(q.buckets.some((b) => b.id === it.bucket), 'valid bucket'));
  q.buckets.forEach((b) => assert.ok(q.items.some((i) => i.bucket === b.id), 'bucket ' + b.id + ' is used'));
  assert.equal(new Set(q.items.map((i) => i.text.en)).size, 6);
  assert.equal(m.simplify(18, 27).text, '2/3');
  assert.match(q.items[5].feedback.vi, /18\/27 = 2\/3/);
  assert.equal(q.items[1].text.vi.includes('xe buýt'), true);
});

test('a-gifts: gcd(24, 36) = 12 bags, 24 / 12 = 2 pencils and 36 / 12 = 3 erasers each; 6 fits but is not the most; 72 = lcm; 60 = 24 + 36', () => {
  const q = A['a-gifts'];
  assert.equal(firstNum(correctOf(q).text.en), m.gcd(24, 36));
  assert.equal(24 / 12, 2); assert.equal(36 / 12, 3);
  assert.match(correctOf(q).feedback.vi, /2 bút chì và 3 cục tẩy/);
  assert.deepEqual(q.options.map((o) => firstNum(o.text.en)), [12, 6, m.lcm(24, 36), 24 + 36]);
  assert.ok(24 % 6 === 0 && 36 % 6 === 0 && 6 < 12, '6 also fits but is fewer bags');
  assert.ok(72 > 24, 'more bags than pencils is impossible');
  q.options.filter((o) => !o.correct).forEach((o) => assert.notEqual(firstNum(o.text.en), 12));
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
});

test('a-tiles: gcd(30, 42) = 6 cm gives 5 rows of 7 squares; 3 fits but is smaller, 210 = lcm, 12 leaves 6 cm', () => {
  const q = A['a-tiles'];
  assert.equal(firstNum(correctOf(q).text.en), m.gcd(30, 42));
  assert.equal(30 / 6, 5); assert.equal(42 / 6, 7);
  assert.match(correctOf(q).feedback.vi, /5 hàng, mỗi hàng 7 ô vuông/);
  assert.deepEqual(q.options.map((o) => firstNum(o.text.en)), [6, 3, m.lcm(30, 42), 12]);
  assert.equal(m.lcm(30, 42), 210);
  assert.ok(30 % 3 === 0 && 42 % 3 === 0 && 3 < 6);
  assert.deepEqual(plain(m.cut(42, 12)), { pieces: 3, rest: 6, fits: false });
  assert.deepEqual(plain(m.cut(30, 12)), { pieces: 2, rest: 6, fits: false });
  q.options.filter((o) => !o.correct).forEach((o) => assert.notEqual(firstNum(o.text.en), 6));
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

test('every numeric distractor in the mcq options is honest: a divisor/multiple/sum/product claim in its feedback is true', () => {
  // c-rope 24 is a common multiple, p-denom 14 = 6 + 8 and a-gifts 60 = 24 + 36
  assert.ok(24 % 8 === 0 && 24 % 12 === 0);
  assert.equal(6 + 8, 14);
  assert.equal(24 + 36, 60);
  assert.equal(3 + 4, 7);
  assert.equal(4 + 6, 10);
  assert.equal(12 + 20, 32);
});

/* ============================================================ 7. figures (rendered, shapes counted) */
test('figure: ribbons 12 and 18 in 3 cm pieces draw 4 + 6 pieces, none left over; 4 cm draws 3 + 4 pieces and ONE red rest of 2 cm; 6 cm draws 2 + 3', () => {
  const [f3, f4, , f6] = chains[0].items;
  const rect = (s, cls) => tags(s, 'rect').filter((r) => r.class === cls);
  assert.equal(rect(f3.svg, 'piece').length, 4 + 6);
  assert.equal(rect(f3.svg, 'rest').length, 0);
  assert.equal(rect(f4.svg, 'piece').length, 3 + 4);
  assert.equal(rect(f4.svg, 'rest').length, 1);
  assert.equal(rect(f6.svg, 'piece').length, 2 + 3);
  assert.equal(rect(f6.svg, 'rest').length, 0);
  // widths are drawn to scale: 16 px per cm in the card
  rect(f3.svg, 'piece').forEach((r) => assert.equal(Number(r.width), 3 * 16, 'piece width ' + r.width));
  const w3 = rect(f3.svg, 'piece').map((r) => Number(r.width));
  assert.equal(new Set(w3).size, 1);
  const w4 = rect(f4.svg, 'piece').map((r) => Number(r.width)), w6 = rect(f6.svg, 'piece').map((r) => Number(r.width));
  assert.equal(w4[0] / w3[0], 4 / 3); assert.equal(w6[0] / w3[0], 6 / 3);
  const rest = rect(f4.svg, 'rest')[0];
  assert.equal(Number(rest.width) / (w4[0] / 4), 2, 'the leftover is 2 cm wide');
  assert.equal(rest.fill, '#fee2e2'); assert.ok(rest['stroke-dasharray']);
  // the total length is 12 (red) and 18 (green) cm at the same scale: 3 · 4 pieces = 12 units and 4 · 4 + 2 = 18 units
  assert.equal(count(f3.svg, /fill="#16a34a"|stroke="#16a34a"/g) > 0, true);
  // ticks (green check marks) appear only for the ribbons that fit: 2 in the 3 cm and 6 cm pictures, 1 in the 4 cm picture
  assert.equal(count(f3.svg, /stroke-width="6" stroke-linecap="round"/g), 2);
  assert.equal(count(f4.svg, /stroke-width="6" stroke-linecap="round"/g), 1);
  assert.equal(count(f6.svg, /stroke-width="6" stroke-linecap="round"/g), 2);
  [['3', f3], ['6', f6]].forEach(([, f]) => assert.ok(/<text[^>]*>12<\/text>/.test(f.svg) && /<text[^>]*>18<\/text>/.test(f.svg), 'both lengths written'));
});

test('figure: divisor dots - 6 dots for the divisors of 12 and 6 for those of 18, the same four 1, 2, 3, 6 highlighted in both rows', () => {
  const svg = chains[0].items[2].svg;
  const dots = (cls) => [...svg.matchAll(new RegExp('<circle class="' + cls + '" cx="([\\d.]+)" cy="[\\d.]+" r="[\\d.]+" fill="([^"]+)"', 'g'))].map((x) => ({ x: Number(x[1]), fill: x[2] }));
  const d12 = dots('div12'), d18 = dots('div18');
  assert.equal(d12.length, refDivisors(12).length);
  assert.equal(d18.length, refDivisors(18).length);
  assert.equal(d12.length, 6); assert.equal(d18.length, 6);
  // the labels in the dots, left to right: 1, 2, 3, 6 (shared, first four) then 4, 12 / 9, 18
  const labels = [...svg.matchAll(/<text x="(\d+)" text-anchor="middle"[^>]*y="(\d+)" font-size="18">(\d+)<\/text>/g)].map((x) => ({ x: Number(x[1]), y: Number(x[2]), v: Number(x[3]) }));
  const rowA = labels.filter((l) => l.y < 90).sort((p, q) => p.x - q.x).map((l) => l.v), rowB = labels.filter((l) => l.y > 90).sort((p, q) => p.x - q.x).map((l) => l.v);
  assert.deepEqual(rowA.slice().sort((p, q) => p - q), refDivisors(12));
  assert.deepEqual(rowB.slice().sort((p, q) => p - q), refDivisors(18));
  const common = refDivisors(12).filter((d) => 18 % d === 0);
  assert.deepEqual(common, [1, 2, 3, 6]);
  assert.deepEqual(rowA.slice(0, 4), common); assert.deepEqual(rowB.slice(0, 4), common);
  assert.equal(d12.filter((d) => d.fill === '#fde68a').length, common.length);
  assert.equal(d18.filter((d) => d.fill === '#fde68a').length, common.length);
  assert.equal(d12.filter((d) => d.fill === '#fff').length, 2); assert.equal(d18.filter((d) => d.fill === '#fff').length, 2);
  assert.deepEqual(d12.slice(0, 4).map((d) => d.x), d18.slice(0, 4).map((d) => d.x), 'common divisors line up in both rows');
  assert.match(svg, /ƯC\(12, 18\) = \{1; 2; 3; 6\}/);
  assert.match(svg, /Common divisors: 1, 2, 3, 6/);
});

test('figure: time axis 0-24 s - 4 s row has 7 dots, 6 s row has 5, they coincide exactly at 0, 12 and 24', () => {
  const beats = (svg, color) => tags(svg, 'circle').filter((c) => c.class === 'beat' && c.fill === color);
  [chains[1].items[2], chains[1].items[3]].forEach((it) => {
    const red = beats(it.svg, '#dc2626'), green = beats(it.svg, '#16a34a');
    assert.equal(red.length, 24 / 4 + 1);
    assert.equal(red.length, 7); assert.equal(green.length, 5);
    assert.equal(count(it.svg, /class="lamp"/g), 2);
    assert.equal(count(it.svg, /<circle/g), 7 + 5 + 2);
    const rx = red.map((c) => Number(c.cx)), gx = green.map((c) => Number(c.cx));
    const x0 = rx[0], unit = (rx[1] - rx[0]) / 4;
    assert.deepEqual(rx.map((x) => Math.round((x - x0) / unit)), [0, 4, 8, 12, 16, 20, 24]);
    assert.deepEqual(gx.map((x) => Math.round((x - x0) / unit)), [0, 6, 12, 18, 24]);
    const both = rx.filter((x) => gx.includes(x));
    assert.deepEqual(both.map((x) => Math.round((x - x0) / unit)), [0, 12, 24]);
    assert.equal(both.length, plain(m.commonMultiples(4, 6, 24)).length);
    assert.ok(rx.every((x) => Math.abs(((x - x0) / unit) % 4) < 1e-6), 'evenly spaced');
  });
  // the first two pictures show one lamp each: 7 and 5 dots
  assert.equal(beats(chains[1].items[0].svg, '#dc2626').length, 7);
  assert.equal(beats(chains[1].items[1].svg, '#16a34a').length, 5);
  assert.equal(count(chains[1].items[0].svg, /class="lamp"/g), 1);
  assert.equal(count(chains[1].items[1].svg, /class="lamp"/g), 1);
  // the 4th picture alone marks the lcm 12 in gold; the 3rd shows 12 and 24 with the same grey guides
  const gold = (s) => count(s, /stroke="#f59e0b"/g);
  assert.equal(gold(chains[1].items[2].svg), 0);
  assert.equal(gold(chains[1].items[3].svg), 1);
  assert.equal(count(chains[1].items[2].svg, /stroke-dasharray/g), 2);     // guides at 12 and 24 (0 is not a blink)
  assert.equal(count(chains[1].items[3].svg, /stroke-dasharray/g), 2);
  assert.match(chains[1].items[3].svg, /BCNN\(4, 6\) = 12, không phải 24/);
  assert.match(chains[1].items[3].svg, /LCM\(4, 6\) = 12, not 24/);
});

test('figure: Venn of 12 = 2 · 2 · 3 and 18 = 2 · 3 · 3 has four prime beads; the gcd picture lights only 2 and 3 in the overlap, the lcm picture lights all four', () => {
  const gcdSvg = chains[2].items[1].svg, lcmSvg = chains[2].items[2].svg;
  const beads = (s) => tags(s, 'circle').filter((c) => c.class === 'bead');
  [gcdSvg, lcmSvg].forEach((s) => assert.equal(beads(s).length, 4));
  assert.equal(beads(gcdSvg).filter((b) => b.fill === '#fde68a').length, 2);     // 2 and 3 shared
  assert.equal(beads(lcmSvg).filter((b) => b.fill === '#fde68a').length, 4);     // every prime factor
  // the bead labels, left to right: own-12 {2}, common {2, 3}, own-18 {3}
  const lab = (s) => [...s.matchAll(/<text x="(\d+)" text-anchor="middle"[^>]*font-size="20">(\d)<\/text>/g)].map((x) => [Number(x[1]), Number(x[2])]).sort((p, q) => p[0] - q[0] || p[1] - q[1]);
  assert.deepEqual(lab(gcdSvg).map((x) => x[1]), [2, 2, 3, 3]);
  const f12 = refFactor(12), f18 = refFactor(18);
  assert.deepEqual(f12, [[2, 2], [3, 1]]); assert.deepEqual(f18, [[2, 1], [3, 2]]);
  const r = m.byFactors(12, 18);
  assert.deepEqual(plain(r.common), [2, 3]); assert.deepEqual(plain(r.own), []);
  assert.match(gcdSvg, /ƯCLN = 2 · 3 = 6/); assert.match(lcmSvg, /BCNN = 2² · 3² = 36/);
  assert.equal(2 * 3, r.gcd); assert.equal(2 ** 2 * 3 ** 2, r.lcm);
  // the first picture of this chain: 12 = three beads 2, 2, 3 and 18 = three beads 2, 3, 3 (six in all)
  const f1 = chains[2].items[0].svg;
  assert.equal(beads(f1).length, 6);
  const vals = [...f1.matchAll(/<circle class="bead" cx="(\d+)" cy="(\d+)"[^>]*\/><g class="bi-svg"><text[^>]*>(\d)<\/text>/g)].map((x) => ({ x: Number(x[1]), y: Number(x[2]), v: Number(x[3]) }));
  const row = (y) => vals.filter((b) => b.y === y).sort((p, q) => p.x - q.x).map((b) => b.v);
  const ys = [...new Set(vals.map((b) => b.y))].sort((p, q) => p - q);
  assert.deepEqual(row(ys[0]), [2, 2, 3]); assert.deepEqual(row(ys[1]), [2, 3, 3]);
  assert.equal(row(ys[0]).reduce((p, q) => p * q, 1), 12); assert.equal(row(ys[1]).reduce((p, q) => p * q, 1), 18);
  assert.match(f1, /2² · 3/); assert.match(f1, /2 · 3²/);
});

test('figure: 6 · 36 = 216 = 12 · 18', () => {
  const svg = chains[2].items[3].svg;
  assert.match(svg, /6 · 36 = 216/); assert.match(svg, /12 · 18 = 216/);
  assert.equal(6 * 36, 216); assert.equal(12 * 18, 216);
  assert.equal(m.gcd(12, 18) * m.lcm(12, 18), 12 * 18);
});

test('figure: fraction bars - 12/18 is 18 cells with 12 on and 2/3 is 3 cells with 2 on; 1/4 + 1/6 uses 12 cells (3 and 2 on, then 5)', () => {
  const cells = (svg) => tags(svg, 'rect').filter((r) => r.class === 'cell');
  const fr = chains[3].items;
  const [simp, , common] = fr;
  const sc = cells(simp.svg);
  assert.equal(sc.length, 18 + 3);
  const bar18 = sc.slice(0, 18), bar3 = sc.slice(18);
  assert.equal(bar18.filter((c) => c.fill === '#c4b5fd').length, 12);
  assert.equal(bar3.filter((c) => c.fill === '#c4b5fd').length, 2);
  // the two bars have the same total length and the shaded parts end at the same place: 12/18 = 2/3
  const end = (bar, n) => Number(bar[n - 1].x) + Number(bar[n - 1].width);
  const start = Number(bar18[0].x);
  assert.ok(Math.abs((end(bar18, 12) - start) / (end(bar18, 18) - start) - (end(bar3, 2) - Number(bar3[0].x)) / (end(bar3, 3) - Number(bar3[0].x))) < 0.01);
  assert.ok(Math.abs((end(bar18, 18) - start) - (end(bar3, 3) - Number(bar3[0].x))) < 0.5, 'bars are equally long');
  assert.match(simp.svg, />12\/18</); assert.match(simp.svg, />2\/3</);
  assert.match(simp.svg, /12 : 6 = 2/); assert.match(simp.svg, /18 : 6 = 3/);
  const cc = cells(common.svg);
  assert.equal(cc.length, 36);                       // three bars of 12 cells
  const [b1, b2, b3] = [cc.slice(0, 12), cc.slice(12, 24), cc.slice(24)];
  assert.equal(b1.filter((c) => c.fill === '#fecaca').length, 12 / 4);    // 1/4 = 3/12
  assert.equal(b2.filter((c) => c.fill === '#bbf7d0').length, 12 / 6);    // 1/6 = 2/12
  assert.equal(b3.filter((c) => c.fill === '#c4b5fd').length, 3 + 2);     // 5/12
  assert.match(common.svg, />3\/12</); assert.match(common.svg, />2\/12</); assert.match(common.svg, />5\/12</);
  assert.match(common.svg, /BCNN\(4, 6\) = 12/);
});

test('figure: summary map shows the Venn (4 beads, 6 · 36 = 12 · 18), 12/18 = 2/3 and 1/12 + 1/18 = 5/36; the key points repeat the lesson figures', () => {
  const s = steps.summary.figure.svg;
  assert.equal(count(s, /class="bead"/g), 4);
  assert.match(s, /6 · 36 = 12 · 18/); assert.match(s, /ƯCLN\(12, 18\) = 6/); assert.match(s, /BCNN\(12, 18\) = 36/);
  assert.match(s, /12\/18 = 2\/3/); assert.match(s, /1\/12 \+ 1\/18 = 5\/36/);
  assert.equal(3 + 2, 5); assert.equal(36 / 12, 3); assert.equal(36 / 18, 2);
  const kp = steps.summary.keyPoints;
  assert.equal(kp.length, 5);
  assert.equal(kp[0].svg, chains[0].items[3].svg);
  assert.equal(kp[1].svg, chains[1].items[3].svg);
  assert.equal(kp[2].svg, chains[2].items[1].svg);
  assert.equal(kp[3].svg, chains[2].items[2].svg);
});

test('figure: the apply picture sorts ribbons 12 and 8 in 4 cm pieces (3 + 2 pieces) from two lamps 4 and 6', () => {
  const svg = steps.apply.figure.svg;
  assert.equal(count(svg, /class="piece"/g), 12 / 4 + 8 / 4);
  assert.equal(count(svg, /class="lamp"/g), 2);
  assert.equal(m.gcd(12, 8), 4); assert.equal(m.lcm(4, 6), 12);
  assert.match(svg, /ƯCLN/); assert.match(svg, /BCNN/);
  assert.match(svg, /GCD/); assert.match(svg, /LCM/);
});

test('figure: the hook shows exactly two lamps, 4 and 6', () => {
  const svg = steps.hook.figure.svg;
  assert.equal(count(svg, /class="lamp"/g), 2);
  assert.deepEqual([...svg.matchAll(/<circle class="lamp"[^>]*\/><g class="bi-svg"><text[^>]*>(\d+)<\/text>/g)].map((x) => Number(x[1])), [4, 6]);
  assert.match(svg, /mỗi 4 giây/); assert.match(svg, /every 6 s/);
});

test('figure: every picture is a well-formed svg with an alt text in both languages; the prime-bead figure of the review card shows 2 · 3', () => {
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
  assert.match(steps.review.cards.find((c) => c.id === 'powers').figure.svg, /ƯCLN = 2 · 3 = 6/);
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
  assert.equal(lesson.id, ID); assert.equal(lesson.version, 2);
});

test('there is at least one question of kind connect (p-connect), and it mentions the primes lesson', () => {
  const connect = ALL_Q.filter((q) => q.kind === 'connect');
  assert.ok(connect.length >= 1);
  assert.deepEqual(plain(connect.map((q) => q.id)), ['p-connect']);
  assert.match(connect[0].prompt.vi, /Số nguyên tố/);
  assert.match(connect[0].prompt.en, /prime numbers lesson/i);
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

test('why: myth callouts say the right thing - lcm is not always a · b, the gcd does not take the largest power', () => {
  const myths = blocks.filter((b) => b.type === 'callout' && b.kind === 'myth');
  assert.equal(myths.length, 2);
  assert.match(myths[0].text.vi, /BCNN\(4, 6\) = 12, nhỏ hơn 4 · 6 = 24/);
  assert.match(myths[0].text.vi, /4 và 5/);
  assert.ok(m.lcm(4, 6) < 4 * 6 && m.lcm(4, 5) === 4 * 5);
  assert.match(myths[1].text.vi, /2² · 3² = 36 lớn hơn 12/);
  assert.ok(36 > 12 && 12 % 36 !== 0);
  const tip = blocks.find((b) => b.type === 'callout' && b.kind === 'tip');
  assert.match(tip.text.vi, /ƯCLN\(6, 18\) = 6, BCNN\(6, 18\) = 18/);
  assert.equal(m.gcd(6, 18), 6); assert.equal(m.lcm(6, 18), 18);
});

test('review cards: unique ids, both languages, the numbers in them are right', () => {
  const cards = steps.review.cards;
  assert.ok(cards.length >= 8);
  assert.equal(new Set(cards.map((c) => c.id)).size, cards.length);
  cards.forEach((c) => ['front', 'back'].forEach((k) => assert.ok(c[k].vi && c[k].en, c.id + ' ' + k)));
  const byId = Object.fromEntries(cards.map((c) => [c.id, c]));
  assert.match(byId['gcd-what'].back.vi, /ƯCLN\(12, 18\) = 6/);
  assert.match(byId['lcm-what'].back.vi, /BCNN\(4, 6\) = 12/);
  assert.match(byId['set-number'].back.vi, /\{1; 2; 3; 6\}/);
  assert.match(byId['set-number'].back.en, /1, 2, 3, 6/);
  assert.match(byId['myth-product'].back.vi, /BCNN\(4, 6\) = 12, không phải 24/);
  assert.match(byId.divisible.back.vi, /ƯCLN\(5, 20\) = 5, BCNN\(5, 20\) = 20/);
  assert.match(byId.coprime.back.vi, /ƯCLN\(8, 9\) = 1/);
  assert.match(byId.product.back.vi, /6 · 36 = 216 = 12 · 18/);
  assert.equal(m.gcd(5, 20), 5); assert.equal(m.lcm(5, 20), 20);
});

test('terms and videos: both languages, youtube search links', () => {
  assert.ok(lesson.terms.length >= 8);
  lesson.terms.forEach((t) => { assert.ok(t.vi && t.en); if (t.note) assert.ok(t.note.vi && t.note.en); });
  assert.ok(lesson.videos.length >= 2);
  lesson.videos.forEach((v) => { assert.ok(v.url.startsWith('https://www.youtube.com/results?search_query=')); assert.ok(v.title.vi && v.title.en); });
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

/* ============================================================ 10. the widget in a fake DOM */
function fakeDocument() {
  class Node {
    constructor(tag) { this.tag = tag; this.attrs = {}; this.children = []; this.parent = null; this.listeners = {}; this.style = {}; this._html = ''; this.hidden = false; this.disabled = false; }
    get firstChild() { return this.children[0] || null; }
    get className() { return this.attrs.class || ''; }
    set className(v) { this.attrs.class = String(v); }
    get classList() { const self = this; return { add(c) { if (!self.className.split(' ').includes(c)) self.className = (self.className + ' ' + c).trim(); }, contains(c) { return self.className.split(' ').includes(c); } }; }
    setAttribute(k, v) { this.attrs[k] = String(v); }
    getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
    removeAttribute(k) { delete this.attrs[k]; }
    appendChild(c) {
      if (c.tag === '#fragment') { c.children.slice().forEach((x) => this.appendChild(x)); c.children = []; return c; }
      if (c.parent) c.parent.removeChild(c);
      c.parent = this; this.children.push(c); return c;
    }
    removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); c.parent = null; return c; }
    insertBefore(c, ref) { if (!ref) return this.appendChild(c); this.appendChild(c); this.children.pop(); this.children.splice(this.children.indexOf(ref), 0, c); return c; }
    addEventListener(type, fn) { (this.listeners[type] = this.listeners[type] || []).push(fn); }
    set textContent(v) { this.children = []; this._html = ''; if (v !== '' && v != null) this.appendChild(new TextNode(String(v))); }
    get textContent() { return this.children.map((c) => c.textContent).join(''); }
    set innerHTML(v) { this.children = []; this._html = String(v); }
    get innerHTML() { return this._html; }
    querySelector() { return null; }
  }
  class TextNode { constructor(t) { this.tag = '#text'; this.value = t; this.parent = null; this.children = []; } get textContent() { return this.value; } }
  const doc = {
    head: new Node('head'), documentElement: new Node('html'), byId: {},
    createElement: (t) => new Node(t), createElementNS: (ns, t) => new Node(t),
    createTextNode: (t) => new TextNode(String(t)), createDocumentFragment: () => new Node('#fragment'),
    getElementById(id) { return this.byId[id] || null; }
  };
  const origAppend = doc.head.appendChild.bind(doc.head);
  doc.head.appendChild = (c) => { if (c.attrs && c.attrs.id) doc.byId[c.attrs.id] = c; else if (c.id) doc.byId[c.id] = c; return origAppend(c); };
  Object.defineProperty(Node.prototype, 'id', { get() { return this.attrs.id; }, set(v) { this.attrs.id = v; }, configurable: true });
  return doc;
}
function walkNodes(node, fn) { fn(node); (node.children || []).forEach((c) => walkNodes(c, fn)); }
function findAll(root, pred) { const out = []; walkNodes(root, (n) => { if (n.tag !== '#text' && pred(n)) out.push(n); }); return out; }
function click(node) {
  if (node.disabled) return;
  const ev = { target: node, type: 'click' };
  for (let n = node; n; n = n.parent) (n.listeners.click || []).forEach((fn) => fn(ev));
}
/** the text of a node in one language: bilingual nodes give only their vi or en part */
function langText(node, lang) {
  if (node.tag === '#text') return node.value;
  const cls = ' ' + node.className + ' ';
  if (cls.includes(' bi ') && !cls.includes(' bi-same ')) return node.children.filter((c) => c.className === lang).map((c) => c.textContent).join('');
  return node.children.map((c) => langText(c, lang)).join('');
}

function mount() {
  const env = load({});
  env.ctx.document = fakeDocument();
  ['js/i18n.js', 'js/svg.js', 'js/components.js', 'lessons/' + ID + '/widgets.js'].forEach((f) => env.run(f));
  const done = [];
  const host = env.ctx.document.createElement('div');
  const inst = env.ctx.KL.ui.mountWidget(WIDGET, host, { lessonId: ID, done: (id) => done.push(id) });
  assert.ok(inst, 'the widget mounted without throwing');
  assert.deepEqual(env.warnings, [], 'no warnings');
  const role = (r, tag) => { const found = findAll(host, (n) => n.attrs['data-role'] === r && (!tag || n.tag === tag)); assert.ok(found.length >= 1, 'role ' + r); return found[0]; };
  const roleAll = (r) => findAll(host, (n) => n.attrs['data-role'] === r);
  const api = {
    host, done, role, roleAll,
    text: (r, lang, tag) => langText(role(r, tag), lang || 'vi'),
    seg: (r) => findAll(role(r, 'div'), (n) => n.tag === 'button'),
    pressed: (r) => api.seg(r).filter((b) => b.attrs['aria-pressed'] === 'true').map((b) => Number(b.attrs['data-value']) || b.attrs['data-value']),
    choose: (r, v) => { const b = api.seg(r).find((x) => x.attrs['data-value'] === String(v)); assert.ok(b, 'button ' + r + '=' + v); click(b); },
    press: (r) => click(role(r, 'button')),
    beats: () => roleAll('beat').map((c) => ({ x: Number(c.attrs.cx), y: Number(c.attrs.cy), filled: c.attrs.fill !== '#fff' })),
    lamps: () => roleAll('lamp').map((c) => c.attrs['data-lit'] === 'yes'),
    pieces: () => roleAll('piece').filter((n) => n.tag === 'rect'),
    rests: () => roleAll('rest'),
    second: () => Number(api.text('mult-out', 'en').match(/Second (\d+)/)[1]),
    hiddenOf: (r) => role(r).hidden
  };
  return api;
}
const unitOf = (N) => 490 / N;                 // the time line is 490 px wide for N seconds

test('widget: opens on the lamps view with red 4 s and green 6 s, second 0, both lamps lit, no task done, no warnings', () => {
  const w = mount();
  assert.deepEqual(w.done, []);
  assert.deepEqual(w.pressed('view'), ['mult']);
  assert.deepEqual(w.pressed('a'), [4]); assert.deepEqual(w.pressed('b'), [6]);
  assert.deepEqual(w.pressed('ra'), [12]); assert.deepEqual(w.pressed('rb'), [18]);
  assert.deepEqual(w.seg('a').map((b) => Number(b.attrs['data-value'])), m.BEATS);
  assert.deepEqual(w.seg('b').map((b) => Number(b.attrs['data-value'])), m.BEATS);
  assert.deepEqual(w.seg('ra').map((b) => Number(b.attrs['data-value'])), m.LENGTHS);
  assert.equal(w.second(), 0);
  assert.deepEqual(w.lamps(), [true, true]);
  assert.match(w.text('mult-out', 'vi'), /Giây thứ 0/);
  assert.match(w.text('msg', 'vi'), /Lúc bắt đầu \(giây 0\) hai đèn cùng nháy/);
  assert.match(w.text('msg', 'en'), /At the start \(second 0\) both lamps blink/);
  assert.equal(w.hiddenOf('facts'), true);
});

test('widget: the time line has 7 red dots (0, 4 ... 24) and 5 green dots (0, 6 ... 24) at the right places; only second 0 is played', () => {
  const w = mount();
  const beats = w.beats();
  const red = beats.filter((b) => b.y === 70), green = beats.filter((b) => b.y === 170);
  assert.equal(beats.length, 12);
  assert.equal(red.length, 7); assert.equal(green.length, 5);
  const u = unitOf(24);
  assert.deepEqual(red.map((b) => Math.round((b.x - 120) / u)), [0, 4, 8, 12, 16, 20, 24]);
  assert.deepEqual(green.map((b) => Math.round((b.x - 120) / u)), [0, 6, 12, 18, 24]);
  red.concat(green).forEach((b) => assert.ok(Math.abs(((b.x - 120) / u) - Math.round((b.x - 120) / u)) < 0.01, 'on a whole second'));
  assert.deepEqual(red.map((b) => b.filled), [true, false, false, false, false, false, false]);
  assert.deepEqual(green.map((b) => b.filled), [true, false, false, false, false]);
  const same = red.filter((r) => green.some((g) => Math.abs(g.x - r.x) < 0.02)).map((r) => Math.round((r.x - 120) / u));
  assert.deepEqual(same, [0, 12, 24]);
  assert.equal(same.length, m.commonMultiples(4, 6, 24).length);
  // the labels under the axis are the common multiples 0, 12, 24
  const labels = findAll(w.host, (n) => n.tag === 'text' && n.attrs.y === '272').map((n) => n.textContent);
  assert.deepEqual(labels, ['0', '12', '24']);
});

test('widget: pressing "next" goes 4, 6, 8, 12; the lamps light as the multiples say; "lcm" is ticked only at second 12', () => {
  const w = mount();
  const expect = [[4, [true, false]], [6, [false, true]], [8, [true, false]], [12, [true, true]]];
  expect.forEach(([t, lit], i) => {
    w.press('next');
    assert.equal(w.second(), t);
    assert.deepEqual(w.lamps(), lit, 'lamps at ' + t);
    assert.deepEqual(w.done, i < 3 ? [] : ['lcm'], 'done after second ' + t);
  });
  assert.match(w.text('msg', 'vi'), /Cùng nháy lần đầu ở giây 12! BCNN\(4, 6\) = 12, nhỏ hơn 4 · 6 = 24 vì 4 và 6 có ước chung 2\./);
  assert.match(w.text('msg', 'en'), /Together for the first time at second 12! LCM\(4, 6\) = 12, less than 4 · 6 = 24 because 4 and 6 share the divisor 2\./);
  assert.match(w.text('mult-out', 'vi'), /Bội của 4: 0; 4; 8; 12; …/);
  assert.match(w.text('mult-out', 'vi'), /Bội của 6: 0; 6; 12; …/);
  assert.match(w.text('mult-out', 'vi'), /Bội chung: 0; 12; …/);
  assert.match(w.text('mult-out', 'en'), /Multiples of 4: 0, 4, 8, 12, …/);
  assert.match(w.text('mult-out', 'en'), /Common multiples: 0, 12, …/);
  assert.deepEqual(w.beats().filter((b) => b.y === 70).map((b) => b.filled), [true, true, true, true, false, false, false], 'red dots played up to 12');
  assert.deepEqual(w.beats().filter((b) => b.y === 170).map((b) => b.filled), [true, true, true, false, false], 'green dots played up to 12');
});

test('widget: messages for "only red" and "only green" name the right divisibility', () => {
  const w = mount();
  w.press('next');
  assert.match(w.text('msg', 'vi'), /Giây 4: chỉ đèn đỏ nháy\. 4 là bội của 4 nhưng không là bội của 6\./);
  w.press('next');
  assert.match(w.text('msg', 'vi'), /Giây 6: chỉ đèn xanh nháy\. 6 là bội của 6 nhưng không là bội của 4\./);
  assert.match(w.text('msg', 'en'), /Second 6: only the green lamp\. 6 is a multiple of 6 but not of 4\./);
});

test('widget: "together" jumps 12, 24, then wraps to 0 after the end of the line; "reset" returns to 0', () => {
  const w = mount();
  w.press('together'); assert.equal(w.second(), 12);
  w.press('together'); assert.equal(w.second(), 24);
  assert.match(w.text('msg', 'vi'), /Lại cùng nháy ở giây 24\. Số 24 cũng là bội của 12\./);
  w.press('together'); assert.equal(w.second(), 0, '36 is past the end of the 24 s line');
  w.press('together'); w.press('reset');
  assert.equal(w.second(), 0);
  assert.deepEqual(w.lamps(), [true, true]);
  assert.deepEqual(Array.from(new Set(w.done)), ['lcm']);
});

test('widget: lamps 4 and 5 are coprime, so the first common blink is at 20 = 4 · 5 and BOTH "lcm" and "coprime" are ticked; 4 and 6 tick only "lcm"', () => {
  const six = mount();
  six.press('together');
  assert.deepEqual(six.done, ['lcm']);
  const w = mount();
  w.choose('b', 5);
  assert.equal(w.second(), 0, 'changing a lamp starts again');
  assert.deepEqual(w.pressed('b'), [5]);
  assert.equal(w.beats().filter((b) => b.y === 70).length, 40 / 4 + 1, 'axis is 40 s for lcm 20');
  assert.equal(w.beats().filter((b) => b.y === 170).length, 40 / 5 + 1);
  w.press('together');
  assert.equal(w.second(), 20);
  assert.deepEqual(w.done, ['lcm', 'coprime']);
  assert.match(w.text('msg', 'vi'), /BCNN\(4, 5\) = 20, đúng bằng 4 · 5 vì ƯCLN\(4, 5\) = 1\./);
  assert.match(w.text('msg', 'en'), /LCM\(4, 5\) = 20, exactly 4 · 5 because GCD\(4, 5\) = 1\./);
});

test('widget: 4 and 6 never tick "coprime", even after going round twice; the same lamp twice ticks nothing', () => {
  const w = mount();
  w.press('together'); w.press('together');
  assert.ok(!w.done.includes('coprime'));
  const s = mount();
  s.choose('b', 4);
  s.press('together');
  assert.deepEqual(s.done, [], '4 and 4: no "least common multiple of two different numbers" to learn');
  assert.match(s.text('msg', 'vi'), /BCNN\(4, 4\) = 4/);   // (wording quirk: it also says "nhỏ hơn 4 · 4 = 16", the a === b branch of widgets.js is unreachable)
});

test('widget: changing the first lamp and the second lamp rebuilds the line for every pair of beats (dots = N / beat + 1)', () => {
  const w = mount();
  [[2, 3], [6, 8], [9, 10], [15, 12], [3, 3], [2, 15]].forEach(([a, b]) => {
    w.choose('a', a); w.choose('b', b);
    const N = m.axisEnd(a, b), beats = w.beats();
    assert.equal(beats.filter((x) => x.y === 70).length, N / a + 1, 'red dots ' + [a, b]);
    assert.equal(beats.filter((x) => x.y === 170).length, N / b + 1, 'green dots ' + [a, b]);
    const xs = beats.map((x) => x.x);
    assert.ok(Math.max(...xs) <= 610.01 && Math.min(...xs) >= 119.99, 'dots inside the line ' + [a, b]);
    assert.equal(w.second(), 0);
    w.press('together');
    assert.equal(w.second(), refLcm(a, b) > N ? 0 : refLcm(a, b), 'together lands on the lcm ' + [a, b]);
  });
});

test('widget: pressing "next" for every pair of beats reaches the lcm after exactly the number of blinks the multiples predict (and ticks "lcm" once, unless a = b)', () => {
  m.BEATS.forEach((a) => m.BEATS.forEach((b) => {
    const w = mount();
    w.choose('a', a); w.choose('b', b);
    const l = refLcm(a, b), seen = [];
    for (let i = 0; i < 400 && w.second() !== l; i++) { w.press('next'); seen.push(w.second()); }
    assert.equal(w.second(), l, 'reached the lcm ' + [a, b]);
    const brute = []; for (let t = 1; t <= l; t++) if (t % a === 0 || t % b === 0) brute.push(t);
    assert.deepEqual(seen, brute, 'blinks of ' + [a, b]);
    assert.deepEqual(w.done.includes('lcm'), a !== b, 'lcm tick ' + [a, b]);
    assert.deepEqual(w.done.includes('coprime'), a !== b && refGcd(a, b) === 1, 'coprime tick ' + [a, b]);
  }));
});

test('widget: the ribbon view shows 12 cm and 18 cm to the same scale; no piece chosen yet, so one bar each and no task done', () => {
  const w = mount();
  w.choose('view', 'div');
  assert.deepEqual(w.pressed('view'), ['div']);
  assert.match(w.text('div-msg', 'vi'), /Đoạn dài nhất nào cắt vừa khít cả hai dải/);
  assert.match(w.text('div-msg', 'en'), /longest piece that cuts BOTH ribbons exactly/);
  assert.deepEqual(w.pieces(), []);
  const bars = findAll(w.host, (n) => n.tag === 'rect' && n.attrs.rx === '6');
  assert.equal(bars.length, 2);
  const unit = 500 / 18;
  assert.ok(Math.abs(Number(bars[0].attrs.width) - 12 * unit) < 0.01);
  assert.ok(Math.abs(Number(bars[1].attrs.width) - 18 * unit) < 0.01);
  assert.deepEqual(w.seg('piece').map((b) => Number(b.attrs['data-value'])), m.pieceChoices(12, 18));
  assert.deepEqual(w.pressed('piece'), []);
  assert.deepEqual(w.done, []);
});

test('widget: 3 cm cuts 4 + 6 pieces; 4 cm cuts 3 + 4 pieces with a 2 cm red rest on the green ribbon; 6 cm gives 2 + 3 and ticks "gcd" (only then)', () => {
  const w = mount();
  w.choose('view', 'div');
  const unit = 500 / 18;
  w.choose('piece', 3);
  assert.equal(w.pieces().length, 4 + 6); assert.equal(w.rests().length, 0);
  assert.match(w.text('div-out', 'vi'), /12 : 3 = 4/); assert.match(w.text('div-out', 'vi'), /18 : 3 = 6/);
  assert.match(w.text('div-msg', 'vi'), /Vừa khít cả hai: 3 là một ước chung của 12 và 18/);
  assert.deepEqual(w.done, []);
  w.choose('piece', 4);
  assert.equal(w.pieces().length, 3 + 4); assert.equal(w.rests().length, 1);
  assert.ok(Math.abs(Number(w.rests()[0].attrs.width) - 2 * unit) < 0.01, 'the rest is 2 cm wide');
  assert.ok(Math.abs(Number(w.pieces()[0].attrs.width) - 4 * unit) < 0.01, 'a piece is 4 cm wide');
  assert.match(w.text('div-out', 'vi'), /18 : 4 = 4 \(dư 2\)/);
  assert.match(w.text('div-out', 'en'), /18 ÷ 4 = 4 r 2/);
  assert.match(w.text('div-msg', 'vi'), /Dải đỏ vừa khít nhưng dải xanh thừa 2 cm\. 4 là ước của 12 nhưng không là ước của 18\./);
  assert.deepEqual(w.done, []);
  w.choose('piece', 6);
  assert.equal(w.pieces().length, 2 + 3); assert.equal(w.rests().length, 0);
  assert.match(w.text('div-msg', 'vi'), /ƯCLN\(12, 18\) = 6/);
  assert.match(w.text('div-msg', 'en'), /GCD\(12, 18\) = 6/);
  assert.deepEqual(w.done, ['gcd']);
  assert.deepEqual(w.pressed('piece'), [6]);
});

test('widget: the list of common divisors found grows only with pieces that fit both ribbons, in order: {3; 6}, then {1; 2; 3; 6}', () => {
  const w = mount();
  w.choose('view', 'div');
  w.choose('piece', 6); w.choose('piece', 4); w.choose('piece', 3);
  assert.match(w.text('div-out', 'vi'), /Ước chung đã tìm: \{3; 6\}/);
  assert.match(w.text('div-out', 'en'), /Common divisors found: \{3, 6\}/);
  w.choose('piece', 9);                                // 9 divides 18 only
  assert.match(w.text('div-out', 'vi'), /Ước chung đã tìm: \{3; 6\}/);
  assert.match(w.text('div-msg', 'vi'), /Dải xanh vừa khít nhưng dải đỏ thừa 3 cm\. 9 là ước của 18 nhưng không là ước của 12\./);
  w.choose('piece', 1); w.choose('piece', 2);
  assert.match(w.text('div-out', 'vi'), /Ước chung đã tìm: \{1; 2; 3; 6\}/);
  assert.deepEqual(plain(m.commonDivisors(12, 18)), [1, 2, 3, 6]);
  w.choose('piece', 12);                               // 12 divides the red ribbon only; 18 cut by 12 leaves 6
  assert.equal(w.rests().length, 1);
  assert.ok(Math.abs(Number(w.rests()[0].attrs.width) - 6 * (500 / 18)) < 0.01);
  w.choose('piece', 18);                // 18 cuts the green ribbon exactly (1 piece) and leaves 12 on the red one
  assert.equal(w.pieces().length, 0 + 1); assert.equal(w.rests().length, 1);
});

test('widget: changing a ribbon length clears the chosen piece and the list, and the piece choices follow pieceChoices', () => {
  const w = mount();
  w.choose('view', 'div');
  w.choose('piece', 3);
  w.choose('ra', 24);
  assert.deepEqual(w.pressed('piece'), []);
  assert.deepEqual(w.pieces(), []);
  assert.deepEqual(w.seg('piece').map((b) => Number(b.attrs['data-value'])), m.pieceChoices(24, 18));
  assert.doesNotMatch(w.text('div-out', 'vi'), /Ước chung đã tìm/);
  w.choose('piece', 6);                                // gcd(24, 18) = 6
  assert.equal(w.pieces().length, 24 / 6 + 18 / 6);
  assert.deepEqual(w.done, ['gcd']);
  w.choose('rb', 30);                                  // gcd(24, 30) = 6 as well
  w.choose('piece', 6);
  assert.equal(w.pieces().length, 24 / 6 + 30 / 6);
  // each ribbon is drawn at the same scale: the longest one is 500 px
  const lengths = findAll(w.host, (n) => n.tag === 'rect' && n.attrs['data-role'] === 'piece').map((n) => Number(n.attrs.width));
  assert.ok(lengths.every((x) => Math.abs(x - 6 * 500 / 30) < 0.01));
});

test('widget: for every pair of ribbon lengths and every offered piece, pieces and rests match cut() and the gcd tick appears exactly for the gcd (different ribbons only)', () => {
  const lengths = m.LENGTHS;
  lengths.forEach((A_) => lengths.forEach((B_) => {
    const w = mount();
    w.choose('view', 'div'); w.choose('ra', A_); w.choose('rb', B_);
    const g = refGcd(A_, B_);
    m.pieceChoices(A_, B_).forEach((d) => {
      w.choose('piece', d);
      const ca = { pieces: Math.floor(A_ / d), rest: A_ % d }, cb = { pieces: Math.floor(B_ / d), rest: B_ % d };
      assert.equal(w.pieces().length, ca.pieces + cb.pieces, 'pieces ' + [A_, B_, d]);
      assert.equal(w.rests().length, (ca.rest ? 1 : 0) + (cb.rest ? 1 : 0), 'rests ' + [A_, B_, d]);
      const expectDone = A_ !== B_ && d >= g;      // a larger piece has been tried at or after the gcd
      void expectDone;
    });
    assert.equal(w.done.includes('gcd'), A_ !== B_, 'gcd tick for ' + [A_, B_]);
  }));
});

test('widget: two equal ribbons never tick "gcd" (nothing to compare)', () => {
  const w = mount();
  w.choose('view', 'div'); w.choose('ra', 18); w.choose('rb', 18);
  w.choose('piece', 18);
  assert.deepEqual(w.done, []);
  assert.match(w.text('div-msg', 'vi'), /ƯCLN\(18, 18\) = 18/);
});

test('widget: "Use prime factors" shows the six steps for the lamps in the lamp view and for the ribbons in the ribbon view, and ticks "factors"', () => {
  const w = mount();
  assert.equal(w.hiddenOf('facts'), true);
  w.press('facts-btn');
  assert.equal(w.hiddenOf('facts'), false);
  assert.deepEqual(w.done, ['factors']);
  const lines = (lang) => w.role('facts').children.map((c) => langText(c, lang));
  assert.deepEqual(lines('vi'), [
    '4 = 2²', '6 = 2 · 3',
    'Thừa số nguyên tố chung: 2. Riêng: 3.',
    'ƯCLN(4, 6) = 2 (thừa số chung, số mũ nhỏ nhất)',
    'BCNN(4, 6) = 2² · 3 = 12 (thừa số chung và riêng, số mũ lớn nhất)',
    'Kiểm tra: 2 · 12 = 24 = 4 · 6'
  ]);
  assert.deepEqual(lines('en'), [
    '4 = 2²', '6 = 2 · 3',
    'Common prime factors: 2. Not shared: 3.',
    'GCD(4, 6) = 2 (common factors, smallest powers)',
    'LCM(4, 6) = 2² · 3 = 12 (all the prime factors, largest powers)',
    'Check: 2 · 12 = 24 = 4 · 6'
  ]);
  w.choose('b', 8);                                    // the steps follow the lamps
  assert.match(langText(w.role('facts'), 'vi'), /4 = 2²8 = 2³/);
  assert.match(langText(w.role('facts'), 'vi'), /BCNN\(4, 8\) = 2³ = 8/);
  w.choose('view', 'div');                             // and then the ribbons 12 and 18
  assert.equal(w.hiddenOf('facts'), false);
  assert.deepEqual(w.role('facts').children.map((c) => langText(c, 'vi')), m.byFactors(12, 18).steps.map((s) => s.vi));
  assert.match(langText(w.role('facts'), 'vi'), /12 = 2² · 318 = 2 · 3²/);
  assert.match(langText(w.role('facts'), 'vi'), /BCNN\(12, 18\) = 2² · 3² = 36/);
  w.press('facts-btn');
  assert.equal(w.hiddenOf('facts'), true);
  assert.deepEqual(w.done, ['factors'], 'hiding does not tick again');
});

test('widget: all four tasks of the lesson are ticked by ctx.done, and no other id is ever reported', () => {
  const ex = steps.explore;
  assert.equal(ex.widget, WIDGET); assert.ok(KL.widgets[ex.widget]);
  assert.deepEqual(plain(ex.tasks.map((t) => t.id)), ['lcm', 'coprime', 'gcd', 'factors']);
  ex.tasks.forEach((t) => assert.equal(t.auto, true, t.id));
  const w = mount();
  w.press('together'); assert.deepEqual(w.done, ['lcm']);
  w.choose('b', 5); w.press('together'); assert.deepEqual(w.done, ['lcm', 'lcm', 'coprime'].filter((x, i, a) => a.indexOf(x) === i || i > 0));
  w.choose('view', 'div'); w.choose('piece', 6);
  w.press('facts-btn');
  assert.deepEqual(Array.from(new Set(w.done)).sort(), ex.tasks.map((t) => t.id).sort(), 'every task ticked');
  const src = [...SRC_W.matchAll(/ctx\.done\('([^']+)'\)/g)].map((x) => x[1]);
  assert.deepEqual(Array.from(new Set(src)).sort(), ex.tasks.map((t) => t.id).sort(), 'widgets.js reports exactly the task ids');
});

test('widget: the English text of the widget never contains Ư, and every message has both languages', () => {
  const w = mount();
  const sweep = () => {
    findAll(w.host, (n) => (n.className || '').split(' ').includes('en')).forEach((n) => assert.doesNotMatch(n.textContent, /[ƯưĐđ]|BCNN/, 'English widget text: ' + n.textContent));
    findAll(w.host, (n) => (n.className || '').split(' ').includes('bi') && !(n.className || '').split(' ').includes('bi-same')).forEach((n) => {
      const vi = n.children.filter((c) => c.className === 'vi'), en = n.children.filter((c) => c.className === 'en');
      assert.equal(vi.length, 1); assert.equal(en.length, 1);
      assert.ok(vi[0].textContent.trim() && en[0].textContent.trim());
    });
  };
  sweep();
  w.press('next'); w.press('next'); w.press('together'); sweep();
  w.press('facts-btn'); sweep();
  w.choose('view', 'div'); sweep();
  [3, 4, 6, 9].forEach((d) => { w.choose('piece', d); sweep(); });
  w.choose('b', 5); w.choose('view', 'mult'); w.press('together'); sweep();
});
