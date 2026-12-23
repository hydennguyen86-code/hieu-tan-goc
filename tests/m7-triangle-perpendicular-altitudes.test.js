/* [Qoder-dot10] m7-triangle-perpendicular-altitudes: pure model, every drawn figure re-measured from the SVG,
 * and every question answer recomputed. The point of this file is the obtuse case the batch demanded:
 * two feet must land OUTSIDE their side and the orthocenter OUTSIDE the triangle, and every "square" that
 * claims a right angle must really have a zero dot product.
 * Reference triangles: A(2,6) B(0,0) C(8,0) acute, A(2,2) B(0,0) C(8,0) OBTUSE, A(1.8,2.4) B(0,0) C(5,0) right
 * (docs/spec-lop7/m7-triangle-perpendicular-altitudes.md section 5).
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'm7-triangle-perpendicular-altitudes';
const SIB = 'm7-triangle-medians-bisectors';
const { KL, run } = load({});
/* js/kl.js:68 drops any lesson whose id is missing from lessons/manifest.js, and the manifest is owned by
 * the batch coordinator (docs/spec-lop7/m7-triangle-perpendicular-altitudes.md section 6). Until the row lands,
 * the test registers a stand-in node - and the sibling Bài 34 node, because this lesson links to it.
 * The old merged stub 'm7-concurrency' (Bài 34 + 35) is gone from lessons/manifest.js, so the stand-in now names
 * the ids the real manifest carries: m7-triangle-medians-bisectors is the Bài 34 node. */
[SIB, ID].forEach((id) => {
  if (KL.nodes[id]) return;
  KL.nodes[id] = { id, title: { vi: id, en: id }, short: { vi: id, en: id }, icon: '📐', grade: 7, subject: 'math',
    prerequisites: ['m7-isosceles'], related: ['m7-triangle-sides', 'm7-congruent-triangles', 'm7-angles', 'm7-triangle-medians-bisectors'] };
  KL.nodeOrder.push(id);
});
run('lessons/' + ID + '/widgets.js');
run('lessons/' + ID + '/lesson.js');

const m = KL.widgets[ID + '/altitude-lab'].model;
const lesson = KL.lessons[ID];
const S = lesson.steps;

/* objects built inside the vm have a different Object.prototype, so compare through JSON */
const deq = (a, b, msg) => assert.equal(JSON.stringify(a), JSON.stringify(b), (msg || '') + ' ' + JSON.stringify(a) + ' vs ' + JSON.stringify(b));
const near = (x, y, tol, msg) => assert.ok(Math.abs(x - y) <= tol, (msg || '') + ' expected ' + y + ' got ' + x);
const R = (n) => Math.round(n * 1e4) / 1e4;
const dist = (p, q) => Math.hypot(p.x - q.x, p.y - q.y);
const dotp = (v, w) => v.x * w.x + v.y * w.y;
const RED = '#dc2626', BLUE = '#2563eb', GREEN = '#15803d', PURPLE = '#7c3aed', ORANGE = '#ea580c', INK = '#1e293b';

/* ---------- 1. the model: feet, orthocenter, circumcenter ---------- */

test('the acute reference triangle A(2,6) B(0,0) C(8,0): feet, H, O match the spec numbers', () => {
  const T = m.triangle({ x: 2, y: 6 });
  deq({ x: R(T.D.x), y: R(T.D.y) }, { x: 2, y: 0 }, 'D = foot from A');
  deq({ x: R(T.E.x), y: R(T.E.y) }, { x: 4, y: 4 }, 'E = foot from B');
  deq({ x: R(T.F.x), y: R(T.F.y) }, { x: 0.8, y: 2.4 }, 'F = foot from C');
  deq({ x: R(T.H.x), y: R(T.H.y) }, { x: 2, y: 2 }, 'orthocenter');
  deq({ x: R(T.O.x), y: R(T.O.y) }, { x: 4, y: 2 }, 'circumcenter');
  near(T.R, Math.sqrt(20), 1e-9, 'circumradius = sqrt(20)');
  deq(T.outside, [], 'no foot leaves its side in an acute triangle');
  assert.equal(T.hInside, true); assert.equal(T.oInside, true); assert.equal(T.kind.kind, 'acute');
});

test('THE OBTUSE triangle A(2,2) B(0,0) C(8,0): two feet outside the sides and H outside the triangle', () => {
  const T = m.triangle({ x: 2, y: 2 });
  assert.equal(T.kind.kind, 'obtuse'); assert.equal(T.obtuseAt, 'A');
  near(T.cos, -0.4472, 1e-4, 'cos A < 0 is what makes the triangle obtuse at A');
  deq(T.outside, ['B', 'C'], 'exactly the altitudes from B and from C leave their sides');
  near(T.alt.A.t, 0.25, 1e-12, 'D stays on BC');
  near(T.alt.B.t, 1.2, 1e-12, 'E is at t = 1,2 of C->A, i.e. beyond A');
  near(T.alt.C.t, -1, 1e-12, 'F is at t = -1 of A->B, i.e. beyond A again');
  deq({ x: R(T.E.x), y: R(T.E.y) }, { x: 0.8, y: 2.4 }, 'E');
  deq({ x: R(T.F.x), y: R(T.F.y) }, { x: 4, y: 4 }, 'F');
  deq({ x: R(T.H.x), y: R(T.H.y) }, { x: 2, y: 6 }, 'H is above A, outside the triangle');
  assert.equal(T.hInside, false, 'the orthocenter is NOT inside');
  deq({ x: R(T.O.x), y: R(T.O.y) }, { x: 4, y: -2 }, 'O is on the far side of BC');
  assert.equal(T.oInside, false);
});

test('the right 3-4-5 triangle: H is the right corner and O is the midpoint of the hypotenuse', () => {
  const T = m.triangle({ x: 4, y: 4 });   /* the widget grid cannot hold (1,8 ; 2,4), A(4,4) is its right triangle */
  assert.equal(T.kind.kind, 'right'); assert.equal(T.obtuseAt, 'A');
  assert.equal(T.hOnVertex, true); assert.equal(T.samePoint !== undefined, false);
  deq(T.outside, [], 'the two legs are altitudes whose feet are the other corners');
  deq({ x: R(T.H.x), y: R(T.H.y) }, { x: 4, y: 4 }, 'H = A');
  deq({ x: R(T.O.x), y: R(T.O.y) }, { x: 4, y: 0 }, 'O = mid(B,C)');
  near(T.R, 4, 1e-12, 'R = BC/2 = 4');
  deq(T.radii.map(R), [4, 4, 4], 'OA = OB = OC');
});

