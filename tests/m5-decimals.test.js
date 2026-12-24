/* Pure model, picture counts, answer facts and the widget run for the m5-decimals lesson (Toán 5).
 * Expected values are worked out here from the maths (BigInt reference, hand-written readings), not copied from the code. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'm5-decimals';
const WIDGET = 'm5-decimals/decimal-board';
const { KL } = load({ lessons: [ID] });
const m = KL.widgets[WIDGET].model;
const lesson = KL.lessons[ID];
const steps = lesson.steps;
const practiceOf = (id) => steps.practice.questions.find((q) => q.id === id);
const applyOf = (id) => steps.apply.questions.find((q) => q.id === id);
const blocks = steps.why.blocks;
const checkOf = (id) => blocks.find((b) => b.type === 'check' && b.question.id === id).question;
const chainOf = (prefix) => blocks.find((b) => b.type === 'chain' && b.title.vi.startsWith(prefix)).items;
const figures = blocks.filter((b) => b.type === 'figure');
const correctOf = (q) => q.options.filter((o) => o.correct);
const count = (svg, re) => (svg.match(re) || []).length;
const CELL_ON = /class="cell on"/g, COL_ON = /class="col on"/g, THOU = /class="thou"/g, ZTHOU = /class="zthou"/g, SEG = /class="seg[ "]/g, SEG_HI = /class="seg hi"/g, UNIT_SQ = /class="unit-sq"/g;

/* ---------- helpers: seeded random, BigInt reference for compare ---------- */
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
/** Exact reference: scale both numbers by 10^k and compare as BigInt. */
function refCompare(a, b) {
  const parse = (s) => {
    s = String(s).replace(/[\s ]/g, '');
    const neg = s[0] === '-'; if (neg) s = s.slice(1);
    const [i, f = ''] = s.replace(',', '.').split('.');
    return { neg, i: i || '0', f };
  };
  const A = parse(a), B = parse(b), k = Math.max(A.f.length, B.f.length);
  const big = (p) => { const v = BigInt(p.i + p.f.padEnd(k, '0')); return p.neg ? -v : v; };
  const x = big(A), y = big(B);
  return x < y ? -1 : x > y ? 1 : 0;
}
/** A random decimal string: 1-4 whole digits, 0-5 decimals, lots of 0s and 9s, comma or point. */
function randomDecimal(rnd, sep) {
  const dig = () => { const r = rnd(); return r < 0.3 ? '0' : r < 0.4 ? '9' : String(Math.floor(rnd() * 10)); };
  let int = '';
  for (let i = 0, n = 1 + Math.floor(rnd() * 4); i < n; i++) int += dig();
  int = String(Number(int));
  let frac = '';
  for (let i = 0, n = Math.floor(rnd() * 6); i < n; i++) frac += dig();
  return frac ? int + sep + frac : int;
}

/* ============================================================ model: fractions to decimals */
test('fromFraction writes a decimal fraction as a decimal, Vietnamese style', () => {
  const table = [
    [3, 10, '0,3'], [7, 100, '0,07'], [7, 1000, '0,007'], [25, 100, '0,25'], [45, 1000, '0,045'], [5, 10, '0,5'],
    [50, 100, '0,50'], [500, 1000, '0,500'], [125, 10, '12,5'], [40, 100, '0,40'], [0, 10, '0,0'], [1, 10, '0,1'],
    [10, 10, '1,0'], [100, 100, '1,00'], [1000, 1000, '1,000'], [1, 1000, '0,001'], [999, 1000, '0,999'],
    [1001, 1000, '1,001'], [35, 100, '0,35'], [135, 100, '1,35'], [2450, 1000, '2,450'], [12345678, 1000, '12 345,678'],
    [9, 10, '0,9'], [99, 100, '0,99'], [3, 10000, '0,0003'], [12, 10000, '0,0012']
  ];
  for (const [num, den, want] of table) assert.equal(m.fromFraction(num, den), want, `${num}/${den}`);
});

test('fromFraction: as many digits after the comma as zeros in the denominator, digits are the numerator', () => {
  const rnd = seeded(5);
  for (let i = 0; i < 400; i++) {
    const zeros = 1 + Math.floor(rnd() * 4), num = Math.floor(rnd() * 100000);
    const out = m.fromFraction(num, Math.pow(10, zeros));
    const [whole, frac] = out.split(',');
    assert.equal(frac.length, zeros, `${num}/10^${zeros} decimals`);
    assert.equal(whole.replace(/ /g, '') + frac, String(num).padStart(zeros + 1, '0'), `${num}/10^${zeros} digits`);
    // value check with an exact reference
    assert.equal(refCompare(out, `${BigInt(num) / 10n ** BigInt(zeros)}.${String(BigInt(num) % 10n ** BigInt(zeros)).padStart(zeros, '0')}`), 0);
  }
});

test('fromFraction rejects denominators that are not powers of ten and bad numerators', () => {
  for (const den of [0, 1, 2, 5, 11, 20, 25, 101, 1001, -10, NaN]) assert.throws(() => m.fromFraction(3, den), `den ${den}`);
  for (const num of [-1, 0.5, 1.5, NaN, '7', null, undefined]) assert.throws(() => m.fromFraction(num, 10), `num ${num}`);
});

/* ============================================================ model: writing decimals */
test('formatVi uses a comma, formatEn a point', () => {
  const table = [[2.45, '2,45', '2.45'], [0.5, '0,5', '0.5'], [0.007, '0,007', '0.007'], [12.5, '12,5', '12.5'], [7, '7', '7'],
    [0, '0', '0'], [100, '100', '100'], [0.25, '0,25', '0.25'], [99999.999, '99 999,999', '99 999.999']];
  for (const [x, vi, en] of table) {
    assert.equal(m.formatVi(x), vi, `formatVi(${x})`);
    assert.equal(m.formatEn(x), en, `formatEn(${x})`);
  }
});

test('formatVi/formatEn: floating-point noise never shows (0,1 + 0,2 is 0,3)', () => {
  assert.equal(0.1 + 0.2 === 0.3, false, 'the trap is real');
  assert.equal(m.formatVi(0.1 + 0.2), '0,3');
  assert.equal(m.formatEn(0.1 + 0.2), '0.3');
  assert.equal(m.formatVi(0.7 + 0.1), '0,8');
  assert.equal(m.formatVi(1.1 * 3), '3,3');
  assert.equal(m.formatVi(0.3 - 0.1), '0,2');
  assert.equal(m.formatEn(4.35 * 100 / 100), '4.35');
  assert.equal(m.formatVi(1 - 0.9), '0,1');
  assert.equal(m.formatVi(2.675 + 0.001), '2,676');
});

test('formatVi/formatEn: groups of three digits in the whole part, separated by a space', () => {
  const table = [[999, '999'], [1000, '1 000'], [10000, '10 000'], [123456, '123 456'], [1234567.891, '1 234 567,891'], [1000000, '1 000 000'], [99999, '99 999']];
  for (const [x, vi] of table) {
    assert.equal(m.formatVi(x), vi, `formatVi(${x})`);
    assert.equal(m.formatEn(x), vi.replace(',', '.'), `formatEn(${x})`);
  }
  assert.equal(m.formatVi(10000.5), '10 000,5');
  assert.equal(m.formatEn(10000.5), '10 000.5');
  // never grouped after the comma
  assert.equal(m.formatVi('0,12345'), '0,12345');
});

test('formatVi/formatEn read strings in either notation and drop trailing zeros', () => {
  assert.equal(m.formatVi('2,5'), '2,5');
  assert.equal(m.formatVi('2.5'), '2,5');
  assert.equal(m.formatEn('2,5'), '2.5');
  assert.equal(m.formatVi('2,50'), '2,5');
  assert.equal(m.formatVi('2,000'), '2');
  assert.equal(m.formatVi('007,5'), '7,5');
  assert.equal(m.formatVi('.5'), '0,5');
  assert.equal(m.formatVi(',5'), '0,5');
  assert.equal(m.formatVi('10 000,5'), '10 000,5');
  assert.equal(m.formatVi('10 000,5'), '10 000,5');
  assert.equal(m.formatVi('0'), '0');
  assert.equal(m.formatVi('0,0'), '0');
  assert.equal(m.formatVi('7'), '7');
  assert.equal(m.formatVi('1 000'), '1 000');
});

test('formatVi/formatEn with places: round half up, or pad with zeros', () => {
  const table = [
    [0.5, 2, '0,50'], [2, 1, '2,0'], [2.456, 2, '2,46'], [2.454, 2, '2,45'], [0.125, 2, '0,13'], [0.995, 2, '1,00'],
    [9.999, 0, '10'], [0.5, 0, '1'], [0.4, 0, '0'], [2.5, 0, '3'], [0.04, 1, '0,0'], [0.05, 1, '0,1'], [99.96, 1, '100,0'],
    [1.0049, 2, '1,00'], [1.005, 2, '1,01'], [3, 3, '3,000'], [0.1, 3, '0,100'], [12.5, 2, '12,50']
  ];
  for (const [x, p, want] of table) assert.equal(m.formatVi(x, p), want, `formatVi(${x}, ${p})`);
  assert.equal(m.formatEn(2.456, 2), '2.46');
  assert.equal(m.formatVi('2,5', 3), '2,500');
  assert.equal(m.formatVi('1 999,999', 2), '2 000,00');
});

test('negative numbers keep their sign, and -0 is just 0', () => {
  assert.equal(m.formatVi(-2.45), '-2,45');
  assert.equal(m.formatEn(-2.45), '-2.45');
  assert.equal(m.formatVi('-0,5'), '-0,5');
  assert.equal(m.formatVi(-1234.5), '-1 234,5');
  assert.equal(m.formatVi(-0.004, 2), '0,00');
  assert.equal(m.formatVi(-0), '0');
  assert.equal(m.formatVi('-0'), '0');
});

test('very small and large numbers do not turn into exponent notation', () => {
  assert.equal(m.formatVi(1e-7), '0,0000001');
  assert.equal(m.formatEn(0.0000005), '0.0000005');
  assert.equal(m.formatVi(1e20), '100 000 000 000 000 000 000');
});

test('formatVi(1e21) works', () => {
  assert.equal(m.formatVi(1e21), '1 000 000 000 000 000 000 000');
});

test('formatVi/formatEn throw on things that are not decimals', () => {
  for (const bad of ['', ' ', 'abc', '1,2,3', '1..2', '--1', ',', '.', '1e5', NaN, Infinity, -Infinity, '12a', '1,2.3']) {
    assert.throws(() => m.formatVi(bad), `formatVi(${String(bad)})`);
  }
});

test('fromThousandths writes a number of thousandths both ways', () => {
  const table = [[2450, '2,45', '2.45'], [0, '0', '0'], [300, '0,3', '0.3'], [7, '0,007', '0.007'], [99999, '99,999', '99.999'],
    [10000, '10', '10'], [12500, '12,5', '12.5'], [250, '0,25', '0.25'], [1, '0,001', '0.001'], [1000, '1', '1'], [9125, '9,125', '9.125']];
  for (const [n, vi, en] of table) assert.deepEqual({ ...m.fromThousandths(n) }, { vi, en }, `${n} thousandths`);
  assert.deepEqual({ ...m.fromThousandths(500, 2) }, { vi: '0,50', en: '0.50' });
  assert.deepEqual({ ...m.fromThousandths(2000, 1) }, { vi: '2,0', en: '2.0' });
  assert.deepEqual({ ...m.fromThousandths(-2450) }, { vi: '-2,45', en: '-2.45' });
});

test('toThousandths is the inverse of fromThousandths for every number the board can show', () => {
  for (let n = 0; n <= m.MAX; n++) {
    const w = m.fromThousandths(n);
    if (m.toThousandths(w.vi) !== n || m.toThousandths(w.en) !== n) assert.fail(`round trip failed at ${n}: ${w.vi}`);
  }
});

test('toThousandths: values, notations, and null when more than 3 decimals are needed', () => {
  assert.equal(m.toThousandths('2,45'), 2450);
  assert.equal(m.toThousandths('2.45'), 2450);
  assert.equal(m.toThousandths(2.45), 2450);
  assert.equal(m.toThousandths('0,007'), 7);
  assert.equal(m.toThousandths('12.5'), 12500);
  assert.equal(m.toThousandths('0,3000'), 300);
  assert.equal(m.toThousandths('0,30'), 300);
  assert.equal(m.toThousandths('0,0001'), null);
  assert.equal(m.toThousandths('0,1234'), null);
  assert.equal(m.toThousandths('-2,45'), -2450);
  assert.equal(m.toThousandths('10 000,5'), 10000500);
  assert.equal(m.toThousandths(0.1 + 0.2), 300);
});

