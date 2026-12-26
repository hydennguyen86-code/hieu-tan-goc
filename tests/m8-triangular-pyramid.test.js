'use strict';
/* m8-triangular-pyramid: folding is checked twice (corner names in the model, gluing the rim of the card here), every answer is worked
 * out again from the numbers of its prompt, pictures are measured, the widget is pressed like a child would, nothing is given away early. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'm8-triangular-pyramid';
const H = require('./lesson-rules')(ID);
const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const m = load({ lessons: [ID] }).KL.widgets[ID + '/fold-shop'].model;
const near = (a, b, eps, msg) => assert.ok(Math.abs(a - b) <= eps, (msg || '') + ' ' + a + ' / ' + b);
const R3 = Math.sqrt(3), plainNet = (n) => JSON.parse(JSON.stringify(n)), NETS = plainNet(m.NETS);
const dist = (a, b) => Math.hypot(...a.map((v, i) => v - b[i]));
const optNums = (id, l) => Q[id].options.map((o) => H.numbersIn(o.text[l]));
const rightNum = (id, l) => H.numbersIn(H.right(Q[id], l))[0];
const texts = (o, out = []) => { if (o && typeof o === 'object') { if (typeof o.vi === 'string') out.push(o); else Object.keys(o).forEach((k) => texts(o[k], out)); } return out; };

test('version and schema', () => {
  assert.equal(lesson.version, 1);
  const env = load({ lessons: [ID] });
  assert.equal(JSON.stringify(env.KL.validate.lesson(env.KL.lessons[ID])), '[]');
  assert.ok(lesson.summary.vi.length <= 140 && lesson.summary.en.length <= 140);
  assert.equal(lesson.videos.length, 5); lesson.videos.forEach((v) => assert.ok(v.kind === 'search' || (v.kind === 'video' && v.verified && /watch\?v=[\w-]{11}$/.test(v.url)), v.url));
});

/* ===== second way to decide folding: walk round the rim (6 edges) and try the 5 ways to close it like a zip without crossing.
 * A pyramid needs equal glued edges, 4 corners, 3 faces at each corner, and less than 360 degrees there. ===== */
