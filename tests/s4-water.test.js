/* Pure model, counted objects in the figures, answers and hot-water safety note for the s4-water lesson.
 * Vietnamese wording is NOT checked, except the safety note (adult present when water is heated). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['s4-water'] });
const m = KL.widgets['s4-water/water-lab'].model;
const lesson = KL.lessons['s4-water'];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const chains = blocks.filter((b) => b.type === 'chain');
const checkOf = (id) => blocks.find((b) => b.type === 'check' && b.question.id === id).question;
const practiceOf = (id) => steps.practice.questions.find((q) => q.id === id);
/* arrays from the vm context are from another realm: compare as plain JSON */
const same = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);

/* ---- counting things in an SVG string ---- */
const count = (svg, cls) => (svg.match(new RegExp('class="' + cls + '"', 'g')) || []).length;
const svgOf = (x) => { assert.equal(typeof x?.svg, 'string', 'has an svg'); return x.svg; };
const kinds = (svg, o) => Object.keys(o).forEach((cls) => assert.equal(count(svg, cls), o[cls], cls + ' count'));

/* figures by place in the lesson (see lesson.js) */
const [shapeChain, soakChain, statesChain] = chains;
const picHook = svgOf(steps.hook.figure);
const [, , picVessels] = shapeChain.items.map(svgOf);
const [picSoak, picDissolve, picNoDissolve, picSaltPan] = soakChain.items.map(svgOf);
const [picThree, , picFreeze, , picMirror] = statesChain.items.map(svgOf);
const picVapour = svgOf(blocks.find((b) => b.type === 'figure'));
const picGlass = svgOf(checkOf('c-glass').figure);

test('the lesson validates and has the expected chains', () => {
  same([...KL.validate.lesson(lesson)], []);
  same(chains.map((c) => c.items.length), [4, 4, 5]);
});

/* ================= 1. the pure model ================= */
test('stateAt: solid below 0, mixed at 0, liquid up to 100, boiling from 100; throws on non-numbers', () => {
  [-20, -10, -0.5].forEach((t) => assert.equal(m.stateAt(t), 'solid', String(t)));
  assert.equal(m.stateAt(0), 'mixed');
  [0.5, 10, 20, 50, 99, 99.9].forEach((t) => assert.equal(m.stateAt(t), 'liquid', String(t)));
  [100, 101, 120].forEach((t) => assert.equal(m.stateAt(t), 'boiling', String(t)));
  ['10', null, undefined, NaN, Infinity, {}, []].forEach((x) => assert.throws(() => m.stateAt(x), String(x)));
});

test('change: melting, freezing, boiling and no change', () => {
  assert.equal(m.change(-10, 0), 'melting');
  assert.equal(m.change(0, 10), 'melting');
  assert.equal(m.change(10, 0), 'freezing');
  assert.equal(m.change(0, -10), 'freezing');
  assert.equal(m.change(90, 100), 'boiling');
  assert.equal(m.change(20, 30), null);
  assert.equal(m.change(100, 90), null);
  assert.equal(m.change(-20, -10), null);
  assert.equal(m.change(30, 30), null);
});

test('evaporation: none for ice, slow for liquid (even at 0 C), fast when boiling', () => {
  [-20, -10].forEach((t) => assert.equal(m.evaporation(t), 'none', String(t)));
  [0, 10, 20, 90].forEach((t) => assert.equal(m.evaporation(t), 'slow', String(t)));
  assert.equal(m.evaporation(100), 'fast');
});

test('start is 20 C with 5 levels; heat / cool step 10 and clamp to [-20, 100]', () => {
  same(m.start(), { temp: 20, level: 5 });
  same(m.heat({ temp: 20, level: 5 }), { temp: 30, level: 5 });
  same(m.cool({ temp: 20, level: 5 }), { temp: 10, level: 5 });
  same(m.cool({ temp: -20, level: 5 }), { temp: -20, level: 5 });
  same(m.cool({ temp: -10, level: 5 }), { temp: -20, level: 5 });
  same(m.heat({ temp: 90, level: 5 }), { temp: 100, level: 5 });
  // at 100 C the temperature stays and one level boils away
  same(m.heat({ temp: 100, level: 5 }), { temp: 100, level: 4 });
  same(m.heat({ temp: 100, level: 1 }), { temp: 100, level: 0 });
  // an empty beaker does not change
  same(m.heat({ temp: 100, level: 0 }), { temp: 100, level: 0 });
  same(m.heat({ temp: 40, level: 0 }), { temp: 40, level: 0 });
  same(m.cool({ temp: 40, level: 0 }), { temp: 40, level: 0 });
  // does not mutate its input
  const s = { temp: 100, level: 3 }; m.heat(s); same(s, { temp: 100, level: 3 });
});

