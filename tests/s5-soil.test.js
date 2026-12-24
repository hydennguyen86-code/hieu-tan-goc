/* Pure model, counted objects in the figures, answers, safety note and the lab widget (run in a tiny fake DOM) for the s5-soil lesson.
 * Science checked: a settled jar has, from the bottom up, gravel, sand, clay, clear water, then humus floating on top.
 * Vietnamese wording is NOT checked, except that the safety note is bilingual.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { load, ROOT } = require('./helpers');

const { KL } = load({ lessons: ['s5-soil'] });
const WIDGET = 's5-soil/soil-lab';
const m = KL.widgets[WIDGET].model;
const lesson = KL.lessons['s5-soil'];
const steps = lesson.steps;
const blocks = steps.why.blocks;
/* arrays from the vm context are from another realm: compare as plain JSON */
const same = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);
const near = (a, b, msg) => assert.ok(Math.abs(a - b) < 1e-9, (msg || '') + ' ' + a + ' vs ' + b);

/* ---- counting things in an SVG string ---- */
const count = (svg, cls) => (svg.match(new RegExp('class="' + cls + '[" ]', 'g')) || []).length;
const svgOf = (x) => { assert.equal(typeof x?.svg, 'string', 'has an svg'); return x.svg; };
/* every <rect class="layer ..."> in drawing order, as numbers */
const layerRects = (svg) => [...svg.matchAll(/<rect class="layer (\w+)" data-parts="(\d+)" x="([-\d.]+)" y="([-\d.]+)" width="([-\d.]+)" height="([-\d.]+)"/g)]
  .map((r) => ({ id: r[1], parts: +r[2], x: +r[3], y: +r[4], w: +r[5], h: +r[6] }));
const byId = (rects, id) => rects.find((r) => r.id === id);
const ids = (rects) => rects.map((r) => r.id);

const chainAt = (title) => blocks.find((b) => b.type === 'chain' && b.title.en === title);
const checkOf = (id) => (blocks.find((b) => b.type === 'check' && b.question.id === id) || {}).question;
const practiceOf = (id) => steps.practice.questions.find((q) => q.id === id);
const bubbleChain = chainAt('What is in soil?');
const [picBubbles, , picSettledJar, picSlice] = bubbleChain.items.map(svgOf);
const settleChain = chainAt('Why does soil settle in layers?');
const [picShaken, picPhase1, picPhase2, picPhase3] = settleChain.items.map(svgOf);

const garden = (phase) => m.jarSvg(200, 240, 'garden', phase);
/* the jar is drawn with its inner bottom at by-6 = 234 and the water 160 deep, so the water surface is at y = 74 */
const SURFACE = 234 - 160;

test('the lesson validates and the widget is registered', () => {
  assert.equal(lesson.version, 4);
  same([...KL.validate.lesson(lesson)], []);
  assert.equal(typeof KL.widgets[WIDGET], 'function');
  assert.equal(steps.explore.widget, WIDGET);
});

/* ================= 1. the pure model ================= */
test('layers: gravel, sand, clay, then floating humus; 20 parts and ratios adding up to 1 in every sample', () => {
  m.SAMPLES.forEach((s) => {
    const L = m.layers(s);
    same(L.map((l) => l.id), ['gravel', 'sand', 'clay', 'humus'], s + ' order bottom-up');
    assert.equal(L.reduce((a, l) => a + l.parts, 0), 20, s + ' parts add up to 20');
    near(L.reduce((a, l) => a + l.ratio, 0), 1, s + ' ratios add up to 1');
    L.forEach((l) => {
      assert.ok(Number.isInteger(l.parts) && l.parts >= 1, s + ' ' + l.id + ' is there (at least 1 part)');
      near(l.ratio, l.parts / 20, s + ' ' + l.id + ' ratio');
      assert.equal(l.floats, l.id === 'humus', l.id + ' floats only if it is humus');
      assert.ok(l.name.vi && l.name.en, 'bilingual name');
    });
  });
  same(m.SAMPLES, ['garden', 'sandy', 'clay']);
  assert.equal(m.PARTS, 20);
});

test('layers: each sample is what its name says (garden mixed, sandy mostly sand, clay soil mostly clay, garden richest in humus)', () => {
  const parts = (s, id) => m.layers(s).find((l) => l.id === id).parts;
  assert.ok(parts('sandy', 'sand') > 10, 'sandy soil is over half sand');
  assert.ok(parts('clay', 'clay') > 10, 'clay soil is over half clay');
  ['gravel', 'clay', 'humus'].forEach((id) => assert.ok(parts('sandy', 'sand') > parts('sandy', id), 'sandy: sand beats ' + id));
  ['gravel', 'sand', 'humus'].forEach((id) => assert.ok(parts('clay', 'clay') > parts('clay', id), 'clay soil: clay beats ' + id));
  m.SAMPLES.filter((s) => s !== 'garden').forEach((s) => assert.ok(parts('garden', 'humus') > parts(s, 'humus'), 'garden soil has more humus than ' + s));
  // the numbers shown in the lesson pictures (garden jar): 2 gravel, 7 sand, 6 clay, 5 humus
  same(m.layers('garden').map((l) => l.parts), [2, 7, 6, 5]);
});

test('layers does not mutate shared data (a second call gives the same result even if the first was changed)', () => {
  const a = m.layers('garden'); a[0].parts = 99; a.reverse();
  same(m.layers('garden').map((l) => l.parts), [2, 7, 6, 5]);
});

test('thickest: sand for garden and sandy soil, clay for clay soil', () => {
  assert.equal(m.thickest('garden'), 'sand');   // 7 sand vs 6 clay
  assert.equal(m.thickest('sandy'), 'sand');
  assert.equal(m.thickest('clay'), 'clay');
  m.SAMPLES.forEach((s) => {
    const t = m.thickest(s), L = m.layers(s);
    assert.equal(L.find((l) => l.id === t).parts, Math.max(...L.map((l) => l.parts)), s + ' thickest has the most parts');
  });
});

test('settleOrder: big heavy grains first, fine clay last; humus is not in it (it floats)', () => {
  same(m.settleOrder(), ['gravel', 'sand', 'clay']);
  const o = m.settleOrder(); o.push('x');
  same(m.settleOrder(), ['gravel', 'sand', 'clay'], 'a copy is returned');
});

test('settled: nothing before settling starts; phase 1 gravel, 2 + sand, 3 + clay; never more than the three heavy layers', () => {
  m.SAMPLES.forEach((s) => {
    same(m.settled(s, m.STILL), [], 'not shaken');
    same(m.settled(s, 0), [], 'just shaken');
    same(m.settled(s, 1), ['gravel']);
    same(m.settled(s, 2), ['gravel', 'sand']);
    same(m.settled(s, 3), ['gravel', 'sand', 'clay']);
    same(m.settled(s, 7), ['gravel', 'sand', 'clay'], 'clamped');
    [-1, 0, 1, 2, 3].forEach((p) => assert.ok(!m.settled(s, p).includes('humus'), 'humus never sinks'));
  });
  same(m.settled('garden', null), []);
  assert.equal(m.STILL, -1); assert.equal(m.LAST, 3);
});