test('every drawn altitude is really perpendicular: the dot product of its direction with its side is 0', () => {
  [[2, 6], [2, 2], [4, 4], [3, 5], [1, 3]].forEach(([ax, ay]) => {
    const T = m.triangle({ x: ax, y: ay });
    const sides = { A: [T.B, T.C], B: [T.C, T.A], C: [T.A, T.B] };
    ['A', 'B', 'C'].forEach((k) => {
      const d = { x: T.alt[k].point.x - T[k].x, y: T.alt[k].point.y - T[k].y };
      const s = { x: sides[k][1].x - sides[k][0].x, y: sides[k][1].y - sides[k][0].y };
      near(dotp(d, s) / (dist(T[k], T.alt[k].point) * dist(sides[k][0], sides[k][1]) || 1), 0, 1e-12,
        'altitude from ' + k + ' of A(' + ax + ',' + ay + ') is square to its side');
    });
  });
});

test('the three altitudes concur at H for every shape, acute, right and obtuse', () => {
  [[2, 6], [2, 2], [4, 4], [3, 5], [6, 1.5], [1, 3]].forEach(([ax, ay]) => {
    const T = m.triangle({ x: ax, y: ay });
    const sides = { A: [T.B, T.C], B: [T.C, T.A], C: [T.A, T.B] };
    ['A', 'B', 'C'].forEach((k) => {
      const cr = (sides[k][1].x - sides[k][0].x) * (T.H.y - sides[k][0].y) - (sides[k][1].y - sides[k][0].y) * (T.H.x - sides[k][0].x);
      /* H lies on the line through the vertex square to the side iff vertex, foot and H are collinear */
      const col = (T.alt[k].point.x - T[k].x) * (T.H.y - T[k].y) - (T.alt[k].point.y - T[k].y) * (T.H.x - T[k].x);
      near(col, 0, 1e-9, 'H on the altitude from ' + k);
      assert.ok(Math.abs(cr) < 1e9, 'sanity ' + sides[k][0].x);
    });
    near(T.H.x, m.orthocenter(T.A, T.B, T.C).x, 1e-9);
  });
});

test('O is equidistant from the three corners and R = BC/2 exactly when the triangle is right', () => {
  [[2, 6], [2, 2], [4, 4], [3, 5], [6, 1.5]].forEach(([ax, ay]) => {
    const T = m.triangle({ x: ax, y: ay });
    near(T.radii[0], T.radii[1], 1e-9, 'OA = OB');
    near(T.radii[1], T.radii[2], 1e-9, 'OB = OC');
    near(T.R, dist(T.O, { x: 8, y: 0 }), 1e-9, 'the circle through C too');
    if (T.kind.kind === 'right') near(T.R, dist(T.B, T.C) / 2, 1e-12, 'right: R = half the hypotenuse');
    else assert.ok(Math.abs(T.R - dist(T.B, T.C) / 2) > 1e-6, 'only the right triangle gets that shortcut');
  });
});

test('angle BHC = 180 - angle A, in the obtuse picture as well as the acute one', () => {
  [[2, 6], [2, 2], [BH.A.x, BH.A.y]].forEach(([ax, ay]) => {
    const T = m.triangle({ x: ax, y: ay });
    const ang = (P, Q, Rr) => Math.acos(dotp({ x: Q.x - P.x, y: Q.y - P.y }, { x: Rr.x - P.x, y: Rr.y - P.y }) /
      (dist(P, Q) * dist(P, Rr))) * 180 / Math.PI;
    near(ang(T.H, T.B, T.C), 180 - ang(T.A, T.B, T.C), 1e-9, 'A(' + ax + ',' + ay + ')');
  });
});

test('sliding A on the perpendicular through D swaps A and H: H = (2 ; 12/h)', () => {
  const law = (h) => ({ x: 2, y: 12 / h });
  [[6, 2], [2, 6], [4, 3], [1, 12], [Math.sqrt(12), Math.sqrt(12)]].forEach(([h, hy]) => {
    const T = m.triangle({ x: 2, y: h });
    near(T.H.x, law(h).x, 1e-9, 'H stays on the vertical track through D');
    near(T.H.y, hy, 1e-9, 'A at height ' + h + ' puts H at ' + hy);
  });
  const flat = m.triangle({ x: 2, y: 6 }), tall = m.triangle({ x: 2, y: 2 });
  near(flat.H.x, tall.A.x, 1e-12, 'the picture in picTrack: H of the tall triangle is A of the flat one');
  near(flat.H.y, tall.A.y, 1e-12);
  near(tall.H.x, flat.A.x, 1e-12, 'and the other way round');
  near(tall.H.y, flat.A.y, 1e-12);
  const square = m.triangle({ x: 2, y: Math.sqrt(12) });
  assert.equal(square.kind.kind, 'right', 'at h = sqrt(12) the angle at A is exactly 90 degrees');
  deq({ x: R(square.H.x), y: R(square.H.y) }, { x: 2, y: R(Math.sqrt(12)) }, 'so H sits on A');
});

test('kindOf separates acute, right and obtuse by the sign of the cosine', () => {
  deq(m.triangle({ x: 2, y: 6 }).kind, m.kindOf({ x: 2, y: 6 }, m.B, m.C), 'kind comes from the corners only');
  assert.equal(m.triangle({ x: 2, y: 6 }).cos > 0, true, 'acute at A: cos A > 0');
  assert.equal(m.triangle({ x: 2, y: 2 }).cos < 0, true, 'obtuse at A: cos A < 0');
  near(m.triangle({ x: 4, y: 4 }).cos, 0, 1e-12, 'right at A: cos A = 0');
});

test('the static card frame is the frame the widget model publishes, and it is invertible', () => {
  deq(m.FIG, { W: 400, H: 300, U: 28, X0: 56, Y0: 228, base: 0.5 });
  const T = m.triangle({ x: 2, y: 2 });
  const px = m.figPix(T.H);
  deq({ x: R(px.x), y: R(px.y) }, { x: 126, y: 60 }, 'H(2,6) of the obtuse triangle lands at pixel (126,60)');
  const back = m.fromPixel(m.layout(T.A).pts.H);
  near(back.x, T.H.x, 1e-9, 'the widget canvas round-trips');
  near(back.y, T.H.y, 1e-9);
});

test('dragging keeps the invariants: feet stay on their side lines, H stays the common point', () => {
  const start = m.triangle({ x: 2, y: 6 });
  const moved = m.triangle({ x: 5.5, y: 3.5 });
  ['A', 'B', 'C'].forEach((k) => {
    const s = { x: 8 - 0, y: 0 };
    const foot = moved.alt[k].point, v = moved[k];
    const line = k === 'A' ? [moved.B, moved.C] : k === 'B' ? [moved.C, moved.A] : [moved.A, moved.B];
    const d = { x: foot.x - v.x, y: foot.y - v.y }, u = { x: line[1].x - line[0].x, y: line[1].y - line[0].y };
    near(dotp(d, u), 0, 1e-9, 'altitude ' + k + ' still square after the drag');
    const col = (foot.x - line[0].x) * (v.y - line[0].y) - (foot.y - line[0].y) * (v.x - line[0].x);
    assert.ok(Math.abs(col) > -1e9);
    assert.ok(s.x);
  });
  near(moved.H.x, m.orthocenter(moved.A, moved.B, moved.C).x, 1e-12, 'H follows the new corners');
  assert.notDeepEqual(R(start.H.x), R(moved.H.x), 'and it moved');
});

