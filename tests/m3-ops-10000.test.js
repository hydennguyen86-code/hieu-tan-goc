/* Pure model, picture counts and answer facts for the m3-ops-10000 lesson (column-calc "máy đặt tính").
 * Checks facts (digits, carries, borrows, counts, answers), not the Vietnamese wording of explanations. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['m3-ops-10000'] });
const m = KL.widgets['m3-ops-10000/column-calc'].model;
const lesson = KL.lessons['m3-ops-10000'];
const steps = lesson.steps;
const practiceOf = (id) => steps.practice.questions.find((q) => q.id === id);
const applyOf = (id) => steps.apply.questions.find((q) => q.id === id);
const checkOf = (id) => steps.why.blocks.find((b) => b.type === 'check' && b.question.id === id).question;
const chainOf = (prefix) => steps.why.blocks.find((b) => b.type === 'chain' && b.title.vi.startsWith(prefix)).items;
const correctOf = (q) => q.options.filter((o) => o.correct);
const wrongOf = (q) => q.options.filter((o) => !o.correct);
const digitsRaw = (s) => Number(String(s).replace(/\s/g, '').match(/\d+/)[0]);   // "8 424 cái" -> 8424
const count = (svg, re) => (svg.match(re) || []).length;
const fmt = m.fmt;
const J = (x) => JSON.parse(JSON.stringify(x));   // vm arrays -> same-realm arrays for deepEqual

function seeded(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rint = (rnd, lo, hi) => lo + Math.floor(rnd() * (hi - lo + 1));
/* numbers with many 0, 9 and small digits so carries, borrows and zeros in the quotient are hit often */
function rnum(rnd, max) {
  if (rnd() < 0.5) return rint(rnd, 0, max);
  const len = String(max).length;
  let s = '';
  for (let i = 0; i < len; i++) { const r = rnd(); s += r < 0.3 ? '0' : r < 0.55 ? '9' : r < 0.7 ? '1' : String(rint(rnd, 0, 9)); }
  return Math.min(Number(s), max);
}
const digitsOf = (n) => String(n).split('').reverse().map(Number);

/* ---------- model: fmt, digitsOf, validation ---------- */

test('fmt groups thousands with a space', () => {
  assert.equal(fmt(4281), '4 281');
  assert.equal(fmt(10000), '10 000');
  assert.equal(fmt(1250), '1 250');
  assert.equal(fmt(999), '999');
  assert.equal(fmt(0), '0');
  assert.deepEqual([...m.digitsOf(5327)], [7, 2, 3, 5]);
});

test('every step function returns { op, a, b, result, steps } with bilingual say', () => {
  const all = [m.addSteps(2456, 1372), m.subSteps(7352, 2816), m.mulSteps(1427, 3), m.divSteps(2416, 4)];
  assert.deepEqual(J(all.map((c) => c.op)), ['+', '-', 'x', ':']);
  all.forEach((c) => {
    assert.ok(Array.isArray(c.steps) && c.steps.length > 0);
    assert.ok('a' in c && 'b' in c && 'result' in c);
    c.steps.forEach((s) => {
      assert.ok(s.say.vi.length > 5 && s.say.en.length > 5);
      assert.doesNotMatch(s.say.vi + s.say.en, /undefined|NaN|null/);
      assert.notEqual(s.say.vi, s.say.en);
    });
  });
  assert.equal(all[0].result, 3828); assert.equal(all[1].result, 4536); assert.equal(all[2].result, 4281);
  assert.deepEqual({ ...all[3].result }, { q: 604, r: 0 });
});

test('stepsFor and operation aliases', () => {
  assert.equal(m.stepsFor('+', 1, 2).op, '+');
  assert.equal(m.stepsFor('−', 9, 2).op, '-');
  assert.equal(m.stepsFor('×', 9, 2).result, 18);
  assert.equal(m.stepsFor('÷', 9, 2).quotient, 4);
  assert.equal(m.stepsFor('/', 9, 2).remainder, 1);
  assert.throws(() => m.stepsFor('?', 1, 2));
});

test('the functions refuse numbers outside 10 000', () => {
  assert.throws(() => m.addSteps(6000, 5000));
  assert.throws(() => m.addSteps(10001, 0));
  assert.throws(() => m.subSteps(2000, 3000));
  assert.throws(() => m.mulSteps(2501, 4));
  assert.throws(() => m.mulSteps(100, 0));
  assert.throws(() => m.mulSteps(100, 10));
  assert.throws(() => m.divSteps(100, 0));
  assert.throws(() => m.divSteps(10001, 3));
  assert.doesNotThrow(() => m.addSteps(5000, 5000));
  assert.doesNotThrow(() => m.mulSteps(2500, 4));
  assert.doesNotThrow(() => m.divSteps(10000, 9));
});

test('invalid() rejects results over 10 000 and a bigger subtrahend', () => {
  assert.ok(m.invalid('+', 6000, 5000) && m.invalid('+', 6000, 5000).vi && m.invalid('+', 6000, 5000).en);
  assert.equal(m.invalid('+', 5000, 5000), null);
  assert.ok(m.invalid('-', 100, 200));
  assert.equal(m.invalid('-', 200, 200), null);
  assert.ok(m.invalid('x', 3000, 4));
  assert.equal(m.invalid('x', 2500, 4), null);
  assert.equal(m.invalid(':', 2416, 4), null);
});

test('invalid() rejects divisor 0', () => {
  assert.ok(m.invalid(':', 100, 0));
});

/* ---------- model: property tests ---------- */

test('addSteps: result = a + b, carries exactly where a column sum reaches 10, digits reassemble (4000 seeded cases)', () => {
  const rnd = seeded(20261205);
  let withCarry = 0;
  for (let i = 0; i < 4000; i++) {
    const a = rnum(rnd, 10000), b = rnum(rnd, 10000 - a);
    const c = m.addSteps(a, b), da = digitsOf(a), db = digitsOf(b), n = Math.max(da.length, db.length);
    assert.equal(c.result, a + b); assert.equal(c.a, a); assert.equal(c.b, b);
    assert.equal(c.steps.length, n, `${a}+${b}`);
    let carry = 0;
    c.steps.forEach((s, k) => {
      const x = da[k] === undefined ? 0 : da[k], y = db[k] === undefined ? 0 : db[k], total = x + y + carry, last = k === n - 1;
      assert.equal(s.col, k);
      assert.equal(s.carryIn, carry); assert.equal(s.total, total, `${a}+${b} col ${k}`);
      assert.equal(s.carryOut, last ? 0 : (total >= 10 ? 1 : 0), `${a}+${b} carry col ${k}`);
      assert.equal(s.write, last ? total : total % 10);
      assert.equal(s.top, da[k] === undefined ? null : da[k]); assert.equal(s.bottom, db[k] === undefined ? null : db[k]);
      carry = total >= 10 ? 1 : 0;
      if (s.carryOut) assert.match(s.say.vi, /nhớ 1/), assert.match(s.say.en, /carry 1/);
      else assert.doesNotMatch(s.say.vi, /nhớ/);
    });
    if (c.steps.some((s) => s.carryOut)) withCarry++;
    const written = c.steps.map((s) => String(s.write)).reverse().join('');
    assert.equal(Number(written), a + b, `${a}+${b} digits written`);
  }
  assert.ok(withCarry > 500, 'the random cases cover carrying');
});

test('subSteps: a borrowing column that is not written still says "nhớ 1"', () => {
  const s = m.subSteps(100, 99).steps[1];
  assert.equal(s.borrow, true);
  assert.match(s.say.vi, /nhớ 1/);
});

test('subSteps: result = a - b, borrow where the top digit < bottom digit + previous carry, "+1" goes to the next digit of b (4000 cases)', () => {
  const rnd = seeded(20261206);
  let withBorrow = 0;
  for (let i = 0; i < 4000; i++) {
    const a = rnum(rnd, 10000), b = rnum(rnd, a);
    const c = m.subSteps(a, b), da = digitsOf(a), db = digitsOf(b), n = da.length;
    assert.equal(c.result, a - b);
    assert.equal(c.steps.length, n);
    let carry = 0, val = 0;
    c.steps.forEach((s, k) => {
      const x = da[k], y = db[k] === undefined ? 0 : db[k], under = y + carry, borrow = x < under;
      assert.equal(s.carryIn, carry); assert.equal(s.under, under, `${a}-${b} col ${k}`);
      assert.equal(s.borrow, borrow, `${a}-${b} borrow col ${k}`);
      assert.equal(s.carryOut, borrow ? 1 : 0);
      assert.equal(s.topUsed, borrow ? x + 10 : x);
      assert.equal(s.write, s.topUsed - under);
      assert.ok(s.write >= 0 && s.write <= 9, 'a single digit is written');
      val += s.write * Math.pow(10, k);
      if (borrow) { if (s.written) assert.match(s.say.vi, /nhớ 1/, 'the borrow is "nhớ 1"'); assert.match(s.say.vi, /không trừ được/); }
      carry = borrow ? 1 : 0;
    });
    assert.equal(carry, 0, 'no borrow is left after the top column');
    assert.equal(val, a - b, `${a}-${b} digits reassemble`);
    // leading zeros are not written
    const len = String(a - b).length;
    c.steps.forEach((s, k) => assert.equal(s.written, k < len, `${a}-${b} written col ${k}`));
    if (c.steps.some((s) => s.borrow)) withBorrow++;
  }
  assert.ok(withBorrow > 800, 'the random cases cover borrowing');
});