/* ============================================================ model: reading aloud */
test('readVi: whole part, "phẩy", then the decimal part; each 0 right after the comma is "không"', () => {
  const table = [
    ['2,45', 'hai phẩy bốn mươi lăm'],
    ['0,07', 'không phẩy không bảy'],
    ['8,105', 'tám phẩy một trăm linh năm'],
    ['3,07', 'ba phẩy không bảy'],
    ['3,7', 'ba phẩy bảy'],
    ['5,08', 'năm phẩy không tám'],
    ['0,5', 'không phẩy năm'],
    ['0,05', 'không phẩy không năm'],
    ['0,005', 'không phẩy không không năm'],
    ['0,25', 'không phẩy hai mươi lăm'],
    ['0,125', 'không phẩy một trăm hai mươi lăm'],
    ['0,15', 'không phẩy mười lăm'],
    ['0,011', 'không phẩy không mười một'],
    ['0,101', 'không phẩy một trăm linh một'],
    ['3,007', 'ba phẩy không không bảy'],
    ['10,01', 'mười phẩy không một'],
    ['1,5', 'một phẩy năm'],
    ['21,4', 'hai mươi mốt phẩy bốn'],
    ['24,24', 'hai mươi tư phẩy hai mươi tư'],
    ['100,5', 'một trăm phẩy năm'],
    ['2,05', 'hai phẩy không năm'],
    ['0,9', 'không phẩy chín'],
    ['2,3', 'hai phẩy ba'],
    ['2,25', 'hai phẩy hai mươi lăm'],
    ['0,3', 'không phẩy ba'],
    ['9,125', 'chín phẩy một trăm hai mươi lăm'],
    ['12,5', 'mười hai phẩy năm'],
    ['0,001', 'không phẩy không không một'],
    ['0,045', 'không phẩy không bốn mươi lăm'],
    ['1,35', 'một phẩy ba mươi lăm'],
    ['1 005,5', 'một nghìn không trăm linh năm phẩy năm'],
    ['12 345,5', 'mười hai nghìn ba trăm bốn mươi lăm phẩy năm'],
    ['2 000,5', 'hai nghìn phẩy năm'],
    ['0,0', 'không phẩy không'],
    ['7', 'bảy'], ['0', 'không'], ['45', 'bốn mươi lăm'], ['101', 'một trăm linh một'], ['1 000 000', 'một triệu'],
    ['2.45', 'hai phẩy bốn mươi lăm'],
    ['-2,45', 'âm hai phẩy bốn mươi lăm']
  ];
  for (const [s, want] of table) assert.equal(m.readVi(s), want, `readVi(${s})`);
});

test('readEn reads the whole part as a number and the digits after the point one by one', () => {
  const table = [
    ['2,45', 'two point four five'], ['2.45', 'two point four five'], ['12.5', 'twelve point five'], ['0,07', 'zero point zero seven'],
    ['8,105', 'eight point one zero five'], ['0,5', 'zero point five'], ['0,25', 'zero point two five'], ['3,007', 'three point zero zero seven'],
    ['100', 'one hundred'], ['21,4', 'twenty-one point four'], ['10 000,5', 'ten thousand point five'], ['1 000 000', 'one million'],
    ['105', 'one hundred five'], ['0', 'zero'], ['7', 'seven'], ['0,0', 'zero point zero'], ['-2,45', 'minus two point four five'],
    ['1 005,5', 'one thousand five point five'], ['99,999', 'ninety-nine point nine nine nine'], ['13,5', 'thirteen point five'],
    ['40,04', 'forty point zero four'], ['0,30', 'zero point three zero']
  ];
  for (const [s, want] of table) assert.equal(m.readEn(s), want, `readEn(${s})`);
});

test('readVi/readEn accept numbers too, and ignore floating-point noise', () => {
  assert.equal(m.readVi(2.45), 'hai phẩy bốn mươi lăm');
  assert.equal(m.readEn(2.45), 'two point four five');
  assert.equal(m.readVi(0.1 + 0.2), 'không phẩy ba');
  assert.equal(m.readEn(0.1 + 0.2), 'zero point three');
});

test('readings of random decimals are well formed and keep the structure the rules ask for', () => {
  const rnd = seeded(77);
  for (let i = 0; i < 1500; i++) {
    const s = randomDecimal(rnd, ',');
    const vi = m.readVi(s), en = m.readEn(s);
    for (const [t, lang] of [[vi, 'vi'], [en, 'en']]) {
      assert.ok(t.length > 0, `${lang} ${s} not empty`);
      assert.doesNotMatch(t, /undefined|NaN|object/, `${lang} ${s}`);
      assert.doesNotMatch(t, /\s{2}/, `${lang} ${s} double space`);
      assert.equal(t, t.trim(), `${lang} ${s} outer spaces`);
    }
    const hasFrac = s.includes(',');
    assert.equal(vi.includes(' phẩy '), hasFrac, `vi phẩy for ${s}`);
    assert.equal(en.includes(' point '), hasFrac, `en point for ${s}`);
    if (hasFrac) {
      const frac = s.split(',')[1];
      // English: exactly one word per digit after the point
      assert.equal(en.split(' point ')[1].split(' ').length, frac.length, `en digits of ${s}`);
      // Vietnamese: every 0 straight after the comma is a separate "không"
      const lead = /^0*/.exec(frac)[0].length;
      const after = vi.split(' phẩy ')[1];
      assert.ok(after.startsWith('không '.repeat(lead)) || (after === 'không'.repeat(1) && frac === '0'.repeat(frac.length) && lead >= 1) || /^(không ?)+$/.test(after), `vi zeros of ${s}: ${vi}`);
      if (lead < frac.length) assert.doesNotMatch(after.split(' ').slice(lead).join(' '), /^không/, `vi: no extra không after the leading zeros of ${s}`);
      assert.equal(after.split(' ').filter((w, k) => k < lead && w === 'không').length, lead, `vi: ${lead} không in front of ${s}`);
    }
  }
});

test('two different decimals never share one Vietnamese reading', () => {
  const seen = new Map();
  for (let n = 0; n <= 2999; n++) {
    const s = m.fromThousandths(n).vi, r = m.readVi(s);
    assert.ok(!seen.has(r), `${s} and ${seen.get(r)} are both read "${r}"`);
    seen.set(r, s);
  }
});

/* ============================================================ model: places and comparing */
test('places counts the digits after the comma as written', () => {
  const table = [['0,50', 2], ['7', 0], [2.45, 2], ['12,5', 1], ['10 000,125', 3], [0.5, 1], ['5,', 0], [0.1 + 0.2, 1], ['0,000', 3], ['2.4500', 4], [100, 0], ['1,2345', 4]];
  for (const [x, want] of table) assert.equal(m.places(x), want, `places(${x})`);
});

test('compare: the examples of the lesson', () => {
  const table = [
    ['0,25', '0,3', -1], ['0,3', '0,25', 1], ['0,5', '0,50', 0], ['0,50', '0,5', 0], ['2,3', '2,25', 1], ['2,25', '2,3', -1],
    ['9,125', '12,5', -1], ['12,5', '9,125', 1], ['0,7', '0,65', 1], ['0,125', '0,3', -1], ['1,05', '0,5', 1], ['0,05', '0,5', -1],
    ['0,005', '0,05', -1], ['2,4', '2,35', 1], ['9,8', '10,2', -1], ['4,7', '4,70', 0], ['0,5', '0,05', 1], ['1', '1,0', 0],
    ['10', '9', 1], ['9', '10', -1], ['100', '99,999', 1], ['0', '0,0', 0], ['0,001', '0,01', -1], ['0,09', '0,1', -1],
    ['3,14159', '3,1416', -1], ['0,3', '0,3', 0], ['5', '5,001', -1], ['2.3', '2,25', 1], ['10 000', '9 999,9', 1]
  ];
  for (const [a, b, want] of table) assert.equal(m.compare(a, b), want, `compare(${a}, ${b})`);
});

test('compare: negative numbers and zero', () => {
  assert.equal(m.compare('-0,5', '0,2'), -1);
  assert.equal(m.compare('0,2', '-0,5'), 1);
  assert.equal(m.compare('-0,5', '-0,25'), -1);
  assert.equal(m.compare('-0,25', '-0,5'), 1);
  assert.equal(m.compare('-2,3', '-2,25'), -1);
  assert.equal(m.compare('-0', '0'), 0);
  assert.equal(m.compare('-0,0', '0'), 0);
  assert.equal(m.compare('-1', '-1,0'), 0);
  assert.equal(m.compare('-0,001', '0'), -1);
});

test('compare agrees with an exact BigInt reference on thousands of random pairs (any notation)', () => {
  const rnd = seeded(20261204);
  let eq = 0, lt = 0, gt = 0;
  for (let i = 0; i < 6000; i++) {
    const a = randomDecimal(rnd, rnd() < 0.5 ? ',' : '.');
    // a third of the time b is a trailing-zero or digit-tweaked twin of a, so ties and near ties are common
    let b;
    const r = rnd();
    if (r < 0.15) b = a.includes(',') || a.includes('.') ? a + '0' : a + ',0';
    else if (r < 0.3) b = a.replace(/[.,]?0+$/, '') || '0';
    else if (r < 0.5) b = a.slice(0, -1) + String((Number(a.slice(-1)) + 1) % 10);
    else b = randomDecimal(rnd, ',');
    const want = refCompare(a, b);
    assert.equal(m.compare(a, b), want, `compare(${a}, ${b})`);
    assert.equal(m.compare(b, a), 0 - want, `compare(${b}, ${a}) is the opposite`);
    if (want === 0) eq++; else if (want < 0) lt++; else gt++;
  }
  assert.ok(eq > 300 && lt > 1000 && gt > 1000, `the sample covers all three outcomes (${lt}/${eq}/${gt})`);
});

test('compare is a total order: reflexive, antisymmetric, transitive, and sorting agrees with the reference', () => {
  const rnd = seeded(9);
  const list = [];
  for (let i = 0; i < 120; i++) list.push(randomDecimal(rnd, ','));
  for (const a of list) assert.equal(m.compare(a, a), 0, `${a} equals itself`);
  const sorted = [...list].sort(m.compare);
  for (let i = 1; i < sorted.length; i++) assert.ok(refCompare(sorted[i - 1], sorted[i]) <= 0, `${sorted[i - 1]} <= ${sorted[i]}`);
  for (let i = 0; i < 2000; i++) {
    const [a, b, c] = [list[Math.floor(rnd() * 120)], list[Math.floor(rnd() * 120)], list[Math.floor(rnd() * 120)]];
    if (m.compare(a, b) <= 0 && m.compare(b, c) <= 0) assert.ok(m.compare(a, c) <= 0, `transitive ${a} ${b} ${c}`);
  }
});

test('compare matches the thousandths the widget uses internally', () => {
  const vals = [0, 1, 7, 10, 99, 100, 250, 300, 500, 999, 1000, 2250, 2300, 2450, 9125, 12500, 99999];
  for (const x of vals) for (const y of vals) {
    assert.equal(m.compare(m.fromThousandths(x).vi, m.fromThousandths(y).en), Math.sign(x - y), `${x} vs ${y}`);
  }
});

test('firstDiff finds the first place from the left where the numbers differ', () => {
  const same = (got, want, label) => assert.deepEqual(got === null ? null : { ...got }, want, label);
  same(m.firstDiff('0,25', '0,3'), { pow: -1, a: 2, b: 3, neg: false }, '0,25 vs 0,3');
  same(m.firstDiff('2,3', '2,25'), { pow: -1, a: 3, b: 2, neg: false }, '2,3 vs 2,25');
  same(m.firstDiff('9,125', '12,5'), { pow: 1, a: 0, b: 1, neg: false }, '9,125 vs 12,5');
  same(m.firstDiff('1,234', '1,239'), { pow: -3, a: 4, b: 9, neg: false }, '1,234 vs 1,239');
  same(m.firstDiff('0,5', '0,05'), { pow: -1, a: 5, b: 0, neg: false }, '0,5 vs 0,05');
  same(m.firstDiff('5', '50'), { pow: 1, a: 0, b: 5, neg: false }, '5 vs 50');
  same(m.firstDiff('2,05', '2,5'), { pow: -1, a: 0, b: 5, neg: false }, '2,05 vs 2,5');
  same(m.firstDiff('0,10', '0,1'), null, 'trailing zeros are not a difference');
  same(m.firstDiff('0,5', '0,50'), null, '0,5 vs 0,50');
  same(m.firstDiff('7', '7,000'), null, '7 vs 7,000');
  assert.equal(m.firstDiff('0,3', '0,3'), null);
});

test('firstDiff and compare always agree (non-negative numbers)', () => {
  const rnd = seeded(31);
  for (let i = 0; i < 3000; i++) {
    const a = randomDecimal(rnd, ','), b = rnd() < 0.3 ? a + '00' : randomDecimal(rnd, '.');
    const d = m.firstDiff(a, b), c = refCompare(a, b);
    if (c === 0) assert.equal(d, null, `${a} = ${b}`);
    else {
      assert.ok(d, `${a} vs ${b} differ`);
      assert.equal(Math.sign(d.a - d.b), c, `digits at the first difference of ${a} vs ${b}`);
      assert.notEqual(d.a, d.b);
      // every place to the left of the first difference is equal: comparing the numbers cut there gives the same answer
    }
  }
});