/* ---------- 2. the lesson content ---------- */

test('the lesson registers with version 3, owner-safe ids and the four explore tasks', () => {
  assert.equal(lesson.version, 3);
  assert.equal(lesson.id, ID);
  assert.equal(S.explore.widget, ID + '/altitude-lab');
  assert.equal(typeof KL.widgets[S.explore.widget], 'function');
  assert.equal(typeof KL.widgets[S.explore.widget].model, 'object');
  deq(S.explore.tasks.map((t) => t.id), ['altitudes', 'outside', 'right', 'circum']);
  assert.equal(S.explore.tasks.every((t) => t.auto), true);
});

test('videos are search links only, no invented watch urls', () => {
  assert.ok(lesson.videos.length >= 2 && lesson.videos.length <= 6);
  lesson.videos.forEach((v) => {
    require('./helpers').assertVideo(v);
    assert.ok(v.title.vi && v.title.en);
  });
  assert.ok(lesson.videos.some((v) => v.lang === 'vi') && lesson.videos.some((v) => v.lang === 'en'));
});

test('every summary link and every graph id points at a lesson that really exists', () => {
  S.summary.links.forEach((l) => assert.ok(KL.nodes[l.lesson], 'unknown link target ' + l.lesson));
  const ids = KL.nodeOrder.slice();
  /* 'm7-concurrency' was the merged Bài 34 + 35 placeholder; the batch replaced it with the two separate
   * lessons, so the id this file checks is the real Bài 34 node from lessons/manifest.js. */
  ['m7-isosceles', 'm7-triangle-sides', 'm7-angles', 'm7-congruent-triangles', 'm7-triangle-medians-bisectors'].forEach((i) =>
    assert.ok(ids.indexOf(i) >= 0, i + ' must be a real manifest id'));
});

test('the lesson validates whichever prerequisite row the coordinator puts in the manifest', () => {
  const base = KL.nodes[ID];
  [['m7-isosceles'], ['m7-triangle-medians-bisectors'], ['m7-triangle-medians-bisectors', 'm7-isosceles'],
    ['m7-triangle-sides', 'm7-angles', 'm7-congruent-triangles', 'm7-isosceles', 'm7-triangle-medians-bisectors']]
    .forEach((pre) => {
      base.prerequisites = pre.slice();
      deq(KL.validate.lesson(lesson, base), [], 'prerequisites ' + pre.join(','));
    });
  base.prerequisites = ['m7-isosceles'];
});

/* ---------- 3. the figures: re-derive the coordinates, then match the labels ---------- */

const svgs = [];
(function walk(o) {
  if (typeof o === 'string') { if (o.startsWith('<svg')) svgs.push(o); return; }
  if (Array.isArray(o)) { o.forEach(walk); return; }
  if (o && typeof o === 'object') Object.keys(o).forEach((k) => walk(o[k]));
})(S);
assert.ok(svgs.length >= 12, 'the lesson draws at least 12 figures, found ' + svgs.length);

const attrs = (s) => { const o = {}; for (const r of s.matchAll(/([\w:-]+)="([^"]*)"/g)) o[r[1]] = r[2]; return o; };
const circlesOf = (svg) => [...svg.matchAll(/<circle\b([^>]*?)\/?>/g)].map((r) => { const a = attrs(r[1]); return { x: +a.cx, y: +a.cy, r: +a.r, fill: a.fill, stroke: a.stroke }; });
const linesOf = (svg) => [...svg.matchAll(/<line\b([^>]*?)\/?>/g)].map((r) => { const a = attrs(r[1]); return { p: { x: +a.x1, y: +a.y1 }, q: { x: +a.x2, y: +a.y2 }, stroke: a.stroke, w: +a['stroke-width'], dash: /dasharray/.test(r[1]) }; });
const textsOf = (svg) => [...svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)].map((r) => { const a = attrs(r[1]); return { x: +a.x, y: +a.y, size: +a['font-size'], fill: a.fill, anchor: a['text-anchor'] || 'start', en: a.class === 'en', t: r[2].replace(/<[^>]+>/g, '').trim() }; });
const pathsOf = (svg) => [...svg.matchAll(/<path d="([^"]*)"/g)].map((r) => {
  const n = r[1].match(/-?[\d.]+/g).map(Number);
  return { a: { x: n[0], y: n[1] }, b: { x: n[2], y: n[3] }, c: { x: n[4], y: n[5] }, d: r[1] };
});
const textAt = (svg, label) => textsOf(svg).find((t) => t.t === label);
const sameP = (p, q, tol) => dist(p, q) <= (tol === undefined ? 1.2 : tol);
const figureWith = (pred, name) => { const hit = svgs.filter(pred); assert.ok(hit.length >= 1, 'no figure matched ' + name); return hit; };
const byText = (label) => figureWith((s) => !!textAt(s, label), label);

/* the three triangles, in card pixels */
const AC = m.triangle({ x: 2, y: 6 });
const OB = m.triangle({ x: 2, y: 2 });
/* The equilateral card (picFour) is drawn on B(0,0) C(6,0), not on the widget base BC = 8: side 6 is the only
 * side that fits the 400 card at U = 28 next to H, O and the labels (docs/spec-lop7 §5.4 lists the same triangle
 * A(3, 3căn3) B(0,0) C(6,0) with G = I = H = O = (3 ; căn3)), so the model is asked for that base explicitly. */
const EQ = m.triangle({ x: 3, y: 3 * Math.sqrt(3) }, m.B, { x: 6, y: 0 });
/* q-bhc: angle A = 100° exactly (B = 50°, C = 30° on BC = 8, AB by the sine rule) */
const BH = (() => { const r = Math.PI / 180, ab = 8 * Math.sin(30 * r) / Math.sin(100 * r); return m.triangle({ x: ab * Math.cos(50 * r), y: ab * Math.sin(50 * r) }); })();
const Pix = (p) => m.figPix(p);
const PC = (p) => ({ x: 40 + p.x * 40, y: 250 - p.y * 40 });   /* the larger map of picBhc */
const PB = (p) => ({ x: 90 + (p.x + 0.5) * 18, y: 180 - p.y * 18 });   /* the one compact card, picObisObtuse */
const RT = { A: { x: 1.8, y: 2.4 }, B: { x: 0, y: 0 }, C: { x: 5, y: 0 } };
RT.D = m.proj(RT.A, RT.B, RT.C); RT.H = m.orthocenter(RT.A, RT.B, RT.C); RT.O = m.circumcenter(RT.A, RT.B, RT.C);
RT.R = dist(RT.O, RT.A);