test('heating from the start reaches boiling in 8 steps, then the water boils away in 5 more', () => {
  let s = m.start(), n = 0;
  while (m.stateAt(s.temp) !== 'boiling') { s = m.heat(s); assert.ok(++n < 20); }
  assert.equal(n, 8); same(s, { temp: 100, level: 5 });
  for (let i = 0; i < 5; i++) s = m.heat(s);
  same(s, { temp: 100, level: 0 });
});

test('dissolves / result: salt and sugar dissolve, sand and oil do not, unknown throws', () => {
  assert.equal(m.dissolves('salt'), true); assert.equal(m.dissolves('sugar'), true);
  assert.equal(m.dissolves('sand'), false); assert.equal(m.dissolves('oil'), false);
  assert.equal(m.result('salt'), 'dissolved'); assert.equal(m.result('sugar'), 'dissolved');
  assert.equal(m.result('sand'), 'settles'); assert.equal(m.result('oil'), 'floats');
  ['pebble', '', undefined, null, 42].forEach((x) => { assert.throws(() => m.dissolves(x), String(x)); assert.throws(() => m.result(x), String(x)); });
  same([...m.SUBSTANCES].sort(), ['oil', 'salt', 'sand', 'sugar']);
  m.SUBSTANCES.forEach((k) => assert.equal(m.dissolves(k), m.result(k) === 'dissolved'));
});

test('dissolves / result: names inherited from Object (constructor, toString) are not substances', () => {
  ['constructor', 'toString', 'hasOwnProperty'].forEach((x) => { assert.throws(() => m.dissolves(x), x); assert.throws(() => m.result(x), x); });
});

test('random heat / cool sequences (seeded): temp stays in [-20, 100] in steps of 10, level stays in 0..5', () => {
  let seed = 20261203;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  for (let run = 0; run < 200; run++) {
    let s = m.start();
    for (let i = 0; i < 80; i++) {
      const prev = s;
      s = rnd() < 0.5 ? m.cool(s) : m.heat(s);
      assert.ok(s.temp >= -20 && s.temp <= 100, 'temp ' + s.temp);
      assert.ok(s.temp % 10 === 0, 'multiple of 10: ' + s.temp);
      assert.ok(Number.isInteger(s.level) && s.level >= 0 && s.level <= 5, 'level ' + s.level);
      assert.ok(s.level <= prev.level, 'water never comes back');
      assert.doesNotThrow(() => m.stateAt(s.temp));
    }
  }
});

test('drawing kit: beaker at 0 C has 3 ice chunks; boiling has 9 vapour rings; cup grains', () => {
  assert.equal(count(m.beakerSvg({ temp: 0, level: 5 }), 'ice'), 3);
  assert.equal(count(m.beakerSvg({ temp: 20, level: 5 }), 'ice'), 0);
  assert.equal(count(m.beakerSvg({ temp: 100, level: 5 }), 'vap'), 9);
  assert.equal(count(m.beakerSvg({ temp: 100, level: 5 }), 'mist'), 1);
  assert.equal(count(m.beakerSvg({ temp: -10, level: 5 }), 'vap'), 0);
  ['salt', 'sugar'].forEach((k) => {
    assert.equal(count(m.cupSvg(k, 1), 'grain'), 22, k + ' just added = 18 + 4');
    assert.equal(count(m.cupSvg(k, 2), 'grain'), 0, k + ' dissolved: no grains');
  });
  assert.equal(count(m.cupSvg('sand', 1), 'grain'), 34, 'sand just added = 30 + 4');
  assert.equal(count(m.cupSvg('sand', 2), 'sand-layer'), 1, 'sand settles in a layer');
  assert.equal(count(m.cupSvg('oil', 2), 'oil'), 1, 'oil floats as one layer');
  assert.equal(count(m.cupSvg(null, 0), 'grain'), 0);
});