test('place, placeOfPow, digitAt, lastPlace', () => {
  assert.deepEqual([...m.PLACES.map((p) => p.id)], ['tens', 'ones', 'tenths', 'hundredths', 'thousandths']);
  assert.deepEqual([...m.PLACES.map((p) => p.th)], [10000, 1000, 100, 10, 1]);
  assert.deepEqual([...m.PLACES.map((p) => p.pow)], [1, 0, -1, -2, -3]);
  for (const p of m.PLACES) {
    assert.equal(m.place(p.id), p);
    assert.equal(m.placeOfPow(p.pow), p);
  }
  assert.equal(m.place('hundreds'), null);
  assert.equal(m.placeOfPow(2), null);
  assert.equal(m.placeOfPow(-4), null);
  // 10 units of a place make 1 unit of the place on its left
  for (let i = 1; i < m.PLACES.length; i++) assert.equal(m.PLACES[i - 1].th, 10 * m.PLACES[i].th);
  // 12,345 -> tens 1, ones 2, tenths 3, hundredths 4, thousandths 5
  assert.deepEqual([...m.PLACES.map((p) => m.digitAt(12345, p.id))], [1, 2, 3, 4, 5]);
  assert.deepEqual([...m.PLACES.map((p) => m.digitAt(2450, p.id))], [0, 2, 4, 5, 0]);
  const last = [[2450, 2], [2000, 0], [2500, 1], [2005, 3], [0, 0], [7, 3], [300, 1], [10, 2], [1, 3], [12340, 2], [99999, 3]];
  for (const [n, want] of last) assert.equal(m.lastPlace(n), want, `lastPlace(${n})`);
  // lastPlace is the number of decimals formatVi needs
  for (let n = 0; n <= 3000; n += 1) assert.equal(m.lastPlace(n), m.places(m.fromThousandths(n).vi), `${n}`);
});

test('picture: whole squares, columns (tenths), cells (hundredths) and slices (thousandths)', () => {
  const table = [
    [2450, { wholes: 2, cols: 4, extra: 5, slices: 0, cells: 45 }],
    [125, { wholes: 0, cols: 1, extra: 2, slices: 5, cells: 12 }],
    [300, { wholes: 0, cols: 3, extra: 0, slices: 0, cells: 30 }],
    [7, { wholes: 0, cols: 0, extra: 0, slices: 7, cells: 0 }],
    [250, { wholes: 0, cols: 2, extra: 5, slices: 0, cells: 25 }],
    [1000, { wholes: 1, cols: 0, extra: 0, slices: 0, cells: 0 }],
    [999, { wholes: 0, cols: 9, extra: 9, slices: 9, cells: 99 }],
    [0, { wholes: 0, cols: 0, extra: 0, slices: 0, cells: 0 }],
    [12500, { wholes: 12, cols: 5, extra: 0, slices: 0, cells: 50 }]
  ];
  for (const [n, want] of table) assert.deepEqual({ ...m.picture(n) }, want, `picture(${n})`);
  for (let n = 0; n <= m.MAX; n += 7) {
    const p = m.picture(n);
    assert.equal(p.wholes * 1000 + p.cols * 100 + p.extra * 10 + p.slices, n, `pieces add up to ${n}`);
    assert.equal(p.cols * 10 + p.extra, p.cells);
  }
});

/* ============================================================ model: + and - in a place */
const digitsOf = (n) => String(n).padStart(5, '0').split('').map(Number);   // [tens, ones, tenths, hundredths, thousandths]

test('step: adding in a place without a carry only raises that digit', () => {
  const r = m.step(2450, 'tenths', 1);
  assert.deepEqual({ ...r }, { n: 2550, carries: 0, borrows: 0, blocked: false });
  assert.deepEqual({ ...m.step(0, 'tenths', 1) }, { n: 100, carries: 0, borrows: 0, blocked: false });
  assert.deepEqual({ ...m.step(0, 'thousandths', 1) }, { n: 1, carries: 0, borrows: 0, blocked: false });
  assert.deepEqual({ ...m.step(0, 'tens', 1) }, { n: 10000, carries: 0, borrows: 0, blocked: false });
  assert.deepEqual({ ...m.step(2450, 'ones', -1) }, { n: 1450, carries: 0, borrows: 0, blocked: false });
});

test('step: ten of a place carry into one of the place on its left', () => {
  assert.deepEqual({ ...m.step(900, 'tenths', 1) }, { n: 1000, carries: 1, borrows: 0, blocked: false });   // 0,9 + 0,1 = 1
  assert.deepEqual({ ...m.step(990, 'hundredths', 1) }, { n: 1000, carries: 2, borrows: 0, blocked: false });   // 0,99 + 0,01 = 1
  assert.deepEqual({ ...m.step(999, 'thousandths', 1) }, { n: 1000, carries: 3, borrows: 0, blocked: false });   // 0,999 + 0,001 = 1
  assert.deepEqual({ ...m.step(9999, 'thousandths', 1) }, { n: 10000, carries: 4, borrows: 0, blocked: false });   // 9,999 + 0,001 = 10
  assert.deepEqual({ ...m.step(9000, 'ones', 1) }, { n: 10000, carries: 1, borrows: 0, blocked: false });   // 9 + 1 = 10
  assert.deepEqual({ ...m.step(2900, 'tenths', 1) }, { n: 3000, carries: 1, borrows: 0, blocked: false });   // 2,9 + 0,1 = 3
  assert.deepEqual({ ...m.step(2990, 'hundredths', 1) }, { n: 3000, carries: 2, borrows: 0, blocked: false });
  assert.deepEqual({ ...m.step(2095, 'hundredths', 1) }, { n: 2105, carries: 1, borrows: 0, blocked: false });   // 2,095 + 0,01 = 2,105: the 9 hundredths carry
});

test('step: breaking one of the place on the left into ten when a place is 0', () => {
  assert.deepEqual({ ...m.step(1000, 'tenths', -1) }, { n: 900, carries: 0, borrows: 1, blocked: false });   // 1 - 0,1 = 0,9
  assert.deepEqual({ ...m.step(1000, 'hundredths', -1) }, { n: 990, carries: 0, borrows: 2, blocked: false });
  assert.deepEqual({ ...m.step(1000, 'thousandths', -1) }, { n: 999, carries: 0, borrows: 3, blocked: false });
  assert.deepEqual({ ...m.step(10000, 'thousandths', -1) }, { n: 9999, carries: 0, borrows: 4, blocked: false });
  assert.deepEqual({ ...m.step(10000, 'ones', -1) }, { n: 9000, carries: 0, borrows: 1, blocked: false });
  assert.deepEqual({ ...m.step(3000, 'tenths', -1) }, { n: 2900, carries: 0, borrows: 1, blocked: false });
  assert.deepEqual({ ...m.step(2050, 'tenths', -1) }, { n: 1950, carries: 0, borrows: 1, blocked: false });
  assert.deepEqual({ ...m.step(2500, 'hundredths', -1) }, { n: 2490, carries: 0, borrows: 1, blocked: false });
});

test('step is blocked below 0 and above 99,999, and then changes nothing', () => {
  for (const [n, id, d] of [[0, 'tenths', -1], [0, 'thousandths', -1], [50, 'tenths', -1], [999, 'ones', -1], [99999, 'thousandths', 1],
    [99000, 'ones', 1], [90000, 'tens', 1], [99900, 'tenths', 1], [99999, 'tens', 1], [5, 'ones', -1]]) {
    assert.deepEqual({ ...m.step(n, id, d) }, { n, carries: 0, borrows: 0, blocked: true }, `${n} ${id} ${d}`);
  }
  // the edges are still reachable
  assert.equal(m.step(99998, 'thousandths', 1).n, 99999);
  assert.equal(m.step(1, 'thousandths', -1).n, 0);
  assert.equal(m.step(89000, 'tens', 1).n, 99000, '89 + 10 = 99 is still allowed');
  assert.equal(m.step(89999, 'tens', 1).n, 99999);
  assert.equal(m.step(90000, 'tens', 1).blocked, true, '90 + 10 = 100 is over the limit');
});

test('step agrees with plain arithmetic for every place and many numbers (carries/borrows counted independently)', () => {
  const rnd = seeded(404);
  for (let i = 0; i < 4000; i++) {
    const n = rnd() < 0.4 ? [0, 9, 90, 99, 900, 990, 999, 9000, 9900, 9990, 9999, 1000, 10000, 20000, 90000, 99999, 1, 10, 100][Math.floor(rnd() * 19)] : Math.floor(rnd() * (m.MAX + 1));
    const p = m.PLACES[Math.floor(rnd() * 5)], delta = rnd() < 0.5 ? 1 : -1;
    const r = m.step(n, p.id, delta), next = n + delta * p.th;
    if (next < 0 || next > m.MAX) {
      assert.deepEqual({ ...r }, { n, carries: 0, borrows: 0, blocked: true }, `${n} ${p.id} ${delta} blocked`);
      continue;
    }
    assert.equal(r.blocked, false);
    assert.equal(r.n, next, `${n} ${p.id} ${delta}`);
    // independent count: consecutive 9s (adding) or 0s (taking away) from this place leftwards
    const d = digitsOf(n), idx = m.PLACES.indexOf(p), stop = delta > 0 ? 9 : 0;
    let k = 0;
    for (let j = idx; j >= 0 && d[j] === stop; j--) k++;
    assert.equal(delta > 0 ? r.carries : r.borrows, k, `${n} ${p.id} ${delta} carry/borrow count`);
    assert.equal(delta > 0 ? r.borrows : r.carries, 0);
    // every place right of the changed one keeps its digit; the changed digit moves by 1 (mod 10)
    const e = digitsOf(r.n);
    for (let j = idx + 1; j < 5; j++) assert.equal(e[j], d[j], `places right of ${p.id} unchanged`);
    assert.equal(e[idx], (d[idx] + delta + 10) % 10);
  }
});

test('step is reversible: add then take away in the same place returns to the start', () => {
  const rnd = seeded(8);
  for (let i = 0; i < 2000; i++) {
    const n = Math.floor(rnd() * (m.MAX + 1)), p = m.PLACES[Math.floor(rnd() * 5)];
    const up = m.step(n, p.id, 1);
    if (up.blocked) continue;
    const back = m.step(up.n, p.id, -1);
    assert.equal(back.n, n, `${n} ${p.id}`);
    assert.equal(back.borrows, up.carries, `the borrow undoes the carry (${n} ${p.id})`);
  }
});

test('10 presses of one place add 1 to the place on its left (10 tenths = 1 whole)', () => {
  for (let i = 1; i < m.PLACES.length; i++) {
    const hi = m.PLACES[i - 1], lo = m.PLACES[i];
    let n = 0, carried = 0;
    for (let k = 0; k < 10; k++) { const r = m.step(n, lo.id, 1); n = r.n; carried += r.carries; }
    assert.equal(n, hi.th, `10 x ${lo.id} = 1 ${hi.id}`);
    assert.equal(carried, 1, 'only the tenth press carries');
  }
});

/* ============================================================ pictures drawn by the model */
test('gridSvg draws as many coloured cells as hundredths, and a thin slice per thousandth', () => {
  const grid = (th, o) => m.gridSvg(0, 0, 200, th, o);
  assert.equal(count(grid(250), CELL_ON), 25);
  assert.equal(count(grid(250), THOU), 0);
  assert.equal(count(grid(125), CELL_ON), 12);
  assert.equal(count(grid(125), THOU), 5);
  assert.equal(count(grid(0), CELL_ON), 0);
  assert.equal(count(grid(1000), CELL_ON), 100);
  assert.equal(count(grid(70), CELL_ON), 7);
  for (let th = 0; th <= 1000; th += 13) {
    const svg = grid(th);
    assert.equal(count(svg, CELL_ON), Math.floor(th / 10), `cells for ${th}`);
    assert.equal(count(svg, THOU), th % 10, `slices for ${th}`);
    assert.equal(count(svg, UNIT_SQ), 1);
  }
  // out of range is clamped
  assert.equal(count(grid(5000), CELL_ON), 100);
  assert.equal(count(grid(-40), CELL_ON), 0);
  // the picture of a number of thousandths is the picture the model describes
  for (const n of [0, 7, 125, 300, 2450, 9125, 12500]) {
    const p = m.picture(n);
    assert.equal(count(grid(n % 1000), CELL_ON), p.cells, `picture(${n})`);
    assert.equal(count(grid(n % 1000), THOU), p.slices, `picture(${n}) slices`);
  }
});

