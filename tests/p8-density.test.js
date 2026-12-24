/* Pure model, drawn figures (read back from the SVG strings) and answer consistency for the p8-density lesson.
 * No Vietnamese wording is checked here: only numbers, structure and answers. The figures carry no class/data-* marks,
 * so shapes are recognised by their size/fill and numbers by the text written in the SVG. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { load, isPhoto } = require('./helpers');

const ID = 'p8-density';

const { KL } = load({ lessons: ['p8-density'] });
const m = KL.widgets['p8-density/lab'].model;
const lesson = KL.lessons['p8-density'];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const chains = blocks.filter((b) => b.type === 'chain');
const checkOf = (id) => blocks.find((b) => b.type === 'check' && b.question.id === id).question;
const practiceOf = (id) => steps.practice.questions.find((q) => q.id === id);
const applyOf = (id) => steps.apply.questions.find((q) => q.id === id);
/* arrays made inside the vm context are from another realm: compare them as plain JSON */
const same = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);
const close = (a, b, eps, msg) => assert.ok(Math.abs(a - b) <= (eps == null ? 1e-9 : eps), (msg || '') + ' ' + a + ' != ' + b);

/* ---- reading figures ---- */
const attr = (tag, k) => { const r = tag.match(new RegExp('\\s' + k + '="([^"]*)"')); return r ? r[1] : null; };
function rects(svg) {
  return (svg.match(/<rect\b[^>]*>/g) || []).map((t) => ({ x: +attr(t, 'x'), y: +attr(t, 'y'), w: +attr(t, 'width'), h: +attr(t, 'height'), fill: attr(t, 'fill'), rx: attr(t, 'rx') }));
}
/* visible text, one entry per <text>; bilingual pairs keep only the Vietnamese copy (the English copy has the same numbers) */
function texts(svg) {
  return (svg.match(/<text\b[^>]*>[\s\S]*?<\/text>/g) || []).filter((t) => !/class="en"/.test(t))
    .map((t) => ({ fill: attr(t.match(/<text\b[^>]*>/)[0], 'fill'), s: t.replace(/<[^>]+>/g, '') }));
}
const num = (s) => parseFloat(s.replace(/\s/g, '').replace(',', '.'));
const FE = '#64748b';
const SLAB = (r) => r.w === 82 && r.h === 30 && r.fill === FE;      // one 10 cm3 piece of iron
const svgOf = (chain, i) => chain.items[i].svg;
const withTitle = (re) => chains.find((c) => re.test(c.items.map((i) => i.svg).join('')));

/* ================= 1. the pure model ================= */
test('table: cooking oil 800, water 1000, titanium 4500, iron 7800, copper 8900 kg/m3 (no 2700: it is the answer of p-calc)', () => {
  same(m.TABLE.map((s) => [s.id, s.D]), [['oil', 800], ['water', 1000], ['titanium', 4500], ['iron', 7800], ['copper', 8900]]);
  same(m.TABLE.map((s) => s.D), m.TABLE.map((s) => s.D).sort((a, b) => a - b), 'sorted light to heavy');
  m.TABLE.forEach((s) => { assert.ok(s.name.vi && s.name.en, s.id); assert.equal(m.substance(s.id).D, s.D); });
  assert.equal(m.substance('gold'), null);
});

test('density: m / V, NaN when V <= 0', () => {
  assert.equal(m.density(78, 10), 7.8); assert.equal(m.density(27, 10), 2.7); assert.equal(m.density(52, 20), 2.6);
  assert.equal(m.density(312, 40), 7.8); assert.equal(m.density(21, 2), 10.5); assert.equal(m.density(108, 40), 2.7);
  assert.equal(m.density(0, 5), 0);
  [0, -1, -20, NaN, undefined].forEach((V) => assert.ok(Number.isNaN(m.density(10, V)), 'V = ' + V));
  // same ratio, same density (scale m and V together)
  [1, 2, 3, 4, 10, 100].forEach((k) => close(m.density(78 * k, 10 * k), 7.8, 1e-9, 'k = ' + k));
});

test('toGcm3 / toKgm3: 1 g/cm3 = 1000 kg/m3 and they undo each other', () => {
  assert.equal(m.toKgm3(1), 1000); assert.equal(m.toGcm3(1000), 1); assert.equal(m.toKgm3(0.8), 800); assert.equal(m.toKgm3(7.8), 7800);
  assert.equal(m.toGcm3(2700), 2.7); assert.equal(m.toGcm3(8900), 8.9);
  [0.8, 1, 2.7, 7.8, 8.9, 10.5, 19.3, 0.0013].forEach((x) => close(m.toGcm3(m.toKgm3(x)), x, 1e-9, String(x)));
  [800, 1000, 2700, 7800, 8900, 19300].forEach((x) => close(m.toKgm3(m.toGcm3(x)), x, 1e-9, String(x)));
  m.TABLE.forEach((s) => assert.equal(m.toKgm3(m.toGcm3(s.D)), s.D));
});

test('guess: nearest table substance; exact values hit themselves; bad input gives null', () => {
  m.TABLE.forEach((s) => { const g = m.guess(s.D); assert.equal(g.id, s.id); assert.equal(g.D, s.D); assert.equal(g.off, 0); });
  assert.equal(m.guess(4400).id, 'titanium'); assert.equal(m.guess(3000).id, 'titanium'); assert.equal(m.guess(2600).id, 'water'); assert.equal(m.guess(7700).id, 'iron'); assert.equal(m.guess(8000).id, 'iron');
  assert.equal(m.guess(8500).id, 'copper'); assert.equal(m.guess(900).id, 'oil'); assert.equal(m.guess(950).id, 'water');
  assert.equal(m.guess(1).id, 'oil'); assert.equal(m.guess(100000).id, 'copper');
  // midway between iron and copper (8350): either neighbour, never anything else
  assert.ok(['iron', 'copper'].includes(m.guess(8350).id));
  [0, -5, NaN, Infinity, undefined, null].forEach((D) => assert.equal(m.guess(D), null, String(D)));
  assert.ok(m.guess(4500).name.vi && m.guess(4500).name.en);
});

test('blocks: six blocks (titanium 10/45, iron 10/78, copper 10/89, titanium 30/135, iron 20/156, copper 30/267)', () => {
  same(m.BLOCKS.map((b) => [b.id, b.sub, b.V, b.m]), [[1, 'titanium', 10, 45], [2, 'iron', 10, 78], [3, 'copper', 10, 89], [4, 'titanium', 30, 135], [5, 'iron', 20, 156], [6, 'copper', 30, 267]]);
  assert.equal(m.START_ML, 50); assert.equal(m.MAX_ML, 100);
  same(m.PAIRS, [[1, 4], [2, 5], [3, 6]]); same(m.SAME_V, [1, 2, 3]);
  assert.equal(m.block(99), null); assert.equal(m.block(0), null);
});

test('every block: m/V x 1000 = D of its substance, guess finds it, level = 50 + V, never above 100 mL', () => {
  m.BLOCKS.forEach((b) => {
    const sub = m.substance(b.sub), g = m.density(b.m, b.V);
    assert.equal(m.toKgm3(g), sub.D, 'block ' + b.id + ' density');
    assert.equal(m.guess(m.toKgm3(g)).id, b.sub, 'block ' + b.id + ' guess');
    assert.equal(m.level(b.id, false), m.START_ML); assert.equal(m.level(b.id, true), m.START_ML + b.V);
    assert.ok(m.level(b.id, true) <= m.MAX_ML, 'block ' + b.id + ' stays in the cylinder');
    assert.ok(m.level(b.id, true) > m.level(b.id, false));
    const r = m.measure(b.id);
    same(r, { m: b.m, V1: 50, V2: 50 + b.V, V: b.V, Dg: g, Dkg: sub.D }, 'measure ' + b.id);
    assert.equal(r.V2 - r.V1, r.V);
    assert.equal(m.check(b.id, b.sub), true);
    m.TABLE.filter((s) => s.id !== b.sub).forEach((s) => assert.equal(m.check(b.id, s.id), false, b.id + ' is not ' + s.id));
  });
  assert.equal(Math.max(...m.BLOCKS.map((b) => m.level(b.id, true))), 80, 'highest water level');
  assert.equal(m.measure(99), null); assert.equal(m.check(99, 'iron'), false); assert.equal(m.level(99, true), 50);
});