const ZIPS = [[[0, 1], [2, 3], [4, 5]], [[1, 2], [3, 4], [5, 0]], [[0, 3], [1, 2], [4, 5]], [[1, 4], [2, 3], [5, 0]], [[2, 5], [3, 4], [0, 1]]];
function zips(net) {
  const P = net.pts, cross = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  const faces = net.faces.map((f) => (cross(P[f[0]], P[f[1]], P[f[2]]) > 0 ? f : [f[0], f[2], f[1]]));
  const dir = faces.flatMap((f) => [[f[0], f[1]], [f[1], f[2]], [f[2], f[0]]]);
  const rim = dir.filter((e) => !dir.some((g) => g[0] === e[1] && g[1] === e[0])), walk = [rim[0]];
  while (walk.length < rim.length) walk.push(rim.find((e) => e[0] === walk[walk.length - 1][1]));
  assert.equal(walk.length, 6);
  return ZIPS.some((zip) => {
    if (!zip.every(([i, j]) => Math.abs(dist(P[walk[i][0]], P[walk[i][1]]) - dist(P[walk[j][0]], P[walk[j][1]])) < 1e-6)) return false;
    const root = P.map((_, i) => i), top = (i) => (root[i] === i ? i : top(root[i]));
    zip.forEach(([i, j]) => { root[top(walk[i][0])] = top(walk[j][1]); root[top(walk[i][1])] = top(walk[j][0]); });
    const at = {};
    faces.forEach((f, k) => f.forEach((v, i) => {
      const a = P[f[(i + 1) % 3]], b = P[f[(i + 2) % 3]], c = P[v], g = Math.acos(((a[0] - c[0]) * (b[0] - c[0]) + (a[1] - c[1]) * (b[1] - c[1])) / dist(a, c) / dist(b, c));
      (at[top(v)] = at[top(v)] || []).push([k, g]);
    }));
    return Object.keys(at).length === 4 && Object.values(at).every((l) => l.length === 3 && new Set(l.map((x) => x[0])).size === 3 && l.reduce((s, x) => s + x[1], 0) < 2 * Math.PI - 1e-6);
  });
}
/** Every way to join four unit triangles edge to edge, on the triangle grid. Points in half steps [2x, row]. */
function allCards() {
  const corners = (c) => { const [i, r, up] = c.split(',').map(Number); return up ? [[i, r], [i + 2, r], [i + 1, r + 1]] : [[i, r + 1], [i + 2, r + 1], [i + 1, r]]; };
  const next = (c) => { const [i, r, up] = c.split(',').map(Number); return [[i - 1, r, 1 - up], [i + 1, r, 1 - up], [i, up ? r - 1 : r + 1, 1 - up]].map(String); };
  let sets = [['0,0,1']];
  for (let n = 1; n < 4; n++) { const more = {}; sets.forEach((s) => s.flatMap(next).filter((c) => !s.includes(c)).forEach((c) => { const t = s.concat(c).sort(); more[t.join('|')] = t; })); sets = Object.values(more); }
  return sets.map((s) => {
    const key = {}, pts = [], faces = s.map((c) => corners(c).map((p) => { if (!(p in key)) { key[p] = pts.length; pts.push([p[0] / 2, p[1] * R3 / 2]); } return key[p]; }));
    const mids = faces.map((f) => [0, 1].map((i) => (pts[f[0]][i] + pts[f[1]][i] + pts[f[2]][i]) / 3)), d = [];
    mids.forEach((a, i) => mids.slice(i + 1).forEach((b) => d.push(dist(a, b).toFixed(4))));
    return { id: s.join('|'), pts, faces, floor: 0, shape: d.sort().join(' ') };   // same distances = same card, turned or flipped
  });
}
const shapeOf = (net) => { const c = net.faces.map((f) => [0, 1].map((i) => f.reduce((s, p) => s + net.pts[p][i], 0) / 3)), d = []; c.forEach((a, i) => c.slice(i + 1).forEach((b) => d.push(dist(a, b).toFixed(4)))); return d.sort().join(' '); };

test('folds: the model and the zip method agree, on the five cards and on every card of four equilateral triangles', () => {
  assert.deepEqual(NETS.map((n) => [n.id, m.folds(n).ok, m.folds(n).reason]), [['strip', true, null], ['around', false, 'overlap'], ['big', true, null], ['short', false, 'short'], ['tall', true, null]]);
  NETS.forEach((n) => { assert.equal(n.faces.length, 4); assert.equal(zips(n), m.folds(n).ok, n.id); });
  const cards = allCards(), kinds = {};
  cards.forEach((n) => { const ok = m.folds(n).ok; assert.equal(ok, zips(n), n.id); [1, 2, 3].forEach((f) => assert.equal(m.folds({ ...n, floor: f }).ok, ok, 'any floor')); (kinds[n.shape] = kinds[n.shape] || new Set()).add(ok); });
  assert.equal(Object.keys(kinds).length, 3, 'three different cards'); Object.values(kinds).forEach((s) => assert.equal(s.size, 1));
  assert.deepEqual(Object.keys(kinds).filter((k) => kinds[k].has(true)).sort(), [shapeOf(NETS[0]), shapeOf(NETS[2])].sort(), 'only the strip and the big triangle');
  assert.ok(kinds[shapeOf(NETS[1])].has(false));
  /* isosceles flaps close exactly when d is longer than the distance from the centre to a side */
  for (let d = 0.05; d < 1.5; d += 0.031) { const n = plainNet(m.star('x', d)); assert.equal(m.folds(n).ok, d > R3 / 6, 'd ' + d); assert.equal(zips(n), d > R3 / 6, 'zip d ' + d); }
  /* broken cards */
  const odd = plainNet(NETS[4]); odd.pts[3] = odd.pts[3].map((v) => v * 1.3); assert.equal(m.folds(odd).reason, 'length'); assert.equal(zips(odd), false);
  assert.equal(m.folds({ ...NETS[2], faces: NETS[2].faces.slice(0, 3) }).ok, false);
});