test('gridSvg modes: columns for tenths, one solid square for a whole', () => {
  assert.equal(count(m.gridSvg(0, 0, 200, 300, { mode: 'cols' }), COL_ON), 3);
  assert.equal(count(m.gridSvg(0, 0, 200, 300, { mode: 'cols' }), CELL_ON), 0);
  assert.equal(count(m.gridSvg(0, 0, 200, 500, { mode: 'cols' }), COL_ON), 5);
  assert.equal(count(m.gridSvg(0, 0, 200, 1000, { mode: 'cols' }), COL_ON), 10);
  assert.equal(count(m.gridSvg(0, 0, 200, 0, { mode: 'cols' }), COL_ON), 0);
  assert.equal(count(m.gridSvg(0, 0, 200, 0, { mode: 'solid' }), /class="whole"/g), 1);
  assert.equal(count(m.gridSvg(0, 0, 200, 0, { mode: 'solid' }), CELL_ON), 0);
});

test('tableSvg writes the digits of the number in its columns, left to right', () => {
  const dg = (svg) => [...svg.matchAll(/<text class="dg" data-place="(\w+)"[^>]*>(\d)<\/text>/g)].map((x) => [x[1], x[2]]);
  assert.deepEqual(dg(m.tableSvg([2450])), [['ones', '2'], ['tenths', '4'], ['hundredths', '5'], ['thousandths', '0']]);
  assert.deepEqual(dg(m.tableSvg([12500])), [['tens', '1'], ['ones', '2'], ['tenths', '5'], ['hundredths', '0'], ['thousandths', '0']]);
  assert.deepEqual(dg(m.tableSvg([2450], { places: 2 })).map((x) => x[1]).join(''), '245', 'with places: 2 the thousandths column is only drawn faint, with no digit');
  const rnd = seeded(66);
  for (let i = 0; i < 200; i++) {
    const n = Math.floor(rnd() * (m.MAX + 1)), svg = m.tableSvg([n]);
    const digits = dg(svg).map((x) => x[1]).join('');
    const want = n >= 10000 ? String(n).padStart(5, '0') : String(n).padStart(5, '0').slice(1);
    assert.equal(digits, want, `table digits of ${n}`);
    assert.equal(count(svg, /class="sep"/g), 1, 'one separator per row');
  }
  assert.equal(count(m.tableSvg([250, 300]), /class="sep"/g), 2);
});

test('lineSvg draws one tick per step and one dot per point, at the right place on the line', () => {
  const svg = m.lineSvg(8000, 13000, { y: 50, major: 1000, labels: [8000, 13000], points: [{ th: 9125, color: '#f00', text: 'A' }, { th: 12500, color: '#00f', text: 'B' }] });
  assert.equal(count(svg, /class="tick major"/g), 6);
  assert.equal(count(svg, /class="pt"/g), 2);
  const cx = [...svg.matchAll(/class="pt" cx="([\d.]+)"/g)].map((x) => Number(x[1]));
  // the line runs from x = 20 to x = 380 over 5 units: 72 px per unit
  assert.ok(Math.abs(cx[0] - (20 + 1.125 * 72)) < 0.11, `9,125 at ${cx[0]}`);
  assert.ok(Math.abs(cx[1] - (20 + 4.5 * 72)) < 0.11, `12,5 at ${cx[1]}`);
  const z = m.lineSvg(0, 1000, { y: 50, minor: 100, major: 1000 });
  assert.equal(count(z, /class="tick minor"/g), 9);
  assert.equal(count(z, /class="tick major"/g), 2);
});

/* ============================================================ lesson content: pictures match the words */
test('3/10 = 0,3, 25/100 = 0,25, 7/1000 = 0,007: the pictures colour exactly that many parts', () => {
  const [tenth, hundredth, thousandth, rule] = chainOf('Phân số thập phân');
  assert.equal(count(tenth.svg, COL_ON), 3, '3 columns for 3/10');
  assert.equal(count(tenth.svg, CELL_ON), 0);
  assert.equal(count(hundredth.svg, CELL_ON), 25, '25 cells for 25/100');
  assert.equal(count(hundredth.svg, COL_ON), 0);
  assert.equal(count(thousandth.svg, ZTHOU), 7, '7 slices for 7/1000');
  assert.equal(count(rule.svg, UNIT_SQ), 0);
  // the texts write the same decimals the model gives
  assert.match(tenth.text.vi, /3\/10.*0,3/);
  assert.match(hundredth.text.vi, /25\/100.*0,25/);
  assert.match(thousandth.text.vi, /7\/1000.*0,007/);
  assert.equal(m.fromFraction(3, 10), '0,3');
  assert.equal(m.fromFraction(25, 100), '0,25');
  assert.equal(m.fromFraction(7, 1000), '0,007');
});

test('c-hundredth: the figure shows 7 cells and the correct answer is 0,07', () => {
  const q = checkOf('c-hundredth');
  assert.equal(count(q.figure.svg, CELL_ON), 7);
  assert.equal(count(q.figure.svg, UNIT_SQ), 1);
  assert.equal(correctOf(q).length, 1);
  assert.equal(correctOf(q)[0].text.vi, m.fromFraction(7, 100));
  assert.deepEqual([...q.options.map((o) => o.text.vi)].sort(), [m.fromFraction(7, 10), m.fromFraction(7, 100), m.fromFraction(7, 1000)].sort());
  assert.match(q.prompt.vi, /7\/100/);
});

test('rulers: 1 m is cut into 10 segments (1 dm = 0,1 m), 1 dm into 10 (1 cm = 0,01 m)', () => {
  const [m1, dm1, table] = chainOf('Trên thước 1 mét');
  assert.equal(count(m1.svg, SEG), 10);
  assert.equal(count(m1.svg, SEG_HI), 1);
  assert.equal(count(m1.svg, /data-unit="dm"/g), 10);
  // the zoomed ruler shows the 10 cm of the first dm, next to the 10 dm of the metre
  assert.equal(count(dm1.svg, SEG), 20);
  assert.equal(count(dm1.svg, SEG_HI), 2);
  assert.equal(count(dm1.svg, /data-unit="cm"/g), 10);
  assert.equal(count(dm1.svg, /data-unit="dm"/g), 10);
  assert.equal(m.fromFraction(1, 10), '0,1');
  assert.equal(m.fromFraction(1, 100), '0,01');
  // 2 m 45 cm = 2 m + 4 dm + 5 cm = 2,45 m
  assert.equal(200 + 40 + 5, 245, '2 m + 4 dm + 5 cm = 245 cm');
  assert.deepEqual([...table.svg.matchAll(/class="dg" data-place="(\w+)"[^>]*>(\d)</g)].map((x) => x[2]), ['2', '4', '5']);
  assert.match(table.text.vi, /2,45/);
});

test('the place-value table of 2,45 has the digits 2, 4, 5 and the reading is "hai phẩy bốn mươi lăm"', () => {
  const [tbl, names, ladder, reading] = chainOf('Bảng hàng');
  assert.deepEqual([...tbl.svg.matchAll(/class="dg" data-place="(\w+)"[^>]*>(\d)</g)].map((x) => x[1] + x[2]), ['ones2', 'tenths4', 'hundredths5']);
  assert.equal(count(tbl.svg, /class="sep"/g), 1);
  assert.equal(count(names.svg, COL_ON), 1, '1 column = 0,1');
  assert.equal(count(names.svg, CELL_ON), 1, '1 cell = 0,01');
  assert.equal(count(names.svg, ZTHOU), 1, '1 slice = 0,001');
  assert.equal(count(ladder.svg, /class="head"/g), 5, 'the heads of the five places');
  assert.equal(reading.alt.vi, '2,45 đọc là hai phẩy bốn mươi lăm.');
  assert.equal(m.readVi('2,45'), 'hai phẩy bốn mươi lăm');
  assert.equal(m.readEn('2.45'), 'two point four five');
});

test('0,4 = 0,40: 4 columns and 40 cells colour the same part of the square', () => {
  assert.equal(figures.length, 2);
  const half = figures[0].svg;
  assert.equal(count(half, COL_ON), 4);
  assert.equal(count(half, CELL_ON), 40);
  assert.equal(count(half, UNIT_SQ), 2);
  assert.equal(4 * 10, 40, '4 columns of 10 cells');
  assert.equal(m.compare('0,4', '0,40'), 0);
  // the same figure is used in the summary and on the review card
  const kp = steps.summary.keyPoints.find((k) => /0,4 = 0,40/.test(k.alt.vi));
  assert.equal(count(kp.svg, COL_ON), 4);
  assert.equal(count(kp.svg, CELL_ON), 40);
  const card = steps.review.cards.find((c) => c.id === 'zeros-end');
  assert.equal(count(card.figure.svg, COL_ON), 4);
  assert.equal(count(card.figure.svg, CELL_ON), 40);
});

test('comparing pictures: 0,85 has 85 cells, 0,9 has 90 cells (175 together); 0,165 has 16 cells and 5 slices', () => {
  const items = chainOf('So sánh hai số');
  assert.equal(count(items[2].svg, CELL_ON), 85 + 90);
  assert.equal(count(items[2].svg, UNIT_SQ), 2);
  const fig = figures[1].svg;
  assert.equal(count(fig, CELL_ON), 16 + 40);
  assert.equal(count(fig, THOU), 5);
  assert.equal(count(fig, UNIT_SQ), 2);
  assert.equal(m.compare('0,165', '0,4'), -1);
  assert.deepEqual({ ...m.picture(165) }, { wholes: 0, cols: 1, extra: 6, slices: 5, cells: 16 });
});