test('blocks: equal volume 10 cm3 is heaviest for copper; same substance means same D whatever the size', () => {
  const [a, b, c] = m.SAME_V.map((id) => m.block(id));
  assert.deepEqual([a.V, b.V, c.V], [10, 10, 10]); assert.ok(a.m < b.m && b.m < c.m);
  m.PAIRS.forEach(([x, y]) => {
    const p = m.block(x), q = m.block(y);
    assert.equal(p.sub, q.sub); assert.notEqual(p.V, q.V); assert.notEqual(p.m, q.m);
    assert.equal(m.measure(x).Dkg, m.measure(y).Dkg);
  });
  assert.equal(new Set(m.BLOCKS.map((b) => m.measure(b.id).Dkg)).size, 3, 'three different densities');
});

test('side: drawn area of a block is V x 144 px2; num formats numbers', () => {
  m.BLOCKS.forEach((b) => close(m.side(b.V) ** 2, b.V * 144, 0.5 + b.V * 0.03, 'block ' + b.id));
  assert.ok(m.side(30) > m.side(20) && m.side(20) > m.side(10));
  assert.equal(m.num(7800, 'vi'), '7800'); assert.equal(m.num(54000, 'vi'), '54 000'); assert.equal(m.num(2.7, 'vi'), '2,7'); assert.equal(m.num(2.7, 'en'), '2.7');
  assert.equal(m.num(8900, 'en'), '8900'); assert.equal(m.num(1000000, 'en'), '1 000 000');
});

/* ================= 2. the drawings ================= */
test('three iron bars: 1, 2 and 3 pieces of 10 cm3, scales 78 / 156 / 234 g, all 7,8 g per cm3', () => {
  const svg = svgOf(withTitle(/78 g/), 0), r = rects(svg);
  const slabs = r.filter(SLAB);
  assert.equal(slabs.length, 6, '1 + 2 + 3 pieces');
  const byX = {}; slabs.forEach((s) => { byX[s.x] = (byX[s.x] || 0) + 1; });
  const counts = Object.keys(byX).map(Number).sort((a, b) => a - b).map((x) => byX[x]);
  same(counts, [1, 2, 3]);
  // pieces of one bar are stacked: distinct y, each exactly one piece-height above the previous
  Object.keys(byX).forEach((x) => { const ys = slabs.filter((s) => s.x === +x).map((s) => s.y).sort((a, b) => a - b); ys.slice(1).forEach((y, i) => close(y - ys[i], 30, 0.01)); });
  const t = texts(svg);
  same(t.filter((x) => x.fill === '#4ade80').map((x) => x.s), ['78 g', '156 g', '234 g']);
  assert.equal(t.filter((x) => x.s === '10 cm³').length, 6, 'each piece is labelled 10 cm³');
  [[1, 78], [2, 156], [3, 234]].forEach(([n, g]) => close(g / (10 * n), 7.8, 1e-9));
  // the bar width is the same for every size: height (volume) is what grows
  assert.equal(new Set(slabs.map((s) => s.w)).size, 1);
});

test('ratio picture: 78/10 = 156/20 = 234/30 = 7,8 and the numbers match the bars', () => {
  const t = texts(svgOf(withTitle(/78 g/), 1)).map((x) => x.s);
  ['78', '10', '156', '20', '234', '30'].forEach((s) => assert.ok(t.includes(s), s));
  assert.ok(t.some((s) => /^7,8 g\/cm³$/.test(s)));
  [[78, 10], [156, 20], [234, 30]].forEach(([a, b]) => close(a / b, 7.8, 1e-9));
});

test('same 10 cm3 of glass, iron and copper: 25, 78, 89 g (2,5 / 7,8 / 8,9 g per cm3)', () => {
  const svg = svgOf(withTitle(/78 g/), 2), t = texts(svg);
  same(t.filter((x) => x.fill === '#4ade80').map((x) => x.s), ['25 g', '78 g', '89 g']);
  same(t.filter((x) => /g\/cm³$/.test(x.s)).map((x) => x.s), ['2,5 g/cm³', '7,8 g/cm³', '8,9 g/cm³']);
  assert.equal(t.filter((x) => x.s === '10 cm³').length, 3);
  [[78, 'iron'], [89, 'copper']].forEach(([g, id]) => assert.equal(m.toKgm3(m.density(g, 10)), m.substance(id).D));
  assert.equal(m.toKgm3(m.density(25, 10)), 2500);
  const slabs = rects(svg).filter((r) => r.w === 82 && r.h === 30);
  assert.equal(slabs.length, 3, 'three equal-size pieces');
  assert.equal(new Set(slabs.map((s) => s.fill)).size, 3, 'three different colours');
});

test('cutting a 40 cm3 / 312 g iron bar in half: two bars of 20 cm3 / 156 g, drawn width halves, D stays 7,8', () => {
  const cutChain = blocks.find((b) => b.type === 'figure' && /312/.test(b.svg));
  const svg = cutChain.svg, bars = rects(svg).filter((r) => r.fill === FE && r.h === 50 && r.rx === '4');
  assert.equal(bars.length, 3, 'one whole bar and two halves');
  const whole = bars.reduce((a, b) => (a.w > b.w ? a : b)), halves = bars.filter((b) => b !== whole);
  assert.equal(halves.length, 2);
  halves.forEach((h) => close(h.w, whole.w / 2, 0.01));
  close(halves[0].w + halves[1].w, whole.w, 0.01);
  assert.ok(whole.y < halves[0].y, 'whole bar is above');
  const t = texts(svg).map((x) => x.s);
  assert.equal(t.filter((s) => s === '40 cm³').length, 1); assert.equal(t.filter((s) => s === '312 g').length, 1);
  assert.equal(t.filter((s) => s === '20 cm³').length, 2); assert.equal(t.filter((s) => s === '156 g').length, 2);
  assert.equal(t.filter((s) => s === 'D = 7,8 g/cm³').length, 2);
  assert.ok(t.includes('D = 312/40 = 7,8 g/cm³'));
  close(312 / 40, 7.8); close(156 / 20, 7.8); close(312 / 2, 156); close(40 / 2, 20);
});

test('1 m3 of water: 100 cm edge, 1 000 000 cm3 = 1 000 000 g = 1000 kg; g/cm3 to kg/m3 is x 1000', () => {
  const ch = chains.find((c) => /1 000 000/.test(c.items[0].svg)), t0 = texts(svgOf(ch, 0)).map((x) => x.s);
  ['1 m³', '100 cm', '1 cm³ → 1 g', '1 m³ = 1 000 000 cm³', '1 m³ → 1 000 000 g', '= 1000 kg'].forEach((s) => assert.ok(t0.includes(s), s));
  assert.equal(100 * 100 * 100, 1000000); assert.equal(1000000 / 1000, 1000);
  const t1 = texts(svgOf(ch, 1)).map((x) => x.s);
  ['1 g/cm³ = 1000 kg/m³', '7,8 g/cm³ = 7800 kg/m³', '× 1000', '1 mL = 1 cm³'].forEach((s) => assert.ok(t1.includes(s), s));
  assert.equal(m.toKgm3(7.8), 7800);
});

