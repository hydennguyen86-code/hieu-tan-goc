/* c6-oxygen-air (KHTN 6 Bai 11): pure model, figures counted and measured from their SVG, answers recomputed from the science,
 * fire-safety note, bilingual strings, and the air-lab widget run in a tiny fake DOM. Vietnamese wording is only checked where noted. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { load, ROOT } = require('./helpers');

const { KL, ctx } = load({ lessons: ['c6-oxygen-air'] });
const WIDGET = 'c6-oxygen-air/air-lab';
const m = KL.widgets[WIDGET].model;
const lesson = KL.lessons['c6-oxygen-air'];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const chains = blocks.filter((b) => b.type === 'chain');
const checkOf = (id) => blocks.find((b) => b.type === 'check' && b.question.id === id).question;
const practiceOf = (id) => steps.practice.questions.find((q) => q.id === id);
const applyOf = (id) => steps.apply.questions.find((q) => q.id === id);
const cardOf = (id) => steps.review.cards.find((c) => c.id === id);
/* arrays and objects from the vm context are from another realm: compare as plain JSON */
const plain = (x) => JSON.parse(JSON.stringify(x));
const same = (a, b, msg) => assert.deepStrictEqual(plain(a), plain(b), msg);
const close = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, (msg || '') + ' expected ' + b + ' +/- ' + tol + ', got ' + a);
const svgOf = (x) => { assert.equal(typeof x?.svg, 'string', 'has an svg'); return x.svg; };

/* ---- counting things in an SVG string ---- */
const count = (svg, cls) => (svg.match(new RegExp('class="' + cls + '"', 'g')) || []).length;
const cells = (svg, g) => count(svg, 'cell ' + g);
const flames = (s) => count(s, 'flame');
const smokes = (s) => count(s, 'smoke');
const marks = (s) => count(s, 'mark');

/* figures by place in the lesson */
const [jarStart, jarRising, jarOut, jarTop] = chains[0].items.map(svgOf);   // candle under a glass: 4 pictures
const [picPie, picGrid, picOther] = chains[1].items.map(svgOf);             // what air is made of
const [picInvisible, picFish, picBurning, picBreathing] = chains[2].items.map(svgOf);
const picHook = svgOf(steps.hook.figure);
const gridFigures = { 'why grid': picGrid, 'summary key point 1': svgOf(steps.summary.keyPoints[0]) };
const pieFigures = { 'why pie': picPie, 'summary map': svgOf(steps.summary.figure), 'review card': svgOf(cardOf('composition').figure) };

