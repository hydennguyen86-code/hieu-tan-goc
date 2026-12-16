/* Pure model, figures, answer facts and the widget run for the m6-symmetry lesson (Toán 6, trục và tâm đối xứng).
 * Expected values are worked out here from geometry (own reflect, own rotate, own brute-force search for axes and centres),
 * not copied from what the code returns. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'm6-symmetry';
const WIDGET = 'm6-symmetry/mirror';
const { KL, warnings } = load({ lessons: [ID] });
const m = KL.widgets[WIDGET].model;
const lesson = KL.lessons[ID];
const steps = lesson.steps;
const SH = m.SHAPES;
const plain = (x) => JSON.parse(JSON.stringify(x));
/** deepEqual that ignores which vm realm an array or object came from (Infinity survives) */
const deq = (a, b, msg) => assert.deepEqual(structuredClone(a), structuredClone(b), msg);
const close = (a, b, msg) => assert.ok(Math.abs(a - b) < 1e-9, (msg || '') + ' ' + a + ' vs ' + b);

/* ---- independent reference geometry ---- */
const P = (x, y) => ({ x, y });
const EPS = 1e-7;
const near = (p, q) => Math.abs(p.x - q.x) < EPS && Math.abs(p.y - q.y) < EPS;
/** mirror image of p in the line through a and b */
function refl(p, a, b) {
  const dx = b.x - a.x, dy = b.y - a.y, len2 = dx * dx + dy * dy;
  const t = ((p.x - a.x) * dx + (p.y - a.y) * dy) / len2;
  const fx = a.x + t * dx, fy = a.y + t * dy;
  return P(2 * fx - p.x, 2 * fy - p.y);
}
/** half-turn of p about c */
const half = (p, c) => P(2 * c.x - p.x, 2 * c.y - p.y);
const sameSet = (A, B) => A.length === B.length && A.every((p) => B.some((q) => near(p, q))) && B.every((q) => A.some((p) => near(p, q)));
const sameSeg = (s, t) => (near(s[0], t[0]) && near(s[1], t[1])) || (near(s[0], t[1]) && near(s[1], t[0]));
const sameSegSet = (A, B) => A.length === B.length && A.every((s) => B.some((t) => sameSeg(s, t))) && B.every((t) => A.some((s) => sameSeg(s, t)));
const dist = (p, q) => Math.hypot(p.x - q.x, p.y - q.y);
const dot = (u, v) => u.x * v.x + u.y * v.y;
const crossP = (u, v) => u.x * v.y - u.y * v.x;
const vec = (p, q) => P(q.x - p.x, q.y - p.y);

const segsOf = (id) => SH[id].segs.map((s) => [P(s[0].x, s[0].y), P(s[1].x, s[1].y)]);
const endpoints = (id) => {
  const out = [];
  segsOf(id).forEach((s) => s.forEach((p) => { if (!out.some((q) => near(p, q))) out.push(p); }));
  return out;
};
/** the shape (polygon or strokes) mapped onto itself by the mirror in line (a, b)? */
const refAxis = (id, a, b) => sameSegSet(segsOf(id).map((s) => s.map((p) => refl(p, a, b))), segsOf(id));
const refCentre = (id, c) => sameSegSet(segsOf(id).map((s) => s.map((p) => half(p, c))), segsOf(id));
const lineOf = (id, lid) => { const l = SH[id].lines.find((x) => x.id === lid); assert.ok(l, id + ' line ' + lid); return l; };

/** every axis of a polyline figure, found by brute force: perpendicular bisectors of point pairs and lines through a vertex and the vertex average */
function bruteAxes(id) {
  const pts = endpoints(id), cand = [];
  const avg = P(pts.reduce((s, p) => s + p.x, 0) / pts.length, pts.reduce((s, p) => s + p.y, 0) / pts.length);
  for (let i = 0; i < pts.length; i++) {
    if (!near(pts[i], avg)) cand.push([pts[i], avg]);
    for (let j = i + 1; j < pts.length; j++) {
      const mid = P((pts[i].x + pts[j].x) / 2, (pts[i].y + pts[j].y) / 2);
      cand.push([mid, P(mid.x - (pts[j].y - pts[i].y), mid.y + (pts[j].x - pts[i].x))]);
    }
  }
  const keys = new Set();
  cand.forEach(([a, b]) => {
    if (!refAxis(id, a, b)) return;
    let nx = -(b.y - a.y), ny = b.x - a.x; const n = Math.hypot(nx, ny); nx /= n; ny /= n;
    if (nx < -1e-9 || (Math.abs(nx) < 1e-9 && ny < 0)) { nx = -nx; ny = -ny; }
    keys.add([nx, ny, nx * a.x + ny * a.y].map((v) => Math.round(v * 1e5) / 1e5 + 0).join(','));
  });
  return keys.size;
}
/** is there any centre of a half-turn symmetry? (a centre is the midpoint of two of the figure's own points) */
function bruteCentre(id) {
  const pts = endpoints(id), cs = [];
  pts.forEach((p) => pts.forEach((q) => cs.push(P((p.x + q.x) / 2, (p.y + q.y) / 2))));
  return cs.some((c) => refCentre(id, c));
}

const POLY = ['tri', 'square', 'rect', 'rhombus', 'para', 'trap', 'hex'];
const LETTERS = ['H', 'N', 'S', 'A'];
const FIXED = { tri: [3, false], square: [4, true], rect: [2, true], rhombus: [2, true], para: [0, true], trap: [1, false], hex: [6, true], circle: [Infinity, true],
  H: [2, true], N: [0, true], S: [0, true], A: [1, false] };
const AXES = { tri: ['1', '2', '3'], square: ['1', '2', '3', '4'], rect: ['1', '2'], rhombus: ['1', '2'], para: [], trap: ['1'], hex: ['1', '2', '3', '4', '5', '6'],
  circle: ['1', '2', '3'], H: ['1', '2'], N: [], S: [], A: ['1'] };

/* ============================================================ the shapes are what they are named */
test('the model has the 12 shapes in the documented order, with unique ids and 4 lines each (hexagon 6)', () => {
  deq(plain(m.ORDER), ['tri', 'square', 'rect', 'rhombus', 'para', 'trap', 'hex', 'circle', 'H', 'N', 'S', 'A']);
  deq(Object.keys(SH).sort(), m.ORDER.slice().sort());
  m.ORDER.forEach((k) => {
    assert.equal(SH[k].id, k);
    assert.equal(SH[k].lines.length, k === 'hex' ? 6 : 4, k);
    deq(SH[k].lines.map((l) => l.id), SH[k].lines.map((_, i) => String(i + 1)));
    deq(plain(SH[k].center), { x: 0, y: 0 }, k + ' is centred on O');
  });
});

test('names: every shape has a vi and en name matching what it is; letters are named with capitals', () => {
  const names = { tri: ['Tam giác đều', 'Equilateral triangle'], square: ['Hình vuông', 'Square'], rect: ['Hình chữ nhật', 'Rectangle'], rhombus: ['Hình thoi', 'Rhombus'],
    para: ['Hình bình hành', 'Parallelogram'], trap: ['Hình thang cân', 'Isosceles trapezoid'], hex: ['Lục giác đều', 'Regular hexagon'], circle: ['Hình tròn', 'Circle'] };
  Object.keys(names).forEach((k) => { assert.equal(SH[k].name.vi, names[k][0]); assert.equal(SH[k].name.en, names[k][1]); assert.equal(SH[k].group, 'shape'); });
  LETTERS.forEach((k) => { assert.equal(SH[k].name.vi, 'Chữ ' + k); assert.equal(SH[k].name.en, 'Letter ' + k); assert.equal(SH[k].group, 'letter'); });
});

test('square: four equal sides, four right angles, in order round the shape', () => {
  const v = SH.square.pts, side = dist(v[0], v[1]);
  assert.equal(v.length, 4);
  assert.ok(side > 0);
  for (let i = 0; i < 4; i++) {
    close(dist(v[i], v[(i + 1) % 4]), side, 'side ' + i);
    close(dot(vec(v[i], v[(i + 1) % 4]), vec(v[(i + 1) % 4], v[(i + 2) % 4])), 0, 'right angle at ' + i);
  }
  close(dist(v[0], v[2]), dist(v[1], v[3]), 'diagonals equal');
});

test('rectangle: right angles, opposite sides equal, but not a square', () => {
  const v = SH.rect.pts;
  assert.equal(v.length, 4);
  for (let i = 0; i < 4; i++) close(dot(vec(v[i], v[(i + 1) % 4]), vec(v[(i + 1) % 4], v[(i + 2) % 4])), 0, 'right angle at ' + i);
  close(dist(v[0], v[1]), dist(v[2], v[3])); close(dist(v[1], v[2]), dist(v[3], v[0]));
  assert.ok(Math.abs(dist(v[0], v[1]) - dist(v[1], v[2])) > 0.1, 'adjacent sides differ, so it is not a square');
});

test('rhombus: four equal sides, no right angle (not a square), perpendicular diagonals that bisect each other', () => {
  const v = SH.rhombus.pts, side = dist(v[0], v[1]);
  assert.equal(v.length, 4);
  for (let i = 0; i < 4; i++) close(dist(v[i], v[(i + 1) % 4]), side, 'side ' + i);
  assert.ok(Math.abs(dot(vec(v[0], v[1]), vec(v[1], v[2]))) > 0.1, 'angles are not right angles');
  close(dot(vec(v[0], v[2]), vec(v[1], v[3])), 0, 'diagonals perpendicular');
  assert.ok(near(P((v[0].x + v[2].x) / 2, (v[0].y + v[2].y) / 2), P((v[1].x + v[3].x) / 2, (v[1].y + v[3].y) / 2)), 'diagonals share a midpoint');
  assert.ok(Math.abs(dist(v[0], v[2]) - dist(v[1], v[3])) > 0.1, 'diagonals differ (a square would have equal ones)');
});

