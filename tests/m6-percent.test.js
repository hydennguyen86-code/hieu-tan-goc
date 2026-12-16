/* Model, answer cross-checks, picture counts and the widget run for the m6-percent lesson (Toán 6 Bài 31: tỉ số và tỉ số phần trăm).
 * Expected values are worked out here from the maths (integer arithmetic, hand-written readings), not copied from the lesson;
 * pictures are rendered and their shapes counted, the widget is mounted in a small fake DOM. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'm6-percent';
const WIDGET = 'm6-percent/percent-lab';
const { KL } = load({ lessons: [ID] });
const m = KL.widgets[WIDGET].model;
const L = KL.lessons[ID];
const S = L.steps;
const plain = (x) => JSON.parse(JSON.stringify(x));
const P = (id) => S.practice.questions.find((q) => q.id === id);
const A = (id) => S.apply.questions.find((q) => q.id === id);
const C = (id) => S.why.blocks.find((b) => b.type === 'check' && b.question.id === id).question;
const chain = (prefix) => S.why.blocks.find((b) => b.type === 'chain' && b.title.vi.startsWith(prefix)).items;
const callouts = () => S.why.blocks.filter((b) => b.type === 'callout');
const card = (id) => S.review.cards.find((c) => c.id === id);
const correct = (q) => q.options.filter((o) => o.correct);
const count = (svg, re) => (svg.match(re) || []).length;
const close = (a, b, eps) => Math.abs(a - b) <= (eps === undefined ? 1e-6 : eps);
/** First number in a text, "6 750 đồng" -> 6750, "3,2" / "3.2" -> 3.2. */
const num = (s) => parseFloat(String(s).match(/\d+(?: \d{3})*(?:[.,]\d+)?/)[0].replace(/ /g, '').replace(',', '.'));
const money = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

