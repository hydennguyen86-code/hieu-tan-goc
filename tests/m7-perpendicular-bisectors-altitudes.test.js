/* Gate for m7-perpendicular-bisectors-altitudes (Toán 7 KNTT tập hai, Bài 35, trang in 77–81 / PDF t7b 078–082).
 * Parses every picture back and re-derives the special points from the drawn triangle:
 *   blue O (r >= 5) is equally far from the three vertices of its triangle (within 1 px);
 *   every circumcircle (blue ring) passes through the three vertices (radius = OA within 1 px);
 *   red H (r >= 5) satisfies AH ⊥ BC, BH ⊥ CA, CH ⊥ AB; every solid red altitude starts at a vertex and is perpendicular
 *   to the LINE of the opposite side, its foot on that line;
 *   acute / right / obtuse pictures put O and H inside / on the triangle / outside, as the text says.
 * The widget model is checked on every reachable grid position of A. Pictures match numbers: q-oc, q-ch-perp.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'm7-perpendicular-bisectors-altitudes';
const { KL } = load({ lessons: ['m7-triangle-medians-bisectors', ID] });
const lesson = KL.lessons[ID];
const S = lesson.steps;
const m = KL.widgets[ID + '/o-h-lab'].model;

const dist = (p, q) => Math.hypot(p.x - q.x, p.y - q.y);
const sub = (p, q) => ({ x: p.x - q.x, y: p.y - q.y });
const dot = (u, v) => u.x * v.x + u.y * v.y;
const cosAt = (V, P, Q) => dot(sub(P, V), sub(Q, V)) / (dist(P, V) * dist(Q, V));
const toLine = (P, U, V) => Math.abs((V.x - U.x) * (P.y - U.y) - (V.y - U.y) * (P.x - U.x)) / dist(U, V);
const attrs = (s) => { const o = {}; for (const r of s.matchAll(/([\w:-]+)="([^"]*)"/g)) o[r[1]] = r[2]; return o; };
const polys = (svg) => [...svg.matchAll(/<polygon points="([^"]+)"/g)].map((r) => r[1].trim().split(/\s+/).map((p) => { const [x, y] = p.split(',').map(Number); return { x, y }; }));
const circles = (svg) => [...svg.matchAll(/<circle\b([^>]*)\/>/g)].map((r) => { const a = attrs(r[1]); return { x: +a.cx, y: +a.cy, r: +a.r, fill: a.fill, stroke: a.stroke }; });
const lines = (svg) => [...svg.matchAll(/<line\b([^>]*)\/>/g)].map((r) => { const a = attrs(r[1]); return { p: { x: +a.x1, y: +a.y1 }, q: { x: +a.x2, y: +a.y2 }, stroke: a.stroke, w: +a['stroke-width'], dash: a['stroke-dasharray'] || null }; });
const RED = '#dc2626', BLUE = '#2563eb', ORANGE = '#ea580c', PURPLE = '#7c3aed', GREEN = '#15803d';
const circum = ([A, B, C]) => {
  const d = 2 * (A.x * (B.y - C.y) + B.x * (C.y - A.y) + C.x * (A.y - B.y));
  const a2 = A.x * A.x + A.y * A.y, b2 = B.x * B.x + B.y * B.y, c2 = C.x * C.x + C.y * C.y;
  return { x: (a2 * (B.y - C.y) + b2 * (C.y - A.y) + c2 * (A.y - B.y)) / d, y: (a2 * (C.x - B.x) + b2 * (A.x - C.x) + c2 * (B.x - A.x)) / d };
};
const isOrtho = (H, [A, B, C]) => [[A, B, C], [B, C, A], [C, A, B]].every(([V, U, W]) => {
  const vh = sub(H, V), uw = sub(W, U);
  return Math.abs(dot(vh, uw)) <= 1.5 * dist(U, W);   // |cos| * |VH| <= 1.5 px: VH ⊥ UW within rounding
});
const strictlyInside = (P, [A, B, C]) => {
  const c = (U, V) => (V.x - U.x) * (P.y - U.y) - (V.y - U.y) * (P.x - U.x);
  const s = [c(A, B), c(B, C), c(C, A)], m0 = Math.min(toLine(P, A, B), toLine(P, B, C), toLine(P, C, A));
  return (s.every((v) => v > 0) || s.every((v) => v < 0)) && m0 > 2;
};

const figures = [];
(function collect() {
  const add = (where, f) => { if (f && typeof f.svg === 'string') figures.push({ where, svg: f.svg }); };
  add('hook', S.hook.figure);
  S.why.blocks.forEach((b, i) => {
    if (b.type === 'figure') add('why[' + i + ']', b);
    if (b.type === 'chain') b.items.forEach((it, k) => add('why[' + i + '] chain ' + (k + 1), it));
    if (b.type === 'check') add('why[' + i + '] check', b.question.figure);
  });
  add('summary', S.summary.figure);
  S.summary.keyPoints.forEach((k, i) => add('keyPoint ' + (i + 1), k));
  add('apply', S.apply.figure);
  S.practice.questions.concat(S.apply.questions).forEach((q) => add('question ' + q.id, q.figure));
  S.review.cards.forEach((c) => add('card ' + c.id, c.figure));
})();
const fig = (where) => figures.find((f) => f.where === where).svg;
const allQ = S.why.blocks.filter((b) => b.type === 'check').map((b) => b.question).concat(S.practice.questions, S.apply.questions);
const Q = Object.fromEntries(allQ.map((q) => [q.id, q]));

test('lesson registers, validates, keeps its widget and its place after Bài 34', () => {
  assert.ok(lesson);
  assert.equal(lesson.version, 1);
  assert.deepEqual(Array.from(KL.validate.lesson(lesson)), []);
  assert.ok(KL.widgets[ID + '/o-h-lab']);
  const node = KL.nodes[ID];
  assert.equal(node.grade, 7);
  assert.deepEqual(Array.from(node.prerequisites), ['m7-triangle-medians-bisectors']);
  assert.equal(KL.nodeOrder.indexOf(ID), KL.nodeOrder.indexOf('m7-triangle-medians-bisectors') + 1);
  assert.match(node.ref.vi, /Chương IX Bài 35/);
});

test('summary links only to lessons that exist, including the prerequisite', () => {
  S.summary.links.forEach((l) => assert.ok(KL.nodes[l.lesson], 'unknown lesson ' + l.lesson));
  assert.ok(S.summary.links.some((l) => l.lesson === 'm7-triangle-medians-bisectors'));
});

test('three skills, each with at least 5 questions (1 start check + 3 practice + 1 re-check)', () => {
  const skills = {
    circumcentre: ['c-circum-equal', 'q-perp-point', 'q-oc', 'q-circum-obtuse', 'a-well', 'a-circle-right'],
    altitude: ['c-alt-def', 'q-ortho-right', 'q-ortho-error', 'q-ch-perp', 'a-sail'],
    fourPoints: ['c-inside', 'q-equilateral', 'q-classify', 'a-outside-connect', 'a-equil-logo']
  };
  const seen = new Set();
  Object.entries(skills).forEach(([k, ids]) => {
    assert.ok(ids.length >= 5, k);
    assert.ok(/^c-/.test(ids[0]) && ['mcq', 'numeric'].includes(Q[ids[0]].type), k + ': a quick check can be the start question');
    ids.forEach((id) => { assert.ok(Q[id], 'missing question ' + id); assert.ok(!seen.has(id), id + ' in two skills'); seen.add(id); });
  });
  assert.deepEqual([...seen].sort(), Object.keys(Q).sort(), 'every question belongs to exactly one skill');
});

test('every wrong option and numeric slip has its own feedback (no "try again")', () => {
  allQ.forEach((q) => {
    (q.options || []).forEach((o) => { assert.ok(o.feedback.vi.length > 25, q.id + ': feedback too thin'); assert.doesNotMatch(o.feedback.vi, /thử lại/i); });
    if (q.type === 'numeric') assert.ok(q.commonErrors.length >= 2, q.id + ': numeric slips named');
  });
});

test('every blue O is equally far from the three vertices of a drawn triangle', () => {
  let n = 0;
  figures.forEach((f) => {
    const ps = polys(f.svg);
    if (!ps.length) return;
    circles(f.svg).filter((c) => c.fill === BLUE && c.r >= 5).forEach((c) => {
      const tri = ps.find((p) => { const d = p.map((v) => dist(c, v)); return Math.max(...d) - Math.min(...d) <= 1.2; });
      assert.ok(tri, f.where + ': blue dot at ' + c.x + ',' + c.y + ' is not equally far from the vertices of a triangle');
      n++;
    });
  });
  assert.ok(n >= 8, 'O dots checked: ' + n);
});

test('every circumcircle is centred at O with radius OA = OB = OC (within 1 px)', () => {
  let n = 0;
  figures.forEach((f) => {
    const ps = polys(f.svg);
    circles(f.svg).filter((c) => c.fill === 'none' && c.stroke === BLUE).forEach((c) => {
      const tri = ps.find((p) => p.every((v) => Math.abs(dist(c, v) - c.r) <= 1.2));
      assert.ok(tri, f.where + ': circle at ' + c.x + ',' + c.y + ' r=' + c.r + ' misses a vertex');
      assert.ok(dist(c, circum(tri)) <= 1, f.where + ': centre is the circumcentre');
      n++;
    });
  });
  assert.ok(n >= 5, 'circles checked: ' + n);
});

test('every red H is the orthocentre of a drawn triangle (AH ⊥ BC, BH ⊥ CA, CH ⊥ AB)', () => {
  let n = 0;
  figures.forEach((f) => {
    const ps = polys(f.svg);
    if (!ps.length) return;
    circles(f.svg).filter((c) => c.fill === RED && c.r >= 5).forEach((c) => {
      assert.ok(ps.some((p) => isOrtho(c, p)), f.where + ': red dot at ' + c.x + ',' + c.y + ' is not an orthocentre');
      n++;
    });
  });
  assert.ok(n >= 8, 'H dots checked: ' + n);
});

test('every solid red altitude leaves a vertex at a right angle to the LINE of the opposite side', () => {
  let n = 0;
  figures.forEach((f) => {
    const ps = polys(f.svg);
    lines(f.svg).filter((l) => l.stroke === RED && l.w === 4 && !l.dash).forEach((l) => {
      const ok = ps.some((p) => [0, 1, 2].some((i) => {
        const V = p[i], U = p[(i + 1) % 3], W = p[(i + 2) % 3];
        const [from, to] = dist(l.p, V) <= 1 ? [l.p, l.q] : dist(l.q, V) <= 1 ? [l.q, l.p] : [null, null];
        if (!from) return false;
        const cos = Math.abs(dot(sub(to, from), sub(W, U))) / (dist(to, from) * dist(W, U));
        return cos < 0.02 && toLine(to, U, W) <= 1;
      }));
      assert.ok(ok, f.where + ': red segment ' + JSON.stringify(l.p) + '-' + JSON.stringify(l.q) + ' is not an altitude');
      n++;
    });
  });
  assert.ok(n >= 12, 'altitudes checked: ' + n);
});

test('acute / right / obtuse pictures: O and H sit where the captions say', () => {
  const blue = (svg) => circles(svg).find((c) => c.fill === BLUE && c.r >= 5);
  const red = (svg) => circles(svg).find((c) => c.fill === RED && c.r >= 5);
  /* acute: O and H inside */
  let svg = fig('why[0] chain 2'), [T] = polys(svg);
  [0, 1, 2].forEach((i) => assert.ok(cosAt(T[i], T[(i + 1) % 3], T[(i + 2) % 3]) > 0.05, 'acute'));
  assert.ok(strictlyInside(blue(svg), T), 'acute: O inside');
  svg = fig('why[4] chain 3'); [T] = polys(svg);
  assert.ok(strictlyInside(red(svg), T), 'acute: H inside');
  /* right at A: O is the midpoint of the hypotenuse, H is the right-angle vertex */
  svg = fig('why[2] chain 1'); [T] = polys(svg);
  const [A, B, C] = T;
  assert.ok(Math.abs(cosAt(A, B, C)) < 0.01, 'right angle at A');
  assert.ok(dist(blue(svg), { x: (B.x + C.x) / 2, y: (B.y + C.y) / 2 }) <= 1, 'O = midpoint of BC');
  svg = fig('why[6] chain 1'); [T] = polys(svg);
  assert.ok(Math.abs(cosAt(T[0], T[1], T[2])) < 0.01 && dist(red(svg), T[0]) <= 1, 'H = A');
  /* obtuse at A: O and H outside */
  svg = fig('why[2] chain 2'); [T] = polys(svg);
  assert.ok(cosAt(T[0], T[1], T[2]) < -0.1, 'obtuse at A');
  assert.ok(!strictlyInside(blue(svg), T) && blue(svg).y > Math.max(T[1].y, T[2].y), 'O below BC, outside');
  svg = fig('why[6] chain 2'); [T] = polys(svg);
  assert.ok(cosAt(T[0], T[1], T[2]) < -0.1 && red(svg).y < T[0].y - 20, 'H above A, outside');
  /* the altitude from A of the obtuse-at-B triangle lands outside segment BC */
  svg = fig('why[4] chain 2'); [T] = polys(svg);
  assert.ok(cosAt(T[1], T[0], T[2]) < -0.1, 'obtuse at B');
  const alt = lines(svg).find((l) => l.stroke === RED && l.w === 4);
  const Dp = dist(alt.p, T[0]) <= 1 ? alt.q : alt.p;
  assert.ok(Dp.x < T[1].x - 10, 'D is beyond B on CB extended');
});

