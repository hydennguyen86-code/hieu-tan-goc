/* Model, figures and answer cross-checks for the m7-probability lesson (Toán 7, biến cố và xác suất của biến cố).
 * Expected values are recomputed from the model / from the maths, not copied from the lesson text. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { load, ROOT } = require('./helpers');

const ID = 'm7-probability';
const WIDGET = 'm7-probability/bag-spinner';
const { KL } = load({ lessons: [ID] });
const m = KL.widgets[WIDGET].model;
const lesson = KL.lessons[ID];
const steps = lesson.steps;
const plain = (x) => JSON.parse(JSON.stringify(x));
const same = (a, b, msg) => assert.deepEqual(plain(a), plain(b), msg);   // vm-context arrays have another prototype
const count = (svg, re) => (svg.match(re) || []).length;
const correctOf = (q) => q.options.filter((o) => o.correct);
const correctIdx = (q) => q.options.findIndex((o) => o.correct);
const blocks = steps.why.blocks;
const checkOf = (id) => blocks.find((b) => b.type === 'check' && b.question.id === id).question;
const practiceOf = (id) => steps.practice.questions.find((q) => q.id === id);
const applyOf = (id) => steps.apply.questions.find((q) => q.id === id);
const chains = blocks.filter((b) => b.type === 'chain');
const chainOf = (prefix) => chains.find((b) => b.title.vi.startsWith(prefix)).items;
const range = (a, b) => { const r = []; for (let i = a; i <= b; i++) r.push(i); return r; };
const pairs = (() => { const r = []; for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) r.push([i, j]); return r; })();
const BAG32 = ['red', 'red', 'red', 'blue', 'blue'];

/* Every SVG string in the lesson, with where it lives. */
function allFigures() {
  const out = [];
  const add = (where, f) => { if (f && f.svg) out.push({ where, svg: f.svg, alt: f.alt }); };
  add('hook', steps.hook.figure);
  blocks.forEach((b, i) => {
    if (b.type === 'chain') b.items.forEach((it, j) => add('why.chain' + i + '.' + j, it));
    if (b.type === 'figure') add('why.figure' + i, b);
    if (b.type === 'check') add('why.check.' + b.question.id, b.question.figure);
  });
  add('summary', steps.summary.figure);
  steps.summary.keyPoints.forEach((k, i) => add('summary.key' + i, k));
  steps.practice.questions.forEach((q) => add('practice.' + q.id, q.figure));
  add('apply', steps.apply.figure);
  steps.apply.questions.forEach((q) => add('apply.' + q.id, q.figure));
  steps.review.cards.forEach((c) => add('review.' + c.id, c.figure));
  return out;
}
/** Dice in drawing order: [{ n, pips }] where pips are the dots drawn before the next die. */
function dice(svg) {
  const res = [];
  const re = /class="die" data-n="(\d)"\/>|class="pip"\/>/g;
  let mt;
  while ((mt = re.exec(svg))) {
    if (mt[1] !== undefined) res.push({ n: Number(mt[1]), pips: 0 }); else res[res.length - 1].pips++;
  }
  return res;
}
const sectors = (svg) => [...svg.matchAll(/class="sector" data-deg="([\d.]+)"/g)].map((x) => Number(x[1]));
const ballColours = (svg) => [...svg.matchAll(/class="ball ball-(\w+)"/g)].map((x) => x[1]);
const TICK = /l8,10 l16,-20/g;
const CROSS = /l-\d+,\d+" stroke=/g;
const texts = (svg, lang) => [...svg.matchAll(new RegExp('<text class="' + lang + '"[^>]*>([^<]*)</text>', 'g'))].map((x) => x[1]);
const allTexts = (svg) => [...svg.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((x) => x[1]);

/* ============================================================ model: kind */
test('kind: all / none / some of the outcomes decide certain / impossible / random', () => {
  assert.equal(m.kind(range(1, 6), (n) => n < 7), 'certain');
  assert.equal(m.kind(range(1, 6), (n) => n > 6), 'impossible');
  assert.equal(m.kind(range(1, 6), (n) => n % 2 === 0), 'random');
  assert.equal(m.kind(range(1, 6), (n) => n === 6), 'random');          // rare-looking but possible
  assert.equal(m.kind([5], (n) => n === 5), 'certain');
  assert.equal(m.kind([5], (n) => n === 4), 'impossible');
});

test('kind: event as an array of the results that make it happen', () => {
  assert.equal(m.kind(range(1, 6), [1, 2, 3, 4, 5, 6]), 'certain');
  assert.equal(m.kind(range(1, 6), []), 'impossible');
  assert.equal(m.kind(range(1, 6), [2, 4, 6]), 'random');
  assert.equal(m.kind(range(1, 6), [7, 8]), 'impossible');              // results outside the sample do not count
  assert.equal(m.kind(BAG32, ['red']), 'random');
  assert.equal(m.kind(BAG32, ['red', 'blue']), 'certain');
  assert.equal(m.kind(range(1, 6), undefined), 'impossible');
});

test('kind: the function form and the array form agree on random events', () => {
  let seed = 12345;
  const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  for (let i = 0; i < 300; i++) {
    const n = 1 + Math.floor(rnd() * 8), outcomes = range(1, n);
    const chosen = outcomes.filter(() => rnd() < 0.5);
    assert.equal(m.kind(outcomes, chosen), m.kind(outcomes, (o) => chosen.indexOf(o) >= 0));
    const hits = chosen.length;
    assert.equal(m.kind(outcomes, chosen), hits === 0 ? 'impossible' : hits === n ? 'certain' : 'random');
  }
});

test('kind: no outcomes -> null', () => {
  assert.equal(m.kind([], () => true), null);
  assert.equal(m.kind(null, () => true), null);
  assert.equal(m.kind(undefined, []), null);
});

/* ============================================================ model: probability */
test('probability: reduced fraction, value and text', () => {
  const table = [[1, 6, 1, 6, '1/6'], [2, 6, 1, 3, '1/3'], [3, 6, 1, 2, '1/2'], [2, 4, 1, 2, '1/2'], [3, 5, 3, 5, '3/5'], [6, 8, 3, 4, '3/4'],
    [0, 6, 0, 1, '0'], [0, 1, 0, 1, '0'], [6, 6, 1, 1, '1'], [1, 1, 1, 1, '1'], [36, 36, 1, 1, '1'], [1, 36, 1, 36, '1/36'], [4, 8, 1, 2, '1/2'], [10, 10, 1, 1, '1']];
  for (const [f, t, num, den, text] of table) {
    const p = m.probability(f, t);
    assert.equal(p.num, num, f + '/' + t); assert.equal(p.den, den, f + '/' + t); assert.equal(p.text, text, f + '/' + t);
    assert.ok(Math.abs(p.value - f / t) < 1e-12);
  }
});

test('probability: lowest terms for every f <= t <= 40, text is 0, 1 or a/b, value within [0, 1]', () => {
  for (let t = 1; t <= 40; t++) for (let f = 0; f <= t; f++) {
    const p = m.probability(f, t);
    assert.equal(m.gcd(p.num, p.den) || 1, p.den === 1 && p.num === 0 ? 0 || 1 : 1, f + '/' + t);
    assert.equal(p.num * t, f * p.den, 'same value ' + f + '/' + t);
    assert.ok(p.value >= 0 && p.value <= 1);
    if (f === 0) assert.equal(p.text, '0'); else if (f === t) assert.equal(p.text, '1'); else assert.equal(p.text, p.num + '/' + p.den);
    assert.ok(/^(0|1|\d+\/\d+)$/.test(p.text));
  }
});

test('probability: bad input gives null (more than total, negatives, zero total, non-integers)', () => {
  const bad = [[7, 6], [-1, 6], [1, 0], [1, -3], [0, 0], [1.5, 6], [1, 6.5], [NaN, 6], [1, NaN], [Infinity, Infinity], ['1', 6], [1, '6'], [null, 6], [undefined, 6], [1, undefined]];
  for (const [f, t] of bad) assert.equal(m.probability(f, t), null, f + '/' + t);
});

test('probability: certain event is 1 and impossible event is 0, from kind() over the real events', () => {
  for (const e of m.EVENTS) {
    const hits = e.outcomes.filter(e.test).length, p = m.probability(hits, e.outcomes.length), k = m.kind(e.outcomes, e.test);
    if (k === 'certain') assert.equal(p.text, '1', e.id);
    if (k === 'impossible') assert.equal(p.text, '0', e.id);
    if (k === 'random') assert.ok(p.value > 0 && p.value < 1, e.id);
  }
});

/* ============================================================ model: rng, draw, simulate */
test('rng: same seed gives the same sequence, different seeds differ, values in [0, 1)', () => {
  const a = m.rng(42), b = m.rng(42), c = m.rng(43);
  const sa = [], sb = [], sc = [];
  for (let i = 0; i < 200; i++) { sa.push(a()); sb.push(b()); sc.push(c()); }
  same(sa, sb);
  assert.notDeepEqual(sa, sc);
  assert.ok(sa.every((x) => x >= 0 && x < 1));
  assert.ok(new Set(sa).size > 190, 'not stuck');
  for (let seed = 1; seed <= 20; seed++) { const r = m.rng(seed); for (let i = 0; i < 500; i++) { const x = r(); assert.ok(x >= 0 && x < 1); } }
});

test('rng: roughly uniform (mean near 0.5, ten buckets all used)', () => {
  const r = m.rng(2024), bins = new Array(10).fill(0);
  let sum = 0;
  for (let i = 0; i < 20000; i++) { const x = r(); sum += x; bins[Math.floor(x * 10)]++; }
  assert.ok(Math.abs(sum / 20000 - 0.5) < 0.01, 'mean ' + sum / 20000);
  bins.forEach((b) => assert.ok(b > 1800 && b < 2200, 'bin ' + b));
});

test('rng: two generators are independent (drawing from one does not move the other)', () => {
  const a = m.rng(5), b = m.rng(5);
  const first = a(); a(); a();
  assert.equal(b(), first);
});

test('draw: picks by the generator value, last ball for values just below 1, null for an empty bag', () => {
  const bag = { red: 3, blue: 2, yellow: 0 };
  assert.equal(m.draw(bag, () => 0), 'red');
  assert.equal(m.draw(bag, () => 0.59), 'red');          // index 2 of [r,r,r,b,b]
  assert.equal(m.draw(bag, () => 0.6), 'blue');          // index 3
  assert.equal(m.draw(bag, () => 0.9999999), 'blue');
  assert.equal(m.draw({ red: 0, blue: 0, yellow: 0 }, () => 0.5), null);
  assert.equal(m.draw({ yellow: 4 }, () => 0.3), 'yellow');
});

test('simulate: {n, counts, draws}, counts sum to n, same seed same result, different seed differs', () => {
  const bag = { red: 3, blue: 2, yellow: 0 };
  for (const n of [0, 1, 10, 20, 100, 1000]) {
    const s = m.simulate(bag, n, 9);
    assert.equal(s.n, n); assert.equal(s.draws.length, n);
    assert.equal(s.counts.red + s.counts.blue + s.counts.yellow, n);
    assert.equal(s.counts.yellow, 0);
    for (const c of ['red', 'blue']) assert.equal(s.counts[c], s.draws.filter((d) => d === c).length);
  }
  same(plain(m.simulate(bag, 500, 3)), plain(m.simulate(bag, 500, 3)));
  assert.notDeepEqual(plain(m.simulate(bag, 500, 3).draws), plain(m.simulate(bag, 500, 4).draws));
});

test('simulate({red:3, blue:2}, 1000, 7) gives red 579 and blue 421, close to 3/5 and 2/5', () => {
  const s = m.simulate({ red: 3, blue: 2 }, 1000, 7);
  assert.equal(s.counts.red, 579); assert.equal(s.counts.blue, 421); assert.equal(s.counts.yellow, 0);
  assert.ok(Math.abs(s.counts.red / 1000 - 3 / 5) < 0.03);
});

test('simulate: the share settles near the bag share with many draws (law of large numbers)', () => {
  for (const bag of [{ red: 3, blue: 2, yellow: 0 }, { red: 1, blue: 1, yellow: 1 }, { red: 5, blue: 1, yellow: 4 }]) {
    const s = m.simulate(bag, 30000, 11), tot = m.total(bag);
    for (const c of m.COLOUR_IDS) assert.ok(Math.abs(s.counts[c] / 30000 - bag[c] / tot) < 0.015, JSON.stringify(bag) + c);
  }
});

test('simulate: an empty bag draws nothing', () => {
  const s = m.simulate({ red: 0, blue: 0, yellow: 0 }, 5, 1);
  assert.equal(s.counts.red + s.counts.blue + s.counts.yellow, 0);
  assert.ok(s.draws.every((d) => d === null));
});

/* ============================================================ model: bag helpers */
test('total / balls / share / equallyLikely', () => {
  assert.equal(m.total({ red: 3, blue: 2, yellow: 0 }), 5);
  assert.equal(m.total({}), 0);
  assert.equal(m.total({ red: 4, blue: 3, yellow: 3 }), 10);
  same(plain(m.balls({ red: 3, blue: 2, yellow: 0 })), BAG32);
  same(plain(m.balls({ yellow: 1, red: 1 })), ['red', 'yellow']);   // fixed order red, blue, yellow
  assert.equal(m.balls({ red: 0, blue: 0, yellow: 0 }).length, 0);
  assert.equal(m.share({ red: 3, blue: 2, yellow: 0 }, 'red').text, '3/5');
  assert.equal(m.share({ red: 3, blue: 2, yellow: 0 }, 'blue').text, '2/5');
  assert.equal(m.share({ red: 3, blue: 2, yellow: 0 }, 'yellow').text, '0');
  assert.equal(m.share({ red: 4, blue: 0, yellow: 0 }, 'red').text, '1');
  assert.equal(m.share({ red: 2, blue: 2, yellow: 0 }, 'red').text, '1/2');
  assert.equal(m.share({ red: 0, blue: 0, yellow: 0 }, 'red'), null);
  assert.equal(m.equallyLikely({ red: 2, blue: 2, yellow: 0 }), true);
  assert.equal(m.equallyLikely({ red: 1, blue: 1, yellow: 1 }), true);
  assert.equal(m.equallyLikely({ red: 4, blue: 0, yellow: 0 }), true);       // one colour: the only result
  assert.equal(m.equallyLikely({ red: 3, blue: 2, yellow: 0 }), false);
  assert.equal(m.equallyLikely({ red: 0, blue: 0, yellow: 0 }), false);
  for (let r = 0; r <= 4; r++) for (let b = 0; b <= 4; b++) for (let y = 0; y <= 4; y++) {
    const bag = { red: r, blue: b, yellow: y };
    assert.equal(m.balls(bag).length, m.total(bag));
    const shares = m.COLOUR_IDS.map((c) => m.share(bag, c));
    if (m.total(bag)) assert.ok(Math.abs(shares.reduce((s, p) => s + p.value, 0) - 1) < 1e-12, 'shares add to 1');
  }
});

test('change: keeps every count >= 0 and the total between 1 and 10, returns a new bag', () => {
  const bag = { red: 3, blue: 2, yellow: 0 };
  const up = m.change(bag, 'red', 1);
  same(plain(up), { red: 4, blue: 2, yellow: 0 });
  same(plain(bag), { red: 3, blue: 2, yellow: 0 }, 'input untouched');
  assert.notEqual(up, bag);
  same(plain(m.change(bag, 'yellow', -1)), { red: 3, blue: 2, yellow: 0 }, 'cannot go below 0');
  same(plain(m.change({ red: 1, blue: 0, yellow: 0 }, 'red', -1)), { red: 1, blue: 0, yellow: 0 }, 'cannot empty the bag');
  same(plain(m.change({ red: 5, blue: 5, yellow: 0 }, 'yellow', 1)), { red: 5, blue: 5, yellow: 0 }, 'cannot exceed 10');
  same(plain(m.change({ red: 9, blue: 0, yellow: 0 }, 'red', 1)), { red: 10, blue: 0, yellow: 0 });
  // random walk
  const r = m.rng(77);
  let b = { red: 3, blue: 2, yellow: 0 };
  for (let i = 0; i < 2000; i++) {
    const c = m.COLOUR_IDS[Math.floor(r() * 3)], d = r() < 0.5 ? -1 : 1;
    b = m.change(b, c, d);
    const tot = m.total(b);
    assert.ok(tot >= 1 && tot <= 10, 'total ' + tot);
    assert.ok(m.COLOUR_IDS.every((k) => b[k] >= 0));
  }
});

/* ============================================================ model: spinner */
test('spin: always an integer 1..parts and every part appears', () => {
  for (const k of m.PARTS) {
    const r = m.rng(k * 31), seen = new Set();
    for (let i = 0; i < 2000; i++) { const v = m.spin(k, r); assert.ok(Number.isInteger(v) && v >= 1 && v <= k, 'k=' + k + ' v=' + v); seen.add(v); }
    assert.equal(seen.size, k);
  }
  assert.equal(m.spin(4, () => 0), 1);
  assert.equal(m.spin(4, () => 0.9999999), 4);
  assert.equal(m.spin(8, () => 0.5), 5);
});

test('spin: each part is about 1/k of the spins', () => {
  for (const k of [2, 4, 6, 8]) {
    const r = m.rng(100 + k), cnt = {};
    for (let i = 0; i < 24000; i++) { const v = m.spin(k, r); cnt[v] = (cnt[v] || 0) + 1; }
    for (let v = 1; v <= k; v++) assert.ok(Math.abs(cnt[v] / 24000 - 1 / k) < 0.015, 'k=' + k + ' part ' + v);
  }
});

test('sector: every part is 360/k degrees, parts are contiguous and tile the full circle', () => {
  same(m.PARTS, [2, 3, 4, 6, 8]);
  for (const k of m.PARTS) {
    let prevEnd = 0;
    for (let i = 1; i <= k; i++) {
      const [a, b] = m.sector(k, i);
      assert.ok(Math.abs(b - a - 360 / k) < 1e-9, k + ' part ' + i);
      assert.ok(Math.abs(a - prevEnd) < 1e-9);
      prevEnd = b;
    }
    assert.ok(Math.abs(prevEnd - 360) < 1e-9);
  }
  same(plain(m.sector(4, 1)), [0, 90]);
  same(plain(m.sector(4, 4)), [270, 360]);
  same(plain(m.sector(8, 3)), [90, 135]);
  same(plain(m.sector(2, 2)), [180, 360]);
});

test('longestRun: longest stretch of results that are not the target', () => {
  assert.equal(m.longestRun([], 6), 0);
  assert.equal(m.longestRun(undefined, 6), 0);
  assert.equal(m.longestRun([6, 6, 6], 6), 0);
  assert.equal(m.longestRun([1, 2, 3], 6), 3);
  assert.equal(m.longestRun([1, 6, 2, 3, 4, 6, 5], 6), 3);
  assert.equal(m.longestRun([3, 1, 4, 2, 5, 6], 6), 5);          // the hook: 5 rolls, no six
  assert.equal(m.longestRun([2, 2, 1, 2, 2, 2, 1], 1), 3);
});

test('longestRun on a seeded 6-part spinner: a long run without a 6 does happen (no memory)', () => {
  const r = m.rng(2);
  const spins = []; for (let i = 0; i < 200; i++) spins.push(m.spin(6, r));
  assert.ok(m.longestRun(spins, 6) >= 8, 'run ' + m.longestRun(spins, 6));
  // after 5 spins without a six the next spin is a six about 1/6 of the time
  const r2 = m.rng(8); let afterFive = 0, six = 0, run = 0;
  for (let i = 0; i < 400000; i++) {
    const v = m.spin(6, r2);
    if (run >= 5) { afterFive++; if (v === 6) six++; }
    run = v === 6 ? 0 : run + 1;
  }
  assert.ok(afterFive > 50000);
  assert.ok(Math.abs(six / afterFive - 1 / 6) < 0.01, 'P(6 | 5 sixless) = ' + six / afterFive);
});

/* ============================================================ model: events */
test('eventKind: the table of the eleven events', () => {
  const want = { 'bag-red': 'random', 'die-lt7': 'certain', 'bag-yellow': 'impossible', 'two-12': 'random', 'spin-lt5': 'certain', 'die-0': 'impossible',
    'bag-rb': 'certain', 'die-even': 'random', 'two-13': 'impossible', 'spin-3': 'random', 'two-gt1': 'certain' };
  same(m.EVENTS.map((e) => e.id).sort(), Object.keys(want).sort());
  for (const id of Object.keys(want)) assert.equal(m.eventKind(id), want[id], id);
  assert.equal(m.eventKind('nope'), null);
});

test('eventKind agrees with kind() on every event\'s own outcomes, and the outcomes match the scene', () => {
  for (const e of m.EVENTS) {
    assert.equal(m.eventKind(e.id), m.kind(e.outcomes, e.test), e.id);
    assert.ok(m.KINDS.indexOf(m.eventKind(e.id)) >= 0);
    assert.equal(m.kind(e.outcomes, e.outcomes.filter(e.test)), m.eventKind(e.id), e.id + ' array form');
    const n = e.outcomes.length;
    if (e.scene === 'bag') { assert.equal(n, 5); same(plain(e.outcomes), BAG32); }
    if (e.scene === 'die') same(plain(e.outcomes), range(1, 6));
    if (e.scene === 'two-dice') same(plain(e.outcomes), plain(pairs));
    if (e.scene === 'spinner') same(plain(e.outcomes), range(1, 4));
    assert.ok(e.text.vi && e.text.en, e.id + ' text');
  }
});

test('events: independent maths agrees (two dice: 1 of 36 for 12, none for 13, all for sum > 1)', () => {
  let s12 = 0, s13 = 0, g1 = 0;
  for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) { if (i + j === 12) s12++; if (i + j === 13) s13++; if (i + j > 1) g1++; }
  assert.equal(m.probability(s12, 36).text, '1/36');
  assert.equal(s13, 0); assert.equal(g1, 36);
  const ev = (id) => m.EVENTS.find((e) => e.id === id);
  assert.equal(ev('two-12').outcomes.filter(ev('two-12').test).length, s12);
  assert.equal(ev('two-13').outcomes.filter(ev('two-13').test).length, 0);
  assert.equal(ev('two-gt1').outcomes.filter(ev('two-gt1').test).length, 36);
  assert.equal(ev('bag-red').outcomes.filter(ev('bag-red').test).length, 3);
  assert.equal(ev('die-even').outcomes.filter(ev('die-even').test).length, 3);
  assert.equal(ev('spin-3').outcomes.filter(ev('spin-3').test).length, 1);
});

