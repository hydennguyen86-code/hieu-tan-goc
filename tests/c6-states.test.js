/* Pure model, particle boxes, heat lab (mounted in a fake DOM), cycle diagram, answers, safety and bilingual text for c6-states
 * (KHTN 6 Bài 10, các thể của chất và sự chuyển thể). Every expected value is worked out from the science, not copied from the code. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { load, ROOT } = require('./helpers');

const { KL } = load({ lessons: ['c6-states'] });
const widget = KL.widgets['c6-states/heat-lab'];
const m = widget.model;
const lesson = KL.lessons['c6-states'];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const practice = steps.practice.questions;
const applyQs = steps.apply.questions;
const same = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);
const widgetSrc = fs.readFileSync(path.join(ROOT, 'lessons/c6-states/widgets.js'), 'utf8');

/* ---- counting things in an SVG string ---- */
const count = (svg, cls) => (svg.match(new RegExp('class="' + cls + '"', 'g')) || []).length;
const circles = (svg, cls) => [...svg.matchAll(new RegExp('<circle class="' + cls + '"[^>]* cx="(-?[\\d.]+)" cy="(-?[\\d.]+)" r="([\\d.]+)"', 'g'))].map((r) => ({ x: +r[1], y: +r[2], r: +r[3] }));
const particles = (svg) => [...svg.matchAll(/<circle class="particle p-(\w+)" cx="(-?[\d.]+)" cy="(-?[\d.]+)" r="([\d.]+)"/g)].map((r) => ({ kind: r[1], x: +r[2], y: +r[3], r: +r[4] }));
/* the particle boxes of an svg: every box is a <g class="pbox-group"> holding one rect.pbox and its circles */
function boxesOf(svg) {
  return svg.split('<g class="pbox-group"').slice(1).map((part) => {
    const g = part.slice(0, part.indexOf('</g>'));
    const rect = /<rect class="pbox" x="(-?[\d.]+)" y="(-?[\d.]+)" width="([\d.]+)" height="([\d.]+)"/.exec(g);
    return { x: +rect[1], y: +rect[2], w: +rect[3], h: +rect[4], ps: particles(g) };
  });
}
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const minDist = (ps) => { let d = Infinity; ps.forEach((a, i) => ps.slice(i + 1).forEach((b) => { d = Math.min(d, dist(a, b)); })); return d; };
const nearest = (ps, i) => Math.min(...ps.filter((_, j) => j !== i).map((b) => dist(ps[i], b)));
const uniq = (a) => [...new Set(a)];
const textOf = (svg) => [...svg.matchAll(/>([^<>]+)</g)].map((r) => r[1]).join(' ');

/* ---- walk the whole lesson ---- */
function walk(o, p, fn) {
  fn(o, p);
  if (Array.isArray(o)) o.forEach((x, i) => walk(x, p + '[' + i + ']', fn));
  else if (o && typeof o === 'object') Object.keys(o).forEach((k) => walk(o[k], p + '.' + k, fn));
}
const allSvgs = [];
const allBi = [];
const allStrings = [];
walk(lesson, 'lesson', (o, p) => {
  if (typeof o === 'string') allStrings.push({ p, s: o });
  if (o && typeof o === 'object' && !Array.isArray(o)) {
    if (typeof o.svg === 'string') allSvgs.push({ p, svg: o.svg });
    if ('vi' in o || 'en' in o) allBi.push({ p, o });
  }
});

/* ================= 1. lesson shape ================= */
test('the lesson validates and has the seven steps', () => {
  same([...KL.validate.lesson(lesson)], []);
  same(Object.keys(steps), ['hook', 'explore', 'why', 'summary', 'practice', 'apply', 'review']);
  assert.equal(lesson.id, 'c6-states');
  assert.ok(widget && typeof widget === 'function' && widget.model);
  assert.equal(steps.explore.widget, 'c6-states/heat-lab');
});

/* ================= 2. the pure model ================= */
test('stateAt: solid below 0, solid+liquid at exactly 0, liquid, liquid+gas at exactly 100, gas above', () => {
  assert.equal(m.stateAt(-5), 'solid');
  assert.equal(m.stateAt(-20), 'solid');
  assert.equal(m.stateAt(-0.0001), 'solid');
  assert.equal(m.stateAt(0), 'solid-liquid');
  assert.equal(m.stateAt(0.0001), 'liquid');
  assert.equal(m.stateAt(25), 'liquid');
  assert.equal(m.stateAt(50), 'liquid');
  assert.equal(m.stateAt(99.9999), 'liquid');
  assert.equal(m.stateAt(100), 'liquid-gas');
  assert.equal(m.stateAt(100.0001), 'gas');
  assert.equal(m.stateAt(110), 'gas');
  assert.equal(m.stateAt(120), 'gas');
  assert.throws(() => m.stateAt(NaN));
  assert.throws(() => m.stateAt('50'));
  assert.throws(() => m.stateAt(Infinity));
});

test('the two fixed temperatures are 0 °C and 100 °C and the range is −20..120', () => {
  assert.equal(m.MELT, 0); assert.equal(m.BOIL, 100); assert.equal(m.TMIN, -20); assert.equal(m.TMAX, 120);
  assert.equal(m.N, 12); assert.equal(m.MAXQ, 22);
});

test('transition: the four named changes in the right direction; solid <-> gas and no change give null', () => {
  assert.equal(m.transition('solid', 'liquid'), 'melting');
  assert.equal(m.transition('liquid', 'solid'), 'freezing');
  assert.equal(m.transition('liquid', 'gas'), 'vaporisation');
  assert.equal(m.transition('gas', 'liquid'), 'condensation');
  assert.equal(m.transition('solid', 'gas'), null);
  assert.equal(m.transition('gas', 'solid'), null);
  ['solid', 'liquid', 'gas'].forEach((s) => assert.equal(m.transition(s, s), null, s + ' -> same'));
  assert.equal(m.transition('plasma', 'gas'), null);
  same(Object.keys(m.CHANGE_NAME).sort(), ['condensation', 'freezing', 'melting', 'vaporisation']);
  assert.equal(m.CHANGE_NAME.melting.vi, 'sự nóng chảy');
  assert.equal(m.CHANGE_NAME.freezing.vi, 'sự đông đặc');
  assert.equal(m.CHANGE_NAME.vaporisation.vi, 'sự hoá hơi');
  assert.equal(m.CHANGE_NAME.condensation.vi, 'sự ngưng tụ');
});

/* the heating curve worked out from the science: ice −20 -> −10 -> 0 (melts, 4 minutes) -> rises 10 °C each minute to 90 ->
   100 (boils, 6 minutes) -> 110 -> 120, one portion of heat per minute */
const EXPECT_TEMPS = [-20, -10, 0, 0, 0, 0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 100, 100, 100, 100, 100, 110, 120];

test('heatingCurve(22): 23 records, temperatures as computed from the science', () => {
  const c = m.heatingCurve(22);
  assert.equal(c.length, 23);
  same(c.map((r) => r.temp), EXPECT_TEMPS);
  same(c.map((r) => r.minute), EXPECT_TEMPS.map((_, i) => i));
});

test('heatingCurve: starts from ice at −20 °C; length is clamped (0 -> 1 record, 99 -> 23, −3 -> 1)', () => {
  const c0 = m.heatingCurve(0);
  assert.equal(c0.length, 1);
  assert.equal(c0[0].temp, -20); assert.equal(c0[0].state, 'solid'); assert.equal(c0[0].solid, 12);
  assert.equal(m.heatingCurve(99).length, 23);
  assert.equal(m.heatingCurve(-3).length, 1);
  assert.equal(m.heatingCurve(5).length, 6);
});