/* ---- geometry read back from the drawings ---- */
const num = (s) => parseFloat(s);
/* one pie slice per <path class="slice">: centre, start angle and span, clockwise from 12 o'clock, in degrees */
function slicesOf(svg) {
  const re = /<path class="slice (\w+)" data-percent="(\d+)" d="M([-\d.]+),([-\d.]+) L([-\d.]+),([-\d.]+) A([-\d.]+),([-\d.]+) 0 ([01]) 1 ([-\d.]+),([-\d.]+) Z"/g;
  const ang = (cx, cy, x, y) => ((Math.atan2(x - cx, -(y - cy)) * 180 / Math.PI) + 360) % 360;
  return [...svg.matchAll(re)].map((x) => {
    const [id, pct, cx, cy, ax, ay, r1, r2, large, bx, by] = [x[1], num(x[2]), num(x[3]), num(x[4]), num(x[5]), num(x[6]), num(x[7]), num(x[8]), num(x[9]), num(x[10]), num(x[11])];
    const a0 = ang(cx, cy, ax, ay), a1 = ang(cx, cy, bx, by);
    return { id, pct, cx, cy, r: r1, r2, large, a0, a1, span: ((a1 - a0) % 360 + 360) % 360, ax, ay, bx, by, d0: Math.hypot(ax - cx, ay - cy), d1: Math.hypot(bx - cx, by - cy) };
  });
}
/* the glass (inner height), the risen water and the marks of one jar drawing */
function jarOf(svg) {
  const w = svg.match(/<rect class="jar-water" data-rise="([\d.]+)" x="([-\d.]+)" y="([-\d.]+)" width="([\d.]+)" height="([\d.]+)"/);
  assert.ok(w, 'jar-water rect');
  const rise = num(w[1]), x = num(w[2]), y = num(w[3]), h = num(w[5]);
  const glass = [...svg.matchAll(/<path d="M([-\d.]+),([-\d.]+) L([-\d.]+),([-\d.]+) Q([-\d.]+),([-\d.]+) /g)].find((g) => num(g[1]) === x);
  assert.ok(glass, 'glass outline above the water');
  const top = num(glass[6]);                    // the Q control point of the rounded top sits on the top line
  const surface = y + h;                        // the basin water level: the bottom of the risen water
  const ms = [...svg.matchAll(/<path class="mark" d="M([-\d.]+),([-\d.]+) L([-\d.]+),([-\d.]+)"/g)].map((q) => num(q[2]));
  return { rise, waterTop: y, waterH: h, surface, top, inner: surface - top, marks: ms };
}

/* ================= 0. the lesson as a whole ================= */
test('the lesson validates, steps are in order and the lab ids match', () => {
  same([...KL.validate.lesson(lesson)], []);
  same(Object.keys(steps), ['hook', 'explore', 'why', 'summary', 'practice', 'apply', 'review']);
  assert.equal(Object.keys(steps).indexOf('why'), 2, 'step 3 is the explanation');
  assert.equal(steps.explore.widget, WIDGET);
  same(chains.map((c) => c.items.length), [4, 3, 4, 5]);
  assert.equal(steps.review.cards.length, 9);
});

/* ================= 1. the pure model ================= */
test('air composition: nitrogen 78, oxygen 21, other 1; adds up to 100; nitrogen is the biggest', () => {
  const c = m.airComposition();
  same(c.map((x) => [x.id, x.percent]), [['nitrogen', 78], ['oxygen', 21], ['other', 1]]);
  assert.equal(c.reduce((s, x) => s + x.percent, 0), 100);
  assert.equal(c.slice().sort((a, b) => b.percent - a.percent)[0].id, 'nitrogen');
  c.forEach((x) => { assert.ok(x.vi && x.en); assert.ok(x.percent > 0); });
  // a fresh copy each time: scribbling on it does not change the air
  c[0].percent = 5;
  assert.equal(m.airComposition()[0].percent, 78);
  assert.equal(m.COMPOSITION.reduce((s, x) => s + x.percent, 0), 100);
  // the other gases are named in both languages (carbon dioxide, water vapour)
  assert.match(m.COMPOSITION[2].en, /carbon dioxide/); assert.match(m.COMPOSITION[2].en, /water vapour/);
  assert.match(m.COMPOSITION[2].vi, /carbon dioxide/); assert.match(m.COMPOSITION[2].vi, /hơi nước/);
});

test('constants: oxygen is 1/5 of the glass, glass sizes 250 / 500 / 1000 ml, 0.06 s per ml', () => {
  assert.equal(m.RISE, 1 / 5);
  same(m.SIZES, [250, 500, 1000]);
  assert.equal(m.BURN_K, 0.06);
  same(m.GASES, ['nitrogen', 'oxygen', 'other']);
});

test('burnSeconds is proportional to the volume: 250 -> 15 s, 500 -> 30 s, 1000 -> 60 s', () => {
  assert.equal(m.burnSeconds(250), 15);
  assert.equal(m.burnSeconds(500), 30);
  assert.equal(m.burnSeconds(1000), 60);
  assert.equal(m.burnSeconds(0), 0);
  assert.equal(m.burnSeconds(-100), 0, 'no negative time');
  assert.equal(m.burnSeconds(1000), 2 * m.burnSeconds(500), 'twice the glass, twice the time (p-bigcup)');
  assert.equal(m.burnSeconds(500), 2 * m.burnSeconds(250));
  for (let v = 100; v <= 2000; v += 100) assert.equal(m.burnSeconds(v), Math.round(v * 6 / 100), 'volume ' + v);
  // strictly longer for each bigger glass in the lab
  assert.ok(m.burnSeconds(250) < m.burnSeconds(500) && m.burnSeconds(500) < m.burnSeconds(1000));
});

test('oxygenMl is 21% of the glass; riseMl is 1/5 of it', () => {
  assert.equal(m.oxygenMl(500), 105);
  assert.equal(m.oxygenMl(1000), 210);
  assert.equal(m.oxygenMl(100), 21);
  assert.equal(m.oxygenMl(200), 42, 'same as p-litres (200 litres -> 42)');
  close(m.oxygenMl(250), 52.5, 0.5, '21% of 250 ml');
  assert.equal(m.riseMl(250), 50);
  assert.equal(m.riseMl(500), 100);
  assert.equal(m.riseMl(1000), 200);
  // 21% (oxygen) and 20% (what the experiment measures) are within 1% of the glass of each other
  m.SIZES.forEach((v) => { assert.ok(Math.abs(m.oxygenMl(v) - m.riseMl(v)) <= v / 100 + 0.5, 'size ' + v); assert.ok(m.oxygenMl(v) > m.riseMl(v)); });
  // the 1/5 share does not depend on the glass: the water always fills 1/5 of whatever glass
  m.SIZES.forEach((v) => close(m.riseMl(v) / v, 0.2, 1e-9));
});

test('candleState: lit until the burning time, rise goes 0 -> 1/5 evenly, time clamps', () => {
  const s0 = m.candleState(500, 0);
  assert.equal(s0.lit, true); assert.equal(s0.rise, 0); assert.equal(s0.t, 0); assert.equal(s0.burn, 30);
  const mid = m.candleState(500, 15);
  assert.equal(mid.lit, true); close(mid.rise, 0.1, 1e-9, 'half-way: 1/10');
  const almost = m.candleState(500, 29);
  assert.equal(almost.lit, true); assert.ok(almost.rise < 0.2);
  const out = m.candleState(500, 30);
  assert.equal(out.lit, false); close(out.rise, 0.2, 1e-9);
  const later = m.candleState(500, 100);
  assert.equal(later.lit, false); assert.equal(later.t, 30, 'time stops at the burning time'); close(later.rise, 0.2, 1e-9);
  assert.equal(m.candleState(500, -5).t, 0); assert.equal(m.candleState(500, -5).rise, 0);
  // the end state is the same 1/5 for every glass; the time differs
  m.SIZES.forEach((v) => { const e = m.candleState(v, 1e6); close(e.rise, 0.2, 1e-9); assert.equal(e.lit, false); assert.equal(e.burn, v * 6 / 100); });
  // the rise never goes down and never passes 1/5
  let prev = -1;
  for (let t = 0; t <= 40; t++) { const r = m.candleState(500, t).rise; assert.ok(r >= prev && r <= 0.2 + 1e-9, 't=' + t); prev = r; }
  // 250 ml: half-way is 7.5 s, the rise is 1/10 again
  close(m.candleState(250, 7.5).rise, 0.1, 1e-9);
});

test('gridCells: always 100 cells, in the order nitrogen, oxygen, other, then empty', () => {
  const air = m.gridCells();
  assert.equal(air.length, 100);
  same(air.slice(0, 78), Array(78).fill('nitrogen'));
  same(air.slice(78, 99), Array(21).fill('oxygen'));
  same(air.slice(99), ['other']);
  same(m.gridCells(m.airComposition()), air);
  // counts objects
  const part = m.gridCells({ nitrogen: 10, oxygen: 5 });
  assert.equal(part.length, 100);
  same(part.slice(0, 10), Array(10).fill('nitrogen')); same(part.slice(10, 15), Array(5).fill('oxygen')); same(part.slice(15), Array(85).fill('empty'));
  same(m.gridCells(m.emptyCounts()), Array(100).fill('empty'));
  same(m.gridCells({}), Array(100).fill('empty'));
  // too many: still exactly 100 and earlier gases keep their places
  const over = m.gridCells({ nitrogen: 90, oxygen: 50, other: 9 });
  assert.equal(over.length, 100);
  assert.equal(over.filter((x) => x === 'nitrogen').length, 90); assert.equal(over.filter((x) => x === 'oxygen').length, 10); assert.equal(over.filter((x) => x === 'other').length, 0);
  // sweep: any counts give 100 cells
  for (let n = 0; n <= 120; n += 17) for (let o = 0; o <= 120; o += 23) for (let x = 0; x <= 120; x += 31) assert.equal(m.gridCells({ nitrogen: n, oxygen: o, other: x }).length, 100, [n, o, x].join());
});

test('emptyCounts and total', () => {
  same(m.emptyCounts(), { nitrogen: 0, oxygen: 0, other: 0 });
  assert.equal(m.total(m.emptyCounts()), 0);
  assert.equal(m.total({ nitrogen: 78, oxygen: 21, other: 1 }), 100);
  assert.equal(m.total({ nitrogen: 5 }), 5, 'missing gases count as 0');
  const a = m.emptyCounts(), b = m.emptyCounts(); a.nitrogen = 9;
  assert.equal(b.nitrogen, 0, 'a fresh object each time');
});

test('addCells: never below 0, never more than 100 in all, does not change its input', () => {
  const e = m.emptyCounts();
  same(m.addCells(e, 'nitrogen', 10), { nitrogen: 10, oxygen: 0, other: 0 });
  same(e, { nitrogen: 0, oxygen: 0, other: 0 });
  same(m.addCells(e, 'oxygen', -5), { nitrogen: 0, oxygen: 0, other: 0 }, 'cannot go below zero');
  same(m.addCells({ nitrogen: 3, oxygen: 0, other: 0 }, 'nitrogen', -10), { nitrogen: 0, oxygen: 0, other: 0 });
  assert.equal(m.addCells({ nitrogen: 95 }, 'oxygen', 10).oxygen, 5, 'only the room left (5) is added');
  assert.equal(m.addCells({ nitrogen: 95 }, 'oxygen', 10).nitrogen, 95);
  same(m.addCells({ nitrogen: 78, oxygen: 21, other: 1 }, 'other', 1), { nitrogen: 78, oxygen: 21, other: 1 }, 'a full grid takes nothing more');
  assert.equal(m.addCells({ nitrogen: 78, oxygen: 21, other: 1 }, 'nitrogen', -10).nitrogen, 68, 'taking away from a full grid works');
  assert.equal(m.addCells({ nitrogen: 50, oxygen: 50 }, 'other', 10).other, 0);
  assert.equal(m.addCells({ nitrogen: 7 }, 'nitrogen', 1000).nitrogen, 100);
  assert.equal(m.addCells({ nitrogen: 7 }, 'nitrogen', -1000).nitrogen, 0);
  // random walk: 0 <= each, total <= 100, and grid always 100 cells
  let seed = 12345; const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  let c = m.emptyCounts();
  for (let i = 0; i < 3000; i++) {
    const g = m.GASES[Math.floor(rnd() * 3)], d = [-10, -1, 1, 10, 37, -50][Math.floor(rnd() * 6)];
    c = m.addCells(c, g, d);
    m.GASES.forEach((x) => assert.ok(c[x] >= 0 && Number.isInteger(c[x]), 'step ' + i + ' ' + x));
    assert.ok(m.total(c) <= 100, 'total at step ' + i);
    if (i % 50 === 0) assert.equal(m.gridCells(c).length, 100);
  }
});

test('checkGrid: ok only for exactly 78 / 21 / 1; diff says what is too many or too few', () => {
  const ok = m.checkGrid({ nitrogen: 78, oxygen: 21, other: 1 });
  assert.equal(ok.ok, true); assert.equal(ok.total, 100); same(ok.diff, { nitrogen: 0, oxygen: 0, other: 0 });
  const g4 = m.checkGrid({ nitrogen: 80, oxygen: 20, other: 0 });   // the grade 4 picture, 4/5 and 1/5
  assert.equal(g4.ok, false); assert.equal(g4.total, 100); same(g4.diff, { nitrogen: 2, oxygen: -1, other: -1 });
  const swap = m.checkGrid({ nitrogen: 77, oxygen: 22, other: 1 });
  assert.equal(swap.ok, false); same(swap.diff, { nitrogen: -1, oxygen: 1, other: 0 });
  const none = m.checkGrid(m.emptyCounts());
  assert.equal(none.ok, false); assert.equal(none.total, 0); same(none.diff, { nitrogen: -78, oxygen: -21, other: -1 });
  assert.equal(m.checkGrid({ nitrogen: 78, oxygen: 21 }).ok, false, 'missing the 1 other square');
  assert.equal(m.checkGrid({ nitrogen: 21, oxygen: 78, other: 1 }).ok, false, 'gases swapped');
});

/* ================= 2. the drawing helpers ================= */
test('gridSvg draws 100 squares shaded exactly as the cells say, 10 x 10', () => {
  const svg = m.gridSvg(0, 0, 20, m.gridCells());
  assert.equal(count(svg, 'cell [a-z]+'), 100);
  assert.equal(cells(svg, 'nitrogen'), 78); assert.equal(cells(svg, 'oxygen'), 21); assert.equal(cells(svg, 'other'), 1); assert.equal(cells(svg, 'empty'), 0);
  const pos = [...svg.matchAll(/<rect class="cell \w+" x="([-\d.]+)" y="([-\d.]+)"/g)].map((x) => [num(x[1]), num(x[2])]);
  assert.equal(new Set(pos.map((p) => p[0])).size, 10, '10 columns');
  assert.equal(new Set(pos.map((p) => p[1])).size, 10, '10 rows');
  assert.equal(new Set(pos.map((p) => p.join())).size, 100, 'no two squares on top of each other');
  // an empty grid and a partly shaded one
  const empty = m.gridSvg(0, 0, 20, m.gridCells(m.emptyCounts()));
  assert.equal(cells(empty, 'empty'), 100);
  [[10, 5, 0], [0, 0, 1], [100, 0, 0], [33, 33, 34], [78, 21, 1]].forEach(([n, o, x]) => {
    const s = m.gridSvg(0, 0, 20, m.gridCells({ nitrogen: n, oxygen: o, other: x }));
    assert.equal(cells(s, 'nitrogen'), n); assert.equal(cells(s, 'oxygen'), o); assert.equal(cells(s, 'other'), x);
    assert.equal(cells(s, 'empty'), 100 - n - o - x);
  });
});

test('pieSvg: each slice spans percent x 3.6 degrees (280.8, 75.6, 3.6), starts where the last ended, closes the circle', () => {
  const sl = slicesOf(m.pieSvg(100, 100, 80));
  same(sl.map((s) => s.id), ['nitrogen', 'oxygen', 'other']);
  same(sl.map((s) => s.pct), [78, 21, 1]);
  const want = [78 * 3.6, 21 * 3.6, 1 * 3.6];
  close(want[0], 280.8, 1e-9); close(want[1], 75.6, 1e-9); close(want[2], 3.6, 1e-9);
  sl.forEach((s, i) => { close(s.span, want[i], 0.15, s.id); close(s.d0, 80, 0.1); close(s.d1, 80, 0.1); });
  assert.equal(sl[0].a0 < 0.15 || sl[0].a0 > 359.85, true, 'default start is 12 o\'clock');
  close(sl.reduce((a, s) => a + s.span, 0), 360, 0.3);
  sl.forEach((s, i) => { const n = sl[(i + 1) % 3]; close(s.bx, n.ax, 0.11); close(s.by, n.ay, 0.11); });
  // only the 280.8 degree slice uses the large arc
  same(sl.map((s) => s.large), [1, 0, 0]);
  // starts at 12 o'clock: first path leaves from straight above the centre
  const first = m.pieSvg(100, 100, 80).match(/L([-\d.]+),([-\d.]+) A/);
  close(num(first[1]), 100, 0.1); close(num(first[2]), 20, 0.1);
  // a turned pie keeps the spans; two other compositions
  const turned = slicesOf(m.pieSvg(100, 100, 80, null, 120));
  close(turned[0].a0, 120, 0.15);
  turned.forEach((s, i) => close(s.span, want[i], 0.15));
  const half = slicesOf(m.pieSvg(100, 100, 80, [{ id: 'nitrogen', percent: 50 }, { id: 'oxygen', percent: 50 }], 0));
  half.forEach((s) => close(s.span, 180, 0.15));
});

test('jarSvg: 4 marks cut the inner height into 5 equal parts; the water at rise 0.2 fills exactly 1/5', () => {
  [0.8, 1, 1.26].forEach((k) => {
    const svg = m.jarSvg(200, 214, { k, covered: true, lit: false, rise: 0.2, marks: true });
    const j = jarOf(svg);
    close(j.inner, 150 * k, 0.2, 'inner height at k=' + k);
    close(j.waterH, j.inner / 5, 0.2, 'water height is 1/5 at k=' + k);
    assert.equal(j.rise, 0.2);
    close(j.surface, 214, 0.1, 'water rests on the basin surface');
    assert.equal(marks(svg), 4);
    j.marks.forEach((y, i) => close(y, 214 - (i + 1) * j.inner / 5, 0.1, 'mark ' + (i + 1)));
    close(j.marks[0], j.waterTop, 0.1, 'the first mark is the water level');
  });
  // k = 1: 30 high water in a 150 high glass; marks 30 apart
  const j1 = jarOf(m.jarSvg(200, 214, { covered: true, rise: 0.2, marks: true }));
  assert.equal(j1.inner, 150); assert.equal(j1.waterH, 30); same(j1.marks, [184, 154, 124, 94]);
  // other rises scale with the glass; more than 1/5 is clamped
  close(jarOf(m.jarSvg(200, 214, { covered: true, rise: 0.1 })).waterH, 15, 0.1);
  assert.equal(jarOf(m.jarSvg(200, 214, { covered: true, rise: 0.5 })).rise, 0.2, 'clamped at 1/5');
  // no water drawn without a rise, none when the candle is not covered
  assert.equal(count(m.jarSvg(200, 214, { covered: true, rise: 0 }), 'jar-water'), 0);
  assert.equal(count(m.jarSvg(200, 214, {}), 'jar-water'), 0);
  assert.equal(marks(m.jarSvg(200, 214, { covered: true })), 0, 'marks only when asked for');
  assert.equal(marks(m.jarSvg(200, 214, { marks: true })), 0, 'no marks without a glass');
});

test('candleSvg: a lit candle has one flame and no smoke; an out candle one smoke curl and no flame', () => {
  const lit = m.candleSvg(0, 0, true), out = m.candleSvg(0, 0, false);
  assert.equal(flames(lit), 1); assert.equal(smokes(lit), 0);
  assert.equal(flames(out), 0); assert.equal(smokes(out), 1);
  assert.equal(flames(m.jarSvg(100, 100, { covered: true, lit: true })), 1);
  assert.equal(smokes(m.jarSvg(100, 100, { covered: true, lit: false })), 1);
});

/* ================= 3. figures in the lesson ================= */
test('every grid figure: 100 squares, 78 nitrogen, 21 oxygen, 1 other, none empty, shaded in that order', () => {
  Object.entries(gridFigures).forEach(([name, svg]) => {
    assert.equal(count(svg, 'cell [a-z]+'), 100, name);
    assert.equal(cells(svg, 'nitrogen'), 78, name); assert.equal(cells(svg, 'oxygen'), 21, name); assert.equal(cells(svg, 'other'), 1, name); assert.equal(cells(svg, 'empty'), 0, name);
    const order = [...svg.matchAll(/class="cell (\w+)"/g)].map((x) => x[1]);
    same(order, m.gridCells(), name + ' order');
  });
  // the only places a grid appears: why chain 2 and summary key point 1
  const all = JSON.stringify(plain(steps)).match(/class=\\"cell /g) || [];
  assert.equal(all.length, 200, 'two grids of 100 squares in the whole lesson');
});

test('every pie figure: slices 78 / 21 / 1 (sum 100), each spanning percent x 3.6 degrees, from 120 degrees, closing the circle', () => {
  Object.entries(pieFigures).forEach(([name, svg]) => {
    const sl = slicesOf(svg);
    assert.equal(sl.length, 3, name);
    same(sl.map((s) => s.id), ['nitrogen', 'oxygen', 'other'], name);
    same(sl.map((s) => s.pct), [78, 21, 1], name);
    assert.equal(sl.reduce((a, s) => a + s.pct, 0), 100, name);
    assert.equal(count(svg, 'slice [a-z]+'), 3, name);
    sl.forEach((s) => {
      close(s.span, s.pct * 3.6, 0.5, name + ' ' + s.id + ' angle');
      close(s.d0, s.r, 0.15, name); close(s.d1, s.r, 0.15, name); assert.equal(s.r, s.r2);
      assert.equal(s.large, s.pct * 3.6 > 180 ? 1 : 0, name + ' large-arc flag of ' + s.id);
    });
    close(sl[0].a0, 120, 0.4, name + ' starts at 120 degrees');
    sl.forEach((s, i) => { const n = sl[(i + 1) % 3]; close(s.bx, n.ax, 0.3, name + ' joint ' + i); close(s.by, n.ay, 0.3, name + ' joint ' + i); });
    close(sl.reduce((a, s) => a + s.span, 0), 360, 1, name + ' covers the circle');
    // the 1% sliver is the one that ends where the pie started (116.4 to 120 degrees)
    close(sl[2].a1, 120, 0.5, name + ' sliver ends at the start'); close(sl[2].a0, 116.4, 0.6, name + ' sliver starts at 116.4');
  });
});

test('jar figures: the candle goes out, the water rises to the first of 4 marks (1/5), flames and smoke counted', () => {
  // picture 1: burning, no water yet
  assert.equal(flames(jarStart), 1); assert.equal(smokes(jarStart), 0); assert.equal(count(jarStart, 'jar-water'), 0); assert.equal(marks(jarStart), 0);
  // picture 2: still burning, the water has risen a little (0.1)
  assert.equal(flames(jarRising), 1); assert.equal(smokes(jarRising), 0); assert.equal(count(jarRising, 'jar-water'), 1);
  assert.equal(jarOf(jarRising).rise, 0.1); close(jarOf(jarRising).waterH, jarOf(jarRising).inner / 10, 0.2);
  // pictures 3, 4, the summary key point and the hook: candle out, water exactly 1/5 of the inner height, 4 marks
  const outs = { 'candle out': jarOut, 'top 4/5': jarTop, 'summary key point': svgOf(steps.summary.keyPoints[1]) };
  Object.entries(outs).forEach(([name, svg]) => {
    assert.equal(flames(svg), 0, name); assert.equal(smokes(svg), 1, name);
    assert.equal(count(svg, 'jar-water'), 1, name); assert.equal(marks(svg), 4, name);
    const j = jarOf(svg);
    assert.equal(j.rise, 0.2, name);
    close(j.inner, 150, 0.1, name + ' inner height');
    close(j.waterH, j.inner / 5, 0.2, name + ' water is 1/5 of the glass');
    close(j.waterH, 30, 0.1, name + ' 30 of 150');
    j.marks.forEach((y, i) => close(y, j.surface - (i + 1) * 30, 0.1, name + ' mark ' + (i + 1)));
    close(j.waterTop, j.marks[0], 0.1, name + ': the water level sits on the first mark');
  });
  // hook: one burning candle (no water) and one that went out with the water at 1/5
  assert.equal(flames(picHook), 1); assert.equal(smokes(picHook), 1); assert.equal(count(picHook, 'jar-water'), 1);
  const h = jarOf(picHook);
  assert.equal(h.rise, 0.2); close(h.waterH, h.inner / 5, 0.2);
  // rise grows 0 -> 0.1 -> 0.2 through the story
  same([0, jarOf(jarRising).rise, jarOf(jarOut).rise], [0, 0.1, 0.2]);
});

test('other figures: one flame where a candle burns, none elsewhere; nothing else is shaded by gas squares or slices', () => {
  assert.equal(flames(picBurning), 1);                     // oxygen going into a flame
  assert.equal(flames(picInvisible), 0); assert.equal(flames(picFish), 0); assert.equal(flames(picBreathing), 0); assert.equal(flames(picOther), 0);
  assert.equal(flames(svgOf(steps.summary.keyPoints[3])), 1);
  assert.equal(flames(svgOf(steps.summary.figure)), 1);
  // the grid and pie never appear in the unrelated figures
  [picInvisible, picFish, picBurning, picBreathing, picOther, ...chains[3].items.map(svgOf)].forEach((s, i) => { assert.equal(count(s, 'cell [a-z]+'), 0, 'fig ' + i); assert.equal(count(s, 'slice [a-z]+'), 0, 'fig ' + i); });
  // jar water exists only in the 5 candle pictures (4 chain + hook) + the summary key point
  let withWater = 0;
  (function walk(o) { if (typeof o === 'string') { if (/class="jar-water"/.test(o)) withWater++; } else if (o && typeof o === 'object') Object.values(o).forEach(walk); })(plain(steps));
  assert.equal(withWater, 5, 'chain 3 pictures + hook + summary key point');
});

/* ================= 4. answers recomputed from the science ================= */
test('p-litres: 21% of 200 litres = 42; distractors are real mistakes, none equals the answer', () => {
  const p = practiceOf('p-litres');
  assert.equal(p.type, 'numeric');
  assert.equal(p.answer, 200 * 21 / 100); assert.equal(p.answer, 42); assert.equal(p.tolerance, 0);
  same(p.commonErrors.map((e) => e.value).sort((a, b) => a - b), [21, 40, 156]);
  // 156 = 78% of 200 (nitrogen), 21 = oxygen in 100 litres (forgot to double), 40 = 1/5 of 200
  assert.equal(200 * 78 / 100, 156); assert.equal(100 * 21 / 100, 21); assert.equal(200 / 5, 40);
  p.commonErrors.forEach((e) => { assert.notEqual(e.value, p.answer); assert.ok(e.feedback.vi && e.feedback.en); });
  assert.match(p.explain.en, /42/); assert.match(p.explain.vi, /42/);
  assert.match(p.unit.vi, /lít/); assert.match(p.unit.en, /litres/);
  // the lab's own oxygen model gives the same 42 for a 200 unit volume
  assert.equal(m.oxygenMl(200), p.answer);
});

test('c-litres: 21 litres of oxygen in 100 litres; 78, 50 and 1 are wrong', () => {
  const q = checkOf('c-litres');
  const val = (o) => num(o.text.en.match(/\d+/)[0]);
  same(q.options.map(val), [21, 78, 50, 1]);
  const right = q.options.filter((o) => o.correct);
  assert.equal(right.length, 1); assert.equal(val(right[0]), 100 * 21 / 100);
  q.options.filter((o) => !o.correct).forEach((o) => assert.notEqual(val(o), 21));
  // 78 is the nitrogen, 1 is the "other gases"
  assert.equal(100 * 78 / 100, 78); assert.equal(100 * 1 / 100, 1);
});

test('every question has exactly one correct option (mcq), at least 2 right and 1 wrong (multi), no distractor equal to the answer', () => {
  const all = [];
  blocks.filter((b) => b.type === 'check').forEach((b) => all.push(b.question));
  steps.practice.questions.forEach((q) => all.push(q));
  steps.apply.questions.forEach((q) => all.push(q));
  const ids = all.map((q) => q.id);
  assert.equal(new Set(ids).size, ids.length, 'unique ids');
  same(ids, ['c-litres', 'c-natural', 'p-most', 'p-error', 'p-bigcup', 'p-litres', 'p-sort', 'p-fish', 'a-diver', 'a-fan', 'a-co2', 'a-clean']);
  const mcq = all.filter((q) => q.type === 'mcq');
  assert.equal(mcq.length, 9);
  mcq.forEach((q) => {
    assert.equal(q.options.filter((o) => o.correct === true).length, 1, q.id + ' one correct');
    const right = q.options.find((o) => o.correct);
    q.options.filter((o) => !o.correct).forEach((o) => {
      assert.notEqual(o.text.vi, right.text.vi, q.id); assert.notEqual(o.text.en, right.text.en, q.id);
      assert.ok(o.feedback && o.feedback.vi && o.feedback.en, q.id + ' feedback on a wrong option');
    });
    assert.equal(new Set(q.options.map((o) => o.text.en)).size, q.options.length, q.id + ' options differ');
    assert.equal(new Set(q.options.map((o) => o.text.vi)).size, q.options.length, q.id + ' options differ (vi)');
    assert.ok(q.explain.vi && q.explain.en, q.id + ' explain');
  });
  // hook: 3 options, answer index is a real index, no two options alike
  assert.equal(steps.hook.options.length, 3);
  assert.ok(Number.isInteger(steps.hook.answer) && steps.hook.answer >= 0 && steps.hook.answer < 3);
  assert.equal(new Set(steps.hook.options.map((o) => o.text.en)).size, 3);
});

test('which option is right in each question, decided from the science', () => {
  const right = (q) => q.options.find((o) => o.correct).text.en;
  // composition: nitrogen is the largest share (78 > 21 > 1)
  assert.match(right(practiceOf('p-most')), /^Nitrogen$/);
  // the hook: the candle uses only oxygen, so most of the gas (nitrogen) is left
  assert.equal(steps.hook.answer, 1);
  assert.match(steps.hook.options[1].text.en, /plenty of gas, mostly nitrogen/);
  assert.match(steps.hook.options[0].text.en, /burned up all the air/);   // the myth
  // Minh's mistake: the candle only uses oxygen, nitrogen stays
  assert.match(right(practiceOf('p-error')), /only uses oxygen.*nitrogen stays/);
  // twice the glass: twice the oxygen, burns longer, water still 1/5 (not half)
  const big = practiceOf('p-bigcup');
  assert.match(right(big), /burns longer/);
  assert.match(big.options.find((o) => /half the glass/.test(o.text.en)).feedback.en, /1\/5/);
  assert.equal(m.burnSeconds(2 * 500) > m.burnSeconds(500), true);
  // fish live on a little dissolved oxygen
  assert.match(right(practiceOf('p-fish')), /dissolved oxygen/);
  // divers / climbers: little or no oxygen to breathe
  assert.match(right(applyOf('a-diver')), /little or no oxygen/);
  // fanning brings more air and so more oxygen; the other options are nitrogen and "burns by itself"
  assert.match(right(applyOf('a-fan')), /more air.*oxygen/);
  // carbon dioxide: too much changes the air (it warms the Earth)
  assert.match(right(applyOf('a-co2')), /make-up of the air changes/);
  // natural cause of pollution: only the volcano
  assert.match(right(checkOf('c-natural')), /volcano/);
});

test('p-sort: volcano is natural; cars, factories, burning waste are people; forest fires could be either', () => {
  const p = practiceOf('p-sort');
  assert.equal(p.type, 'classify');
  same(p.buckets.map((b) => b.id), ['nature', 'people', 'both']);
  const want = { volcano: 'nature', 'Car and motorbike exhaust': 'people', 'Factory smoke': 'people', 'Burning waste': 'people', 'Forest fires': 'both' };
  assert.equal(p.items.length, 5);
  p.items.forEach((it) => {
    const key = /volcano/i.test(it.text.en) ? 'volcano' : it.text.en;
    assert.equal(it.bucket, want[key], it.text.en);
    assert.ok(p.buckets.some((b) => b.id === it.bucket));
    assert.ok(it.feedback.vi && it.feedback.en);
  });
  same(p.items.map((it) => it.bucket), ['nature', 'people', 'people', 'people', 'both']);
});

test('a-clean: cycling/bus, trees and switching off lights help; burning leaves and rubbish does not', () => {
  const q = applyOf('a-clean');
  assert.equal(q.type, 'multi');
  assert.equal(q.options.length, 4);
  const byEn = (re) => q.options.find((o) => re.test(o.text.en));
  assert.equal(!!byEn(/Cycling or taking the bus/).correct, true);
  assert.equal(!!byEn(/Planting and caring for trees/).correct, true);
  assert.equal(!!byEn(/Switching off lights/).correct, true);
  assert.equal(!!byEn(/burn/).correct, false);
  assert.equal(q.options.filter((o) => o.correct).length, 3);
  q.options.forEach((o) => assert.ok(o.feedback.vi && o.feedback.en));
});

test('review cards: numbers and temperatures are right', () => {
  const liquid = cardOf('liquid');
  [liquid.back.vi, liquid.back.en].forEach((t) => { assert.ok(t.includes('−183 °C'), t); assert.ok(t.includes('−218 °C'), t); });
  assert.match(liquid.back.en, /pale blue/); assert.match(liquid.back.vi, /xanh nhạt/);
  // oxygen liquefies (-183) above where it freezes (-218): solid is colder than liquid
  assert.ok(-218 < -183);
  const g4 = cardOf('grade4');
  assert.equal(4 / 5 * 100, 80); assert.equal(1 / 5 * 100, 20);
  [g4.back.vi, g4.back.en].forEach((t) => { assert.match(t, /4\/5 = 80%/); assert.match(t, /1\/5 = 20%/); assert.match(t, /78%/); assert.match(t, /21%/); });
  assert.ok(Math.abs(80 - 78) < 3 && Math.abs(20 - 21) < 3, 'grade 4 numbers are close to grade 6');
  // 4/5 + 1/5 = 1 and 78 + 21 + 1 = 100 are both whole
  assert.equal(4 / 5 + 1 / 5, 1);
  assert.match(cardOf('composition').back.en, /78%.*21%.*1%/);
  assert.match(cardOf('properties').back.en, /colourless.*odourless.*tasteless.*slightly soluble/);
  // other claims in the text
  assert.ok(78 / 21 > 3.5 && 78 / 21 < 4, '"almost 4 times as much nitrogen"');
  assert.match(chains[1].items[1].text.en, /almost 4 times/);
  assert.ok(21 < 25, 'oxygen is less than 1/4');
  assert.match(blocks.find((b) => b.kind === 'myth' && /mostly oxygen/.test(b.text.en)).text.en, /less than 1\/4/);
});

test('texts quote the air composition only as 78 / 21 / 1 (percent, litres of 100, squares of 100)', () => {
  const leaves = [];
  (function walk(o, p) {
    if (typeof o === 'string') { if (!o.startsWith('<') && !o.startsWith('http')) leaves.push([p, o]); }
    else if (o && typeof o === 'object') Object.keys(o).forEach((k) => walk(o[k], p + '.' + k));
  })(plain(lesson), '');
  let pairs = 0;
  const seen = { nitrogen: new Set(), oxygen: new Set() };
  leaves.forEach(([p, t]) => {
    let mm;
    // "78% nitrogen", "21% oxygen"
    const a = /(\d+)\s*%\s*(?:phần\s)?(nitrogen|oxygen)/gi;
    while ((mm = a.exec(t))) { pairs++; seen[mm[2].toLowerCase()].add(+mm[1]); }
    // "nitrogen 78%", "nitrogen (78%)", "oxygen chỉ khoảng 21%", "oxygen is only about 21%"
    const b = /(nitrogen|oxygen)(?:(?!\svà\s|\sand\s)[^%.\d,]){0,22}?\s(\d+)\s*%/gi;
    while ((mm = b.exec(t))) { pairs++; seen[mm[1].toLowerCase()].add(+mm[2]); }
    // "78 lít nitrogen", "78 litres of nitrogen": 100 litres of air, or 156 / 42 in the 200 litre question
    const c = /(\d+) (?:lít|litres of) (nitrogen|oxygen)/gi;
    while ((mm = c.exec(t))) { pairs++; seen[mm[2].toLowerCase()].add(+mm[1]); }
    // grid squares: "78 ô xanh là nitrogen", "78 blue squares of nitrogen", "78 squares nitrogen"
    const d = /(\d+) (?:ô \S+ là|\w+ squares of|squares) (nitrogen|oxygen)/gi;
    while ((mm = d.exec(t))) { pairs++; seen[mm[2].toLowerCase()].add(+mm[1]); }
  });
  assert.ok(pairs >= 30, 'the scan found ' + pairs + ' statements');
  assert.ok(seen.nitrogen.has(78) && seen.oxygen.has(21));
  [...seen.nitrogen].forEach((v) => assert.ok([78, 156].includes(v), 'nitrogen ' + v + ' (156 = 78% of 200)'));
  [...seen.oxygen].forEach((v) => assert.ok([21, 42].includes(v), 'oxygen ' + v + ' (42 = 21% of 200)'));
  // the one-percent share: any "N% other / carbon dioxide / still-other" statement says 1
  leaves.forEach(([p, t]) => { const x = /(\d+)\s*%\s*(?:các khí khác|khí khác|other gases)/.exec(t); if (x) assert.equal(x[1], '1', p); });
});

/* ================= 5. fire safety ================= */
test('safety: step 3 has a warning callout naming parents or teachers, in both languages, before the candle is mentioned as a home activity', () => {
  const warn = blocks.filter((b) => b.type === 'callout' && b.kind === 'warning');
  assert.ok(warn.length >= 1);
  const w = warn.find((b) => /bố mẹ hoặc thầy cô/.test(b.text.vi));
  assert.ok(w, 'warning with "bố mẹ hoặc thầy cô"');
  assert.match(w.text.en, /parent or teacher/);
  assert.match(w.text.vi, /không tự làm ở nhà/); assert.match(w.text.en, /never on your own at home/);
  assert.match(w.text.vi, /lửa/); assert.match(w.text.en, /fire/);
  assert.match(w.text.vi, /nguội/); assert.match(w.text.en, /cool/, 'wait for the hot glass to cool');
  // the warning comes right after the candle pictures and before the first quiz
  const iChain = blocks.indexOf(chains[0]), iWarn = blocks.indexOf(w), iCheck = blocks.findIndex((b) => b.type === 'check');
  assert.ok(iWarn > iChain && iWarn < iCheck);
  // the lab is virtual and says so
  assert.match(steps.explore.intro.vi, /không có lửa thật/); assert.match(steps.explore.intro.en, /no real fire/);
  // hospital oxygen stays away from flames
  assert.match(blocks.find((b) => b.kind === 'myth' && /burns by itself/.test(b.text.en)).text.en, /away from flames|kept away from flames/);
});

test('safety: the home mission does not involve fire, flame, matches, candles or burning; it names parents', () => {
  const mission = steps.apply.mission;
  const bad = /diêm|bật lửa|thắp|châm|lửa|nến|bếp|đốt(?! rác)|\bmatch(es)?\b|lighter|candle|flame|\bfire\b|burn(?!ing rubbish)|stove|gas\b/i;
  assert.doesNotMatch(mission.vi, bad); assert.doesNotMatch(mission.en, bad);
  // it is a cold-water job with ice, and the family plan says "never burning rubbish"
  assert.match(mission.vi, /nước đá/); assert.match(mission.en, /ice water/);
  assert.match(mission.vi, /bố mẹ/); assert.match(mission.en, /parents/);
  assert.match(mission.vi, /không đốt rác/); assert.match(mission.en, /never burning rubbish/);
  assert.equal(Object.keys(steps.apply).includes('home'), false);
  // the same for the pure text of the explore tasks (they are virtual: covering a candle on screen)
  steps.explore.tasks.forEach((t) => assert.doesNotMatch(t.text.vi, /diêm|bật lửa|châm lửa|thắp/i));
  // the only questions that mention burning rubbish call it harmful
  const a = applyOf('a-clean').options.find((o) => /burn/.test(o.text.en));
  assert.equal(!!a.correct, false); assert.match(a.feedback.en, /more pollution/);
});

/* ================= 6. every string in both languages, decimals and minus signs ================= */
test('every string has vi and en; decimals use a comma in vi and a point in en; negatives use the minus sign', () => {
  const pairsFound = [];
  const bare = [];
  const ALLOWED_BARE = ['id', 'type', 'kind', 'lang', 'source', 'verified', 'url', 'svg', 'widget', 'lesson', 'bucket', 'auto'];
  (function walk(o, p, key) {
    if (typeof o === 'string') { if (!ALLOWED_BARE.includes(key)) bare.push(p + ' = ' + o.slice(0, 40)); return; }
    if (!o || typeof o !== 'object') return;
    if (!Array.isArray(o) && 'vi' in o && 'en' in o) {
      pairsFound.push([p, o.vi, o.en]);
      return;
    }
    if (!Array.isArray(o) && ('vi' in o || 'en' in o)) bare.push(p + ' has only one language');
    Object.keys(o).forEach((k) => walk(o[k], p + '.' + k, k));
  })(plain(lesson), '', '');
  same(bare, [], 'no string without its other language');
  assert.ok(pairsFound.length > 200, 'found ' + pairsFound.length + ' bilingual strings');
  pairsFound.forEach(([p, vi, en]) => {
    assert.equal(typeof vi, 'string', p); assert.equal(typeof en, 'string', p);
    assert.ok(vi.trim().length > 0, p + ' vi empty'); assert.ok(en.trim().length > 0, p + ' en empty');
    assert.doesNotMatch(vi, /\d\.\d/, p + ' vi decimal point'); assert.doesNotMatch(en, /\d,\d/, p + ' en decimal comma');
    assert.doesNotMatch(vi, /(^|[\s(])-\d/, p + ' vi hyphen as minus'); assert.doesNotMatch(en, /(^|[\s(])-\d/, p + ' en hyphen as minus');
    assert.doesNotMatch(vi + en, /-\s?\d+\s?°/, p + ' hyphen before a temperature');
  });
  // the temperatures use the real minus sign, exactly in the two places
  const temps = pairsFound.filter(([, vi, en]) => /°C/.test(vi + en));
  assert.equal(temps.length, 1);
  assert.ok(/−183 °C/.test(temps[0][1]) && /−183 °C/.test(temps[0][2]));
});

test('explore tasks are exactly the ctx.done ids in widgets.js, all auto-ticked', () => {
  const src = fs.readFileSync(path.join(ROOT, 'lessons', 'c6-oxygen-air', 'widgets.js'), 'utf8');
  const calls = [...new Set([...src.matchAll(/ctx\.done\('([\w-]+)'\)/g)].map((x) => x[1]))].sort();
  same(steps.explore.tasks.map((t) => t.id).sort(), calls);
  same(calls, ['burn', 'grid', 'sizes']);
  steps.explore.tasks.forEach((t) => assert.equal(t.auto, true));
});

test('links go to a real lesson (grade 4 air) and the grade 4 numbers are the ones it teaches', () => {
  steps.summary.links.forEach((l) => assert.ok(KL.nodes[l.lesson], l.lesson));
  same(steps.summary.links.map((l) => l.lesson), ['s4-air']);
  assert.match(steps.summary.links[0].note.vi, /4\/5.*1\/5.*78%.*21%/); assert.match(steps.summary.links[0].note.en, /4\/5.*1\/5.*78%.*21%/);
});

/* ================= 7. the widget in a tiny fake DOM ================= */
class El {
  constructor(tag) { this.tagName = tag; this.attrs = {}; this.children = []; this.listeners = {}; this.parentNode = null; this.className = ''; this.hidden = false; this.disabled = false; this.style = {}; this._text = ''; this._html = ''; }
  get firstChild() { return this.children[0] || null; }
  appendChild(c) { if (c.parentNode) c.parentNode.removeChild(c); c.parentNode = this; this.children.push(c); return c; }
  removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); c.parentNode = null; return c; }
  insertBefore(c, ref) { if (c.parentNode) c.parentNode.removeChild(c); c.parentNode = this; const i = ref ? this.children.indexOf(ref) : -1; if (i < 0) this.children.push(c); else this.children.splice(i, 0, c); return c; }
  setAttribute(k, v) { this.attrs[k] = String(v); }
  getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
  addEventListener(t, f) { (this.listeners[t] = this.listeners[t] || []).push(f); }
  click() { if (this.disabled) return; (this.listeners.click || []).forEach((f) => f({ target: this })); }
  set innerHTML(v) { this._html = String(v); this.children = []; }
  get innerHTML() { return this._html; }
  set textContent(v) { this._text = String(v); this.children = []; }
  get textContent() { return this._text + this.children.map((c) => c.textContent).join(''); }
}
const walkEl = (el, f) => { f(el); el.children.forEach((c) => walkEl(c, f)); };
const findAll = (el, pred) => { const o = []; walkEl(el, (e) => { if (pred(e)) o.push(e); }); return o; };
const find = (el, pred) => findAll(el, pred)[0] || null;
const role = (host, r) => find(host, (e) => e.attrs['data-role'] === r);
const drawn = (el) => findAll(el, () => true).map((e) => e._html).join('');   // every innerHTML written below el
const said = (host, r) => role(host, r).textContent;
const panes = (host) => findAll(host, (e) => e.className === 'ox6-pane');

/* a fake clock for the lab's setInterval: tick() runs every running interval once */
const clock = { fns: new Map(), next: 1 };
ctx.setInterval = (f) => { const id = clock.next++; clock.fns.set(id, f); return id; };
ctx.clearInterval = (id) => { clock.fns.delete(id); };
const tick = (n) => { for (let i = 0; i < (n || 1); i++) [...clock.fns.values()].forEach((f) => f()); };

function mount(opts) {
  const reduced = !opts || opts.reduced !== false;
  const h = (spec, attrs, children) => {
    const parts = spec.split('.'), el = new El(parts[0] || 'div');
    if (parts.length > 1) el.className = parts.slice(1).join(' ');
    Object.keys(attrs || {}).forEach((k) => {
      const v = attrs[k];
      if (v == null || v === false) return;
      if (k.slice(0, 2) === 'on' && typeof v === 'function') el.addEventListener(k.slice(2), v);
      else if (k === 'text') el._text = v;
      else el.setAttribute(k, v === true ? '' : v);
    });
    [].concat(children == null ? [] : children).forEach((c) => { if (c) el.appendChild(typeof c === 'string' ? Object.assign(new El('#text'), { _text: c }) : c); });
    return el;
  };
  const bi = (text, tag, cls) => { const el = new El(tag || 'span'); el.className = cls || ''; el._text = text.vi + ' || ' + text.en; return el; };
  const clear = (el) => { while (el.firstChild) el.removeChild(el.firstChild); return el; };
  KL.ui = { h, bi, clear, addStyle() {} };
  KL.svg.el = (tag) => new El(tag);
  KL.svg.create = () => new El('svg');
  KL.svg.clear = clear;
  KL.svg.reducedMotion = () => reduced;   // reduced motion: the candle burns out at once; otherwise the fake clock drives it
  clock.fns.clear();
  const host = new El('div'), done = [];
  const api = KL.widgets[WIDGET](host, { done: (id) => done.push(id) });
  return { host, done, api };
}
const pick = (host, r, value) => {
  const group = role(host, r);
  assert.ok(group, 'group ' + r);
  const b = group.children.find((c) => c.attrs['data-value'] === String(value));
  assert.ok(b, r + ' button ' + value); b.click();
};
const press = (host, r) => { const b = role(host, r); assert.ok(b, 'button ' + r); b.click(); };
const times = (n, f) => { for (let i = 0; i < n; i++) f(); };
/* colour n squares of a gas with the +10 / +1 buttons */
const colour = (host, gas, n) => { pick(host, 'gas', gas); times(Math.floor(n / 10), () => press(host, 'plus10')); times(n % 10, () => press(host, 'plus1')); };
const gridCellsDrawn = (host) => { const s = drawn(host); return { n: cells(s, 'nitrogen'), o: cells(s, 'oxygen'), x: cells(s, 'other'), e: cells(s, 'empty') }; };
const msgTone = (host, r) => role(host, r).className;

test('widget: opens on the candle view with the 500 ml glass; grid hidden; nothing ticked', () => {
  const { host, done } = mount();
  const [jarPane, gridPane] = panes(host);
  assert.equal(jarPane.hidden, false); assert.equal(gridPane.hidden, true);
  same(role(host, 'size').children.map((b) => b.attrs['data-value']), ['250', '500', '1000']);
  same(role(host, 'size').children.map((b) => b.attrs['aria-pressed']), ['false', 'true', 'false']);
  same(role(host, 'view').children.map((b) => b.attrs['data-value']), ['jar', 'grid']);
  assert.equal(role(host, 'cover').disabled, false); assert.equal(role(host, 'reset').disabled, true);
  assert.match(said(host, 'jar-out'), /500 ml of air/); assert.match(said(host, 'jar-out'), /about 105 ml/); assert.match(said(host, 'jar-out'), /Time: 0 s/);
  // the candle is burning above a stand, no glass yet
  const svg = drawn(jarPane);
  assert.equal(flames(svg), 1); assert.equal(smokes(svg), 0); assert.equal(count(svg, 'jar-water'), 0);
  assert.equal(role(host, 'jar-out').attrs['data-phase'], 'ready');
  same(done, []);
});

test('widget: "cover" ends with the candle out, water at 1/5 on the first mark, 30 s, 100 ml; the "burn" task ticks', () => {
  const { host, done } = mount();
  press(host, 'cover');
  same(done, ['burn']);
  assert.equal(role(host, 'jar-out').attrs['data-phase'], 'out');
  assert.match(said(host, 'jar-out'), /Time: 30 s/);
  assert.match(said(host, 'jar-msg'), /after about 30 s/); assert.match(said(host, 'jar-msg'), /about 1\/5 of the glass \(about 100 ml\)/);
  assert.match(msgTone(host, 'jar-msg'), /ox6-ok/);
  const svg = drawn(panes(host)[0]);
  assert.equal(flames(svg), 0); assert.equal(smokes(svg), 1); assert.equal(marks(svg), 4); assert.equal(count(svg, 'jar-water'), 1);
  const j = jarOf(svg);
  assert.equal(j.rise, 0.2); close(j.waterH, j.inner / 5, 0.2); close(j.waterTop, j.marks[0], 0.1);
  // the "1/5" label line is at the same height as the first mark
  const lab = svg.match(/<path d="M([-\d.]+),([-\d.]+) L([-\d.]+),([-\d.]+)" stroke="#2563eb" stroke-width="3"\/><text[^>]*>1\/5<\/text>/);
  assert.ok(lab, '1/5 label'); close(num(lab[2]), j.marks[0], 0.15);
  // cover is disabled until we start again; one finished run listed
  assert.equal(role(host, 'cover').disabled, true); assert.equal(role(host, 'reset').disabled, false);
  assert.equal(role(host, 'runs').children.length, 1); assert.match(role(host, 'runs').textContent, /500 ml glass: burned about 30 s/);
});

test('widget: each glass burns its own time (15 / 30 / 60 s), always 1/5; "sizes" ticks only after two different sizes', () => {
  const { host, done } = mount();
  press(host, 'cover'); press(host, 'reset'); press(host, 'cover');
  same(done, ['burn', 'burn'], 'the same size twice is not a comparison');
  press(host, 'reset'); pick(host, 'size', 1000);
  assert.match(said(host, 'jar-out'), /1000 ml of air/); assert.match(said(host, 'jar-out'), /about 210 ml/);
  assert.equal(role(host, 'cover').disabled, false);
  press(host, 'cover');
  assert.ok(done.includes('sizes')); assert.equal(done.indexOf('sizes'), 3, 'after burn, burn, burn');
  assert.match(said(host, 'jar-out'), /Time: 60 s/); assert.match(said(host, 'jar-msg'), /about 200 ml/);
  // the glass is bigger by a volume factor of 2 (500 -> 1000) and the water is still 1/5 of it
  const j = jarOf(drawn(panes(host)[0]));
  close(Math.pow(j.inner / 150, 3), 1000 / 500, 0.05, 'glass volume scales as height cubed');
  close(j.waterH / j.inner, 0.2, 0.002);
  // the 250 ml glass is smaller: volume ratio 1/2
  press(host, 'reset'); pick(host, 'size', 250); press(host, 'cover');
  assert.match(said(host, 'jar-out'), /Time: 15 s/); assert.match(said(host, 'jar-out'), /Oxygen at the start: about (52|53) ml/); assert.match(said(host, 'jar-msg'), /about 50 ml/);
  const j2 = jarOf(drawn(panes(host)[0]));
  close(Math.pow(j2.inner / 150, 3), 250 / 500, 0.03);
  close(j2.waterH / j2.inner, 0.2, 0.002);
  const lines = role(host, 'runs').children.map((c) => c.textContent);
  assert.equal(lines.length, 4);
  [[0, 500, 30], [1, 500, 30], [2, 1000, 60], [3, 250, 15]].forEach(([i, v, s]) => { assert.match(lines[i], new RegExp(v + ' ml glass: burned about ' + s + ' s')); });
});

test('widget: with the clock running, the water rises evenly and the candle goes out after the burning time', () => {
  const { host, done } = mount({ reduced: false });
  press(host, 'cover');
  assert.equal(role(host, 'jar-out').attrs['data-phase'], 'burning'); assert.equal(role(host, 'cover').disabled, true);
  assert.equal(clock.fns.size, 1, 'one interval running');
  assert.equal(flames(drawn(panes(host)[0])), 1);
  tick(15);
  assert.match(said(host, 'jar-out'), /Time: 15 s/);
  assert.equal(role(host, 'jar-out').attrs['data-phase'], 'burning');
  assert.equal(jarOf(drawn(panes(host)[0])).rise, 0.1, 'half-way the water is at 1/10');
  same(done, []);
  tick(14);   // 29 s: still lit
  assert.equal(role(host, 'jar-out').attrs['data-phase'], 'burning'); assert.equal(flames(drawn(panes(host)[0])), 1); same(done, []);
  tick(1);    // 30 s: out
  assert.equal(role(host, 'jar-out').attrs['data-phase'], 'out');
  same(done, ['burn']);
  assert.equal(clock.fns.size, 0, 'interval stopped');
  assert.equal(flames(drawn(panes(host)[0])), 0); assert.equal(jarOf(drawn(panes(host)[0])).rise, 0.2);
  tick(10); same(done, ['burn'], 'nothing more happens');
});

test('widget: leaving the candle view mid-burn stops the clock and starts again from "ready"; destroy stops it too', () => {
  const a = mount({ reduced: false });
  press(a.host, 'cover'); tick(5);
  assert.equal(clock.fns.size, 1);
  pick(a.host, 'view', 'grid');
  assert.equal(clock.fns.size, 0);
  pick(a.host, 'view', 'jar');
  assert.equal(role(a.host, 'jar-out').attrs['data-phase'], 'ready'); assert.match(said(a.host, 'jar-out'), /Time: 0 s/);
  same(a.done, []);
  press(a.host, 'cover'); tick(3);
  assert.equal(clock.fns.size, 1);
  a.api.destroy();
  assert.equal(clock.fns.size, 0);
  // changing the glass while burning also cancels
  const b = mount({ reduced: false });
  press(b.host, 'cover'); tick(2);
  pick(b.host, 'size', 250);
  assert.equal(clock.fns.size, 0); assert.equal(role(b.host, 'jar-out').attrs['data-phase'], 'ready'); assert.match(said(b.host, 'jar-out'), /250 ml of air/);
});

test('widget: the 100-square grid starts empty, each press colours exactly the squares counted, nothing ticked by wandering', () => {
  const { host, done } = mount();
  pick(host, 'view', 'grid');
  const [jarPane, gridPane] = panes(host);
  assert.equal(jarPane.hidden, true); assert.equal(gridPane.hidden, false);
  assert.equal(role(host, 'grid-out').attrs['data-total'], '0');
  same(gridCellsDrawn(host), { n: 0, o: 0, x: 0, e: 100 });
  assert.match(said(host, 'grid-out'), /Coloured: 0\/100/);
  colour(host, 'nitrogen', 78);
  same(gridCellsDrawn(host), { n: 78, o: 0, x: 0, e: 22 });
  assert.equal(role(host, 'grid-out').attrs['data-total'], '78');
  assert.match(said(host, 'grid-out'), /Nitrogen: 78 squares/); assert.match(said(host, 'grid-out'), /Coloured: 78\/100/);
  assert.match(said(host, 'grid-msg'), /22 still empty/);
  same(done, []);
  colour(host, 'oxygen', 21);
  same(gridCellsDrawn(host), { n: 78, o: 21, x: 0, e: 1 });
  same(done, [], '99 squares: not yet');
  colour(host, 'other', 1);
  same(gridCellsDrawn(host), { n: 78, o: 21, x: 1, e: 0 });
  same(done, ['grid']);
  assert.match(msgTone(host, 'grid-msg'), /ox6-ok/);
  assert.match(said(host, 'grid-msg'), /78 squares nitrogen, 21 oxygen, 1 other/);
  assert.match(said(host, 'grid-msg'), /100 litres of air there are about 78 litres of nitrogen and 21 litres of oxygen/);
  assert.match(said(host, 'grid-out'), /Other gases: 1 square\b(?!s)/, 'singular for one square (en)');
});

test('widget: the grid can never pass 100 squares; minus buttons take squares away; "Clear" empties it', () => {
  const { host, done } = mount();
  pick(host, 'view', 'grid');
  colour(host, 'nitrogen', 95);
  colour(host, 'oxygen', 20);   // only 5 fit
  assert.equal(role(host, 'grid-out').attrs['data-total'], '100');
  same(gridCellsDrawn(host), { n: 95, o: 5, x: 0, e: 0 });
  press(host, 'plus10'); press(host, 'plus1');
  assert.equal(role(host, 'grid-out').attrs['data-total'], '100');
  assert.equal(count(drawn(host), 'cell [a-z]+'), 100);
  same(done, []);
  // 100 squares but wrong: a message with how many too many / too few
  assert.match(said(host, 'grid-msg'), /All 100 squares are coloured but not right yet/);
  assert.match(msgTone(host, 'grid-msg'), /ox6-warn/);
  pick(host, 'gas', 'nitrogen'); press(host, 'minus10');
  assert.equal(role(host, 'grid-out').attrs['data-total'], '90');
  times(20, () => press(host, 'minus10'));
  same(gridCellsDrawn(host), { n: 0, o: 5, x: 0, e: 95 }, 'nitrogen stops at zero, oxygen untouched');
  pick(host, 'gas', 'other'); press(host, 'minus1');
  assert.equal(role(host, 'grid-out').attrs['data-total'], '5');
  colour(host, 'oxygen', 7);
  press(host, 'clear');
  same(gridCellsDrawn(host), { n: 0, o: 0, x: 0, e: 100 });
  assert.match(said(host, 'grid-msg'), /Each square is 1% of the air/);
});

test('widget: a full grid that is wrong does not tick "grid" and says exactly what is off', () => {
  // the grade 4 guess, 80 / 20 / 0
  const a = mount();
  pick(a.host, 'view', 'grid');
  colour(a.host, 'nitrogen', 80); colour(a.host, 'oxygen', 20);
  assert.equal(role(a.host, 'grid-out').attrs['data-total'], '100');
  same(a.done, []);
  assert.match(msgTone(a.host, 'grid-msg'), /ox6-warn/);
  const t = said(a.host, 'grid-msg');
  assert.match(t, /nitrogen 2 too many/); assert.match(t, /oxygen 1 too few/); assert.match(t, /other gases 1 too few/);
  assert.match(t, /nitrogen thừa 2 ô/); assert.match(t, /oxygen thiếu 1 ô/); assert.match(t, /khí khác thiếu 1 ô/);
  // fixing it by hand: take 2 nitrogen away, add 1 oxygen, 1 other -> right
  pick(a.host, 'gas', 'nitrogen'); times(2, () => press(a.host, 'minus1'));
  same(a.done, []);
  colour(a.host, 'oxygen', 1);
  colour(a.host, 'other', 1);
  same(gridCellsDrawn(a.host), { n: 78, o: 21, x: 1, e: 0 });
  same(a.done, ['grid']);
  // 77 / 22 / 1
  const b = mount();
  pick(b.host, 'view', 'grid');
  colour(b.host, 'nitrogen', 77); colour(b.host, 'oxygen', 22); colour(b.host, 'other', 1);
  same(b.done, []);
  assert.match(said(b.host, 'grid-msg'), /nitrogen 1 too few/); assert.match(said(b.host, 'grid-msg'), /oxygen 1 too many/);
  assert.doesNotMatch(said(b.host, 'grid-msg'), /other gases/);
});

test('widget: more oxygen than nitrogen is called out (air is mostly nitrogen)', () => {
  const { host, done } = mount();
  pick(host, 'view', 'grid');
  colour(host, 'oxygen', 30);
  assert.match(msgTone(host, 'grid-msg'), /ox6-warn/);
  assert.match(said(host, 'grid-msg'), /Oxygen is ahead of nitrogen/); assert.match(said(host, 'grid-msg'), /nitrogen, not oxygen/);
  assert.match(said(host, 'grid-msg'), /Oxygen đang nhiều hơn nitrogen/);
  same(done, []);
  // after adding more nitrogen than oxygen the warning goes away
  colour(host, 'nitrogen', 40);
  assert.doesNotMatch(msgTone(host, 'grid-msg'), /ox6-warn/);
  assert.doesNotMatch(said(host, 'grid-msg'), /Oxygen is ahead/);
});

test('widget: the on-screen model note gives 0,06 s per ml in Vietnamese and 0.06 s per ml in English, and warns about fire', () => {
  const { host } = mount();
  const t = host.textContent;
  assert.match(t, /0,06 giây cho mỗi ml/); assert.match(t, /0\.06 s per ml/);
  assert.doesNotMatch(t, /0\.06 giây/); assert.doesNotMatch(t, /0,06 s per ml/);
  assert.match(t, /chỉ làm cùng bố mẹ hoặc thầy cô/); assert.match(t, /only do it with a parent or teacher/);
  assert.match(t, /ước lượng|estimated/);
  // BURN_K in the model is the number printed
  assert.equal(String(m.BURN_K).replace('.', ','), '0,06');
});

test('widget: after playing, every visible text has its Vietnamese and English half; no decimal comma in English, no point in Vietnamese', () => {
  const { host } = mount();
  press(host, 'cover'); press(host, 'reset'); pick(host, 'size', 1000); press(host, 'cover');
  pick(host, 'view', 'grid'); colour(host, 'nitrogen', 80); colour(host, 'oxygen', 20);
  const texts = findAll(host, (e) => / \|\| /.test(e._text)).map((e) => e._text);
  assert.ok(texts.length > 15, 'found ' + texts.length);
  texts.forEach((t) => {
    const [vi, en] = t.split(' || ');
    assert.ok(vi && vi.trim(), 'vi half of ' + t); assert.ok(en && en.trim(), 'en half of ' + t);
    assert.doesNotMatch(vi, /\d\.\d/); assert.doesNotMatch(en, /\d,\d/);
  });
});
