/* Model, answer cross-checks, picture counts and the widget run for the m6-percent lesson (Toán 6 Bài 31: tỉ số và tỉ số phần trăm).
 * Expected values are worked out here from the maths (integer arithmetic, hand-written readings), not copied from the lesson;
 * pictures are rendered and their shapes counted, the widget is mounted in a small fake DOM. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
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
  assert.deepEqual(plain(m.WHOLES), [60, 100, 120]);
  assert.deepEqual(plain(m.PRICES), [70000, 90000, 100000]);
  assert.deepEqual(plain(m.OFFS), [10, 20, 25, 50]);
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
  assert.equal(n, 12);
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
test('facts: ratios 15:30 = 1/2, 30:15 = 2, 50 minutes : 2 hours = 5/12 (not 25), 6:9 = 2/3', () => {
  assert.equal(m.ratio(15, 30), 0.5); assert.equal(m.ratio(30, 15), 2);
  assert.notEqual(m.ratio(15, 30), m.ratio(30, 15));
  assert.deepEqual(plain(m.simplest(15, 30)), [1, 2]);
  assert.equal(2 * 60, 120); assert.deepEqual(plain(m.simplest(50, 2 * 60)), [5, 12]);
  assert.equal(50 / 2, 25); assert.ok(50 / 2 > 1 && 50 < 120);   // 25 would say the swim lasted 25 times as long as the ride
  const r = m.ratioUnits(30, 'cm', 2, 'm');                      // the numbers of p-units
  assert.equal(r.b, 200); assert.deepEqual(plain(m.simplest(r.a, r.b)), [3, 20]);
  const units = callouts().find((b) => /50 : 2 = 25/.test(b.text.vi));
  assert.match(units.text.vi, /50 : 120 = 5\/12/); assert.match(units.text.en, /50 : 2 = 25.*50 : 120 = 5\/12/);
  assert.deepEqual(plain(m.simplest(6, 9)), [2, 3]);
  const t = chain('Tỉ số:').map((i) => i.text);
  assert.match(t[0].vi, /15 : 30 = 1\/2/); assert.match(t[0].en, /15 : 30 = 1\/2/);
  assert.match(t[1].vi, /30 : 15 = 2/); assert.match(t[1].en, /30 : 15 = 2/);
  assert.match(t[2].vi, /2 giờ = 120 phút.*50 : 120 = 5\/12/); assert.match(t[2].en, /2 hours to 120 minutes.*50 : 120 = 5\/12/);
});

test('facts: 10/40, 900/1 500, 30/40, 8/20, 13/20 as percentages', () => {
  assert.equal(10 * 100 / 40, 25); assert.equal(900 * 100 / 1500, 60); assert.equal(30 * 100 / 40, 75);
  assert.equal(8 * 100 / 20, 40); assert.equal(13 * 100 / 20, 65);
  assert.equal(m.asPercent(10, 40), 25); assert.equal(m.asPercent(900, 1500), 60);
  const t = chain('Tỉ số phần trăm').map((i) => i.text);
  assert.match(t[1].vi, /10\/40 · 100% = 25%/); assert.match(t[1].en, /10\/40 · 100% = 25%/);
  assert.match(t[2].vi, /1,5 l = 1 500 ml.*900\/1 500 · 100% = 60%/); assert.match(t[2].en, /1\.5 l to 1 500 ml.*900\/1 500 · 100% = 60%/);
  assert.equal(m.convert(1.5, 'l', 'ml'), 1500);
});

test('facts: 25% of 60 = 15 (not 60 : 25 = 2,4), 20% of 100 000 = 20 000, the quarter', () => {
  assert.equal(m.percentOf(25, 60), 15); assert.equal(60 / 4, 15); assert.equal(25 / 100, 1 / 4);
  assert.equal(60 / 25, 2.4); assert.notEqual(60 / 25, 15);
  assert.equal(m.percentOf(20, 100000), 20000);
  const t = chain('Bài toán 1').map((i) => i.text);
  assert.match(t[2].vi, /60 · 25\/100 = 15/); assert.match(t[2].en, /60 · 25\/100 = 15/);
  const myth = callouts().find((b) => b.kind === 'myth' && /60 : 25/.test(b.text.vi));
  assert.ok(myth); assert.match(myth.text.vi, /2,4/); assert.match(myth.text.en, /2\.4/); assert.match(myth.text.vi, /60 · 25\/100 = 15/);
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
  assert.ok(texts(chain('Vì sao giá áo')[1].svg).includes('Vẫn thiếu 4 000 đồng'));
});

test('facts: 75 pages = 30% -> 250 pages; the myth 75 · 30/100 = 22,5 is 30% of 75', () => {
  assert.equal(m.whole(75, 30), 250); assert.equal(75 / 3, 25); assert.equal(10 * 25, 250);
  assert.equal(m.percentOf(30, 75), 22.5);
  const myth = callouts().find((b) => b.kind === 'myth' && /22,5 trang/.test(b.text.vi));
  assert.ok(myth); assert.match(myth.text.en, /22\.5 pages/); assert.match(myth.text.vi, /75 : 30\/100 = 250/);
  const t = chain('Bài toán 2').map((i) => i.text);
  assert.match(t[0].vi, /75 : 3 = 25/); assert.match(t[1].vi, /10 · 25 = 250/); assert.match(t[1].en, /10 · 25 = 250/);
});

test('facts: interest 5% of 2 000 000 = 100 000; 5 000 000 · 6% = 300 000 = 300 thousand', () => {
  assert.equal(m.percentOf(5, 2000000), 100000); assert.equal(m.percentOf(6, 5000000), 300000);
  const real = callouts().find((b) => b.kind === 'real');
  assert.match(real.text.vi, /5%.*2 000 000.*100 000/); assert.match(real.text.en, /5%.*2 000 000.*100 000/);
});

test('facts: 200 000 +10% = 220 000, −10% = 198 000; 250 000 −20% = 200 000 (off 50 000); 150 000 −20% = 120 000 vs 125 000', () => {
  assert.equal(m.increase(200000, 10).now, 220000); assert.equal(m.discount(220000, 10).now, 198000); assert.equal(m.discount(220000, 10).off, 22000);
  assert.deepEqual(plain(m.discount(250000, 20)), { off: 50000, now: 200000 });
  assert.equal(m.discount(150000, 20).now, 120000); assert.equal(150000 - 25000, 125000);
  assert.ok(m.discount(150000, 20).off > 25000);
  const fb = (q) => q.options.map((o) => o.feedback.vi + ' ' + o.feedback.en).join(' ');
  const q2wrong = (q) => q.options.filter((o) => !o.correct).map((o) => o.feedback.vi + ' ' + o.feedback.en).join(' ');
  assert.doesNotMatch(q2wrong(P('p-updown')), /198 000/);
  assert.match(fb(P('p-updown')), /220 000/); assert.match(fb(P('p-updown')), /22 000/); assert.match(fb(P('p-updown')), /198 000/);
  assert.match(fb(A('a-shoes')), /50 000/); assert.match(fb(A('a-shoes')), /200 000/);
  assert.match(fb(A('a-two-shops')), /30 000/); assert.match(fb(A('a-two-shops')), /120 000/); assert.doesNotMatch(q2wrong(A('a-two-shops')), /30 000|120 000|125 000/, 'the wrong options do not print the prices');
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

test('check c-gift: 42 000 is 15% -> 280 000; distractors are 15% of 42 000, 1% of the whole, ×10', () => {
  const q = C('c-gift');
  assert.equal(m.whole(42000, 15), 280000);
  assert.equal(m.percentOf(15, 280000), 42000);          // check by substitution
  assert.equal(correct(q).length, 1);
  assert.equal(num(correct(q)[0].text.vi), 280000); assert.equal(num(correct(q)[0].text.en), 280000);
  assert.deepEqual(plain(q.options.map((o) => num(o.text.vi))), [280000, m.percentOf(15, 42000), 42000 / 15, 42000 * 10]);
  assert.deepEqual(plain(q.options.map((o) => num(o.text.en))), [280000, 6300, 2800, 420000]);
  q.options.filter((o) => !o.correct).forEach((o) => assert.notEqual(num(o.text.vi), 280000));
  assert.ok(m.whole(42000, 15) > 42000);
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

test('practice p-units: Minh forgot to change 2 m into cm; 30 : 200 = 3/20; the other options are wrong', () => {
  const q = P('p-units');
  assert.equal(correct(q).length, 1);
  assert.equal(q.options.indexOf(correct(q)[0]), 0);
  assert.match(correct(q)[0].text.vi, /2 m ra 200 cm/); assert.match(correct(q)[0].text.en, /2 m was not changed to 200 cm/);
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

test('practice p-updown: Shop A (+10% then −10%) and Shop B (−10% then +10%) on 200 000 both give 198 000', () => {
  const q = P('p-updown');
  const aFinal = m.discount(m.increase(200000, 10).now, 10).now;
  const bFinal = m.downUp(200000, 10).final;
  assert.equal(aFinal, 198000); assert.equal(bFinal, 198000);
  assert.equal(aFinal, bFinal);
  assert.equal(correct(q).length, 1);
  assert.equal(q.options.indexOf(correct(q)[0]), 0);
  assert.match(correct(q)[0].text.vi, /Bằng nhau/); assert.match(correct(q)[0].text.en, /Equal/);
  assert.ok(aFinal < 200000);
});

test('practice p-two-problems: six items in two buckets of three, each with the right bucket and result in its feedback', () => {
  const q = P('p-two-problems');
  assert.deepEqual(plain(q.buckets.map((b) => b.id)), ['part', 'whole']);
  assert.equal(q.items.length, 6);
  const expect = [
    ['part', m.percentOf(30, 90000), 27000],
    ['part', m.percentOf(35, 40), 14],
    ['part', m.percentOf(45, 600), 270],
    ['whole', m.whole(18, 45), 40],
    ['whole', m.whole(9, 75), 12],
    ['whole', m.whole(36000, 15), 240000]
  ];
  expect.forEach(([bucket, val, lit], i) => {
    assert.equal(val, lit, 'recomputed value ' + i);
    assert.equal(q.items[i].bucket, bucket, 'item ' + i);
    assert.ok(q.items[i].feedback.vi.includes(m.fmt(val, 'vi')), 'vi feedback has ' + val);
    assert.ok(q.items[i].feedback.en.includes(m.fmt(val, 'en')), 'en feedback has ' + val);
  });
  assert.equal(q.items.filter((i) => i.bucket === 'part').length, 3); assert.equal(q.items.filter((i) => i.bucket === 'whole').length, 3);
  // "know the number, find the part": the part is smaller than the number given; "know the part": the whole is bigger
  assert.ok(90000 > 27000 && 40 > 14 && 600 > 270);
  assert.ok(m.whole(18, 45) > 18 && m.whole(9, 75) > 9 && m.whole(36000, 15) > 36000);
  const given = [[90000, 30], [40, 35], [600, 45], [18, 45], [9, 75], [36000, 15]];     // the prompts really hold the numbers used above
  given.forEach(([a, b], i) => ['vi', 'en'].forEach((l) => { assert.ok(q.items[i].text[l].includes(money(a)), i + ' ' + a); assert.ok(q.items[i].text[l].includes(b + '%'), i + ' ' + b); }));
  q.items.forEach((it) => { assert.ok(q.buckets.some((b) => b.id === it.bucket)); assert.ok(it.text.vi && it.text.en); });
});

test('practice p-of: 25% of 80 = 20; the common errors 3,2 / 2 000 / 55 / 320 are what the wrong rules give', () => {
  const q = P('p-of');
  assert.equal(q.prompt.vi, 'Tính 25% của 80.'); assert.equal(q.prompt.en, 'Work out 25% of 80.');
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
  assert.ok(BIS.some((b) => /\b2,4\b/.test(b.vi) && /\b2\.4\b/.test(b.en)));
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

test('jug picture: 900 ml of water on a 1 500 ml jug is exactly 60% of the height, marks at 500, 1 000, 1 500', () => {
  const svg = chain('Tỉ số phần trăm')[2].svg;
  const water = svg.match(/<rect class="pc-water" ([^>]*)\/>/); assert.ok(water);
  const w = attrs(water[1]);
  assert.equal(Number(w['data-ml']), 900);
  const jug = rects(svg).find((r) => r.rx === '6');
  const top = Number(jug.y), bot = top + Number(jug.height);
  assert.equal(bot - top, 160);
  const level = Number(w.y);                                  // top of the water
  assert.ok(close((bot - level) / (bot - top), 900 / 1500, 1e-9), 'water level is 60% of the jug');
  assert.ok(close((bot - level) / (bot - top), m.asPercent(900, 1500) / 100, 1e-9));
  // the marks sit at 1/3, 2/3 and the top of the jug
  const marks = lines(svg).filter((l) => l.stroke === '#0369a1').map((l) => Number(l.y1));
  assert.equal(marks.length, 3);
  [500, 1000, 1500].forEach((ml, i) => assert.ok(close(marks[i], bot - (bot - top) * ml / 1500, 1e-6), 'mark ' + ml));
  assert.ok(close(marks[2], top, 1e-9));
  const t = texts(svg);
  ['500', '1 000', '1 500', '900', '= 60%', '1,5 l = 1 500 ml', '1.5 l = 1 500 ml'].forEach((s) => assert.ok(t.includes(s), s));
  assert.ok(level > marks[1] && level < marks[0], '900 ml lies between the 500 and 1 000 marks');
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

test('time picture: 50 minutes and 120 minutes at the same scale (150 px : 360 px = 5/12)', () => {
  const svg = chain('Tỉ số:')[2].svg;
  const [swim, ride] = rects(svg).filter((r) => r.class === 'pc-time');
  assert.equal(Number(swim['data-min']), 50); assert.equal(Number(ride['data-min']), 120);
  assert.equal(W(swim) / 50, W(ride) / 120); assert.equal(X(swim), X(ride));          // same px per minute, same start
  assert.deepEqual(plain(m.simplest(W(swim), W(ride))), [5, 12]);
  const t = texts(svg);
  ['50 : 120 = 5/12', 'Bơi: 50 phút', 'Đạp xe: 2 giờ = 120 phút', 'Swimming: 50 min', 'Cycling: 2 h = 120 min'].forEach((s) => assert.ok(t.includes(s), s));
  assert.equal(S.summary.keyPoints[1].svg, svg); assert.equal(card('units').figure.svg, svg);
});

test('quarter picture: a bar of 60 in 4 equal parts of 15, the first one shaded', () => {
  const svg = chain('Bài toán 1')[2].svg;
  const sg = segs(svg);
  assert.equal(sg.length, 4);
  sg.forEach((r) => assert.equal(W(r), 90));
  assert.deepEqual(plain(sg.map((r) => r.fill)), ['#dbeafe', '#fff', '#fff', '#fff']);
  assert.equal(count(svg, /<text[^>]*>15<\/text>/g), 4);
  const t = texts(svg);
  assert.ok(t.includes('60')); assert.ok(t.includes('25%')); assert.ok(t.includes('25% = 25/100 = 1/4'));
  assert.equal(60 / 4, 15); assert.equal(sg.length * 15, 60);
  assert.equal(m.percentOf(25, 60), 15);
});

test('book pictures: 10 cells of 10%; 3 cells = 75 pages (25 each); the whole is 10 · 25 = 250', () => {
  const part = chain('Bài toán 2')[0].svg, whole = chain('Bài toán 2')[1].svg;
  [part, whole].forEach((svg) => { assert.equal(segs(svg).length, 10); segs(svg).forEach((r) => assert.equal(W(r), 36)); });
  assert.equal(segs(part).filter((r) => r.stroke === '#2563eb').length, 3);
  assert.equal(segs(part).filter((r) => r.stroke === '#94a3b8').length, 7);
  assert.equal(count(part, /<text[^>]*>25<\/text>/g), 3);
  assert.equal(segs(whole).filter((r) => r.stroke === '#2563eb').length, 3);
  assert.equal(segs(whole).filter((r) => r.stroke === '#15803d').length, 7);
  assert.equal(count(whole, /<text[^>]*>25<\/text>/g), 10);
  assert.equal(3 * 10, 30); assert.equal(75 / 3, 25); assert.equal(10 * 25, 250);
  assert.equal(m.whole(75, 30), 10 * 25);
  assert.ok(texts(part).includes('75 : 3 = 25')); assert.ok(texts(part).includes('30% = 75')); assert.ok(texts(whole).includes('10 · 25 = 250'));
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
  ['100 000', '?', '−20%', '+20%', 'Giảm 20% rồi tăng 20% (đồng)', 'Down 20%, then up 20% (dong)'].forEach((s) => assert.ok(hook.includes(s), s));
  assert.equal(count(S.hook.figure.svg, /<text[^>]*>\?<\/text>/g), 2);
  const shoe = texts(A.call ? S.apply.figure.svg : '');
  ['250 000', '−20%', 'Giá niêm yết (đồng)', 'List price (dong)'].forEach((s) => assert.ok(shoe.includes(s), s));
  const qShoe = A('a-shoes');
  assert.ok(!texts(qShoe.figure.svg).some((t) => /200 000|50 000$|80%/.test(t) && t !== '250 000'), 'a-shoes figure leaks neither the prices nor 80%');
  const [pay, cut] = rects(qShoe.figure.svg).filter((r) => r.height === '44').map(W); assert.ok(close(cut / (pay + cut), 0.2), 'the red part is 20% of the bar');
  assert.doesNotMatch(qShoe.figure.alt.vi + ' ' + qShoe.figure.alt.en, /200 000|80%/, 'a-shoes alt does not leak 200 000');
  const map = texts(S.summary.figure.svg);
  ['50 phút, 2 giờ', '50 : 120 = 5/12', '25% của 60', '= 15', '30% là 75', '100% = 250', '25/100 = 25%'].forEach((s) => assert.ok(map.includes(s), s));
  assert.equal(m.percentOf(25, 60), 15); assert.equal(m.whole(75, 30), 250);
  assert.deepEqual(plain(m.simplest(50, 120)), [5, 12]);
  assert.match(S.summary.figure.alt.vi, /25% của 60 là 15/); assert.match(S.summary.figure.alt.en, /25% of 60 is 15/);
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
  assert.match(card('units').back.vi, /50 : 120 = 5\/12/); assert.match(card('units').back.en, /50 ÷ 2 = 25 is wrong.*50 : 120 = 5\/12/);
  assert.match(card('percent').back.vi, /30\/40 · 100% = 75%/); assert.equal(m.asPercent(30, 40), 75);
  assert.match(card('part').back.vi, /60 · 25\/100 = 15/);
  assert.match(card('whole').back.vi, /75 : 30\/100 = 250/);
  assert.match(card('myth-divide').back.vi, /2,4/); assert.match(card('myth-divide').back.en, /2\.4/);
  assert.match(card('myth-updown').back.vi, /80 000.*16 000.*96 000/); assert.match(card('myth-updown').back.en, /80 000.*16 000.*96 000/);
  S.review.cards.forEach((c) => { if (c.figure) { assert.ok(SVGS.includes(c.figure.svg)); assert.ok(c.figure.alt.vi && c.figure.alt.en); } });
});

test('explore tasks: four automatic tasks, ids that the widget completes', () => {
  assert.deepEqual(plain(S.explore.tasks.map((t) => t.id)), ['grid', 'of', 'sale', 'back']);
  S.explore.tasks.forEach((t) => { assert.equal(t.auto, true); assert.ok(t.text.vi && t.text.en); });
  assert.equal(S.explore.widget, WIDGET);
  assert.match(S.explore.tasks[0].text.vi, /25%/); assert.match(S.explore.tasks[1].text.vi, /60/);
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
const shown = (w, role) => findAll(w.host, (n) => n.attrs && n.attrs['data-role'] === role).length;
const half = (mm) => (mm < 50 ? 'lt' : mm > 50 ? 'gt' : 'eq');
/** Real clicks: choose a guess, then check. */
const answer = (w, pane, v) => { w.press(pane + '-guess', v); w.press(pane + '-check'); };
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
  assert.equal(shown(w, 'cell-value') + shown(w, 'of'), 0, 'no value of one cell and no result before the check');
  answer(w, 'grid', 'lt');
  assert.match(w.text('of'), /10% của 100 = 100 · 10\/100 = 10/); assert.match(w.text('of'), /10% of 100 = 100 · 10\/100 = 10/); assert.deepEqual(w.done, []);
  assert.deepEqual(plain(findAll(w.role('whole'), (n) => n.tag === 'button').map((n) => n.attrs['data-value'])), ['60', '100', '120']);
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
      const val = a * mm / 100, cell = a / 100;
      assert.equal(shown(w, 'of') + shown(w, 'cell-value'), 0, 'hidden before the check: ' + a + ' ' + mm);
      answer(w, 'grid', half(mm));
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
  w.press('whole', 60); w.setM(25); answer(w, 'grid', 'lt');
  assert.match(w.text('cell-value'), /60 : 100 = 0,6/); assert.match(w.text('cell-value'), /60 ÷ 100 = 0\.6/);
  assert.match(w.text('of'), /25% của 60 = 60 · 25\/100 = 15/); assert.match(w.text('of'), /25% of 60 = 60 · 25\/100 = 15/);
  assert.match(w.text('grid-msg'), /25 · 0,6 = 15/); assert.match(w.text('grid-msg'), /25 · 0\.6 = 15/); assert.match(w.text('grid-msg'), /một nửa của 60 là 30/);
  assert.match(w.text('grid-msg'), /nhân với 25\/100, không chia cho 25/); assert.match(w.text('grid-msg'), /Multiply by 25\/100, do not divide by 25/);
  w.press('whole', 120); answer(w, 'grid', 'lt'); assert.match(w.text('cell-value'), /120 : 100 = 1,2/); assert.match(w.text('cell-value'), /120 ÷ 100 = 1\.2/);
  w.setM(0); assert.doesNotMatch(w.text('grid-msg'), /bằng 0|is 0/); answer(w, 'grid', 'lt');
  assert.match(w.text('grid-msg'), /0% là không tô ô nào, nên 0% của 120 bằng 0/); assert.match(w.text('grid-msg'), /0% shades no cells, so 0% of 120 is 0/);
  assert.match(w.text('of'), /0% của 120 = 120 · 0\/100 = 0/);
  w.setM(100); answer(w, 'grid', 'gt'); assert.match(w.text('grid-msg'), /100% của 120 chính là 120/); assert.match(w.text('grid-msg'), /100% of 120 is 120 itself/);
  w.setM(1); answer(w, 'grid', 'lt'); assert.match(w.text('cells'), /1 cell out of 100/); assert.match(w.text('grid-msg'), /1 cell is 1 · 1\.2 = 1\.2/);
});

