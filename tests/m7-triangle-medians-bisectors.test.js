/* Gate for m7-triangle-medians-bisectors (Toán 7 KNTT tập hai, Bài 34, trang in 72–76 / PDF t7b 073–077).
 * Re-derives every drawn special point from the triangle parsed back out of the SVG:
 *   G (red dot) = centroid and AG = 2/3 AM within 1 px; I (blue dot) equally far from the three SIDES within 1 px;
 *   the widget model keeps GA/MA = 2/3, three equal distances, and really reaches the equilateral triangle.
 * Also: links only to existing lessons, and Bài 35 objects (trung trực, đường cao, trực tâm) are only named as "bài sau".
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'm7-triangle-medians-bisectors';
const { KL } = load({ lessons: [ID] });
const lesson = KL.lessons[ID];
const S = lesson.steps;
const m = KL.widgets[ID + '/median-bisector-lab'].model;

const dist = (p, q) => Math.hypot(p.x - q.x, p.y - q.y);
const toLine = (P, U, V) => Math.abs((V.x - U.x) * (P.y - U.y) - (V.y - U.y) * (P.x - U.x)) / dist(U, V);
const attrs = (s) => { const o = {}; for (const r of s.matchAll(/([\w:-]+)="([^"]*)"/g)) o[r[1]] = r[2]; return o; };
const polys = (svg) => [...svg.matchAll(/<polygon points="([^"]+)"/g)].map((r) => r[1].trim().split(/\s+/).map((p) => { const [x, y] = p.split(',').map(Number); return { x, y }; }));
const circles = (svg) => [...svg.matchAll(/<circle\b([^>]*)\/>/g)].map((r) => { const a = attrs(r[1]); return { x: +a.cx, y: +a.cy, r: +a.r, fill: a.fill }; });
const lines = (svg) => [...svg.matchAll(/<line\b([^>]*)\/>/g)].map((r) => { const a = attrs(r[1]); return { p: { x: +a.x1, y: +a.y1 }, q: { x: +a.x2, y: +a.y2 }, stroke: a.stroke, w: +a['stroke-width'], dash: a['stroke-dasharray'] || null }; });
const RED = '#dc2626', BLUE = '#2563eb', ORANGE = '#ea580c';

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

test('lesson registers, validates and keeps its widget', () => {
  assert.ok(lesson);
  assert.equal(lesson.version, 4);
  assert.deepEqual(Array.from(KL.validate.lesson(lesson)), []);
  assert.ok(KL.widgets[ID + '/median-bisector-lab']);
});

test('summary links only to lessons that exist and that really taught the linked fact', () => {
  S.summary.links.forEach((l) => assert.ok(KL.nodes[l.lesson], 'unknown lesson ' + l.lesson));
  const ids = S.summary.links.map((l) => l.lesson);
  assert.ok(!ids.includes('m7-isosceles'), 'm7-isosceles is not written yet');
  assert.ok(ids.includes('m7-congruent-triangles'), 'the isosceles example (SGK Ví dụ 2) is proved with c.g.c');
  assert.ok(!JSON.stringify(lesson).includes('m7-isosceles'));
});

test('Bài 35 objects are only named as the next lesson, never taught here', () => {
  const strings = [];
  (function walk(o) {
    if (typeof o === 'string') { if (!/^<svg/.test(o)) strings.push(o); return; }
    if (o && typeof o === 'object') Object.keys(o).forEach((k) => walk(o[k]));
  })(S);
  strings.forEach((t) => {
    if (/trung trực|đường cao|trực tâm|perpendicular bisector|altitude|orthocent|circumcent/i.test(t)) {
      assert.ok(/bài sau|Bài 35|next lesson|Lesson 35|the next lesson/i.test(t), 'Bài 35 content without "next lesson": ' + t);
    }
  });
});

test('every red G drawn is the centroid of its triangle, and AG = 2/3 AM within 1 px', () => {
  let n = 0;
  figures.forEach((f) => {
    const ps = polys(f.svg);
    if (!ps.length) return;   // the bare segment AM of the 2 : 1 picture is checked on its own below
    circles(f.svg).filter((c) => c.fill === RED && c.r >= 5).forEach((c) => {
      const tri = ps.find((p) => dist(c, { x: (p[0].x + p[1].x + p[2].x) / 3, y: (p[0].y + p[1].y + p[2].y) / 3 }) <= 1);
      assert.ok(tri, f.where + ': red dot at ' + c.x + ',' + c.y + ' is not the centroid of a drawn triangle');
      const [A, B, C] = tri, M = { x: (B.x + C.x) / 2, y: (B.y + C.y) / 2 };
      assert.ok(Math.abs(dist(A, c) - 2 / 3 * dist(A, M)) <= 1, f.where + ': AG = 2/3 AM');
      assert.ok(toLine(c, A, M) <= 1, f.where + ': G lies on AM');
      n++;
    });
  });
  assert.ok(n >= 6, 'centroids checked: ' + n);
});

test('the 2 : 1 picture: G sits on the SECOND third-mark from A (GA = 2/3 AM)', () => {
  const svg = figures.find((f) => f.where === 'why[0] chain 3').svg;
  const am = lines(svg).find((l) => l.w === 10);
  const G = circles(svg).find((c) => c.fill === RED);
  const A = am.p, M = am.q;
  assert.ok(Math.abs(dist(A, G) - 2 / 3 * dist(A, M)) <= 1);
  assert.ok(toLine(G, A, M) <= 1);
  const marks = lines(svg).filter((l) => l.stroke === '#fff').map((l) => ({ x: (l.p.x + l.q.x) / 2, y: (l.p.y + l.q.y) / 2 }));
  assert.equal(marks.length, 2);
  assert.ok(marks.some((k) => dist(k, G) <= 1), 'G is on a third-mark');
  const chain = S.why.blocks[0].items[2];
  assert.ok(/vạch thứ hai/.test(chain.alt.vi) && !/vạch đầu tiên|thứ nhất/.test(chain.alt.vi));
});

test('every blue I drawn is equally far from the three SIDES of its triangle (within 1 px)', () => {
  let n = 0;
  figures.forEach((f) => {
    const ps = polys(f.svg);
    circles(f.svg).filter((c) => c.fill === BLUE && c.r >= 5).forEach((c) => {
      const tri = ps.find((p) => {
        const d = [toLine(c, p[0], p[1]), toLine(c, p[1], p[2]), toLine(c, p[2], p[0])];
        return Math.max(...d) - Math.min(...d) <= 1;
      });
      assert.ok(tri, f.where + ': blue dot at ' + c.x + ',' + c.y + ' is not equidistant from the sides of a drawn triangle');
      n++;
    });
  });
  assert.ok(n >= 6, 'incentres checked: ' + n);
});

test('the three perpendiculars IH, IK, IL are real perpendiculars of equal length', () => {
  const svg = figures.find((f) => f.where === 'why[3] chain 2').svg;
  const [A, B, C] = polys(svg)[0];
  const I = circles(svg).find((c) => c.fill === BLUE && c.r === 8);
  const dashes = lines(svg).filter((l) => l.stroke === BLUE && l.dash);
  assert.equal(dashes.length, 3);
  const lens = dashes.map((l) => dist(l.p, l.q));
  assert.ok(Math.max(...lens) - Math.min(...lens) <= 1, 'IH = IK = IL: ' + lens.join(', '));
  dashes.forEach((l) => {
    const F = dist(l.p, I) < 1 ? l.q : l.p;
    const side = [[A, B], [B, C], [C, A]].find(([U, V]) => toLine(F, U, V) <= 1);
    assert.ok(side, 'the foot lies on a side');
    const [U, V] = side, dot = (V.x - U.x) * (I.x - F.x) + (V.y - U.y) * (I.y - F.y);
    assert.ok(Math.abs(dot) / (dist(U, V) * dist(I, F)) < 0.02, 'perpendicular to its side');
  });
});

test('isosceles and equilateral pictures: I on the median AM; G = I really coincide', () => {
  const iso = figures.find((f) => f.where === 'why[3] chain 3').svg;
  const [A, B, C] = polys(iso)[0], M = { x: (B.x + C.x) / 2, y: (B.y + C.y) / 2 };
  assert.ok(Math.abs(dist(A, B) - dist(A, C)) <= 0.5, 'AB = AC');
  const I = circles(iso).find((c) => c.fill === BLUE);
  assert.ok(toLine(I, A, M) <= 1, 'I on AM');
  const eq = figures.find((f) => f.where === 'apply').svg;
  const [P, Q, R] = polys(eq)[0];
  assert.ok(Math.abs(dist(P, Q) - dist(Q, R)) <= 0.5 && Math.abs(dist(Q, R) - dist(R, P)) <= 0.5, 'equilateral');
  const g = circles(eq).find((c) => c.fill === ORANGE);
  assert.ok(dist(g, { x: (P.x + Q.x + R.x) / 3, y: (P.y + Q.y + R.y) / 3 }) <= 1, 'orange point is G');
  const d = [toLine(g, P, Q), toLine(g, Q, R), toLine(g, R, P)];
  assert.ok(Math.max(...d) - Math.min(...d) <= 1, 'and it is I');
  lines(eq).forEach((l) => [l.p, l.q].forEach((p) => assert.ok(p.x >= 0 && p.x <= 400 && p.y >= 0 && p.y <= 280, 'line inside the frame')));
});

test('G and I are different points off the equilateral case: I is NOT on the median AM of the lesson triangle', () => {
  const svg = figures.find((f) => f.where === 'keyPoint 6').svg;
  const [A, B, C] = polys(svg)[0], M = { x: (B.x + C.x) / 2, y: (B.y + C.y) / 2 };
  const I = circles(svg).find((c) => c.fill === BLUE), G = circles(svg).find((c) => c.fill === RED);
  assert.ok(toLine(I, A, M) > 10 && dist(I, G) > 20);
});

test('widget model: GA/MA = 2/3 and three equal distances for every reachable A', () => {
  for (let x = m.AX[0]; x <= m.AX[1]; x += 0.5) for (let y = m.AY[0]; y <= m.AY[1]; y += 0.5) {
    const T = m.triangle({ x, y });
    if (Math.abs(m.cross(T.B, T.C, T.A)) < 1e-9) continue;
    ['A', 'B', 'C'].forEach((k) => assert.ok(Math.abs(T.medRatios[k] - 2 / 3) < 1e-9, 'ratio ' + k + ' at ' + x + ',' + y));
    assert.ok(Math.abs(T.dists.BC - T.dists.CA) < 1e-9 && Math.abs(T.dists.CA - T.dists.AB) < 1e-9);
    assert.ok(Math.abs(T.dists.BC - T.inradius) < 1e-9, 'the equal distance is the inradius');
    assert.ok(T.gInside && T.iInside, 'G and I are inside the triangle');
    assert.equal(T.coincident, false, 'no grid triangle is equilateral, so G and I differ');
  }
});

test('widget model: "Make it equilateral" reaches the exact equilateral apex, so the last task can be done', () => {
  const A = m.snap(m.EQ);
  assert.ok(Math.abs(A.y - 9 * Math.sqrt(3) / 2) < 1e-12 && A.x === 4.5, 'not snapped to the 0,5 grid');
  const T = m.triangle(A);
  assert.ok(T.isEquilateral && T.coincident && T.GI < 1e-9);
  assert.deepEqual(Object.assign({}, m.snap({ x: 4.6, y: 7.9 })), Object.assign({}, A), 'a drag near the apex also lands on it');
  assert.deepEqual(Object.assign({}, m.snap({ x: 4.5, y: 8.2 })), { x: 4.5, y: 8 }, 'farther away the grid wins');
});

test('numeric answers: GM = 2 gives GA = 4; BN = 7,5 gives GN = 2,5 (SGK Ví dụ 1, Luyện tập 1)', () => {
  const qs = Object.fromEntries(S.practice.questions.map((q) => [q.id, q]));
  assert.equal(qs['q-ga'].answer, 2 * 2);
  assert.equal(qs['q-gn'].answer, 7.5 / 3);
  assert.match(qs['q-gn'].prompt.vi, /BN = 7,5 cm/);
  assert.deepEqual(Array.from(qs['q-gn'].commonErrors, (e) => e.value), [7.5 * 2 / 3, 7.5 / 2]);
  const iq = qs['q-equal-dist'].options.find((o) => /IA/.test(o.text.vi));
  const fig = qs['q-equal-dist'].figure.svg;
  const verts = fig.match(/<polygon points="([^"]+)"/)[1].split(' ').map((p) => p.split(',').map(Number)).map(([x, y]) => ({ x, y }));
  const named = (n) => { const t = fig.match(new RegExp('<text x="([\\d.]+)" y="([\\d.]+)"[^>]*>' + n + '<'));
    const p = { x: +t[1], y: +t[2] }; return verts.slice().sort((u, v) => dist(u, p) - dist(v, p))[0]; };
  const [A, B, C] = ['A', 'B', 'C'].map(named);
  assert.equal(new Set([A, B, C]).size, 3, 'each label sits by its own corner');
  const Ic = fig.match(/<circle cx="([\d.]+)" cy="([\d.]+)"/).slice(1).map(Number);
  const a = dist(B, C), b = dist(A, C), c = dist(A, B), I = { x: (a * A.x + b * B.x + c * C.x) / (a + b + c), y: (a * A.y + b * B.y + c * C.y) / (a + b + c) };
  assert.ok(dist(I, { x: Ic[0], y: Ic[1] }) < 1, 'the blue dot is the real incentre of the picture');
  assert.ok(dist(I, A) < 0.75 * dist(I, C), 'IA is clearly shorter than IC in the picture');
  assert.ok(iq.feedback.vi.includes('IA ngắn hơn IC'), 'feedback quotes the picture');
});

/* Đợt nguồn mở 3 (IM 9–12 Geometry v3, chỉ lấy ý): câu khoan lỗ trọng tâm, G tính lại từ toạ độ hình. */
test('nguồn mở đợt 3: board hole at the centroid, AG = 2/3 · 15 = 10 cm and G drawn 2/3 along AM', () => {
  const L = KL.lessons['m7-triangle-medians-bisectors'];
  const q = L.steps.apply.questions.find((x) => x.id === 'm7-tmb-apply-shelf-centroid');
  assert.ok(q); assert.match(q.prompt.vi, /minh hoạ/);
  assert.equal(q.options.find((o) => o.correct).text.vi, '10 cm'); assert.equal(2 / 3 * 15, 10);
  const pts = q.figure.svg.match(/class="board" points="([^"]+)"/)[1].split(' ').map((p) => p.split(',').map(Number));
  const [A, B, C] = pts, Mx = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2];
  const G = q.figure.svg.match(/class="hole-g" cx="([\d.]+)" cy="([\d.]+)"/).slice(1).map(Number);
  const cen = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
  assert.ok(Math.hypot(G[0] - cen[0], G[1] - cen[1]) < 0.1, 'G is the centroid');
  const AG = Math.hypot(G[0] - A[0], G[1] - A[1]), AM = Math.hypot(Mx[0] - A[0], Mx[1] - A[1]);
  assert.ok(Math.abs(AG / AM - 2 / 3) < 0.002);
  [...q.figure.svg.matchAll(/font-size="(\d+)"/g)].forEach((m) => assert.ok(+m[1] >= 18));
});