test('fold3d: rigid faces; a closed card ends in four points, the others show their fault', () => {
  NETS.forEach((n) => {
    for (let k = 0; k <= 3; k++) m.fold3d(n, k).forEach((f, i) => [[0, 1], [1, 2], [2, 0]].forEach(([a, b]) => near(dist(f[a], f[b]), dist(n.pts[n.faces[i][a]], n.pts[n.faces[i][b]]), 1e-9, n.id)));
    assert.ok(m.fold3d(n, 0).flat().every((p) => Math.abs(p[2]) < 1e-12)); assert.ok(m.fold3d(n, 3).flat().every((p) => p[2] > -1e-9), 'above the table');
    const end = m.fold3d(n, 3), spots = [], mid = end.map((f) => [0, 1, 2].map((i) => (f[0][i] + f[1][i] + f[2][i]) / 3));
    end.flat().forEach((p) => { if (!spots.some((s) => dist(s, p) < 1e-6)) spots.push(p); });
    const twins = mid.filter((a, i) => mid.some((b, j) => i !== j && dist(a, b) < 1e-6)).length;
    assert.deepEqual([n.id, spots.length, twins], [n.id, n.id === 'short' ? 6 : 4, n.id === 'around' ? 2 : 0]);
  });
});

/* ===== answers ===== */
const slant = (a, b) => Math.sqrt(b * b - a * a / 4), high = (a, d) => Math.sqrt(d * d - a * a / 12), side = (a, d) => 1.5 * a * d;
test('every set of measures belongs to a real pyramid', () => {
  [[12, slant(12, 10)], [16, 15], [24, slant(24, 37)], [18, 6]].forEach(([a, d]) => { assert.ok(high(a, d) > 0); near(slant(a, Math.hypot(d, a / 2)), d, 1e-9); });
  near(slant(12, 10), 8, 1e-9); near(slant(24, 37), 35, 1e-9);
  const a = Math.sqrt(12 * (13 * 13 - 12 * 12)); near(high(a, 13), 12, 1e-9);   // c2: a base side exists (about 17.3 cm)
  assert.ok(high(18, 5) !== high(18, 5), 'a slant height of 5 cm cannot close');
});