/* tiny SVG readers */
const attrs = (s) => { const o = {}; s.replace(/([\w-]+)="([^"]*)"/g, (_, k, v) => { o[k] = v; return ''; }); return o; };
const rects = (svg) => [...svg.matchAll(/<rect ([^>]*)\/>/g)].map((x) => attrs(x[1]));
const lines = (svg) => [...svg.matchAll(/<line ([^>]*)\/>/g)].map((x) => attrs(x[1]));
const cellsOn = (svg) => rects(svg).filter((r) => r.class === 'pc-on');
const cellsOff = (svg) => rects(svg).filter((r) => r.class === 'pc-off');
const segs = (svg) => rects(svg).filter((r) => r.class === 'pc-seg');
const moneyRects = (svg) => rects(svg).filter((r) => r.class === 'pc-money');
const texts = (svg) => [...svg.matchAll(/<text([^>]*)>([^<]*)<\/text>/g)].map((x) => x[2].replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>'));
const textsLang = (svg, lang) => [...svg.matchAll(/<text([^>]*)>([^<]*)<\/text>/g)].filter((x) => (lang === 'en') === /class="en"/.test(x[1]) || !/class="(vi|en)"/.test(x[1])).map((x) => x[2]);
const W = (r) => Number(r.width);
const X = (r) => Number(r.x);

/* every svg string and every {vi,en} pair of the lesson */
function walk(o, fn) {
  if (o && typeof o === 'object') { fn(o); Object.keys(o).forEach((k) => walk(o[k], fn)); }
}
const SVGS = []; const BIS = [];
walk(L.steps, (o) => {
  if (typeof o.svg === 'string' && !SVGS.includes(o.svg)) SVGS.push(o.svg);
  if ('vi' in o || 'en' in o) BIS.push(o);
});
walk(L, (o) => { if (o !== L.steps && ('vi' in o || 'en' in o) && !BIS.includes(o)) BIS.push(o); });
const allQuestions = () => S.why.blocks.filter((b) => b.type === 'check').map((b) => b.question).concat(S.practice.questions, S.apply.questions);

/* ============================================================ model */
test('model: constants the widget offers', () => {
  assert.deepEqual(plain(m.WHOLES), [100, 200, 80, 40, 500]);
  assert.deepEqual(plain(m.PRICES), [100000, 150000, 200000, 300000]);
  assert.deepEqual(plain(m.OFFS), [10, 15, 20, 25, 50]);
});

test('ratio: the quotient a : b, order matters, null when b = 0 or not numbers', () => {
  assert.equal(m.ratio(15, 30), 0.5);
  assert.equal(m.ratio(30, 15), 2);
  assert.equal(m.ratio(30, 200), 0.15);
  assert.equal(m.ratio(0, 5), 0);
  assert.equal(m.ratio(5, 0), null);
  assert.equal(m.ratio(0, 0), null);
  assert.equal(m.ratio('6', 9), null);
  assert.equal(m.ratio(NaN, 9), null);
  assert.equal(m.ratio(Infinity, 9), null);
  assert.ok(close(m.ratio(6, 9), 2 / 3, 1e-8));
  assert.ok(close(m.ratio(1, 3), 1 / 3, 1e-8));
  assert.equal(m.ratio(-6, 3), -2);
  // a : b and b : a multiply to 1
  [[15, 30], [6, 9], [30, 200], [7, 4]].forEach(([a, b]) => assert.ok(close(m.ratio(a, b) * m.ratio(b, a), 1, 1e-6), a + ':' + b));
});

test('simplest: whole numbers in lowest terms, positive denominator', () => {
  assert.deepEqual(plain(m.simplest(6, 9)), [2, 3]);
  assert.deepEqual(plain(m.simplest(9, 6)), [3, 2]);
  assert.deepEqual(plain(m.simplest(6, 15)), [2, 5]);
  assert.deepEqual(plain(m.simplest(30, 200)), [3, 20]);
  assert.deepEqual(plain(m.simplest(15, 30)), [1, 2]);
  assert.deepEqual(plain(m.simplest(10, 40)), [1, 4]);
  assert.deepEqual(plain(m.simplest(0, 5)), [0, 1]);
  assert.deepEqual(plain(m.simplest(-6, 9)), [-2, 3]);
  assert.deepEqual(plain(m.simplest(6, -9)), [-2, 3]);
  assert.deepEqual(plain(m.simplest(7, 7)), [1, 1]);
  assert.equal(m.simplest(5, 0), null);
  assert.equal(m.simplest(1.5, 3), null);
  assert.equal(m.simplest(3, 1.5), null);
  assert.equal(m.simplest('3', 6), null);
  // exhaustive: result is the same fraction, coprime
  const g = (a, b) => (b ? g(b, a % b) : Math.abs(a));
  for (let a = -12; a <= 12; a++) for (let b = -12; b <= 12; b++) {
    const r = m.simplest(a, b);
    if (b === 0) { assert.equal(r, null); continue; }
    assert.ok(r[1] > 0, a + '/' + b); assert.equal(r[0] * b, r[1] * a, a + '/' + b);
    assert.equal(g(r[0], r[1]), r[0] === 0 ? 1 : 1, a + '/' + b);
  }
});

test('convert: units of one kind only, results exact (no floating dust)', () => {
  assert.equal(m.convert(2, 'm', 'cm'), 200);
  assert.equal(m.convert(200, 'cm', 'm'), 2);
  assert.equal(m.convert(30, 'cm', 'm'), 0.3);
  assert.equal(m.convert(1.5, 'l', 'ml'), 1500);
  assert.equal(m.convert(600, 'ml', 'l'), 0.6);
  assert.equal(m.convert(1, 'km', 'm'), 1000);
  assert.equal(m.convert(3, 'dm', 'cm'), 30);
  assert.equal(m.convert(5, 'mm', 'cm'), 0.5);
  assert.equal(m.convert(1, 'tạ', 'kg'), 100);
  assert.equal(m.convert(2, 'tấn', 'kg'), 2000);
  assert.equal(m.convert(250, 'g', 'kg'), 0.25);
  assert.equal(m.convert(7, 'cm', 'cm'), 7);
  assert.equal(m.convert(3, 'cm', 'kg'), null);       // length vs mass
  assert.equal(m.convert(3, 'l', 'm'), null);
  assert.equal(m.convert(3, 'cm', 'xx'), null);
  assert.equal(m.convert('3', 'cm', 'm'), null);
  // there and back again
  ['mm', 'cm', 'dm', 'm', 'km'].forEach((u) => ['mm', 'cm', 'dm', 'm', 'km'].forEach((v) => assert.ok(close(m.convert(m.convert(12, u, v), v, u), 12, 1e-6), u + v)));
});

test('ratioUnits: the second quantity is first changed to the first one\'s unit', () => {
  assert.deepEqual(plain(m.ratioUnits(30, 'cm', 2, 'm')), { a: 30, b: 200, value: 0.15 });   // 30 : 200 = 3/20, not 30 : 2
  assert.deepEqual(plain(m.ratioUnits(600, 'ml', 1.5, 'l')), { a: 600, b: 1500, value: 0.4 });
  assert.deepEqual(plain(m.ratioUnits(2, 'm', 30, 'cm')), { a: 2, b: 0.3, value: m.ratio(2, 0.3) });
  assert.ok(close(m.ratioUnits(2, 'm', 30, 'cm').value, 20 / 3, 1e-6));
  assert.equal(m.ratioUnits(30, 'cm', 2, 'kg'), null);
  assert.equal(m.ratioUnits(30, 'cm', 0, 'm'), null);
  // the wrong shortcut 30 : 2 = 15 is not what the model gives
  assert.notEqual(m.ratioUnits(30, 'cm', 2, 'm').value, 15);
});

test('asPercent: a / b · 100, the lesson\'s numbers', () => {
  assert.equal(m.asPercent(10, 40), 25);
  assert.equal(m.asPercent(600, 1500), 40);
  assert.equal(m.asPercent(30, 40), 75);
  assert.equal(m.asPercent(8, 20), 40);
  assert.equal(m.asPercent(13, 20), 65);
  assert.equal(m.asPercent(25, 100), 25);
  assert.equal(m.asPercent(0, 7), 0);
  assert.equal(m.asPercent(7, 7), 100);
  assert.equal(m.asPercent(6, 4), 150);                    // more than the whole: over 100%
  assert.ok(close(m.asPercent(1, 3), 33.333333333, 1e-8));
  assert.equal(m.asPercent(5, 0), null);
  assert.equal(m.asPercent('5', 10), null);
});

test('percentOf: m% of b is b · m / 100 (Bài toán 1)', () => {
  assert.equal(m.percentOf(25, 80), 20);
  assert.equal(m.percentOf(20, 100000), 20000);
  assert.equal(m.percentOf(20, 80000), 16000);
  assert.equal(m.percentOf(35, 40), 14);
  assert.equal(m.percentOf(6, 2000000), 120000);
  assert.equal(m.percentOf(6, 5000000), 300000);
  assert.equal(m.percentOf(20, 150000), 30000);
  assert.equal(m.percentOf(20, 250000), 50000);
  assert.equal(m.percentOf(1, 80), 0.8);
  assert.equal(m.percentOf(0, 80), 0);
  assert.equal(m.percentOf(100, 80), 80);
  assert.equal(m.percentOf(12.5, 80), 10);
  assert.equal(m.percentOf(25, 0), 0);
  assert.equal(m.percentOf('25', 80), null);
  assert.equal(m.percentOf(25, null), null);
});

test('whole: the number whose m% is `part` is part · 100 / m (Bài toán 2)', () => {
  assert.equal(m.whole(60, 30), 200);
  assert.equal(m.whole(45000, 15), 300000);
  assert.equal(m.whole(12, 40), 30);
  assert.equal(m.whole(18, 45), 40);
  assert.equal(m.whole(9, 75), 12);
  assert.equal(m.whole(30000, 15), 200000);
  assert.equal(m.whole(20, 100), 20);
  assert.equal(m.whole(0, 30), 0);
  assert.equal(m.whole(60, 0), null);                      // 0% of anything is 0, nothing to recover
  assert.equal(m.whole('60', 30), null);
  assert.ok(m.whole(60, 30) > 60 && m.whole(12, 40) > 12);  // whole is bigger than the part when m < 100
});

test('percentOf, whole and asPercent are mutual inverses over many values', () => {
  const bs = [1, 2, 3, 7, 8, 12, 40, 45, 80, 100, 125, 200, 250, 500, 999, 1500, 45000, 100000, 150000, 2000000, 5000000, 0.5, 2.5, 12.75];
  let n = 0;
  bs.forEach((b) => { for (let mm = 1; mm <= 100; mm++) {
    const part = m.percentOf(mm, b);
    assert.ok(close(part, b * mm / 100, 1e-6 + b * 1e-9), 'percentOf ' + mm + ' ' + b);
    assert.ok(close(m.whole(part, mm), b, 1e-6 + b * 1e-9), 'whole(percentOf) ' + mm + ' ' + b);
    assert.ok(close(m.asPercent(part, b), mm, 1e-6), 'asPercent(percentOf) ' + mm + ' ' + b);
    assert.ok(close(m.percentOf(m.asPercent(part, b), b), part, 1e-6 + b * 1e-9), 'percentOf(asPercent) ' + mm + ' ' + b);
    n++;
  } });
  assert.equal(n, bs.length * 100);
  // the other direction: whole then percentOf
  [[60, 30], [12, 40], [9, 75], [45000, 15], [18, 45], [7, 20]].forEach(([part, mm]) => assert.ok(close(m.percentOf(mm, m.whole(part, mm)), part, 1e-6)));
});

test('discount, increase: the lesson\'s prices; now + off = price, now = price − off', () => {
  assert.deepEqual(plain(m.discount(100000, 20)), { off: 20000, now: 80000 });
  assert.deepEqual(plain(m.discount(250000, 20)), { off: 50000, now: 200000 });
  assert.deepEqual(plain(m.discount(150000, 20)), { off: 30000, now: 120000 });
  assert.deepEqual(plain(m.discount(220000, 10)), { off: 22000, now: 198000 });
  assert.deepEqual(plain(m.discount(300000, 50)), { off: 150000, now: 150000 });
  assert.deepEqual(plain(m.discount(100000, 0)), { off: 0, now: 100000 });
  assert.deepEqual(plain(m.discount(100000, 100)), { off: 100000, now: 0 });
  assert.equal(m.discount('100000', 20), null);
  assert.deepEqual(plain(m.increase(80000, 20)), { up: 16000, now: 96000 });
  assert.deepEqual(plain(m.increase(200000, 10)), { up: 20000, now: 220000 });
  assert.deepEqual(plain(m.increase(150000, 50)), { up: 75000, now: 225000 });
  assert.equal(m.increase(null, 10), null);
  for (const price of [100000, 150000, 200000, 300000, 250000, 999, 12345]) for (let mm = 0; mm <= 100; mm += 5) {
    const d = m.discount(price, mm);
    assert.ok(close(d.now + d.off, price, 1e-6), price + ' ' + mm);
    assert.ok(close(d.off, price * mm / 100, 1e-6)); assert.ok(d.now <= price && d.now >= 0);
    const u = m.increase(price, mm);
    assert.ok(close(u.now - u.up, price, 1e-6)); assert.ok(u.now >= price);
  }
});

test('downUp: off then on again; final < price for every m > 0, gap = price · m² / 10 000', () => {
  assert.deepEqual(plain(m.downUp(100000, 20)), { off: 20000, down: 80000, up: 16000, final: 96000, gap: 4000 });
  assert.deepEqual(plain(m.downUp(300000, 50)), { off: 150000, down: 150000, up: 75000, final: 225000, gap: 75000 });
  assert.deepEqual(plain(m.downUp(200000, 10)), { off: 20000, down: 180000, up: 18000, final: 198000, gap: 2000 });
  assert.deepEqual(plain(m.downUp(100000, 0)), { off: 0, down: 100000, up: 0, final: 100000, gap: 0 });
  assert.deepEqual(plain(m.downUp(100000, 100)), { off: 100000, down: 0, up: 0, final: 0, gap: 100000 });
  assert.equal(m.downUp('1', 10), null);
  // the "up then down" order of p-updown: +10% then −10% of 200 000
  assert.equal(m.discount(m.increase(200000, 10).now, 10).now, 198000);
  const prices = m.PRICES.concat([250000, 80, 1000, 7777]);
  prices.forEach((price) => { for (let mm = 1; mm <= 100; mm++) {
    const r = m.downUp(price, mm);
    assert.ok(r.final < price, 'final < price: ' + price + ' ' + mm);
    assert.ok(r.gap > 0, 'gap > 0: ' + price + ' ' + mm);
    assert.ok(close(r.gap, price * mm * mm / 10000, 1e-4), 'gap formula: ' + price + ' ' + mm);
    assert.ok(close(r.final, price * (100 - mm) * (100 + mm) / 10000, 1e-4), 'final = price (1−m)(1+m)');
    assert.ok(close(r.down + r.off, price, 1e-6)); assert.ok(close(r.final, r.down + r.up, 1e-6));
    assert.ok(r.up < r.off || mm === 100, 'the rise is smaller than the cut: ' + price + ' ' + mm);
  } });
});

test('every PRICES × OFFS combination gives whole-dong amounts (off, now, up, final, gap)', () => {
  let n = 0;
  m.PRICES.forEach((price) => m.OFFS.forEach((mm) => {
    // integer arithmetic reference: price · m is divisible by 100, and so is down · m
    assert.equal((price * mm) % 100, 0, price + ' ' + mm);
    const off = price * mm / 100, down = price - off;
    assert.equal((down * mm) % 100, 0, 'second step ' + price + ' ' + mm);
    const up = down * mm / 100;
    const r = m.downUp(price, mm), d = m.discount(price, mm), u = m.increase(down, mm);
    assert.deepEqual(plain(r), { off, down, up, final: down + up, gap: price - down - up });
    [d.off, d.now, u.up, u.now, r.off, r.down, r.up, r.final, r.gap].forEach((v) => assert.ok(Number.isInteger(v), price + ' ' + mm + ' ' + v));
    assert.ok(r.final < price); assert.ok(r.final > 0);
    n++;
  }));
  assert.equal(n, 20);
});

test('gridCells: m rounded and kept in 0..100', () => {
  [0, 1, 25, 50, 99, 100].forEach((v) => assert.equal(m.gridCells(v), v));
  assert.equal(m.gridCells(24.6), 25); assert.equal(m.gridCells(24.4), 24);
  assert.equal(m.gridCells(-5), 0); assert.equal(m.gridCells(130), 100);
  assert.equal(m.gridCells('25'), 0); assert.equal(m.gridCells(NaN), 0); assert.equal(m.gridCells(undefined), 0);
});

test('clean removes floating dust', () => {
  assert.equal(m.clean(0.1 + 0.2), 0.3);
  assert.equal(m.clean(80 * 25 / 100), 20);
  assert.equal(m.clean(1.5 * 1 / 0.001), 1500);
  assert.equal(m.clean(7), 7);
});

test('fmt: groups of three with a space in both languages; comma in vi, point in en', () => {
  ['vi', 'en'].forEach((lang) => {
    assert.equal(m.fmt(0, lang), '0');
    assert.equal(m.fmt(999, lang), '999');
    assert.equal(m.fmt(1000, lang), '1 000');
    assert.equal(m.fmt(1500, lang), '1 500');
    assert.equal(m.fmt(12000, lang), '12 000');
    assert.equal(m.fmt(100000, lang), '100 000');
    assert.equal(m.fmt(5000000, lang), '5 000 000');
    assert.equal(m.fmt(-1500, lang), '−1 500');
    assert.equal(m.fmt(NaN, lang), '');
    assert.equal(m.fmt('5', lang), '');
    assert.equal(m.fmt(Infinity, lang), '');
  });
  assert.equal(m.fmt(0.8, 'vi'), '0,8'); assert.equal(m.fmt(0.8, 'en'), '0.8');
  assert.equal(m.fmt(3.2, 'vi'), '3,2'); assert.equal(m.fmt(3.2, 'en'), '3.2');
  assert.equal(m.fmt(1234.5, 'vi'), '1 234,5'); assert.equal(m.fmt(1234.5, 'en'), '1 234.5');
  assert.equal(m.fmt(-2500.25, 'vi'), '−2 500,25');
  assert.equal(m.fmt(0.1 + 0.2, 'vi'), '0,3');
  assert.equal(m.fmt(57.6, 'vi'), '57,6');
  assert.equal(m.fmt(1000, undefined), '1 000');
  // all money amounts in the lesson
  [[20000, '20 000'], [80000, '80 000'], [16000, '16 000'], [96000, '96 000'], [4000, '4 000'], [250000, '250 000'], [300000, '300 000'], [45000, '45 000'], [6750, '6 750'], [2000000, '2 000 000']].forEach(([n, s]) => {
    assert.equal(m.fmt(n, 'vi'), s); assert.equal(m.fmt(n, 'en'), s); assert.equal(money(n), s);
  });
});

/* ============================================================ the facts in the lesson text */
test('facts: ratios 15:30 = 1/2, 30:15 = 2, 30 cm : 2 m = 3/20 (not 15), 6:9 = 2/3', () => {
  assert.equal(m.ratio(15, 30), 0.5); assert.equal(m.ratio(30, 15), 2);
  assert.notEqual(m.ratio(15, 30), m.ratio(30, 15));
  assert.deepEqual(plain(m.simplest(15, 30)), [1, 2]);
  const r = m.ratioUnits(30, 'cm', 2, 'm');
  assert.equal(r.b, 200); assert.deepEqual(plain(m.simplest(r.a, r.b)), [3, 20]);
  assert.equal(30 / 2, 15); assert.ok(30 / 2 > 1 && 30 < 200);   // 15 would say the ruler is 15 times the stick
  assert.deepEqual(plain(m.simplest(6, 9)), [2, 3]);
  const t = chain('Tỉ số:').map((i) => i.text);
  assert.match(t[0].vi, /15 : 30 = 1\/2/); assert.match(t[0].en, /15 : 30 = 1\/2/);
  assert.match(t[1].vi, /30 : 15 = 2/); assert.match(t[1].en, /30 : 15 = 2/);
  assert.match(t[2].vi, /2 m = 200 cm.*30 : 200 = 3\/20/); assert.match(t[2].en, /2 m to 200 cm.*30 : 200 = 3\/20/);
});

test('facts: 10/40, 600/1 500, 30/40, 8/20, 13/20 as percentages', () => {
  assert.equal(10 * 100 / 40, 25); assert.equal(600 * 100 / 1500, 40); assert.equal(30 * 100 / 40, 75);
  assert.equal(8 * 100 / 20, 40); assert.equal(13 * 100 / 20, 65);
  assert.equal(m.asPercent(10, 40), 25); assert.equal(m.asPercent(600, 1500), 40);
  const t = chain('Tỉ số phần trăm').map((i) => i.text);
  assert.match(t[1].vi, /10\/40 · 100% = 25%/); assert.match(t[1].en, /10\/40 · 100% = 25%/);
  assert.match(t[2].vi, /1,5 l = 1 500 ml.*600\/1 500 · 100% = 40%/); assert.match(t[2].en, /1\.5 l to 1 500 ml.*600\/1 500 · 100% = 40%/);
  assert.equal(m.convert(1.5, 'l', 'ml'), 1500);
});

test('facts: 25% of 80 = 20 (not 80 : 25 = 3,2), 20% of 100 000 = 20 000, the quarter', () => {
  assert.equal(m.percentOf(25, 80), 20); assert.equal(80 / 4, 20); assert.equal(25 / 100, 1 / 4);
  assert.equal(80 / 25, 3.2); assert.notEqual(80 / 25, 20);
  assert.equal(m.percentOf(20, 100000), 20000);
  const t = chain('Bài toán 1').map((i) => i.text);
  assert.match(t[2].vi, /80 · 25\/100 = 20/); assert.match(t[2].en, /80 · 25\/100 = 20/);
  const myth = callouts().find((b) => b.kind === 'myth' && /80 : 25/.test(b.text.vi));
  assert.ok(myth); assert.match(myth.text.vi, /3,2/); assert.match(myth.text.en, /3\.2/); assert.match(myth.text.vi, /80 · 25\/100 = 20/);
});

test('facts: 100 000 −20% = 80 000, +20% = 96 000, 4 000 short; 20 000 ≠ 16 000', () => {
  const r = m.downUp(100000, 20);
  assert.equal(r.down, 80000); assert.equal(r.up, 16000); assert.equal(r.final, 96000); assert.equal(r.gap, 4000);
  assert.notEqual(r.off, r.up);
  assert.equal(100000 - 20000, 80000); assert.equal(80000 + 16000, 96000); assert.equal(100000 - 96000, 4000);
  const h = S.hook;
  ['vi', 'en'].forEach((l) => { assert.match(h.reveal[l], /96 000/); assert.match(h.reveal[l], /20 000/); assert.match(h.reveal[l], /80 000/); assert.match(h.reveal[l], /16 000/); });
  const t = chain('Vì sao giá áo').map((i) => i.text);
  assert.match(t[0].vi, /20 000.*80 000/); assert.match(t[1].vi, /16 000.*96 000/); assert.match(t[2].vi, /20 000 ≠ 16 000/);
  assert.match(t[1].en, /16 000.*96 000/); assert.match(t[2].en, /20 000 ≠ 16 000/);
  assert.ok(texts(chain('Vì sao giá áo')[1].svg).includes('Còn thiếu 4 000 đồng so với giá cũ'));
});

test('facts: 60 pages = 30% -> 200 pages; the myth 60 · 30/100 = 18 is 30% of 60', () => {
  assert.equal(m.whole(60, 30), 200); assert.equal(60 / 3, 20); assert.equal(10 * 20, 200);
  assert.equal(m.percentOf(30, 60), 18);
  const myth = callouts().find((b) => b.kind === 'myth' && /18 trang/.test(b.text.vi));
  assert.ok(myth); assert.match(myth.text.en, /18 pages/); assert.match(myth.text.vi, /60 : 30\/100 = 200/);
  const t = chain('Bài toán 2').map((i) => i.text);
  assert.match(t[0].vi, /60 : 3 = 20/); assert.match(t[1].vi, /10 · 20 = 200/); assert.match(t[1].en, /10 · 20 = 200/);
});

test('facts: interest 6% of 2 000 000 = 120 000; 5 000 000 · 6% = 300 000 = 300 thousand', () => {
  assert.equal(m.percentOf(6, 2000000), 120000); assert.equal(m.percentOf(6, 5000000), 300000);
  const real = callouts().find((b) => b.kind === 'real');
  assert.match(real.text.vi, /6%.*2 000 000.*120 000/); assert.match(real.text.en, /6%.*2 000 000.*120 000/);
});

test('facts: 200 000 +10% = 220 000, −10% = 198 000; 250 000 −20% = 200 000 (off 50 000); 150 000 −20% = 120 000 vs 125 000', () => {
  assert.equal(m.increase(200000, 10).now, 220000); assert.equal(m.discount(220000, 10).now, 198000); assert.equal(m.discount(220000, 10).off, 22000);
  assert.deepEqual(plain(m.discount(250000, 20)), { off: 50000, now: 200000 });
  assert.equal(m.discount(150000, 20).now, 120000); assert.equal(150000 - 25000, 125000);
  assert.ok(m.discount(150000, 20).off > 25000);
  const fb = (q) => q.options.map((o) => o.feedback.vi + ' ' + o.feedback.en).join(' ');
  assert.match(fb(P('p-updown')), /220 000/); assert.match(fb(P('p-updown')), /22 000/); assert.match(fb(P('p-updown')), /198 000/);
  assert.match(fb(A('a-shoes')), /50 000/); assert.match(fb(A('a-shoes')), /200 000/);
  assert.match(fb(A('a-two-shops')), /30 000/); assert.match(fb(A('a-two-shops')), /120 000/); assert.match(fb(A('a-two-shops')), /125 000/);
});

/* ============================================================ answers agree with the model */
test('hook: after −20% and +20% the price is lower (96 000 < 100 000); the marked option is "less"', () => {
  const h = S.hook;
  assert.ok(m.downUp(100000, 20).final < 100000);
  assert.equal(h.options.length, 3);
  assert.equal(h.answer, 2);
  assert.match(h.options[h.answer].text.vi, /^Thấp hơn/); assert.match(h.options[h.answer].text.en, /^Less than/);
  assert.match(h.options[0].text.vi, /^Đúng 100 000/); assert.match(h.options[1].text.vi, /^Cao hơn/);
  assert.notEqual(m.downUp(100000, 20).final, 100000);   // so "exactly the same" is false
  assert.ok(!(m.downUp(100000, 20).final > 100000));     // and so is "more"
  assert.match(h.scenario.vi, /100 000 đồng/); assert.match(h.scenario.en, /100 000 dong/);
});

test('check c-bike: 30 of 40 is 75%; 30, 10 and 133 are the digit, the subtraction and the flipped ratio', () => {
  const q = C('c-bike');
  assert.equal(m.asPercent(30, 40), 75);
  assert.equal(correct(q).length, 1);
  assert.equal(num(correct(q)[0].text.vi), 75); assert.equal(num(correct(q)[0].text.en), 75);
  assert.equal(q.options.indexOf(correct(q)[0]), 0);
  assert.deepEqual(plain(q.options.map((o) => num(o.text.en))), [75, 30, 10, 133]);
  assert.equal(40 - 30, 10); assert.equal(Math.round(m.asPercent(40, 30)), 133);
  q.options.filter((o) => !o.correct).forEach((o) => assert.notEqual(num(o.text.en), 75));
});

test('check c-gift: 45 000 is 15% -> 300 000; distractors are 15% of 45 000, 1% of the whole, ×10', () => {
  const q = C('c-gift');
  assert.equal(m.whole(45000, 15), 300000);
  assert.equal(m.percentOf(15, 300000), 45000);          // check by substitution
  assert.equal(correct(q).length, 1);
  assert.equal(num(correct(q)[0].text.vi), 300000); assert.equal(num(correct(q)[0].text.en), 300000);
  assert.deepEqual(plain(q.options.map((o) => num(o.text.vi))), [300000, m.percentOf(15, 45000), 45000 / 15, 45000 * 10]);
  assert.deepEqual(plain(q.options.map((o) => num(o.text.en))), [300000, 6750, 3000, 450000]);
  q.options.filter((o) => !o.correct).forEach((o) => assert.notEqual(num(o.text.vi), 300000));
  assert.ok(m.whole(45000, 15) > 45000);
});

test('practice p-order: red : blue = 6 : 9 = 2/3; 3/2 is flipped, 2/5 is red to all, 3 is the difference', () => {
  const q = P('p-order');
  const frac = (t) => { const [a, b] = t.split('/').map(Number); return b ? [a, b] : [a, 1]; };
  assert.deepEqual(plain(m.simplest(6, 9)), [2, 3]);
  assert.equal(correct(q).length, 1);
  assert.deepEqual(frac(correct(q)[0].text.en), [2, 3]); assert.deepEqual(frac(correct(q)[0].text.vi), [2, 3]);
  const by = (t) => frac(t).join('/');
  assert.deepEqual(plain(q.options.map((o) => by(o.text.en))), ['2/3', '3/2', '2/5', '3/1']);
  assert.deepEqual(plain(m.simplest(9, 6)), [3, 2]);
  assert.deepEqual(plain(m.simplest(6, 6 + 9)), [2, 5]);
  assert.equal(9 - 6, 3);
  assert.equal(new Set(q.options.map((o) => m.ratio(...frac(o.text.en)))).size, 4, 'four different values');
  assert.equal(6 + 9, 15); assert.match(q.options[2].feedback.vi, /15/);
});

test('practice p-units: Minh forgot to change 2 m into 200 cm; 30 : 200 = 3/20; the other options are wrong', () => {
  const q = P('p-units');
  assert.equal(correct(q).length, 1);
  assert.equal(q.options.indexOf(correct(q)[0]), 0);
  assert.match(correct(q)[0].text.vi, /2 m ra 200 cm/); assert.match(correct(q)[0].text.en, /2 m to 200 cm/);
  assert.equal(m.ratioUnits(30, 'cm', 2, 'm').b, 200);
  assert.match(correct(q)[0].feedback.vi, /30 : 200 = 3\/20/); assert.match(correct(q)[0].feedback.en, /30 : 200 = 3\/20/);
  assert.equal(30 - 2, 28); assert.equal(30 / 2, 15);
  assert.match(q.options[3].text.vi, /28/); assert.match(q.options[2].text.vi, /15/);
  assert.ok(m.ratio(2, 30) !== m.ratioUnits(30, 'cm', 2, 'm').value);     // 2 : 30 is another question
  assert.deepEqual(plain(m.simplest(30, 200)), [3, 20]);
});

test('practice p-grid: 8 of 20 cells shaded is 40%; the figure really has 8 shaded of 20; 8, 60, 80 are the traps', () => {
  const q = P('p-grid');
  const svg = q.figure.svg;
  assert.equal(cellsOn(svg).length, 8); assert.equal(cellsOff(svg).length, 12);
  const pct = m.asPercent(cellsOn(svg).length, cellsOn(svg).length + cellsOff(svg).length);
  assert.equal(pct, 40);
  assert.equal(correct(q).length, 1);
  assert.equal(num(correct(q)[0].text.en), pct);
  assert.deepEqual(plain(q.options.map((o) => num(o.text.en))), [40, 8, 100 - 40, 8 * 10]);
  assert.equal(12 * 100 / 20, 60);
  q.options.filter((o) => !o.correct).forEach((o) => assert.notEqual(num(o.text.en), 40));
  // 4 rows × 5 columns of equal squares
  const cells = cellsOn(svg).concat(cellsOff(svg));
  assert.equal(new Set(cells.map((r) => r.x)).size, 5); assert.equal(new Set(cells.map((r) => r.y)).size, 4);
  assert.equal(new Set(cells.map((r) => r.width + 'x' + r.height)).size, 1);
});

test('practice p-updown: 200 000 +10% then −10% = 198 000; 200 000 and 220 000 are the traps', () => {
  const q = P('p-updown');
  const up = m.increase(200000, 10), back = m.discount(up.now, 10);
  assert.equal(up.now, 220000); assert.equal(back.now, 198000);
  assert.equal(correct(q).length, 1);
  assert.equal(num(correct(q)[0].text.vi), back.now); assert.equal(num(correct(q)[0].text.en), back.now);
  assert.deepEqual(plain(q.options.map((o) => num(o.text.en))), [198000, 200000, 220000]);
  q.options.filter((o) => !o.correct).forEach((o) => assert.notEqual(num(o.text.en), back.now));
  assert.ok(back.now < 200000);
});

test('practice p-two-problems: six items in two buckets of three, each with the right bucket and result in its feedback', () => {
  const q = P('p-two-problems');
  assert.deepEqual(plain(q.buckets.map((b) => b.id)), ['part', 'whole']);
  assert.equal(q.items.length, 6);
  const expect = [
    ['part', m.percentOf(20, 150000), 30000],
    ['part', m.percentOf(35, 40), 14],
    ['part', m.percentOf(6, 2000000), 120000],
    ['whole', m.whole(18, 45), 40],
    ['whole', m.whole(9, 75), 12],
    ['whole', m.whole(30000, 15), 200000]
  ];
  expect.forEach(([bucket, val, lit], i) => {
    assert.equal(val, lit, 'recomputed value ' + i);
    assert.equal(q.items[i].bucket, bucket, 'item ' + i);
    assert.ok(q.items[i].feedback.vi.includes(m.fmt(val, 'vi')), 'vi feedback has ' + val);
    assert.ok(q.items[i].feedback.en.includes(m.fmt(val, 'en')), 'en feedback has ' + val);
  });
  assert.equal(q.items.filter((i) => i.bucket === 'part').length, 3); assert.equal(q.items.filter((i) => i.bucket === 'whole').length, 3);
  // "know the number, find the part": the part is smaller than the number given; "know the part": the whole is bigger
  assert.ok(150000 > m.percentOf(20, 150000) && 40 > 14 && 2000000 > 120000);
  assert.ok(m.whole(18, 45) > 18 && m.whole(9, 75) > 9 && m.whole(30000, 15) > 30000);
  q.items.forEach((it) => { assert.ok(q.buckets.some((b) => b.id === it.bucket)); assert.ok(it.text.vi && it.text.en); });
});

test('practice p-of: 25% of 80 = 20; the common errors 3,2 / 2 000 / 55 / 320 are what the wrong rules give', () => {
  const q = P('p-of');
  assert.equal(q.answer, m.percentOf(25, 80)); assert.equal(q.answer, 20); assert.equal(q.tolerance, 0);
  assert.deepEqual(plain(q.commonErrors.map((e) => e.value)), [80 / 25, 80 * 25, 80 - 25, 80 * 4]);
  assert.deepEqual(plain(q.commonErrors.map((e) => e.value)), [3.2, 2000, 55, 320]);
  q.commonErrors.forEach((e) => assert.notEqual(e.value, q.answer));
  assert.equal(new Set(q.commonErrors.map((e) => e.value)).size, 4);
  assert.match(q.explain.vi, /80 · 25\/100 = 2 000\/100 = 20/); assert.match(q.explain.en, /80 · 25\/100 = 2 000\/100 = 20/);
  assert.match(q.commonErrors[0].feedback.vi, /3,2/); assert.match(q.commonErrors[0].feedback.en, /3\.2/);
});

test('practice p-whole: 12 pupils = 40% -> 30 pupils; common errors 4,8 / 0,3 / 52 / 480', () => {
  const q = P('p-whole');
  assert.equal(q.answer, m.whole(12, 40)); assert.equal(q.answer, 30); assert.equal(q.tolerance, 0);
  assert.equal(m.percentOf(40, q.answer), 12);                                    // substitution check
  assert.deepEqual(plain(q.commonErrors.map((e) => e.value)), [m.percentOf(40, 12), 12 / 40, 12 + 40, 12 * 40]);
  assert.deepEqual(plain(q.commonErrors.map((e) => e.value)), [4.8, 0.3, 52, 480]);
  q.commonErrors.forEach((e) => assert.notEqual(e.value, q.answer));
  assert.equal(new Set(q.commonErrors.map((e) => e.value)).size, 4);
  assert.match(q.commonErrors[0].feedback.vi, /4,8/); assert.match(q.commonErrors[0].feedback.en, /4\.8/);
  assert.match(q.commonErrors[1].feedback.vi, /0,3/); assert.match(q.commonErrors[1].feedback.en, /0\.3/);
  assert.equal(q.unit.vi, 'học sinh'); assert.equal(q.unit.en, 'pupils');
});

test('apply a-shoes: 250 000 −20% = 200 000; 50 000 is the cut, 230 000 subtracts 20 000', () => {
  const q = A('a-shoes');
  const d = m.discount(250000, 20);
  assert.equal(d.now, 200000); assert.equal(d.off, 50000);
  assert.equal(correct(q).length, 1);
  assert.equal(num(correct(q)[0].text.vi), d.now);
  assert.deepEqual(plain(q.options.map((o) => num(o.text.en))), [d.now, d.off, 250000 - 20000]);
  q.options.filter((o) => !o.correct).forEach((o) => assert.notEqual(num(o.text.en), d.now));
});

test('apply a-two-shops: A takes 30 000 off (120 000), B takes 25 000 off (125 000); A is cheaper', () => {
  const q = A('a-two-shops');
  const a = m.discount(150000, 20).now, b = 150000 - 25000;
  assert.equal(a, 120000); assert.equal(b, 125000); assert.ok(a < b);
  assert.equal(correct(q).length, 1);
  assert.equal(q.options.indexOf(correct(q)[0]), 0);
  assert.match(correct(q)[0].text.en, /^Shop A/); assert.match(correct(q)[0].text.vi, /^Cửa hàng A/);
  assert.match(q.options[1].text.en, /^Shop B/); assert.match(q.options[2].text.en, /same/);
  assert.notEqual(m.percentOf(20, 150000), 25000);       // so "the same" is wrong
  assert.match(q.options[0].feedback.vi, /30 000/); assert.match(q.options[0].feedback.vi, /120 000/);
});

test('apply a-wins: 13 of 20 matches = 65%; 13, 35 and 154 are the traps', () => {
  const q = A('a-wins');
  assert.equal(m.asPercent(13, 20), 65);
  assert.equal(correct(q).length, 1);
  assert.equal(num(correct(q)[0].text.en), 65);
  assert.deepEqual(plain(q.options.map((o) => num(o.text.en))), [65, 13, 100 - 65, Math.round(20 * 100 / 13)]);
  assert.equal(20 - 13, 7); assert.equal(m.asPercent(7, 20), 35);
  assert.equal(Math.round(m.asPercent(20, 13)), 154);
  q.options.filter((o) => !o.correct).forEach((o) => assert.notEqual(num(o.text.en), 65));
});

test('apply a-interest: 6% of 5 000 000 = 300 000 dong = 300 thousand; 5 300, 30 and 3 000 are the traps', () => {
  const q = A('a-interest');
  const interest = m.percentOf(6, 5000000);
  assert.equal(interest, 300000);
  assert.equal(q.answer, interest / 1000); assert.equal(q.answer, 300); assert.equal(q.tolerance, 0);
  assert.deepEqual(plain(q.commonErrors.map((e) => e.value)), [(5000000 + interest) / 1000, interest / 10000, interest / 100]);
  assert.deepEqual(plain(q.commonErrors.map((e) => e.value)), [5300, 30, 3000]);
  q.commonErrors.forEach((e) => assert.notEqual(e.value, q.answer));
  assert.equal(q.unit.vi, 'nghìn đồng'); assert.equal(q.unit.en, 'thousand dong');
  assert.match(q.prompt.vi, /nghìn đồng/); assert.match(q.prompt.en, /thousand dong/);
});

test('every multiple-choice question: exactly one correct option, distinct texts, feedback in both languages, "Đúng"/"Right" only on the right one', () => {
  const qs = allQuestions().filter((q) => q.type === 'mcq');
  assert.equal(qs.length, 10);   // c-bike c-gift p-order p-units p-grid p-updown m6-pc-whatif-whole a-shoes a-two-shops a-wins
  qs.forEach((q) => {
    assert.equal(correct(q).length, 1, q.id);
    assert.equal(new Set(q.options.map((o) => o.text.vi)).size, q.options.length, q.id + ' vi');
    assert.equal(new Set(q.options.map((o) => o.text.en)).size, q.options.length, q.id + ' en');
    q.options.forEach((o) => {
      assert.ok(o.feedback && o.feedback.vi && o.feedback.en, q.id + ' feedback');
      const right = o.correct === true;
      assert.equal(/^Đúng/.test(o.feedback.vi), right, q.id + ' vi ' + o.text.vi);
      assert.equal(/^Right/.test(o.feedback.en), right, q.id + ' en ' + o.text.en);
    });
    assert.ok(q.explain && q.explain.vi && q.explain.en, q.id + ' explain');
  });
});

test('no numeric distractor or common error equals the correct value; every numeric question has a tolerance of 0', () => {
  const nums = allQuestions().filter((q) => q.type === 'numeric');
  assert.deepEqual(plain(nums.map((q) => q.id)), ['p-of', 'p-whole', 'a-interest']);
  nums.forEach((q) => {
    assert.equal(typeof q.answer, 'number'); assert.equal(q.tolerance, 0);
    assert.equal(new Set(q.commonErrors.map((e) => e.value)).size, q.commonErrors.length, q.id);
    q.commonErrors.forEach((e) => { assert.notEqual(e.value, q.answer, q.id); assert.ok(e.feedback.vi && e.feedback.en); });
    assert.ok(q.wrongFeedback.vi && q.wrongFeedback.en);
  });
  // for mcq: no wrong option is numerically equal to the right one
  allQuestions().filter((q) => q.type === 'mcq' && /^[\d,. ]+%?/.test(q.options[0].text.vi) && q.id !== 'p-order').forEach((q) => {
    const c = num(correct(q)[0].text.en);
    q.options.filter((o) => !o.correct).forEach((o) => assert.notEqual(num(o.text.en), c, q.id));
  });
});

test('mcq numbers read the same in both languages except decimals; money options match the lesson\'s numbers', () => {
  allQuestions().filter((q) => q.type === 'mcq').forEach((q) => q.options.forEach((o) => {
    if (/\d/.test(o.text.vi) && /\d/.test(o.text.en)) assert.equal(num(o.text.vi), num(o.text.en), q.id);
  }));
});

/* ============================================================ language rules */
test('every {vi,en} pair of the lesson has both languages, non-empty', () => {
  assert.ok(BIS.length > 150, 'found ' + BIS.length);
  BIS.forEach((b) => {
    assert.equal(typeof b.vi, 'string'); assert.equal(typeof b.en, 'string');
    assert.ok(b.vi.trim().length > 0 && b.en.trim().length > 0, JSON.stringify(b).slice(0, 80));
  });
  ['summary'].forEach((k) => assert.ok(L[k].vi && L[k].en));
  L.terms.forEach((t) => { assert.ok(t.vi && t.en); if (t.note) assert.ok(t.note.vi && t.note.en); });
  assert.ok(L.videos.length >= 2 && L.videos.length <= 6);
  L.videos.forEach((v) => { assert.ok(v.title.vi && v.title.en); assert.match(v.url, /^https:\/\//); });
  assert.deepEqual(plain(L.videos.map((v) => v.lang)), ['vi', 'vi', 'vi', 'en', 'en']);
  assert.ok(S.apply.mission.vi && S.apply.mission.en);
  S.review.cards.forEach((c) => { assert.ok(c.front.vi && c.front.en && c.back.vi && c.back.en, c.id); });
  assert.equal(S.review.cards.length, 9);
  ['hook', 'explore', 'why', 'summary', 'practice', 'apply', 'review'].forEach((k) => assert.ok(S[k], k));
});

test('English strings have no Vietnamese letters; Vietnamese strings are not left in English', () => {
  const viLetters = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;
  BIS.forEach((b) => { if (b.en !== b.vi) assert.doesNotMatch(b.en, viLetters, b.en.slice(0, 60)); });
  BIS.forEach((b) => { if (/\d+ (dong|pupils|cells)\b/.test(b.vi)) assert.fail('English unit in vi: ' + b.vi); });
  SVGS.forEach((svg) => [...svg.matchAll(/<text class="en"[^>]*>([^<]*)<\/text>/g)].forEach((x) => assert.doesNotMatch(x[1], viLetters, x[1])));
  // money units: "đồng" in vi, "dong" in en
  BIS.filter((b) => /\d đồng\b/.test(b.vi)).forEach((b) => { if (/\d/.test(b.en) && !/\d dong\b|thousand dong|dong\b/.test(b.en) && /đồng/.test(b.vi) && b.vi.length < 200) assert.match(b.en, /dong|dongs/, b.vi); });
});

test('numbers of 1 000 or more use a space as the thousands separator in both languages (no 1500, 1,500, 1.500)', () => {
  const check = (s, where) => {
    const t = s.replace(/https?:\S+/g, '');
    assert.doesNotMatch(t, /(^|[^\d.,])\d{4,}(?![\d])/, 'unspaced number: ' + where + ' | ' + t.slice(0, 80));
    assert.doesNotMatch(t, /\d[.,]\d{3}(?!\d)/, 'comma/point as thousands: ' + where + ' | ' + t.slice(0, 80));
    assert.doesNotMatch(t, /\d \d|\d \d/, 'non-breaking space: ' + where);
    // groups after the first must have exactly 3 digits
    (t.match(/\d{1,3}(?: \d+)+(?!\d)/g) || []).forEach((g) => { if (/^\d{1,3} \d{3}( \d{3})*$/.test(g)) return; if (/ : |[·=]/.test(g)) return; assert.ok(/^\d{1,3}( \d{3})+$/.test(g) || /^\d+ \d{1,2}$/.test(g) === false, 'bad group ' + g); });
  };
  BIS.forEach((b) => { check(b.vi, 'vi'); check(b.en, 'en'); });
  SVGS.forEach((svg) => texts(svg).forEach((t) => check(t, 'svg')));
});

test('decimals use a comma in vi and a point in en', () => {
  BIS.forEach((b) => {
    assert.doesNotMatch(b.vi, /\d\.\d/, 'vi has a decimal point: ' + b.vi.slice(0, 80));
    assert.doesNotMatch(b.en, /\d,\d/, 'en has a decimal comma: ' + b.en.slice(0, 80));
  });
  SVGS.forEach((svg) => {
    textsLang(svg, 'vi').forEach((t) => assert.doesNotMatch(t, /\d\.\d/, t));
    textsLang(svg, 'en').forEach((t) => assert.doesNotMatch(t, /\d,\d/, t));
  });
  // the pairs that must differ
  assert.ok(BIS.some((b) => /\b3,2\b/.test(b.vi) && /\b3\.2\b/.test(b.en)));
  assert.ok(BIS.some((b) => /\b4,8\b/.test(b.vi) && /\b4\.8\b/.test(b.en)));
  assert.ok(BIS.some((b) => /\b0,3\b/.test(b.vi) && /\b0\.3\b/.test(b.en)));
  assert.ok(BIS.some((b) => /1,5 l/.test(b.vi) && /1\.5 l/.test(b.en)));
  assert.ok(BIS.some((b) => /0,25/.test(b.vi) && /0\.25/.test(b.en)));
  const jug = chain('Tỉ số phần trăm')[2].svg;
  assert.ok(textsLang(jug, 'vi').includes('1,5 l = 1 500 ml')); assert.ok(textsLang(jug, 'en').includes('1.5 l = 1 500 ml'));
});

/* ============================================================ pictures: render and count */
test('every figure is a closed svg with a viewBox and the lesson has all the pictures it needs', () => {
  assert.ok(SVGS.length >= 19, 'figures: ' + SVGS.length);
  SVGS.forEach((svg) => { assert.match(svg, /^<svg viewBox="0 0 400 \d+"/); assert.ok(svg.endsWith('</svg>')); assert.equal(count(svg, /<svg/g), 1); });
});

test('percent grids: shaded cells equal the percentage in the label, row by row from the top left', () => {
  const g = (svg) => ({ on: cellsOn(svg).length, off: cellsOff(svg).length });
  const g25 = chain('Tỉ số phần trăm')[0].svg;
  assert.deepEqual(g(g25), { on: 25, off: 75 });
  assert.ok(texts(g25).includes('= 25%')); assert.ok(texts(g25).includes('25')); assert.ok(texts(g25).includes('100'));
  const g20 = chain('Bài toán 1')[0].svg;
  assert.deepEqual(g(g20), { on: 20, off: 80 });
  assert.ok(texts(g20).includes('20 ô')); assert.ok(texts(g20).includes('20 000 đồng')); assert.ok(texts(g20).includes('1 ô = 1 000 đồng'));
  assert.equal(20 * 1000, 20000); assert.equal(100 * 1000, 100000);
  assert.deepEqual(g(P('p-grid').figure.svg), { on: 8, off: 12 });
  const map = S.summary.figure.svg;
  assert.deepEqual(g(map), { on: 25, off: 75 }); assert.ok(texts(map).includes('25/100 = 25%'));
  // a 10 × 10 grid: 10 columns, 10 rows, the first k in reading order
  [g25, g20, map].forEach((svg) => {
    const cells = cellsOn(svg).concat(cellsOff(svg));
    assert.equal(cells.length, 100);
    assert.equal(new Set(cells.map((r) => r.x)).size, 10); assert.equal(new Set(cells.map((r) => r.y)).size, 10);
  });
  const order = (svg) => rects(svg).filter((r) => r.class === 'pc-on' || r.class === 'pc-off').map((r) => r.class);
  assert.deepEqual(order(g25), Array(25).fill('pc-on').concat(Array(75).fill('pc-off')));
  const on25 = cellsOn(g25);
  assert.equal(on25.filter((r) => r.y === on25[0].y).length, 10);          // two full rows plus 5
  assert.equal(new Set(on25.map((r) => r.y)).size, 3);
});

test('class picture: 10 of 40 cells and 25 of 100 cells show the same share (25%); 35 of 140 in all', () => {
  const svg = chain('Tỉ số phần trăm')[1].svg;
  const on = cellsOn(svg), off = cellsOff(svg);
  assert.equal(on.length, 35); assert.equal(off.length, 105); assert.equal(on.length + off.length, 140);
  const left = (r) => X(r) < 200;
  assert.equal(on.filter(left).length, 10); assert.equal(off.filter(left).length, 30);
  assert.equal(on.filter((r) => !left(r)).length, 25); assert.equal(off.filter((r) => !left(r)).length, 75);
  assert.equal(m.asPercent(10, 40), 25); assert.equal(m.asPercent(25, 100), 25);
  assert.equal(10 / 40, 25 / 100);
  const t = texts(svg);
  assert.ok(t.includes('10 trong 40')); assert.ok(t.includes('25 trong 100')); assert.ok(t.includes('10 out of 40')); assert.ok(t.includes('25 out of 100'));
  // left grid: 4 rows × 10 columns of 14 px; right grid 10 × 10 of 13 px
  const lc = on.concat(off).filter(left), rc = on.concat(off).filter((r) => !left(r));
  assert.equal(new Set(lc.map((r) => r.y)).size, 4); assert.equal(new Set(lc.map((r) => r.x)).size, 10);
  assert.equal(new Set(rc.map((r) => r.y)).size, 10); assert.equal(new Set(rc.map((r) => r.x)).size, 10);
});

test('jug picture: 600 ml of water on a 1 500 ml jug is exactly 40% of the height, marks at 500, 1 000, 1 500', () => {
  const svg = chain('Tỉ số phần trăm')[2].svg;
  const water = svg.match(/<rect class="pc-water" ([^>]*)\/>/); assert.ok(water);
  const w = attrs(water[1]);
  assert.equal(Number(w['data-ml']), 600);
  const jug = rects(svg).find((r) => r.rx === '6');
  const top = Number(jug.y), bot = top + Number(jug.height);
  assert.equal(bot - top, 160);
  const level = Number(w.y);                                  // top of the water
  assert.ok(close((bot - level) / (bot - top), 600 / 1500, 1e-9), 'water level is 40% of the jug');
  assert.ok(close((bot - level) / (bot - top), m.asPercent(600, 1500) / 100, 1e-9));
  // the marks sit at 1/3, 2/3 and the top of the jug
  const marks = lines(svg).filter((l) => l.stroke === '#0369a1').map((l) => Number(l.y1));
  assert.equal(marks.length, 3);
  [500, 1000, 1500].forEach((ml, i) => assert.ok(close(marks[i], bot - (bot - top) * ml / 1500, 1e-6), 'mark ' + ml));
  assert.ok(close(marks[2], top, 1e-9));
  const t = texts(svg);
  ['500', '1 000', '1 500 ml', '600 ml', '= 40%'].forEach((s) => assert.ok(t.includes(s), s));
  assert.ok(level > marks[1] && level < marks[0], '600 ml lies between the 500 and 1 000 marks');
});

test('ratio pictures: pencil 15 cm = 120 px and ruler 30 cm = 240 px (8 px per cm); the order picture halves both', () => {
  const svg = chain('Tỉ số:')[0].svg;
  const rs = rects(svg);
  const body = rs.find((r) => r.height === '16' && r.fill === '#facc15');
  assert.equal(W(body) + 16, 120);                          // body + tip = pencil length
  const ruler = rs.find((r) => r.fill === '#fef3c7');
  assert.equal(W(ruler), 240);
  assert.equal(120 / 8, 15); assert.equal(240 / 8, 30);
  assert.equal((W(body) + 16) / W(ruler), m.ratio(15, 30));
  assert.equal(lines(svg).filter((l) => l['stroke-width'] === '1.5').length, 29);   // 30 cm -> 29 inner ticks
  const t = texts(svg);
  ['Bút chì: 15 cm', 'Thước: 30 cm', '15 : 30', '= 1/2', 'Pencil: 15 cm', 'Ruler: 30 cm'].forEach((s) => assert.ok(t.includes(s), s));
  const o = chain('Tỉ số:')[1].svg;
  const orr = rects(o).filter((r) => r.fill === '#fef3c7').map(W);
  assert.deepEqual(plain(orr), [120, 120]);
  const pb = rects(o).filter((r) => r.fill === '#facc15').map((r) => W(r) + 16);
  assert.deepEqual(plain(pb), [60, 60]);
  assert.equal(60 / 120, 0.5);
  assert.ok(texts(o).includes('15 : 30 = 1/2')); assert.ok(texts(o).includes('30 : 15 = 2'));
});

test('units picture: ruler 30 cm and stick 200 cm at the same scale (48 px : 320 px = 3/20); 30 : 2 = 15 is struck out', () => {
  const svg = chain('Tỉ số:')[2].svg;
  const rs = rects(svg);
  const ruler = rs.find((r) => r.fill === '#fef3c7'), stick = rs.find((r) => r.fill === '#d6a46b');
  assert.equal(W(ruler), 48); assert.equal(W(stick), 320);
  assert.equal(W(ruler) / 30, W(stick) / 200);                // same px per cm
  assert.equal(W(ruler) / W(stick), m.ratioUnits(30, 'cm', 2, 'm').value);
  assert.deepEqual(plain(m.simplest(W(ruler), W(stick))), [3, 20]);
  const t = texts(svg);
  ['30 : 200 = 3/20', '30 : 2 = 15', 'Thước: 30 cm', 'Gậy: 2 m = 200 cm', 'Stick: 2 m = 200 cm'].forEach((s) => assert.ok(t.includes(s), s));
  assert.ok(lines(svg).some((l) => l.stroke === '#dc2626'), 'a red strike line');
});

test('quarter picture: a bar of 80 in 4 equal parts of 20, the first one shaded', () => {
  const svg = chain('Bài toán 1')[2].svg;
  const sg = segs(svg);
  assert.equal(sg.length, 4);
  sg.forEach((r) => assert.equal(W(r), 90));
  assert.deepEqual(plain(sg.map((r) => r.fill)), ['#dbeafe', '#fff', '#fff', '#fff']);
  assert.equal(count(svg, /<text[^>]*>20<\/text>/g), 4);
  const t = texts(svg);
  assert.ok(t.includes('80')); assert.ok(t.includes('25%')); assert.ok(t.includes('25% = 25/100 = 1/4'));
  assert.equal(80 / 4, 20); assert.equal(sg.length * 20, 80);
  assert.equal(m.percentOf(25, 80), 20);
});

test('book pictures: 10 cells of 10%; 3 cells = 60 pages (20 each); the whole is 10 · 20 = 200', () => {
  const part = chain('Bài toán 2')[0].svg, whole = chain('Bài toán 2')[1].svg;
  [part, whole].forEach((svg) => { assert.equal(segs(svg).length, 10); segs(svg).forEach((r) => assert.equal(W(r), 36)); });
  assert.equal(segs(part).filter((r) => r.stroke === '#2563eb').length, 3);
  assert.equal(segs(part).filter((r) => r.stroke === '#94a3b8').length, 7);
  assert.equal(count(part, /<text[^>]*>20<\/text>/g), 3);
  assert.equal(segs(whole).filter((r) => r.stroke === '#2563eb').length, 3);
  assert.equal(segs(whole).filter((r) => r.stroke === '#15803d').length, 7);
  assert.equal(count(whole, /<text[^>]*>20<\/text>/g), 10);
  assert.equal(3 * 10, 30); assert.equal(60 / 3, 20); assert.equal(10 * 20, 200);
  assert.equal(m.whole(60, 30), 10 * 20);
  assert.ok(texts(part).includes('60 : 3 = 20')); assert.ok(texts(part).includes('30% = 60')); assert.ok(texts(whole).includes('10 · 20 = 200'));
});

test('money bars are drawn to scale: every rect.pc-money is data-value × 360 / 100 000 wide (±0,5 px)', () => {
  let n = 0;
  SVGS.forEach((svg) => moneyRects(svg).forEach((r) => {
    n++;
    assert.ok(Math.abs(W(r) - Number(r['data-value']) * 360 / 100000) <= 0.5, r['data-value'] + ' -> ' + r.width);
  }));
  assert.equal(n, 8);   // down 2 + up 2 + compare 4
});

test('shirt bars: 80 000 + 20 000 = 288 + 72 px; 80 000 + 16 000 = 288 + 57,6 px; the comparison rows; the 100 000 line at 380', () => {
  const [down, up, cmp] = chain('Vì sao giá áo').map((i) => i.svg);
  const pr = (svg) => moneyRects(svg).map((r) => [Number(r['data-value']), W(r), X(r)]);
  const near = (a, b) => assert.ok(close(a, b, 0.01), a + ' vs ' + b);
  const d = pr(down); assert.equal(d.length, 2);
  assert.equal(d[0][0], 80000); near(d[0][1], 288); assert.equal(d[1][0], 20000); near(d[1][1], 72);
  near(d[1][2], d[0][2] + d[0][1]); near(d[0][1] + d[1][1], 360);
  assert.equal(d[0][0] + d[1][0], 100000);
  const u = pr(up); assert.equal(u.length, 2);
  assert.equal(u[0][0], 80000); near(u[0][1], 288); assert.equal(u[1][0], 16000); near(u[1][1], 57.6);
  near(u[1][2] + u[1][1], 20 + 345.6);                     // ends at 365,6, short of the line
  const lineX = lines(up).find((l) => l.stroke === '#dc2626' && l['stroke-dasharray'] === '6 4');
  near(Number(lineX.x1), 20 + 360);
  assert.ok(Number(lineX.x1) - (u[1][2] + u[1][1]) > 0);   // gap of 4 000 · 0,0036 = 14,4 px
  near(Number(lineX.x1) - (u[1][2] + u[1][1]), 4000 * 360 / 100000);
  // dashed green lines cut the 80 000 into 4 parts of 20 000 (down) and 5 parts of 16 000 (up)
  assert.equal(lines(down).filter((l) => l.stroke === '#15803d').length, 3);
  assert.equal(lines(up).filter((l) => l.stroke === '#15803d').length, 4);
  const c = pr(cmp); assert.deepEqual(plain(c.map((x) => x[0])), [80000, 20000, 64000, 16000]);
  near(c[0][1], 288); near(c[1][1], 72); near(c[2][1], 230.4); near(c[3][1], 57.6);
  near(c[2][1] + c[3][1], 288);                             // 64 000 + 16 000 = 80 000
  assert.ok(c[1][1] > c[3][1]);                             // 20 000 > 16 000
  assert.equal(m.percentOf(20, 80000), 16000); assert.equal(80000 - 16000, 64000);
});

test('hook, shoe and map figures carry the right numbers', () => {
  const hook = texts(S.hook.figure.svg);
  ['100 000', '?', '−20%', '+20%', 'Giá áo (đồng): giảm 20% rồi tăng 20%', 'Shirt price (dong): down 20%, then up 20%'].forEach((s) => assert.ok(hook.includes(s), s));
  assert.equal(count(S.hook.figure.svg, /<text[^>]*>\?<\/text>/g), 2);
  const shoe = texts(A.call ? S.apply.figure.svg : '');
  ['250 000 đ', '−20%'].forEach((s) => assert.ok(shoe.includes(s), s));
  assert.ok(shoe.includes('Giá niêm yết 250 000 đồng, giảm 20%')); assert.ok(shoe.includes('List price 250 000 dong, 20% off'));
  const map = texts(S.summary.figure.svg);
  ['30 : 200 = 3/20', '80 · 25/100 = 20', '60 : 30/100 = 200', '25/100 = 25%'].forEach((s) => assert.ok(map.includes(s), s));
  assert.equal(m.percentOf(25, 80), 20); assert.equal(m.whole(60, 30), 200);
  assert.deepEqual(plain(m.simplest(30, 200)), [3, 20]);
  assert.match(S.summary.figure.alt.vi, /25% của 80 là 20/); assert.match(S.summary.figure.alt.en, /25% of 80 is 20/);
});

test('summary: key points, links and review cards agree with the maths', () => {
  assert.equal(S.summary.keyPoints.length, 6);
  S.summary.keyPoints.forEach((k) => assert.ok(k.svg && k.alt.vi && k.alt.en && k.text.vi && k.text.en));
  assert.deepEqual(plain(S.summary.links.map((l) => l.lesson)), ['m5-decimals', 'm7-proportion']);
  S.summary.links.forEach((l) => assert.ok(KL.nodeOrder.includes(l.lesson), l.lesson + ' exists'));
  assert.equal(25 / 100, 0.25);
  assert.match(S.summary.links[0].note.vi, /25% = 25\/100 = 0,25/); assert.match(S.summary.links[0].note.en, /25% = 25\/100 = 0\.25/);
  assert.equal(m.ratio(15, 30), m.ratio(1, 2));
  assert.match(S.summary.links[1].note.vi, /15 : 30 = 1 : 2/);
  assert.match(card('ratio').back.vi, /6 : 9 = 2\/3/); assert.deepEqual(plain(m.simplest(6, 9)), [2, 3]);
  assert.match(card('order').back.en, /15 : 30 = 1\/2 but 30 : 15 = 2/);
  assert.match(card('units').back.vi, /30 : 200 = 3\/20/);
  assert.match(card('percent').back.vi, /30\/40 · 100% = 75%/); assert.equal(m.asPercent(30, 40), 75);
  assert.match(card('part').back.vi, /80 · 25\/100 = 20/);
  assert.match(card('whole').back.vi, /60 : 30\/100 = 200/);
  assert.match(card('myth-divide').back.vi, /3,2/); assert.match(card('myth-divide').back.en, /3\.2/);
  assert.match(card('myth-updown').back.vi, /80 000.*16 000.*96 000/); assert.match(card('myth-updown').back.en, /80 000.*16 000.*96 000/);
  S.review.cards.forEach((c) => { if (c.figure) { assert.ok(SVGS.includes(c.figure.svg)); assert.ok(c.figure.alt.vi && c.figure.alt.en); } });
});

test('explore tasks: four automatic tasks, ids that the widget completes', () => {
  assert.deepEqual(plain(S.explore.tasks.map((t) => t.id)), ['grid', 'of', 'sale', 'back']);
  S.explore.tasks.forEach((t) => { assert.equal(t.auto, true); assert.ok(t.text.vi && t.text.en); });
  assert.equal(S.explore.widget, WIDGET);
  assert.match(S.explore.tasks[0].text.vi, /25%/); assert.match(S.explore.tasks[1].text.vi, /80/);
  assert.match(S.explore.tasks[2].text.vi, /100 000.*20%/); assert.match(S.explore.tasks[3].text.vi, /Tăng lại 20%/);
});

/* ============================================================ the widget runs in a small fake DOM */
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
  doc.head.appendChild = (c) => { if (c.attrs && c.attrs.id) doc.byId[c.attrs.id] = c; return origAppend(c); };
  Object.defineProperty(Node.prototype, 'id', { get() { return this.attrs.id; }, set(v) { this.attrs.id = v; }, configurable: true });
  return doc;
}
function findAll(root, pred) { const out = []; (function w(n) { if (n.tag !== '#text' && pred(n)) out.push(n); (n.children || []).forEach(w); })(root); return out; }
function click(node) { if (node.disabled) return; for (let n = node; n; n = n.parent) (n.listeners.click || []).forEach((fn) => fn({ target: node, type: 'click' })); }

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
  const svgs = findAll(host, (n) => n.tag === 'svg');
  const api = {
    host, done, role, svgs,
    text: (r) => role(r).textContent.replace(/ /g, ' '),
    press: (r, value) => {
      const box = role(r);
      const btn = value === undefined ? box : findAll(box, (n) => n.tag === 'button' && n.attrs['data-value'] === String(value))[0];
      assert.ok(btn, 'button ' + r + '/' + value + ' exists');
      click(btn);
    },
    pressed: (r) => findAll(role(r), (n) => n.tag === 'button' && n.attrs['aria-pressed'] === 'true').map((n) => n.attrs['data-value']),
    cells: () => findAll(svgs[0], (n) => n.attrs.class === 'pc-cell'),
    on: () => findAll(svgs[0], (n) => n.attrs.class === 'pc-cell' && n.attrs['data-on'] === '1'),
    bar: (r) => findAll(svgs[1], (n) => n.attrs['data-role'] === r)[0],
    setM(target) {
      const cur = () => parseInt(api.role('m-val').textContent, 10);
      while (target - cur() >= 10) api.press('m-plus10'); while (cur() - target >= 10) api.press('m-minus10');
      while (target > cur()) api.press('m-plus1'); while (target < cur()) api.press('m-minus1');
    }
  };
  return api;
}
const hiddenCount = (w) => findAll(w.host, (n) => n.hidden === true).length;

test('widget: starts on the hundred grid with 10% and 100; nothing is done yet; the sale pane is hidden', () => {
  const w = mount();
  assert.deepEqual(w.pressed('mode'), ['grid']); assert.deepEqual(w.pressed('whole'), ['100']);
  assert.equal(w.svgs.length, 2);
  assert.equal(w.cells().length, 100); assert.equal(w.on().length, 10);
  assert.equal(w.role('m-val').textContent, '10%');
  assert.deepEqual(w.done, []);
  assert.equal(hiddenCount(w), 1);
  assert.equal(w.svgs[1].parent.hidden, true); assert.equal(w.svgs[0].parent.hidden, false);
  assert.match(w.text('cells'), /10 ô trong 100 ô: 10\/100 = 10%/); assert.match(w.text('cells'), /10 cells out of 100: 10\/100 = 10%/);
  assert.match(w.text('of'), /10% của 100 = 100 · 10\/100 = 10/); assert.match(w.text('of'), /10% of 100 = 100 · 10\/100 = 10/);
  assert.deepEqual(plain(findAll(w.role('whole'), (n) => n.tag === 'button').map((n) => n.attrs['data-value'])), ['100', '200', '80', '40', '500']);
  assert.deepEqual(plain(findAll(w.role('mode'), (n) => n.tag === 'button').map((n) => n.attrs['data-value'])), ['grid', 'sale']);
});

test('widget: the buttons ±1 and ±10 move the percent and stop at 0 and 100', () => {
  const w = mount();
  w.press('m-minus10'); assert.equal(w.role('m-val').textContent, '0%'); assert.equal(w.on().length, 0);
  w.press('m-minus1'); w.press('m-minus10'); assert.equal(w.role('m-val').textContent, '0%'); assert.equal(w.on().length, 0);
  w.press('m-plus1'); assert.equal(w.role('m-val').textContent, '1%'); assert.equal(w.on().length, 1);
  w.press('m-plus10'); assert.equal(w.role('m-val').textContent, '11%'); assert.equal(w.on().length, 11);
  w.setM(95); w.press('m-plus10'); assert.equal(w.role('m-val').textContent, '100%'); assert.equal(w.on().length, 100);
  w.press('m-plus1'); assert.equal(w.role('m-val').textContent, '100%');
  assert.match(w.role('svg-m').textContent, /^100%$/);
});

test('widget grid: for each number a and sample percents the shaded cells = m, in reading order, and the readouts are right', () => {
  const w = mount();
  const wholes = m.WHOLES.slice();
  wholes.forEach((a) => {
    w.press('whole', a); assert.deepEqual(w.pressed('whole'), [String(a)]);
    [0, 1, 7, 25, 33, 50, 99, 100, 40, 10].forEach((mm) => {
      w.setM(mm);
      const cells = w.cells(), on = w.on();
      assert.equal(on.length, mm, a + ' ' + mm);
      assert.deepEqual(plain(cells.map((c, i) => c.attrs['data-on'] === '1' ? i : -1).filter((i) => i >= 0)), Array.from({ length: mm }, (_, i) => i));
      assert.equal(w.role('svg-m').textContent, mm + '%'); assert.equal(on.length, parseInt(w.role('svg-m').textContent, 10));
      const val = m.percentOf(mm, a), cell = a / 100;
      assert.ok(w.text('cells').includes(mm + ' ô trong 100 ô: ' + mm + '/100 = ' + mm + '%'), 'vi cells');
      assert.ok(w.text('cells').includes(mm + (mm === 1 ? ' cell' : ' cells') + ' out of 100'), 'en cells');
      const viCell = 'Mỗi ô: ' + money(a) + ' : 100 = ' + String(cell).replace('.', ','), enCell = 'One cell: ' + money(a) + ' ÷ 100 = ' + cell;
      assert.ok(w.text('cell-value').includes(viCell), viCell); assert.ok(w.text('cell-value').includes(enCell), enCell);
      assert.ok(w.text('of').includes(mm + '% của ' + money(a) + ' = ' + money(a) + ' · ' + mm + '/100 = ' + String(val).replace('.', ',')), 'vi of ' + a + ' ' + mm);
      assert.ok(w.text('of').includes(mm + '% of ' + money(a) + ' = ' + money(a) + ' · ' + mm + '/100 = ' + val), 'en of ' + a + ' ' + mm);
    });
  });
});

test('widget grid: decimals use a comma in vi and a point in en; messages for 0%, 1% and 100%', () => {
  const w = mount();
  w.press('whole', 80); w.setM(25);
  assert.match(w.text('cell-value'), /80 : 100 = 0,8/); assert.match(w.text('cell-value'), /80 ÷ 100 = 0\.8/);
  assert.match(w.text('of'), /25% của 80 = 80 · 25\/100 = 20/); assert.match(w.text('of'), /25% of 80 = 80 · 25\/100 = 20/);
  assert.match(w.text('grid-msg'), /25 · 0,8 = 20/); assert.match(w.text('grid-msg'), /25 · 0\.8 = 20/);
  assert.match(w.text('grid-msg'), /nhân với 25\/100, không chia cho 25/); assert.match(w.text('grid-msg'), /multiply by 25\/100, do not divide by 25/);
  w.press('whole', 500); assert.match(w.text('cell-value'), /500 : 100 = 5/); w.press('whole', 40); assert.match(w.text('cell-value'), /40 : 100 = 0,4/);
  w.setM(0); assert.match(w.text('grid-msg'), /0% là không tô ô nào/); assert.match(w.text('grid-msg'), /0% shades no cells/);
  assert.match(w.text('of'), /0% của 40 = 40 · 0\/100 = 0/);
  w.setM(100); assert.match(w.text('grid-msg'), /100% của 40 chính là 40/); assert.match(w.text('grid-msg'), /100% of 40 is 40 itself/);
  w.setM(1); assert.match(w.text('cells'), /1 cell out of 100/); assert.match(w.text('grid-msg'), /1 cell is 1 · 0\.4 = 0\.4/);
});

test('widget grid: reaching 25% completes "grid", 25% of 80 completes "of"; picking 80 first does not', () => {
  const w = mount();
  w.press('whole', 80); assert.deepEqual(w.done, [], 'choosing 80 alone completes nothing (m is 10)');
  w.setM(20); assert.deepEqual(w.done, []);
  w.press('m-plus1'); w.press('m-plus1'); w.press('m-plus1'); w.press('m-plus1'); assert.deepEqual(w.done, []);   // 24
  w.press('m-plus1'); assert.ok(w.done.includes('grid')); assert.ok(w.done.includes('of')); assert.equal(w.role('m-val').textContent, '25%');
  const v = mount();
  v.setM(25); assert.ok(v.done.includes('grid')); assert.ok(!v.done.includes('of'), '25% with 100 is not "of"');
  v.press('whole', 200); assert.ok(!v.done.includes('of'));
  v.press('whole', 80); assert.ok(v.done.includes('of'));
  assert.ok(!v.done.includes('sale') && !v.done.includes('back'));
});

test('widget sale: defaults, switching mode, bars to scale (price → 360 px)', () => {
  const w = mount();
  w.press('mode', 'sale');
  assert.deepEqual(w.pressed('mode'), ['sale']); assert.equal(w.svgs[0].parent.hidden, true); assert.equal(w.svgs[1].parent.hidden, false);
  assert.deepEqual(w.pressed('price'), ['150000']); assert.deepEqual(w.pressed('off'), ['10']);
  assert.deepEqual(plain(findAll(w.role('price'), (n) => n.tag === 'button').map((n) => n.attrs['data-value'])), ['100000', '150000', '200000', '300000']);
  assert.deepEqual(plain(findAll(w.role('off'), (n) => n.tag === 'button').map((n) => n.attrs['data-value'])), ['10', '15', '20', '25', '50']);
  const old = w.bar('bar-old'), nw = w.bar('bar-new'), off = w.bar('bar-off');
  assert.equal(old.attrs['data-value'], '150000'); assert.equal(W(old.attrs), 360);
  assert.equal(nw.attrs['data-value'], '135000'); assert.ok(close(W(nw.attrs), 324, 0.01));
  assert.equal(off.attrs['data-value'], '15000'); assert.ok(close(W(off.attrs), 36, 0.01));
  assert.equal(w.bar('bar-down'), undefined); assert.equal(w.bar('bar-up'), undefined);
  const offOut = findAll(w.role('sale-out'), (n) => n.attrs['data-role'] === 'off')[0].textContent;   // data-role "off" is also the percent selector
  assert.match(offOut, /Giảm: 10% của 150 000 = 150 000 · 10\/100 = 15 000 đồng/); assert.match(offOut, /Off: 10% of 150 000 = 150 000 · 10\/100 = 15 000 dong/);
  assert.match(w.text('now'), /Giá mới: 150 000 − 15 000 = 135 000 đồng/); assert.match(w.text('now'), /New price: 150 000 − 15 000 = 135 000 dong/);
  assert.equal(w.role('raise').attrs['aria-pressed'], 'false'); assert.match(w.text('raise'), /Tăng lại 10%/); assert.match(w.text('raise'), /Back up 10%/);
  assert.deepEqual(w.done, []);
});

test('widget sale: every price × percent, bars to scale, new + off = old, back-up bars and readouts', () => {
  const w = mount();
  w.press('mode', 'sale');
  let n = 0;
  m.PRICES.forEach((price) => m.OFFS.forEach((mm) => {
    w.press('price', price); w.press('off', mm);
    const off = price * mm / 100, down = price - off, up = down * mm / 100;
    const k = 360 / price;
    assert.equal(w.bar('bar-old').attrs['data-value'], String(price));
    assert.equal(Number(w.bar('bar-new').attrs['data-value']), down); assert.equal(Number(w.bar('bar-off').attrs['data-value']), off);
    assert.ok(close(W(w.bar('bar-new').attrs), down * k, 0.01)); assert.ok(close(W(w.bar('bar-off').attrs), off * k, 0.01));
    assert.ok(close(W(w.bar('bar-new').attrs) + W(w.bar('bar-off').attrs), 360, 0.02));
    assert.ok(close(X(w.bar('bar-off').attrs), 20 + down * k, 0.01));
    assert.match(w.text('now'), new RegExp('= ' + money(down) + ' đồng')); assert.match(w.text('now'), new RegExp('= ' + money(down) + ' dong'));
    // back up
    if (w.bar('bar-down') === undefined) w.press('raise');
    assert.equal(w.role('raise').attrs['aria-pressed'], 'true');
    assert.equal(Number(w.bar('bar-down').attrs['data-value']), down); assert.equal(Number(w.bar('bar-up').attrs['data-value']), up);
    assert.ok(close(W(w.bar('bar-down').attrs), down * k, 0.01)); assert.ok(close(W(w.bar('bar-up').attrs), up * k, 0.01));
    const end = X(w.bar('bar-up').attrs) + W(w.bar('bar-up').attrs);
    assert.ok(end < 20 + 360, 'the orange bar ends before the red line: ' + price + ' ' + mm);
    assert.ok(close(20 + 360 - end, (price - down - up) * k, 0.02));
    assert.match(w.text('up'), new RegExp(mm + '% của ' + money(down) + ' = ' + money(up) + ', được ' + money(down + up) + ' đồng'));
    assert.match(w.text('up'), new RegExp('giving ' + money(down + up) + ' dong'));
    assert.match(w.text('gap'), new RegExp('Thấp hơn giá cũ ' + money(price - down - up) + ' đồng')); assert.match(w.text('gap'), new RegExp(money(price - down - up) + ' dong below the old price'));
    n++;
  }));
  assert.equal(n, 20);
});

test('widget sale: 100 000 −20% completes "sale"; "Back up 20%" completes "back"; other values do not', () => {
  const w = mount();
  w.press('mode', 'sale');
  w.press('price', 100000); assert.deepEqual(w.done, [], 'price alone');
  w.press('off', 25); assert.deepEqual(w.done, []);
  w.press('off', 20); assert.ok(w.done.includes('sale')); assert.ok(!w.done.includes('back'));
  assert.match(w.text('now'), /100 000 − 20 000 = 80 000 đồng/); assert.match(w.text('now'), /100 000 − 20 000 = 80 000 dong/);
  assert.equal(w.bar('bar-down'), undefined);
  w.press('raise'); assert.ok(w.done.includes('back'));
  assert.ok(close(W(w.bar('bar-down').attrs), 288, 0.01)); assert.ok(close(W(w.bar('bar-up').attrs), 57.6, 0.01));
  assert.match(w.text('gap'), /Thấp hơn giá cũ 4 000 đồng/); assert.match(w.text('gap'), /4 000 dong below the old price/);
  assert.match(w.text('up'), /20% của 80 000 = 16 000, được 96 000 đồng/);
  w.press('raise'); assert.equal(w.bar('bar-down'), undefined); assert.equal(w.role('raise').attrs['aria-pressed'], 'false');
  assert.match(w.text('raise'), /Tăng lại 20%/);
  // the other lesson example: 300 000, 50% off then 50% on = 225 000
  w.press('price', 300000); w.press('off', 50); w.press('raise');
  assert.match(w.text('up'), /50% của 150 000 = 75 000, được 225 000 đồng/); assert.match(w.text('gap'), /75 000 đồng/);
  // "back" with a 10% rise only does not count
  const v = mount(); v.press('mode', 'sale'); v.press('raise');
  assert.deepEqual(v.done, [], 'raise at 10% completes nothing');
  v.press('off', 20); assert.deepEqual(v.done.filter((x) => x === 'back').length > 0, true);   // 20% with the bar up
  assert.ok(!v.done.includes('sale'), '150 000 is not the task price');
});

test('widget: all four explore tasks complete in one run, and the ids match the lesson\'s tasks', () => {
  const w = mount();
  w.setM(25); w.press('whole', 80);
  w.press('mode', 'sale'); w.press('price', 100000); w.press('off', 20); w.press('raise');
  const got = [...new Set(w.done)].sort();
  assert.deepEqual(plain(got), plain(S.explore.tasks.map((t) => t.id).sort()));
  // switching back to the grid keeps it working
  w.press('mode', 'grid'); assert.equal(w.svgs[0].parent.hidden, false); assert.equal(w.on().length, 25);
});

test('widget: the fake-DOM run raises no warnings and all labels are bilingual', () => {
  const w = mount();
  assert.match(w.host.textContent, /Lưới trăm ô/); assert.match(w.host.textContent, /Hundred grid/);
  assert.match(w.host.textContent, /Giảm giá/); assert.match(w.host.textContent, /Discount/);
  assert.match(w.host.textContent, /Phần trăm m/); assert.match(w.host.textContent, /Percent m/);
  assert.match(w.host.textContent, /Giá niêm yết \(đồng\)/); assert.match(w.host.textContent, /List price \(dong\)/);
  assert.doesNotMatch(w.host.textContent, /undefined|NaN|null/);
  w.press('mode', 'sale'); w.press('raise');
  assert.doesNotMatch(w.host.textContent, /undefined|NaN|null/);
});

/* Đợt nguồn mở 3 (Illustrative Mathematics 6–8, v3, Grade 6 Unit 3 "Unit Rates and Percentages", CC BY 4.0, chỉ lấy ý):
 * hình trục số đôi m6-pc-chain-doubleline (bước 3) và câu m6-pc-whatif-whole (bước 5, đổi 40% của p-whole thành 30%). */
test('nguồn mở đợt 3: double number line 120 books = 100%; 12 girls = 30% -> 40 pupils', () => {
  assert.equal(L.version, 4);
  const blocks = S.why.blocks;
  assert.ok(blocks.length <= 14);
  const i = blocks.findIndex((b) => b.id === 'm6-pc-chain-doubleline');
  assert.equal(i, blocks.length - 1, 'last block, after the "real" callout');
  assert.equal(blocks[i - 1].kind, 'real');
  const svg = blocks[i].svg;
  const pairs = lines(svg).filter((l) => l.class === 'pc-pair');
  assert.equal(pairs.length, 5);
  pairs.forEach((l) => {
    const books = Number(l['data-books']), pct = Number(l['data-pct']);
    assert.equal(m.percentOf(pct, 120), books, pct + '% of 120');
    assert.equal(Number(l.x1), 110 + books * 2, 'books to scale: 2 px a book');
    assert.equal(Number(l.x1), 110 + pct * 2.4, 'percent to scale: 2.4 px a percent');
    assert.ok(texts(svg).includes(String(books)) && texts(svg).includes(pct + '%'));
  });
  const hi = rects(svg).find((r) => r.class === 'pc-hi');
  assert.ok(X(hi) < 290 && X(hi) + W(hi) > 290 && X(hi) > 230 && X(hi) + W(hi) < 350, 'the green box holds 90 / 75% only');
  assert.match(blocks[i].caption.vi, /120 cuốn sách là 100%/);

  const q = P('m6-pc-whatif-whole');
  assert.equal(q.kind, 'what-if');
  const pr = S.practice.questions;
  assert.equal(pr.indexOf(q), pr.findIndex((x) => x.id === 'p-whole') + 1, 'after p-whole');
  assert.ok(pr.length <= 8);
  assert.equal(P('p-whole').answer, m.whole(12, 40));
  assert.equal(num(correct(q)[0].text.vi), m.whole(12, 30));
  assert.equal(m.whole(12, 30), 40);
  assert.deepEqual(plain(q.options.filter((o) => !o.correct).map((o) => num(o.text.vi))), [m.whole(12, 40), 12 * 30]);
  assert.equal(m.percentOf(30, 30), 9, '30% of 30 is 9, not 12');
  assert.ok(!texts(q.figure.svg).some((t) => /\b40 (học sinh|pupils)/.test(t)), 'the answer is not drawn');
  assert.ok(texts(q.figure.svg).some((t) => /\? học sinh/.test(t)));
  [svg, q.figure.svg].forEach((g) => [...g.matchAll(/<text([^>]*)>/g)].forEach((t) => {
    if (/class="en"/.test(t[1])) return;
    assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= 18, t[0]);
  }));
});
