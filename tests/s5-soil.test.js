/* Pure model, counted objects in the figures, answers, safety note and the lab widget (run in a tiny fake DOM) for the s5-soil lesson.
 * Science checked: a settled jar has, from the bottom up, gravel, sand, clay, clear water, then humus floating on top.
 * Vietnamese wording is NOT checked, except that the safety note is bilingual.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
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

test('bubble cup: 5 bubbles (the chain picture and the question picture)', () => {
  assert.equal(count(picBubbles, 'bubble'), 5);
  assert.equal(count(svgOf(checkOf('c-bubbles').figure), 'bubble'), 5);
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
  assert.equal(right('c-bubbles'), 'The gaps in soil hold air');
  assert.equal(right('c-flood'), 'Air', 'a flooded pot lacks air, not water');
  assert.match(right('p-error'), /Roots take water and minerals, not soil/);
  assert.equal(right('p-sandy'), 'The sand layer');
  assert.match(right('p-dark'), /dark/i, 'dark soil has more humus');
  const a = (id) => steps.apply.questions.find((q) => q.id === id).options.find((o) => o.correct).text.en;
  assert.equal(a('a-hill'), 'The bare hill');
  assert.match(a('a-loosen'), /loose, with more air/);
  assert.match(a('a-compost'), /humus/);
});

test('p-sandy agrees with the model: the thickest layer of sandy soil is the sand', () => {
  assert.equal(m.thickest('sandy'), 'sand');
  assert.match(practiceOf('p-sandy').options.find((o) => o.correct).text.en, /sand/i);
  // the wrong options name humus and clay, which are thin in sandy soil
  const L = m.layers('sandy'), parts = (id) => L.find((l) => l.id === id).parts;
  assert.ok(parts('humus') < parts('sand') && parts('clay') < parts('sand'));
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
  assert.equal(b(/bubbles/), 'air'); assert.equal(b(/paper/), 'water');
  assert.equal(b(/Gravel and sand/), 'solid'); assert.equal(b(/float/), 'solid'); assert.equal(b(/clay/i), 'solid');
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

/* ================= 5. the widget in a tiny fake DOM ================= */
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
const walk = (el, f) => { f(el); el.children.forEach((c) => walk(c, f)); };
const findAll = (el, pred) => { const o = []; walk(el, (e) => { if (pred(e)) o.push(e); }); return o; };
const find = (el, pred) => findAll(el, pred)[0] || null;
const role = (host, r) => find(host, (e) => e.attrs['data-role'] === r);
const drawn = (el) => findAll(el, () => true).map((e) => e._html).join('');   // every innerHTML written below el
const said = (host, r) => role(host, r).textContent;

function mount() {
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
  const host = new El('div'), done = [];
  KL.widgets[WIDGET](host, { done: (id) => done.push(id) });
  return { host, done };
}
const pick = (host, r, value) => {
  const group = role(host, r);
  assert.ok(group, 'group ' + r);
  const b = group.children.find((c) => c.attrs['data-value'] === value);
  assert.ok(b, r + ' button ' + value); b.click();
};
const press = (host, r) => { const b = role(host, r); assert.ok(b, 'button ' + r); b.click(); };
const layersDrawn = (host) => layerRects(drawn(host)); // whole widget markup
const settleFully = (host) => { press(host, 'shake'); press(host, 'settle'); press(host, 'settle'); press(host, 'settle'); };

test('widget: starts in the jar view with clear water; "settle" is disabled until the jar is shaken', () => {
  const { host, done } = mount();
  assert.equal(role(host, 'settle').disabled, true);
  assert.match(said(host, 'msg'), /lies at the bottom/);
  assert.equal(layersDrawn(host).length, 0);
  assert.equal(count(drawn(host), 'soil-mix'), 1);
  assert.equal(role(host, 'sample').children.length, 3);
  assert.equal(role(host, 'view').children.length, 2);
  press(host, 'shake');
  assert.equal(role(host, 'settle').disabled, false);
  assert.equal(count(drawn(host), 'mud'), 1);
  assert.match(said(host, 'msg'), /muddy/);
  same(done, [], 'nothing done yet');
});

test('widget: three presses of "settle" settle gravel, sand, clay; "settle" task ticks only at the end', () => {
  const { host, done } = mount();
  press(host, 'shake');
  press(host, 'settle'); same(ids(layersDrawn(host)), ['gravel', 'humus']); same(done, []);
  press(host, 'settle'); same(ids(layersDrawn(host)), ['gravel', 'sand', 'humus']); same(done, []);
  press(host, 'settle'); same(ids(layersDrawn(host)), ['gravel', 'sand', 'clay', 'humus']);
  same(done, ['settle']);
  assert.equal(role(host, 'settle').disabled, true, 'nothing more to settle');
  const out = said(host, 'jar-out');
  assert.match(out, /gravel: 2 parts/); assert.match(out, /sand: 7 parts/); assert.match(out, /clay: 6 parts/); assert.match(out, /humus: 5 parts/);
  assert.match(out, /Whole jar: 20 parts/);
  assert.ok(out.indexOf('humus') < out.indexOf('clay') && out.indexOf('clay') < out.indexOf('sand') && out.indexOf('sand') < out.indexOf('gravel'), 'listed top-down like the jar');
  assert.match(said(host, 'msg'), /thickest layer in this sample is sand/);
});

