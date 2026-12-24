/* Pure model, scene / filter drawings, counted objects in the lesson's pictures, answers and structure for s4-water-cycle.
 * Vietnamese wording is NOT checked. Blocks are found by structure / index; `en` is used only for the order question. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['s4-water-cycle'] });
const m = KL.widgets['s4-water-cycle/cycle-lab'].model;
const lesson = KL.lessons['s4-water-cycle'];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const chains = blocks.filter((b) => b.type === 'chain');
const checks = blocks.filter((b) => b.type === 'check').map((b) => b.question);
const practice = steps.practice.questions;
const same = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);

/* ---- counting things in an SVG string ---- */
const count = (svg, cls) => (svg.match(new RegExp('class="' + cls + '"', 'g')) || []).length;
const svgOf = (x) => { assert.equal(typeof x?.svg, 'string', 'has an svg'); return x.svg; };
const kinds = (svg, o) => Object.keys(o).forEach((cls) => assert.equal(count(svg, cls), o[cls], cls + ' count'));
const layerCount = (svg, name) => (svg.match(new RegExp('class="layer layer-' + name + '"', 'g')) || []).length;
const nums = (s) => (s.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);

/* ---- geometry ---- */
const arrowsOf = (svg) => [...svg.matchAll(/<path class="arrow" d="M(-?[\d.]+),(-?[\d.]+) L(-?[\d.]+),(-?[\d.]+)/g)]
  .map((r) => ({ x1: +r[1], y1: +r[2], x2: +r[3], y2: +r[4] }));
const pathD = (svg, cls) => [...svg.matchAll(new RegExp('<path class="' + cls + '"[^>]* d="([^"]+)"', 'g'))].map((r) => r[1]);
/* bounding box of an absolute-command path made of M/L/H/V/Q/Z */
function bbox(d) {
  const xs = [], ys = [];
  let cx = 0, cy = 0;
  [...d.matchAll(/([MLHVQZ])([^MLHVQZ]*)/g)].forEach(([, c, rest]) => {
    const n = nums(rest);
    if (c === 'H') { cx = n[0]; xs.push(cx); } else if (c === 'V') { cy = n[0]; ys.push(cy); } else if (c !== 'Z') {
      for (let i = 0; i < n.length; i += 2) { cx = n[i]; cy = n[i + 1]; xs.push(cx); ys.push(cy); }
    }
  });
  return { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) };
}
const distToBox = (x, y, b) => Math.hypot(Math.max(b.x0 - x, 0, x - b.x1), Math.max(b.y0 - y, 0, y - b.y1));
const inBox = (x, y, b, pad) => x >= b.x0 - pad && x <= b.x1 + pad && y >= b.y0 - pad && y <= b.y1 + pad;
function cloudBox(svg) {
  const g = /<g class="cloud"[^>]*>(.*?)<\/g>/.exec(svg)[1];
  const cs = [...g.matchAll(/<circle cx="(-?[\d.]+)" cy="(-?[\d.]+)" r="([\d.]+)"/g)].map((r) => ({ x: +r[1], y: +r[2], r: +r[3] }));
  return { x0: Math.min(...cs.map((c) => c.x - c.r)), x1: Math.max(...cs.map((c) => c.x + c.r)), y0: Math.min(...cs.map((c) => c.y - c.r)), y1: Math.max(...cs.map((c) => c.y + c.r)) };
}

/* ---- pictures by place in the lesson (see lesson.js) ---- */
const [cycleChain, needChain, trashChain, filterChain, binChain] = chains;
const [picEvap, picCond, picRain, picFlow] = cycleChain.items.map(svgOf);
const picFullCycle = svgOf(blocks.find((b) => b.type === 'figure'));
const picCloudCheck = svgOf(checks[0].figure);
const [, , picAnimal, picFarm] = needChain.items.map(svgOf);
const picTrash = svgOf(trashChain.items[0]), picSick = svgOf(trashChain.items[3]);
const [picFilter, picTwoGlassesChain, picBoil] = filterChain.items.map(svgOf);
const picBin = svgOf(binChain.items[3]);
const picHook = svgOf(steps.hook.figure);
const picLidFly = svgOf(practice.find((q) => q.id === 'p-two-glasses').figure);
const picTwoJars = svgOf(checks[1].figure);
const picDryYard = svgOf(steps.apply.questions.find((q) => q.id === 'a-puddle').figure);

/* ================= 1. the pure model ================= */
test('the lesson validates and has the expected chains and version', () => {
  same([...KL.validate.lesson(lesson)], []);
  assert.equal(lesson.version, 5);
  same(chains.map((c) => c.items.length), [4, 4, 4, 3, 4]);
  assert.equal(checks.length, 2);
});

test('constants: stages, layers, cloud and vapour maxima', () => {
  same(m.STAGES, ['evaporation', 'condensation', 'rain', 'flow']);
  same(m.LAYERS, ['gravel', 'sand', 'charcoal']);
  assert.equal(m.CLOUD_MAX, 3); assert.equal(m.VAPOUR_MAX, 3);
});

test('next: start -> evaporation -> condensation -> rain -> flow -> evaporation; unknown throws', () => {
  assert.equal(m.next('start'), 'evaporation');
  assert.equal(m.next('evaporation'), 'condensation');
  assert.equal(m.next('condensation'), 'rain');
  assert.equal(m.next('rain'), 'flow');
  assert.equal(m.next('flow'), 'evaporation');
  m.STAGES.forEach((s, i) => assert.equal(m.next(s), m.STAGES[(i + 1) % 4]));
  ['', 'snow', 'constructor', 'toString', undefined, null, 3].forEach((x) => assert.throws(() => m.next(x), String(x)));
});

test('start state and canRain', () => {
  same(m.start(), { stage: 'start', vapour: 0, cloud: 0, loops: 0 });
  assert.notEqual(m.start(), m.start(), 'a fresh object each time');
  [0, 1, 2].forEach((c) => assert.equal(m.canRain(c), false, String(c)));
  [3, 4].forEach((c) => assert.equal(m.canRain(c), true, String(c)));
});

test('check: reason codes for every action in typical states', () => {
  const S = (stage, vapour, cloud) => ({ stage, vapour, cloud, loops: 0 });
  const t = (s, exp) => Object.keys(exp).forEach((a) => assert.equal(m.check(s, a), exp[a], JSON.stringify(s) + ' ' + a));
  t(m.start(), { sun: null, cool: 'no-vapour', rain: 'no-cloud', flow: 'no-rain' });
  t(S('evaporation', 3, 0), { sun: 'vapour-up', cool: null, rain: 'no-cloud', flow: 'no-rain' });
  t(S('condensation', 2, 1), { sun: 'vapour-up', cool: null, rain: 'cloud-thin', flow: 'no-rain' });
  t(S('condensation', 1, 2), { sun: 'vapour-up', cool: null, rain: 'cloud-thin', flow: 'no-rain' });
  t(S('condensation', 0, 3), { sun: 'cloud-heavy', cool: 'cloud-heavy', rain: null, flow: 'no-rain' });
  t(S('rain', 0, 0), { sun: 'flow-first', cool: 'flow-first', rain: 'no-cloud', flow: null });
  t(S('flow', 0, 0), { sun: null, cool: 'no-vapour', rain: 'no-cloud', flow: 'no-rain' });
  ['', 'snow', 'constructor', undefined, null].forEach((a) => {
    assert.throws(() => m.check(m.start(), a), 'check ' + String(a));
    assert.throws(() => m.act(m.start(), a), 'act ' + String(a));
  });
});

test('act: each action moves the state exactly as the lesson says', () => {
  same(m.act(m.start(), 'sun'), { stage: 'evaporation', vapour: 3, cloud: 0, loops: 0 });
  same(m.act({ stage: 'evaporation', vapour: 3, cloud: 0, loops: 0 }, 'cool'), { stage: 'condensation', vapour: 2, cloud: 1, loops: 0 });
  same(m.act({ stage: 'condensation', vapour: 1, cloud: 2, loops: 0 }, 'cool'), { stage: 'condensation', vapour: 0, cloud: 3, loops: 0 });
  same(m.act({ stage: 'condensation', vapour: 0, cloud: 3, loops: 0 }, 'rain'), { stage: 'rain', vapour: 0, cloud: 0, loops: 0 });
  same(m.act({ stage: 'rain', vapour: 0, cloud: 0, loops: 0 }, 'flow'), { stage: 'flow', vapour: 0, cloud: 0, loops: 1 });
});

test('invalid actions return the very same object (no copy), valid ones return a new object', () => {
  const s = m.start();
  ['cool', 'rain', 'flow'].forEach((a) => assert.equal(m.act(s, a), s, a));
  const r = m.act(s, 'sun');
  assert.notEqual(r, s);
  const heavy = { stage: 'condensation', vapour: 0, cloud: 3, loops: 2 };
  assert.equal(m.act(heavy, 'sun'), heavy); assert.equal(m.act(heavy, 'cool'), heavy); assert.equal(m.act(heavy, 'flow'), heavy);
});

test('a full loop: sun, cool x3, rain, flow ends at flow with 1 loop; a second loop gives 2', () => {
  let s = m.start();
  ['sun', 'cool', 'cool', 'cool', 'rain', 'flow'].forEach((a) => { assert.equal(m.check(s, a), null, a); s = m.act(s, a); });
  same(s, { stage: 'flow', vapour: 0, cloud: 0, loops: 1 });
  ['sun', 'cool', 'cool', 'cool', 'rain', 'flow'].forEach((a) => { s = m.act(s, a); });
  same(s, { stage: 'flow', vapour: 0, cloud: 0, loops: 2 });
});

test('the stages visited by a loop follow m.next', () => {
  let s = m.start();
  const seen = [];
  [['sun', 'evaporation'], ['cool', 'condensation'], ['cool', 'condensation'], ['cool', 'condensation'], ['rain', 'rain'], ['flow', 'flow']].forEach(([a, exp]) => {
    s = m.act(s, a);
    assert.equal(s.stage, exp);
    if (seen[seen.length - 1] !== s.stage) { if (seen.length) assert.equal(s.stage, m.next(seen[seen.length - 1])); seen.push(s.stage); }
  });
  same(seen, m.STAGES);
});

function deepFreeze(o) { Object.keys(o).forEach((k) => { if (o[k] && typeof o[k] === 'object') deepFreeze(o[k]); }); return Object.freeze(o); }

test('random actions (seeded, 500 steps x 40 runs): invariants hold and act never mutates', () => {
  let seed = 20261203;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const ACTIONS = ['sun', 'cool', 'rain', 'flow'], REASONS = ['flow-first', 'vapour-up', 'cloud-heavy', 'no-vapour', 'no-cloud', 'cloud-thin', 'no-rain'];
  let rains = 0, flows = 0, sameObj = 0;
  for (let run = 0; run < 40; run++) {
    let s = deepFreeze(m.start());
    for (let i = 0; i < 500; i++) {
      const a = ACTIONS[Math.floor(rnd() * 4)];
      const why = m.check(s, a);
      const before = JSON.stringify(s);
      const n = m.act(s, a);
      assert.equal(JSON.stringify(s), before, 'input not mutated');
      if (why !== null) { assert.ok(REASONS.includes(why), 'known reason ' + why); assert.equal(n, s, 'invalid action returns s itself'); sameObj++; } else {
        assert.notEqual(n, s, 'valid action returns a new object');
        if (a === 'rain') { assert.equal(s.cloud, 3, 'rain only from a heavy cloud'); rains++; }
        if (a === 'flow') { assert.equal(s.stage, 'rain'); assert.equal(n.loops, s.loops + 1); flows++; }
        if (a !== 'flow') assert.equal(n.loops, s.loops, 'loops only grow on flow');
        if (a === 'cool') { assert.equal(n.cloud, s.cloud + 1); assert.equal(n.vapour, s.vapour - 1); }
      }
      assert.ok(Number.isInteger(n.vapour) && n.vapour >= 0 && n.vapour <= 3, 'vapour ' + n.vapour);
      assert.ok(Number.isInteger(n.cloud) && n.cloud >= 0 && n.cloud <= 3, 'cloud ' + n.cloud);
      assert.ok(n.vapour + n.cloud <= 3, 'vapour + cloud <= 3: ' + JSON.stringify(n));
      assert.ok(m.STAGES.includes(n.stage) || n.stage === 'start');
      s = deepFreeze(n);
    }
  }
  assert.ok(rains > 100 && flows > 100 && sameObj > 100, 'the walk exercised every path: ' + [rains, flows, sameObj]);
});

test('filter: dedups, orders by LAYERS, turbidity = 3 - distinct layers, germs stay, never safe', () => {
  const subsets = [[], ['gravel'], ['sand'], ['charcoal'], ['gravel', 'sand'], ['gravel', 'charcoal'], ['sand', 'charcoal'], ['gravel', 'sand', 'charcoal']];
  subsets.forEach((l) => {
    const r = m.filter(l);
    same(r.layers, l); assert.equal(r.turbidity, 3 - l.length);
    assert.equal(r.boiled, false); assert.equal(r.germs, true); assert.equal(r.safeToDrink, false);
  });
  same(m.filter(['charcoal', 'gravel']).layers, ['gravel', 'charcoal']);
  same(m.filter(['charcoal', 'sand', 'gravel']).layers, ['gravel', 'sand', 'charcoal']);
  const d = m.filter(['sand', 'sand', 'gravel', 'sand']);
  same(d.layers, ['gravel', 'sand']); assert.equal(d.turbidity, 1);
  assert.equal(m.filter().turbidity, 3); assert.equal(m.filter(null).turbidity, 3);
  [['cotton'], ['gravel', 'mud'], ['constructor'], [''], [null]].forEach((l) => assert.throws(() => m.filter(l), JSON.stringify(l)));
  const input = ['sand', 'gravel']; m.filter(input); same(input, ['sand', 'gravel']);
});

test('boil: kills germs; safe to drink only when clear (turbidity 0); keeps layers and turbidity; does not mutate', () => {
  [0, 1, 2, 3].forEach((t) => {
    const l = m.LAYERS.slice(0, 3 - t);
    const f = m.filter(l), before = JSON.stringify(f);
    const b = m.boil(f);
    assert.equal(JSON.stringify(f), before, 'input not mutated');
    assert.equal(b.boiled, true); assert.equal(b.germs, false);
    assert.equal(b.turbidity, t); same(b.layers, l);
    assert.equal(b.safeToDrink, t === 0, 'turbidity ' + t);
  });
  assert.equal(m.boil(m.boil(m.filter(m.LAYERS))).safeToDrink, true, 'boiling twice is still fine');
});

/* ================= 2. the scene drawing (400 x 300) ================= */
const ALLARROWS = { evap: true, cond: true, rain: true, flow: true };

test('scene: viewBox 400x300; empty scene has sea, land, river and nothing animated', () => {
  const svg = m.sceneSvg({});
  assert.match(svg, /viewBox="0 0 400 300"/);
  kinds(svg, { vap: 0, cloud: 0, rain: 0, arrow: 0, sea: 1, land: 1, river: 1 });
  assert.equal(m.sceneSvg().length > 100, true, 'no argument is fine');
});

test('scene: vapour rings = 3 per unit (max 9), clamped', () => {
  [0, 1, 2, 3].forEach((v) => assert.equal(count(m.sceneSvg({ vapour: v }), 'vap'), v * 3, 'vapour ' + v));
  assert.equal(count(m.sceneSvg({ vapour: 5 }), 'vap'), 9);
  assert.equal(count(m.sceneSvg({ vapour: -2 }), 'vap'), 0);
});

test('scene: one cloud group with data-level = cloud (1..3), none at 0, clamped, wider when heavier', () => {
  assert.equal(count(m.sceneSvg({ cloud: 0 }), 'cloud'), 0);
  const widths = [1, 2, 3].map((c) => {
    const svg = m.sceneSvg({ cloud: c });
    assert.equal(count(svg.replace(/class="cloud" data-level/g, 'class="cloud"'), 'cloud'), 1);
    assert.equal((svg.match(/<g class="cloud" data-level="(\d)"/g) || []).length, 1);
    assert.match(svg, new RegExp('<g class="cloud" data-level="' + c + '"'));
    const b = cloudBox(svg); return b.x1 - b.x0;
  });
  assert.ok(widths[0] < widths[1] && widths[1] < widths[2], 'cloud grows: ' + widths);
  assert.match(m.sceneSvg({ cloud: 9 }), /data-level="3"/);
});

test('scene: 9 rain drops when raining (with a cloud even at cloud 0), none otherwise', () => {
  assert.equal(count(m.sceneSvg({ rain: true, cloud: 0 }), 'rain'), 9);
  assert.equal(count(m.sceneSvg({ rain: true, cloud: 0 }), 'cloud'), 1, 'rain needs a cloud above it');
  assert.equal(count(m.sceneSvg({ rain: true, cloud: 3 }), 'rain'), 9);
  assert.equal(count(m.sceneSvg({ rain: true, cloud: 3 }), 'cloud'), 1);
  assert.equal(count(m.sceneSvg({ rain: false, cloud: 3 }), 'rain'), 0);
  assert.equal(count(m.sceneSvg({ cloud: 2 }), 'rain'), 0);
});

test('scene: the sea lies on the left (x < 202), the river and land on the right of it', () => {
  const svg = m.sceneSvg({});
  const sea = bbox(pathD(svg, 'sea')[0]);
  assert.ok(sea.x0 <= 0 && sea.x1 <= 202 && sea.x1 > 150, JSON.stringify(sea));
  assert.ok(sea.y0 > 150 && sea.y1 <= 300, 'sea is the low part: ' + JSON.stringify(sea));
  const land = bbox(pathD(svg, 'land')[0]);
  assert.ok(land.x1 >= 380 && land.y0 < sea.y0, 'land reaches the right edge and the mountain is higher than the sea: ' + JSON.stringify(land));
});

test('scene: arrows only appear when asked, one per kind', () => {
  assert.equal(count(m.sceneSvg({ arrows: ALLARROWS }), 'arrow'), 4);
  ['evap', 'cond', 'rain', 'flow'].forEach((k) => assert.equal(count(m.sceneSvg({ arrows: { [k]: true } }), 'arrow'), 1, k));
  assert.equal(count(m.sceneSvg({ arrows: {} }), 'arrow'), 0);
});

test('scene arrows point the right way (geometry, not just numbers)', () => {
  const one = (k, o) => { const a = arrowsOf(m.sceneSvg(Object.assign({ arrows: { [k]: true } }, o))); assert.equal(a.length, 1, k); return a[0]; };
  const sea = bbox(pathD(m.sceneSvg({}), 'sea')[0]);
  const ev = one('evap');
  assert.ok(ev.y1 < sea.y0 + 1 && ev.y2 < ev.y1 - 50, 'goes up from the sea: ' + JSON.stringify(ev));
  assert.equal(ev.x1, ev.x2, 'straight up');
  assert.ok(ev.x1 >= sea.x0 && ev.x1 <= sea.x1, 'over the sea');
  const co = one('cond', { cloud: 3 });
  const cb = cloudBox(m.sceneSvg({ cloud: 3 }));
  const cc = { x: (cb.x0 + cb.x1) / 2, y: (cb.y0 + cb.y1) / 2 };
  assert.ok(Math.hypot(co.x2 - cc.x, co.y2 - cc.y) < Math.hypot(co.x1 - cc.x, co.y1 - cc.y), 'gets closer to the cloud centre');
  assert.ok(inBox(co.x2, co.y2, cb, 0), 'tip is inside the cloud: ' + JSON.stringify([co, cb]));
  assert.ok(!inBox(co.x1, co.y1, cb, 0), 'tail is outside the cloud');
  assert.ok(co.y2 < co.y1 && co.x2 > co.x1, 'up and to the right');
  const ra = one('rain');
  assert.ok(ra.y2 > ra.y1 + 30, 'goes down'); assert.equal(ra.x1, ra.x2, 'straight down'); assert.ok(ra.x1 > sea.x1, 'on the mountain side');
  const fl = one('flow');
  assert.ok(fl.x2 < fl.x1, 'goes left');
  assert.ok(distToBox(fl.x2, fl.y2, sea) < distToBox(fl.x1, fl.y1, sea), 'gets closer to the sea');
  assert.ok(distToBox(fl.x2, fl.y2, sea) <= 15, 'ends at the sea shore: ' + distToBox(fl.x2, fl.y2, sea));
  assert.ok(fl.y2 > fl.y1, 'down along the river');
  assert.ok(fl.y1 > sea.y0, 'starts on low land by the river');
});

test('scene arrows: all four keep their own positions when shown together', () => {
  const all = arrowsOf(m.sceneSvg({ arrows: ALLARROWS }));
  same(all, ['evap', 'cond', 'rain', 'flow'].map((k) => arrowsOf(m.sceneSvg({ arrows: { [k]: true } }))[0]));
});

test('scene: labels add text only; cold adds a snow mark, not vapour or cloud', () => {
  const plain = m.sceneSvg({ arrows: ALLARROWS }), labelled = m.sceneSvg({ arrows: ALLARROWS, labels: true });
  assert.ok(count(labelled, 'bi-svg') > count(plain, 'bi-svg'));
  assert.equal(count(labelled, 'arrow'), 4);
  assert.equal(count(m.sceneSvg({ cold: true }), 'snow'), 1);
  assert.equal(count(m.sceneSvg({}), 'snow'), 0);
});

test('scene: the lab states give the right pictures (vapour/cloud/rain/arrows per model state)', () => {
  let s = m.start();
  const view = (st) => m.sceneSvg({ vapour: st.vapour, cloud: st.cloud, rain: st.stage === 'rain', flow: st.stage === 'flow' });
  s = m.act(s, 'sun'); kinds(view(s), { vap: 9, cloud: 0, rain: 0 });
  s = m.act(s, 'cool'); kinds(view(s), { vap: 6, cloud: 1, rain: 0 });
  s = m.act(s, 'cool'); kinds(view(s), { vap: 3, cloud: 1, rain: 0 }); assert.match(view(s), /data-level="2"/);
  s = m.act(s, 'cool'); kinds(view(s), { vap: 0, cloud: 1, rain: 0 }); assert.match(view(s), /data-level="3"/);
  s = m.act(s, 'rain'); kinds(view(s), { vap: 0, cloud: 1, rain: 9 });
  s = m.act(s, 'flow'); kinds(view(s), { vap: 0, cloud: 0, rain: 0 });
});

/* ================= 3. the filter drawing (400 x 330) ================= */
const SUBSETS = [[], ['gravel'], ['sand'], ['charcoal'], ['gravel', 'sand'], ['gravel', 'charcoal'], ['sand', 'charcoal'], ['gravel', 'sand', 'charcoal']];

test('filter drawing: layers present / empty slots / cotton for all 8 subsets x poured x boiled', () => {
  SUBSETS.forEach((layers) => [false, true].forEach((poured) => [false, true].forEach((boiled) => {
    const tag = JSON.stringify({ layers, poured, boiled });
    const svg = m.filterSvg({ layers, poured, boiled });
    assert.match(svg, /viewBox="0 0 400 330"/);
    m.LAYERS.forEach((n) => assert.equal(layerCount(svg, n), layers.includes(n) ? 1 : 0, n + ' ' + tag));
    assert.equal(layerCount(svg, 'cotton'), 1, 'cotton is always there ' + tag);
    assert.equal(count(svg, 'slot'), 3 - layers.length, 'empty slots ' + tag);
  })));
});

test('filter drawing: layers sit top to bottom gravel, sand, charcoal, then cotton below', () => {
  const svg = m.filterSvg({ layers: m.LAYERS });
  const y = {};
  ['gravel', 'sand', 'charcoal', 'cotton'].forEach((n) => { y[n] = bbox(new RegExp('<path class="layer layer-' + n + '" d="([^"]+)"').exec(svg)[1]); });
  assert.deepEqual([y.gravel.y0, y.gravel.y1], [58, 104]);
  assert.deepEqual([y.sand.y0, y.sand.y1], [104, 150]);
  assert.deepEqual([y.charcoal.y0, y.charcoal.y1], [150, 196]);
  assert.ok(y.cotton.y0 >= y.charcoal.y1, 'cotton is below charcoal');
  assert.ok(y.gravel.y1 <= y.sand.y0 && y.sand.y1 <= y.charcoal.y0);
});

test('filter drawing: an empty slot sits at the place of the missing layer', () => {
  const slotY = (svg) => [...svg.matchAll(/<rect class="slot" x="\d+" y="(\d+)" width="\d+" height="(\d+)"/g)].map((r) => [+r[1], +r[1] + +r[2]]);
  const ranges = { gravel: [58, 104], sand: [104, 150], charcoal: [150, 196] };
  m.LAYERS.forEach((missing) => {
    const [a] = slotY(m.filterSvg({ layers: m.LAYERS.filter((n) => n !== missing) }));
    assert.ok(a[0] >= ranges[missing][0] && a[1] <= ranges[missing][1], missing + ' slot ' + a);
  });
});

test('filter drawing: out-water exists only when poured, with data-turbidity from the model; mud = 3 + 3 x turbidity', () => {
  SUBSETS.forEach((layers) => {
    const tb = m.filter(layers).turbidity;
    const before = m.filterSvg({ layers, poured: false });
    assert.equal((before.match(/out-water/g) || []).length, 0);
    assert.equal(count(before, 'mud'), 0); assert.equal(count(before, 'germ'), 0); assert.equal(count(before, 'tick'), 0);
    [false, true].forEach((boiled) => {
      const svg = m.filterSvg({ layers, poured: true, boiled });
      const ow = [...svg.matchAll(/<path class="out-water" data-turbidity="(\d)"/g)];
      assert.equal(ow.length, 1); assert.equal(+ow[0][1], tb, 'turbidity ' + JSON.stringify(layers));
      assert.equal(count(svg, 'mud'), 3 + tb * 3, 'mud ' + JSON.stringify(layers));
    });
  });
});

test('filter drawing: 4 germs until boiled, then none and one tick', () => {
  SUBSETS.forEach((layers) => {
    const raw = m.filterSvg({ layers, poured: true, boiled: false }), boiled = m.filterSvg({ layers, poured: true, boiled: true });
    kinds(raw, { germ: 4, tick: 0 });
    kinds(boiled, { germ: 0, tick: 1 });
  });
});

test('filter drawing: the water looks clearer the clearer the model says (colour differs per turbidity, TURB table)', () => {
  const T = m.draw.TURB;
  assert.equal(T.length, 4);
  assert.equal(new Set(T.map((x) => x[0])).size, 4, 'four different colours');
  [0, 1, 2, 3].forEach((tb) => {
    const svg = m.filterSvg({ layers: m.LAYERS.slice(0, 3 - tb), poured: true });
    assert.match(svg, new RegExp('data-turbidity="' + tb + '"[^>]* fill="' + T[tb][0]));
  });
});

test('the widget, the model drawing helpers and the lesson share the same drawing kit', () => {
  ['arrow', 'vap', 'drop', 'cloud', 'germ', 'tick', 'mud', 'sceneInner', 'filterInner', 'layerSvg'].forEach((k) => assert.equal(typeof m.draw[k], 'function', k));
  assert.equal(m.sceneSvg({ vapour: 1 }), '<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">' + m.draw.sceneInner({ vapour: 1 }) + '</svg>');
  assert.equal(m.filterSvg({ layers: ['sand'] }), '<svg viewBox="0 0 400 330" xmlns="http://www.w3.org/2000/svg">' + m.draw.filterInner({ layers: ['sand'] }) + '</svg>');
});

/* ================= 4. the pictures in the lesson ================= */
test('hook: 5 vapour rings, 1 cloud, 7 rain drops, 1 arrow', () => kinds(picHook, { vap: 5, cloud: 1, rain: 7, arrow: 1 }));

test('chain 1 (the cycle): evaporation = 9 vapour + 1 upward arrow', () => {
  kinds(picEvap, { vap: 9, arrow: 1 });
  const [a] = arrowsOf(picEvap); assert.ok(a.y2 < a.y1, 'upward');
});
test('chain 1: condensation = 6 vapour, 1 cloud, 12 drops', () => kinds(picCond, { vap: 6, cloud: 1, drop: 12 }));
test('chain 1: rain = 1 cloud, 10 rain, 5 drops', () => kinds(picRain, { cloud: 1, rain: 10, drop: 5 }));
test('chain 1: flow has a flow arrow toward the sea and an upward "repeat" arrow from the sea', () => {
  assert.equal(count(picFlow, 'arrow'), 2);
  assert.equal(count(picFlow, 'sea'), 1);
  const sea = bbox(pathD(picFlow, 'sea')[0]);
  const up = arrowsOf(picFlow).filter((a) => a.y2 < a.y1);
  assert.equal(up.length, 1, 'one upward arrow');
  assert.ok(up[0].x1 >= sea.x0 && up[0].x1 <= sea.x1 && up[0].y1 >= sea.y0 - 40, 'it starts at the sea');
  const toSea = arrowsOf(picFlow).filter((a) => a.y2 >= a.y1);
  assert.equal(toSea.length, 1);
  assert.ok(distToBox(toSea[0].x2, toSea[0].y2, sea) < distToBox(toSea[0].x1, toSea[0].y1, sea), 'the other arrow heads for the sea');
});

function fullCycle(svg, label) {
  kinds(svg, { arrow: 4, vap: 9, cloud: 1, rain: 9 });
  assert.match(svg, /<g class="cloud" data-level="3"/, label + ' cloud is heavy');
}
test('the full cycle figure (why figure, key point 1, review card 0) has 4 arrows, 9 vapour, 1 heavy cloud, 9 rain', () => {
  fullCycle(picFullCycle, 'why');
  fullCycle(svgOf(steps.summary.keyPoints[0]), 'keyPoint 1');
  fullCycle(svgOf(steps.review.cards[0].figure), 'review card');
  assert.equal(picFullCycle, svgOf(steps.summary.keyPoints[0]), 'same picture');
});

test('c-cloud figure has 1 cloud', () => kinds(picCloudCheck, { cloud: 1 }));

test('living things need water: 2 fish; the farm picture has 1 drop', () => {
  kinds(picAnimal, { fish: 2 }); kinds(picFarm, { drop: 1 });
});

test('pollution pictures: 4 trash; sick river has 2 dead fish', () => {
  kinds(picTrash, { trash: 4 }); kinds(picSick, { 'dead-fish': 2 });
});

test('the filter picture: 3 layers + cotton, clear water (turbidity 0), 4 germs', () => {
  m.LAYERS.concat(['cotton']).forEach((n) => assert.equal(layerCount(picFilter, n), 1, n));
  assert.equal(count(picFilter, 'slot'), 0);
  assert.match(picFilter, /<path class="out-water" data-turbidity="0"/);
  assert.equal(count(picFilter, 'germ'), 4);
});

test('two glasses: the boiled one has no germ and a tick, the other has 4 germs', () => {
  kinds(picTwoGlassesChain, { germ: 4, tick: 1 });
  kinds(picBoil, { germ: 1 });
});

test('question pictures do not draw the answer: two jars, lid and fly, dry yard, cold mirror', () => {
  kinds(picTwoJars, { water: 2, vessel: 2, germ: 0, mud: 0, tick: 0, cross: 0 });
  kinds(picLidFly, { water: 2, vessel: 2, lid: 1, fly: 1, germ: 0, mud: 0, tick: 0, cross: 0 });
  const x = (cls) => /cx="(\d+)"|x="(\d+)"/.exec(picLidFly.slice(picLidFly.indexOf('class="' + cls + '"'))).slice(1).find(Boolean);
  assert.ok(+x('lid') < 200 && +x('fly') > 200, 'the lid is on A (left), the fly on B (right)');
  ['A', 'B'].forEach((c) => assert.equal((picLidFly.match(new RegExp('>' + c + '</text>', 'g')) || []).length, 1, 'label ' + c));
  kinds(picDryYard, { sun: 1, 'dry-puddle': 1, cloud: 0, vap: 0, arrow: 0, water: 0 });
  const mirror = svgOf(practice.find((q) => q.id === 'p-connect-mirror').figure);
  assert.doesNotMatch(mirror.slice(mirror.indexOf('Water cycle')), /ngưng tụ|condens|mây|cloud/i, 'the lower box only asks');
  assert.doesNotMatch(mirror.match(/aria-label="([^"]*)"/)[1], /mây|cloud/i);
});

test('the bin picture has 2 trash', () => kinds(picBin, { trash: 2 }));

/* ================= 5. answers and structure ================= */
/** Everything a child has read before question `id` (feedback of earlier questions, alts and words in figures included), one language. */
function readBefore(root, id, lang) {
  const out = [];
  let stop = false;
  (function walk(v, key) {
    if (stop || v == null) return;
    if (typeof v === 'string') { if (key === 'svg') out.push((v.match(/<text[^>]*>[^<]*/g) || []).filter((t) => !t.includes('class="' + (lang === 'vi' ? 'en' : 'vi') + '"')).map((t) => t.replace(/<[^>]*>/, '')).join(' ')); return; }
    if (typeof v !== 'object') return;
    if (v.id === id) { stop = true; return; }
    if (typeof v[lang] === 'string') { out.push(v[lang]); return; }
    Object.keys(v).forEach((k) => walk(v[k], k));
  })(['hook', 'explore', 'why', 'summary', 'practice', 'apply'].map((k) => root[k]), '');
  assert.ok(stop, id + ' not found');
  return out.join(' \n ').toLowerCase();
}
const wordCount = (s) => s.replace(/\*\*/g, '').split(/\s+/).filter(Boolean).length;
const rightOf = (q) => q.options.find((o) => o.correct).text;
function everyMcq() {
  const qs = [];
  checks.forEach((q) => qs.push(q));
  practice.concat(steps.apply.questions).forEach((q) => qs.push(q));
  return qs.filter((q) => q.type === 'mcq');
}

test('every mcq has exactly one correct option and feedback on every wrong one', () => {
  const qs = everyMcq();
  assert.ok(qs.length >= 8, 'mcq count ' + qs.length);
  qs.forEach((q) => {
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id + ' exactly one correct');
    q.options.filter((o) => !o.correct).forEach((o, i) => assert.ok(o.feedback && o.feedback.vi && o.feedback.en, q.id + ' wrong option ' + i + ' has feedback'));
    assert.ok(q.explain && q.explain.vi && q.explain.en, q.id + ' has explain');
  });
});

