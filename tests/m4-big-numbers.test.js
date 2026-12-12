/* Pure model, picture counts and answer facts for the m4-big-numbers lesson.
 * Checks facts only (readings, counts, answers), not the Vietnamese wording of explanations. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['m4-big-numbers'] });
const m = KL.widgets['m4-big-numbers/place-board'].model;
const lesson = KL.lessons['m4-big-numbers'];
const steps = lesson.steps;
const practiceOf = (id) => steps.practice.questions.find((q) => q.id === id);
const applyOf = (id) => steps.apply.questions.find((q) => q.id === id);
const checkOf = (id) => steps.why.blocks.find((b) => b.type === 'check' && b.question.id === id).question;
const chainOf = (prefix) => steps.why.blocks.find((b) => b.type === 'chain' && b.title.vi.startsWith(prefix)).items;
const correctOf = (q) => q.options.filter((o) => o.correct);
const wrongOf = (q) => q.options.filter((o) => !o.correct);

const TABLE = [
  [21, 'hai mươi mốt', 'twenty-one'],
  [24, 'hai mươi tư', 'twenty-four'],
  [15, 'mười lăm', 'fifteen'],
  [11, 'mười một', 'eleven'],
  [14, 'mười bốn', 'fourteen'],
  [105, 'một trăm linh năm', 'one hundred five'],
  [1001, 'một nghìn không trăm linh một', 'one thousand one'],
  [100500, 'một trăm nghìn năm trăm', 'one hundred thousand five hundred'],
  [105000, 'một trăm linh năm nghìn', 'one hundred five thousand'],
  [3002000, 'ba triệu không trăm linh hai nghìn', 'three million two thousand'],
  [3000200, 'ba triệu hai trăm', 'three million two hundred'],
  [6015000, 'sáu triệu không trăm mười lăm nghìn', 'six million fifteen thousand'],
  [400070192, 'bốn trăm triệu không trăm bảy mươi nghìn một trăm chín mươi hai', null],
  [999999, null, 'nine hundred ninety-nine thousand nine hundred ninety-nine'],
  [0, 'không', 'zero'],
  [150000000, 'một trăm năm mươi triệu', 'one hundred fifty million']
];

test('readVi and readEn give the right reading for the reference table', () => {
  for (const [n, vi, en] of TABLE) {
    if (vi !== null) assert.equal(m.readVi(n), vi, `readVi(${n})`);
    if (en !== null) assert.equal(m.readEn(n), en, `readEn(${n})`);
  }
  assert.equal(m.readVi(999999), 'chín trăm chín mươi chín nghìn chín trăm chín mươi chín');
  assert.equal(m.readEn(400070192), 'four hundred million seventy thousand one hundred ninety-two');
});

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
/* Random numbers with many zeros, 9s, 1s, 4s and 5s so the special reading rules are hit often. */
function randomNumbers(count) {
  const rnd = seeded(20261203);
  const out = [];
  while (out.length < count) {
    const len = 1 + Math.floor(rnd() * 9);
    let s = '';
    for (let i = 0; i < len; i++) {
      const r = rnd();
      s += r < 0.25 ? '0' : r < 0.4 ? '1' : r < 0.5 ? '4' : r < 0.6 ? '5' : String(Math.floor(rnd() * 10));
    }
    out.push(Number(s));
  }
  return out;
}

function assertWellFormed(n) {
  const vi = m.readVi(n), en = m.readEn(n);
  for (const [text, lang] of [[vi, 'vi'], [en, 'en']]) {
    assert.ok(text.length > 0, `${lang} reading of ${n} is not empty`);
    assert.doesNotMatch(text, /undefined|NaN/, `${lang} ${n}`);
    assert.doesNotMatch(text, /\s{2}/, `${lang} ${n} has a double space`);
    assert.equal(text, text.trim(), `${lang} ${n} has outer spaces`);
  }
  assert.doesNotMatch(vi, /mươi (một|năm|bốn)/, `${n}: mốt, lăm, tư after mươi: ${vi}`);
  assert.doesNotMatch(vi, /mười năm/, `${n}: mười lăm: ${vi}`);
  assert.doesNotMatch(vi, /linh (mốt|lăm|tư)/, `${n}: after linh keep một, năm, bốn: ${vi}`);
}