const PLACE = (w, pane) => findAll(w.role(pane + '-guess'), (n) => n.tag === 'button').map((n) => n.attrs['data-value']);
const press = (w, pane, i) => w.press(pane + '-guess', PLACE(w, pane)[i]);

test('widget grid: 25% of 100 completes only "grid", 25% of 60 only "of"; nothing without a right first prediction', () => {
  const w = mount();
  w.press('whole', 60); assert.deepEqual(w.done, [], 'choosing 60 alone completes nothing (m is 10)');
  w.setM(24); answer(w, 'grid', 'lt'); assert.deepEqual(w.done, [], '24% is not the task');
  w.setM(25); assert.deepEqual(w.done, [], 'reaching 25% is not enough');
  w.press('grid-check'); assert.deepEqual(w.done, []); assert.match(w.text('grid-msg'), /chọn một dự đoán trước/); assert.equal(shown(w, 'of'), 0, 'checking with no guess shows nothing');
  w.press('grid-guess', 'lt'); assert.deepEqual(w.done, [], 'choosing without checking'); assert.equal(shown(w, 'of'), 0);
  w.press('grid-check'); assert.deepEqual(plain(w.done), ['of']);
  w.press('whole', 120); answer(w, 'grid', 'lt'); assert.deepEqual(plain(w.done), ['of']);
  w.press('whole', 100); answer(w, 'grid', 'lt'); assert.deepEqual(plain(w.done), ['of', 'grid']);
  const v = mount(); v.setM(25); answer(v, 'grid', 'lt'); assert.deepEqual(plain(v.done), ['grid']);
});