test('four points of one obtuse triangle: G and I inside, O and H outside; equilateral: one point', () => {
  const svg = fig('why[9]'), [T] = polys(svg), cs = circles(svg);
  const pick = (col) => cs.find((c) => c.fill === col && c.r >= 5);
  const G = pick(PURPLE), I = pick(GREEN), O = pick(BLUE), H = pick(RED);
  assert.ok(dist(G, { x: (T[0].x + T[1].x + T[2].x) / 3, y: (T[0].y + T[1].y + T[2].y) / 3 }) <= 1, 'G is the centroid');
  const d = [toLine(I, T[0], T[1]), toLine(I, T[1], T[2]), toLine(I, T[2], T[0])];
  assert.ok(Math.max(...d) - Math.min(...d) <= 1, 'I is equally far from the sides');
  assert.ok(strictlyInside(G, T) && strictlyInside(I, T) && !strictlyInside(O, T) && !strictlyInside(H, T));
  const eq = fig('why[10]'), [E] = polys(eq), c = circles(eq).find((x) => x.fill === ORANGE);
  assert.ok(Math.abs(dist(E[0], E[1]) - dist(E[1], E[2])) <= 0.5 && Math.abs(dist(E[1], E[2]) - dist(E[2], E[0])) <= 0.5, 'equilateral');
  assert.ok(dist(c, circum(E)) <= 1 && isOrtho(c, E), 'the orange point is O and H');
  assert.ok(dist(c, { x: (E[0].x + E[1].x + E[2].x) / 3, y: (E[0].y + E[1].y + E[2].y) / 3 }) <= 1, 'and G');
  const de = [toLine(c, E[0], E[1]), toLine(c, E[1], E[2]), toLine(c, E[2], E[0])];
  assert.ok(Math.max(...de) - Math.min(...de) <= 1, 'and I');
});