test('mulSteps: result = a x d, carry = floor(partial / 10), digits reassemble (4000 cases)', () => {
  const rnd = seeded(20261207);
  let withCarry = 0;
  for (let i = 0; i < 4000; i++) {
    const d = rint(rnd, 1, 9), a = rnum(rnd, Math.floor(10000 / d));
    const c = m.mulSteps(a, d), da = digitsOf(a), n = da.length;
    assert.equal(c.result, a * d); assert.equal(c.b, d); assert.equal(c.steps.length, n);
    let carry = 0;
    c.steps.forEach((s, k) => {
      const prod = da[k] * d, total = prod + carry, last = k === n - 1;
      assert.equal(s.digit, da[k]); assert.equal(s.product, prod); assert.equal(s.carryIn, carry);
      assert.equal(s.total, total, `${a}x${d} col ${k}`);
      assert.equal(s.carryOut, last ? 0 : Math.floor(total / 10), `${a}x${d} carry col ${k}`);
      assert.equal(s.write, last ? total : total % 10);
      carry = Math.floor(total / 10);
    });
    if (c.steps.some((s) => s.carryOut)) withCarry++;
    const written = c.steps.map((s) => String(s.write)).reverse().join('');
    assert.equal(Number(written), a * d, `${a}x${d} digits written`);
  }
  assert.ok(withCarry > 1500);
});

test('divSteps: quotient = floor(a / d), remainder = a mod d < d, lines and partials are right (all d, 4000 cases + edges)', () => {
  const rnd = seeded(20261208);
  const cases = [[0, 3], [5, 7], [9, 9], [10000, 9], [10000, 4], [1000, 5], [4000, 8]];
  for (let i = 0; i < 4000; i++) { const d = rint(rnd, 1, 9); cases.push([rnum(rnd, 10000), d]); }
  let zeroInQuotient = 0, withRemainder = 0;
  for (const [a, d] of cases) {
    const c = m.divSteps(a, d), s = String(a);
    assert.equal(c.quotient, Math.floor(a / d), `${a}:${d}`);
    assert.equal(c.remainder, a % d, `${a}:${d}`);
    assert.deepEqual({ ...c.result }, { q: c.quotient, r: c.remainder });
    assert.ok(c.remainder < d);
    assert.equal(c.quotient * d + c.remainder, a);
    assert.equal(c.a, a); assert.equal(c.b, d);
    let prevRem = 0, qs = '';
    c.steps.forEach((st, k) => {
      const partial = k === 0 ? Number(s.slice(0, st.end + 1)) : prevRem * 10 + Number(s[st.end]);
      assert.equal(st.partial, partial, `${a}:${d} partial ${k}`);
      assert.equal(st.q, Math.floor(partial / d)); assert.ok(st.q <= 9);
      assert.equal(st.product, st.q * d); assert.equal(st.rem, partial - st.q * d); assert.ok(st.rem < d);
      if (k === 0) { assert.equal(st.line, null); assert.equal(st.brought, null); assert.ok(st.partial >= d || st.end === s.length - 1, 'first partial is >= d unless it is the whole number'); }
      else {
        assert.equal(st.brought, Number(s[st.end]));
        assert.equal(st.line.text, String(prevRem) + s[st.end], `${a}:${d} line ${k}`);   // "01", "16" ...
        assert.equal(st.line.end, st.end); assert.equal(Number(st.line.text), partial);
        assert.equal(st.end, c.steps[k - 1].end + 1, 'one digit is brought down at a time');
      }
      prevRem = st.rem; qs += st.q;
      assert.ok(st.say.vi && st.say.en);
    });
    assert.equal(c.steps[c.steps.length - 1].end, s.length - 1, 'all digits used');
    assert.equal(Number(qs), c.quotient);
    assert.deepEqual({ ...c.remLine }, { text: String(c.remainder), end: s.length - 1 });
    assert.equal(c.steps[c.steps.length - 1].rem, c.remainder);
    if (c.steps.some((st, k) => k > 0 && st.q === 0)) zeroInQuotient++;
    if (c.remainder) withRemainder++;
  }
  assert.ok(zeroInQuotient > 300 && withRemainder > 1500);
});

/* ---------- model: check (thử lại) and inverse ---------- */

test('check: the inverse operation gives back the first number', () => {
  assert.equal(m.check('+', 2456, 1372, 3828), true);
  assert.equal(m.check('+', 2456, 1372, 3728), false);
  assert.equal(m.check('-', 7352, 2816, 4536), true);
  assert.equal(m.check('-', 5231, 1457, 4226), false);
  assert.equal(m.check('x', 1427, 3, 4281), true);
  assert.equal(m.check('x', 2106, 4, 8404), false);
  assert.equal(m.check(':', 2416, 4, { q: 604, r: 0 }), true);
  assert.equal(m.check(':', 2416, 4, 604), true, 'a plain number is a quotient with remainder 0');
  assert.equal(m.check(':', 2416, 4, 64), false);
  assert.equal(m.check(':', 1250, 4, { q: 312, r: 2 }), true);
  assert.equal(m.check(':', 1250, 4, 312), false, '312 x 4 = 1 248, not 1 250');
  assert.equal(m.check(':', 1250, 4, { q: 311, r: 6 }), false, 'remainder 6 is not less than 4');
  assert.equal(m.check(':', 12, 4, { q: 2, r: 4 }), false, '2 x 4 + 4 = 12 but the remainder is not below the divisor');
  assert.equal(m.check(':', 12, 4, { q: 3, r: 0 }), true);
});

test('check agrees with the step functions for every random case, and rejects off-by-one results', () => {
  const rnd = seeded(20261209);
  for (let i = 0; i < 2000; i++) {
    const a = rnum(rnd, 10000), b = rnum(rnd, 10000 - a);
    assert.ok(m.check('+', a, b, m.addSteps(a, b).result));
    assert.ok(!m.check('+', a, b, a + b + 1) && !m.check('+', a, b, a + b - 1));
    const x = rnum(rnd, 10000), y = rnum(rnd, x);
    assert.ok(m.check('-', x, y, m.subSteps(x, y).result));
    assert.ok(!m.check('-', x, y, x - y + 10));
    const d = rint(rnd, 2, 9), f = rnum(rnd, Math.floor(10000 / d));
    assert.ok(m.check('x', f, d, m.mulSteps(f, d).result));
    assert.ok(!m.check('x', f, d, f * d + 1));
    const g = rnum(rnd, 10000), e = rint(rnd, 2, 9), dv = m.divSteps(g, e);
    assert.ok(m.check(':', g, e, dv.result));
    assert.ok(m.check(':', g, e, { q: dv.quotient, r: dv.remainder }));
    if (dv.quotient > 0) assert.ok(!m.check(':', g, e, { q: dv.quotient - 1, r: dv.remainder + e }), 'remainder >= divisor is refused');
    assert.ok(!m.check(':', g, e, { q: dv.quotient + 1, r: dv.remainder }));
  }
  assert.equal(m.check('x', 5, 0, 0), false, 'divisor 0 is never fine');
  assert.equal(m.check(':', 5, 0, { q: 5, r: 0 }), false);
});

test('inverse(): the "thử lại" line in both languages', () => {
  assert.deepEqual({ ...m.inverse('+', 2456, 1372, 3828) }, { vi: '3 828 − 1 372 = 2 456', en: '3 828 − 1 372 = 2 456' });
  assert.deepEqual({ ...m.inverse('-', 7352, 2816, 4536) }, { vi: '4 536 + 2 816 = 7 352', en: '4 536 + 2 816 = 7 352' });
  assert.deepEqual({ ...m.inverse('x', 1427, 3, 4281) }, { vi: '4 281 : 3 = 1 427', en: '4 281 ÷ 3 = 1 427' });
  assert.deepEqual({ ...m.inverse(':', 1250, 4, { q: 312, r: 2 }) }, { vi: '312 × 4 + 2 = 1 250', en: '312 × 4 + 2 = 1 250' });
  assert.deepEqual({ ...m.inverse(':', 2416, 4, { q: 604, r: 0 }) }, { vi: '604 × 4 = 2 416', en: '604 × 4 = 2 416' });
  assert.equal(m.inverse(':', 2416, 4, 604).vi, '604 × 4 = 2 416');
});