test('bar chart is to scale: bar width = D x 200 / 9000 px, labels = the widget table (glass: 25 g per 10 cm3)', () => {
  const ch = chains.find((c) => c.items.some((i) => /Khối lượng riêng \(kg/.test(i.svg))), svg = ch.items[ch.items.length - 1].svg;
  const bars = rects(svg).filter((r) => r.h === 22 && r.x === 126);
  assert.equal(bars.length, 5);
  const labels = texts(svg).filter((x) => /^(≈ )?\d+$/.test(x.s)).map((x) => num(x.s.replace('≈', '')));
  /* every substance is named like in the widget table and has the same number there; the chart has glass (its 25 g per 10 cm3 is in the chain) instead of titanium */
  const names = texts(svg).map((x) => x.s), glass = m.toKgm3(m.density(25, 10));
  const rows = m.TABLE.filter((s) => s.id !== 'titanium').map((s) => ({ name: s.name.vi, D: s.D })).concat([{ name: 'Thuỷ tinh', D: glass }]).sort((a, b) => a.D - b.D);
  rows.forEach((r) => assert.ok(names.includes(r.name), r.name));
  same(labels, rows.map((r) => r.D));
  same(names.filter((s) => rows.some((r) => r.name === s)), rows.map((r) => r.name), 'names in the order of the bars');
  bars.forEach((b, i) => close(b.w, labels[i] * 200 / 9000, 0.06, 'bar ' + i));
  for (let i = 1; i < bars.length; i++) assert.ok(bars[i].w > bars[i - 1].w, 'taller D, longer bar');
  close(bars[3].w / bars[2].w, 7800 / 2500, 0.02, 'iron / glass'); close(bars[1].w / bars[0].w, 1000 / 800, 0.05, 'water / oil');
  close(bars[4].w, 8900 * 200 / 9000, 0.06);
  assert.ok(bars[4].w <= 200, '9000 would fill 200 px');
});

test('pebble drawing: 50 mL to 70 mL in 1,4 px per mL, ellipse area = 20 mL of cylinder area', () => {
  const ch = chains.find((c) => /70 − 50/.test(c.items.map((i) => i.svg).join('')) || c.items.some((i) => /V₂ = 70 mL/.test(i.svg)));
  const svg = ch.items.find((i) => /V₂ = 70 mL/.test(i.svg)).svg;
  const water = rects(svg).filter((r) => r.fill === '#bfdbfe').sort((a, b) => a.h - b.h);
  assert.equal(water.length, 2); close(water[0].h, 50 * 1.4, 0.01); close(water[1].h, 70 * 1.4, 0.01);
  assert.equal(water[0].w, water[1].w);
  close((water[1].h - water[0].h) / 1.4, 20, 0.01, 'rise in mL');
  const e = svg.match(/<ellipse\b[^>]*>/)[0], area = Math.PI * +attr(e, 'rx') * +attr(e, 'ry');
  close(area / (water[0].w * 1.4), 20, 0.3, 'pebble volume in mL');
  const t = texts(svg).map((x) => x.s);
  ['V₁ = 50 mL', 'V₂ = 70 mL', 'V = 70 − 50 = 20 cm³'].forEach((s) => assert.ok(t.includes(s), s));
  const weigh = chains.flatMap((c) => c.items).map((i) => texts(i.svg).map((x) => x.s)).find((a) => a.includes('52 g'));
  assert.ok(weigh, 'the scale reads 52 g');
  const calc = chains.flatMap((c) => c.items).map((i) => texts(i.svg).map((x) => x.s)).find((a) => a.includes('D = m/V = 52/20'));
  assert.ok(calc.includes('= 2,6 g/cm³') && calc.includes('= 2600 kg/m³'));
  // arithmetic
  const V = 70 - 50, mass = 52; assert.equal(V, 20); assert.equal(mass / V, 2.6); assert.equal(m.toKgm3(m.density(mass, V)), 2600);
  assert.ok(m.guess(2600).off > 0.2, 'the pebble is none of the substances in the table (an illustrative pebble)');
});

test('summary map: five cells, iron stacks 1/2/3, bar heights 100 px for 9000, halves, 52 g pebble', () => {
  const svg = steps.summary.figure.svg;
  assert.ok(/^<svg\b/.test(svg));
  const r = rects(svg);
  assert.equal(r.filter((x) => x.fill === '#fff' && x.rx === '16').length, 5, 'five cells');
  // cell 1: iron pieces, stacked 1, 2, 3
  const pieces = r.filter((x) => x.fill === FE && x.w === 34 && x.h === 18), byX = {}; pieces.forEach((p) => { byX[p.x] = (byX[p.x] || 0) + 1; });
  same(Object.keys(byX).map(Number).sort((a, b) => a - b).map((x) => byX[x]), [1, 2, 3]);
  // cell 2: bars Zn / Fe / Cu, 100 px per 9000
  const bars = r.filter((x) => x.w === 30 && x.x >= 240 && x.y > 130 && x.y < 244).sort((a, b) => a.x - b.x);
  assert.equal(bars.length, 3);
  [7100, 7800, 8900].forEach((D, i) => close(bars[i].h, D * 100 / 9000, 0.06, 'bar ' + D));
  const t = texts(svg).map((x) => x.s);
  ['Zn', 'Fe', 'Cu', 'D = m/V', '1 g/cm³', '= 1000 kg/m³', '52 g'].forEach((s) => assert.ok(t.includes(s), s));
  // cell 4: the two halves are half the width of the whole
  const whole = r.find((x) => x.fill === FE && x.w === 120 && x.h === 30), half = r.filter((x) => x.fill === FE && x.w === 60 && x.h === 30);
  assert.ok(whole); assert.equal(half.length, 2);
  // the key points and links exist as the spec asks (3 to 6 cards)
  assert.ok(steps.summary.keyPoints.length >= 3 && steps.summary.keyPoints.length <= 6);
  assert.ok(steps.summary.links && steps.summary.links.length >= 1);
});

/* ================= 3. answers ================= */
const correctIndex = (q) => q.options.findIndex((o) => o.correct);
test('hook: the claim is true for pieces of the same size (option 2 of 3)', () => {
  assert.equal(steps.hook.options.length, 3); assert.equal(steps.hook.answer, 1);
  const ratio = m.substance('iron').D / 2700; assert.ok(ratio > 2.8 && ratio < 3, 'nearly three times aluminium (2700, asked in p-calc)');
  assert.ok(/gần gấp 3/.test(steps.hook.reveal.vi) && /nearly three/.test(steps.hook.reveal.en));
});

test('c-same: 142/20 = 355/50 = 7,1 g/cm3 (zinc), the "yes" option is marked correct', () => {
  const q = checkOf('c-same');
  assert.equal(q.options.filter((o) => o.correct).length, 1); assert.equal(correctIndex(q), 0);
  assert.equal(m.density(142, 20), 7.1); assert.equal(m.density(355, 50), 7.1);
  assert.equal(m.density(142, 20), m.density(355, 50));
  assert.ok(/7,1/.test(q.options[0].feedback.vi) && /7\.1/.test(q.options[0].feedback.en), 'the feedback states 7,1');
  q.options.forEach((o) => assert.ok(!/7[,.]1/.test(o.text.vi + o.text.en), 'no option works it out for the child'));
  assert.ok(/142/.test(q.prompt.vi) && /20/.test(q.prompt.vi) && /355/.test(q.prompt.vi) && /50/.test(q.prompt.vi));
});

test('c-units: 0,79 g/cm3 = 790 kg/m3 and the distractors are the wrong powers of ten', () => {
  const q = checkOf('c-units');
  assert.equal(q.options.filter((o) => o.correct).length, 1); assert.equal(correctIndex(q), 0);
  assert.equal(m.toKgm3(0.79), 790); close(m.toGcm3(0.79), 0.00079); close(0.79 * 100, 79);
  assert.ok(q.prompt.vi.includes('0,79 g/cm³') && q.prompt.en.includes('0.79 g/cm³'));
  assert.ok(m.TABLE.every((s) => s.D !== 790), 'not a number of the widget table');
  const nums = q.options.map((o) => (o.text.vi.match(/\d[\d,]*/) || [''])[0]);
  same(nums, ['790', '0,00079', '79']);
  assert.equal(new Set(nums).size, 3);
});

test('p-calc: V = 2 x 5 x 4 = 40 cm3, D = 108/40 = 2,7 g/cm3 = 2700 kg/m3; common errors differ from the answer', () => {
  const q = practiceOf('p-calc');
  const V = 2 * 5 * 4; assert.equal(V, 40);
  assert.equal(q.answer, m.toKgm3(m.density(108, V))); assert.equal(q.answer, 2700);
  assert.equal(q.answer, 2700, 'aluminium'); assert.ok(m.TABLE.every((s) => s.D !== q.answer), 'the widget table does not show the answer');
  assert.ok(q.tolerance >= 0 && q.tolerance < 100, 'tolerance does not swallow the common errors');
  same(q.commonErrors.map((e) => e.value), [2.7, 0.37, 0.0027, 4320]);
  close(40 / 108, 0.37, 0.005); close(108 * 40, 4320); close(2.7 / 1000, 0.0027, 1e-12); close(108 / 40, 2.7);
  q.commonErrors.forEach((e) => assert.ok(Math.abs(e.value - q.answer) > q.tolerance, 'error ' + e.value + ' must not count as correct'));
  assert.equal(new Set(q.commonErrors.map((e) => e.value)).size, q.commonErrors.length);
});

test('p-same-mass: V = m/D, so 1 kg of zinc (7100) displaces more water than 1 kg of copper (8900)', () => {
  const q = practiceOf('p-same-mass');
  assert.equal(q.options.filter((o) => o.correct).length, 1); assert.equal(correctIndex(q), 0);
  const vZn = 1000 / 7.1, vCu = 1000 / 8.9;
  assert.ok(vZn > vCu);
  close(vZn, 141, 0.5); close(vCu, 112, 0.5);
  assert.ok(q.options[0].feedback.vi.includes('7100') && q.options[0].feedback.vi.includes('8900'));
});

test('a-ring: D = 21/2 = 10,5 g/cm3 matches silver (10,5), not gold (19,3); a gold ring of 2 cm3 would be 38,6 g', () => {
  const q = applyOf('a-ring');
  assert.equal(q.options.filter((o) => o.correct).length, 1); assert.equal(correctIndex(q), 0);
  assert.equal(m.density(21, 2), 10.5); assert.notEqual(m.density(21, 2), 19.3);
  close(19.3 * 2, 38.6, 1e-9);
  ['21', '2 cm', '19,3', '10,5'].forEach((s) => assert.ok(q.prompt.vi.includes(s), 'prompt has ' + s));
  q.options.forEach((o) => assert.ok(!/10[,.]5/.test(o.text.vi + o.text.en), 'no option works it out for the child')); assert.ok(q.options[0].feedback.vi.includes('10,5') && q.options[0].feedback.vi.includes('19,3') && q.options[0].feedback.vi.includes('38,6'));
});

test('a-bottle: 1,5 litres of oil have the mass of 1200 mL of water; 300 mL is what is poured out', () => {
  const q = applyOf('a-bottle');
  assert.equal(q.options.filter((o) => o.correct).length, 1); assert.equal(correctIndex(q), 0);
  assert.ok(q.prompt.vi.includes('1,5 lít') && q.prompt.vi.includes('800 kg/m³'));
  const mL = 1500, oil = mL * m.toGcm3(m.substance('oil').D), left = oil / m.toGcm3(m.substance('water').D);
  close(oil, 1200); close(left, mL * m.substance('oil').D / m.substance('water').D); close(left, 1200);
  same(q.options.map((o) => numbersIn(o.text.vi)[0]), [left, mL - left, 1350]);
  assert.ok(1350 > left && 1350 < mL, 'the third option is still too heavy');
  q.options.forEach((o) => { const v = numbersIn(o.text.vi)[0]; assert.equal(!!o.correct, Math.abs(v * 1 - oil) < 1e-9); });
  assert.ok(!numbersIn(q.prompt.vi).includes(left), 'the answer is not a number of the question');
});

test('a-tank: 50 x 30 x 40 = 60 000 cm3 of water = 60 000 g = 60 kg; common errors are not the answer', () => {
  const q = applyOf('a-tank');
  const V = 50 * 30 * 40; assert.equal(V, 60000);
  const kg = V * m.toGcm3(m.substance('water').D) / 1000; assert.equal(kg, 60);          // 1 g per cm3, grams to kilograms
  assert.equal(q.answer, 60);
  close(V / 1e6 * 1000, 60, 1e-9, '0,06 m3 x 1000 kg/m3');
  same(q.commonErrors.map((e) => e.value), [60000, 60000000, 0.06]);
  close(V / 1e6, 0.06); assert.equal(V * 1000, 60000000);
  same(numbersIn(q.prompt.vi).slice(0, 4), [50, 30, 40, 1000]);
  assert.ok(!/60 ?000|0,06|60 lít/.test(q.wrongFeedback.vi) && !/60 ?000|0\.06|60 litres/.test(q.wrongFeedback.en), 'the hint does not do the conversion');
  q.commonErrors.forEach((e) => assert.ok(Math.abs(e.value - q.answer) > q.tolerance, String(e.value)));
});

test('pebble: m = 52 g, V = 70 - 50 = 20 cm3, D = 2,6 g/cm3 = 2600 kg/m3 (read from the lesson text too)', () => {
  const texts_ = chains.flatMap((c) => c.items).map((i) => i.text.vi).join(' ');
  assert.ok(/52/.test(texts_) && /50 mL/.test(texts_) && /70 mL/.test(texts_) && /20 cm³/.test(texts_));
  assert.ok(/2,6 g\/cm³ = 2600 kg\/m³/.test(texts_));
  const V = 70 - 50; assert.equal(V, 20); assert.equal(m.density(52, V), 2.6); assert.equal(m.toKgm3(2.6), 2600);
});

test('all single-answer questions have exactly one correct option, all numeric answers are finite', () => {
  const qs = [...steps.practice.questions, ...steps.apply.questions, ...blocks.filter((b) => b.type === 'check').map((b) => b.question)];
  qs.forEach((q) => {
    if (q.type === 'mcq') assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    if (q.type === 'numeric') { assert.ok(Number.isFinite(q.answer), q.id); (q.commonErrors || []).forEach((e) => assert.ok(Number.isFinite(e.value), q.id)); }
  });
  assert.equal(new Set(qs.map((q) => q.id)).size, qs.length, 'unique ids');
});

test('p-steps: the only possible order for a liquid (empty m1, pour V, full m2, m2 - m1, m/V)', () => {
  const q = practiceOf('p-steps'), needs = [[], [], ['m₁', 'V'], ['m₁', 'm₂'], ['m', 'V']];
  assert.equal(q.items.length, 5);
  ['vi', 'en'].forEach((l) => {
    const it = q.items.map((i) => i.text[l]);
    assert.ok(/m₁$/.test(it[0]) && /100 mL/.test(it[1]) && /\(V\)/.test(it[1]) && /m₂$/.test(it[2]) && /m = m₂ − m₁$/.test(it[3]) && /D = m\/V$/.test(it[4]), it.join(' / '));
    assert.match(it[1], l === 'vi' ? /bình vừa cân/ : /that cylinder/, 'pouring comes after weighing the empty cylinder');
  });
  assert.equal(needs.length, q.items.length);
  const chain = chains.flatMap((c) => c.items).map((i) => i.text.vi).join(' ');
  assert.ok(!/m₁|m₂|dầu ăn vào bình/.test(chain), 'the chain measures a pebble, not a liquid');
});

test('p-cut: water on the pebble makes the calculated D too big (54 g instead of 52 g over the same 20 cm3)', () => {
  const q = practiceOf('p-cut'), V = 20, dry = 52, wet = dry + 2;
  assert.equal(correctIndex(q), 0); assert.ok(m.density(wet, V) > m.density(dry, V));
  assert.match(q.options[0].text.vi, /^Lớn hơn/); assert.match(q.options[0].text.en, /^Bigger/);
});

test('p-error and p-sort: equal masses with different volumes; pouring out half of the water', () => {
  const e = practiceOf('p-error'); assert.equal(correctIndex(e), 0);
  assert.ok(m.density(1000, 1000 / 7.8) > m.density(1000, 10000), 'same 1 kg, different V, different D');
  assert.ok(!/D nhỏ hơn|smaller D/.test(JSON.stringify(e)), 'does not give away p-same-mass');
  const s = practiceOf('p-sort'); same(s.items.map((i) => i.bucket), ['half', 'half', 'same', 'same', 'same']); same(s.buckets.map((b) => b.id), ['half', 'same']);
  const full = 500, left = full / 2; assert.equal(left, 250); assert.ok(s.prompt.vi.includes('500 mL') && s.items[1].feedback.vi.includes('250 mL') && s.items[4].feedback.vi.includes('500 mL'));
  assert.equal(m.density(left, left), m.density(full, full));
});

test('a-connect: the picture asks "per what?" and does not print the unit of volume', () => {
  const q = applyOf('a-connect'), words = svgWords(q.figure.svg, 'vi') + svgWords(q.figure.svg, 'en') + q.figure.alt.vi + q.figure.alt.en + steps.summary.links.map((l) => l.note.vi + l.note.en).join('');
  assert.equal(correctIndex(q), 0); assert.ok(/đưa về cái gì\?/.test(words) && /per what\?/.test(words));
  assert.doesNotMatch(words, /đơn vị|unit/);
});

/* Nguồn mở đợt 3 nhóm O (12/12/2026): PhET "Density" (CC BY-NC 4.0), chỉ lấy ý. */
test('nguồn mở đợt 3: same 40 cm³ swapped from glass to copper weighs 8,9 × 40 = 356 g; picture hides 356', () => {
  assert.equal(lesson.version, 6);
  const P = steps.practice.questions.map((q) => q.id);
  assert.equal(P[P.indexOf('p-same-mass') + 1], 'p8-den-whatif-swap-copper');
  assert.ok(P.length <= 8);
  const q = practiceOf('p8-den-whatif-swap-copper');
  assert.equal(q.kind, 'what-if');
  close(2.5 * 40, 100, 1e-9);
  close(m.toGcm3(m.substance('copper').D) * 40, 356, 1e-9);
  close(40 / 8.9, 4.49, 0.01);
  assert.equal(q.options.filter((o) => o.correct).length, 1);
  assert.equal(q.options.find((o) => o.correct).text.vi, '356 g');
  assert.equal(q.options.filter((o) => !o.correct).map((o) => o.text.vi).join('|'), '100 g|khoảng 4,5 g');
  const svg = q.figure.svg;
  assert.doesNotMatch(svg, /356/);
  const blocksDrawn = [...svg.matchAll(/<rect x="(\d+)" y="100" width="(\d+)" height="(\d+)"/g)];
  assert.equal(blocksDrawn.length, 2); assert.equal(blocksDrawn[0][2], blocksDrawn[1][2]); assert.equal(blocksDrawn[0][3], blocksDrawn[1][3]);
  ['>100 g<', '>? g<', '>thuỷ tinh<', '>2,5 g/cm³<', '>đồng<', '>8,9 g/cm³<'].forEach((t) => assert.ok(svg.includes(t), t));
  [...svg.matchAll(/<text([^>]*)>/g)].forEach((t) => {
    if (/class="en"/.test(t[1])) return;
    assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= 21, t[0]);
  });
});