test('parallelogram: both pairs of opposite sides parallel and equal, but neither a rectangle nor a rhombus', () => {
  const v = SH.para.pts;
  assert.equal(v.length, 4);
  close(crossP(vec(v[0], v[1]), vec(v[3], v[2])), 0, 'AB // DC');
  close(crossP(vec(v[1], v[2]), vec(v[0], v[3])), 0, 'BC // AD');
  close(dist(v[0], v[1]), dist(v[3], v[2])); close(dist(v[1], v[2]), dist(v[0], v[3]));
  assert.ok(Math.abs(dot(vec(v[0], v[1]), vec(v[1], v[2]))) > 0.1, 'no right angle');
  assert.ok(Math.abs(dist(v[0], v[1]) - dist(v[1], v[2])) > 0.1, 'adjacent sides differ');
  assert.ok(near(P((v[0].x + v[2].x) / 2, (v[0].y + v[2].y) / 2), P(0, 0)), 'diagonals cross at O');
});

test('isosceles trapezoid: exactly one pair of parallel sides, equal legs, unequal bases', () => {
  const v = SH.trap.pts;   // A B bottom (long), C D top (short)
  assert.equal(v.length, 4);
  close(crossP(vec(v[0], v[1]), vec(v[3], v[2])), 0, 'bases parallel');
  assert.ok(Math.abs(crossP(vec(v[1], v[2]), vec(v[0], v[3]))) > 0.1, 'legs not parallel');
  close(dist(v[1], v[2]), dist(v[0], v[3]), 'legs equal');
  assert.ok(Math.abs(dist(v[0], v[1]) - dist(v[3], v[2])) > 0.1, 'bases unequal');
  close(dist(v[0], v[2]), dist(v[1], v[3]), 'diagonals equal');
});

test('regular hexagon: six equal sides, all vertices on one circle about O, every angle 120 degrees', () => {
  const v = SH.hex.pts, side = dist(v[0], v[1]);
  assert.equal(v.length, 6);
  for (let i = 0; i < 6; i++) {
    close(dist(v[i], v[(i + 1) % 6]), side, 'side ' + i);
    close(Math.hypot(v[i].x, v[i].y), Math.hypot(v[0].x, v[0].y), 'radius ' + i);
    const a = vec(v[(i + 1) % 6], v[i]), b = vec(v[(i + 1) % 6], v[(i + 2) % 6]);
    close(dot(a, b) / (Math.hypot(a.x, a.y) * Math.hypot(b.x, b.y)), Math.cos(120 * Math.PI / 180), 'interior angle at ' + (i + 1));
  }
  close(side, Math.hypot(v[0].x, v[0].y), 'side equals the radius');
});

test('equilateral triangle: three equal sides; circle: positive radius about O; letters have the right strokes', () => {
  const v = SH.tri.pts;
  assert.equal(v.length, 3);
  close(dist(v[0], v[1]), dist(v[1], v[2])); close(dist(v[1], v[2]), dist(v[2], v[0]));
  assert.ok(dist(v[0], v[1]) > 0);
  assert.ok(SH.circle.r > 0 && !SH.circle.pts);
  const n = (k) => SH[k].segs.length;
  deq([n('H'), n('N'), n('S'), n('A')], [3, 3, 5, 3]);
  // H: two verticals joined by a horizontal bar at mid height
  const H = segsOf('H');
  assert.equal(H.filter((s) => s[0].x === s[1].x).length, 2);
  const bar = H.find((s) => s[0].y === s[1].y);
  assert.ok(bar && bar.every((p) => p.y === 0) && Math.min(bar[0].x, bar[1].x) === Math.min(...endpoints('H').map((p) => p.x)));
  // N: two verticals and one diagonal joining the top of one to the bottom of the other
  const N = segsOf('N'), diag = N.find((s) => s[0].x !== s[1].x);
  assert.ok(diag && diag[0].y !== diag[1].y && N.filter((s) => s[0].x === s[1].x).length === 2);
  // A: the cross bar's ends lie on the two legs, and the legs meet at the apex
  const A = segsOf('A'), legs = A.filter((s) => s[0].y !== s[1].y), barA = A.find((s) => s[0].y === s[1].y);
  assert.equal(legs.length, 2);
  barA.forEach((p) => assert.ok(legs.some((l) => Math.abs(crossP(vec(l[0], l[1]), vec(l[0], p))) < 1e-9), 'bar end on a leg'));
  assert.ok(legs.some((l) => legs.some((k) => l !== k && [0, 1].some((i) => [0, 1].some((j) => near(l[i], k[j]))))), 'legs meet at the apex');
});

/* ============================================================ pure geometry helpers of the model */
test('reflect: mirror images in the x-axis, a vertical line and the line y = x, and a double reflection is the identity', () => {
  const xAxis = { a: P(0, 0), b: P(1, 0) }, vert = { a: P(3, 0), b: P(3, 1) }, diag = { a: P(0, 0), b: P(1, 1) };
  assert.ok(m.same(m.reflect([P(2, 5)], xAxis), [P(2, -5)]));
  assert.ok(m.same(m.reflect([P(1, 4)], vert), [P(5, 4)]));
  assert.ok(m.same(m.reflect([P(2, 5), P(-1, 0)], diag), [P(5, 2), P(0, -1)]));
  const tilted = { a: P(1, 2), b: P(4, 3) };
  const pts = [P(0, 0), P(2.5, -1), P(-3, 4)];
  pts.forEach((p) => {
    const r = m.reflect([p], tilted)[0], e = refl(p, tilted.a, tilted.b);
    assert.ok(near(r, e), 'agrees with the own reflect');
    assert.ok(near(m.reflect([r], tilted)[0], p), 'a mirror twice gives the point back');
    assert.ok(Math.abs(dist(p, tilted.a) - dist(r, tilted.a)) < 1e-9, 'distances to a point of the line are kept');
  });
  const onLine = m.reflect([P(1, 2), P(4, 3)], tilted);
  assert.ok(m.same(onLine, [P(1, 2), P(4, 3)]), 'points on the line stay put');
});

test('rotate180: the half-turn about O and about another centre, twice gives the identity', () => {
  assert.ok(m.same(m.rotate180([P(2, 3), P(-1, 0)], P(0, 0)), [P(-2, -3), P(1, 0)]));
  assert.ok(m.same(m.rotate180([P(2, 3)], P(1, 1)), [P(0, -1)]));
  assert.ok(m.same(m.rotate180([P(2, 3)]), [P(-2, -3)]), 'centre defaults to O');
  const c = P(0.5, -2), pts = [P(3, 3), P(-1, 7)];
  assert.ok(m.same(m.rotate180(m.rotate180(pts, c), c), pts));
  pts.forEach((p) => assert.ok(near(m.rotate180([p], c)[0], half(p, c))));
});

test('same / sameSegs: order and direction free, tolerance tiny, multiplicity counts', () => {
  assert.equal(m.same([P(0, 0), P(1, 2)], [P(1, 2), P(0, 0)]), true);
  assert.equal(m.same([P(0, 0), P(1, 2)], [P(1, 2), P(0, 1e-8)]), true);
  assert.equal(m.same([P(0, 0), P(1, 2)], [P(1, 2), P(0, 0.001)]), false);
  assert.equal(m.same([P(0, 0)], [P(0, 0), P(0, 0)]), false);
  assert.equal(m.same([P(0, 0), P(0, 0)], [P(0, 0), P(1, 0)]), false);
  assert.equal(m.sameSegs([[P(0, 0), P(1, 1)], [P(2, 2), P(3, 3)]], [[P(3, 3), P(2, 2)], [P(0, 0), P(1, 1)]]), true);
  assert.equal(m.sameSegs([[P(0, 0), P(1, 1)]], [[P(0, 0), P(1, 2)]]), false);
  assert.equal(m.sameSegs([[P(0, 0), P(1, 1)]], [[P(0, 0), P(1, 1)], [P(0, 0), P(1, 1)]]), false);
});

test('foldAt: t = 0 is the shape, t = 1 the mirror image, t = 1/2 is flat on the line; turnAt turns by the given angle', () => {
  const pts = SH.para.pts, ax = lineOf('para', '2');
  assert.ok(m.same(m.foldAt(pts, ax, 0), pts));
  assert.ok(m.same(m.foldAt(pts, ax, 1), pts.map((p) => refl(p, ax.a, ax.b))));
  m.foldAt(pts, ax, 0.5).forEach((p) => {
    const f = refl(p, ax.a, ax.b);
    assert.ok(near(p, f), 'a point halfway through a fold lies on the line');
  });
  assert.ok(m.same(m.turnAt([P(1, 0)], P(0, 0), 90), [P(0, 1)]));
  assert.ok(m.same(m.turnAt([P(3, 1)], P(1, 1), 90), [P(1, 3)]));
  assert.ok(m.same(m.turnAt(pts, P(0, 0), 180), pts.map((p) => half(p, P(0, 0)))));
  assert.ok(m.same(m.turnAt(pts, P(0, 0), 360), pts));
  assert.ok(m.same(m.turnAt(pts, P(0, 0), 0), pts));
});