test('settleStep: one layer per press, stops at the last phase, does nothing before the jar is shaken', () => {
  assert.equal(m.settleStep(m.STILL), m.STILL);
  assert.equal(m.settleStep(0), 1); assert.equal(m.settleStep(1), 2); assert.equal(m.settleStep(2), 3);
  assert.equal(m.settleStep(3), 3);
});

test('cloudiness: clear before shaking, muddiest right after, clearing at every phase, nearly clear at the end', () => {
  assert.equal(m.cloudiness(m.STILL), 0);
  for (let p = 1; p <= 3; p++) assert.ok(m.cloudiness(p) < m.cloudiness(p - 1), 'phase ' + p + ' clearer than ' + (p - 1));
  assert.ok(m.cloudiness(0) > 0.5 && m.cloudiness(0) <= 1);
  assert.ok(m.cloudiness(3) > 0 && m.cloudiness(3) < 0.2, 'still a trace of cloud');
});

test('plantOk: true only with water, air and minerals all on', () => {
  const combos = [];
  [false, true].forEach((w) => [false, true].forEach((a) => [false, true].forEach((x) => combos.push({ water: w, air: a, minerals: x }))));
  assert.equal(combos.length, 8);
  combos.forEach((n) => assert.equal(m.plantOk(n), n.water && n.air && n.minerals, JSON.stringify(n)));
  assert.equal(combos.filter((n) => m.plantOk(n)).length, 1);
  [null, undefined, {}].forEach((n) => assert.equal(m.plantOk(n), false, String(n)));
  assert.equal(m.plantOk({ water: true, air: true }), false, 'minerals missing from the object');
});

test('missing: lists what is off, in the order water, air, minerals', () => {
  same(m.missing({ water: true, air: true, minerals: true }), []);
  same(m.missing({ water: false, air: true, minerals: true }), ['water']);
  same(m.missing({ water: true, air: false, minerals: true }), ['air']);
  same(m.missing({ water: true, air: true, minerals: false }), ['minerals']);
  same(m.missing({ water: false, air: false, minerals: false }), ['water', 'air', 'minerals']);
  same(m.missing({ water: false, minerals: false }), ['water', 'air', 'minerals']);
  same(m.missing(), ['water', 'air', 'minerals']);
  same(m.NEEDS, ['water', 'air', 'minerals']);
});

test('plantLook: no water or no air wilts; only minerals missing turns yellow; all three is healthy', () => {
  same(m.plantLook({ water: true, air: true, minerals: true }), { ok: true, droop: false, yellow: false });
  same(m.plantLook({ water: false, air: true, minerals: true }), { ok: false, droop: true, yellow: false }, 'no water');
  same(m.plantLook({ water: true, air: false, minerals: true }), { ok: false, droop: true, yellow: false }, 'no air (flooded)');
  same(m.plantLook({ water: false, air: false, minerals: true }), { ok: false, droop: true, yellow: false }, 'no water, no air');
  same(m.plantLook({ water: true, air: true, minerals: false }), { ok: false, droop: false, yellow: true }, 'only minerals missing');
  const bad = m.plantLook({ water: false, air: true, minerals: false });
  assert.equal(bad.droop, true); assert.equal(bad.yellow, true);
  assert.equal(m.plantLook({ water: true, air: true, minerals: true }).ok, m.plantOk({ water: true, air: true, minerals: true }));
  assert.equal(m.plantLook().ok, false);
});

/* ================= 2. the jar and pot drawings ================= */
test('jarSvg garden, settled: 4 layers; gravel lowest, then sand, then clay, humus on top; each as thick as parts x 4.5', () => {
  const R = layerRects(garden(3));
  same(ids(R), ['gravel', 'sand', 'clay', 'humus']);
  R.forEach((r) => { near(r.h, r.parts * 4.5, r.id + ' height'); assert.equal(r.w, 108, r.id + ' full jar width'); });
  assert.equal(m.U, 4.5);
  const g = byId(R, 'gravel'), s = byId(R, 'sand'), c = byId(R, 'clay'), h = byId(R, 'humus');
  near(g.y + g.h, 234, 'gravel rests on the bottom');
  near(s.y + s.h, g.y, 'sand sits on the gravel');
  near(c.y + c.h, s.y, 'clay sits on the sand');
  assert.ok(g.y > s.y && s.y > c.y && c.y > h.y, 'bottom-up order in the picture');
  same(R.map((r) => r.parts), [2, 7, 6, 5]);
});

test('jarSvg: humus is the layer just under the water surface, with clear water between it and the clay', () => {
  const R = layerRects(garden(3)), clay = byId(R, 'clay'), humus = byId(R, 'humus');
  near(humus.y, SURFACE, 'humus top is the water surface');
  assert.ok(humus.y + humus.h < clay.y, 'water lies between the humus and the clay');
  const gap = clay.y - (humus.y + humus.h);
  assert.ok(gap > 20, 'a real column of clear water (' + gap + ')');
  // the same in the layout used for labels
  const L = m.jarLayout(240, 'garden');
  near(L.humus.top, SURFACE); near(L.water.top, L.humus.bottom); near(L.water.bottom, L.clay.top);
  assert.ok(L.water.top < L.water.bottom);
  assert.ok(L.gravel.bottom > L.gravel.top && L.gravel.top === L.sand.bottom && L.sand.top === L.clay.bottom);
});

test('jarSvg: for every sample the layer heights follow its make-up and always leave water between humus and clay', () => {
  m.SAMPLES.forEach((s) => {
    const R = layerRects(m.jarSvg(200, 240, s, 3));
    same(R.map((r) => r.parts), m.layers(s).map((l) => l.parts), s);
    R.forEach((r) => near(r.h, r.parts * 4.5, s + ' ' + r.id));
    const L = m.jarLayout(240, s);
    assert.ok(L.water.bottom - L.water.top > 40, s + ' water column ' + (L.water.bottom - L.water.top));
    assert.equal(R.filter((r) => r.id !== 'humus').reduce((a, r) => a + r.h, 0) + 160 - (234 - L.water.bottom) >= 0, true);
  });
  assert.ok(m.WATER_H === 160);
});

test('jarSvg phases: layers appear one by one; humus floats up from phase 1; nothing is layered before that', () => {
  assert.equal(layerRects(garden(m.STILL)).length, 0);
  assert.equal(count(garden(m.STILL), 'soil-mix'), 1, 'one unsorted heap');
  assert.equal(layerRects(garden(0)).length, 0, 'just shaken');
  assert.equal(count(garden(0), 'mud'), 1);
  same(ids(layerRects(garden(1))), ['gravel', 'humus']);
  same(ids(layerRects(garden(2))), ['gravel', 'sand', 'humus']);
  same(ids(layerRects(garden(3))), ['gravel', 'sand', 'clay', 'humus']);
});