test('every answer is worked out again from the numbers of its prompt', () => {
  for (const l of ['vi', 'en']) {
    const n = (id) => H.numbersIn(Q[id].prompt[l]);
    /* c1: S above M: the segment to A is the longest */
    const MA = R3 / 2, MB = 0.5; assert.ok(Math.hypot(1, MA) > Math.hypot(1, MB)); assert.match(H.right(Q['m8tp-c1'], l), l === 'vi' ? /^SA dài hơn SB và SC$/ : /^SA is longer than SB and SC$/);
    assert.deepEqual(n('m8tp-c2'), [13, 12]); assert.deepEqual(optNums('m8tp-c2', l), [[13], [12], [12, 13], [13, 12]]);
    /* p1 */
    assert.deepEqual(n('m8tp-p1').slice(0, 5), [12, 10, 18, 10, 180]); assert.equal(1.5 * 12 * 10, 180);
    assert.ok(H.numbersIn(Q['m8tp-p1'].explain[l]).includes(side(12, slant(12, 10))));
    assert.deepEqual(n('m8tp-p2'), [15, 16, 13.9]); near(16 * R3 / 2, 13.9, 0.05);
    /* p5: 1/3 of base area times height; √48 is the height of the base */
    assert.deepEqual(n('m8tp-p5'), [8, 15, 48, 6.93]); near(Math.sqrt(8 * 8 - 4 * 4), 6.93, 0.005);
    [8 * 6.93 * 15 / 3, 8 * 6.93 / 2 * 15, 8 * 8 / 2 * 15 / 3, 8 * 6.93 / 2 * 15 / 3].forEach((v, i) => near(optNums('m8tp-p5', l)[i][0], v, 1e-6));
    near(rightNum('m8tp-p5', l), R3 / 4 * 64 * 15 / 3, 0.1);
    /* a1: three faces only */
    assert.deepEqual(n('m8tp-a1'), [24, 37]); [72 * 35, 36 * 37, side(24, slant(24, 37)), 36 * 35 + R3 / 4 * 24 * 24].forEach((v, i) => near(optNums('m8tp-a1', l)[i][0], v, 0.5));
    /* a2: the smallest slant height that closes */
    assert.deepEqual([...new Set(H.numbersIn(H.svgWords(Q['m8tp-a2'].figure.svg, l)))], [18, 5.2]); near(18 * R3 / 6, 5.2, 0.05);
    const ds = optNums('m8tp-a2', l).map((x) => x[0]); assert.deepEqual(ds, [5, 6, 9, 15.6]); near(18 * R3 / 2, 15.6, 0.05);
    assert.equal(rightNum('m8tp-a2', l), Math.min(...ds.filter((d) => m.folds(m.star('x', d / 18)).ok)));
    /* a3 */
    assert.deepEqual(n('m8tp-a3'), [7]); [7 / 3, 7, 14, 7 * 3].forEach((v, i) => near(optNums('m8tp-a3', l)[i][0], v, 0.04));
  }
  near(Q['m8tp-p2'].answer, side(16, 15) + 16 * 13.9 / 2, 1e-9); near(Q['m8tp-p2'].answer, side(16, 15) + R3 / 4 * 256, Q['m8tp-p2'].tolerance);
  Q['m8tp-p2'].commonErrors.forEach((e, i) => near(e.value, [360, 48 * 15 + 111.2, 360 + 16 * 13.9, 120 + 111.2][i], 1e-9));
  /* p3: only the height doubles */
  for (const [a, h] of [[6, 1], [6, 4], [3, 9]]) { const d = Math.hypot(h, a / 2 / R3), D = Math.hypot(2 * h, a / 2 / R3); assert.ok(D > d && D < 2 * d); }
  near(Math.hypot(8, 3), 8.5, 0.05); assert.equal(Math.hypot(4, 3), 5);
  /* p4: SO < SM < SA in any regular triangular pyramid */
  for (const [a, h] of [[1, 0.2], [5, 1], [2, 9]]) { const so = h, sm = Math.hypot(h, a / 2 / R3), sa = Math.hypot(h, a / R3); assert.ok(so < sm && sm < sa); }
  assert.equal(H.right(Q['m8tp-p4'], 'vi'), 'SO < SM < SA');
});

/* ===== pictures ===== */
const shapes = (svg, cls) => Array.from(svg.matchAll(new RegExp('<polygon class="' + cls + '" points="([^"]+)"', 'g')), (x) => x[1].split(' ').map((p) => p.split(',').map(Number)));
const lines = (svg, cls) => Array.from(svg.matchAll(new RegExp('<line class="' + cls + '" x1="([\\d.]+)" y1="([\\d.]+)" x2="([\\d.]+)" y2="([\\d.]+)"', 'g')), (x) => [[+x[1], +x[2]], [+x[3], +x[4]]]);
const chain1 = S.why.blocks[0].items, chain2 = S.why.blocks[3].items;
const sides = (t) => [dist(t[0], t[1]), dist(t[1], t[2]), dist(t[2], t[0])].sort((a, b) => a - b);