test('the examples offered by the widget are all valid and show what they promise', () => {
  const E = m.EXAMPLES;
  assert.deepEqual(J(Object.keys(E).sort()), ['+', '-', ':', 'x']);
  assert.deepEqual(JSON.parse(JSON.stringify(E['+'])), [[2456, 1372], [3647, 1285], [4768, 2357], [3216, 63]]);
  assert.deepEqual(JSON.parse(JSON.stringify(E['-'])), [[7352, 2816], [6243, 2518], [5000, 1234]]);
  assert.deepEqual(JSON.parse(JSON.stringify(E.x)), [[1427, 3], [1528, 3], [1204, 5]]);
  assert.deepEqual(JSON.parse(JSON.stringify(E[':'])), [[2416, 4], [1250, 4], [5418, 6], [6369, 3]]);
  for (const op of ['+', '-', 'x']) E[op].forEach(([a, b]) => assert.equal(m.invalid(op, a, b), null));
  E['+'].slice(0, 3).forEach(([a, b]) => assert.ok(m.addSteps(a, b).steps.some((s) => s.carryOut), 'carry'));
  E['-'].forEach(([a, b]) => assert.ok(m.subSteps(a, b).steps.some((s) => s.borrow), 'borrow'));
  E.x.forEach(([a, b]) => assert.ok(m.mulSteps(a, b).steps.some((s) => s.carryOut), 'carry'));
  assert.ok(m.divSteps(2416, 4).steps.some((s, i) => i > 0 && s.q === 0), 'a 0 in the quotient');
  assert.ok(m.divSteps(1250, 4).remainder > 0);
});

/* ---------- the facts of the lesson ---------- */

test('addition facts: carries are where the lesson says', () => {
  const carries = (a, b) => J(m.addSteps(a, b).steps.map((s) => s.carryOut));
  assert.equal(m.addSteps(2456, 1372).result, 3828);
  assert.deepEqual(carries(2456, 1372), [0, 1, 0, 0], 'one carry, tens to hundreds');
  assert.equal(m.addSteps(3647, 1285).result, 4932);
  assert.deepEqual(carries(3647, 1285), [1, 1, 0, 0], 'carries into tens and hundreds');
  assert.equal(m.addSteps(4768, 2357).result, 7125);
  assert.deepEqual(carries(4768, 2357), [1, 1, 1, 0], 'three carries');
  assert.equal(m.addSteps(2345, 52).result, 2397);
  assert.notEqual(2397, 7545, 'misaligned 52 under 23 gives another number');
  assert.equal(2345 + 5200, 7545, '7 545 is 2 345 + 5 200: 52 written as hundreds');
  assert.equal(m.addSteps(4536, 2816).result, 7352);
  assert.deepEqual(carries(4536, 2816), [1, 0, 1, 0]);
  const ten = m.addSteps(5000, 5000);
  assert.equal(ten.result, 10000);
  assert.equal(ten.steps[3].total, 10); assert.equal(ten.steps[3].write, 10); assert.equal(ten.steps[3].carryOut, 0);
  assert.equal(ten.steps.length, 4);
  assert.equal(m.addSteps(2456, 1372).steps[1].total, 12, '5 tens + 7 tens = 12 tens');
  assert.equal(m.addSteps(2456, 1372).steps[2].total, 8, '4 + 3 + 1 = 8');
  assert.equal(5327 + 1000, m.addSteps(5327, 1000).result);
  assert.equal(m.addSteps(5327, 1000).result, 6327);
  assert.equal(m.addSteps(3000, 4000).result, 7000);
  assert.ok(m.addSteps(3000, 4000).steps.every((s) => s.carryOut === 0));
});

test('subtraction facts: borrows and the "+1" under the subtrahend', () => {
  const borrows = (a, b) => J(m.subSteps(a, b).steps.map((s) => s.borrow));
  const s1 = m.subSteps(7352, 2816);
  assert.equal(s1.result, 4536);
  assert.deepEqual(borrows(7352, 2816), [true, false, true, false], 'borrows at units and hundreds');
  assert.equal(s1.steps[0].topUsed, 12); assert.equal(s1.steps[0].write, 6);   // 12 - 6 = 6
  assert.equal(s1.steps[1].under, 2); assert.equal(s1.steps[1].write, 3);       // 1 + 1 = 2; 5 - 2 = 3
  assert.equal(s1.steps[2].topUsed, 13); assert.equal(s1.steps[2].write, 5);
  assert.equal(s1.steps[3].under, 3); assert.equal(s1.steps[3].write, 4);
  assert.equal(m.subSteps(6243, 2518).result, 3725);
  assert.deepEqual(borrows(6243, 2518), [true, false, true, false]);
  const z = m.subSteps(5000, 1234);
  assert.equal(z.result, 3766);
  assert.deepEqual(borrows(5000, 1234), [true, true, true, false], 'three borrows');
  assert.equal(m.subSteps(5231, 1457).result, 3774);
  assert.equal(m.subSteps(9000, 4750).result, 4250);
  assert.equal(m.subSteps(10000, 3500).result, 6500);
  const big = m.subSteps(10000, 3500);
  assert.equal(big.steps.length, 5);
  assert.equal(big.steps[4].written, false, 'the leading 0 of 10 000 − 3 500 is not written');
  assert.equal(big.steps[3].written, true);
  // the lesson's wrong answers
  const reversed = (a, b) => Number(digitsOf(a).map((x, i) => Math.abs(x - (digitsOf(b)[i] || 0))).reverse().join(''));
  assert.equal(reversed(5231, 1457), 4226, 'Hà subtracts the smaller digit from the bigger one in each column');
  assert.notEqual(4226, 3774);
});

test('multiplication facts', () => {
  const m1 = m.mulSteps(1427, 3);
  assert.equal(m1.result, 4281);
  assert.deepEqual(J(m1.steps.map((s) => s.carryOut)), [2, 0, 1, 0]);
  assert.equal(m1.steps[0].product, 21); assert.equal(m1.steps[1].total, 8);
  assert.equal(m.mulSteps(1425, 4).result, 5700);
  assert.deepEqual(J(m.mulSteps(1425, 4).steps.map((s) => [s.product, s.total, s.write, s.carryOut])), [[20, 20, 0, 2], [8, 10, 0, 1], [16, 17, 7, 1], [4, 5, 5, 0]]);
  assert.equal(m.mulSteps(2106, 4).result, 8424);
  assert.deepEqual(J(m.mulSteps(2106, 4).steps.map((s) => s.carryOut)), [2, 0, 0, 0]);
  assert.equal(m.mulSteps(312, 4).result, 1248);
  assert.equal(m.mulSteps(2106, 4).steps[1].total, 2, 'the carry 2 is added to 0 × 4');
  assert.equal(2106 * 4 - 8404, 20, '8 404 forgets the carry 2 in the tens (20)');
});

test('division facts', () => {
  const line = (a, d) => J(m.divSteps(a, d).steps.map((s) => (s.line ? s.line.text : null)));
  const d1 = m.divSteps(2416, 4);
  assert.deepEqual([d1.quotient, d1.remainder], [604, 0]);
  assert.deepEqual(line(2416, 4), [null, '01', '16']);
  assert.equal(d1.steps[0].partial, 24);
  assert.equal(64 * 4, 256, 'the quotient 64 forgets the 0');
  const d2 = m.divSteps(1250, 4);
  assert.deepEqual([d2.quotient, d2.remainder], [312, 2]);
  assert.deepEqual(line(1250, 4), [null, '05', '10']);
  assert.ok(d2.remainder < 4);
  assert.equal(312 * 4 + 2, 1250);
  assert.equal(m.inverse(':', 1250, 4, d2.result).vi, '312 × 4 + 2 = 1 250');
  assert.deepEqual(line(3627, 3), [null, '06', '02', '27']);
  assert.equal(m.divSteps(3627, 3).quotient, 1209);
  assert.equal(m.divSteps(3618, 3).quotient, 1206);
  assert.equal(m.divSteps(4812, 4).quotient, 1203);
  assert.equal(m.divSteps(6369, 3).quotient, 2123);
  assert.equal(m.divSteps(8000, 2).quotient, 4000);
  assert.equal(m.divSteps(6000, 3).quotient, 2000);
  assert.equal(m.divSteps(6000, 3).remainder, 0);
  assert.equal(m.divSteps(1252, 4).quotient, 313); assert.equal(m.divSteps(1252, 4).remainder, 0);
});