test('jarSvg: the unsorted heap is 20 parts tall; only heavy grains still float before they settle; clear water has no specks', () => {
  const heap = /<rect class="soil-mix"[^>]* height="([\d.]+)"/.exec(garden(m.STILL));
  near(+heap[1], 20 * 4.5, 'heap height');
  const kinds = (svg) => ['gravel', 'sand', 'clay', 'humus'].filter((k) => count(svg, 'speck ' + k) > 0);
  same(kinds(garden(0)), ['gravel', 'sand', 'clay', 'humus'], 'everything floats right after shaking');
  same(kinds(garden(1)), ['sand', 'clay'], 'gravel has sunk, humus has risen');
  same(kinds(garden(2)), ['clay']);
  same(kinds(garden(3)), []);
  assert.equal(count(garden(m.STILL), 'speck'), 0);
});

test('jarSvg: muddy water gets clearer as layers settle (mud opacity falls) and the sample picks the amounts', () => {
  const op = (p) => +/class="mud"[^>]* fill-opacity="([\d.]+)"/.exec(garden(p))[1];
  assert.ok(op(0) > op(1) && op(1) > op(2) && op(2) > op(3));
  assert.equal(count(garden(m.STILL), 'mud'), 0, 'clear water before shaking');
  assert.notEqual(layerRects(m.jarSvg(200, 240, 'sandy', 3))[1].h, layerRects(garden(3))[1].h, 'sandy sand layer differs from garden');
  assert.equal(layerRects(m.jarSvg(200, 240, 'sandy', 3))[1].h, 14 * 4.5);
  assert.equal(layerRects(m.jarSvg(200, 240, 'clay', 3))[2].h, 14 * 4.5);
});

test('potSvg: plant looks fresh / wilted / yellow as the three needs say', () => {
  const pot = (n, o) => m.potSvg(200, 232, n, o);
  const plant = (svg) => (svg.match(/class="plant (\w+)"/) || [])[1];
  assert.equal(plant(pot({ water: true, air: true, minerals: true })), 'fresh');
  assert.equal(plant(pot({ water: false, air: true, minerals: true })), 'wilted');
  assert.equal(plant(pot({ water: true, air: false, minerals: true })), 'wilted');
  assert.equal(plant(pot({ water: true, air: true, minerals: false })), 'yellow');
  assert.equal(count(pot({ water: true, air: true, minerals: true }, { plant: false }), 'plant'), 0);
  assert.equal(plant(pot({ water: true, air: true, minerals: true }, { soil: 'sand' })), 'yellow', 'pale sandy soil: small yellow plant');
});

test('potSvg soil: dry = cracks and no gaps; flooded = water in every gap and a flood layer; healthy = water and air gaps and minerals', () => {
  const pot = (n) => m.potSvg(200, 232, n);
  const dry = pot({ water: false, air: true, minerals: true }), flood = pot({ water: true, air: false, minerals: true });
  const good = pot({ water: true, air: true, minerals: true }), packed = pot({ water: false, air: false, minerals: true });
  assert.equal(count(dry, 'crack'), 2); assert.equal(count(flood, 'crack'), 0); assert.equal(count(good, 'crack'), 0);
  assert.equal(count(dry, 'pore water'), 0); assert.equal(count(dry, 'pore air'), 12, 'dry soil: gaps hold only air');
  assert.equal(count(flood, 'pore air'), 0); assert.equal(count(flood, 'pore water'), 12, 'flooded: no air left in any gap');
  assert.equal(count(flood, 'flood'), 1); assert.equal(count(good, 'flood'), 0); assert.equal(count(dry, 'flood'), 0);
  assert.equal(count(good, 'pore water'), 6); assert.equal(count(good, 'pore air'), 6, 'healthy: gaps hold both water and air');
  assert.equal(count(packed, 'pore'), 0, 'dry and packed: no gaps at all');
  assert.equal(count(good, 'mineral'), 6);
  assert.equal(count(pot({ water: true, air: true, minerals: false }), 'mineral'), 0, 'no minerals shown when they are off');
});

/* ================= 3. figures in the lesson ================= */
test('settled jar figure (garden soil): 4 layers, humus just under the water surface above the clay', () => {
  [picSettledJar, svgOf(steps.summary.keyPoints[0]), svgOf(steps.review.cards[0].figure), svgOf(practiceOf('p-count').figure)].forEach((svg, i) => {
    const R = layerRects(svg);
    same(ids(R), ['gravel', 'sand', 'clay', 'humus'], 'figure ' + i);
    R.forEach((r) => near(r.h, r.parts * 4.5, 'figure ' + i + ' ' + r.id + ' = data-parts x 4.5'));
    same(R.map((r) => r.parts), [2, 7, 6, 5]);
    const clay = byId(R, 'clay'), humus = byId(R, 'humus');
    near(humus.y, SURFACE, 'humus at the water surface');
    assert.ok(humus.y + humus.h < clay.y, 'clear water between humus and clay');
    assert.ok(byId(R, 'gravel').y > byId(R, 'sand').y && byId(R, 'sand').y > clay.y);
  });
});

test('settling series: shaken 0 layers; then gravel + humus; then + sand; then + clay (matches the text of each picture)', () => {
  same(ids(layerRects(picShaken)), []);
  same(ids(layerRects(picPhase1)), ['gravel', 'humus']);
  same(ids(layerRects(picPhase2)), ['gravel', 'sand', 'humus']);
  same(ids(layerRects(picPhase3)), ['gravel', 'sand', 'clay', 'humus']);
  assert.equal(settleChain.items.length, 4);
  // the heavy layers keep the same thickness once they have settled
  assert.equal(byId(layerRects(picPhase3), 'gravel').h, byId(layerRects(picPhase1), 'gravel').h);
  assert.equal(byId(layerRects(picPhase3), 'sand').h, byId(layerRects(picPhase2), 'sand').h);
});

test('bubble cup: 5 bubbles (the chain picture and the summary map)', () => {
  assert.equal(count(picBubbles, 'bubble'), 5);
  assert.equal(count(svgOf(steps.summary.figure), 'bubble'), 5, 'the small copy in the summary map');
  assert.match(bubbleChain.items[0].alt.en, /5 bubbles/);
  assert.equal(count(svgOf(steps.hook.figure), 'bubble'), 0);
});

test('soil slice: 1 earthworm, 1 ant and 5 bacteria (also as a key point)', () => {
  [picSlice, svgOf(steps.summary.keyPoints[1])].forEach((svg) => {
    assert.equal(count(svg, 'worm'), 1); assert.equal(count(svg, 'ant'), 1); assert.equal(count(svg, 'bacteria'), 5);
  });
  assert.match(bubbleChain.items[3].alt.en, /5 bacteria/);
  // the humus picture has a worm and bacteria but no ant
  const humusChain = chainAt('Where does humus come from?');
  assert.equal(count(svgOf(humusChain.items[0]), 'worm'), 1);
  assert.equal(count(svgOf(humusChain.items[0]), 'ant'), 0);
  assert.ok(count(svgOf(humusChain.items[0]), 'bacteria') >= 1);
});