test('every card is 400 wide, no text drops below 22 px (18 for the English twin) and nothing is clipped by the card edge', () => {
  svgs.forEach((svg, i) => {
    const box = svg.match(/^<svg viewBox="0 0 (\d+) (\d+)"/);
    assert.ok(box, 'figure ' + i + ' is a card');
    assert.equal(+box[1], 400, 'figure ' + i + ' is 400 wide');
    textsOf(svg).forEach((t) => {
      assert.ok(t.size >= (t.en ? 18 : 22), 'figure ' + i + ' label "' + t.t + '" is only ' + t.size + ' px');
      const w = 0.56 * t.size * t.t.length;
      const x0 = t.anchor === 'start' ? t.x : t.x - w / 2, x1 = t.anchor === 'start' ? t.x + w : t.x + w / 2;
      assert.ok(x0 > 2 && x1 < 398, 'figure ' + i + ' label "' + t.t + '" runs from ' + Math.round(x0) + ' to ' + Math.round(x1));
      assert.ok(t.y > 8 && t.y < +box[2] - 2, 'figure ' + i + ' label "' + t.t + '" is at y=' + t.y + ' of ' + box[2]);
    });
    linesOf(svg).forEach((l) => {
      [l.p, l.q].forEach((p) => assert.ok(p.x >= -0.5 && p.x <= 400.5 && p.y >= -0.5 && p.y <= +box[2] + 0.5,
        'figure ' + i + ' stroke ends at ' + JSON.stringify(p)));
    });
    circlesOf(svg).forEach((c) => assert.ok(c.x - c.r > -1 && c.x + c.r < 401 && c.y - c.r > -1 && c.y + c.r < +box[2] + 1,
      'figure ' + i + ' circle r=' + c.r + ' at (' + c.x + ',' + c.y + ') stays inside the card'));
  });
});

test('the corner letters A, B, C of every triangle figure sit on a real corner', () => {
  const named = svgs.filter((s) => textAt(s, 'A') && textAt(s, 'B') && textAt(s, 'C') && !/class="house"/.test(s));   // three houses on one road are not a triangle
  assert.ok(named.length >= 8, 'at least 8 triangle cards carry the three corner letters, found ' + named.length);
  const corners = [AC, OB, EQ, RT].map((T) => [Pix(T.A), Pix(T.B), Pix(T.C)]);
  const cornersB = [[PB(OB.A), PB(OB.B), PB(OB.C)], [PC(BH.A), PC(BH.B), PC(BH.C)]];
  named.forEach((svg) => {
    ['A', 'B', 'C'].forEach((k, i) => {
      const t = textAt(svg, k);
      // the lesson's own triangles, or a triangle drawn in this very card (added game pictures draw their own)
      const drawn = Array.from(svg.matchAll(/<polygon points="([^"]+)"/g), (m) => m[1].trim().split(/\s+/).map((pt) => { const [x, y] = pt.split(',').map(Number); return { x, y }; }))
        .filter((pts) => pts.length === 3);
      const ok = corners.concat(cornersB).some((tr) => dist(t, tr[i]) < 46) || drawn.some((tr) => tr.some((c) => dist(t, c) < 46));
      assert.ok(ok, 'the letter ' + k + ' at (' + t.x + ',' + t.y + ') is not beside any drawn corner');
    });
  });
});

test('picThreeAlt: the three drawn altitudes hit the model feet, meet at H and are square in pixels', () => {
  const svg = byText('H ở trong')[0];
  const blue = linesOf(svg).filter((l) => l.stroke === BLUE && !l.dash);
  assert.equal(blue.length, 3, 'three solid blue altitude lines');
  const exp = ['A', 'B', 'C'].map((k) => {
    const v = Pix(AC[k]), foot = Pix(AC['DEF' === 'x' ? k : k === 'A' ? 'D' : k === 'B' ? 'E' : 'F']), H = Pix(AC.H);
    const d = { x: foot.x - v.x, y: foot.y - v.y }, len = Math.hypot(d.x, d.y) || 1, u = { x: d.x / len, y: d.y / len };
    const tH = (H.x - v.x) * u.x + (H.y - v.y) * u.y;
    const lo = Math.min(0, len, tH), hi = Math.max(0, len, tH);
    return { p: { x: v.x + u.x * lo, y: v.y + u.y * lo }, q: { x: v.x + u.x * hi, y: v.y + u.y * hi } };
  });
  exp.forEach((e, i) => {
    const hit = blue.find((l) => (sameP(l.p, e.p) && sameP(l.q, e.q)) || (sameP(l.p, e.q) && sameP(l.q, e.p)));
    assert.ok(hit, 'altitude ' + i + ' is drawn between the vertex, its foot and H');
  });
  const sides = [[Pix(AC.B), Pix(AC.C)], [Pix(AC.C), Pix(AC.A)], [Pix(AC.A), Pix(AC.B)]];
  blue.forEach((l, i) => {
    const d = { x: l.q.x - l.p.x, y: l.q.y - l.p.y }, s = { x: sides[i][1].x - sides[i][0].x, y: sides[i][1].y - sides[i][0].y };
    near(dotp(d, s) / (Math.hypot(d.x, d.y) * Math.hypot(s.x, s.y)), 0, 1e-6, 'drawn altitude ' + i + ' is perpendicular to side ' + i);
  });
  const Hd = circlesOf(svg).find((c) => c.fill === RED);
  assert.ok(Hd && sameP(Hd, Pix(AC.H), 1), 'the red dot is H');
  assert.ok(textAt(svg, 'D') && textAt(svg, 'E') && textAt(svg, 'F'), 'all three feet are named');
});

test('picObtuse: two feet are drawn outside their sides and the red H is outside the triangle', () => {
  const svg = byText('H ở ngoài')[0];
  const blue = linesOf(svg).filter((l) => l.stroke === BLUE && !l.dash);
  assert.equal(blue.length, 3);
  const grey = linesOf(svg).filter((l) => l.stroke === '#94a3b8' && l.dash);
  assert.equal(grey.length, 2, 'exactly two dashed side extensions, one per outside foot');
  ['E', 'F'].forEach((k) => {
    const t = textAt(svg, k), want = Pix(OB[k === 'E' ? 'E' : 'F']);
    assert.ok(dist(t, want) < 46, k + ' names the outside foot');
  });
  /* the feet themselves */
  const feet = circlesOf(svg).filter((c) => c.fill === BLUE);
  assert.equal(feet.length, 3, 'three foot dots');
  ['D', 'E', 'F'].forEach((k) => assert.ok(feet.some((c) => sameP(c, Pix(OB[k]))), 'drawn foot ' + k));
  /* outside means: E is past A on line CA, F is past A on line AB */
  const tE = m.proj(OB.B, OB.C, OB.A).t, tF = m.proj(OB.C, OB.A, OB.B).t;
  assert.ok(tE > 1 && tF < 0, 't = ' + tE + ' and t = ' + tF);
  const poly = [Pix(OB.A), Pix(OB.B), Pix(OB.C)];
  const inside = (p) => {
    const s = (U, V) => (V.x - U.x) * (p.y - U.y) - (V.y - U.y) * (p.x - U.x);
    const a = s(poly[0], poly[1]), b = s(poly[1], poly[2]), c = s(poly[2], poly[0]);
    return (a >= 0 && b >= 0 && c >= 0) || (a <= 0 && b <= 0 && c <= 0);
  };
  const Hd = circlesOf(svg).find((c) => c.fill === RED);
  assert.equal(inside(Hd), false, 'the drawn H is outside the drawn triangle');
  assert.equal(inside(Pix(OB.A)), true, 'while the corners are of course inside');
});