test('number lines: 9,125 sits left of 12,5 on the 8 to 13 line; 0,85 is halfway between 0,8 and 0,9', () => {
  const items = chainOf('So sánh hai số');
  const wide = items[0].svg;
  assert.equal(count(wide, /class="tick major"/g), 6, 'ticks 8, 9, 10, 11, 12, 13');
  const cx = [...wide.matchAll(/class="pt" cx="([\d.]+)"/g)].map((x) => Number(x[1]));
  assert.equal(cx.length, 2);
  assert.ok(Math.abs(cx[0] - (20 + (9.125 - 8) * 72)) < 0.11);
  assert.ok(Math.abs(cx[1] - (20 + (12.5 - 8) * 72)) < 0.11);
  assert.ok(cx[0] < cx[1], '9,125 is left of 12,5');
  // 0 to 1: 11 ticks; zoom on 0,8 to 0,9: 2 big and 9 small ticks, 0,85 in the middle, 0,9 at the right end
  const line = items[3].svg;
  assert.equal(count(line, /class="tick major"/g), 11 + 2);
  assert.equal(count(line, /class="tick minor"/g), 9);
  const pts = [...line.matchAll(/class="pt" cx="([\d.]+)"/g)].map((x) => Number(x[1]));
  assert.deepEqual(pts, [200, 360]);
  const ends = [...line.matchAll(/class="tick major" d="M(\d+),179/g)].map((x) => Number(x[1]));
  assert.deepEqual(ends, [40, 360]);
  assert.equal((ends[0] + ends[1]) / 2, pts[0], '0,85 is the midpoint of 0,8 and 0,9');
});

test('the 0,85 and 0,90 table has the digits 0 8 5 and 0 9 0 (written column by column)', () => {
  const tbl = chainOf('So sánh hai số')[1].svg;
  const digits = [...tbl.matchAll(/class="dg" data-place="(\w+)"[^>]*>(\d)</g)].map((x) => x[2]).join('');
  assert.equal(digits, '00' + '89' + '50', 'ones 0,0 / tenths 8,9 / hundredths 5,0');
  assert.equal(count(tbl, /class="sep"/g), 2);
});

test('the summary picture adds up: 25 + 40 cells and 4 columns', () => {
  const f = steps.summary.figure.svg;
  assert.equal(count(f, CELL_ON), 25 + 40);
  assert.equal(count(f, COL_ON), 4);
  assert.equal(count(f, UNIT_SQ), 3);
});

test('review cards: 7 cells for 7/100 and 85 cells against 90 cells', () => {
  const byId = (id) => steps.review.cards.find((c) => c.id === id);
  assert.equal(count(byId('seven-hundredths').figure.svg, CELL_ON), 7);
  assert.equal(count(byId('compare-myth').figure.svg, CELL_ON), 85 + 90);
  assert.equal(steps.review.cards.length, 7);
  assert.match(byId('read-245').back.vi, /Hai phẩy bốn mươi lăm/);
  assert.match(byId('read-245').back.vi, /2\.45/);
  assert.match(byId('read-245').back.vi, /two point four five/);
});

/* ============================================================ lesson content: answers are right */
test('hook: Lan (2,3 m) jumped further than Mai (2,25 m)', () => {
  const h = steps.hook;
  assert.match(h.scenario.vi, /2,3 m/);
  assert.match(h.scenario.vi, /2,25 m/);
  assert.equal(m.compare('2,3', '2,25'), 1);
  assert.match(h.scenario.vi, /Lan.*2,3 m.*Mai.*2,25 m/, 'Lan jumped 2,3 m');
  assert.equal(h.options[h.answer].text.vi, 'Lan');
  assert.equal(h.options[h.answer].text.en, 'Lan');
  assert.equal(h.options.length, 3);
  // the reveal: 2,3 m = 2 m 30 cm, 2,25 m = 2 m 25 cm
  assert.match(h.reveal.vi, /2,3 m là 2 m 30 cm/);
  assert.match(h.reveal.vi, /2,25 m chỉ là 2 m 25 cm/);
  assert.equal(Math.round(2.3 * 100), 230);
  assert.equal(Math.round(2.25 * 100), 225);
});

test('every mcq (hook aside) has exactly one correct option and a feedback for each wrong option', () => {
  const mcqs = [...blocks.filter((b) => b.type === 'check').map((b) => b.question), ...steps.practice.questions, ...steps.apply.questions].filter((q) => q.type === 'mcq');
  assert.equal(mcqs.length, 3 + 5 + 3);
  for (const q of mcqs) {
    assert.equal(correctOf(q).length, 1, `${q.id} has one correct option`);
    assert.ok(q.options.length >= 3 && q.options.length <= 4, `${q.id} option count`);
    for (const o of q.options) {
      assert.ok(o.feedback && o.feedback.vi && o.feedback.en, `${q.id} option "${o.text.vi}" has feedback`);
      assert.ok(o.text.vi && o.text.en);
    }
    const texts = q.options.map((o) => o.text.vi);
    assert.equal(new Set(texts).size, texts.length, `${q.id} options differ`);
  }
});

test('c-read, p-read: c-read picks the reading of 3,07; p-read writes 5,08 from its reading, and names the readings of the wrong numbers', () => {
  const c = checkOf('c-read'), p = practiceOf('p-read');
  assert.match(c.prompt.vi, /3,07/);
  assert.equal(correctOf(c)[0].text.vi, m.readVi('3,07'));
  assert.equal(correctOf(c)[0].text.en, m.readEn('3,07'));
  assert.equal(c.options[1].text.vi, m.readVi('3,7'));
  assert.equal(c.options[1].text.en, m.readEn('3,7'));
  // the prompt is the reading of the right option, in both languages
  assert.equal(correctOf(p)[0].text.vi, '5,08');
  assert.equal(correctOf(p)[0].text.en, '5.08');
  assert.ok(p.prompt.vi.includes(m.readVi('5,08')), 'prompt = readVi(5,08)');
  assert.ok(p.prompt.en.includes(m.readEn('5,08')), 'prompt = readEn(5,08)');
  // the first wrong option forgets the 0; its feedback tells how it is really read
  assert.equal(p.options[1].text.vi, '5,8');
  assert.equal(p.options[1].text.en, '5.8');
  assert.ok(p.options[1].feedback.vi.toLowerCase().includes(m.readVi('5,8')), 'feedback names the reading of 5,8');
  assert.ok(p.options[1].feedback.en.toLowerCase().includes(m.readEn('5,8')), 'feedback names the reading of 5.8');
  assert.equal(p.options[2].text.vi, '5,008');
});

test('c-read, p-read: what the feedback calls "the reading of 3,007 / 5,008" must be that reading', () => {
  const c = checkOf('c-read'), p = practiceOf('p-read');
  assert.match(c.options[2].feedback.vi, /3,007/);
  assert.equal(c.options[2].text.vi, m.readVi('3,007'), 'c-read option 3 text vs readVi(3,007)');
  assert.equal(p.options[2].text.vi, '5,008');
  assert.ok(p.options[2].feedback.vi.toLowerCase().includes(m.readVi('5,008')), 'p-read option 3 feedback vs readVi(5,008)');
  assert.ok(p.options[2].feedback.en.toLowerCase().includes(m.readEn('5,008')), 'p-read option 3 feedback vs readEn(5,008)');
});

test('c-compare: 1,482 and 1,485 first differ in the thousandths; the wrong options are the places that match', () => {
  const q = checkOf('c-compare');
  assert.match(q.prompt.vi, /1,482 với 1,485/);
  const d = m.firstDiff('1,482', '1,485');
  assert.equal(d.pow, -3);
  assert.equal(m.compare('1,482', '1,485'), -1);
  assert.equal(correctOf(q)[0].text.vi, 'hàng phần nghìn');
  assert.match(correctOf(q)[0].feedback.vi, /2 < 5/);
  assert.deepEqual([...q.options.map((o) => o.text.vi)], ['hàng phần nghìn', 'hàng phần trăm', 'hàng phần mười']);
  assert.deepEqual([...q.options.map((o) => o.text.en)], ['thousandths', 'hundredths', 'tenths']);
  assert.equal(m.digitAt(1482, 'hundredths'), 8); assert.equal(m.digitAt(1485, 'hundredths'), 8);
  assert.equal(m.digitAt(1482, 'tenths'), 4); assert.equal(m.digitAt(1485, 'tenths'), 4);
  assert.match(q.options[1].feedback.vi, /chữ số 8/);
  assert.match(q.options[2].feedback.vi, /chữ số 4/);
});

test('p-error: Nam is wrong, and 0,25 < 0,3 although 25 > 3; the way to see it is 0,30 against 0,25', () => {
  const q = practiceOf('p-error');
  assert.ok(25 > 3);
  assert.equal(m.compare('0,25', '0,3'), -1);
  assert.equal(m.compare('0,3', '0,30'), 0);
  assert.ok(25 < 30);
  assert.equal(correctOf(q).length, 1);
  assert.match(correctOf(q)[0].text.vi, /0,30 rồi so 25 với 30/);
  assert.equal(q.options.findIndex((o) => o.correct), 0);
  assert.match(q.options[1].text.vi, /25 với 3$/, 'one option repeats the mistake of Nam');
  assert.equal(m.firstDiff('0,25', '0,3').pow, -1, 'the first difference is the tenths place');
  assert.match(correctOf(q)[0].feedback.vi, /25 phần trăm ít hơn 30 phần trăm/);
});

test('p-zero-end: only the 0 at the end can go (3,20 = 3,2); p-zero-inside: 0,5 -> 0,05 is 10 times smaller', () => {
  const a = practiceOf('p-zero-end'), b = practiceOf('p-zero-inside');
  // take the digit 0 away from every option: exactly the correct one keeps its value
  for (const o of a.options) {
    assert.equal(count(o.text.vi, /0/g), 1, o.text.vi + ' has one 0');
    const cut = o.text.vi.replace('0', '');
    assert.equal(m.compare(o.text.vi, cut) === 0, !!o.correct, o.text.vi + ' -> ' + cut);
    assert.equal(o.text.en, o.text.vi.replace(',', '.'));
  }
  assert.equal(correctOf(a)[0].text.vi, '3,20');
  assert.match(correctOf(a)[0].feedback.vi, /còn 3,2,.*20 phần trăm.*2 phần mười/);
  assert.match(a.options[2].feedback.vi, /còn 32, bé đi 10 lần/);
  assert.equal(320 / 32, 10);
  assert.equal(20 / 100, 2 / 10);
  // 0,5 = 500 thousandths, 0,05 = 50 thousandths: exactly 10 times smaller
  assert.equal(m.toThousandths('0,5') / m.toThousandths('0,05'), 10);
  assert.equal(correctOf(b)[0].text.vi, 'Giảm đi 10 lần');
  assert.match(b.prompt.vi, /0,5.*0,05/);
  assert.match(b.options[2].text.vi, /Gấp 10 lần/);
});

test('p-place: in 8,163 the digit 6 is in the hundredths place', () => {
  const q = practiceOf('p-place');
  assert.match(q.prompt.vi, /8,163/);
  assert.match(q.prompt.vi, /chữ số 6/);
  const n = m.toThousandths('8,163');
  assert.equal(n, 8163);
  const where = m.PLACES.filter((p) => m.digitAt(n, p.id) === 6).map((p) => p.vi);
  assert.deepEqual([...where], ['phần trăm']);
  assert.equal(correctOf(q)[0].text.vi, 'hàng ' + where[0]);
  // the other options are the other places, each named correctly for its digit
  assert.deepEqual([...q.options.map((o) => o.text.vi)].sort(), ['hàng chục', 'hàng phần mười', 'hàng phần nghìn', 'hàng phần trăm']);
  assert.match(correctOf(q)[0].feedback.vi, /1 ở hàng phần mười, 6 ở hàng phần trăm, 3 ở hàng phần nghìn/);
  assert.equal(m.digitAt(n, 'tenths'), 1);
  assert.equal(m.digitAt(n, 'thousandths'), 3);
});

test('p-order: the five numbers are listed from smallest to largest', () => {
  const q = practiceOf('p-order');
  const vals = q.items.map((i) => i.text.vi);
  assert.deepEqual([...vals], ['0,125', '0,25', '0,3', '0,5', '1,05']);
  for (let i = 1; i < vals.length; i++) assert.equal(m.compare(vals[i - 1], vals[i]), -1, `${vals[i - 1]} < ${vals[i]}`);
  q.items.forEach((i) => assert.equal(i.text.en, i.text.vi.replace(',', '.')));
  // the order is not the order of the digits as whole numbers
  assert.notDeepEqual([...vals], [...vals].sort((a, b) => Number(a.replace(',', '')) - Number(b.replace(',', ''))).map(String), 'sanity: a trap exists');
});

test('p-classify: every number is in the right bucket (equal to 0,5 or not)', () => {
  const q = practiceOf('p-classify');
  const value = { '0,50': '0,50', '0,500': '0,500', '5/10': m.fromFraction(5, 10), '50/100': m.fromFraction(50, 100), '0,05': '0,05', '5/100': m.fromFraction(5, 100), '0,005': '0,005' };
  assert.equal(q.items.length, 7);
  for (const it of q.items) {
    assert.ok(it.text.vi in value, `known item ${it.text.vi}`);
    const equal = m.compare(value[it.text.vi], '0,5') === 0;
    assert.equal(it.bucket, equal ? 'same' : 'diff', `${it.text.vi} vs 0,5`);
  }
  assert.deepEqual([...q.buckets.map((b) => b.id)], ['same', 'diff']);
  assert.equal(q.items.filter((i) => i.bucket === 'same').length, 4);
});

test('p-convert: 45/1000 = 0,045, and the wrong answers really are different numbers', () => {
  const q = practiceOf('p-convert');
  assert.match(q.prompt.vi, /45\/1000/);
  assert.equal(q.answer, Number(m.fromFraction(45, 1000).replace(',', '.')));
  assert.equal(q.answer, 45 / 1000);
  assert.equal(q.answer, 0.045);
  assert.equal(q.tolerance, 0);
  const wrong = { 0.45: '45/100', 4.5: '45/10', 0.0045: '45/10000' };
  assert.deepEqual([...q.commonErrors.map((e) => e.value)].sort(), [0.0045, 0.45, 4.5]);
  for (const e of q.commonErrors) {
    assert.notEqual(e.value, q.answer);
    const [num, den] = wrong[e.value].split('/').map(Number);
    assert.equal(num / den, e.value, `${wrong[e.value]} = ${e.value}`);
    assert.ok(e.feedback.vi.length > 10);
  }
});

test('a-melon: 2,45 kg is nearer to 2,5 kg than 2,05 kg is', () => {
  const q = applyOf('a-melon');
  assert.match(q.prompt.vi, /gần 2,5 kg nhất.*[Dd]ưa hấu nặng 2,45 kg, bí ngô nặng 2,05 kg/);
  const want = m.toThousandths('2,5'), melon = want - m.toThousandths('2,45'), pumpkin = want - m.toThousandths('2,05');
  assert.equal(melon, 50); assert.equal(pumpkin, 450);
  assert.ok(melon < pumpkin);
  assert.match(correctOf(q)[0].feedback.vi, /kém 5 phần trăm.*kém tới 45 phần trăm/);
  assert.equal(m.compare('2,45', '2,05'), 1);
  assert.equal(correctOf(q)[0].text.vi, 'Quả dưa hấu');
  assert.equal(q.options[1].text.vi, 'Quả bí ngô');
});

test('a-height: 1 m 35 cm = 1,35 m', () => {
  const q = applyOf('a-height');
  assert.match(q.prompt.vi, /1 m 35 cm/);
  assert.equal(1 + 35 / 100, 1.35);
  assert.equal(q.answer, 1.35);
  assert.equal(q.answer, Number(m.fromFraction(135, 100).replace(',', '.')));
  assert.equal(q.tolerance, 0);
  assert.equal(q.unit.vi, 'm');
  // 1,035 = 1 m 3 dm... the wrong answers are other lengths: 1 m 3,5 cm, 13 m 50 cm, 135 m
  assert.deepEqual([...q.commonErrors.map((e) => e.value)].sort((a, b) => a - b), [1.035, 13.5, 135]);
  for (const e of q.commonErrors) assert.notEqual(e.value, q.answer);
});

test('a-half: 1/2 = 5/10 = 0,5 and its figure does not print 0,5', () => {
  const q = applyOf('a-half');
  assert.equal(1 / 2, 5 / 10);
  assert.equal(correctOf(q)[0].text.vi, m.fromFraction(5, 10));
  assert.equal(0.5, 1 / 2);
  assert.deepEqual([...q.options.map((o) => o.text.vi)], ['0,5', '1,2', '0,2']);
  for (const text of [q.figure.svg, q.figure.alt.vi, q.figure.alt.en]) {
    assert.doesNotMatch(text, /0[,.]5/);
    assert.doesNotMatch(text, />5<|>10<|5\/10/, 'the step 5/10 is not printed either');
  }
  assert.equal(count(q.figure.svg, /class="(?:col|cell)/g), 0, 'no 10-column square to count');
  assert.match(q.figure.svg, /M110,30 A66,66 0 0 1 110,162 Z/, 'exactly half of the circle of radius 66 is there');
  assert.equal(162 - 30, 2 * 66);
  // the wrong options: 0,2 is 2/10, 1,2 is more than 1
  assert.equal(m.compare('1,2', '1'), 1);
  assert.equal(m.fromFraction(2, 10), '0,2');
});

test('a-race: 9,8 s is less time than 10,2 s, so An is faster', () => {
  const q = applyOf('a-race');
  assert.match(q.prompt.vi, /An.*9,8 giây.*Bình.*10,2 giây/);
  assert.equal(m.compare('9,8', '10,2'), -1);
  assert.equal(correctOf(q)[0].text.vi, 'An');
  assert.equal(firstDigitsOk(), true);
  function firstDigitsOk() { return m.firstDiff('9,8', '10,2').pow === 1; }
});

test('apply mission: 1 m 20 cm is 1,2 m', () => {
  assert.match(steps.apply.mission.vi, /1 m 20 cm là 1,2 m/);
  assert.equal(m.formatVi(1 + 20 / 100), '1,2');
});

test('review card: 10 hundredths make 1 tenth; 3/5 = 6/10 = 0,6', () => {
  const byId = (id) => steps.review.cards.find((c) => c.id === id);
  assert.match(byId('ten-make-one').back.vi, /^10 phần trăm/);
  assert.equal(m.step(90, 'hundredths', 1).n, 100);
  assert.match(byId('half-decimal').back.vi, /3\/5 = 6\/10 = 0,6/);
  assert.match(byId('half-decimal').back.vi, /0,6 m, tức 6 dm/);
  assert.match(byId('half-decimal').back.en, /0\.6 m, that is 6 dm/);
  assert.equal(0.6 * 10, 6);
  assert.equal(3 / 5, 0.6);
  assert.match(byId('seven-hundredths').back.vi, /0,7 là 7\/10/);
});

test('summary link: 3/5 = 6/10 = 0,6', () => {
  assert.match(steps.summary.links[0].note.vi, /3\/5 = 6\/10 = 0,6/);
  assert.deepEqual([...steps.summary.links.map((l) => l.lesson)], ['m4-fractions', 'm4-big-numbers']);
  for (const l of steps.summary.links) assert.ok(KL.nodes[l.lesson], `${l.lesson} exists in the manifest`);
});

/* ============================================================ vi has a decimal comma, en a decimal point */
test('the same number is written with a comma in Vietnamese and a point in English', () => {
  // places where the text deliberately talks about the Vietnamese way of writing a number
  const allowed = ['review.cards.3.front', 'review.cards.3.back'];
  const bad = [];
  const walk = (o, path) => {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string' && typeof o.en === 'string') {
      if (allowed.includes(path.replace(/^steps\./, ''))) return;
      for (const n of o.vi.match(/\d+,\d+/g) || []) if (!o.en.includes(n.replace(',', '.'))) bad.push(`${path}: "${n}" is not "${n.replace(',', '.')}" in the English text`);
      for (const n of o.en.match(/\d+,\d+/g) || []) bad.push(`${path}: English text keeps the comma in ${n}`);
      for (const n of o.vi.match(/\d+\.\d+/g) || []) bad.push(`${path}: Vietnamese text uses a point in ${n}`);
      return;
    }
    for (const k of Object.keys(o)) walk(o[k], path ? path + '.' + k : k);
  };
  walk({ steps }, '');
  assert.deepEqual(bad, []);
});

test('the few texts that keep the Vietnamese comma in English say so (how to read the Vietnamese number)', () => {
  assert.doesNotMatch(checkOf('c-read').prompt.en, /3,07|Vietnamese/, 'the English question is about 3.07 read in English');
  assert.match(checkOf('c-read').prompt.en, /3\.07/);
  assert.match(steps.review.cards.find((c) => c.id === 'read-245').front.en, /2,45 in Vietnamese/);
  // and the Vietnamese back of that card shows the English way with a point
  assert.match(steps.review.cards.find((c) => c.id === 'read-245').back.vi, /viết 2\.45/);
});

test('vi/en answer texts of numeric options are the same number in the two notations', () => {
  for (const q of [checkOf('c-hundredth'), checkOf('c-compare'), practiceOf('p-read'), practiceOf('p-zero-end'), applyOf('a-half')]) {
    for (const o of q.options) if (/^\d+,\d+$/.test(o.text.vi)) assert.equal(o.text.en, o.text.vi.replace(',', '.'), q.id);
  }
});

test('explore tasks: the four tasks of the lesson, each completed automatically', () => {
  assert.equal(steps.explore.widget, WIDGET);
  assert.deepEqual([...steps.explore.tasks.map((t) => t.id)], ['three-tenths', 'carry', 'build-245', 'compare']);
  assert.ok(steps.explore.tasks.every((t) => t.auto === true));
  assert.match(steps.explore.tasks[0].text.vi, /3 phần mười/);
  assert.match(steps.explore.tasks[1].text.vi, /0,9.*1 phần mười/);
  assert.match(steps.explore.tasks[2].text.vi, /2,45/);
  assert.match(steps.explore.tasks[3].text.vi, /0,85 và 0,9/);
});

/* ============================================================ the widget runs in a small fake DOM */
function fakeDocument() {
  class Node {
    constructor(tag) { this.tag = tag; this.attrs = {}; this.children = []; this.parent = null; this.listeners = {}; this.style = {}; this._text = null; this._html = ''; this.hidden = false; this.disabled = false; }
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
    get textContent() { return this.children.map((c) => c.textContent).join('') ; }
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
function click(node, target) {
  if (node.disabled) return;
  const ev = { target: target || node, type: 'click' };
  for (let n = node; n; n = n.parent) (n.listeners.click || []).forEach((fn) => fn(ev));
}

/** Mounts the widget in a fresh fake DOM. Returns helpers to press the buttons by role and value. */
function mount() {
  const env = load({});
  env.ctx.document = fakeDocument();
  ['js/i18n.js', 'js/svg.js', 'js/components.js', 'lessons/' + ID + '/widgets.js'].forEach((f) => env.run(f));
  const done = [];
  const host = env.ctx.document.createElement('div');
  const inst = env.ctx.KL.ui.mountWidget(WIDGET, host, { lessonId: ID, done: (id) => done.push(id) });
  assert.ok(inst, 'the widget mounted without throwing');
  assert.deepEqual(env.warnings, [], 'no warnings');
  const role = (r) => findAll(host, (n) => n.attrs['data-role'] === r)[0];
  const api = {
    host, done,
    role,
    text: (r) => role(r).textContent.replace(/\u00a0/g, ' '),
    html: () => findAll(host, (n) => n._html).map((n) => n._html).join(''),
    press: (r, value) => {
      const box = role(r);
      const btn = value === undefined ? box : findAll(box, (n) => n.tag === 'button' && n.attrs['data-value'] === String(value))[0];
      assert.ok(btn, `button ${r}/${value} exists`);
      click(btn);
    },
    /** Makes a number from 0 with the buttons: build(2, 4, 5) = 2,45. */
    build: (ones, tenths, hundredths) => {
      api.press('preset', 0);
      [['ones', ones], ['tenths', tenths], ['hundredths', hundredths]].forEach(([p, k]) => { api.press('place', p); for (let i = 0; i < k; i++) api.plus(); });
    },
    /** The two numbers on screen in compare mode before the guess, Vietnamese style. */
    pair: () => [...api.html().matchAll(/class="vi"[^>]*>([\d,]+)</g)].map((x) => x[1]),
    guess: (v) => api.press('guess', v),
    next: () => click(role('next-pair')),
    svg: () => serialize(findAll(host, (n) => n.tag === 'svg')[0]),
    shown: (r) => { for (let n = role(r); n; n = n.parent) if (n.hidden) return false; return true; },
    plus: () => click(role('plus')),
    minus: () => click(role('minus')),
    pressed: (r) => findAll(role(r), (n) => n.tag === 'button' && n.attrs['aria-pressed'] === 'true').map((n) => n.attrs['data-value'])
  };
  return api;
}

test('widget: starts at 0 with the tenths place chosen, and shows the number in both notations and both readings', () => {
  const w = mount();
  const out = w.text('out');
  assert.match(out, /Viết kiểu Việt/);
  assert.match(out, /không/, 'zero is read');
  assert.deepEqual(w.pressed('place'), ['tenths']);
  assert.deepEqual(w.pressed('mode'), ['one']);
  assert.deepEqual(w.done, []);
  assert.deepEqual(findAll(w.role('preset'), (n) => n.tag === 'button').map((n) => n.attrs['data-value']), ['0', '900'], 'only 0 and 0,9: the child makes 0,3 and 2,45');
  assert.match(w.text('plus'), /Thêm 1 phần mười \(\+0,1\)/);
  assert.match(w.text('plus'), /Add 1 tenth \(\+0\.1\)/);
  assert.match(w.text('minus'), /Bớt 1 phần mười/);
  assert.equal(w.role('place') && w.pressed('place').length, 1);
});

test('widget: three presses of "+" in the tenths place make 0,3 and complete "three-tenths"', () => {
  const w = mount();
  w.plus(); w.plus();
  assert.deepEqual(w.done, [], '0,2 does not complete it');
  assert.match(w.text('out'), /0,2/);
  assert.match(w.text('out'), /không phẩy hai/);
  w.plus();
  assert.deepEqual(w.done, ['three-tenths']);
  const out = w.text('out');
  assert.match(out, /0,3/);
  assert.match(out, /0\.3/);
  assert.match(out, /không phẩy ba/);
  assert.match(out, /zero point three/);
  assert.match(w.text('info'), /tô 3 cột và 0 ô.*tức 30 ô trong 100 ô/);
  assert.match(w.text('info'), /0,3 = 0,30 = 0,300/);
});

test('widget: "-" at 0 is blocked and says why; the number stays 0', () => {
  const w = mount();
  w.minus();
  assert.match(w.text('msg'), /không thể nhỏ hơn 0/);
  assert.match(w.text('msg'), /below 0/);
  assert.deepEqual(w.done, []);
  w.plus();
  assert.doesNotMatch(w.text('msg'), /không thể nhỏ hơn 0/);
});

test('widget: the preset 0,9 plus one tenth carries into the ones place and completes "carry"', () => {
  const w = mount();
  w.press('preset', 900);
  assert.deepEqual(w.pressed('preset'), ['900']);
  assert.match(w.text('out'), /0,9/);
  assert.deepEqual(w.done, []);
  w.plus();
  assert.deepEqual(w.done, ['carry']);
  assert.match(w.text('msg'), /Hàng phần mười đủ 10 rồi, nên đổi thành 1 đơn vị/);
  assert.match(w.text('out'), /Viết kiểu Việt.*1/s);
  assert.match(w.text('out'), /một/);
  assert.match(w.text('out'), /one/);
});

test('widget: carrying in a place on the left of the tenths (or taking away) does not count as the "carry" task', () => {
  const w = mount();
  w.press('place', 'ones');
  for (let i = 0; i < 10; i++) w.plus();            // 9 + 1 carries into the tens, but the task is about decimals crossing the comma
  assert.deepEqual(w.done, [], '10 ones press: no carry task');
  assert.match(w.text('msg'), /đủ 10 rồi, nên đổi thành 1 chục/);
  // 0,9 + 0,01 does not cross the comma either
  const v = mount();
  v.press('preset', 900);
  v.press('place', 'hundredths');
  v.plus();
  assert.deepEqual(v.done, []);
  // taking away across the comma (1 - 0,1) is a borrow, not a carry
  const b = mount();
  b.press('place', 'ones'); b.plus();
  b.press('place', 'tenths'); b.minus();
  assert.deepEqual(b.done, []);
  assert.match(b.text('msg'), /Hàng phần mười đang là 0, nên đổi 1 ở hàng bên trái ra 10 phần mười/);
  assert.match(b.text('out'), /0,9/);
});

test('widget: a carry of several places at once is explained (0,99 + 0,01 = 1)', () => {
  const w = mount();
  w.press('place', 'tenths');
  for (let i = 0; i < 9; i++) w.plus();
  w.press('place', 'hundredths');
  for (let i = 0; i < 9; i++) w.plus();      // 0,99
  assert.match(w.text('out'), /0,99/);
  assert.deepEqual([...w.done], ['three-tenths'], 'passing 0,3 on the way up completed that task');
  w.plus();                                   // 1
  assert.match(w.text('msg'), /Đủ 10 đổi 1, liền 2 lần: 0,99 thành 1/);
  assert.match(w.text('msg'), /10 make 1, 2 times in a row: 0\.99 became 1/);
  assert.deepEqual([...w.done], ['three-tenths', 'carry'], 'the carry reached the ones place');
});

test('widget: building 2,45 (2 ones, 4 tenths, 5 hundredths) completes "build-245" and reads it in both languages', () => {
  const w = mount();
  w.press('place', 'ones'); w.plus(); w.plus();
  w.press('place', 'tenths'); for (let i = 0; i < 4; i++) w.plus();
  assert.deepEqual(w.done.includes('build-245'), false);
  w.press('place', 'hundredths'); for (let i = 0; i < 4; i++) w.plus();
  assert.equal(w.done.includes('build-245'), false, '2,44 is not 2,45');
  assert.match(w.text('out'), /hai phẩy bốn mươi tư/);
  w.plus();
  assert.ok(w.done.includes('build-245'));
  const out = w.text('out');
  assert.match(out, /2,45/);
  assert.match(out, /2\.45/);
  assert.match(out, /hai phẩy bốn mươi lăm/);
  assert.match(out, /two point four five/);
  assert.match(w.text('info'), /tô 4 cột và 5 ô.*tức 45 ô trong 100 ô/);
  assert.match(w.text('info'), /2,45 = 2,450/);
  assert.equal(w.done.filter((x) => x === 'build-245').length >= 1, true);
});

test('widget: no preset completes a task; 0,3 counts only from 0 with three presses in a row of "+1 tenth"', () => {
  const w = mount();
  for (const v of m.PRESETS) { w.press('preset', v); assert.deepEqual(w.done, [], 'preset ' + v); }
  // down from 0,9 to 0,3 is not "+1 tenth, three times"
  for (let i = 0; i < 6; i++) w.minus();
  assert.match(w.text('out'), /0,3/);
  assert.deepEqual(w.done, []);
  w.minus(); w.plus();
  assert.match(w.text('out'), /0,3/);
  assert.deepEqual(w.done, []);
  w.press('preset', 0); w.plus(); w.plus(); w.minus(); w.plus(); w.plus();   // 0,3 again, but not three in a row
  assert.deepEqual(w.done, []);
  w.press('preset', 0); w.plus(); w.plus(); w.plus();
  assert.deepEqual(w.done, ['three-tenths']);
  // 30 hundredths make 0,3 as well, but the task says tenths
  const v = mount();
  v.press('place', 'hundredths');
  for (let i = 0; i < 30; i++) v.plus();
  assert.match(v.text('out'), /0,3/);
  assert.deepEqual(v.done, []);
});

test('widget: clicking a column of the table (data-place) chooses that place', () => {
  const w = mount();
  const svg = findAll(w.host, (n) => n.tag === 'svg')[0];
  const g = svg.children[0];
  click(g, { getAttribute: (k) => (k === 'data-place' ? 'hundredths' : null) });
  assert.deepEqual(w.pressed('place'), ['hundredths']);
  assert.match(w.text('plus'), /Thêm 1 phần trăm \(\+0,01\)/);
  w.plus();
  assert.match(w.text('out'), /0,01/);
  click(g, { getAttribute: () => null });   // a click on a part without a place changes nothing
  assert.deepEqual(w.pressed('place'), ['hundredths']);
});

test('widget: the picture follows the number (cells in the 100-square)', () => {
  const w = mount();
  w.build(2, 4, 5);
  assert.equal(count(w.html(), CELL_ON), 45);
  assert.equal(count(w.html(), /class="one"/g), 2, '2 whole squares');
  assert.equal(count(w.html(), /class="ten"/g), 0);
  w.press('place', 'thousandths'); w.plus(); w.plus(); w.plus();
  assert.equal(count(w.html(), THOU), 3);
  w.press('place', 'tens'); w.plus();
  assert.equal(count(w.html(), /class="ten"/g), 1);
  assert.match(w.text('out'), /12,453/);
});

test('widget: at 99,999 "+" is blocked and the message says the table stops there', () => {
  const w = mount();
  w.press('place', 'tens');
  for (let i = 0; i < 9; i++) w.plus();
  w.press('place', 'ones');
  for (let i = 0; i < 9; i++) w.plus();
  w.press('place', 'tenths'); for (let i = 0; i < 9; i++) w.plus();
  w.press('place', 'hundredths'); for (let i = 0; i < 9; i++) w.plus();
  w.press('place', 'thousandths'); for (let i = 0; i < 9; i++) w.plus();
  assert.match(w.text('out'), /99 999|99,999/);
  w.plus();
  assert.match(w.text('msg'), /chỉ tới 99,999/);
  assert.match(w.text('msg'), /stops at 99\.999/);
  assert.match(w.text('out'), /99,999/);
});

test('widget: compare mode opens on 0,85 and 0,9 and shows no result before the guess; the right guess completes "compare"', () => {
  const w = mount();
  w.press('mode', 'compare');
  assert.deepEqual(w.pressed('mode'), ['compare']);
  assert.deepEqual(w.done, [], 'switching to compare mode alone does not complete compare');
  assert.deepEqual(w.pair(), ['0,85', '0,9']);
  for (const r of ['out', 'info', 'plus', 'target', 'next-pair', 'preset']) assert.equal(w.shown(r), false, r + ' is hidden before the guess');
  assert.equal(w.text('out') + w.text('info'), '');
  assert.doesNotMatch(w.host.textContent + w.html().replace(/<[^>]+>/g, ' '), /[<>=]/, 'no sign anywhere');
  assert.equal(count(w.html(), /#fef9c3|class="tick|class="cell/g), 0, 'no yellow column, no line, no squares');
  assert.deepEqual(w.pressed('guess'), []);
  w.guess('b');
  assert.deepEqual(w.done, ['compare']);
  for (const r of ['out', 'info', 'plus', 'target', 'next-pair']) assert.equal(w.shown(r), true, r + ' is shown after the guess');
  const out = w.text('out');
  assert.match(out, /0,85 < 0,9/);
  assert.match(out, /0,85.*0\.85/);
  assert.match(w.text('info'), /Phần nguyên bằng nhau \(0\)/);
  assert.match(w.text('info'), /Ở hàng phần mười: 8 < 9/);
  assert.match(w.text('info'), /In the tenths place: 8 < 9/);
  assert.match(w.text('msg'), /^Đúng rồi\. Ở hàng phần mười, 8 < 9, nên B lớn hơn\./);
  assert.equal(count(w.html(), CELL_ON), 85 + 90, 'the two 100-squares show 85 and 90 cells');
});

test('widget: every pair shows the right sign and the right reason once it has been guessed', () => {
  const w = mount();
  w.press('mode', 'compare');
  const seen = {};
  for (const p of m.PAIRS) {
    const [a, b] = w.pair(), c = m.compare(a, b);
    assert.equal(m.toThousandths(a), p[0]); assert.equal(m.toThousandths(b), p[1]);
    assert.equal(m.bigger(p), c > 0 ? 'a' : c < 0 ? 'b' : 'eq');
    w.guess('a');
    assert.ok(w.text('out').includes(a + ' ' + (c < 0 ? '<' : c > 0 ? '>' : '=') + ' ' + b), a + ' ' + b);
    seen[a + '|' + b] = w.text('info');
    w.next();
  }
  assert.match(seen['2,3|2,25'], /Phần nguyên bằng nhau \(2\)/);
  assert.match(seen['2,3|2,25'], /Ở hàng phần mười: 3 > 2/, '2,3 vs 2,25: first difference is the tenths: 3 > 2');
  assert.match(seen['9,125|12,5'], /Phần nguyên khác nhau: 9 < 12/);
  assert.match(seen['9,125|12,5'], /whole parts differ: 9 < 12/);
  assert.match(seen['0,6|0,60'], /Hai số bằng nhau/);
  assert.deepEqual(w.pair(), ['0,85', '0,9'], 'after the last pair comes the first one');
  w.guess('b'); w.next(); w.guess('a'); w.next(); w.guess('eq'); w.next(); w.guess('b');
  assert.equal(count(w.html(), /class="tick major"/g) > 0, true, 'a number line is drawn for 9,125 and 12,5');
});

test('widget: editing B in compare mode changes the sign; making them equal says so', () => {
  const w = mount();
  w.press('mode', 'compare');
  w.guess('b');
  w.press('target', 1);
  w.press('place', 'tenths');
  w.minus();                                 // B: 0,9 -> 0,8 : 0,85 > 0,8
  assert.match(w.text('out'), /0,85 > 0,8/);
  w.press('place', 'hundredths');
  w.plus(); w.plus(); w.plus(); w.plus(); w.plus();   // B: 0,8 -> 0,85
  assert.match(w.text('out'), /0,85 = 0,85/);
  assert.match(w.text('info'), /Hai số bằng nhau/);
  w.press('target', 0);
  w.press('place', 'thousandths');
  w.plus();                                  // A: 0,851
  assert.match(w.text('out'), /0,851 > 0,85/);
  assert.match(w.text('info'), /Ở hàng phần nghìn: 1 > 0/);
  // the verdict on the guess is gone (the pair is another one now), and playing with the numbers earns nothing
  assert.equal(w.shown('guess'), false);
  w.press('target', 1);
  assert.doesNotMatch(w.text('msg'), /Đúng rồi|đoán/);
  const v = mount();
  v.press('mode', 'compare'); v.guess('a');
  v.press('target', 1); v.press('place', 'tenths'); v.minus(); v.plus();
  assert.deepEqual(v.done, []);
});

test('widget: a wrong guess shows the result, says how it differs, and needs two right pairs in a row afterwards', () => {
  const w = mount();
  w.press('mode', 'compare');
  w.guess('a');                                        // 0,85 | 0,9
  assert.deepEqual(w.done, []);
  assert.match(w.text('msg'), /Con đoán A lớn hơn\. Ở hàng phần mười, 8 < 9, nên B lớn hơn\. Con thử cặp khác nhé\./);
  assert.match(w.text('msg'), /You guessed: A is bigger\. In the tenths place, 8 < 9, so B is bigger\. Try another pair\./);
  assert.match(w.text('out'), /0,85 < 0,9/);
  w.guess('b'); w.guess('eq');                         // the same pair cannot be guessed again
  assert.deepEqual(w.pressed('guess'), ['a']);
  w.press('mode', 'one'); w.press('mode', 'compare');  // nor by leaving and coming back
  assert.deepEqual(w.pressed('guess'), ['a']);
  w.guess('b');
  assert.deepEqual(w.done, []);
  w.next();                                            // 0,7 | 0,65
  assert.deepEqual(w.pair(), ['0,7', '0,65']);
  assert.equal(w.text('out'), '', 'the new pair starts without a result');
  w.guess('a');
  assert.deepEqual(w.done, [], 'one right pair is not enough after a miss');
  assert.match(w.text('msg'), /Con đoán đúng thêm một cặp nữa nhé/);
  w.next();                                            // 0,6 | 0,60
  w.guess('b');
  assert.deepEqual(w.done, []);
  assert.match(w.text('msg'), /Con đoán B lớn hơn\. Mọi hàng đều giống nhau.*nên hai số bằng nhau/);
  w.next(); w.guess('b');                              // 9,125 | 12,5
  assert.deepEqual(w.done, [], 'the row starts again after the second miss');
  w.next(); w.guess('a');                              // 2,3 | 2,25
  assert.deepEqual(w.done, ['compare']);
});

test('widget: pressing without thinking never completes "compare" after a first miss (one button, or the three in turn, in every order)', () => {
  const B3 = ['a', 'b', 'eq'];
  const orders = [...B3.map((x) => [x]), ...B3.flatMap((x) => B3.filter((y) => y !== x).map((y) => [x, y])), ...B3.flatMap((x) => B3.filter((y) => y !== x).map((y) => [x, y, B3.find((z) => z !== x && z !== y)]))];
  assert.equal(orders.length, 3 + 6 + 6);
  let first = 0;
  for (const o of orders) {
    const w = mount();
    w.press('mode', 'compare');
    for (let i = 0; i < 40; i++) { w.guess(o[i % o.length]); w.next(); }
    if (o[0] === 'b') { first++; assert.equal(w.done[0], 'compare', 'the first guess was right'); }
    else if (o.length !== 2) assert.deepEqual(w.done, [], o.join(' '));
  }
  assert.equal(first, 5);
  // the answers run B, A, equal, B, A, equal...: that is why three in turn can never be right twice in a row unless always right
  assert.deepEqual([...m.PAIRS.map((p) => m.bigger(p))], ['b', 'a', 'eq', 'b', 'a', 'eq', 'b', 'a', 'eq']);
});

test('widget: sweeping every button of the one-number view, in any order, completes neither "three-tenths" nor "build-245" by itself', () => {
  const PL = ['tens', 'ones', 'tenths', 'hundredths', 'thousandths'];
  const perm = (a) => (a.length < 2 ? [a] : a.flatMap((x, i) => perm([...a.slice(0, i), ...a.slice(i + 1)]).map((r) => [x, ...r])));
  for (const order of perm(PL)) {
    const w = mount();
    for (let round = 0; round < 2; round++) {
      for (const p of m.PRESETS) w.press('preset', p);
      for (const p of order) { w.press('place', p); w.plus(); w.minus(); }
    }
    assert.ok(!w.done.includes('three-tenths') && !w.done.includes('build-245') && !w.done.includes('compare'), order.join(' '));
  }
});

test('widget: each task can be done by doing what its text says, in the order of the lesson', () => {
  const w = mount(), texts = steps.explore.tasks.map((t) => t.text.vi);
  assert.match(texts[0], /3 phần mười/);
  w.press('place', 'tenths'); w.plus(); w.plus(); w.plus();        // 0,3
  assert.deepEqual([...new Set(w.done)], ['three-tenths']);
  w.press('preset', 900); w.plus();                                // 0,9 + 1 phần mười
  assert.deepEqual([...new Set(w.done)], ['three-tenths', 'carry']);
  w.build(2, 4, 5);                                                // 2,45
  assert.ok(w.done.includes('build-245'));
  assert.ok(!w.done.includes('compare'));
  assert.match(texts[3], /0,85 và 0,9.*đoán/);
  w.press('mode', 'compare'); w.guess('b');                        // 0,85 and 0,9
  assert.deepEqual([...new Set(w.done)].sort(), [...steps.explore.tasks.map((t) => t.id)].sort());
});

test('widget: messages stay short (35 words) and every state keeps the keyboard buttons labelled in both languages', () => {
  const w = mount();
  w.press('mode', 'compare');
  for (let i = 0; i < 9; i++) for (const g of ['a']) {
    w.guess(g);
    const msg = findAll(w.role('msg'), (n) => n.className === 'vi' || n.className === 'en');
    assert.equal(msg.length, 2);
    for (const n of msg) assert.ok(n.textContent.split(/\s+/).length <= 35, n.textContent);
    w.next();
  }
  for (const v of ['a', 'b', 'eq']) assert.ok(findAll(w.role('guess'), (n) => n.attrs['data-value'] === v)[0].textContent.length > 5);
});

/* ============================================================ pictures: rule 91, exact numbers of cells, no printed answers */
/* ================= Rule 91 on every figure and widget state. Text width = 0.55 x size x characters; VI and shared text >= 21, EN >= 18
 * at width 400; 2 px from all four edges; nested <g translate/scale> measured; no two labels on top of each other in VI, EN or VI+EN mode;
 * coloured <tspan>s inside one line are allowed (no x or dy), turned labels are measured by their four corners;
 * no drawn stroke or shape edge through a label; text shared by both languages carries no vi/en class (css hides it otherwise). ===== */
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
  assert.doesNotMatch(svg, /NaN|undefined|&amp;amp;/, where + ': broken or unmeasured markup');
  assert.doesNotMatch(svg, /<tspan[^>]*\s(?:x|y|dx|dy|font-size)=/, where + ': moved or resized tspan is not measured');
  svg = svg.replace(/<\/?tspan[^>]*>/g, '');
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
      shapes.push({ order: order, kind: tok[2], p: p, l: Math.min.apply(null, xs), r: Math.max.apply(null, xs), t: Math.min.apply(null, ys), b: Math.max.apply(null, ys),
        solid: tok[2] === 'rect' && fill && fill !== 'none' && attr(tok[3], 'fill-opacity') === null });
      return;
    }
    t = shift(top, tok[4]);
    var txt = tok[5].replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
    if (!txt) return;
    var cls = (attr(tok[4], 'class') || '').split(' '), size = t.k * num(tok[4], 'font-size', 0), w = txt.length * 0.55 * size;
    assert.ok(t.m[0] * t.m[3] - t.m[1] * t.m[2] > 0, where + ': mirrored label');
    var u = size / t.k, x = num(tok[4], 'x', 0), y0 = num(tok[4], 'y', 0), wu = w / t.k, anchor = attr(tok[4], 'text-anchor') || 'start';
    var l = anchor === 'middle' ? x - wu / 2 : anchor === 'end' ? x - wu : x, y = place(t, [x, y0])[1];
    var box = [[l, y0 - 0.76 * u], [l + wu, y0 - 0.76 * u], [l + wu, y0 + 0.2 * u], [l, y0 + 0.2 * u]].map(function (q) { return place(t, q); });
    var bx = box.map(function (q) { return q[0]; }), by = box.map(function (q) { return q[1]; });
    texts.push({ txt: txt, y: y, fs: size, l: Math.min.apply(null, bx), r: Math.max.apply(null, bx), t: Math.min.apply(null, by), b: Math.max.apply(null, by), vi: cls.includes('vi'), en: cls.includes('en'), bi: top.bi });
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
    else { var same = t.txt.replace(/\b(km|ha|dm|cm|Lan|Mai|Nam)(?![a-z])/g, ''); assert.ok(!(VN.test(same) || /\d[,.]\d/.test(same) || /[a-z]{2}/.test(same)), name + ': no vi/en class'); }
    if (t.en) assert.ok(!VN.test(t.txt) && !/\d,\d(?!\d\d(?!\d))/.test(t.txt), name + ': Vietnamese in EN');
    assert.ok(t.l >= 2 && t.r <= W - 2, name + ': canvas overflow [' + t.l.toFixed(1) + ', ' + t.r.toFixed(1) + ']');
    assert.ok(t.t >= 2 && t.b <= H - 2, name + ': vertical overflow [' + t.t.toFixed(1) + ', ' + t.b.toFixed(1) + '] of ' + H);
    var back = Math.max.apply(null, [0].concat(shapes.filter(function (s) { return s.solid && s.l <= t.l && s.r >= t.r && s.t <= t.t && s.b >= t.b; }).map(function (s) { return s.order; })));
    var hit = shapes.find(function (s) { return s.order > back && s.p.some(function (q) { return q[0] > t.l + 1 && q[0] < t.r - 1 && q[1] > t.t + 1 && q[1] < t.b - 1; }); });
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
  function text(x, y, s, extra, size) { return '<text x="' + x + '" y="' + y + '" ' + (extra || 'text-anchor="middle"') + ' font-size="' + (size || 21) + '">' + s + '</text>'; }
  function pair(enSize, enY, viSize, vi, en) {
    return '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="' + (viSize || 21) + '">' + (vi || 'Cạnh đáy') + '</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">' + (en || 'Base side') + '</text></g>';
  }
  function bad(s, re) { assert.throws(function () { checkRule91Svg(s, 'neg'); }, re); }
  checkRule91Svg(svg('<rect width="400" height="120" fill="#fff"/><g transform="translate(100 10)">' + pair(18, 65) + '</g>' + text(40, 40, 'AB')), 'pos');
  bad(svg(text(385, 56, 'ABCD')), /canvas overflow/);
  bad(svg(text(15, 56, 'ABCD')), /canvas overflow/);
  bad(svg(text(200, 14, 'ABCD')), /vertical overflow/);
  bad(svg(text(200, 117, 'ABCD')), /vertical overflow/);
  bad(svg('<g transform="translate(180,0)"><g transform="translate(190 0)">' + text(5, 56, 'ABCD', 'text-anchor="start"') + '</g></g>'), /canvas overflow/);
  bad(svg('<g transform="scale(0.8)">' + text(200, 56, 'AB') + '</g>'), /font-size/);
  bad(svg(text(200, 56, 'AB', '', 20)), /font-size 20/);
  bad(svg(pair(17, 65)), /font-size 17/);
  bad(svg(pair(18, 65, 20)), /font-size 20/);
  bad(svg(text(200, 56, 'AB') + text(210, 62, 'CD')), /\(vi\): label overlap/);
  bad(svg(pair(18, 65) + text(100, 72, 'AB')), /\(en\): label overlap/);
  bad(svg(pair(18, 65) + '<g class="bi-svg"><text class="vi" x="100" y="68" text-anchor="middle" font-size="21">Đường cao</text><text class="en" x="100" y="100" text-anchor="middle" font-size="18">Height</text></g>'), /\(both\): label overlap/);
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
  bad(svg(pair(18, 65, 21, '1,2 N', '1,2 N')), /same text twice/);
  bad(svg(pair(18, 65, 21, 'nặng 1,2 N', 'weighs 1,2 N')), /Vietnamese in EN/);
  bad(svg(pair(18, 65, 21, 'DE // BC', 'DE // BC')), /same text twice/);
  bad(svg('<text class="vi" x="200" y="56" text-anchor="middle" font-size="21">DE</text>'), /outside bi-svg/);
  bad(svg('<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="21">3 N</text></g>'), /without both languages/);
  bad(svg(text(200, 56, 'Kênh')), /no vi\/en class/);
  bad(svg(text(200, 56, 'AB'), 480), /width 480/);
  checkRule91Svg(svg('<g transform="rotate(-90 60 60)">' + text(60, 67, '1 km') + '</g>'), 'turned');
  bad(svg('<g transform="rotate(-90 8 60)">' + text(8, 67, '1 km') + '</g>'), /canvas overflow/);
  bad(svg('<g transform="rotate(-90 60 20)">' + text(60, 27, '1 km') + '</g>'), /vertical overflow/);
  bad(svg('<g transform="rotate(-90 60 60)">' + text(60, 67, '1 km') + '</g><path d="M40,50 H90"/>'), /over a drawn path/);
  checkRule91Svg(svg('<text x="200" y="56" text-anchor="middle" font-size="21">2<tspan fill="red">0</tspan></text>'), 'tspan');
  bad(svg('<text x="200" y="56" font-size="21">2<tspan dy="9">0</tspan></text>'), /tspan is not measured/);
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
/** The svg of a mounted widget as text (fake DOM -> markup), so the same checker measures it. */
function serialize(n) {
  if (n.tag === '#text') return n.value;
  return '<' + n.tag + Object.keys(n.attrs).map(function (k) { return ' ' + k + '="' + n.attrs[k] + '"'; }).join('') +
    (n.children.length || n._html || n.tag === 'text' || n.tag === 'g' || n.tag === 'svg' ? '>' + n._html + n.children.map(serialize).join('') + '</' + n.tag + '>' : '/>');
}

test('rule 91: the checker finds every kind of defect', rule91Negatives);

test('rule 91: all figures of the lesson', () => {
  const figs = allSvgs(steps);
  assert.equal(figs.length, 30);
  for (const [where, svg] of figs) checkRule91Svg(svg, where);
});

test('rule 91: the widget in its main states (one number, before and after the guess of every pair)', () => {
  const w = mount();
  checkRule91Svg(w.svg(), 'at 0');
  for (const [o, t, h] of [[0, 3, 0], [2, 4, 5], [9, 9, 9]]) { w.build(o, t, h); checkRule91Svg(w.svg(), [o, t, h].join()); }
  w.press('place', 'thousandths'); w.plus(); w.press('place', 'tens'); w.plus();
  checkRule91Svg(w.svg(), '19,991');
  w.press('mode', 'compare');
  for (const p of m.PAIRS) {
    checkRule91Svg(w.svg(), 'before ' + p);
    w.guess('a');
    checkRule91Svg(w.svg(), 'after ' + p);
    w.next();
  }
});

test('the 100-squares have exactly the stated number of coloured cells and stay readable on a phone (cells of 5 px or more at width 400)', () => {
  for (const [where, svg] of allSvgs(steps)) {
    for (const c of svg.match(/<rect class="cell[^>]*>/g) || []) assert.ok(num(c, 'width', 0) >= 5, where + ': ' + c);
  }
  const line = chainOf('So sánh hai số')[3].svg;
  assert.match(line, /M308,48 H344/, 'the red part of the 0 to 1 line is 0,8 to 0,9');
  assert.equal(20 + 360 * 0.8, 308); assert.equal(20 + 360 * 0.9, 344);
});

test('no hint, wrong answer or picture gives the answer away', () => {
  const height = applyOf('a-height'), conv = practiceOf('p-convert');
  const say = (b) => b.vi + ' ' + b.en;
  for (const b of [height.wrongFeedback, ...height.commonErrors.map((e) => e.feedback)]) assert.doesNotMatch(say(b), /1[,.]35(?!\d)|0[,.]35/);
  for (const b of [conv.wrongFeedback, ...conv.commonErrors.map((e) => e.feedback)].filter(Boolean)) assert.doesNotMatch(say(b), /0[,.]045/);
  for (const t of steps.explore.tasks) assert.doesNotMatch(say(t.text), /B lớn hơn|0,9 lớn hơn|[<>=]/);
});
