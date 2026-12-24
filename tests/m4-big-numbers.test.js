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
  [4080000, 'bốn triệu không trăm tám mươi nghìn', 'four million eighty thousand'],
  [6015000, 'sáu triệu không trăm mười lăm nghìn', 'six million fifteen thousand'],
  [2040500, 'hai triệu không trăm bốn mươi nghìn năm trăm', 'two million forty thousand five hundred'],
  [6020000, 'sáu triệu không trăm hai mươi nghìn', 'six million twenty thousand'],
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
  assert.equal(practiceOf('p-value').figure, undefined, 'p-value shows no board: the child finds the place alone');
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
  for (const lang of ['vi', 'en']) for (const s of [lesson.summary, scenario, steps.hook.prompt, steps.hook.figure.alt]) assert.ok(!s[lang].includes(m.format(3002000)), 'nothing before the hook answer prints it');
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

test('c-read: the correct option is exactly the model reading for 105 000', () => {
  assertReadingQuestion(checkOf('c-read'), 105000);
  assert.ok(checkOf('c-read').prompt.vi.includes(m.format(105000)));
  const read = wrongOf(checkOf('c-read')).map((o) => o.text.vi);
  assert.ok(read.includes(m.readVi(150000)));
  assert.ok(read.includes(m.readVi(1005)));
});

test('p-read: 2 040 500 is read as the model reads it; each wrong option is the number its feedback names', () => {
  const q = practiceOf('p-read');
  assertReadingQuestion(q, 2040500);
  assert.ok(q.prompt.vi.includes(m.format(2040500)) && q.prompt.en.includes(m.format(2040500)));
  assert.equal(wrongOf(q).length, 2);
  wrongOf(q).forEach((o, i) => {
    const n = [2400005, 2004500][i];
    assert.equal(o.text.vi, m.readVi(n));
    assert.equal(o.text.en, m.readEn(n));
    for (const lang of ['vi', 'en']) assert.ok(o.feedback[lang].includes(m.format(n)), 'feedback names ' + n);
  });
  for (const lang of ['vi', 'en']) assert.ok(q.explain[lang].includes(m.groups(2040500).join(' | ')));
});

test('a-sun writes receipt for 4 080 000 matching model reading', () => {
  const q = applyOf('a-sun');
  assert.ok(q.prompt.vi.includes(m.readVi(4080000)));
  assert.ok(q.prompt.en.includes(m.readEn(4080000)));
  assert.equal(correctOf(q).length, 1);
  assert.ok(correctOf(q)[0].text.vi.startsWith(m.format(4080000)));
  for (const o of wrongOf(q)) assert.ok(!o.text.vi.startsWith(m.format(4080000)));
});

test('p-error: "six million twenty thousand" is 6 020 000, not 6 200 000 or 620 000', () => {
  const q = practiceOf('p-error');
  for (const [lang, read] of [['vi', m.readVi], ['en', m.readEn]]) {
    assert.ok(q.prompt[lang].includes(read(6020000)), 'prompt quotes the model reading');
    assert.ok(q.prompt[lang].includes(m.format(6200000)), 'Minh wrote 6 200 000');
    const right = correctOf(q);
    assert.equal(right.length, 1);
    assert.ok(right[0].text[lang].includes(m.format(6020000)));
    const wrong = wrongOf(q);
    assert.ok(wrong.every((o) => !o.text[lang].includes(m.format(6020000))));
    assert.ok(wrong[0].feedback[lang].includes(read(6200000)), 'feedback reads what Minh wrote');
    assert.ok(wrong[1].text[lang].includes(m.format(620000)));
    assert.ok(q.explain[lang].includes(m.groups(6020000).join(' | ')));
  }
  assert.ok(6200000 > 6020000, 'Minh wrote more than Minh heard');
  assert.equal(m.digitAt(6020000, 'tenThousands'), 2);
  assert.equal(m.groups(620000).length, 2, '620 000 has no millions period');
});