test('every number 0..2000 is read cleanly', () => {
  for (let n = 0; n <= 2000; n++) assertWellFormed(n);
});

test('about 2000 seeded random numbers up to 999 999 999 are read cleanly', () => {
  const nums = randomNumbers(2000);
  assert.equal(nums.length, 2000);
  assert.ok(nums.some((n) => n > 100000000), 'covers nine-digit numbers');
  for (const n of nums) assertWellFormed(n);
  for (const n of [999999999, 100000000, 10000000, 1000000, 999000000, 1000999, 9009009]) assertWellFormed(n);
});

test('zero periods are skipped, and a lower period after a higher one is read with three digits', () => {
  assert.equal(m.readVi(1000000), 'một triệu');
  assert.equal(m.readVi(1005000), 'một triệu không trăm linh năm nghìn');
  assert.equal(m.readVi(1000001), 'một triệu không trăm linh một');
  assert.equal(m.readVi(2000000), 'hai triệu');
  assert.doesNotMatch(m.readVi(3000200), /nghìn/);
  assert.doesNotMatch(m.readEn(3000200), /thousand/);
});

test('digits, digitAt, valueOf, length', () => {
  assert.deepEqual([...m.digits(352000)], [3, 5, 2, 0, 0, 0]);
  assert.deepEqual([...m.digits(0)], [0]);
  assert.deepEqual([...m.digits(7420260)], [7, 4, 2, 0, 2, 6, 0]);
  assert.equal(m.length(0), 1);
  assert.equal(m.length(352000), 6);
  assert.equal(m.length(999999999), 9);
  assert.equal(m.valueOf(352000, 'tenThousands'), 50000);
  assert.equal(m.valueOf(352000, 'hundredThousands'), 300000);
  assert.equal(m.valueOf(352000, 5), 300000);
  assert.equal(m.valueOf(352000, 'hundreds'), 0);
  assert.equal(m.valueOf(7420260, 'hundredThousands'), 400000);
  assert.equal(m.valueOf(7420260, 'millions'), 7000000);
  assert.equal(m.valueOf(2350000, 'hundredThousands'), 300000);
  for (const n of randomNumbers(300)) {
    let sum = 0;
    for (const p of m.PLACES) sum += m.valueOf(n, p.id);
    assert.equal(sum, n, `place values of ${n} add up to it`);
    assert.equal(m.digits(n).join(''), String(n));
    assert.equal(m.valueOf(n, 'hundredMillions') / 100000000, m.digitAt(n, 8));
  }
});

test('format and groups write numbers the SGK way', () => {
  assert.equal(m.format(3002000), '3 002 000');
  assert.equal(m.format(352000), '352 000');
  assert.equal(m.format(0), '0');
  assert.equal(m.format(999), '999');
  assert.equal(m.format(1000), '1 000');
  assert.equal(m.format(999999999), '999 999 999');
  assert.deepEqual([...m.groups(3002000)], ['3', '002', '000']);
  assert.deepEqual([...m.groups(352000)], ['352', '000']);
  assert.deepEqual([...m.groups(105)], ['105']);
  for (const n of randomNumbers(300)) assert.equal(Number(m.format(n).replace(/ /g, '')), n);
});

test('places belong to the right class', () => {
  const expected = ['units', 'units', 'units', 'thousands', 'thousands', 'thousands', 'millions', 'millions', 'millions'];
  expected.forEach((c, pow) => assert.equal(m.classOf(pow), c, `power ${pow}`));
  assert.equal(m.classOf('tenThousands'), 'thousands');
  assert.equal(m.PLACES.length, 9);
});