test('solids: the height lands on the centroid, the slant height on a midpoint, hidden edges are dashed', () => {
  [chain1[1].svg, chain2[2].svg, Q['m8tp-p4'].figure.svg, S.summary.figure.svg].forEach((svg) => {
    const [A, B, C] = shapes(svg, 'base')[0], h = lines(svg, 'height')[0]; [0, 1].forEach((i) => near(h[1][i], (A[i] + B[i] + C[i]) / 3, 0.15)); near(h[0][0], h[1][0], 0.01);
    assert.match(svg, /<line class="height"[^>]*stroke-dasharray/);
  });
  [chain1[2].svg, chain2[2].svg, Q['m8tp-p4'].figure.svg, S.summary.figure.svg].forEach((svg) => { const [, B, C] = shapes(svg, 'base')[0], d = lines(svg, 'slant')[0]; [0, 1].forEach((i) => near(d[1][i], (B[i] + C[i]) / 2, 0.15)); });
  H.allSvgs(S).filter((f) => /class="base"/.test(f[1])).forEach(([where, svg]) => {
    const [A, B, C] = shapes(svg, 'base')[0], hid = lines(svg, 'hidden')[0]; assert.match(svg, /<line class="hidden"[^>]*stroke-dasharray/, where);
    assert.ok((dist(hid[0], C) < 0.2 && dist(hid[1], A) < 0.2) || (dist(hid[0], A) < 0.2 && dist(hid[1], C) < 0.2), where + ': the back edge AC is the hidden one'); assert.ok(B[1] > A[1] && B[1] > C[1]);
    assert.equal(lines(svg, 'edge').length >= 5, true);
  });
});

test('flat pictures are to scale and show no result early', () => {
  /* hook: 12 equal equilateral triangles */
  const hook = shapes(S.hook.figure.svg, 'card'); assert.equal(hook.length, 12); hook.forEach((t) => sides(t).forEach((v) => near(v, 42, 0.12)));
  /* chain 1: the net really folds and has the shape of the solid beside it */
  const net = chain1[0].svg, floor = sides(shapes(net, 'floor')[0]), flaps = shapes(net, 'flap').map(sides); assert.equal(flaps.length, 3); near(floor[0], floor[2], 0.2);
  flaps.forEach((f) => { near(f[0], floor[0], 0.2); near(f[1], f[2], 0.2); near(f[2] / f[0], Math.hypot(88, 100 / R3) / 100, 0.004); });
  /* slant picture: the flat face is the face SBC of the solid with a = 150, h = 150 */
  const face = sides(shapes(chain1[2].svg, 'face')[0]); near(face[0], 129, 0.1); near(face[2] / face[0], Math.hypot(150, 150 / R3) / 150, 0.003);
  assert.equal(shapes(chain1[3].svg, 'face').length, 3); sides(shapes(chain2[0].svg, 'equi')[0]).forEach((v) => near(v, 168, 0.1));
  /* water: one third of the prism */
  const wb = shapes(chain2[1].svg, 'base')[0], top = shapes(chain2[1].svg, 'water-top')[0], lid = shapes(chain2[1].svg, 'lid')[0], bottom = shapes(chain2[1].svg, 'water')[0]; assert.ok(wb);
  near((bottom[0][1] - top[0][1]) / (bottom[0][1] - lid[0][1]), 1 / 3, 0.003);
  sides(shapes(Q['m8tp-c1'].figure.svg, 'top')[0]).forEach((v) => near(v, 190, 0.1));
  /* a2: 10 px for 1 cm */
  const reach = lines(Q['m8tp-a2'].figure.svg, 'reach')[0]; near(dist(reach[0], reach[1]) / 10, 5.2, 0.05); sides(shapes(Q['m8tp-a2'].figure.svg, 'top')[0]).forEach((v) => near(v / 10, 18, 0.02));
});