/* ================= Rule 91 on every figure and widget state. Text width = 0.55 x size x characters; VI and shared text >= 21, EN >= 18
 * at width 400; 2 px from all four edges; nested <g translate> measured; no two labels on top of each other in VI, EN or VI+EN mode (in EN
 * mode css lifts the English line to the Vietnamese place); no drawn stroke or shape edge through a label; text shared by both languages
 * carries no vi/en class (css hides it otherwise). ===== */
const VN = /[ăâđêôơưáàảãạắằẳẵặấầẩẫậéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ]/i;
const UNITS = /\b(?:cm|kg|mL|Pa|Zn|Fe|Cu)\b/g;
const tagAttr = (tag, k) => { const r = tag.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return r ? r[1] : null; };
const tagNum = (tag, k, d) => { const v = parseFloat(tagAttr(tag, k)); return Number.isNaN(v) ? d : v; };
function segment(a, b) {
  const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2));
  return Array.from({ length: n + 1 }, (_, i) => [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]);
}
function pathPoints(d) {   // absolute M L Q Z and relative l
  const out = []; let at = [0, 0], start = [0, 0];
  for (const c of d.matchAll(/([A-Za-z])([^A-Za-z]*)/g)) {
    const v = (c[2].match(/-?\d+(?:\.\d+)?/g) || []).map(Number), k = c[1];
    if (k === 'M') { at = start = [v[0], v[1]]; }
    else if (k === 'L' || k === 'l') for (let i = 0; i < v.length; i += 2) { const to = k === 'L' ? [v[i], v[i + 1]] : [at[0] + v[i], at[1] + v[i + 1]]; out.push(...segment(at, to)); at = to; }
    else if (k === 'Q') { for (let i = 0; i <= 10; i++) { const t = i / 10, s = 1 - t; out.push([0, 1].map((j) => s * s * at[j] + 2 * s * t * v[j] + t * t * v[2 + j])); } at = [v[2], v[3]]; }
    else if (k === 'Z' || k === 'z') { out.push(...segment(at, start)); at = start; }
    else assert.fail('path command ' + k + ' is not measured');
  }
  return out;
}
function outline(kind, tag) {   // points at most 2 px apart along the drawn edge
  if (kind === 'line') return segment([tagNum(tag, 'x1', 0), tagNum(tag, 'y1', 0)], [tagNum(tag, 'x2', 0), tagNum(tag, 'y2', 0)]);
  if (kind === 'path') return pathPoints(tagAttr(tag, 'd'));
  if (kind === 'rect') {
    const x = tagNum(tag, 'x', 0), y = tagNum(tag, 'y', 0), w = tagNum(tag, 'width', 0), h = tagNum(tag, 'height', 0), c = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
    return c.flatMap((a, i) => segment(a, c[(i + 1) % 4]));
  }
  if (kind === 'circle' || kind === 'ellipse') {
    const rx = tagNum(tag, kind === 'circle' ? 'r' : 'rx', 0), ry = tagNum(tag, kind === 'circle' ? 'r' : 'ry', 0);
    return Array.from({ length: 180 }, (_, i) => [tagNum(tag, 'cx', 0) + rx * Math.cos(i * Math.PI / 90), tagNum(tag, 'cy', 0) + ry * Math.sin(i * Math.PI / 90)]);
  }
  const p = tagAttr(tag, 'points').trim().split(/\s+/).map((s) => s.split(',').map(Number));
  return p.flatMap((a, i) => (i + 1 < p.length ? segment(a, p[i + 1]) : kind === 'polygon' ? segment(a, p[0]) : [a]));
}
const decode = (s) => s.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
function checkRule91Svg(svg, where) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': missing viewBox');
  const W = +vb[1], H = +vb[2];
  assert.doesNotMatch(svg, /NaN|undefined|&amp;amp;|<tspan/, where + ': broken or unmeasured markup');
  assert.ok(W <= 400, where + ': viewBox width ' + W);
  const shapes = [], texts = [], stack = [{ x: 0, y: 0, bi: 0 }]; let biId = 0, order = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<(rect|line|circle|ellipse|polygon|polyline|path)\b([^>]*?)(?:\/>|><\/\2>)|<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const top = stack[stack.length - 1]; order++;
    if (tok[0] === '</g>') { stack.pop(); assert.ok(stack.length, where + ': extra </g>'); continue; }
    if (tok[1] !== undefined) {
      const t = { x: top.x, y: top.y, bi: (tagAttr(tok[1], 'class') || '').split(' ').includes('bi-svg') ? ++biId : top.bi }, tr = tagAttr(tok[1], 'transform');
      if (tr) { const v = /^translate\(\s*(-?[\d.]+)[\s,]*(-?[\d.]+)?\s*\)$/.exec(tr); assert.ok(v, where + ': ' + tr + ' is not measured'); t.x += +v[1]; t.y += +(v[2] || 0); }
      stack.push(t); continue;
    }
    if (tok[2]) {
      assert.equal(tagAttr(tok[3], 'transform'), null, where + ': a transform on a shape is not measured');
      const p = outline(tok[2], tok[3]).map((v) => [top.x + v[0], top.y + v[1]]), xs = p.map((v) => v[0]), ys = p.map((v) => v[1]), fill = tagAttr(tok[3], 'fill');
      shapes.push({ order, kind: tok[2], p, l: Math.min(...xs), r: Math.max(...xs), t: Math.min(...ys), b: Math.max(...ys), solid: tok[2] === 'rect' && fill && fill !== 'none' && tagAttr(tok[3], 'opacity') === null });
      continue;
    }
    const txt = decode(tok[5]).trim(); if (!txt) continue;
    const cls = (tagAttr(tok[4], 'class') || '').split(' '), fs = tagNum(tok[4], 'font-size', 0), w = txt.length * 0.55 * fs, x = top.x + tagNum(tok[4], 'x', 0), y = top.y + tagNum(tok[4], 'y', 0);
    const an = tagAttr(tok[4], 'text-anchor') || 'start', l = an === 'middle' ? x - w / 2 : an === 'end' ? x - w : x;
    texts.push({ txt, y, fs, l, r: l + w, t: y - 0.76 * fs, b: y + 0.2 * fs, vi: cls.includes('vi'), en: cls.includes('en'), bi: top.bi });
  }
  assert.equal(stack.length, 1, where + ': missing </g>');
  assert.equal(texts.length, (svg.match(/<text\b[^>]*>[^<]*\S[^<]*<\/text>/g) || []).length, where + ': every label is measured');
  const lifted = [];
  for (let id = 1; id <= biId; id++) {
    const mine = texts.filter((t) => t.bi === id), v = mine.find((t) => t.vi), e = mine.find((t) => t.en);
    if (!v && !e) { assert.ok(mine.length <= 1, where + ': shared label'); continue; }
    assert.ok(v && e, where + ': label without both languages "' + (v || e).txt + '"');
    assert.notEqual(v.txt, e.txt, where + ': same text twice "' + v.txt + '" (the vi class hides it in EN mode)');
    const up = e.y - v.y; e.up = up;
    lifted.push(Object.assign({}, e, { y: v.y, t: e.t - up, b: e.b - up }));
  }
  const name = (t) => where + ' "' + t.txt + '"';
  const checkStroke = (t) => {
    const back = Math.max(0, ...shapes.filter((s) => s.solid && s.l <= t.l && s.r >= t.r && s.t <= t.t && s.b >= t.b).map((s) => s.order));
    const hit = shapes.find((s) => s.order > back && s.p.some((v) => v[0] > t.l + 1 && v[0] < t.r - 1 && v[1] > t.t + 1 && v[1] < t.b - 1));
    assert.ok(!hit, name(t) + ': text over a drawn ' + (hit && hit.kind));
  };
  texts.forEach((t) => {
    assert.ok(t.fs >= (t.en ? 18 : 21) - 1e-6, name(t) + ': font-size ' + t.fs);
    if (t.vi || t.en) assert.ok(t.bi, name(t) + ': vi/en class outside bi-svg');
    else assert.ok(!(VN.test(t.txt) || /\d[,.]\d/.test(t.txt) || /[a-z]{2}/.test(t.txt.replace(UNITS, ''))), name(t) + ': needs two languages');
    if (t.en) assert.ok(!VN.test(t.txt) && !/\d,\d/.test(t.txt), name(t) + ': Vietnamese in EN');
    if (t.vi) assert.ok(!/\d\.\d/.test(t.txt), name(t) + ': decimal point in VI');
    assert.ok(t.l >= 2 && t.r <= W - 2, name(t) + ': canvas overflow [' + t.l.toFixed(1) + ', ' + t.r.toFixed(1) + ']');
    assert.ok(t.t >= 2 && t.b <= H - 2, name(t) + ': vertical overflow [' + t.t.toFixed(1) + ', ' + t.b.toFixed(1) + '] of ' + H);
    checkStroke(t);
  });
  lifted.forEach(checkStroke);
  const shared = texts.filter((t) => !t.vi && !t.en), modes = { vi: texts.filter((t) => !t.en), en: shared.concat(lifted), both: texts };
  Object.keys(modes).forEach((m) => modes[m].forEach((a, i) => modes[m].slice(i + 1).forEach((b) => {
    assert.ok(a.r <= b.l + 1 || b.r <= a.l + 1 || a.b <= b.t + 1 || b.b <= a.t + 1, where + ' (' + m + '): label overlap "' + a.txt + '" x "' + b.txt + '"');
  })));
  return texts;
}
function rule91Negatives() {
  const svg = (inner, w) => '<svg viewBox="0 0 ' + (w || 400) + ' 120">' + inner + '</svg>';
  const text = (x, y, s, extra, size) => '<text x="' + x + '" y="' + y + '" ' + (extra || 'text-anchor="middle"') + ' font-size="' + (size || 21) + '">' + s + '</text>';
  const pair = (enSize, enY, viSize, vi, en) => '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="' + (viSize || 21) + '">' + (vi || 'nồi nhôm') + '</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">' + (en || 'big pot') + '</text></g>';
  const bad = (s, re) => assert.throws(() => checkRule91Svg(s, 'neg'), re);
  checkRule91Svg(svg('<rect width="400" height="120" fill="#fff"/><g transform="translate(100 10)">' + pair(18, 65) + '</g>' + text(40, 40, '5 kg')), 'pos');
  bad(svg(text(385, 56, '5 kg')), /canvas overflow/);
  bad(svg(text(15, 56, '5 kg')), /canvas overflow/);
  bad(svg(text(200, 14, '5 kg')), /vertical overflow/);
  bad(svg(text(200, 117, '5 kg')), /vertical overflow/);
  bad(svg('<g transform="translate(180,0)"><g transform="translate(190 0)">' + text(5, 56, '5 kg', 'text-anchor="start"') + '</g></g>'), /canvas overflow/);
  bad(svg('<g transform="scale(0.8)">' + text(200, 56, 'm') + '</g>'), /not measured/);
  bad(svg(text(200, 56, 'm', '', 20)), /font-size 20/);
  bad(svg(pair(17, 65)), /font-size 17/);
  bad(svg(pair(18, 65, 20)), /font-size 20/);
  bad(svg(text(200, 56, '5 g') + text(210, 62, '7 g')), /\(vi\): label overlap/);
  bad(svg(pair(18, 65) + text(100, 72, '5 g')), /\(both\): label overlap/);
  bad(svg(pair(18, 65, 21, 'sắt', 'solid iron') + text(140, 40, '5 g')), /\(en\): label overlap/);
  bad(svg(text(200, 56, '5 g') + '<line x1="180" y1="20" x2="220" y2="90"/>'), /over a drawn line/);
  bad(svg('<polygon points="200,10 100,110 300,110"/>' + text(160, 56, 'D')), /over a drawn polygon/);
  bad(svg('<path d="M180,20 L200,50 L180,90" fill="none"/>' + text(200, 56, '5 g')), /over a drawn path/);
  bad(svg('<rect x="180" y="20" width="40" height="80" fill="#fff"/>' + text(200, 56, '500 g')), /over a drawn rect/);
  bad(svg(pair(18, 65, 21, 'D = m/V', 'D = m/V')), /same text twice/);
  bad(svg('<text class="vi" x="200" y="56" text-anchor="middle" font-size="21">m</text>'), /outside bi-svg/);
  bad(svg(text(200, 56, 'sắt')), /needs two languages/);
  bad(svg(text(200, 56, '3,0 N')), /needs two languages/);
  bad(svg(text(200, 56, '5 g'), 480), /width 480/);
}
function allSvgs(root_) {
  const figs = [];
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    Object.keys(v).forEach((k) => {
      if (typeof v[k] === 'string' && v[k].startsWith('<svg')) { if (!isPhoto(v[k])) figs.push([trail + '.' + k, v[k]]); }
      else walk(v[k], trail + '.' + ((v[k] && v[k].id) || k));
    });
  })(root_, 'steps');
  return figs;
}