test('step: ten of a place make one of the place above, and back', () => {
  let r = m.step(999999, 'ones', 1);
  assert.deepEqual({ ...r }, { n: 1000000, carries: 6, borrows: 0, blocked: false });
  r = m.step(1000000, 'ones', -1);
  assert.deepEqual({ ...r }, { n: 999999, carries: 0, borrows: 6, blocked: false });
  r = m.step(9, 'ones', 1);
  assert.deepEqual({ ...r }, { n: 10, carries: 1, borrows: 0, blocked: false });
  r = m.step(10, 'ones', -1);
  assert.deepEqual({ ...r }, { n: 9, carries: 0, borrows: 1, blocked: false });
  r = m.step(352000, 'tenThousands', 1);
  assert.deepEqual({ ...r }, { n: 362000, carries: 0, borrows: 0, blocked: false });
  r = m.step(95000, 'tenThousands', 1);
  assert.deepEqual({ ...r }, { n: 105000, carries: 1, borrows: 0, blocked: false });
  assert.equal(m.step(0, 'ones', -1).blocked, true);
  assert.equal(m.step(0, 'ones', -1).n, 0);
  assert.equal(m.step(5, 'tens', -1).blocked, true);
  assert.equal(m.step(m.MAX, 'ones', 1).blocked, true);
  assert.equal(m.step(m.MAX, 'ones', 1).n, m.MAX);
  assert.equal(m.step(900000000, 'hundredMillions', 1).blocked, true);
  assert.equal(m.MAX, 999999999);
});

test('step always changes the number by exactly one unit of the place', () => {
  const pows = [1, 10, 100, 1000, 10000, 100000, 1000000, 10000000, 100000000];
  for (const n of randomNumbers(300)) {
    m.PLACES.forEach((p, i) => {
      for (const d of [1, -1]) {
        const r = m.step(n, p.id, d);
        const next = n + d * pows[i];
        if (next < 0 || next > m.MAX) assert.equal(r.blocked, true, `${n} ${p.id} ${d}`);
        else { assert.equal(r.blocked, false); assert.equal(r.n, next, `${n} ${p.id} ${d}`); }
      }
    });
  }
});

/* ---------- pictures ---------- */
const count = (svg, re) => (svg.match(re) || []).length;
const RE = {
  unit: /<rect class="unit"/g,
  rod: /<g class="rod"/g,
  flat: /<g class="flat"/g,
  cube: /<g class="cube"/g,
  box: /<rect class="box"/g,
  crate: /<g class="crate"/g,
  box10k: /<rect class="box10k"/g,
  room: /<rect class="room"/g,
  dg: /<text class="dg"/g
};
function assertCounts(figure, name, expected) {
  assert.equal(typeof figure?.svg, 'string', `${name} has an SVG`);
  for (const [object, n] of Object.entries(expected)) {
    assert.equal(count(figure.svg, RE[object]), n, `${name} counts ${object}`);
  }
}

test('"10 make 1" chain draws exactly 10 of one block and 1 of the next', () => {
  const [ones, rods, flats, boxes] = chainOf('Đủ 10');
  assertCounts(ones, '10 units -> rod', { unit: 10, rod: 1, flat: 0, cube: 0, crate: 0 });
  assertCounts(rods, '10 rods -> flat', { rod: 10, flat: 1, unit: 0, cube: 0 });
  assertCounts(flats, '10 flats -> cube', { flat: 10, cube: 1, rod: 0, unit: 0 });
  assertCounts(boxes, '10 boxes -> crate', { box: 10, crate: 1, cube: 0, flat: 0 });
});

test('the place-value pictures draw 9 rooms per board and one digit per digit of the number', () => {
  const [a, b, c, full] = chainOf('Ba ngôi nhà');
  assertCounts(a, 'house chain 1', { room: 3 });
  assertCounts(b, 'house chain 2', { room: 3 });
  assertCounts(c, 'house chain 3', { room: 3 });
  assertCounts(full, '7 420 260 board', { room: 9, dg: m.length(7420260) });
  assert.equal(m.length(7420260), 7);

  const [value, boxes] = chainOf('Giá trị của chữ số');
  assertCounts(value, '352 000 board', { room: 9, dg: m.length(352000) });
  assert.equal(m.length(352000), 6);
  assertCounts(boxes, 'five boxes of 10 000', { box10k: 5 });
  assertCounts(checkOf('c-value').figure, 'c-value board', { room: 9, dg: 6 });
  assertCounts(practiceOf('p-value').figure, 'p-value board', { room: 9, dg: 7 });
});