test('widget grid: a missed case stays locked until another case is right first time (mode, same number, ±1 do not help)', () => {
  const w = mount(), miss = (a) => { w.press('whole', a); answer(w, 'grid', 'gt'); };
  w.setM(25); miss(100); assert.match(w.text('grid-msg'), /Con đoán nhiều hơn, kết quả là ít hơn/); assert.match(w.text('grid-msg'), /You predicted more; the result is less/);
  const again = () => { answer(w, 'grid', 'lt'); assert.deepEqual(w.done, []); };
  again(); w.press('whole', 100); again(); w.press('mode', 'sale'); w.press('mode', 'grid'); again(); w.press('m-plus1'); w.press('m-minus1'); again();
  // wrong A, wrong B, back to A: still locked
  miss(60); w.press('whole', 100); again(); w.press('whole', 60); again();
  assert.match(w.text('grid-msg'), /Con thử một trường hợp khác/);
  w.press('whole', 120); answer(w, 'grid', 'lt'); assert.deepEqual(w.done, []);
  w.press('whole', 100); assert.match(w.text('grid-msg'), /Con được thử lại trường hợp này/); assert.equal(shown(w, 'of'), 0, 'the result is hidden again');
  answer(w, 'grid', 'lt'); w.press('whole', 60); answer(w, 'grid', 'lt'); assert.deepEqual(plain(w.done), ['grid', 'of']);
  assert.match(w.text('grid-msg'), /Dự đoán của con đúng/);
  // replay of a right case: the message stays true and nothing changes
  w.press('whole', 100); assert.match(w.text('grid-msg'), /Dự đoán của con đúng/); w.press('grid-guess', 'gt'); w.press('grid-check'); assert.match(w.text('grid-msg'), /Dự đoán của con đúng/);
});