test('quick check c-alt-def: of AD, AE, AM only AD is perpendicular to BC; E is the bisector foot, M the midpoint', () => {
  const svg = fig('why[5] check'), [T] = polys(svg), [A, B, C] = T;
  const segs = lines(svg).filter((l) => l.stroke === PURPLE && l.w === 4).map((l) => (dist(l.p, A) <= 1 ? l.q : l.p));
  assert.equal(segs.length, 3);
  const perp = segs.filter((P) => Math.abs(dot(sub(P, A), sub(C, B))) / (dist(P, A) * dist(C, B)) < 0.02);
  assert.equal(perp.length, 1, 'exactly one is the altitude');
  assert.ok(perp[0].x < B.x, 'and its foot D is outside BC, beyond B');
  const M = { x: (B.x + C.x) / 2, y: (B.y + C.y) / 2 };
  assert.ok(segs.some((P) => dist(P, M) <= 1), 'AM ends at the midpoint');
  const E = segs.find((P) => P !== perp[0] && dist(P, M) > 1);
  assert.ok(Math.abs(dist(B, E) / dist(E, C) - dist(A, B) / dist(A, C)) < 0.02, 'AE is the angle bisector (BE/EC = AB/AC)');
  assert.ok(Q['c-alt-def'].options.find((o) => o.correct).text.vi === 'AD');
});