/* ============================================================ axes and centres, shape by shape */
test('own brute-force axis count and centre search agree with the known geometry for every polygon and letter', () => {
  const known = { tri: 3, square: 4, rect: 2, rhombus: 2, para: 0, trap: 1, hex: 6, H: 2, N: 0, S: 0, A: 1 };
  Object.keys(known).forEach((k) => {
    assert.equal(bruteAxes(k), known[k], k + ' axes (own search)');
    assert.equal(bruteCentre(k), FIXED[k][1], k + ' centre (own search)');
  });
});

test('axisCount matches known geometry: tri 3, square 4, rectangle 2, rhombus 2, parallelogram 0, trapezoid 1, hexagon 6, circle infinite', () => {
  assert.equal(m.axisCount('tri'), 3);
  assert.equal(m.axisCount('square'), 4);
  assert.equal(m.axisCount('rect'), 2);
  assert.equal(m.axisCount('rhombus'), 2);
  assert.equal(m.axisCount('para'), 0);
  assert.equal(m.axisCount('trap'), 1);
  assert.equal(m.axisCount('hex'), 6);
  assert.equal(m.axisCount('circle'), Infinity);
  [['H', 2], ['N', 0], ['S', 0], ['A', 1]].forEach(([k, n]) => assert.equal(m.axisCount(k), n, k));
});

test('hasCenter matches the facts: tri no, square yes, rect yes, rhombus yes, parallelogram yes, trapezoid no, hexagon yes, circle yes, H yes, N yes, S yes, A no', () => {
  Object.keys(FIXED).forEach((k) => assert.equal(m.hasCenter(k), FIXED[k][1], k));
});

POLY.concat(LETTERS).forEach((k) => {
  test('shape ' + k + ': every line the model calls an axis maps the shape onto itself; every other line does not (own reflection)', () => {
    const calledAxis = [];
    SH[k].lines.forEach((l) => {
      const mine = refAxis(k, l.a, l.b);
      assert.equal(m.isAxis(k, l.id), mine, k + ' line ' + l.id);
      assert.equal(m.isAxis(k, l), mine, k + ' line object ' + l.id);
      assert.equal(m.isAxis(k, Number(l.id)), mine, k + ' numeric line id');
      if (mine) calledAxis.push(l.id);
    });
    deq(m.axesOf(k), AXES[k]);
    deq(calledAxis, AXES[k]);
    // vertex-set check for polygons: the mirror image of the vertex set is the vertex set
    if (SH[k].pts) SH[k].lines.forEach((l) => assert.equal(sameSet(SH[k].pts.map((p) => refl(p, l.a, l.b)), SH[k].pts), AXES[k].includes(l.id), k + ' vertices, line ' + l.id));
  });
  test('shape ' + k + ': centre claim equals my own half-turn about O (and no other centre exists when it has none)', () => {
    const mine = refCentre(k, P(0, 0));
    assert.equal(m.hasCenter(k), mine);
    assert.equal(mine, FIXED[k][1]);
    if (mine) assert.ok(sameSet(endpoints(k).map((p) => half(p, P(0, 0))), endpoints(k)), 'end points swap in pairs');
    assert.equal(m.axisCount(k), FIXED[k][0]);
  });
});

test('every true axis of a polygon passes through O and is among the ready-made lines (the doc comment promise)', () => {
  POLY.concat(LETTERS).forEach((k) => {
    assert.equal(m.axesOf(k).length, bruteAxes(k), k + ': all true axes are ready-made lines');
    m.axesOf(k).forEach((id) => { const l = lineOf(k, id); close(Math.abs(crossP(vec(l.a, l.b), vec(l.a, P(0, 0)))), 0, k + ' axis ' + id + ' goes through O'); });
  });
});

test('the non-axis lines are the intended traps: rectangle and rhombus diagonals, the circle line off the centre', () => {
  // rectangle: lines 3 and 4 are the diagonals (join opposite corners) and are not axes
  const R = SH.rect.pts;
  [['3', 2, 0], ['4', 3, 1]].forEach(([id, i, j]) => {
    const l = lineOf('rect', id);
    assert.ok(Math.abs(crossP(vec(l.a, l.b), vec(l.a, R[i]))) < 1e-9 && Math.abs(crossP(vec(l.a, l.b), vec(l.a, R[j]))) < 1e-9, 'line ' + id + ' joins opposite corners');
    assert.equal(refAxis('rect', l.a, l.b), false);
  });
  // folding the rectangle over a diagonal: a corner lands outside the shape (x or y beyond the sides)
  const d = lineOf('rect', '3'), img = R.map((p) => refl(p, d.a, d.b));
  assert.ok(img.some((p) => Math.abs(p.x) > 1.7 + 1e-9 || Math.abs(p.y) > 1 + 1e-9), 'a folded corner sticks out');
  // rhombus: lines 3, 4 are not axes, lines 1, 2 are the diagonals along the coordinate axes
  deq(m.axesOf('rhombus'), ['1', '2']);
  const Rh = SH.rhombus.pts;
  [['1', 0, 2], ['2', 1, 3]].forEach(([id, i, j]) => {
    const l = lineOf('rhombus', id);
    assert.ok(Math.abs(crossP(vec(l.a, l.b), vec(l.a, Rh[i]))) < 1e-9 && Math.abs(crossP(vec(l.a, l.b), vec(l.a, Rh[j]))) < 1e-9, 'axis ' + id + ' is a diagonal');
  });
  // parallelogram: its diagonals are ready-made lines 3 and 4 and fail
  const Pa = SH.para.pts;
  [['3', 0, 2], ['4', 1, 3]].forEach(([id, i, j]) => {
    const l = lineOf('para', id);
    assert.ok(Math.abs(crossP(vec(l.a, l.b), vec(l.a, Pa[i]))) < 1e-9 && Math.abs(crossP(vec(l.a, l.b), vec(l.a, Pa[j]))) < 1e-9);
    assert.equal(m.isAxis('para', id), false);
  });
});

test('square: the four ready-made lines are two diagonals and two midlines, all axes; trapezoid axis is the vertical midline', () => {
  const S = SH.square.pts;
  const kinds = SH.square.lines.map((l) => {
    const onDiag = S.filter((p) => Math.abs(crossP(vec(l.a, l.b), vec(l.a, p))) < 1e-9).length;   // corners on the line
    return onDiag;
  });
  deq(kinds.slice().sort(), [0, 0, 2, 2], 'two lines through corners, two through side midpoints');
  const l = lineOf('trap', '1');
  close(l.a.x, 0); close(l.b.x, 0);   // vertical through O
  deq(m.axesOf('trap'), ['1']);
});

test('circle: an axis is exactly a line through the centre; line 4 misses the centre; my reflection of boundary points checks it', () => {
  const c = SH.circle, r = c.r;
  c.lines.forEach((l) => {
    const through = Math.abs(crossP(vec(l.a, l.b), vec(l.a, P(0, 0)))) / dist(l.a, l.b) < 1e-9;
    assert.equal(m.isAxis('circle', l.id), through, 'line ' + l.id);
    const cImg = refl(P(0, 0), l.a, l.b);
    assert.equal(near(cImg, P(0, 0)), through, 'the centre stays put exactly for axes');
    // every boundary point of the mirror image is on the original circle when the line goes through the centre
    for (let a = 0; a < 360; a += 15) {
      const p = P(r * Math.cos(a * Math.PI / 180), r * Math.sin(a * Math.PI / 180)), q = refl(p, l.a, l.b);
      assert.equal(Math.abs(Math.hypot(q.x, q.y) - r) < 1e-9, through, 'line ' + l.id + ' at ' + a);
      if (!through) break;
    }
  });
  deq(m.axesOf('circle'), ['1', '2', '3']);
  assert.ok(m.isAxis('circle', { a: P(0, 0), b: P(7, -3) }), 'any other line through the centre works too');
  assert.equal(m.isAxis('circle', { a: P(1, 0), b: P(1, 5) }), false);
  assert.equal(m.isAxis('circle', { a: P(0.01, 0), b: P(0.01, 5) }), false);
  assert.equal(m.hasCenter('circle'), true);
});

test('isAxis accepts any { a, b } line, not only the ready-made ones, and ignores unknown shapes and lines', () => {
  assert.equal(m.isAxis('square', { a: P(0, 0), b: P(1, 0) }), true);
  assert.equal(m.isAxis('square', { a: P(0, 0), b: P(2, 1) }), false);
  assert.equal(m.isAxis('rect', { a: P(5, 0), b: P(5, 1) }), false, 'a line outside the shape');
  assert.equal(m.isAxis('rect', { a: P(0, 0), b: P(0, 1) }), true);
  assert.equal(m.isAxis('A', { a: P(0, 0), b: P(0, 3) }), true);
  assert.equal(m.isAxis('nope', '1'), false);
  assert.equal(m.isAxis('tri', '9'), false);
  deq(m.axesOf('nope'), []);
  assert.equal(m.hasCenter('nope'), false);
  assert.equal(m.line('rect', '3'), SH.rect.lines[2]);
  assert.equal(m.line('rect', 3), SH.rect.lines[2]);
  assert.equal(m.line('rect', '9') || null, null);
});

test('regular polygons: an equilateral triangle has no centre because a half-turn sends the top vertex to the bottom (own check)', () => {
  const v = SH.tri.pts, top = v.find((p) => p.y > 0), img = half(top, P(0, 0));
  assert.ok(img.y < 0 && !v.some((p) => near(p, img)), 'the image of the top vertex is not a vertex');
  // trapezoid: the long base would go up
  const t = SH.trap.pts, longBase = t.filter((p) => p.y < 0).map((p) => half(p, P(0, 0)));
  assert.ok(longBase.every((p) => p.y > 0) && !longBase.some((p) => t.some((q) => near(p, q))));
  // parallelogram: A goes to C and B goes to D
  const pa = SH.para.pts;
  assert.ok(near(half(pa[0], P(0, 0)), pa[2]) && near(half(pa[1], P(0, 0)), pa[3]));
  assert.ok(m.same(m.rotate180(pa, P(0, 0)), pa));
});

