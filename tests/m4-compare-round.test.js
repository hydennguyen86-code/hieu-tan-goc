/* Pure model, picture geometry and answer facts for the m4-compare-round lesson.
 * Checks facts only (numbers, positions, answers, structure), never the Vietnamese wording. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { load, ROOT } = require('./helpers');

const { KL } = load({ lessons: ['m4-compare-round'] });
const m = KL.widgets['m4-compare-round/round-line'].model;
const lesson = KL.lessons['m4-compare-round'];
const S = lesson.steps;
const MAX = 999999999;
const IDS = ['ones', 'tens', 'hundreds', 'thousands', 'ten-thousands', 'hundred-thousands', 'millions', 'ten-millions', 'hundred-millions'];
const ROUND_POWS = [1, 2, 3, 4, 5, 6, 7, 8];
const HP = 'hundred-thousands';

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
/* random numbers of every length, many 0/4/5/9 digits so carries and the middle are hit */
function randomNumbers(count, seed) {
  const rnd = seeded(seed);
  const out = [];
  while (out.length < count) {
    const len = 1 + Math.floor(rnd() * 9);
    let s = '';
    for (let i = 0; i < len; i++) {
      const r = rnd();
      s += r < 0.2 ? '0' : r < 0.35 ? '9' : r < 0.45 ? '4' : r < 0.55 ? '5' : String(Math.floor(rnd() * 10));
    }
    out.push(Number(s));
  }
  return out;
}