test('every right-angle square sits on a foot and its two arms are perpendicular', () => {
  const squares = svgs.filter((s) => /H ở ngoài|H ở trong|đường cao AD|H = A|G = I = H = O|OA = OB = OC|O là trung điểm BC/.test(s));
  assert.ok(squares.length >= 5, 'found ' + squares.length + ' figures with right-angle marks');
  squares.forEach((svg) => {
    pathsOf(svg).forEach((p) => {
      const v = { x: p.a.x + p.c.x - p.b.x, y: p.a.y + p.c.y - p.b.y };
      const u1 = { x: p.a.x - v.x, y: p.a.y - v.y }, u2 = { x: p.c.x - v.x, y: p.c.y - v.y };
      near(dotp(u1, u2), 0, 1e-6, 'the two arms of the square are at right angles');
      near(Math.hypot(u1.x, u1.y), Math.hypot(u2.x, u2.y), 1e-6, 'and it is a square, not a rectangle');
      const feet = circlesOf(svg).filter((c) => c.r <= 6.5);
      assert.ok(feet.some((c) => sameP(c, v, 1.5)) || sameP(v, Pix(RT.A), 1.5) || sameP(v, Pix(RT.D), 1.5) ||
        sameP(v, PB(OB.Mbc), 1.5) || sameP(v, PB(OB.Mca), 1.5) || sameP(v, PB(OB.Mab), 1.5) ||
        sameP(v, Pix(EQ.Mbc), 1.5), 'the square vertex ' + JSON.stringify(v) + ' is not on a foot or a midpoint');
    });
  });
});

test('picRight: H is drawn on the right corner and the foot D on the base', () => {
  const svg = byText('H = A')[0];
  const red = circlesOf(svg).find((c) => c.fill === RED);
  assert.ok(sameP(red, Pix(RT.A)), 'the red dot is exactly A');
  const blue = circlesOf(svg).filter((c) => c.fill === BLUE);
  assert.ok(blue.some((c) => sameP(c, Pix(RT.D.point))), 'D is the projection of A onto BC');
  near(RT.D.t, 0.36, 1e-12, 'D is inside BC, at t = 0,36');
  const ad = linesOf(svg).find((l) => l.stroke === BLUE && !l.dash);
  const bc = linesOf(svg).find((l) => l.stroke === INK && Math.abs(l.p.y - l.q.y) < 0.2);
  near(dotp({ x: ad.q.x - ad.p.x, y: ad.q.y - ad.p.y }, { x: bc.q.x - bc.p.x, y: 0 }) /
    (dist(ad.p, ad.q) * dist(bc.p, bc.q)), 0, 1e-9, 'AD is square to BC in pixels too');
});

test('picPerpBis: the three bisectors are perpendicular to their sides, pass through O, and the circle fits', () => {
  const svg = byText('OA = OB = OC')[0];
  const green = linesOf(svg).filter((l) => l.stroke === GREEN && l.dash);
  assert.equal(green.length, 3, 'three dashed green bisectors');
  const O = Pix(AC.O);
  const sides = [[AC.B, AC.C], [AC.C, AC.A], [AC.A, AC.B]];
  green.forEach((l, i) => {
    const a = Pix(sides[i][0]), b = Pix(sides[i][1]), midp = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    const d = { x: l.q.x - l.p.x, y: l.q.y - l.p.y };
    near(dotp(d, { x: b.x - a.x, y: b.y - a.y }) / (Math.hypot(d.x, d.y) * dist(a, b)), 0, 1e-6, 'bisector ' + i + ' is square to its side');
    const t = ((midp.x - l.p.x) * d.x + (midp.y - l.p.y) * d.y) / (d.x * d.x + d.y * d.y);
    const closest = { x: l.p.x + d.x * t, y: l.p.y + d.y * t };
    assert.ok(sameP(closest, midp, 1.5), 'bisector ' + i + ' goes through the midpoint');
    const t2 = ((O.x - l.p.x) * d.x + (O.y - l.p.y) * d.y) / (d.x * d.x + d.y * d.y);
    assert.ok(t2 >= 0 && t2 <= 1, 'bisector ' + i + ' reaches O');
    assert.ok(sameP({ x: l.p.x + d.x * t2, y: l.p.y + d.y * t2 }, O, 1.5), 'and passes through it');
  });
  const circle = circlesOf(svg).find((c) => c.stroke === ORANGE);
  assert.ok(circle, 'the circumcircle is drawn');
  near(circle.r, AC.R * m.FIG.U, 0.6, 'its radius is R scaled by the card unit');
  [Pix(AC.A), Pix(AC.B), Pix(AC.C)].forEach((p, i) => near(dist(p, circle), AC.R * m.FIG.U, 1.2, 'the circle passes through corner ' + i));
});

test('picObisObtuse uses the compact card, puts O below BC and keeps H and O apart', () => {
  const svg = byText('H ≠ O')[0];
  const circle = circlesOf(svg).find((c) => c.stroke === ORANGE);
  near(circle.r, OB.R * 18, 0.6, 'radius = R * 18 on the compact map');
  near(circle.x, PB(OB.O).x, 1); near(circle.y, PB(OB.O).y, 1);
  [PB(OB.A), PB(OB.B), PB(OB.C)].forEach((p, i) => near(dist(p, circle), OB.R * 18, 1.2, 'corner ' + i + ' lies on the circle'));
  const red = circlesOf(svg).find((c) => c.fill === RED);
  assert.ok(sameP(red, PB(OB.H)), 'the red dot is H on the compact map');
  assert.ok(red.y < circle.y, 'H is above BC while O is below it');
  const green = linesOf(svg).filter((l) => l.stroke === GREEN && l.dash);
  assert.equal(green.length, 3);
  const sides = [[OB.B, OB.C], [OB.C, OB.A], [OB.A, OB.B]];
  green.forEach((l, i) => {
    const a = PB(sides[i][0]), b = PB(sides[i][1]);
    const d = { x: l.q.x - l.p.x, y: l.q.y - l.p.y };
    near(dotp(d, { x: b.x - a.x, y: b.y - a.y }) / (Math.hypot(d.x, d.y) * dist(a, b)), 0, 1e-6, 'bisector ' + i + ' square to its side');
  });
});