test('the model rotating a shape matches my rotation, and its mirror image of a non-axis fold is a different shape', () => {
  POLY.forEach((k) => {
    assert.ok(sameSet(m.rotate180(SH[k].pts, P(0, 0)), SH[k].pts.map((p) => half(p, P(0, 0)))), k);
    SH[k].lines.forEach((l) => {
      const mine = SH[k].pts.map((p) => refl(p, l.a, l.b));
      assert.ok(sameSet(m.reflect(SH[k].pts, l), mine), k + ' line ' + l.id);
      assert.equal(sameSet(mine, SH[k].pts), AXES[k].includes(l.id));
    });
  });
  LETTERS.forEach((k) => SH[k].lines.forEach((l) => {
    const mine = segsOf(k).map((s) => s.map((p) => refl(p, l.a, l.b)));
    assert.ok(sameSegSet(m.reflectSegs(SH[k].segs, l), mine), k);
    assert.ok(sameSegSet(m.rotateSegs(SH[k].segs, P(0, 0)), segsOf(k).map((s) => s.map((p) => half(p, P(0, 0))))), k);
  }));
});

/* ============================================================ the lesson file */
test('lesson: loads without warnings (its own figure checks did not throw), has the seven steps and the four tasks', () => {
  deq(warnings, []);
  assert.ok(lesson, 'registered');
  assert.equal(lesson.id, ID);
  deq(Object.keys(steps), ['hook', 'explore', 'why', 'summary', 'practice', 'apply', 'review']);
  assert.equal(steps.explore.widget, WIDGET);
  deq(plain(steps.explore.tasks.map((t) => t.id)), ['rectdiag', 'square-4', 'para', 'letter-n']);
  assert.ok(steps.explore.tasks.every((t) => t.auto === true));
  assert.equal(KL.nodes[ID].grade, 6);
  assert.equal(KL.nodes[ID].subject, 'math');
});

test('hook: three options, the right one is "No, two corners stick out" (index 1), matching my fold of the rectangle diagonal', () => {
  const h = steps.hook;
  assert.equal(h.options.length, 3);
  assert.equal(h.answer, 1);
  assert.match(h.options[1].text.vi, /^Không/);
  assert.match(h.options[1].text.en, /^No/);
  assert.match(h.options[0].text.vi, /^Có/);
  assert.match(h.options[0].text.en, /^Yes/);
  // geometry: the folded rectangle does not coincide with itself
  const d = lineOf('rect', '3');
  assert.equal(refAxis('rect', d.a, d.b), false);
  const texts = h.options.map((o) => o.text.vi);
  assert.equal(new Set(texts).size, texts.length);
});

/** the question, by its id */
const allQs = () => steps.practice.questions.concat(steps.apply.questions);
const Q = (id) => { const q = allQs().find((x) => x.id === id); assert.ok(q, id); return q; };
const correctText = (q) => q.options.filter((o) => o.correct).map((o) => o.text.vi);
const checks = () => steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question);

test('questions: ids unique; single-choice has exactly one correct option, no distractor repeats the correct answer', () => {
  const ids = allQs().map((q) => q.id).concat(checks().map((q) => q.id));
  assert.equal(new Set(ids).size, ids.length);
  deq(plain(allQs().map((q) => q.id)), ['p-sort', 'p-rect', 'p-rhombus', 'p-hex', 'm6-sy-whatif-hex', 'p-turn-n', 'p-tri', 'p-multi', 'a-cut', 'a-snow', 'a-mirror', 'a-rug', 'm6-sy-apply-sign']);
  allQs().concat(checks()).filter((q) => q.type === 'mcq').forEach((q) => {
    assert.equal(q.options.filter((o) => o.correct === true).length, 1, q.id + ' exactly one correct');
    assert.ok(q.options.length >= 3, q.id);
    const c = q.options.find((o) => o.correct);
    q.options.filter((o) => o !== c).forEach((o) => {
      assert.notEqual(o.text.vi.trim().toLowerCase(), c.text.vi.trim().toLowerCase(), q.id + ' distractor vi');
      assert.notEqual(o.text.en.trim().toLowerCase(), c.text.en.trim().toLowerCase(), q.id + ' distractor en');
      assert.ok(o.feedback && o.feedback.vi && o.feedback.en, q.id + ' distractor has feedback');
    });
    assert.equal(new Set(q.options.map((o) => o.text.vi)).size, q.options.length, q.id + ' distinct options');
    assert.equal(new Set(q.options.map((o) => o.text.en)).size, q.options.length, q.id + ' distinct options en');
  });
});

test('check c-square: the correct option is "4 axes" (square), as my own search finds', () => {
  const q = checks().find((x) => x.id === 'c-square');
  deq(correctText(q), ['4 trục']);
  assert.equal(bruteAxes('square'), 4);
  assert.equal(q.options.find((o) => o.correct).text.en, '4 axes');
  assert.ok(!q.options.some((o) => !o.correct && /^4 /.test(o.text.vi)), 'no wrong option also says 4');
});

test('check c-letter-n: the correct option is "only a centre" (N: centre yes, axis none)', () => {
  const q = checks().find((x) => x.id === 'c-letter-n');
  deq(correctText(q), ['Chỉ có tâm đối xứng']);
  assert.equal(bruteAxes('N'), 0);
  assert.equal(bruteCentre('N'), true);
});

test('p-rect: the correct answer says a diagonal is not an axis (own fold of the diagonal fails); others wrong', () => {
  const q = Q('p-rect');
  assert.equal(q.options.filter((o) => o.correct).length, 1);
  assert.match(correctText(q)[0], /đường chéo.*không phải trục/);
  const d = lineOf('rect', '4');
  assert.equal(refAxis('rect', d.a, d.b), false);
  assert.equal(bruteAxes('rect'), 2, 'so the claims "4 axes" and "1 axis" are false');
  assert.equal(bruteCentre('rect'), true, 'and "no axis, only a centre" is false (it has 2 axes)');
});

test('p-rhombus: the correct answer is "2 axes, the two diagonals"; wrong ones: 4, 2 through side midpoints, none', () => {
  const q = Q('p-rhombus');
  deq(correctText(q), ['2 trục, là hai đường chéo']);
  assert.equal(bruteAxes('rhombus'), 2);
  // the two axes are the diagonals (lines through opposite vertices), not the side-midpoint lines
  const R = SH.rhombus.pts;
  const diagAxes = [[R[0], R[2]], [R[1], R[3]]].every(([a, b]) => refAxis('rhombus', a, b));
  assert.ok(diagAxes);
  const mid = [P((R[0].x + R[1].x) / 2, (R[0].y + R[1].y) / 2), P((R[2].x + R[3].x) / 2, (R[2].y + R[3].y) / 2)];
  assert.equal(refAxis('rhombus', mid[0], mid[1]), false, 'the line through midpoints of two opposite sides is not an axis');
  assert.ok(q.options.some((o) => !o.correct && /trung điểm/.test(o.text.vi)));
});

test('p-hex: numeric answer 6 equals the hexagon\'s true axis count; the common mistakes 3, 12, 2 are all different', () => {
  const q = Q('p-hex');
  assert.equal(q.type, 'numeric');
  assert.equal(q.answer, bruteAxes('hex'));
  assert.equal(q.answer, 6);
  assert.equal(q.tolerance, 0);
  assert.equal(q.unit.vi, 'trục'); assert.equal(q.unit.en, 'axes');
  deq(plain(q.commonErrors.map((e) => e.value)), [3, 12, 2]);
  q.commonErrors.forEach((e) => { assert.notEqual(e.value, q.answer); assert.ok(e.feedback.vi && e.feedback.en); });
  // 3 = the lines through opposite vertices, and 3 more through opposite side midpoints
  const H = SH.hex.pts;
  const vertexLines = [0, 1, 2].map((i) => [H[i], H[i + 3]]);
  const sideLines = [0, 1, 2].map((i) => [P((H[i].x + H[i + 1].x) / 2, (H[i].y + H[i + 1].y) / 2), P((H[i + 3].x + H[(i + 4) % 6].x) / 2, (H[i + 3].y + H[(i + 4) % 6].y) / 2)]);
  vertexLines.concat(sideLines).forEach(([a, b]) => assert.ok(refAxis('hex', a, b)));
});

test('p-turn-n: the correct answer says the half-turn tests the centre, not an axis (N has a centre, no axis, and is not a Z after 180)', () => {
  const q = Q('p-turn-n');
  deq(correctText(q), ['Quay nửa vòng là để thử tâm, không phải thử trục.']);
  assert.equal(bruteAxes('N'), 0);
  assert.equal(refCentre('N', P(0, 0)), true);
  // half-turn image of N is N, and N is not equal to Z-like (a mirror image of N is a different figure)
  const mirrorV = segsOf('N').map((s) => s.map((p) => refl(p, P(0, 0), P(0, 1))));
  assert.equal(sameSegSet(mirrorV, segsOf('N')), false);
  // the wrong options: "N has neither" and "N has an axis" and "turns to Z"
  assert.equal(q.options.filter((o) => !o.correct).length, 3);
});