/* ================= The widget with the app's own js/components.js (addEventListener(k.slice(2))) and js/svg.js on a small DOM ===== */
function makeDoc() {
  function El(tag) { this.tag = tag; this.attrs = {}; this.children = []; this.ls = {}; this.className = ''; this.own = ''; this.style = {}; this.parentNode = null; }
  El.prototype = {
    get firstChild() { return this.children[0] || null; },
    get textContent() { return this.own + this.children.map((c) => c.textContent).join(''); },
    set textContent(v) { this.own = String(v); this.children = []; },
    get disabled() { return 'disabled' in this.attrs; }, set disabled(v) { if (v) this.attrs.disabled = ''; else delete this.attrs.disabled; },
    setAttribute(k, v) { this.attrs[k] = String(v); if (k === 'class') this.className = String(v); },
    getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; },
    addEventListener(k, f) { (this.ls[k] = this.ls[k] || []).push(f); },   // case-sensitive, as in a browser
    appendChild(c) { if (c.tag === '#frag') { c.children.slice().forEach((x) => this.appendChild(x)); return c; } if (c.parentNode) c.parentNode.removeChild(c); this.children.push(c); c.parentNode = this; return c; },
    removeChild(c) { this.children = this.children.filter((x) => x !== c); c.parentNode = null; return c; },
    click() { if (this.disabled) return false; (this.ls.click || []).forEach((f) => f({ type: 'click', target: this, currentTarget: this })); return true; },   // a disabled button sends no click
    all(pred, out) { out = out || []; if (pred(this)) out.push(this); this.children.forEach((c) => c.all(pred, out)); return out; },
    text(lang) { return this.className.split(' ').includes(lang === 'vi' ? 'en' : 'vi') ? '' : this.own + this.children.map((c) => c.text(lang)).join(''); },
    html() { return this.tag[0] === '#' ? this.own : '<' + this.tag + Object.keys(this.attrs).map((k) => ' ' + k + '="' + this.attrs[k] + '"').join('') + '>' + this.own + this.children.map((c) => c.html()).join('') + '</' + this.tag + '>'; }
  };
  return { head: new El('head'), getElementById: () => null, createElement: (t) => new El(t), createElementNS: (_, t) => new El(t),
    createTextNode: (s) => { const n = new El('#text'); n.own = String(s); return n; }, createDocumentFragment: () => new El('#frag') };
}
/** Mounts the lesson's widget; edit(source) lets a negative case break the file first. */
function mount(edit) {
  const env = load({ lessons: [ID] }), K = env.KL, calls = [], wid = K.lessons[ID].steps.explore.widget;
  env.ctx.document = makeDoc();
  ['js/i18n.js', 'js/svg.js', 'js/components.js'].forEach(env.run);
  let src = fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'widgets.js'), 'utf8');
  if (edit) { const changed = edit(src); assert.notEqual(changed, src, 'the negative case edits the file'); src = changed; }
  delete K.widgets[wid];   // registerWidget keeps the first one
  vm.runInContext(src, env.ctx, { filename: 'widgets.js' });
  const host = env.ctx.document.createElement('div');
  K.widgets[wid](host, { done: (t) => calls.push(t) });
  const role = (r) => host.all((e) => e.getAttribute('data-role') === r && /^(div|button|ol)$/.test(e.tag));   // controls and text, not the drawing
  return { host, calls, role,
    buttons: () => host.all((e) => e.tag === 'button'),
    button: (r, v) => { const b = v === undefined ? role(r)[0] : role(r)[0].all((e) => e.getAttribute('data-value') === String(v))[0]; assert.ok(b && b.tag === 'button', 'button ' + r + ' ' + v); return b; },
    click(r, v) { return this.button(r, v).click(); },
    svg: () => host.all((e) => e.tag === 'svg')[0].html(),
    says: (lang) => host.all((e) => /\bwk-(value|msg)\b|\bfb\b/.test(e.className) || e.tag === 'li').map((e) => e.text(lang)).join(' | ') };
}