test('heating curve is flat exactly at 0 °C (4 points) and at 100 °C (6 points) and rises everywhere else', () => {
  const c = m.heatingCurve(22);
  assert.equal(c.filter((r) => r.temp === 0).length, 4);
  assert.equal(c.filter((r) => r.temp === 100).length, 6);
  same(c.map((r, i) => i).filter((i) => c[i].temp === 0), [2, 3, 4, 5]);
  same(c.map((r, i) => i).filter((i) => c[i].temp === 100), [15, 16, 17, 18, 19, 20]);
  for (let i = 1; i < c.length; i++) {
    const d = c[i].temp - c[i - 1].temp;
    assert.ok(d >= 0, 'never decreases at ' + i);
    const flatAllowed = (c[i].temp === 0 || c[i].temp === 100) && c[i - 1].temp === c[i].temp;
    if (flatAllowed) assert.equal(d, 0); else assert.ok(d > 0, 'rises at step ' + i);
    if (!flatAllowed) assert.equal(d, 10, 'one portion of heat = +10 °C while a single state');
  }
  // no plateau anywhere else
  c.forEach((r, i) => { if (i && c[i - 1].temp === r.temp) assert.ok(r.temp === 0 || r.temp === 100); });
});

test('on the plateaus the particles change state while the temperature does not; 12 particles always', () => {
  const c = m.heatingCurve(22);
  c.forEach((r, i) => assert.equal(r.solid + r.liquid + r.gas, 12, 'q=' + i));
  // melting plateau: 3 more particles melt each press, from 9 solid at q=2 down to 0 at q=5
  same(c.slice(2, 6).map((r) => r.solid), [9, 6, 3, 0]);
  same(c.slice(2, 6).map((r) => r.liquid), [3, 6, 9, 12]);
  // boiling plateau: 2 more particles boil each press, from 2 gas at q=15 to 12 at q=20
  same(c.slice(15, 21).map((r) => r.gas), [2, 4, 6, 8, 10, 12]);
  same(c.slice(15, 21).map((r) => r.liquid), [10, 8, 6, 4, 2, 0]);
  // the specific moments
  assert.equal(c[5].state, 'liquid'); assert.equal(c[5].liquid, 12); assert.equal(c[5].temp, 0);
  assert.equal(c[20].state, 'gas'); assert.equal(c[20].gas, 12); assert.equal(c[20].temp, 100);
  assert.equal(c[0].state, 'solid'); assert.equal(c[1].state, 'solid');
  // no ice and vapour together, no gas at or below 0 °C
  c.forEach((r) => { assert.ok(!(r.solid && r.gas)); if (r.temp <= 0) assert.equal(r.gas, 0); });
  // between 10 and 90 °C: exactly 1 particle in the gas (evaporation without boiling), 11 liquid
  c.filter((r) => r.temp >= 10 && r.temp <= 90).forEach((r) => { assert.equal(r.gas, 1); assert.equal(r.liquid, 11); assert.equal(r.solid, 0); assert.equal(r.state, 'liquid'); });
  assert.equal(c.filter((r) => r.temp >= 10 && r.temp <= 90).length, 9);
  // above 100 °C everything is gas
  c.filter((r) => r.temp > 100).forEach((r) => { assert.equal(r.gas, 12); assert.equal(r.state, 'gas'); });
  // below 0 °C everything is solid
  c.filter((r) => r.temp < 0).forEach((r) => { assert.equal(r.solid, 12); assert.equal(r.state, 'solid'); });
});

test('state names of records are consistent with the temperature', () => {
  m.heatingCurve(22).forEach((r) => {
    if (r.temp < 0) assert.equal(r.state, 'solid');
    else if (r.temp === 0) assert.ok(r.state === 'solid-liquid' || (r.state === 'liquid' && r.liquid === 12), 'at 0 °C: ' + r.state);
    else if (r.temp < 100) assert.equal(r.state, 'liquid');
    else if (r.temp === 100) assert.ok(r.state === 'liquid-gas' || (r.state === 'gas' && r.gas === 12));
    else assert.equal(r.state, 'gas');
    assert.ok(m.STATE_NAME[r.state].vi && m.STATE_NAME[r.state].en);
  });
});

test('heating then cooling goes back through the same states in reverse', () => {
  let q = 0; const up = [m.at(q)];
  while (q < m.MAXQ) { q = m.heat(q); up.push(m.at(q)); }
  assert.equal(q, 22);
  assert.equal(m.heat(22), 22, 'cannot heat past the maximum');
  const down = [m.at(q)];
  while (q > 0) { q = m.cool(q); down.push(m.at(q)); }
  assert.equal(q, 0);
  assert.equal(m.cool(0), 0, 'cannot cool past the minimum');
  assert.equal(up.length, 23); assert.equal(down.length, 23);
  same(down, up.slice().reverse());
  same(down.map((r) => r.temp), EXPECT_TEMPS.slice().reverse());
  const squash = (arr) => arr.filter((s, i) => i === 0 || s !== arr[i - 1]);
  same(squash(up.map((r) => r.state)), ['solid', 'solid-liquid', 'liquid', 'liquid-gas', 'gas']);
  same(squash(down.map((r) => r.state)), ['gas', 'liquid-gas', 'liquid', 'solid-liquid', 'solid']);
  // the plateaus come back at the same temperatures going down: 100 °C then 0 °C
  same(uniq(down.filter((r, i) => i && down[i - 1].temp === r.temp).map((r) => r.temp)), [100, 0]);
});

test('at(q) accepts only whole numbers 0..22; heat and cool step by one', () => {
  [-1, 23, 1.5, NaN, '3', null, undefined].forEach((q) => assert.throws(() => m.at(q), String(q)));
  assert.equal(m.heat(0), 1); assert.equal(m.heat(7), 8); assert.equal(m.cool(7), 6); assert.equal(m.cool(1), 0);
});

test('change(a, b): names what happens between neighbouring records, both when heating and when cooling', () => {
  const at = m.at;
  assert.equal(m.change(at(1), at(2)), 'melting');
  assert.equal(m.change(at(2), at(3)), 'melting');
  assert.equal(m.change(at(4), at(5)), 'melting');
  assert.equal(m.change(at(5), at(4)), 'freezing');
  assert.equal(m.change(at(3), at(2)), 'freezing');
  assert.equal(m.change(at(2), at(1)), 'freezing');
  assert.equal(m.change(at(5), at(6)), 'evaporation');
  assert.equal(m.change(at(6), at(5)), 'condensation');
  assert.equal(m.change(at(14), at(15)), 'boiling');
  assert.equal(m.change(at(15), at(16)), 'boiling');
  assert.equal(m.change(at(19), at(20)), 'boiling');
  assert.equal(m.change(at(20), at(19)), 'condensation');
  assert.equal(m.change(at(15), at(14)), 'condensation');
  assert.equal(m.change(at(0), at(1)), null);       // ice just warms up
  assert.equal(m.change(at(8), at(9)), null);       // water just warms up
  assert.equal(m.change(at(20), at(21)), null);     // vapour just warms up
  assert.equal(m.change(at(21), at(20)), null);
});

/* ================= 3. particle boxes ================= */
test('arrange: always 12 particles; refuses other totals and ice with vapour', () => {
  assert.equal(m.arrange(12, 0, 0).length, 12);
  assert.equal(m.arrange(0, 12, 0).length, 12);
  assert.equal(m.arrange(0, 0, 12).length, 12);
  assert.equal(m.arrange(0, 11, 1).length, 12);
  assert.throws(() => m.arrange(5, 5, 5));
  assert.throws(() => m.arrange(12, 1, 0));
  assert.throws(() => m.arrange(6, 0, 6));
  assert.throws(() => m.arrange(7, 5, 0), 'melting is drawn for 3, 6 or 9 melted only');
  for (let q = 0; q <= 22; q++) { const r = m.at(q); const ps = m.arrange(r.solid, r.liquid, r.gas); assert.equal(ps.length, 12, 'q=' + q); }
});