test('hook: the answer index points at an option', () => {
  assert.ok(Number.isInteger(steps.hook.answer) && steps.hook.answer >= 0 && steps.hook.answer < steps.hook.options.length);
});

test('p-cycle-order: 4 items, one full loop of m.STAGES that starts at the rain (item keywords, English text)', () => {
  const q = practice.find((x) => x.id === 'p-cycle-order');
  assert.equal(q.type, 'order'); assert.equal(q.items.length, m.STAGES.length);
  const key = { evaporation: /evaporat/i, condensation: /forms a cloud/i, rain: /^rain falls/i, flow: /streams carry/i };
  let stage = 'rain';
  q.items.forEach((it, i) => {
    m.STAGES.forEach((s) => assert.equal(key[s].test(it.text.en), s === stage, 'item ' + i + ' is only ' + stage));
    stage = m.next(stage);
  });
  assert.equal(stage, 'rain', 'the loop closes');
  assert.ok(q.wrongFeedback && q.wrongFeedback.en);
  assert.doesNotMatch(q.wrongFeedback.en, /evaporat|cloud|rain|stream/i, 'the hint does not list the order');
  assert.doesNotMatch(q.wrongFeedback.vi, /bay hơi|mây|mưa|suối/i, 'the hint does not list the order');
});

