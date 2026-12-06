/* [Claude] m7-perpendicular-bisectors-altitudes - lesson (SGK Toán 7 KNTT tập hai, Bài 35:
 * "Sự đồng quy của ba đường trung trực, ba đường cao trong một tam giác", trang in 77-81 / PDF 078-082).
 * Original wording and original figures; the textbook is used only for scope, terms and theorem wording
 * (Định lí 1: ba đường trung trực đồng quy tại một điểm cách đều ba đỉnh; Định lí 2: ba đường cao đồng quy;
 *  Chú ý: trực tâm ở trong / trùng đỉnh góc vuông / ở ngoài với tam giác nhọn / vuông / tù).
 * Graph data (title, prerequisites) lives in lessons/manifest.js.
 *
 * Every special point is COMPUTED from the vertices: O = circumcenter() (OA = OB = OC), H = orthocenter()
 * (AH ⊥ BC, BH ⊥ CA, CH ⊥ AB), feet of altitudes = foot() on the LINE of the opposite side, G = centroid(),
 * I = incenter(). Each picture is fitted into its card with one uniform scale (fit()), so circles keep the computed
 * radius and right angles stay right. tests/m7-perpendicular-bisectors-altitudes.test.js parses the SVG back and
 * re-checks every blue O, red H and circumcircle against the drawn triangle.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', MUTED = '#64748b', GREY = '#94a3b8', RED = '#dc2626', BLUE = '#2563eb',
    GREEN = '#15803d', PURPLE = '#7c3aed', ORANGE = '#ea580c', BROWN = '#92400e';
  var CW = 400, CH = 280;

  /* ---------- pure geometry (model axes, y up) ---------- */
  function pt(x, y) { return { x: x, y: y }; }
  function mid(A, B) { return pt((A.x + B.x) / 2, (A.y + B.y) / 2); }
  function dist(A, B) { return Math.hypot(A.x - B.x, A.y - B.y); }
  function unit(p, q) { var d = dist(p, q) || 1; return pt((q.x - p.x) / d, (q.y - p.y) / d); }
  function centroid(A, B, C) { return pt((A.x + B.x + C.x) / 3, (A.y + B.y + C.y) / 3); }
  function incenter(A, B, C) {
    var a = dist(B, C), b = dist(C, A), c = dist(A, B), p = a + b + c;
    return pt((a * A.x + b * B.x + c * C.x) / p, (a * A.y + b * B.y + c * C.y) / p);
  }
  function circumcenter(A, B, C) {
    var d = 2 * (A.x * (B.y - C.y) + B.x * (C.y - A.y) + C.x * (A.y - B.y));
    var a2 = A.x * A.x + A.y * A.y, b2 = B.x * B.x + B.y * B.y, c2 = C.x * C.x + C.y * C.y;
    return pt((a2 * (B.y - C.y) + b2 * (C.y - A.y) + c2 * (A.y - B.y)) / d, (a2 * (C.x - B.x) + b2 * (A.x - C.x) + c2 * (B.x - A.x)) / d);
  }
  function orthocenter(A, B, C) { var O = circumcenter(A, B, C); return pt(A.x + B.x + C.x - 2 * O.x, A.y + B.y + C.y - 2 * O.y); }
  /** orthogonal projection of P on the LINE UV (may fall outside the segment) */
  function foot(P, U, V) {
    var dx = V.x - U.x, dy = V.y - U.y, t = ((P.x - U.x) * dx + (P.y - U.y) * dy) / (dx * dx + dy * dy);
    return pt(U.x + t * dx, U.y + t * dy);
  }
  /** where the bisector of angle V meets the side UX (ratio of the adjacent sides) */
  function bisFoot(V, U, X) { var dU = dist(V, U), dX = dist(V, X), t = dU / (dU + dX); return pt(U.x + (X.x - U.x) * t, U.y + (X.y - U.y) * t); }

  /* the triangles of this lesson (B and C always on the x axis) */
  var B0 = pt(0, 0), C0 = pt(10, 0);
  var ACU = { A: pt(4, 6), B: B0, C: C0 };           // acute: O(5 ; 1), H(4 ; 4)
  var RT = { A: pt(2, 4), B: B0, C: C0 };            // right angle at A: (2-5)^2 + 4^2 = 25, O = (5 ; 0) midpoint of BC, H = A
  var OBT = { A: pt(3, 3.5), B: B0, C: C0 };         // obtuse at A: O(5 ; -1,25) below BC, H(3 ; 6) above A
  var OBB = { A: pt(-2, 4), B: B0, C: pt(7, 0) };    // obtuse at B: the altitude from A lands on CB extended, at (-2 ; 0)
  var OBH = { A: pt(2, 2), B: B0, C: pt(8, 0) };     // obtuse at A, roomier for the altitudes: H(2 ; 6), E(0,8 ; 2,4), F(4 ; 4)
  var EQ = { A: pt(3, 3 * Math.sqrt(3)), B: B0, C: pt(6, 0) };
  [ACU, RT, OBT, OBB, OBH, EQ].forEach(function (t) {
    t.O = circumcenter(t.A, t.B, t.C); t.R = dist(t.O, t.A); t.H = orthocenter(t.A, t.B, t.C);
    t.G = centroid(t.A, t.B, t.C); t.I = incenter(t.A, t.B, t.C);
    t.D = foot(t.A, t.B, t.C); t.E = foot(t.B, t.C, t.A); t.F = foot(t.C, t.A, t.B);
    t.Ma = mid(t.B, t.C); t.Mb = mid(t.C, t.A); t.Mc = mid(t.A, t.B);
  });

  /* ---------- fitting a model picture into a pixel box, one uniform scale ---------- */
  function fit(pts, x0, y0, w, h) {
    var xs = pts.map(function (p) { return p.x; }), ys = pts.map(function (p) { return p.y; });
    var minX = Math.min.apply(null, xs), maxX = Math.max.apply(null, xs), minY = Math.min.apply(null, ys), maxY = Math.max.apply(null, ys);
    var k = Math.min(w / ((maxX - minX) || 1), h / ((maxY - minY) || 1));
    var cx = x0 + w / 2, cy = y0 + h / 2, mx = (minX + maxX) / 2, my = (minY + maxY) / 2;
    var P = function (p) { return pt(cx + (p.x - mx) * k, cy - (p.y - my) * k); };
    P.k = k;
    return P;
  }
  function circleBox(t) { return [pt(t.O.x - t.R, t.O.y - t.R), pt(t.O.x + t.R, t.O.y + t.R)]; }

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
  function ring(c, r, color, dash) { return '<circle cx="' + f(c.x) + '" cy="' + f(c.y) + '" r="' + f(r) + '" fill="none" stroke="' + color + '" stroke-width="2.5"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; }
  function pic(inner, h) {
    h = h || CH;
    return '<svg viewBox="0 0 ' + CW + ' ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="' + CW + '" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }
  /** small square at V between the rays V->P and V->Q (pixels) */
  function rightMark(V, P, Q, s, color) {
    var u1 = unit(V, P), u2 = unit(V, Q);
    var a = pt(V.x + u1.x * s, V.y + u1.y * s), b = pt(a.x + u2.x * s, a.y + u2.y * s), c = pt(V.x + u2.x * s, V.y + u2.y * s);
    return '<path d="M' + f(a.x) + ',' + f(a.y) + ' L' + f(b.x) + ',' + f(b.y) + ' L' + f(c.x) + ',' + f(c.y) + '" fill="none" stroke="' + (color || INK) + '" stroke-width="2.5"/>';
  }
  /** one tick (n = 1) or two ticks (n = 2) across the middle of a segment: equal lengths */
  function ticks(X, Y, col, n) {
    var m = mid(X, Y), d = unit(X, Y), nn = pt(-d.y, d.x), s = '';
    for (var i = 0; i < n; i++) {
      var off = (i - (n - 1) / 2) * 7, c = pt(m.x + d.x * off, m.y + d.y * off);
      s += '<line x1="' + f(c.x - nn.x * 8) + '" y1="' + f(c.y - nn.y * 8) + '" x2="' + f(c.x + nn.x * 8) + '" y2="' + f(c.y + nn.y * 8) + '" stroke="' + col + '" stroke-width="3"/>';
    }
    return s;
  }
  function poly(a, b, c, fill) {
    return '<polygon points="' + f(a.x) + ',' + f(a.y) + ' ' + f(b.x) + ',' + f(b.y) + ' ' + f(c.x) + ',' + f(c.y) + '" fill="' + (fill || BLUE) + '" fill-opacity="0.07"/>';
  }
  /** the triangle (polygon + three sides) of model triangle t under the fit P */
  function tri(t, P, fill, w) {
    var A = P(t.A), B = P(t.B), C = P(t.C);
    return poly(A, B, C, fill) + ln(A, B, INK, w || 4) + ln(B, C, INK, w || 4) + ln(C, A, INK, w || 4);
  }
  /** a perpendicular bisector of side XY, drawn from just outside the side, through O, a little beyond */
  function perpLine(X, Y, O, P, col) {
    var M = P(mid(X, Y)), o = P(O), d = unit(P(X), P(Y)), n = pt(-d.y, d.x);
    if (dist(M, o) > 1) n = unit(M, o);
    var s = ln(pt(M.x - n.x * 26, M.y - n.y * 26), pt(o.x + n.x * 30, o.y + n.y * 30), col, 3);
    if (dist(M, o) <= 1) s = ln(pt(M.x - n.x * 26, M.y - n.y * 26), pt(M.x + n.x * 60, M.y + n.y * 60), col, 3);
    return s + rightMark(M, P(Y), pt(M.x + n.x * 20, M.y + n.y * 20), 11, col);
  }
  /** a little house (path, so the tests never mistake it for a triangle polygon) */
  function house(c, col) {
    var x = c.x, y = c.y;
    return '<path d="M' + f(x - 18) + ',' + f(y + 14) + ' L' + f(x - 18) + ',' + f(y - 4) + ' L' + f(x) + ',' + f(y - 20) + ' L' + f(x + 18) + ',' + f(y - 4) + ' L' + f(x + 18) + ',' + f(y + 14) + ' Z" fill="' + col + '" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M' + f(x - 5) + ',' + f(y + 14) + ' L' + f(x - 5) + ',' + f(y + 3) + ' L' + f(x + 5) + ',' + f(y + 3) + ' L' + f(x + 5) + ',' + f(y + 14) + ' Z" fill="#fff"/>';
  }
  function well(c) {
    return '<ellipse cx="' + f(c.x) + '" cy="' + f(c.y) + '" rx="15" ry="7" fill="#bfdbfe" stroke="' + BLUE + '" stroke-width="3"/>' +
      '<path d="M' + f(c.x - 15) + ',' + f(c.y) + ' L' + f(c.x - 15) + ',' + f(c.y + 12) + ' A15,7 0 0 0 ' + f(c.x + 15) + ',' + f(c.y + 12) + ' L' + f(c.x + 15) + ',' + f(c.y) + '" fill="none" stroke="' + BLUE + '" stroke-width="3"/>';
  }

  /* ================= figures ================= */

  /* Hook: three houses, the angle at house A is obtuse. Where is the point equally far from all three? */
  var figHook = (function () {
    var P = fit([OBT.A, OBT.B, OBT.C], 50, 70, 300, 120), s = '';
    var A = P(OBT.A), B = P(OBT.B), C = P(OBT.C);
    s += ln(A, B, GREY, 3, '7 6') + ln(B, C, GREY, 3, '7 6') + ln(C, A, GREY, 3, '7 6');
    s += house(A, '#fde68a') + house(B, '#fecaca') + house(C, '#bbf7d0');
    s += L(A.x, A.y - 28, 'A', INK, 24) + L(B.x, B.y + 44, 'B', INK, 24) + L(C.x, C.y + 44, 'C', INK, 24);
    s += L(330, 70, '?', BLUE, 44);
    return pic(s);
  })();

  /* Recall: the perpendicular bisector d of a segment AB, and a point M on it with MA = MB */
  var SA = pt(0, 0), SB = pt(8, 0), SI = pt(4, 0), SM = pt(4, 3.6);
  var picSegBis = (function () {
    var P = fit([SA, SB, pt(4, -0.8), pt(4, 4.6)], 50, 30, 300, 210), s = '';
    var a = P(SA), b = P(SB), i = P(SI), m = P(SM), top = P(pt(4, 4.6)), bot = P(pt(4, -0.8));
    s += ln(bot, top, BLUE, 3) + L(top.x - 16, top.y + 18, 'd', BLUE, 24);
    s += ln(a, b, INK, 5) + ticks(a, i, PURPLE, 2) + ticks(i, b, PURPLE, 2);
    s += rightMark(i, b, top, 13, BLUE);
    s += ln(m, a, ORANGE, 3, '7 5') + ln(m, b, ORANGE, 3, '7 5') + ticks(m, a, ORANGE, 1) + ticks(m, b, ORANGE, 1);
    s += dot(a, 6) + dot(b, 6) + dot(i, 5, BLUE) + dot(m, 7, ORANGE);
    s += L(a.x - 6, a.y + 32, 'A', INK, 24) + L(b.x + 6, b.y + 32, 'B', INK, 24) + L(i.x + 20, i.y + 30, 'I', BLUE, 22) + L(m.x + 24, m.y - 10, 'M', ORANGE, 24);
    s += L(372, 60, 'MA = MB', ORANGE, 24, 'end');
    return pic(s);
  })();

  /* The three perpendicular bisectors of the acute triangle meet at O */
  var picThreePerp = (function () {
    var t = ACU, P = fit([t.A, t.B, t.C], 60, 44, 280, 190), s = tri(t, P);
    s += perpLine(t.B, t.C, t.O, P, BLUE) + perpLine(t.C, t.A, t.O, P, BLUE) + perpLine(t.A, t.B, t.O, P, BLUE);
    s += ticks(P(t.B), P(t.Ma), BLUE, 1) + ticks(P(t.Ma), P(t.C), BLUE, 1);
    s += ticks(P(t.C), P(t.Mb), BLUE, 2) + ticks(P(t.Mb), P(t.A), BLUE, 2);
    s += ticks(P(t.A), P(t.Mc), BLUE, 3) + ticks(P(t.Mc), P(t.B), BLUE, 3);
    var o = P(t.O);
    s += dot(o, 8, BLUE) + L(o.x - 26, o.y + 4, 'O', BLUE, 26);
    s += L(P(t.A).x, P(t.A).y - 14, 'A', INK, 24) + L(P(t.B).x - 20, P(t.B).y + 26, 'B', INK, 24) + L(P(t.C).x + 20, P(t.C).y + 26, 'C', INK, 24);
    return pic(s);
  })();

  /* OA = OB = OC: the circle centred at O through the three vertices (radius = the computed OA) */
  function circlePic(t, opts) {
    var P = fit([t.A, t.B, t.C].concat(circleBox(t)), opts.x0, opts.y0, opts.w, opts.h), s = '';
    var o = P(t.O), r = t.R * P.k;
    s += ring(o, r, BLUE, '9 6');
    s += tri(t, P);
    ['A', 'B', 'C'].forEach(function (k) { if (dist(P(t[k]), o) > 1) s += ln(o, P(t[k]), BLUE, 2.5, '4 5'); });
    return { s: s, P: P, o: o };
  }
  var picCircle = (function () {
    var c = circlePic(ACU, { x0: 120, y0: 30, w: 230, h: 230 }), P = c.P, t = ACU, s = c.s;
    s += dot(c.o, 8, BLUE) + L(c.o.x + 6, c.o.y - 14, 'O', BLUE, 26);
    s += L(P(t.A).x - 22, P(t.A).y + 4, 'A', INK, 24) + L(P(t.B).x - 20, P(t.B).y + 8, 'B', INK, 24) + L(P(t.C).x + 20, P(t.C).y + 8, 'C', INK, 24);
    s += L(14, 48, 'OA =', BLUE, 22, 'start') + L(14, 76, 'OB =', BLUE, 22, 'start') + L(14, 104, 'OC', BLUE, 22, 'start');
    return pic(s);
  })();

  /* Right angle at A: O is the midpoint of the hypotenuse BC */
  var picORight = (function () {
    var t = RT, c = circlePic(t, { x0: 150, y0: 24, w: 232, h: 232 }), P = c.P, s = c.s;
    var a = P(t.A), b = P(t.B), cc = P(t.C);
    s += rightMark(a, b, cc, 14, INK);
    s += ticks(b, c.o, BLUE, 2) + ticks(c.o, cc, BLUE, 2);
    s += dot(c.o, 8, BLUE) + L(c.o.x + 4, c.o.y + 32, 'O', BLUE, 26);
    s += L(a.x - 10, a.y - 12, 'A', INK, 24) + L(b.x - 20, b.y + 8, 'B', INK, 24) + L(cc.x + 4, cc.y - 12, 'C', INK, 24);
    s += T(14, 196, 'O là trung', 'O is the', { size: 20, weight: 800, fill: BLUE, anchor: 'start' });
    s += T(14, 244, 'điểm BC', 'midpoint of BC', { size: 20, weight: 800, fill: BLUE, anchor: 'start' });
    return pic(s);
  })();

  /* Obtuse at A: the perpendicular bisectors meet BELOW BC, outside the triangle */
  var picOObtuse = (function () {
    var t = OBT, c = circlePic(t, { x0: 130, y0: 34, w: 232, h: 232 }), P = c.P, s = c.s;
    s += perpLine(t.A, t.B, t.O, P, BLUE) + perpLine(t.C, t.A, t.O, P, BLUE) + perpLine(t.B, t.C, t.O, P, BLUE);
    var a = P(t.A), b = P(t.B), cc = P(t.C);
    s += dot(c.o, 8, BLUE) + L(c.o.x + 24, c.o.y + 24, 'O', BLUE, 26);
    s += L(a.x - 4, a.y - 14, 'A', INK, 24) + L(b.x - 20, b.y - 8, 'B', INK, 24) + L(cc.x + 20, cc.y - 8, 'C', INK, 24);
    s += T(14, 214, 'O ở ngoài', 'O is outside', { size: 22, weight: 800, fill: RED, anchor: 'start' });
    return pic(s);
  })();

  /* Altitude from A in the acute triangle: AD ⊥ BC */
  function altitude(t, P, V, side, footKey, col) {
    var v = P(t[V]), d = P(t[footKey]), u = P(t[side[0]]), w = P(t[side[1]]);
    var s = '';
    /* the side extended (dashed) when the foot falls outside the side */
    var along = (t[footKey].x - t[side[0]].x) * (t[side[1]].x - t[side[0]].x) + (t[footKey].y - t[side[0]].y) * (t[side[1]].y - t[side[0]].y);
    var len2 = Math.pow(dist(t[side[0]], t[side[1]]), 2), tt = along / len2;
    if (tt < -1e-9) s += ln(d, u, GREY, 3, '7 6');
    if (tt > 1 + 1e-9) s += ln(w, d, GREY, 3, '7 6');
    s += ln(v, d, col || RED, 4);
    s += rightMark(d, v, tt <= 0 ? w : u, 12, col || RED);
    return s;
  }
  var picAltDef = (function () {
    var t = ACU, P = fit([t.A, t.B, t.C], 60, 44, 280, 186), s = tri(t, P, RED);
    s += altitude(t, P, 'A', ['B', 'C'], 'D');
    var d = P(t.D);
    s += dot(d, 4, RED) + L(d.x, d.y + 30, 'D', RED, 24);
    s += L(P(t.A).x, P(t.A).y - 14, 'A', INK, 24) + L(P(t.B).x - 20, P(t.B).y + 26, 'B', INK, 24) + L(P(t.C).x + 20, P(t.C).y + 26, 'C', INK, 24);
    s += L(372, 60, 'AD ⊥ BC', RED, 24, 'end');
    return pic(s);
  })();

  /* Obtuse at B: the foot D falls on CB extended, AD is still the altitude from A */
  var picAltObtuse = (function () {
    var t = OBB, P = fit([t.A, t.B, t.C, t.D], 60, 50, 290, 170), s = tri(t, P, RED);
    s += altitude(t, P, 'A', ['B', 'C'], 'D');
    var d = P(t.D), a = P(t.A), b = P(t.B), c = P(t.C);
    s += dot(d, 4, RED) + L(d.x - 4, d.y + 30, 'D', RED, 24);
    s += L(a.x, a.y - 14, 'A', INK, 24) + L(b.x + 6, b.y + 30, 'B', INK, 24) + L(c.x + 20, c.y + 26, 'C', INK, 24);
    s += L(372, 60, 'AD ⊥ BC', RED, 24, 'end');
    return pic(s);
  })();

  /* Quick check: which segment from A is the altitude? (AD, AM, AE drawn in one colour, no right-angle mark) */
  var OBB_M = mid(OBB.B, OBB.C), OBB_E = bisFoot(OBB.A, OBB.B, OBB.C);
  var picAltPick = (function () {
    var t = OBB, P = fit([t.A, t.B, t.C, t.D], 60, 50, 290, 170), s = tri(t, P, PURPLE);
    var a = P(t.A), d = P(t.D), m = P(OBB_M), e = P(OBB_E), b = P(t.B), c = P(t.C);
    s += ln(d, b, GREY, 3, '7 6');
    s += ln(a, d, PURPLE, 4) + ln(a, m, PURPLE, 4) + ln(a, e, PURPLE, 4);
    s += ticks(b, m, PURPLE, 2) + ticks(m, c, PURPLE, 2);
    s += dot(d, 5, PURPLE) + dot(m, 5, PURPLE) + dot(e, 5, PURPLE);
    s += L(d.x - 4, d.y + 30, 'D', PURPLE, 24) + L(e.x - 2, e.y + 30, 'E', PURPLE, 24) + L(m.x + 8, m.y + 30, 'M', PURPLE, 24);
    s += L(a.x, a.y - 14, 'A', INK, 24) + L(b.x + 2, b.y + 30, 'B', INK, 24) + L(c.x + 20, c.y + 26, 'C', INK, 24);
    return pic(s);
  })();

  /* The three altitudes of the acute triangle meet at H (inside) */
  var picThreeAlt = (function () {
    var t = ACU, P = fit([t.A, t.B, t.C], 60, 44, 280, 186), s = tri(t, P, RED);
    s += altitude(t, P, 'A', ['B', 'C'], 'D') + altitude(t, P, 'B', ['C', 'A'], 'E') + altitude(t, P, 'C', ['A', 'B'], 'F');
    var h = P(t.H);
    s += dot(h, 8, RED) + L(h.x + 32, h.y + 12, 'H', RED, 26);
    s += L(P(t.D).x, P(t.D).y + 28, 'D', RED, 22) + L(P(t.E).x + 22, P(t.E).y - 4, 'E', RED, 22) + L(P(t.F).x - 22, P(t.F).y - 2, 'F', RED, 22);
    s += L(P(t.A).x, P(t.A).y - 14, 'A', INK, 24) + L(P(t.B).x - 20, P(t.B).y + 26, 'B', INK, 24) + L(P(t.C).x + 20, P(t.C).y + 26, 'C', INK, 24);
    return pic(s);
  })();

  /* Right angle at A: the legs AB, AC are altitudes, so H = A */
  var picHRight = (function () {
    var t = RT, P = fit([t.A, t.B, t.C], 50, 60, 300, 150), s = tri(t, P, RED);
    var a = P(t.A), b = P(t.B), c = P(t.C), d = P(t.D);
    s += ln(a, b, RED, 5) + ln(a, c, RED, 5);
    s += altitude(t, P, 'A', ['B', 'C'], 'D');
    s += rightMark(a, b, c, 14, INK);
    s += dot(d, 4, RED) + L(d.x, d.y + 30, 'D', RED, 22);
    s += dot(a, 9, RED) + L(a.x, a.y - 16, 'H = A', RED, 26);
    s += L(b.x - 20, b.y + 26, 'B', INK, 24) + L(c.x + 20, c.y + 26, 'C', INK, 24);
    return pic(s);
  })();

  /* Obtuse at A: two altitudes have their feet on the sides EXTENDED; the three lines meet at H above A */
  function hObtuse(withLabels) {
    var t = OBH, P = fit([t.A, t.B, t.C, t.H, t.E, t.F], 70, 36, 260, 206), s = tri(t, P, RED);
    s += altitude(t, P, 'A', ['B', 'C'], 'D') + altitude(t, P, 'B', ['C', 'A'], 'E') + altitude(t, P, 'C', ['A', 'B'], 'F');
    var h = P(t.H), a = P(t.A), d = P(t.D), e = P(t.E), ff = P(t.F);
    /* H lies beyond the feet E, F and beyond A: extend the three altitudes (dashed) to reach it */
    s += ln(e, h, RED, 3, '6 5') + ln(ff, h, RED, 3, '6 5') + ln(a, h, RED, 3, '6 5');
    s += dot(h, 8, RED) + L(h.x + 26, h.y + 6, 'H', RED, 26);
    if (withLabels) s += L(d.x + 16, d.y + 28, 'D', RED, 22) + L(e.x - 20, e.y + 4, 'E', RED, 22) + L(ff.x + 20, ff.y + 4, 'F', RED, 22);
    s += L(a.x + 26, a.y + 2, 'A', INK, 24) + L(P(t.B).x - 20, P(t.B).y + 26, 'B', INK, 24) + L(P(t.C).x + 20, P(t.C).y + 26, 'C', INK, 24);
    return pic(s);
  }
  var picHObtuse = hObtuse(true);

  /* Quick question: altitudes AD and BE meet at H; the line CH meets AB at F. What is angle BFC? */
  var picCH = (function () {
    var t = ACU, P = fit([t.A, t.B, t.C], 60, 44, 280, 186), s = tri(t, P, RED);
    s += altitude(t, P, 'A', ['B', 'C'], 'D') + altitude(t, P, 'B', ['C', 'A'], 'E');
    var h = P(t.H), c = P(t.C), ff = P(t.F);
    s += ln(c, ff, ORANGE, 3, '8 6');
    s += dot(h, 8, RED) + L(h.x + 30, h.y + 14, 'H', RED, 26);
    s += dot(ff, 5, ORANGE) + L(ff.x - 22, ff.y - 4, 'F', ORANGE, 24) + L(372, 60, '∠BFC = ?', ORANGE, 24, 'end');
    s += L(P(t.D).x, P(t.D).y + 28, 'D', RED, 22) + L(P(t.E).x + 22, P(t.E).y - 4, 'E', RED, 22);
    s += L(P(t.A).x, P(t.A).y - 14, 'A', INK, 24) + L(P(t.B).x - 20, P(t.B).y + 26, 'B', INK, 24) + L(c.x + 20, c.y + 26, 'C', INK, 24);
    return pic(s);
  })();

  /* One obtuse triangle, all four points: G and I inside, O and H outside */
  var picFour = (function () {
    var t = OBT, P = fit([t.A, t.B, t.C, t.O, t.H], 160, 26, 200, 226), s = tri(t, P, GREY);
    var o = P(t.O), h = P(t.H), g = P(t.G), i = P(t.I);
    s += dot(o, 8, BLUE) + L(o.x + 24, o.y + 8, 'O', BLUE, 24);
    s += dot(h, 8, RED) + L(h.x + 24, h.y + 8, 'H', RED, 24);
    s += dot(g, 7, PURPLE) + L(g.x + 22, g.y + 4, 'G', PURPLE, 22);
    s += dot(i, 7, GREEN) + L(i.x - 20, i.y + 4, 'I', GREEN, 22);
    s += L(P(t.A).x - 18, P(t.A).y - 6, 'A', INK, 22) + L(P(t.B).x - 18, P(t.B).y + 6, 'B', INK, 22) + L(P(t.C).x + 18, P(t.C).y + 6, 'C', INK, 22);
    s += T(16, 40, 'ở trong:', 'inside:', { size: 20, weight: 800, fill: INK, anchor: 'start' }) + L(16, 92, 'G, I', PURPLE, 24, 'start');
    s += T(16, 160, 'ở ngoài:', 'outside:', { size: 20, weight: 800, fill: RED, anchor: 'start' }) + L(16, 212, 'O, H', RED, 24, 'start');
    return pic(s);
  })();

  /* Equilateral: from each vertex the four kinds of line are ONE line, so O = H = G = I */
  var picEquil = (function () {
    var t = EQ, P = fit([t.A, t.B, t.C], 110, 50, 180, 170), s = tri(t, P, ORANGE);
    var a = P(t.A), b = P(t.B), c = P(t.C), ma = P(t.Ma), mb = P(t.Mb), mc = P(t.Mc), o = P(t.O);
    s += ln(a, ma, ORANGE, 3) + ln(b, mb, ORANGE, 3) + ln(c, mc, ORANGE, 3);
    s += rightMark(ma, c, a, 10, ORANGE) + rightMark(mb, a, b, 10, ORANGE) + rightMark(mc, b, c, 10, ORANGE);
    s += ticks(a, b, INK, 1) + ticks(b, c, INK, 1) + ticks(c, a, INK, 1);
    s += dot(o, 8, ORANGE);
    s += ln(pt(o.x + 8, o.y + 4), pt(300, 250), ORANGE, 2) + L(300, 266, 'O = H = G = I', ORANGE, 22, 'middle');
    s += L(a.x, a.y - 12, 'A', INK, 24) + L(b.x - 20, b.y + 8, 'B', INK, 24) + L(c.x + 20, c.y + 8, 'C', INK, 24);
    return pic(s);
  })();

  /* Apply: three houses (acute), the well at O, three equal dashed paths */
  var picWell = (function () {
    var t = ACU, P = fit([t.A, t.B, t.C], 70, 50, 260, 180), s = '';
    var A = P(t.A), B = P(t.B), C = P(t.C), o = P(t.O);
    s += poly(A, B, C, GREEN) + ln(A, B, GREY, 2, '4 6') + ln(B, C, GREY, 2, '4 6') + ln(C, A, GREY, 2, '4 6');
    s += ln(o, A, BLUE, 3, '8 6') + ln(o, B, BLUE, 3, '8 6') + ln(o, C, BLUE, 3, '8 6');
    s += ticks(o, A, BLUE, 1) + ticks(o, B, BLUE, 1) + ticks(o, C, BLUE, 1);
    s += house(A, '#fde68a') + house(B, '#fecaca') + house(C, '#bbf7d0');
    s += well(o) + dot(o, 5, BLUE) + L(o.x + 30, o.y - 16, '?', BLUE, 30);
    s += L(A.x + 32, A.y - 10, 'A', INK, 24) + L(B.x, B.y + 42, 'B', INK, 24) + L(C.x, C.y + 42, 'C', INK, 24);
    return pic(s);
  })();

  /* The whole lesson in one picture: four boxes */
  var figMap = (function () {
    var s = '', bw = 184, bh = 128, x1 = 12, x2 = 204, y1 = 66, y2 = 204;
    function box(x, y) { return '<rect x="' + x + '" y="' + y + '" width="' + bw + '" height="' + bh + '" rx="12" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>'; }
    s += T(200, 34, 'Hai điểm mới: O và H', 'Two new points: O and H', { size: 24, weight: 800, fill: INK });
    /* 1. O and the circle through the three vertices */
    (function () {
      var t = ACU, P = fit([t.A, t.B, t.C].concat(circleBox(t)), x1 + 8, y1 + 8, 84, 84), o = P(t.O);
      s += box(x1, y1) + ring(o, t.R * P.k, BLUE, '6 4') + tri(t, P, BLUE, 2.5) + dot(o, 5, BLUE);
      s += L(x1 + 140, y1 + 40, 'O', BLUE, 22) + L(x1 + 140, y1 + 70, 'OA = OB', BLUE, 18) + L(x1 + 140, y1 + 94, '= OC', BLUE, 18);
    })();
    /* 2. H: the three altitudes */
    (function () {
      var t = ACU, P = fit([t.A, t.B, t.C], x2 + 10, y1 + 14, 104, 74);
      s += box(x2, y1) + tri(t, P, RED, 2.5);
      [['A', 'D'], ['B', 'E'], ['C', 'F']].forEach(function (k) { s += ln(P(t[k[0]]), P(t[k[1]]), RED, 2.5); });
      s += dot(P(t.H), 5, RED);
      s += L(x2 + 150, y1 + 40, 'H', RED, 22) + T(x2 + 92, y1 + 112, 'ba đường cao', 'three altitudes', { size: 18, weight: 800, fill: RED });
    })();
    /* 3. obtuse: O and H both outside */
    (function () {
      var t = OBT, P = fit([t.A, t.B, t.C, t.O, t.H], x1 + 30, y2 + 6, 70, 80);
      s += box(x1, y2) + tri(t, P, GREY, 2.5) + dot(P(t.O), 5, BLUE) + dot(P(t.H), 5, RED);
      s += L(x1 + 140, y2 + 40, 'O, H', INK, 22) + T(x1 + 92, y2 + 106, 'tù: ở ngoài', 'obtuse: outside', { size: 18, weight: 800, fill: RED });
    })();
    /* 4. equilateral: four points in one */
    (function () {
      var t = EQ, P = fit([t.A, t.B, t.C], x2 + 14, y2 + 12, 80, 70);
      s += box(x2, y2) + tri(t, P, ORANGE, 2.5);
      s += ticks(P(t.A), P(t.B), INK, 1) + ticks(P(t.B), P(t.C), INK, 1) + ticks(P(t.C), P(t.A), INK, 1);
      s += dot(P(t.O), 5, ORANGE) + L(x2 + 144, y2 + 40, 'đều', ORANGE, 20) + L(x2 + 92, y2 + 112, 'O = H = G = I', ORANGE, 18);
    })();
    return pic(s, 344);
  })();

  /* ================= lesson ================= */
  function search(q) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q); }

  KL.registerLesson({
    id: 'm7-perpendicular-bisectors-altitudes',
    version: 1,
    minutes: 35,
    summary: { vi: 'Ba nhà muốn đào chung một giếng cách đều ba nhà. Vì sao có lúc chỗ đào lại nằm ngoài khu đất tam giác?', en: 'Three houses want one well equally far from all of them. Why does that spot sometimes lie outside their triangle?' },

    terms: [
      { vi: 'đường trung trực của đoạn thẳng', en: 'perpendicular bisector of a segment', note: { vi: 'đường thẳng vuông góc với đoạn thẳng tại trung điểm của nó', en: 'the line perpendicular to the segment at its midpoint' } },
      { vi: 'đường trung trực của tam giác', en: 'perpendicular bisector of a triangle', note: { vi: 'đường trung trực của một cạnh', en: 'the perpendicular bisector of one side' } },
      { vi: 'cách đều ba đỉnh', en: 'equidistant from the three vertices', note: { vi: 'OA = OB = OC', en: 'OA = OB = OC' } },
      { vi: 'đường tròn đi qua ba đỉnh', en: 'circumcircle', note: { vi: 'tâm là giao điểm ba đường trung trực', en: 'its centre is the circumcentre, where the perpendicular bisectors meet' } },
      { vi: 'đường cao của tam giác', en: 'altitude of a triangle', note: { vi: 'đoạn kẻ từ một đỉnh, vuông góc với đường thẳng chứa cạnh đối diện', en: 'the segment from a vertex perpendicular to the line of the opposite side' } },
      { vi: 'trực tâm', en: 'orthocentre', note: { vi: 'điểm đồng quy của ba đường cao', en: 'the common point of the three altitudes' } },
      { vi: 'đồng quy', en: 'concurrent', note: { vi: 'cùng đi qua một điểm', en: 'passing through one common point' } },
      { vi: 'tam giác nhọn, vuông, tù', en: 'acute, right, obtuse triangle' },
      { vi: 'cạnh huyền', en: 'hypotenuse', note: { vi: 'cạnh đối diện góc vuông', en: 'the side opposite the right angle' } }
    ],

    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: { vi: 'Ba đường trung trực của tam giác (Toán 7 Kết nối tri thức)', en: 'The three perpendicular bisectors of a triangle (Maths 7, Vietnamese)' },
        url: search('ba đường trung trực của tam giác toán 7 kết nối tri thức') },
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: { vi: 'Ba đường cao của tam giác, trực tâm (Toán 7)', en: 'The three altitudes and the orthocentre (Maths 7, Vietnamese)' },
        url: search('ba đường cao của tam giác trực tâm toán 7 kết nối tri thức') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Circumcenter và đường trung trực (tiếng Anh)', en: 'Circumcenter and perpendicular bisectors' },
        url: search('circumcenter perpendicular bisectors triangle acute right obtuse') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Orthocenter và đường cao (tiếng Anh)', en: 'Orthocenter and altitudes' },
        url: search('orthocenter altitudes acute right obtuse triangle') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: { vi: 'Ba nhà A, B, C nằm gần như trên một đường, góc ở nhà A là góc tù. Ba nhà muốn đào chung một cái giếng cách đều cả ba nhà.', en: 'Three houses A, B, C lie almost in a line; the angle at house A is obtuse. They want to dig one well equally far from all three houses.' },
        figure: { svg: figHook, alt: { vi: 'Ba ngôi nhà A, B, C nối bằng nét đứt thành một tam giác dẹt, góc ở A là góc tù. Góc trên bên phải có dấu hỏi màu xanh.', en: 'Three houses A, B, C joined by dashed lines into a flat triangle whose angle at A is obtuse. A blue question mark sits in the top right corner.' } },
        prompt: { vi: 'Chỗ đào giếng nằm ở đâu?', en: 'Where should the well be dug?' },
        options: [
          { text: { vi: 'Bên trong tam giác ABC.', en: 'Inside triangle ABC.' } },
          { text: { vi: 'Bên ngoài tam giác ABC.', en: 'Outside triangle ABC.' } },
          { text: { vi: 'Ngay tại nhà A, nhà ở giữa.', en: 'Right at house A, the middle one.' } }
        ],
        answer: 1,
        reveal: { vi: 'Chỗ đào nằm **bên ngoài** tam giác. Điểm cách đều ba đỉnh là giao điểm ba đường trung trực. Khi góc A tù, điểm này chạy sang phía bên kia cạnh BC. Đào ở nhà A thì nhà A sát giếng, còn B và C ở xa.', en: 'The well goes **outside** the triangle. The point equally far from the three vertices is where the three perpendicular bisectors meet. When angle A is obtuse, that point moves across side BC. A well at house A would be right next to A but far from B and C.' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Con dời đỉnh A: kéo chấm A, bấm phím mũi tên trên chấm A, hoặc bấm các nút A ←, A ↑, A ↓, A →. Nút "Ba đường trung trực" vẽ điểm O và đường tròn tâm O qua ba đỉnh. Nút "Ba đường cao" vẽ trực tâm H. Bảng số tính lại theo tam giác con đang xem.', en: 'Move vertex A: drag the dot A, press the arrow keys on it, or use the buttons A ←, A ↑, A ↓, A →. "Perpendicular bisectors" draws the point O and the circle centred at O through the three vertices. "Altitudes" draws the orthocentre H. The numbers are recomputed for the triangle on screen.' },
        widget: 'm7-perpendicular-bisectors-altitudes/o-h-lab',
        tasks: [
          { id: 'acute', auto: true, text: { vi: 'Dời A một chút nhưng giữ tam giác nhọn. Xem O rồi xem H: hai điểm nằm trong hay ngoài tam giác?', en: 'Move A a little but keep the triangle acute. Look at O, then at H: inside or outside?' } },
          { id: 'right', auto: true, text: { vi: 'Đưa A thẳng lên trên B để góc B = 90°. Bây giờ O và H nằm ở đâu?', en: 'Put A straight above B so that angle B = 90°. Where are O and H now?' } },
          { id: 'obtuse', auto: true, text: { vi: 'Kéo A xuống thấp hoặc sang trái B để có một góc tù. O và H chạy đi đâu?', en: 'Pull A down low, or to the left of B, to make an obtuse angle. Where do O and H go?' } },
          { id: 'four', auto: true, text: { vi: 'Bấm "Tam giác đều" và "Thêm G và I". Bốn điểm O, H, G, I thế nào?', en: 'Press "Equilateral" and "Add G and I". What happens to O, H, G and I?' } }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'chain', title: { vi: 'Điểm nào cách đều ba đỉnh? (Định lí 1)', en: 'Which point is equally far from the three vertices? (Theorem 1)' }, items: [
            { svg: picSegBis, alt: { vi: 'Đoạn AB có trung điểm I. Đường thẳng d vuông góc với AB tại I. Điểm M trên d nối với A và B bằng hai nét đứt dài bằng nhau.', en: 'Segment AB with midpoint I. Line d is perpendicular to AB at I. A point M on d is joined to A and B by two equal dashed segments.' },
              text: { vi: 'Nhắc lại: đường trung trực d của AB vuông góc với AB tại trung điểm. Mọi điểm M trên d có MA = MB.', en: 'Recall: the perpendicular bisector d of AB is perpendicular to AB at its midpoint. Every point M on d has MA = MB.' } },
            { svg: picThreePerp, alt: { vi: 'Tam giác nhọn ABC với ba đường trung trực màu xanh, mỗi đường vuông góc với một cạnh tại trung điểm. Cả ba cắt nhau tại O bên trong tam giác.', en: 'Acute triangle ABC with three blue perpendicular bisectors, each perpendicular to a side at its midpoint. All three cross at O inside the triangle.' },
              text: { vi: 'Đường trung trực của mỗi cạnh gọi là **đường trung trực của tam giác**. Ba đường này cùng đi qua một điểm O.', en: 'The perpendicular bisector of each side is a **perpendicular bisector of the triangle**. All three pass through one point O.' } },
            { svg: picCircle, alt: { vi: 'Đường tròn nét đứt tâm O đi qua ba đỉnh A, B, C của tam giác nhọn; ba bán kính OA, OB, OC vẽ nét đứt.', en: 'A dashed circle centred at O passes through the vertices A, B, C of the acute triangle; the radii OA, OB, OC are dashed.' },
              text: { vi: 'O thuộc trung trực BC nên OB = OC, thuộc trung trực CA nên OC = OA. Vậy O **cách đều ba đỉnh**.', en: 'O is on the bisector of BC, so OB = OC; it is on the bisector of CA, so OC = OA. So O is **equally far from the three vertices**.' } }
          ] },
          { type: 'check', question: { id: 'c-circum-equal', type: 'mcq', kind: 'explain',
            prompt: { vi: 'O là giao điểm ba đường trung trực của tam giác ABC. Khẳng định nào đúng?', en: 'O is where the three perpendicular bisectors of triangle ABC meet. Which statement is true?' },
            options: [
              { text: { vi: 'OA = OB = OC.', en: 'OA = OB = OC.' }, correct: true, feedback: { vi: 'Đúng. O nằm trên trung trực của BC nên OB = OC, nằm trên trung trực của CA nên OC = OA.', en: 'Right. O is on the bisector of BC, so OB = OC, and on the bisector of CA, so OC = OA.' } },
              { text: { vi: 'O cách đều ba cạnh của tam giác.', en: 'O is equally far from the three sides.' }, feedback: { vi: 'Đó là giao điểm ba đường phân giác I ở bài trước. O cách đều ba **đỉnh**, không phải ba cạnh.', en: 'That is the bisector point I from the last lesson. O is equally far from the three **vertices**, not the sides.' } },
              { text: { vi: 'OA bằng 2/3 trung tuyến kẻ từ A.', en: 'OA is 2/3 of the median from A.' }, feedback: { vi: 'Tỉ lệ 2/3 là của trọng tâm G. Đường trung trực nói chung không đi qua đỉnh nên không chia trung tuyến như thế.', en: 'The 2/3 ratio belongs to the centroid G. A perpendicular bisector usually does not even pass through a vertex.' } },
              { text: { vi: 'O luôn nằm bên trong tam giác.', en: 'O is always inside the triangle.' }, feedback: { vi: 'Với tam giác tù, O nằm ngoài. Con đã thấy điều đó trong widget khi kéo A xuống thấp.', en: 'For an obtuse triangle O is outside. You saw it in the widget when you pulled A down low.' } }
            ],
            explain: { vi: 'Mỗi điểm trên trung trực của một cạnh cách đều hai đầu cạnh đó, nên O cách đều cả ba đỉnh.', en: 'Every point on the bisector of a side is equally far from its two ends, so O is equally far from all three vertices.' } } },

          { type: 'chain', title: { vi: 'O nằm ở đâu?', en: 'Where is O?' }, items: [
            { svg: picORight, alt: { vi: 'Tam giác ABC vuông tại A nằm trong đường tròn tâm O. O là trung điểm của cạnh huyền BC, hai nửa BO và OC có vạch bằng nhau.', en: 'Triangle ABC with a right angle at A inside a circle centred at O. O is the midpoint of the hypotenuse BC; BO and OC carry equal tick marks.' },
              text: { vi: 'Tam giác vuông tại A: O là trung điểm của cạnh huyền BC, nên OA = OB = OC = BC : 2.', en: 'Right angle at A: O is the midpoint of the hypotenuse BC, so OA = OB = OC = BC : 2.' } },
            { svg: picOObtuse, alt: { vi: 'Tam giác ABC có góc A tù. Ba đường trung trực màu xanh cắt nhau tại O nằm dưới cạnh BC, ngoài tam giác. Đường tròn tâm O vẫn đi qua A, B, C.', en: 'Triangle ABC with an obtuse angle at A. The three blue perpendicular bisectors meet at O below side BC, outside the triangle. The circle centred at O still passes through A, B, C.' },
              text: { vi: 'Tam giác tù tại A: ba trung trực gặp nhau dưới BC, nên O nằm **ngoài** tam giác, dù vẫn cách đều ba đỉnh.', en: 'Obtuse at A: the three bisectors meet below BC, so O is **outside** the triangle. It is still equally far from the vertices.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"Điểm cách đều ba đỉnh luôn nằm giữa tam giác."** Sai. Tam giác nhọn thì O ở trong, tam giác vuông thì O là trung điểm cạnh huyền, tam giác tù thì O ở ngoài.', en: '**"The point equally far from the three vertices is always in the middle."** False. Acute: O is inside. Right: O is the midpoint of the hypotenuse. Obtuse: O is outside.' } },

          { type: 'chain', title: { vi: 'Đường cao và trực tâm (Định lí 2)', en: 'Altitudes and the orthocentre (Theorem 2)' }, items: [
            { svg: picAltDef, alt: { vi: 'Tam giác nhọn ABC, đoạn AD màu đỏ kẻ từ A xuống cạnh BC, có dấu góc vuông tại D. Ghi AD ⊥ BC.', en: 'Acute triangle ABC; red segment AD drawn from A down to side BC with a right-angle mark at D. It reads AD ⊥ BC.' },
              text: { vi: 'Đoạn AD kẻ từ A, vuông góc với cạnh BC, là **đường cao** xuất phát từ A. Mỗi tam giác có ba đường cao.', en: 'The segment AD from A, perpendicular to side BC, is the **altitude** from A. Every triangle has three altitudes.' } },
            { svg: picAltObtuse, alt: { vi: 'Tam giác ABC có góc B tù. Cạnh CB được kéo dài bằng nét đứt qua B tới D. Đoạn AD màu đỏ vuông góc với đường thẳng BC tại D, ngoài tam giác.', en: 'Triangle ABC with an obtuse angle at B. Side CB is extended (dashed) past B to D. The red segment AD is perpendicular to line BC at D, outside the triangle.' },
              text: { vi: 'Góc B tù: chân D rơi trên phần kéo dài của CB. AD vẫn là đường cao vì vuông góc với **đường thẳng** BC.', en: 'If angle B is obtuse, the foot D lands on CB extended. AD is still the altitude, because AD is perpendicular to the **line** BC.' } },
            { svg: picThreeAlt, alt: { vi: 'Tam giác nhọn ABC với ba đường cao AD, BE, CF màu đỏ, mỗi đường có dấu góc vuông ở chân. Cả ba cắt nhau tại H bên trong tam giác.', en: 'Acute triangle ABC with three red altitudes AD, BE, CF, each with a right-angle mark at its foot. All three meet at H inside the triangle.' },
              text: { vi: 'Ba đường cao cùng đi qua một điểm H, gọi là **trực tâm**. Vẽ hai đường cao là tìm được H.', en: 'The three altitudes pass through one point H, the **orthocentre**. Two altitudes are enough to find H.' } }
          ] },
          { type: 'check', question: { id: 'c-alt-def', type: 'mcq', kind: 'explain',
            figure: { svg: picAltPick, alt: { vi: 'Tam giác ABC có góc B tù. Từ A có ba đoạn cùng màu tím: AD tới điểm D trên phần kéo dài của CB, AE tới điểm E trên BC, AM tới trung điểm M của BC.', en: 'Triangle ABC with an obtuse angle at B. Three purple segments leave A: AD to D on CB extended, AE to a point E on BC, and AM to the midpoint M of BC.' } },
            prompt: { vi: 'Tam giác ABC có góc B tù. Trong hình, đoạn nào là đường cao kẻ từ A?', en: 'Triangle ABC has an obtuse angle at B. In the picture, which segment is the altitude from A?' },
            options: [
              { text: { vi: 'AD', en: 'AD' }, correct: true, feedback: { vi: 'Đúng. AD vuông góc với đường thẳng BC. Góc B tù nên chân D nằm trên phần kéo dài của CB.', en: 'Right. AD is perpendicular to the line BC. Angle B is obtuse, so the foot D lies on CB extended.' } },
              { text: { vi: 'AM', en: 'AM' }, feedback: { vi: 'M là trung điểm BC, nên AM là đường trung tuyến. AM không vuông góc với BC.', en: 'M is the midpoint of BC, so AM is a median. AM is not perpendicular to BC.' } },
              { text: { vi: 'AE', en: 'AE' }, feedback: { vi: 'AE chia đôi góc A, đó là đường phân giác. Đường cao phải tạo góc vuông với đường thẳng BC.', en: 'AE halves angle A: it is the bisector. An altitude must make a right angle with the line BC.' } },
              { text: { vi: 'AB', en: 'AB' }, feedback: { vi: 'AB là một cạnh. Góc B tù nên AB không vuông góc với BC.', en: 'AB is a side. Angle B is obtuse, so AB is not perpendicular to BC.' } }
            ],
            explain: { vi: 'Đường cao từ A là đoạn kẻ từ A, vuông góc với đường thẳng BC. Chân của nó có thể nằm ngoài đoạn BC.', en: 'The altitude from A goes from A perpendicular to the line BC. Its foot may lie outside segment BC.' } } },

          { type: 'chain', title: { vi: 'Trực tâm nằm ở đâu?', en: 'Where is the orthocentre?' }, items: [
            { svg: picHRight, alt: { vi: 'Tam giác ABC vuông tại A. Hai cạnh góc vuông AB, AC tô đỏ đậm, đường cao AD kẻ xuống BC. Ba đường gặp nhau tại A, ghi H = A.', en: 'Triangle ABC with a right angle at A. The legs AB and AC are thick red, and the altitude AD goes down to BC. All three meet at A, labelled H = A.' },
              text: { vi: 'Vuông tại A: AB ⊥ AC nên AB, AC đã là hai đường cao. Chúng gặp nhau tại A, vậy H trùng A.', en: 'Right angle at A: AB ⊥ AC, so AB and AC are already two altitudes. They meet at A, so H is A.' } },
            { svg: picHObtuse, alt: { vi: 'Tam giác ABC có góc A tù. Cạnh CA và BA được kéo dài bằng nét đứt qua A tới E và F. Ba đường cao kéo dài gặp nhau tại H phía trên A, ngoài tam giác.', en: 'Triangle ABC with an obtuse angle at A. Sides CA and BA are extended (dashed) past A to E and F. The three altitude lines meet at H above A, outside the triangle.' },
              text: { vi: 'Góc A tù: chân E, F nằm trên phần kéo dài của cạnh. Ba đường cao kéo dài gặp nhau ở **ngoài** tam giác.', en: 'Obtuse at A: the feet E and F lie on the sides extended. Extend the three altitudes and they meet at H **outside** the triangle.' } }
          ] },
          { type: 'callout', kind: 'tip', text: { vi: 'Muốn tìm trực tâm của tam giác tù, con **kéo dài** cạnh và đường cao thành đường thẳng. Ba đường thẳng đó vẫn cắt nhau tại một điểm.', en: 'To find the orthocentre of an obtuse triangle, **extend** the sides and the altitudes into lines. Those three lines still meet at one point.' } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Điểm đặc biệt nào của tam giác cũng nằm bên trong."** Sai. G và I luôn ở trong, vì trung tuyến và phân giác không ra khỏi tam giác. O và H thì ra ngoài khi tam giác tù.', en: '**"Every special point of a triangle is inside it."** False. G and I are always inside, because medians and angle bisectors never leave the triangle. O and H move outside when the triangle is obtuse.' } },
          { type: 'figure', svg: picFour, alt: { vi: 'Một tam giác có góc A tù với bốn điểm: O xanh dương nằm dưới BC, H đỏ nằm trên A, cả hai ở ngoài; G tím và I xanh lá ở trong tam giác.', en: 'A triangle with an obtuse angle at A and four points: blue O below BC and red H above A, both outside; purple G and green I inside the triangle.' },
            caption: { vi: 'Cùng một tam giác tù: G, I ở trong; O, H ở ngoài.', en: 'One obtuse triangle: G and I inside; O and H outside.' } },
          { type: 'figure', svg: picEquil, alt: { vi: 'Tam giác đều ABC với ba đoạn từ đỉnh tới trung điểm cạnh đối, mỗi đoạn có dấu góc vuông. Ba đoạn gặp nhau tại một điểm cam ghi O = H = G = I.', en: 'Equilateral triangle ABC with three segments from each vertex to the midpoint of the opposite side, each with a right-angle mark. They meet at one orange point labelled O = H = G = I.' },
            caption: { vi: 'Tam giác đều: từ mỗi đỉnh, đường cao cũng là trung tuyến, phân giác và trung trực. Bốn điểm trùng nhau.', en: 'Equilateral: from each vertex the altitude is also the median, bisector and perpendicular bisector. The four points coincide.' } },
          { type: 'check', question: { id: 'c-inside', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Tam giác ABC có góc B = 130°. Điểm nào chắc chắn nằm bên trong tam giác?', en: 'Triangle ABC has angle B = 130°. Which point is surely inside the triangle?' },
            options: [
              { text: { vi: 'Trọng tâm G', en: 'The centroid G' }, correct: true, feedback: { vi: 'Đúng. Ba đường trung tuyến luôn nằm trong tam giác, nên giao điểm G cũng ở trong.', en: 'Right. The three medians always lie inside the triangle, so their meeting point G is inside too.' } },
              { text: { vi: 'Trực tâm H', en: 'The orthocentre H' }, feedback: { vi: 'Góc B tù nên trực tâm H nằm ngoài tam giác, như tam giác tù trong widget.', en: 'Angle B is obtuse, so H is outside the triangle, as in the obtuse case in the widget.' } },
              { text: { vi: 'Giao điểm O của ba đường trung trực', en: 'The point O where the bisectors of the sides meet' }, feedback: { vi: 'Góc B tù nên O nằm ngoài, ở phía bên kia cạnh AC so với B.', en: 'Angle B is obtuse, so O is outside, across side AC from B.' } },
              { text: { vi: 'Chân đường cao kẻ từ A', en: 'The foot of the altitude from A' }, feedback: { vi: 'Góc B tù nên chân đường cao từ A rơi trên phần kéo dài của CB, ngoài tam giác.', en: 'Angle B is obtuse, so the foot of the altitude from A lands on CB extended, outside the triangle.' } }
            ],
            explain: { vi: 'G và I luôn ở trong tam giác. O và H thì tuỳ tam giác nhọn, vuông hay tù.', en: 'G and I are always inside. Where O and H are depends on whether the triangle is acute, right or obtuse.' } } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: { vi: 'Sơ đồ bốn ô: ô 1 tam giác trong đường tròn tâm O, ghi OA = OB = OC; ô 2 tam giác với ba đường cao đỏ gặp nhau tại H; ô 3 tam giác tù với O và H đều ở ngoài; ô 4 tam giác đều với một điểm ghi O = H = G = I.', en: 'Four boxes: 1 a triangle inside a circle centred at O, OA = OB = OC; 2 a triangle whose three red altitudes meet at H; 3 an obtuse triangle with O and H both outside; 4 an equilateral triangle with one point labelled O = H = G = I.' },
          caption: { vi: 'Cả bài trong một hình.', en: 'The whole lesson in one picture.' } },
        keyPoints: [
          { svg: picSegBis, alt: { vi: 'Điểm M trên trung trực d của AB có MA = MB.', en: 'A point M on the perpendicular bisector d of AB has MA = MB.' },
            text: { vi: 'Điểm trên trung trực của AB cách đều A và B.', en: 'A point on the bisector of AB is equally far from A and B.' } },
          { svg: picCircle, alt: { vi: 'Đường tròn tâm O đi qua ba đỉnh.', en: 'A circle centred at O through the three vertices.' },
            text: { vi: 'Ba đường trung trực đồng quy tại O, và OA = OB = OC.', en: 'The three perpendicular bisectors meet at O, and OA = OB = OC.' } },
          { svg: picAltObtuse, alt: { vi: 'Đường cao AD rơi trên phần kéo dài của CB.', en: 'Altitude AD lands on CB extended.' },
            text: { vi: 'Đường cao: từ đỉnh, vuông góc với đường thẳng chứa cạnh đối.', en: 'Altitude: from a vertex, perpendicular to the line of the opposite side.' } },
          { svg: picThreeAlt, alt: { vi: 'Ba đường cao gặp nhau tại H.', en: 'Three altitudes meet at H.' },
            text: { vi: 'Ba đường cao đồng quy tại trực tâm H.', en: 'The three altitudes meet at the orthocentre H.' } },
          { svg: picFour, alt: { vi: 'Tam giác tù: G, I ở trong, O, H ở ngoài.', en: 'Obtuse triangle: G and I inside, O and H outside.' },
            text: { vi: 'Tam giác tù: O và H ở ngoài; G và I luôn ở trong.', en: 'Obtuse: O and H outside; G and I always inside.' } },
          { svg: picEquil, alt: { vi: 'Tam giác đều có một điểm O = H = G = I.', en: 'An equilateral triangle with one point O = H = G = I.' },
            text: { vi: 'Tam giác đều: bốn điểm O, H, G, I trùng nhau.', en: 'Equilateral: O, H, G and I are one point.' } }
        ],
        links: [
          { lesson: 'm7-triangle-medians-bisectors', note: { vi: 'Bài trước cho hai điểm G và I, luôn nằm trong tam giác. Bài này thêm O và H, hai điểm có thể ra ngoài; ở tam giác đều cả bốn trùng nhau.', en: 'The previous lesson gave G and I, which are always inside. This one adds O and H, which can move outside; in an equilateral triangle all four coincide.' } },
          { lesson: 'm7-right-triangle-congruence', note: { vi: 'SGK chứng minh trực tâm của tam giác đều cách đều ba đỉnh bằng trường hợp cạnh huyền - cạnh góc vuông.', en: 'The textbook proves that the orthocentre of an equilateral triangle is equally far from the vertices with the hypotenuse-leg case.' } },
          { lesson: 'm7-congruent-triangles', note: { vi: 'Trường hợp c.c.c cho thấy trong tam giác cân tại A, trung tuyến AI cũng là trung trực của BC.', en: 'The SSS case shows that in a triangle isosceles at A, the median AI is also the perpendicular bisector of BC.' } }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'q-perp-point', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Điểm M nằm trên đường trung trực của đoạn thẳng AB. Ta biết chắc điều gì?', en: 'Point M lies on the perpendicular bisector of segment AB. What do we know for sure?' },
            options: [
              { text: { vi: 'MA = MB', en: 'MA = MB' }, correct: true, feedback: { vi: 'Đúng. Mọi điểm trên đường trung trực của một đoạn thẳng cách đều hai đầu mút của đoạn đó.', en: 'Right. Every point on the perpendicular bisector of a segment is equally far from its two ends.' } },
              { text: { vi: 'M là trung điểm của AB', en: 'M is the midpoint of AB' }, feedback: { vi: 'Trung điểm chỉ là một điểm của đường trung trực. M có thể nằm cao hơn, khi đó M không thuộc AB.', en: 'The midpoint is only one point of the bisector. M can sit higher up, off segment AB.' } },
              { text: { vi: 'MA vuông góc với AB', en: 'MA is perpendicular to AB' }, feedback: { vi: 'Đường trung trực vuông góc với AB, còn đoạn MA thì nói chung là đường xiên.', en: 'The bisector is perpendicular to AB; the segment MA is usually slanted.' } },
              { text: { vi: 'MA = AB', en: 'MA = AB' }, feedback: { vi: 'Không có lí do để MA bằng AB. Điều chắc chắn chỉ là MA = MB.', en: 'There is no reason for MA to equal AB. The only sure fact is MA = MB.' } }
            ],
            explain: { vi: 'Đường trung trực của AB vuông góc với AB tại trung điểm. Mọi điểm trên nó cách đều A và B.', en: 'The perpendicular bisector of AB is perpendicular to AB at its midpoint. Every point on it is equally far from A and B.' } },

          { id: 'q-oc', type: 'numeric', kind: 'compute',
            prompt: { vi: 'O là giao điểm ba đường trung trực của tam giác ABC, OA = 4 cm. Tính OB + OC (cm).', en: 'O is where the perpendicular bisectors of triangle ABC meet, and OA = 4 cm. Find OB + OC (in cm).' },
            answer: 8, tolerance: 0.001, unit: { vi: 'cm', en: 'cm' },
            commonErrors: [
              { value: 4, feedback: { vi: 'Con mới tính một đoạn. OB = 4 cm và OC = 4 cm, cần cộng cả hai.', en: 'That is only one length. OB = 4 cm and OC = 4 cm; add both.' } },
              { value: 12, feedback: { vi: '12 là OA + OB + OC. Đề chỉ hỏi OB + OC.', en: '12 is OA + OB + OC. The question asks only for OB + OC.' } },
              { value: 16, feedback: { vi: 'Con nhân đôi như với trọng tâm. Ở đây không có tỉ lệ 2 : 1, chỉ có OA = OB = OC = 4 cm.', en: 'You doubled as for a centroid. There is no 2 : 1 here, only OA = OB = OC = 4 cm.' } }
            ],
            wrongFeedback: { vi: 'O cách đều ba đỉnh: OB và OC đều bằng OA.', en: 'O is equally far from the three vertices: OB and OC both equal OA.' },
            explain: { vi: 'OB = OC = OA = 4 cm, nên OB + OC = 8 cm.', en: 'OB = OC = OA = 4 cm, so OB + OC = 8 cm.' } },

          { id: 'q-ortho-right', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Tam giác MNP vuông tại N. Trực tâm của tam giác MNP nằm ở đâu?', en: 'Triangle MNP has a right angle at N. Where is its orthocentre?' },
            options: [
              { text: { vi: 'Tại đỉnh N', en: 'At vertex N' }, correct: true, feedback: { vi: 'Đúng. NM ⊥ NP nên NM là đường cao từ M, NP là đường cao từ P. Hai đường này gặp nhau tại N.', en: 'Right. NM ⊥ NP, so NM is the altitude from M and NP the altitude from P. They meet at N.' } },
              { text: { vi: 'Tại trung điểm của MP', en: 'At the midpoint of MP' }, feedback: { vi: 'Trung điểm cạnh huyền MP là điểm cách đều ba đỉnh O, không phải trực tâm.', en: 'The midpoint of the hypotenuse MP is the point O equally far from the vertices, not the orthocentre.' } },
              { text: { vi: 'Bên ngoài tam giác', en: 'Outside the triangle' }, feedback: { vi: 'Trực tâm ra ngoài khi tam giác có góc tù. Tam giác vuông thì trực tâm trùng đỉnh góc vuông.', en: 'H goes outside when the triangle has an obtuse angle. In a right triangle it is the right-angle vertex.' } },
              { text: { vi: 'Bên trong tam giác', en: 'Inside the triangle' }, feedback: { vi: 'Trực tâm ở trong khi cả ba góc đều nhọn. Ở đây góc N vuông.', en: 'H is inside when all three angles are acute. Here angle N is right.' } }
            ],
            explain: { vi: 'Tam giác vuông: hai cạnh góc vuông là hai đường cao, nên trực tâm là đỉnh góc vuông.', en: 'Right triangle: the two legs are altitudes, so the orthocentre is the right-angle vertex.' } },

          { id: 'q-circum-obtuse', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Trong widget, con kéo A xuống thấp dần cho tới khi góc A tù. Điểm O dịch chuyển thế nào?', en: 'In the widget you pull A lower and lower until angle A is obtuse. How does O move?' },
            options: [
              { text: { vi: 'O đi qua cạnh BC rồi ra ngoài tam giác.', en: 'O crosses side BC and leaves the triangle.' }, correct: true, feedback: { vi: 'Đúng. Khi góc A vuông, O nằm đúng trung điểm BC. Khi góc A tù, O sang phía bên kia BC.', en: 'Right. When angle A is right, O sits exactly at the midpoint of BC. When angle A is obtuse, O moves across BC.' } },
              { text: { vi: 'O luôn ở giữa tam giác vì nó cách đều ba đỉnh.', en: 'O stays in the middle because it is equally far from the vertices.' }, feedback: { vi: 'Cách đều ba đỉnh không có nghĩa là ở giữa. Trong widget, đường tròn qua ba đỉnh có tâm ra ngoài khi góc A tù.', en: 'Equally far from the vertices does not mean in the middle. In the widget the circle\'s centre leaves the triangle when angle A is obtuse.' } },
              { text: { vi: 'O đứng yên vì B và C không đổi.', en: 'O stays put because B and C do not move.' }, feedback: { vi: 'O luôn nằm trên trung trực của BC, nhưng nó chạy lên xuống trên đường đó khi A đổi chỗ.', en: 'O always stays on the bisector of BC, but it slides along that line as A moves.' } },
              { text: { vi: 'O chạy tới trùng với đỉnh A.', en: 'O runs into vertex A.' }, feedback: { vi: 'Nếu O trùng A thì OA = 0, khi đó OB, OC cũng phải bằng 0. Điều đó vô lí.', en: 'If O were A, then OA = 0, so OB and OC would be 0 too. Impossible.' } }
            ],
            explain: { vi: 'Nhọn: O ở trong. Vuông: O là trung điểm cạnh huyền. Tù: O ở ngoài, phía bên kia cạnh dài nhất.', en: 'Acute: O inside. Right: O at the midpoint of the hypotenuse. Obtuse: O outside, across the longest side.' } },

          { id: 'q-ortho-error', type: 'mcq', kind: 'find-error',
            figure: { svg: picHObtuse, alt: { vi: 'Tam giác ABC có góc A tù. Cạnh CA và BA được kéo dài qua A. Ba đường cao kéo dài gặp nhau tại H phía trên A, ngoài tam giác.', en: 'Triangle ABC with an obtuse angle at A. Sides CA and BA are extended past A. The three altitude lines meet at H above A, outside the triangle.' } },
            prompt: { vi: 'Bạn Minh nói: "Đường cao luôn kẻ vào trong tam giác, nên trực tâm luôn ở trong." Nhìn hình, Minh sai ở đâu?', en: 'Minh says: "Altitudes always go into the triangle, so the orthocentre is always inside." Looking at the picture, where is Minh wrong?' },
            options: [
              { text: { vi: 'Góc A tù làm hai đường cao rơi ra ngoài.', en: 'The obtuse angle A sends two altitudes outside.' }, correct: true, feedback: { vi: 'Đúng. Đường cao từ B và từ C có chân trên phần kéo dài của cạnh, nên chúng gặp nhau ở ngoài, phía trên A.', en: 'Right. The altitudes from B and C have their feet on the sides extended, so they meet outside, above A.' } },
              { text: { vi: 'Tam giác này chỉ có hai đường cao.', en: 'This triangle has only two altitudes.' }, feedback: { vi: 'Tam giác nào cũng có ba đường cao, mỗi đỉnh một đường. Ở đây đường cao từ A vẫn rơi xuống BC.', en: 'Every triangle has three altitudes, one from each vertex. Here the one from A still lands on BC.' } },
              { text: { vi: 'Ba đường cao này không gặp nhau.', en: 'These three altitudes never meet.' }, feedback: { vi: 'Ba đường cao luôn đồng quy (Định lí 2). Kéo dài chúng thành đường thẳng thì cả ba cùng qua H.', en: 'The altitudes are always concurrent (Theorem 2). Extended into lines, all three pass through H.' } },
              { text: { vi: 'Minh đúng, hình vẽ sai.', en: 'Minh is right; the picture is wrong.' }, feedback: { vi: 'Hình được tính đúng: AH ⊥ BC, BH ⊥ CA, CH ⊥ AB. Tam giác tù thì trực tâm ở ngoài.', en: 'The picture is computed: AH ⊥ BC, BH ⊥ CA, CH ⊥ AB. An obtuse triangle has its orthocentre outside.' } }
            ],
            explain: { vi: 'Nhọn: H ở trong. Vuông: H trùng đỉnh góc vuông. Tù: H ở ngoài.', en: 'Acute: H inside. Right: H at the right-angle vertex. Obtuse: H outside.' } },

          { id: 'q-ch-perp', type: 'numeric', kind: 'compute',
            figure: { svg: picCH, alt: { vi: 'Tam giác nhọn ABC với hai đường cao đỏ AD và BE cắt nhau tại H. Đường nét đứt màu cam đi từ C qua H, cắt AB tại F. Tại F có dấu hỏi.', en: 'Acute triangle ABC with red altitudes AD and BE meeting at H. An orange dashed line goes from C through H and meets AB at F, marked with a question sign.' } },
            prompt: { vi: 'Hai đường cao AD và BE cắt nhau tại H. Đường thẳng CH cắt AB tại F. Góc BFC bằng bao nhiêu độ?', en: 'Altitudes AD and BE meet at H. Line CH meets AB at F. How many degrees is angle BFC?' },
            answer: 90, tolerance: 0.001, unit: { vi: '°', en: '°' },
            commonErrors: [
              { value: 45, feedback: { vi: 'CH không chia đôi góc vuông nào. H là trực tâm nên CF là đường cao thứ ba, CF ⊥ AB.', en: 'CH halves no right angle. H is the orthocentre, so CF is the third altitude: CF ⊥ AB.' } },
              { value: 180, feedback: { vi: '180° là góc bẹt AFB. Góc BFC tạo bởi FB và FC, mà CF ⊥ AB.', en: '180° is the straight angle AFB. Angle BFC is between FB and FC, and CF ⊥ AB.' } },
              { value: 60, feedback: { vi: 'Không cần đo hay đoán. Ba đường cao đồng quy, nên CF là đường cao và góc BFC vuông.', en: 'No need to measure or guess. The altitudes are concurrent, so CF is an altitude and angle BFC is right.' } }
            ],
            wrongFeedback: { vi: 'Ba đường cao cùng đi qua H, nên đường thẳng CH chứa đường cao thứ ba.', en: 'All three altitudes pass through H, so line CH carries the third altitude.' },
            explain: { vi: 'Ba đường cao đồng quy tại H, vậy CF là đường cao từ C: CF ⊥ AB, góc BFC = 90°.', en: 'The altitudes meet at H, so CF is the altitude from C: CF ⊥ AB and angle BFC = 90°.' } },

          { id: 'q-equilateral', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Trong tam giác đều, bốn điểm O (ba trung trực), H (trực tâm), G (trọng tâm), I (ba phân giác) nằm thế nào?', en: 'In an equilateral triangle, how do O (perpendicular bisectors), H (orthocentre), G (centroid) and I (angle bisectors) lie?' },
            options: [
              { text: { vi: 'Trùng nhau tại một điểm.', en: 'They are one and the same point.' }, correct: true, feedback: { vi: 'Đúng. Trong tam giác đều, đường cao từ mỗi đỉnh cũng là trung tuyến, phân giác và trung trực, nên bốn điểm là một.', en: 'Right. In an equilateral triangle the altitude from each vertex is also the median, bisector and perpendicular bisector, so the four points are one.' } },
              { text: { vi: 'Là bốn điểm khác nhau, rất gần nhau.', en: 'Four different points, very close together.' }, feedback: { vi: 'Bốn loại đường từ một đỉnh trùng nhau thành một đường, nên các giao điểm trùng hẳn, không chỉ ở gần.', en: 'From each vertex the four kinds of line are one line, so the points coincide exactly, not just nearly.' } },
              { text: { vi: 'Chỉ G và I trùng nhau.', en: 'Only G and I coincide.' }, feedback: { vi: 'Bài trước con đã thấy G = I ở tam giác đều. O và H cũng trùng vào đó, vì đường cao và trung trực cũng là cùng đường ấy.', en: 'Last lesson showed G = I here. O and H join them, because the altitude and perpendicular bisector are that same line.' } },
              { text: { vi: 'Chỉ O và H trùng nhau.', en: 'Only O and H coincide.' }, feedback: { vi: 'O và H có trùng nhau, nhưng G và I cũng trùng vào chính điểm đó.', en: 'O and H do coincide, but G and I land on that very point too.' } }
            ],
            explain: { vi: 'Tam giác đều cân tại mỗi đỉnh, nên mỗi đường cao cũng là trung tuyến, phân giác, trung trực. Bốn điểm trùng nhau.', en: 'An equilateral triangle is isosceles at every vertex, so each altitude is also a median, bisector and perpendicular bisector. The four points coincide.' } },

          { id: 'q-classify', type: 'classify', kind: 'explain',
            prompt: { vi: 'Xếp mỗi tính chất vào đúng điểm của nó.', en: 'Sort each property to its point.' },
            buckets: [
              { id: 'o', label: { vi: 'O: giao ba trung trực', en: 'O: perpendicular bisectors' } },
              { id: 'h', label: { vi: 'H: trực tâm', en: 'H: orthocentre' } },
              { id: 'g', label: { vi: 'G: trọng tâm', en: 'G: centroid' } },
              { id: 'i', label: { vi: 'I: giao ba phân giác', en: 'I: angle bisectors' } }
            ],
            items: [
              { text: { vi: 'Cách đều ba đỉnh', en: 'Equally far from the three vertices' }, bucket: 'o', feedback: { vi: 'O nằm trên trung trực của mỗi cạnh, nên cách đều ba đỉnh.', en: 'O lies on the bisector of every side, so it is equally far from the vertices.' } },
              { text: { vi: 'Là trung điểm cạnh huyền của tam giác vuông', en: 'The midpoint of the hypotenuse of a right triangle' }, bucket: 'o', feedback: { vi: 'Ở tam giác vuông, O là trung điểm cạnh huyền.', en: 'In a right triangle, O is the midpoint of the hypotenuse.' } },
              { text: { vi: 'Trùng đỉnh góc vuông của tam giác vuông', en: 'The right-angle vertex of a right triangle' }, bucket: 'h', feedback: { vi: 'Hai cạnh góc vuông là hai đường cao, nên H là đỉnh góc vuông.', en: 'The legs are two altitudes, so H is the right-angle vertex.' } },
              { text: { vi: 'Ra ngoài khi tam giác tù, phía trên góc tù', en: 'Outside an obtuse triangle, beyond the obtuse angle' }, bucket: 'h', feedback: { vi: 'Đường cao từ hai đỉnh nhọn rơi ra ngoài và gặp nhau phía sau góc tù: đó là H.', en: 'The altitudes from the two acute vertices fall outside and meet beyond the obtuse angle: that is H.' } },
              { text: { vi: 'Nằm trên trung tuyến AM, GA = 2/3 AM', en: 'On median AM, with GA = 2/3 of AM' }, bucket: 'g', feedback: { vi: 'Tỉ lệ 2/3 trên trung tuyến là của trọng tâm G.', en: 'The 2/3 ratio on a median is the centroid G.' } },
              { text: { vi: 'Cách đều ba cạnh', en: 'Equally far from the three sides' }, bucket: 'i', feedback: { vi: 'I nằm trên phân giác của mỗi góc, nên cách đều ba cạnh.', en: 'I lies on every angle bisector, so it is equally far from the sides.' } }
            ],
            explain: { vi: 'Đỉnh → O; cạnh → I; trung tuyến 2/3 → G; góc vuông và đường cao → H.', en: 'Vertices: O. Sides: I. Median 2/3: G. Right angle and altitudes: H.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Điểm cách đều ba đỉnh giúp chọn chỗ đào giếng, cắm cột phát sóng hay vẽ đường tròn qua ba điểm. Đường cao là chiều cao thật mà con đo bằng dây dọi.', en: 'The point equally far from three vertices helps place a well or a radio mast, or draw a circle through three points. An altitude is the real height you measure with a plumb line.' },
        figure: { svg: picEquil, alt: { vi: 'Tam giác đều với một điểm chung ghi O = H = G = I.', en: 'An equilateral triangle with one shared point labelled O = H = G = I.' } },
        mission: { vi: 'Vẽ một tam giác bất kì lên giấy. Gấp giấy để A trùng B: nếp gấp là trung trực của AB. Gấp tiếp để B trùng C. Hai nếp gấp cắt nhau tại O. Dùng compa tâm O, bán kính OA, kiểm tra đường tròn có đi qua cả B và C không.', en: 'Draw any triangle on paper. Fold so that A lands on B: the crease is the perpendicular bisector of AB. Fold again so B lands on C. The two creases cross at O. With a compass centred at O and radius OA, check that the circle also passes through B and C.' },
        questions: [
          { id: 'a-well', type: 'mcq', kind: 'real-world',
            figure: { svg: picWell, alt: { vi: 'Ba ngôi nhà A, B, C tạo thành tam giác nhọn. Ở giữa có cái giếng với dấu hỏi, ba đường nét đứt từ giếng tới ba nhà dài bằng nhau.', en: 'Three houses A, B, C form an acute triangle. A well with a question mark stands inside, joined to the three houses by three equal dashed lines.' } },
            prompt: { vi: 'Ba nhà A, B, C muốn đào chung một giếng cách đều ba nhà. Con tìm chỗ đào bằng cách nào?', en: 'Houses A, B, C want one well equally far from all three. How do you find the spot?' },
            options: [
              { text: { vi: 'Vẽ trung trực của AB và BC, lấy giao điểm.', en: 'Draw the perpendicular bisectors of AB and BC; take where they cross.' }, correct: true, feedback: { vi: 'Đúng. Giao điểm nằm trên trung trực của AB và của BC, nên cách đều A, B và C.', en: 'Right. The crossing is on the bisectors of AB and BC, so it is equally far from A, B and C.' } },
              { text: { vi: 'Vẽ hai trung tuyến từ A và từ B, lấy giao điểm.', en: 'Draw the medians from A and B; take where they cross.' }, feedback: { vi: 'Đó là trọng tâm, điểm thăng bằng của miếng bìa. Nói chung trọng tâm không cách đều ba đỉnh.', en: 'That is the centroid, the balancing point of a card. In general it is not equally far from the vertices.' } },
              { text: { vi: 'Vẽ phân giác của góc A và góc B, lấy giao điểm.', en: 'Draw the bisectors of angles A and B; take where they cross.' }, feedback: { vi: 'Đó là điểm cách đều ba **cạnh**, tức ba con đường nối các nhà, không phải ba ngôi nhà.', en: 'That point is equally far from the three **sides**, the paths between the houses, not from the houses.' } },
              { text: { vi: 'Lấy trung điểm của cạnh dài nhất.', en: 'Take the midpoint of the longest side.' }, feedback: { vi: 'Chỉ đúng khi tam giác vuông, vì khi đó cạnh dài nhất là cạnh huyền. Tam giác ba nhà này nhọn.', en: 'That works only for a right triangle, whose longest side is the hypotenuse. This triangle is acute.' } }
            ],
            explain: { vi: 'Hai đường trung trực là đủ: giao điểm của chúng nằm luôn trên đường trung trực thứ ba.', en: 'Two perpendicular bisectors are enough: their crossing also lies on the third one.' } },

          { id: 'a-circle-right', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Miếng bìa hình tam giác ABC vuông tại A, cạnh huyền BC = 10 cm. Muốn vẽ đường tròn đi qua cả ba đỉnh, con đặt mũi compa ở đâu?', en: 'A card triangle ABC has a right angle at A and hypotenuse BC = 10 cm. To draw a circle through all three vertices, where does the compass point go?' },
            options: [
              { text: { vi: 'Trung điểm BC, mở compa 5 cm.', en: 'At the midpoint of BC, radius 5 cm.' }, correct: true, feedback: { vi: 'Đúng. Tam giác vuông có O là trung điểm cạnh huyền, nên OA = OB = OC = 5 cm.', en: 'Right. In a right triangle O is the midpoint of the hypotenuse, so OA = OB = OC = 5 cm.' } },
              { text: { vi: 'Tại đỉnh A, mở compa 10 cm.', en: 'At vertex A, radius 10 cm.' }, feedback: { vi: 'Đường tròn tâm A không đi qua chính A. Tâm phải cách đều cả ba đỉnh.', en: 'A circle centred at A cannot pass through A itself. The centre must be equally far from all three vertices.' } },
              { text: { vi: 'Tại trọng tâm G, mở compa 5 cm.', en: 'At the centroid G, radius 5 cm.' }, feedback: { vi: 'G nói chung không cách đều ba đỉnh. Ở tam giác vuông, điểm cách đều ba đỉnh là trung điểm cạnh huyền.', en: 'G is usually not equally far from the vertices. In a right triangle that point is the midpoint of the hypotenuse.' } },
              { text: { vi: 'Trung điểm BC, mở compa 10 cm.', en: 'At the midpoint of BC, radius 10 cm.' }, feedback: { vi: 'Tâm đúng rồi, nhưng bán kính là OB = BC : 2 = 5 cm, không phải cả BC.', en: 'The centre is right, but the radius is OB = BC : 2 = 5 cm, not the whole of BC.' } }
            ],
            explain: { vi: 'Tam giác vuông: giao điểm ba đường trung trực là trung điểm cạnh huyền, bán kính bằng nửa cạnh huyền.', en: 'Right triangle: the perpendicular bisectors meet at the midpoint of the hypotenuse; the radius is half the hypotenuse.' } },

          { id: 'a-sail', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Cánh buồm hình tam giác ABC có góc B tù, cạnh BC nằm ngang. Con thả dây dọi từ A để đo đường cao ứng với cạnh BC. Dây dọi chạm đường thẳng BC ở đâu?', en: 'A triangular sail ABC has an obtuse angle at B, with side BC horizontal. You hang a plumb line from A to measure the altitude to BC. Where does it meet the line BC?' },
            options: [
              { text: { vi: 'Ngoài đoạn BC, phía bên B.', en: 'Outside segment BC, beyond B.' }, correct: true, feedback: { vi: 'Đúng. Góc B tù nên A chếch ra ngoài B. Dây dọi vuông góc với BC và chạm phần kéo dài của CB.', en: 'Right. Angle B is obtuse, so A leans out past B. The plumb line is perpendicular to BC and meets CB extended.' } },
              { text: { vi: 'Tại trung điểm của cạnh BC.', en: 'At the midpoint of side BC.' }, feedback: { vi: 'Đó là chân trung tuyến. Dây dọi rơi thẳng đứng, vuông góc với BC, không nhắm vào trung điểm.', en: 'That is the foot of the median. A plumb line hangs straight down, perpendicular to BC, not aimed at the midpoint.' } },
              { text: { vi: 'Đúng tại đỉnh B của cánh buồm.', en: 'Exactly at vertex B of the sail.' }, feedback: { vi: 'Chỉ đúng khi góc B vuông. Góc B tù nên dây dọi rơi ra ngoài đoạn BC.', en: 'Only if angle B were right. It is obtuse, so the line falls outside segment BC.' } },
              { text: { vi: 'Giữa B và C, gần C hơn.', en: 'Between B and C, nearer C.' }, feedback: { vi: 'Góc B tù nghĩa là A nằm chếch ra phía ngoài B, nên chân dây dọi ở ngoài đoạn BC.', en: 'An obtuse angle at B means A leans out past B, so the foot is outside segment BC.' } }
            ],
            explain: { vi: 'Đường cao vuông góc với đường thẳng chứa cạnh đối. Với góc tù, chân đường cao nằm trên phần kéo dài.', en: 'An altitude is perpendicular to the line of the opposite side. With an obtuse angle, its foot is on the extension.' } },

          { id: 'a-outside-connect', type: 'multi', kind: 'connect',
            prompt: { vi: 'Ở bài trước con đã gặp trọng tâm G và giao điểm ba phân giác I. Tam giác ABC có góc A tù. Chọn **tất cả** các điểm nằm ngoài tam giác.', en: 'Last lesson you met the centroid G and the bisector point I. Triangle ABC has an obtuse angle at A. Choose **all** the points that are outside the triangle.' },
            options: [
              { text: { vi: 'Giao điểm O của ba đường trung trực', en: 'The point O where the perpendicular bisectors meet' }, correct: true, feedback: { vi: 'Đúng. Góc A tù nên O nằm phía bên kia cạnh BC.', en: 'Right. Angle A is obtuse, so O lies across side BC.' } },
              { text: { vi: 'Trực tâm H', en: 'The orthocentre H' }, correct: true, feedback: { vi: 'Đúng. Hai đường cao từ B và C rơi ra ngoài và gặp nhau phía trên A.', en: 'Right. The altitudes from B and C fall outside and meet above A.' } },
              { text: { vi: 'Trọng tâm G', en: 'The centroid G' }, feedback: { vi: 'G nằm trên trung tuyến, mà trung tuyến luôn ở trong tam giác.', en: 'G lies on a median, and medians always stay inside the triangle.' } },
              { text: { vi: 'Giao điểm I của ba đường phân giác', en: 'The point I where the angle bisectors meet' }, feedback: { vi: 'Đường phân giác đi từ đỉnh tới cạnh đối, luôn ở trong tam giác, nên I cũng ở trong.', en: 'An angle bisector runs from a vertex to the opposite side, always inside, so I is inside too.' } }
            ],
            explain: { vi: 'G và I của bài trước luôn ở trong. O và H của bài này ra ngoài khi tam giác tù.', en: 'G and I from the last lesson are always inside. O and H from this lesson go outside for an obtuse triangle.' } },

          { id: 'a-equil-logo', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Một logo hình tam giác đều. Người vẽ muốn đặt một chấm tròn vừa cách đều ba đỉnh, vừa cách đều ba cạnh. Có làm được không?', en: 'A logo is an equilateral triangle. The designer wants one dot equally far from the three vertices and from the three sides. Is it possible?' },
            options: [
              { text: { vi: 'Được, vì ở tam giác đều O trùng I.', en: 'Yes: in an equilateral triangle O is I.' }, correct: true, feedback: { vi: 'Đúng. Tam giác đều có O, H, G, I trùng nhau, nên một chấm làm được cả hai việc.', en: 'Right. In an equilateral triangle O, H, G and I coincide, so one dot does both jobs.' } },
              { text: { vi: 'Không, vì O và I luôn là hai điểm khác nhau.', en: 'No: O and I are always two different points.' }, feedback: { vi: 'O và I khác nhau ở tam giác thường. Riêng tam giác đều thì chúng trùng nhau.', en: 'O and I differ in a general triangle, but in an equilateral one they coincide.' } },
              { text: { vi: 'Được, nhưng chấm phải nằm trên một cạnh.', en: 'Yes, but the dot must sit on a side.' }, feedback: { vi: 'Chấm nằm trên cạnh thì cách cạnh đó 0, không thể cách đều ba cạnh. Chấm phải ở chính giữa.', en: 'A dot on a side is 0 away from it, so it cannot be equally far from all three sides. It must be in the centre.' } },
              { text: { vi: 'Chỉ được nếu logo là tam giác vuông.', en: 'Only if the logo were a right triangle.' }, feedback: { vi: 'Tam giác vuông thì O ở trung điểm cạnh huyền, nằm trên cạnh, không cách đều ba cạnh.', en: 'In a right triangle O is the midpoint of the hypotenuse, on a side, so not equally far from the sides.' } }
            ],
            explain: { vi: 'SGK cũng cho thấy: trong tam giác đều, điểm cách đều ba đỉnh cũng cách đều ba cạnh.', en: 'The textbook shows it too: in an equilateral triangle the point equally far from the vertices is also equally far from the sides.' } }
        ]
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'card-perp', front: { vi: 'Điểm nằm trên đường trung trực của đoạn AB có tính chất gì?', en: 'What is special about a point on the perpendicular bisector of AB?' }, back: { vi: 'Nó cách đều hai đầu mút: MA = MB.', en: 'It is equally far from both ends: MA = MB.' }, figure: { svg: picSegBis, alt: { vi: 'M trên trung trực d, MA = MB.', en: 'M on bisector d, MA = MB.' } } },
          { id: 'card-o', front: { vi: 'Vì sao giao điểm ba đường trung trực cách đều ba đỉnh?', en: 'Why is the meeting point of the perpendicular bisectors equally far from the vertices?' }, back: { vi: 'O nằm trên trung trực của BC nên OB = OC, trên trung trực của CA nên OC = OA.', en: 'O is on the bisector of BC, so OB = OC, and on the bisector of CA, so OC = OA.' } },
          { id: 'card-o-pos', front: { vi: 'Giao điểm ba đường trung trực nằm ở đâu với tam giác nhọn, vuông, tù?', en: 'Where do the perpendicular bisectors meet in an acute, a right and an obtuse triangle?' }, back: { vi: 'Nhọn: bên trong. Vuông: trung điểm cạnh huyền. Tù: bên ngoài.', en: 'Acute: inside. Right: midpoint of the hypotenuse. Obtuse: outside.' } },
          { id: 'card-alt', front: { vi: 'Đường cao kẻ từ đỉnh A là đoạn nào?', en: 'Which segment is the altitude from vertex A?' }, back: { vi: 'Đoạn kẻ từ A vuông góc với đường thẳng BC. Chân của nó có thể nằm ngoài đoạn BC.', en: 'The segment from A perpendicular to the line BC. Its foot can lie outside segment BC.' }, figure: { svg: picAltObtuse, alt: { vi: 'Đường cao AD rơi trên phần kéo dài của CB.', en: 'Altitude AD lands on CB extended.' } } },
          { id: 'card-h-pos', front: { vi: 'Trực tâm nằm ở đâu với tam giác nhọn, vuông, tù?', en: 'Where is the orthocentre of an acute, a right and an obtuse triangle?' }, back: { vi: 'Nhọn: bên trong. Vuông: trùng đỉnh góc vuông. Tù: bên ngoài.', en: 'Acute: inside. Right: at the right-angle vertex. Obtuse: outside.' } },
          { id: 'card-myth', front: { vi: 'Bạn nói: "Điểm đặc biệt nào của tam giác cũng nằm bên trong." Đúng không?', en: 'A friend says: "Every special point of a triangle is inside it." True?' }, back: { vi: 'Không. Chỉ G và I luôn ở trong; O và H ra ngoài khi tam giác tù.', en: 'No. Only G and I are always inside; O and H go outside in an obtuse triangle.' }, figure: { svg: picFour, alt: { vi: 'Tam giác tù: G, I ở trong, O, H ở ngoài.', en: 'Obtuse triangle: G and I inside, O and H outside.' } } },
          { id: 'card-equil', front: { vi: 'Vì sao trong tam giác đều bốn điểm O, H, G, I trùng nhau?', en: 'Why do O, H, G and I coincide in an equilateral triangle?' }, back: { vi: 'Vì từ mỗi đỉnh, đường cao cũng là trung tuyến, phân giác và trung trực.', en: 'Because from each vertex the altitude is also the median, bisector and perpendicular bisector.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