test('p6: the card folds, and gluing puts edge 1 on edge 4', () => {
  const svg = Q['m8tp-p6'].figure.svg, tris = shapes(svg, 'face').concat(shapes(svg, 'floor')), pts = [], id = (p) => { let i = pts.findIndex((s) => dist(s, p) < 0.5); if (i < 0) i = pts.push(p) - 1; return i; };
  const drawn = tris.map((t) => t.map(id)); assert.equal(pts.length, 6);
  /* the same card with exact lengths 9 and 13 */
  const g = 2 * Math.asin(4.5 / 13), at = (k) => [13 * Math.sin(g * k), -13 * Math.cos(g * k)], exact = [[0, 0], at(-1.5), at(-0.5), at(0.5), at(1.5), [0, at(0.5)[1] - 4.5 * R3]];
  const place = (p) => exact.findIndex((e) => dist([200 + e[0] * 11, 26 - e[1] * 11], p) < 0.4), net = { pts: exact, faces: tris.map((t) => t.map(place)), floor: 3 };
  assert.ok(net.faces.flat().every((i) => i >= 0), 'drawn to scale'); assert.ok(drawn.length === 4 && m.folds(net).ok && zips(net));
  const end = m.fold3d(net, 3), where = (a, b) => { const k = net.faces.findIndex((f) => f.includes(a) && f.includes(b)); return [a, b].map((p) => end[k][net.faces[k].indexOf(p)]); };
  const edge = { 1: [1, 2], 2: [3, 4], 3: [4, 0], 4: [5, 2], 5: [5, 3] }, hits = [2, 3, 4, 5].filter((k) => { const [a, b] = where(...edge[1]), [c, d] = where(...edge[k]); return Math.min(dist(a, c) + dist(b, d), dist(a, d) + dist(b, c)) < 1e-6; });
  assert.deepEqual(hits, [4]); assert.equal(H.right(Q['m8tp-p6'], 'vi'), 'Cạnh số 4');
  /* each printed number stands nearest to its own edge */
  Array.from(svg.matchAll(/<text x="([\d.]+)"[^>]* y="([\d.]+)"[^>]*>(\d)<\/text>/g)).forEach((x) => {
    const p = [+x[1], +x[2] - 9], far = (k) => { const [a, b] = edge[k].map((i) => [200 + exact[i][0] * 11, 26 - exact[i][1] * 11]); return dist(p, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]); };
    [1, 2, 3, 4, 5].forEach((k) => { if (String(k) !== x[3]) assert.ok(far(x[3]) < far(k), 'number ' + x[3]); });
  });
});