/* ================= Reading order: what a pupil has already seen before each question ================= */
function svgWords(svg, lang) {
  return [...svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)].filter((r) => tagAttr(r[1], 'class') !== (lang === 'vi' ? 'en' : 'vi')).map((r) => decode(r[2])).join(' · ');
}
function wordsIn(v, lang) {
  const out = [];
  (function walk(o) {
    if (o == null) return;
    if (typeof o === 'string') { if (o.startsWith('<svg')) out.push(svgWords(o, lang)); return; }
    if (typeof o !== 'object') return;
    if (typeof o[lang] === 'string') { out.push(o[lang]); return; }
    Object.keys(o).forEach((k) => walk(o[k]));
  })(v);
  return out.join(' · ');
}
/** Scenes in the order of the app: hook, explore + widget states, chain links, callouts, checks, summary, practice, apply. */
function scenes(L, states, lang) {
  const S = L.steps, out = [], add = (name, v, q) => out.push({ name, text: typeof v === 'string' ? v : wordsIn(v, lang), q: q || null });
  add('hook', S.hook); add('explore', [S.explore.intro, S.explore.tasks]);
  states.forEach((s, i) => add('widget state ' + i, s[lang]));
  S.why.blocks.forEach((b, i) => { if (b.type === 'chain') b.items.forEach((it, j) => add('chain ' + i + '.' + (j + 1), it)); else add(b.question ? b.question.id : 'why ' + i, b.question || b, b.question); });
  S.summary.keyPoints.forEach((k, i) => add('key point ' + (i + 1), k)); add('summary', [S.summary.figure, S.summary.links]);
  S.practice.questions.concat(S.apply.questions).forEach((q) => add(q.id, q, q));
  return out;
}
/** Lower case, decimal point, no blanks inside a number, and one spelling per unit. */
const plain = (s) => s.replace(/\*\*/g, '').replace(/(\d),(\d)/g, '$1.$2').replace(/(\d)[ \u00a0](?=\d{3}(?!\d))/g, '$1').replace(/\s+/g, ' ').toLowerCase().replace(/(\d) (?:litres?|lít)/g, '$1 l');
const measures = (s) => new Set([...plain(s).matchAll(/(?<![\d.])(\d+(?:\.\d+)?) (g\/cm³|kg\/m³|g\/ml|n\/kg|cm³|cm²|m³|m²|cm|ml|kg|pa|g|n|l|m)(?![a-z0-9³²\/à-ỹ])/g)].map((r) => r[1] + ' ' + r[2]));
/** Questions whose result (RESULT[id], a measure), whose right option, or whose whole set of given measures was already seen earlier. */
function seenBefore(L, states, RESULT) {
  const bad = [];
  ['vi', 'en'].forEach((lang) => {
    const list = scenes(L, states, lang);
    list.forEach((sc, i) => {
      if (!sc.q) return;
      const own = sc.q.prompt[lang] + ' · ' + (sc.q.figure && !isPhoto(sc.q.figure.svg) ? svgWords(sc.q.figure.svg, lang) + ' · ' + sc.q.figure.alt[lang] : '');
      const given = [...measures(own)], right = sc.q.options ? plain(sc.q.options.find((o) => o.correct).text[lang]) : null;
      list.slice(0, i).forEach((old) => {
        const seen = measures(old.text);
        (RESULT[sc.q.id] || []).forEach((r) => { if (seen.has(r)) bad.push(lang + ' ' + sc.q.id + ': result ' + r + ' already in ' + old.name); });
        if (right && right.length > 8 && plain(old.text).includes(right)) bad.push(lang + ' ' + sc.q.id + ': right option already in ' + old.name);
        if (given.length >= 2 && given.every((g) => seen.has(g))) bad.push(lang + ' ' + sc.q.id + ': data ' + given.join(', ') + ' already in ' + old.name);
      });
    });
  });
  return bad;
}
const wordCount = (s) => s.split(/\s+/).filter(Boolean).length;
const numbersIn = (s) => [...plain(s).matchAll(/(?<![\d.])\d+(?:\.\d+)?/g)].map((r) => Number(r[0]));
function checkWording(L, places, longest) {
  const qs = L.steps.why.blocks.filter((b) => b.question).map((b) => b.question).concat(L.steps.practice.questions, L.steps.apply.questions), sorted = (a) => a.sort((x, y) => x - y);
  assert.deepEqual(Object.fromEntries(qs.filter((q) => q.options).map((q) => [q.id, q.options.map((o) => (o.correct ? 1 : 0)).join('')])), places, 'right options at their places');
  qs.forEach((q) => {
    assert.deepEqual(sorted(numbersIn(q.prompt.vi)), sorted(numbersIn(q.prompt.en)), q.id + ' same numbers in VI and EN');
    assert.ok(wordCount(q.prompt.vi) <= longest && wordCount(q.prompt.en) <= longest + 10, q.id + ' prompt ' + wordCount(q.prompt.vi) + '/' + wordCount(q.prompt.en));
    (q.options || q.items || []).forEach((o, i) => assert.deepEqual(sorted(numbersIn(o.text.vi)), sorted(numbersIn(o.text.en)), q.id + ' option ' + i));
    if (q.options) ['vi', 'en'].forEach((l) => { assert.equal(new Set(q.options.map((o) => o.text[l])).size, q.options.length, q.id); q.options.forEach((o) => assert.ok(o.feedback && o.feedback[l], q.id + ' feedback')); });
  });
}