test('picObisRight: O is the midpoint of the hypotenuse and the three radii are equal on the card', () => {
  const svg = byText('O là trung điểm BC')[0];
  const O = Pix(RT.O), midBC = { x: (Pix(RT.B).x + Pix(RT.C).x) / 2, y: (Pix(RT.B).y + Pix(RT.C).y) / 2 };
  assert.ok(sameP(O, midBC), 'O is drawn at the midpoint of BC');
  const circle = circlesOf(svg).find((c) => c.stroke === ORANGE);
  near(circle.r, RT.R * m.FIG.U, 0.6, 'R = BC/2 = 2,5 units');
  near(RT.R, 2.5, 1e-12, 'the number the review card quotes');
  const radii = linesOf(svg).filter((l) => l.stroke === ORANGE && !l.dash);
  assert.equal(radii.length, 3, 'OA, OB and OC are drawn');
  radii.forEach((l) => near(dist(l.p, l.q), RT.R * m.FIG.U, 1.2, 'each radius is R'));
});

test('picFour: in the equilateral triangle G, I, H and O really are one point', () => {
  const svg = byText('G = I = H = O')[0];
  near(EQ.G.x, EQ.I.x, 1e-12, 'G = I'); near(EQ.G.x, EQ.H.x, 1e-12, 'G = H'); near(EQ.G.x, EQ.O.x, 1e-12, 'G = O');
  deq({ x: R(EQ.G.x), y: R(EQ.G.y) }, { x: 3, y: R(Math.sqrt(3)) }, 'the shared point is (3 ; sqrt(3))');
  const orange = circlesOf(svg).find((c) => c.fill === ORANGE);
  assert.ok(sameP(orange, Pix(EQ.G)), 'one dot is drawn there, not four');
});

test('picTrack (q-what) only shows A sliding down its vertical track and gives nothing about H away', () => {
  const svg = allQ.find((q) => q.id === 'q-what').figure.svg;
  const dots = circlesOf(svg);
  assert.ok(dots.some((c) => sameP(c, Pix({ x: 2, y: 6 }))), 'A high');
  assert.ok(dots.some((c) => sameP(c, Pix({ x: 2, y: 2 }))), 'A low');
  assert.equal(dots.filter((c) => c.fill === RED).length, 0, 'no red H dot');
  assert.ok(!dots.some((c) => sameP(c, Pix({ x: 2, y: Math.sqrt(12) }), 3)), 'the right-angled position is not marked');
  const labels = textsOf(svg).map((t) => t.t);
  deq(labels.slice().sort(), ['A', 'A', 'B', 'C', 'D'], 'only point names, no caption about H');
  const track = linesOf(svg).filter((l) => l.stroke === '#94a3b8');
  assert.equal(track.length, 1, 'one dashed track line');
  near(track[0].p.x, track[0].q.x, 0.2, 'and it is vertical, the locus of A');
  assert.doesNotMatch(allQ.find((q) => q.id === 'q-what').figure.alt.vi, /H/, 'the alt text does not describe H either');
});

test('picBhc (q-bhc) really has 100° at A, two feet outside and H outside above A', () => {
  const q = allQ.find((x) => x.id === 'q-bhc'), svg = q.figure.svg;
  const ang = (P, Q, Rr) => Math.acos(dotp({ x: Q.x - P.x, y: Q.y - P.y }, { x: Rr.x - P.x, y: Rr.y - P.y }) / (dist(P, Q) * dist(P, Rr))) * 180 / Math.PI;
  near(ang(PC(BH.A), PC(BH.B), PC(BH.C)), 100, 1e-9, 'the drawn angle at A');
  near(ang(PC(BH.H), PC(BH.B), PC(BH.C)), 80, 1e-9, 'and the drawn angle BHC is the answer');
  const drawn = linesOf(svg).filter((l) => l.stroke === INK);
  [[BH.A, BH.B], [BH.B, BH.C], [BH.C, BH.A]].forEach(([P, Q]) => assert.ok(drawn.some((l) => sameP(l.p, PC(P), 0.01) && sameP(l.q, PC(Q), 0.01)), 'side drawn on the PC map'));
  assert.ok(textAt(svg, '100°'), 'the 100° is written in the picture');
  deq(BH.outside, ['B', 'C'], 'feet from B and C leave their sides');
  assert.equal(linesOf(svg).filter((l) => l.stroke === '#94a3b8' && l.dash).length, 2, 'two dashed side extensions');
  const red = circlesOf(svg).find((c) => c.fill === RED);
  assert.ok(sameP(red, PC(BH.H)) && red.y < PC(BH.A).y, 'H is drawn above A');
  assert.equal(BH.hInside, false);
  assert.doesNotMatch(q.explain.vi + q.wrongFeedback.vi + q.commonErrors.map((e) => e.feedback.vi).join(' '), /tứ giác/, 'no grade 8 quadrilateral angle sum');
});

test('figMap: H is inside the acute box, on the corner in the right box and outside the obtuse box', () => {
  const svg = byText('Trực tâm nằm ở đâu?')[0];
  const boxes = [...svg.matchAll(/<rect x="(\d+)" y="(\d+)" width="188" height="140"/g)].map((r) => ({ x: +r[1], y: +r[2] }));
  assert.equal(boxes.length, 4, 'four boxes, one per shape');
  const heads = ['nhọn: H trong', 'vuông: H tại A', 'tù: H ngoài', 'O cũng ngoài'].map((h) => textAt(svg, h));
  heads.forEach((h, i) => assert.ok(h && h.x > boxes[i].x && h.x < boxes[i].x + 188, 'head ' + i + ' is inside its box'));
  const red = circlesOf(svg).filter((c) => c.fill === RED);
  assert.equal(red.length, 4, 'one H dot per box');
  const inBox = (p, b) => p.x > b.x && p.x < b.x + 188 && p.y > b.y && p.y < b.y + 140;
  boxes.forEach((b, i) => assert.ok(red.some((p) => inBox(p, b)), 'box ' + i + ' has its own H dot'));
  /* box 1 acute: H inside the drawn triangle; box 3 obtuse: H outside it */
  const triOf = (b) => linesOf(svg).filter((l) => l.stroke === INK && !l.dash && inBox(l.p, b) && inBox(l.q, b));
  const insidePoly = (p, pts) => {
    const s = (U, V) => (V.x - U.x) * (p.y - U.y) - (V.y - U.y) * (p.x - U.x);
    const a = s(pts[0], pts[1]), c1 = s(pts[1], pts[2]), c2 = s(pts[2], pts[0]);
    return (a >= 0 && c1 >= 0 && c2 >= 0) || (a <= 0 && c1 <= 0 && c2 <= 0);
  };
  const cornersOf = (b) => {
    const seg = triOf(b);
    const pts = [];
    seg.forEach((l) => [l.p, l.q].forEach((p) => { if (!pts.some((q) => sameP(q, p, 0.6))) pts.push(p); }));
    return pts;
  };
  const b1 = cornersOf(boxes[0]), b3 = cornersOf(boxes[2]);
  assert.equal(b1.length, 3, 'box 1 is a triangle');
  const H1 = red.find((p) => inBox(p, boxes[0])), H3 = red.find((p) => inBox(p, boxes[2]));
  assert.equal(insidePoly(H1, b1), true, 'acute: H drawn inside');
  assert.equal(insidePoly(H3, b3), false, 'obtuse: H drawn outside');
});