test('widget: "compare" needs a second sample settled; repeating the same sample does not tick it; the thickest layer is named', () => {
  const { host, done } = mount();
  settleFully(host);
  settleFully(host);   // garden again
  same([...new Set(done)], ['settle'], 'same sample twice is not a comparison');
  pick(host, 'sample', 'sandy');
  assert.equal(role(host, 'settle').disabled, true, 'a new sample starts unshaken');
  assert.equal(layersDrawn(host).length, 0);
  settleFully(host);
  assert.ok(done.includes('compare'));
  assert.match(said(host, 'jar-out'), /sand: 14 parts/);
  assert.match(said(host, 'msg'), /thickest layer in this sample is sand/);
  pick(host, 'sample', 'clay'); settleFully(host);
  assert.match(said(host, 'jar-out'), /gravel: 1 part(?!s)/, 'singular for one part');
  assert.match(said(host, 'msg'), /thickest layer in this sample is clay/);
});

test('widget: a sample that is only half settled never ticks anything', () => {
  const { host, done } = mount();
  press(host, 'shake'); press(host, 'settle'); press(host, 'settle');
  pick(host, 'sample', 'sandy'); press(host, 'shake'); press(host, 'settle'); press(host, 'settle');
  same(done, []);
});

test('widget roots: starts with no water (wilting); the right button presses tick "fresh" and "no-air"', () => {
  const { host, done } = mount();
  pick(host, 'view', 'roots');
  same(done, [], 'opening the view ticks nothing');
  assert.equal(role(host, 'need-water').attrs['aria-pressed'], 'false');
  assert.equal(role(host, 'need-air').attrs['aria-pressed'], 'true');
  assert.match(said(host, 'pot-out'), /Plant: wilting/); assert.match(said(host, 'pot-out'), /Missing: water/);
  assert.match(said(host, 'pot-msg'), /dry and cracked/);
  assert.equal(count(drawn(host), 'plant wilted'), 1);
  // turning air off while there is still no water is not the "flooded" task
  press(host, 'need-air');
  same(done, []);
  assert.match(said(host, 'pot-msg'), /dry and packed hard/);
  press(host, 'need-air');
  // water on with air and minerals on: fresh
  press(host, 'need-water');
  same(done, ['fresh']);
  assert.match(said(host, 'pot-out'), /Plant: healthy/);
  assert.equal(count(drawn(host), 'plant fresh'), 1);
  assert.equal(role(host, 'need-water').attrs['aria-pressed'], 'true');
  // keep the water, turn the air off: flooded and wilted
  press(host, 'need-air');
  same(done, ['fresh', 'no-air']);
  assert.match(said(host, 'pot-out'), /Plant: wilting/); assert.match(said(host, 'pot-out'), /Missing: air/);
  assert.match(said(host, 'pot-msg'), /flooded/);
  assert.equal(count(drawn(host), 'flood'), 1);
  assert.equal(count(drawn(host), 'plant wilted'), 1);
});

test('widget roots: only minerals off gives a yellow, small plant; wilting wins when water or air is also missing', () => {
  const { host, done } = mount();
  pick(host, 'view', 'roots');
  press(host, 'need-water');                  // water + air + minerals
  press(host, 'need-minerals');
  assert.match(said(host, 'pot-out'), /yellow and small/);
  assert.match(said(host, 'pot-out'), /Missing: minerals/);
  assert.match(said(host, 'pot-msg'), /no minerals/);
  assert.equal(count(drawn(host), 'plant yellow'), 1);
  same(done, ['fresh'], 'fresh was ticked on the way, yellow ticks nothing');
  press(host, 'need-water');                  // now no water and no minerals
  assert.match(said(host, 'pot-out'), /Plant: wilting/);
  assert.match(said(host, 'pot-out'), /Missing: water, minerals/);
});

test('widget roots: no-air tick needs water on; it does not tick with every need on or when only minerals go', () => {
  const { host, done } = mount();
  pick(host, 'view', 'roots');
  press(host, 'need-water'); press(host, 'need-minerals'); press(host, 'need-minerals');   // all on again
  same([...new Set(done)], ['fresh']);
  assert.ok(!done.includes('no-air'));
});

test('widget: switching views hides the other pane and draws the pot only in roots view', () => {
  const { host } = mount();
  const panes = findAll(host, (e) => /soil5-pane/.test(e.className));
  assert.equal(panes.length, 2);
  assert.equal(panes[0].hidden, false); assert.equal(panes[1].hidden, true);
  pick(host, 'view', 'roots');
  assert.equal(panes[0].hidden, true); assert.equal(panes[1].hidden, false);
  assert.equal(count(drawn(panes[1]), 'plant'), 1);
  pick(host, 'view', 'jar');
  assert.equal(panes[0].hidden, false); assert.equal(panes[1].hidden, true);
});