test('every board in the lesson has whole houses and no more digits than rooms', () => {
  const boardRe = /<rect class="room"/g;
  const all = [];
  const walk = (o) => {
    if (!o || typeof o !== 'object') return;
    if (typeof o.svg === 'string' && count(o.svg, boardRe) > 0) all.push(o.svg);
    for (const v of Object.values(o)) walk(v);
  };
  walk(steps);
  assert.ok(all.length >= 5, 'the lesson shows several boards');
  for (const svg of all) {
    const rooms = count(svg, boardRe);
    assert.ok(rooms === 3 || rooms % 9 === 0, 'a board has 9 rooms (or one house of 3 in the house-by-house chain)');
    assert.ok(count(svg, RE.dg) <= rooms, 'no more digits than rooms');
  }
});

/* ---------- answers agree with the model ---------- */
test('hook: the spoken number is written 3 002 000, never 32 000 or 3 200 000', () => {
  const { scenario, options, answer } = steps.hook;
  assert.ok(scenario.vi.includes(m.readVi(3002000)), 'hook says ba triệu không trăm linh hai nghìn');
  assert.ok(scenario.en.includes(m.readEn(3002000)), 'hook English reading');
  assert.equal(options[answer].text.vi, m.format(3002000));
  options.forEach((o, i) => { if (i !== answer) assert.notEqual(o.text.vi, m.format(3002000)); });
  assert.equal(m.readVi(32000), 'ba mươi hai nghìn');
  assert.equal(m.readVi(3200000), 'ba triệu hai trăm nghìn');
});

function assertReadingQuestion(q, n) {
  const right = correctOf(q);
  assert.equal(right.length, 1, `${q.id} has one correct option`);
  assert.equal(right[0].text.vi, m.readVi(n), `${q.id} correct reading (vi) = readVi(${n})`);
  assert.equal(right[0].text.en, m.readEn(n), `${q.id} correct reading (en) = readEn(${n})`);
  for (const o of wrongOf(q)) {
    assert.notEqual(o.text.vi, m.readVi(n), `${q.id} wrong option equals the true reading (vi)`);
    assert.notEqual(o.text.en, m.readEn(n), `${q.id} wrong option equals the true reading (en)`);
  }
}

test('c-read, p-read and a-sun: the correct option is exactly the model reading', () => {
  assertReadingQuestion(checkOf('c-read'), 105000);
  assertReadingQuestion(practiceOf('p-read'), 6015000);
  assertReadingQuestion(applyOf('a-sun'), 150000000);
  assert.ok(checkOf('c-read').prompt.vi.includes(m.format(105000)));
  assert.ok(practiceOf('p-read').prompt.vi.includes(m.format(6015000)));
  assert.ok(applyOf('a-sun').prompt.vi.includes(m.format(150000000)));
});

test('the distractors of c-read and p-read are real readings of other numbers', () => {
  // 105 000 vs 150 000 and 1 005; 6 015 000 vs 6 150 000 and 6 015
  const read = (q) => wrongOf(q).map((o) => o.text.vi);
  assert.ok(read(checkOf('c-read')).includes(m.readVi(150000)));
  assert.ok(read(checkOf('c-read')).includes(m.readVi(1005)));
  assert.ok(read(practiceOf('p-read')).includes(m.readVi(6150000)));
  assert.ok(read(practiceOf('p-read')).includes(m.readVi(6015)));
  assert.ok(read(applyOf('a-sun')).includes(m.readVi(150000)));
  assert.ok(read(applyOf('a-sun')).includes(m.readVi(15000000)));
});