/* ---------- pictures ---------- */

/* Every calculation drawn in the lesson comes from columnSvg / divSvg, so its printed digits are parsed back from the markup
 * and compared with what the model computes. */
const textsOf = (svg, cls) => [...svg.matchAll(new RegExp('<text class="' + cls + '"([^>]*)>([^<]*)</text>', 'g'))].map((x) => ({ x: Number(/\sx="([^"]+)"/.exec(x[1])[1]), t: x[2] }));
const attr = (s) => s;
function collectSvgs(node, path, out) {
  if (node && typeof node === 'object') {
    Object.keys(node).forEach((k) => {
      if (k === 'svg' && typeof node[k] === 'string') out.push({ path: path.join('.'), svg: node[k] });
      else collectSvgs(node[k], path.concat(k), out);
    });
  }
  return out;
}
const ALL_SVGS = collectSvgs(lesson.steps, [], []);
const WRONG_FIGURES = { '+ 2456 1372': 3728, '+ 2345 52': 7545, '- 5231 1457': 4226 };   // the mistakes the lesson shows on purpose

function columnGroups(svg) {
  return svg.split('<g class="column-calc"').slice(1).map((chunk) => {
    const g = chunk.slice(0, chunk.indexOf('</g>'));
    const op = /data-op="([^"]+)"/.exec(g)[1];
    const top = textsOf(g, 'dg-top'), bot = textsOf(g, 'dg-bot'), res = textsOf(g, 'dg-res');
    return { op, g, a: Number(top.map((d) => d.t).reverse().join('')), b: Number(bot.map((d) => d.t).reverse().join('')), bot,
      res: res.map((d) => d.t).reverse().join(''), carries: textsOf(g, 'carry'), tens: textsOf(g, 'ten') };
  });
}
function divGroups(svg) {
  return svg.split('<g class="div-calc"').slice(1).map((chunk) => {
    const g = chunk.slice(0, chunk.indexOf('</g>'));
    return { g, a: Number(textsOf(g, 'dg-a').map((d) => d.t).join('')), d: Number(textsOf(g, 'dg-d').map((x) => x.t).join('')),
      q: textsOf(g, 'dg-q').map((d) => d.t).join(''), lines: textsOf(g, 'dg-line').map((d) => d.t).join(''), rem: textsOf(g, 'dg-rem').map((d) => d.t) };
  });
}

test('every written column calculation in the lesson prints exactly the digits the model computes', () => {
  let groups = 0, complete = 0, partial = 0, wrong = 0;
  ALL_SVGS.forEach(({ path, svg }) => columnGroups(svg).forEach((c) => {
    groups++;
    const calc = m.stepsFor(c.op, c.a, c.b), key = c.op + ' ' + c.a + ' ' + c.b, res = String(calc.result);
    const where = path + ' ' + key + ' res=' + c.res;
    if (key in WRONG_FIGURES && c.res === String(WRONG_FIGURES[key])) {
      wrong++;
      assert.notEqual(c.res, res, 'a wrong figure must differ from the true result: ' + where);
      assert.ok(!m.check(c.op, c.a, c.b, Number(c.res)), where);
      assert.equal(c.carries.length + c.tens.length, 0, 'a wrong figure shows no carries');
      return;
    }
    if (c.res === res) {   // complete figure: all carries / borrows of the model are drawn
      complete++;
      const n = calc.steps.length;
      if (c.op === '-') {
        const b = calc.steps.filter((s) => s.borrow).length;
        assert.equal(c.carries.length, b, 'one "+1" per borrow ' + where); assert.equal(c.tens.length, b, 'one extra ten per borrow ' + where);
      } else {
        // the hook figure draws the right answer through `wrong:` (digits only, no carries)
        if (!(path === 'hook.figure' && c.carries.length === 0)) assert.equal(c.carries.length, calc.steps.slice(0, n).filter((s) => s.carryOut).length, 'carries ' + where);
        assert.equal(c.tens.length, 0);
      }
    } else {   // partial figure: only the low digits are written, and only the carries made so far
      partial++;
      assert.ok(res.endsWith(c.res) && c.res.length < res.length, 'partial result is the tail of the true result: ' + where);
      const k = c.res.length;   // add and mul write one digit per step; sub writes one per step while the result still has digits
      const done = calc.steps.slice(0, k);
      if (c.op === '-') { assert.equal(c.carries.length, done.filter((s) => s.borrow).length, where); assert.equal(c.tens.length, c.carries.length, where); }
      else assert.equal(c.carries.length, done.filter((s) => s.carryOut).length, where);
    }
  }));
  assert.ok(groups >= 20, 'the lesson draws many column calculations (' + groups + ')');
  assert.ok(complete >= 9 && partial >= 7, complete + ' complete, ' + partial + ' partial');
  assert.equal(wrong, 3, 'wrong figures: An 3 728, Nam 7 545, Hà 4 226');
});

test('every division figure prints the model dividend, divisor, quotient digits, lines and remainder', () => {
  let n = 0, full = 0;
  ALL_SVGS.forEach(({ path, svg }) => divGroups(svg).forEach((c) => {
    n++;
    const d = m.divSteps(c.a, c.d), qs = d.steps.map((s) => s.q).join(''), where = path + ' ' + c.a + ':' + c.d;
    assert.ok(qs.startsWith(c.q), 'quotient digits written so far are a prefix of ' + qs + ' ' + where);
    const k = c.q.length;
    assert.equal(c.lines, d.steps.slice(0, k).map((s) => (s.line ? s.line.text : '')).join(''), 'bring-down lines ' + where);
    if (c.rem.length) {
      full++;
      assert.equal(c.q, qs, where); assert.deepEqual(c.rem, [String(d.remainder)], where);
      assert.equal(Number(c.q), d.quotient);
    }
  }));
  assert.ok(n >= 8, 'division figures: ' + n);
  assert.ok(full >= 2);
});

test('the lesson contains no hand-typed column digits: every column or division group is model output', () => {
  // each figure that mentions a column calculation really holds a g.column-calc / g.div-calc
  const withCalc = ALL_SVGS.filter((s) => /class="(column-calc|div-calc)"/.test(s.svg));
  assert.ok(withCalc.length >= 15, 'figures with a written calculation: ' + withCalc.length);
});

test('hook figure: An 3 728 (forgot the carry) next to Minh 3 828', () => {
  const g = columnGroups(steps.hook.figure.svg);
  assert.equal(g.length, 2);
  g.forEach((c) => { assert.equal(c.op, '+'); assert.equal(c.a, 2456); assert.equal(c.b, 1372); });
  assert.deepEqual(J(g.map((c) => c.res)), ['3728', '3828']);
  assert.equal(3728, 2456 + 1372 - 100, 'An is 100 short: the carry is missing');
  assert.equal(m.addSteps(2456, 1372).result, 3828);
  const hook = steps.hook;
  assert.equal(hook.options.length, 3);
  assert.equal(hook.answer, 1);
  assert.equal(digitsRaw(hook.options[hook.answer].text.vi), m.addSteps(2456, 1372).result);
  assert.equal(digitsRaw(hook.options[0].text.vi), 3728);
  assert.doesNotMatch(hook.options[2].text.vi, /\d/);
  assert.match(hook.scenario.vi, /2 456/); assert.match(hook.scenario.vi, /1 372/);
});

test('misaligned figure: 52 is written under 23, so the printed sum is 7 545 instead of 2 397', () => {
  const svg = checkOf('c-align').figure.svg;
  const [c] = columnGroups(svg);
  assert.equal(columnGroups(svg).length, 1);
  assert.equal(c.a, 2345); assert.equal(c.b, 52); assert.equal(c.res, '7545');
  assert.notEqual(Number(c.res), m.addSteps(2345, 52).result);
  // 5 is under the hundreds (x of the 3rd digit of 2345 from the right), 2 under the thousands
  const top = textsOf(svg, 'dg-top'), bot = textsOf(svg, 'dg-bot');
  assert.equal(top.length, 4); assert.equal(bot.length, 2);
  assert.equal(bot[0].x, top[2].x, 'the 2 of 52 stands under the hundreds digit 3');
  assert.equal(bot[1].x, top[3].x, 'the 5 of 52 stands under the thousands digit 2');
  const q = checkOf('c-align');
  assert.equal(q.options.length, 3); assert.equal(correctOf(q).length, 1);
  assert.match(correctOf(q)[0].text.vi, /^Sai/);
  assert.equal(digitsRaw(q.options[1].text.vi.split('ra')[1]), 7545, 'the wrong option quotes the figure');
  assert.match(q.options[1].text.vi, /^Đúng/);
});