test('q-ch-perp: in the picture CF really is perpendicular to AB, so angle BFC = 90', () => {
  const svg = fig('question q-ch-perp'), [T] = polys(svg), [A, B, C] = T;
  const cf = lines(svg).find((l) => l.stroke === ORANGE);
  const F = dist(cf.p, C) <= 1 ? cf.q : cf.p;
  assert.ok(toLine(F, A, B) <= 1, 'F on AB');
  const ang = Math.acos(cosAt(F, B, C)) * 180 / Math.PI;
  assert.ok(Math.abs(ang - Q['q-ch-perp'].answer) < 1, 'angle BFC drawn = ' + ang.toFixed(2));
  const H = circles(svg).find((c) => c.fill === RED && c.r >= 5);
  assert.ok(toLine(H, C, F) <= 1, 'H lies on CF');
});

test('numbers in the text match: OA = 4 gives OB + OC = 8; right triangle BC = 10 gives radius 5', () => {
  assert.equal(Q['q-oc'].answer, 4 + 4);
  assert.match(Q['q-oc'].prompt.vi, /OA = 4 cm/);
  const ok = Q['a-circle-right'].options.find((o) => o.correct);
  assert.match(ok.text.vi, /Trung điểm BC, mở compa 5 cm/);
  assert.match(Q['a-circle-right'].prompt.vi, /BC = 10 cm/);
});

