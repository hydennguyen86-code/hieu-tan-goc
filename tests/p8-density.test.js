/* Pure model, drawn figures (read back from the SVG strings) and answer consistency for the p8-density lesson.
 * No Vietnamese wording is checked here: only numbers, structure and answers. The figures carry no class/data-* marks,
 * so shapes are recognised by their size/fill and numbers by the text written in the SVG. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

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
const SLAB = (r) => r.w === 70 && r.h === 30 && r.fill === FE;      // one 10 cm3 piece of iron
const svgOf = (chain, i) => chain.items[i].svg;
const withTitle = (re) => chains.find((c) => re.test(c.items.map((i) => i.svg).join('')));

/* ================= 1. the pure model ================= */
test('table: cooking oil 800, water 1000, aluminium 2700, iron 7800, copper 8900 kg/m3', () => {
  same(m.TABLE.map((s) => [s.id, s.D]), [['oil', 800], ['water', 1000], ['aluminium', 2700], ['iron', 7800], ['copper', 8900]]);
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
  assert.equal(m.guess(2600).id, 'aluminium'); assert.equal(m.guess(7700).id, 'iron'); assert.equal(m.guess(8000).id, 'iron');
  assert.equal(m.guess(8500).id, 'copper'); assert.equal(m.guess(900).id, 'oil'); assert.equal(m.guess(950).id, 'water');
  assert.equal(m.guess(1).id, 'oil'); assert.equal(m.guess(100000).id, 'copper');
  // midway between iron and copper (8350): either neighbour, never anything else
  assert.ok(['iron', 'copper'].includes(m.guess(8350).id));
  [0, -5, NaN, Infinity, undefined, null].forEach((D) => assert.equal(m.guess(D), null, String(D)));
  assert.ok(m.guess(2700).name.vi && m.guess(2700).name.en);
});

