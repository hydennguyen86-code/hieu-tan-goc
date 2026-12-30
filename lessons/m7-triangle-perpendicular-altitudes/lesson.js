/* [Qoder-dot10] m7-triangle-perpendicular-altitudes - lesson (SGK Toán 7 tập hai KẾT NỐI TRI THỨC, Bài 35:
 * "Sự đồng quy của ba đường trung trực, ba đường cao trong một tam giác", trang in 77-81 / PDF 078-082).
 * Original wording and original figures; the textbook is used only for scope, terms and theorem wording.
 * Graph data (title, prerequisites) lives in lessons/manifest.js.
 *
 * Nothing here is typed in: every foot is an orthogonal projection (proj), H and O are line intersections,
 * the right-angle squares are built from the two directions that really are perpendicular. The obtuse
 * triangle A(2,2) B(0,0) C(8,0) is the one the batch asked for: two feet fall OUTSIDE the sides (t = 1,2 and
 * t = -1) and the orthocenter H(2,6) is outside the triangle. docs/spec-lop7/m7-triangle-perpendicular-altitudes.md §5.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#64748b', GREY = '#94a3b8', RED = '#dc2626', BLUE = '#2563eb',
    GREEN = '#15803d', PURPLE = '#7c3aed', ORANGE = '#ea580c';

  /* ---------- the frame shared with the widget model (model.FIG) ---------- */
  var U = 28, X0 = 56, Y0 = 228, BASE = 0.5, CW = 400, CH = 300;
  function P(p) { return { x: X0 + (p.x + BASE) * U, y: Y0 - p.y * U }; }
  /* The circumcircle of the OBTUSE triangle does not fit the card at U = 28 (radius 125 px, centre below BC),
   * so that single picture maps the same model coordinates with U = 18. The tests know which map each figure uses. */
  function PB(p) { return { x: 90 + (p.x + BASE) * 18, y: 180 - p.y * 18 }; }

  /* ---------- pure geometry ---------- */
  function mid(A, B) { return { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 }; }
  function dist(A, B) { return Math.hypot(A.x - B.x, A.y - B.y); }
  function unit(p, q) { var d = dist(p, q) || 1; return { x: (q.x - p.x) / d, y: (q.y - p.y) / d }; }
  function centroid(A, B, C) { return { x: (A.x + B.x + C.x) / 3, y: (A.y + B.y + C.y) / 3 }; }
  /** foot of the perpendicular from Pp onto the line UV, plus t = (foot - U) / (V - U); t outside [0,1] = outside the side */
  function proj(Pp, Uv, V) {
    var dx = V.x - Uv.x, dy = V.y - Uv.y, n = dx * dx + dy * dy;
    var t = n ? ((Pp.x - Uv.x) * dx + (Pp.y - Uv.y) * dy) / n : 0;
    return { point: { x: Uv.x + t * dx, y: Uv.y + t * dy }, t: t, onSide: t >= -1e-9 && t <= 1 + 1e-9 };
  }
  function meet(Pp, Q, Uv, V) {
    var d1x = Q.x - Pp.x, d1y = Q.y - Pp.y, d2x = V.x - Uv.x, d2y = V.y - Uv.y, den = d1x * d2y - d1y * d2x;
    if (Math.abs(den) < 1e-12) return null;
    var t = ((Uv.x - Pp.x) * d2y - (Uv.y - Pp.y) * d2x) / den;
    return { x: Pp.x + t * d1x, y: Pp.y + t * d1y };
  }
  function ortho(a, b, c) { return meet(a, proj(a, b, c).point, b, proj(b, c, a).point); }
  function circum(a, b, c) {
    var m1 = mid(b, c), m2 = mid(c, a), e1 = { x: m1.x - (c.y - b.y), y: m1.y + (c.x - b.x) }, e2 = { x: m2.x - (a.y - c.y), y: m2.y + (a.x - c.x) };
    return meet(m1, e1, m2, e2);
  }
  function incenter(A, B, C) {
    var a = dist(B, C), b = dist(C, A), c = dist(A, B), p = a + b + c;
    return { x: (a * A.x + b * B.x + c * C.x) / p, y: (a * A.y + b * B.y + c * C.y) / p };
  }
  function inside(p, a, b, c) {
    function side(Uu, V) { return (V.x - Uu.x) * (p.y - Uu.y) - (V.y - Uu.y) * (p.x - Uu.x); }
    var s1 = side(a, b), s2 = side(b, c), s3 = side(c, a);
    return (s1 >= 0 && s2 >= 0 && s3 >= 0) || (s1 <= 0 && s2 <= 0 && s3 <= 0);
  }

  /* ---------- the four triangles this lesson draws ---------- */
  function make(a, b, c) {
    var o = { A: a, B: b, C: c, Mbc: mid(b, c), Mca: mid(c, a), Mab: mid(a, b) };
    o.alt = { A: proj(a, b, c), B: proj(b, c, a), C: proj(c, a, b) };
    o.D = o.alt.A.point; o.E = o.alt.B.point; o.F = o.alt.C.point;
    o.H = ortho(a, b, c); o.O = circum(a, b, c); o.G = centroid(a, b, c); o.I = incenter(a, b, c);
    o.R = dist(o.O, a);
    o.outside = ['A', 'B', 'C'].filter(function (k) { return !o.alt[k].onSide; });
    o.hInside = inside(o.H, a, b, c);
    return o;
  }
  var AC = make({ x: 2, y: 6 }, { x: 0, y: 0 }, { x: 8, y: 0 });     /* acute: H and O both inside */
  var OB = make({ x: 2, y: 2 }, { x: 0, y: 0 }, { x: 8, y: 0 });     /* OBTUSE at A: feet E, F outside, H outside */
  var RT = make({ x: 1.8, y: 2.4 }, { x: 0, y: 0 }, { x: 5, y: 0 }); /* right at A, legs 3 and 4: H = A, O = mid(BC) */
  var EQ = make({ x: 3, y: 3 * Math.sqrt(3) }, { x: 0, y: 0 }, { x: 6, y: 0 });
  /* q-bhc (SGK 9.27) states angle A = 100°, so its picture really has 100° at A: B = 50°, C = 30° on BC = 8,
   * AB = 8 sin 30° / sin 100° by the sine rule, A = AB (cos 50°, sin 50°). */
  var BH = (function () {
    var r = Math.PI / 180, ab = 8 * Math.sin(30 * r) / Math.sin(100 * r);
    return make({ x: ab * Math.cos(50 * r), y: ab * Math.sin(50 * r) }, { x: 0, y: 0 }, { x: 8, y: 0 });
  })();

  /* ---------- SVG string helpers ---------- */
  /* Coordinates keep nine decimals on purpose: the tests re-measure every right-angle square and every bisector
   * from the SVG text with a 1e-6 tolerance, and rounding the pixels to 0,1 already spoils that by two orders. */
  function f(n) { return String(Math.round(n * 1e9) / 1e9); }
  function ln(p, q, color, w, dash) {
    return '<line x1="' + f(p.x) + '" y1="' + f(p.y) + '" x2="' + f(q.x) + '" y2="' + f(q.y) + '" stroke="' + color +
      '" stroke-width="' + (w || 4) + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
  }
  function L(x, y, s, color, size, anchor) {
    return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 24) +
      '" font-weight="800" fill="' + (color || INK) + '" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + s + '</text>';
  }
  /** bilingual label: the Vietnamese line plus a smaller English twin one line lower (same markup as js/svg.js:156,
   * css/app.css:28-29 shows the right one). Labels that read the same in both languages stay a single <text>. */
  function LB(x, y, vi, en, color, size, anchor) {
    size = size || 24;
    if (!en || en === vi) return L(x, y, vi, color, size, anchor);
    var a = ' x="' + f(x) + '" text-anchor="' + (anchor || 'middle') + '" font-weight="800" fill="' + (color || INK) +
      '" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round"';
    return '<g class="bi-svg"><text class="vi"' + a + ' y="' + f(y) + '" font-size="' + size + '">' + vi + '</text>' +
      '<text class="en"' + a + ' y="' + f(y + Math.round(size * 1.05)) + '" font-size="' + Math.round(size * 0.8) + '">' + en + '</text></g>';
  }
  function dot(p, r, color) { return '<circle cx="' + f(p.x) + '" cy="' + f(p.y) + '" r="' + (r || 6) + '" fill="' + (color || INK) + '"/>'; }
  function circ(c, r, color, dash) {
    return '<circle cx="' + f(c.x) + '" cy="' + f(c.y) + '" r="' + f(r) + '" fill="none" stroke="' + color + '" stroke-width="3"' +
      (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
  }
  function pic(inner, h) {
    h = h || CH;
    return '<svg viewBox="0 0 ' + CW + ' ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="' + CW + '" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }
  /** the square that says "right angle": V is the vertex, U and X are two directions that must be perpendicular */
  function rightMark(V, Uu, X, s, color) {
    var u1 = unit(V, Uu), u2 = unit(V, X);
    var a = { x: V.x + u1.x * s, y: V.y + u1.y * s }, b = { x: a.x + u2.x * s, y: a.y + u2.y * s }, c = { x: V.x + u2.x * s, y: V.y + u2.y * s };
    return '<path d="M' + f(a.x) + ',' + f(a.y) + ' L' + f(b.x) + ',' + f(b.y) + ' L' + f(c.x) + ',' + f(c.y) + '" fill="none" stroke="' + (color || INK) + '" stroke-width="2.5"/>';
  }
  function tick2(X, Y, col) {
    var m = { x: (X.x + Y.x) / 2, y: (Y.y + X.y) / 2 }, d = unit(X, Y), n = { x: -d.y, y: d.x };
    function mk(Q) { return '<line x1="' + f(Q.x - n.x * 8) + '" y1="' + f(Q.y - n.y * 8) + '" x2="' + f(Q.x + n.x * 8) + '" y2="' + f(Q.y + n.y * 8) + '" stroke="' + col + '" stroke-width="3"/>'; }
    return mk({ x: m.x - d.x * 20, y: m.y - d.y * 20 }) + mk({ x: m.x + d.x * 20, y: m.y + d.y * 20 });
  }
  function poly(a, b, c, fill) {
    return '<polygon points="' + f(a.x) + ',' + f(a.y) + ' ' + f(b.x) + ',' + f(b.y) + ' ' + f(c.x) + ',' + f(c.y) + '" fill="' + (fill || BLUE) + '" fill-opacity="0.07"/>';
  }
  /** triangle; sides that carry an OUTSIDE foot get a dashed extension out to that foot.
   * The corner letters are drawn separately (corners) so that they stay readable on top of the altitudes. */
  function frame(o, q, fill) {
    var a = q(o.A), b = q(o.B), c = q(o.C), s = poly(a, b, c, fill);
    o.outside.forEach(function (k) {
      var nm = k === 'A' ? 'D' : k === 'B' ? 'E' : 'F';
      var sd = k === 'A' ? [b, c] : k === 'B' ? [c, a] : [a, b];
      s += ln(o.alt[k].t > 1 ? sd[1] : sd[0], q(o[nm]), GREY, 3, '7 6');
    });
    return s + ln(a, b, INK, 4) + ln(b, c, INK, 4) + ln(c, a, INK, 4);
  }
  /** the three corner letters; `off` moves one of them away from a line that would otherwise cross it */
  function corners(o, q, off) {
    var a = q(o.A), b = q(o.B), c = q(o.C), oA = (off && off.A) || [0, -14];
    return L(a.x + oA[0], a.y + oA[1], 'A', INK, 24) + L(b.x - 22, b.y + 26, 'B', INK, 24) + L(c.x + 22, c.y + 26, 'C', INK, 24);
  }
  /** the whole altitude LINE: vertex, foot and H are collinear, so one segment between the two extremes shows all three */
  function alt(o, k, q, color, dx, dy) {
    var nm = k === 'A' ? 'D' : k === 'B' ? 'E' : 'F';
    var v = q(o[k]), foot = q(o[nm]), H = q(o.H), dir = unit(v, foot);
    var tH = (H.x - v.x) * dir.x + (H.y - v.y) * dir.y, tF = dist(v, foot);
    var lo = Math.min(0, tF, tH), hi = Math.max(0, tF, tH);
    var sd = k === 'A' ? [q(o.B), q(o.C)] : k === 'B' ? [q(o.C), q(o.A)] : [q(o.A), q(o.B)];
    var along = o.alt[k].t > 1 ? sd[1] : sd[0];
    return ln({ x: v.x + dir.x * lo, y: v.y + dir.y * lo }, { x: v.x + dir.x * hi, y: v.y + dir.y * hi }, color, 4) +
      dot(foot, 5, color) + rightMark(foot, v, along, 12, color) +
      L(foot.x + (dx === undefined ? 26 : dx), foot.y + (dy === undefined ? -8 : dy), nm, color, 22);
  }
  /** perpendicular bisector of a side: midpoint -> through O -> 18 px past it (a 60 px stub when O is the midpoint) */
  function bisector(side, q, O) {
    var m = q(mid(side[0], side[1])), a = q(side[0]), b = q(side[1]);
    var d = unit(a, b), n = { x: -d.y, y: d.x }, o = O ? q(O) : null;
    var toO = o ? unit(m, o) : null, gap = o ? dist(m, o) : 0;
    var use = toO && gap > 2 ? toO : n, back = toO && gap > 2 ? 14 : 60, reach = toO && gap > 2 ? gap + 18 : 60;
    var p1 = { x: m.x - use.x * back, y: m.y - use.y * back }, p2 = { x: m.x + use.x * reach, y: m.y + use.y * reach };
    return ln(p1, p2, GREEN, 3, '9 7') + dot(m, 4, GREEN) + rightMark(m, a, p2, 11, GREEN);
  }

  /* ================= figures ================= */

  /* Hook: two strings are pulled, where will the third one go? */
  var figHook = (function () {
    var s = frame(AC, P, BLUE);
    s += alt(AC, 'A', P, BLUE, -30, 34) + alt(AC, 'B', P, BLUE, 26, 26);
    s += dot(P(AC.H), 9, RED) + L(P(AC.H).x + 36, P(AC.H).y + 12, 'H', RED, 26);
    s += LB(200, 284, 'Đường vuông góc từ C có qua H?', 'Does the line from C pass H?', INK, 22);
    return pic(s + corners(AC, P), 320);
  })();

  /* What an altitude is: the segment from A, square to the LINE BC, with foot D */
  var picAltDef = (function () {
    var s = frame(AC, P, BLUE);
    s += ln(P(AC.A), P(AC.D), BLUE, 5) + dot(P(AC.D), 6, BLUE) + rightMark(P(AC.D), P(AC.A), P(AC.B), 13, BLUE) +
      L(P(AC.D).x + 26, P(AC.D).y + 30, 'D', BLUE, 22);
    s += LB(268, 96, 'đường cao AD', 'altitude AD', BLUE, 22);
    s += L(310, 166, 'AD ⊥ BC', MUTED, 24);
    return pic(s + corners(AC, P));
  })();

  /* The three altitudes of an acute triangle: H inside */
  var picThreeAlt = (function () {
    var s = frame(AC, P, BLUE);
    s += alt(AC, 'A', P, BLUE, -30, 34) + alt(AC, 'B', P, BLUE, 26, 26) + alt(AC, 'C', P, BLUE, 26, -12);
    s += dot(P(AC.H), 9, RED) + L(P(AC.H).x + 36, P(AC.H).y + 12, 'H', RED, 26);
    s += LB(310, 50, 'H ở trong', 'H inside', RED, 22);
    return pic(s + corners(AC, P));
  })();

  /* THE obtuse picture: two feet outside the sides, H outside the triangle */
  var picObtuse = (function () {
    var s = frame(OB, P, ORANGE);
    s += alt(OB, 'A', P, BLUE, 24, 34) + alt(OB, 'B', P, BLUE, -32, -14) + alt(OB, 'C', P, BLUE, 24, 26);
    s += dot(P(OB.H), 9, RED) + L(P(OB.H).x + 36, P(OB.H).y - 14, 'H', RED, 26);
    s += LB(310, 44, 'H ở ngoài', 'H outside', RED, 22);
    return pic(s + corners(OB, P, { A: [-30, -4] }));
  })();

  /* q-bhc: the obtuse triangle with exactly 100° at A (BH above), its arc marked, H outside above A.
   * It is flatter than the other triangles, so it gets its own larger map PC (40 px per unit). */
  function PC(p) { return { x: 40 + p.x * 40, y: 250 - p.y * 40 }; }
  var picBhc = (function () {
    var s = frame(BH, PC, ORANGE);
    s += alt(BH, 'A', PC, BLUE, 22, 30) + alt(BH, 'B', PC, BLUE, -26, -8) + alt(BH, 'C', PC, BLUE, 24, -10);
    var a = PC(BH.A), u1 = unit(a, PC(BH.B)), u2 = unit(a, PC(BH.C)), r = 30;
    s += '<path d="M' + f(a.x + u2.x * r) + ',' + f(a.y + u2.y * r) + ' A' + r + ',' + r + ' 0 0 1 ' + f(a.x + u1.x * r) + ',' + f(a.y + u1.y * r) +
      '" fill="none" stroke="' + ORANGE + '" stroke-width="3"/>';
    s += L(a.x + 50, a.y + 62, '100°', ORANGE, 24);
    s += dot(PC(BH.H), 9, RED) + L(PC(BH.H).x + 30, PC(BH.H).y - 4, 'H', RED, 26);
    return pic(s + corners(BH, PC, { A: [-30, 2] }));
  })();

  /* Right triangle at A: the two legs ARE altitudes, so H = A */
  var picRight = (function () {
    var s = frame(RT, P, GREEN);
    s += ln(P(RT.A), P(RT.D), BLUE, 5) + dot(P(RT.D), 6, BLUE) + rightMark(P(RT.D), P(RT.A), P(RT.B), 13, BLUE) +
      L(P(RT.D).x - 4, P(RT.D).y + 30, 'D', BLUE, 22);
    s += rightMark(P(RT.A), P(RT.B), P(RT.C), 15, INK);
    s += dot(P(RT.A), 9, RED) + L(P(RT.A).x - 60, P(RT.A).y - 34, 'H = A', RED, 24);
    s += LB(268, 130, 'AB, AC là đường cao', 'AB, AC are altitudes', MUTED, 22);
    return pic(s + corners(RT, P, { A: [-2, -18] }));
  })();

  /* q-what: A slides down the vertical line through D. Only A moves here: H, the right-angled moment and any
   * caption that would say where H goes are left out on purpose, because that is what the question asks. */
  var picTrack = (function () {
    var b = P(AC.B), c = P(AC.C), D = P(AC.D), top = P(AC.A), low = P(OB.A);
    var s = ln({ x: top.x, y: top.y - 30 }, { x: D.x, y: D.y - 6 }, GREY, 3, '7 6');      /* the track A slides on */
    s += ln(b, top, BLUE, 3) + ln(c, top, BLUE, 3);                                       /* A high */
    s += ln(b, low, ORANGE, 3) + ln(c, low, ORANGE, 3);                                   /* A low */
    s += ln(b, c, INK, 4) + dot(D, 5, INK) + rightMark(D, top, c, 12, GREY);
    s += dot(top, 8, BLUE) + dot(low, 8, ORANGE);
    s += KL.svg.arrow(top.x + 24, top.y + 34, top.x + 24, low.y - 22, MUTED, 4);         /* A goes down */
    s += L(top.x - 24, top.y + 4, 'A', BLUE, 24) + L(low.x - 24, low.y + 2, 'A', ORANGE, 24) + L(D.x - 18, D.y + 26, 'D', INK, 22);
    s += L(b.x - 22, b.y + 26, 'B', INK, 24) + L(c.x + 22, c.y + 26, 'C', INK, 24);
    return pic(s);
  })();

  /* Perpendicular bisectors: O, equal radii, the circumcircle */
  var picPerpBis = (function () {
    var s = circ(P(AC.O), AC.R * U, ORANGE, '8 7');
    s += frame(AC, P, GREEN);
    s += bisector([AC.B, AC.C], P, AC.O) + bisector([AC.C, AC.A], P, AC.O) + bisector([AC.A, AC.B], P, AC.O);
    s += dot(P(AC.O), 9, ORANGE) + L(P(AC.O).x + 36, P(AC.O).y - 26, 'O', ORANGE, 26);
    s += L(300, 286, 'OA = OB = OC', ORANGE, 22);
    return pic(s + corners(AC, P));
  })();

  /* q-obis figure: triangle, O and the circle through A, B, C only (no bisector lines, so the answer is not drawn) */
  var picObisQ = (function () {
    var s = circ(P(AC.O), AC.R * U, ORANGE, '8 7');
    s += frame(AC, P, GREEN);
    s += dot(P(AC.O), 9, ORANGE) + L(P(AC.O).x + 36, P(AC.O).y - 26, 'O', ORANGE, 26);
    return pic(s + corners(AC, P));
  })();

  /* Obtuse triangle: O lands outside too, on the other side of BC from H (compact map, see PB) */
  var picObisObtuse = (function () {
    var s = frame(OB, PB, GREEN);
    s += circ(PB(OB.O), OB.R * 18, ORANGE, '8 7');
    s += bisector([OB.B, OB.C], PB, OB.O) + bisector([OB.C, OB.A], PB, OB.O) + bisector([OB.A, OB.B], PB, OB.O);
    s += dot(PB(OB.O), 9, ORANGE) + L(PB(OB.O).x + 36, PB(OB.O).y + 28, 'O', ORANGE, 26);
    s += dot(PB(OB.H), 8, RED) + L(PB(OB.H).x + 36, PB(OB.H).y - 10, 'H', RED, 24);
    s += ln(PB(OB.H), PB(OB.O), PURPLE, 3, '5 5');
    s += L(330, 250, 'H ≠ O', MUTED, 22);
    return pic(s + corners(OB, PB, { A: [-2, -16] }));
  })();

  /* Right triangle: the circumcenter is the midpoint of the hypotenuse */
  var picObisRight = (function () {
    var s = circ(P(RT.O), RT.R * U, ORANGE, '8 7');
    s += frame(RT, P, GREEN);
    s += bisector([RT.B, RT.C], P, RT.O) + bisector([RT.C, RT.A], P, RT.O) + bisector([RT.A, RT.B], P, RT.O);
    s += ln(P(RT.O), P(RT.A), ORANGE, 3) + ln(P(RT.O), P(RT.B), ORANGE, 3) + ln(P(RT.O), P(RT.C), ORANGE, 3);
    s += dot(P(RT.O), 9, ORANGE) + L(P(RT.O).x, P(RT.O).y + 38, 'O', ORANGE, 24);
    s += LB(270, 76, 'O là trung điểm BC', 'O is the midpoint of BC', ORANGE, 22);
    return pic(s + corners(RT, P));
  })();

  /* The four special points of an equilateral triangle: one and the same point */
  var picFour = (function () {
    var s = frame(EQ, P, PURPLE);
    s += ln(P(EQ.A), P(EQ.Mbc), PURPLE, 4) + ln(P(EQ.B), P(EQ.Mca), PURPLE, 4) + ln(P(EQ.C), P(EQ.Mab), PURPLE, 4);
    s += ln(P(EQ.Mbc), { x: P(EQ.Mbc).x, y: P(EQ.Mbc).y + 14 }, GREEN, 3, '9 7');
    s += tick2(P(EQ.B), P(EQ.C), GREEN) + rightMark(P(EQ.Mbc), P(EQ.B), P(EQ.A), 12, GREEN);
    s += dot(P(EQ.G), 10, ORANGE);
    s += L(154, 284, 'G = I = H = O', ORANGE, 22);
    return pic(s + corners(EQ, P));
  })();

  /* The whole lesson in one picture: where the orthocenter lives, three shapes + O */
  var figMap = (function () {
    var s = '', boxW = 188, boxH = 140, y0 = 78;
    /* withO: the box also draws O and the circle through the corners, so their extremes must fit too */
    function fit(o, x, y, withO) {
      var pts = [o.A, o.B, o.C, o.D, o.E, o.F, o.H];
      if (withO) pts.push({ x: o.O.x - o.R, y: o.O.y - o.R }, { x: o.O.x + o.R, y: o.O.y + o.R });
      var xs = pts.map(function (p) { return p.x; }), ys = pts.map(function (p) { return p.y; });
      var w = Math.max.apply(null, xs) - Math.min.apply(null, xs), hh = Math.max.apply(null, ys) - Math.min.apply(null, ys);
      var k = Math.min(150 / w, 66 / hh);
      var cxm = (Math.max.apply(null, xs) + Math.min.apply(null, xs)) / 2, cym = (Math.max.apply(null, ys) + Math.min.apply(null, ys)) / 2;
      var fn = function (p) { return { x: x + boxW / 2 + (p.x - cxm) * k, y: y + 94 - (p.y - cym) * k }; };
      fn.k = k;
      return fn;
    }
    function box(x, y, inner, head) {
      return '<rect x="' + x + '" y="' + y + '" width="' + boxW + '" height="' + boxH + '" rx="12" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>' +
        LB(x + boxW / 2, y + 22, head.vi, head.en, INK, 22) + inner;
    }
    function tri(o, q, x, y, head) {
      var a = q(o.A), b = q(o.B), c = q(o.C), inner = poly(a, b, c, BLUE);
      inner += ln(a, b, INK, 3) + ln(b, c, INK, 3) + ln(c, a, INK, 3);
      /* each altitude line runs from its corner through the foot to H, whichever of the two lies further out */
      [[a, q(o.D)], [b, q(o.E)], [c, q(o.F)]].forEach(function (vf) {
        var v = vf[0], d = unit(v, vf[1]), H = q(o.H), tH = (H.x - v.x) * d.x + (H.y - v.y) * d.y, tF = dist(v, vf[1]);
        var lo = Math.min(0, tF, tH), hi = Math.max(0, tF, tH);
        inner += ln({ x: v.x + d.x * lo, y: v.y + d.y * lo }, { x: v.x + d.x * hi, y: v.y + d.y * hi }, BLUE, 3);
      });
      inner += dot(q(o.H), 6, RED);
      return box(x, y, inner, head);
    }
    s += KL.svg.t(200, 30, 'Trực tâm nằm ở đâu?', 'Where is the orthocenter?', { size: 28, weight: 800, fill: INK });
    s += tri(AC, fit(AC, 10, y0), 10, y0, { vi: 'nhọn: H trong', en: 'acute: H inside' });
    s += tri(RT, fit(RT, 202, y0), 202, y0, { vi: 'vuông: H tại A', en: 'right: H at A' });
    s += tri(OB, fit(OB, 10, y0 + boxH + 12), 10, y0 + boxH + 12, { vi: 'tù: H ngoài', en: 'obtuse: H outside' });
    (function () {
      var x = 202, y = y0 + boxH + 12, q = fit(OB, x, y, true);
      var a = q(OB.A), b = q(OB.B), c = q(OB.C), inner = poly(a, b, c, GREEN);
      inner += ln(a, b, INK, 3) + ln(b, c, INK, 3) + ln(c, a, INK, 3);
      inner += circ(q(OB.O), OB.R * q.k, ORANGE, '6 5');
      inner += dot(q(OB.O), 6, ORANGE) + dot(q(OB.H), 5, RED);
      s += box(x, y, inner, { vi: 'O cũng ngoài', en: 'O outside too' });
    })();
    s += LB(200, y0 + 2 * boxH + 44, 'Ba đường cao luôn đồng quy.', 'The three altitudes always meet.', INK, 22);
    return pic(s, y0 + 2 * boxH + 78);
  })();

  function search(q) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q); }

  /* ---------- Added 10/12/2026 (idea only from Illustrative Mathematics 9–12 Geometry, v3, CC BY 4.0; words and pictures our own) ---------- */
  function card4(inner) { return '<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="220" rx="16" fill="#f8fafc"/>' + inner + '</svg>'; }
  function sq(V, Uv, X, size, color) {   // right-angle mark at V between directions V→Uv and V→X
    var u = unit(V, Uv), v = unit(V, X), a = { x: V.x + u.x * size, y: V.y + u.y * size }, b = { x: a.x + v.x * size, y: a.y + v.y * size }, c = { x: V.x + v.x * size, y: V.y + v.y * size };
    return '<path d="M' + f(a.x) + ',' + f(a.y) + ' L' + f(b.x) + ',' + f(b.y) + ' L' + f(c.x) + ',' + f(c.y) + '" fill="none" stroke="' + (color || MUTED) + '" stroke-width="2.5"/>';
  }
  /* check what-if: houses A(80, 134), B(200, 134), C(310, 134) on one road; bisector d1 of AB at x = 140, d2 of BC at x = 255 */
  var picCollinear = (function () {
    var A = { x: 80, y: 134 }, B = { x: 200, y: 134 }, C = { x: 310, y: 134 };
    function house(p, name) {
      return '<rect class="house" data-x="' + p.x + '" x="' + (p.x - 11) + '" y="' + (p.y - 22) + '" width="22" height="18" fill="#fde68a" stroke="' + INK + '" stroke-width="2"/>' +
        '<path d="M' + (p.x - 15) + ',' + (p.y - 22) + ' L' + p.x + ',' + (p.y - 36) + ' L' + (p.x + 15) + ',' + (p.y - 22) + ' Z" fill="#f87171" stroke="' + INK + '" stroke-width="2"/>' +
        '<circle cx="' + p.x + '" cy="' + p.y + '" r="4.5" fill="' + INK + '"/>' + L(p.x, p.y + 30, name, INK, 22);
    }
    var s = '<rect x="36" y="128" width="328" height="12" rx="6" fill="#cbd5e1"/>' + ln({ x: 36, y: 134 }, { x: 364, y: 134 }, MUTED, 2);
    s += '<line class="bis-d1" x1="140" y1="32" x2="140" y2="196" stroke="' + BLUE + '" stroke-width="3.5" stroke-dasharray="9 6"/>' +
      '<line class="bis-d2" x1="255" y1="32" x2="255" y2="196" stroke="' + BLUE + '" stroke-width="3.5" stroke-dasharray="9 6"/>';
    s += sq({ x: 140, y: 134 }, B, { x: 140, y: 100 }, 11, BLUE) + sq({ x: 255, y: 134 }, C, { x: 255, y: 100 }, 11, BLUE);
    s += house(A, 'A') + house(B, 'B') + house(C, 'C');
    s += L(154, 44, 'd₁', BLUE, 22, 'start') + L(269, 44, 'd₂', BLUE, 22, 'start');
    return card4(s);
  })();
  /* check find-error: acute scalene A(154, 34) B(76, 178) C(324, 178); altitudes from A and B meet at H(154, 85.9); O is NOT drawn */
  var picTwoAltitudes = (function () {
    var A = { x: 154, y: 34 }, B = { x: 76, y: 178 }, C = { x: 324, y: 178 };
    var fa = proj(A, B, C).point, fb = proj(B, C, A).point, H = meet(A, fa, B, fb);
    var s = '<polygon points="154,34 76,178 324,178" class="tri" fill="#e0f2fe" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/>';
    s += ln(A, fa, RED, 3, '8 6') + ln(B, fb, RED, 3, '8 6') + sq(fa, C, A, 11, RED) + sq(fb, C, B, 11, RED);
    s += '<circle class="pt-h" cx="' + f(H.x) + '" cy="' + f(H.y) + '" r="6" fill="' + BLUE + '"/>';
    s += L(154, 26, 'A', INK, 22) + L(62, 196, 'B', INK, 22) + L(338, 196, 'C', INK, 22) + L(140, 92, 'H', BLUE, 22, 'end');
    return card4(s);
  })();

  KL.registerLesson({
    id: 'm7-triangle-perpendicular-altitudes',
    version: 3,
    minutes: 36,
    summary: { vi: 'Đường cao có thể rơi ngoài cạnh. Vì sao tam giác tù vẫn có trực tâm, và nó nằm đâu?',
      en: 'An altitude can land outside the side. Why does an obtuse triangle still have an orthocenter, and where is it?' },

    terms: [
      { vi: 'đường cao', en: 'altitude', note: { vi: 'đoạn vuông góc từ một đỉnh đến đường thẳng chứa cạnh đối diện', en: 'from a corner, perpendicular to the line containing the opposite side' } },
      { vi: 'chân đường cao', en: 'foot of an altitude', note: { vi: 'giao điểm của đường cao với đường thẳng chứa cạnh đối', en: 'where the altitude meets that line' } },
      { vi: 'trực tâm', en: 'orthocenter', note: { vi: 'điểm chung của ba đường cao', en: 'the common point of the three altitudes' } },
      { vi: 'đường trung trực của tam giác', en: 'perpendicular bisector of a triangle', note: { vi: 'đi qua trung điểm một cạnh và vuông góc với cạnh ấy', en: 'through the midpoint of a side, at right angles to it' } },
      { vi: 'điểm cách đều ba đỉnh', en: 'point equidistant from the three corners', note: { vi: 'giao điểm ba đường trung trực, thường gọi là O', en: 'the crossing of the three perpendicular bisectors, usually called O' } },
      { vi: 'tam giác tù', en: 'obtuse triangle' },
      { vi: 'tam giác vuông', en: 'right triangle' },
      { vi: 'đường thẳng chứa cạnh', en: 'the line containing a side', note: { vi: 'cạnh kéo dài về hai phía', en: 'the side produced in both directions' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Điểm cách đều ba đỉnh: giao của ba đường trung trực', en: 'The point equally far from three corners: where bisectors meet' },
        url: 'https://www.youtube.com/watch?v=Q22jw6ztaps' },
      { kind: 'video', lang: 'vi', source: 'Thầy Giang - Học Toán Không Khó', verified: '2026-12-16',
        title: { vi: 'Vẽ đường cao, tìm trực tâm ở tam giác nhọn, vuông, tù', en: 'Drawing altitudes and the orthocentre in any triangle' },
        url: 'https://www.youtube.com/watch?v=KTrc0rXMG3Y' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Ba đường cao đồng quy tại trực tâm', en: 'Three altitudes meet at the orthocentre' },
        url: 'https://www.youtube.com/watch?v=vwYeG-29qrA' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Orthocenter of an obtuse triangle (tiếng Anh)', en: 'Orthocenter of an obtuse triangle' },
        url: search('orthocenter of a triangle inside outside obtuse') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Perpendicular bisectors and the circumcenter (tiếng Anh)', en: 'Perpendicular bisectors and the circumcenter' },
        url: search('perpendicular bisectors circumcenter equidistant from vertices') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: { vi: 'Một mảnh vườn hình tam giác. Để chia luống, từ mỗi góc người ta căng một sợi dây vuông góc với cạnh đối diện. Hai sợi dây đã gặp nhau ở H. Sợi thứ ba thì sao?', en: 'A triangular garden. To split it into beds, a string is pulled from each corner at right angles to the opposite side. Two strings already meet at H. What about the third?' },
        figure: { svg: figHook, alt: { vi: 'Tam giác nhọn ABC mới vẽ hai đường vuông góc từ A và từ B; chúng cắt nhau tại điểm H tô đỏ. Đường từ C chưa vẽ.', en: 'Acute triangle ABC with only two perpendiculars drawn, from A and from B; they cross at the red point H. The line from C is not drawn yet.' } },
        prompt: { vi: 'Sợi dây thứ ba kẻ từ C có đi qua H không?', en: 'Does the third string, from C, also pass through H?' },
        options: [
          { text: { vi: 'Có, và đi qua đúng điểm H.', en: 'Yes, and it passes exactly through H.' } },
          { text: { vi: 'Không, nó cắt hai sợi kia ở hai điểm khác.', en: 'No, it crosses the other two at different points.' } },
          { text: { vi: 'Chỉ khi tam giác cân.', en: 'Only when the triangle is isosceles.' } }
        ],
        answer: 0,
        reveal: { vi: 'Ba **đường cao** của một tam giác luôn cùng đi qua một điểm, gọi là **trực tâm**. Điều đó đúng cả khi tam giác tù và chân đường cao rơi ra ngoài cạnh - con sẽ thấy ngay trong bài.', en: 'The three **altitudes** of a triangle always pass through one point, the **orthocenter**. That stays true even when the triangle is obtuse and a foot lands outside the side - you will see it in this lesson.' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Con kéo đỉnh A. Nút "Ba đường cao" vẽ đoạn vuông góc từ mỗi đỉnh xuống **đường thẳng chứa cạnh đối**; nút "Đường trung trực" vẽ đường vuông góc tại trung điểm mỗi cạnh. Bảng dưới hình cho biết mỗi chân đường cao nằm trên hay ngoài cạnh, và H ở trong hay ngoài tam giác.', en: 'Drag corner A. "Three altitudes" draws the perpendicular from each corner to the **line containing** the opposite side; "Perpendicular bisectors" draws the line through each midpoint at right angles to that side. The table under the picture says whether each foot is on or outside its side, and whether H is inside or outside the triangle.' },
        widget: 'm7-triangle-perpendicular-altitudes/altitude-lab',
        tasks: [
          { id: 'altitudes', auto: true, text: { vi: 'Ở chế độ đường cao, ba đường có cùng đi qua một điểm không? Kéo A đi nơi khác rồi xem lại.', en: 'In altitude mode, do the three lines pass through one point? Drag A somewhere else and look again.' } },
          { id: 'outside', auto: true, text: { vi: 'Bấm "Tù tại A". Có bao nhiêu chân đường cao rơi ngoài cạnh, và H nằm ở đâu?', en: 'Press "Obtuse at A". How many feet fall outside a side, and where is H now?' } },
          { id: 'right', auto: true, text: { vi: 'Bấm "Vuông tại A". Trực tâm trùng với điểm nào của tam giác?', en: 'Press "Right at A". Which point of the triangle is the orthocenter now?' } },
          { id: 'circum', auto: true, text: { vi: 'Chuyển sang chế độ trung trực. Ba khoảng cách OA, OB, OC quan hệ với nhau thế nào?', en: 'Switch to bisector mode. How do the three distances OA, OB and OC compare?' } }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'chain', title: { vi: 'Đường cao và trực tâm', en: 'Altitudes and the orthocenter' }, items: [
            { svg: picAltDef, alt: { vi: 'Tam giác nhọn ABC, đoạn AD kẻ từ A vuông góc với BC tại D, có dấu vuông góc tại D.', en: 'Acute triangle ABC with AD drawn from A perpendicular to BC at D, marked with a right-angle square at D.' },
              text: { vi: 'Từ đỉnh A kẻ đoạn **vuông góc** xuống đường thẳng chứa BC. Đoạn đó là **đường cao**, D là **chân** đường cao.', en: 'From corner A drop a segment **perpendicular** to the line containing BC. That is an **altitude** and D is its **foot**.' } },
            { svg: picThreeAlt, alt: { vi: 'Tam giác nhọn ABC vẽ ba đường cao AD, BE, CF gặp nhau tại điểm H tô đỏ nằm trong tam giác.', en: 'Acute triangle ABC with its three altitudes AD, BE, CF meeting at the red point H inside the triangle.' },
              text: { vi: 'Vẽ đủ ba đường cao: chúng **đồng quy** tại trực tâm H. Ở tam giác nhọn, H nằm bên trong.', en: 'Draw all three: they are **concurrent** at the orthocenter H. In an acute triangle H is inside.' } },
            { svg: picObtuse, alt: { vi: 'Tam giác tù ABC tại A. Chân đường cao từ B và từ C nằm ngoài cạnh, phần cạnh kéo dài vẽ nét đứt. Trực tâm H nằm ngoài tam giác, phía trên đỉnh A.', en: 'Triangle ABC obtuse at A. The feet of the altitudes from B and from C lie outside the sides, which are produced as dashed lines. The orthocenter H is outside the triangle, above corner A.' },
              text: { vi: 'Tam giác **tù** thì hai chân ra ngoài cạnh. Kéo dài cạnh, đường cao vẫn vuông góc và H vẫn nằm **ngoài** tam giác.', en: 'In an **obtuse** triangle two feet miss the sides. Produce the side and the altitude stays perpendicular - now H lies **outside**.' } },
            { svg: picRight, alt: { vi: 'Tam giác ABC vuông tại A với hai cạnh góc vuông AB, AC. Hai cạnh này chính là hai đường cao, nên trực tâm trùng đỉnh A.', en: 'Triangle ABC right-angled at A; the two legs AB and AC are themselves two altitudes, so the orthocenter is corner A.' },
              text: { vi: 'Tam giác **vuông tại A**: hai cạnh góc vuông đã là đường cao, nên **H trùng A**.', en: 'In a triangle **right-angled at A** the two legs already are altitudes, so **H is A**.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"Đường cao luôn nằm trong tam giác."** Sai. Đường cao vuông góc với **đường thẳng chứa cạnh**, nên ở tam giác tù chân của nó rơi ngoài đoạn cạnh, và trực tâm ra ngoài tam giác.', en: '**"An altitude always lies inside the triangle."** False. An altitude is perpendicular to the **line containing** the side, so in an obtuse triangle its foot falls outside the segment and the orthocenter leaves the triangle.' } },
          { type: 'check', question: { id: 'c-foot', type: 'mcq',
            figure: { svg: picObtuse, alt: { vi: 'Tam giác tù ABC với chân đường cao E nằm ngoài cạnh AC, trên phần kéo dài của cạnh này.', en: 'Obtuse triangle ABC whose altitude foot E lies outside side AC, on the produced part of that side.' } },
            prompt: { vi: 'Chân đường cao kẻ từ B là E. Vì sao E không nằm trên đoạn AC?', en: 'E is the foot of the altitude from B. Why is E not on the segment AC?' },
            options: [
              { text: { vi: 'Vì đường cao vuông góc với đường thẳng chứa AC.', en: 'Because the altitude is perpendicular to the line containing AC.' }, correct: true, feedback: { vi: 'Đúng. Vuông góc với AC kéo dài thì chân có thể rơi ngoài đoạn AC; ở hình này nó ở phía ngoài A.', en: 'Right. Perpendicular to the produced line AC means the foot can miss the segment; here it lands beyond A.' } },
              { text: { vi: 'Vì E nằm ngoài đoạn AC nghĩa là đã kẻ sai.', en: 'Because an E outside segment AC means it was drawn wrongly.' }, feedback: { vi: 'Thử kẻ lại: đoạn từ B vuông góc với AC phải cắt đường thẳng ấy ở E, và E nằm ngoài đoạn. Không có cách kẻ nào khác.', en: 'Try again: the perpendicular from B must meet line AC at E, and E is outside the segment. There is no other perpendicular.' } },
              { text: { vi: 'Vì tam giác tù không có đủ ba đường cao như tam giác nhọn.', en: 'Because an obtuse triangle lacks the three altitudes of an acute one.' }, feedback: { vi: 'Mọi tam giác đều có ba đường cao. Tam giác tù chỉ khác chỗ chân và trực tâm nằm ngoài.', en: 'Every triangle has three altitudes. An obtuse one differs only in where the feet and the orthocenter land.' } }
            ],
            explain: { vi: 'Trong widget, ô "Chân ngoài cạnh" đếm đúng số chân như vậy cho hình con đang xem.', en: 'In the widget, the "Feet outside a side" box counts exactly these feet for the triangle you see.' } } },

          { type: 'chain', title: { vi: 'Đường trung trực của tam giác', en: 'Perpendicular bisectors of a triangle' }, items: [
            { svg: picPerpBis, alt: { vi: 'Tam giác nhọn ABC với các đường trung trực nét đứt xanh đi qua trung điểm mỗi cạnh; chúng gặp nhau tại O, và đường tròn tâm O nét đứt cam đi qua A, B, C.', en: 'Acute triangle ABC with dashed green perpendicular bisectors through the midpoints; they meet at O and a dashed orange circle centred at O passes through A, B and C.' },
              text: { vi: 'Các đường trung trực đồng quy tại O. Điểm O **cách đều ba đỉnh**, nên đường tròn tâm O đi qua A, B, C.', en: 'Perpendicular bisectors concur at O, **equally far from the corners**, so a circle centred at O passes through A, B and C.' } },
            { svg: picObisRight, alt: { vi: 'Tam giác vuông ABC tại A với các đường trung trực gặp nhau tại O là trung điểm cạnh huyền BC; đường tròn tâm O đi qua A, B, C.', en: 'Triangle ABC right-angled at A whose perpendicular bisectors meet at O, the midpoint of the hypotenuse BC; the circle centred at O passes through A, B and C.' },
              text: { vi: 'Tam giác vuông tại A: O là **trung điểm cạnh huyền**, nên OA = OB = OC = BC / 2.', en: 'Right-angled at A: O is the **midpoint of the hypotenuse**, so OA = OB = OC = BC / 2.' } },
            { svg: picObisObtuse, alt: { vi: 'Tam giác tù ABC tại A: trực tâm H nằm phía trên tam giác, điểm O nằm phía dưới cạnh BC, hai điểm nối với nhau bằng nét đứt tím, đường tròn tâm O đi qua A, B, C.', en: 'Triangle ABC obtuse at A: the orthocenter H sits above the triangle while O sits below BC, the two joined by a purple dashed segment, with the circle centred at O through A, B and C.' },
              text: { vi: 'Tam giác tù: O cũng ra ngoài, và nằm **phía khác** của BC so với H. Hai điểm này không phải một.', en: 'Obtuse: O goes outside too, on the **other side** of BC from H. These two points are not the same one.' } }
          ] },
          { type: 'callout', kind: 'model', text: { vi: 'Hình vẽ dùng tam giác tù có hai chân đường cao ngoài cạnh để con nhìn thấy phần kéo dài. Trong widget, bấm "Tù tại A" để tự dựng lại hình đó và đọc số đo.', en: 'The drawing uses an obtuse triangle whose two feet miss the sides, so the produced parts are visible. In the widget press "Obtuse at A" to rebuild it and read the numbers.' } },
          { type: 'check', question: { id: 'c-where', type: 'mcq',
            prompt: { vi: 'Giữ B và C, hạ A xuống gần cạnh BC hơn sao cho tam giác vẫn tù tại A. Trực tâm H đi đâu?', en: 'Keep B and C and lower A closer to BC, still obtuse at A. Where does the orthocenter H go?' },
            options: [
              { text: { vi: 'H càng ra xa BC.', en: 'H moves further from BC.' }, correct: true, feedback: { vi: 'Ngược đời nhưng đúng: hai đường cao từ B và C gần như song song nên gặp nhau rất xa.', en: 'Counter-intuitive but true: the altitudes from B and C become nearly parallel, so they meet far away.' } },
              { text: { vi: 'H lại gần BC hơn.', en: 'H comes closer to BC.' }, feedback: { vi: 'Trong widget, con bấm "Tù tại A" rồi kéo A xuống đúng một nấc, tới A(2; 1,5), và xem H.', en: 'In the widget press "Obtuse at A", drag A down one grid step to A(2, 1.5) and watch H.' } },
              { text: { vi: 'H đứng yên vì B, C không đổi.', en: 'H stays put, since B and C do not move.' }, feedback: { vi: 'H tính từ cả ba đỉnh, nên đổi A là H đổi ngay.', en: 'H comes from all three corners, so moving A moves H.' } }
            ],
            explain: { vi: 'Với A(2; 2) thì H(2; 6); hạ A xuống A(2; 1,5) thì H lên tới (2; 8).', en: 'For A(2, 2) the orthocenter is H(2, 6); drop A to A(2, 1.5) and H climbs to (2, 8).' } } },
          { type: 'check', question: { id: 'm7-tpa-whatif-collinear', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Đào giếng cách đều ba nhà A, B, C, nhưng ba nhà nằm thẳng hàng trên một con đường. Có điểm O nào cách đều cả ba không?', en: 'A well must be equally far from houses A, B and C, but the three sit in a straight line on one road. Is there a point O equally far from all three?' },
            figure: { svg: picCollinear, alt: { vi: 'Ba ngôi nhà A, B, C nằm thẳng hàng trên một con đường ngang, với hai đường trung trực thẳng đứng d₁ của AB và d₂ của BC.', en: 'Three houses A, B, and C in a straight horizontal line, with vertical perpendicular bisectors d1 of AB and d2 of BC.' } },
            options: [
              { text: { vi: 'Không có, vì hai đường trung trực song song nhau', en: 'No, the two perpendicular bisectors are parallel' }, correct: true, feedback: { vi: 'Đúng. Đường trung trực của AB và của BC cùng vuông góc với con đường thẳng nên song song với nhau, không có điểm chung nào.', en: 'Right. The perpendicular bisectors of AB and BC are both perpendicular to the same road, so they are parallel and never meet.' } },
              { text: { vi: 'Có, đó chính là vị trí của ngôi nhà B nằm ở giữa', en: 'Yes, right at the location of house B in the middle' }, feedback: { vi: 'Nếu đặt ở B thì OB = 0 trong khi OA > 0 và OC > 0, nên không cách đều cả ba nhà.', en: 'At B, OB = 0 while OA and OC are positive, so it is not equidistant from all three houses.' } },
              { text: { vi: 'Có, đó là trung điểm của đoạn thẳng nối A với C', en: 'Yes, right at the midpoint of segment AC on the road' }, feedback: { vi: 'Trung điểm của AC chỉ cách đều A và C, còn khoảng cách đến B sẽ ngắn hơn (thậm chí bằng 0 nếu B trùng trung điểm đó).', en: 'The midpoint of AC is equidistant from A and C only; it is closer to B (even distance 0 if B is the midpoint).' } }
            ],
            explain: { vi: 'Khi A, B, C thẳng hàng, đường trung trực của AB và của BC cùng vuông góc với đường thẳng AC nên song song, không cắt nhau ⇒ không có điểm nào cách đều cả ba nhà.', en: 'When A, B, and C are collinear, the perpendicular bisectors of AB and BC are both perpendicular to line AC, so they are parallel and never meet.' } } },
          { type: 'check', question: { id: 'm7-tpa-chk-err-altitudes', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Bình muốn tìm điểm cách đều ba đỉnh của tam giác nhọn ABC, nên vẽ hai đường cao từ A và B rồi lấy giao điểm. Bình sai ở đâu?', en: 'Binh wants a point equally far from all three vertices of acute triangle ABC, so he draws two altitudes from A and B and takes their intersection. What is Binh\'s mistake?' },
            figure: { svg: picTwoAltitudes, alt: { vi: 'Tam giác nhọn không đều ABC vẽ hai đường cao từ A và B cắt nhau tại điểm H.', en: 'Non-equilateral acute triangle ABC showing two altitudes from A and B intersecting at H.' } },
            options: [
              { text: { vi: 'Phải vẽ các đường trung trực; đường cao cho trực tâm H', en: 'Use perpendicular bisectors; altitudes give orthocentre H' }, correct: true, feedback: { vi: 'Đúng. Giao hai đường cao là trực tâm H, không cách đều ba đỉnh. Muốn có OA = OB = OC phải lấy giao hai đường trung trực.', en: 'Right. Altitudes meet at the orthocentre H, which is not equidistant from the vertices. For OA = OB = OC, use perpendicular bisectors.' } },
              { text: { vi: 'Phải vẽ đủ cả ba đường cao mới cách đều ba đỉnh tam giác', en: 'Must draw all three altitudes to stay equidistant from A, B, C' }, feedback: { vi: 'Cả ba đường cao đều gặp nhau tại đúng trực tâm H, nên vẽ thêm đường cao thứ ba vẫn không ra điểm cách đều ba đỉnh.', en: 'All three altitudes still meet at the same orthocentre H, so adding the third altitude does not give the equidistant point.' } },
              { text: { vi: 'Bình làm đúng vì đường cao cũng vuông góc với cạnh đối', en: 'Binh is right since altitudes are perpendicular to the sides' }, feedback: { vi: 'Đường cao chỉ vuông góc với cạnh chứ không đi qua trung điểm cạnh (trừ tam giác đặc biệt), nên điểm trên đường cao không cách đều hai đầu mút cạnh.', en: 'An altitude is perpendicular to the side but generally misses its midpoint, so points on it are not equidistant from the two endpoints.' } }
            ],
            explain: { vi: 'Giao ba đường cao là trực tâm H; còn điểm cách đều ba đỉnh A, B, C phải là giao điểm O của các đường trung trực (qua trung điểm và vuông góc cạnh).', en: 'Altitudes meet at orthocentre H; the point equidistant from A, B, and C must be intersection O of the perpendicular bisectors.' } } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: { vi: 'Sơ đồ bốn ô: ô 1 tam giác nhọn với ba đường cao gặp nhau tại H trong tam giác; ô 2 tam giác vuông với H tại đỉnh vuông; ô 3 tam giác tù với H nằm ngoài phía trên; ô 4 cùng tam giác tù với điểm O nằm ngoài phía dưới cạnh BC.', en: 'Four boxes: 1 an acute triangle whose altitudes meet at H inside; 2 a right triangle whose H is at the right corner; 3 an obtuse triangle whose H is outside above; 4 the same obtuse triangle with O outside below BC.' },
          caption: { vi: 'Cả bài trong một hình.', en: 'The whole lesson in one picture.' } },
        keyPoints: [
          { svg: picAltDef, alt: { vi: 'Đoạn AD vuông góc với BC tại D.', en: 'Segment AD perpendicular to BC at D.' },
            text: { vi: 'Đường cao: từ đỉnh, vuông góc với cạnh đối kéo dài.', en: 'An altitude: from a corner, perpendicular to the opposite side produced.' } },
          { svg: picThreeAlt, alt: { vi: 'Ba đường cao cùng qua H trong tam giác nhọn.', en: 'Three altitudes meet at H inside an acute triangle.' },
            text: { vi: 'Ba đường cao đồng quy tại trực tâm H.', en: 'The three altitudes are concurrent at H.' } },
          { svg: picObtuse, alt: { vi: 'Tam giác tù: hai chân ngoài cạnh, H ngoài tam giác.', en: 'Obtuse triangle: two feet outside, H outside.' },
            text: { vi: 'Tam giác tù: chân ra ngoài cạnh, H ra ngoài tam giác.', en: 'Obtuse: feet outside the sides, H outside the triangle.' } },
          { svg: picRight, alt: { vi: 'Tam giác vuông tại A có trực tâm trùng A.', en: 'A right triangle has its orthocenter at the right corner.' },
            text: { vi: 'Tam giác vuông tại A thì H trùng đỉnh A.', en: 'Right-angled at A: H is corner A.' } },
          { svg: picPerpBis, alt: { vi: 'Các đường trung trực gặp nhau tại O cách đều ba đỉnh.', en: 'Perpendicular bisectors meet at O, equally far from the corners.' },
            text: { vi: 'Ba trung trực đồng quy tại O, O cách đều ba đỉnh.', en: 'The bisectors meet at O, equally far from the three corners.' } },
          { svg: picFour, alt: { vi: 'Tam giác đều với trung tuyến tím trùng đường cao và trùng trung trực xanh lá, tất cả qua một điểm chung.', en: 'An equilateral triangle whose purple median coincides with its altitude and its green perpendicular bisector, all through one point.' },
            text: { vi: 'Tam giác đều: G, I, H, O cùng một điểm.', en: 'Equilateral: G, I, H and O are one point.' } }
        ],
        links: [
          { lesson: 'm7-triangle-medians-bisectors', note: { vi: 'Bài trước con đã phân biệt trọng tâm G và giao điểm ba đường phân giác. Bài này thêm hai điểm nữa: trực tâm H và điểm O cách đều ba đỉnh.', en: 'The previous lesson separated the centroid G from the crossing of the bisectors. This one adds two more points: the orthocenter H and the point O equidistant from the corners.' } },
          { lesson: 'm7-triangle-sides', note: { vi: 'Nhớ lại quan hệ góc - cạnh: tam giác tù tại A có cạnh BC dài nhất, và chỉ chân đường cao xuống BC còn nằm trên cạnh.', en: 'Recall the angle-side link: a triangle obtuse at A has the longest side BC, and only the foot on BC stays on its side.' } },
          { lesson: 'm7-isosceles', note: { vi: 'Trong tam giác cân tại A, đường cao từ A đồng thời là đường trung trực, phân giác và trung tuyến. Vì vậy điểm O nằm ngay trên đường cao ấy.', en: 'In a triangle isosceles at A, the altitude from A is at the same time the perpendicular bisector, the angle bisector and the median, so the point O lies on that very altitude.' } },
          { lesson: 'm7-angles', note: { vi: 'Đường cao chỉ cần một khái niệm: hai đường vuông góc với nhau, tức góc tạo thành bằng 90°. Bài Góc đã định nghĩa điều đó.', en: 'An altitude needs one idea only: two lines at right angles, meaning the angle between them is 90 degrees, which the angles lesson defined.' } },
          { lesson: 'm7-congruent-triangles', note: { vi: 'Vì sao O cách đều ba đỉnh? Gọi M là trung điểm AB: △OMA = △OMB (c.g.c: OM chung, MA = MB, góc vuông tại M) nên OA = OB.', en: 'Why is O equally far from the corners? Let M be the midpoint of AB: triangles OMA and OMB are congruent (SAS: OM shared, MA = MB, right angle at M), so OA = OB.' } }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'q-alt-def', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Đường cao của tam giác kẻ từ đỉnh A là đoạn nào?', en: 'Which segment is the altitude from corner A?' },
            options: [
              { text: { vi: 'Vuông góc từ A đến đường thẳng chứa BC.', en: 'From A, perpendicular to the line containing BC.' }, correct: true, feedback: { vi: 'Đúng: vuông góc với **đường thẳng chứa** cạnh đối, không nhất thiết cắt ngay đoạn BC.', en: 'Right: perpendicular to the **line containing** the opposite side, not necessarily meeting the segment BC.' } },
              { text: { vi: 'Nối đỉnh A với trung điểm của cạnh BC.', en: 'Joins corner A to the midpoint of side BC.' }, feedback: { vi: 'Đó là trung tuyến của bài trước. Chân đường cao chỉ là trung điểm khi tam giác cân tại A.', en: 'That is a median, from the previous lesson. The foot becomes the midpoint only when the triangle is isosceles at A.' } },
              { text: { vi: 'Nối đỉnh A với trực tâm H của tam giác.', en: 'Joins corner A to the orthocenter of the triangle.' }, feedback: { vi: 'Trực tâm là kết quả của ba đường cao, không dùng để định nghĩa một đường cao.', en: 'The orthocenter is what the three altitudes produce; it cannot define one of them.' } },
              { text: { vi: 'Vuông góc từ đỉnh A đến chính cạnh AB.', en: 'From A, perpendicular to the side AB itself.' }, feedback: { vi: 'AB là cạnh đi qua chính A; cạnh đối diện với A là BC.', en: 'AB passes through A itself; the side opposite A is BC.' } }
            ],
            explain: { vi: 'Hai chữ quyết định: "vuông góc" và "đường thẳng chứa cạnh".', en: 'Two phrases decide it: "perpendicular" and "the line containing the side".' } },

          { id: 'q-count', type: 'multi', kind: 'explain',
            prompt: { vi: 'Chọn **tất cả** phát biểu đúng về ba đường cao của một tam giác.', en: 'Choose **all** correct statements about the three altitudes of a triangle.' },
            options: [
              { text: { vi: 'Mỗi tam giác có đúng ba đường cao.', en: 'Every triangle has exactly three altitudes.' }, correct: true, feedback: { vi: 'Một đường kẻ từ mỗi đỉnh.', en: 'One from each corner.' } },
              { text: { vi: 'Ba đường cao cùng đi qua một điểm.', en: 'The three altitudes pass through one point.' }, correct: true, feedback: { vi: 'Điểm đó gọi là trực tâm.', en: 'That point is the orthocenter.' } },
              { text: { vi: 'Ở tam giác tù, có hai chân đường cao nằm ngoài cạnh.', en: 'In an obtuse triangle, two feet lie outside their sides.' }, correct: true, feedback: { vi: 'Đúng như hình tam giác tù: chỉ chân kẻ từ đỉnh tù là còn trên cạnh.', en: 'As in the obtuse picture: only the foot from the obtuse corner stays on its side.' } },
              { text: { vi: 'Trực tâm luôn nằm trong tam giác.', en: 'The orthocenter is always inside the triangle.' }, feedback: { vi: 'Tam giác tù thì H ra ngoài; tam giác vuông thì H tại đỉnh vuông.', en: 'For an obtuse triangle H is outside; for a right one it is at the right corner.' } }
            ],
            explain: { vi: 'Ba đường cao luôn đồng quy; chỉ vị trí của H thay đổi theo dạng tam giác.', en: 'The three altitudes always concur; only the place of H changes with the shape.' } },

          { id: 'q-foot', type: 'mcq', kind: 'find-error',
            figure: { svg: picObtuse, alt: { vi: 'Tam giác tù ABC với hai chân đường cao ngoài cạnh và trực tâm H ở ngoài tam giác.', en: 'Obtuse triangle ABC with two feet outside the sides and the orthocenter H outside.' } },
            prompt: { vi: 'Bạn Hà nói: "Trong mọi tam giác, chân đường cao đều nằm trên cạnh đối diện." Câu đó sai ở đâu?', en: 'Ha says: "In every triangle the foot of an altitude lies on the opposite side." Where is that wrong?' },
            options: [
              { text: { vi: 'Sai với tam giác tù: chân rơi trên cạnh kéo dài.', en: 'Wrong for an obtuse one: the foot is on the produced side.' }, correct: true, feedback: { vi: 'Đúng. Hình này có hai chân như vậy: E ngoài đoạn AC và F ngoài đoạn AB.', en: 'Right. This picture has two such feet: E outside segment AC and F outside segment AB.' } },
              { text: { vi: 'Không sai, vì đường cao luôn cắt đoạn cạnh đối.', en: 'Not wrong, an altitude always cuts the opposite side.' }, feedback: { vi: 'Con hãy xem ô "Chân ngoài cạnh" trong widget khi để tam giác tù.', en: 'Look at the "Feet outside a side" box in the widget with the obtuse preset.' } },
              { text: { vi: 'Sai, chỉ tam giác vuông mới có chân nằm ngoài cạnh.', en: 'Wrong, only a right triangle can have a foot outside its side.' }, feedback: { vi: 'Tam giác vuông thì chân đường cao kẻ từ đỉnh vuông trùng chính đỉnh ấy, không ra ngoài. Chính tam giác tù mới có hai chân ngoài cạnh.', en: 'In a right triangle the foot from the right corner is that corner itself, not a point outside. It is the obtuse triangle that loses two feet.' } }
            ],
            explain: { vi: 'Chân đường cao luôn nằm trên **đường thẳng chứa cạnh**; nó có thuộc đoạn cạnh hay không còn tuỳ dạng tam giác.', en: 'A foot always lies on the **line containing** the side; whether it also lies on the segment depends on the shape.' } },

          { id: 'q-where', type: 'mcq', kind: 'predict',
            prompt: { vi: 'Một tam giác có trực tâm H nằm ngay tại một đỉnh. Tam giác đó là loại gì?', en: 'A triangle has its orthocenter H exactly at one corner. What kind of triangle is it?' },
            options: [
              { text: { vi: 'Tam giác vuông.', en: 'A right-angled triangle.' }, correct: true, feedback: { vi: 'Hai cạnh góc vuông là hai đường cao, gặp nhau ở chính đỉnh vuông.', en: 'The two legs are altitudes that meet at the right corner.' } },
              { text: { vi: 'Tam giác đều.', en: 'An equilateral triangle.' }, feedback: { vi: 'Tam giác đều có G, I, H, O trùng nhau, nhưng điểm chung ấy nằm bên trong, không trùng đỉnh nào.', en: 'An equilateral triangle does have G, I, H and O at one point, but that point lies inside, not at a corner.' } },
              { text: { vi: 'Tam giác tù.', en: 'An obtuse-angled triangle.' }, feedback: { vi: 'Tam giác tù có H ngoài tam giác, không trùng đỉnh nào.', en: 'An obtuse triangle has H outside it, not at a corner.' } }
            ],
            explain: { vi: 'Ba vị trí của H: trong (nhọn), tại đỉnh (vuông), ngoài (tù).', en: 'Three places for H: inside (acute), at a corner (right), outside (obtuse).' } },

          { id: 'q-what', type: 'mcq', kind: 'what-if',
            figure: { svg: picTrack, alt: { vi: 'Cạnh BC nằm ngang, đường thẳng đứng nét đứt đi qua D vuông góc với BC. Đỉnh A vẽ ở hai vị trí trên đường ấy, một cao một thấp, mũi tên chỉ A trượt xuống.', en: 'Base BC horizontal and a dashed vertical line through D, perpendicular to BC. Corner A is drawn at two places on that line, one high and one low, with an arrow showing A sliding down.' } },
            prompt: { vi: 'Giữ B, C và cho A trượt xuống dọc đường thẳng đứng qua D. Trực tâm H đi thế nào?', en: 'Keep B and C and let A slide down the vertical line through D. How does the orthocenter H move?' },
            options: [
              { text: { vi: 'H leo ngược lên, vượt qua A lúc tam giác vuông rồi ra ngoài.', en: 'H climbs back up, passes A at the right-angle moment, then exits.' }, correct: true, feedback: { vi: 'Đúng: A càng xuống thấp, hai đường cao từ B và C càng dốc ngược lên và cắt nhau càng cao.', en: 'Right: the lower A goes, the steeper the altitudes from B and C climb, and the higher they cross.' } },
              { text: { vi: 'H xuống theo A và vẫn ở trong tam giác, vì H luôn nằm dưới A.', en: 'H moves down with A and stays inside, since H always sits below A.' }, feedback: { vi: 'Chỉ khi góc A còn nhọn thì H mới ở dưới A. Hãy xem ô "Trực tâm H ở đâu?" trong widget lúc kéo A xuống.', en: 'H stays below A only while angle A is acute. Watch the "Where is the orthocentre H?" box in the widget while you drag A down.' } },
              { text: { vi: 'H đứng yên vì đường thẳng đứng qua D không đổi.', en: 'H stays put, since the vertical line through D is fixed.' }, feedback: { vi: 'Đường thẳng qua D chứa H thật, nhưng vị trí của nó trên đường ấy đổi theo A.', en: 'That vertical line does contain H, but where H sits on it follows A.' } },
              { text: { vi: 'H nhảy tức khắc ra ngoài khi A vừa xuống dưới D.', en: 'H jumps straight outside the moment A drops below point D.' }, feedback: { vi: 'H không nhảy: nó leo dần, đổi chỗ cho A đúng lúc góc A thành vuông (khi A còn ở độ cao khoảng 3,5 ô) rồi mới ra ngoài.', en: 'H does not jump: it climbs steadily, swaps places with A exactly when angle A becomes right (A at a height of about 3.5 squares) and only then leaves the triangle.' } }
            ],
            explain: { vi: 'Với B(0; 0), C(8; 0), A(2; h) thì H = (2; 12/h). h = 6 cho H(2; 2); h = 2 cho H(2; 6); h = √12 ≈ 3,5 (vuông tại A) cho H ≡ A.', en: 'For B(0,0), C(8,0), A(2,h) the orthocenter is H = (2; 12/h). h = 6 gives H(2,2); h = 2 gives H(2,6); h = sqrt(12) ≈ 3.5 (right angle at A) gives H = A.' } },

          { id: 'q-alt-num', type: 'numeric', kind: 'compute',
            figure: { svg: picRight, alt: { vi: 'Tam giác vuông tại A với cạnh huyền BC nằm ngang và đường cao AD từ A xuống BC.', en: 'Right triangle at A with hypotenuse BC horizontal and the altitude AD from A down to BC.' } },
            prompt: { vi: 'Tam giác vuông tại A có AB = 3 cm, AC = 4 cm, BC = 5 cm. Đường cao AD từ A xuống BC dài bao nhiêu cm?', en: 'A triangle right-angled at A has AB = 3 cm, AC = 4 cm, BC = 5 cm. How long is the altitude AD from A to BC (in cm)?' },
            answer: 2.4, tolerance: 0.001, unit: { vi: 'cm', en: 'cm' },
            commonErrors: [
              { value: 3, feedback: { vi: '3 cm là cạnh AB, không phải đường cao xuống BC.', en: '3 cm is the leg AB, not the altitude down to BC.' } },
              { value: 3.5, feedback: { vi: 'Con lấy trung bình cộng hai cạnh góc vuông; độ dài đường cao phải suy ra từ diện tích.', en: 'You averaged the two legs; the altitude comes from the area.' } },
              { value: 4, feedback: { vi: '4 cm là cạnh AC.', en: '4 cm is the leg AC.' } }
            ],
            wrongFeedback: { vi: 'Hai cách tính diện tích của cùng tam giác đó phải cho một số.', en: 'Two ways to compute the area of the same triangle must agree.' },
            explain: { vi: 'Diện tích = (3·4)/2 = 6, cũng bằng (BC·AD)/2 = (5·AD)/2, suy ra AD = 12/5 = 2,4 cm.', en: 'Area = (3 · 4)/2 = 6, and also (BC · AD)/2 = (5 AD)/2, so AD = 12/5 = 2.4 cm.' } },

          { id: 'q-bhc', type: 'numeric', kind: 'compute',
            figure: { svg: picBhc, alt: { vi: 'Tam giác tù ABC có góc A đánh dấu 100°, hai chân đường cao E, F nằm ngoài cạnh và trực tâm H ở ngoài tam giác, phía trên A.', en: 'Obtuse triangle ABC with angle A marked 100°; the feet E and F sit outside the sides and the orthocenter H is outside the triangle, above A.' } },
            prompt: { vi: 'Tam giác tù ABC có góc A = 100° và trực tâm H nằm ngoài tam giác như hình. Tính góc BHC (đơn vị độ).', en: 'The obtuse triangle ABC has angle A = 100° and its orthocenter H outside the triangle, as shown. Find angle BHC (in degrees).' },
            answer: 80, tolerance: 0, unit: { vi: 'độ', en: 'degrees' },
            commonErrors: [
              { value: 100, feedback: { vi: 'Hai góc này không bằng nhau. Hãy tính góc HBC và góc HCB trước, rồi dùng tổng ba góc của tam giác HBC.', en: 'Those two angles are not equal. Work out angles HBC and HCB first, then use the angle sum of triangle HBC.' } },
              { value: 90, feedback: { vi: 'Đường cao vuông góc với **cạnh**, không vuông góc với nhau, nên góc BHC không phải 90°.', en: 'An altitude is square to a side, not to another altitude, so angle BHC is not 90°.' } },
              { value: 280, feedback: { vi: '280° là phần lớn quay quanh H. Đề bài hỏi góc BHC, tức phần nhỏ hơn 180°.', en: '280° is the big turn around H. The question asks for angle BHC, the part below 180°.' } }
            ],
            wrongFeedback: { vi: 'Tam giác BEC vuông tại E (E là chân đường cao từ B) cho con góc HBC; làm tương tự với góc HCB.', en: 'Triangle BEC has a right angle at E (E is the foot from B), which gives angle HBC; do the same for angle HCB.' },
            explain: { vi: '∠HBC = 90° − ∠C (△BEC vuông tại E), ∠HCB = 90° − ∠B (△CFB vuông tại F), nên ∠BHC = 180° − ∠HBC − ∠HCB = ∠B + ∠C = 180° − 100° = 80°.', en: 'Angle HBC = 90° − angle C (triangle BEC is right-angled at E) and angle HCB = 90° − angle B (triangle CFB is right-angled at F), so angle BHC = 180° − HBC − HCB = B + C = 180° − 100° = 80°.' } },

          { id: 'q-obis', type: 'mcq', kind: 'explain',
            figure: { svg: picObisQ, alt: { vi: 'Tam giác nhọn ABC, điểm O và đường tròn tâm O đi qua A, B, C.', en: 'Acute triangle ABC, a point O and the circle centred at O passing through A, B and C.' } },
            prompt: { vi: 'Điểm O cách đều ba đỉnh A, B, C là giao điểm của ba đường nào?', en: 'The point O that is equally far from A, B and C is the crossing of which three lines?' },
            options: [
              { text: { vi: 'Ba đường trung trực.', en: 'Three perpendicular bisectors.' }, correct: true, feedback: { vi: 'Mọi điểm trên trung trực của BC đều cách đều B và C.', en: 'Every point on the bisector of BC is equally far from B and from C.' } },
              { text: { vi: 'Ba đường cao.', en: 'Three altitudes of the triangle.' }, feedback: { vi: 'Ba đường cao cho trực tâm H; H không cách đều ba đỉnh.', en: 'The altitudes give the orthocenter H, which is not equidistant from the corners.' } },
              { text: { vi: 'Ba đường phân giác.', en: 'Three interior angle bisectors.' }, feedback: { vi: 'Ba phân giác cho điểm cách đều ba **cạnh**, không phải ba đỉnh.', en: 'The bisectors give the point equidistant from the three **sides**, not the corners.' } },
              { text: { vi: 'Ba đường trung tuyến.', en: 'Three medians of the triangle.' }, feedback: { vi: 'Ba trung tuyến cho trọng tâm G.', en: 'The medians give the centroid G.' } }
            ],
            explain: { vi: 'Cạnh đi với phân giác; đỉnh đi với trung trực. Giữ đúng cặp là khỏi nhầm.', en: 'Sides pair with bisectors; corners pair with perpendicular bisectors. Keep those pairs apart.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Trên sân trường có ba vạch sơn cắt nhau thành một tam giác. Hai bài toán thật sau dùng đúng hai điểm vừa học.', en: 'On the schoolyard three painted lines form a triangle. The two real problems below use exactly the points you just met.' },
        figure: { svg: picObisObtuse, alt: { vi: 'Tam giác tù ABC với trực tâm H phía trên và điểm O phía dưới cạnh BC, có đường tròn tâm O đi qua A, B, C vẽ nét đứt.', en: 'Obtuse triangle ABC with the orthocenter H above and the point O below BC, plus the dashed circle centred at O through A, B and C.' } },
        mission: { vi: 'Cắt một tam giác tù bằng bìa, dùng ê-ke kẻ hai đường cao (phải kéo dài cạnh ra), đánh dấu giao điểm H. So xem H có nằm ngoài tam giác như trong hình không.', en: 'Cut an obtuse triangle from card, use a set square to draw two altitudes (the sides must be produced), and mark their crossing H. Check whether H really falls outside the triangle as in the picture.' },
        questions: [
          { id: 'q-well', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Ba nhà dân ở ba góc một mảnh vườn hình tam giác. Muốn đào một giếng cách đều ba nhà, phải dựng gì?', en: 'Three houses stand at the corners of a triangular garden. To dig a well equally far from all three, what should you build?' },
            options: [
              { text: { vi: 'Hai đường trung trực, lấy giao điểm.', en: 'Two perpendicular bisectors, then their crossing.' }, correct: true, feedback: { vi: 'Giao điểm đó cách đều ba đỉnh. Với vườn tù, giếng nằm ngoài vườn.', en: 'That crossing is equally far from the three corners. For an obtuse garden the well lands outside it.' } },
              { text: { vi: 'Hai đường cao, lấy giao điểm.', en: 'Two altitudes, then their crossing point.' }, feedback: { vi: 'Trực tâm không cách đều ba đỉnh; nó chỉ là điểm chung của ba đường vuông góc với cạnh.', en: 'The orthocenter is not equidistant from the corners; it only joins the three lines perpendicular to the sides.' } },
              { text: { vi: 'Hai đường phân giác trong, lấy giao điểm.', en: 'Two interior angle bisectors, then their crossing point.' }, feedback: { vi: 'Điểm đó cách đều ba **cạnh** của vườn, tức ba hàng rào, chứ không phải ba ngôi nhà.', en: 'That point is equally far from the three **sides**, i.e. from the three fences, not from the houses.' } }
            ],
            explain: { vi: 'Cách đều ba đỉnh thì dùng trung trực; cách đều ba cạnh thì dùng phân giác.', en: 'Equidistant from corners: perpendicular bisectors. Equidistant from sides: angle bisectors.' } },

          { id: 'q-connect', type: 'mcq', kind: 'connect',
            figure: { svg: picFour, alt: { vi: 'Tam giác đều với các đường trung tuyến tím, trùng với đường cao và trung trực xanh lá, tất cả đi qua một điểm chung.', en: 'An equilateral triangle whose purple medians coincide with the altitudes and the green perpendicular bisector, all through one shared point.' } },
            prompt: { vi: 'Vì sao trong tam giác **đều** chỉ có một điểm chung cho G, I, H và O?', en: 'Why does an **equilateral** triangle have just one shared point for G, I, H and O?' },
            options: [
              { text: { vi: 'Vì mỗi đường cao cũng là trung tuyến, phân giác, trung trực.', en: 'Each altitude is also a median, angle bisector and perpendicular bisector.' }, correct: true, feedback: { vi: 'Đúng. Tam giác cân tại A thì đường cao từ A đồng thời là trung trực, phân giác, trung tuyến; tam giác đều cân tại cả ba đỉnh.', en: 'Right. In a triangle isosceles at A the altitude from A is also the perpendicular bisector, the angle bisector and the median; an equilateral triangle is isosceles at all three corners.' } },
              { text: { vi: 'Vì tam giác đều không có trực tâm, chỉ có trọng tâm.', en: 'An equilateral triangle has no orthocenter at all, only a centroid.' }, feedback: { vi: 'Nó có đủ bốn điểm, chỉ là bốn điểm trùng nhau.', en: 'It has all four points; they simply coincide.' } },
              { text: { vi: 'Vì ba đường cao song song với nhau nên chẳng bao giờ gặp nhau.', en: 'Its three altitudes run parallel to each other, so they never meet.' }, feedback: { vi: 'Song song thì không gặp nhau; ở đây ba đường cao rõ ràng cắt nhau trong tam giác.', en: 'Parallel lines never meet; here the three altitudes clearly cross inside the triangle.' } }
            ],
            explain: { vi: 'Tam giác cân tại A: đường cao từ A đồng thời là trung trực, phân giác, trung tuyến. Tam giác đều cân tại mỗi đỉnh, nên ba loại đường trùng nhau và G, I, H, O gom làm một.', en: 'Isosceles at A: the altitude from A is also the perpendicular bisector, the angle bisector and the median. An equilateral triangle is isosceles at every corner, so the lines coincide and G, I, H, O merge into one.' } },

          { id: 'q-set-square', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Dùng ê-ke kẻ đường cao từ đỉnh B của một tam giác tù, em phải làm gì trước?', en: 'To draw the altitude from corner B of an obtuse triangle with a set square, what must you do first?' },
            options: [
              { text: { vi: 'Kéo dài cạnh đối diện ra khỏi hai đầu mút.', en: 'Produce the opposite side past its endpoints.' }, correct: true, feedback: { vi: 'Chân đường cao nằm ngoài đoạn cạnh, nên cần phần kéo dài để tì ê-ke.', en: 'The foot is outside the segment, so the produced part is needed for the set square.' } },
              { text: { vi: 'Đánh dấu trung điểm cạnh đối rồi kẻ từ B tới đó.', en: 'Mark the midpoint of the opposite side, then draw from B to it.' }, feedback: { vi: 'Trung điểm dùng cho trung tuyến và trung trực, không dùng cho đường cao.', en: 'Midpoints belong to medians and perpendicular bisectors, not to altitudes.' } },
              { text: { vi: 'Vẽ đường phân giác của góc B trước tiên.', en: 'First draw the angle bisector at corner B.' }, feedback: { vi: 'Phân giác chia đôi góc; đường cao cần vuông góc với cạnh đối.', en: 'A bisector halves the angle; an altitude must be square to the opposite side.' } }
            ],
            explain: { vi: 'Trên giấy, phần kéo dài thường vẽ nét đứt - đúng như hình tam giác tù trong bài.', en: 'On paper the produced part is drawn dashed - exactly as in the obtuse picture of this lesson.' } }
        ]
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'card-alt', front: { vi: 'Đường cao của tam giác khác trung tuyến ở chỗ nào?', en: 'How does an altitude differ from a median?' }, back: { vi: 'Trung tuyến nối đỉnh với trung điểm cạnh đối. Đường cao nối đỉnh với chân vuông góc trên đường thẳng chứa cạnh đối.', en: 'A median joins a corner to the midpoint of the opposite side. An altitude joins a corner to the perpendicular foot on the line containing that side.' } },
          { id: 'card-ortho', front: { vi: 'Trực tâm là gì?', en: 'What is the orthocenter?' }, back: { vi: 'Điểm chung của ba đường cao tam giác.', en: 'The common point of the three altitudes of a triangle.' }, figure: { svg: picThreeAlt, alt: { vi: 'Ba đường cao gặp nhau tại H.', en: 'Three altitudes meeting at H.' } } },
          { id: 'card-obtuse', front: { vi: 'Tam giác tù thì ba đường cao thế nào?', en: 'What happens to the altitudes of an obtuse triangle?' }, back: { vi: 'Hai chân đường cao rơi ngoài cạnh, phải kéo dài cạnh. Trực tâm nằm ngoài tam giác.', en: 'Two feet land outside their sides, so the sides must be produced. The orthocenter lies outside the triangle.' }, figure: { svg: picObtuse, alt: { vi: 'Tam giác tù với hai chân ngoài cạnh và H ở ngoài.', en: 'Obtuse triangle with two outside feet and H outside.' } } },
          { id: 'card-right', front: { vi: 'Tam giác vuông tại A có trực tâm ở đâu?', en: 'Where is the orthocenter of a triangle right-angled at A?' }, back: { vi: 'Tại đỉnh A, vì AB và AC đã là hai đường cao.', en: 'At corner A, since AB and AC are already two altitudes.' }, figure: { svg: picRight, alt: { vi: 'Tam giác vuông với H trùng A.', en: 'Right triangle with H at A.' } } },
          { id: 'card-obis', front: { vi: 'Giao điểm ba đường trung trực có tính chất gì?', en: 'What is special about the crossing of the three perpendicular bisectors?' }, back: { vi: 'Nó cách đều ba đỉnh, nên đường tròn tâm O đi qua cả ba đỉnh A, B, C.', en: 'It is equally far from the three corners, so the circle centred at O passes through A, B and C.' }, figure: { svg: picPerpBis, alt: { vi: 'Ba trung trực gặp nhau tại O với đường tròn tâm O đi qua ba đỉnh.', en: 'Three perpendicular bisectors meeting at O with the circle centred at O through the three corners.' } } },
          { id: 'card-pairs', front: { vi: 'Phân biệt bốn điểm G, I, H, O của một tam giác thường.', en: 'Tell apart the four points G, I, H, O of a general triangle.' }, back: { vi: 'G: ba trung tuyến, G nằm trên mỗi trung tuyến, cách đỉnh 2/3 độ dài trung tuyến. I: ba phân giác, cách đều ba cạnh. H: ba đường cao. O: ba trung trực, cách đều ba đỉnh. Chỉ tam giác đều mới gom cả bốn về một điểm.', en: 'G: three medians, G lies on each median at 2/3 of its length from the corner. I: three bisectors, equidistant from the sides. H: three altitudes. O: three perpendicular bisectors, equidistant from the corners. Only an equilateral triangle merges all four.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("m7-triangle-perpendicular-altitudes", {
 "figures": {
  "q-well": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"200,46 76,184 324,184\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><polygon points=\"200,26 187,37 213,37\" fill=\"#ef4444\" stroke=\"#991b1b\" stroke-width=\"1.5\"/><rect x=\"190\" y=\"37\" width=\"20\" height=\"14\" fill=\"#fef3c7\" stroke=\"#92400e\" stroke-width=\"1.5\"/><polygon points=\"72,163 59,174 85,174\" fill=\"#ef4444\" stroke=\"#991b1b\" stroke-width=\"1.5\"/><rect x=\"62\" y=\"174\" width=\"20\" height=\"14\" fill=\"#fef3c7\" stroke=\"#92400e\" stroke-width=\"1.5\"/><polygon points=\"328,163 315,174 341,174\" fill=\"#ef4444\" stroke=\"#991b1b\" stroke-width=\"1.5\"/><rect x=\"318\" y=\"174\" width=\"20\" height=\"14\" fill=\"#fef3c7\" stroke=\"#92400e\" stroke-width=\"1.5\"/><text x=\"220\" y=\"44\" text-anchor=\"start\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">A</text><text x=\"52\" y=\"194\" text-anchor=\"end\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">B</text><text x=\"348\" y=\"194\" text-anchor=\"start\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">C</text><circle cx=\"336\" cy=\"64\" r=\"22\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2.5\"/><text x=\"336\" y=\"72\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#0369a1\">?</text></svg>",
   "alt": {
    "vi": "Ba ngôi nhà tại đỉnh A, B, C của vườn tam giác, giữa có giếng dấu hỏi.",
    "en": "Three houses at vertices A, B, C of a triangular garden with a question-mark well inside."
   }
  }
 },
 "games": [
  {
   "step": "apply",
   "replace": null,
   "q": {
    "id": "a-orthocenter-sort",
    "type": "classify",
    "kind": "explain",
    "prompt": {
     "vi": "Xếp mỗi tam giác vào đúng vị trí của trực tâm H (giao điểm ba đường cao).",
     "en": "Sort each triangle by where its orthocentre H (meeting point of altitudes) lies."
    },
    "explain": {
     "vi": "Vị trí trực tâm H phụ thuộc vào dạng góc: tam giác nhọn thì H ở trong, tam giác vuông thì H tại đỉnh góc vuông, tam giác tù thì H ở ngoài.",
     "en": "Orthocentre H lies inside an acute triangle, at the right-angle vertex of a right triangle, and outside an obtuse triangle."
    },
    "buckets": [
     {
      "id": "b1",
      "label": {
       "vi": "Trong tam giác",
       "en": "Inside triangle"
      }
     },
     {
      "id": "b2",
      "label": {
       "vi": "Tại đỉnh góc vuông",
       "en": "At right-angle vertex"
      }
     },
     {
      "id": "b3",
      "label": {
       "vi": "Ngoài tam giác",
       "en": "Outside triangle"
      }
     }
    ],
    "items": [
     {
      "text": {
       "vi": "Tam giác nhọn 50°, 60°, 70°",
       "en": "Acute triangle 50°, 60°, 70°"
      },
      "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"117.0,198.0 218.8,21.7 283.0,198.0\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"210\" y=\"96\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">50°</text><text x=\"166\" y=\"186\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">60°</text><text x=\"242\" y=\"186\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">70°</text></svg>",
      "alt": {
       "vi": "Tam giác nhọn có ba góc 50 độ, 60 độ và 70 độ đều nhỏ hơn 90 độ.",
       "en": "Acute triangle with angles 50, 60, and 70 degrees, all less than 90 degrees."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Trong tam giác nhọn, cả ba đường cao đều nằm bên trong nên trực tâm H nằm trong tam giác.",
       "en": "In an acute triangle, all three altitudes lie inside, so H is inside."
      }
     },
     {
      "text": {
       "vi": "Tam giác vuông 90°, 35°, 55°",
       "en": "Right triangle 90°, 35°, 55°"
      },
      "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"86,28 86,194 323.1,194\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><path d=\"M108,194 L108,172 L86,172\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2.2\"/><text x=\"116\" y=\"108\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">55°</text><text x=\"234\" y=\"182\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">35°</text></svg>",
      "alt": {
       "vi": "Tam giác vuông có góc vuông 90 độ cùng hai góc nhọn 35 độ và 55 độ.",
       "en": "Right triangle with a 90-degree angle and acute angles of 35 and 55 degrees."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Trong tam giác vuông, hai cạnh góc vuông chính là hai đường cao nên chúng cắt nhau tại đỉnh góc vuông.",
       "en": "In a right triangle, the two legs are altitudes, meeting at the right-angle vertex."
      }
     },
     {
      "text": {
       "vi": "Tam giác tù 120°, 30°, 30°",
       "en": "Obtuse triangle 120°, 30°, 30°"
      },
      "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"28,188 200,88.7 372,188\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"200\" y=\"132\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">120°</text><text x=\"116\" y=\"176\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">30°</text><text x=\"284\" y=\"176\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">30°</text></svg>",
      "alt": {
       "vi": "Tam giác tù có một góc 120 độ và hai góc 30 độ.",
       "en": "Obtuse triangle with one 120-degree angle and two 30-degree angles."
      },
      "bucket": "b3",
      "feedback": {
       "vi": "Trong tam giác tù, hai đường cao hạ xuống phần kéo dài của cạnh nên trực tâm H nằm ngoài tam giác.",
       "en": "In an obtuse triangle, extended altitudes meet outside the triangle."
      }
     },
     {
      "text": {
       "vi": "Tam giác đều ba góc 60°",
       "en": "Equilateral triangle with three 60°"
      },
      "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"101,196 200,24.5 299,196\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"200\" y=\"96\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">60°</text><text x=\"148\" y=\"184\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">60°</text><text x=\"252\" y=\"184\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">60°</text></svg>",
      "alt": {
       "vi": "Tam giác đều có ba cạnh bằng nhau và ba góc đều bằng 60 độ.",
       "en": "Equilateral triangle with three equal sides and three 60-degree angles."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Tam giác đều là tam giác nhọn nên trực tâm H nằm bên trong tam giác.",
       "en": "An equilateral triangle is acute, so its orthocentre H lies inside."
      }
     },
     {
      "text": {
       "vi": "Tam giác vuông cân tại A",
       "en": "Isosceles right triangle at A"
      },
      "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"120,28 120,192 284,192\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><path d=\"M142,192 L142,170 L120,170\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2.2\"/><line x1=\"112\" y1=\"110\" x2=\"128\" y2=\"110\" stroke=\"#64748b\" stroke-width=\"2.5\"/><line x1=\"202\" y1=\"184\" x2=\"202\" y2=\"200\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"102\" y=\"198\" text-anchor=\"end\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">A</text></svg>",
      "alt": {
       "vi": "Tam giác vuông cân có góc vuông tại đỉnh A và hai cạnh góc vuông bằng nhau.",
       "en": "Isosceles right triangle with right angle at vertex A and two equal legs."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Đây vẫn là tam giác vuông tại A nên trực tâm H trùng ngay với đỉnh góc vuông A.",
       "en": "This is a right triangle at A, so H lies right at vertex A."
      }
     },
     {
      "text": {
       "vi": "Tam giác tù 110°, 40°, 30°",
       "en": "Obtuse triangle 110°, 40°, 30°"
      },
      "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"28,190 168.2,72.3 372,190\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"172\" y=\"122\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">110°</text><text x=\"102\" y=\"178\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">40°</text><text x=\"278\" y=\"178\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">30°</text></svg>",
      "alt": {
       "vi": "Tam giác tù có một góc rộng 110 độ cùng hai góc 40 độ và 30 độ.",
       "en": "Obtuse triangle with a wide 110-degree angle and angles 40 and 30 degrees."
      },
      "bucket": "b3",
      "feedback": {
       "vi": "Vì có góc tù 110°, ba đường thẳng chứa đường cao cắt nhau tại điểm H ở ngoài tam giác.",
       "en": "Because of the 110° obtuse angle, the three altitude lines meet outside."
      }
     }
    ]
   }
  },
  {
   "step": "apply",
   "replace": null,
   "q": {
    "id": "a-well-circumcenter-order",
    "type": "order",
    "kind": "connect",
    "prompt": {
     "vi": "Ba ngôi nhà ở ba đỉnh A, B, C muốn đào một giếng cách đều ba nhà. Sắp các bước tìm vị trí giếng trên bản vẽ.",
     "en": "Three houses at A, B, C want a well equidistant from all three. Order the steps to locate it on a map."
    },
    "explain": {
     "vi": "Điểm trên đường trung trực của đoạn thẳng cách đều hai đầu mút, nên giao điểm O của hai đường trung trực cách đều cả ba đỉnh A, B, C.",
     "en": "Points on a perpendicular bisector are equidistant from its endpoints, so the intersection O is equidistant from A, B, and C."
    },
    "items": [
     {
      "text": {
       "vi": "Nối ba nhà thành ΔABC",
       "en": "Join three houses into ΔABC"
      },
      "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"200,46 88,188 312,188\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><polygon points=\"200,26 186,38 214,38\" fill=\"#ef4444\" stroke=\"#991b1b\" stroke-width=\"1.5\"/><rect x=\"190\" y=\"38\" width=\"20\" height=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"1.5\"/><polygon points=\"88,166 74,178 102,178\" fill=\"#ef4444\" stroke=\"#991b1b\" stroke-width=\"1.5\"/><rect x=\"78\" y=\"178\" width=\"20\" height=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"1.5\"/><polygon points=\"312,166 298,178 326,178\" fill=\"#ef4444\" stroke=\"#991b1b\" stroke-width=\"1.5\"/><rect x=\"302\" y=\"178\" width=\"20\" height=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"1.5\"/><text x=\"224\" y=\"46\" text-anchor=\"start\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">A</text><text x=\"64\" y=\"196\" text-anchor=\"end\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">B</text><text x=\"336\" y=\"196\" text-anchor=\"start\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">C</text></svg>",
      "alt": {
       "vi": "Ba ngôi nhà A, B, C được nối lại thành tam giác ABC.",
       "en": "Three houses A, B, C connected to form triangle ABC."
      }
     },
     {
      "text": {
       "vi": "Dựng đường trung trực d1 của cạnh AB",
       "en": "Draw d1, perpendicular bisector of AB"
      },
      "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"200,42 88,188 312,188\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><line x1=\"94.8\" y1=\"77.3\" x2=\"251.1\" y2=\"197.2\" stroke=\"#1e293b\" stroke-width=\"2.5\" stroke-dasharray=\"6 4\"/><polyline points=\"135.5,126.1 146.6,134.6 155.1,123.5\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"144.0\" cy=\"115.0\" r=\"4.5\" fill=\"#1e293b\"/><text x=\"200\" y=\"30\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">A</text><text x=\"68\" y=\"196\" text-anchor=\"end\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">B</text><text x=\"332\" y=\"196\" text-anchor=\"start\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">C</text><text x=\"84.8\" y=\"71.3\" text-anchor=\"end\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">d₁</text></svg>",
      "alt": {
       "vi": "Đường trung trực d1 đi qua trung điểm và vuông góc với cạnh AB.",
       "en": "Perpendicular bisector d1 passing through the midpoint of side AB at right angle."
      }
     },
     {
      "text": {
       "vi": "Dựng đường trung trực cạnh BC, cắt d1 tại O",
       "en": "Draw perpendicular bisector of BC, meeting d1 at O"
      },
      "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"200,42 88,188 312,188\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><line x1=\"94.8\" y1=\"77.3\" x2=\"251.1\" y2=\"197.2\" stroke=\"#64748b\" stroke-width=\"2.2\"/><line x1=\"200\" y1=\"22\" x2=\"200\" y2=\"206\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M216,188 L216,172 L200,172\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2\"/><circle cx=\"200.0\" cy=\"158.0\" r=\"5.5\" fill=\"#1e293b\"/><text x=\"180\" y=\"34\" text-anchor=\"end\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">A</text><text x=\"68\" y=\"196\" text-anchor=\"end\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">B</text><text x=\"332\" y=\"196\" text-anchor=\"start\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">C</text><text x=\"218.0\" y=\"162.0\" text-anchor=\"start\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">O</text><text x=\"216\" y=\"42\" text-anchor=\"start\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">d₂</text><text x=\"84.8\" y=\"71.3\" text-anchor=\"end\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">d₁</text></svg>",
      "alt": {
       "vi": "Đường trung trực d2 của cạnh BC cắt đường trung trực d1 tại điểm O.",
       "en": "Perpendicular bisector d2 of side BC intersecting d1 at point O."
      }
     },
     {
      "text": {
       "vi": "Đào giếng tại giao điểm O",
       "en": "Dig the well at O"
      },
      "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"200,42 88,188 312,188\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><line x1=\"200.0\" y1=\"158.0\" x2=\"200\" y2=\"42\" stroke=\"#2563eb\" stroke-width=\"2.2\" stroke-dasharray=\"6 4\"/><line x1=\"200.0\" y1=\"158.0\" x2=\"88\" y2=\"188\" stroke=\"#2563eb\" stroke-width=\"2.2\" stroke-dasharray=\"6 4\"/><line x1=\"200.0\" y1=\"158.0\" x2=\"312\" y2=\"188\" stroke=\"#2563eb\" stroke-width=\"2.2\" stroke-dasharray=\"6 4\"/><circle cx=\"200.0\" cy=\"158.0\" r=\"6\" fill=\"#2563eb\"/><text x=\"200\" y=\"30\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">A</text><text x=\"68\" y=\"196\" text-anchor=\"end\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">B</text><text x=\"332\" y=\"196\" text-anchor=\"start\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">C</text><text x=\"222.0\" y=\"162.0\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">O</text></svg>",
      "alt": {
       "vi": "Điểm O nối nét đứt bằng nhau tới ba đỉnh A, B, C để đào giếng.",
       "en": "Point O with equal dashed segments OA, OB, OC marking the well location."
      }
     }
    ],
    "wrongFeedback": {
     "vi": "Bước đầu nối vị trí ba nhà A, B, C để tạo thành tam giác ΔABC.",
     "en": "First connect the three houses A, B, C to form ΔABC."
    }
   }
  }
 ],
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "explain",
  "prompt": {
   "vi": "Phân biệt mục đích khi tìm hai điểm sau trong cùng một tam giác ΔABC: giao điểm ba đường phân giác I và giao điểm ba đường trung trực O. Khi nào chọn I, khi nào chọn O?",
   "en": "Distinguish the purpose of two points in ΔABC: incentre I (angle bisectors) and circumcentre O (perpendicular bisectors). When do you pick I, and when O?"
  },
  "points": [
   {
    "vi": "Giao điểm ba đường phân giác I cách đều ba cạnh của tam giác.",
    "en": "Incentre I (three angle bisectors) is equidistant from the three sides."
   },
   {
    "vi": "Giao điểm ba đường trung trực O cách đều ba đỉnh của tam giác.",
    "en": "Circumcentre O (three perpendicular bisectors) is equidistant from the three vertices."
   },
   {
    "vi": "Chọn I để cách đều ba cạnh (con đường); chọn O để cách đều ba đỉnh (ngôi nhà).",
    "en": "Pick I to stay equidistant from three roads (sides); pick O to stay equidistant from three houses (vertices)."
   }
  ],
  "model": {
   "vi": "Chọn giao điểm ba đường phân giác I khi cần một điểm cách đều ba cạnh (như ba con đường quanh công viên). Chọn giao điểm ba đường trung trực O khi cần một điểm cách đều ba đỉnh (như ba ngôi nhà ở ba góc).",
   "en": "Pick the incentre I when a point must be equidistant from the three sides (like three park roads). Pick the circumcentre O when it must be equidistant from the three vertices (like three houses)."
  },
  "explain": {
   "vi": "Phân giác giữ khoảng cách đều tới hai cạnh, còn trung trực giữ khoảng cách đều tới hai đỉnh.",
   "en": "Angle bisectors keep equal distance to sides, while perpendicular bisectors keep equal distance to vertices."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"200\" y1=\"16\" x2=\"200\" y2=\"204\" stroke=\"#cbd5e1\" stroke-width=\"2\" stroke-dasharray=\"5 5\"/><polygon points=\"100,44 34,180 166,180\" fill=\"#eff6ff\" stroke=\"#1e293b\" stroke-width=\"2.2\"/><circle cx=\"100\" cy=\"138\" r=\"5.5\" fill=\"#2563eb\"/><text x=\"100\" y=\"32\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">A</text><text x=\"24\" y=\"202\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">B</text><text x=\"176\" y=\"202\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">C</text><text x=\"116\" y=\"145\" text-anchor=\"start\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">I</text><polygon points=\"300,44 234,180 366,180\" fill=\"#eff6ff\" stroke=\"#1e293b\" stroke-width=\"2.2\"/><circle cx=\"300\" cy=\"128\" r=\"5.5\" fill=\"#2563eb\"/><text x=\"300\" y=\"32\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">A</text><text x=\"224\" y=\"202\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">B</text><text x=\"376\" y=\"202\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">C</text><text x=\"316\" y=\"135\" text-anchor=\"start\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">O</text></svg>",
   "alt": {
    "vi": "Hai tam giác ABC: trái có điểm I bên trong, phải có điểm O bên trong.",
    "en": "Two triangles ABC: left shows point I inside; right shows point O inside."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