test('widget sale: defaults, switching mode; only the old price is drawn before the check; bars to scale (price → 360 px)', () => {
  const w = mount();
  w.press('mode', 'sale');
  assert.deepEqual(w.pressed('mode'), ['sale']); assert.equal(w.svgs[0].parent.hidden, true); assert.equal(w.svgs[1].parent.hidden, false);
  assert.deepEqual(w.pressed('price'), ['70000']); assert.deepEqual(w.pressed('off'), ['10']);
  assert.deepEqual(plain(findAll(w.role('price'), (n) => n.tag === 'button').map((n) => n.attrs['data-value'])), ['70000', '90000', '100000']);
  assert.deepEqual(plain(findAll(w.role('off'), (n) => n.tag === 'button').map((n) => n.attrs['data-value'])), ['10', '20', '25', '50']);
  const old = w.bar('bar-old');
  assert.equal(old.attrs['data-value'], '70000'); assert.equal(W(old.attrs), 360);
  ['bar-new', 'bar-off', 'bar-down', 'bar-up'].forEach((b) => assert.equal(w.bar(b), undefined, b)); assert.equal(shown(w, 'now') + shown(w, 'up') + shown(w, 'gap'), 0); assert.equal(shown(w, 'unknown'), 1);
  assert.equal(w.role('sale-out').textContent, '');
  answer(w, 'sale', 63000);
  const nw = w.bar('bar-new'), off = w.bar('bar-off');
  assert.equal(nw.attrs['data-value'], '63000'); assert.ok(close(W(nw.attrs), 324, 0.01));
  assert.equal(off.attrs['data-value'], '7000'); assert.ok(close(W(off.attrs), 36, 0.01));
  assert.equal(w.bar('bar-down'), undefined); assert.equal(w.bar('bar-up'), undefined);
  const offOut = findAll(w.role('sale-out'), (n) => n.attrs['data-role'] === 'off')[0].textContent;   // data-role "off" is also the percent selector
  assert.match(offOut, /Giảm: 10% của 70 000 = 70 000 · 10\/100 = 7 000 đồng/); assert.match(offOut, /Off: 10% of 70 000 = 70 000 · 10\/100 = 7 000 dong/);
  assert.match(w.text('now'), /Giá mới: 70 000 − 7 000 = 63 000 đồng/); assert.match(w.text('now'), /New price: 70 000 − 7 000 = 63 000 dong/);
  assert.equal(w.role('raise').attrs['aria-pressed'], 'false'); assert.match(w.text('raise'), /Tăng lại 10%/); assert.match(w.text('raise'), /Back up 10%/);
  assert.deepEqual(w.done, []);
});