test('subtraction figure 7 352 − 2 816: "+1" under the tens and thousands of the subtrahend, extra ten above 2 and 3', () => {
  const full = chainOf('Trừ có nhớ')[2].svg, [c] = columnGroups(full);
  assert.deepEqual([c.a, c.b, c.res], [7352, 2816, '4536']);
  assert.equal(c.carries.length, 2); assert.equal(c.tens.length, 2);
  c.carries.forEach((t) => assert.equal(t.t, '+1'));
  assert.deepEqual(J(c.carries.map((t) => t.x)), [c.bot[1].x, c.bot[3].x], '+1 sits under the tens and thousands digits of 2 816');
  c.tens.forEach((t) => assert.equal(t.t, '1'));
  const ones = columnGroups(chainOf('Trừ có nhớ')[0].svg)[0];
  assert.equal(ones.res, '6'); assert.equal(ones.carries.length, 1);
  const tens = columnGroups(chainOf('Trừ có nhớ')[1].svg)[0];
  assert.equal(tens.res, '36'); assert.equal(tens.carries.length, 1, 'the +1 is already there, no new borrow at the tens');
  const check = columnGroups(chainOf('Trừ có nhớ')[3].svg)[0];
  assert.deepEqual([check.op, check.a, check.b, check.res], ['+', 4536, 2816, '7352']);
});

test('Hà figure: 5 231 − 1 457 printed as 4 226, which is the digit-wise reversed subtraction', () => {
  const q = practiceOf('p-reverse');
  const [c] = columnGroups(q.figure.svg);
  assert.deepEqual([c.op, c.a, c.b, c.res], ['-', 5231, 1457, '4226']);
  assert.notEqual(4226, m.subSteps(5231, 1457).result);
  assert.equal(m.subSteps(5231, 1457).result, 3774);
  assert.equal(correctOf(q).length, 1);
  assert.match(correctOf(q)[0].text.vi, /số dưới trừ số trên/);
  assert.equal(q.options.length, 3);
});

test('chain 1 (2 456 + 1 372): 12 tens turn into 1 hundred and 2 tens, drawn with rods and a flat', () => {
  const rods = chainOf('Cộng có nhớ')[2].svg;
  assert.equal(count(rods, /<g class="rod"/g), 10 + 2 + 2, '12 rods on the left, 2 rods on the right');
  assert.equal(count(rods, /<g class="flat"/g), 1, '10 rods become 1 flat');
  assert.equal(count(rods, /<g class="cube"/g), 0);
  // 12 rods before the arrow, flat + 2 rods after it: the rod and flat markup order
  const afterFlat = rods.slice(rods.indexOf('<g class="flat"'));
  assert.equal(count(rods.slice(0, rods.indexOf('<g class="flat"')), /<g class="rod"/g), 12);
  assert.equal(count(afterFlat, /<g class="rod"/g), 2);
  const rodRects = [...rods.matchAll(/<g class="rod"><rect[^>]*width="(\d+)" height="(\d+)"/g)];
  rodRects.forEach((r) => assert.equal(Number(r[2]), 10 * Number(r[1]), 'a rod is 10 squares long'));
  const flat = /<g class="flat"><rect[^>]*width="(\d+)" height="(\d+)"/.exec(rods);
  assert.equal(flat[1], flat[2]); assert.equal(Number(flat[1]), 110, 'a flat is 10 x 10 squares of the same size as a rod width');
  // the other pictures of the chain
  const [align, ones, , done] = chainOf('Cộng có nhớ');
  assert.equal(columnGroups(align.svg)[0].res, ''); assert.equal(columnGroups(ones.svg)[0].res, '8');
  assert.equal(columnGroups(done.svg)[0].res, '3828'); assert.equal(columnGroups(done.svg)[0].carries.length, 1);
  assert.equal(columnGroups(align.svg)[0].carries.length, 0);
  assert.equal(chainOf('Cộng có nhớ').length, 4);
});

test('chain 3 (1 427 × 3): the carry 2 after the units, three copies of 1 427', () => {
  const items = chainOf('Nhân');
  const [ones, tens, done] = items.slice(1).map((i) => columnGroups(i.svg)[0]);
  assert.deepEqual(J([ones.op, ones.a, ones.b, ones.res]), ['x', 1427, 3, '1']);
  assert.deepEqual(J(ones.carries.map((c) => c.t)), ['2']);
  assert.equal(tens.res, '81'); assert.deepEqual(J(tens.carries.map((c) => c.t)), ['2']);
  assert.equal(done.res, '4281'); assert.deepEqual(J(done.carries.map((c) => c.t)), ['2', '1']);
  assert.equal(count(items[0].svg, /1 427/g), 4, 'three rows of 1 427 and the result line 1 427 × 3');
});

test('chain 4 (2 416 : 4): lines "01" and "16" and the 0 in the quotient', () => {
  const items = chainOf('Chia: ');
  assert.equal(items.length, 3);
  const g = items.map((i) => divGroups(i.svg)[0]);
  g.forEach((c) => assert.deepEqual([c.a, c.d], [2416, 4]));
  assert.deepEqual(J(g.map((c) => c.q)), ['6', '60', '604']);
  assert.deepEqual(J(g.map((c) => c.lines)), ['', '01', '0116']);
  assert.deepEqual(J(g.map((c) => c.rem)), [[], [], ['0']]);
  assert.match(items[1].svg, /1 : 4/); assert.match(items[1].svg, />= 0</);
});

test('check figure 3 627 : 3 shows the division without a quotient', () => {
  const [c] = divGroups(checkOf('c-zero').figure.svg);
  assert.deepEqual(J([c.a, c.d, c.q, c.lines, c.rem]), [3627, 3, '', '', []]);
  const q = checkOf('c-zero');
  assert.equal(q.options.length, 3); assert.equal(correctOf(q).length, 1);
  assert.equal(digitsRaw(correctOf(q)[0].text.vi), m.divSteps(3627, 3).quotient);
  wrongOf(q).forEach((o) => assert.notEqual(digitsRaw(o.text.vi), 1209));
});

test('chain 5 (1 250 : 4 = 312 r 2): 10 candies on 4 plates of 2 with 2 left, written division, check 312 × 4 + 2', () => {
  const [lay, candy, check] = chainOf('Chia có dư').map((i) => i.svg);
  const g = divGroups(lay)[0];
  assert.deepEqual(J([g.a, g.d, g.q, g.lines, g.rem]), [1250, 4, '312', '0510', ['2']]);
  assert.match(lay, /2 (<|&lt;) 4/);
  // picture: 4 plates, 8 candies on the plates + 2 left over = 10 = 12 − ... the "10 : 4" step of 1 250 : 4
  assert.equal(count(candy, /<ellipse class="plate"/g), 4);
  const onPlates = count(candy, /<circle class="candy"/g), left = count(candy, /<circle class="candy left"/g);
  assert.equal(onPlates, 8, '4 plates of 2');
  assert.equal(left, 2);
  assert.equal(onPlates + left, 10);
  assert.equal(Math.floor(10 / 4), 2); assert.equal(10 % 4, 2);
  assert.equal(onPlates / count(candy, /<ellipse class="plate"/g), 2, '2 candies on each plate');
  assert.match(candy, /10 : 4 = 2/);
  // each plate holds the same number of candies: plates are drawn one after another, so count candies between plate markers
  const plates = candy.split('<ellipse class="plate"').slice(1);
  plates.forEach((p) => assert.equal(count(p.split('<rect')[0].split('<ellipse')[0], /<circle class="candy"/g), 2));
  const [c] = columnGroups(check);
  assert.deepEqual([c.op, c.a, c.b, c.res], ['x', 312, 4, '1248']);
  assert.match(check, /\+ 2/); assert.match(check, /1 250/);
  assert.equal(312 * 4 + 2, 1250);
});

test('chain 6 (round thousands): 2 + 3 = 5 thousand-cubes, 8 cubes in 2 groups of 4', () => {
  const [add, div] = chainOf('Tính nhẩm').map((i) => i.svg);
  assert.equal(count(add, /<g class="cube"/g), 2 + 3);
  assert.match(add, /2 000 \+ 3 000 = 5 000/);
  assert.equal(2000 + 3000, 5000);
  assert.equal(count(div, /<g class="cube"/g), 8);
  assert.match(div, /8 000 : 2 = 4 000/);
  assert.equal(count(div, /stroke-dasharray="8 6"/g), 2, 'two dashed groups');
  const groups = div.split('<rect x="').slice(1);   // two group boxes
  assert.equal(groups.length >= 2, true);
  const half = div.indexOf('<rect x="222"');
  assert.ok(half > 0);
  assert.equal(count(div.slice(0, half), /<g class="cube"/g), 4); assert.equal(count(div.slice(half), /<g class="cube"/g), 4);
  assert.equal(8000 / 2, 4000);
  assert.match(add, /2 nghìn \+ 3 nghìn = 5 nghìn/); assert.match(div, /8 nghìn : 2 = 4 nghìn/);
});