test('solid box: 4 × 3 grid of touching particles (centre distance = 2r)', () => {
  [4, 10].forEach((r) => {
    const svg = m.draw.box(0, 0, r, { solid: 12 });
    const [box] = boxesOf(svg);
    assert.equal(box.ps.length, 12);
    box.ps.forEach((p) => { assert.equal(p.kind, 'solid'); assert.equal(p.r, r); });
    assert.equal(uniq(box.ps.map((p) => p.x)).length, 4, 'four columns');
    assert.equal(uniq(box.ps.map((p) => p.y)).length, 3, 'three rows');
    const xs = uniq(box.ps.map((p) => p.x)).sort((a, b) => a - b), ys = uniq(box.ps.map((p) => p.y)).sort((a, b) => a - b);
    xs.slice(1).forEach((x, i) => assert.ok(Math.abs(x - xs[i] - 2 * r) < 0.11, 'touching in a row'));
    ys.slice(1).forEach((y, i) => assert.ok(Math.abs(y - ys[i] - 2 * r) < 0.11, 'touching in a column'));
    assert.ok(Math.abs(minDist(box.ps) - 2 * r) < 0.11, 'every neighbour touches: distance = 2r');
    // every particle (except at the box edge) has a touching neighbour
    box.ps.forEach((_, i) => assert.ok(Math.abs(nearest(box.ps, i) - 2 * r) < 0.11));
    // rests on the bottom: lowest row is within one radius of the floor
    assert.ok(box.y + box.h - Math.max(...box.ps.map((p) => p.y)) <= 1.01 * r + 0.2);
  });
});

test('liquid box: close but not on a regular grid', () => {
  [4, 10].forEach((r) => {
    const [box] = boxesOf(m.draw.box(0, 0, r, { liquid: 12 }));
    assert.equal(box.ps.length, 12);
    box.ps.forEach((p) => assert.equal(p.kind, 'liquid'));
    const d = minDist(box.ps);
    assert.ok(d >= 2 * r - 0.5, 'no overlap');
    assert.ok(d > 2 * r + 0.0, 'not all touching');
    box.ps.forEach((_, i) => assert.ok(nearest(box.ps, i) <= 2.6 * r, 'every particle has a close neighbour'));
    // not on a regular grid: many different heights (a 4 × 3 grid has 3) and uneven gaps along the bottom row
    assert.ok(uniq(box.ps.map((p) => p.y)).length > 3, 'heights vary');
    const bottom = box.ps.filter((p) => p.y > box.y + 12 * r).sort((a, b) => a.x - b.x);
    assert.ok(bottom.length >= 5);
    const gaps = bottom.slice(1).map((p, i) => +(p.x - bottom[i].x).toFixed(1));
    assert.ok(uniq(gaps).length > 1, 'uneven spacing');
    assert.ok(uniq(bottom.map((p) => p.y)).length > 1, 'bottom row is not a straight line');
    // the liquid sits in the lower part: top particle is below the top quarter
    assert.ok(Math.min(...box.ps.map((p) => p.y)) > box.y + 7 * r, 'surface in the lower half');
  });
});

test('gas box: far apart (min distance ≥ 3r), spread over the whole box', () => {
  [4, 10].forEach((r) => {
    const [box] = boxesOf(m.draw.box(0, 0, r, { gas: 12 }));
    assert.equal(box.ps.length, 12);
    box.ps.forEach((p) => assert.equal(p.kind, 'gas'));
    assert.ok(minDist(box.ps) >= 3 * r, 'min distance ' + minDist(box.ps) + ' ≥ ' + 3 * r);
    assert.ok(uniq(box.ps.map((p) => p.y)).length >= 10, 'no rows');
    // spreads from near the top to near the bottom
    assert.ok(Math.min(...box.ps.map((p) => p.y)) < box.y + 3 * r);
    assert.ok(Math.max(...box.ps.map((p) => p.y)) > box.y + 11 * r);
    assert.ok(Math.min(...box.ps.map((p) => p.x)) < box.x + 3 * r);
    assert.ok(Math.max(...box.ps.map((p) => p.x)) > box.x + 11 * r);
  });
});

test('gas is much more spread out than liquid, and liquid more than solid (mean nearest-neighbour distance)', () => {
  const mean = (c) => { const [b] = boxesOf(m.draw.box(0, 0, 10, c)); return b.ps.reduce((s, _, i) => s + nearest(b.ps, i), 0) / 12; };
  const s = mean({ solid: 12 }), l = mean({ liquid: 12 }), g = mean({ gas: 12 });
  assert.ok(s <= l && l < g, [s, l, g].join(' '));
  assert.ok(g > 1.5 * l);
});

test('every particle of every drawn state is inside its box and no two overlap (distance ≥ 2r − 0.5)', () => {
  for (let q = 0; q <= 22; q++) {
    const rec = m.at(q);
    [4, 10].forEach((r) => {
      const [box] = boxesOf(m.draw.box(5, 7, r, rec));
      assert.equal(box.ps.length, 12, 'q=' + q);
      assert.ok(minDist(box.ps) >= 2 * r - 0.5, 'overlap at q=' + q + ' r=' + r + ': ' + minDist(box.ps));
      box.ps.forEach((p) => {
        assert.ok(p.x - p.r >= box.x - 0.2 && p.x + p.r <= box.x + box.w + 0.2, 'x inside, q=' + q);
        assert.ok(p.y - p.r >= box.y - 0.2 && p.y + p.r <= box.y + box.h + 0.2, 'y inside, q=' + q);
      });
      assert.equal(box.ps.filter((p) => p.kind === 'solid').length, rec.solid);
      assert.equal(box.ps.filter((p) => p.kind === 'liquid').length, rec.liquid);
      assert.equal(box.ps.filter((p) => p.kind === 'gas').length, rec.gas);
    });
  }
});

test('melting boxes (q = 2..4): the remaining ice keeps its order, melted particles are looser', () => {
  [[2, 9], [3, 6], [4, 3]].forEach(([q, nSolid]) => {
    const rec = m.at(q);
    assert.equal(rec.solid, nSolid);
    const [box] = boxesOf(m.draw.box(0, 0, 10, rec));
    const solid = box.ps.filter((p) => p.kind === 'solid');
    const liquid = box.ps.filter((p) => p.kind === 'liquid');
    assert.equal(solid.length, nSolid);
    assert.equal(liquid.length, 12 - nSolid);
    solid.forEach((p, i) => assert.ok(Math.abs(nearest(solid, i) - 20) < 0.11 || solid.length === 1, 'ice stays touching'));
    assert.ok(uniq(solid.map((p) => p.x)).length <= 3);
  });
});

/* ================= 4. the pictures in the lesson ================= */
test('every particle box in the lesson holds exactly 12 particles (data-attributes agree) and none overlap', () => {
  let boxes = 0;
  allSvgs.forEach(({ p, svg }) => {
    const bs = boxesOf(svg);
    assert.equal(bs.length, count(svg, 'pbox'), p + ': every pbox is drawn inside a pbox-group');
    bs.forEach((b) => {
      boxes++;
      assert.equal(b.ps.length, 12, p + ' has 12 particles per box');
      const r = b.ps[0].r;
      assert.ok(minDist(b.ps) >= 2 * r - 0.5, p + ' particles overlap');
      b.ps.forEach((q) => { assert.ok(q.x > b.x && q.x < b.x + b.w && q.y > b.y && q.y < b.y + b.h, p + ' inside box'); });
    });
    [...svg.matchAll(/<g class="pbox-group" data-solid="(\d+)" data-liquid="(\d+)" data-gas="(\d+)"/g)].forEach((r, i) => {
      const b = bs[i];
      assert.equal(+r[1], b.ps.filter((q) => q.kind === 'solid').length, p);
      assert.equal(+r[2], b.ps.filter((q) => q.kind === 'liquid').length, p);
      assert.equal(+r[3], b.ps.filter((q) => q.kind === 'gas').length, p);
    });
  });
  assert.ok(boxes >= 14, 'the lesson shows many particle boxes: ' + boxes);
});

test('every particle in the lesson pictures: solid boxes are ordered and touching, gas boxes spread out, liquid not on a grid', () => {
  allSvgs.forEach(({ p, svg }) => boxesOf(svg).forEach((b) => {
    const r = b.ps[0].r, kinds = uniq(b.ps.map((q) => q.kind));
    if (kinds.length === 1 && kinds[0] === 'solid') {
      assert.equal(uniq(b.ps.map((q) => q.x)).length, 4, p); assert.equal(uniq(b.ps.map((q) => q.y)).length, 3, p);
      assert.ok(Math.abs(minDist(b.ps) - 2 * r) < 0.11, p + ' touching');
    }
    if (kinds.length === 1 && kinds[0] === 'gas') assert.ok(minDist(b.ps) >= 3 * r, p + ' gas far apart');
    if (kinds.length === 1 && kinds[0] === 'liquid') { assert.ok(uniq(b.ps.map((q) => q.y)).length > 3, p + ' liquid not in rows'); assert.ok(minDist(b.ps) >= 2 * r - 0.5); }
  }));
});