test('blocks: six blocks (aluminium 10/27, iron 10/78, copper 10/89, aluminium 40/108, iron 20/156, copper 30/267)', () => {
  same(m.BLOCKS.map((b) => [b.id, b.sub, b.V, b.m]), [[1, 'aluminium', 10, 27], [2, 'iron', 10, 78], [3, 'copper', 10, 89], [4, 'aluminium', 40, 108], [5, 'iron', 20, 156], [6, 'copper', 30, 267]]);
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
  assert.equal(Math.max(...m.BLOCKS.map((b) => m.level(b.id, true))), 90, 'highest water level');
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
  assert.ok(m.side(40) > m.side(20) && m.side(20) > m.side(10));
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

test('same 10 cm3 of aluminium, iron and copper: 27, 78, 89 g (2,7 / 7,8 / 8,9 g per cm3) and they match the table', () => {
  const svg = svgOf(withTitle(/78 g/), 2), t = texts(svg);
  same(t.filter((x) => x.fill === '#4ade80').map((x) => x.s), ['27 g', '78 g', '89 g']);
  same(t.filter((x) => /g\/cm³$/.test(x.s)).map((x) => x.s), ['2,7 g/cm³', '7,8 g/cm³', '8,9 g/cm³']);
  assert.equal(t.filter((x) => x.s === '10 cm³').length, 3);
  [[27, 'aluminium'], [78, 'iron'], [89, 'copper']].forEach(([g, id]) => assert.equal(m.toKgm3(m.density(g, 10)), m.substance(id).D));
  const slabs = rects(svg).filter((r) => r.w === 70 && r.h === 30);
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

test('bar chart is to scale: bar width = D x 240 / 9000 px, labels 800 / 1000 / 2700 / 7800 / 8900', () => {
  const ch = chains.find((c) => c.items.some((i) => /Khối lượng riêng \(kg/.test(i.svg))), svg = ch.items[ch.items.length - 1].svg;
  const bars = rects(svg).filter((r) => r.h === 22 && r.x === 110);
  assert.equal(bars.length, 5);
  const labels = texts(svg).filter((x) => /^(≈ )?\d+$/.test(x.s)).map((x) => num(x.s.replace('≈', '')));
  same(labels, m.TABLE.map((s) => s.D));
  bars.forEach((b, i) => close(b.w, labels[i] * 240 / 9000, 0.06, 'bar ' + i));
  for (let i = 1; i < bars.length; i++) assert.ok(bars[i].w > bars[i - 1].w, 'taller D, longer bar');
  close(bars[3].w / bars[2].w, 7800 / 2700, 0.02, 'iron / aluminium'); close(bars[1].w / bars[0].w, 1000 / 800, 0.05, 'water / oil');
  close(bars[4].w, 8900 * 240 / 9000, 0.06);
  assert.ok(bars[4].w <= 240, '9000 would fill 240 px');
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
  assert.equal(m.guess(2600).id, 'aluminium', 'closest table entry is aluminium (an illustrative pebble)');
});

test('summary map: five cells, iron stacks 1/2/3, bar heights 100 px for 9000, halves, 52 g pebble', () => {
  const svg = steps.summary.figure.svg;
  assert.ok(/^<svg\b/.test(svg));
  const r = rects(svg);
  assert.equal(r.filter((x) => x.fill === '#fff' && x.rx === '16').length, 5, 'five cells');
  // cell 1: iron pieces, stacked 1, 2, 3
  const pieces = r.filter((x) => x.fill === FE && x.w === 34 && x.h === 18), byX = {}; pieces.forEach((p) => { byX[p.x] = (byX[p.x] || 0) + 1; });
  same(Object.keys(byX).map(Number).sort((a, b) => a - b).map((x) => byX[x]), [1, 2, 3]);
  // cell 2: bars Al / Fe / Cu, 100 px per 9000
  const bars = r.filter((x) => x.w === 30 && x.x >= 240 && x.y > 130 && x.y < 244).sort((a, b) => a.x - b.x);
  assert.equal(bars.length, 3);
  [2700, 7800, 8900].forEach((D, i) => close(bars[i].h, D * 100 / 9000, 0.06, 'bar ' + D));
  const t = texts(svg).map((x) => x.s);
  ['Al', 'Fe', 'Cu', 'D = m/V', '1 g/cm³', '= 1000 kg/m³', '52 g'].forEach((s) => assert.ok(t.includes(s), s));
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
  assert.ok(m.substance('iron').D > m.substance('aluminium').D);
});

test('c-same: 54/20 = 135/50 = 2,7 g/cm3 (aluminium), the "yes" option is marked correct', () => {
  const q = checkOf('c-same');
  assert.equal(q.options.filter((o) => o.correct).length, 1); assert.equal(correctIndex(q), 0);
  assert.equal(m.density(54, 20), 2.7); assert.equal(m.density(135, 50), 2.7);
  assert.equal(m.density(54, 20), m.density(135, 50));
  assert.equal(m.guess(m.toKgm3(m.density(54, 20))).id, 'aluminium');
  assert.ok(/2,7/.test(q.options[0].text.vi), 'correct option states 2,7');
  assert.ok(/54/.test(q.prompt.vi) && /20/.test(q.prompt.vi) && /135/.test(q.prompt.vi) && /50/.test(q.prompt.vi));
});

test('c-units: 0,8 g/cm3 = 800 kg/m3 and the distractors are the wrong powers of ten', () => {
  const q = checkOf('c-units');
  assert.equal(q.options.filter((o) => o.correct).length, 1); assert.equal(correctIndex(q), 0);
  assert.equal(m.toKgm3(0.8), 800); assert.equal(m.substance('oil').D, 800);
  const nums = q.options.map((o) => (o.text.vi.match(/\d[\d,]*/) || [''])[0]);
  same(nums, ['800', '0,0008', '80']);
  assert.equal(new Set(nums).size, 3);
});

test('p-calc: V = 2 x 5 x 4 = 40 cm3, D = 108/40 = 2,7 g/cm3 = 2700 kg/m3; common errors differ from the answer', () => {
  const q = practiceOf('p-calc');
  const V = 2 * 5 * 4; assert.equal(V, 40);
  assert.equal(q.answer, m.toKgm3(m.density(108, V))); assert.equal(q.answer, 2700);
  assert.equal(m.guess(q.answer).id, 'aluminium');
  assert.ok(q.tolerance >= 0 && q.tolerance < 100, 'tolerance does not swallow the common errors');
  same(q.commonErrors.map((e) => e.value), [2.7, 0.37, 0.0027, 4320]);
  close(40 / 108, 0.37, 0.005); close(108 * 40, 4320); close(2.7 / 1000, 0.0027, 1e-12); close(108 / 40, 2.7);
  q.commonErrors.forEach((e) => assert.ok(Math.abs(e.value - q.answer) > q.tolerance, 'error ' + e.value + ' must not count as correct'));
  assert.equal(new Set(q.commonErrors.map((e) => e.value)).size, q.commonErrors.length);
});

test('p-same-mass: V = m/D, so 1 kg of aluminium is 7800/2700 = about 2,9 times the iron', () => {
  const q = practiceOf('p-same-mass');
  assert.equal(q.options.filter((o) => o.correct).length, 1); assert.equal(correctIndex(q), 0);
  const ratio = 7800 / 2700; close(ratio, 2.9, 0.03);
  assert.equal(ratio.toFixed(1), '2.9');
  assert.ok(m.substance('aluminium').D < m.substance('iron').D);
  assert.ok(/2,9/.test(q.options[0].feedback.vi), 'feedback shows 2,9');
  assert.ok(q.options[0].feedback.vi.includes('7800') && q.options[0].feedback.vi.includes('2700'));
});

test('a-ring: D = 21/2 = 10,5 g/cm3 matches silver (10,5), not gold (19,3); a gold ring of 2 cm3 would be 38,6 g', () => {
  const q = applyOf('a-ring');
  assert.equal(q.options.filter((o) => o.correct).length, 1); assert.equal(correctIndex(q), 0);
  assert.equal(m.density(21, 2), 10.5); assert.notEqual(m.density(21, 2), 19.3);
  close(19.3 * 2, 38.6, 1e-9);
  ['21', '2 cm', '19,3', '10,5'].forEach((s) => assert.ok(q.prompt.vi.includes(s), 'prompt has ' + s));
  assert.ok(q.options[0].text.vi.includes('10,5')); assert.ok(q.options[0].feedback.vi.includes('10,5') && q.options[0].feedback.vi.includes('19,3') && q.options[0].feedback.vi.includes('38,6'));
});

test('a-bottle: 1 litre = 1000 cm3, water 1000 g, oil about 800 g; the water bottle is heavier', () => {
  const q = applyOf('a-bottle');
  assert.equal(q.options.filter((o) => o.correct).length, 1); assert.equal(correctIndex(q), 0);
  const water = m.substance('water').D / 1000 * 1000, oil = m.substance('oil').D / 1000 * 1000;
  assert.equal(water, 1000); assert.equal(oil, 800); assert.ok(water > oil);
  assert.ok(/1000/.test(q.options[0].feedback.vi) && /800/.test(q.options[0].feedback.vi));
});

test('a-tank: 50 x 30 x 40 = 60 000 cm3 of water = 60 000 g = 60 kg; common errors are not the answer', () => {
  const q = applyOf('a-tank');
  const V = 50 * 30 * 40; assert.equal(V, 60000);
  const kg = V * m.toGcm3(m.substance('water').D) / 1000; assert.equal(kg, 60);          // 1 g per cm3, grams to kilograms
  assert.equal(q.answer, 60);
  close(V / 1e6 * 1000, 60, 1e-9, '0,06 m3 x 1000 kg/m3');
  same(q.commonErrors.map((e) => e.value), [60000, 60000000, 120]);
  assert.equal(50 + 30 + 40, 120); assert.equal(V * 1000, 60000000);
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

test('p-steps lists the five measuring steps (weigh dry, V1, V2, V = V2 - V1, D = m/V) in the given order', () => {
  const q = practiceOf('p-steps');
  assert.equal(q.items.length, 5);
  assert.ok(/m\b/.test(q.items[0].text.vi) && /V₁/.test(q.items[1].text.vi) && /V₂/.test(q.items[2].text.vi) && /V₂ − V₁/.test(q.items[3].text.vi) && /m\/V/.test(q.items[4].text.vi));
});

/* Nguồn mở đợt 3 nhóm O (12/12/2026): PhET "Density" (CC BY-NC 4.0), chỉ lấy ý. */
test('nguồn mở đợt 3: same 40 cm³ swapped from aluminium to copper weighs 8,9 × 40 = 356 g; picture hides 356', () => {
  assert.equal(lesson.version, 5);
  const P = steps.practice.questions.map((q) => q.id);
  assert.equal(P[P.indexOf('p-same-mass') + 1], 'p8-den-whatif-swap-copper');
  assert.ok(P.length <= 8);
  const q = practiceOf('p8-den-whatif-swap-copper');
  assert.equal(q.kind, 'what-if');
  assert.equal(2 * 5 * 4, 40);
  close(m.toGcm3(m.substance('aluminium').D) * 40, 108, 1e-9);
  close(m.toGcm3(m.substance('copper').D) * 40, 356, 1e-9);
  close(40 / 8.9, 4.49, 0.01);
  assert.equal(q.options.filter((o) => o.correct).length, 1);
  assert.equal(q.options.find((o) => o.correct).text.vi, '356 g');
  assert.equal(q.options.filter((o) => !o.correct).map((o) => o.text.vi).join('|'), '108 g|khoảng 4,5 g');
  const svg = q.figure.svg;
  assert.doesNotMatch(svg, /356/);
  const blocksDrawn = [...svg.matchAll(/<rect x="(\d+)" y="80" width="(\d+)" height="(\d+)"/g)];
  assert.equal(blocksDrawn.length, 2); assert.equal(blocksDrawn[0][2], blocksDrawn[1][2]); assert.equal(blocksDrawn[0][3], blocksDrawn[1][3]);
  ['>108 g<', '>? g<', '>nhôm 2,7 g/cm³<', '>đồng 8,9 g/cm³<'].forEach((t) => assert.ok(svg.includes(t), t));
  [...svg.matchAll(/<text([^>]*)>/g)].forEach((t) => {
    if (/class="en"/.test(t[1])) return;
    assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= 18, t[0]);
  });
});