/* ================= 4. answers and content ================= */
const allQuestions = () => {
  const out = [];
  blocks.filter((b) => b.type === 'check').forEach((b) => out.push(b.question));
  steps.practice.questions.forEach((q) => out.push(q));
  steps.apply.questions.forEach((q) => out.push(q));
  return out;
};

test('every mcq has exactly one correct option and feedback on each wrong one', () => {
  const mcq = allQuestions().filter((q) => q.type === 'mcq');
  assert.ok(mcq.length >= 7, 'found ' + mcq.length);
  mcq.forEach((q) => {
    assert.equal(q.options.filter((o) => o.correct === true).length, 1, q.id + ' has one correct option');
    q.options.filter((o) => !o.correct).forEach((o) => assert.ok(o.feedback && o.feedback.vi && o.feedback.en, q.id + ' wrong option has feedback'));
  });
  // the hook: exactly one answer index, and it is the layered jar
  const h = steps.hook;
  assert.ok(Number.isInteger(h.answer) && h.answer >= 0 && h.answer < h.options.length);
  assert.match(h.options[h.answer].text.en, /layers/);
});

test('mcq answers are the right science', () => {
  const right = (id) => (checkOf(id) || practiceOf(id)).options.find((o) => o.correct).text.en;
  assert.equal(right('c-bubbles'), 'The crumbly one, as more gaps hold air');
  assert.equal(right('c-flood'), 'Drain water so air can fill the gaps', 'a flooded pot lacks air, not water');
  assert.equal(right('p-error'), 'If it ate soil, about 1 kg of soil would be gone');
  assert.match(practiceOf('p-error').explain.en, /roots take water and a little mineral matter\. The leaves make the food/);
  assert.equal(right('p-sandy'), 'The sand layer');
  assert.match(right('p-dark'), /dark/i, 'dark soil has more humus');
  const a = (id) => steps.apply.questions.find((q) => q.id === id).options.find((o) => o.correct).text.en;
  assert.equal(a('a-hill'), 'The stream below the bare hill');
  assert.equal(a('a-loosen'), 'To make it loose, with more air');
  assert.match(a('a-compost'), /humus/);
});

test('p-sandy agrees with the model: with no gravel in the jar, the first layer to settle is the sand', () => {
  const q = practiceOf('p-sandy'), first = m.settleOrder().filter((id) => id !== 'gravel')[0];
  assert.match(q.prompt.en, /no gravel/); assert.match(q.prompt.vi, /không có sỏi/);
  assert.equal(first, 'sand'); assert.equal(q.options.find((o) => o.correct).text.en, 'The ' + first + ' layer');
  same(q.options.map((o) => o.text.en), ['The sand layer', 'The humus layer', 'The clay layer']);
});

test('p-order: soil layers bottom-up are gravel, sand, clay, water, humus', () => {
  const q = practiceOf('p-order');
  assert.equal(q.type, 'order');
  same(q.items.map((i) => i.text.en), ['Gravel', 'Sand', 'Clay', 'Water', 'Humus']);
  // and that really is the order in the jar picture, from the bottom (largest y) to the top
  const R = layerRects(picSettledJar), clay = byId(R, 'clay'), humus = byId(R, 'humus');
  same(ids(R).slice(0, 3), ['gravel', 'sand', 'clay']);
  assert.ok(clay.y > humus.y + humus.h, 'water is between clay and humus');
});

test('p-count: 3 layers lie under the water in the picture (humus floats, so it is not counted)', () => {
  const q = practiceOf('p-count');
  assert.equal(q.answer, 3); assert.equal(q.tolerance, 0);
  const R = layerRects(svgOf(q.figure));
  assert.equal(R.filter((r) => r.id !== 'humus').length, q.answer);
  assert.equal(R.length, 4);
  // the two common wrong answers: 4 = counting humus, 5 = counting humus and water
  same(q.commonErrors.map((e) => e.value), [4, 5]);
  assert.equal(R.length, q.commonErrors[0].value);
});

test('p-needs: water, minerals and air are right; sunlight and soil as food are wrong', () => {
  const q = practiceOf('p-needs'), right = q.options.filter((o) => o.correct).map((o) => o.text.en);
  same(right.sort(), ['Air', 'Minerals', 'Water']);
  assert.equal(q.options.length, 5);
});

test('p-tests classify: bubbles = air, wet paper = water, gravel, sand, clay and floating dark bits = minerals / humus', () => {
  const q = practiceOf('p-tests'), b = (re) => q.items.find((i) => re.test(i.text.en)).bucket;
  assert.equal(b(/^Water a dry pot of soil and tiny bubbles come up$/), 'air'); assert.equal(b(/^A glass turned over on soil in the sun gets droplets inside$/), 'water');
  assert.equal(b(/^Stir soil in water and wait: coarse grains lie at the bottom$/), 'solid'); assert.equal(b(/float/), 'solid'); assert.equal(b(/fine/i), 'solid');
  assert.equal(q.items.length, 5);
  q.items.forEach((i) => assert.ok(q.buckets.some((k) => k.id === i.bucket), 'bucket exists'));
});

test('safety: a warning callout in step 3 (why) tells the child to wear gloves, work with a parent and wash hands, in both languages', () => {
  const warn = blocks.filter((b) => b.type === 'callout' && b.kind === 'warning');
  assert.ok(warn.length >= 1, 'a warning callout exists in the why step');
  assert.ok(warn.some((b) => /găng/i.test(b.text.vi) && /bố mẹ|người lớn/i.test(b.text.vi) && /xà phòng|rửa tay/i.test(b.text.vi)), 'vi: gloves, parent, wash hands');
  assert.ok(warn.some((b) => /gloves/i.test(b.text.en) && /parent|adult/i.test(b.text.en) && /wash/i.test(b.text.en)), 'en: gloves, parent, wash hands');
  assert.match(steps.apply.mission.en, /parent/i, 'the home mission also names a parent');
});

test('the lesson says its layer sizes are made-up numbers (model callout), and corrects three myths', () => {
  const model = blocks.find((b) => b.type === 'callout' && b.kind === 'model');
  assert.ok(model && /made-up/i.test(model.text.en) && /minh hoạ/i.test(model.text.vi));
  const myths = blocks.filter((b) => b.type === 'callout' && b.kind === 'myth').map((b) => b.text.en);
  assert.equal(myths.length, 3);
  assert.ok(myths.some((t) => /no air in soil/i.test(t)));
  assert.ok(myths.some((t) => /eat soil/i.test(t)));
});