const chainOf = (title) => blocks.find((b) => b.type === 'chain' && b.title.vi === title);
const stateChain = chainOf('Ba thể của chất'), lookChain = chainOf('Nhìn vào các hạt'), changesChain = chainOf('Bốn sự chuyển thể');

test('chain "Nhìn vào các hạt": three-state picture, then solid / liquid / gas boxes', () => {
  assert.equal(lookChain.items.length, 4);
  const [all, s, l, g] = lookChain.items.map((x) => x.svg);
  same(boxesOf(all).map((b) => uniq(b.ps.map((p) => p.kind))), [['solid'], ['liquid'], ['gas']]);
  assert.equal(boxesOf(s).length, 1); assert.equal(count(s, 'particle p-solid'), 12);
  assert.equal(count(l, 'particle p-liquid'), 12);
  assert.equal(count(g, 'particle p-gas'), 12);
  [s, l, g].forEach((svg) => assert.equal(count(svg, 'pbox'), 1));
});

test('chain "Ba thể của chất": three everyday pictures (ice, water, vapour) with no particle boxes', () => {
  assert.equal(stateChain.items.length, 3);
  stateChain.items.forEach((it) => assert.equal(count(it.svg, 'pbox'), 0));
  assert.ok(count(stateChain.items[2].svg, 'vap') >= 1 || count(stateChain.items[2].svg, 'water') >= 1);
});

test('chain "Bốn sự chuyển thể": melting/freezing, evaporation, boiling, condensation, cycle', () => {
  assert.equal(changesChain.items.length, 5);
  const [c1, evap, boil, cond, cyc] = changesChain.items.map((x) => x.svg);
  // C1: solid box -> liquid box with 2 arrows (melting, freezing) and 0 °C
  assert.equal(count(c1, 'pbox'), 2); assert.equal(count(c1, 'cyc-arrow'), 2);
  same(boxesOf(c1).map((b) => uniq(b.ps.map((p) => p.kind))), [['solid'], ['liquid']]);
  same([...c1.matchAll(/data-from="(\w+)" data-to="(\w+)" data-name="(\w+)"/g)].map((r) => r.slice(1)).sort(), [['liquid', 'solid', 'freezing'], ['solid', 'liquid', 'melting']]);
  assert.ok(textOf(c1).includes('0 °C'));
  // C2 evaporation: one box with 11 liquid + 1 gas, vapour rings drawn
  const [eb] = boxesOf(evap);
  assert.equal(eb.ps.filter((p) => p.kind === 'liquid').length, 11);
  assert.equal(eb.ps.filter((p) => p.kind === 'gas').length, 1);
  assert.equal(count(evap, 'pbox'), 1);
  // the escaping particle sits above all the liquid, i.e. at the surface or higher
  assert.ok(eb.ps.find((p) => p.kind === 'gas').y < Math.min(...eb.ps.filter((p) => p.kind === 'liquid').map((p) => p.y)));
  // boiling: bubbles inside the water; the bubbles hold exactly 3 gas particles; the 100 °C label
  assert.equal(count(boil, 'particle p-gas'), 3);
  assert.equal(count(boil, 'particle p-liquid'), 14);
  assert.ok(count(boil, 'bubble') >= 3);
  assert.ok(textOf(boil).includes('100 °C'));
  // the zoom: 14 liquid particles form a ring (the wall of one bubble) and the 3 gas particles are inside it
  const ring = particles(boil).filter((p) => p.kind === 'liquid'), gas = particles(boil).filter((p) => p.kind === 'gas');
  const cx = ring.reduce((a, p) => a + p.x, 0) / ring.length, cy = ring.reduce((a, p) => a + p.y, 0) / ring.length;
  const rad = ring.reduce((a, p) => a + dist(p, { x: cx, y: cy }), 0) / ring.length;
  ring.forEach((p) => assert.ok(Math.abs(dist(p, { x: cx, y: cy }) - rad) < 1.5, 'ring is round'));
  gas.forEach((g) => assert.ok(dist(g, { x: cx, y: cy }) + g.r < rad, 'gas particle at ' + g.x + ',' + g.y + ' is inside the bubble ring'));
  const all = particles(boil);
  assert.ok(minDist(all) >= 2 * all[0].r - 0.5, 'no overlapping particles in the boiling figure');
  // condensation: drops outside the glass, white mist, invisible vapour as dashed rings
  assert.ok(count(cond, 'drop') >= 4); assert.equal(count(cond, 'mist'), 1); assert.ok(count(cond, 'vap') >= 1);
  assert.equal(count(cond, 'pbox'), 0);
  // the cycle diagram
  assert.equal(count(cyc, 'pbox'), 3);
});