test('widget model: on every reachable A, OA = OB = OC, H is the orthocentre, positions follow the triangle type', () => {
  let counts = { acute: 0, right: 0, obtuse: 0 };
  for (let x = m.AX[0]; x <= m.AX[1]; x += 0.5) for (let y = m.AY[0]; y <= m.AY[1]; y += 0.5) {
    const T = m.triangle({ x, y }), tag = x + ',' + y;
    assert.ok(Math.abs(T.R.OA - T.R.OB) < 1e-9 && Math.abs(T.R.OB - T.R.OC) < 1e-9, 'OA = OB = OC at ' + tag);
    [[T.A, T.B, T.C], [T.B, T.C, T.A], [T.C, T.A, T.B]].forEach(([V, U, W]) => assert.ok(Math.abs(dot(sub(T.H, V), sub(W, U))) < 1e-7, 'H altitude at ' + tag));
    const k = T.kind;
    counts[k.type]++;
    const angles = [T.angles.A, T.angles.B, T.angles.C], max = Math.max(...angles);
    if (k.type === 'acute') {
      assert.ok(max < 90, tag);
      assert.equal(T.oWhere.pos, 'inside', 'acute: O inside at ' + tag);
      assert.equal(T.hWhere.pos, 'inside', 'acute: H inside at ' + tag);
    } else if (k.type === 'right') {
      assert.ok(Math.abs(T.angles[k.at] - 90) < 1e-6, tag);
      assert.equal(T.oWhere.pos, 'side', 'right: O on the hypotenuse at ' + tag);
      const others = ['A', 'B', 'C'].filter((v) => v !== k.at);
      assert.ok(dist(T.O, { x: (T[others[0]].x + T[others[1]].x) / 2, y: (T[others[0]].y + T[others[1]].y) / 2 }) < 1e-9, 'O = midpoint of the hypotenuse');
      assert.deepEqual(Object.assign({}, T.hWhere), { pos: 'vertex', name: k.at }, 'right: H at the right-angle vertex ' + tag);
    } else {
      assert.ok(max > 90, tag);
      assert.equal(T.oWhere.pos, 'outside', 'obtuse: O outside at ' + tag);
      assert.equal(T.hWhere.pos, 'outside', 'obtuse: H outside at ' + tag);
    }
    assert.equal(T.gWhere.pos, 'inside', 'G inside at ' + tag);
    assert.equal(T.iWhere.pos, 'inside', 'I inside at ' + tag);
    /* O and H stay inside the drawing area */
    [T.O, T.H, T.A].forEach((P) => { const p = m.px(P); assert.ok(p.x > 10 && p.x < m.W - 10 && p.y > 10 && p.y < m.H - 10, 'on screen at ' + tag); });
  }
  assert.ok(counts.acute > 20 && counts.right >= 10 && counts.obtuse > 20, JSON.stringify(counts));
  /* the right positions a child can reach on the grid: straight above B or C, and A(2 ; 4), A(8 ; 4), A(5 ; 5)... */
  assert.equal(m.triangle({ x: 0, y: 6 }).kind.at, 'B');
  assert.equal(m.triangle({ x: 2, y: 4 }).kind.at, 'A');
  assert.equal(m.triangle(m.START).kind.type, 'acute');
});

test('widget model: "Equilateral" reaches the exact apex, where O, H, G and I are one point', () => {
  const A = m.snap(m.EQ);
  assert.ok(A.x === 5 && Math.abs(A.y - 5 * Math.sqrt(3)) < 1e-12);
  const T = m.triangle(A);
  assert.ok(T.isEquilateral && T.allFour);
  assert.ok(m.triangle({ x: 5, y: 8.5 }).allFour === false, 'a grid point near the apex is not equilateral');
});