test('widget sale: every price × percent, bars to scale, new + off = old, back-up bars and readouts, true messages', () => {
  let n = 0;
  m.PRICES.forEach((price) => m.OFFS.forEach((mm) => {
    const w = mount(); w.press('mode', 'sale'); w.press('price', price); w.press('off', mm);
    const off = price * mm / 100, down = price - off, up = down * mm / 100, k = 360 / price;
    const before = w.host.textContent; assert.doesNotMatch(before, new RegExp('= ' + money(down)));
    answer(w, 'sale', down);
    assert.match(w.text('sale-msg'), /Dự đoán của con đúng/); assert.ok(w.text('sale-msg').includes(mm + '% của ' + money(price) + ' là ' + money(off) + ' đồng'));
    assert.equal(w.bar('bar-old').attrs['data-value'], String(price));
    assert.equal(Number(w.bar('bar-new').attrs['data-value']), down); assert.equal(Number(w.bar('bar-off').attrs['data-value']), off);
    assert.ok(close(W(w.bar('bar-new').attrs), down * k, 0.01)); assert.ok(close(W(w.bar('bar-off').attrs), off * k, 0.01));
    assert.ok(close(W(w.bar('bar-new').attrs) + W(w.bar('bar-off').attrs), 360, 0.02));
    assert.ok(close(X(w.bar('bar-off').attrs), 20 + down * k, 0.01));
    assert.match(w.text('now'), new RegExp('= ' + money(down) + ' đồng')); assert.match(w.text('now'), new RegExp('= ' + money(down) + ' dong'));
    // back up
    w.press('raise');
    assert.equal(w.role('raise').attrs['aria-pressed'], 'true');
    assert.equal(w.bar('bar-down'), undefined); assert.equal(w.bar('bar-up'), undefined); assert.equal(shown(w, 'up') + shown(w, 'gap'), 0, 'hidden before the second check');
    answer(w, 'sale', 'lt');
    assert.equal(Number(w.bar('bar-down').attrs['data-value']), down); assert.equal(Number(w.bar('bar-up').attrs['data-value']), up);
    assert.ok(close(W(w.bar('bar-down').attrs), down * k, 0.01)); assert.ok(close(W(w.bar('bar-up').attrs), up * k, 0.01));
    const end = X(w.bar('bar-up').attrs) + W(w.bar('bar-up').attrs);
    assert.ok(end < 20 + 360, 'the orange bar ends before the red line: ' + price + ' ' + mm);
    assert.ok(close(20 + 360 - end, (price - down - up) * k, 0.02));
    assert.match(w.text('up'), new RegExp(mm + '% của ' + money(down) + ' = ' + money(up) + ', được ' + money(down + up) + ' đồng'));
    assert.match(w.text('up'), new RegExp('giving ' + money(down + up) + ' dong'));
    assert.match(w.text('gap'), new RegExp('Thấp hơn giá cũ ' + money(price - down - up) + ' đồng')); assert.match(w.text('gap'), new RegExp(money(price - down - up) + ' dong below the old price'));
    assert.ok(up < off); assert.ok(w.text('sale-msg').includes('chỉ thêm ' + money(up) + ' đồng, ít hơn ' + money(off) + ' đồng đã giảm'));
    assert.equal(w.done.length, price === 100000 && mm === 20 ? 2 : 0, 'only 100 000 and 20% are tasks');
    n++;
  }));
  assert.equal(n, 12);
});