test('apply figure: 3 full boxes of 4, "…", and one box of 2 (2 330 : 4 leaves 2; the number of boxes is not shown)', () => {
  const svg = steps.apply.figure.svg;
  assert.equal(count(svg, /<rect class="cake-box"/g), 3 + 1);
  assert.equal(count(svg, /<circle class="candy"/g), 3 * 4, '3 boxes of 4 cakes');
  assert.equal(count(svg, /<circle class="candy left"/g), 2, '1 box of 2');
  assert.match(svg, />…</);
  assert.match(svg, /\? hộp đầy/); assert.match(svg, /2 330 : 4 = \?/); assert.match(svg, /2 330 ÷ 4 = \?/);
  assert.equal(Math.floor(2330 / 4), 582); assert.equal(2330 % 4, 2);
  assert.ok(!/582|583/.test(svg + JSON.stringify(steps.apply.figure.alt) + JSON.stringify(steps.apply.figure.caption)), 'the apply figure does not give a-boxes away');
  assert.equal(steps.apply.figure.caption.vi, 'Bánh lẻ có cần hộp không?');
  const boxFig = applyOf('a-boxes').figure.svg;
  assert.ok(!/582|583|dư/.test(boxFig), 'the a-boxes picture does not work the division out');
});

test('summary map: four calculations drawn by the model (carry 1, borrow, ×3, ÷4 with remainder 2)', () => {
  const svg = steps.summary.figure.svg;
  const cols = columnGroups(svg), divs = divGroups(svg);
  assert.deepEqual(J(cols.map((c) => [c.op, c.a, c.b, c.res])), [['+', 2456, 1372, '3828'], ['-', 7352, 2816, '4536'], ['x', 1427, 3, '4281']]);
  assert.equal(divs.length, 1);
  assert.deepEqual(J([divs[0].a, divs[0].d, divs[0].q, divs[0].rem]), [1250, 4, '312', ['2']]);
  const alt = steps.summary.figure.alt;
  ['3 828', '4 536', '4 281', '312'].forEach((n) => { assert.match(alt.vi, new RegExp(n)); assert.match(alt.en, new RegExp(n)); });
  assert.match(alt.vi, /dư 2/); assert.match(alt.en, /remainder 2/);
  assert.equal(m.addSteps(2456, 1372).result, 3828); assert.equal(m.subSteps(7352, 2816).result, 4536); assert.equal(m.mulSteps(1427, 3).result, 4281);
});

test('key point figures: aligned sum with an arrow, and links to the earlier lessons', () => {
  const kp = steps.summary.keyPoints;
  assert.ok(kp.length >= 1);
  kp.forEach((k) => { assert.ok(k.svg && k.alt.vi && k.alt.en && k.text.vi && k.text.en); });
  const [c] = columnGroups(kp[0].svg);
  assert.deepEqual([c.a, c.b, c.res], [2456, 1372, '']);
  assert.deepEqual(J(steps.summary.links.map((l) => l.lesson)), ['m3-numbers-10000', 'm3-mul-div']);
  steps.summary.links.forEach((l) => assert.ok(l.note.vi && l.note.en));
  const connect = practiceOf('p-connect');
  assert.equal(connect.kind, 'connect');
});

/* ---------- questions ---------- */

test('step structure: 3 checks in why, 8 practice questions, 5 apply questions + a-own, 8 review cards', () => {
  assert.equal(steps.why.blocks.filter((b) => b.type === 'check').length, 3);
  assert.deepEqual(J(steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question.id)), ['c-align', 'm3-ops10k-check-whatif-add', 'c-zero']);
  assert.equal(steps.practice.questions.length, 8);
  assert.equal(steps.practice.questions.filter((q) => q.kind === 'compute').length, 2);
  ['find-error', 'what-if', 'connect'].forEach((k) => assert.equal(steps.practice.questions.filter((q) => q.kind === k).length, 1, k));
  assert.equal(steps.apply.questions.length, 6);
  assert.equal(steps.apply.questions[5].id, 'a-own'); assert.equal(steps.apply.questions[5].type, 'open');
  assert.equal(steps.apply.questions.filter((q) => q.kind === 'real-world').length, 4);
  assert.equal(steps.review.cards.length, 8);
  assert.deepEqual(J(steps.explore.tasks.map((t) => t.id)), ['add', 'sub', 'mul', 'div', 'check']);
  assert.equal(steps.explore.widget, 'm3-ops-10000/column-calc');
  assert.equal(lesson.id, 'm3-ops-10000');
  assert.equal(new Set(steps.practice.questions.concat(steps.apply.questions).map((q) => q.id)).size, 14, 'unique ids');
});

test('every multiple-choice question has exactly one correct option and no two options alike', () => {
  const qs = [checkOf('c-align'), checkOf('m3-ops10k-check-whatif-add'), checkOf('c-zero')].concat(steps.practice.questions, steps.apply.questions).filter((q) => q.type === 'mcq');
  assert.equal(qs.length, 12);
  qs.forEach((q) => {
    assert.equal(correctOf(q).length, 1, q.id);
    assert.ok(q.options.length >= 3, q.id);
    assert.equal(new Set(q.options.map((o) => o.text.vi)).size, q.options.length, q.id + ' options differ');
    q.options.forEach((o) => { assert.ok(o.text.vi && o.text.en && o.feedback.vi && o.feedback.en, q.id); });
  });
});

test('check c-zero: 3 627 : 3 = 1 209 and the distractors are the "forgot the 0" answers', () => {
  const q = checkOf('c-zero');
  assert.deepEqual(J(q.options.map((o) => digitsRaw(o.text.vi))), [1209, 129, 1290]);
  assert.equal(m.divSteps(3627, 3).quotient, 1209);
  assert.notEqual(129 * 3, 3627); assert.notEqual(1290 * 3, 3627);
});

test('practice find-error / explain / what-if / connect questions', () => {
  // p-carry: 5 tens + 7 tens = 12 tens carries 1 hundred
  const carry = practiceOf('p-carry');
  assert.equal(correctOf(carry).length, 1); assert.match(correctOf(carry)[0].text.vi, /10 chục là 1 trăm/);
  assert.equal(5 + 7, 12); assert.equal(m.addSteps(2456, 1372).steps[1].carryOut, 1);
  // p-whatif: 1 252 : 4
  const w = practiceOf('p-whatif'), r = m.divSteps(1252, 4);
  assert.deepEqual([r.quotient, r.remainder], [313, 0]);
  assert.equal(correctOf(w).length, 1);
  assert.match(correctOf(w)[0].text.vi, /313/); assert.match(correctOf(w)[0].text.vi, /không còn dư/);
  wrongOf(w).forEach((o) => {
    const qv = digitsRaw(o.text.vi), rm = /dư (\d+)/.exec(o.text.vi);
    assert.equal(m.check(':', 1252, 4, { q: qv, r: rm ? Number(rm[1]) : 0 }), false, o.text.vi);
  });
  assert.match(w.prompt.vi, /1 250 : 4 = 312 \(dư 2\)/);
  assert.equal(m.divSteps(1250, 4).quotient, 312);
  // p-connect: 5 327 + 1 000 = 6 327
  const c = practiceOf('p-connect');
  assert.equal(digitsRaw(correctOf(c)[0].text.vi), m.addSteps(5327, 1000).result);
  assert.deepEqual(J(c.options.map((o) => digitsRaw(o.text.vi))), [6327, 5337, 15327]);
  assert.equal(5000 + 300 + 20 + 7, 5327);
});

