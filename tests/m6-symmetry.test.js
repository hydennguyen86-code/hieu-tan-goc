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
test('the model has the 12 shapes, 10 of them on the buttons (no rhombus, no hexagon), with unique ids and 4 lines each (hexagon 6)', () => {
  deq(plain(m.ORDER), ['tri', 'square', 'rect', 'para', 'trap', 'circle', 'H', 'N', 'S', 'A']);
  deq(Object.keys(SH).sort(), plain(m.ORDER).concat('rhombus', 'hex').sort());
  Object.keys(SH).forEach((k) => {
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

test('check c-square: the correct option is "4 axes" (a square with a red middle pane keeps all four), as my own search finds', () => {
  const q = checks().find((x) => x.id === 'c-square');
  deq(correctText(q), ['4 trục']);
  assert.equal(bruteAxes('square'), 4);
  assert.equal(q.options.find((o) => o.correct).text.en, '4 axes');
  deq(q.options.map((o) => o.text.vi), ['4 trục', '2 trục', 'Không có trục']);
});

test('check c-letter-n: the correct option is "only a centre" (SOS: centre yes, axis none)', () => {
  const q = checks().find((x) => x.id === 'c-letter-n');
  deq(correctText(q), ['Chỉ có tâm đối xứng']);
  assert.equal(bruteAxes('S'), 0);
  assert.equal(bruteCentre('S'), true);
});

test('p-rect: a rectangle made of two squares has 2 axes, so "8", "4", "7" and "none" are all false', () => {
  const q = Q('p-rect');
  deq(q.options.map((o) => o.text.vi), ['Trục của một phần chưa chắc là trục cả hình', 'Hai hình giống nhau nên chỉ tính 4 trục thôi', 'Hai hình chung một cạnh nên còn lại 7 trục', 'Ghép hai hình lại thì không còn trục nào nữa']);
  assert.equal(q.options.filter((o) => o.correct).length, 1);
  const d = lineOf('rect', '4');
  assert.equal(refAxis('rect', d.a, d.b), false);
  assert.equal(bruteAxes('rect'), 2); assert.equal(bruteCentre('rect'), true);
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
  deq(correctText(q), ['Quay nửa vòng là thử tâm, không phải thử trục']);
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
  deq(correctText(q), ['Đỉnh trên chúc xuống, không chồng khít']);
  assert.equal(refCentre('tri', P(0, 0)), false);
  assert.equal(bruteCentre('tri'), false);
  q.options.filter((o) => !o.correct).forEach((o) => assert.match(o.text.vi, /^Chồng khít/));
  assert.equal(bruteAxes('tri'), 3, 'the question says three axes meet at O');
  // the three axes really meet at O
  m.axesOf('tri').forEach((id) => { const l = lineOf('tri', id); close(crossP(vec(l.a, l.b), vec(l.a, P(0, 0))), 0); });
});

/** map the option texts of p-multi and p-sort to model shapes */
const NAME_TO_ID = { 'Hình thoi': 'rhombus', 'Hình lục giác đều': 'hex', 'Hình trái tim cân đối': 'heart', 'Ngôi sao 5 cánh đều': 'star', 'Nửa hình tròn': 'half', 'Hình bình hành': 'para', 'Hình chữ nhật': 'rect', 'Hình tròn': 'circle', 'Tam giác đều': 'tri', 'Hình thang cân': 'trap', 'Hình vuông': 'square', 'Chữ A': 'A', 'Chữ N': 'N' };
const EN_TO_ID = { 'Rhombus': 'rhombus', 'Regular hexagon': 'hex', 'A balanced heart': 'heart', 'Regular 5-pointed star': 'star', 'Half a circle': 'half', 'Parallelogram': 'para', 'Rectangle': 'rect', 'Circle': 'circle', 'Equilateral triangle': 'tri', 'Isosceles trapezoid': 'trap', 'Square': 'square', 'Letter A': 'A', 'Letter N': 'N' };
/** Shapes that are not in the model, as points on their outline: a star, a half disc, a heart (two half discs on a square corner). */
const onCircle = (c, r, a0, a1, n) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return P(c.x + r * Math.cos(a), c.y + r * Math.sin(a)); });
const OUTLINES = {
  star: Array.from({ length: 10 }, (_, i) => { const a = (90 + 36 * i) * Math.PI / 180, r = i % 2 ? 0.4 : 1; return P(r * Math.cos(a), r * Math.sin(a)); }),
  half: onCircle(P(0, 0), 1, 0, 180, 36),
  heart: onCircle(P(0.5, 0.5), Math.SQRT1_2, -45, 135, 36).concat(onCircle(P(-0.5, 0.5), Math.SQRT1_2, 45, 225, 36), [P(0, -1)])
};
const uniq = (pts) => pts.filter((p, i) => pts.findIndex((q) => near(p, q)) === i);
/** Axes through the middle of the points (every axis and centre keeps that middle), direction by direction, 3 degrees apart. */
function outlineAxes(id) { const p = uniq(OUTLINES[id]), c = P(p.reduce((s, q) => s + q.x, 0) / p.length, p.reduce((s, q) => s + q.y, 0) / p.length); let n = 0; for (let d = 0; d < 180; d += 3) if (sameSet(p.map((q) => refl(q, c, P(c.x + Math.cos(d * Math.PI / 180), c.y + Math.sin(d * Math.PI / 180)))), p)) n++; return { n, centre: sameSet(p.map((q) => half(q, c)), p) }; }
const myCentre = (id) => (id === 'circle' ? true : OUTLINES[id] ? outlineAxes(id).centre : bruteCentre(id));
const myAxes = (id) => (id === 'circle' ? Infinity : OUTLINES[id] ? outlineAxes(id).n : bruteAxes(id));
test('outlines: the star has 5 axes, half a disc and the heart 1, none has a centre', () => { deq(['star', 'half', 'heart'].map((k) => [myAxes(k), myCentre(k)]), [[5, false], [1, false], [1, false]]); });

test('p-multi: the correct options are exactly the shapes with a centre (rhombus, rectangle, regular hexagon) by my half-turn', () => {
  const q = Q('p-multi');
  assert.equal(q.type, 'multi');
  assert.equal(q.options.length, 5);
  q.options.forEach((o) => {
    const id = NAME_TO_ID[o.text.vi];
    assert.ok(id, o.text.vi);
    assert.equal(EN_TO_ID[o.text.en], id, 'the English name is the same shape');
    assert.equal(o.correct === true, myCentre(id), o.text.vi);
  });
  deq(q.options.filter((o) => o.correct).map((o) => o.text.vi).sort(), ['Hình thoi', 'Hình chữ nhật', 'Hình lục giác đều'].sort());
  deq(q.options.map((o) => !!o.correct), [true, true, true, false, false]);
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
  deq(by('axis'), ['Chữ A', 'Hình thang cân', 'Hình trái tim cân đối'].sort());
  deq(by('center'), ['Chữ N', 'Hình bình hành'].sort());
  deq(by('both'), ['Hình tròn', 'Hình vuông'].sort());
  deq(by('none'), ['Chữ F']);
  assert.equal(new Set(q.items.map((i) => i.text.vi)).size, 8);
  deq(plain(q.items[0].feedback), { vi: '1 trục dọc. Quay nửa vòng thì mũi nhọn chỉ lên trên: không có tâm.', en: '1 vertical axis. A half-turn makes the point face up: no centre.' });
});

test('apply: a-cut (letter T is the one with an axis), a-snow 3 axes and no centre after 3 cut arms, a-mirror whole butterfly, a-rug centre', () => {
  // a-cut: folding a sheet and cutting half a letter needs an axis; T has a vertical one (own coordinates), N and S have none
  const T = [[P(-1, 1.4), P(1, 1.4)], [P(0, 1.4), P(0, -1.4)]];
  assert.ok(sameSegSet(T.map((s) => s.map((p) => refl(p, P(0, 0), P(0, 1)))), T), 'T mirrors in x = 0');
  const q = Q('a-cut');
  deq(correctText(q), ['Chữ T']);
  assert.equal(bruteAxes('N'), 0); assert.equal(bruteAxes('S'), 0);
  deq(q.options.map((o) => o.text.vi), ['Chữ T', 'Chữ N', 'Chữ S', 'Chữ F']);
  // a-snow: a 6-armed snowflake without every other arm keeps 3 axes and loses its centre
  const s = Q('a-snow');
  assert.equal(s.options.length, 4);
  const intactArms = [90, 210, 330].map((deg) => P(Math.cos(deg * Math.PI / 180), Math.sin(deg * Math.PI / 180)));
  let keptAxes = 0;
  for (let deg = 0; deg < 180; deg += 30) {
    const a = P(0, 0), b = P(Math.cos(deg * Math.PI / 180), Math.sin(deg * Math.PI / 180));
    if (sameSet(intactArms.map((p) => refl(p, a, b)), intactArms)) keptAxes++;
  }
  assert.equal(keptAxes, 3); assert.equal(sameSet(intactArms.map((p) => half(p, P(0, 0))), intactArms), false);
  deq(s.options.map((o) => o.text.vi), ['Có 3 trục, không có tâm', 'Có 3 trục và có tâm', 'Có 6 trục, không có tâm', 'Có 1 trục, không có tâm']);
  assert.equal(parseInt(correctText(s)[0].replace('Có ', ''), 10), keptAxes);
  deq(correctText(Q('a-mirror')), ['Đủ một con bướm như bình thường']);
  deq(plain(Q('a-mirror').options[1].text), { vi: 'Một con bướm lộn ngược đầu xuống', en: 'A butterfly turned upside down' });
  deq(correctText(Q('a-rug')), ['Hoa văn có tâm đối xứng']); assert.equal(Q('a-rug').options[0].text.en, 'The pattern has a centre of symmetry');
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

test('figure gallery: eight shapes, only tri (3) and circle (4 samples) draw green axes so asked shapes stay unspoiled', () => {
  const svg = figs.find((f) => f.svg.includes('vô số trục') && f.svg.includes('Lục giác đều')).svg;
  deq(textsOf(svg).filter((t) => /^(Tam|Hình|Lục)/.test(t)), ['Tam giác đều', 'Hình vuông', 'Hình chữ nhật', 'Hình thoi', 'Hình thang cân', 'Lục giác đều', 'Hình tròn', 'Hình bình hành']);
  assert.equal(dashedLines(svg, GREEN), 3 + 4);
  assert.equal(dashedLines(svg, RED), 0);
  const en = Array.from(svg.matchAll(/<text[^>]*class="en"[^>]*>([^<]*)<\/text>/g), (x) => x[1]);
  ['3 axes', 'try folding', 'infinitely many', 'no axis'].forEach((s) => assert.ok(en.includes(s), s));
  // all eight labels in the order of the shapes, true by my own count where a number is given
  const VI8 = textsOf(svg).filter((t) => /trục$|^thử gấp$/.test(t)), EN8 = en.filter((t) => /axes|axis|folding|many/.test(t));
  deq(VI8, ['3 trục', 'thử gấp', 'thử gấp', 'thử gấp', 'thử gấp', 'thử gấp', 'vô số trục', 'không có trục']);
  deq(EN8, ['3 axes', 'try folding', 'try folding', 'try folding', 'try folding', 'try folding', 'infinitely many', 'no axis']);
  assert.equal(bruteAxes('tri'), 3); assert.equal(bruteAxes('para'), 0); assert.equal(count(svg, /<polygon /g), 7); assert.equal(count(svg, /<circle /g), 1);
});

test('figure letters: H "axis and centre", Z and S "only a centre", M "only an axis"; 3 green axis lines in the cards + the key', () => {
  const f = figs.find((x) => x.svg.includes('có trục và tâm') && x.svg.includes('chỉ có trục'));
  assert.ok(f);
  deq(textsOf(f.svg).filter((t) => /(trục|tâm)/.test(t) && t !== 'trục đối xứng' && t !== 'tâm đối xứng'), ['có trục và tâm', 'chỉ có tâm', 'chỉ có tâm', 'chỉ có trục']);
  assert.equal(dashedLines(f.svg, GREEN), 2 + 1, 'H has 2 axes and M has 1 (the legend line is drawn with a different dash)');
  assert.equal(count(f.svg, new RegExp('<circle [^>]*r="7" fill="' + ORANGE + '"', 'g')), 1 + 3, 'legend + centres of H, Z, S (M has none)');
});

test('figure parallelogram turn: the dashed copy equals the parallelogram itself (a half-turn about O)', () => {
  const svg = figs.find((x) => x.svg.includes('stroke="#ea580c" stroke-width="4" stroke-linejoin="round" stroke-dasharray="9 6"') && x.svg.includes('180°')).svg;
  const own = svg.match(/<polygon points="([^"]+)" fill="#bfdbfe"/), copy = svg.match(/<polygon points="([^"]+)" fill="none" fill-opacity="1" stroke="#ea580c"/);
  assert.ok(own && copy);
  const parse = (s) => s.split(' ').map((t) => t.split(',').map(Number)).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  deq(parse(copy[1]), parse(own[1]));
  const pts = parse(own[1]);
  const byAngle = own[1].split(' ').map((t) => t.split(',').map(Number));
  const [A, B, C, D] = byAngle.map((a) => P(a[0], a[1]));
  close(crossP(vec(A, B), vec(D, C)), 0); close(crossP(vec(B, C), vec(A, D)), 0);
  assert.equal(pts.length, 4);
});

test('figure nature: the leaf and butterfly are exact mirror images across their dashed axis, and the flower has 5 petals 72 degrees apart', () => {
  const nat = figs.find((f) => f.svg.includes('chiếc lá')).svg;
  assert.match(nat, /<g transform="matrix\(-1 0 0 1 200 0\)">/, 'leaf mirrored in x = 100');
  assert.match(nat, /<line x1="100" y1="16" x2="100" y2="204"/, 'leaf axis at x = 100');
  assert.equal(200 - 100, 100);
  const bf = figs.find((x) => x.svg.includes('matrix(-1 0 0 1 400 0)') && x.svg.includes('<line x1="200" y1="18" x2="200" y2="204"'));
  assert.ok(bf, 'butterfly mirrored in x = 200, axis drawn at x = 200');
  assert.ok(textsOf(nat).includes('có trục'));
  assert.ok(textsOf(nat).includes('hoa 5 cánh') && textsOf(nat).includes('5 trục'));
  assert.ok(textsOf(nat).includes('không có tâm'));
  const rot = Array.from(nat.matchAll(/<g transform="rotate\((\d+)\)">/g), (x) => Number(x[1]));
  deq(rot, [0, 72, 144, 216, 288]);
  const tips = rot.map((deg) => P(Math.cos(deg * Math.PI / 180), Math.sin(deg * Math.PI / 180)));
  assert.equal(sameSet(tips.map((p) => half(p, P(0, 0))), tips), false, '5-petal flower has no centre');
});

test('figure labels: the triangle chain diagram says "3 trục" and the triangle predict figure is marked "180°?"', () => {
  assert.ok(figs.some((f) => textsOf(f.svg).includes('3 trục') && f.svg.includes('<polygon')));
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

function mount(props, still) {        // still === false: folds and turns run frame by frame
  const env = load({});
  env.ctx.document = fakeDocument();
  env.ctx.matchMedia = () => ({ matches: still !== false });   // reduced motion: a fold or turn finishes at once, no timers needed
  const queue = []; let clock = 0;
  env.ctx.requestAnimationFrame = (fn) => { queue.push(fn); return queue.length; }; env.ctx.cancelAnimationFrame = () => {};
  ['js/i18n.js', 'js/svg.js', 'js/components.js', 'lessons/' + ID + '/widgets.js'].forEach((f) => env.run(f));
  const done = [];
  const host = env.ctx.document.createElement('div'); host.isConnected = true;
  const inst = env.ctx.KL.ui.mountWidget(WIDGET, host, { lessonId: ID, props: props || {}, done: (id) => done.push(id) });
  assert.ok(inst, 'the widget mounted without throwing');
  deq(env.warnings, [], 'no warnings');
  const role = (r) => findAll(host, (n) => n.attrs['data-role'] === r)[0];
  const api = {
    host, done, role, inst,
    frames: (ms) => { for (let t = 0; t < ms; t += 20) { clock += 20; queue.splice(0).forEach((fn) => fn(clock)); } },
    text: (r) => role(r).textContent,
    shapeBtn: (k) => findAll(host, (n) => n.tag === 'button' && n.attrs['data-shape'] === k)[0],
    pick: (k) => { const b = api.shapeBtn(k); assert.ok(b, 'shape button ' + k); click(b); },
    guessBtn: (v) => findAll(role('guess'), (n) => n.tag === 'button' && n.attrs['data-guess'] === v)[0],
    guess: (v) => { const b = api.guessBtn(v); assert.ok(b, 'guess button ' + v); click(b); },
    lineBtns: () => findAll(role('lines'), (n) => n.tag === 'button'),
    foldRaw: (id) => { const b = api.lineBtns().find((x) => x.attrs['data-line'] === String(id)); assert.ok(b, 'line button ' + id); click(b); },
    fold: (id, pred) => {
      const cur = api.pressed()[0];
      const g = pred !== undefined ? pred : (m.isAxis(cur, id) ? 'yes' : 'no');
      if (g !== null) api.guess(g);
      api.foldRaw(id);
    },
    turnRaw: () => click(role('turn')),
    turn: (pred) => {
      const cur = api.pressed()[0];
      const g = pred !== undefined ? pred : (m.hasCenter(cur) ? 'yes' : 'no');
      if (g !== null) api.guess(g);
      api.turnRaw();
    },
    pressed: () => findAll(host, (n) => n.tag === 'button' && n.attrs['data-shape'] && n.attrs['aria-pressed'] === 'true').map((n) => n.attrs['data-shape']),
    ok: (id) => api.lineBtns().find((x) => x.attrs['data-line'] === String(id)).attrs['data-ok']
  };
  return api;
}

test('widget: starts on the rectangle with 10 shape buttons (6 shapes + 4 letters), 4 line buttons, nothing tried and no task done', () => {
  const w = mount();
  deq(findAll(w.role('shapes'), (n) => n.tag === 'button').map((b) => b.attrs['data-shape']), ['tri', 'square', 'rect', 'para', 'trap', 'circle']);
  deq(findAll(w.role('letters'), (n) => n.tag === 'button').map((b) => b.attrs['data-shape']), ['H', 'N', 'S', 'A']);
  deq(w.pressed(), ['rect']);
  assert.equal(w.lineBtns().length, 4);
  deq(w.done, []);
  assert.match(w.text('tried'), /Đã thử 0\/4 đường/);
  assert.match(w.text('tried'), /Tried 0\/4 lines/);
  assert.match(w.text('found'), /Trục tìm được: 0/);
  assert.equal(w.role('center'), undefined, 'the centre readout only appears after a half-turn');
  deq(mount({ shape: 'para' }).pressed(), ['para']);
  deq(mount({ shape: 'nope' }).pressed(), ['rect'], 'an unknown shape falls back to the rectangle');
});

test('widget: folding the rectangle over its midlines fits (lines 1, 2) and over its diagonals does not (3, 4); "rectdiag" needs one of each', () => {
  const w = mount();
  w.fold(1);
  assert.equal(w.ok(1), 'yes');
  assert.match(w.text('msg'), /Chồng khít/);
  assert.match(w.text('msg'), /perfect fit/);
  deq(w.done, [], 'a middle line alone does not tick rectdiag');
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
  const h = mount({ shape: 'trap' });
  [1, 2, 3, 4].forEach((i) => h.fold(i));
  deq(h.done, [], 'four lines of another shape do not tick the square task');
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
  deq(w.done, [], 'one fold is not enough');
  w.fold(2);
  deq(w.done, ['letter-n']);
  assert.match(w.text('center'), /tâm đối xứng/);
  // all tasks together
  const all = mount();
  all.fold(1); all.fold(3);
  all.pick('square'); [1, 2, 3, 4].forEach((i) => all.fold(i));
  all.pick('para'); all.fold(1); all.fold(2); all.turn();
  all.pick('N'); all.fold(1); all.fold(2); all.turn();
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
  ['square', 'rect', 'para', 'circle', 'H', 'N', 'S'].forEach((k) => {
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
test('widget: prediction gate blocks testing without a guess, rejects wrong guesses, and prevents click-both cheating', () => {
  const w = mount();
  w.foldRaw(3);
  assert.match(w.text('tried'), /Đã thử 0\/4 đường/);
  deq(w.done, []);
  w.guess('yes');
  w.guess('no');
  assert.equal(w.guessBtn('yes').attrs['aria-pressed'], 'true');
  assert.equal(w.guessBtn('no').attrs['aria-pressed'], 'false');
  w.foldRaw(3);
  assert.equal(w.ok(3), 'no');
  deq(w.done, [], 'wrong prediction does not tick rectdiag');
  w.fold(3, 'no');
  deq(w.done, [], 'repeating the same failed line cannot cheat');
  w.pick('rect'); w.fold(4, 'no');
  deq(w.done, [], 'a diagonal alone is not enough');
  w.fold(1, 'yes');
  deq(w.done, ['rectdiag']);
});

test('nguồn mở đợt 3: grid half built by counting squares; a hexagon with one red vertex keeps 1 axis; the No entry sign has 2', () => {
  assert.equal(lesson.version, 5);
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
    assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= 21, t[0]);
  }));
});

/* ============================================================ shared tools: rule 91 measure, length and place of the options */
const H = (function () {
/* ================= Rule 91 on every figure and widget state. Text width = 0.55 x size x characters; VI and shared text >= 21, EN >= 18
 * at width 400; 2 px from all four edges; nested <g translate/scale> measured; no two labels on top of each other in VI, EN or VI+EN mode;
 * no drawn stroke or shape edge through a label; text shared by both languages carries no vi/en class (css hides it otherwise).
 * Lines with class "strike" cross a number out on purpose: they may run over a bare number, never over words. ===== */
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
  assert.match(d, /^(?:[MLHVQCAZmlhvqcaz]|-?[\d.]+|[\s,])+$/, 'path command not measured: ' + d);
  var out = [], at = [0, 0], start = [0, 0], SIZE = { M: 2, L: 2, H: 1, V: 1, Q: 4, C: 6, A: 7 };
  Array.from(d.matchAll(/([MLHVQCAZ])([^MLHVQCAZ]*)/gi)).forEach(function (c) {
    var up = c[1].toUpperCase(), rel = c[1] !== up, all = (c[2].match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number);
    if (up === 'Z') { out.push(segment(at, start)); at = start; return; }
    assert.ok(all.length && all.length % SIZE[up] === 0, 'path numbers: ' + c[0]);
    for (var n = 0; n < all.length; n += SIZE[up]) {
      var v = all.slice(n, n + SIZE[up]), a = at, q = [], k = up === 'M' && n ? 'L' : up;
      if (k === 'H') v = [v[0] + (rel ? a[0] : 0), a[1]];
      else if (k === 'V') v = [a[0], v[0] + (rel ? a[1] : 0)];
      else if (k === 'A') { if (rel) { v[5] += a[0]; v[6] += a[1]; } }
      else if (rel) v = v.map(function (z, i) { return z + a[i % 2]; });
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
      else if (t[1] === 'matrix') m = mul(m, v);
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
      shapes.push({ order: order, strike: attr(tok[3], 'class') === 'strike', kind: tok[2], p: p, l: Math.min.apply(null, xs), r: Math.max.apply(null, xs), t: Math.min.apply(null, ys), b: Math.max.apply(null, ys),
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
    assert.ok(t.fs >= (t.en ? 18 : 21) - 1e-6, name + ': font-size ' + t.fs);
    if (t.vi || t.en) assert.ok(t.bi, name + ': vi/en class outside bi-svg');
    else { var same = t.txt.replace(/(?<![a-zà-ỹ])[ck]?m(?![a-zà-ỹ])/g, '');   // cm, m, km are the same in both languages
      assert.ok(!(VN.test(same) || /\d[,.]\d/.test(same) || /[a-z]{2}/.test(same)), name + ': no vi/en class'); }
    if (t.en) assert.ok(!VN.test(t.txt) && !/\d,\d(?!\d\d(?!\d))/.test(t.txt), name + ': Vietnamese in EN');
    assert.ok(t.l >= 2 && t.r <= W - 2, name + ': canvas overflow [' + t.l.toFixed(1) + ', ' + t.r.toFixed(1) + ']');
    assert.ok(t.t >= 2 && t.b <= H - 2, name + ': vertical overflow [' + t.t.toFixed(1) + ', ' + t.b.toFixed(1) + '] of ' + H);
    var back = Math.max.apply(null, [0].concat(shapes.filter(function (s) { return s.solid && s.l <= t.l && s.r >= t.r && s.t <= t.t && s.b >= t.b; }).map(function (s) { return s.order; })));
    var hit = shapes.find(function (s) { return s.order > back && !(s.strike && /^\d+$/.test(t.txt)) && s.p.some(function (q) { return q[0] > t.l + 1 && q[0] < t.r - 1 && q[1] > t.t + 1 && q[1] < t.b - 1; }); });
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
  bad(svg(text(200, 56, 'AB', '', 20)), /font-size 20/);
  bad(svg(pair(17, 65)), /font-size 17/);
  bad(svg(pair(18, 65, 20)), /font-size 20/);
  checkRule91Svg(svg(text(200, 56, '42') + '<line class="strike" x1="180" y1="60" x2="220" y2="40"/>'), 'strike');
  bad(svg(text(200, 56, 'AB') + '<line class="strike" x1="180" y1="60" x2="220" y2="40"/>'), /over a drawn line/);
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

function readLesson() { return JSON.parse(JSON.stringify(load({ lessons: [ID] }).KL.lessons[ID])); }
function plain(s) { return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1').replace(/(\d),(?=\d{3}(?!\d))/g, '$1').replace(/(\d),(\d)/g, '$1.$2').replace(/\s+/g, ' ').toLowerCase(); }
function numbersIn(s) {   // "1 000" is a thousand in VI, "1,000" in EN; any other comma is the Vietnamese decimal comma
  s = s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1');
  return Array.from(plain(s).matchAll(/(?<![\d.])\d+(?:\.\d+)?/g), function (m) { return Number(m[0]); });
}
function right(q, lang) { return q.options.find(function (o) { return o.correct; }).text[lang]; }
function questions(lesson) {
  var all = lesson.steps.why.blocks.filter(function (b) { return b.question; }).map(function (b) { return b.question; }).concat(lesson.steps.practice.questions, lesson.steps.apply.questions), by = {};
  all.forEach(function (q) { by[q.id] = q; });
  return by;
}
/** Sorted numbers of a text; "9 giờ" and "9:00", "10 giờ 17 phút" and "10:17" are the same time. */
function clocks(s) { return numbersIn(s.replace(/(\d+):00/g, '$1').replace(/(\d+):(\d\d)/g, '$1 h $2')).sort(function (a, b) { return a - b; }); }
function wordCount(s) { return s.split(/\s+/).filter(function (x) { return /[\p{L}\d]/u.test(x); }).length; }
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
    assert.deepEqual(clocks(q.prompt.vi), clocks(q.prompt.en.replace(/\b3 by 3\b/, '')), id + ' same numbers in VI and EN');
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


  return { checkRule91Svg, rule91Negatives, allSvgs, readLesson, checkQuestions, checkBalance };
}());

/* ============================================================ the pictures of the questions, from their DRAWN coordinates */
const segsDrawn = (part) => Array.from(part.matchAll(/<line x1="([\d.-]+)" y1="([\d.-]+)" x2="([\d.-]+)" y2="([\d.-]+)"/g), (x) => [P(+x[1], +x[2]), P(+x[3], +x[4])]);
const polyDrawn = (points) => points.trim().split(/\s+/).map((s) => { const [x, y] = s.split(',').map(Number); return P(x, y); });
const strokesOf = (pts) => pts.slice(1).map((p, i) => [pts[i], p]);
const closeTo = (p, q) => Math.abs(p.x - q.x) < 0.25 && Math.abs(p.y - q.y) < 0.25;   // the pictures are rounded to 0.1 px
const sameDrawn = (A, B) => A.length === B.length && A.every((s) => B.some((t) => (closeTo(s[0], t[0]) && closeTo(s[1], t[1])) || (closeTo(s[0], t[1]) && closeTo(s[1], t[0]))));
const dirAt = (c, deg) => [c, P(c.x + Math.cos(deg * Math.PI / 180), c.y + Math.sin(deg * Math.PI / 180))];
/** Directions (every 7.5 degrees) of the axes through c, and whether c is a centre. */
const axesDrawn = (segs, c) => { const out = []; for (let d = 0; d < 180; d += 7.5) { const [a, b] = dirAt(c, d); if (sameDrawn(segs.map((s) => s.map((p) => refl(p, a, b))), segs)) out.push(d); } return out; };
const centreDrawn = (segs, c) => sameDrawn(segs.map((s) => s.map((p) => half(p, c))), segs);
const checkQ = (id) => checks().find((q) => q.id === id);

test('picture SOS: a half-turn about (200, 76) fits, no fold does; a single S has the same symmetry and the O alone has both', () => {
  const svg = checkQ('c-letter-n').figure.svg, letters = Array.from(svg.matchAll(/<polyline class="chu" points="([^"]+)"/g), (x) => strokesOf(polyDrawn(x[1])));
  deq(letters.map((l) => l.length), [5, 4, 5]);
  const c = P(200, 76), word = letters.flat();
  assert.equal(centreDrawn(word, c), true); deq(axesDrawn(word, c), []);
  // an axis or a centre of the word would have to keep its bounding box, so it passes through (200, 76): nothing else to try
  const xs = word.flat().map((p) => p.x), ys = word.flat().map((p) => p.y);
  assert.equal((Math.min(...xs) + Math.max(...xs)) / 2, 200); assert.equal((Math.min(...ys) + Math.max(...ys)) / 2, 76);
  deq(axesDrawn(letters[1], c), [0, 90]); assert.equal(centreDrawn(letters[1], c), true, 'the O alone has both');
  deq(axesDrawn(letters[0], P(120, 76)), []); assert.equal(centreDrawn(letters[0], P(120, 76)), true, 'one S: only a centre');
  assert.ok(sameDrawn(letters[0].map((s) => s.map((p) => half(p, c))), letters[2]), 'the two S swap places');
  // negative case: with an axis the test would notice (two O instead of the S)
  assert.ok(axesDrawn(letters[1].concat(letters[1].map((s) => s.map((p) => P(p.x + 80, p.y))), letters[1].map((s) => s.map((p) => P(p.x - 80, p.y)))), c).length === 2);
});

test('picture window: 3 x 3 equal panes, the middle one red, exactly 4 axes with the colours; a red corner would leave 1', () => {
  const svg = checkQ('c-square').figure.svg;
  const panes = Array.from(svg.matchAll(/<rect class="pane" x="(\d+)" y="(\d+)" width="(\d+)" height="(\d+)" fill="([^"]+)"/g), (x) => ({ c: P(+x[1] + x[3] / 2, +x[2] + x[4] / 2), w: +x[3], h: +x[4], f: x[5] }));
  assert.equal(panes.length, 9); assert.ok(panes.every((p) => p.w === 52 && p.h === 52));
  const middle = P(200, 96), odd = panes.filter((p) => p.f !== '#dbeafe'); assert.equal(odd.length, 1); assert.ok(near(odd[0].c, middle));
  const count4 = (list) => [0, 15, 30, 45, 60, 75, 90, 105, 120, 135, 150, 165].filter((d) => { const [a, b] = dirAt(middle, d); return list.every((p) => { const r = refl(p.c, a, b); return list.some((o) => o.f === p.f && near(o.c, r)); }); });
  deq(count4(panes), [0, 45, 90, 135]);
  assert.equal(count4(panes.map((p, i) => ({ c: p.c, f: i === 0 ? 'red' : 'blue' }))).length, 1, 'negative case');
  assert.equal(parseInt(correctText(checkQ('c-square'))[0], 10), 4);
});

test('picture two squares: of the 8 axes of the two squares and their common side exactly 2 lines are axes of the whole', () => {
  const svg = Q('p-rect').figure.svg;
  const sq = Array.from(svg.matchAll(/<rect class="sq" x="(\d+)" y="(\d+)" width="(\d+)" height="(\d+)"/g), (x) => x.slice(1).map(Number));
  deq(sq, [[80, 20, 120, 120], [200, 20, 120, 120]]);
  const whole = [P(80, 20), P(320, 20), P(320, 140), P(80, 140)], lines = [];
  sq.forEach(([x, y, w]) => [0, 45, 90, 135].forEach((d) => lines.push(dirAt(P(x + w / 2, y + w / 2), d))));
  lines.push([P(200, 20), P(200, 140)]);
  const fit = lines.map(([a, b]) => sameSet(whole.map((p) => refl(p, a, b)), whole));
  deq(fit, [true, false, false, false, true, false, false, false, true], 'the long middle line (found in both squares) and the common side');
  const outline = whole.map((p, i) => [p, whole[(i + 1) % 4]]);
  deq(axesDrawn(outline, P(200, 80)), [0, 90]);
  assert.ok(correctText(Q('p-rect'))[0] === 'Trục của một phần chưa chắc là trục cả hình' && /chỉ có 2 trục/.test(Q('p-rect').options[0].feedback.vi));
});

test('picture snowflake: six equal arms, every other one cut; the three left have exactly 3 axes and no centre', () => {
  const svg = Q('a-snow').figure.svg, c = P(130, 108);
  const grab = (cls) => Array.from(svg.matchAll(new RegExp('<g class="' + cls + '">(.*?)</g>', 'g')), (x) => segsDrawn(x[1]));
  const left = grab('arm'), gone = grab('gone'); deq([left.length, gone.length], [3, 3]); assert.ok(left.concat(gone).every((a) => a.length === 3));
  deq(axesDrawn(left.flat(), c), [30, 90, 150]); assert.equal(centreDrawn(left.flat(), c), false);
  const old = left.concat(gone).flat(); assert.equal(axesDrawn(old, c).length, 6); assert.equal(centreDrawn(old, c), true, 'the flake before the cut');
  assert.equal(Array.from(svg.matchAll(/<g class="gone">(.*?)<\/g>/g)).every((x) => count(x[1], /stroke-dasharray/g) === 3), true, 'the cut arms are dashed');
  deq(correctText(Q('a-snow')), ['Có 3 trục, không có tâm']);
});

test('picture flower: five petals, 5 axes (own reflections of the petal tips and sides), no centre; the leaf has one axis', () => {
  const nat = figs.find((f) => f.svg.includes('hoa 5 cánh')).svg;
  const d = /<g transform="rotate\(0\)"><path d="([^"]+)"/.exec(nat)[1], nums = (d.match(/-?\d+/g) || []).map(Number), pts = [];
  for (let i = 0; i < nums.length; i += 2) pts.push(P(nums[i], nums[i + 1]));
  assert.ok(sameSet(pts.map((p) => P(-p.x, p.y)), pts), 'one petal is the same on both sides');
  const turn = (p, deg) => { const a = deg * Math.PI / 180; return P(p.x * Math.cos(a) - p.y * Math.sin(a), p.x * Math.sin(a) + p.y * Math.cos(a)); };
  const all = [0, 72, 144, 216, 288].flatMap((g) => pts.map((p) => turn(p, g))), ax = [];
  for (let g = 0; g < 180; g += 6) { const [a, b] = dirAt(P(0, 0), g); if (sameSet(all.map((p) => refl(p, a, b)), all)) ax.push(g); }
  deq(ax, [18, 54, 90, 126, 162]); assert.equal(sameSet(all.map((p) => half(p, P(0, 0))), all), false);
  assert.ok(['5 trục', 'không có tâm', 'có trục'].every((s) => textsOf(nat).includes(s)));
});

test('picture fold-and-cut: the sheet shows only the fold and a question mark, no letter; T is the only letter with an upright axis', () => {
  const f = Q('a-cut').figure; assert.equal(count(f.svg, /stroke="#15803d"/g), 1, 'one fold line');
  assert.ok(f.svg.includes('>?<')); assert.ok(!/[>\s][TNSF][<\s.,]/.test(f.svg + f.alt.vi + f.alt.en));
  assert.equal(count(f.svg, /<path /g), 1, 'only the back sheet, no outline to cut');
  const F = [[P(-1, -1.4), P(-1, 1.4)], [P(-1, 1.4), P(1, 1.4)], [P(-1, 0), P(0.6, 0)]], c = P(0, 0);
  deq(axesDrawn(F, c).filter((g) => g === 90), []); deq(axesDrawn(segsOf('N'), c), []); deq(axesDrawn(segsOf('S'), c), []);
});

test('pictures with a fold that fails: the orange copy is the reflection of the drawn shape', () => {
  const B = steps.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => plain(b.items));
  const pair = (svg) => [polyDrawn(/<polygon points="([^"]+)" fill="#bfdbfe"/.exec(svg)[1]), polyDrawn(/<polygon points="([^"]+)" fill="#ea580c"/.exec(svg)[1]), /<line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)" stroke="#dc2626"/.exec(svg).slice(1).map(Number)];
  const bad = B.filter((it) => /fill="#ea580c" fill-opacity="0.22"/.test(it.svg)); assert.equal(bad.length, 2);
  bad.forEach((it) => {
    const [own, copy, [x1, y1, x2, y2]] = pair(it.svg), img = own.map((p) => refl(p, P(x1, y1), P(x2, y2)));
    assert.ok(img.every((p) => copy.some((q) => closeTo(p, q))), 'the copy is folded over the red line');
    assert.ok(!own.every((p) => copy.some((q) => closeTo(p, q))), 'and does not fit'); assert.equal(dashedLines(it.svg, GREEN), 0);
  });
});

test('the 180 degree arrows are full half-turns', () => {
  const arrows = figs.flatMap((f) => Array.from(f.svg.matchAll(/<path d="M([\d.]+),([\d.]+) A([\d.]+),[\d.]+ 0 0 [01] ([\d.]+),([\d.]+)"/g), (x) => x.slice(1).map(Number)));
  assert.ok(arrows.length >= 4); arrows.forEach(([x1, y1, r, x2, y2]) => assert.ok(Math.abs(Math.hypot(x2 - x1, y2 - y1) - 2 * r) < 0.6, [x1, y1, r, x2, y2].join()));
});

/* ============================================================ Rule 91 */
const escXml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function markup(n) {
  if (n.tag === '#text') return escXml(n.value);
  const a = Object.keys(n.attrs).map((k) => ' ' + k + '="' + escXml(n.attrs[k]) + '"').join(''), inner = n.children.map(markup).join('');
  return '<' + n.tag + a + (inner || n.tag === 'g' || n.tag === 'text' ? '>' + inner + '</' + n.tag + '>' : '/>');
}
const drawn = (w) => { const s = findAll(w.host, (n) => n.tag === 'svg')[0]; return '<svg viewBox="' + s.attrs.viewBox + '">' + s.children.map(markup).join('') + '</svg>'; };

test('Rule 91: the checker itself catches every kind of defect (four edges, size, overlap, strokes, language)', () => H.rule91Negatives());

test('Rule 91: every figure of the lesson, VI and shared text >= 21, EN >= 18 at width 400, nothing cut, crossed or overlapping', () => {
  const all = H.allSvgs(H.readLesson().steps); assert.ok(all.length >= 25, String(all.length));
  all.forEach(([p, svg]) => H.checkRule91Svg(svg, p));
  // negative case on a real figure: the label of the scissors pushed onto the paper
  assert.throws(() => H.checkRule91Svg(Q('a-cut').figure.svg.replace('x="118" y="105"', 'x="170" y="105"'), 'neg'), /over a drawn/);
});

test('Rule 91: the widget at rest, during and after every fold and half-turn of every shape', () => {
  let n = 0;
  m.ORDER.forEach((k) => {
    const w = mount({ shape: k }), look = (what) => { H.checkRule91Svg(drawn(w), k + ' ' + what); n++; };
    look('at rest');
    ['1', '2', '3', '4'].forEach((l) => { w.fold(l); look('fold ' + l); });
    w.turn(); look('turn');
  });
  const slow = mount({ shape: 'rect' }, false); slow.guess('no'); slow.foldRaw(3); slow.frames(500); H.checkRule91Svg(drawn(slow), 'on the way'); deq(slow.done, []);
  assert.equal(n, 60);
});

/* ============================================================ predictions: the first guess of each case */
test('model: every case has one answer, "Fits" changes sides from shape to shape, tasks follow the book', () => {
  assert.equal(m.TESTS.length, 10 * 5); assert.equal(new Set(m.TESTS).size, 50);
  m.TESTS.forEach((key) => { const [k, t] = key.split(':'); assert.equal(m.fits(key), t === 'turn' ? FIXED[k][1] : AXES[k].includes(t), key); });
  deq(m.ORDER.map((k) => m.fitsFirst(k)), [true, false, true, false, true, false, true, false, true, false]);
  const b = m.book(); assert.equal(m.put(b, 'rect:1', 'yes').ok, true); assert.equal(m.put(b, 'rect:1', 'no'), null, 'the first guess stays');
  deq(m.tasks(b), []); m.put(b, 'rect:4', 'no'); deq(m.tasks(b), ['rectdiag']);
});

const MISS = 'Con thử một trường hợp khác rồi hãy quay lại.', AGAIN = 'Con được thử lại trường hợp đã đoán sai.';
const inTask = (w, k, list) => { w.pick(k); list.forEach(([t, g]) => { w.guess(g); if (t === 'turn') w.turnRaw(); else w.foldRaw(t); }); };

test('widget: a missed case is closed until another case is right at the first guess; choosing the shape again does not clear it', () => {
  const w = mount();
  w.fold(3, 'yes'); assert.equal(w.ok(3), 'no');
  const said = w.text('msg'); assert.ok(said.startsWith('Con đoán chồng khít, kết quả là không khít.') && said.includes(MISS) && said.includes('You predicted an exact fit; the result is no fit.') && said.includes('Try another case, then come back.'));
  w.guess('no'); w.foldRaw(3); assert.equal(w.text('msg'), said, 'a replay says the same true thing'); assert.equal(w.guessBtn('no').attrs['aria-pressed'], 'true', 'the waiting prediction is kept for another line');
  w.pick('rect'); assert.equal(w.ok(3), 'no'); w.pick('square'); w.pick('rect'); assert.equal(w.ok(3), 'no'); assert.match(w.text('tried'), /Đã thử 1\/4/);
  w.fold(1, 'no'); assert.equal(w.ok(3), 'no', 'a second miss opens nothing'); deq(w.done, []);
  w.pick('A'); w.fold(1, 'yes'); assert.ok(w.text('msg').includes(AGAIN) && w.text('msg').includes('You can try the missed case again.'));
  w.pick('rect'); assert.equal(w.ok(3), undefined, 'open again, without its colour'); assert.equal(w.ok(1), undefined); assert.match(w.text('tried'), /Đã thử 0\/4/);
  w.foldRaw(3); assert.match(w.text('msg'), /Con đoán trước đã/); assert.equal(w.ok(3), undefined, 'no look without a prediction');
  w.fold(3, 'no'); deq(w.done, []); w.fold(1, 'yes'); deq(w.done, ['rectdiag']);
});

test('widget: the wrong plays of the review finish nothing', () => {
  // "no" on all four lines of the square, look, then "yes"
  const w = mount(); inTask(w, 'square', [1, 2, 3, 4].map((n) => [n, 'no'])); inTask(w, 'square', [1, 2, 3, 4].map((n) => [n, 'yes'])); deq(w.done, []);
  // three lines right, one missed: only that line is asked again, after a right line on another shape
  const v = mount(); inTask(v, 'square', [[1, 'yes'], [2, 'yes'], [3, 'yes'], [4, 'no']]); inTask(v, 'square', [[4, 'yes']]); deq(v.done, []);
  inTask(v, 'H', [[1, 'yes']]); inTask(v, 'square', [[4, 'yes']]); deq(v.done, ['square-4']);
  // parallelogram and N: turning alone, or folding alone, or one fold
  for (const [k, id] of [['para', 'para'], ['N', 'letter-n']]) {
    const a = mount(); inTask(a, k, [['turn', 'yes']]); deq(a.done, []); assert.ok(a.text('msg').includes('Con đoán đúng thêm 2 đường gấp nữa nhé.'));
    inTask(a, k, [[1, 'no']]); deq(a.done, []); assert.ok(a.text('msg').includes('thêm 1 đường gấp')); inTask(a, k, [[2, 'no']]); deq(a.done, [id]);
    const b = mount(); inTask(b, k, [1, 2, 3, 4].map((n) => [n, 'no'])); deq(b.done, []); assert.ok(b.text('msg').includes('Còn phép quay nửa vòng nữa.'));
    // turn missed, one line right, turn again: still one line short
    const c = mount(); inTask(c, k, [['turn', 'no'], [1, 'no'], ['turn', 'yes']]); deq(c.done, []);
    const d = mount(); inTask(d, k, [['turn', 'no'], ['turn', 'yes']]); deq(d.done, []); assert.match(d.text('msg'), /Con đoán không khít, kết quả là chồng khít/);
  }
  // the rectangle: two middle lines, or two diagonals, are not enough
  const e = mount(); inTask(e, 'rect', [[1, 'yes'], [2, 'yes']]); deq(e.done, []); assert.ok(e.text('msg').includes('Còn một đường chéo nữa')); inTask(e, 'rect', [[4, 'no']]); deq(e.done, ['rectdiag']);
  const f = mount(); inTask(f, 'rect', [[3, 'no'], [4, 'no']]); deq(f.done, []); assert.ok(f.text('msg').includes('Còn một đường giữa nữa'));
});

test('widget: always the same answer, always the same button, and every alternation leave tasks open', () => {
  const PLAN = [['rect', [1, 2, 3, 4]], ['square', [1, 2, 3, 4]], ['para', [1, 2, 3, 4, 'turn']], ['N', [1, 2, 3, 4, 'turn']]];
  const run = (choose, rounds) => {
    const w = mount(); let i = 0;
    for (let r = 0; r < rounds; r++) PLAN.forEach(([k, list]) => { w.pick(k); list.forEach((t) => { choose(w, i++); if (t === 'turn') w.turnRaw(); else w.foldRaw(t); }); });
    return w.done;
  };
  const at = (w, n) => click(findAll(w.role('guess'), (x) => x.tag === 'button')[n]);
  deq(run((w) => w.guess('yes'), 3), ['square-4']); deq(run((w) => w.guess('no'), 3), []);
  deq(run((w) => at(w, 0), 3), []); deq(run((w) => at(w, 1), 3), ['square-4']);
  const most = [];
  for (const phase of [0, 1]) { most.push(run((w, i) => w.guess((i + phase) % 2 ? 'yes' : 'no'), 1).length, run((w, i) => at(w, (i + phase) % 2), 1).length); }
  assert.ok(Math.max(...most) <= 2, most.join());
});

test('widget: never stuck - when no open case is left, the missed ones open again', () => {
  const b = m.book(), keys = m.TESTS, wrong = (k) => (m.fits(k) ? 'no' : 'yes'), right = (k) => (m.fits(k) ? 'yes' : 'no');
  keys.forEach((k, i) => { const r = m.put(b, k, wrong(k)); assert.equal(r.ok, false); assert.equal(r.opened, i === 49 ? 50 : 0); });
  deq(plain(b.state), {}); keys.slice(0, 49).forEach((k) => m.put(b, k, right(k)));
  const r = m.put(b, keys[49], wrong(keys[49])); deq(plain(r), { ok: false, opened: 1 }); assert.equal(b.state[keys[49]], undefined);
  assert.equal(m.put(b, keys[49], right(keys[49])).ok, true);
});

test('widget: nothing gives the result away before the prediction; rhombus and hexagon and their number of axes never show', () => {
  m.ORDER.forEach((k) => {
    const w = mount({ shape: k }), svg = drawn(w);
    assert.ok(!/#15803d|#16a34a|#dc2626|#22c55e/.test(svg.replace(/<text.*?<\/text>/g, '')), k); assert.ok(w.lineBtns().every((b) => b.attrs['data-ok'] === undefined)); assert.equal(w.role('turn').attrs['data-ok'], undefined);
    assert.ok(!/trục đối xứng|axis|axes of|tâm đối xứng/.test(w.text('msg')), w.text('msg'));
  });
  ['hex', 'rhombus'].forEach((k) => { assert.equal(mount().shapeBtn(k), undefined); deq(mount({ shape: k }).pressed(), ['rect']); });
  const seen = m.ORDER.map((k) => { const w = mount({ shape: k }); [1, 2, 3, 4].forEach((n) => w.fold(n)); return w.text('msg'); }).join(' ');
  assert.ok(!/đúng 6 trục|exactly 6|thoi|lục giác|rhombus|hexagon/i.test(seen));
});

test('widget: right messages are true and stay true; events, groups, focus and the real h()', () => {
  const w = mount({ shape: 'circle' });
  w.fold(4); const good = w.text('msg'); assert.ok(good.startsWith('Dự đoán của con đúng.') && good.includes('Your prediction is right.') && good.includes('không đi qua tâm'));
  w.foldRaw(4); assert.equal(w.text('msg'), good); deq(w.done, []);
  ['shapes', 'letters', 'guess', 'lines'].forEach((r) => { assert.ok(w.role(r).className.split(' ').includes('wk-seg'), r); assert.equal(w.role(r).attrs.role, 'group'); });
  const all = findAll(w.host, (n) => n.tag === 'button'); assert.equal(all.length, 10 + 2 + 4 + 1);
  all.forEach((b) => { assert.equal(b.attrs.type, 'button'); deq(Object.keys(b.listeners), ['click']); });
  w.pick('N'); w.fold(1); w.turn(); const after = findAll(w.host, (n) => n.tag === 'button'); all.forEach((b, i) => assert.equal(after[i], b, 'same element, so the keyboard focus is kept'));
  assert.match(findAll(w.host, (n) => n.tag === 'svg')[0].attrs['aria-label'], /Chữ N/);
  // negative case: an event name with a capital letter would never fire
  const env = load({}); env.ctx.document = fakeDocument(); ['js/i18n.js', 'js/svg.js', 'js/components.js'].forEach((f) => env.run(f));
  let hits = 0; click(env.ctx.KL.ui.h('button', { onclick: () => hits++ })); assert.equal(hits, 1); click(env.ctx.KL.ui.h('button', { onClick: () => hits++ })); assert.equal(hits, 1);
});

test('widget: the four tasks played by their texts, with a running animation', () => {
  const T = Object.fromEntries(plain(steps.explore.tasks).map((t) => [t.id, t.text]));
  assert.equal(T.rectdiag.vi, 'Chọn hình chữ nhật. Đoán trước rồi gấp thử ít nhất một đường giữa và một đường chéo. Đường nào chồng khít?');
  assert.equal(T.rectdiag.en, 'Pick the rectangle. Predict, then fold along at least one middle line and one diagonal. Which one fits?');
  const w = mount({}, false), go = (t, g) => { w.guess(g); if (t === 'turn') w.turnRaw(); else w.foldRaw(t); w.frames(600); w.frames(700); };
  w.pick('rect'); go(1, 'yes'); go(3, 'no'); deq(w.done, ['rectdiag']);
  w.pick('square'); [1, 2, 3, 4].forEach((n) => go(n, 'yes')); w.pick('para'); go(1, 'no'); go(2, 'no'); go('turn', 'yes'); w.pick('N'); go(3, 'no'); go(4, 'no'); go('turn', 'yes');
  deq(w.done, ['rectdiag', 'square-4', 'para', 'letter-n']);
});

/* ============================================================ questions: nothing gives an answer away */
test('questions: exact new texts and places; right option first everywhere, lengths give nothing away, texts short', () => {
  const L = H.readLesson(); H.checkBalance(L);
  const mcq = allQs().concat(checks()).filter((q) => q.type === 'mcq').map((q) => q.id); assert.equal(mcq.length, 12);
  H.checkQuestions(L, Object.fromEntries(mcq.map((id) => [id, 0])));
  allQs().forEach((q) => assert.ok(q.prompt.vi.split(/\s+/).length <= 42, q.id)); checks().forEach((q) => assert.ok(q.prompt.vi.split(/\s+/).length <= 35, q.id));
  assert.equal(checkQ('c-square').prompt.vi, 'Cửa sổ hình vuông có 9 ô vuông bằng nhau, chỉ ô chính giữa là kính đỏ. Tính cả màu, cửa sổ có bao nhiêu trục đối xứng?');
  assert.equal(checkQ('c-letter-n').prompt.vi, 'Dòng chữ SOS viết như trong hình. Cả dòng chữ có tính đối xứng nào?');
  assert.equal(correctText(Q('p-rect'))[0], 'Trục của một phần chưa chắc là trục cả hình');
});

test('questions: wrong feedback, common errors, hints, pictures and alts do not print the answer', () => {
  const wrong = (q) => (q.options || []).filter((o) => !o.correct).map((o) => o.feedback).concat((q.commonErrors || []).map((e) => e.feedback), q.wrongFeedback || [], q.figure ? [q.figure.alt] : [], q.figure ? textsOf(q.figure.svg).map((t) => ({ vi: t, en: '' })) : []);
  const NEVER = { 'c-square': /4|bốn|four/, 'c-letter-n': /chỉ có tâm|only a centre|không có trục/, 'p-rect': /chưa chắc|2 trục|may not/, 'p-rhombus': /trục là hai đường chéo|axes are the diagonals|2 trục/, 'p-hex': /\b6\b|sáu trục|3 đường|3 more/, 'm6-sy-whatif-hex': /1 trục|one axis|5 trục|vẫn chồng khít|still fits/,
    'p-turn-n': /thử tâm|tests a centre|có tâm|has a centre/, 'p-tri': /chúc xuống|points? down|không có tâm|no centre/, 'a-snow': /3 trục|không còn tâm|số trục đúng|3 axes|axes is right/i, 'a-mirror': /đủ|whole|lấp|fills/, 'a-rug': /có tâm đối xứng|has a centre/, 'm6-sy-apply-sign': /2 trục|2 axes/ };
  Object.keys(NEVER).forEach((id) => { const q = allQs().concat(checks()).find((x) => x.id === id), list = plain(wrong(q)); assert.ok(list.length >= 2, id); list.forEach((t) => { assert.doesNotMatch(t.vi, NEVER[id], id); assert.doesNotMatch(t.en, NEVER[id], id); }); });
  assert.match('Còn 3 đường nữa', NEVER['p-hex']); assert.match('3 trục', NEVER['a-snow']);
});

test('questions: p-tri, p-multi, p-rhombus and p-hex are not answered by what stands before them', () => {
  const order = allQs().map((q) => q.id), text = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? textsOf(v).join(' ') : v));
  const before = (id) => text([steps.hook, steps.explore, steps.why, steps.summary].concat(allQs().slice(0, order.indexOf(id))));
  assert.ok(!/đỉnh (trên )?chúc xuống|vertex down/i.test(before('p-tri')));
  assert.ok(!/hình thoi[^"]{0,40}(2 trục|đường chéo)|2 trục, là hai đường chéo/i.test(before('p-rhombus')));
  assert.ok(!/6 trục|6 axes|sáu trục/i.test(before('p-hex')));
  Q('p-multi').options.filter((o) => o.text.vi !== 'Hình chữ nhật').forEach((o) => assert.ok(!new RegExp(o.text.vi + '[^"]{0,60}(tâm|quay)', 'i').test(before('p-multi')), o.text.vi));
  assert.ok(!allQs().find((q) => q.id === 'p-sort').items.some((i) => /tam giác/i.test(i.text.vi)));
});

test('texts: chain lines, key points and callouts keep the limits', () => {
  const n = (s) => s.split(/\s+/).filter((x) => /[\p{L}\d]/u.test(x)).length;
  steps.why.blocks.forEach((b) => { if (b.type === 'text') assert.ok(n(b.text.vi) <= 40); if (b.type === 'callout') assert.ok(n(b.text.vi) <= 45); (b.items || []).forEach((i) => assert.ok(n(i.text.vi) <= 24, i.text.vi)); });
  steps.summary.keyPoints.forEach((k) => assert.ok(n(k.text.vi) <= 14, k.text.vi));
  assert.ok(steps.explore.intro.vi.includes('Mỗi phép thử chỉ tính lần đoán đầu.'));
});