test('widget sale: "sale" and "back" need a right first prediction at 100 000 and 20%; locking in both', () => {
  const w = mount();
  w.press('mode', 'sale');
  w.press('price', 100000); w.press('off', 25); assert.deepEqual(w.done, []);
  w.press('off', 20); assert.deepEqual(w.done, [], 'without a check nothing completes');
  answer(w, 'sale', 20000); assert.deepEqual(w.done, []); assert.match(w.text('sale-msg'), /Con đoán 20 000 đồng, kết quả là 80 000 đồng/); assert.match(w.text('sale-msg'), /You predicted 20 000 dong; the result is 80 000 dong/);
  answer(w, 'sale', 80000); assert.deepEqual(w.done, [], 'cannot click through the guesses');
  w.press('off', 50); answer(w, 'sale', 150000); w.press('off', 20); answer(w, 'sale', 80000); assert.deepEqual(w.done, [], 'wrong A, wrong B, back to A');
  w.press('raise'); w.press('raise'); w.press('mode', 'grid'); w.press('mode', 'sale'); answer(w, 'sale', 80000); assert.deepEqual(w.done, []);
  w.press('price', 90000); answer(w, 'sale', 72000); w.press('price', 100000); answer(w, 'sale', 80000); assert.deepEqual(plain(w.done), ['sale']);
  assert.match(w.text('now'), /100 000 − 20 000 = 80 000 đồng/); assert.match(w.text('now'), /100 000 − 20 000 = 80 000 dong/);
  w.press('raise'); assert.deepEqual(plain(w.done), ['sale'], 'must predict after raising');
  answer(w, 'sale', 'eq'); answer(w, 'sale', 'lt'); assert.deepEqual(plain(w.done), ['sale']); assert.match(w.text('sale-msg'), /Con đoán bằng, kết quả là thấp hơn/);
  w.press('off', 10); answer(w, 'sale', 'gt'); w.press('off', 20); answer(w, 'sale', 'lt'); assert.deepEqual(plain(w.done), ['sale'], 'wrong A, wrong B, back to A');
  w.press('off', 50); answer(w, 'sale', 'lt'); w.press('off', 20); answer(w, 'sale', 'lt'); assert.deepEqual(plain(w.done), ['sale', 'back']);
  assert.ok(close(W(w.bar('bar-down').attrs), 288, 0.01)); assert.ok(close(W(w.bar('bar-up').attrs), 57.6, 0.01));
  assert.match(w.text('gap'), /Thấp hơn giá cũ 4 000 đồng/); assert.match(w.text('gap'), /4 000 dong below the old price/);
  assert.match(w.text('up'), /20% của 80 000 = 16 000, được 96 000 đồng/);
  w.press('raise'); assert.equal(w.bar('bar-down'), undefined); assert.equal(w.role('raise').attrs['aria-pressed'], 'false'); assert.match(w.text('raise'), /Tăng lại 20%/);
  const v = mount(); v.press('mode', 'sale'); v.press('raise'); answer(v, 'sale', 'lt'); assert.deepEqual(v.done, [], 'raise at 10% completes nothing');
  v.press('off', 20); answer(v, 'sale', 'lt'); assert.deepEqual(v.done, [], '70 000 is not the task price');
});

test('widget sale: the back-up result prints the discounted price, so that price no longer counts as a prediction', () => {
  const w = mount(); w.press('mode', 'sale'); w.press('price', 100000); w.press('off', 20);
  w.press('raise'); answer(w, 'sale', 'lt'); assert.deepEqual(plain(w.done), ['back']); assert.match(w.text('up'), /80 000/);
  w.press('raise'); assert.match(w.text('sale-msg'), /đã xem kết quả của trường hợp này trước khi đoán/); assert.match(w.text('sale-msg'), /You saw the result/);
  answer(w, 'sale', 80000); assert.deepEqual(plain(w.done), ['back']);
  w.press('off', 10); answer(w, 'sale', 90000); w.press('off', 20); assert.equal(shown(w, 'now'), 0); answer(w, 'sale', 80000); assert.deepEqual(plain(w.done), ['back', 'sale']);
});

test('widget: when every case is used up the missed ones open again; one fixed button or one fixed order never finishes all tasks', () => {
  const w = mount(); w.press('mode', 'sale');
  m.PRICES.forEach((p) => m.OFFS.forEach((o) => { w.press('price', p); w.press('off', o); const right = p - p * o / 100; answer(w, 'sale', PLACE(w, 'sale').find((v) => Number(v) !== right)); }));
  assert.deepEqual(w.done, []);
  w.press('price', 100000); w.press('off', 20); answer(w, 'sale', 80000); assert.deepEqual(plain(w.done), ['sale'], 'always a way on');
  // a child who always presses button i on every case, twice over
  [0, 1, 2].forEach((i) => {
    const v = mount();
    for (let round = 0; round < 2; round++) {
      v.press('mode', 'grid'); [25, 26, 70].forEach((mm) => m.WHOLES.forEach((a) => { v.setM(mm); v.press('whole', a); press(v, 'grid', i); v.press('grid-check'); }));
      v.press('mode', 'sale'); m.PRICES.forEach((p) => m.OFFS.forEach((o) => { v.press('price', p); v.press('off', o); press(v, 'sale', i); v.press('sale-check'); v.press('raise'); press(v, 'sale', i); v.press('sale-check'); v.press('raise'); }));
    }
    assert.ok(new Set(v.done).size < 4, 'button ' + i + ' finished everything');
  });
});

test('model: the guesses hold the right one once, at the places of the plan, and the place changes between cases', () => {
  const at = (list, v) => { assert.equal(list.length, 3); assert.equal(new Set(list).size, 3); assert.equal(list.filter((x) => x === v).length, 1); return list.indexOf(v); };
  assert.deepEqual(plain(m.gridGuesses(25, 100)), ['gt', 'lt', 'eq']); assert.deepEqual(plain(m.gridGuesses(70, 60)), ['lt', 'eq', 'gt']); assert.deepEqual(plain(m.gridGuesses(25, 60)), ['lt', 'gt', 'eq']);
  assert.deepEqual(plain(m.saleGuesses(100000, 20)), [20000, 80000, 120000]); assert.deepEqual(plain(m.saleGuesses(90000, 50)), [40000, 135000, 45000]);
  assert.deepEqual(plain(m.backGuesses(100000, 20)), ['lt', 'eq', 'gt']); assert.deepEqual(plain(m.backGuesses(90000, 50)), ['eq', 'gt', 'lt']);
  const g = new Set(), s1 = new Set(), b = new Set();
  m.WHOLES.forEach((a) => { for (let mm = 0; mm <= 100; mm++) g.add(at(m.gridGuesses(mm, a), half(mm))); });
  m.PRICES.forEach((p) => m.OFFS.forEach((o) => { const L1 = m.saleGuesses(p, o); s1.add(at(L1, p - p * o / 100)); L1.forEach((x) => assert.ok(Number.isInteger(x) && x > 0)); b.add(at(m.backGuesses(p, o), 'lt')); }));
  [g, s1, b].forEach((x) => assert.equal(x.size, 3));
});