test('p-tri: the correct answer says the top vertex points down, no fit; the wrong ones claim a fit', () => {
  const q = Q('p-tri');
  deq(correctText(q), ['Đỉnh trên chúc xuống, không chồng khít.']);
  assert.equal(refCentre('tri', P(0, 0)), false);
  assert.equal(bruteCentre('tri'), false);
  q.options.filter((o) => !o.correct).forEach((o) => assert.match(o.text.vi, /^Chồng khít/));
  assert.equal(bruteAxes('tri'), 3, 'the question says three axes meet at O');
  // the three axes really meet at O
  m.axesOf('tri').forEach((id) => { const l = lineOf('tri', id); close(crossP(vec(l.a, l.b), vec(l.a, P(0, 0))), 0); });
});

/** map the option texts of p-multi and p-sort to model shapes */
const NAME_TO_ID = { 'Hình bình hành': 'para', 'Hình chữ nhật': 'rect', 'Hình tròn': 'circle', 'Tam giác đều': 'tri', 'Hình thang cân': 'trap', 'Hình vuông': 'square', 'Chữ A': 'A', 'Chữ N': 'N' };
const EN_TO_ID = { 'Parallelogram': 'para', 'Rectangle': 'rect', 'Circle': 'circle', 'Equilateral triangle': 'tri', 'Isosceles trapezoid': 'trap', 'Square': 'square', 'Letter A': 'A', 'Letter N': 'N' };
const myCentre = (id) => (id === 'circle' ? true : bruteCentre(id));
const myAxes = (id) => (id === 'circle' ? Infinity : bruteAxes(id));

test('p-multi: the correct options are exactly the shapes with a centre (parallelogram, rectangle, circle) by my half-turn', () => {
  const q = Q('p-multi');
  assert.equal(q.type, 'multi');
  assert.equal(q.options.length, 5);
  q.options.forEach((o) => {
    const id = NAME_TO_ID[o.text.vi];
    assert.ok(id, o.text.vi);
    assert.equal(EN_TO_ID[o.text.en], id, 'the English name is the same shape');
    assert.equal(o.correct === true, myCentre(id), o.text.vi);
  });
  deq(q.options.filter((o) => o.correct).map((o) => o.text.vi).sort(), ['Hình bình hành', 'Hình chữ nhật', 'Hình tròn'].sort());
  assert.equal(new Set(q.options.map((o) => o.text.vi)).size, 5);
});

test('p-sort: every item sits in the bucket that its axes and centre say (own search); letter F has neither', () => {
  const q = Q('p-sort');
  assert.equal(q.type, 'classify');
  deq(q.buckets.map((b) => b.id), ['axis', 'center', 'both', 'none']);
  assert.equal(q.items.length, 8);
  const bucketOf = (axes, centre) => (axes && centre ? 'both' : axes ? 'axis' : centre ? 'center' : 'none');
  q.items.forEach((it) => {
    let expected;
    if (it.text.vi === 'Chữ F') {
      // F: no vertical or horizontal mirror line fits, and a half-turn gives a different figure
      expected = bucketOf(false, false);
      assert.equal(it.text.en, 'Letter F');
    } else {
      const id = NAME_TO_ID[it.text.vi];
      assert.ok(id, it.text.vi);
      assert.equal(EN_TO_ID[it.text.en], id);
      expected = bucketOf(myAxes(id) > 0, myCentre(id));
    }
    assert.equal(it.bucket, expected, it.text.vi);
    assert.ok(it.feedback.vi && it.feedback.en);
  });
  const by = (b) => q.items.filter((i) => i.bucket === b).map((i) => i.text.vi).sort();
  deq(by('axis'), ['Chữ A', 'Hình thang cân', 'Tam giác đều'].sort());
  deq(by('center'), ['Chữ N', 'Hình bình hành'].sort());
  deq(by('both'), ['Hình tròn', 'Hình vuông'].sort());
  deq(by('none'), ['Chữ F']);
  assert.equal(new Set(q.items.map((i) => i.text.vi)).size, 8);
});

test('apply: a-cut (letter T is the one with an axis), a-snow 6 axes, a-mirror whole butterfly, a-rug centre', () => {
  // a-cut: folding a sheet and cutting half a letter needs an axis; T has a vertical one (own coordinates), N and S have none
  const T = [[P(-1, 1.4), P(1, 1.4)], [P(0, 1.4), P(0, -1.4)]];
  assert.ok(sameSegSet(T.map((s) => s.map((p) => refl(p, P(0, 0), P(0, 1)))), T), 'T mirrors in x = 0');
  const q = Q('a-cut');
  deq(correctText(q), ['Chữ T']);
  assert.equal(bruteAxes('N'), 0); assert.equal(bruteAxes('S'), 0);
  deq(q.options.map((o) => o.text.vi), ['Chữ T', 'Chữ N', 'Chữ S', 'Chữ F']);
  // a-snow: the snowflake is a regular hexagon in symmetry terms
  const s = Q('a-snow');
  deq(s.options.map((o) => o.text.vi), ['6 trục', '3 trục', '12 trục', '1 trục']);
  deq(correctText(s), [bruteAxes('hex') + ' trục']);
  deq(correctText(Q('a-mirror')), ['Đủ một con bướm, như không có gương']);
  deq(correctText(Q('a-rug')), ['Hoa văn có tâm đối xứng']);
  assert.equal(Q('a-rug').options.filter((o) => !o.correct).length, 2);
  // a-rug: turning gives a centre, but parallelogram and N show it does not give an axis
  assert.ok(bruteCentre('para') && bruteAxes('para') === 0 && bruteCentre('N') && bruteAxes('N') === 0);
});

/* ============================================================ the figures */
const figs = [];
(function collect(o, p) {
  if (Array.isArray(o)) o.forEach((x, i) => collect(x, p + '[' + i + ']'));
  else if (o && typeof o === 'object') {
    if (typeof o.svg === 'string') figs.push({ path: p, svg: o.svg, obj: o });
    Object.keys(o).forEach((k) => { if (k !== 'svg') collect(o[k], p + '.' + k); });
  }
})(lesson, 'lesson');
const fig = (needle) => { const f = figs.find((x) => x.path.includes(needle)); assert.ok(f, needle); return f.svg; };
const GREEN = '#15803d', RED = '#dc2626', ORANGE = '#ea580c';
const count = (s, re) => (s.match(re) || []).length;
const dashedLines = (svg, color) => count(svg, new RegExp('<line [^>]*stroke="' + color + '"[^>]*stroke-dasharray="10 7"', 'g'));
const textsOf = (svg) => Array.from(svg.matchAll(/<text[^>]*class="vi"[^>]*>([^<]*)<\/text>/g), (x) => x[1]);

test('figures: every figure is well-formed SVG with alt text in both languages', () => {
  assert.ok(figs.length >= 15, 'figures found: ' + figs.length);
  figs.forEach((f) => {
    assert.match(f.svg, /^<svg [^>]*viewBox="0 0 \d+ \d+"/, f.path);
    assert.ok((f.svg.match(/<svg/g) || []).length === 1 && f.svg.endsWith('</svg>'), f.path);
    assert.doesNotMatch(f.svg, /NaN|undefined|Infinity/, f.path);
    assert.ok(f.obj.alt && f.obj.alt.vi && f.obj.alt.en, f.path + ' alt');
  });
});

test('figure gallery: eight shapes with labels 3, 4, 2, 2, 1, 6, infinitely many, 0, and 22 dashed green axes drawn (3+4+2+2+1+6+4 samples of the circle+0)', () => {
  const svg = figs.find((f) => f.svg.includes('vô số trục')).svg;
  const labels = textsOf(svg).filter((t) => /trục$/.test(t));
  deq(labels, ['3 trục', '4 trục', '2 trục', '2 trục', '1 trục', '6 trục', 'vô số trục', '0 trục']);
  deq(textsOf(svg).filter((t) => /^(Tam|Hình|Lục)/.test(t)), ['Tam giác đều', 'Hình vuông', 'Hình chữ nhật', 'Hình thoi', 'Hình thang cân', 'Lục giác đều', 'Hình tròn', 'Hình bình hành']);
  assert.equal(dashedLines(svg, GREEN), 3 + 4 + 2 + 2 + 1 + 6 + 4 + 0);
  assert.equal(dashedLines(svg, RED), 0);
  const en = Array.from(svg.matchAll(/<text[^>]*class="en"[^>]*>([^<]*)<\/text>/g), (x) => x[1]);
  ['3 axes', '4 axes', '2 axes', '1 axis', '6 axes', 'infinitely many', 'no axis'].forEach((s) => assert.ok(en.includes(s), s));
});

test('figure letters: H "2 axes, a centre", N and S "only a centre", A "1 axis, no centre"; 3 green axis lines in the cards + the key', () => {
  const f = figs.find((x) => x.svg.includes('1 trục, không tâm') && x.svg.includes('2 trục, có tâm'));
  assert.ok(f);
  deq(textsOf(f.svg).filter((t) => /(trục|tâm),?/.test(t) && t.length > 8 && t !== 'trục đối xứng' && t !== 'tâm đối xứng'), ['2 trục, có tâm', 'chỉ có tâm', 'chỉ có tâm', '1 trục, không tâm']);
  assert.equal(dashedLines(f.svg, GREEN), 2 + 1, 'H has 2 axes and A has 1 (the legend line is drawn with a different dash)');
  assert.equal(count(f.svg, new RegExp('<circle [^>]*r="7" fill="' + ORANGE + '"', 'g')), 1 + 3, 'legend + centres of H, N, S (A has none)');
});