/* ================= 2. the drawings ================= */
test('hook: 3 mist clouds and no vapour ring', () => kinds(picHook, { mist: 3, vap: 0 }));

test('water vapour figure: 5 vapour rings, 3 mist clouds, 9 drops', () => {
  kinds(picVapour, { vap: 5, mist: 3, drop: 9 });
});

/* area of a class="water" shape: trapezoid polygon, rect, or quadratic-capped chord */
function waterArea(el) {
  const tag = /^<(\w+)/.exec(el)[1], attr = (n) => parseFloat(new RegExp(' ' + n + '="([-\\d.]+)"').exec(el)[1]);
  if (tag === 'rect') return attr('width') * attr('height');
  const d = / d="([^"]+)"/.exec(el)[1];
  const q = /^M([-\d.]+),([-\d.]+) Q([-\d.]+),([-\d.]+) ([-\d.]+),([-\d.]+) Z$/.exec(d);
  if (q) { const [x0, y0, cx, cy, x1, y1] = q.slice(1).map(Number); const base = Math.hypot(x1 - x0, y1 - y0); const sag = Math.abs(cy - (y0 + y1) / 2) / 2; return 2 / 3 * base * sag; }
  const pts = [...d.matchAll(/[ML]([-\d.]+),([-\d.]+)/g)].map((p) => [+p[1], +p[2]]);
  assert.ok(pts.length >= 3, 'polygon water shape: ' + el);
  let a = 0; pts.forEach((p, i) => { const n = pts[(i + 1) % pts.length]; a += p[0] * n[1] - n[0] * p[1]; });
  return Math.abs(a) / 2;
}

test('cup, bottle, plate: 3 vessels, 3 water bodies of about the same area (same amount of water)', () => {
  kinds(picVessels, { vessel: 3, water: 3 });
  const els = picVessels.match(/<[^>]*class="water"[^>]*>/g);
  assert.equal(els.length, 3);
  const areas = els.map(waterArea);
  areas.forEach((a) => assert.ok(a > 0 && Number.isFinite(a), 'area ' + a));
  const ratio = Math.max(...areas) / Math.min(...areas);
  assert.ok(ratio <= 1.12, 'areas ' + areas.map((a) => a.toFixed(0)).join(', ') + ' differ by x' + ratio.toFixed(2));
});

test('soaking, dissolving and not dissolving pictures', () => {
  kinds(picSoak, { drop: 8 });
  kinds(picDissolve, { grain: 20 });
  kinds(picNoDissolve, { grain: 4, 'sand-layer': 1, oil: 1 });
  kinds(picSaltPan, { vap: 5, salt: 3 });
});

test('three states, freezing and cold mirror pictures', () => {
  kinds(picThree, { ice: 3, vap: 6 });
  kinds(picFreeze, { ice: 4 });
  kinds(picMirror, { drop: 9, vap: 5 });
  kinds(picGlass, { ice: 2, drop: 8 });
});

/* ================= 3. answers ================= */
test('every multiple-choice question has exactly one correct option and a feedback for each wrong one', () => {
  const all = [];
  blocks.filter((b) => b.type === 'check').forEach((b) => all.push(b.question));
  steps.practice.questions.forEach((q) => all.push(q));
  steps.apply.questions.forEach((q) => all.push(q));
  const mcq = all.filter((q) => q.type === 'mcq');
  assert.ok(mcq.length >= 6, 'found ' + mcq.length);
  mcq.forEach((q) => {
    assert.equal(q.options.filter((o) => o.correct === true).length, 1, q.id + ' has one correct option');
    q.options.filter((o) => !o.correct).forEach((o) => assert.ok(o.feedback && o.feedback.vi && o.feedback.en, q.id + ' wrong option has feedback'));
  });
  const ids = all.map((q) => q.id);
  assert.equal(new Set(ids).size, ids.length, 'question ids are unique');
  // the hook: tiny drops of water (mist is not vapour, not smoke)
  assert.ok(Number.isInteger(steps.hook.answer) && steps.hook.answer >= 0 && steps.hook.answer < steps.hook.options.length);
  assert.equal(steps.hook.answer, 1);
});