test('explore tasks are exactly the ctx.done ids in widgets.js', () => {
  const src = fs.readFileSync(path.join(ROOT, 'lessons', 's5-soil', 'widgets.js'), 'utf8');
  const calls = [...new Set([...src.matchAll(/ctx\.done\('([\w-]+)'\)/g)].map((x) => x[1]))].sort();
  same(steps.explore.tasks.map((t) => t.id).sort(), calls);
  same(calls, ['compare', 'fresh', 'no-air', 'settle']);
  steps.explore.tasks.forEach((t) => assert.equal(t.auto, true));
});

test('links go to real lessons', () => {
  steps.summary.links.forEach((l) => assert.ok(KL.nodes[l.lesson], l.lesson));
  assert.ok(steps.summary.links.some((l) => l.lesson === 's5-mixtures'));
});

/* ================= Shared checks (same as in s5-body-safety.test.js) ================= */
const H = (function () {
var ID = 's5-soil';
/* ================= Rule 91 on every figure and widget state. Text width = 0.55 x size x characters; VI and shared text >= 23, EN >= 18
 * at width 400; 2 px from all four edges; nested <g translate/scale> measured; no two labels on top of each other in VI, EN or VI+EN mode;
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
  assert.match(d, /^[MLHVQCSTAZmlhvqcstaz\d\s,.-]+$/, 'path command not measured: ' + d);
  var out = [], at = [0, 0], start = [0, 0], SIZE = { M: 2, L: 2, H: 1, V: 1, Q: 4, C: 6, S: 4, T: 2, A: 7 }, bend = null;
  Array.from(d.matchAll(/([MLHVQCSTAZ])([^MLHVQCSTAZ]*)/gi)).forEach(function (c) {
    var up = c[1].toUpperCase(), rel = c[1] !== up, all = (c[2].match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number);
    if (up === 'Z') { out.push(segment(at, start)); at = start; return; }
    assert.ok(all.length && all.length % SIZE[up] === 0, 'path numbers: ' + c[0]);
    for (var n = 0; n < all.length; n += SIZE[up]) {
      var v = all.slice(n, n + SIZE[up]), a = at, q = [], k = up === 'M' && n ? 'L' : up;
      if (k === 'H') v = [v[0] + (rel ? a[0] : 0), a[1]];
      else if (k === 'V') v = [a[0], v[0] + (rel ? a[1] : 0)];
      else if (k === 'A') { if (rel) { v[5] += a[0]; v[6] += a[1]; } }
      else if (rel) v = v.map(function (z, i) { return z + a[i % 2]; });
      if (k === 'S') { v = [bend ? 2 * a[0] - bend[0] : a[0], bend ? 2 * a[1] - bend[1] : a[1]].concat(v); k = 'C'; }   // smooth curves: mirrored handle
      if (k === 'T') { v = [bend ? 2 * a[0] - bend[0] : a[0], bend ? 2 * a[1] - bend[1] : a[1]].concat(v); k = 'Q'; }
      bend = k === 'C' ? v.slice(2, 4) : k === 'Q' ? v.slice(0, 2) : null;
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
      shapes.push({ order: order, kind: tok[2], p: p, l: Math.min.apply(null, xs), r: Math.max.apply(null, xs), t: Math.min.apply(null, ys), b: Math.max.apply(null, ys),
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
    assert.ok(t.fs >= (t.en ? 18 : 23) - 1e-6, name + ': font-size ' + t.fs);
    if (t.vi || t.en) assert.ok(t.bi, name + ': vi/en class outside bi-svg');
    else { var same = t.txt.replace(/(?<![a-zà-ỹ])[ck]?m(?![a-zà-ỹ])/g, '');   // cm, m, km are the same in both languages
      assert.ok(!(VN.test(same) || /\d[,.]\d/.test(same) || /[a-z]{2}/.test(same)), name + ': no vi/en class'); }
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
  bad(svg(text(200, 56, 'AB', '', 22)), /font-size 22/);
  bad(svg(pair(17, 65)), /font-size 17/);
  bad(svg(pair(18, 65, 22)), /font-size 22/);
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
    get innerHTML() {   // markup set as a string, or the drawn children
      return this.html + this.children.map(function (c) { return c.tag === '#text' ? c.own : '<' + c.tag + Object.keys(c.attrs).map(function (k) { return ' ' + k + '="' + c.attrs[k] + '"'; }).join('') + '>' + c.innerHTML + '</' + c.tag + '>'; }).join('');
    },
    set innerHTML(v) { this.html = String(v); this.children = []; },
    setAttribute: function (k, v) { this.attrs[k] = String(v); if (k === 'class') this.className = String(v); if (k === 'value') this.value = String(v); },
    getAttribute: function (k) { return k in this.attrs ? this.attrs[k] : null; },
    addEventListener: function (k, f) { (this.ls[k] = this.ls[k] || []).push(f); },   // case-sensitive, as in a browser
    appendChild: function (c) {
      if (c.tag === '#frag') { c.children.slice().forEach(this.appendChild, this); return c; }
      this.children.push(c); c.parentNode = this; return c;
    },
    insertBefore: function (c, ref) { this.children = this.children.filter(function (x) { return x !== c; }); var i = this.children.indexOf(ref); this.children.splice(i < 0 ? this.children.length : i, 0, c); c.parentNode = this; return c; },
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
/** Mounts the lesson's widget; edit(source) lets a negative case break the file first. */
var ready = null;
function loadApp(edit) {
  var env = load({ lessons: [ID] }), KL = env.KL;
  env.ctx.document = makeDoc();
  env.run('js/i18n.js');
  env.run('js/svg.js');   // keeps its document from loading time
  env.run('js/components.js');
  var src = fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'widgets.js'), 'utf8');
  if (edit) { var changed = edit(src); assert.notEqual(changed, src, 'the negative case edits the file'); src = changed; }
  delete KL.widgets[KL.lessons[ID].steps.explore.widget];   // registerWidget keeps the first one
  vm.runInContext(src, env.ctx, { filename: 'widgets.js' });
  return env;
}
function mount(edit) {
  var env = edit ? loadApp(edit) : (ready = ready || loadApp()), KL = env.KL, calls = [];
  var root = env.ctx.document.createElement('div');
  KL.widgets[KL.lessons[ID].steps.explore.widget](root, { done: function (t) { calls.push(t); } });
  function byTag(t) { return root.all(function (e) { return e.tag === t; }); }
  return {
    root: root, calls: calls, model: KL.widgets[KL.lessons[ID].steps.explore.widget].model, KL: KL,
    buttons: function () { return byTag('button'); },
/** the button of a group (data-role + data-value), or the button with this data-role; a hidden, missing or disabled one is an error */
    pick: function (role, value) {
      var g = this.role(role), b = g && g.children.filter(function (x) { return x.tag === 'button' && x.getAttribute('data-value') === value; })[0];
      assert.ok(b && this.shown(b) && !b.disabled, 'button ' + role + ' ' + value + ' can be pressed'); b.dispatch('click');
    },
    hit: function (role) { var b = this.role(role); assert.ok(b && b.tag === 'button' && this.shown(b) && !b.disabled, 'button ' + role + ' can be pressed'); b.dispatch('click'); },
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
/** names = questions whose options share only plain names or a sentence frame with earlier lines (checked by hand) */
function checkSeenBefore(lesson, states, id, skipData, names) {
  assert.deepEqual(seenBefore(lesson, states, skipData).filter(function (m) { return !names.some(function (n) { return m.includes(' ' + n + ':'); }); }), []);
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
/** Sorted numbers of a text; "8 giờ 30", "08:30" and "01/01/2026", "1 Jan 2026" are the same time or date. */
function clocks(s) {
  s = s.replace(/01\/01\/2026|1 Jan 2026/g, '2026').replace(/(\d+) giờ (\d+)(?= đến|,| |$)/g, function (m, a, b) { return +b === 30 ? a + '.5' : m; }).replace(/(\d\d):(\d\d)/g, function (_, a, b) { return +b ? +a + '.5' : String(+a); });
  return numbersIn(s).sort(function (a, b) { return a - b; });
}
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
return { checkRule91Svg: checkRule91Svg, rule91Negatives: rule91Negatives, allSvgs: allSvgs, mount: mount, questions: questions, checkQuestions: checkQuestions, checkBalance: checkBalance, checkSeenBefore: checkSeenBefore };
})();

/* ================= 5. the lab with the app's real components.js, i18n.js and svg.js ================= */
const JAR = { garden: 'gravel', sandy: 'sand', clay: 'clay' };                 // right guesses, written out by hand
const POT = { 111: 'fresh', 101: 'wilted', '011': 'wilted', '001': 'wilted', 110: 'yellow', 100: 'wilted', '010': 'wilted', '000': 'wilted' };
const TASKS = ['settle', 'compare', 'fresh', 'no-air'];
const en = (w, r) => w.role(r).text('en');
const vi = (w, r) => w.role(r).text('vi');
const jar = (w, sample, guess) => {   // choose, shake, guess (if asked), settle to the end
  w.pick('sample', sample); w.hit('shake');
  if (guess != null) w.pick('jar-guess', guess);
  w.hit('settle'); w.hit('settle'); w.hit('settle');
};
const needs = (w) => ['water', 'air', 'minerals'].map((k) => (w.role('need-' + k).getAttribute('aria-pressed') === 'true' ? 1 : 0)).join('');
const pot = (w, key, guess) => {
  if (!w.role('need-water') || !w.shown(w.role('need-water'))) w.pick('view', 'roots');
  ['water', 'air', 'minerals'].forEach((k, i) => { if (needs(w)[i] !== String(key)[i]) w.hit('need-' + k); });
  if (guess != null) w.pick('root-guess', guess);
};
const wrongOf = (all, ok) => all.find((x) => x !== ok);

test('lab: opening it, or shaking and settling without a guess, ticks nothing; no result before the guess', () => {
  const w = H.mount();
  assert.equal(w.role('settle').disabled, true);
  assert.match(en(w, 'msg'), /lies at the bottom/);
  assert.equal(layerRects(w.svg()).length, 0); assert.equal(count(w.svg(), 'soil-mix'), 1);
  assert.equal(w.role('sample').children.length, 3); assert.equal(w.role('view').children.length, 2);
  w.hit('shake');
  assert.equal(w.role('settle').disabled, true, 'guess first'); assert.equal(count(w.svg(), 'mud'), 1);
  assert.match(en(w, 'msg'), /muddy/); assert.equal(en(w, 'jar-out'), '');
  w.pick('jar-guess', 'gravel'); assert.equal(w.role('settle').disabled, false);
  assert.doesNotMatch(en(w, 'msg'), /[Rr]ight|[Dd]ifferent/, 'the guess is not judged before the soil has settled');
  same(w.calls, []);
});

test('lab, task by its text: garden jar right at the first guess = settle; then sandy jar right at the first guess = compare', () => {
  const t = Object.fromEntries(steps.explore.tasks.map((x) => [x.id, x.text]));
  assert.match(t.settle.en, /garden soil.*Shake the jar.*bottom layer right at the first guess.*Let it settle/); assert.match(t.settle.vi, /đất vườn.*Lắc lọ.*ngay lần đầu.*sát đáy.*Để lắng/);
  assert.match(t.compare.en, /sandy or clay.*thickest layer right at the first guess.*garden soil jar too/); assert.match(t['no-air'].en, /only the air; keep water and minerals on/);
  assert.match(t['no-air'].vi, /Chỉ tắt không khí, vẫn để nước và chất khoáng/);
  const w = H.mount();
  w.hit('shake'); w.pick('jar-guess', 'gravel');
  w.hit('settle'); same(ids(layerRects(w.svg())), ['gravel', 'humus']); same(w.calls, []);
  w.hit('settle'); same(ids(layerRects(w.svg())), ['gravel', 'sand', 'humus']); same(w.calls, []);
  w.hit('settle'); same(ids(layerRects(w.svg())), ['gravel', 'sand', 'clay', 'humus']); same(w.calls, ['settle']);
  assert.equal(w.role('settle').disabled, true, 'nothing more to settle');
  assert.match(en(w, 'msg'), /Right prediction/);
  same(w.role('jar-out').children.map((c) => c.text('en')), ['humus', 'clay', 'sand', 'gravel'], 'colour key, top-down like the jar');
  w.pick('sample', 'sandy'); assert.equal(layerRects(w.svg()).length, 0, 'a new sample starts unshaken');
  jar(w, 'sandy', 'sand'); same([...new Set(w.calls)], ['settle', 'compare']);
  assert.match(en(w, 'msg'), /The sand layer here is thicker than in the last jar\./); assert.match(vi(w, 'msg'), /Lớp cát ở lọ này dày hơn lọ trước\./);
});

test('lab: "thicker than in the last jar" is said only when it is true, and only against another jar', () => {
  const order = [['garden', 'sandy'], ['garden', 'clay'], ['sandy', 'clay'], ['clay', 'sandy'], ['sandy', 'garden'], ['clay', 'garden']];
  order.forEach(([a, b]) => {
    const w = H.mount(); jar(w, a, JAR[a]); assert.doesNotMatch(en(w, 'msg'), /thicker/, 'no jar before ' + a);
    jar(w, b, JAR[b]);
    const said = /The (\w+) layer here is thicker/.exec(en(w, 'msg')), parts = (s, id) => m.layers(s).find((l) => l.id === id).parts;
    if (b === 'garden') assert.equal(said, null);
    else { assert.equal(said[1], JAR[b]); assert.ok(parts(b, JAR[b]) > parts(a, JAR[b])); }
    w.hit('shake'); w.hit('settle'); w.hit('settle'); w.hit('settle');
    if (said) assert.match(en(w, 'msg'), /thicker than in the last jar/, 'the same jar again is still compared with the other one');
  });
});

test('lab: compare needs the garden jar too; sandy then clay without garden does not tick it; any order works', () => {
  const w = H.mount(); jar(w, 'sandy', 'sand'); jar(w, 'clay', 'clay'); same(w.calls, [], 'sandy alone does not tick settle, two jars without garden do not tick compare');
  jar(w, 'garden', 'sand'); same([...new Set(w.calls)], ['compare'], 'garden seen, its guess was wrong: no settle');
  const w2 = H.mount(); jar(w2, 'garden', 'clay'); jar(w2, 'clay', 'sand'); same(w2.calls, [], 'two wrong guesses');
});

test('lab: after a wrong jar guess the jar shows the result and stays closed; a right first guess elsewhere opens it', () => {
  const w = H.mount(); jar(w, 'garden', 'clay'); same(w.calls, []);
  assert.match(en(w, 'msg'), /Different from your guess \(clay\): gravel lies at the very bottom\. This case is closed/); assert.match(vi(w, 'msg'), /tạm khoá/);
  for (let i = 0; i < 3; i++) { w.hit('shake'); assert.equal(w.role('jar-guess').children.length, 0, 'no second guess'); w.hit('settle'); w.hit('settle'); w.hit('settle'); }
  w.pick('sample', 'sandy'); w.pick('sample', 'garden'); w.hit('shake'); assert.equal(w.role('jar-guess').children.length, 0, 'choosing it again does not open it');
  same(w.calls, []);
  jar(w, 'sandy', 'clay'); w.pick('sample', 'garden'); w.hit('shake'); assert.equal(w.role('jar-guess').children.length, 0, 'a wrong guess elsewhere does not open it');
  jar(w, 'clay', 'clay'); assert.match(en(w, 'msg'), /closed case is open again/);
  w.calls.length = 0; jar(w, 'garden', 'gravel'); assert.ok(w.calls.includes('settle'));
});

test('lab: a guessed jar cannot be guessed again by shaking before it settles; a half settled jar ticks nothing', () => {
  const w = H.mount(); w.hit('shake'); w.pick('jar-guess', 'clay'); w.hit('shake');
  assert.equal(w.role('jar-guess').children.length, 0); assert.match(en(w, 'msg'), /Your guess: clay/);
  w.hit('settle'); w.hit('settle');
  w.pick('sample', 'sandy'); w.hit('shake'); w.pick('jar-guess', 'sand'); w.hit('settle'); w.hit('settle'); same(w.calls, []);
});

test('lab roots, task by its text: fresh and no-air; the starting pot is an example and cannot be guessed', () => {
  const w = H.mount(); w.pick('view', 'roots'); same(w.calls, []);
  assert.equal(needs(w), '011'); assert.equal(w.role('root-guess').children.length, 0);
  assert.match(en(w, 'pot-out'), /Plant: wilting/); assert.match(en(w, 'pot-out'), /Missing: water/); assert.match(en(w, 'pot-msg'), /^Example pot: the soil is dry and cracked/);
  assert.equal(count(w.svg(), 'plant wilted'), 1);
  w.hit('need-water');
  assert.doesNotMatch(w.says('en'), /healthy\. |prediction!|The roots get all three/); assert.equal(count(w.svg(), 'plant wilted'), 1, 'the picture waits for the guess');
  assert.match(en(w, 'pot-out'), /still shows the last pot/);
  w.pick('root-guess', 'fresh'); same(w.calls, ['fresh']); assert.match(en(w, 'pot-out'), /Plant: healthy/); assert.equal(count(w.svg(), 'plant fresh'), 1);
  w.hit('need-air'); w.pick('root-guess', 'wilted'); same([...new Set(w.calls)], ['fresh', 'no-air']);
  assert.match(en(w, 'pot-out'), /Plant: wilting/); assert.match(en(w, 'pot-out'), /Missing: air/); assert.match(en(w, 'pot-msg'), /flooded/);
  assert.equal(count(w.svg(), 'flood'), 1); assert.equal(count(w.svg(), 'plant wilted'), 1);
});

test('lab roots: every pot shows the right plant; only "all on" ticks fresh and only "air off alone" ticks no-air', () => {
  Object.keys(POT).filter((k) => k !== '011').forEach((k) => {
    const w = H.mount(); pot(w, k, null); w.calls.length = 0; pot(w, k, POT[k]);
    same(w.calls, k === '111' ? ['fresh'] : k === '101' ? ['no-air'] : [], k);
    assert.equal(count(w.svg(), 'plant ' + POT[k]), 1); assert.match(en(w, 'pot-msg'), /Right prediction/);
    assert.equal(m.plantState({ water: k[0] === '1', air: k[1] === '1', minerals: k[2] === '1' }), POT[k]);
    const x = H.mount(); pot(x, k, wrongOf(['fresh', 'wilted', 'yellow'], POT[k])); same(x.calls, [], 'wrong ' + k); assert.match(en(x, 'pot-msg'), /Different from your guess/);
  });
  const y = H.mount(); pot(y, '110', 'yellow'); assert.match(en(y, 'pot-out'), /yellow and small/); assert.match(en(y, 'pot-out'), /Missing: minerals/); assert.match(en(y, 'pot-msg'), /no minerals/);
});

test('lab roots: switching off and on again gives no second guess; a right first guess at another pot opens it', () => {
  const w = H.mount(); pot(w, '111', 'yellow'); same(w.calls, []);
  w.hit('need-water'); w.hit('need-water'); assert.equal(w.role('root-guess').children.length, 0); assert.match(en(w, 'pot-msg'), /closed for now/); assert.equal(count(w.svg(), 'plant fresh'), 1, 'the known result stays visible');
  pot(w, '110', 'wilted'); pot(w, '111', null); assert.equal(w.role('root-guess').children.length, 0);
  pot(w, '101', 'wilted'); same(w.calls, ['no-air']); assert.match(en(w, 'pot-msg'), /open again/);
  pot(w, '111', 'fresh'); assert.ok(w.calls.includes('fresh'));
  const z = H.mount(); jar(z, 'garden', 'sand'); pot(z, '110', 'yellow'); z.pick('view', 'jar'); assert.match(en(z, 'msg'), /Shake the jar again/); same(z.calls, [], 'coming back to the settled jar ticks nothing');
  jar(z, 'garden', 'gravel'); same(z.calls, ['settle'], 'a right pot opens a closed jar');
});

test('lab: a child who gets every case wrong is not stuck', () => {
  const w = H.mount(); Object.keys(JAR).forEach((s) => jar(w, s, wrongOf(['gravel', 'sand', 'clay'], JAR[s])));
  Object.keys(POT).filter((k) => k !== '011').forEach((k) => pot(w, k, wrongOf(['fresh', 'wilted', 'yellow'], POT[k])));
  same(w.calls, []); w.pick('view', 'jar'); jar(w, 'garden', 'gravel'); same(w.calls, ['settle']);
});

test('lab: the right button changes place; no fixed place, fixed order or fixed answer finishes all tasks', () => {
  const places = [], cases = Object.keys(JAR).map((s) => ['jar', s, JAR[s]]).concat(Object.keys(POT).filter((k) => k !== '011').map((k) => ['pot', k, POT[k]]));
  const show = (w, c) => { if (c[0] === 'jar') { w.pick('view', 'jar'); w.pick('sample', c[1]); w.hit('shake'); } else pot(w, c[1], null); return w.role(c[0] === 'jar' ? 'jar-guess' : 'root-guess').children.filter((b) => b.tag === 'button'); };
  const end = (w, c) => { if (c[0] === 'jar') { w.hit('settle'); w.hit('settle'); w.hit('settle'); } };
  cases.forEach((c) => { const v = show(H.mount(), c).map((b) => b.getAttribute('data-value')); assert.equal(new Set(v).size, 3); places.push(v.indexOf(c[2])); });
  same([...new Set(places.slice(0, 3))].sort(), [0, 1, 2]); [0, 1, 2].forEach((p) => assert.ok(places.filter((x) => x === p).length <= 5, 'place ' + p));
  const perms = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]], best = [];
  perms.forEach((o) => [cases, cases.slice().reverse()].forEach((list) => {
    const w = H.mount();
    for (let round = 0; round < 6; round++) list.forEach((c) => { for (const i of o) { const b = show(w, c); if (!b.length) break; b[i].dispatch('click'); end(w, c); } });
    const n = new Set(w.calls).size; best.push(n); assert.ok(n < TASKS.length, 'order ' + o + ' finished everything');
  }));
  ['gravel', 'sand', 'clay'].forEach((a) => ['fresh', 'wilted', 'yellow'].forEach((b) => {
    const w = H.mount();
    for (let round = 0; round < 6; round++) cases.forEach((c) => { const x = show(w, c).find((y) => y.getAttribute('data-value') === (c[0] === 'jar' ? a : b)); if (x) { x.dispatch('click'); end(w, c); } });
    assert.ok(new Set(w.calls).size < TASKS.length, a + ' ' + b);
  }));
  assert.ok(Math.max(...best) <= 2, 'most tasks a fixed order gets: ' + Math.max(...best));
});