test('figure rectangle fold: the diagonal is crossed in red and the folded copy is the reflection of the rectangle (own computation)', () => {
  const svg = figs.find((x) => x.svg.includes('không khít') && x.svg.includes('stroke-dasharray="9 6"') && x.svg.includes('fill="#ea580c"')).svg;
  assert.equal(dashedLines(svg, RED), 1);
  assert.equal(dashedLines(svg, GREEN), 0);
  const copy = svg.match(/<polygon points="([^"]+)" fill="#ea580c"/);
  assert.ok(copy);
  const pts = copy[1].split(' ').map((s) => s.split(',').map(Number));
  // drawn at centre (175, 120), 45 px per unit, y flipped
  const toScreen = (p) => [175 + 45 * p.x, 120 - 45 * p.y];
  const d = lineOf('rect', '3');
  const expected = SH.rect.pts.map((p) => toScreen(refl(p, d.a, d.b)));
  expected.forEach((e) => assert.ok(pts.some((q) => Math.abs(q[0] - e[0]) < 0.11 && Math.abs(q[1] - e[1]) < 0.11), 'folded corner ' + e));
});

test('figure parallelogram turn: the dashed copy equals the parallelogram itself (a half-turn about O)', () => {
  const svg = figs.find((x) => x.svg.includes('stroke="#ea580c" stroke-width="4" stroke-linejoin="round" stroke-dasharray="9 6"') && x.svg.includes('180°')).svg;
  const own = svg.match(/<polygon points="([^"]+)" fill="#bfdbfe"/), copy = svg.match(/<polygon points="([^"]+)" fill="none" fill-opacity="1" stroke="#ea580c"/);
  assert.ok(own && copy);
  const parse = (s) => s.split(' ').map((t) => t.split(',').map(Number)).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  deq(parse(copy[1]), parse(own[1]));
  const pts = parse(own[1]);
  // and the picture's own shape is a parallelogram: opposite sides parallel
  const byAngle = own[1].split(' ').map((t) => t.split(',').map(Number));
  const [A, B, C, D] = byAngle.map((a) => P(a[0], a[1]));
  close(crossP(vec(A, B), vec(D, C)), 0); close(crossP(vec(B, C), vec(A, D)), 0);
  assert.equal(pts.length, 4);
});

test('figure nature: the leaf and butterfly are exact mirror images across their dashed axis', () => {
  const nat = figs.find((f) => f.svg.includes('chiếc lá: 1 trục')).svg;
  assert.match(nat, /<g transform="matrix\(-1 0 0 1 200 0\)">/, 'leaf mirrored in x = 100');
  assert.match(nat, /<line x1="100" y1="16" x2="100" y2="204"/, 'leaf axis at x = 100');
  // x -> 200 - x fixes x = 100 and swaps the sides: the axis of that map is x = 100
  assert.equal(200 - 100, 100);
  const bf = figs.find((x) => x.svg.includes('matrix(-1 0 0 1 400 0)') && x.svg.includes('<line x1="200" y1="18" x2="200" y2="204"'));
  assert.ok(bf, 'butterfly mirrored in x = 200, axis drawn at x = 200');
  // leaf label: 1 axis
  assert.ok(textsOf(nat).includes('chiếc lá: 1 trục'));
  assert.ok(textsOf(nat).includes('bông tuyết: 6 trục'));
});

test('figure snowflake: six arms 60 degrees apart; my reflections and half-turn confirm 6 axes and a centre', () => {
  const nat = figs.find((f) => f.svg.includes('chiếc lá: 1 trục')).svg;
  const rot = Array.from(nat.matchAll(/<g transform="rotate\((\d+)\)">/g), (x) => Number(x[1]));
  deq(rot, [0, 60, 120, 180, 240, 300]);
  const d = nat.match(/<g transform="rotate\(0\)"><path d="([^"]+)"/)[1];
  const arm = [];
  d.split('M').filter(Boolean).forEach((part) => {
    const nums = part.replace(/L/g, ' ').trim().split(/\s+/).map((s) => s.split(',').map(Number));
    for (let i = 0; i + 1 < nums.length; i++) arm.push([P(nums[i][0], nums[i][1]), P(nums[i + 1][0], nums[i + 1][1])]);
  });
  assert.equal(arm.length, 5);
  const turn = (p, deg) => { const a = deg * Math.PI / 180; return P(p.x * Math.cos(a) - p.y * Math.sin(a), p.x * Math.sin(a) + p.y * Math.cos(a)); };
  const eq = (A, B) => A.length === B.length && A.every((s) => B.some((t) => { const n = (p, q) => Math.abs(p.x - q.x) < 1e-6 && Math.abs(p.y - q.y) < 1e-6; return (n(s[0], t[0]) && n(s[1], t[1])) || (n(s[0], t[1]) && n(s[1], t[0])); }));
  // one arm is symmetric about its own axis (the y-axis)
  assert.ok(eq(arm.map((s) => s.map((p) => P(-p.x, p.y))), arm), 'one arm is symmetric left-right');
  let flake = [];
  rot.forEach((deg) => arm.forEach((s) => flake.push(s.map((p) => turn(p, deg)))));
  const axisAt = (deg) => { const a = deg * Math.PI / 180; return [P(0, 0), P(Math.cos(a), Math.sin(a))]; };
  const axes = [];
  for (let deg = 0; deg < 180; deg += 15) { const [a, b] = axisAt(deg); if (eq(flake.map((s) => s.map((p) => refl(p, a, b))), flake)) axes.push(deg); }
  deq(axes, [0, 30, 60, 90, 120, 150], 'six axes, 30 degrees apart');
  assert.ok(eq(flake.map((s) => s.map((p) => half(p, P(0, 0)))), flake), 'it has a centre');
  assert.equal(flake.length, 30);
});

test('figure labels: a snowflake "has a centre", the rectangle diagram says "2 trục", the triangle figure is marked "180°?"', () => {
  const nat = figs.find((f) => f.svg.includes('chiếc lá: 1 trục')).svg;
  assert.ok(textsOf(nat).includes('có tâm'));
  assert.ok(figs.some((f) => textsOf(f.svg).includes('2 trục') && f.svg.includes('<polygon')));
  const tri = figs.find((f) => f.svg.includes('180°?'));
  assert.ok(tri);
  assert.equal(dashedLines(tri.svg, GREEN), 3, 'the triangle shows its 3 axes');
});

test('figure hex and square-rhombus pictures: the hexagon has no axes drawn yet; the square has its 4', () => {
  const hex = figs.find((f) => f.svg.includes('? trục') && !f.svg.includes('4 trục'));
  assert.ok(hex);
  assert.equal(dashedLines(hex.svg, GREEN), 0);
  const sq = figs.find((f) => f.svg.includes('4 trục') && f.svg.includes('? trục'));
  assert.ok(sq);
  assert.equal(dashedLines(sq.svg, GREEN), 4, 'the square shows 4 axes and the rhombus none');
});

/* ============================================================ language */
const everyText = [];
(function walk(o, p) {
  if (Array.isArray(o)) o.forEach((x, i) => walk(x, p + '[' + i + ']'));
  else if (o && typeof o === 'object') {
    if ('vi' in o || 'en' in o) everyText.push({ p, o });
    Object.keys(o).forEach((k) => { if (k !== 'svg') walk(o[k], p + '.' + k); });
  }
})(lesson, 'lesson');