/* ===== widget ===== */
const press = (w, role, v) => w.role(role).all((e) => e.tag === 'button' && e.getAttribute('data-value') === String(v))[0].dispatch('click');
const hit = (w, role, times = 1) => { for (let i = 0; i < times; i++) w.role(role).dispatch('click'); };
const play = (w, card, guess) => { press(w, 'net', card); press(w, 'guess', guess); hit(w, 'fold', 3); };
const say = (i) => (zips(NETS[i]) ? 'yes' : 'no'), wrong = (i) => (zips(NETS[i]) ? 'no' : 'yes');
const GOOD = [0, 1, 2, 3, 4].filter((i) => say(i) === 'yes'), BAD = [0, 1, 2, 3, 4].filter((i) => say(i) === 'no');
function states() {
  const out = [], snap = (w) => out.push({ svg: w.svg(), vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') });
  [0, 1, 2, 3, 4].forEach((i) => ['yes', 'no'].forEach((g) => {
    const w = H.mount(); press(w, 'net', i); snap(w); hit(w, 'fold'); snap(w); press(w, 'guess', g); for (let k = 0; k < 4; k++) { hit(w, 'fold'); snap(w); }
    if (w.shown(w.role('why'))) Array.from(m.REASONS).forEach((r) => { hit(w, 'reset'); press(w, 'guess', g); if (g === say(i)) hit(w, 'fold', 3); press(w, 'why', r); snap(w); });
  }));
  return out;
}
const STATES = states();

test('widget: nothing is done at the start, a guess comes before folding, the reason only after folding', () => {
  assert.deepEqual([GOOD.length, BAD.length], [3, 2]);
  const w = H.mount(); assert.deepEqual(w.calls, []); const flat = w.svg(); hit(w, 'fold', 5); assert.equal(w.svg(), flat); assert.match(w.says('vi'), /đoán trước/);
  BAD.forEach((i) => { press(w, 'net', i); assert.equal(w.shown(w.role('why')), false); press(w, 'guess', 'no'); hit(w, 'fold', 2); assert.equal(w.shown(w.role('why')), false); hit(w, 'fold'); assert.equal(w.shown(w.role('why')), true); });
  GOOD.forEach((i) => { play(w, i, 'yes'); assert.equal(w.shown(w.role('why')), false); });
  const x = H.mount(); press(x, 'net', BAD[0]); assert.doesNotMatch(x.svg(), /class="(open|tip)"/); assert.doesNotMatch(x.says('vi'), /không kín\./); assert.deepEqual(x.calls, []);
});

test('widget: doing each task as it is written ticks exactly that task', () => {
  let w = H.mount(); play(w, GOOD[0], 'yes'); play(w, GOOD[0], 'yes'); assert.deepEqual(w.calls, [], 'two different cards'); play(w, GOOD[2], 'yes'); assert.deepEqual(w.calls, ['yes']);
  w = H.mount(); play(w, BAD[0], 'no'); play(w, BAD[0], 'no'); assert.deepEqual(w.calls, []); play(w, BAD[1], 'no'); assert.deepEqual(w.calls, ['no']);
  w = H.mount(); BAD.forEach((i, k) => { play(w, i, 'no'); w.calls.length = 0; press(w, 'why', m.folds(NETS[i]).reason); assert.deepEqual(w.calls, k ? ['why'] : []); });
  assert.deepEqual(S.explore.tasks.map((t) => t.id), ['yes', 'no', 'why']);
});

test('widget: wrong work does not count, the card waits for another one, and the child is never stuck', () => {
  let w = H.mount(); [0, 1, 2, 3, 4].forEach((i) => play(w, i, wrong(i))); assert.deepEqual(w.calls, []);
  [0, 1, 2, 3, 4].forEach((i) => play(w, i, say(i))); assert.deepEqual(w.calls, ['yes', 'no'], 'after five misses all cards open again');
  w = H.mount(); play(w, BAD[0], 'yes'); assert.match(w.says('vi'), /Chưa khớp/); hit(w, 'reset'); press(w, 'guess', 'no'); hit(w, 'fold', 3); assert.match(w.says('vi'), /tấm khác rồi quay lại/);
  play(w, BAD[1], 'no'); assert.deepEqual(w.calls, []); play(w, BAD[0], 'no'); assert.deepEqual(w.calls, ['no']);
  /* a guess cannot be changed half way; a wrong reason needs a new fold */
  w = H.mount(); press(w, 'net', BAD[0]); press(w, 'guess', 'yes'); hit(w, 'fold'); press(w, 'guess', 'no'); hit(w, 'fold', 2); assert.match(w.says('vi'), /Chưa khớp/);
  w = H.mount(); BAD.forEach((i) => { play(w, i, 'no'); w.calls.length = 0; press(w, 'why', 'length'); press(w, 'why', m.folds(NETS[i]).reason); }); assert.deepEqual(w.calls, []);
  BAD.forEach((i) => { play(w, i, 'no'); press(w, 'why', m.folds(NETS[i]).reason); }); assert.ok(w.calls.includes('why'));
  /* negative: a widget that ticks without checking would be caught */
  const bad = H.mount((s) => s.replace("(st.guess === 'yes') === res.ok", 'true')); [0, 1].forEach((i) => play(bad, GOOD[i], 'no')); assert.deepEqual(bad.calls, ['yes']);
});

test('widget pictures: flat card to scale, one more face up at each press, red marks only where the card fails', () => {
  NETS.forEach((n, i) => {
    const w = H.mount(); press(w, 'net', i); press(w, 'guess', 'yes');
    for (let k = 0; k <= 3; k++) {
      if (k) hit(w, 'fold'); const s = w.svg(), flat = shapes(s, 'flat'); assert.deepEqual([flat.length, shapes(s, 'solid').length], [4, 4]);
      const unit = dist(flat[0][0], flat[0][1]) / dist(n.pts[n.faces[0][0]], n.pts[n.faces[0][1]]); flat.forEach((t, f) => t.forEach((p, j) => near(dist(p, t[(j + 1) % 3]), unit * dist(n.pts[n.faces[f][j]], n.pts[n.faces[f][(j + 1) % 3]]), 0.4)));
      assert.equal(Array.from(s.matchAll(/class="flat"[^>]*fill="#93c5fd"/g)).length, k);
      assert.deepEqual([shapes(s, 'open').length, Array.from(s.matchAll(/class="tip"/g)).length], [k === 3 && n.id === 'around' ? 1 : 0, k === 3 && n.id === 'short' ? 3 : 0]);
    }
  });
});

/* ===== shared rules ===== */
test('labels fit in every figure and every widget picture', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(S); assert.ok(figs.length >= 15); figs.forEach((f) => H.checkRule91Svg(f[1], f[0]));
  STATES.forEach((s, i) => H.checkRule91Svg(s.svg, 'widget state ' + i));
});

test('places, balance (a third at most), nothing seen before its question', () => {
  H.checkQuestions(lesson, { 'm8tp-c1': 1, 'm8tp-c2': 3, 'm8tp-p1': 0, 'm8tp-p3': 2, 'm8tp-p4': 1, 'm8tp-p5': 3, 'm8tp-p6': 0, 'm8tp-a1': 2, 'm8tp-a2': 1, 'm8tp-a3': 3 });
  const mcq = Object.values(Q).filter((q) => q.type === 'mcq'); assert.equal(mcq.length, 10); assert.equal(Object.keys(Q).length, 12);
  for (const l of ['vi', 'en']) {
    const hits = (cmp) => mcq.filter((q) => { const n = H.right(q, l).length; return q.options.every((o) => o.correct || cmp(o.text[l].length, n)); }).map((q) => q.id);
    const long = hits((a, n) => a < n), short = hits((a, n) => a > n);
    assert.ok(long.length <= 3 && short.length <= 3, l + ' longest ' + long + ' | shortest ' + short);
  }
  Object.values(Q).forEach((q) => assert.ok(H.wordCount(q.prompt.vi) <= 35, q.id + ' ' + H.wordCount(q.prompt.vi)));
  H.checkSeenBefore(lesson, STATES, 'm8tp-a1');
});

test('wrong-answer lines never give the answer; myths name the mistake; big counts ask "bao nhiêu"', () => {
  Object.values(Q).forEach((q) => { for (const l of ['vi', 'en']) {
    const bad = (q.options || []).filter((o) => !o.correct).map((o) => o.feedback[l]).concat((q.commonErrors || []).map((e) => e.feedback[l]), q.wrongFeedback ? [q.wrongFeedback[l]] : [], q.hint ? [q.hint[l]] : []);
    const ans = q.type === 'numeric' ? String(q.answer) : q.type === 'mcq' ? H.plain(H.right(q, l)) : null;
    bad.forEach((f) => { if (ans) assert.ok(!H.plain(f).includes(ans), q.id + ': ' + f); });
  } });
  const myth = S.why.blocks.filter((b) => b.kind === 'myth'); assert.equal(myth.length, 2);
  myth.forEach((b) => { assert.match(b.text.vi, /^Có bạn nghĩ “.+”\. Nhầm ở chỗ /); assert.match(b.text.en, /^Some think “.+”\. The slip: /); });
  texts(lesson).forEach((t) => {
    assert.ok(t.en && t.en.trim()); assert.doesNotMatch(t.vi, /\d\.\d/); assert.doesNotMatch(t.en, /\d,\d/); assert.doesNotMatch(t.vi + t.en, /÷/); assert.doesNotMatch(t.vi, /mấy (xăng|cm)/);
    assert.doesNotMatch(t.vi, /lều|bánh|đáy vuông 1|96,4/);
  });
});