test('lab: it never tells the amounts or the layer count that p-count, p-order and p-sandy ask about', () => {
  states().forEach((s) => { assert.doesNotMatch(s.vi, /\d+ (phần|lớp)/); assert.doesNotMatch(s.en, /\d+ (parts?|layers?)/); });
});

test('lab: switching views hides the other pane; pictures carry no text; the test DOM is case-sensitive like a browser', () => {
  const w = H.mount(), panes = w.root.all((e) => /soil5-pane/.test(e.className));
  same(panes.map((p) => p.hidden), [false, true]); w.pick('view', 'roots'); same(panes.map((p) => p.hidden), [true, false]); assert.equal(count(w.svg(), 'plant'), 1);
  w.pick('view', 'jar'); same(panes.map((p) => p.hidden), [false, true]); assert.doesNotMatch(w.svg(), /<text/);
  const broken = H.mount((src) => src.replace(/onclick:/g, 'onClick:')); assert.throws(() => { jar(broken, 'garden', 'gravel'); }, /button/); same(broken.calls, []);
});

/** Everything the lab can say, in both languages */
let said = null;
function states() {
  if (said) return said;
  const out = said = [], add = (w) => out.push({ vi: w.says('vi'), en: w.says('en') });
  Object.keys(JAR).forEach((s) => ['gravel', 'sand', 'clay'].forEach((g) => { const w = H.mount(); add(w); jar(w, 'garden', g); add(w); if (s !== 'garden') { w.pick('sample', s); add(w); w.hit('shake'); add(w); w.pick('jar-guess', g); add(w); ['settle', 'settle', 'settle'].forEach((r) => { w.hit(r); add(w); }); } }));
  Object.keys(POT).filter((k) => k !== '011').forEach((k) => ['fresh', 'wilted', 'yellow'].forEach((g) => { const w = H.mount(); pot(w, k, null); add(w); pot(w, k, g); add(w); }));
  return out;
}