/* reference implementation, written from the SGK rules and not from the widget code */
const ref = {
  pow: (p) => (typeof p === 'number' ? p : IDS.indexOf(p)),
  digits9: (n) => String(n).padStart(9, '0'),
  digitAt: (n, p) => Number(ref.digits9(n)[8 - ref.pow(p)]),
  firstDiff(a, b) {
    const x = ref.digits9(a), y = ref.digits9(b);
    for (let i = 0; i < 9; i++) if (x[i] !== y[i]) return IDS[8 - i];
    return null;
  },
  round(n, p) {
    const P = 10 ** ref.pow(p), low = n - (n % P);
    return ref.digitAt(n, ref.pow(p) - 1) >= 5 ? low + P : low;
  },
  direction(n, p) {
    const P = 10 ** ref.pow(p);
    if (n % P === 0) return 'exact';
    return ref.digitAt(n, ref.pow(p) - 1) >= 5 ? 'up' : 'down';
  },
  format(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
};

const NUMS = randomNumbers(3000, 20261203);
const EDGES = [0, 1, 9, 10, 99, 999, 9999, 10000, 99999, 100000, 999999, 1000000, 9999999, 10000000, 999999999, 3449999, 3450000, 2960000, 7250000];
const ALL = NUMS.concat(EDGES);

const same = (a, b, msg) => assert.equal(JSON.stringify(a), JSON.stringify(b), msg);
const numberOf = (t) => Number(String(t).replace(/[^\d]/g, ''));
const en = (t) => (typeof t === 'string' ? t : t.en);
const questionList = [];
S.why.blocks.forEach((b) => { if (b.type === 'check') questionList.push(b.question); });
questionList.push(...S.practice.questions, ...S.apply.questions);
const Q = (id) => questionList.find((q) => q.id === id);
const correctOf = (q) => q.options.filter((o) => o.correct);

test('format groups digits by three with a plain space', () => {
  for (const n of ALL) assert.equal(m.format(n), ref.format(n), String(n));
  assert.equal(m.format(0), '0');
  assert.equal(m.format(1234567).charCodeAt(1), 32, 'the separator is U+0020');
  assert.throws(() => m.format(-1));
  assert.throws(() => m.format(1000000000));
  assert.throws(() => m.format(1.5));
});

test('digitCount and digitAt agree with the reference for every place', () => {
  for (const n of ALL) {
    assert.equal(m.digitCount(n), String(n).length, String(n));
    for (let p = 0; p <= 8; p++) {
      assert.equal(m.digitAt(n, p), ref.digitAt(n, p), n + '@' + p);
      assert.equal(m.digitAt(n, IDS[p]), ref.digitAt(n, p), n + '@' + IDS[p]);
    }
  }
  assert.equal(m.digitCount(0), 1);
  assert.equal(m.digitAt(9999, 'ten-thousands'), 0, 'too short: 0');
  assert.throws(() => m.digitAt(5, 'nope'));
});

test('compare and sign', () => {
  const rnd = seeded(7);
  for (let i = 0; i < 4000; i++) {
    const a = ALL[Math.floor(rnd() * ALL.length)], b = i % 5 === 0 ? a : ALL[Math.floor(rnd() * ALL.length)];
    const c = a < b ? -1 : a > b ? 1 : 0;
    assert.equal(m.compare(a, b), c, a + ' ' + b);
    assert.equal(m.sign(a, b), c < 0 ? '<' : c > 0 ? '>' : '=');
    assert.equal(m.compare(b, a), c === 0 ? 0 : -c);
  }
  assert.equal(m.sign(9999, 10000), '<');
  assert.equal(m.sign(4560000, 4506000), '>');
  assert.equal(m.sign(325000, 325000), '=');
  assert.throws(() => m.compare(-1, 3));
});

test('firstDiff: first different place from the left; shorter numbers count as leading zeros', () => {
  const rnd = seeded(11);
  for (let i = 0; i < 4000; i++) {
    const a = ALL[Math.floor(rnd() * ALL.length)];
    let b = ALL[Math.floor(rnd() * ALL.length)];
    if (i % 3 === 0) b = a + (rnd() < 0.5 ? 1 : 1000 * Math.floor(rnd() * 50)); // near neighbours share a long prefix
    if (b > MAX) continue;
    assert.equal(m.firstDiff(a, b), ref.firstDiff(a, b), a + ' ' + b);
    assert.equal(m.firstDiff(a, b), m.firstDiff(b, a));
  }
  assert.equal(m.firstDiff(5, 5), null);
  assert.equal(m.firstDiff(0, 0), null);
  assert.equal(m.firstDiff(352000, 325000), 'ten-thousands');
  assert.equal(m.firstDiff(9999, 10000), 'ten-thousands');
  assert.equal(m.firstDiff(5307200, 5370200), 'ten-thousands');
  assert.equal(m.firstDiff(4560000, 4506000), 'ten-thousands');
  assert.equal(m.firstDiff(999999, 1000000), 'millions');
  assert.equal(m.firstDiff(2450000, 2405000), 'ten-thousands');
});

test('reason: equal / digits / place', () => {
  assert.equal(m.reason(7, 7).rule, 'equal');
  assert.equal(m.reason(9999, 10000).rule, 'digits');
  assert.equal(m.reason(9999, 10000).ca, 4);
  assert.equal(m.reason(9999, 10000).cb, 5);
  const r = m.reason(352000, 325000);
  same({ rule: r.rule, place: r.place, da: r.da, db: r.db }, { rule: 'place', place: 'ten-thousands', da: 5, db: 2 });
  for (const a of NUMS.slice(0, 500)) for (const b of [a + 1, a * 3 % 1000000, 5]) {
    if (b > MAX) continue;
    const x = m.reason(a, b);
    if (a === b) assert.equal(x.rule, 'equal');
    else assert.equal(x.rule, String(a).length !== String(b).length ? 'digits' : 'place');
    if (x.rule === 'place') assert.ok(x.da !== x.db && (x.da < x.db) === (a < b));
  }
});

test('round (half up), direction, bounds, deciding match the reference for every place', () => {
  for (const n of ALL) for (const p of ROUND_POWS) {
    const id = IDS[p], P = 10 ** p;
    assert.equal(m.round(n, id), ref.round(n, p), n + '@' + id);
    assert.equal(m.round(n, p), ref.round(n, p), n + '@' + p);
    assert.equal(m.direction(n, id), ref.direction(n, p), n + '@' + id);
    const low = n - (n % P);
    same({ ...m.bounds(n, id) }, { low, high: low + P, mid: low + P / 2 }, n + '@' + id);
    same({ ...m.bounds(n, p) }, { ...m.bounds(n, id) });
    same({ ...m.deciding(n, id) }, { pow: p - 1, place: IDS[p - 1], digit: ref.digitAt(n, p - 1) }, n + '@' + id);
    // nearest mark, ties up
    const r = m.round(n, id), b = m.bounds(n, id);
    assert.ok(r === b.low || r === b.high);
    assert.ok(Math.abs(n - r) <= Math.abs(n - (r === b.low ? b.high : b.low)));
    if (n === b.mid) assert.equal(r, b.high, 'the middle rounds up');
    if (r <= MAX) assert.equal(m.round(r, id), r, 'rounding is idempotent');
    assert.equal(m.direction(n, id) === 'exact', n % P === 0);
    const f = m.fraction(n, id);
    assert.ok(f >= 0 && f < 1);
  }
});

test('round: named examples and errors', () => {
  assert.equal(m.round(3452000, HP), 3500000);
  assert.equal(m.round(3420000, HP), 3400000);
  assert.equal(m.round(2960000, HP), 3000000);
  assert.equal(m.round(7250000, HP), 7300000);
  assert.equal(m.round(2130009, HP), 2100000);
  assert.equal(m.round(3449999, HP), 3400000);
  assert.equal(m.round(3450000, HP), 3500000);
  assert.equal(m.round(1236000, HP), 1200000);
  assert.equal(m.round(1236000, 'ten-thousands'), 1240000);
  assert.equal(m.round(7680000, HP), 7700000);
  assert.equal(m.round(999999999, 'hundred-millions'), 1000000000, 'carry above 9 digits is allowed');
  assert.throws(() => m.round(5, 'ones'), 'cannot round to the ones place');
  assert.throws(() => m.round(5, 'nope'));
  assert.equal(m.direction(3400000, HP), 'exact');
});

test('neighbors: before is null at 0, after is n + 1', () => {
  same({ ...m.neighbors(0) }, { before: null, after: 1 });
  same({ ...m.neighbors(1) }, { before: 0, after: 2 });
  same({ ...m.neighbors(1000000) }, { before: 999999, after: 1000001 });
  for (const n of ALL) {
    const x = m.neighbors(n);
    assert.equal(x.before, n === 0 ? null : n - 1);
    assert.equal(x.after, n + 1);
  }
});

test('lineX and lineSvg: x = 70 + 260 (n - low) / 10^p, marks at 70 and 330, mid at 200', () => {
  const rnd = seeded(5);
  for (let i = 0; i < 2000; i++) {
    const n = ALL[Math.floor(rnd() * ALL.length)], p = ROUND_POWS[Math.floor(rnd() * ROUND_POWS.length)], P = 10 ** p;
    const low = n - (n % P);
    assert.ok(Math.abs(m.lineX(n, p) - (70 + 260 * (n - low) / P)) < 0.051, n + '@' + p);
    assert.equal(m.lineX(low, p), 70);
    assert.equal(m.lineX(low + P, p, low), 330);
    assert.equal(m.lineX(low + P / 2, p), 200);
  }
  const svg = m.lineSvg(3452000, 5, { arrow: true, digits: true, result: true });
  assert.match(svg, /<circle class="pin" data-value="3452000" cx="205.2"/);
  assert.match(svg, /<line class="mid" data-value="3450000" x1="200"/);
  assert.equal((svg.match(/class="zone-digit"/g) || []).length, 10);
  assert.equal((svg.match(/class="to-mark" data-from="3452000" data-to="3500000"/g) || []).length, 1);
  assert.doesNotMatch(m.lineSvg(3400000, 5, { arrow: true }), /to-mark/, 'an exact number needs no arrow');
  assert.doesNotMatch(m.lineSvg(3452000, 5, { pins: [] }), /class="pin"/);
});

test('columnsSvg: highlighted column is the first different place; digits sit in their places', () => {
  const rnd = seeded(9);
  for (let i = 0; i < 600; i++) {
    const a = ALL[Math.floor(rnd() * ALL.length)], b = i % 4 ? ALL[Math.floor(rnd() * ALL.length)] : a + 1;
    if (b > MAX) continue;
    const svg = m.columnsSvg(a, b);
    const hi = [...svg.matchAll(/class="cell hi" data-row="(.)" data-pow="(\d)"/g)];
    const fd = ref.firstDiff(a, b);
    if (fd === null) assert.equal(hi.length, 0);
    else same(hi.map((x) => x[1] + x[2]).sort(), ['a' + ref.pow(fd), 'b' + ref.pow(fd)]);
    assert.equal(rowNumber(svg, 'a'), a);
    assert.equal(rowNumber(svg, 'b'), b);
  }
  assert.doesNotMatch(m.columnsSvg(352000, 325000, { hi: false }), /cell hi/);
  assert.equal((m.columnsSvg(1, 2).match(/class="cell/g) || []).length, 14, '7 columns x 2 rows');
  assert.equal((m.columnsSvg(1, 123456789).match(/class="cell/g) || []).length, 18, '9 columns x 2 rows');
});

function rowNumber(svg, row) {
  const ds = {};
  for (const x of svg.matchAll(new RegExp('class="dg" data-row="' + row + '" data-pow="(\\d)"[^>]*>(\\d)<', 'g'))) ds[x[1]] = x[2];
  const pows = Object.keys(ds).map(Number);
  let s = '';
  for (let p = Math.max(...pows); p >= 0; p--) s += ds[p];
  return Number(s);
}

/* ---------------- every picture of the lesson ---------------- */
const figures = [];
(function walk(o, p) {
  if (!o || typeof o !== 'object') return;
  if (typeof o.svg === 'string') figures.push({ path: p, svg: o.svg });
  for (const k of Object.keys(o)) walk(o[k], p + '.' + k);
})(S, '');
const fig = (frag) => {
  const f = figures.filter((x) => x.path.includes(frag));
  assert.ok(f.length >= 1, 'figure ' + frag);
  return f;
};
const f1 = (v) => Math.round(v * 10) / 10;
function lineInfo(svg) {
  const marks = [...svg.matchAll(/<line class="mark" data-value="(\d+)" x1="([\d.]+)"/g)].map((x) => ({ v: +x[1], x: +x[2] }));
  if (!marks.length) return null;
  const pins = [...svg.matchAll(/<circle class="pin" data-value="(\d+)" cx="([\d.]+)"/g)].map((x) => ({ v: +x[1], cx: +x[2] }));
  const arrows = [...svg.matchAll(/<path class="to-mark" data-from="(\d+)" data-to="(\d+)"/g)].map((x) => ({ from: +x[1], to: +x[2] }));
  const mids = [...svg.matchAll(/<line class="mid" data-value="(\d+)" x1="([\d.]+)"/g)].map((x) => ({ v: +x[1], x: +x[2] }));
  const zd = [...svg.matchAll(/<text class="zone-digit" data-digit="(\d)" x="([\d.]+)"/g)].map((x) => ({ d: +x[1], x: +x[2] }));
  return { marks, pins, arrows, mids, zd };
}

test('lesson number lines: every pin, mark, middle line and arrow follows the formula', () => {
  let lines = 0, pinsSeen = 0, arrowsSeen = 0;
  for (const f of figures) {
    const info = lineInfo(f.svg);
    if (!info) continue;
    lines++;
    assert.equal(info.marks.length, 2, f.path);
    const [lo, hi] = info.marks;
    assert.equal(lo.x, 70, f.path);
    assert.equal(hi.x, 330, f.path);
    const P = hi.v - lo.v, p = Math.round(Math.log10(P));
    assert.equal(10 ** p, P, f.path + ': marks are one power of ten apart');
    assert.equal(lo.v % P, 0, f.path + ': low is a round mark');
    same(info.mids, [{ v: lo.v + P / 2, x: 200 }], f.path);
    for (const pin of info.pins) {
      pinsSeen++;
      assert.ok(pin.v >= lo.v && pin.v <= hi.v, f.path + ' pin inside segment');
      assert.ok(Math.abs(pin.cx - (70 + 260 * (pin.v - lo.v) / P)) < 0.051, f.path + ' pin ' + pin.v + ' cx ' + pin.cx);
      assert.ok(Math.abs(pin.cx - m.lineX(pin.v, p, lo.v)) < 0.051);
    }
    for (const a of info.arrows) {
      arrowsSeen++;
      assert.ok(info.pins.some((x) => x.v === a.from), f.path + ' arrow starts at a pin');
      assert.equal(a.to, m.round(a.from, p), f.path + ' arrow target');
      assert.ok(a.to === lo.v || a.to === hi.v);
      assert.notEqual(a.from, a.to);
    }
    // pins that need a rounding arrow in the "rounding" chain have exactly one
    for (const z of info.zd) assert.ok(Math.abs(z.x - (70 + 26 * (z.d + 0.5))) < 0.051, f.path + ' zone digit ' + z.d);
  }
  assert.ok(lines >= 8, 'lines ' + lines);
  assert.ok(pinsSeen >= 7 && arrowsSeen >= 4);
});

test('the named pins of the lesson', () => {
  const want = [
    ['blocks.3.items.0', 3420000, 122, 3400000],
    ['blocks.3.items.1', 3452000, 205.2, 3500000],
    ['blocks.4.question.figure', 6350000, 200, null],
    ['blocks.6', 2130009, 148, 2100000],
    ['blocks.8', 2960000, 226, 3000000]
  ];
  for (const [frag, v, cx, to] of want) {
    const info = lineInfo(fig(frag)[0].svg);
    assert.equal(info.pins.length, 1, frag);
    assert.equal(info.pins[0].v, v);
    assert.ok(Math.abs(info.pins[0].cx - cx) < 0.051, frag + ' cx ' + info.pins[0].cx);
    if (to === null) assert.equal(info.arrows.length, 0, frag + ': the middle has no arrow');
    else same(info.arrows.map((a) => [a.from, a.to]), [[v, to]], frag);
    assert.equal(m.round(v, HP), to === null ? 6400000 : to);
  }
  const cmp = lineInfo(fig('blocks.0.items.2')[0].svg);
  same(cmp.marks.map((x) => x.v), [300000, 400000]);
  same(cmp.pins.map((x) => [x.v, x.cx]), [[325000, 135], [352000, 205.2]]);
  assert.equal(cmp.arrows.length, 0);
  const zones = lineInfo(fig('blocks.3.items.3')[0].svg);
  same(zones.zd.map((z) => z.d), [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
  same(zones.marks.map((x) => x.v), [3400000, 3500000]);
});

test('every column picture: numbers in the cells, highlight = first different place', () => {
  let seen = 0;
  const hiMissing = [];
  for (const f of figures) {
    if (!/class="cell/.test(f.svg)) continue;
    seen++;
    const a = rowNumber(f.svg, 'a'), b = rowNumber(f.svg, 'b');
    const cells = [...f.svg.matchAll(/<rect class="cell( hi)?" data-row="(.)" data-pow="(\d)"/g)];
    const hiPows = cells.filter((c) => c[1]).map((c) => c[2] + c[3]).sort();
    const fd = m.firstDiff(a, b);
    if (hiPows.length) same(hiPows, ['a' + ref.pow(fd), 'b' + ref.pow(fd)], f.path + ' ' + a + ' ' + b);
    else hiMissing.push(f.path);
  }
  assert.ok(seen >= 4, 'column pictures ' + seen);
  // the two question figures deliberately hide the highlight (it would give the answer away)
  same(hiMissing, ['.why.blocks.1.question.figure', '.practice.questions.1.figure']);
  const named = [['blocks.0.items.1', 352000, 325000, 'ten-thousands', true], ['blocks.1.question.figure', 6208000, 6190000, HP, false]];
  for (const [frag, a, b, place, lit] of named) {
    const svg = fig(frag)[0].svg;
    assert.equal(rowNumber(svg, 'a'), a);
    assert.equal(rowNumber(svg, 'b'), b);
    assert.equal(m.firstDiff(a, b), place);
    for (const row of ['a', 'b']) assert.equal(new RegExp('class="cell hi" data-row="' + row + '" data-pow="' + ref.pow(place) + '"').test(svg), lit, frag);
    if (!lit) assert.doesNotMatch(svg, /cell hi/, frag + ': no column is marked');
  }
  const q = fig('practice.questions.1.figure')[0].svg;
  assert.equal(rowNumber(q, 'a'), 5307200);
  assert.equal(rowNumber(q, 'b'), 5370200);
});

test('digit boxes: 9 999 has 4, 10 000 has 5', () => {
  for (const f of figures.filter((x) => /digit-box/.test(x.svg))) {
    const rows = { a: 0, b: 0 };
    for (const x of f.svg.matchAll(/class="digit-box" data-row="(.)"/g)) rows[x[1]]++;
    same(rows, { a: String(9999).length, b: String(10000).length }, f.path);
    // right-aligned: same x for the ones place in both rows
    const xs = (r) => [...f.svg.matchAll(new RegExp('class="digit-box" data-row="' + r + '" x="(\\d+)"', 'g'))].map((x) => +x[1]);
    assert.equal(xs('a').at(-1), xs('b').at(-1));
    assert.equal(xs('b')[1], xs('a')[0]);
  }
  assert.ok(figures.filter((x) => /digit-box/.test(x.svg)).length >= 3, 'chain, summary, review');
});

test('natural-number ray dots and neighbour boxes', () => {
  const dots = figures.filter((f) => /ray-dot/.test(f.svg));
  const shapes = {};
  for (const f of dots) {
    const d = [...f.svg.matchAll(/class="ray-dot" data-value="(\d+)" cx="([\d.]+)"/g)].map((x) => [+x[1], +x[2]]);
    shapes[d.length] = (shapes[d.length] || 0) + 1;
    d.forEach(([v, cx], i) => {
      assert.equal(v, i, f.path);
      if (d.length === 11) assert.equal(cx, 30 + 30 * i, f.path);
      else if (d.length === 6) assert.equal(cx, 120 + 48 * i, f.path);
      else assert.fail('unexpected dot count ' + d.length);
    });
  }
  assert.ok(shapes[11] >= 1 && shapes[6] >= 1, JSON.stringify(shapes));
  const nbs = figures.filter((f) => /nb-box/.test(f.svg));
  const sets = nbs.map((f) => [...f.svg.matchAll(/class="nb-box" data-value="(\d+)"/g)].map((x) => +x[1]).sort((a, b) => a - b).join());
  for (const s of sets) assert.ok(['699999,700000,700001', '999999,1000000,1000001', '9999999,10000000'].includes(s), s);
  assert.ok(sets.includes('699999,700000,700001') && sets.includes('999999,1000000,1000001') && sets.includes('9999999,10000000'));
  // the boxes agree with the model: before / after of the middle number
  const n1 = m.neighbors(1000000);
  same([n1.before, n1.after], [999999, 1000001]);
  assert.equal(m.neighbors(9999999).after, 10000000);
});

/* ---------------- questions ---------------- */
test('hook: answer is "10 000"', () => {
  const h = S.hook;
  assert.equal(h.options.length, 3);
  assert.equal(h.answer, 1);
  assert.equal(numberOf(en(h.options[h.answer].text)), 10000);
  assert.equal(numberOf(en(h.options[0].text)), 9999);
  assert.equal(m.compare(9999, 10000), -1);
  assert.ok(h.reveal && h.reveal.vi && h.reveal.en);
});

test('every mcq has exactly one correct option and feedback on every option', () => {
  let n = 0;
  for (const q of questionList.filter((x) => x.type === 'mcq')) {
    n++;
    assert.equal(correctOf(q).length, 1, q.id);
    assert.ok(q.options.length >= 3, q.id);
    for (const o of q.options) {
      assert.ok(o.text && o.text.vi && o.text.en, q.id + ' option text');
      assert.ok(o.feedback && o.feedback.vi && o.feedback.en, q.id + ' option feedback');
    }
    assert.ok(q.explain && q.explain.vi && q.explain.en, q.id + ' explain');
    assert.equal(new Set(q.options.map((o) => en(o.text))).size, q.options.length, q.id + ' options distinct');
  }
  assert.equal(n, 11);
});

test('question answers derive from the model', () => {
  assert.equal(lesson.version, 4);
  // check questions
  const cc = Q('c-compare');
  assert.equal(en(correctOf(cc)[0].text), m.sign(6208000, 6190000));
  same(cc.options.map((o) => en(o.text)).sort(), ['<', '=', '>']);
  assert.match(en(cc.prompt), /6 208 000/);
  assert.match(en(cc.prompt), /6 190 000/);
  const cr = Q('c-round');
  assert.match(en(cr.prompt), /6 350 000/);
  assert.equal(numberOf(en(correctOf(cr)[0].text)), m.round(6350000, HP));
  assert.equal(numberOf(en(correctOf(cr)[0].text)), 6400000);
  same(cr.options.map((o) => numberOf(en(o.text))).sort(), [6000000, 6300000, 6400000]);
  const cn = Q('c-next');
  assert.match(en(cn.prompt), /100 000/);
  assert.equal(numberOf(en(correctOf(cn)[0].text)), m.neighbors(100000).before);
  assert.equal(numberOf(en(correctOf(cn)[0].text)), 99999);
  assert.ok(cn.options.some((o) => numberOf(en(o.text)) === m.neighbors(100000).after), 'the next number is a distractor');
  // practice
  const pm = Q('p-more-digits');
  assert.match(en(pm.prompt), /■8 765/);
  assert.match(en(pm.prompt), /1■2 345/);
  assert.equal(en(correctOf(pm)[0].text), '1■2 345');
  same(pm.options.map((o) => en(o.text)).slice(0, 2), ['1■2 345', '■8 765']);
  const pf = Q('p-first-diff');
  assert.equal(m.firstDiff(5307200, 5370200), 'ten-thousands');
  assert.equal(en(correctOf(pf)[0].text), m.place('ten-thousands').en);
  assert.equal(pf.options.length, 4);
  for (const o of pf.options) assert.ok(IDS.some((id) => m.place(id).en === en(o.text)), 'option is a place name: ' + en(o.text));
  assert.ok(!pf.options.some((o) => en(o.text) === m.place('ten-thousands').en && !o.correct));
  const pe = Q('p-carry-error');
  assert.match(en(pe.prompt), /8 970 000/);
  assert.match(en(pe.prompt), /8 900 000/);
  assert.equal(numberOf(en(correctOf(pe)[0].text)), m.round(8970000, HP));
  assert.equal(m.round(8970000, HP), 9000000);
  same({ ...m.bounds(8970000, HP) }, { low: 8900000, high: 9000000, mid: 8950000 });
  same(pe.options.slice(1).map((o) => numberOf(en(o.text))), [8000000, 9900000]);
  const pw = Q('p-middle');
  assert.match(en(pw.prompt), /1 800 000/);
  assert.equal(m.round(1749999, HP), 1700000);
  assert.equal(m.round(1750000, HP), 1800000);
  assert.equal(m.round(1800000, HP), 1800000);
  assert.equal(numberOf(en(correctOf(pw)[0].text)), 1750000);
  assert.equal(m.neighbors(1749999).after, 1750000);
  assert.equal(m.bounds(1749999, HP).mid, 1750000);
  same(pw.options.slice(1).map((o) => numberOf(en(o.text))), [1749999, 1800000]);
  const pb = Q('p-biggest');
  assert.equal(correctOf(pb).length, 1);
  assert.equal(correctOf(pb)[0], pb.options[0]);
  // apply
  const ac = Q('a-connect');
  assert.equal(ac.kind, 'connect');
  assert.equal(numberOf(en(correctOf(ac)[0].text)), 4050000);
  assert.ok(!ac.options.some((o) => numberOf(en(o.text)) === 4005000 || /4 005 000/.test(o.text.vi)), 'the child writes the number in digits');
  assert.doesNotMatch(ac.figure.svg, /4 005 000|>005</);
  assert.ok(4050000 > 4005000, 'four million five thousand = 4 005 000');
  assert.equal(m.compare(4050000, 4005000), 1);
  const an = Q('a-news');
  assert.match(en(an.prompt), /1 236 000/);
  assert.equal(en(correctOf(an)[0].text).toLowerCase(), m.place(HP).en);
  same(an.options.map((o) => en(o.text).toLowerCase()).sort(), [m.place(HP).en, m.place('ten-thousands').en, m.place('millions').en].sort());
  assert.equal(m.round(1236000, HP), 1200000);
  assert.equal(m.round(1236000, 'ten-thousands'), 1240000);
  assert.equal(m.round(1236000, 'millions'), 1000000);
  const ab = Q('a-bikes');
  const pr = en(ab.prompt).match(/\d{1,3}(?: \d{3})+/g).map(numberOf);
  same(pr, [2430000]);
  assert.equal(m.round(2430000, HP), 2400000);
  assert.equal(numberOf(en(correctOf(ab)[0].text)), 2430000 - m.round(2430000, HP));
  assert.match(en(correctOf(ab)[0].text), /short/);
  assert.equal(numberOf(en(ab.options[2].text)), m.bounds(2430000, HP).high - 2430000, 'left over if she had rounded up');
});

test('numeric questions', () => {
  const pn = Q('p-next');
  assert.equal(pn.type, 'numeric');
  assert.equal(pn.answer, m.neighbors(999999).after);
  assert.equal(pn.answer, 1000000);
  assert.equal(pn.tolerance, 0);
  same(pn.commonErrors.map((e) => e.value).sort((a, b) => a - b), [100000, 999998, 10000000]);
  assert.ok(pn.commonErrors.some((e) => e.value === m.neighbors(999999).before));
  const at = Q('a-tv');
  assert.equal(at.type, 'numeric');
  assert.match(en(at.prompt), /7 680 000/);
  assert.equal(at.answer, m.round(7680000, HP));
  assert.equal(at.answer, 7700000);
  assert.equal(at.tolerance, 0);
  same(at.commonErrors.map((e) => e.value).sort((a, b) => a - b), [7600000, 7680000, 8000000]);
  assert.equal(m.round(7680000, 'ten-thousands'), 7680000, 'ten thousands keeps the price: the "same price" slip');
  for (const q of [pn, at]) {
    for (const e of q.commonErrors) {
      assert.notEqual(e.value, q.answer, q.id);
      assert.ok(e.feedback && e.feedback.vi && e.feedback.en, q.id + ' error feedback');
    }
    assert.ok(q.wrongFeedback && q.wrongFeedback.vi && q.wrongFeedback.en);
    assert.ok(q.explain && q.explain.vi && q.explain.en);
  }
});

test('p-order: items are the numbers in increasing order', () => {
  const q = Q('p-order');
  assert.equal(q.type, 'order');
  const vals = q.items.map((i) => numberOf(en(i.text)));
  same(vals, [9980, 76050, 76500, 765000]);
  same(vals, vals.slice().sort((a, b) => a - b));
  for (let i = 1; i < vals.length; i++) assert.equal(m.compare(vals[i - 1], vals[i]), -1);
  assert.ok(q.wrongFeedback && q.wrongFeedback.vi && q.wrongFeedback.en);
});

test('p-classify: every item sits in the bucket its rounding gives', () => {
  const q = Q('p-classify');
  assert.equal(q.type, 'classify');
  assert.equal(q.buckets.length, 2);
  const target = {};
  for (const b of q.buckets) target[b.id] = numberOf(en(b.label));
  same(Object.values(target).sort((a, b) => a - b), [4100000, 4200000]);
  assert.equal(q.items.length, 6);
  for (const it of q.items) {
    const x = numberOf(en(it.text));
    assert.equal(target[it.bucket], m.round(x, HP), String(x));
    assert.ok(it.feedback && it.feedback.vi && it.feedback.en, String(x));
  }
  for (const id of Object.keys(target)) assert.equal(q.items.filter((i) => i.bucket === id).length, 3, id + ' has three items');
  assert.ok(q.items.some((i) => numberOf(en(i.text)) === 4150000), 'includes a number exactly in the middle');
});

test('lesson structure: prerequisite link, a connect question, explore tasks', () => {
  assert.ok(Array.isArray(S.summary.links) && S.summary.links.length >= 1);
  assert.ok(S.summary.links.some((l) => l.lesson === 'm4-big-numbers'));
  for (const l of S.summary.links) assert.ok(l.note && l.note.vi && l.note.en);
  const all = S.practice.questions.concat(S.apply.questions);
  assert.ok(all.filter((q) => q.kind === 'connect').length >= 1);
  assert.equal(S.apply.questions.filter((q) => q.kind === 'connect').length, 1);
  assert.ok(S.apply.mission && S.apply.mission.vi && S.apply.mission.en);
  assert.ok(S.review.cards.length >= 8);
  assert.equal(new Set(S.review.cards.map((c) => c.id)).size, S.review.cards.length);
  assert.equal(new Set(questionList.map((q) => q.id)).size, questionList.length, 'question ids unique');
  const kinds = new Set(S.practice.questions.map((q) => q.kind));
  for (const k of ['explain', 'find-error', 'what-if', 'compute']) assert.ok(kinds.has(k), k);
});

test('explore tasks are all completed by the widget', () => {
  const src = fs.readFileSync(path.join(ROOT, 'lessons/m4-compare-round/widgets.js'), 'utf8');
  const done = new Set([...src.matchAll(/ctx\.done\('([^']+)'\)/g)].map((x) => x[1]));
  assert.equal(S.explore.widget, 'm4-compare-round/round-line');
  assert.ok(KL.widgets[S.explore.widget]);
  const ids = S.explore.tasks.map((t) => t.id);
  same(ids.slice().sort(), ['carry-2960', 'compare-9999', 'make-equal', 'middle', 'round-3452']);
  for (const id of ids) assert.ok(done.has(id), id + ' is reported by ctx.done');
  for (const id of done) assert.ok(ids.includes(id), id + ' is a lesson task');
  for (const t of S.explore.tasks) assert.ok(t.text && t.text.vi && t.text.en);
});

test('widget model constants: presets and pairs are usable', () => {
  for (const v of m.PRESETS) assert.ok(v >= 0 && v <= MAX);
  assert.ok(m.PRESETS.includes(3452000) && m.PRESETS.includes(2960000) && m.PRESETS.includes(7250000));
  same(m.PAIRS[0], [9999, 10000]);
  for (const [a, b] of m.PAIRS) assert.notEqual(a, b);
  for (const id of m.ROUND_PLACES) assert.ok(m.place(id).pow >= 1);
  assert.equal(m.place('hundred-millions').pow, 8);
  assert.equal(m.place(4).id, 'ten-thousands');
});

/* ---------------- the real widget code on a small fake DOM ---------------- */
function fakeDom() {
  class Txt { constructor(t) { this.nodeType = 3; this.textContent = String(t); } }
  class El {
    constructor(tag) { this.nodeType = 1; this.tagName = tag.toUpperCase(); this.className = ''; this.attrs = {}; this.style = {}; this.children = []; this.listeners = {}; this._text = ''; this._html = ''; }
    setAttribute(k, v) { this.attrs[k] = String(v); }
    getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
    removeAttribute(k) { delete this.attrs[k]; }
    appendChild(c) { if (c && c.nodeType === 11) { c.children.forEach((x) => this.children.push(x)); c.children = []; } else if (c) this.children.push(c); return c; }
    removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); return c; }
    get firstChild() { return this.children[0] || null; }
    querySelector() { return null; }
    querySelectorAll() { return []; }
    addEventListener(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); }
    fire(ev, target) { (this.listeners[ev] || []).forEach((fn) => fn({ target: target || this })); }
    set innerHTML(v) { this._html = String(v); this.children = []; }
    get innerHTML() { return this._html; }
    set textContent(v) { this._text = String(v); this.children = []; }
    get textContent() { return this._text + this.children.map((c) => c.textContent).join(''); }
  }
  return { head: new El('head'), body: new El('body'), documentElement: new El('html'), createElement: (t) => new El(t), createElementNS: (_, t) => new El(t),
    createTextNode: (s) => new Txt(s), createDocumentFragment: () => ({ nodeType: 11, children: [], appendChild(c) { this.children.push(c); return c; } }), getElementById: () => null, querySelector: () => null };
}
function nodesOf(root, pred) {
  const out = [];
  (function walk(n) { if (!n || typeof n !== 'object') return; if (n.nodeType === 1 && pred(n)) out.push(n); (n.children || []).forEach(walk); })(root);
  return out;
}
function mountWidget(id) {   // -> { host, done, by(attr, value), drawing() } with the real js/i18n.js, js/svg.js, js/components.js
  const env = load({ lessons: [id] }), doc = fakeDom();
  env.ctx.document = doc; env.ctx.window = env.ctx;
  ['js/i18n.js', 'js/svg.js', 'js/components.js'].forEach(env.run);
  const host = doc.createElement('div'), done = [];
  env.KL.widgets[env.KL.lessons[id].steps.explore.widget](host, { done: (t) => done.push(t) });
  return { host, done,
    by: (attr, value) => { const n = nodesOf(host, (x) => x.attrs[attr] === value); assert.equal(n.length, 1, attr + '=' + value); return n[0]; },
    drawing: () => { const s = nodesOf(host, (x) => x.tagName === 'SVG')[0]; return '<svg viewBox="' + s.attrs.viewBox + '">' + nodesOf(s, (x) => x._html).map((x) => x._html).join('') + '</svg>'; } };
}

test('widget: opening Compare finishes nothing; real clicks finish all five tasks; every state fits (rule 91)', () => {
  const w = mountWidget('m4-compare-round'), states = [];
  const snap = (name) => states.push([name, w.drawing()]);
  const cells = (svg) => [rowNumber(svg, 'a'), rowNumber(svg, 'b')];
  snap('round start');
  w.by('data-role', 'round').fire('click'); snap('round 3 452 000');
  same(w.done, ['round-3452']);
  w.by('data-step', '-1000').fire('click'); w.by('data-step', '-1000').fire('click'); snap('middle');
  w.by('data-role', 'round').fire('click'); snap('middle rounded');
  same(w.done, ['round-3452', 'middle']);
  w.by('data-value', '2960000').fire('click'); w.by('data-role', 'round').fire('click'); snap('carry');
  assert.match(w.drawing(), /class="won"[^>]*x="266"/, 'the winning mark is the upper one');
  w.by('data-value', '3420000').fire('click'); w.by('data-role', 'round').fire('click'); snap('down');
  for (const place of m.ROUND_PLACES) for (const v of m.PRESETS) {
    w.by('data-value', place).fire('click'); w.by('data-value', String(v)).fire('click'); w.by('data-role', 'round').fire('click'); snap(place + ' ' + v);
  }
  same(w.done, ['round-3452', 'middle', 'carry-2960']);
  w.by('data-value', 'compare').fire('click'); snap('compare start');
  same(cells(w.drawing()), [352000, 325000], 'the pair shown first is not the pair of the task');
  same(w.done, ['round-3452', 'middle', 'carry-2960'], 'opening Compare completes no task');
  w.by('data-value', '0').fire('click'); snap('compare 9 999');
  same(cells(w.drawing()), [9999, 10000]);
  assert.equal(w.done.at(-1), 'compare-9999');
  w.by('data-value', '1').fire('click');
  const board = nodesOf(w.host, (x) => x.tagName === 'G')[0], tap = (row, pow) => board.fire('click', { getAttribute: (k) => ({ 'data-row': row, 'data-pow': String(pow) })[k] });
  for (let i = 0; i < 3; i++) tap('b', 4);
  for (let i = 0; i < 7; i++) tap('b', 3);
  snap('equal');
  same(cells(w.drawing()), [352000, 352000]);
  same(w.done, ['round-3452', 'middle', 'carry-2960', 'compare-9999', 'make-equal']);
  states.forEach(([name, svg]) => same(layoutErrors(svg, 'widget ' + name), []));
});

test('question facts of lot NC-NEON-38: hidden digits, who can always win, the money Mum brings', () => {
  for (let d = 0; d <= 9; d++) for (let e = 0; e <= 9; e++) assert.equal(m.compare(Number(d + '8765'), Number('1' + e + '2345')), -1, 'whatever the hidden digits are');
  const pb = Q('p-biggest');
  assert.match(en(correctOf(pb)[0].text), /next number after Lan/);
  assert.equal(m.compare(999999999, 999999999), 0);
  same(pb.options.slice(1).map((o) => numberOf(en(o.text))), [999999999, 1000000000]);
  const middle = fig('blocks.9.items.1')[0].svg;
  same([...middle.matchAll(/class="nb-box" data-value="(\d+)"/g)].map((x) => +x[1]), [700000, 699999, 700001]);
  const before = JSON.stringify([S.hook, S.explore, S.why, S.summary]);
  assert.ok(!/(?<!\d )999 999(?! ?\d)|(?<!\d |\d)1 000 000(?! ?\d)/.test(before), 'p-next: neither 999 999 nor 1 000 000 is shown before the questions');
  const board = Q('a-connect').figure.svg, frames = [...board.matchAll(/<rect class="board"([^>]*)>/g)].map((x) => x[1].replace(/ y="\d+"/, ''));
  assert.equal(frames.length, 2);
  assert.equal(frames[0], frames[1], 'the two boards have the same size and colours');
  const rule = fig('blocks.3.items.2')[0].svg, fr = rule.match(/class="digit-frame" x="([\d.]+)"[^>]*? width="(\d+)"/), four = rule.match(/<text x="([\d.]+)"[^>]*>4</);
  assert.ok(Math.abs(+fr[1] + fr[2] / 2 - four[1]) < 0.11 && +fr[2] <= 32, 'the frame holds the 4 only');
});

/* ---------------- Rule 91: layout of EVERY figure and of the main widget states ----------------
 * Width <= 400; font >= 21 VI / plain, >= 18 EN; text width = 0.55 x size x characters; 2 px from all four canvas edges; inside a
 * frame: width <= frame - 16, 6 px from its sides, 2 px from top and bottom; no two labels on top of each other in VI, EN or VI+EN
 * mode; <g transform="translate|scale"> is added up; EN line >= 1.1 x size below the VI line; a "vi" text always has its "en" partner
 * and text that is the same in both languages carries no class (css/app.css would hide it in EN mode); no label over a drawn stroke
 * or the edge of a shape (unless a filled shape painted later sits behind it); no arrow over a frame line. */
const VN_LETTER = /[ăâđêôơưáàảãạắằẳẵặấầẩẫậéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ]/i;
const attrOf = (tag, k) => { const x = tag.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return x ? x[1] : null; };
const numAttr = (tag, k, d) => { const v = parseFloat(attrOf(tag, k)); return Number.isNaN(v) ? d : v; };
function stretch(a, b) {
  const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2));
  return Array.from({ length: n + 1 }, (_, i) => [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]);
}
function arcPoints(p, rx, ry, large, sweep, e) {   // axis-aligned SVG arc, centre form
  const dx = (p[0] - e[0]) / 2, dy = (p[1] - e[1]) / 2;
  const lam = (dx * dx) / (rx * rx) + (dy * dy) / (ry * ry);
  if (lam > 1) { rx *= Math.sqrt(lam); ry *= Math.sqrt(lam); }
  const den = rx * rx * dy * dy + ry * ry * dx * dx;
  const k = (large === sweep ? -1 : 1) * Math.sqrt(Math.max(0, (rx * rx * ry * ry - den) / den));
  const cx = k * rx * dy / ry, cy = -k * ry * dx / rx, mx = (p[0] + e[0]) / 2, my = (p[1] + e[1]) / 2;
  const a0 = Math.atan2((dy - cy) / ry, (dx - cx) / rx);
  let da = Math.atan2((-dy - cy) / ry, (-dx - cx) / rx) - a0;
  if (sweep && da < 0) da += 2 * Math.PI;
  if (!sweep && da > 0) da -= 2 * Math.PI;
  return Array.from({ length: 41 }, (_, i) => [mx + cx + rx * Math.cos(a0 + da * i / 40), my + cy + ry * Math.sin(a0 + da * i / 40)]);
}
function pathPoints(d) {
  const out = [];
  let at = [0, 0], start = at;
  for (const c of d.matchAll(/([a-zA-Z])([^a-zA-Z]*)/g)) {
    const C = c[1].toUpperCase(), rel = c[1] !== C, v = (c[2].match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number);
    const abs = (x, y) => (rel ? [at[0] + x, at[1] + y] : [x, y]);
    const go = (p) => { out.push(...stretch(at, p)); at = p; };
    if (C === 'Z') { go(start); continue; }
    const size = { M: 2, L: 2, H: 1, V: 1, Q: 4, C: 6, A: 7 }[C];
    if (!size || v.length % size) throw new Error('path command ' + c[0] + ' is not measured');
    for (let i = 0; i < v.length; i += size) {
      const w = v.slice(i, i + size);
      if (C === 'M' && i === 0) { at = abs(w[0], w[1]); start = at; }
      else if (C === 'M' || C === 'L') go(abs(w[0], w[1]));
      else if (C === 'H') go([rel ? at[0] + w[0] : w[0], at[1]]);
      else if (C === 'V') go([at[0], rel ? at[1] + w[0] : w[0]]);
      else if (C === 'A') { const e = abs(w[5], w[6]); out.push(...arcPoints(at, w[0], w[1], w[3], w[4], e)); at = e; }
      else {
        const p = [at]; for (let j = 0; j < w.length; j += 2) p.push(abs(w[j], w[j + 1]));
        for (let s = 0; s <= 24; s++) {
          let q = p; const t = s / 24;
          while (q.length > 1) q = q.slice(1).map((b, j) => [q[j][0] + (b[0] - q[j][0]) * t, q[j][1] + (b[1] - q[j][1]) * t]);
          out.push(q[0]);
        }
        at = p[p.length - 1];
      }
    }
  }
  return out;
}
function outlineOf(kind, tag) {
  if (kind === 'line') return stretch([numAttr(tag, 'x1', 0), numAttr(tag, 'y1', 0)], [numAttr(tag, 'x2', 0), numAttr(tag, 'y2', 0)]);
  if (kind === 'path') return pathPoints(attrOf(tag, 'd'));
  if (kind === 'circle' || kind === 'ellipse') {
    const rx = numAttr(tag, kind === 'circle' ? 'r' : 'rx', 0), ry = numAttr(tag, kind === 'circle' ? 'r' : 'ry', 0);
    return Array.from({ length: 72 }, (_, i) => [numAttr(tag, 'cx', 0) + rx * Math.cos(i * Math.PI / 36), numAttr(tag, 'cy', 0) + ry * Math.sin(i * Math.PI / 36)]);
  }
  let p;
  if (kind === 'rect') { const x = numAttr(tag, 'x', 0), y = numAttr(tag, 'y', 0), w = numAttr(tag, 'width', 0), h = numAttr(tag, 'height', 0); p = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]; }
  else p = attrOf(tag, 'points').trim().split(/\s+/).map((s) => s.split(',').map(Number));
  return p.flatMap((a, i) => stretch(a, p[(i + 1) % p.length]));
}
const ARROW = /^M\S+ L\S+ M\S+ L\S+ L\S+$/;   // KL.svg.arrow and the "to-mark" arrow: shaft, then the open head
/** SAME: words allowed without a class because they read the same in both languages (names, units, letters). */
const SAME = /\b(Nam|Lan|kg|m)\b/g;
function layoutErrors(svg, where) {
  const errs = [], err = (m) => errs.push(where + ': ' + m);
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  if (!vb) return [where + ': missing viewBox'];
  const W = +vb[1], H = +vb[2];
  if (W > 400) err('viewBox width ' + W + ' > 400');
  if (/&amp;amp;|NaN|undefined/.test(svg)) err('&amp;amp;, NaN or undefined');
  const shift = (top, tag) => {
    const r = { k: top.k, x: top.x, y: top.y, bi: top.bi };
    for (const t of (attrOf(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
      const v = t[2].trim().split(/[\s,]+/).map(Number);
      if (t[1] === 'translate') { r.x += r.k * v[0]; r.y += r.k * (v[1] || 0); }
      else if (t[1] === 'scale' && v.length === 1 && v[0] > 0) r.k *= v[0];
      else err('transform ' + t[0] + ' is not measured');
    }
    return r;
  };
  const shapes = [], texts = [], stack = [{ k: 1, x: 0, y: 0, bi: 0 }];
  let biId = 0, order = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<(rect|line|circle|ellipse|polygon|path)\b([^>]*)\/>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const top = stack[stack.length - 1];
    order++;
    if (tok[0] === '</g>') { if (stack.length > 1) stack.pop(); else err('extra </g>'); }
    else if (tok[1] !== undefined) {
      const s = shift(top, tok[1]);
      if ((attrOf(tok[1], 'class') || '').split(' ').includes('bi-svg')) s.bi = ++biId;
      stack.push(s);
    } else if (tok[2]) {
      const t = shift(top, tok[3]), p = outlineOf(tok[2], tok[3]).map(([x, y]) => [t.x + t.k * x, t.y + t.k * y]);
      const xs = p.map((v) => v[0]), ys = p.map((v) => v[1]), fill = attrOf(tok[3], 'fill');
      shapes.push({ order, kind: tok[2], p, l: Math.min(...xs), r: Math.max(...xs), t: Math.min(...ys), b: Math.max(...ys),
        solid: ['rect', 'circle'].includes(tok[2]) && fill && fill !== 'none', arrow: tok[2] === 'path' && ARROW.test(attrOf(tok[3], 'd')) });
    } else {
      const a = tok[4], t = shift(top, a);
      const txt = tok[5].replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
      if (!txt) continue;
      const cls = (attrOf(a, 'class') || '').split(' '), size = t.k * numAttr(a, 'font-size', 0), w = txt.length * 0.55 * size;
      const x = t.x + t.k * numAttr(a, 'x', 0), y = t.y + t.k * numAttr(a, 'y', 0), anchor = attrOf(a, 'text-anchor') || 'start';
      const l = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
      texts.push({ txt, x, y, size, w, l, r: l + w, t: y - 0.76 * size, b: y + 0.2 * size, vi: cls.includes('vi'), en: cls.includes('en'), bi: t.bi });
    }
  }
  if (stack.length !== 1) err('missing </g>');
  for (let id = 1; id <= biId; id++) {
    const mine = texts.filter((t) => t.bi === id), v = mine.find((t) => t.vi), e = mine.find((t) => t.en);
    if (!v || !e) { err('bi-svg group without both languages'); continue; }
    if (v.txt === e.txt) err('same text twice "' + v.txt + '"');
    if (e.y - v.y < 1.1 * v.size - 1e-6) err('VI-EN gap ' + (e.y - v.y).toFixed(1) + ' "' + e.txt + '"');
  }
  const frames = shapes.filter((r) => r.kind === 'rect' && r.r - r.l > 40 && r.b - r.t > 25 && r.r - r.l < W - 1);
  texts.forEach((t) => {
    const name = '"' + t.txt + '" ';
    if (t.size < (t.en ? 18 : 21) - 1e-6) err(name + 'font-size ' + t.size);
    if ((t.vi || t.en) && !t.bi) err(name + 'vi/en class outside bi-svg');
    if (!t.vi && !t.en && (VN_LETTER.test(t.txt) || /[a-z]{2}/i.test(t.txt.replace(SAME, '')) || /[\d)](?: : ?|:)\d/.test(t.txt))) err(name + 'no vi/en class');
    if (t.en && (VN_LETTER.test(t.txt) || /[\d)](?: : ?|:)\d/.test(t.txt))) err(name + 'Vietnamese letters or ":" division in EN');
    if (t.l < 2) err(name + 'left overflow');
    if (t.r > W - 2) err(name + 'right overflow');
    if (t.t < 2) err(name + 'top overflow');
    if (t.b > H - 2) err(name + 'bottom overflow');
    const f = frames.filter((r) => t.x >= r.l && t.x <= r.r && t.y >= r.t && t.y <= r.b).sort((a, b) => (a.r - a.l) * (a.b - a.t) - (b.r - b.l) * (b.b - b.t))[0];
    if (f) {
      if (t.w > f.r - f.l - 16 + 1e-6 || t.l < f.l + 6 || t.r > f.r - 6) err(name + 'frame overflow, ' + t.w.toFixed(1) + ' in ' + (f.r - f.l).toFixed(1));
      if (t.t < f.t + 2 || t.b > f.b - 2) err(name + 'frame top/bottom');
    }
    const back = Math.max(0, ...shapes.filter((s) => s.solid && s.l <= t.l && s.r >= t.r && s.t <= t.t && s.b >= t.b).map((s) => s.order));
    const hit = shapes.find((s) => s.order > back && s.p.some(([x, y]) => x > t.l + 1 && x < t.r - 1 && y > t.t + 1 && y < t.b - 1));
    if (hit) err(name + 'over a drawn ' + hit.kind);
  });
  shapes.filter((s) => s.arrow).forEach((a) => frames.forEach((f) => {
    if (f.p.some(([x, y]) => a.p.some(([u, v]) => Math.abs(x - u) < 2 && Math.abs(y - v) < 2))) err('arrow over a frame line');
  }));
  const modes = { vi: (t) => !t.en, en: (t) => !t.vi, both: () => true };
  for (const m of Object.keys(modes)) {
    const on = texts.filter(modes[m]);
    on.forEach((a, i) => on.slice(i + 1).forEach((b) => {
      if (a.r > b.l + 1 && b.r > a.l + 1 && a.b > b.t + 1 && b.b > a.t + 1) err('label overlap (' + m + ') "' + a.txt + '" x "' + b.txt + '"');
    }));
  }
  return errs;
}
function allLessonSvgs(root) {
  const out = [];
  (function walk(o, p) {
    if (!o || typeof o !== 'object') return;
    for (const k of Object.keys(o)) if (typeof o[k] === 'string' && o[k].startsWith('<svg')) out.push([p + '.' + k, o[k]]); else walk(o[k], p + '.' + k);
  })(root, 'steps');
  return out;
}

test('Rule 91 checker: good samples pass, one bad sample per kind of defect is caught', () => {
  const svg = (inner, w) => '<svg viewBox="0 0 ' + (w || 400) + ' 120">' + inner + '</svg>';
  const text = (x, y, s, anchor) => '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="21">' + s + '</text>';
  const pair = (enSize, enY, vi, en) => '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="21">' + (vi || 'Nước') + '</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">' + (en || 'Water') + '</text></g>';
  const box = (x, y, w, h, fill) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + (fill || 'none') + '" stroke="#000"/>';
  const good = [svg(box(100, 12, 200, 90) + '<g transform="translate(100 10)">' + pair(18, 65) + '</g>'),
    svg('<line x1="20" y1="50" x2="380" y2="50"/><circle cx="200" cy="50" r="20" fill="#fff"/>' + text(200, 57, '?')),
    svg(box(20, 20, 100, 60) + '<path d="M130,50 L160,50 M148,43 L160,50 L148,57"/>' + box(170, 20, 100, 60)), svg(text(200, 56, '27 kg'))];
  good.forEach((s, i) => assert.deepEqual(layoutErrors(s, 'good' + i), []));
  const bad = [
    [svg(text(15, 56, '1234')), /left overflow/], [svg(text(385, 56, '1234')), /right overflow/],
    [svg(text(200, 14, '1234')), /top overflow/], [svg(text(200, 117, '1234')), /bottom overflow/],
    [svg('<g transform="translate(180 0)"><g transform="translate(190,0)">' + text(5, 56, '1234', 'start') + '</g></g>'), /right overflow/],
    [svg('<g transform="translate(0,-40)">' + text(200, 56, '1234') + '</g>'), /top overflow/],
    [svg('<g transform="scale(0.8)">' + text(200, 56, '1234') + '</g>'), /font-size/], [svg('<g transform="rotate(20)">' + text(200, 56, '1234') + '</g>'), /not measured/],
    [svg(pair(16, 65)), /font-size 16/], [svg('<text x="200" y="56" text-anchor="middle" font-size="20">12</text>'), /font-size 20/],
    [svg(pair(18, 60)), /VI-EN gap/], [svg(pair(18, 65, '13', '13')), /same text twice/],
    [svg('<g class="bi-svg"><text class="vi" x="200" y="56" text-anchor="middle" font-size="21">10</text></g>'), /without both languages/],
    [svg('<text class="vi" x="200" y="56" text-anchor="middle" font-size="21">10</text>'), /outside bi-svg/],
    [svg(text(200, 56, 'Mưa')), /no vi\/en class/], [svg(text(200, 56, '(3 + 5) : 2 = 4')), /no vi\/en class/], [svg(pair(18, 65, '12 : 2', '12 : 2 L')), /division in EN/],
    [svg(box(20, 20, 60, 60) + text(50, 56, '1234')), /frame overflow/], [svg(box(20, 20, 100, 60) + text(70, 78, '1234')), /frame top\/bottom/],
    [svg(box(20, 20, 100, 60) + text(120, 56, '1234')), /over a drawn rect/], [svg(text(200, 56, '1234') + '<line x1="180" y1="20" x2="220" y2="90"/>'), /over a drawn line/],
    [svg('<path d="M150 50 q50 -10 100 0"/>' + text(200, 56, '1234')), /over a drawn path/], [svg('<circle cx="180" cy="50" r="20" fill="#fff"/>' + text(200, 56, '1234')), /over a drawn circle/],
    [svg(box(20, 20, 100, 60) + '<path d="M110,50 L140,50 M128,43 L140,50 L128,57"/>'), /arrow over a frame/],
    [svg(text(200, 56, '1234') + text(220, 62, '5678')), /overlap \(vi\)/], [svg(pair(18, 65) + text(100, 72, '1234')), /overlap \(en\)/],
    [svg(pair(18, 65) + '<g class="bi-svg"><text class="vi" x="100" y="68" text-anchor="middle" font-size="21">Đất</text><text class="en" x="100" y="100" text-anchor="middle" font-size="18">Soil</text></g>'), /overlap \(both\)/],
    [svg(text(200, 56, '1234'), 480), /width 480/]
  ];
  bad.forEach(([s, re], i) => assert.ok(layoutErrors(s, 'bad' + i).some((e) => re.test(e)), 'bad sample ' + i + ' ' + re + ' got ' + layoutErrors(s, 'x')));
});

test('Rule 91: every figure of the lesson fits, no overlap, no label or arrow over a line', () => {
  const all = allLessonSvgs(S);
  assert.ok(all.length >= 25, 'figures ' + all.length);
  all.forEach(([p, svg]) => same(layoutErrors(svg, p), []));
});