/* ================= 4. the widget, played with real events ================= */
const TASKS = steps.explore.tasks.map((t) => t.id);
const measureBlock = (w, id) => { w.click('block', id); w.click('weigh'); w.click('drop'); };
/** Every state a pupil can see: each block waiting, on the scale, in the water, and after each guess. */
function widgetStates(w, visit) {
  visit();
  m.BLOCKS.forEach((b) => {
    w.click('block', b.id); visit(); w.click('weigh'); visit(); w.click('drop'); visit();
    ['titanium', 'iron', 'copper'].forEach((s) => { w.click('guess', s); visit(); });
  });
}
test('widget p8-density/lab: each task as its text says, nothing for anything less', () => {
  same(TASKS, ['measure', 'equal-v', 'same', 'guess']);
  assert.ok(steps.explore.tasks.every((t) => t.auto === true));
  const w = mount(); same(w.calls, [], 'nothing is done on opening');
  w.click('block', 1); w.click('weigh'); same(w.calls, [], 'weighing alone is not measuring');
  assert.match(w.svg(), />45 g</);
  w.click('drop'); same(w.calls, ['measure']); assert.match(w.says('vi'), /D = 45 : 10 = 4,5 g\/cm³ = 4500 kg\/m³/); assert.match(w.says('en'), /D = 45 \/ 10 = 4\.5 g\/cm³ = 4500 kg\/m³/);
  w.click('guess', 'titanium');
  measureBlock(w, 2); w.click('guess', 'iron'); same(w.calls, ['measure'], 'two blocks, two right guesses');
  measureBlock(w, 3); same(w.calls, ['measure', 'equal-v'], 'blocks 1, 2 and 3 measured');
  w.click('guess', 'copper'); same(w.calls, ['measure', 'equal-v', 'guess'], 'three right guesses');
  measureBlock(w, 4); same(w.calls, ['measure', 'equal-v', 'guess', 'same'], 'blocks 1 and 4 have the same D');
  widgetStates(w, () => {}); assert.equal(w.calls.length, 4, 'each task is reported once');

  /* not what the text says: no tick */
  const n = mount();
  assert.equal(n.click('drop'), false, 'the cylinder comes after the scale'); assert.equal(n.click('guess', 'iron'), false, 'no guess before measuring'); same(n.calls, []);
  measureBlock(n, 1); measureBlock(n, 5); measureBlock(n, 6); same(n.calls, ['measure'], '1, 5, 6: three different substances, not the blocks 1, 2, 3');
  [1, 5, 6].forEach((id) => { measureBlock(n, id); n.click('guess', m.block(id).sub === 'iron' ? 'copper' : 'iron'); }); same(n.calls, ['measure'], 'wrong guesses do not count');
  [1, 1, 1].forEach((id) => { measureBlock(n, id); n.click('guess', 'titanium'); }); same(n.calls, ['measure'], 'the same block three times is one block');

  /* negative: onClick never fires in the app */
  const broken = mount((s) => s.replace(/\bonclick:/g, 'onClick:'));
  measureBlock(broken, 1); same(broken.calls, []);
});