test('p-error: "two million five thousand" is 2 005 000, not 25 000 or 2 500 000', () => {
  const q = practiceOf('p-error');
  assert.ok(q.prompt.vi.includes(m.readVi(2005000)), 'prompt quotes the model reading');
  assert.ok(q.prompt.en.includes(m.readEn(2005000)), 'English prompt quotes the model reading');
  assert.ok(q.prompt.vi.includes(m.format(25000)), 'Minh wrote 25 000');
  const right = correctOf(q);
  assert.equal(right.length, 1);
  assert.ok(right[0].text.vi.includes(m.format(2005000)), 'correct option gives 2 005 000');
  assert.ok(right[0].text.en.includes(m.format(2005000)));
  const wrong = wrongOf(q).map((o) => o.text.vi).join(' ');
  assert.ok(wrong.includes(m.format(2500000)));
  assert.notEqual(m.readVi(2500000), m.readVi(2005000));
});

test('c-value, p-value: the value of the digit comes from the model', () => {
  const cv = checkOf('c-value'), pv = practiceOf('p-value');
  assert.ok(cv.prompt.vi.includes(m.format(352000)));
  assert.equal(correctOf(cv).length, 1);
  assert.equal(correctOf(cv)[0].text.vi, m.format(300000));
  assert.equal(m.valueOf(352000, 'hundredThousands'), 300000);
  assert.ok(pv.prompt.vi.includes(m.format(7420260)));
  assert.equal(correctOf(pv).length, 1);
  assert.equal(correctOf(pv)[0].text.vi, m.format(400000));
  assert.equal(m.digitAt(7420260, 'hundredThousands'), 4);
  assert.equal(m.valueOf(7420260, 'hundredThousands'), 400000);
  // the other options are the value of the same digit in a wrong place
  const values = wrongOf(pv).map((o) => o.text.vi);
  assert.deepEqual([...values].sort(), ['4', '4 000', '4 000 000'].sort());
  assert.deepEqual([...wrongOf(cv).map((o) => o.text.vi)].sort(), ['3', '3 000', '3 000 000'].sort());
});

test('p-build: 3 million, 5 ten-thousands and 2 ones is 3 050 002', () => {
  const q = practiceOf('p-build');
  assert.equal(q.answer, 3050002);
  assert.equal(3 * 1000000 + 5 * 10000 + 2, 3050002);
  assert.equal(m.valueOf(3050002, 'millions'), 3000000);
  assert.equal(m.valueOf(3050002, 'tenThousands'), 50000);
  assert.equal(m.valueOf(3050002, 'ones'), 2);
  assert.equal(m.format(3050002), '3 050 002');
  for (const e of q.commonErrors) assert.notEqual(e.value, q.answer);
});

test('a-money: 10 notes of 100 000 make 1 000 000 (ten of a place make one above)', () => {
  const q = applyOf('a-money');
  assert.equal(10 * 100000, 1000000);
  assert.equal(m.step(900000, 'hundredThousands', 1).n, 1000000);
  assert.equal(m.step(900000, 'hundredThousands', 1).carries, 1);
  assert.equal(correctOf(q).length, 1);
  assert.ok(correctOf(q)[0].text.vi.startsWith(m.format(1000000)));
  for (const o of wrongOf(q)) assert.ok(!o.text.vi.startsWith(m.format(1000000) + ' '), 'wrong option is another amount');
});

test('a-price: in 2 350 000 the digit 3 is in the hundred-thousands place', () => {
  const q = applyOf('a-price');
  assert.ok(q.prompt.vi.includes(m.format(2350000)));
  assert.equal(m.digitAt(2350000, 'hundredThousands'), 3);
  assert.equal(m.valueOf(2350000, 'hundredThousands'), 300000);
  for (const p of m.PLACES) if (p.id !== 'hundredThousands') assert.notEqual(m.digitAt(2350000, p.id), 3, p.id);
  assert.equal(correctOf(q).length, 1);
  assert.equal(correctOf(q)[0].text.vi, 'hàng ' + m.place('hundredThousands').vi);
  assert.match(correctOf(q)[0].text.en, /^hundred thousands/);
  const wrong = wrongOf(q).map((o) => o.text.vi);
  for (const id of ['thousands', 'tenThousands', 'millions']) assert.ok(wrong.includes('hàng ' + m.place(id).vi), id);
});