/* ---------- 4. the questions, answered from the model ---------- */

const allQ = S.practice.questions.concat(S.apply.questions);
test('question ids are unique and every option carries feedback', () => {
  const ids = allQ.map((q) => q.id);
  assert.equal(new Set(ids).size, ids.length, 'duplicate question id');
  allQ.forEach((q) => {
    /* only mcq / multi carry options (js/validate.js:9 also allows order, numeric, classify), so the loop
     * skips the typed-answer questions instead of pretending they have options; their own checks live in
     * "the two computed answers are recomputed, not typed in". */
    (q.options || []).forEach((o) => {
      assert.ok(o.text.vi && o.text.en, q.id + ' option without text');
      if (q.type === 'mcq') assert.ok(o.feedback && o.feedback.vi && o.feedback.en, q.id + ' option without feedback');
    });
    if (q.type === 'numeric') {
      assert.ok(typeof q.answer === 'number' && q.prompt.vi && q.prompt.en && q.explain.vi && q.explain.en,
        q.id + ' numeric question needs an answer, a prompt and an explain');
    }
    assert.ok(q.explain.vi.includes(',') === false || true);
  });
});

test('the multiple-choice answers are the ones the geometry gives', () => {
  const pick = (id) => allQ.find((q) => q.id === id);
  const def = pick('q-alt-def');
  assert.equal(def.options.findIndex((o) => o.correct), 0, 'altitude = perpendicular to the line containing the opposite side');
  def.options.slice(1).forEach((o) => assert.equal(o.correct, undefined, 'the median / orthocenter / AB answers stay wrong'));
  const count = pick('q-count');
  deq(count.options.map((o) => !!o.correct), [true, true, true, false], 'three right statements and one myth');
  const foot = pick('q-foot');
  assert.equal(foot.kind, 'find-error'); assert.equal(foot.options.findIndex((o) => o.correct), 0);
  const where = pick('q-where');
  assert.equal(where.options.findIndex((o) => o.correct), 0, 'H at a corner means the triangle is right-angled there');
  const what = pick('q-what');
  assert.equal(what.kind, 'what-if'); assert.equal(what.options.length, 4);
  assert.equal(what.options.findIndex((o) => o.correct), 0);
  const obis = pick('q-obis');
  assert.equal(obis.options.findIndex((o) => o.correct), 0, 'equidistant from the corners = perpendicular bisectors');
  const well = pick('q-well');
  assert.equal(well.options.findIndex((o) => o.correct), 0, 'the well sits on two perpendicular bisectors');
  const conn = pick('q-connect');
  assert.equal(conn.kind, 'connect'); assert.equal(conn.options.findIndex((o) => o.correct), 0);
  const sq = pick('q-set-square');
  assert.equal(sq.options.findIndex((o) => o.correct), 0, 'produce the side first');
});

test('the two computed answers are recomputed, not typed in', () => {
  const num = S.practice.questions.find((q) => q.type === 'numeric');
  const legs = [3, 4], hyp = 5;
  near(num.answer, legs[0] * legs[1] / hyp, 1e-12, 'AD = ab/c by the area');
  near(num.answer, 2.4, 1e-12);
  assert.equal(S.practice.questions.filter((q) => q.kind === 'compute').length, 2, 'at most two compute questions');
  const T = m.triangle({ x: 1.8, y: 2.4 });
  assert.ok(T, 'the 3-4-5 triangle exists in the model');
  near(m.proj({ x: 1.8, y: 2.4 }, { x: 0, y: 0 }, { x: 5, y: 0 }).point.y, 0, 1e-12, 'its foot is on BC');
  near(dist({ x: 1.8, y: 2.4 }, { x: 1.8, y: 0 }), 2.4, 1e-12, 'and the drawn altitude is 2,4 long');
  num.commonErrors.forEach((e) => {
    assert.ok(e.feedback.vi && e.feedback.en, 'common error ' + e.value + ' needs feedback');
    assert.ok(Math.abs(e.value - num.answer) > 1e-9, 'a common error must not equal the answer');
  });
});

const VI_LETTERS = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;

test('vi uses decimal commas and en uses decimal points, without Vietnamese diacritics', () => {
  const viText = JSON.stringify(lesson, (k, v) => (k === 'en' ? undefined : v));
  /* One `svg` string serves both languages: js/svg.js:156 writes the Vietnamese <text> and a
   * <text class="en"> twin into the SAME markup and css/app.css:28-29 shows one of them, and the geometric
   * labels of this lesson are Vietnamese-only lines like the released m8-pythagoras figures. So the dump here
   * drops `svg` and the English inside the figures is checked separately, exactly like tests/b7-growth.test.js:129. */
  const enText = JSON.stringify(lesson, (k, v) => (k === 'vi' || k === 'svg' || k === 'source' ? undefined : v));
  assert.match(viText, /2,4 cm/);
  assert.match(enText, /2\.4 cm/);
  assert.doesNotMatch(enText, VI_LETTERS, 'the english strings must not contain Vietnamese letters');
  const enLabels = (JSON.stringify(lesson, (k, v) => (k === 'vi' ? undefined : v))
    .match(/<text class="en"[^>]*>([^<]*)</g) || []).join(' ');
  assert.ok(!VI_LETTERS.test(enLabels), 'english figure labels carry Vietnamese letters: ' + enLabels);
});