test('p-connect-mirror is a connect question', () => {
  const q = practice.find((x) => x.id === 'p-connect-mirror');
  assert.equal(q.kind, 'connect'); assert.equal(q.type, 'mcq');
});

function classify(id, a, b, na, nb) {
  const q = practice.find((x) => x.id === id);
  assert.equal(q.type, 'classify');
  same(q.buckets.map((x) => x.id), [a, b]);
  assert.equal(q.items.filter((i) => i.bucket === a).length, na, a);
  assert.equal(q.items.filter((i) => i.bucket === b).length, nb, b);
  assert.equal(q.items.length, na + nb);
  q.items.forEach((i, k) => assert.ok(i.feedback && i.feedback.vi && i.feedback.en, id + ' item ' + k + ' has feedback'));
}
test('p-pollute: dirty / clean buckets with 3 and 3 items', () => classify('p-pollute', 'dirty', 'clean', 3, 3));
test('p-save: save / waste buckets with 3 and 2 items', () => classify('p-save', 'save', 'waste', 3, 2));

test('p-two-glasses is a predict question with a figure', () => {
  const q = practice.find((x) => x.id === 'p-two-glasses');
  assert.equal(q.kind, 'predict'); assert.ok(q.figure && q.figure.svg);
});

test('summary links to s4-water; why has a warning callout and at most 14 blocks', () => {
  assert.ok(steps.summary.links.some((l) => l.lesson === 's4-water'));
  assert.ok(blocks.some((b) => b.type === 'callout' && b.kind === 'warning'));
  assert.ok(blocks.length <= 14, 'blocks ' + blocks.length);
  assert.ok(steps.summary.keyPoints.length >= 4);
});