test('p-classify and p-order agree with the model places', () => {
  const cls = practiceOf('p-classify');
  const toPlace = (vi) => m.PLACES.find((p) => 'hàng ' + p.vi === vi);
  for (const it of cls.items) {
    const p = toPlace(it.text.vi);
    assert.ok(p, `place ${it.text.vi}`);
    assert.equal(it.bucket, p.cls, it.text.vi);
  }
  assert.equal(cls.items.length, 8);
  const order = practiceOf('p-order').items.map((i) => toPlace(i.text.vi).pow);
  assert.deepEqual([...order], [...order].sort((a, b) => a - b));
});

test('p-carry: 9 ten-thousands plus 1 ten-thousand goes to 0 and adds 1 hundred-thousand', () => {
  const r = m.step(90000, 'tenThousands', 1);
  assert.equal(r.n, 100000);
  assert.equal(r.carries, 1);
  assert.equal(m.digitAt(r.n, 'tenThousands'), 0);
  assert.equal(m.digitAt(r.n, 'hundredThousands'), 1);
  assert.match(correctOf(practiceOf('p-carry'))[0].text.vi, /^Về 0/);
});

test('explore tasks and the numbers they use: 3 002 000 has groups 3, 002, 000', () => {
  const ids = steps.explore.tasks.map((t) => t.id);
  assert.deepEqual([...ids], ['value-5', 'million', 'build-105', 'build-3002']);
  assert.equal(m.valueOf(352000, 'tenThousands'), 50000);
  assert.equal(m.groups(3002000)[2], '000');
  assert.equal(m.groups(3002000)[1], '002');
});

/* Đợt nguồn mở 3 (Illustrative Mathematics K–5, Grade 4 Unit 4 "From Hundredths to Hundred-Thousands", CC BY 4.0, chỉ lấy ý):
 * m4-bn-whatif-swap (bước 5) đổi chỗ chữ số 7 và 4 của p-value. */
test('nguồn mở đợt 3: swapping 7 and 4 in 7 420 260 puts the 4 in the millions place', () => {
  assert.equal(lesson.version, 4);
  const q = practiceOf('m4-bn-whatif-swap');
  assert.equal(q.kind, 'what-if');
  const pr = steps.practice.questions;
  assert.equal(pr.indexOf(q), pr.findIndex((x) => x.id === 'p-build') + 1, 'after p-build');
  assert.ok(pr.length <= 8);
  assert.equal(correctOf(q).length, 1);
  const digits = [...q.figure.svg.matchAll(/<text class="digit"[^>]*>(\d)<\/text>/g)].map((x) => x[1]).join('');
  assert.equal(digits, '7420260', 'the picture shows the old number digit by digit');
  const swapped = digits[1] + digits[0] + digits.slice(2);
  assert.equal(swapped, '4720260');
  const value = (str, d) => Number(d) * 10 ** (str.length - 1 - str.indexOf(d));
  assert.equal(value(swapped, '4'), 4000000);
  assert.equal(value(swapped, '7'), 700000);
  assert.equal(value(digits, '4'), 400000);
  const n = (t) => Number(t.replace(/\s/g, ''));
  assert.equal(n(correctOf(q)[0].text.vi), value(swapped, '4'));
  assert.deepEqual([...wrongOf(q).map((o) => n(o.text.vi))], [value(digits, '4'), value(swapped, '7')]);
  assert.equal(practiceOf('p-value').options.find((o) => o.correct).text.vi, '400 000');
  assert.doesNotMatch(q.figure.svg, /4 720 260|4720260|4 000 000/, 'the new number is not shown');
  const xs = [...q.figure.svg.matchAll(/<text class="digit" x="([\d.]+)"/g)].map((x) => +x[1]);
  const circles = [...q.figure.svg.matchAll(/<circle class="swap" cx="([\d.]+)"/g)].map((x) => +x[1]);
  assert.deepEqual(circles, [xs[0], xs[1]], 'the circles sit on the 7 and the 4');
  [...q.figure.svg.matchAll(/<text([^>]*)>/g)].forEach((t) => assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= 22, t[0]));
});