test('c-value checks digit value and p-value finds the digit worth 10 000 in 8 614 350', () => {
  const cv = checkOf('c-value'), pv = practiceOf('p-value');
  assert.ok(cv.prompt.vi.includes(m.format(352000)));
  assert.equal(correctOf(cv).length, 1);
  assert.equal(correctOf(cv)[0].text.vi, m.format(300000));
  assert.equal(m.valueOf(352000, 'hundredThousands'), 300000);
  assert.deepEqual([...wrongOf(cv).map((o) => o.text.vi)].sort(), ['3', '3 000', '3 000 000'].sort());

  assert.ok(pv.prompt.vi.includes(m.format(8614350)));
  assert.ok(pv.prompt.en.includes(m.format(8614350)));
  for (const lang of ['vi', 'en']) assert.ok(pv.prompt[lang].includes(m.format(10000)));
  assert.equal(correctOf(pv).length, 1);
  /* every option: the digit, its place and its value come from the model */
  const seen = {};
  pv.options.forEach((o) => {
    const d = Number(o.text.vi.match(/^chữ số (\d)$/)[1]);
    assert.equal(o.text.en, 'the digit ' + d);
    const at = m.PLACES.filter((p) => p.pow < m.length(8614350) && m.digitAt(8614350, p.id) === d);
    assert.equal(at.length, 1, 'the digit ' + d + ' appears once');
    const value = seen[d] = m.valueOf(8614350, at[0].id);
    assert.ok(o.feedback.vi.includes('hàng ' + at[0].vi + ' nên có giá trị ' + m.format(value) + '.'), o.feedback.vi);
    assert.ok(o.feedback.en.includes(at[0].en + ' place, so it is worth ' + m.format(value) + '.'), o.feedback.en);
    assert.equal(Boolean(o.correct), value === 10000);
  });
  assert.deepEqual(seen, { 1: 10000, 4: 4000, 6: 600000, 8: 8000000 });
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

test('a-money: 12 notes of 100 000 make 1 200 000; the picture and its alt do not leak it or the million', () => {
  const q = applyOf('a-money');
  const total = 12 * 100000;
  assert.equal(total, 1200000);
  assert.equal(m.step(900000, 'hundredThousands', 1).n, 1000000);
  assert.equal(m.step(900000, 'hundredThousands', 1).carries, 1);
  assert.equal(correctOf(q).length, 1);
  assert.equal(correctOf(q)[0].text.vi, m.format(total) + ' đồng');
  assert.equal(correctOf(q)[0].text.en, m.format(total) + ' dong');
  assert.deepEqual([...wrongOf(q).map((o) => o.text.vi)], [1020000, 12000000].map((n) => m.format(n) + ' đồng'));
  assert.ok(q.prompt.vi.includes('12 tờ') && q.prompt.en.includes('12 notes'));
  assert.ok(q.explain.vi.endsWith(m.format(total) + '.') && q.explain.en.endsWith(m.format(total) + '.'));
  assert.match(q.figure.svg, /12 tờ × 100 000 đồng/);
  assert.doesNotMatch(q.figure.svg + JSON.stringify(q.figure.alt), /1 [02]\d0 000|12 000 000|1 triệu|1 million|= 1/, 'connect figure hides the answer');
});

test('a-price: in 2 380 000 the digit 8 is in the ten-thousands place', () => {
  const q = applyOf('a-price'), n = 2380000;
  assert.ok(q.prompt.vi.includes(m.format(n)) && q.prompt.en.includes(m.format(n)));
  assert.match(q.prompt.vi, /Chữ số 8 /); assert.match(q.prompt.en, /the digit 8 /);
  assert.equal(m.digitAt(n, 'tenThousands'), 8);
  for (const p of m.PLACES) if (p.id !== 'tenThousands') assert.notEqual(m.digitAt(n, p.id), 8, p.id);
  assert.equal(correctOf(q).length, 1);
  assert.equal(correctOf(q)[0].text.vi, 'hàng ' + m.place('tenThousands').vi);
  assert.equal(correctOf(q)[0].text.en, m.place('tenThousands').en);
  const ids = ['thousands', 'hundredThousands', 'millions'];
  wrongOf(q).forEach((o, i) => {
    assert.equal(o.text.vi, 'hàng ' + m.place(ids[i]).vi);
    assert.equal(o.text.en, m.place(ids[i]).en);
    assert.ok(o.feedback.vi.includes('chữ số ' + m.digitAt(n, ids[i])), 'feedback names the digit in that place');
    assert.ok(o.feedback.en.includes('holds the ' + m.digitAt(n, ids[i])));
  });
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

test('nguồn mở đợt 3: swapping 9 and 4 in 9 460 250 puts the 4 in the millions place', () => {
  assert.equal(lesson.version, 5);
  const q = practiceOf('m4-bn-whatif-swap');
  assert.equal(q.kind, 'what-if');
  const pr = steps.practice.questions;
  assert.equal(pr.indexOf(q), pr.findIndex((x) => x.id === 'p-build') + 1, 'after p-build');
  assert.ok(pr.length <= 8);
  assert.equal(correctOf(q).length, 1);
  const digits = [...q.figure.svg.matchAll(/<text class="digit"[^>]*>(\d)<\/text>/g)].map((x) => x[1]).join('');
  assert.equal(digits, '9460250', 'the picture shows the old number digit by digit');
  const swapped = digits[1] + digits[0] + digits.slice(2);
  assert.equal(swapped, '4960250');
  const value = (str, d) => Number(d) * 10 ** (str.length - 1 - str.indexOf(d));
  assert.equal(value(swapped, '4'), 4000000);
  assert.equal(value(swapped, '9'), 900000);
  assert.ok(q.prompt.vi.includes(m.format(+digits)) && q.prompt.en.includes(m.format(+digits)));
  assert.ok(q.explain.vi.includes(m.format(+swapped)) && q.explain.en.includes(m.format(+swapped)));
  assert.equal(value(digits, '4'), 400000);
  const n = (t) => Number(t.replace(/\s/g, ''));
  assert.equal(n(correctOf(q)[0].text.vi), value(swapped, '4'));
  assert.deepEqual([...wrongOf(q).map((o) => n(o.text.vi))], [value(digits, '4'), value(swapped, '9')]);
  assert.doesNotMatch(q.figure.svg, /4 960 250|4960250|4 000 000/, 'the new number is not shown');
  const xs = [...q.figure.svg.matchAll(/<text class="digit" x="([\d.]+)"/g)].map((x) => +x[1]);
  const circles = [...q.figure.svg.matchAll(/<circle class="swap" cx="([\d.]+)"/g)].map((x) => +x[1]);
  assert.deepEqual(circles, [xs[0], xs[1]], 'the circles sit on the 9 and the 4');
  [...q.figure.svg.matchAll(/<text([^>]*)>/g)].forEach((t) => assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= 22, t[0]));
});

/* ================= Rule 91: EVERY figure of the lesson, measured in VI, EN and VI+EN mode. ViewBox <= 400 wide; VI >= 21, EN >= 18; text width
 * estimated at 0.55 x size x characters; four edges of the canvas (2 px); inside a box the text is at most box width - 16 and stays 6 px off its
 * sides; no two labels on top of each other; no outline (line, circle, path, box edge) running through a label unless the label has a white rim;
 * no English on a dark shape (css/app.css paints it grey); nested <g transform> measured; VI/EN lines >= 1.1 x size apart; a "vi" text always has
 * its "en" partner, and a label that is the same in both languages has no class, so English mode cannot hide it ================= */
const VN91 = /[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i;
const NAMES91 = /\bcm\b/g;   // units are the same in both languages
function mul91(m, n) { return [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]]; }
function pathPoints91(d) {   // absolute and relative M L H V Q C A Z, one point every few px
  const out = [], tk = d.match(/[a-zA-Z]|-?\d*\.?\d+(?:e-?\d+)?/g) || [];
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
    } else if (C === 'A') {   // circular arcs only
      let r = n(); const r2 = n(); n(); const large = n(), sweep = n(), a = ox + n(), b = oy + n(), h = Math.hypot(a - x, b - y) / 2;
      assert.ok(Math.abs(r - r2) < 0.01, 'only circular arcs are measured: ' + d); r = Math.max(r, h);
      const s = (large !== sweep ? 1 : -1) * Math.sqrt(Math.max(0, r * r - h * h)) / (h || 1), cx = (x + a) / 2 - s * (b - y) / 2, cy = (y + b) / 2 + s * (a - x) / 2;
      const t0 = Math.atan2(y - cy, x - cx); let dt = Math.atan2(b - cy, a - cx) - t0; if (sweep && dt < 0) dt += 2 * Math.PI; if (!sweep && dt > 0) dt -= 2 * Math.PI;
      go((t) => [cx + r * Math.cos(t0 + dt * t), cy + r * Math.sin(t0 + dt * t)], Math.abs(dt) * r); x = a; y = b;
    } else assert.fail('path command ' + c + ' in ' + d);
  }
  if (sub.length > 1) out.push(sub);
  return out;
}
function inside91(p, poly) { let on = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const a = poly[i], b = poly[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) on = !on; } return on; }
function dark91(fill) { const m = /^#([0-9a-f]{6})$/i.exec(fill || ''); if (!m) return false; const v = parseInt(m[1], 16); return (0.299 * (v >> 16) + 0.587 * ((v >> 8) & 255) + 0.114 * (v & 255)) < 150; }
function checkRule91Svg(svg, where) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': missing viewBox');
  const W = +vb[1], H = +vb[2];
  assert.doesNotMatch(svg, /&amp;amp;/, where + ': contains &amp;amp;');
  assert.ok(W <= 400, where + ': viewBox width ' + W + ' > 400');
  const attr = (tag, k) => { const x = tag.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return x ? x[1] : null; };
  const num = (tag, k, d) => { const v = parseFloat(attr(tag, k)); return Number.isNaN(v) ? d : v; };
  const shift = (m, tag) => {
    for (const t of (attr(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
      const v = t[2].trim().split(/[\s,]+/).map(Number), a = v[0] * Math.PI / 180;
      if (t[1] === 'translate') m = mul91(m, [1, 0, 0, 1, v[0], v[1] || 0]);
      else if (t[1] === 'scale') m = mul91(m, [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0]);
      else if (t[1] === 'rotate') m = mul91(mul91(mul91(m, [1, 0, 0, 1, v[1] || 0, v[2] || 0]), [Math.cos(a), Math.sin(a), -Math.sin(a), Math.cos(a), 0, 0]), [1, 0, 0, 1, -(v[1] || 0), -(v[2] || 0)]);
      else assert.fail(where + ': transform ' + t[0] + ' is not measured');
    }
    return m;
  };
  const rects = [], texts = [], shapes = [], stack = [{ m: [1, 0, 0, 1, 0, 0], bi: 0 }];
  let biId = 0, order = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<text\b([^>]*)>([\s\S]*?)<\/text>|<(rect|circle|ellipse|line|path|polygon|polyline)\b([^>]*?)\/?>/g)) {
    const top = stack[stack.length - 1]; order++;
    if (tok[0] === '</g>') { stack.pop(); assert.ok(stack.length, where + ': extra </g>'); }
    else if (tok[1] !== undefined) stack.push({ m: shift(top.m, tok[1]), bi: /class="bi-svg/.test(tok[1]) ? ++biId : top.bi });
    else if (tok[4] !== undefined) {
      const a = tok[5], m = shift(top.m, a), g = (k, d) => num(a, k, d === undefined ? 0 : d);
      let subs;
      if (tok[4] === 'rect') {
        const x = g('x'), y = g('y'), w = g('width'), h = g('height');
        subs = pathPoints91('M' + x + ',' + y + ' L' + (x + w) + ',' + y + ' L' + (x + w) + ',' + (y + h) + ' L' + x + ',' + (y + h) + ' Z');
        if (!m[1] && !m[2] && m[0] > 0 && m[3] > 0) rects.push({ x: m[4] + m[0] * x, y: m[5] + m[3] * y, w: m[0] * w, h: m[3] * h });
        if (m[0] * w >= W - 1) continue;
      } else if (tok[4] === 'line') subs = pathPoints91('M' + g('x1') + ',' + g('y1') + ' L' + g('x2') + ',' + g('y2'));
      else if (tok[4] === 'path') subs = pathPoints91(attr(a, 'd'));
      else if (tok[4] === 'polygon' || tok[4] === 'polyline') subs = pathPoints91('M' + attr(a, 'points').trim() + (tok[4] === 'polygon' ? ' Z' : ''));
      else { const rx = g('rx', g('r')), ry = g('ry', g('r')); subs = [Array.from({ length: 73 }, (_, i) => [g('cx') + rx * Math.cos(i * Math.PI / 36), g('cy') + ry * Math.sin(i * Math.PI / 36)])]; }
      subs = subs.map((s) => s.map((p) => [m[0] * p[0] + m[2] * p[1] + m[4], m[1] * p[0] + m[3] * p[1] + m[5]]));
      subs.forEach((s) => s.forEach((p) => assert.ok(p[0] >= -1 && p[0] <= W + 1 && p[1] >= -1 && p[1] <= H + 1, where + ': drawing leaves the canvas at ' + p.map(Math.round))));
      const fill = attr(a, 'fill') || (tok[4] === 'line' ? 'none' : '#000000');
      shapes.push({ order, subs, fill, solid: fill !== 'none' && num(a, 'opacity', 1) === 1 });
    } else {
      const a = tok[2], m = shift(top.m, a), k = m[0], txt = tok[3].replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
      if (!txt) continue;
      assert.ok(Math.abs(m[1]) < 1e-9 && Math.abs(m[2]) < 1e-9 && k > 0 && Math.abs(k - m[3]) < 1e-9, where + ' "' + txt + '": text inside a turned group is not measured');
      const cls = (attr(a, 'class') || '').split(' '), fs = k * num(a, 'font-size', 0), w = txt.length * 0.55 * fs + k * num(a, 'letter-spacing', 0) * (txt.length - 1), x = m[4] + k * num(a, 'x', 0), y = m[5] + k * num(a, 'y', 0);
      const anchor = attr(a, 'text-anchor') || 'start', l = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
      texts.push({ order, txt, x, y, fs, w, l, r: l + w, t: y - 0.76 * fs, b: y + 0.2 * fs, vi: cls.includes('vi'), en: cls.includes('en'), bi: top.bi, rim: /paint-order="stroke"/.test(a) });
    }
  }
  assert.equal(stack.length, 1, where + ': missing </g>');
  for (let id = 1; id <= biId; id++) {
    const all = texts.filter((t) => t.bi === id), v = all.filter((t) => t.vi).pop(), e = all.find((t) => t.en);
    assert.ok((v && e) || all.every((t) => !t.vi && !t.en), where + ': "vi" label without its "en" partner "' + all[0].txt + '"');
    if (v) { assert.notEqual(v.txt, e.txt, where + ': same words, needs no class'); assert.ok(e.y - v.y >= 1.1 * v.fs - 1e-6, where + ': VI-EN gap ' + (e.y - v.y) + ' "' + e.txt + '"'); }
  }
  const boxes = rects.filter((r) => r.w > 40 && r.h > 25 && r.w < W - 1);
  texts.forEach((t) => {
    const name = where + ' "' + t.txt + '"', plain = t.txt.replace(NAMES91, '');
    assert.ok(t.fs >= (t.en ? 18 : 21) - 1e-6, name + ': font-size ' + t.fs);
    assert.ok(t.vi || t.en ? t.bi : true, name + ': vi/en class outside bi-svg');
    if (!t.vi && !t.en) assert.ok(!(VN91.test(plain) || /\d,\d/.test(plain) || /[a-zà-ỹ]{2}/i.test(plain)), name + ': no vi/en class');
    if (t.en) assert.ok(!VN91.test(t.txt) && !/\d,\d(?!\d\d)/.test(t.txt), name + ': Vietnamese or decimal comma in EN');
    if (t.vi) assert.ok(!/\d\.\d(?!\d\d)/.test(t.txt), name + ': decimal point in VI');
    assert.ok(t.l >= 2 && t.r <= W - 2, name + ': canvas overflow [' + t.l.toFixed(1) + ', ' + t.r.toFixed(1) + ']');
    assert.ok(t.t >= 2 && t.b <= H - 2, name + ': vertical overflow y=' + t.y);
    const box = boxes.filter((r) => t.x >= r.x && t.x <= r.x + r.w && t.y >= r.y && t.y <= r.y + r.h).sort((a, b) => a.w * a.h - b.w * b.h)[0];
    if (box) {
      assert.ok(t.w <= box.w - 16 + 1e-6, name + ': box overflow, ' + t.w.toFixed(1) + ' > ' + box.w + ' - 16');
      assert.ok(t.l >= box.x + 6 && t.r <= box.x + box.w - 6, name + ': box overflow [' + t.l.toFixed(1) + ', ' + t.r.toFixed(1) + '] in [' + box.x + ', ' + (box.x + box.w) + ']');
      assert.ok(t.t >= box.y + 2 && t.b <= box.y + box.h - 2, name + ': box top/bottom');
    }
    const mid = [(t.l + t.r) / 2, t.y - 0.35 * t.fs], under = shapes.filter((s) => s.solid && s.order < t.order && s.subs.some((p) => inside91(mid, p))).pop();
    if (t.en && under) assert.ok(!dark91(under.fill), name + ': English on a dark shape ' + under.fill);
    if (!t.rim) shapes.forEach((s) => s.subs.forEach((sub) => sub.forEach((p) => {
      if (p[0] <= t.l + 1 || p[0] >= t.r - 1 || p[1] <= t.y - 0.7 * t.fs || p[1] >= t.y) return;
      const hidden = shapes.some((c) => c.order > s.order && c.order < t.order && c.solid && c.subs.some((q) => inside91(p, q)));
      assert.ok(hidden, name + ': an outline runs through the label at ' + p.map(Math.round));
    })));
  });
  const modes = { vi: (t) => !t.en, en: (t) => !t.vi, both: () => true };
  for (const m of Object.keys(modes)) {
    const on = texts.filter(modes[m]);
    on.forEach((a, i) => on.slice(i + 1).forEach((b) => assert.ok(a.r <= b.l + 1 || b.r <= a.l + 1 || a.b <= b.t + 1 || b.b <= a.t + 1, where + ' (' + m + '): label overlap "' + a.txt + '" x "' + b.txt + '"')));
  }
  return texts;
}
function allSvgs91(root) {   // every svg string below the lesson steps, whatever its key path (block figures, cards, games and open question too)
  const figs = [];
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    for (const [k, c] of Object.entries(v)) {
      if (typeof c === 'string' && c.startsWith('<svg')) figs.push([trail + '.' + k, c]); else walk(c, trail + '.' + ((c && c.id) || k));
    }
  })(root, 'steps');
  return figs;
}
const viTexts91 = (svg) => checkRule91Svg(svg, 'vi').filter((t) => !t.en).map((t) => t.txt);
const enTexts91 = (svg) => checkRule91Svg(svg, 'en').filter((t) => !t.vi).map((t) => t.txt);
function rule91Negatives() {   // at least one failing picture per kind of defect
  const svg = (inner, w) => '<svg viewBox="0 0 ' + (w || 400) + ' 120">' + inner + '</svg>';
  const text = (x, y, s, extra) => '<text x="' + x + '" y="' + y + '" ' + (extra || 'text-anchor="middle"') + ' font-size="21">' + s + '</text>';
  const pair = (enSize, enY, vi, en) => '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="21">' + (vi || 'Nước') + '</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">' + (en || 'Water') + '</text></g>';
  checkRule91Svg(svg('<rect x="100" y="12" width="200" height="90" fill="#ffffff"/><g transform="translate(100 10)">' + pair(18, 65) + '</g>'), 'pos');
  checkRule91Svg(svg('<g transform="translate(90 20) rotate(20) scale(-1 1)"><rect width="60" height="60"/></g>' + text(300, 56, '1234')), 'pos-turned-drawing');
  checkRule91Svg(svg('<line x1="10" y1="50" x2="390" y2="50"/>' + text(200, 56, '18°', 'text-anchor="middle" paint-order="stroke"')), 'pos-rim');
  checkRule91Svg(svg('<g class="bi-svg">' + text(200, 56, '95%') + '</g>'), 'pos-same-words');
  const bad = (s, re) => assert.throws(() => checkRule91Svg(s, 'neg'), re);
  bad(svg(text(385, 56, '1234')), /canvas overflow/);
  bad(svg(text(15, 56, '1234')), /canvas overflow/);
  bad(svg(text(30, 56, '1234', 'text-anchor="end"')), /canvas overflow/);
  bad(svg(text(200, 14, '1234')), /vertical overflow/);
  bad(svg(text(200, 117, '1234')), /vertical overflow/);
  bad(svg('<rect x="20" y="20" width="60" height="60"/>' + text(50, 56, '1234')), /- 16/);
  bad(svg('<rect x="20" y="20" width="100" height="60"/>' + text(100, 56, '1234')), /box overflow \[/);
  bad(svg('<rect x="20" y="20" width="100" height="60"/>' + text(70, 78, '1234')), /box top\/bottom/);
  bad(svg('<g transform="translate(180 0)"><g transform="translate(190 0)">' + text(5, 56, '1234', 'text-anchor="start"') + '</g></g>'), /canvas overflow/);
  bad(svg('<g transform="scale(0.8)">' + text(200, 56, '1234') + '</g>'), /font-size/);
  bad(svg('<g transform="rotate(20)">' + text(200, 56, '1234') + '</g>'), /turned group/);
  bad(svg('<g transform="scale(-1 1)">' + text(-200, 56, '1234') + '</g>'), /turned group/);
  bad(svg(text(200, 56, '1234') + text(220, 62, '5678')), /\(vi\): label overlap/);
  bad(svg(pair(18, 65) + '<g class="bi-svg"><text class="vi" x="300" y="40" text-anchor="middle" font-size="21">Đất</text><text class="en" x="110" y="68" text-anchor="middle" font-size="18">Soil</text></g>'), /\(en\): label overlap/);
  bad(svg(pair(18, 65) + '<g class="bi-svg"><text class="vi" x="110" y="66" text-anchor="middle" font-size="21">Đất</text><text class="en" x="110" y="100" text-anchor="middle" font-size="18">Soil</text></g>'), /\(both\): label overlap/);
  bad(svg('<line x1="10" y1="50" x2="390" y2="50"/>' + text(200, 56, '1234')), /outline runs through/);
  bad(svg('<circle cx="200" cy="80" r="30" fill="#ffffff"/>' + text(200, 56, '1234')), /outline runs through/);
  bad(svg('<circle cx="390" cy="60" r="30"/>'), /leaves the canvas/);
  bad(svg('<rect x="20" y="10" width="200" height="90" fill="#15803d"/>' + pair(18, 65)), /English on a dark shape/);
  bad(svg(pair(16, 65)), /font-size 16/);
  bad(svg(pair(18, 60)), /VI-EN gap/);
  bad(svg(text(200, 56, 'Mưa nhiều')), /no vi\/en class/);
  bad(svg(text(200, 56, '2,5 kg')), /no vi\/en class/);
  bad(svg('<g class="bi-svg"><text class="vi" x="200" y="40" text-anchor="middle" font-size="21">95%</text></g>'), /without its "en" partner/);
  bad(svg(pair(18, 65, '95%', '95%')), /same words/);
  bad(svg(pair(18, 65, '2,5 kg', '2,5 kg nước')), /Vietnamese or decimal comma in EN/);
  bad(svg(pair(18, 65, '2.5 kg', '2.5 kg of water')), /decimal point in VI/);
  bad(svg(text(200, 56, '1234'), 480), /width 480/);
  bad(svg(text(200, 56, '1 &amp;amp; 2')), /amp/);
}

test('Rule 91: every lesson figure and every main widget state passes', () => {
  const figs = allSvgs91(steps);
  assert.equal(figs.length, 29);
  figs.forEach(([where, svg]) => checkRule91Svg(svg, where));
  const words = enTexts91(applyOf('a-money').figure.svg);
  assert.ok(words.includes('12 notes × 100 000 dong') && words.includes('? dong'), 'English mode shows the English words');
  assert.ok(enTexts91(steps.why.blocks.find((b) => b.type === 'figure').svg).includes('32 000'), 'numbers stay visible in English mode');
  for (const n of [0, ...m.PRESETS, 105000, 1000000, 3002000, m.MAX]) for (const hi of [0, 4, 8]) {
    checkRule91Svg('<svg viewBox="0 0 400 132">' + m.boardSvg(n, { y: 4, hi }) + '</svg>', 'widget ' + n + ' place ' + hi);
  }
});

test('Rule 91 validator negative self-tests', rule91Negatives);