test('water safety: chemicals, home-filtered water, never boil alone; water never vanishes', () => {
  const all = everyMcq(), widgets = fs.readFileSync(path.join(__dirname, '..', 'lessons', 's4-water-cycle', 'widgets.js'), 'utf8');
  const rest = JSON.stringify(lesson, (k, v) => (k === 'options' && Array.isArray(v) ? v.filter((o) => o.correct) : v));
  assert.doesNotMatch(rest, /nước (đã )?mất hẳn|water is gone/i, 'only a wrong option may say the water is gone');
  const warn = blocks.find((b) => b.type === 'callout' && b.kind === 'warning').text;
  assert.match(warn.vi, /không uống nước đó.*hoá chất.*không uống, dù đã đun sôi.*không tự đun nước/);
  assert.match(warn.en, /do not drink that water.*chemicals, even boiled.*Never boil water alone/);
  assert.equal((widgets.match(/con không uống nước tự lọc/g) || []).length, 2, 'both messages after boiling say it');
  assert.equal((widgets.match(/do not drink water you filtered yourself/g) || []).length, 2);
  assert.doesNotMatch(widgets, /để nguội rồi uống|is ready/i, 'the game never says the filtered water may be drunk');
  assert.ok(steps.summary.keyPoints.some((k) => /hoá chất vẫn còn/.test(k.text.vi) && /chemicals/.test(k.text.en)));
  const well = all.find((q) => q.id === 'a-well-filter');
  assert.match(rightOf(well).en, /other water/); well.options.filter((o) => !o.correct).forEach((o) => assert.match(o.text.en, /boil/i, 'boiling is the trap'));
});