test('the cycle diagram: four arrows with the right names in the right directions, 0 °C and 100 °C', () => {
  const diagrams = allSvgs.filter(({ svg }) => count(svg, 'cyc-arrow') === 4);
  assert.ok(diagrams.length >= 3, 'chain, summary figure and review card: ' + diagrams.length);
  diagrams.forEach(({ p, svg }) => {
    const arrows = [...svg.matchAll(/<g class="cyc-arrow" data-from="(\w+)" data-to="(\w+)" data-name="(\w+)"><path d="M(-?[\d.]+),(-?[\d.]+) L(-?[\d.]+),(-?[\d.]+)[^"]*" fill="none" stroke="(#\w+)"/g)]
      .map((r) => ({ from: r[1], to: r[2], name: r[3], x1: +r[4], y1: +r[5], x2: +r[6], y2: +r[7], color: r[8] }));
    assert.equal(arrows.length, 4, p);
    const by = Object.fromEntries(arrows.map((a) => [a.name, a]));
    same(Object.keys(by).sort(), ['condensation', 'freezing', 'melting', 'vaporisation'], p);
    const want = { melting: ['solid', 'liquid'], freezing: ['liquid', 'solid'], vaporisation: ['liquid', 'gas'], condensation: ['gas', 'liquid'] };
    Object.keys(want).forEach((n) => {
      assert.equal(by[n].from, want[n][0], p + ' ' + n + ' from'); assert.equal(by[n].to, want[n][1], p + ' ' + n + ' to');
      assert.equal(m.transition(by[n].from, by[n].to), n, p + ' ' + n + ' agrees with the model');
    });
    // geometry: rightwards = towards the more spread-out state (solid at left, gas at right); horizontal arrows
    ['melting', 'vaporisation'].forEach((n) => { assert.ok(by[n].x2 > by[n].x1, p + ' ' + n + ' points right'); assert.equal(by[n].y1, by[n].y2); assert.equal(by[n].color, '#b91c1c', n + ' is red (heat in)'); });
    ['freezing', 'condensation'].forEach((n) => { assert.ok(by[n].x2 < by[n].x1, p + ' ' + n + ' points left'); assert.equal(by[n].y1, by[n].y2); assert.equal(by[n].color, '#1d4ed8', n + ' is blue (heat out)'); });
    // heating arrows above, cooling arrows below the boxes
    assert.ok(by.melting.y1 < by.freezing.y1 && by.vaporisation.y1 < by.condensation.y1);
    // the arrows sit between the boxes: solid | melting | liquid | vaporisation | gas
    const bs = boxesOf(svg);
    same(bs.map((b) => b.ps[0].kind), ['solid', 'liquid', 'gas']);
    assert.ok(by.melting.x1 > bs[0].x + bs[0].w - 1 && by.melting.x2 < bs[1].x + 1, p + ' melting between solid and liquid');
    assert.ok(by.vaporisation.x1 > bs[1].x + bs[1].w - 1 && by.vaporisation.x2 < bs[2].x + 1, p + ' vaporisation between liquid and gas');
    assert.ok(by.freezing.x2 > bs[0].x + bs[0].w - 1 && by.freezing.x1 < bs[1].x + 1);
    assert.ok(by.condensation.x2 > bs[1].x + bs[1].w - 1 && by.condensation.x1 < bs[2].x + 1);
    const t = textOf(svg);
    assert.ok(t.includes('0 °C') && t.includes('100 °C'), p + ' labels 0 °C and 100 °C');
    ['nóng chảy', 'đông đặc', 'hoá hơi', 'ngưng tụ', 'melting', 'freezing', 'vaporisation', 'condensation'].forEach((w) => assert.ok(t.includes(w), p + ' names ' + w));
    // each name is printed in the same colour as its arrow
    assert.match(svg, /fill="#b91c1c"[^>]*>nóng chảy/); assert.match(svg, /fill="#1d4ed8"[^>]*>đông đặc/);
  });
});

test('the full heating-curve picture (22 segments) is flat exactly at 0 °C and 100 °C and rises elsewhere', () => {
  const fig = blocks.find((b) => b.type === 'figure');
  assert.ok(fig, 'figure block');
  [fig.svg, steps.summary.keyPoints[5].svg].forEach((svg) => {
    const segs = [...svg.matchAll(/<line class="seg" x1="(-?[\d.]+)" y1="(-?[\d.]+)" x2="(-?[\d.]+)" y2="(-?[\d.]+)"/g)].map((r) => ({ x1: +r[1], y1: +r[2], x2: +r[3], y2: +r[4] }));
    assert.equal(segs.length, 22);
    const mark = (t) => +new RegExp('class="mark-' + t + '" x1="[\\d.]+" y1="(-?[\\d.]+)"').exec(svg)[1];
    const y0 = mark(0), y100 = mark(100);
    assert.ok(y100 < y0, '100 °C is drawn above 0 °C');
    const flat = segs.filter((s) => s.y1 === s.y2);
    assert.equal(flat.filter((s) => s.y1 === y0).length, 3, 'flat segments at 0 °C (3 flat segments between 4 points)');
    assert.equal(flat.filter((s) => s.y1 === y100).length, 5, 'flat segments at 100 °C (5 between 6 points)');
    assert.equal(flat.length, 8);
    segs.filter((s) => s.y1 !== s.y2).forEach((s) => assert.ok(s.y2 < s.y1, 'rising: y decreases upwards'));
    for (let i = 1; i < segs.length; i++) assert.equal(segs[i].x1, segs[i - 1].x2, 'continuous');
    assert.ok(textOf(svg).includes('0 °C') && textOf(svg).includes('100 °C'));
  });
});

test('graphSvg of the model: 22 segments, flat only at the 0 °C and 100 °C marks, rising elsewhere, labelled on request', () => {
  const svg = m.graphSvg(m.heatingCurve(22), { labels: true });
  const segs = [...svg.matchAll(/<line class="seg" x1="(-?[\d.]+)" y1="(-?[\d.]+)" x2="(-?[\d.]+)" y2="(-?[\d.]+)"/g)].map((r) => ({ y1: +r[2], y2: +r[4] }));
  assert.equal(segs.length, 22);
  const mark = (t) => +new RegExp('class="mark-' + t + '" x1="[\\d.]+" y1="(-?[\\d.]+)"').exec(svg)[1];
  const y0 = mark(0), y100 = mark(100);
  const flat = segs.map((s, i) => ({ s, i })).filter(({ s }) => s.y1 === s.y2);
  same(flat.filter(({ s }) => s.y1 === y0).map(({ i }) => i), [2, 3, 4], 'flat between q=2..5');
  same(flat.filter(({ s }) => s.y1 === y100).map(({ i }) => i), [15, 16, 17, 18, 19], 'flat between q=15..20');
  assert.equal(flat.length, 8);
  segs.filter((s) => s.y1 !== s.y2).forEach((s) => assert.ok(s.y2 < s.y1));
  assert.equal(count(svg, 'now'), 1);
  assert.ok(svg.includes('−20'), 'axis uses the true minus sign');
  assert.ok(!/>-20</.test(svg));
  assert.ok(svg.includes('nóng chảy') && svg.includes('sôi'));
  assert.equal(m.graphSvg([], {}).includes('class="seg"'), false);
});

test('sceneSvg for every press: matching state, 12 particles, thermometer rises with temperature, sensible jar', () => {
  let lastY = Infinity, lastT = -Infinity;
  for (let q = 0; q <= 22; q++) {
    const rec = m.at(q), svg = m.sceneSvg(rec);
    const [box] = boxesOf(svg);
    assert.equal(box.ps.length, 12, 'q=' + q);
    assert.equal(box.ps.filter((p) => p.kind === 'gas').length, rec.gas);
    assert.equal(box.ps.filter((p) => p.kind === 'solid').length, rec.solid);
    assert.equal(count(svg, 'vap'), rec.gas, 'one dashed ring per gas particle (vapour is invisible), q=' + q);
    if (rec.state !== 'liquid-gas') assert.equal(count(svg, 'bubble'), 0, 'no bubbles unless boiling, q=' + q);
    if (rec.state === 'liquid-gas' && rec.liquid >= 6) assert.ok(count(svg, 'bubble') >= 3, 'bubbles while boiling, q=' + q);
    assert.equal(count(svg, 'ice-block'), rec.solid === 12 ? 1 : 0);
    assert.equal(count(svg, 'ice'), rec.solid === 12 ? 0 : Math.round(rec.solid / 3), 'one floating chunk per 3 solid particles, q=' + q);
    assert.equal(count(svg, 'water') > 0, rec.liquid > 0);
    const merc = +/class="mercury" x="[\d.]+" y="(-?[\d.]+)"/.exec(svg)[1];
    if (rec.temp > lastT) assert.ok(merc < lastY, 'mercury higher when hotter, q=' + q);
    else assert.equal(merc, lastY);
    lastY = merc; lastT = rec.temp;
  }
  assert.ok(m.sceneSvg(m.at(0)).includes('−20 °C'));
  assert.ok(!/-\d+ °C/.test(m.sceneSvg(m.at(0))));
  assert.ok(m.sceneSvg(m.at(0)).includes('Thể rắn') && m.sceneSvg(m.at(0)).includes('Solid'));
  assert.ok(m.sceneSvg(m.at(22)).includes('120 °C'));
});

test('other pictures: evaporation and condensation drawings count their objects', () => {
  const hook = steps.hook.figure.svg;
  assert.ok(count(hook, 'ice') >= 3, 'crushed ice in the hook');
  const apply = steps.apply.figure.svg;
  assert.ok(count(apply, 'ice') >= 1 && count(apply, 'drop') >= 4 && count(apply, 'water') >= 1);
  const wc = steps.review.cards.find((c) => c.id === 'water-cycle').figure.svg;
  assert.equal(count(wc, 'cyc-arrow'), 4);
  assert.equal(count(wc, 'pbox'), 3);
  assert.equal(steps.summary.figure.svg.match(/class="cyc-arrow"/g).length, 4);
});

/* ================= 5. the heat lab mounted in a fake DOM ================= */
function fakeDom() {
  const node = (tag, cls, attrs) => {
    const n = { tag, cls, attrs: attrs || {}, children: [], disabled: false, text: null, innerHTML: '' };
    n.appendChild = (c) => { n.children.push(c); return c; };
    n.setAttribute = () => {};
    Object.defineProperty(n, 'firstChild', { get: () => ({ setAttribute() {} }) });
    if (n.attrs.onclick) n.onclick = n.attrs.onclick;
    return n;
  };
  const kidsOf = (n, k) => { if (k == null) return; (Array.isArray(k) ? k : [k]).forEach((c) => n.appendChild(typeof c === 'string' ? { text: c, children: [] } : c)); };
  const ui = {
    h: (spec, attrs, kids) => { const p = spec.split('.'); const n = node(p[0], p.slice(1), attrs); kidsOf(n, kids); return n; },
    bi: (o, tag, cls) => { const n = node(tag || 'span', cls ? [cls] : []); n.text = o.vi; n.en = o.en; return n; },
    addStyle() {},
    clear: (n) => { n.children = []; return n; }
  };
  const find = (n, role) => { if (n.attrs && n.attrs['data-role'] === role) return n; for (const c of n.children || []) { const f = find(c, role); if (f) return f; } return null; };
  return { ui, find };
}
function mount() {
  const { ui, find } = fakeDom();
  const prev = KL.ui; KL.ui = ui;
  const done = [];
  const host = { children: [], appendChild(c) { this.children.push(c); return c; } };
  try { widget(host, { done: (id) => done.push(id) }); } finally { if (prev) KL.ui = prev; }
  const root = host.children[0];
  const get = (role) => find(root, role);
  const press = (role, n) => { for (let i = 0; i < (n || 1); i++) get(role).onclick(); };
  const svgOf = (role) => get(role).children[0].innerHTML;
  const readout = () => get('readout').children.map((c) => c.text + ' | ' + c.en);
  const msg = () => get('msg').children.map((c) => c.text).join(' ');
  const segs = () => [...svgOf('graph').matchAll(/<line class="seg" x1="[\d.]+" y1="(-?[\d.]+)" x2="[\d.]+" y2="(-?[\d.]+)"/g)].map((r) => [+r[1], +r[2]]);
  return { done, get, press, svgOf, readout, msg, segs };
}

test('widget: starts with ice at −20 °C, only "Đun nóng" is possible with cooling disabled, no task ticked yet', () => {
  const w = mount();
  assert.ok(w.readout()[0].includes('−20 °C') && w.readout()[0].includes('Temperature: −20 °C'));
  assert.ok(w.readout()[2].includes('Rắn 12 · lỏng 0 · khí 0') && w.readout()[2].includes('Solid 12 · liquid 0 · gas 0'));
  assert.equal(w.get('cool').disabled, true);
  assert.equal(w.get('heat').disabled, false);
  assert.deepEqual(w.done, []);
  assert.ok(w.msg().length > 0);
  assert.equal(boxesOf(w.svgOf('scene'))[0].ps.length, 12);
});

test('widget: the five tasks tick at the right moments and not earlier', () => {
  const w = mount();
  w.press('heat');          // −10 °C
  assert.deepEqual(w.done, []);
  w.press('heat');          // 0 °C, first particles melt
  assert.deepEqual(w.done, [], 'temperature just reached 0 °C; no plateau yet');
  w.press('heat');          // still 0 °C: plateau
  assert.deepEqual(w.done, ['plateau']);
  assert.ok(w.readout()[0].includes('0 °C'));
  w.press('heat', 3);       // q = 6 (10 °C) .. one more press than needed below
  assert.ok(!w.done.includes('evaporate'));
  w.press('heat', 4);       // q = 10 -> 50 °C
  assert.ok(w.readout()[0].includes('50 °C'));
  assert.ok(w.done.includes('evaporate'));
  assert.ok(!w.done.includes('boil'));
  w.press('heat', 5);       // q = 15 -> first press at 100 °C; temp changed 90 -> 100
  assert.ok(w.readout()[0].includes('100 °C'));
  assert.ok(!w.done.includes('boil'), 'reaching 100 °C is not yet a plateau');
  w.press('heat');          // q = 16: still 100 °C
  assert.ok(w.done.includes('boil'));
  assert.ok(!w.done.includes('gas'));
  w.press('heat', 5);       // q = 21: all gas
  assert.ok(w.done.includes('gas'));
  assert.ok(!w.done.includes('cool'), 'heating never ticks the cooling task');
  w.press('cool');          // 22 -> 21... still gas, only cooler
  assert.ok(!w.done.includes('cool'));
  w.press('cool', 3);       // back to the plateau at 100 °C and condensation
  assert.ok(w.done.includes('cool'));
  same(uniq(w.done).sort(), ['boil', 'cool', 'evaporate', 'gas', 'plateau']);
  same(uniq(w.done).sort(), steps.explore.tasks.map((t) => t.id).sort());
});

test('widget: cooling ice-cold water down (freezing) also ticks "cool"; cooling plain ice does not', () => {
  const w = mount();
  w.press('heat', 5);       // q = 5: all melted, 0 °C
  assert.deepEqual(uniq(w.done), ['plateau']);
  w.press('heat', 1);       // q=6 10 °C
  w.press('cool', 1);       // back to q=5 : condensation of the one vapour particle -> counts as "cool"
  assert.ok(w.done.includes('cool'));
  const w2 = mount();
  w2.press('heat'); w2.press('cool');   // ice −10 -> −20: plain cooling of ice
  assert.deepEqual(w2.done, []);
  const w3 = mount();
  w3.press('heat', 3); w3.press('cool');   // melting plateau, then freezing
  assert.ok(w3.done.includes('cool'));
});

test('widget: the buttons disable at both ends and the reset returns to ice at −20 °C', () => {
  const w = mount();
  w.press('heat', 22);
  assert.equal(w.get('heat').disabled, true);
  assert.equal(w.get('cool').disabled, false);
  assert.ok(w.readout()[0].includes('120 °C'));
  assert.ok(w.readout()[2].includes('khí 12'));
  w.get('heat').onclick();   // pressing a disabled button changes nothing
  assert.ok(w.readout()[0].includes('120 °C'));
  w.press('reset');
  assert.ok(w.readout()[0].includes('−20 °C'));
  assert.equal(w.get('cool').disabled, true);
  assert.equal(w.segs().length, 0);
});

test('widget: heating all the way then cooling all the way draws the same graph back in reverse', () => {
  const w = mount();
  w.press('heat', 22);
  const up = w.segs();
  assert.equal(up.length, 22);
  w.press('cool', 22);
  const down = w.segs();    // the graph keeps the last 23 points: the cooling run
  assert.equal(down.length, 22);
  // the same points, reversed: y of the points going down = y of the points going up, backwards
  const pts = (s) => [s[0][0]].concat(s.map((x) => x[1]));
  same(pts(down), pts(up).slice().reverse());
  // flat exactly at the two plateau levels, both ways
  [up, down].forEach((s) => {
    const flat = s.filter((x) => x[0] === x[1]);
    assert.equal(flat.length, 8);
    assert.equal(uniq(flat.map((x) => x[0])).length, 2);
  });
  down.filter((x) => x[0] !== x[1]).forEach((x) => assert.ok(x[1] > x[0], 'cooling goes down the page'));
  assert.ok(w.readout()[0].includes('−20 °C'));
});

test('widget: messages explain the plateaus and the evaporation / condensation moments (Vietnamese and English)', () => {
  const w = mount();
  w.press('heat', 3);
  assert.match(w.msg(), /0 °C/);
  w.press('heat', 3);
  assert.match(w.msg(), /bay hơi/);
  w.press('heat', 9);   // q=15, boiling starts
  w.press('heat', 1);
  assert.match(w.msg(), /100 °C/);
  w.press('cool', 1);
  assert.match(w.msg(), /ngưng tụ|100 °C/);
});

/* ================= 6. the explore tasks match the widget ================= */
test('explore: five tasks, ids match the ctx.done calls in widgets.js exactly, all auto, bilingual', () => {
  const ids = steps.explore.tasks.map((t) => t.id);
  same(ids, ['plateau', 'evaporate', 'boil', 'gas', 'cool']);
  const done = uniq([...widgetSrc.matchAll(/ctx\.done\('([\w-]+)'\)/g)].map((r) => r[1]));
  same(done.sort(), ids.slice().sort());
  steps.explore.tasks.forEach((t) => { assert.equal(t.auto, true); assert.ok(t.text.vi && t.text.en); });
  assert.equal(steps.explore.phet.sim, 'states-of-matter-basics');
});

/* ================= 7. answers ================= */
const norm = (t) => (t.vi + '|' + t.en).toLowerCase().replace(/\s+/g, ' ').trim();
const mcqs = [];
walk(lesson, 'lesson', (o, p) => { if (o && typeof o === 'object' && o.type === 'mcq' && Array.isArray(o.options)) mcqs.push({ p, q: o }); });

test('every single-choice question has exactly one correct option; no distractor repeats the correct text', () => {
  same(mcqs.map(({ q }) => q.id), ['c-pump', 'c-boil-temp', 'p-bubbles', 'p-pond', 'p-syringe', 'a-glass', 'a-washing', 'a-clouds']);
  mcqs.forEach(({ q }) => {
    assert.equal(q.options.length, 3, q.id);
    const right = q.options.filter((o) => o.correct === true);
    assert.equal(right.length, 1, q.id + ' exactly one correct');
    q.options.filter((o) => !o.correct).forEach((o) => {
      assert.notEqual(norm(o.text), norm(right[0].text), q.id);
      assert.ok(o.feedback && o.feedback.vi && o.feedback.en, q.id + ' wrong option explains why');
    });
    assert.equal(uniq(q.options.map((o) => norm(o.text))).length, 3, q.id + ' options differ');
    assert.ok(q.explain.vi && q.explain.en);
  });
});

const correctOf = (id) => { const q = mcqs.find((x) => x.q.id === id).q; return q.options.find((o) => o.correct).text; };
test('the correct single-choice answers are the scientifically right ones', () => {
  assert.match(correctOf('c-pump').vi, /khoảng trống/); assert.match(correctOf('c-pump').en, /gaps|space/);
  assert.match(correctOf('c-boil-temp').vi, /100 °C/); assert.match(correctOf('c-boil-temp').vi, /^Vẫn 100 °C/);
  assert.match(correctOf('p-bubbles').vi, /hơi nước/);
  assert.match(correctOf('p-pond').vi, /đông đặc/);
  assert.match(correctOf('p-syringe').vi, /sát nhau/);
  assert.match(correctOf('a-glass').vi, /ngưng tụ/);
  assert.match(correctOf('a-washing').vi, /ngoài sân/);
  assert.match(correctOf('a-clouds').vi, /^Ngưng tụ/);
  // the wrong choices must not carry the right idea: boil temp must not rise or fall
  const wrong = mcqs.find((x) => x.q.id === 'c-boil-temp').q.options.filter((o) => !o.correct).map((o) => o.text.vi);
  assert.match(wrong[0], /Tăng/); assert.match(wrong[1], /Giảm/);
  // the pond question: "ngưng tụ" is the wrong name for liquid -> solid
  const pondWrong = mcqs.find((x) => x.q.id === 'p-pond').q.options.filter((o) => !o.correct);
  assert.ok(pondWrong.some((o) => /ngưng tụ/.test(o.text.vi)));
});

test('hook: three options, the answer is the one that says 0 °C all the time', () => {
  const h = steps.hook;
  assert.equal(h.options.length, 3);
  assert.equal(h.answer, 1);
  assert.match(h.options[1].text.vi, /0 °C/); assert.match(h.options[1].text.en, /0 °C/);
  [0, 2].forEach((i) => assert.doesNotMatch(h.options[i].text.vi, /0 °C/));
  assert.equal(uniq(h.options.map((o) => norm(o.text))).length, 3);
  assert.ok(h.reveal.vi.includes('0 °C') && h.reveal.vi.includes('100 °C') && h.reveal.en.includes('100 °C'));
  assert.match(h.scenario.vi, /bố mẹ/); assert.match(h.scenario.en, /parent/);
});

test('p-warm-up: 100 − 25 = 75 °C; the common errors are 125 (25 + 100) and 100, not the answer', () => {
  const q = practice.find((x) => x.id === 'p-warm-up');
  const start = 25, boiling = m.BOIL;
  assert.equal(q.answer, boiling - start);
  assert.equal(q.answer, 75);
  assert.equal(q.tolerance, 0);
  assert.equal(q.unit.vi, '°C');
  same(q.commonErrors.map((e) => e.value).sort((a, b) => a - b), [100, 125]);
  assert.ok(q.commonErrors.map((e) => e.value).includes(start + boiling));
  q.commonErrors.forEach((e) => { assert.notEqual(e.value, q.answer); assert.ok(e.feedback.vi && e.feedback.en); });
  assert.match(q.prompt.vi, /25 °C/); assert.match(q.prompt.en, /25 °C/);
  assert.match(q.explain.vi, /100 − 25 = 75/); assert.match(q.explain.en, /100 − 25 = 75/);
  assert.ok(KL.validate.lesson(lesson).length === 0);
});

test('p-states (classify): solid / liquid / gas items in the right buckets', () => {
  const q = practice.find((x) => x.id === 'p-states');
  same(q.buckets.map((b) => b.id), ['solid', 'liquid', 'gas']);
  assert.equal(q.items.length, 6);
  // worked out from the science, in the order the items are written:
  // keeps its shape in any container = solid; pourable, flat top at the bottom = liquid; fills the room = gas;
  // pushing a piston down easily = gas; packed in order, vibrating = solid; close but sliding = liquid
  same(q.items.map((i) => i.bucket), ['solid', 'liquid', 'gas', 'gas', 'solid', 'liquid']);
  assert.match(q.items[0].text.vi, /giữ nguyên hình dạng/); assert.match(q.items[1].text.vi, /Rót được/); assert.match(q.items[2].text.vi, /đầy cả căn phòng/);
  assert.match(q.items[3].text.vi, /ấn pít-tông xuống dễ dàng/); assert.match(q.items[4].text.vi, /khít, trật tự/); assert.match(q.items[5].text.vi, /trượt lên nhau/);
  assert.equal(q.items.filter((i) => i.bucket === 'solid').length, 2); assert.equal(q.items.filter((i) => i.bucket === 'liquid').length, 2); assert.equal(q.items.filter((i) => i.bucket === 'gas').length, 2);
  q.items.forEach((i) => { assert.ok(q.buckets.some((b) => b.id === i.bucket)); assert.ok(i.feedback.vi && i.feedback.en); });
});

test('p-names (classify): 8 phenomena, 2 for each of the four changes, each right in science', () => {
  const q = practice.find((x) => x.id === 'p-names');
  same(q.buckets.map((b) => b.id), ['melt', 'freeze', 'vapour', 'condense']);
  same(q.buckets.map((b) => b.label.vi), ['Nóng chảy', 'Đông đặc', 'Hoá hơi', 'Ngưng tụ']);
  assert.equal(q.items.length, 8);
  q.buckets.forEach((b) => assert.equal(q.items.filter((i) => i.bucket === b.id).length, 2, b.id));
  // ice-lolly melts; candle wax melts; ice cubes freeze; fat sets (freezes); puddle dries (evaporation = vaporisation); soup boils away (vaporisation);
  // bathroom mirror mists (condensation); morning dew (condensation)
  same(q.items.map((i) => i.bucket), ['melt', 'melt', 'freeze', 'freeze', 'vapour', 'vapour', 'condense', 'condense']);
  assert.match(q.items[0].text.vi, /Que kem/); assert.match(q.items[2].text.vi, /đá viên/); assert.match(q.items[4].text.vi, /Vũng nước/); assert.match(q.items[6].text.vi, /Gương/);
  q.items.forEach((i) => assert.ok(i.feedback.vi && i.feedback.en));
  // the names of the four buckets match the model's four names
  same(['melting', 'freezing', 'vaporisation', 'condensation'].map((k) => m.CHANGE_NAME[k].vi.replace('sự ', '')).map((s) => s.toLowerCase()), q.buckets.map((b) => b.label.vi.toLowerCase()));
});

test('p-heat-order: five steps in the order of the heating curve (rise, flat 0 °C, rise, flat 100 °C, rise)', () => {
  const q = practice.find((x) => x.id === 'p-heat-order');
  assert.equal(q.type, 'order');
  assert.equal(q.items.length, 5);
  // work out the stages from the curve itself: runs of "rising" and "flat"
  const c = m.heatingCurve(22);
  const runs = [];
  for (let i = 1; i < c.length; i++) {
    const kind = c[i].temp === c[i - 1].temp ? 'flat' + c[i].temp : 'rise';
    if (!runs.length || runs[runs.length - 1].kind !== kind) runs.push({ kind, state: c[i].state });
  }
  same(runs.map((r) => r.kind), ['rise', 'flat0', 'rise', 'flat100', 'rise']);
  assert.equal(q.items.length, runs.length);
  const want = [/warms up to 0/, /melts.*0 °C/, /liquid warms up to 100/, /boils.*100 °C/, /above 100/];
  q.items.forEach((it, i) => assert.match(it.text.en, want[i], 'step ' + (i + 1)));
  assert.ok(q.wrongFeedback.vi && q.wrongFeedback.en);
  // the order of the answer is the order written: temperatures mentioned never decrease
  const temps = q.items.map((it) => +(/(\d+) °C/.exec(it.text.vi) || [0, 0])[1]);
  same(temps, [0, 0, 100, 100, 100]);
});

test('p-bubbles and c-boil-temp agree with the model: boiling stays at 100 °C and bubbles are vapour', () => {
  const stay = m.heatingCurve(22).filter((r) => r.state === 'liquid-gas').map((r) => r.temp);
  same(uniq(stay), [100]);
  assert.match(mcqs.find((x) => x.q.id === 'c-boil-temp').q.options[1].feedback.vi, /100 °C/);
});

/* ================= 8. safety ================= */
test('safety: a warning callout in step 3 mentions "bố mẹ hoặc thầy cô"', () => {
  const warn = blocks.filter((b) => b.type === 'callout' && b.kind === 'warning');
  assert.equal(warn.length, 1);
  assert.match(warn[0].text.vi, /bố mẹ hoặc thầy cô/);
  assert.match(warn[0].text.en, /parent/i); assert.match(warn[0].text.en, /teacher/i);
  assert.match(warn[0].text.vi, /không tự đốt lửa/);
  // the warning comes before the hot-water practice question (c-boil-temp) is asked
  assert.ok(blocks.indexOf(warn[0]) < blocks.findIndex((b) => b.type === 'check' && b.question.id === 'c-boil-temp'));
});

test('safety: the home mission needs a parent and uses no fire, stove, hot plate or boiling water', () => {
  const mission = steps.apply.mission;
  assert.match(mission.vi, /bố mẹ/); assert.match(mission.en, /parent/i);
  const bad = /lửa|bếp|đun|nấu|sôi|nước nóng|đèn cồn|nến|diêm|lò|fire|stove|boil|hot plate|hotplate|flame|burner|kettle|hot water|candle|match|oven|microwave|heat\b/i;
  assert.doesNotMatch(mission.vi, bad); assert.doesNotMatch(mission.en, bad);
  assert.match(mission.vi, /nước có đá/); assert.match(mission.en, /iced water/);
  assert.match(mission.vi, /nhiệt độ phòng/);
  // the home mission is the only "tự làm ở nhà" activity: no other field in apply tells the child to heat water
  assert.doesNotMatch(steps.apply.intro.vi, /đun|đốt|lửa/);
});

/* ================= 9. text: bilingual, minus sign, spelling ================= */
test('every {vi, en} pair in the lesson has non-empty text in both languages', () => {
  assert.ok(allBi.length > 150, 'many bilingual strings: ' + allBi.length);
  allBi.forEach(({ p, o }) => {
    ['vi', 'en'].forEach((k) => { if (typeof o[k] === 'string' || k in o) assert.ok(typeof o[k] === 'string' && o[k].trim().length > 0, p + '.' + k); });
    if ('vi' in o && 'en' in o && o.vi.length > 40) assert.notEqual(o.vi.trim(), o.en.trim(), p + ' en is not a copy of vi');
  });
  // every plain-string field that is human text sits inside a {vi,en} pair: check the known text fields
  const lone = allStrings.filter(({ p }) => /\.(vi|en)$/.test(p) === false && /\.(prompt|reveal|explain|feedback|text|front|back|caption|alt|intro|mission|scenario|note|title|label)$/.test(p));
  assert.deepEqual(lone.map((x) => x.p), []);
});

test('every picture text is bilingual: each Vietnamese label has an English twin', () => {
  allSvgs.forEach(({ p, svg }) => {
    assert.equal(count(svg, 'vi'), count(svg, 'en'), p + ' has as many English as Vietnamese labels');
  });
  // the widget scene and graph too
  for (let q = 0; q <= 22; q += 3) { const s = m.sceneSvg(m.at(q)); assert.equal(count(s, 'vi'), count(s, 'en')); }
  const g = m.graphSvg(m.heatingCurve(22), { labels: true }); assert.equal(count(g, 'vi'), count(g, 'en'));
  Object.values(m.STATE_NAME).concat(Object.values(m.CHANGE_NAME)).forEach((n) => { assert.ok(n.vi && n.en); });
});

test('negative temperatures use the true minus sign "−", never a hyphen', () => {
  const texts = allStrings.map((x) => x.s).filter((s) => !s.startsWith('<svg')).concat(allSvgs.map(({ svg }) => textOf(svg)));
  texts.forEach((s) => assert.doesNotMatch(s, /(^|[^\w.])-\s?\d+(?:[.,]\d+)?\s?°/, 'hyphen used as a minus in: ' + s.slice(0, 80)));
  assert.ok(texts.some((s) => s.includes('−20 °C')), 'the lesson mentions −20 °C with a minus sign');
  assert.ok(allBi.some(({ o }) => /−20 °C/.test(o.vi) && /−20 °C/.test(o.en)), 'in both languages');
  // the widget's own output
  const w = mount();
  w.readout().forEach((l) => assert.doesNotMatch(l, /-\d+ °C/));
  w.press('heat');
  w.readout().forEach((l) => assert.doesNotMatch(l, /-\d+ °C/));
  assert.ok(w.readout()[0].includes('−10 °C'));
  assert.ok(widgetSrc.includes("'−' + (-t)"));
});

test('English uses British spelling', () => {
  const en = allBi.map(({ o }) => o.en).filter((s) => typeof s === 'string').join(' \n ');
  assert.doesNotMatch(en, /vaporiz|solidif[^y]*iz|\bcolor|\bgray\b|\bmeter\b|\bliter\b|\bcenter\b|neighbor|behavior|favorite|organiz|recogniz|realiz|\bcooler?s\b.*\bcozy/i);
  assert.match(en, /vaporisation/); assert.match(en, /evaporation/); assert.match(en, /condensation/);
  assert.ok(m.CHANGE_NAME.vaporisation.en === 'vaporisation');
  const src = widgetSrc.match(/en: '[^']*'/g).join(' ');
  assert.doesNotMatch(src, /vaporiz/);
});

test('terms: hoá hơi = bay hơi + sôi, per the textbook; videos and links are bilingual search links', () => {
  const t = (vi) => lesson.terms.find((x) => x.vi === vi);
  ['thể rắn', 'thể lỏng', 'thể khí (thể hơi)', 'sự nóng chảy', 'sự đông đặc', 'sự hoá hơi', 'sự bay hơi', 'sự sôi', 'sự ngưng tụ'].forEach((vi) => assert.ok(t(vi), vi));
  assert.match(t('sự hoá hơi').note.vi, /bay hơi/); assert.match(t('sự hoá hơi').note.vi, /sôi/);
  assert.match(t('sự nóng chảy').note.vi, /rắn → lỏng/); assert.match(t('sự đông đặc').note.vi, /lỏng → rắn/);
  assert.match(t('sự bay hơi').note.vi, /mọi nhiệt độ/);
  lesson.terms.forEach((x) => { assert.ok(x.vi && x.en); });
  lesson.videos.forEach((v) => { assert.match(v.url, /^https:\/\/www\.youtube\.com\/results\?search_query=/); assert.ok(v.title.vi && v.title.en); });
  assert.equal(steps.summary.links[0].lesson, 's4-water-cycle');
  assert.ok(KL.lessons['s4-water-cycle'] === undefined || KL.lessons['s4-water-cycle'].id === 's4-water-cycle');
});

test('review cards and key points: ids unique, every one bilingual with a picture where the card has one', () => {
  const cards = steps.review.cards;
  assert.equal(cards.length, 8);
  assert.equal(uniq(cards.map((c) => c.id)).length, 8);
  cards.forEach((c) => { assert.ok(c.front.vi && c.front.en && c.back.vi && c.back.en, c.id); });
  assert.match(cards.find((c) => c.id === 'melt-freeze').back.vi, /0 °C/);
  assert.match(cards.find((c) => c.id === 'plateau').back.vi, /100 °C/);
  assert.match(cards.find((c) => c.id === 'evap-boil').back.vi, /100 °C/);
  assert.equal(steps.summary.keyPoints.length, 6);
  steps.summary.keyPoints.forEach((k) => { assert.ok(k.text.vi && k.text.en && k.alt.vi && k.alt.en && k.svg.startsWith('<svg')); });
});