test('widget: all four explore tasks complete in one run, and the ids match the lesson\'s tasks', () => {
  const w = mount();
  w.setM(25); answer(w, 'grid', 'lt'); w.press('whole', 60); answer(w, 'grid', 'lt');
  w.press('mode', 'sale'); w.press('price', 100000); w.press('off', 20); answer(w, 'sale', 80000);
  w.press('raise'); answer(w, 'sale', 'lt');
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
  answer(w, 'sale', 'gt'); assert.doesNotMatch(w.host.textContent, /undefined|NaN|null/);
});

/* Đợt nguồn mở 3 (Illustrative Mathematics 6–8, v3, Grade 6 Unit 3 "Unit Rates and Percentages", CC BY 4.0, chỉ lấy ý):
 * hình trục số đôi m6-pc-chain-doubleline (bước 3) và câu m6-pc-whatif-whole (bước 5, 14 bạn = 25% -> 56, đổi 20% -> 70). */
test('nguồn mở đợt 3: double number line 120 books = 100%; 14 pupils = 20% -> 70 pupils', () => {
  assert.equal(L.version, 5);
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
    assert.equal(Number(l.x1), 50 + books * 2.5, 'books to scale: 2.5 px a book');
    assert.equal(Number(l.x1), 50 + pct * 3, 'percent to scale: 3 px a percent');
    assert.ok(texts(svg).includes(String(books)) && texts(svg).includes(pct + '%'));
  });
  const hi = rects(svg).find((r) => r.class === 'pc-hi');
  assert.ok(X(hi) < 275 && X(hi) + W(hi) > 275 && X(hi) > 200 && X(hi) + W(hi) < 350, 'the green box holds 90 / 75% only');
  assert.match(blocks[i].caption.vi, /120 cuốn sách là 100%/);

  const q = P('m6-pc-whatif-whole');
  assert.equal(q.kind, 'what-if');
  const pr = S.practice.questions;
  assert.equal(pr.indexOf(q), pr.findIndex((x) => x.id === 'p-whole') + 1, 'after p-whole');
  assert.ok(pr.length <= 8);
  assert.equal(P('p-whole').answer, m.whole(12, 40));
  assert.equal(num(correct(q)[0].text.vi), m.whole(14, 20));
  assert.equal(m.whole(14, 20), 70);
  assert.deepEqual(plain(q.options.filter((o) => !o.correct).map((o) => num(o.text.vi))), [m.whole(14, 25), 14 * 20]);
  assert.equal(m.percentOf(20, 56), 11.2, '20% of 56 is 11.2, not 14');
  assert.ok(!texts(q.figure.svg).some((t) => /\b70 (bạn|học sinh|pupils)/.test(t)), 'the answer is not drawn');
  assert.ok(texts(q.figure.svg).some((t) => /\? bạn/.test(t)));
  [svg, q.figure.svg].forEach((g) => [...g.matchAll(/<text([^>]*)>/g)].forEach((t) => {
    if (/class="en"/.test(t[1])) return;
    assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= 18, t[0]);
  }));
});

test('SVG 4-edge text fit (Rule 91): all lesson SVGs fit inside viewBox, plus synthetic centered-overflow check', () => {
  const checkFit = (svg) => {
    const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
    assert.ok(vb, 'missing viewBox');
    const Wv = +vb[1], Hv = +vb[2], bad = [];
    for (const m0 of svg.matchAll(/<text([^>]*)>([^<]*)<\/text>/g)) {
      const a = attrs(m0[1]);
      const txt = m0[2].replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
      if (!txt.trim()) continue;
      const x = Number(a.x), y = Number(a.y), fs = Number(a['font-size'] || 14);
      const anc = a['text-anchor'] || 'start';
      const w = txt.length * fs * 0.52;
      const x0 = anc === 'middle' ? x - w / 2 : anc === 'end' ? x - w : x;
      const x1 = anc === 'middle' ? x + w / 2 : anc === 'end' ? x : x + w;
      const y0 = y - fs * 0.85, y1 = y + fs * 0.25;
      if (x0 < -4 || x1 > Wv + 4 || y0 < -2 || y1 > Hv + 4) bad.push(`${txt} (${x0.toFixed(1)}..${x1.toFixed(1)} in 0..${Wv}, y ${y0.toFixed(1)}..${y1.toFixed(1)} in 0..${Hv})`);
    }
    return bad;
  };
  // Self-test: synthetic centered overflow must be caught
  const fakeOverflow = '<svg viewBox="0 0 400 100"><text x="200" y="50" text-anchor="middle" font-size="22">A very long centered label that overflows both edges easily</text></svg>';
  assert.ok(checkFit(fakeOverflow).length > 0, 'synthetic centered overflow must be detected');
  SVGS.forEach((svg, idx) => {
    const bad = checkFit(svg);
    assert.deepEqual(bad, [], `SVG #${idx} overflow: ${bad.join('; ')}`);
  });
});

/* ============================================================ rule 91 and reading order */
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
test('rule 91: every figure and the widget pictures fit, at 21 / 18 units or more, with no label over a label, frame or stroke', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(H.readLesson().steps);
  assert.equal(new Set(figs.map(([, svg]) => svg)).size, SVGS.length);
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
  const go = (w, r) => w.role(r).dispatch('click'), pick = (w, r, v) => w.role(r).children.find((b) => b.getAttribute('data-value') === String(v)).dispatch('click');
  const pictures = (w) => w.root.all((e) => e.tag === 'svg').map((e) => H.markup(e));
  const look = (w, i, name) => H.checkRule91Svg(pictures(w)[i], 'widget ' + name);
  const play = (edit) => {
    const g = H.mount(edit); look(g, 0, '10%'); for (let i = 0; i < 9; i++) go(g, 'm-plus10'); look(g, 0, '100%');
    m.PRICES.forEach((p) => m.OFFS.forEach((o) => {
      const w = H.mount(edit), name = p + ' ' + o + '%'; pick(w, 'mode', 'sale'); pick(w, 'price', p); pick(w, 'off', o); look(w, 1, name + ' before');
      pick(w, 'sale-guess', p - p * o / 100); go(w, 'sale-check'); look(w, 1, name + ' after'); go(w, 'raise'); look(w, 1, name + ' raise');
      pick(w, 'sale-guess', 'lt'); go(w, 'sale-check'); look(w, 1, name + ' raised');
    }));
  };
  play();
  assert.throws(() => play((src) => { const out = src.replace('s.length * 12.6 + 8', 'false'); assert.notEqual(out, src); return out; }), /over a drawn|overlap/, 'negative: a number that does not fit its bar is caught');
});