test('language: every string has both Vietnamese and English, non-empty and different', () => {
  assert.ok(everyText.length > 150, 'bilingual strings found: ' + everyText.length);
  everyText.forEach(({ p, o }) => {
    assert.equal(typeof o.vi, 'string', p + '.vi'); assert.equal(typeof o.en, 'string', p + '.en');
    assert.ok(o.vi.trim() && o.en.trim(), p + ' not empty');
    assert.doesNotMatch(o.vi + o.en, /undefined|NaN|\[object/, p);
  });
  assert.ok(lesson.videos.length >= 2 && lesson.videos.length <= 6);
  lesson.videos.forEach((v) => assert.match(v.url, /^https:\/\//));
  allQs().forEach((q) => { assert.ok(q.prompt.vi && q.prompt.en, q.id); assert.ok(q.explain && q.explain.vi && q.explain.en, q.id + ' explain'); });
  steps.review.cards.forEach((c) => assert.ok(c.front.vi && c.front.en && c.back.vi && c.back.en, c.id));
  assert.equal(new Set(steps.review.cards.map((c) => c.id)).size, steps.review.cards.length);
});

test('language: letters are named with capitals ("chữ H", "letter N"), never lowercase', () => {
  everyText.forEach(({ p, o }) => {
    // "chữ" followed by a single letter must be a capital letter (case-sensitively on the letter)
    for (const mt of o.vi.matchAll(/[Cc]hữ ([A-Za-z])(?![\p{L}])/gu)) assert.equal(mt[1], mt[1].toUpperCase(), p + ': ' + o.vi);
    for (const mt of o.en.matchAll(/\b[Ll]etter ([A-Za-z])(?![\p{L}'’])/gu)) assert.equal(mt[1], mt[1].toUpperCase(), p + ': ' + o.en);
    assert.doesNotMatch(o.vi, /\b[Cc]hữ [a-z](?![\p{L}])/u, p);
    assert.doesNotMatch(o.vi, /[Cc]hữ [a-z](?![\p{L}])/u, p);
  });
  figs.forEach((f) => textsOf(f.svg).forEach((t) => assert.doesNotMatch(t, /[Cc]hữ [a-z](?![\p{L}])/u, f.path + ': ' + t)));
  // the letter strings that do exist use the right capital
  const found = new Set();
  everyText.forEach(({ o }) => { for (const mt of o.vi.matchAll(/[Cc]hữ ([A-Z])(?![\p{L}])/gu)) found.add(mt[1]); });
  ['A', 'F', 'H', 'N', 'S', 'T'].forEach((c) => assert.ok(found.has(c), 'letter ' + c + ' is mentioned'));
});

test('language: no decimal points in Vietnamese text and no decimal commas in English (the lesson has no decimals)', () => {
  everyText.forEach(({ p, o }) => { assert.doesNotMatch(o.vi, /\d[.,]\d/, p + ': ' + o.vi); assert.doesNotMatch(o.en, /\d[.,]\d/, p + ': ' + o.en); });
});

test('language: shape names used in questions agree between Vietnamese and English (same shape in both)', () => {
  const pairs = [['hình bình hành', 'parallelogram'], ['hình chữ nhật', 'rectangle'], ['hình thoi', 'rhombus'], ['hình thang cân', 'isosceles trapezoid'], ['tam giác đều', 'equilateral triangle'], ['hình tròn', 'circle'], ['lục giác đều', 'regular hexagon']];
  everyText.forEach(({ p, o }) => {
    pairs.forEach(([vi, en]) => {
      if (o.vi.toLowerCase().includes(vi) && /^(Tam giác đều|Hình bình hành|Hình chữ nhật|Hình tròn|Hình thang cân|Hình vuông)$/.test(o.vi)) assert.ok(o.en.toLowerCase().includes(en) || (vi === 'hình vuông'), p);
    });
  });
});

/* ============================================================ the widget runs in a small fake DOM */
function fakeDocument() {
  class Node {
    constructor(tag) { this.tag = tag; this.attrs = {}; this.children = []; this.parent = null; this.listeners = {}; this.style = {}; this._html = ''; this.hidden = false; this.disabled = false; }
    get firstChild() { return this.children[0] || null; }
    get className() { return this.attrs.class || ''; }
    set className(v) { this.attrs.class = String(v); }
    get classList() { const self = this; return { add(c) { if (!self.className.split(' ').includes(c)) self.className = (self.className + ' ' + c).trim(); }, contains(c) { return self.className.split(' ').includes(c); } }; }
    setAttribute(k, v) { this.attrs[k] = String(v); }
    getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
    removeAttribute(k) { delete this.attrs[k]; }
    appendChild(c) {
      if (c.tag === '#fragment') { c.children.slice().forEach((x) => this.appendChild(x)); c.children = []; return c; }
      if (c.parent) c.parent.removeChild(c);
      c.parent = this; this.children.push(c); return c;
    }
    removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); c.parent = null; return c; }
    insertBefore(c, ref) { if (!ref) return this.appendChild(c); this.appendChild(c); this.children.pop(); this.children.splice(this.children.indexOf(ref), 0, c); return c; }
    addEventListener(type, fn) { (this.listeners[type] = this.listeners[type] || []).push(fn); }
    set textContent(v) { this.children = []; this._html = ''; if (v !== '' && v != null) this.appendChild(new TextNode(String(v))); }
    get textContent() { return this.children.map((c) => c.textContent).join(''); }
    set innerHTML(v) { this.children = []; this._html = String(v); }
    get innerHTML() { return this._html; }
    querySelector() { return null; }
  }
  class TextNode { constructor(t) { this.tag = '#text'; this.value = t; this.parent = null; this.children = []; } get textContent() { return this.value; } }
  const doc = {
    head: new Node('head'), documentElement: new Node('html'), byId: {},
    createElement: (t) => new Node(t), createElementNS: (ns, t) => new Node(t),
    createTextNode: (t) => new TextNode(String(t)), createDocumentFragment: () => new Node('#fragment'),
    getElementById(id) { return this.byId[id] || null; }
  };
  const origAppend = doc.head.appendChild.bind(doc.head);
  doc.head.appendChild = (c) => { if (c.attrs && c.attrs.id) doc.byId[c.attrs.id] = c; else if (c.id) doc.byId[c.id] = c; return origAppend(c); };
  Object.defineProperty(Node.prototype, 'id', { get() { return this.attrs.id; }, set(v) { this.attrs.id = v; }, configurable: true });
  return doc;
}
function walkNodes(node, fn) { fn(node); (node.children || []).forEach((c) => walkNodes(c, fn)); }
function findAll(root, pred) { const out = []; walkNodes(root, (n) => { if (n.tag !== '#text' && pred(n)) out.push(n); }); return out; }
function click(node) {
  if (node.disabled) return;
  const ev = { target: node, type: 'click' };
  for (let n = node; n; n = n.parent) (n.listeners.click || []).forEach((fn) => fn(ev));
}

function mount(props) {
  const env = load({});
  env.ctx.document = fakeDocument();
  env.ctx.matchMedia = () => ({ matches: true });         // reduced motion: a fold or turn finishes at once, no timers needed
  env.ctx.requestAnimationFrame = () => 0;                // the animation loop never runs
  ['js/i18n.js', 'js/svg.js', 'js/components.js', 'lessons/' + ID + '/widgets.js'].forEach((f) => env.run(f));
  const done = [];
  const host = env.ctx.document.createElement('div');
  const inst = env.ctx.KL.ui.mountWidget(WIDGET, host, { lessonId: ID, props: props || {}, done: (id) => done.push(id) });
  assert.ok(inst, 'the widget mounted without throwing');
  deq(env.warnings, [], 'no warnings');
  const role = (r) => findAll(host, (n) => n.attrs['data-role'] === r)[0];
  const api = {
    host, done, role, inst,
    text: (r) => role(r).textContent,
    shapeBtn: (k) => findAll(host, (n) => n.tag === 'button' && n.attrs['data-shape'] === k)[0],
    pick: (k) => { const b = api.shapeBtn(k); assert.ok(b, 'shape button ' + k); click(b); },
    lineBtns: () => findAll(role('lines'), (n) => n.tag === 'button'),
    fold: (id) => { const b = api.lineBtns().find((x) => x.attrs['data-line'] === String(id)); assert.ok(b, 'line button ' + id); click(b); },
    turn: () => click(role('turn')),
    pressed: () => findAll(host, (n) => n.tag === 'button' && n.attrs['data-shape'] && n.attrs['aria-pressed'] === 'true').map((n) => n.attrs['data-shape']),
    ok: (id) => api.lineBtns().find((x) => x.attrs['data-line'] === String(id)).attrs['data-ok']
  };
  return api;
}

test('widget: starts on the rectangle with 12 shape buttons (8 shapes + 4 letters), 4 line buttons, nothing tried and no task done', () => {
  const w = mount();
  deq(findAll(w.role('shapes'), (n) => n.tag === 'button').map((b) => b.attrs['data-shape']), ['tri', 'square', 'rect', 'rhombus', 'para', 'trap', 'hex', 'circle']);
  deq(findAll(w.role('letters'), (n) => n.tag === 'button').map((b) => b.attrs['data-shape']), ['H', 'N', 'S', 'A']);
  deq(w.pressed(), ['rect']);
  assert.equal(w.lineBtns().length, 4);
  deq(w.done, []);
  assert.match(w.text('tried'), /Đã thử 0\/4 đường/);
  assert.match(w.text('tried'), /Tried 0\/4 lines/);
  assert.match(w.text('found'), /Trục tìm được: 0/);
  assert.equal(w.role('center'), undefined, 'the centre readout only appears after a half-turn');
  assert.equal(mount({ shape: 'hex' }).lineBtns().length, 6);
  deq(mount({ shape: 'hex' }).pressed(), ['hex']);
  deq(mount({ shape: 'nope' }).pressed(), ['rect'], 'an unknown shape falls back to the rectangle');
});

test('widget: folding the rectangle over its midlines fits (lines 1, 2) and over its diagonals does not (3, 4); "rectdiag" ticks on the first failure', () => {
  const w = mount();
  w.fold(1);
  assert.equal(w.ok(1), 'yes');
  assert.match(w.text('msg'), /Chồng khít/);
  assert.match(w.text('msg'), /perfect fit/);
  deq(w.done, [], 'a fit does not tick rectdiag');
  w.fold(3);
  assert.equal(w.ok(3), 'no');
  assert.match(w.text('msg'), /không phải trục đối xứng/);
  assert.match(w.text('msg'), /not an axis/);
  deq(w.done, ['rectdiag']);
  w.fold(2); w.fold(4);
  assert.equal(w.ok(2), 'yes'); assert.equal(w.ok(4), 'no');
  assert.match(w.text('tried'), /Đã thử 4\/4 đường/);
  assert.match(w.text('found'), /Trục tìm được: 2/);
  assert.match(w.text('msg'), /Hình chữ nhật.*|hình chữ nhật|không có|Hình này có đúng 2 trục/);
  assert.match(w.text('msg'), /đúng 2 trục đối xứng/);
  assert.match(w.text('msg'), /exactly 2 axes of symmetry/);
});

test('widget: the machine agrees with my own reflection on every line of every shape (button colours)', () => {
  m.ORDER.forEach((k) => {
    const w = mount({ shape: k });
    SH[k].lines.forEach((l) => {
      w.fold(l.id);
      const mine = k === 'circle' ? Math.abs(crossP(vec(l.a, l.b), vec(l.a, P(0, 0)))) < 1e-9 : refAxis(k, l.a, l.b);
      assert.equal(w.ok(l.id), mine ? 'yes' : 'no', k + ' line ' + l.id);
    });
    const n = FIXED[k][0];
    assert.match(w.text('found'), new RegExp('Trục tìm được: ' + (n === Infinity ? 3 : n) + '(?!\\d)'), k);
    assert.match(w.text('msg'), n === Infinity ? /vô số trục/ : n === 0 ? /không có trục đối xứng/ : new RegExp('đúng ' + n + ' trục'), k + ' ' + w.text('msg'));
  });
});

test('widget: "square-4" ticks only after all four axes of the square are found, and not for another shape', () => {
  const w = mount();
  w.pick('square');
  deq(w.pressed(), ['square']);
  w.fold(1); w.fold(2); w.fold(3);
  deq(w.done, []);
  assert.match(w.text('found'), /Trục tìm được: 3/);
  w.fold(4);
  deq(w.done, ['square-4']);
  assert.match(w.text('found'), /Trục tìm được: 4/);
  const h = mount({ shape: 'hex' });
  [1, 2, 3, 4, 5, 6].forEach((i) => h.fold(i));
  deq(h.done, [], 'six axes of the hexagon do not tick the square task');
});

test('widget: "para" ticks on a half-turn of the parallelogram, which fits (centre), and the readout says so', () => {
  const w = mount();
  w.pick('para');
  w.fold(1); w.fold(2); w.fold(3); w.fold(4);
  deq(w.done, [], 'folding alone does not tick para');
  assert.match(w.text('found'), /Trục tìm được: 0/);
  assert.match(w.text('msg'), /không có trục đối xứng/);
  w.turn();
  deq(w.done, ['para']);
  assert.match(w.text('msg'), /O là tâm đối xứng/);
  assert.match(w.text('msg'), /centre of symmetry/);
  assert.match(w.text('center'), /O là tâm đối xứng/);
  assert.match(w.text('center'), /O is a centre of symmetry/);
});

test('widget: "letter-n" ticks on a half-turn of the N; the N has a centre but no axis; the message names the letter with a capital', () => {
  const w = mount();
  w.pick('N');
  assert.match(w.text('msg'), /^Chữ N\./);
  w.fold(1);
  assert.equal(w.ok(1), 'no');
  assert.match(w.text('msg'), /Đường số 1 không phải trục đối xứng/);
  deq(w.done, []);
  w.turn();
  deq(w.done, ['letter-n']);
  assert.match(w.text('center'), /tâm đối xứng/);
  // all tasks together
  const all = mount();
  all.fold(3);
  all.pick('square'); [1, 2, 3, 4].forEach((i) => all.fold(i));
  all.pick('para'); all.turn();
  all.pick('N'); all.turn();
  deq(all.done, ['rectdiag', 'square-4', 'para', 'letter-n']);
});

test('widget: a half-turn on a shape without a centre (equilateral triangle, trapezoid, letter A) says it does not fit and ticks nothing', () => {
  ['tri', 'trap', 'A'].forEach((k) => {
    const w = mount({ shape: k });
    w.turn();
    deq(w.done, [], k);
    assert.match(w.text('msg'), /không chồng khít/, k);
    assert.match(w.text('msg'), /no centre of symmetry/, k);
    assert.match(w.text('center'), /O không phải tâm/, k);
    assert.match(w.text('center'), /O is not a centre/, k);
  });
  ['square', 'rect', 'rhombus', 'hex', 'circle', 'H', 'S'].forEach((k) => {
    const w = mount({ shape: k });
    w.turn();
    assert.match(w.text('center'), /O là tâm đối xứng/, k);
  });
});

test('widget: letters are named with a capital in the machine messages ("chữ H", "the letter H"); progress is kept per shape', () => {
  const w = mount({ shape: 'H' });
  w.fold(1);
  assert.match(w.text('msg'), /trục đối xứng của chữ H\./);
  assert.match(w.text('msg'), /axis of symmetry of the letter H\./);
  w.pick('rect');
  assert.match(w.text('tried'), /Đã thử 0\/4/, 'a different shape starts fresh');
  w.pick('H');
  assert.match(w.text('tried'), /Đã thử 1\/4/, 'and the earlier progress is remembered');
  assert.equal(w.ok(1), 'yes');
});

test('widget: destroying it does not throw, and the live widget exposes the same model object', () => {
  const w = mount();
  assert.doesNotThrow(() => w.inst.destroy());
  const env = load({ lessons: [ID] });
  assert.equal(typeof env.KL.widgets[WIDGET], 'function');
  assert.equal(typeof env.KL.widgets[WIDGET].model.isAxis, 'function');
});

/* Đợt nguồn mở 3 (Illustrative Mathematics 6–8, v3, Grade 8 Unit 1 "Rigid Transformations and Congruence", CC BY 4.0, chỉ lấy ý):
 * hình lưới m6-sy-chain-grid (bước 3), câu m6-sy-whatif-hex (bước 5) và m6-sy-apply-sign (bước 6). */
test('nguồn mở đợt 3: grid half built by counting squares; a hexagon with one red vertex keeps 1 axis; the No entry sign has 2', () => {
  assert.equal(lesson.version, 4);
  const blocks = steps.why.blocks;
  assert.ok(blocks.length <= 14);
  const gi = blocks.findIndex((b) => b.id === 'm6-sy-chain-grid');
  assert.equal(gi, blocks.length - 1); assert.equal(blocks[gi - 1].kind, 'real');
  const g = blocks[gi].svg;
  const poly = (cls) => g.match(new RegExp('class="' + cls + '" points="([^"]*)"'))[1].split(' ').map((p) => p.split(',').map(Number));
  const left = poly('half-given'), right = poly('half-built');
  assert.equal(left.length, right.length);
  left.forEach((p, k) => {
    assert.equal(right[k][0] - 200, 200 - p[0], 'mirror across d (x = 200)');
    assert.equal(right[k][1], p[1]);
    assert.equal((p[0] - 80) % 30, 0, 'vertex on a grid line'); assert.equal((p[1] - 34) % 30, 0);
  });
  assert.equal((200 - 110) / 30, 3, 'the far vertex is 3 squares from d');
  assert.equal(count(g, /class="grid"/g), 9 + 6, '8 × 5 squares need 9 + 6 lines');
  assert.match(g, />3 ô</);

  const ax = (o, deg) => ({ a: { x: 0, y: 0 }, b: { x: Math.cos(deg * Math.PI / 180), y: Math.sin(deg * Math.PI / 180) } });
  const reflectPt = (p, l) => { const d = l.b, t = p.x * d.x + p.y * d.y; return { x: 2 * t * d.x - p.x, y: 2 * t * d.y - p.y }; };
  const w = steps.practice.questions.find((q) => q.id === 'm6-sy-whatif-hex');
  assert.equal(w.kind, 'what-if');
  const pr = steps.practice.questions;
  assert.equal(pr.indexOf(w), pr.findIndex((q) => q.id === 'p-hex') + 1); assert.ok(pr.length <= 8);
  const dots = [...w.figure.svg.matchAll(/<circle class="v-(red|blue)" cx="([\d.]+)" cy="([\d.]+)"/g)].map((d) => ({ red: d[1] === 'red', x: +d[2] - 165, y: 112 - +d[3] }));
  assert.equal(dots.length, 6); assert.equal(dots.filter((d) => d.red).length, 1);
  dots.forEach((d) => assert.ok(Math.abs(Math.hypot(d.x, d.y) - 68) < 0.1, 'every vertex on the circle r = 68'));
  /* the 6 axes of the regular hexagon: every 30°; an axis survives if every dot lands on a dot of the same colour */
  let kept = 0;
  for (let deg = 0; deg < 180; deg += 30) {
    const l = ax(null, deg);
    const ok = dots.every((d) => { const r = reflectPt(d, l); return dots.some((e) => e.red === d.red && Math.hypot(e.x - r.x, e.y - r.y) < 0.2); });
    const shapeOk = dots.every((d) => { const r = reflectPt(d, l); return dots.some((e) => Math.hypot(e.x - r.x, e.y - r.y) < 0.2); });
    assert.ok(shapeOk, 'the hexagon itself has an axis at ' + deg + '°');
    if (ok) kept++;
  }
  assert.equal(kept, 1);
  assert.equal(parseInt(w.options.find((o) => o.correct).text.vi, 10), kept);
  assert.equal(m.axisCount('hex'), 6);
  assert.equal(dashedLines(w.figure.svg, GREEN), 0, 'no axis drawn');

  const a = steps.apply.questions.find((q) => q.id === 'm6-sy-apply-sign');
  assert.equal(a.kind, 'real-world');
  const ap = steps.apply.questions;
  assert.equal(ap.indexOf(a), ap.findIndex((q) => q.id === 'a-rug') + 1); assert.ok(ap.filter((q) => q.type !== 'open').length <= 5);
  assert.equal(a.options.length, 3);
  const bar = a.figure.svg.match(/class="bar" x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"/).slice(1).map(Number);
  assert.equal(bar[0] + bar[2] / 2, 165); assert.equal(bar[1] + bar[3] / 2, 110, 'the bar is centred on the disc');
  assert.ok(bar[2] !== bar[3], 'a rectangle, not a square: 2 axes, not 4');
  assert.equal(m.axisCount('rect'), 2);
  assert.equal(parseInt(a.options.find((o) => o.correct).text.vi, 10), m.axisCount('rect'));
  assert.equal(dashedLines(a.figure.svg, GREEN), 0, 'no axis drawn');
  [g, w.figure.svg, a.figure.svg].forEach((s) => [...s.matchAll(/<text([^>]*)>/g)].forEach((t) => {
    if (/class="en"/.test(t[1])) return;
    assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= 18, t[0]);
  }));
});