/* ================= 6. wording, reading order, option balance, rule 91 ================= */
test('texts repaired after the review', () => {
  const q = (id) => H.questions(lesson)[id];
  assert.equal(q('p-tests').items[2].text.vi, 'Khuấy đất với nước rồi để yên, hạt to nằm dưới đáy'); assert.doesNotMatch(q('p-tests').items[2].text.vi, /trước khi khuấy/);
  assert.match(q('c-bubbles').prompt.vi, /một tơi xốp, một nén chặt/, 'compares two clods; s4-air asks where the bubbles come from');
  assert.match(svgOf(q('c-bubbles').figure), /class="clod crumbly"/); assert.match(svgOf(q('c-bubbles').figure), /class="clod packed"/); assert.equal(count(svgOf(q('c-bubbles').figure), 'bubble'), 0, 'no bubbles: the answer is not drawn');
  assert.equal(count(svgOf(q('a-hill').figure), 'stream'), 2); assert.equal(new Set([...svgOf(q('a-hill').figure).matchAll(/class="stream"[^>]*fill="([^"]+)"/g)].map((x) => x[1])).size, 1, 'both streams drawn alike');
  assert.doesNotMatch(q('p-order').wrongFeedback.vi, /sỏi|cát|sét|mùn/i); assert.doesNotMatch(q('p-order').wrongFeedback.en, /gravel|sand|clay|humus/i);
  const warn = blocks.find((b) => b.kind === 'warning').text; assert.match(warn.vi, /Làm xong phải rửa tay bằng xà phòng/); assert.match(warn.vi, /Không nếm/); assert.match(warn.en, /Always wash your hands with soap afterwards/);
  assert.match(steps.apply.mission.vi, /Đeo găng, và làm xong luôn rửa tay bằng xà phòng/); assert.match(steps.apply.mission.en, /Wear gloves, and always wash your hands/);
  assert.match(steps.summary.keyPoints[2].text.vi, /thường/); assert.match(steps.summary.keyPoints[2].text.en, /usually/);
});
test('each right option sits at its place; prompts match in VI and EN', () => { H.checkQuestions(lesson, { 'c-bubbles': 0, 'c-flood': 0, 'p-error': 0, 'p-sandy': 0, 'p-dark': 0, 'a-hill': 0, 'a-loosen': 0, 'a-compost': 0 }); same(H.questions(lesson)['p-needs'].options.map((o) => !!o.correct), [true, true, true, false, false]); });
test('nothing read before a question gives its answer', () => { H.checkSeenBefore(lesson, states(), 'p-error', null, ['p-sandy']); });
test('option lengths do not give the answer away', () => { H.checkBalance(lesson); });
test('rule 91: every figure fits, nothing overlaps, in VI, EN and both', () => {
  H.rule91Negatives(); const figs = H.allSvgs(steps); assert.ok(figs.length >= 25); const bad = []; figs.forEach(([where, svg]) => { try { H.checkRule91Svg(svg, where); } catch (e) { bad.push(e.message); } }); same(bad, []);
});