test('widget: buttons keep their identity, tell their state, and every message is true', () => {
  const w = mount(), before = w.buttons(), S = w.role('block')[0];
  assert.equal(before.length, 6 + 2 + 3); assert.match(S.className, /\bwk-seg\b/); assert.ok(S.getAttribute('aria-label') && w.role('guess')[0].getAttribute('aria-label'));
  widgetStates(w, () => {
    const vi = w.says('vi').replace(/Khối \d: m = [^|]*/g, ''), en = w.says('en'), on = S.children.filter((b) => b.getAttribute('aria-pressed') === 'true'); assert.equal(on.length, 1);
    S.children.concat(w.role('guess')[0].children).forEach((b) => assert.match(b.getAttribute('aria-pressed'), /^(true|false)$/));
    const b = m.block(+on[0].getAttribute('data-value')), r = m.measure(b.id);
    assert.doesNotMatch(vi, /\d\.\d/); assert.doesNotMatch(en, /\d,\d/);
    if (/D = /.test(vi)) assert.ok(vi.includes('D = ' + b.m + ' : ' + b.V + ' = ' + m.num(r.Dg, 'vi') + ' g/cm³ = ' + r.Dkg + ' kg/m³'), vi);
    const g = w.role('guess')[0].children.filter((x) => x.getAttribute('aria-pressed') === 'true')[0];
    if (g) assert.equal(/Đúng rồi!/.test(vi), g.getAttribute('data-value') === b.sub, vi);
    const drawn = +/data-role="water-level"/.test(w.svg()); assert.equal(drawn, 1);
  });
  const after = w.buttons(); assert.equal(after.length, before.length); after.forEach((b, i) => assert.equal(b, before[i], 'the button in use is not rebuilt'));
});

/* ================= 5. nothing is solved or shown before its question ================= */
const RESULT = { 'c-same': ['7.1 g/cm³'], 'c-units': ['790 kg/m³'], 'p-calc': ['2700 kg/m³', '2.7 g/cm³'], 'p8-den-whatif-swap-copper': ['356 g'], 'a-ring': ['10.5 g/cm³'], 'a-bottle': ['1200 ml', '1200 g'], 'a-tank': ['60 kg', '0.06 m³'], 'p-same-mass': ['141 cm³', '112 cm³'] };
test('no result, right option or whole set of data was seen before its question', () => {
  const L = JSON.parse(JSON.stringify(lesson)), states = [], w = mount();
  widgetStates(w, () => states.push({ vi: w.says('vi') + ' · ' + w.role('table')[0].text('vi') + ' · ' + svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + w.role('table')[0].text('en') + ' · ' + svgWords(w.svg(), 'en') }));
  assert.equal(states.length, 1 + 6 * 6);
  same(seenBefore(L, states, RESULT), []);
  /* aluminium's density in any form before p-calc */
  ['vi', 'en'].forEach((l) => { const list = scenes(L, states, l); list.slice(0, list.findIndex((s) => s.name === 'p-calc')).forEach((s) => assert.doesNotMatch(plain(s.text), /(?<![\d.])2(?:\.7|700)(?!\d)/, s.name)); });
  /* negatives: a result in the widget, the data of a question in a callout, the right option in a callout */
  const has = (list, re) => assert.ok(list.some((x) => re.test(x)), re + ' in ' + JSON.stringify(list.slice(0, 4)));
  has(seenBefore(L, states.concat([{ vi: 'D = 2700 kg/m³', en: 'D = 2700 kg/m³' }]), RESULT), /p-calc: result 2700 kg\/m³ already in widget/);
  const at = L.steps.why.blocks.findIndex((b) => b.type === 'callout'), copy = (text) => { const c = JSON.parse(JSON.stringify(L)); c.steps.why.blocks[at].text = text; return seenBefore(c, states, RESULT); };
  has(copy(practiceOf('p-calc').prompt), /p-calc: data /); has(copy(practiceOf('p-error').options[0].text), /p-error: right option already in why/);
});

test('wording: right options at their places, same numbers in VI and EN, short prompts', () => {
  checkWording(lesson, { 'c-same': '100', 'c-units': '100', 'p-meaning': '100', 'p-cut': '100', 'p-error': '100', 'p-same-mass': '100', 'p8-den-whatif-swap-copper': '100', 'a-ring': '100', 'a-bottle': '100', 'a-connect': '100' }, 42);
});

test('Rule 91: every figure, every widget state, negative self-tests', () => {
  const svgs = allSvgs(steps); assert.ok(svgs.length >= 18, 'lesson figures');
  svgs.forEach(([p, s]) => checkRule91Svg(s, p));
  const w = mount(); widgetStates(w, () => checkRule91Svg(w.svg(), 'widget ' + w.says('vi').slice(0, 40)));
  rule91Negatives();
});