test('short questions; the right answer is not printed before its question; same correct place as before', () => {
  const all = everyMcq();
  checks.forEach((q) => assert.ok(wordCount(q.prompt.vi) <= 22, q.id));
  practice.concat(steps.apply.questions).forEach((q) => assert.ok(wordCount(q.prompt.vi) <= 25, q.id + ' ' + wordCount(q.prompt.vi)));
  all.forEach((q) => {
    assert.equal(q.options.findIndex((o) => o.correct), 0, q.id);
    ['vi', 'en'].forEach((l) => {
      assert.equal(new Set(q.options.map((o) => o.text[l])).size, 3, q.id + ' three different options');
      if (wordCount(rightOf(q)[l]) > 2) assert.ok(!readBefore(steps, q.id, l).includes(rightOf(q)[l].toLowerCase()), q.id + ' ' + l + ' was already printed');
    });
  });
});

test('photos: no brick tank for the puddle question (it has its own drawing), no clear glass beside the smelly well', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', 's4-water-cycle', 'lesson.js'), 'utf8');
  assert.doesNotMatch(src, /sunlit-puddle-brick-yard|clear-filtered-water-glass/);
  same([...src.matchAll(/^ {2}"(?:q|at)": "([^"]+)"/gm)].map((r) => r[1]), ['p-cloud-error', 'a-endless', 'a-farm', 'steps.why.blocks.6.items.1']);
});

