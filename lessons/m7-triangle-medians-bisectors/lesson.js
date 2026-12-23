/* [Qoder-dot10] m7-triangle-medians-bisectors - lesson (SGK Toán 7 KNTT tập hai, Bài 34:
 * "Sự đồng quy của ba đường trung tuyến, ba đường phân giác trong một tam giác", trang in 72-76 / PDF 073-077).
 * Original wording and original figures; the textbook is used only for scope, terms and theorem wording.
 * Graph data (title, prerequisites) lives in lessons/manifest.js.
 *
 * Every point is COMPUTED: midpoints from midpoint(), bisector feet from the ratio of the adjacent sides,
 * G from centroid(), I from the side-weighted average. Figures and the widget share one frame (model.FIG),
 * so a label in a picture can always be traced back to a formula. tests/m7-triangle-medians-bisectors.test.js
 * re-derives every drawn point and checks it against the label that was printed next to it.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', MUTED = '#64748b', GREY = '#94a3b8', RED = '#dc2626', BLUE = '#2563eb',
    GREEN = '#15803d', PURPLE = '#7c3aed', ORANGE = '#ea580c';
  var DEG = 180 / Math.PI;

  /* ---------- the frame shared with the widget model (mirrors model.FIG) ---------- */
  var U = 28, X0 = 60, Y0 = 226, BASE = 0.5, CW = 400, CH = 280;
  function P(p) { return { x: X0 + (p.x + BASE) * U, y: Y0 - p.y * U }; }

  /* ---------- pure geometry ---------- */
  function mid(A, B) { return { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 }; }
  function dist(A, B) { return Math.hypot(A.x - B.x, A.y - B.y); }
  function unit(p, q) { var d = dist(p, q) || 1; return { x: (q.x - p.x) / d, y: (q.y - p.y) / d }; }
  function centroid(A, B, C) { return { x: (A.x + B.x + C.x) / 3, y: (A.y + B.y + C.y) / 3 }; }
  function sides(A, B, C) { return { a: dist(B, C), b: dist(C, A), c: dist(A, B) }; }
  function incenter(A, B, C) {
    var s = sides(A, B, C), p = s.a + s.b + s.c;
    return { x: (s.a * A.x + s.b * B.x + s.c * C.x) / p, y: (s.a * A.y + s.b * B.y + s.c * C.y) / p };
  }
  function bisFoot(V, Uv, X) { var dU = dist(V, Uv), dX = dist(V, X), t = dU / (dU + dX); return { x: Uv.x + (X.x - Uv.x) * t, y: Uv.y + (X.y - Uv.y) * t }; }
  function cross(Pp, Q, R) { return (Q.x - Pp.x) * (R.y - Pp.y) - (Q.y - Pp.y) * (R.x - Pp.x); }
  function foot(Pp, Uv, V) {   // orthogonal projection of Pp on the line UV (may fall outside the segment)
    var dx = V.x - Uv.x, dy = V.y - Uv.y, n = dx * dx + dy * dy, t = n ? ((Pp.x - Uv.x) * dx + (Pp.y - Uv.y) * dy) / n : 0;
    return { x: Uv.x + t * dx, y: Uv.y + t * dy };
  }
  function toLine(Pp, Uv, V) { return Math.abs(cross(Uv, V, Pp)) / dist(Uv, V); }

  /* the one triangle this lesson keeps drawing: A(1,5) B(0,0) C(9,0) - acute, and G / I land ~1 unit apart */
  var TA = { x: 1, y: 5 }, TB = { x: 0, y: 0 }, TC = { x: 9, y: 0 };
  var M = mid(TB, TC), N = mid(TC, TA), Pp = mid(TA, TB);
  var G = centroid(TA, TB, TC), I = incenter(TA, TB, TC);
  var D = bisFoot(TA, TB, TC), E = bisFoot(TB, TC, TA), F = bisFoot(TC, TA, TB);
  /* isosceles at A (SGK Example 2): A(3,4) B(0,0) C(6,0) */
  var IA_ = { x: 3, y: 4 }, IB_ = { x: 0, y: 0 }, IC_ = { x: 6, y: 0 };
  var IMED = mid(IB_, IC_), IINC = incenter(IA_, IB_, IC_);
  /* equilateral, side 6: A(3, 3*sqrt 3) */
  var EQA = { x: 3, y: 3 * Math.sqrt(3) }, EQB = { x: 0, y: 0 }, EQC = { x: 6, y: 0 };
  var EQG = centroid(EQA, EQB, EQC);

  /* ---------- SVG string helpers ---------- */
  function f(n) { return Math.round(n * 10) / 10; }
  function ln(p, q, color, w, dash) {
    return '<line x1="' + f(p.x) + '" y1="' + f(p.y) + '" x2="' + f(q.x) + '" y2="' + f(q.y) + '" stroke="' + color +
      '" stroke-width="' + (w || 4) + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
  }
  function L(x, y, s, color, size, anchor) {
    return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 24) +
      '" font-weight="800" fill="' + (color || INK) + '" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + s + '</text>';
  }
  function dot(p, r, color) { return '<circle cx="' + f(p.x) + '" cy="' + f(p.y) + '" r="' + (r || 6) + '" fill="' + (color || INK) + '"/>'; }
  function pic(inner, h) {
    h = h || CH;
    return '<svg viewBox="0 0 ' + CW + ' ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="' + CW + '" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function rightMark(V, Uv, X, s, color) {
    var u1 = unit(V, Uv), u2 = unit(V, X);
    var a = { x: V.x + u1.x * s, y: V.y + u1.y * s }, b = { x: a.x + u2.x * s, y: a.y + u2.y * s }, c = { x: V.x + u2.x * s, y: V.y + u2.y * s };
    return '<path d="M' + f(a.x) + ',' + f(a.y) + ' L' + f(b.x) + ',' + f(b.y) + ' L' + f(c.x) + ',' + f(c.y) + '" fill="none" stroke="' + (color || INK) + '" stroke-width="2.5"/>';
  }
  /** two short ticks, one on each half of a segment: the visual proof that the middle point is a MIDPOINT */
  function tick2(X, Y, col) {
    var m = { x: (X.x + Y.x) / 2, y: (X.y + Y.y) / 2 }, d = unit(X, Y), n = { x: -d.y, y: d.x };
    function mk(Q) { return '<line x1="' + f(Q.x - n.x * 8) + '" y1="' + f(Q.y - n.y * 8) + '" x2="' + f(Q.x + n.x * 8) + '" y2="' + f(Q.y + n.y * 8) + '" stroke="' + col + '" stroke-width="3"/>'; }
    return mk({ x: m.x - d.x * 22, y: m.y - d.y * 22 }) + mk({ x: m.x + d.x * 22, y: m.y + d.y * 22 });
  }
  /** one short tick across the middle of a segment (equal sides in the small summary cell) */
  function tick1(X, Y, col) {
    var m = { x: (X.x + Y.x) / 2, y: (X.y + Y.y) / 2 }, d = unit(X, Y), n = { x: -d.y, y: d.x };
    return '<line x1="' + f(m.x - n.x * 7) + '" y1="' + f(m.y - n.y * 7) + '" x2="' + f(m.x + n.x * 7) + '" y2="' + f(m.y + n.y * 7) + '" stroke="' + col + '" stroke-width="3"/>';
  }
  function wedge(V, Uv, X, r, color) {
    var a1 = Math.atan2(Uv.y - V.y, Uv.x - V.x), a2 = Math.atan2(X.y - V.y, X.x - V.x), d = a2 - a1;
    while (d <= -Math.PI) d += 2 * Math.PI;
    while (d > Math.PI) d -= 2 * Math.PI;
    var s0 = d > 0 ? a1 : a2, s1 = s0 + Math.abs(d);
    var p0 = { x: V.x + r * Math.cos(s0), y: V.y + r * Math.sin(s0) }, p1 = { x: V.x + r * Math.cos(s1), y: V.y + r * Math.sin(s1) };
    return '<path d="M' + f(V.x) + ',' + f(V.y) + ' L' + f(p0.x) + ',' + f(p0.y) + ' A' + r + ',' + r + ' 0 0 1 ' + f(p1.x) + ',' + f(p1.y) + ' Z" fill="' + color + '" fill-opacity="0.28" stroke="' + color + '" stroke-width="2.5"/>';
  }
  function poly(a, b, c, fill) {
    return '<polygon points="' + f(a.x) + ',' + f(a.y) + ' ' + f(b.x) + ',' + f(b.y) + ' ' + f(c.x) + ',' + f(c.y) + '" fill="' + (fill || PURPLE) + '" fill-opacity="0.07"/>';
  }
  /** the base triangle, its three corners named, and (optionally) a bigger card for the pin */
  function frame(a, b, c, cols) {
    var A = P(a), B = P(b), C = P(c), s = poly(A, B, C, cols && cols.fill);
    s += ln(A, B, INK, 4) + ln(B, C, INK, 4) + ln(C, A, INK, 4);
    s += L(A.x, A.y - 14, 'A', INK, 24) + L(B.x - 22, B.y + 22, 'B', INK, 24) + L(C.x + 22, C.y + 22, 'C', INK, 24);
    return s;
  }

  /* ================= figures ================= */

  /* Hook: a cardboard triangle balanced on one needle tip, at G (SGK opening situation, H.9.26) */
  var figHook = (function () {
    var g = P(G), s = frame(TA, TB, TC, { fill: ORANGE });
    /* needle: apex exactly on G, shaft straight down to a base below BC */
    s += '<path d="M' + f(g.x) + ',' + f(g.y) + ' L' + f(g.x - 11) + ',' + f(g.y + 26) + ' L' + f(g.x + 11) + ',' + f(g.y + 26) + ' Z" fill="' + MUTED + '"/>';
    s += ln({ x: g.x, y: g.y + 26 }, { x: g.x, y: 258 }, MUTED, 7);
    s += '<path d="M' + f(g.x - 46) + ',272 L' + f(g.x + 46) + ',272 L' + f(g.x + 30) + ',258 L' + f(g.x - 30) + ',258 Z" fill="' + MUTED + '"/>';
    s += dot(g, 7, RED) + L(g.x - 26, g.y - 8, '?', RED, 34);
    return pic(s);
  })();

  /* Definition of a median: AM with M the midpoint of BC (ticks on both halves) */
  var picMedDef = (function () {
    var a = P(TA), b = P(TB), c = P(TC), m = P(M), s = frame(TA, TB, TC);
    s += tick2(b, m, PURPLE) + tick2(m, c, PURPLE);
    s += ln(a, m, PURPLE, 5) + dot(m, 6, PURPLE);
    s += L(m.x + 4, m.y + 34, 'M', PURPLE, 24);
    return pic(s);
  })();

  /* The three medians meet: G */
  var picThreeMed = (function () {
    var s = frame(TA, TB, TC);
    var a = P(TA), b = P(TB), c = P(TC), m = P(M), n = P(N), p = P(Pp), g = P(G);
    s += tick2(b, m, PURPLE) + tick2(c, n, PURPLE) + tick2(a, p, PURPLE);
    s += ln(a, m, PURPLE, 4) + ln(b, n, PURPLE, 4) + ln(c, p, PURPLE, 4);
    s += dot(m, 5, PURPLE) + dot(n, 5, PURPLE) + dot(p, 5, PURPLE);
    s += L(m.x, m.y + 30, 'M', PURPLE, 22) + L(n.x + 26, n.y - 6, 'N', PURPLE, 22) + L(p.x - 24, p.y - 6, 'P', PURPLE, 22);
    s += dot(g, 8, RED) + L(g.x + 34, g.y + 10, 'G', RED, 26);
    return pic(s);
  })();

  /* A different (obtuse) triangle: two medians BN, CP find G; the third, AM (dashed), passes through it too */
  var OA = { x: 10.5, y: 4 };
  var picTwoMed = (function () {
    var s = frame(OA, TB, TC);
    var a = P(OA), b = P(TB), c = P(TC), m = P(mid(TB, TC)), n = P(mid(TC, OA)), p = P(mid(OA, TB)), g = P(centroid(OA, TB, TC));
    s += ln(b, n, PURPLE, 4) + ln(c, p, PURPLE, 4) + ln(a, m, PURPLE, 3, '8 6');
    s += dot(m, 5, PURPLE) + dot(n, 5, PURPLE) + dot(p, 5, PURPLE);
    s += L(m.x, m.y + 30, 'M', PURPLE, 22) + L(n.x + 22, n.y + 4, 'N', PURPLE, 22) + L(p.x - 6, p.y - 14, 'P', PURPLE, 22);
    s += dot(g, 8, RED) + L(g.x + 16, g.y + 30, 'G', RED, 26);
    return pic(s);
  })();

  /* The 2 : 1 split, read off the same median AM: thirds marked with ticks */
  var picThirds = (function () {
    var a = P(TA), m = P(M), g = P(G), s = '';
    s += ln(a, m, PURPLE, 10);
    /* thirds of the segment A-M, computed not typed */
    var t1 = { x: a.x + (m.x - a.x) / 3, y: a.y + (m.y - a.y) / 3 }, t2 = { x: a.x + 2 * (m.x - a.x) / 3, y: a.y + 2 * (m.y - a.y) / 3 };
    [t1, t2].forEach(function (q) {
      var n = { x: -(m.y - a.y), y: m.x - a.x }, nn = Math.hypot(n.x, n.y) || 1;
      s += '<line x1="' + f(q.x - n.x / nn * 11) + '" y1="' + f(q.y - n.y / nn * 11) + '" x2="' + f(q.x + n.x / nn * 11) + '" y2="' + f(q.y + n.y / nn * 11) + '" stroke="#fff" stroke-width="4"/>';
    });
    var nrm = { x: -(m.y - a.y), y: m.x - a.x }, nl = Math.hypot(nrm.x, nrm.y) || 1, ux = nrm.x / nl, uy = nrm.y / nl;
    s += L(a.x + (t1.x - a.x) / 2 + ux * 30, a.y + (t1.y - a.y) / 2 + uy * 30, '1', INK, 26);
    s += L(t2.x + (m.x - t2.x) / 2 + ux * 30, t2.y + (m.y - t2.y) / 2 + uy * 30, '1', INK, 26);
    s += L(t1.x + (t2.x - t1.x) / 2 - ux * 34, t1.y + (t2.y - t1.y) / 2 - uy * 34, '1', INK, 26);
    s += L(a.x, a.y - 16, 'A', INK, 24) + L(m.x, m.y + 30, 'M', INK, 24);
    s += dot(g, 8, RED) + L(g.x - 30, g.y + 6, 'G', RED, 26);
    s += L(200, 44, 'GA = 2 GM', RED, 26);
    s += L(200, 84, 'GA / MA = 2/3', RED, 22);
    return pic(s);
  })();

  /* Definition of an angle bisector of a triangle: AD, with the two halves of angle A marked equal */
  var picBisDef = (function () {
    var s = frame(TA, TB, TC, { fill: GREEN });
    var a = P(TA), d = P(D), b = P(TB), c = P(TC);
    s += ln(a, d, GREEN, 5) + dot(d, 6, GREEN) + L(d.x - 2, d.y + 34, 'D', GREEN, 24);
    var bis = unit(a, d);
    /* the two half-angles: A->B and A->D, then A->D and A->C */
    s += wedge(a, b, { x: a.x + bis.x * 60, y: a.y + bis.y * 60 }, 40, BLUE);
    s += wedge(a, { x: a.x + bis.x * 60, y: a.y + bis.y * 60 }, c, 46, BLUE);
    return pic(s);
  })();

  /* The three bisectors meet at I, and I is equally far from the three sides (IH = IK = IL) */
  var picThreeBis = (function () {
    var s = frame(TA, TB, TC, { fill: GREEN });
    var a = P(TA), b = P(TB), c = P(TC), d = P(D), e = P(E), ff = P(F), i = P(I);
    s += ln(a, d, GREEN, 4) + ln(b, e, GREEN, 4) + ln(c, ff, GREEN, 4);
    s += dot(d, 5, GREEN) + dot(e, 5, GREEN) + dot(ff, 5, GREEN);
    s += L(d.x + 10, d.y + 28, 'D', GREEN, 22) + L(e.x + 27, e.y - 9, 'E', GREEN, 22) + L(ff.x - 26, ff.y - 6, 'F', GREEN, 22);
    /* the three distances, drawn as true perpendiculars */
    var Kh = P(foot(I, TC, TA)), Lh = P(foot(I, TA, TB)), Hh = P(foot(I, TB, TC));
    s += ln(i, Hh, BLUE, 3, '6 5') + rightMark(Hh, i, c, 11, BLUE);
    s += ln(i, Kh, BLUE, 3, '6 5') + rightMark(Kh, i, c, 11, BLUE);
    s += ln(i, Lh, BLUE, 3, '6 5') + rightMark(Lh, i, a, 11, BLUE);
    s += dot(Hh, 4, BLUE) + dot(Kh, 4, BLUE) + dot(Lh, 4, BLUE);
    s += L(Hh.x - 12, Hh.y + 28, 'H', BLUE, 22) + L(Kh.x - 2, Kh.y - 19, 'K', BLUE, 22) + L(Lh.x - 26, Lh.y + 16, 'L', BLUE, 22);
    s += dot(i, 8, BLUE) + L(i.x + 28, i.y + 31, 'I', BLUE, 26);
    return pic(s);
  })();

  /* THE contrast figure: same triangle, both points, and the gap between them */
  var picTwoPoints = (function () {
    var s = frame(TA, TB, TC);
    var a = P(TA), b = P(TB), c = P(TC), m = P(M), d = P(D), e = P(E), g = P(G), i = P(I);
    s += ln(a, m, PURPLE, 4, '8 6');
    s += ln(a, d, GREEN, 4) + ln(b, e, GREEN, 4);
    s += ln(g, i, ORANGE, 3, '5 5');
    s += dot(g, 8, RED) + L(g.x + 34, g.y + 12, 'G', RED, 26);
    s += dot(i, 8, BLUE) + L(i.x - 30, i.y - 14, 'I', BLUE, 26);
    s += L(d.x + 4, d.y + 32, 'D', GREEN, 22) + L(m.x + 26, m.y + 32, 'M', PURPLE, 22) + L(e.x + 26, e.y - 8, 'E', GREEN, 22);
    return pic(s);
  })();

  /* A point that is only the crossing of two bisectors: is it the centroid? (the question the batch asked for) */
  var picIsItCentroid = (function () {
    var s = frame(TA, TB, TC, { fill: GREEN });
    var a = P(TA), b = P(TB), c = P(TC), d = P(D), e = P(E), i = P(I);
    s += ln(a, d, GREEN, 5) + ln(b, e, GREEN, 5);
    s += dot(d, 5, GREEN) + dot(e, 5, GREEN);
    s += dot(i, 9, BLUE) + L(i.x + 30, i.y + 16, '?', BLUE, 32);
    return pic(s);
  })();

  /* Isosceles at A: the crossing of the three bisectors lies ON the median from A (SGK Example 2) */
  var picIsosc = (function () {
    var s = frame(IA_, IB_, IC_, { fill: GREEN });
    var a = P(IA_), m = P(IMED), i = P(IINC), b = P(IB_), c = P(IC_);
    s += tick2(b, m, PURPLE) + tick2(m, c, PURPLE);
    s += ln(a, m, PURPLE, 5);
    s += ln(a, i, GREEN, 4) + ln(b, i, GREEN, 4) + ln(c, i, GREEN, 4);
    s += dot(i, 8, BLUE) + L(i.x - 20, i.y - 12, 'I', BLUE, 26);
    s += L(m.x, m.y + 32, 'M', PURPLE, 24);
    return pic(s);
  })();

  /* Equilateral: the one case where the two points really do fall together */
  var picEquil = (function () {
    var s = frame(EQA, EQB, EQC, { fill: PURPLE });
    var a = P(EQA), b = P(EQB), c = P(EQC), g = P(EQG);
    s += ln(a, P(mid(EQB, EQC)), PURPLE, 4) + ln(b, P(mid(EQC, EQA)), PURPLE, 4) + ln(c, P(mid(EQA, EQB)), PURPLE, 4);
    s += ln(b, P(bisFoot(EQB, EQC, EQA)), GREEN, 4, '7 6');
    s += ln({ x: 262, y: 158 }, g, ORANGE, 2) + dot(g, 9, ORANGE) + L(300, 160, 'G = I', ORANGE, 26);
    return pic(s);
  })();

  /* The whole lesson in one picture */
  var figMap = (function () {
    var s = '', boxW = 182, boxH = 104;
    function box(x, y, inner) {
      return '<rect x="' + x + '" y="' + y + '" width="' + boxW + '" height="' + boxH + '" rx="12" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>' + inner;
    }
    /** Fit the model triangle (a,b,c) plus all its special points into a rect, leaving room for labels. */
    function fit(a, b, c, x, y) {
      var pts = [a, b, c, mid(b, c), mid(c, a), mid(a, b), centroid(a, b, c), incenter(a, b, c)];
      var xs = pts.map(function (p) { return p.x; }), ys = pts.map(function (p) { return p.y; });
      var w = Math.max.apply(null, xs) - Math.min.apply(null, xs), hh = Math.max.apply(null, ys) - Math.min.apply(null, ys);
      var k = Math.min(64 / w, 60 / hh);
      var cxm = (Math.max.apply(null, xs) + Math.min.apply(null, xs)) / 2, cym = (Math.max.apply(null, ys) + Math.min.apply(null, ys)) / 2;
      return function (p) { return { x: x + 48 + (p.x - cxm) * k, y: y + 54 - (p.y - cym) * k }; };
    }
    function outline(a, b, c, q, fill) {
      var A = q(a), B = q(b), C = q(c);
      return '<polygon points="' + f(A.x) + ',' + f(A.y) + ' ' + f(B.x) + ',' + f(B.y) + ' ' + f(C.x) + ',' + f(C.y) + '" fill="' + fill + '" fill-opacity="0.12" />' +
        ln(A, B, INK, 3) + ln(B, C, INK, 3) + ln(C, A, INK, 3);
    }
    s += T(200, 32, 'Một tam giác, hai điểm', 'One triangle, two points', { size: 24, weight: 800, fill: INK });
    var y0 = 62;
    /* 1. medians -> G at 2/3 */
    (function () {
      var q = fit(TA, TB, TC, 14, y0);
      var o = outline(TA, TB, TC, q, PURPLE);
      o += ln(q(TA), q(M), PURPLE, 3) + ln(q(TB), q(N), PURPLE, 3) + ln(q(TC), q(Pp), PURPLE, 3);
      o += dot(q(G), 5, RED) + L(150, y0 + 44, 'G', RED, 24) + L(150, y0 + 74, '2/3', RED, 22);
      s += box(14, y0, o);
    })();
    /* 2. bisectors -> I, three equal distances */
    (function () {
      var q = fit(TA, TB, TC, 204, y0);
      var o = outline(TA, TB, TC, q, GREEN);
      o += ln(q(TA), q(D), GREEN, 3) + ln(q(TB), q(E), GREEN, 3) + ln(q(TC), q(F), GREEN, 3);
      o += dot(q(I), 5, BLUE) + L(338, y0 + 44, 'I', BLUE, 24) + L(338, y0 + 74, '= = =', BLUE, 22);
      s += box(204, y0, o);
    })();
    /* 3. the same triangle keeps both points, apart */
    (function () {
      var q = fit(TA, TB, TC, 14, y0 + boxH + 12);
      var o = outline(TA, TB, TC, q, GREY);
      o += ln(q(G), q(I), ORANGE, 3, '4 4') + dot(q(G), 5, RED) + dot(q(I), 5, BLUE);
      o += L(150, y0 + boxH + 44, 'G', RED, 22) + L(150, y0 + boxH + 74, 'I', BLUE, 22) + L(150, y0 + boxH + 98, 'G ≠ I', INK, 22);
      s += box(14, y0 + boxH + 12, o);
    })();
    /* 4. equilateral: the two points merge into one */
    (function () {
      var q = fit(EQA, EQB, EQC, 204, y0 + boxH + 12);
      var o = outline(EQA, EQB, EQC, q, ORANGE);
      o += ln(q(EQA), q(mid(EQB, EQC)), PURPLE, 3);
      /* three equal sides, shown by matching tick pairs, so no words are needed here */
      o += tick1(q(EQA), q(EQB), INK) + tick1(q(EQB), q(EQC), INK) + tick1(q(EQC), q(EQA), INK);
      o += dot(q(EQG), 6, ORANGE) + L(338, y0 + boxH + 44, 'G = I', ORANGE, 22);
      s += box(204, y0 + boxH + 12, o);
    })();
    return pic(s, 296);
  })();

  /* ================= lesson ================= */
  function search(q) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q); }

  /* ---------- Added 10/12/2026 (idea only from Illustrative Mathematics 9–12 Geometry, v3, CC BY 4.0; words and picture our own) ---------- */
  /* apply: wooden board A(180, 32) B(76, 182) C(324, 182); M = midpoint of BC; G = A + 2/3 (M − A) = (193.3, 132) is the drill hole */
  var picBoardHole = (function () {
    var A = { x: 180, y: 32 }, B = { x: 76, y: 182 }, C = { x: 324, y: 182 }, Mb = mid(B, C), Gb = { x: A.x + 2 / 3 * (Mb.x - A.x), y: A.y + 2 / 3 * (Mb.y - A.y) };
    var u = unit(A, Gb), n = { x: -u.y * 16, y: u.x * 16 };
    function tk(p, q) { var m = mid(p, q), v = unit(p, q); return ln({ x: m.x - v.y * 8, y: m.y + v.x * 8 }, { x: m.x + v.y * 8, y: m.y - v.x * 8 }, INK, 3); }
    var s = '<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="220" rx="16" fill="#f8fafc"/>';
    s += '<polygon class="board" points="180,32 76,182 324,182" fill="#fef3c7" stroke="#b45309" stroke-width="4" stroke-linejoin="round"/>';
    s += '<line class="median-am" x1="' + A.x + '" y1="' + A.y + '" x2="' + Mb.x + '" y2="' + Mb.y + '" stroke="' + PURPLE + '" stroke-width="3.5" stroke-dasharray="9 6"/>';
    s += tk(B, Mb) + tk(Mb, C);
    s += ln({ x: A.x + n.x, y: A.y + n.y }, { x: Gb.x + n.x, y: Gb.y + n.y }, ORANGE, 3) +
      ln({ x: A.x + n.x * 0.5, y: A.y + n.y * 0.5 }, { x: A.x + n.x * 1.5, y: A.y + n.y * 1.5 }, ORANGE, 3) +
      ln({ x: Gb.x + n.x * 0.5, y: Gb.y + n.y * 0.5 }, { x: Gb.x + n.x * 1.5, y: Gb.y + n.y * 1.5 }, ORANGE, 3);
    s += '<circle class="hole-g" cx="' + f(Gb.x) + '" cy="' + f(Gb.y) + '" r="6" fill="' + INK + '"/><circle cx="' + Mb.x + '" cy="' + Mb.y + '" r="4.5" fill="' + PURPLE + '"/>';
    s += L(180, 24, 'A', INK, 20) + L(62, 196, 'B', INK, 20) + L(338, 196, 'C', INK, 20) + L(200, 206, 'M', PURPLE, 20) + L(210, 132, 'G', INK, 20, 'start');
    s += L(134, 86, '? cm', ORANGE, 18, 'end') + L(386, 40, 'AM = 15 cm', PURPLE, 18, 'end');
    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 'm7-triangle-medians-bisectors',
    version: 4,
    minutes: 34,
    summary: { vi: 'Vì sao miếng bìa tam giác chỉ cân bằng ở một điểm, và vì sao điểm đó không phải là giao điểm ba đường phân giác?', en: 'Why does a triangular cardboard balance on exactly one point - and why is that point not the crossing of the three angle bisectors?' },

    terms: [
      { vi: 'đường trung tuyến', en: 'median (of a triangle)', note: { vi: 'đoạn nối đỉnh với trung điểm cạnh đối diện', en: 'from a corner to the midpoint of the opposite side' } },
      { vi: 'trọng tâm', en: 'centroid', note: { vi: 'điểm chung của ba đường trung tuyến', en: 'the common point of the three medians' } },
      { vi: 'đường phân giác của tam giác', en: 'angle bisector of a triangle', note: { vi: 'đoạn AD, với D là nơi tia phân giác của góc A cắt cạnh BC', en: 'the segment AD, where D is the point at which the bisector ray of angle A meets BC' } },
      { vi: 'ba đường đồng quy', en: 'three concurrent lines', note: { vi: 'cùng đi qua một điểm', en: 'all passing through one point' } },
      { vi: 'trung điểm', en: 'midpoint', note: { vi: 'điểm chia đoạn thẳng thành hai phần bằng nhau', en: 'the point that splits a segment in two equal parts' } },
      { vi: 'cách đều ba cạnh', en: 'equidistant from the three sides', note: { vi: 'khoảng vuông góc tới mỗi cạnh bằng nhau', en: 'the perpendicular distance to each side is the same' } },
      { vi: 'tam giác cân', en: 'isosceles triangle' },
      { vi: 'tam giác đều', en: 'equilateral triangle' },
      { vi: 'tia phân giác của một góc', en: 'bisector ray of an angle', note: { vi: 'mọi điểm trên nó cách đều hai cạnh góc', en: 'every point on it is equally far from the two arms' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Trọng tâm: điểm cân bằng, cách đỉnh 2/3 trung tuyến', en: 'The centroid: balance point, 2/3 along a median' },
        url: 'https://www.youtube.com/watch?v=9upiS9Ci99o' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Ba đường phân giác gặp tại điểm cách đều ba cạnh', en: 'Three angle bisectors meet at a point equally far from the sides' },
        url: 'https://www.youtube.com/watch?v=BeMqoYJRYx0' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Vẽ đường trung tuyến của tam giác', en: 'Drawing a median of a triangle' },
        url: 'https://www.youtube.com/watch?v=1o0YvQUqHw8' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Medians, centroid and the 2 : 1 rule (tiếng Anh)', en: 'Medians, centroid and the 2 : 1 rule' },
        url: search('triangle medians centroid 2:1 ratio') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Angle bisectors and the incenter (tiếng Anh)', en: 'Angle bisectors and the incenter' },
        url: search('triangle angle bisectors incenter equidistant from sides') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: { vi: 'Một miếng bìa hình tam giác đặt thăng bằng trên đầu một cái ghim nhọn, ở đúng một điểm G. Con cắt một tam giác bằng giấy rồi tự tìm điểm đó. Có bạn bảo: "Đó là chỗ hai đường phân giác cắt nhau."', en: 'A triangular cardboard balances on the tip of one pin, at a single point G. Cut a triangle out of paper and try to find it. A classmate says: "That point is where two angle bisectors cross."' },
        figure: { svg: figHook, alt: { vi: 'Tam giác ABC nằm ngang, bên dưới có một mũi nhọn dựng đứng chạm đúng vào một điểm G bên trong tam giác. Tại G có dấu hỏi.', en: 'Triangle ABC lying flat, with an upright needle below it touching exactly one point G inside the triangle. A question mark sits at G.' } },
        prompt: { vi: 'Điểm thăng bằng của miếng bìa là điểm nào?', en: 'Which point makes the cardboard balance?' },
        options: [
          { text: { vi: 'Giao điểm hai đường phân giác.', en: 'The crossing of two angle bisectors.' } },
          { text: { vi: 'Giao điểm ba đường trung tuyến.', en: 'The crossing of the three medians.' } },
          { text: { vi: 'Trung điểm của một cạnh.', en: 'The midpoint of one side.' } }
        ],
        answer: 1,
        reveal: { vi: 'Điểm thăng bằng là **giao điểm ba đường trung tuyến**, gọi là **trọng tâm**. Giao điểm hai đường phân giác thường nằm chỗ khác, nên miếng bìa đặt lên nó sẽ nghiêng. Trong bài con sẽ thấy rõ hai điểm này trên cùng một tam giác.', en: 'The balancing point is **the crossing of the three medians**, called the **centroid**. The crossing of two angle bisectors usually sits elsewhere, so the board tips over on it. In this lesson you will see both points on the same triangle.' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Con kéo đỉnh A của tam giác. Nút "Ba đường trung tuyến" vẽ các đoạn từ đỉnh tới **trung điểm** cạnh đối; nút "Ba đường phân giác" vẽ các đoạn chia đôi góc ở đỉnh. Bảng số dưới hình luôn tính lại từ hình con đang xem, không phải số gõ sẵn.', en: 'Drag corner A. "Three medians" draws segments from each corner to the **midpoint** of the opposite side; "Three bisectors" draws the segments that halve each corner angle. The numbers under the picture are recomputed from the triangle you are looking at - they are not typed in.' },
        widget: 'm7-triangle-medians-bisectors/median-bisector-lab',
        tasks: [
          { id: 'medians', auto: true, text: { vi: 'Ở chế độ trung tuyến, đọc ba ô tỉ lệ. Mỗi ô bằng bao nhiêu, dù con kéo A đi đâu?', en: 'In median mode read the three ratio boxes. What does each one equal, wherever you drag A?' } },
          { id: 'bisector-eq', auto: true, text: { vi: 'Chuyển sang chế độ phân giác. Ba khoảng cách từ I tới ba cạnh có bằng nhau không?', en: 'Switch to bisector mode. Are the three distances from I to the three sides equal?' } },
          { id: 'compare', auto: true, text: { vi: 'Bấm "So sánh hai điểm G và I". Trên tam giác con đang xem, G và I có trùng nhau không?', en: 'Press "Compare the two points G and I". On the triangle you see, do G and I fall together?' } },
          { id: 'equal-side', auto: true, text: { vi: 'Bấm "Đưa về tam giác đều" rồi so sánh lại. Lần này thế nào?', en: 'Press "Make it equilateral" and compare again. What happens now?' } }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'chain', title: { vi: 'Ba trung tuyến gặp nhau ở đâu? (Định lí 1)', en: 'Where do the three medians meet? (Theorem 1)' }, items: [
            { svg: picMedDef, alt: { vi: 'Tam giác ABC với M là trung điểm BC (hai vạch bằng nhau trên BM và MC), đoạn AM tô tím.', en: 'Triangle ABC with M the midpoint of BC (two equal tick marks on BM and MC); segment AM is purple.' },
              text: { vi: 'Nối đỉnh A với trung điểm M của BC. Đoạn AM là **đường trung tuyến** ứng với cạnh BC.', en: 'Join corner A to M, the midpoint of BC. AM is the **median** to side BC.' } },
            { svg: picThreeMed, alt: { vi: 'Tam giác ABC vẽ ba đường trung tuyến AM, BN, CP cả ba gặp nhau tại điểm G tô đỏ.', en: 'Triangle ABC with its three medians AM, BN, CP, all meeting at the red point G.' },
              text: { vi: 'Vẽ thêm BN và CP. Ba đường cùng đi qua một điểm G. Mỗi tam giác có **ba** trung tuyến.', en: 'Add BN and CP. All three pass through one point G. Every triangle has **three** medians.' } },
            { svg: picThirds, alt: { vi: 'Đoạn AM được chia ba phần bằng nhau bởi hai vạch; G nằm ở vạch thứ hai tính từ A, tức vạch gần M. Ghi GA = 2 GM và GA/MA = 2/3.', en: 'Segment AM is split into three equal parts by two marks; G sits on the second mark counting from A, the one nearer M. It reads GA = 2 GM and GA/MA = 2/3.' },
              text: { vi: 'Chia AM thành ba phần bằng nhau: GA chiếm **2 phần**, GM chiếm **1 phần**. Vậy GA = 2/3 AM và GA = 2GM.', en: 'Split AM into three equal parts: GA takes **2 parts**, GM takes **1 part**. So GA = 2/3 AM and GA = 2 GM.' } },
            { svg: picTwoMed, alt: { vi: 'Một tam giác tù khác: hai trung tuyến BN, CP cắt nhau tại G đỏ; trung tuyến thứ ba AM vẽ nét đứt cũng đi qua G.', en: 'A different, obtuse triangle: medians BN and CP cross at the red point G; the third median AM, dashed, also passes through G.' },
              text: { vi: 'Định lí 1 đúng với **mọi** tam giác, kể cả tam giác tù. Nên chỉ cần vẽ hai trung tuyến là tìm được G.', en: 'Theorem 1 holds for **every** triangle, obtuse ones too. So two medians are enough to find G.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"G là trung điểm của đường trung tuyến."** Sai. G gần đỉnh hơn gần trung điểm: GA = 2·GM, không phải GA = GM. Trên hình 3, G nằm ở vạch chia thứ hai tính từ A.', en: '**"G is the midpoint of the median."** False. G is closer to the corner than to the midpoint: GA = 2 GM, not GA = GM. Look at the second third-mark from A.' } },
          { type: 'check', question: { id: 'c-mid', type: 'mcq',
            prompt: { vi: 'Tam giác ABC có trung tuyến AM và trọng tâm G. Phát biểu nào đúng?', en: 'AM is a median of triangle ABC and G is its centroid. Which statement is true?' },
            options: [
              { text: { vi: 'GM = MA / 3.', en: 'GM = MA / 3.' }, correct: true, feedback: { vi: 'AM chia ba phần, GA chiếm 2 nên GM chiếm 1: GM = MA/3.', en: 'AM is split in three, GA takes 2 parts, so GM takes 1: GM = MA/3.' } },
              { text: { vi: 'GM = MA / 2.', en: 'GM = MA / 2.' }, feedback: { vi: 'Đó là trung điểm. Khi đó GA = GM, trái với GA = 2GM mà con vừa đo trong widget.', en: 'That is a midpoint. Then GA = GM, which contradicts GA = 2 GM you just measured in the widget.' } },
              { text: { vi: 'GA = MA / 3.', en: 'GA = MA / 3.' }, feedback: { vi: 'Con đổi chỗ hai đoạn. GA là phần **từ đỉnh**, nên nó dài hơn: GA = 2·MA/3.', en: 'You swapped the two parts. GA runs **from the corner**, so it is the longer one: GA = 2 MA/3.' } }
            ],
            explain: { vi: 'Trên mỗi trung tuyến, đoạn từ đỉnh gấp đôi đoạn từ trung điểm.', en: 'On every median, the part from the corner is twice the part from the midpoint.' } } },

          { type: 'chain', title: { vi: 'Ba đường phân giác gặp nhau ở đâu?', en: 'Where do the three angle bisectors meet?' }, items: [
            { svg: picBisDef, alt: { vi: 'Tam giác ABC, đoạn AD chia góc A thành hai phần bằng nhau tô xanh và cam, D nằm trên BC.', en: 'Triangle ABC, segment AD splitting angle A into two equal parts shaded blue and orange, with D on BC.' },
              text: { vi: 'Tia phân giác của góc A cắt BC tại D. Đoạn AD là **đường phân giác** từ đỉnh A.', en: 'The bisector ray of angle A cuts BC at D. AD is the **bisector** from corner A.' } },
            { svg: picThreeBis, alt: { vi: 'Tam giác ABC với ba phân giác AD, BE, CF gặp nhau tại I tô xanh; từ I kẻ ba đoạn vuông góc ra ba cạnh, mỗi đoạn có dấu vuông góc.', en: 'Triangle ABC whose bisectors AD, BE, CF meet at the blue point I; three perpendiculars run from I to the three sides, each with a right-angle mark.' },
              text: { vi: 'Ba phân giác cùng qua I. I nằm trên tia phân giác của mỗi góc nên **cách đều hai cạnh** góc ấy.', en: 'All three bisectors pass through I. Since I lies on each angle\'s bisector ray, it is **equally far from the two arms** of that angle.' } },
            { svg: picIsosc, alt: { vi: 'Tam giác cân ABC tại A, trung tuyến AM tô tím đi qua điểm I là giao của ba phân giác.', en: 'Isosceles triangle ABC with AB = AC; the purple median AM passes through I, the crossing of the three bisectors.' },
              text: { vi: 'I cách đều ba cạnh: IH = IK = IL. Trong tam giác cân tại A, I nằm trên trung tuyến AM.', en: 'So IH = IK = IL: I is equally far from BC, CA and AB. In a triangle isosceles at A, I lies on the median AM.' } }
          ] },
          { type: 'figure', svg: picTwoPoints, alt: { vi: 'Cùng tam giác ABC: trung tuyến AM nét đứt tím, hai phân giác AD, BE xanh lá; G đỏ nằm trên AM, I xanh nằm ngoài AM, đoạn GI nét đứt cam.', en: 'The same triangle ABC: dashed purple median AM, green bisectors AD and BE; red G lies on AM, blue I lies off AM, joined by an orange dashed segment GI.' },
            caption: { vi: 'G nằm trên trung tuyến AM, còn I thì không.', en: 'G lies on the median AM; I does not.' } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Giao điểm ba đường phân giác chính là trọng tâm."** Sai với tam giác thường. Hình trên: G nằm trên trung tuyến AM, I nằm ngoài AM. Chỉ **tam giác đều** mới làm hai điểm trùng nhau.', en: '**"The crossing of the three bisectors is the centroid."** False for a general triangle. Above, G is on the median AM and I is off it. Only an **equilateral** triangle merges them.' } },
          { type: 'callout', kind: 'model', text: { vi: 'Hình vẽ chọn tam giác có G và I cách nhau rõ để con nhìn thấy. Ở nhiều tam giác khác, hai điểm nằm sát nhau đến mức trông như một, nhưng vẫn là hai điểm khác nhau.', en: 'The drawing picks a triangle where G and I are far enough apart to see. In many other triangles the two points sit so close they look like one, yet they are still two different points.' } },
          { type: 'check', question: { id: 'c-notcentroid', type: 'mcq',
            figure: { svg: picIsItCentroid, alt: { vi: 'Tam giác ABC vẽ hai đường phân giác AD và BE cắt nhau tại điểm tô xanh, điểm đó có dấu hỏi.', en: 'Triangle ABC with bisectors AD and BE crossing at a blue point marked with a question sign.' } },
            prompt: { vi: 'Bạn Nam vẽ hai đường phân giác rồi lấy giao điểm xanh này và nói: "Đây là trọng tâm tam giác ABC." Bạn ấy nói đúng không?', en: 'Nam drew two bisectors, took this blue crossing point and said: "This is the centroid of ABC." Is Nam right?' },
            options: [
              { text: { vi: 'Không, đó là điểm cách đều ba cạnh.', en: 'No, that point is equidistant from the three sides.' }, correct: true, feedback: { vi: 'Giao điểm hai phân giác là I. Trọng tâm G phải nằm trên trung tuyến AM, tức thẳng hàng với A và trung điểm M.', en: 'The crossing of two bisectors is I. The centroid G must lie on the median AM, i.e. in line with A and the midpoint M.' } },
              { text: { vi: 'Đúng, giao điểm nào trong tam giác cũng là trọng tâm.', en: 'Yes, any crossing point in a triangle is the centroid.' }, feedback: { vi: 'Mỗi loại đường cho một điểm riêng: ba trung tuyến cho G, ba phân giác cho I (bài sau còn thêm đường trung trực, đường cao). Không phải giao điểm nào cũng là trọng tâm.', en: 'Each kind of line gives its own point: medians give G, bisectors give I (the next lesson adds perpendicular bisectors and altitudes). Not every crossing is the centroid.' } },
              { text: { vi: 'Đúng, vì hai đường phân giác cũng là hai đường trung tuyến.', en: 'Yes, because the two bisectors are also two medians.' }, feedback: { vi: 'Ở tam giác này, phân giác AD cắt BC tại D, không phải trung điểm M của BC. Phân giác chỉ trùng trung tuyến trong trường hợp đặc biệt, như tam giác cân.', en: 'In this triangle the bisector AD meets BC at D, not at the midpoint M. A bisector matches a median only in special cases, such as an isosceles triangle.' } }
            ],
            explain: { vi: 'Muốn có trọng tâm phải vẽ **trung tuyến** (đỉnh tới trung điểm), không phải phân giác.', en: 'To get the centroid, draw the **medians** (corner to midpoint), not the bisectors.' } } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: { vi: 'Sơ đồ bốn ô: ô 1 tam giác với ba trung tuyến tím và điểm G đỏ kèm chữ 2/3; ô 2 tam giác với ba phân giác xanh và điểm I kèm ba dấu bằng; ô 3 cùng tam giác vẽ cả G đỏ và I xanh nối bằng nét đứt cam, ghi G ≠ I; ô 4 tam giác đều với một điểm chung ghi G = I.', en: 'Four boxes: 1 a triangle with three purple medians, red G and the label 2/3; 2 a triangle with three green bisectors, point I and three equal signs; 3 the same triangle with both red G and blue I joined by an orange dashed line, labelled G ≠ I; 4 an equilateral triangle with one shared point labelled G = I.' },
          caption: { vi: 'Cả bài trong một hình.', en: 'The whole lesson in one picture.' } },
        keyPoints: [
          { svg: picMedDef, alt: { vi: 'Đoạn AM nối đỉnh A với trung điểm M của BC.', en: 'Segment AM joins corner A to M, the midpoint of BC.' },
            text: { vi: 'Trung tuyến: đỉnh tới trung điểm cạnh đối.', en: 'A median runs from a corner to that midpoint.' } },
          { svg: picThreeMed, alt: { vi: 'Ba trung tuyến cùng qua G.', en: 'Three medians meet at G.' },
            text: { vi: 'Ba trung tuyến đồng quy tại trọng tâm G.', en: 'The three medians meet at the centroid G.' } },
          { svg: picThirds, alt: { vi: 'Trên AM, GA chiếm hai phần, GM chiếm một phần.', en: 'On AM, GA is two parts and GM is one part.' },
            text: { vi: 'GA = 2/3 AM, tức GA gấp đôi GM.', en: 'GA = 2/3 of AM, so GA is twice GM.' } },
          { svg: picBisDef, alt: { vi: 'Đoạn AD chia đôi góc A.', en: 'Segment AD halves angle A.' },
            text: { vi: 'Phân giác của tam giác chia đôi góc ở đỉnh.', en: 'A bisector halves the corner angle.' } },
          { svg: picThreeBis, alt: { vi: 'Ba phân giác cùng qua I, I cách đều ba cạnh.', en: 'Three bisectors meet at I; I is equally far from the three sides.' },
            text: { vi: 'Ba phân giác đồng quy tại điểm cách đều ba cạnh.', en: 'The bisectors meet at a point equidistant from all sides.' } },
          { svg: picTwoPoints, alt: { vi: 'Cùng một tam giác vẽ cả G đỏ và I xanh, hai điểm tách rời nhau.', en: 'The same triangle showing both red G and blue I, well apart.' },
            text: { vi: 'Trọng tâm ≠ giao điểm ba phân giác.', en: 'Centroid is not the bisector crossing.' } }
        ],
        links: [
          { lesson: 'm7-congruent-triangles', note: { vi: 'Trường hợp c.g.c ở bài đó sẽ giúp con giải thích một tính chất của tam giác cân trong bài này.', en: 'The SAS case from that lesson helps explain a property of isosceles triangles here.' } },
          { lesson: 'm7-triangle-sides', note: { vi: 'Cùng Chương IX: bài trước xét ba cạnh và góc đối diện; bài này xét các đoạn nối một đỉnh với cạnh đối diện.', en: 'Same Chapter IX: the previous lesson studied the sides and opposite angles; this one studies segments from a corner to the opposite side.' } },
          { lesson: 'm7-angles', note: { vi: 'Đường phân giác của tam giác dựng từ tia phân giác của một góc, đã học ở bài Góc kề bù và góc đối đỉnh.', en: 'A triangle bisector comes from the bisector ray of an angle, which you met in the angles lesson.' } }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'q-median-def', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Đoạn thẳng AM là đường trung tuyến của tam giác ABC khi nào?', en: 'When is segment AM a median of triangle ABC?' },
            options: [
              { text: { vi: 'M là trung điểm của BC.', en: 'M is the midpoint of BC.' }, correct: true, feedback: { vi: 'Đúng: trung tuyến nối đỉnh với **trung điểm cạnh đối diện**.', en: 'Right: a median joins a corner to the **midpoint of the opposite side**.' } },
              { text: { vi: 'AM vuông góc với BC.', en: 'AM is perpendicular to BC.' }, feedback: { vi: 'Trung tuyến không cần vuông góc với BC; nó chỉ cần đi tới trung điểm. Đoạn vuông góc là **đường cao**, học ở bài sau.', en: 'A median need not be perpendicular to BC; it only has to reach the midpoint. The perpendicular one is the **altitude**, in the next lesson.' } },
              { text: { vi: 'AM chia góc A thành hai phần bằng nhau.', en: 'AM splits angle A into two equal parts.' }, feedback: { vi: 'Chia đôi góc là **đường phân giác**. Trung tuyến nhìn vào cạnh, không nhìn vào góc.', en: 'Halving the angle describes a **bisector**. A median looks at the side, not at the angle.' } },
              { text: { vi: 'MA = MB.', en: 'MA = MB.' }, feedback: { vi: 'MA = MB không bắt M nằm giữa B và C. Điều cần là M nằm trên BC và MB = MC.', en: 'MA = MB does not put M halfway between B and C. What is needed is M on BC with MB = MC.' } }
            ],
            explain: { vi: 'Trung tuyến được nhận ra bằng hai vạch bằng nhau trên cạnh đối diện.', en: 'You recognise a median by the two equal tick marks it leaves on the opposite side.' } },

          { id: 'q-count', type: 'multi', kind: 'predict',
            prompt: { vi: 'Chọn **tất cả** phát biểu đúng về một tam giác không cân.', en: 'Choose **all** correct statements about a triangle that is not isosceles.' },
            options: [
              { text: { vi: 'Có đúng ba đường trung tuyến.', en: 'It has exactly three medians.' }, correct: true, feedback: { vi: 'Mỗi đỉnh một đường, nên có ba.', en: 'One from each corner, so there are three.' } },
              { text: { vi: 'Có đúng ba đường phân giác.', en: 'It has exactly three bisectors.' }, correct: true, feedback: { vi: 'Mỗi góc một tia phân giác cắt cạnh đối diện.', en: 'Each angle has one bisector ray cutting the opposite side.' } },
              { text: { vi: 'Trọng tâm trùng giao điểm ba phân giác.', en: 'Its centroid is the crossing of its bisectors.' }, feedback: { vi: 'Chỉ xảy ra khi tam giác **đều**. Tam giác thường thì hai điểm khác nhau.', en: 'That happens only when the triangle is **equilateral**. In a general triangle the points differ.' } },
              { text: { vi: 'Ba đường trung tuyến cắt nhau từng đôi một tại ba điểm khác nhau.', en: 'Its three medians pairwise meet in three different points.' }, feedback: { vi: 'Định lí 1 nói ba đường trung tuyến **cùng đi qua một điểm**.', en: 'Theorem 1 says the three medians **all pass through one point**.' } }
            ],
            explain: { vi: 'Đếm theo đỉnh: ba đỉnh thì ba trung tuyến, ba phân giác; mỗi họ chỉ có một điểm chung.', en: 'Count by corner: three corners give three medians and three bisectors; each family shares exactly one point.' } },

          { id: 'q-is-it-centroid', type: 'mcq', kind: 'find-error',
            figure: { svg: picIsItCentroid, alt: { vi: 'Tam giác ABC vẽ hai đường phân giác AD và BE gặp nhau tại một điểm xanh có dấu hỏi.', en: 'Triangle ABC with bisectors AD and BE meeting at a blue point with a question sign.' } },
            prompt: { vi: 'Bạn Hoa đánh dấu điểm xanh rồi bảo: "Mình vừa tìm được trọng tâm tam giác." Bạn Hoa sai ở đâu?', en: 'Hoa marks the blue point and says: "I have found the centroid of the triangle." Where is Hoa wrong?' },
            options: [
              { text: { vi: 'Bạn ấy mới vẽ phân giác, mà trọng tâm cần trung tuyến.', en: 'She drew bisectors, but a centroid needs medians.' }, correct: true, feedback: { vi: 'Đúng. Giao điểm các phân giác cách đều ba **cạnh**; trọng tâm là giao điểm các trung tuyến.', en: 'Right. The bisectors cross at the point equidistant from the three **sides**; the centroid is the crossing of the medians.' } },
              { text: { vi: 'Bạn ấy phải vẽ cả ba phân giác thì điểm mới đúng.', en: 'She would need all three bisectors for the point to be right.' }, feedback: { vi: 'Vẽ hai hay ba phân giác cũng ra cùng một điểm. Vấn đề là loại đường, không phải số lượng.', en: 'Two or three bisectors give the same point. The issue is the kind of line, not how many.' } },
              { text: { vi: 'Bạn ấy sai vì trọng tâm nằm ngoài tam giác.', en: 'She is wrong because the centroid lies outside the triangle.' }, feedback: { vi: 'Trọng tâm luôn nằm **trong** tam giác. Cái sai nằm ở chỗ đã dùng phân giác.', en: 'The centroid always lies **inside** the triangle. The mistake is using bisectors.' } }
            ],
            explain: { vi: 'Muốn tìm trọng tâm: vẽ hai trung tuyến. Muốn tìm điểm cách đều ba cạnh: vẽ hai phân giác.', en: 'For the centroid draw two medians. For the point equidistant from the sides draw two bisectors.' } },

          { id: 'q-ga', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Cho trọng tâm G và trung tuyến AM, biết GM = 2 cm. Tính GA (đơn vị cm).', en: 'G is the centroid and AM a median, with GM = 2 cm. Find GA (in cm).' },
            answer: 4, tolerance: 0.001, unit: { vi: 'cm', en: 'cm' },
            commonErrors: [
              { value: 2, feedback: { vi: 'Con coi G là trung điểm. Khi đó GA = GM = 2, nhưng đoạn từ đỉnh dài gấp đôi đoạn từ trung điểm.', en: 'You treated G as a midpoint, giving GA = GM = 2, but the median shows the corner part is twice as long.' } },
              { value: 3, feedback: { vi: 'Con cộng 2 + 1 thay vì nhân đôi; GA chỉ chiếm hai phần nên bằng 4 cm.', en: 'You added 2 + 1 instead of doubling; GA takes two parts, so it is 4 cm.' } },
              { value: 6, feedback: { vi: 'Con lấy 3·GM = 6, đó là độ dài cả AM. GA = 2·GM = 4.', en: '3 times GM = 6 is the whole median AM. GA = 2 GM = 4.' } }
            ],
            wrongFeedback: { vi: 'Nhớ: GA gấp đôi GM, không bằng GM và không bằng cả AM.', en: 'Remember: GA is twice GM - not equal to GM, and not the whole median.' },
            explain: { vi: 'GA = 2·GM = 2·2 = 4 cm; cả trung tuyến AM dài 6 cm.', en: 'GA = 2 GM = 2 · 2 = 4 cm; the whole median AM is 6 cm.' } },

          { id: 'q-equal-dist', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Điểm I là giao điểm ba đường phân giác của tam giác ABC. Khẳng định nào đúng?', en: 'I is the crossing of the three bisectors of triangle ABC. Which statement is true?' },
            options: [
              { text: { vi: 'I cách đều ba cạnh của tam giác.', en: 'I is equally far from the three sides.' }, correct: true, feedback: { vi: 'Đúng: I nằm trên tia phân giác của mỗi góc nên cách đều hai cạnh của góc đó.', en: 'Right: I is on each bisector ray, so it is equally far from that angle\'s two arms.' } },
              { text: { vi: 'I cách đều ba đỉnh của tam giác.', en: 'I is equally far from the three corners.' }, feedback: { vi: 'Định lí 2 nói I cách đều ba **cạnh**, không phải ba đỉnh. Điểm cách đều ba đỉnh là chuyện của đường trung trực (Bài 35, bài sau).', en: 'Theorem 2 says I is equally far from the three **sides**, not the corners. The point equally far from the corners belongs to perpendicular bisectors (Lesson 35, next).' } },
              { text: { vi: 'IA = IB = IC.', en: 'IA = IB = IC.' }, feedback: { vi: 'Đó lại là khoảng cách tới ba đỉnh. Ở hình này IA ngắn hơn IC rõ rệt.', en: 'That is a distance to corners again. In this picture IA is clearly shorter than IC.' } },
              { text: { vi: 'I là trung điểm của một trung tuyến.', en: 'I is the midpoint of one median.' }, feedback: { vi: 'Nói chung I không nằm trên trung tuyến, càng không phải trung điểm của nó. I được định nghĩa bằng phân giác.', en: 'In general I is not even on a median, let alone its midpoint. I is defined by the bisectors.' } }
            ],
            explain: { vi: 'Ba phân giác → điểm cách đều ba cạnh (Định lí 2). Điểm cách đều ba đỉnh thuộc về đường trung trực, học ở bài sau.', en: 'Bisectors give the point equally far from the sides (Theorem 2). The point equally far from the corners belongs to perpendicular bisectors, next lesson.' } },

          { id: 'q-two-points', type: 'mcq', kind: 'what-if',
            figure: { svg: picTwoPoints, alt: { vi: 'Cùng tam giác ABC, vẽ thêm trung tuyến AM nét đứt tím, hai phân giác AD, BE xanh lá; G chấm đỏ trên AM, I chấm xanh tại giao của AD và BE, đoạn GI nét đứt cam.', en: 'The same triangle ABC, with the dashed purple median AM, green bisectors AD and BE; red G on AM, blue I at the crossing of AD and BE, and an orange dashed segment GI.' } },
            prompt: { vi: 'Kéo đỉnh A lên cao dần. Điểm I và điểm G có dịch chuyển không, và chúng có trùng nhau không?', en: 'Drag corner A higher and higher. Do I and G move, and do they come together?' },
            options: [
              { text: { vi: 'Cả hai dịch, và vẫn khác nhau, trừ khi tam giác đều.', en: 'Both move and stay apart, unless the triangle is equilateral.' }, correct: true, feedback: { vi: 'Đúng. Trong widget, ô "Khoảng cách G–I" chỉ về 0 khi ba cạnh bằng nhau.', en: 'Right. In the widget, the "Distance G–I" box only reaches 0 when the three sides are equal.' } },
              { text: { vi: 'Chỉ I dịch, vì G gắn với cạnh đáy.', en: 'Only I moves, since G is tied to the base.' }, feedback: { vi: 'G là trung bình cộng ba đỉnh, nên thay đỉnh nào G cũng đổi chỗ.', en: 'G is the average of the three corners, so moving any corner moves G.' } },
              { text: { vi: 'Hai điểm luôn trùng nhau, hình vẽ chỉ do sai số.', en: 'The two points always coincide; the picture is just inaccurate.' }, feedback: { vi: 'Trong widget khoảng cách G–I khác 0 rõ ràng. Con bấm "Đưa về tam giác đều" sẽ thấy nó về 0.', en: 'The widget shows a clear non-zero G–I distance. Press "Make it equilateral" and watch it drop to 0.' } }
            ],
            explain: { vi: 'G và I chỉ trùng nhau khi tam giác đều (Vận dụng 2 trong SGK).', en: 'G and I coincide only in an equilateral triangle (Application 2 in the textbook).' } },

          { id: 'q-gn', type: 'numeric', kind: 'compute',
            prompt: { vi: 'BN là trung tuyến của tam giác ABC và trọng tâm G, biết BN = 7,5 cm. Tính GN (cm).', en: 'BN is a median of triangle ABC with centroid G, and BN = 7.5 cm. Find GN (in cm).' },
            answer: 2.5, tolerance: 0.001, unit: { vi: 'cm', en: 'cm' },
            commonErrors: [
              { value: 5, feedback: { vi: '5 cm là GB, phần từ đỉnh B tới G. Câu hỏi hỏi phần còn lại GN.', en: '5 cm is GB, the part from corner B to G. The question asks for the other part, GN.' } },
              { value: 3.75, feedback: { vi: 'Con chia đôi BN, tức coi G là trung điểm.', en: 'You halved BN, which treats G as a midpoint.' } }
            ],
            wrongFeedback: { vi: 'Chia BN thành 3 phần bằng nhau: GB chiếm 2 phần, GN chiếm 1 phần.', en: 'Split BN into 3 equal parts: GB takes 2 parts and GN takes 1 part.' },
            explain: { vi: 'GN = BN : 3 = 7,5 : 3 = 2,5 cm, còn GB = 2·GN = 5 cm.', en: 'GN = BN ÷ 3 = 7.5 ÷ 3 = 2.5 cm, and GB = 2 GN = 5 cm.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Hai điểm vừa học có mặt quanh con: điểm thăng bằng của miếng bìa, và điểm cách đều ba bức tường của một khu đất tam giác.', en: 'Both points show up around you: the balancing point of a cardboard, and the point equally far from three walls around a triangular plot.' },
        figure: { svg: picEquil, alt: { vi: 'Tam giác đều: ba trung tuyến tím và một phân giác nét đứt xanh cùng đi qua một điểm, ghi G = I.', en: 'An equilateral triangle: three purple medians and one dashed green bisector pass through one point, labelled G = I.' } },
        mission: { vi: 'Cắt một tam giác bất kì bằng bìa mỏng, vẽ hai trung tuyến bằng thước, đánh dấu giao điểm, rồi đặt miếng bìa lên đầu bút chì. Nếu bìa đứng thăng bằng, con đã tìm đúng trọng tâm.', en: 'Cut any triangle out of thin card, draw two medians with a ruler, mark their crossing, then balance the card on a pencil tip. If it stays level, you found the centroid.' },
        questions: [
          { id: 'q-board', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Muốn cân bằng một miếng bìa tam giác trên một đầu nhọn, con đặt đầu nhọn vào đâu?', en: 'To balance a triangular card on one point, where should the point go?' },
            options: [
              { text: { vi: 'Vào giao điểm hai trung tuyến.', en: 'On the crossing of two medians.' }, correct: true, feedback: { vi: 'Đó chính là trọng tâm G - điểm thăng bằng của miếng bìa đều.', en: 'That is the centroid G, the balancing point of a uniform card.' } },
              { text: { vi: 'Vào giao điểm hai phân giác.', en: 'On the crossing of two bisectors.' }, feedback: { vi: 'Điểm đó cách đều ba cạnh nhưng nói chung không trùng trọng tâm, nên miếng bìa sẽ nghiêng.', en: 'That point is equidistant from the sides but in general is not the centroid, so the card tips.' } },
              { text: { vi: 'Vào trung điểm của cạnh dài nhất.', en: 'On the midpoint of the longest side.' }, feedback: { vi: 'Đó là một điểm trên cạnh, miếng bìa sẽ lật ngay.', en: 'That point lies on the edge - the card tips over at once.' } }
            ],
            explain: { vi: 'Trọng tâm là điểm cân bằng, tìm được bằng hai trung tuyến.', en: 'The centroid is the balancing point, found with two medians.' } },

          { id: 'q-connect-isosceles', type: 'mcq', kind: 'connect',
            figure: { svg: picIsosc, alt: { vi: 'Tam giác cân ABC tại A với trung tuyến AM tím đi qua I là giao điểm ba phân giác.', en: 'Triangle ABC isosceles at A, whose purple median AM passes through I, the crossing of the three bisectors.' } },
            prompt: { vi: 'Vì sao trong tam giác **cân tại A**, giao điểm I của ba phân giác lại nằm trên trung tuyến AM?', en: 'Why does the crossing I of the bisectors lie on the median AM in a triangle **isosceles at A**?' },
            options: [
              { text: { vi: 'Vì △ABM = △ACM (c.g.c) nên BM = CM.', en: 'Because △ABM = △ACM (SAS), so BM = CM.' }, correct: true, feedback: { vi: 'Đúng: AB = AC, AM chung, góc BAM = góc CAM, nên △ABM = △ACM (c.g.c). Suy ra M là trung điểm BC.', en: 'Right: AB = AC, AM is shared and angle BAM = angle CAM, so the triangles are congruent (SAS). Hence M is the midpoint of BC.' } },
              { text: { vi: 'Vì điểm I là trung điểm đoạn AM.', en: 'Because point I is the midpoint of AM.' }, feedback: { vi: 'I nằm trên AM nhưng không chia đôi AM. Con thử đo lại trong hình.', en: 'I is on AM but does not bisect it. Measure again on the picture.' } },
              { text: { vi: 'Vì tam giác nào cũng có tính chất đó.', en: 'Because every triangle has this property.' }, feedback: { vi: 'Ở tam giác thường, I không nằm trên trung tuyến AM, như hình G ≠ I đã vẽ. Lí do ở đây là AB = AC.', en: 'In a general triangle I is not on the median AM, as the G ≠ I picture shows. The reason here is AB = AC.' } }
            ],
            explain: { vi: 'Gọi M là giao điểm của AI và BC (Ví dụ 2 SGK). Hai tam giác ABM, ACM bằng nhau theo c.g.c, nên AM là trung tuyến và I nằm trên nó.', en: 'Let M be where AI meets BC (textbook Example 2). Triangles ABM and ACM are congruent by SAS, so AM is a median and I lies on it.' } },

          { id: 'q-paint', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Bạn cần vạch trên sàn một điểm **cách đều ba bức tường** tạo thành một tam giác. Bạn nên dựng gì?', en: 'You must mark a floor point **equidistant from three walls** that form a triangle. What should you construct?' },
            options: [
              { text: { vi: 'Hai đường phân giác, lấy giao điểm.', en: 'Two bisectors, then their crossing.' }, correct: true, feedback: { vi: 'Giao điểm phân giác cách đều hai cạnh của mỗi góc, nên cách đều cả ba tường.', en: 'The bisector crossing is equally far from both arms of each angle, so it is equally far from all three walls.' } },
              { text: { vi: 'Hai đường trung tuyến, lấy giao điểm.', en: 'Two medians, then their crossing.' }, feedback: { vi: 'Trọng tâm không cách đều ba cạnh; nó chỉ chia trung tuyến theo tỉ lệ 2 : 1.', en: 'The centroid is not equidistant from the sides; it only splits medians in the ratio 2 : 1.' } },
              { text: { vi: 'Ba đoạn kẻ từ đỉnh tới trung điểm tường đối diện.', en: 'Three segments from corners to opposite midpoints.' }, feedback: { vi: 'Đó lại là trung tuyến. Con cần điểm cách đều **cạnh**, tức cần phân giác.', en: 'Those are medians again. A point equidistant from the **sides** comes from bisectors.' } }
            ],
            explain: { vi: 'Cách đều ba cạnh → phân giác. Cách đều ba đỉnh → đường trung trực (Bài 35, bài sau).', en: 'Equidistant from three sides: bisectors. Equidistant from three corners: perpendicular bisectors (Lesson 35, next).' } },

          { id: 'm7-tmb-apply-shelf-centroid', type: 'mcq', kind: 'real-world',
            figure: { svg: picBoardHole, alt: { vi: 'Tấm gỗ hình tam giác ABC có trung tuyến AM dài 15 cm và lỗ khoan trọng tâm G với khoảng cách AG đánh dấu hỏi.', en: 'A triangular wooden board ABC with median AM = 15 cm and centroid hole G with distance AG marked by a question mark.' } },
            prompt: { vi: 'Muốn treo thăng bằng tấm gỗ tam giác ABC tại trọng tâm G (minh hoạ), đo được trung tuyến AM = 15 cm. Phải khoan lỗ G trên AM cách A bao nhiêu cm?', en: 'To hang a triangular wooden board ABC balanced at its centroid G (illustrative), you measure median AM = 15 cm. How far from vertex A along AM should you drill hole G?' },
            options: [
              { text: { vi: '10 cm', en: '10 cm' }, correct: true, feedback: { vi: 'Đúng. Trọng tâm G cách đỉnh A một khoảng bằng 2/3 độ dài trung tuyến AM: AG = (2/3) · 15 = 10 cm.', en: 'Right. Centroid G lies 2/3 of the way from vertex A along AM: AG = (2/3) · 15 = 10 cm.' } },
              { text: { vi: '7,5 cm', en: '7.5 cm' }, feedback: { vi: '7,5 cm là trung điểm của AM (chia đôi 15 : 2). Trọng tâm G nằm gần cạnh đáy hơn, cách đỉnh A bằng (2/3) · 15 = 10 cm.', en: '7.5 cm is the midpoint of AM (15 ÷ 2). Centroid G sits closer to the base, at (2/3) · 15 = 10 cm from A.' } },
              { text: { vi: '5 cm', en: '5 cm' }, feedback: { vi: '5 cm là khoảng cách từ G đến trung điểm M (GM = (1/3) · 15), còn câu hỏi hỏi khoảng cách từ đỉnh A đến G (10 cm).', en: '5 cm is the distance from G to midpoint M (GM = 1/3 · 15), whereas the question asks for the distance from vertex A to G (10 cm).' } }
            ],
            explain: { vi: 'Trọng tâm G chia trung tuyến AM theo tỉ lệ AG = (2/3)AM = (2/3) · 15 = 10 cm (và GM = 5 cm).', en: 'Centroid G divides median AM so that AG = (2/3)AM = (2/3) · 15 = 10 cm (and GM = 5 cm).' } }
        ]
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'card-med', front: { vi: 'Đường trung tuyến của tam giác là gì?', en: 'What is a median of a triangle?' }, back: { vi: 'Đoạn nối một đỉnh với trung điểm cạnh đối diện. Mỗi tam giác có ba đường.', en: 'The segment from a corner to the midpoint of the opposite side. Every triangle has three.' } },
          { id: 'card-ratio', front: { vi: 'Trọng tâm chia một trung tuyến theo tỉ lệ nào?', en: 'In what ratio does the centroid split a median?' }, back: { vi: 'GA = 2/3 AM, suy ra GA = 2·GM. Phần gần đỉnh dài gấp đôi phần gần trung điểm.', en: 'GA = 2/3 of AM, so GA = 2 GM. The corner part is twice the midpoint part.' }, figure: { svg: picThirds, alt: { vi: 'AM chia ba phần, G ở vạch thứ hai tính từ A.', en: 'AM split in three, G on the second mark from A.' } } },
          { id: 'card-not-mid', front: { vi: 'Vì sao G không phải trung điểm của AM?', en: 'Why is G not the midpoint of AM?' }, back: { vi: 'Vì GA gấp đôi GM. Nếu G là trung điểm thì GA = GM, trái với định lí.', en: 'Because GA is twice GM. A midpoint would give GA = GM, contradicting the theorem.' } },
          { id: 'card-bis', front: { vi: 'Giao điểm ba đường phân giác có tính chất gì đặc biệt?', en: 'What special property does the crossing of the three bisectors have?' }, back: { vi: 'Nó cách đều ba cạnh của tam giác.', en: 'It is equally far from the three sides of the triangle.' }, figure: { svg: picThreeBis, alt: { vi: 'Từ I kẻ ba đoạn vuông góc ra ba cạnh.', en: 'Three perpendiculars from I to the three sides.' } } },
          { id: 'card-diff', front: { vi: 'Trọng tâm và giao điểm ba phân giác khác nhau thế nào?', en: 'How do the centroid and the bisector crossing differ?' }, back: { vi: 'Chúng là hai điểm khác nhau trên cùng tam giác. Chỉ khi tam giác đều thì mới trùng.', en: 'They are two different points of the same triangle, and only an equilateral triangle merges them.' }, figure: { svg: picTwoPoints, alt: { vi: 'Cùng tam giác vẽ cả G và I, tách nhau.', en: 'The same triangle with G and I apart.' } } },
          { id: 'card-howto', front: { vi: 'Chỉ bằng thước, làm sao tìm trọng tâm một miếng bìa tam giác?', en: 'With only a ruler, how do you find a cardboard triangle\'s centroid?' }, back: { vi: 'Đo trung điểm hai cạnh, kẻ hai trung tuyến, lấy giao điểm. Không cần vẽ đường phân giác.', en: 'Find the midpoints of two sides, draw those two medians and take their crossing. No bisector needed.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("m7-triangle-medians-bisectors", {
 "figures": {
  "q-median-def": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"74,178 186,36 334,178\" fill=\"#eff6ff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><line x1=\"186\" y1=\"36\" x2=\"204\" y2=\"178\" stroke=\"#2563eb\" stroke-width=\"3\"/><text x=\"186\" y=\"26\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">A</text><text x=\"56\" y=\"188\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">B</text><text x=\"350\" y=\"188\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">C</text><text x=\"204\" y=\"204\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#2563eb\">M</text></svg>",
   "alt": {
    "vi": "Tam giác ABC với đoạn AM nối từ đỉnh A xuống điểm M trên cạnh BC.",
    "en": "Triangle ABC with segment AM drawn from vertex A to point M on side BC."
   }
  },
  "q-ga": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"26,184 136,34 266,184\" fill=\"#eff6ff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><line x1=\"136\" y1=\"34\" x2=\"146\" y2=\"184\" stroke=\"#2563eb\" stroke-width=\"3\"/><circle cx=\"142.7\" cy=\"134.0\" r=\"6\" fill=\"#dc2626\"/><text x=\"136\" y=\"24\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">A</text><text x=\"16\" y=\"196\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">B</text><text x=\"278\" y=\"196\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">C</text><text x=\"146\" y=\"208\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">M</text><text x=\"122\" y=\"140\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">G</text><line x1=\"146\" y1=\"84\" x2=\"274\" y2=\"84\" stroke=\"#dc2626\" stroke-width=\"1.8\" stroke-dasharray=\"4,3\"/><text x=\"332\" y=\"91\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">GA = ?</text><line x1=\"152\" y1=\"158\" x2=\"262\" y2=\"158\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"4,3\"/><text x=\"330\" y=\"165\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">GM = 2 cm</text></svg>",
   "alt": {
    "vi": "Tam giác ABC có trung tuyến AM, trọng tâm G, đoạn GM = 2 cm và GA chấm hỏi.",
    "en": "Triangle ABC with median AM, centroid G, GM = 2 cm, and GA = ? cm."
   }
  },
  "q-equal-dist": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"74,184 196,36 332,184\" fill=\"#f0fdf4\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><line x1=\"74\" y1=\"184\" x2=\"198.4\" y2=\"125.3\" stroke=\"#059669\" stroke-width=\"2\"/><line x1=\"196\" y1=\"36\" x2=\"198.4\" y2=\"125.3\" stroke=\"#059669\" stroke-width=\"2\"/><line x1=\"332\" y1=\"184\" x2=\"198.4\" y2=\"125.3\" stroke=\"#059669\" stroke-width=\"2\"/><line x1=\"198.4\" y1=\"125.3\" x2=\"198.4\" y2=\"184.0\" stroke=\"#2563eb\" stroke-width=\"2.2\" stroke-dasharray=\"4,3\"/><line x1=\"198.4\" y1=\"125.3\" x2=\"153.1\" y2=\"88.0\" stroke=\"#2563eb\" stroke-width=\"2.2\" stroke-dasharray=\"4,3\"/><line x1=\"198.4\" y1=\"125.3\" x2=\"241.6\" y2=\"85.6\" stroke=\"#2563eb\" stroke-width=\"2.2\" stroke-dasharray=\"4,3\"/><circle cx=\"198.4\" cy=\"125.3\" r=\"6\" fill=\"#2563eb\"/><text x=\"196\" y=\"25\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">A</text><text x=\"58\" y=\"192\" text-anchor=\"end\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">B</text><text x=\"348\" y=\"192\" text-anchor=\"start\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">C</text><text x=\"216.4\" y=\"131.3\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">I</text><text x=\"220.4\" y=\"163.3\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">?</text></svg>",
   "alt": {
    "vi": "Tam giác ABC có ba đường phân giác cắt tại I và ba đoạn vuông góc nét đứt.",
    "en": "Triangle ABC with three angle bisectors meeting at I and dashed perpendiculars."
   }
  },
  "q-board": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"70,96 226,46 340,104\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"3\"/><polygon points=\"212,86 200,126 224,126\" fill=\"#fde047\" stroke=\"#b45309\" stroke-width=\"2\"/><rect x=\"200\" y=\"126\" width=\"24\" height=\"74\" fill=\"#f59e0b\" stroke=\"#b45309\" stroke-width=\"2\"/><circle cx=\"212\" cy=\"82\" r=\"6\" fill=\"#dc2626\"/><text x=\"238\" y=\"80\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#dc2626\">?</text></svg>",
   "alt": {
    "vi": "Miếng bìa tam giác đặt ngang trên đầu nhọn bút chì kèm dấu chấm hỏi.",
    "en": "Flat cardboard triangle balanced above a pencil tip with a question mark."
   }
  }
 },
 "cards": {
  "card-med": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"46,184 134,34 242,184\" fill=\"#eff6ff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><line x1=\"134\" y1=\"34\" x2=\"144\" y2=\"184\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><line x1=\"46\" y1=\"184\" x2=\"188\" y2=\"109\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"242\" y1=\"184\" x2=\"90\" y2=\"109\" stroke=\"#2563eb\" stroke-width=\"2\"/><circle cx=\"141\" cy=\"134\" r=\"6\" fill=\"#dc2626\"/><text x=\"134\" y=\"24\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">A</text><text x=\"144\" y=\"206\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">M</text><text x=\"158\" y=\"168\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">G</text><text x=\"314\" y=\"114\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#2563eb\">GA = 2/3 AM</text></svg>",
   "alt": {
    "vi": "Tam giác ABC có ba trung tuyến cắt tại trọng tâm G kèm công thức GA = 2/3 AM.",
    "en": "Triangle ABC with three medians intersecting at centroid G and GA = 2/3 AM."
   }
  }
 },
 "games": [
  {
   "step": "practice",
   "replace": null,
   "q": {
    "id": "p-centroid-incenter-sort",
    "type": "classify",
    "kind": "explain",
    "prompt": {
     "vi": "Xếp mỗi đặc điểm vào đúng điểm đặc biệt của tam giác: Trọng tâm G hay Giao điểm ba phân giác I.",
     "en": "Sort each property under the matching special point: Centroid G or Incentre I."
    },
    "explain": {
     "vi": "Trọng tâm G là giao ba trung tuyến (GA = 2/3 AM), còn giao điểm ba phân giác I thì cách đều ba cạnh tam giác.",
     "en": "Centroid G meets the three medians (GA = 2/3 AM), while incentre I meets the three bisectors and is equidistant from all sides."
    },
    "buckets": [
     {
      "id": "b1",
      "label": {
       "vi": "Trọng tâm G",
       "en": "Centroid G"
      }
     },
     {
      "id": "b2",
      "label": {
       "vi": "Giao điểm phân giác I",
       "en": "Incentre I"
      }
     }
    ],
    "items": [
     {
      "text": {
       "vi": "Giao điểm ba đường trung tuyến",
       "en": "Intersection of three medians"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"28,116 100,22 172,116\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><line x1=\"100\" y1=\"22\" x2=\"100\" y2=\"116\" stroke=\"#64748b\" stroke-width=\"2\"/><line x1=\"28\" y1=\"116\" x2=\"136\" y2=\"69\" stroke=\"#64748b\" stroke-width=\"2\"/><line x1=\"172\" y1=\"116\" x2=\"64\" y2=\"69\" stroke=\"#64748b\" stroke-width=\"2\"/><circle cx=\"100\" cy=\"85\" r=\"5\" fill=\"#1e293b\"/><text x=\"89\" y=\"70\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">G</text></svg>",
      "alt": {
       "vi": "Tam giác ABC có ba đường trung tuyến cắt nhau tại trọng tâm G.",
       "en": "Triangle ABC with three medians meeting at centroid G."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Trọng tâm G là giao điểm của ba đường trung tuyến nối đỉnh với trung điểm cạnh đối.",
       "en": "The centroid G is where the three medians meet."
      }
     },
     {
      "text": {
       "vi": "Cách đều ba cạnh tam giác",
       "en": "Equidistant from all three sides"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"28,116 100,22 172,116\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><line x1=\"100.0\" y1=\"80.5\" x2=\"100.0\" y2=\"116.0\" stroke=\"#64748b\" stroke-width=\"2.5\"/><line x1=\"100.0\" y1=\"80.5\" x2=\"71.8\" y2=\"58.8\" stroke=\"#64748b\" stroke-width=\"2.5\"/><line x1=\"100.0\" y1=\"80.5\" x2=\"128.2\" y2=\"58.8\" stroke=\"#64748b\" stroke-width=\"2.5\"/><circle cx=\"100.0\" cy=\"80.5\" r=\"5\" fill=\"#1e293b\"/><text x=\"116\" y=\"96\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">I</text></svg>",
      "alt": {
       "vi": "Tam giác có điểm I và ba đoạn vuông góc bằng nhau tới ba cạnh.",
       "en": "Triangle with point I and three equal perpendiculars to its three sides."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Giao điểm ba đường phân giác I cách đều ba cạnh của tam giác.",
       "en": "The incentre I is equidistant from all three sides."
      }
     },
     {
      "text": {
       "vi": "Cách đỉnh bằng 2/3 trung tuyến",
       "en": "At 2/3 median from vertex"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"30\" y1=\"74\" x2=\"170\" y2=\"74\" stroke=\"#64748b\" stroke-width=\"4\"/><circle cx=\"30\" cy=\"74\" r=\"5\" fill=\"#1e293b\"/><circle cx=\"124\" cy=\"74\" r=\"6\" fill=\"#1e293b\"/><circle cx=\"170\" cy=\"74\" r=\"5\" fill=\"#1e293b\"/><text x=\"30\" y=\"56\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">A</text><text x=\"124\" y=\"56\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">G</text><text x=\"170\" y=\"56\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">M</text><text x=\"78\" y=\"104\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1e293b\">2</text><text x=\"147\" y=\"104\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1e293b\">1</text></svg>",
      "alt": {
       "vi": "Đoạn trung tuyến AM có điểm G chia theo tỉ lệ 2 phần và 1 phần.",
       "en": "Median AM divided by G in a 2-to-1 ratio."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Trọng tâm G luôn cách mỗi đỉnh một khoảng bằng 2/3 độ dài đường trung tuyến.",
       "en": "The centroid G lies 2/3 of the way from each vertex along the median."
      }
     },
     {
      "text": {
       "vi": "Giao điểm ba đường phân giác",
       "en": "Intersection of three angle bisectors"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"28,116 100,22 172,116\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><line x1=\"100\" y1=\"22\" x2=\"100.0\" y2=\"80.5\" stroke=\"#64748b\" stroke-width=\"2\"/><line x1=\"28\" y1=\"116\" x2=\"100.0\" y2=\"80.5\" stroke=\"#64748b\" stroke-width=\"2\"/><line x1=\"172\" y1=\"116\" x2=\"100.0\" y2=\"80.5\" stroke=\"#64748b\" stroke-width=\"2\"/><circle cx=\"100.0\" cy=\"80.5\" r=\"5\" fill=\"#1e293b\"/><text x=\"100\" y=\"106\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">I</text></svg>",
      "alt": {
       "vi": "Tam giác có ba tia phân giác các góc cắt nhau tại I.",
       "en": "Triangle with three angle bisectors intersecting at incenter I."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Giao điểm ba đường phân giác của ba góc là điểm I.",
       "en": "The incentre I is where the three angle bisectors meet."
      }
     }
    ]
   }
  },
  {
   "step": "apply",
   "replace": null,
   "q": {
    "id": "a-find-centroid-order",
    "type": "order",
    "kind": "connect",
    "prompt": {
     "vi": "An muốn tìm điểm đặt đầu nhọn để cân bằng miếng bìa tam giác ΔABC. Sắp các bước thực hiện đúng thứ tự.",
     "en": "An wants to find the balance point of a triangular card ΔABC. Order the steps correctly."
    },
    "explain": {
     "vi": "Ba đường trung tuyến đồng quy tại trọng tâm G, nên con chỉ cần vẽ hai trung tuyến cắt nhau là tìm được điểm cân bằng miếng bìa.",
     "en": "All three medians meet at centroid G, so drawing just two medians locates the card's exact balance point."
    },
    "items": [
     {
      "text": {
       "vi": "Đo trung điểm M của BC",
       "en": "Mark midpoint M of BC"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"26\" y1=\"74\" x2=\"174\" y2=\"74\" stroke=\"#1e293b\" stroke-width=\"3\"/><line x1=\"63\" y1=\"68\" x2=\"63\" y2=\"80\" stroke=\"#64748b\" stroke-width=\"2\"/><line x1=\"137\" y1=\"68\" x2=\"137\" y2=\"80\" stroke=\"#64748b\" stroke-width=\"2\"/><circle cx=\"100\" cy=\"74\" r=\"6\" fill=\"#dc2626\"/><text x=\"26\" y=\"102\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1e293b\">B</text><text x=\"100\" y=\"102\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">M</text><text x=\"174\" y=\"102\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1e293b\">C</text></svg>",
      "alt": {
       "vi": "Thước đo cạnh BC và chấm trung điểm M ở giữa.",
       "en": "Ruler measuring side BC and marking midpoint M in the middle."
      }
     },
     {
      "text": {
       "vi": "Kẻ trung tuyến thứ nhất AM",
       "en": "Draw first median AM"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"30,114 100,24 170,114\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"100\" y1=\"24\" x2=\"100\" y2=\"114\" stroke=\"#64748b\" stroke-width=\"3\"/><text x=\"116\" y=\"30\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1e293b\">A</text><text x=\"116\" y=\"110\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">M</text></svg>",
      "alt": {
       "vi": "Đoạn thẳng nối đỉnh A xuống trung điểm M của BC.",
       "en": "Segment connecting vertex A to midpoint M of BC."
      }
     },
     {
      "text": {
       "vi": "Đo trung điểm N, kẻ BN",
       "en": "Mark midpoint N, draw BN"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"30,114 100,24 170,114\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"100\" y1=\"24\" x2=\"100\" y2=\"114\" stroke=\"#64748b\" stroke-width=\"2\"/><line x1=\"30\" y1=\"114\" x2=\"135\" y2=\"69\" stroke=\"#64748b\" stroke-width=\"3\"/><circle cx=\"100\" cy=\"84\" r=\"5\" fill=\"#1e293b\"/><text x=\"148\" y=\"66\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">N</text></svg>",
      "alt": {
       "vi": "Trung điểm N của AC và đoạn BN cắt trung tuyến AM.",
       "en": "Midpoint N of AC with median BN crossing median AM."
      }
     },
     {
      "text": {
       "vi": "Đặt đầu nhọn tại giao điểm",
       "en": "Balance card at their intersection"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"30,104 100,20 170,104\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><circle cx=\"100\" cy=\"76\" r=\"6\" fill=\"#dc2626\"/><text x=\"118\" y=\"80\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">G</text><polygon points=\"100,82 92,126 108,126\" fill=\"#f59e0b\"/></svg>",
      "alt": {
       "vi": "Đầu nhọn đặt đúng giao điểm G của hai trung tuyến AM và BN.",
       "en": "Pencil tip balancing right under centroid G of medians AM and BN."
      }
     }
    ],
    "wrongFeedback": {
     "vi": "Trước hết đo và đánh dấu trung điểm M của cạnh BC.",
     "en": "First measure and mark the midpoint M of side BC."
    }
   }
  }
 ],
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "real-world",
  "prompt": {
   "vi": "Biển báo hình tam giác đều: muốn treo cho thăng bằng và gắn đèn cách đều ba cạnh, có cần chọn hai điểm khác nhau không? Vì sao?",
   "en": "A road sign is an equilateral triangle. To hang it balanced and to fix a lamp equally far from its three sides, do you need to pick two different points? Why?"
  },
  "points": [
   {
    "vi": "Không cần: ở tam giác đều, trọng tâm G trùng giao điểm I của ba phân giác.",
    "en": "No: in an equilateral triangle the centroid G coincides with the bisector crossing I."
   },
   {
    "vi": "Treo thăng bằng cần trọng tâm G, gắn đèn cách đều ba cạnh cần điểm I.",
    "en": "Hanging it balanced needs the centroid G; a lamp equally far from the three sides needs point I."
   },
   {
    "vi": "Ở tam giác đều, mỗi trung tuyến cũng là phân giác, nên hai điểm là một.",
    "en": "In an equilateral triangle each median is also a bisector, so the two points are one."
   }
  ],
  "model": {
   "vi": "Không cần chọn hai điểm khác nhau. Treo cho thăng bằng cần trọng tâm G; gắn đèn cách đều ba cạnh cần giao điểm I của ba phân giác. Ở tam giác đều, mỗi trung tuyến cũng là phân giác, nên G trùng I: một điểm làm được cả hai việc.",
   "en": "No, one point is enough. Hanging it balanced needs the centroid G; a lamp equally far from the three sides needs the bisector crossing I. In an equilateral triangle each median is also a bisector, so G and I coincide: one point does both jobs."
  },
  "explain": {
   "vi": "Trọng tâm G và giao điểm I của ba phân giác chỉ trùng nhau khi tam giác đều.",
   "en": "The centroid G and the bisector crossing I coincide only in an equilateral triangle."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 250\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"250\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"200\" y1=\"8\" x2=\"200\" y2=\"30\" stroke=\"#64748b\" stroke-width=\"3\"/><polygon points=\"200,30 115,177 285,177\" fill=\"#ffffff\" stroke=\"#dc2626\" stroke-width=\"10\" stroke-linejoin=\"round\"/><line x1=\"150\" y1=\"98\" x2=\"164\" y2=\"106\" stroke=\"#1e293b\" stroke-width=\"3\"/><line x1=\"250\" y1=\"98\" x2=\"236\" y2=\"106\" stroke=\"#1e293b\" stroke-width=\"3\"/><line x1=\"200\" y1=\"170\" x2=\"200\" y2=\"186\" stroke=\"#1e293b\" stroke-width=\"3\"/><text x=\"200\" y=\"138\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#dc2626\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"218\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">Biển tam giác đều</text><text class=\"en\" x=\"200\" y=\"239\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Equilateral sign</text></g></svg>",
   "alt": {
    "vi": "Biển báo hình tam giác đều viền đỏ, ba cạnh có vạch bằng nhau, giữa biển có dấu chấm hỏi.",
    "en": "An equilateral triangle sign with a red border, equal tick marks on its three sides and a question mark in the middle."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