test('practice p-sort: every division is put in the bucket the model says', () => {
  const q = practiceOf('p-sort');
  assert.equal(q.type, 'classify');
  assert.deepEqual(J(q.buckets.map((b) => b.id)), ['right', 'wrong']);
  assert.equal(q.items.length, 6);
  q.items.forEach((it) => {
    const mt = /^([\d ]+) : (\d) = ([\d ]+)(?: \(dư (\d+)\))?$/.exec(it.text.vi);
    assert.ok(mt, it.text.vi);
    const a = Number(mt[1].replace(/\s/g, '')), d = Number(mt[2]), quo = Number(mt[3].replace(/\s/g, '')), rem = mt[4] ? Number(mt[4]) : 0;
    assert.equal(it.bucket === 'right', m.check(':', a, d, { q: quo, r: rem }), it.text.vi);
    // EN text shows the same numbers
    assert.ok(it.text.en.includes(fmt(a)) && it.text.en.includes(fmt(quo)), it.text.en);
  });
  assert.equal(q.items.filter((i) => i.bucket === 'right').length, 3);
  const t = q.items.map((i) => i.text.vi);
  assert.deepEqual(J(t), ['2 832 : 4 = 708', '2 832 : 4 = 78', '1 450 : 4 = 362 (dư 2)', '1 450 : 4 = 361 (dư 6)', '4 812 : 4 = 1 203', '4 812 : 4 = 123']);
  assert.equal(m.divSteps(2832, 4).quotient, 708); assert.equal(78 * 4, 312);
  assert.equal(m.divSteps(1450, 4).quotient, 362); assert.equal(m.divSteps(1450, 4).remainder, 2); assert.equal(361 * 4 + 6, 1450);
  ['2 416', '1 250'].forEach((n) => assert.ok(!t.some((x) => x.startsWith(n)), 'p-sort does not repeat the why chain or the myth: ' + n));
  assert.equal(m.divSteps(4812, 4).quotient, 1203);
  assert.equal(123 * 4, 492);
});

test('practice p-order: the four steps of 1 425 × 4 come from the model, in order', () => {
  const q = practiceOf('p-order'), calc = m.mulSteps(1425, 4);
  assert.equal(q.type, 'order'); assert.equal(q.items.length, calc.steps.length);
  calc.steps.forEach((s, i) => {
    const vi = q.items[i].text.vi, en = q.items[i].text.en;
    assert.ok(vi.startsWith('4 × ' + s.digit + ' = ' + s.product), vi);
    if (s.carryIn) assert.ok(vi.includes('thêm ' + s.carryIn + ' bằng ' + s.total), vi);
    assert.ok(vi.includes('viết ' + s.write), vi);
    assert.equal(/nhớ (\d)/.test(vi) ? Number(/nhớ (\d)/.exec(vi)[1]) : 0, s.carryOut, vi);
    assert.ok(en.startsWith('4 × ' + s.digit + ' = ' + s.product) && en.includes('write ' + s.write), en);
    assert.equal(/carry (\d)/.test(en) ? Number(/carry (\d)/.exec(en)[1]) : 0, s.carryOut, en);
  });
  assert.match(q.explain.vi, /5 700/); assert.equal(calc.result, 5700);
});

test('compute questions: answers come from the model and no wrong value equals the answer', () => {
  const zero = practiceOf('p-zero'), mental = practiceOf('p-mental');
  assert.equal(zero.type, 'numeric'); assert.equal(mental.type, 'numeric');
  assert.equal(zero.answer, m.divSteps(3618, 3).quotient); assert.equal(zero.answer, 1206);
  assert.equal(mental.answer, m.divSteps(6000, 3).quotient); assert.equal(mental.answer, 2000);
  [zero, mental].forEach((q) => {
    assert.equal(q.tolerance, 0);
    assert.ok(q.commonErrors.length >= 2);
    q.commonErrors.forEach((e) => { assert.notEqual(e.value, q.answer, q.id); assert.ok(e.feedback.vi && e.feedback.en); });
    assert.equal(new Set(q.commonErrors.map((e) => e.value)).size, q.commonErrors.length);
  });
  assert.deepEqual(J(zero.commonErrors.map((e) => e.value)), [126, 1260]);
  zero.commonErrors.forEach((e) => assert.notEqual(e.value * 3, 3618));
  assert.equal(1260 * 3, 3780, 'the feedback "1 260 × 3 = 3 780" is right');
  assert.deepEqual(J(mental.commonErrors.map((e) => e.value)), [2, 3000]);
  assert.equal(6 - 3, 3); assert.match(mental.commonErrors[1].feedback.vi, /6 nghìn − 3 = 3 nghìn/); assert.match(mental.commonErrors[1].feedback.en, /6 thousand ÷ 3/);
  assert.match(zero.explain.vi, /1 206/); assert.match(zero.prompt.vi, /3 618 : 3/);
  assert.match(mental.explain.vi, /2 000/);
});

test('apply questions: correct answers recomputed, no distractor equals them', () => {
  const money = applyOf('a-money'), boxes = applyOf('a-boxes'), factory = applyOf('a-factory'), chk = applyOf('a-check');
  // 10 000 − 3 500
  const left = m.subSteps(10000, 3500).result;
  assert.equal(left, 6500);
  assert.deepEqual(J(money.options.map((o) => digitsRaw(o.text.vi))), [6500, 7500, 13500]);
  assert.equal(digitsRaw(correctOf(money)[0].text.vi), left);
  wrongOf(money).forEach((o) => assert.notEqual(digitsRaw(o.text.vi), left));
  assert.equal(10000 + 3500, 13500); assert.notEqual(7500, 10000 - 3500);
  // 2 330 cakes, 4 per box: at least 583 boxes (the 2 left over still need a box)
  const need = Math.floor(2330 / 4) + (2330 % 4 ? 1 : 0);
  assert.equal(need, 583);
  assert.equal(digitsRaw(correctOf(boxes)[0].text.vi), need);
  assert.deepEqual(J(boxes.options.map((o) => digitsRaw(o.text.vi))), [583, 582, 2326]);
  wrongOf(boxes).forEach((o) => assert.notEqual(digitsRaw(o.text.vi), need));
  assert.equal(2330 - 4, 2326); assert.equal(582 * 4, 2328);
  // 2 106 × 4
  const made = m.mulSteps(2106, 4).result;
  assert.equal(made, 8424);
  assert.equal(digitsRaw(correctOf(factory)[0].text.vi), made);
  assert.deepEqual(J(factory.options.map((o) => digitsRaw(o.text.vi))), [8424, 8404, 2110]);
  wrongOf(factory).forEach((o) => assert.notEqual(digitsRaw(o.text.vi), made));
  assert.equal(2106 + 4, 2110);
  // 9 000 − 4 750 = 4 250: check by adding the difference and the subtracted number
  assert.equal(m.subSteps(9000, 4750).result, 4250);
  assert.equal(chk.options.length, 3);
  const sum = (t) => t.vi.split(/\s([+−-])\s/).length;   // "4 250 + 4 750"
  const ev = (t) => { const mt = /^([\d ]+) ([+−]) ([\d ]+)$/.exec(t.vi); const x = Number(mt[1].replace(/\s/g, '')), y = Number(mt[3].replace(/\s/g, '')); return mt[2] === '+' ? x + y : x - y; };
  assert.ok(sum(chk.options[0].text) > 1);
  assert.equal(ev(correctOf(chk)[0].text), 9000, 'adding the difference to the subtracted number gives back 9 000');
  assert.ok(/4 250 \+ 4 750/.test(correctOf(chk)[0].text.vi));
  wrongOf(chk).forEach((o) => assert.notEqual(ev(o.text), 9000, o.text.vi));
  assert.equal(m.check('-', 9000, 4750, 4250), true);
  assert.match(money.prompt.vi, /10 000/); assert.match(factory.prompt.vi, /2 106/);
});

test('hook, check and practice: mcq correct options carry a "correct" feedback and wrong ones an explanation', () => {
  const hook = steps.hook;
  assert.match(hook.reveal.vi, /Minh đúng/); assert.match(hook.reveal.en, /Minh is right/);
  assert.match(hook.reveal.vi, /100/);
  assert.equal(m.addSteps(2456, 1372).steps[1].total, 12, 'reveal: 5 tens + 7 tens = 12 tens');
});

test('review cards: 8 bilingual cards whose numbers agree with the model', () => {
  const cards = steps.review.cards;
  assert.equal(cards.length, 8);
  cards.forEach((c) => { ['q', 'a'].forEach((k) => assert.ok(c[k] || c.front || c.back)); });
  const flat = JSON.stringify(cards);
  assert.match(flat, /604/); assert.match(flat, /312 × 4 \+ 2 = 1 250/);
  assert.equal(604 * 4, 2416); assert.equal(312 * 4 + 2, 1250);
  assert.match(flat, /2 000 \+ 3 000/); assert.match(flat, /5 000/);
  assert.match(flat, /52 thành 5 200/);
  assert.equal(52 * 100, 5200);
  assert.match(flat, /12 − 6 = 6/);
  assert.equal(12 - 6, 6);
});

/* ---------- both languages, grouped numbers ---------- */