test('reading order: nothing before a question prints its result; wording limits; option balance', () => {
  const Ls = H.readLesson();
  const go = (w, r) => w.role(r).dispatch('click'), pick = (w, r, v) => w.role(r).children.find((b) => b.getAttribute('data-value') === String(v)).dispatch('click');
  // every 5% of every a; the only case left out is 20% of 100 = 20, where the grid simply shows 20 cells of 100
  const states = [], look = (w) => states.push({ vi: w.says('vi'), en: w.says('en') });
  m.WHOLES.forEach((a) => { const w = H.mount(); pick(w, 'whole', a); for (let mm = 10; mm <= 100; mm++) { if (mm > 10) go(w, 'm-plus1'); pick(w, 'grid-guess', half(mm)); go(w, 'grid-check'); if (mm % 5 === 0 && !(a === 100 && mm === 20)) look(w); } });
  m.PRICES.forEach((p) => m.OFFS.forEach((o) => { const w = H.mount(); pick(w, 'mode', 'sale'); pick(w, 'price', p); pick(w, 'off', o); look(w); pick(w, 'sale-guess', p - p * o / 100); go(w, 'sale-check'); look(w); go(w, 'raise'); pick(w, 'sale-guess', 'lt'); go(w, 'sale-check'); look(w); }));
  /* what a question asks for, written as it would be read off: none of it may stand anywhere before the question */
  const NEW = { 'c-bike': ['30/40', '30 : 40', '3/4'], 'c-gift': ['280 000', '42 000'], 'p-order': ['6 : 9', '2/3', '6/9'], 'p-units': ['30 : 200', '3/20', '30 cm và', '2 m '], 'p-grid': ['8/20', '40% của hình'], 'p-updown': ['198 000', '220 000', '180 000'],
    'p-two-problems': ['27 000', '270 bạn', '= 270', '240 000', '36 000', '18 lít', '9 km'], 'p-of': ['25% của 80', '25% of 80', '80 · 25', '= 20', '40 : 2'], 'p-whole': ['12 : 40', '12 bạn', '30 học sinh'], 'm6-pc-whatif-whole': ['14 : 20', '70 bạn', '14 ÷ 20'],
    'a-shoes': ['250 000'], 'a-two-shops': ['150 000 · 20', '30 000 đồng', '= 120 000', 'còn 120 000'], 'a-wins': ['13/20', '13 : 20'], 'a-interest': ['5 000 000', '300 000', '300 nghìn'] };
  const early = (lesson2, extra) => {
    const S2 = lesson2.steps, bad = [], qs = [...S2.practice.questions, ...S2.apply.questions], order = [S2.hook, S2.explore, extra, ...S2.why.blocks.map((b) => b.question || b), S2.summary, ...qs];
    const pic = (x) => JSON.stringify(x);
    order.forEach((x, i) => { if (!x || !NEW[x.id]) return; const before = pic(order.slice(0, i));
      NEW[x.id].forEach((t) => { if (new RegExp((/^\d/.test(t) ? '(?<![\\d/−.,])(?<!\\d )' : '') + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![\\d/%]| \\d{3})').test(before)) bad.push(x.id + ' ' + t); }); });
    return bad;
  };
  assert.deepEqual(Object.keys(NEW).sort(), Object.keys(H.questions(Ls)).sort());
  assert.deepEqual(early(Ls, states), []);
  assert.deepEqual(early(Ls, [{ vi: '25% của 80 = 20' }]), ['p-of 25% của 80', 'p-of = 20'], 'negative: the old widget readout is caught');
  // the number buttons of the widget never pair up as the given numbers of a later question
  const given = [[150000, 20], [200000, 10], [250000, 20], [90000, 30], [40, 35], [600, 45], [80, 25]];
  given.forEach(([a, b]) => { assert.ok(!(m.PRICES.includes(a) && m.OFFS.includes(b)), a + ' ' + b); assert.ok(!m.WHOLES.includes(a), String(a)); });
  // wrong answers never print the right one
  Ls.steps.practice.questions.concat(Ls.steps.apply.questions).forEach((q) => {
    const ans = q.type === 'numeric' ? m.fmt(q.answer, 'vi') : q.type === 'mcq' ? (correct(q)[0].text.vi.match(/\d[\d ]*%?/) || [''])[0].trim() : '';
    if (!ans || q.id === 'p-units' || q.id === 'p-order') return;
    const wrong = (q.commonErrors || []).map((e) => e.feedback).concat(q.wrongFeedback || [], (q.options || []).filter((o) => !o.correct).map((o) => o.feedback));
    wrong.forEach((f) => assert.doesNotMatch(f.vi, new RegExp('(?<![\\d,/·] ?)(?<!\\d )' + ans + '(?![\\d,/]| \\d{3})'), q.id + ' prints ' + ans + ': ' + f.vi));
  });
  const Q = H.checkQuestions(Ls, { 'c-bike': 0, 'c-gift': 0, 'p-order': 0, 'p-units': 0, 'p-grid': 0, 'p-updown': 0, 'm6-pc-whatif-whole': 0, 'a-shoes': 0, 'a-two-shops': 0, 'a-wins': 0 });
  H.checkBalance(Ls);
  ['c-bike', 'c-gift'].forEach((id) => assert.ok(H.wordCount(Q[id].prompt.vi) <= 35));
  Ls.steps.why.blocks.forEach((b) => { if (b.type === 'callout') assert.ok(H.wordCount(b.text.vi) <= 45, H.wordCount(b.text.vi) + ' ' + b.text.vi); });
  Ls.steps.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text.vi) <= 14, k.text.vi));
  Ls.steps.explore.tasks.concat([{ text: Ls.steps.explore.intro }]).forEach((t) => assert.ok(H.wordCount(t.text.vi) <= 40, t.text.vi));
});