test('every question and card id is unique', () => {
  const ids = [].concat(checks.map((q) => q.id), practice.map((q) => q.id), steps.apply.questions.map((q) => q.id), steps.review.cards.map((c) => c.id));
  assert.equal(new Set(ids).size, ids.length, 'duplicate ids: ' + ids);
});

test('explore: the widget exists and every task id is completed by a ctx.done call in widgets.js', () => {
  assert.equal(steps.explore.widget, 's4-water-cycle/cycle-lab');
  assert.equal(typeof KL.widgets[steps.explore.widget], 'function');
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', 's4-water-cycle', 'widgets.js'), 'utf8');
  const done = new Set([...src.matchAll(/ctx\.done\('([\w-]+)'\)/g)].map((r) => r[1]));
  const ids = steps.explore.tasks.map((t) => t.id);
  assert.equal(new Set(ids).size, ids.length, 'unique task ids');
  assert.equal(ids.length, 5);
  ids.forEach((id) => assert.ok(done.has(id), 'task ' + id + ' is done somewhere'));
});

/* ================= 6. Rule 91 ================= */
/* ================= Rule 91 on every figure and the main widget states =================
 * canvas width <= 400; VI >= 21 and EN >= 18; text width = characters x size x 0.55; 2 px from the four canvas edges; g transforms
 * (translate, scale, rotate) measured; VI/EN lines >= 1.1 x size apart; a "vi" line always has its "en" partner and text that is the same
 * in both languages carries no class (css/app.css hides .vi in EN mode); no two labels on top of each other in VI, EN or VI+EN mode;
 * no label over a drawn stroke or the edge of a shape, unless a filled rect or circle painted later sits behind the label. */