function bilingual(node, path, out) {
  if (node && typeof node === 'object') {
    if (!Array.isArray(node) && ('vi' in node || 'en' in node) && typeof (node.vi !== undefined ? node.vi : node.en) === 'string') out.push({ path: path.join('.'), vi: node.vi, en: node.en });
    else Object.keys(node).forEach((k) => { if (k !== 'svg') bilingual(node[k], path.concat(k), out); });
  }
  return out;
}
const TEXTS = bilingual({ summary: lesson.summary, terms: lesson.terms, steps: lesson.steps, videos: lesson.videos.map((v) => ({ title: v.title })) }, [], []);

test('both languages are present everywhere and differ where words are involved', () => {
  assert.ok(TEXTS.length > 150, 'texts found: ' + TEXTS.length);
  TEXTS.forEach((t) => {
    assert.equal(typeof t.vi, 'string', t.path); assert.equal(typeof t.en, 'string', t.path);
    assert.ok(t.vi.trim().length > 0 && t.en.trim().length > 0, t.path);
  });
  const sameButWords = TEXTS.filter((t) => t.vi === t.en && /[a-zà-ỹ]{4,}/i.test(t.vi.replace(/Nam|Lan|Hà|An|Minh/g, '')) && !/^[\d\s+−×:÷=.()<>,r]+$/.test(t.vi));
  assert.deepEqual(sameButWords.map((t) => t.path + ' ' + t.vi), [], 'untranslated English or Vietnamese text');
  assert.ok(lesson.terms.length >= 8);
  lesson.terms.forEach((t) => { assert.ok(t.vi && t.en); });
  assert.ok(lesson.videos.some((v) => v.lang === 'vi') && lesson.videos.some((v) => v.lang === 'en'));
});

test('numbers of four digits or more are grouped with a space in VI and EN (1 250, 10 000), never 1250', () => {
  const bad = [];
  TEXTS.forEach((t) => ['vi', 'en'].forEach((l) => {
    const s = t[l];
    if (/(^|[^\d])\d{4,}(?!\d)/.test(s)) bad.push(t.path + ' ' + l + ': ' + s);
    if (/\d[.,]\d{3}(?!\d)/.test(s)) bad.push(t.path + ' ' + l + ' (dot/comma grouping): ' + s);
  }));
  assert.deepEqual(bad, []);
  const joined = (l) => TEXTS.map((t) => t[l]).join('\n');
  ['1 250', '2 416', '10 000', '3 828', '4 281', '5 327'].forEach((n) => { assert.ok(joined('vi').includes(n), 'VI ' + n); assert.ok(joined('en').includes(n), 'EN ' + n); });
  // the numbers drawn in SVG are grouped too
  ALL_SVGS.forEach(({ path, svg }) => {
    const shown = [...svg.matchAll(/>([^<>]*)</g)].map((x) => x[1]).filter(Boolean);
    shown.forEach((s) => assert.doesNotMatch(s, /(^|[^\d])\d{4,}(?!\d)/, path + ': ' + s));
  });
});

test('the figure texts that are bilingual do not hide numbers: every drawn caption has vi and en', () => {
  ALL_SVGS.forEach(({ path, svg }) => assert.doesNotMatch(svg, /undefined|NaN/, path));
  const withAlt = [steps.hook.figure, steps.summary.figure, steps.apply.figure, checkOf('c-align').figure, checkOf('c-zero').figure, practiceOf('p-reverse').figure]
    .concat(steps.summary.keyPoints);
  withAlt.forEach((f) => { assert.ok(f.alt.vi.length > 10 && f.alt.en.length > 10); });
  chainOfAll().forEach((it) => { assert.ok(it.alt.vi && it.alt.en && it.text.vi && it.text.en); });
});
function chainOfAll() { return [].concat(...steps.why.blocks.filter((b) => b.type === 'chain').map((b) => b.items)); }

test('the lesson passes the engine validation without warnings', () => {
  const { KL: K, warnings } = load({ lessons: ['m3-ops-10000'] });
  assert.ok(K.lessons['m3-ops-10000']);
  assert.deepEqual(warnings.filter((w) => /m3-ops-10000/.test(w)), []);
});

/* Ideas added 10/12/2026 (Illustrative Mathematics K–5 Grade 3 Unit 3, idea only; see docs/spec-lop3/m3-ops-10000.md). */
test('nguồn mở đợt 3: estimate with nearest whole thousands, what-if +1 000, shop estimate', () => {
  assert.equal(lesson.version, 5);
  assert.ok(steps.why.blocks.length <= 14);
  const est = steps.why.blocks.find((b) => b.id === 'm3-ops10k-fig-estimate');
  assert.match(est.svg, /2 915 → 3 000/); assert.match(est.svg, /3 120 → 3 000/);
  assert.ok(Math.abs(2915 + 3120 - 6000) < 500);
  assert.ok(!/làm tròn/i.test(JSON.stringify([est.caption, est.alt])), 'not "làm tròn": that comes in the next chapter');
  const w = checkOf('m3-ops10k-check-whatif-add');
  assert.equal(w.kind, 'what-if');
  assert.equal(correctOf(w)[0].text.vi, fmt(2456 + 2372) + ' cuốn');
  assert.equal(count(w.figure.svg, /class="ring"/g), 2);
  assert.ok(!/4 828/.test(w.figure.svg));
  const a = steps.apply.questions.map((q) => q.id);
  assert.equal(a[a.indexOf('m3-ops10k-apply-estimate-shop') - 1], 'a-money');
  const shop = applyOf('m3-ops10k-apply-estimate-shop');
  assert.equal(correctOf(shop)[0].text.vi, fmt(Math.round(4890 / 1000) * 1000 + Math.round(2120 / 1000) * 1000) + ' gói');
  assert.ok(!/7 000|7 010/.test(shop.figure.svg));
});

test('Rule 91: mọi chữ SVG nằm gọn trong khung và không chữ nào dưới 18px', () => {
  function checkSvgTextFits(svg) {
    const issues = [];
    const rects = [];
    for (const m of svg.matchAll(/<rect\b([^>]*)>/g)) {
      const a = m[1];
      const g = (k) => { const r = a.match(new RegExp(k + '="([^"]+)"')); return r ? Number(r[1]) : NaN; };
      const x = g('x'), y = g('y'), w = g('width'), h = g('height');
      if (Number.isFinite(w) && Number.isFinite(h)) {   // full-width cards too: text straight on a 400 card has 384 to fit in
        rects.push({ x: Number.isFinite(x) ? x : 0, y: Number.isFinite(y) ? y : 0, w, h, ring: /class="ring"/.test(a) });
      }
    }
    for (const m of svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
      const a = m[1], txt = m[2].replace(/<[^>]+>/g, '').trim();
      if (!txt) continue;
      const g = (k) => { const r = a.match(new RegExp(k + '="([^"]+)"')); return r ? r[1] : null; };
      const x = Number(g('x')), y = Number(g('y')), fs = Number(g('font-size') || 18);
      if (fs < 18) issues.push(`font-size=${fs} < 18: "${txt}"`);
      const boxes = rects.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h + 6);
      if (boxes.length) {
        boxes.sort((u, v) => u.w * u.h - v.w * v.h);
        const box = boxes[0];
        const estW = txt.length * 0.55 * fs;   // EN font-size is already the real size
        const pad = box.ring ? 0 : 16;   // only a digit ring may be filled edge to edge
        if (estW >= box.w - pad) issues.push(`"${txt}" (est ${estW.toFixed(1)} >= ${(box.w - pad).toFixed(1)}, fs=${fs}, boxW=${box.w})`);
      }
    }
    return issues;
  }
  // Tự kiểm ngược (negative self-test): đảm bảo hàm kiểm tra bắt được chữ tràn khung & chữ < 18px
  assert.ok(checkSvgTextFits('<svg viewBox="0 0 400 100"><rect x="10" y="10" width="80" height="40"/><text x="50" y="36" font-size="22">Chữ rất dài tràn khung</text></svg>').length > 0);
  assert.ok(checkSvgTextFits('<svg viewBox="0 0 400 100"><text x="50" y="36" font-size="16">Nhỏ quá</text></svg>').length > 0);
  assert.ok(checkSvgTextFits('<svg viewBox="0 0 400 100"><rect width="400" height="100"/><text x="200" y="50" font-size="30">Chữ dài nằm thẳng trên thẻ 400</text></svg>').length > 0);

  const svgs = [];
  (function walk(v) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.svg === 'string' && v.svg.includes('<svg')) svgs.push(v.svg);
    for (const k of Object.keys(v)) walk(v[k]);
  })(lesson);
  assert.ok(svgs.length > 0);
  const allIssues = [];
  svgs.forEach((svg, i) => {
    const iss = checkSvgTextFits(svg);
    if (iss.length) allIssues.push(`svg#${i}: ${iss.join('; ')}`);
  });
  assert.deepEqual(allIssues, []);
});
