/* Pure model, counted objects and air-flow arrows in the figures, answers and explore tasks for the s4-wind lesson.
 * Physics: warm air rises out of the chimney ABOVE the candle; cooler air (and the incense smoke) is drawn IN at the other chimney.
 * Vietnamese wording is NOT checked (English is only used to pick the correct mcq option). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');

const { KL, ROOT } = load({ lessons: ['s4-wind'] });
const M = KL.widgets['s4-wind/wind-box'].model;
const lesson = KL.lessons['s4-wind'];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const chains = blocks.filter((b) => b.type === 'chain');
const checkOf = (id) => blocks.find((b) => b.type === 'check' && b.question.id === id).question;
const practiceOf = (id) => steps.practice.questions.find((q) => q.id === id);
/* arrays from the vm context are from another realm: compare as plain JSON */
const plain = (a) => JSON.parse(JSON.stringify(a));
const same = (a, b, msg) => assert.deepStrictEqual(plain(a), plain(b), msg);
const near = (a, b, msg, eps) => assert.ok(Math.abs(a - b) <= (eps == null ? 0.2 : eps), (msg || '') + ' ' + a + ' vs ' + b);

/* ---- reading things out of an SVG string ---- */
const count = (svg, cls) => (svg.match(new RegExp('class="' + cls + '"', 'g')) || []).length;
const svgOf = (x) => { assert.equal(typeof x?.svg, 'string', 'has an svg'); return x.svg; };
const nums = (s) => (s.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
/* attribute string of every <tag class="cls" ...> */
const tags = (svg, tag, cls) => [...svg.matchAll(new RegExp('<' + tag + ' class="' + cls + '"([^>]*)>', 'g'))].map((m) => m[1]);
const attr = (s, name) => { const m = s.match(new RegExp('(?:^|\\s)' + name + '="([^"]*)"')); return m ? m[1] : null; };
/* a straight arrow path: d="Mx1,y1 Lx2,y2 M..." */
const arrowOf = (s) => { const n = nums(attr(s, 'd')); return { x1: n[0], y1: n[1], x2: n[2], y2: n[3] }; };
const arrowsOf = (svg, cls) => tags(svg, 'path', cls).map(arrowOf);
const flameX = (svg) => { const f = tags(svg, 'path', 'flame'); assert.equal(f.length, 1, 'one flame'); return nums(attr(f[0], 'd'))[0]; };
const chimneyX = (svg, name) => { const r = tags(svg, 'rect', 'chimney chimney-' + name); assert.equal(r.length, 1, 'chimney ' + name); return +attr(r[0], 'x') + +attr(r[0], 'width') / 2; };
const sideOfX = (x) => (Math.abs(x - M.CH_X.left) < 1 ? 'left' : Math.abs(x - M.CH_X.right) < 1 ? 'right' : null);

/* every svg string in the lesson, with where it lives */
const allSvgs = [];
(function walk(o, p) {
  if (!o || typeof o !== 'object') return;
  if (typeof o.svg === 'string') allSvgs.push({ at: p, svg: o.svg });
  Object.keys(o).forEach((k) => walk(o[k], p + '.' + k));
})(plain(steps), 'steps');

/* figures by place in the lesson (see lesson.js) */
const [picRise, picBoxFlow, picSmoke, picOutdoor] = chains[0].items.map(svgOf);
const [picDry, picSail, picTurbine] = chains[1].items.map(svgOf);
const [pic1, pic2, pic3] = chains[2].items.map(svgOf);
const [, picHouse, picKit, , picBoat] = chains[3].items.map(svgOf);
const picHook = svgOf(steps.hook.figure);
const picCheckB = svgOf(checkOf('c-box').figure);
const picCheckSafe = svgOf(checkOf('c-safe').figure);

test('the lesson validates and has the expected blocks and chains', () => {
  same([...KL.validate.lesson(lesson)], []);
    assert.equal(blocks.length, 12);
  same(chains.map((c) => c.items.length), [4, 3, 3, 5]);
  const last = blocks[blocks.length - 1];
  assert.equal(last.type, 'callout'); assert.equal(last.kind, 'warning');
});

/* ================= 1. the pure model ================= */
test('flow: warm air rises at the candle chimney, cooler air comes in at the other; null = nothing moves', () => {
  ['left', 'right'].forEach((h) => {
    const f = M.flow(h), o = h === 'left' ? 'right' : 'left';
    assert.equal(f.hot, h); assert.equal(f.up, h); assert.equal(f.down, o);
    assert.equal(f.upName, h === 'left' ? 'A' : 'B'); assert.equal(f.downName, h === 'left' ? 'B' : 'A');
    assert.equal(f.inside, h === 'left' ? 'toLeft' : 'toRight', 'inside the box the air heads for the hot side');
    assert.equal(f.moving, true);
  });
  const none = M.flow(null);
  assert.equal(none.hot, null); assert.equal(none.up, null); assert.equal(none.down, null); assert.equal(none.inside, null); assert.equal(none.moving, false);
  assert.equal(M.flow('nonsense').moving, false);
  same(M.CHIMNEY, { left: 'A', right: 'B' });
  assert.ok(M.CH_X.left < M.CH_X.right, 'A is left of B');
});

test('smoke: through at the other chimney, up-fast above the candle, drift without a candle', () => {
  assert.equal(M.smoke('left', 'right'), 'through');
  assert.equal(M.smoke('right', 'left'), 'through');
  assert.equal(M.smoke('left', 'left'), 'up-fast');
  assert.equal(M.smoke('right', 'right'), 'up-fast');
  assert.equal(M.smoke(null, 'left'), 'drift');
  assert.equal(M.smoke(null, 'right'), 'drift');
  assert.ok(M.speed('up-fast') > M.speed('through'), 'smoke over the candle shoots up faster');
});

test('route: stays in the 400x270 frame; "through" goes down one chimney, across to the hot one, then up and out of its top', () => {
  ['left', 'right'].forEach((hot) => {
    const inc = hot === 'left' ? 'right' : 'left';
    const pts = plain(M.route(hot, inc));
    pts.forEach((p) => { assert.ok(p.x >= 0 && p.x <= 400 && p.y >= 0 && p.y <= 270, 'inside the frame'); });
    // starts near the top of the incense chimney
    assert.ok(Math.abs(pts[0].x - M.CH_X[inc]) <= 30 && pts[0].y < 60, 'starts above the incense chimney');
    // direction of every segment: first down, then across, then up (monotonic pieces)
    const dirs = [];
    for (let i = 1; i < pts.length; i++) {
      const dx = pts[i].x - pts[i - 1].x, dy = pts[i].y - pts[i - 1].y;
      const d = dy > 0 ? 'down' : dy < 0 ? 'up' : 'across';
      if (d === 'across') assert.equal(Math.sign(dx), Math.sign(M.CH_X[hot] - M.CH_X[inc]), 'across the box toward the hot chimney');
      if (dirs[dirs.length - 1] !== d) dirs.push(d);
    }
    same(dirs, ['down', 'across', 'up']);
    const end = pts[pts.length - 1];
    near(end.x, M.CH_X[hot], 'exits above the hot chimney', 1);
    assert.ok(end.y < 50, 'exits at the top, above the chimney');
    // the lowest point is inside the box, below the chimneys
    assert.ok(Math.max(...pts.map((p) => p.y)) > 120);
  });
  // over the candle: straight up, never goes down into the box
  ['left', 'right'].forEach((c) => {
    const pts = plain(M.route(c, c));
    for (let i = 1; i < pts.length; i++) assert.ok(pts[i].y < pts[i - 1].y, 'up-fast only rises');
    pts.forEach((p) => assert.ok(p.x >= 0 && p.x <= 400 && p.y >= 0 && p.y <= 270));
    assert.ok(Math.abs(pts[pts.length - 1].x - M.CH_X[c]) <= 40, 'stays above the candle chimney');
  });
  // no candle: just rises from the stick
  const dr = plain(M.route(null, 'right'));
  assert.ok(dr[dr.length - 1].y < dr[0].y);
  dr.forEach((p) => assert.ok(p.x >= 0 && p.x <= 400 && p.y >= 0 && p.y <= 270));
});

test('arrows: in goes DOWN the cold chimney, across heads for the hot side, out goes UP the hot chimney; right = mirror of left', () => {
  assert.deepEqual(plain(M.arrows(null)), []);
  ['left', 'right'].forEach((hot) => {
    const cold = hot === 'left' ? 'right' : 'left';
    const a = plain(M.arrows(hot));
    same(a.map((x) => x.role), ['in', 'across', 'out']);
    const by = (r) => a.find((x) => x.role === r);
    const i = by('in'), c = by('across'), o = by('out');
    assert.equal(i.x1, M.CH_X[cold]); assert.equal(i.x2, M.CH_X[cold]); assert.ok(i.y2 > i.y1, 'in goes down');
    assert.ok(Math.abs(o.x1 - M.CH_X[hot]) < 0.01 && Math.abs(o.x2 - M.CH_X[hot]) < 0.01); assert.ok(o.y2 < o.y1, 'out goes up');
    assert.equal(c.y1, c.y2, 'across is horizontal');
    assert.equal(Math.sign(c.x2 - c.x1), Math.sign(M.CH_X[hot] - M.CH_X[cold]), 'across moves toward the hot side');
    assert.ok(Math.min(c.x1, c.x2) > Math.min(M.CH_X.left, M.CH_X.right) - 1 && Math.max(c.x1, c.x2) < Math.max(M.CH_X.left, M.CH_X.right) + 1, 'across stays between the chimneys');
    a.forEach((x) => [x.x1, x.x2].forEach((v) => assert.ok(v >= 0 && v <= 400)));
    a.forEach((x) => [x.y1, x.y2].forEach((v) => assert.ok(v >= 0 && v <= 270)));
  });
  const L = plain(M.arrows('left')), R = plain(M.arrows('right'));
  L.forEach((l, k) => {
    assert.equal(R[k].role, l.role);
    near(R[k].x1, 400 - l.x1, 'x1 mirrored', 0.2); near(R[k].x2, 400 - l.x2, 'x2 mirrored', 0.2);
    assert.equal(R[k].y1, l.y1); assert.equal(R[k].y2, l.y2);
  });
  near(M.CH_X.left, 400 - M.CH_X.right, 'chimneys mirror', 0.01);
});

test('windLevel: clamps and rounds to 0..3; ids, bend, leaves, gusts and flags', () => {
  assert.equal(M.LEVELS, 4);
  same([-5, -1, 0, 0.4, 0.6, 1, 2.4, 3, 7, NaN, undefined].map((n) => M.windLevel(n).n), [0, 0, 0, 0, 1, 1, 2, 3, 3, 0, 0]);
  const ids = ['calm', 'light', 'strong', 'storm'], bend = [0, 6, 18, 34], leaves = [0, 2, 5, 9], gusts = [0, 2, 4, 6];
  for (let n = 0; n <= 3; n++) {
    const L = M.windLevel(n);
    assert.equal(L.id, ids[n]); assert.equal(L.bend, bend[n]); assert.equal(L.leaves, leaves[n]); assert.equal(L.gusts, gusts[n]);
    assert.equal(L.helpful, n === 1, 'helpful only for light wind');
    assert.equal(L.danger, n >= 2); assert.equal(L.stayIndoors, n === 3); assert.equal(L.storm, n === 3);
    ['label', 'signs', 'advice'].forEach((k) => assert.ok(L[k].vi && L[k].en, k + ' at ' + n));
    if (n) { const P = M.windLevel(n - 1); assert.ok(L.bend >= P.bend && L.leaves >= P.leaves && L.gusts >= P.gusts, 'non-decreasing at ' + n); }
  }
});

test('drawing kit: boxSvg draws two chimneys and, when lit, one flame under the hot chimney', () => {
  ['left', 'right'].forEach((hot) => {
    const s = M.boxSvg(hot, { incense: 'left', arrows: true, smoke: 'trail', labels: true });
    assert.equal(count(s, 'chimney chimney-A'), 1); assert.equal(count(s, 'chimney chimney-B'), 1);
    assert.equal(count(s, 'flame'), 1);
    near(flameX(s), M.CH_X[hot], 'flame under the hot chimney', 0.5);
    near(chimneyX(s, M.CHIMNEY[hot]), M.CH_X[hot], 'chimney centre', 0.5);
    assert.equal(count(s, 'smoke-trail'), 1);
  });
  const unlit = M.boxSvg(null, { candleAt: 'left', incense: 'right', arrows: true, smoke: 'trail' });
  assert.equal(count(unlit, 'flame'), 0); assert.equal(count(unlit, 'flow flow-in') + count(unlit, 'flow flow-across') + count(unlit, 'flow flow-out'), 0, 'no arrows without a candle');
  [0, 1, 2, 3].forEach((n) => {
    const s = M.sceneSvg(n), L = M.windLevel(n);
    assert.equal(attr(tags(s, 'g', 'tree')[0], 'data-bend'), String(L.bend));
    assert.equal(count(s, 'leaf-fly'), L.leaves); assert.equal(count(s, 'gust'), L.gusts);
    assert.equal(count(s, 'roof-off'), n === 3 ? 1 : 0); assert.equal(count(s, 'branch-down'), n === 3 ? 1 : 0); assert.equal(count(s, 'rain'), n === 3 ? 12 : 0);
  });
  assert.equal(count(M.houseSvg(200, 196), 'tie-rope'), 4); assert.equal(count(M.houseSvg(200, 196), 'sandbag'), 3);
});

/* ================= 2. the drawings ================= */
test('every unscaled box picture: flame under the hot chimney, flow-out goes up there, flow-in goes down the other, data-* equal model.arrows', () => {
  const boxes = allSvgs.filter((x) => x.svg.includes('flow flow-out') && !x.svg.includes('scale('));
  assert.ok(boxes.length >= 4, 'found ' + boxes.length + ' box pictures with arrows');
  boxes.forEach(({ at, svg }) => {
    const fx = flameX(svg), hot = sideOfX(fx);
    assert.ok(hot, at + ': the flame stands under a chimney (x=' + fx + ')');
    const cold = hot === 'left' ? 'right' : 'left';
    const out = arrowsOf(svg, 'flow flow-out'), inn = arrowsOf(svg, 'flow flow-in'), across = arrowsOf(svg, 'flow flow-across');
    assert.equal(out.length, 1, at); assert.equal(inn.length, 1, at); assert.equal(across.length, 1, at);
    near(out[0].x2, fx, at + ' flow-out above the flame', 0.5); near(out[0].x1, fx, at, 0.5);
    assert.ok(out[0].y2 < out[0].y1, at + ' out goes up');
    near(inn[0].x2, M.CH_X[cold], at + ' flow-in at the other chimney', 0.5); near(inn[0].x1, M.CH_X[cold], at, 0.5);
    assert.ok(inn[0].y2 > inn[0].y1, at + ' in goes down');
    assert.equal(Math.sign(across[0].x2 - across[0].x1), Math.sign(M.CH_X[hot] - M.CH_X[cold]), at + ' across toward the hot side');
    // data-* attributes equal the model's arrows
    M.arrows(hot).forEach((a) => {
      const tag = tags(svg, 'path', 'flow flow-' + a.role)[0];
      ['x1', 'y1', 'x2', 'y2'].forEach((k) => assert.equal(+attr(tag, 'data-' + k), a[k], at + ' ' + a.role + ' data-' + k));
      // the drawn path really goes from (x1,y1) to (x2,y2)
      const d = arrowOf(tag);
      ['x1', 'y1', 'x2', 'y2'].forEach((k) => assert.equal(d[k], a[k], at + ' ' + a.role + ' path ' + k));
    });
  });
});

test('hook: candle under A, incense at B, no arrows; the correct answer is index 0 (drawn into B, out of A)', () => {
  assert.equal(count(picHook, 'flame'), 1);
  near(flameX(picHook), M.CH_X.left, 'candle under A', 0.5);
  const inc = tags(picHook, 'g', 'incense'); assert.equal(inc.length, 1); assert.equal(attr(inc[0], 'data-side'), 'right');
  assert.equal(count(picHook, 'flow flow-in') + count(picHook, 'flow flow-across') + count(picHook, 'flow flow-out'), 0);
  assert.equal(count(picHook, 'smoke-trail'), 0, 'the smoke path is not given away');
  assert.equal(steps.hook.options.length, 3);
  assert.equal(steps.hook.answer, 0);
  // the model agrees: smoke goes in at B and out at A
  assert.equal(M.smoke('left', 'right'), 'through');
  assert.equal(M.flow('left').downName, 'B'); assert.equal(M.flow('left').upName, 'A');
});

test('chain 1, picture 1 (candle on the table): 1 flame, 2 rise arrows up, 2 inflow arrows toward the flame, 5 warm + 6 cool particles', () => {
  const s = picRise, fx = flameX(s);
  assert.equal(count(s, 'flame'), 1);
  const rise = arrowsOf(s, 'rise'), inflow = arrowsOf(s, 'inflow');
  assert.equal(rise.length, 2); assert.equal(inflow.length, 2);
  rise.forEach((a) => { assert.equal(a.x1, a.x2, 'rise is vertical'); assert.ok(a.y2 < a.y1, 'rise goes up'); });
  inflow.forEach((a) => {
    assert.equal(a.y1, a.y2, 'inflow is horizontal');
    assert.ok(Math.abs(a.x2 - fx) < Math.abs(a.x1 - fx), 'inflow points toward the flame');
  });
  same(inflow.map((a) => [a.x1, a.x2]).sort((p, q) => p[0] - q[0]), [[98, 166], [302, 234]]);
  assert.equal(count(s, 'gas warm'), 5); assert.equal(count(s, 'gas cool'), 6);
  // warm particles are above the flame's base level, cooler ones lower down
  const cy = (cls) => [...s.matchAll(new RegExp('class="gas ' + cls + '" cx="[-\\d.]+" cy="([-\\d.]+)"', 'g'))].map((m) => +m[1]);
  assert.ok(Math.max(...cy('warm')) < Math.min(...cy('cool')), 'warm particles sit higher than cool ones');
  // rise arrows start beside/above the flame, not under the table
  rise.forEach((a) => assert.ok(a.y1 < 204));
});

test('chain 1: picture 2 shows 3 flow arrows, picture 3 adds the smoke trail with incense at B; picture 4 is the outdoor sun-and-shade picture', () => {
  [picBoxFlow, picSmoke].forEach((s) => { assert.equal(count(s, 'flow flow-in'), 1); assert.equal(count(s, 'flow flow-across'), 1); assert.equal(count(s, 'flow flow-out'), 1); assert.equal(count(s, 'flame'), 1); });
  assert.equal(count(picBoxFlow, 'smoke-trail'), 0); assert.equal(count(picBoxFlow, 'incense'), 0);
  assert.equal(count(picSmoke, 'smoke-trail'), 1); assert.equal(count(picSmoke, 'incense'), 1);
  assert.equal(attr(tags(picSmoke, 'g', 'incense')[0], 'data-side'), 'right');
  // the drawn trail is exactly the model's route for candle A / incense B
  const trail = nums(attr(tags(picSmoke, 'path', 'smoke-trail')[0], 'd'));
  same(trail, M.route('left', 'right').flatMap((p) => [p.x, p.y]));

  const rise = arrowsOf(picOutdoor, 'rise'), inflow = arrowsOf(picOutdoor, 'inflow');
  assert.equal(rise.length, 2); assert.equal(inflow.length, 1);
  rise.forEach((a) => { assert.equal(a.x1, a.x2); assert.ok(a.y2 < a.y1, 'warm air goes up'); });
  const a = inflow[0];
  assert.equal(a.y1, a.y2, 'cooler air flows sideways'); assert.equal(a.x1, 296); assert.equal(a.x2, 186);
  const warmX = rise.map((r) => r.x1), mid = (warmX[0] + warmX[1]) / 2;
  assert.ok(Math.abs(a.x2 - mid) < Math.abs(a.x1 - mid), 'inflow goes from the cool place toward the warm one');
  assert.ok(a.y1 > Math.max(...rise.map((r) => r.y2)), 'inflow is low, below where the warm air ends');
});

test('c-box picture: candle at B, incense at A; the correct option is "in at A, out of B" and the model agrees', () => {
  near(flameX(picCheckB), M.CH_X.right, 'candle under B', 0.5);
  assert.equal(attr(tags(picCheckB, 'g', 'incense')[0], 'data-side'), 'left');
  assert.equal(count(picCheckB, 'flow flow-out'), 0, 'arrows would give the answer away');
  const q = checkOf('c-box');
  assert.equal(q.options.filter((o) => o.correct === true).length, 1);
  const good = q.options.find((o) => o.correct === true);
  assert.match(good.text.en, /\bA\b.*\bB\b/, 'the right option goes in at A (first) and out at B (second)');
  q.options.filter((o) => !o.correct).forEach((o) => assert.ok(!/\bA\b.*\bB\b/.test(o.text.en) || /straight|not/i.test(o.text.en)));
  const f = M.flow('right');
  assert.equal(M.smoke('right', 'left'), 'through');
  assert.equal(f.downName, 'A', 'cool air and smoke come in at A'); assert.equal(f.upName, 'B', 'warm air leaves at B');
});

test('chain 2: shirts on the line, a sail, and 7 blades (windmill 4 + turbine 3, turbine blades 120 degrees apart)', () => {
  assert.equal((picDry.match(/<g transform="rotate\(-22 /g) || []).length, 3, 'three shirts');
  assert.equal(count(picDry, 'gust'), 3);
  assert.equal(count(picSail, 'sail'), 1);
  const blades = tags(picTurbine, 'path', 'blade');
  assert.equal(blades.length, 7);
  const ptsOf = (b) => { const n = nums(attr(b, 'd')); return [[n[0], n[1]], [n[2], n[3]], [n[4], n[5]], [n[6], n[7]]]; };
  const angle = (hub, p) => ((Math.atan2(p[1] - hub[1], p[0] - hub[0]) * 180 / Math.PI) % 360 + 360) % 360;
  // windmill: 4 blades round hub (114,96), 90 degrees apart (the tip is the first point after the hub)
  const wm = blades.slice(0, 4).map((b) => { const p = ptsOf(b); assert.deepEqual(p[0], [114, 96]); return angle([114, 96], p[1]); }).sort((x, y) => x - y);
  for (let i = 0; i < 4; i++) near((wm[(i + 1) % 4] - wm[i] + 360) % 360, 90, 'windmill spacing', 0.6);
  // turbine: 3 blades round hub (292,86), tips 120 degrees apart
  const tb = blades.slice(4).map((b) => { const p = ptsOf(b); assert.deepEqual(p[0], [292, 86]); return angle([292, 86], p[2]); }).sort((x, y) => x - y);
  for (let i = 0; i < 3; i++) near((tb[(i + 1) % 3] - tb[i] + 360) % 360, 120, 'turbine spacing', 0.6);
});

test('chain 3: the three wind scenes (light, strong, storm) match the model; only the storm has roof-off, branch-down and 12 rain', () => {
  [[pic1, 1], [pic2, 2], [pic3, 3]].forEach(([s, n]) => {
    const L = M.windLevel(n);
    assert.equal(attr(tags(s, 'g', 'tree')[0], 'data-bend'), String(L.bend), 'bend at ' + n);
    assert.equal(count(s, 'leaf-fly'), L.leaves, 'leaves at ' + n);
    assert.equal(count(s, 'roof-off'), n === 3 ? 1 : 0); assert.equal(count(s, 'branch-down'), n === 3 ? 1 : 0); assert.equal(count(s, 'rain'), n === 3 ? 12 : 0);
  });
  same([pic1, pic2, pic3].map((s) => +attr(tags(s, 'g', 'tree')[0], 'data-bend')), [6, 18, 34]);
  same([pic1, pic2, pic3].map((s) => count(s, 'leaf-fly')), [2, 5, 9]);
  // the safety question shows the storm
  assert.equal(attr(tags(picCheckSafe, 'g', 'tree')[0], 'data-bend'), '34'); assert.equal(count(picCheckSafe, 'roof-off'), 1);
});

test('chain 4: house tied down with 4 ropes and 3 sandbags, 2 water bottles, boat tied to a post (1 rope) and 2 boats', () => {
  assert.equal(count(picHouse, 'tie-rope'), 4); assert.equal(count(picHouse, 'sandbag'), 3);
  assert.equal(count(picKit, 'bottle'), 2);
  assert.equal(count(picBoat, 'boat'), 2); assert.equal(count(picBoat, 'tie-rope'), 1);
  // the ropes go from the roof down to the ground
  tags(picHouse, 'path', 'tie-rope').forEach((r) => { const n = nums(attr(r, 'd')); assert.ok(n[3] > n[1], 'rope ends lower than it starts'); });
  // the storm picture in the summary map and the review card keep the same counts
  assert.equal(count(svgOf(steps.summary.keyPoints[5]), 'tie-rope'), 4); assert.equal(count(svgOf(steps.summary.keyPoints[5]), 'sandbag'), 3);
  assert.equal(count(svgOf(steps.summary.keyPoints[4]), 'rain'), 12);
});

/* ================= 3. answers ================= */
test('every multiple-choice question has exactly one correct option and a feedback for each wrong one', () => {
  const all = [];
  blocks.filter((b) => b.type === 'check').forEach((b) => all.push(b.question));
  steps.practice.questions.forEach((q) => all.push(q));
  steps.apply.questions.forEach((q) => all.push(q));
  const mcq = all.filter((q) => q.type === 'mcq');
  assert.ok(mcq.length >= 9, 'found ' + mcq.length);
  mcq.forEach((q) => {
    assert.equal(q.options.filter((o) => o.correct === true).length, 1, q.id + ' has one correct option');
    q.options.filter((o) => !o.correct).forEach((o) => assert.ok(o.feedback && o.feedback.vi && o.feedback.en, q.id + ' wrong option has feedback'));
  });
  const ids = all.map((q) => q.id);
  assert.equal(new Set(ids).size, ids.length, 'question ids are unique');
});

test('p-order: four steps in the authored (correct) order; p-help-harm: 3 helpful and 3 harmful; p-connect is a connect question', () => {
  const o = practiceOf('p-order');
  assert.equal(o.type, 'order'); assert.equal(o.items.length, 4);
  o.items.forEach((it) => assert.ok(it.text.vi && it.text.en));
  // authored order = the physics: candle warms air -> it rises out of A -> cooler air in at B -> smoke follows
  assert.match(o.items[0].text.en, /warm/i);
  assert.match(o.items[1].text.en, /rise/i);
  assert.match(o.items[2].text.en, /cooler/i);
  assert.match(o.items[3].text.en, /smoke/i);
  assert.ok(o.wrongFeedback.vi && o.wrongFeedback.en);

  const hh = practiceOf('p-help-harm');
  assert.equal(hh.type, 'classify');
  const ids = hh.buckets.map((b) => b.id);
  same(ids, ['help', 'harm']);
  hh.items.forEach((it) => assert.ok(ids.includes(it.bucket)));
  assert.equal(hh.items.filter((it) => it.bucket === 'help').length, 3);
  assert.equal(hh.items.filter((it) => it.bucket === 'harm').length, 3);

  assert.equal(practiceOf('p-connect').kind, 'connect');
  assert.equal(practiceOf('p-connect').type, 'mcq');
});

test('summary links back to s4-air, has 6 key points; review has 8 cards', () => {
  assert.ok(steps.summary.links.some((l) => l.lesson === 's4-air'), 'links to s4-air');
  steps.summary.links.forEach((l) => assert.ok(l.note.vi && l.note.en));
  assert.equal(steps.summary.keyPoints.length, 6);
  steps.summary.keyPoints.forEach((k) => assert.equal(typeof k.svg, 'string'));
  assert.equal(steps.review.cards.length, 8);
  assert.equal(new Set(steps.review.cards.map((c) => c.id)).size, 8);
});

/* ================= 4. explore tasks ================= */
test('explore tasks are the ones the widget can tick: every task id appears in a ctx.done call in widgets.js and vice versa', () => {
  assert.equal(steps.explore.widget, 's4-wind/wind-box');
  const taskIds = steps.explore.tasks.map((t) => t.id);
  ['light-a', 'light-b', 'no-candle', 'storm'].forEach((id) => assert.ok(taskIds.includes(id), id + ' is a task'));
  assert.equal(new Set(taskIds).size, taskIds.length);
  const src = fs.readFileSync(path.join(ROOT, 'lessons/s4-wind/widgets.js'), 'utf8');
  const done = new Set([...src.matchAll(/ctx\.done\('([^']+)'\)/g)].map((m) => m[1]));
  taskIds.forEach((id) => assert.ok(done.has(id), 'widgets.js ticks ' + id));
  done.forEach((id) => assert.ok(taskIds.includes(id), 'widgets.js ticks only real tasks: ' + id));
});