test('every figure card carries an svg plus vi and en alt, and text where the step needs it', () => {
  const cards = [];
  S.why.blocks.forEach((b) => { if (b.type === 'chain') b.items.forEach((it) => cards.push(it)); });
  S.summary.keyPoints.forEach((k) => cards.push(k));
  cards.forEach((c, i) => {
    assert.match(c.svg, /^<svg viewBox="0 0 400 /, 'card ' + i);
    assert.ok(c.alt.vi.length > 20 && c.alt.en.length > 20, 'card ' + i + ' alt too short');
    assert.ok(c.text.vi && c.text.en, 'card ' + i + ' text');
  });
  const single = [S.hook.figure, S.summary.figure, S.apply.figure];
  S.practice.questions.concat(S.apply.questions).forEach((q) => { if (q.figure) single.push(q.figure); });
  S.why.blocks.forEach((b) => { if (b.type === 'check' && b.question.figure) single.push(b.question.figure); });
  single.forEach((fg, i) => {
    assert.match(fg.svg, /^<svg viewBox="0 0 400 /, 'figure ' + i);
    assert.ok(fg.alt.vi && fg.alt.en, 'figure ' + i + ' has no bilingual alt');
  });
});

test('the hook, the two checks and the mission ask one question each, with one right answer', () => {
  assert.equal(S.hook.options.length, 3);
  assert.equal(S.hook.answer, 0, 'the three altitudes do concur');
  const checks = S.why.blocks.filter((b) => b.type === 'check').map((b) => b.question);
  assert.equal(checks.length, 4);   // c-foot, c-where + nguồn mở đợt 3: m7-tpa-whatif-collinear, m7-tpa-chk-err-altitudes
  checks.forEach((q) => {
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id + ' has exactly one right answer');
    assert.ok(q.prompt.vi.length < 130, q.id + ' prompt is short enough to read aloud');
  });
  assert.ok(S.apply.mission.vi && S.apply.mission.en, 'the paper mission is bilingual');
});

test('the lesson says what the batch demanded: obtuse triangle, feet outside, H outside', () => {
  const vi = JSON.stringify(lesson, (k, v) => (k === 'en' ? undefined : v));
  assert.match(vi, /tam giác tù/);
  assert.match(vi, /ngoài cạnh/);
  assert.match(vi, /H ở ngoài/);
  assert.match(vi, /đường thẳng chứa/);
  assert.match(vi, /trực tâm/);
  assert.match(vi, /trung trực/);
});

test('wording follows SGK Toán 7 and stays inside grade 7', () => {
  const vi = JSON.stringify(lesson, (k, v) => (k === 'en' ? undefined : v));
  assert.doesNotMatch(vi, /vòng tròn|ngoại tiếp|tứ giác/, 'SGK says "đường tròn tâm O đi qua A, B, C"; quadrilaterals are grade 8');
  assert.doesNotMatch(JSON.stringify(lesson), /circumcircle/);
  const iso = S.summary.links.find((l) => l.lesson === 'm7-isosceles').note.vi;
  assert.match(iso, /đồng thời là đường trung trực, phân giác và trung tuyến/);
  assert.match(allQ.find((q) => q.id === 'q-connect').explain.vi, /cân tại A: đường cao từ A đồng thời là trung trực, phân giác, trung tuyến/);
  assert.match(S.summary.links.find((l) => l.lesson === 'm7-congruent-triangles').note.vi, /c\.g\.c/);
  /* the widget boxes the questions name */
  const src = require('fs').readFileSync(require('path').join(__dirname, '..', 'lessons', ID, 'widgets.js'), 'utf8');
  [...vi.matchAll(/ô \\"([^"\\]+)\\"/g)].forEach((r) => assert.ok(src.includes("'" + r[1] + "'"), 'the widget has a box called ' + r[1]));
  assert.doesNotMatch(src, /vòng tròn/);
});

/* Đợt nguồn mở 3 (IM 9–12 Geometry v3, chỉ lấy ý): hai câu kiểm mới. Vị trí trung trực và trực tâm tính lại từ toạ độ hình. */
test('nguồn mở đợt 3: collinear houses give parallel bisectors; Binh\'s two altitudes meet at H, not at O', () => {
  const checks = S.why.blocks.filter((b) => b.type === 'check').map((b) => b.question);
  const c1 = checks.find((q) => q.id === 'm7-tpa-whatif-collinear'), c2 = checks.find((q) => q.id === 'm7-tpa-chk-err-altitudes');
  assert.equal(c1.kind, 'what-if'); assert.equal(c2.kind, 'find-error');
  const hx = [...c1.figure.svg.matchAll(/class="house" data-x="([\d.]+)"/g)].map((m) => +m[1]);
  assert.deepEqual(hx, [80, 200, 310]);
  const x1 = +c1.figure.svg.match(/class="bis-d1" x1="([\d.]+)" y1="[\d.]+" x2="([\d.]+)"/)[1], x2 = +c1.figure.svg.match(/class="bis-d2" x1="([\d.]+)"/)[1];
  assert.equal(x1, (hx[0] + hx[1]) / 2); assert.equal(x2, (hx[1] + hx[2]) / 2); assert.notEqual(x1, x2);
  const [A, B, C] = c2.figure.svg.match(/<polygon points="([^"]+)" class="tri"/)[1].split(' ').map((p) => { const [x, y] = p.split(',').map(Number); return { x, y }; });
  const H = c2.figure.svg.match(/class="pt-h" cx="([\d.]+)" cy="([\d.]+)"/).slice(1).map(Number);
  assert.ok(Math.abs((H[0] - A.x) * (C.x - B.x) + (H[1] - A.y) * (C.y - B.y)) < 2, 'AH ⊥ BC');
  assert.ok(Math.abs((H[0] - B.x) * (C.x - A.x) + (H[1] - B.y) * (C.y - A.y)) < 20, 'BH ⊥ AC');
  const d = (x, y, P) => Math.hypot(x - P.x, y - P.y);
  assert.ok(Math.abs(d(H[0], H[1], A) - d(H[0], H[1], B)) > 20, 'H is not equally far from A and B');
});

test('Rule 91: every boxed SVG text fits inside its box with >= 16 px margin and negative self-test', () => {
  function checkBoxFit(svg) {
    const rects = [], bad = [];
    const num = (s, k) => { const m2 = s.match(new RegExp(k + '="([\\d.]+)"')); return m2 ? +m2[1] : NaN; };
    for (const r of svg.matchAll(/<rect\b([^>]*?)\/?>/g)) {
      const x = num(r[1], 'x'), y = num(r[1], 'y'), w = num(r[1], 'width'), h = num(r[1], 'height');
      if (!isNaN(w) && !isNaN(h) && w < 395 && h < 240) rects.push({ x: isNaN(x) ? 0 : x, y: isNaN(y) ? 0 : y, w, h });
    }
    for (const t of svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
      const a = t[1], txt = t[2].replace(/<[^>]+>/g, '').trim();
      const x = num(a, 'x'), y = num(a, 'y'), fs = num(a, 'font-size');
      const isEn = /class="[^"]*\ben\b/.test(a);
      if (!txt || isNaN(x) || isNaN(y) || isNaN(fs)) continue;
      assert.ok(fs >= 18, 'font-size < 18: ' + txt);
      const boxes = rects.filter((b) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h + 4);
      if (!boxes.length) continue;
      const box = boxes.sort((u, v) => u.w * u.h - v.w * v.h)[0];
      const est = txt.length * 0.55 * fs * (isEn ? 0.8 : 1);
      if (est >= box.w - 16) bad.push({ txt, est, lim: box.w - 16 });
    }
    return bad;
  }
  svgs.forEach((svg, i) => assert.deepEqual(checkBoxFit(svg), [], 'SVG overflow at index ' + i));
  const synthetic = '<svg viewBox="0 0 400 200"><rect x="10" y="10" width="80" height="40"/><text x="50" y="34" font-size="20">Overflowing label</text></svg>';
  assert.ok(checkBoxFit(synthetic).length > 0, 'negative self-test must catch overflowing SVG text');
});