const attrOf = (tag, k) => { const x = tag.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return x ? x[1] : null; };
const numOf = (tag, k, d) => { const v = parseFloat(attrOf(tag, k)); return Number.isNaN(v) ? d : v; };
const mul = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3],
  m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
const at = (m, p) => [m[0] * p[0] + m[2] * p[1] + m[4], m[1] * p[0] + m[3] * p[1] + m[5]];
function matrixOf(tag, base) {
  let m = base;
  for (const t of (attrOf(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
    const v = t[2].trim().split(/[\s,]+/).map(Number);
    if (t[1] === 'translate') m = mul(m, [1, 0, 0, 1, v[0], v[1] || 0]);
    else if (t[1] === 'scale') m = mul(m, [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0]);
    else if (t[1] === 'rotate') {
      const a = v[0] * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), x = v[1] || 0, y = v[2] || 0;
      m = mul(mul(mul(m, [1, 0, 0, 1, x, y]), [c, s, -s, c, 0, 0]), [1, 0, 0, 1, -x, -y]);
    } else throw new Error('transform not measured: ' + t[0]);
  }
  return m;
}
const seg = (a, b) => { const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2)); return Array.from({ length: n + 1 }, (_, i) => [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]); };
function pathPoints(d) {   // M L H V Q T C S Z, absolute and relative
  const out = [];
  let p = [0, 0], start = p, ctrl = null, cub = null;
  for (const c of d.matchAll(/([A-Za-z])([^A-Za-z]*)/g)) {
    const up = c[1].toUpperCase(), rel = c[1] !== up, v = (c[2].match(/-?\d*\.?\d+/g) || []).map(Number), size = { M: 2, L: 2, H: 1, V: 1, Q: 4, T: 2, C: 6, S: 4, Z: 0 }[up];
    if (size === undefined) throw new Error('path command not measured: ' + c[1]);
    if (up === 'Z') { out.push(...seg(p, start)); p = start; continue; }
    for (let i = 0; i < v.length; i += size) {
      const o = p, g = (k) => [v[i + k] + (rel ? o[0] : 0), v[i + k + 1] + (rel ? o[1] : 0)];
      let ctl = null, cb = null, to;
      if (up === 'H') to = [v[i] + (rel ? o[0] : 0), o[1]];
      else if (up === 'V') to = [o[0], v[i] + (rel ? o[1] : 0)];
      else if (up === 'Q') { ctl = g(0); to = g(2); }
      else if (up === 'T') { ctl = ctrl ? [2 * o[0] - ctrl[0], 2 * o[1] - ctrl[1]] : o; to = g(0); }
      else if (up === 'C' || up === 'S') {
        const s = up === 'S', a = s ? (cub ? [2 * o[0] - cub[0], 2 * o[1] - cub[1]] : o) : g(0), b = g(s ? 0 : 2); to = g(s ? 2 : 4); cb = b;
        for (let k = 0; k <= 24; k++) { const t = k / 24, u = 1 - t; out.push([0, 1].map((j) => u * u * u * o[j] + 3 * u * u * t * a[j] + 3 * u * t * t * b[j] + t * t * t * to[j])); }
      } else to = g(0);
      if (up === 'M' && i === 0) start = to; else if (ctl) for (let k = 0; k <= 24; k++) { const t = k / 24, u = 1 - t; out.push([0, 1].map((j) => u * u * o[j] + 2 * u * t * ctl[j] + t * t * to[j])); }
      else if (!cb) out.push(...seg(o, to));
      ctrl = ctl; cub = cb; p = to;
    }
  }
  return out;
}
function outlinePoints(kind, tag) {
  if (kind === 'path') return pathPoints(attrOf(tag, 'd'));
  if (kind === 'line') return seg([numOf(tag, 'x1', 0), numOf(tag, 'y1', 0)], [numOf(tag, 'x2', 0), numOf(tag, 'y2', 0)]);
  if (kind === 'rect') {
    const x = numOf(tag, 'x', 0), y = numOf(tag, 'y', 0), w = numOf(tag, 'width', 0), h = numOf(tag, 'height', 0);
    return pathPoints('M' + x + ',' + y + ' H' + (x + w) + ' V' + (y + h) + ' H' + x + ' Z');
  }
  const rx = numOf(tag, kind === 'circle' ? 'r' : 'rx', 0), ry = numOf(tag, kind === 'circle' ? 'r' : 'ry', 0);
  return Array.from({ length: 120 }, (_, i) => [numOf(tag, 'cx', 0) + rx * Math.cos(i * Math.PI / 60), numOf(tag, 'cy', 0) + ry * Math.sin(i * Math.PI / 60)]);
}
function rule91(svg, where) {   // -> list of defects
  const errs = [], bad = (s) => errs.push(where + ': ' + s);
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  if (!vb) return [where + ': missing viewBox'];
  const W = +vb[1], H = +vb[2];
  if (W > 400) bad('viewBox width ' + W + ' > 400');
  if (/&amp;amp;|NaN|undefined/.test(svg)) bad('NaN, undefined or double escape');
  const shapes = [], texts = [], stack = [{ m: [1, 0, 0, 1, 0, 0], bi: 0 }];
  let bi = 0, order = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<(rect|line|circle|ellipse|path)\b([^>]*)\/>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const top = stack[stack.length - 1];
    order++;
    if (tok[0] === '</g>') stack.pop();
    else if (tok[1] !== undefined) stack.push({ m: matrixOf(tok[1], top.m), bi: /\bbi-svg\b/.test(attrOf(tok[1], 'class') || '') ? ++bi : top.bi });
    else if (tok[2]) {
      const m = matrixOf(tok[3], top.m), p = outlinePoints(tok[2], tok[3]).map((v) => at(m, v)), xs = p.map((v) => v[0]), ys = p.map((v) => v[1]), fill = attrOf(tok[3], 'fill');
      const half = attrOf(tok[3], 'stroke') ? numOf(tok[3], 'stroke-width', 1) * Math.hypot(m[0], m[1]) / 2 : 0;
      shapes.push({ order, kind: tok[2] + ' ' + (attrOf(tok[3], 'class') || fill), p, half, l: Math.min(...xs), r: Math.max(...xs), t: Math.min(...ys), b: Math.max(...ys),
        solid: ['rect', 'circle'].includes(tok[2]) && !!fill && fill !== 'none' && attrOf(tok[3], 'fill-opacity') === null });
    } else {
      const a = tok[4], m = matrixOf(a, top.m), txt = tok[5].replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
      if (!txt) continue;
      if (Math.abs(m[1]) > 1e-9) { bad('turned text "' + txt + '"'); continue; }
      const cls = (attrOf(a, 'class') || '').split(' '), fs = m[3] * numOf(a, 'font-size', 0), w = txt.length * 0.55 * fs, [x, y] = at(m, [numOf(a, 'x', 0), numOf(a, 'y', 0)]), anchor = attrOf(a, 'text-anchor') || 'start';
      const l = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
      texts.push({ txt, y, fs, l, r: l + w, t: y - 0.76 * fs, b: y + 0.2 * fs, vi: cls.includes('vi'), en: cls.includes('en'), bi: top.bi });
    }
  }
  if (stack.length !== 1) bad('<g> not balanced');
  for (let id = 1; id <= bi; id++) {
    const v = texts.find((t) => t.bi === id && t.vi), e = texts.find((t) => t.bi === id && t.en);
    if (!v || !e) bad('label pair without both languages');
    else if (e.y - v.y < 1.1 * v.fs - 1e-6) bad('VI-EN gap ' + (e.y - v.y) + ' "' + e.txt + '"');
  }
  texts.forEach((t) => {
    if (t.fs < (t.en ? 18 : 21) - 1e-6) bad('font-size ' + t.fs.toFixed(1) + ' "' + t.txt + '"');
    if ((t.vi || t.en) && !t.bi) bad('hidden in one language: vi/en class outside a pair "' + t.txt + '"');
    if (!t.vi && !t.en && /\p{L}{2}/u.test(t.txt)) bad('word without vi/en "' + t.txt + '"');
    if (t.l < 2) bad('left edge "' + t.txt + '" ' + t.l.toFixed(1));
    if (t.r > W - 2) bad('right edge "' + t.txt + '" ' + t.r.toFixed(1));
    if (t.t < 2) bad('top edge "' + t.txt + '" ' + t.t.toFixed(1));
    if (t.b > H - 2) bad('bottom edge "' + t.txt + '" ' + t.b.toFixed(1));
    const back = Math.max(0, ...shapes.filter((s) => s.solid && s.l <= t.l && s.r >= t.r && s.t <= t.t && s.b >= t.b).map((s) => s.order));
    const hit = shapes.find((s) => s.order > back && s.p.some(([x, y]) => x > t.l - s.half + 1 && x < t.r + s.half - 1 && y > t.t - s.half + 1 && y < t.b + s.half - 1));
    if (hit) bad('stroke of ' + hit.kind + ' under "' + t.txt + '"');
  });
  const modes = { vi: (t) => !t.en, en: (t) => !t.vi, both: () => true };
  Object.keys(modes).forEach((k) => {
    const on = texts.filter(modes[k]);
    on.forEach((a, i) => on.slice(i + 1).forEach((b) => { if (!(a.r <= b.l + 1 || b.r <= a.l + 1 || a.b <= b.t + 1 || b.b <= a.t + 1)) bad('overlap (' + k + ') "' + a.txt + '" x "' + b.txt + '"'); }));
  });
  return errs;
}
function allSvgs(root) {
  const figs = [];
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    Object.keys(v).forEach((k) => { if (k === 'svg' && typeof v[k] === 'string') figs.push([trail, v[k]]); else walk(v[k], trail + '.' + ((v[k] && v[k].id) || k)); });
  })(root, 'lesson');
  return figs;
}
function rule91Negatives() {
  const svg = (inner, w) => '<svg viewBox="0 0 ' + (w || 400) + ' 120">' + inner + '</svg>';
  const text = (x, y, s, more) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="21"' + (more || '') + '>' + s + '</text>';
  const pair = (enSize, enY, x) => '<g class="bi-svg"><text class="vi" x="' + (x || 100) + '" y="40" text-anchor="middle" font-size="21">Nước</text><text class="en" x="' + (x || 100) + '" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">Water</text></g>';
  const good = (s) => assert.deepEqual(rule91(svg(s), 'good'), []), bad = (s, re, w) => assert.match(rule91(svg(s, w), 'neg').join('\n'), re);
  good('<rect x="100" y="12" width="200" height="90" rx="8" fill="#fff" stroke="#000" stroke-width="2"/><g transform="translate(100 10)">' + pair(18, 65) + '</g>');
  good('<line x1="20" y1="50" x2="380" y2="50" stroke="#000"/><circle cx="200" cy="50" r="24" fill="#fff"/>' + text(200, 57, '?'));
  bad(text(15, 56, '1234'), /left edge/);
  bad(text(385, 56, '1234'), /right edge/);
  bad(text(200, 14, '1234'), /top edge/);
  bad(text(200, 117, '1234'), /bottom edge/);
  bad('<g transform="translate(180 0)"><g transform="translate(190, 0)">' + text(20, 56, '1234') + '</g></g>', /right edge/);
  bad('<g transform="translate(0 -30)">' + text(200, 40, '1234') + '</g>', /top edge/);
  bad('<g transform="scale(0.8)">' + text(200, 56, '1234') + '</g>', /font-size 16\.8/);
  bad('<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="19">Nước</text><text class="en" x="100" y="70" text-anchor="middle" font-size="18">Water</text></g>', /font-size 19/);
  bad(pair(16, 65), /font-size 16/);
  bad(pair(18, 55), /VI-EN gap/);
  bad(text(200, 56, '1234') + text(210, 62, '5678'), /overlap \(vi\)/);
  bad(pair(18, 65) + text(100, 70, '1234'), /overlap \(en\)/);
  bad(text(200, 56, '37 °C', ' class="vi"'), /hidden in one language/);
  bad('<g class="bi-svg"><text class="vi" x="200" y="56" text-anchor="middle" font-size="21">37 °C</text></g>', /without both languages/);
  bad(text(200, 56, 'Mưa'), /word without vi\/en/);
  bad('<rect x="60" y="20" width="80" height="46" fill="#fff" stroke="#000" stroke-width="2"/>' + pair(18, 65), /stroke of rect/);
  bad(text(200, 56, '1234') + '<line x1="180" y1="20" x2="220" y2="90" stroke="#000"/>', /stroke of line/);
  bad('<path d="M150,50 q50,-10 100,0" stroke="#000"/>' + text(200, 56, '1234'), /stroke of path/);
  bad(text(200, 56, '1234'), /width 480/, 480);
}

test('Rule 91: every lesson figure and every widget picture', () => {
  const all = allSvgs(lesson);
  assert.ok(all.length >= 30, 'figures found: ' + all.length);
  const cycle = (st, tag) => all.push(['widget cycle ' + tag, m.sceneSvg({ vapour: st.vapour, cloud: st.cloud, rain: st.stage === 'rain', flow: st.stage === 'flow', cold: st.stage === 'condensation', labels: true,
    arrows: { evap: st.stage === 'evaporation', cond: st.stage === 'condensation', rain: st.stage === 'rain', flow: st.stage === 'flow' } })]);
  let st = m.start();
  cycle(st, 'start');
  ['sun', 'cool', 'cool', 'cool', 'rain', 'flow'].forEach((a, i) => { st = m.act(st, a); cycle(st, i + ' ' + a); });
  SUBSETS.forEach((layers) => [[false, false], [true, false], [true, true]].forEach(([poured, boiled]) => all.push(['widget filter ' + layers + ' ' + poured + ' ' + boiled, m.filterSvg({ layers, poured, boiled })])));
  assert.deepEqual(all.flatMap(([where, svg]) => rule91(svg, where)), []);
});

test('Rule 91: the checker catches every kind of defect', rule91Negatives);