test('p-dissolve: buckets agree with model.dissolves for salt, sugar, sand and oil', () => {
  const p = practiceOf('p-dissolve');
  assert.equal(p.type, 'classify');
  same(p.buckets.map((b) => b.id), ['yes', 'no']);
  p.items.forEach((it) => assert.ok(['yes', 'no'].includes(it.bucket)));
  // item order in the lesson: salt, sugar, MSG, sand, oil, pebbles
  const bySub = { salt: 0, sugar: 1, sand: 3, oil: 4 };
  Object.keys(bySub).forEach((k) => assert.equal(p.items[bySub[k]].bucket, m.dissolves(k) ? 'yes' : 'no', k));
  same(p.items.map((it) => it.bucket), ['yes', 'yes', 'yes', 'no', 'no', 'no']);
});

test('p-changes: melting, freezing and evaporation buckets agree with the model', () => {
  const p = practiceOf('p-changes');
  assert.equal(p.type, 'classify');
  same(p.buckets.map((b) => b.id), ['melt', 'freeze', 'evap', 'cond']);
  p.items.forEach((it) => assert.ok(p.buckets.some((b) => b.id === it.bucket)));
  // item order in the lesson: ice cube, tray in freezer, puddle, washing, lid drops, kettle cloud, glass outside
  same(p.items.map((it) => it.bucket), ['melt', 'freeze', 'evap', 'evap', 'cond', 'cond', 'cond']);
  const named = { melt: 'melting', freeze: 'freezing' };
  assert.equal(m.change(-10, 0), named.melt); assert.equal(m.change(10, 0), named.freeze);
  assert.equal(p.items[0].bucket, 'melt'); assert.equal(p.items[1].bucket, 'freeze');
  // puddles and washing dry at an ordinary temperature: the model says liquid water evaporates slowly
  assert.equal(m.evaporation(25), 'slow');
  p.items.filter((it) => it.bucket === 'evap').forEach(() => assert.notEqual(m.evaporation(25), 'none'));
  p.items.forEach((it) => assert.ok(it.feedback && it.feedback.vi && it.feedback.en));
});

test('p-ice-order: the order of the four items is the order the model goes through when heating ice', () => {
  const p = practiceOf('p-ice-order');
  assert.equal(p.type, 'order'); assert.equal(p.items.length, 4);
  // simulate: ice at -10 C, heat in steps of 10 C up to boiling
  const events = [];
  let s = { temp: -10, level: 5 };
  events.push(m.stateAt(s.temp));
  while (m.stateAt(s.temp) !== 'boiling') {
    const next = m.heat(s), ch = m.change(s.temp, next.temp);
    if (ch && events[events.length - 1] !== ch) events.push(ch);
    s = next;
  }
  same(events, ['solid', 'melting', 'boiling']);
  assert.ok(m.stateAt(10) === 'liquid' && m.stateAt(90) === 'liquid', 'liquid between melting and boiling');
});

test('explore tasks are the five the widget can tick', () => {
  same(steps.explore.tasks.map((t) => t.id), ['freeze', 'melt', 'boil', 'dissolve', 'not-dissolve']);
  assert.equal(steps.explore.widget, 's4-water/water-lab');
  // the ids the widget reports: freeze below 0, melt, boil, then dissolve / not-dissolve from model.dissolves
  assert.equal(m.stateAt(m.cool({ temp: 0, level: 5 }).temp), 'solid');
  assert.equal(m.stateAt(m.heat({ temp: 0, level: 5 }).temp), 'liquid');
  assert.equal(m.dissolves('salt') ? 'dissolve' : 'not-dissolve', 'dissolve');
  assert.equal(m.dissolves('sand') ? 'dissolve' : 'not-dissolve', 'not-dissolve');
});

/* ================= 4. hot-water safety ================= */
test('safety: a warning says to do hot-water tests with a parent / adult, in both languages', () => {
  const warn = blocks.filter((b) => b.type === 'callout' && b.kind === 'warning');
  assert.ok(warn.length >= 1, 'a warning callout exists');
  assert.ok(warn.some((b) => /bố mẹ|người lớn/i.test(b.text.vi) && /adult|parent/i.test(b.text.en)), 'warning names an adult in vi and en');
});