test('the model has no Math.random (only the view may use the clock to seed)', () => {
  const src = fs.readFileSync(path.join(ROOT, 'lessons', ID, 'widgets.js'), 'utf8');
  const start = src.indexOf('var model = {'), end = src.indexOf('var KIND_LABEL');
  assert.ok(start > 0 && end > start);
  const modelSrc = src.slice(start, end);
  assert.doesNotMatch(modelSrc, /Math\.random/);
  assert.doesNotMatch(modelSrc, /Date\.now|new Date/);
  assert.doesNotMatch(src, /Math\.random/, 'no Math.random anywhere in the widget');
  assert.doesNotMatch(fs.readFileSync(path.join(ROOT, 'lessons', ID, 'lesson.js'), 'utf8'), /Math\.random|Date\.now/);
});

test('widget registered with the explore tasks the lesson refers to', () => {
  assert.ok(KL.widgets[WIDGET]); assert.equal(typeof KL.widgets[WIDGET].model.simulate, 'function');
  assert.equal(steps.explore.widget, WIDGET);
  same(steps.explore.tasks.map((t) => t.id), ['one', 'many', 'spin', 'classify']);
  assert.equal(m.MAX_BALLS, 10);
});

/* ============================================================ figures */
test('every figure is well-formed SVG with an alt text and no undefined / NaN', () => {
  const figs = allFigures();
  assert.ok(figs.length >= 30, 'figures found: ' + figs.length);
  for (const f of figs) {
    assert.ok(f.svg.startsWith('<svg viewBox="0 0 400 ') && f.svg.endsWith('</svg>'), f.where);
    assert.doesNotMatch(f.svg, /undefined|NaN|\[object/, f.where);
    assert.equal(count(f.svg, /<svg/g), 1, f.where);
    assert.ok(f.alt && f.alt.vi && f.alt.en, f.where + ' alt');
    for (const tag of ['g', 'text']) assert.equal(count(f.svg, new RegExp('<' + tag + '[ >]', 'g')), count(f.svg, new RegExp('</' + tag + '>', 'g')), f.where + ' <' + tag + '>');
  }
});

test('hook figure: dice 3, 1, 4, 2, 5 each with n pips, then a "?" die', () => {
  const d = dice(steps.hook.figure.svg);
  same(d.map((x) => x.n), [3, 1, 4, 2, 5, 0]);
  d.forEach((x) => assert.equal(x.pips, x.n, 'die ' + x.n));
  assert.ok(texts(steps.hook.figure.svg, 'vi').concat(allTexts(steps.hook.figure.svg)).includes('?'));
  assert.equal(count(steps.hook.figure.svg, /class="pip"/g), 3 + 1 + 4 + 2 + 5);
  assert.equal(count(steps.hook.figure.svg, />\?</g), 1);
  // none of the first five rolls is a six
  assert.equal(m.longestRun([3, 1, 4, 2, 5], 6), 5);
});

test('every die face n has n pips (all dice in all figures)', () => {
  let seen = 0;
  for (const f of allFigures()) for (const x of dice(f.svg)) { assert.equal(x.pips, x.n, f.where); seen++; }
  assert.ok(seen > 25);
});

test('picDie6 (chain 3): faces 1 to 6, 21 pips in total, each face 1/6', () => {
  const it = chainOf('Khi các kết quả')[2];
  const d = dice(it.svg);
  same(d.map((x) => x.n), [1, 2, 3, 4, 5, 6]);
  assert.equal(count(it.svg, /class="pip"/g), 21);
  assert.equal(m.probability(1, d.length).text, '1/6');
  assert.ok(allTexts(it.svg).includes('mỗi mặt: 1/6'));
  assert.ok(texts(it.svg, 'en').includes('each face: 1/6'));
});

test('picRare (chain 1): two dice, both six (12 pips); a random event with probability 1/36', () => {
  const it = chainOf('Ba loại')[3];
  const d = dice(it.svg);
  same(d.map((x) => x.n), [6, 6]);
  assert.equal(count(it.svg, /class="pip"/g), 12);
  assert.equal(m.eventKind('two-12'), 'random');
  assert.ok(m.probability(1, 36).value < 0.03);
});

test('picNoMemory: five faded dice without a six, an arrow, then a "?" die', () => {
  const it = chainOf('Xác suất không hứa')[1];
  const d = dice(it.svg);
  same(d.map((x) => x.n), [3, 1, 4, 2, 5, 0]);
  assert.ok(allTexts(it.svg).some((t) => /1\/6/.test(t)));
});

test('bag figures: first five balls drawn are the bag: 3 red then 2 blue', () => {
  const [certain, impossible, random] = chainOf('Ba loại');
  for (const it of [certain, impossible, random, { svg: blocks.find((b) => b.type === 'figure').svg }]) {
    const c = ballColours(it.svg);
    same(c.slice(0, 5), BAG32);
    assert.equal(c.slice(0, 5).filter((x) => x === 'red').length, 3);
    assert.equal(c.slice(0, 5).filter((x) => x === 'blue').length, 2);
  }
  // picTwoColours has only the bag
  const two = blocks.find((b) => b.type === 'figure').svg;
  assert.equal(count(two, /ball-red"/g), 3); assert.equal(count(two, /ball-blue"/g), 2); assert.equal(count(two, /ball-yellow"/g), 0);
});

test('"đỏ hoặc xanh" card: bag + 5 balls in a row, 5 ticks and no crosses', () => {
  const it = chainOf('Ba loại')[0];
  assert.equal(count(it.svg, TICK), 5);
  assert.equal(count(it.svg, CROSS), 0);
  const c = ballColours(it.svg);
  assert.equal(c.length, 10);
  same(c.slice(5), BAG32);                                 // the row: one tick under each ball
  assert.equal(c.filter((x) => x === 'yellow').length, 0);
  assert.ok(allTexts(it.svg).includes('“đỏ hoặc xanh”'));
  // every ball of the bag is red or blue: the event is certain
  assert.equal(m.kind(BAG32, (o) => o === 'red' || o === 'blue'), 'certain');
  assert.equal(count(it.svg, TICK), c.slice(5).length);
});

test('"bi vàng" card: one yellow ball crossed out, no ticks', () => {
  const it = chainOf('Ba loại')[1];
  assert.equal(count(it.svg, /ball-yellow"/g), 1);
  assert.equal(count(it.svg, CROSS), 1);
  assert.equal(count(it.svg, TICK), 0);
  assert.equal(BAG32.filter((c) => c === 'yellow').length, 0);
  assert.equal(m.kind(BAG32, (o) => o === 'yellow'), 'impossible');
});

test('"bi đỏ" card: 3 ticks under the red balls and 2 crosses under the blue ones', () => {
  const it = chainOf('Ba loại')[2];
  assert.equal(count(it.svg, TICK), 3);
  assert.equal(count(it.svg, CROSS), 2);
  const c = ballColours(it.svg);
  assert.equal(c.length, 10);
  assert.equal(count(it.svg, TICK), BAG32.filter((x) => x === 'red').length);
  assert.equal(count(it.svg, CROSS), BAG32.filter((x) => x === 'blue').length);
  assert.equal(m.kind(BAG32, (o) => o === 'red'), 'random');
});

test('picWheel3 (chain 3): 3 sectors of 120 degrees', () => {
  const it = chainOf('Khi các kết quả')[1];
  same(sectors(it.svg), [120, 120, 120]);
  assert.equal(sectors(it.svg).reduce((s, x) => s + x, 0), 360);
  assert.ok(texts(it.svg, 'vi').some((t) => /120°/.test(t)));
  assert.equal(m.probability(1, 3).text, '1/3');
  assert.ok(allTexts(it.svg).includes('mỗi số: 1/3'));
});

test('summary map: the centre wheel has 3 sectors of 120 degrees; also coin (1/2) and die (1/6)', () => {
  const svg = steps.summary.figure.svg;
  same(sectors(svg), [120, 120, 120]);
  assert.equal(count(svg, /class="coin coin-S"/g), 1); assert.equal(count(svg, /class="coin coin-N"/g), 1);
  same(dice(svg).map((x) => x.n), [1, 2, 3, 4, 5, 6]);
  const t = allTexts(svg);
  for (const s of ['1/2', '1/3', '1/6', '0', '1']) assert.ok(t.includes(s), s);
});

test('picWheel8 (check c-wheel8): 8 sectors of 45 degrees, needle on part 5', () => {
  const svg = checkOf('c-wheel8').figure.svg;
  same(sectors(svg), new Array(8).fill(45));
  same(chainOf('Khi các kết quả').length, 4);
  const [a, b] = m.sector(8, 5);
  assert.ok(190 >= a && 190 < b, 'needle at 190 degrees lies in part 5 (' + a + '..' + b + ')');
  assert.ok(texts(svg, 'vi').some((t) => /45°/.test(t)));
});

test('step-6 (apply) wheel figure: 8 sectors of 45 degrees, 4 blue for An and 4 orange for Binh', () => {
  const svg = steps.apply.figure.svg;
  same(sectors(svg), new Array(8).fill(45));
  const blue = count(svg, /class="sector"/g) && [...svg.matchAll(/<path d="M[^"]*" fill="(#[0-9a-f]+)" stroke="#1e293b" stroke-width="2.5" class="sector"/g)].map((x) => x[1]);
  same(blue, ['#bfdbfe', '#bfdbfe', '#bfdbfe', '#bfdbfe', '#fed7aa', '#fed7aa', '#fed7aa', '#fed7aa']);
  const [a, b] = m.sector(8, 6);
  assert.ok(233 >= a && 233 < b, 'needle at 233 in part 6');
});

test('wheel sectors are drawn at the angles the model gives (sector paths touch onCircle points)', () => {
  const svg = chainOf('Khi các kết quả')[1].svg, k = 3;
  const paths = [...svg.matchAll(/<path d="M110,110 L([\d.-]+),([\d.-]+) A88,88 0 0 1 ([\d.-]+),([\d.-]+) Z"/g)];
  assert.equal(paths.length, k);
  paths.forEach((p, i) => {
    const [a0, a1] = m.sector(k, i + 1), p0 = KL.svg.onCircle(110, 110, 88, a0), p1 = KL.svg.onCircle(110, 110, 88, a1);
    assert.equal(Number(p[1]), p0.x); assert.equal(Number(p[2]), p0.y); assert.equal(Number(p[3]), p1.x); assert.equal(Number(p[4]), p1.y);
  });
});

test('picRule: a bar of 5 equal cells, each 1/5', () => {
  const svg = chainOf('Khi các kết quả')[3].svg;
  assert.equal(count(svg, /<rect x="[\d.]+" y="50" width="64"/g), 5);
  assert.equal(allTexts(svg).filter((t) => t === '1/5').length, 5);
  assert.equal(m.probability(1, 5).text, '1/5');
});

test('picTwoTosses and the coin chain (seed 15): first two tosses are tails, then 8/10, 55/100, 514/1 000', () => {
  const r = m.rng(15), res = [];
  for (let i = 0; i < 1000; i++) res.push(m.spin(2, r));
  const sap = (n) => res.slice(0, n).filter((x) => x === 1).length;
  same(res.slice(0, 2), [1, 1]);
  const items = chainOf('Xác suất không hứa');
  const two = items[0].svg;
  assert.equal(count(two, /class="coin coin-S"/g), 2); assert.equal(count(two, /class="coin coin-N"/g), 0);
  const many = items[2].svg;
  const bars = [...many.matchAll(/class="toss-bar" data-n="(\d+)" data-sap="(\d+)"/g)].map((x) => [Number(x[1]), Number(x[2])]);
  same(bars, [[10, sap(10)], [100, sap(100)], [1000, sap(1000)]]);
  same(bars, [[10, 8], [100, 55], [1000, 514]]);
  const t = allTexts(many);
  for (const s of ['8/10', '55/100', '514/1 000']) assert.ok(t.includes(s), s);
  // the bar fills sap/n of a 180-wide box
  [...many.matchAll(/<rect x="120" y="\d+" width="([\d.]+)" height="30" rx="5" fill="#b45309" fill-opacity="0.55" class="toss-bar"/g)].forEach((x, i) => {
    assert.ok(Math.abs(Number(x[1]) - 180 * bars[i][1] / bars[i][0]) < 0.06, 'bar ' + i);
  });
  // the share gets closer to 1/2 as the number of tosses grows
  const dist = bars.map(([n, s]) => Math.abs(s / n - 0.5));
  assert.ok(dist[2] < dist[0]);
  assert.ok(dist[2] < 0.03);
  assert.ok(items[2].alt.vi.includes('8/10, 55/100, 514/1 000') && items[2].alt.en.includes('8/10, 55/100, 514/1 000'));
  assert.ok(texts(many, 'vi').concat(allTexts(many)).includes('1 000 lần'));
});

test('picTwoTosses text matches the figure: "đều sấp" (both tails)', () => {
  const t = allTexts(chainOf('Xác suất không hứa')[0].svg);
  assert.ok(t.includes('đều sấp'));
  assert.ok(t.includes('both tails'));
});

test('probability scale figures: ticks at 0, 1/2, 1 and the labels of the three kinds', () => {
  const [scale, moreLess, kinds, forms] = chainOf('Đo khả năng');
  for (const f of [scale, moreLess]) {
    const t = allTexts(f.svg);
    for (const s of ['0', '1/2', '1']) assert.ok(t.includes(s), s);
    assert.equal(count(f.svg, /stroke="#1e293b" stroke-width="3" stroke-linecap="round"\/>/g), 3);
  }
  assert.equal(count(kinds.svg, /<circle cx="50" cy="110" r="10" fill="#dc2626"\/>/g), 1);   // impossible at 0
  assert.equal(count(kinds.svg, /<circle cx="350" cy="110" r="10" fill="#15803d"\/>/g), 1);  // certain at 1
  assert.ok(texts(kinds.svg, 'vi').concat(allTexts(kinds.svg)).includes('ngẫu nhiên'));
  assert.equal(count(forms.svg, /class="coin coin-S"/g), 1);
  assert.equal(count(forms.svg, /class="coin coin-N"/g), 1);
  assert.ok(allTexts(forms.svg).includes('1/2 = 0,5') && allTexts(forms.svg).includes('1/2 = 0.5'));
  assert.ok(allTexts(forms.svg).includes('= 50%'));
  assert.equal(1 / 2, 0.5);
});

test('number cards: [2,4,6,8] and [1,3,5,7], four cards each', () => {
  const cards = (svg) => [count(svg, /class="num-card"/g), allTexts(svg).filter((t) => /^\d$/.test(t)).map(Number)];
  same(cards(practiceOf('p-cards').figure.svg), [4, [2, 4, 6, 8]]);
  same(cards(checkOf('c-odd').figure.svg), [4, [1, 3, 5, 7]]);
});

test('coins: sấp shows a number and ngửa a star: the two faces look different', () => {
  const s = chainOf('Khi các kết quả')[0].svg;
  assert.equal(count(s, /class="coin coin-S"/g), 1); assert.equal(count(s, /class="coin coin-N"/g), 1);
  assert.equal(count(s, /<polygon /g), 1);
  assert.ok(allTexts(s).includes('5'));
  assert.equal(m.probability(1, 2).text, '1/2');
});

/* ============================================================ answers */
test('hook: the sixth roll is still 1/6 (answer index 2)', () => {
  assert.equal(correctIdx({ options: steps.hook.options.map((o, i) => ({ correct: i === steps.hook.answer })) }), 2);
  assert.equal(steps.hook.options[steps.hook.answer].text.en, 'The same as on any other roll');
  assert.equal(m.probability(1, 6).text, '1/6');
  assert.ok(steps.hook.reveal.vi.includes('1/6') && steps.hook.reveal.en.includes('1/6'));
});

test('check c-odd: 1, 3, 5, 7 are all odd -> certain (cards 1,3,5,7)', () => {
  const q = checkOf('c-odd');
  assert.equal(m.kind([1, 3, 5, 7], (n) => n % 2 === 1), 'certain');
  const kindOf = { 'Biến cố chắc chắn': 'certain', 'Biến cố ngẫu nhiên': 'random', 'Biến cố không thể': 'impossible' };
  assert.equal(correctOf(q).length, 1);
  assert.equal(kindOf[correctOf(q)[0].text.vi], 'certain');
  assert.equal(correctIdx(q), 0);
  same(q.options.map((o) => kindOf[o.text.vi]).sort(), ['certain', 'impossible', 'random']);
  assert.equal(q.options.length, 3);
});

test('check c-wheel8: 1/8, and no distractor equals it', () => {
  const q = checkOf('c-wheel8'), p = m.probability(1, 8);
  assert.equal(p.text, '1/8');
  assert.equal(correctOf(q).length, 1);
  assert.equal(correctOf(q)[0].text.vi, p.text); assert.equal(correctOf(q)[0].text.en, p.text);
  const others = q.options.filter((o) => !o.correct).map((o) => o.text.vi);
  same(others, ['1/2', '1/5']);
  others.forEach((t) => { const [a, b] = t.split('/').map(Number); assert.notEqual(a / b, p.value); });
  assert.ok(q.prompt.vi.includes('8 phần'));
});

test('check c-promise: two tosses can both be tails (seed 15 does exactly that); correct option denies the promise', () => {
  const q = checkOf('c-promise');
  assert.equal(correctOf(q).length, 1);
  assert.equal(correctIdx(q), 0);
  assert.match(correctOf(q)[0].text.vi, /^Sai/);
  assert.match(q.options[1].text.vi, /^Đúng/);
  const r = m.rng(15);
  same([m.spin(2, r), m.spin(2, r)], [1, 1]);
  // over many pairs of tosses, "exactly one head" is about 1/2, not certain
  const r2 = m.rng(3); let exactlyOne = 0;
  for (let i = 0; i < 20000; i++) if (m.spin(2, r2) !== m.spin(2, r2)) exactlyOne++;
  assert.ok(Math.abs(exactlyOne / 20000 - 0.5) < 0.02);
});

test('practice p-cards: every item is in the bucket kind() computes for the cards 2, 4, 6, 8', () => {
  const q = practiceOf('p-cards');
  const tests = { 'The card shows an even number': (n) => n % 2 === 0, 'The card shows a number less than 10': (n) => n < 10, 'The card shows an odd number': (n) => n % 2 === 1,
    'The card shows 3': (n) => n === 3, 'The card shows a number greater than 5': (n) => n > 5, 'The card shows 4': (n) => n === 4 };
  assert.equal(q.items.length, 6);
  q.items.forEach((it) => {
    assert.ok(tests[it.text.en], it.text.en);
    assert.equal(it.bucket, m.kind([2, 4, 6, 8], tests[it.text.en]), it.text.en);
  });
  same(q.buckets.map((b) => b.id), ['certain', 'impossible', 'random']);
  for (const b of q.buckets) assert.equal(q.items.filter((it) => it.bucket === b.id).length, 2, 'two per bucket');
});

test('practice p-gambler: after 8 rolls without a one, a one is still 1/6 (correct index 0)', () => {
  const q = practiceOf('p-gambler');
  assert.equal(correctOf(q).length, 1); assert.equal(correctIdx(q), 0);
  const r = m.rng(99); let after = 0, ones = 0, run = 0;
  for (let i = 0; i < 600000; i++) {
    const v = m.spin(6, r);
    if (run >= 8) { after++; if (v === 1) ones++; }
    run = v === 1 ? 0 : run + 1;
  }
  assert.ok(after > 80000);
  assert.ok(Math.abs(ones / after - 1 / 6) < 0.01, ones / after + '');
  assert.ok(q.options[0].text.vi.includes('không nhớ'));
});

test('practice p-not-prob: 1,2 is the only option outside [0, 1]; VI uses a decimal comma, EN a point', () => {
  const q = practiceOf('p-not-prob');
  const val = (s) => s.endsWith('%') ? parseFloat(s) / 100 : parseFloat(s.replace(',', '.'));
  assert.equal(correctOf(q).length, 1);
  assert.equal(correctOf(q)[0].text.vi, '1,2'); assert.equal(correctOf(q)[0].text.en, '1.2');
  q.options.forEach((o) => {
    const v = val(o.text.vi), inRange = v >= 0 && v <= 1;
    assert.equal(!!o.correct, !inRange, o.text.vi);
    assert.equal(val(o.text.en), v, 'same value in both languages: ' + o.text.en);
  });
  same(q.options.map((o) => o.text.vi), ['1,2', '0', '0,75', '100%']);
  assert.ok(q.options.every((o) => !/\d\.\d/.test(o.text.vi)));
  assert.ok(q.options.every((o) => !/\d,\d/.test(o.text.en)));
});

test('practice p-equal: red is 3/5, not 1/2 or 1/3; red and blue are not equally likely', () => {
  const q = practiceOf('p-equal'), bag = { red: 3, blue: 2, yellow: 0 };
  assert.equal(m.share(bag, 'red').text, '3/5');
  assert.equal(m.equallyLikely(bag), false);
  assert.notEqual(m.share(bag, 'red').value, 1 / 2); assert.notEqual(m.share(bag, 'red').value, 1 / 3);
  assert.ok(m.share(bag, 'red').value > m.share(bag, 'blue').value);
  assert.equal(correctOf(q).length, 1); assert.equal(correctIdx(q), 0);
  assert.match(q.options[0].text.vi, /không đồng khả năng/);
  // simulation: red is clearly above half
  assert.ok(m.simulate(bag, 5000, 21).counts.red / 5000 > 0.55);
});

test('practice p-order: 0 < 1/6 < 1/4 < 1/2 < 1, listed in that order', () => {
  const q = practiceOf('p-order');
  const probs = [
    m.eventKind('die-0') && m.probability(0, 6),                    // 7 dots: no face
    m.probability(1, 6),                                            // a six
    m.probability(1, 4),                                            // 4-part spinner
    m.probability(1, 2),                                            // coin heads
    m.probability(6, 6)                                             // fewer than 7 dots
  ];
  same(probs.map((p) => p.text), ['0', '1/6', '1/4', '1/2', '1']);
  for (let i = 1; i < probs.length; i++) assert.ok(probs[i - 1].value < probs[i].value);
  const en = q.items.map((it) => it.text.en);
  same(en, ['A die shows 7 dots', 'A die shows 6 dots', 'A 4-part spinner stops on 1', 'A coin lands heads', 'A die shows fewer than 7 dots']);
  // the 7-dots and <7 events really are impossible / certain on a die
  assert.equal(m.kind(range(1, 6), (n) => n === 7), 'impossible');
  assert.equal(m.kind(range(1, 6), (n) => n < 7), 'certain');
  assert.ok(q.wrongFeedback.vi.includes('0, 1/6, 1/4, 1/2, 1'));
  assert.ok(q.explain.vi.includes('0 < 1/6 < 1/4 < 1/2 < 1'));
});

test('practice p-whatif: 4 parts -> 8 parts, 1/4 drops to 1/8 (each part 90 -> 45 degrees)', () => {
  const q = practiceOf('p-whatif');
  assert.equal(m.probability(1, 4).text, '1/4'); assert.equal(m.probability(1, 8).text, '1/8');
  assert.ok(m.probability(1, 8).value < m.probability(1, 4).value);
  assert.equal(m.probability(1, 8).value * 2, m.probability(1, 4).value);
  assert.equal(m.sector(4, 1)[1] - m.sector(4, 1)[0], 90); assert.equal(m.sector(8, 1)[1] - m.sector(8, 1)[0], 45);
  assert.equal(correctOf(q).length, 1); assert.equal(correctIdx(q), 0);
  assert.equal(correctOf(q)[0].text.en, 'It drops from 1/4 to 1/8');
  assert.equal(q.options[1].text.en, 'It rises from 1/4 to 1/8');          // the wrong direction, same fractions
  assert.ok(q.options[2].feedback.vi.includes('45°') && q.options[2].feedback.vi.includes('90°'));
});

test('practice p-percent: 1/4 = 25%, tolerance 0; common errors 50, 2, 4 are all different from 25', () => {
  const q = practiceOf('p-percent');
  assert.equal(q.answer, m.probability(1, 4).value * 100);
  assert.equal(q.answer, 25);
  assert.equal(q.tolerance, 0);
  same(plain(q.commonErrors.map((e) => e.value)), [50, 2, 4]);
  q.commonErrors.forEach((e) => assert.notEqual(e.value, q.answer));
  assert.equal(m.probability(1, 2).value * 100, 50);                       // 50% = two equal parts, as the feedback says
  assert.equal(q.unit.vi, '%');
});

test('apply a-fair: each player owns half the 8 parts, probability 1/2 each (answer 0)', () => {
  const q = applyOf('a-fair');
  assert.equal(m.probability(4, 8).text, '1/2');
  assert.equal(m.probability(4, 8).value, m.probability(8 - 4, 8).value);
  assert.equal(correctOf(q).length, 1); assert.equal(correctIdx(q), 0);
  assert.match(correctOf(q)[0].text.vi, /1\/2/);
  // An: 1..4, Binh: 5..8, over the spinner outcomes
  const an = (n) => n <= 4, binh = (n) => n >= 5;
  assert.equal(m.kind(range(1, 8), an), 'random'); assert.equal(m.kind(range(1, 8), binh), 'random');
  assert.equal(range(1, 8).filter(an).length, range(1, 8).filter(binh).length);
  const r = m.rng(4); let a = 0;
  for (let i = 0; i < 20000; i++) if (an(m.spin(8, r))) a++;
  assert.ok(Math.abs(a / 20000 - 0.5) < 0.02);
});

test('apply a-lots: 4 identical lots -> 1/4 for each (answer 0), distractors 1 and 1/2 differ', () => {
  const q = applyOf('a-lots'), p = m.probability(1, 4);
  assert.equal(p.text, '1/4');
  assert.equal(correctOf(q).length, 1); assert.equal(correctIdx(q), 0);
  assert.equal(correctOf(q)[0].text.vi, p.text);
  same(q.options.filter((o) => !o.correct).map((o) => o.text.vi), ['1', '1/2']);
  q.options.filter((o) => !o.correct).forEach((o) => assert.notEqual(o.text.vi, p.text));
});

test('apply a-weather: 20% = 0.2 is unlikely but not impossible (answer 0)', () => {
  const q = applyOf('a-weather');
  assert.ok(0.2 > 0 && 0.2 < 0.5);
  assert.equal(correctOf(q).length, 1); assert.equal(correctIdx(q), 0);
  assert.match(correctOf(q)[0].text.vi, /vẫn có thể mưa/);
  assert.match(q.options[1].text.vi, /Chắc chắn/);                        // would need probability 0
  assert.ok(q.options[0].feedback.vi.includes('0,2') && q.options[0].feedback.en.includes('0.2'));
});

test('quiz questions: exactly one correct option, distinct option texts, no distractor equals the answer', () => {
  const qs = [checkOf('c-odd'), checkOf('c-wheel8'), checkOf('c-promise')].concat(steps.practice.questions.filter((q) => q.type === 'mcq'), steps.apply.questions.filter((q) => q.type !== 'open'));
  assert.equal(qs.length, 13);
  for (const q of qs) {
    assert.equal(correctOf(q).length, 1, q.id);
    const vi = q.options.map((o) => o.text.vi), en = q.options.map((o) => o.text.en);
    assert.equal(new Set(vi).size, vi.length, q.id + ' vi distinct'); assert.equal(new Set(en).size, en.length, q.id + ' en distinct');
    q.options.forEach((o) => assert.ok(o.feedback && o.feedback.vi && o.feedback.en, q.id + ' feedback'));
    assert.ok(q.explain && q.explain.vi && q.explain.en);
  }
});

test('every kid-facing question id is unique', () => {
  const ids = [];
  blocks.forEach((b) => { if (b.type === 'check') ids.push(b.question.id); });
  steps.practice.questions.concat(steps.apply.questions).forEach((q) => ids.push(q.id));
  assert.equal(new Set(ids).size, ids.length);
  same(ids, ['c-odd', 'c-wheel8', 'c-promise', 'p-cards', 'p-gambler', 'p-not-prob', 'p-equal', 'p-order', 'p-whatif', 'm7-pr-whatif-add-card', 'p-percent', 'a-fair', 'a-lots', 'a-weather', 'm7-pr-apply-impossible-card', 'm7-pr-apply-spinner-vs-bag', 'a-own']);
});

test('myths of the doc are covered by callouts (rare = possible, not a promise, > 1, 2 colours)', () => {
  const myths = blocks.filter((b) => b.type === 'callout' && b.kind === 'myth').map((b) => b.text.vi);
  assert.equal(myths.length, 4);
  assert.ok(myths.some((t) => /Hiếm/.test(t)));
  assert.ok(myths.some((t) => /lớn hơn 1/.test(t)));
  assert.ok(myths.some((t) => /2 màu/.test(t)));
  assert.ok(myths.some((t) => /5 lần/.test(t)));
});

/* ============================================================ both languages */
function walkBi(node, where, out) {
  if (!node || typeof node !== 'object') return;
  if (typeof node.vi === 'string' && typeof node.en === 'string' && Object.keys(node).every((k) => ['vi', 'en'].includes(k))) { out.push({ where, vi: node.vi, en: node.en }); return; }
  for (const k of Object.keys(node)) walkBi(node[k], where + '.' + k, out);
}

test('every bilingual string: both languages non-empty, trimmed, no undefined / NaN / double spaces', () => {
  const out = []; walkBi(lesson, ID, out);
  assert.ok(out.length > 150, 'strings: ' + out.length);
  for (const s of out) for (const [lang, t] of [['vi', s.vi], ['en', s.en]]) {
    assert.ok(t.length > 0, s.where + ' ' + lang);
    assert.equal(t, t.trim(), s.where + ' ' + lang + ' outer spaces');
    assert.doesNotMatch(t, /undefined|NaN|\[object|\s{2}/, s.where + ' ' + lang);
  }
});

test('numbers in prose: VI decimal comma, EN decimal point', () => {
  const out = []; walkBi(lesson, ID, out);
  for (const s of out) {
    assert.doesNotMatch(s.vi, /\d\.\d/, s.where + ' vi has a decimal point');
    assert.doesNotMatch(s.en, /\d,\d{1,2}(?!\d)/, s.where + ' en has a decimal comma');
  }
  const all = JSON.stringify(out);
  assert.ok(/1,2/.test(out.find((s) => s.vi === '1,2').vi) && out.some((s) => s.en === '1.2'));
  assert.ok(out.some((s) => s.vi.includes('0,75')) && out.some((s) => s.en.includes('0.75')));
  assert.ok(all.includes('1/2 = 0,5 = 50%') && all.includes('1/2 = 0.5 = 50%'));
  assert.ok(all.includes('1/4 = 0,25 = 25%') && all.includes('1/4 = 0.25 = 25%'));
});

test('numbers in figures: VI text uses a comma and EN text a point; no stray decimals of the wrong kind', () => {
  for (const f of allFigures()) {
    texts(f.svg, 'vi').forEach((t) => assert.doesNotMatch(t, /\d\.\d/, f.where + ' vi: ' + t));
    texts(f.svg, 'en').forEach((t) => assert.doesNotMatch(t, /\d,\d{1,2}(?!\d)/, f.where + ' en: ' + t));
  }
});

test('thousands are grouped with a space in VI ("1 000"); no 4-digit number is left ungrouped', () => {
  const out = []; walkBi(lesson, ID, out);
  for (const s of out) assert.doesNotMatch(s.vi, /(^|[^\d.,/])\d{4,}(?![\d])/, s.where + ' vi: ' + s.vi);
  const many = chainOf('Xác suất không hứa')[2];
  assert.ok(many.alt.vi.includes('514/1 000'));
  assert.ok(allTexts(many.svg).includes('514/1 000'));
  assert.ok(allTexts(many.svg).includes('1 000 lần'));
  assert.doesNotMatch(many.alt.vi, /1,000|1000/);
});

test('terms: eight terms, each with vi and en', () => {
  assert.equal(lesson.terms.length, 8);
  lesson.terms.forEach((t) => { assert.ok(t.vi && t.en); });
  same(lesson.terms.slice(1, 4).map((t) => t.vi), ['biến cố chắc chắn', 'biến cố không thể', 'biến cố ngẫu nhiên']);
});

test('lesson shape: id, minutes, seven steps, video links', () => {
  assert.equal(lesson.id, ID);
  same(Object.keys(steps), ['hook', 'explore', 'why', 'summary', 'practice', 'apply', 'review']);
  assert.equal(steps.review.cards.length, 8);
  assert.ok(lesson.videos.length >= 3);
  lesson.videos.forEach((v) => require('./helpers').assertVideo(v));
});

/* ---------- doubtful facts, kept visible but non-failing ---------- */
test('picMany groups thousands with a space in both languages', () => {
  const many = chainOf('Xác suất không hứa')[2].svg;
  assert.ok(texts(many, 'en').includes('1 000 tosses'));
  assert.doesNotMatch(allTexts(many).join(' '), /1,000/);
});

/* Đợt nguồn mở 3 (IM 6–8 lớp 7 đơn vị 8, chỉ lấy ý): 3 câu mới, version 4. */
test('nguồn mở đợt 3: new items, answers and pictures', () => {
  const L = KL.lessons['m7-probability'];
  assert.equal(L.version, 5);
  const p = practiceOf('m7-pr-whatif-add-card');
  assert.equal(p.kind, 'what-if'); assert.equal(correctIdx(p), 0); assert.match(correctOf(p)[0].text.vi, /1\/5/);
  assert.equal((p.figure.svg.match(/class="num-card"/g) || []).length, 5);
  const a1 = applyOf('m7-pr-apply-impossible-card');
  assert.equal(correctIdx(a1), 0); assert.match(a1.prompt.vi, /minh hoạ/);
  assert.equal((a1.figure.svg.match(/class="num-card"/g) || []).length, 7);
  const a2 = applyOf('m7-pr-apply-spinner-vs-bag');
  assert.equal(correctIdx(a2), 0); assert.ok(1 / 5 > 1 / 9);
  assert.equal((a2.figure.svg.match(/class="sector" data-deg="72"/g) || []).length, 5);
  assert.equal((a2.figure.svg.match(/class="marble"/g) || []).length, 9);
  [p, a1, a2].forEach((q) => [...q.figure.svg.matchAll(/<text(?! class="en")[^>]*font-size="(\d+)"/g)].forEach((m) => assert.ok(+m[1] >= 18, q.id)));
});

test('luật 91: chữ trong mọi khung SVG không tràn hộp', () => {
  const attr = (s, k) => { const mt = s.match(new RegExp(k + '="([\\d.]+)"')); return mt ? Number(mt[1]) : NaN; };
  const decode = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&quot;/g, '"');
  allFigures().forEach(({ where, svg }) => {
    const rects = [...svg.matchAll(/<rect\b[^>]*>/g)].map((r) => ({
      x: attr(r[0], 'x'), y: attr(r[0], 'y'), w: attr(r[0], 'width'), h: attr(r[0], 'height')
    })).filter((r) => Number.isFinite(r.x) && Number.isFinite(r.y) && r.w >= 80 && r.w < 395 && r.h >= 36);
    for (const tm of svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)) {
      const attrs = tm[1], txt = decode(tm[2]).trim();
      if (!txt) continue;
      const fs = attr(attrs, 'font-size'), x = attr(attrs, 'x'), y = attr(attrs, 'y');
      const isEn = /\bclass="[^"]*\ben\b/.test(attrs);
      if (!isEn && Number.isFinite(fs)) assert.ok(fs >= 18, where + ' font-size ' + fs + ' < 18: ' + txt);
      if (!Number.isFinite(fs) || !Number.isFinite(x) || !Number.isFinite(y)) continue;
      const host = rects.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h + 4)
        .sort((a, b) => a.w - b.w)[0];
      if (!host) continue;
      const est = txt.length * 0.55 * fs;
      assert.ok(est < host.w - 16, where + ': "' + txt + '" (' + est.toFixed(1) + 'px) tràn khung rộng ' + host.w + 'px');
    }
  });
});