test('m7-triangle-medians-bisectors: SVG text fits enclosing rect (Rule 91)', () => {
  const checkSvg = (svg, label) => {
    const rects = [...svg.matchAll(/<rect\b([^>]*)\/?>/g)].map((m) => {
      const a = Object.fromEntries([...m[1].matchAll(/([\w-]+)="([^"]*)"/g)].map((r) => [r[1], r[2]]));
      return { x: +(a.x || 0), y: +(a.y || 0), w: +(a.width || 0), h: +(a.height || 0) };
    }).filter((r) => r.w > 0 && r.h > 0 && !(r.x === 0 && r.y === 0 && r.w >= 390));
    for (const m of svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
      const a = Object.fromEntries([...m[1].matchAll(/([\w-]+)="([^"]*)"/g)].map((r) => [r[1], r[2]]));
      const txt = m[2].replace(/<[^>]+>/g, '').trim();
      if (!txt) continue;
      const x = +(a.x || 0), y = +(a.y || 0), fs = +(a['font-size'] || 18);
      const isEn = /\ben\b/.test(a.class || '');
      const box = rects.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h).sort((u, v) => u.w * u.h - v.w * v.h)[0];
      if (!box) continue;
      const est = txt.length * 0.55 * fs;
      if (!isEn && /viewBox="0 0 400 /.test(svg)) assert.ok(fs >= 18, `${label}: VI font ${fs} < 18 "${txt}"`);
      assert.ok(est < box.w - 16, `${label}: "${txt}" (${est.toFixed(1)}) >= boxW-16 (${box.w - 16})`);
    }
  };
  assert.ok(figures.length > 0);
  figures.forEach((f) => checkSvg(f.svg, f.where));
  assert.throws(() => checkSvg('<svg viewBox="0 0 400 220"><rect x="10" y="10" width="80" height="40"/><text x="50" y="34" font-size="20">Quá dài vượt khung</text></svg>', 'neg'));
});
