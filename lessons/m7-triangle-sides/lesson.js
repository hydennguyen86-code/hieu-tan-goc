/* [Opus] m7-triangle-sides - lesson: angles and opposite sides (Bài 31), perpendicular vs oblique (Bài 32, one key point
 * and one question), the triangle inequality (Bài 33). Original content and figures; SGK Toán 7 KNTT tập hai only for
 * scope, terms and theorem wording. Graph data (title, prerequisites) lives in lessons/manifest.js.
 *
 * Every triangle is drawn FROM ITS SIDE LENGTHS (triPts below: law of cosines for the third corner), never by eye.
 * Side names as in the SGK: a = BC (opposite A), b = CA (opposite B), c = AB (opposite C).
 * Colour code: ORANGE = the longest side and the angle opposite it, BLUE = the shortest side and its angle.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', MUTED = '#64748b', GREY = '#94a3b8', ORANGE = '#ea580c', BLUE = '#2563eb', GREEN = '#15803d',
    RED = '#dc2626', TEAL = '#0d9488', PURPLE = '#7c3aed', WOOD = '#d97706', DARKO = '#c2410c', DARKB = '#1d4ed8';
  var DEG = 180 / Math.PI;

  /* ---------- geometry (pure) ---------- */
  function f(n) { return Math.round(n * 10) / 10; }
  /** Angles of the triangle with sides a = BC, b = CA, c = AB (degrees, law of cosines). Used only to draw. */
  function angles(a, b, c) {
    function ang(o, p, q) { return Math.acos((p * p + q * q - o * o) / (2 * p * q)) * DEG; }
    var A = ang(a, b, c), B = ang(b, a, c);
    return { A: A, B: B, C: 180 - A - B };
  }
  /** Pixel corners. The side `o.base` ('a' | 'b' | 'c', default 'a') is horizontal, starting at (o.x, o.y), u px per unit.
   *  The third corner is above it. Corners keep their counter-clockwise order B -> C -> A. */
  function triPts(a, b, c, o) {
    var ends = { a: ['B', 'C', 'A'], b: ['C', 'A', 'B'], c: ['A', 'B', 'C'] }[o.base || 'a'], s = { a: a, b: b, c: c };
    var base = s[o.base || 'a'];
    // in the frame of the base: P = (0,0), Q = (base,0), R above with |PR| and |QR| the other two sides
    var sideOf = { A: 'a', B: 'b', C: 'c' }, PR = s[sideOf[ends[1]]], QR = s[sideOf[ends[0]]];
    var x = (PR * PR + base * base - QR * QR) / (2 * base), y = Math.sqrt(PR * PR - x * x), pts = {};
    pts[ends[0]] = { x: o.x, y: o.y };
    pts[ends[1]] = { x: o.x + base * o.u, y: o.y };
    pts[ends[2]] = { x: o.x + x * o.u, y: o.y - y * o.u };
    return pts;
  }
  /** Sides from the angles (law of sines), scaled so that side a = BC is `a` units. */
  function sidesFromAngles(A, B, C, a) {
    var k = a / Math.sin(A / DEG);
    return { a: a, b: k * Math.sin(B / DEG), c: k * Math.sin(C / DEG) };
  }
  function dist(p, q) { return Math.sqrt(Math.pow(p.x - q.x, 2) + Math.pow(p.y - q.y, 2)); }
  function unit(p, q) { var d = dist(p, q) || 1; return { x: (q.x - p.x) / d, y: (q.y - p.y) / d }; }
  function centroid(p) { return { x: (p.A.x + p.B.x + p.C.x) / 3, y: (p.A.y + p.B.y + p.C.y) / 3 }; }

  /* ---------- SVG string helpers ---------- */
  function ln(p, q, color, w, dash) {
    return '<line x1="' + f(p.x) + '" y1="' + f(p.y) + '" x2="' + f(q.x) + '" y2="' + f(q.y) + '" stroke="' + color + '" stroke-width="' + (w || 4) + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
  }
  function L(x, y, s, color, size, anchor) {
    return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 18) + '" font-weight="800" fill="' + (color || INK) + '" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + s + '</text>';
  }
  function dot(p, r, color) { return '<circle cx="' + f(p.x) + '" cy="' + f(p.y) + '" r="' + (r || 5) + '" fill="' + (color || INK) + '"/>'; }
  function pic(inner, h) { h = h || 220; return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>'; }
  /** Filled wedge of the angle at V between rays V->U and V->X (the inner angle). */
  function wedge(V, U, X, r, color, op) {
    var a1 = Math.atan2(U.y - V.y, U.x - V.x), a2 = Math.atan2(X.y - V.y, X.x - V.x), d = a2 - a1;
    while (d <= -Math.PI) d += 2 * Math.PI;
    while (d > Math.PI) d -= 2 * Math.PI;
    var s0 = d > 0 ? a1 : a2, s1 = s0 + Math.abs(d);
    var p0 = { x: V.x + r * Math.cos(s0), y: V.y + r * Math.sin(s0) }, p1 = { x: V.x + r * Math.cos(s1), y: V.y + r * Math.sin(s1) };
    return '<path d="M' + f(V.x) + ',' + f(V.y) + ' L' + f(p0.x) + ',' + f(p0.y) + ' A' + r + ',' + r + ' 0 0 1 ' + f(p1.x) + ',' + f(p1.y) + ' Z" fill="' + color + '" fill-opacity="' + (op || 0.3) + '" stroke="' + color + '" stroke-width="2"/>';
  }
  /** Point on the bisector of the angle at V, at distance d inside the angle. */
  function inside(V, U, X, d) {
    var u1 = unit(V, U), u2 = unit(V, X), m = { x: u1.x + u2.x, y: u1.y + u2.y }, n = Math.sqrt(m.x * m.x + m.y * m.y) || 1;
    return { x: V.x + m.x / n * d, y: V.y + m.y / n * d };
  }
  function rightMark(V, U, X, s, color) {
    var u1 = unit(V, U), u2 = unit(V, X);
    var p1 = { x: V.x + u1.x * s, y: V.y + u1.y * s }, p2 = { x: p1.x + u2.x * s, y: p1.y + u2.y * s }, p3 = { x: V.x + u2.x * s, y: V.y + u2.y * s };
    return '<path d="M' + f(p1.x) + ',' + f(p1.y) + ' L' + f(p2.x) + ',' + f(p2.y) + ' L' + f(p3.x) + ',' + f(p3.y) + '" fill="none" stroke="' + (color || INK) + '" stroke-width="2.5"/>';
  }
  /** Circular arc (dashed compass line) centred at c, radius r, from screen angle a0 to a1 (degrees, clockwise on screen). */
  function arc(c, r, a0, a1, color, w, dash) {
    var p0 = { x: c.x + r * Math.cos(a0 / DEG), y: c.y + r * Math.sin(a0 / DEG) }, p1 = { x: c.x + r * Math.cos(a1 / DEG), y: c.y + r * Math.sin(a1 / DEG) };
    return '<path d="M' + f(p0.x) + ',' + f(p0.y) + ' A' + f(r) + ',' + f(r) + ' 0 ' + (a1 - a0 > 180 ? 1 : 0) + ' 1 ' + f(p1.x) + ',' + f(p1.y) + '" fill="none" stroke="' + (color || GREY) + '" stroke-width="' + (w || 2.5) + '"' + (dash === false ? '' : ' stroke-dasharray="' + (dash || '6 5') + '"') + '/>';
  }
  function scr(c, p) { return Math.atan2(p.y - c.y, p.x - c.x) * DEG; }   // screen direction (degrees) from c to p
  /** A stick lying from x1 to x2 at height y (rounded, thick). */
  function stick(x1, y, x2, color, w) { return ln({ x: x1, y: y }, { x: x2, y: y }, color, w || 10); }
  function tick(x, y, color) { return '<path d="M' + (x - 12) + ',' + y + ' l9,10 l17,-22" fill="none" stroke="' + (color || GREEN) + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function cross(x, y, color) { return '<path d="M' + (x - 10) + ',' + (y - 10) + ' l20,20 M' + (x + 10) + ',' + (y - 10) + ' l-20,20" fill="none" stroke="' + (color || RED) + '" stroke-width="5" stroke-linecap="round"/>'; }
  function arrowHead(p, q, color) {   // small open head at q, pointing from p to q
    var a = Math.atan2(q.y - p.y, q.x - p.x), Lh = 12;
    return '<path d="M' + f(q.x - Lh * Math.cos(a - 0.5)) + ',' + f(q.y - Lh * Math.sin(a - 0.5)) + ' L' + f(q.x) + ',' + f(q.y) + ' L' + f(q.x - Lh * Math.cos(a + 0.5)) + ',' + f(q.y - Lh * Math.sin(a + 0.5)) + '" fill="none" stroke="' + color + '" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  /** A whole triangle. o: { sideColor: {a,b,c}, wedge: {A: color}, angleText: {A: '83°'}, lens: {a: '6'}, names: true, w } */
  function triangle(p, o) {
    o = o || {};
    var s = '', G = centroid(p), ends = { a: ['B', 'C'], b: ['C', 'A'], c: ['A', 'B'] }, other = { A: ['B', 'C'], B: ['C', 'A'], C: ['A', 'B'] };
    var sc = o.sideColor || {}, wd = o.wedge || {}, at = o.angleText || {}, lens = o.lens || {};
    Object.keys(wd).forEach(function (V) {
      var adj = Math.min(dist(p[V], p[other[V][0]]), dist(p[V], p[other[V][1]]));
      s += wedge(p[V], p[other[V][0]], p[other[V][1]], Math.max(16, Math.min(o.r || 32, adj * 0.4)), wd[V]);
    });
    ['a', 'b', 'c'].forEach(function (k) { s += ln(p[ends[k][0]], p[ends[k][1]], sc[k] || INK, sc[k] ? (o.w || 6) : 4); });
    Object.keys(lens).forEach(function (k) {
      var m = { x: (p[ends[k][0]].x + p[ends[k][1]].x) / 2, y: (p[ends[k][0]].y + p[ends[k][1]].y) / 2 }, n = unit(G, m), off = o.lenOff || 20;
      s += L(m.x + n.x * off, m.y + n.y * off + 7, lens[k], sc[k] || INK, o.lenSize || 19);
    });
    if (o.names !== false) ['A', 'B', 'C'].forEach(function (V) {
      var n = unit(G, p[V]);
      s += L(p[V].x + n.x * 20, p[V].y + n.y * 20 + 7, (o.nameMap && o.nameMap[V]) || V, INK, o.nameSize || 19);
    });
    Object.keys(at).forEach(function (V) {
      var q = inside(p[V], p[other[V][0]], p[other[V][1]], o.angleDist || 46);
      s += L(q.x, q.y + 6, at[V], wd[V] && wd[V] !== GREY ? (wd[V] === ORANGE ? DARKO : wd[V] === BLUE ? DARKB : wd[V]) : INK, o.angleSize || 18);
    });
    return s;
  }

  /* ================= figures ================= */

  /* Hook: two sets of sticks, to scale (22 px per cm) */
  var figHook = (function () {
    var u = 22, s = '';
    function set(x, y0, lens, cols) {
      var out = '';
      lens.forEach(function (n, i) { var y = y0 + i * 42; out += stick(x, y, x + n * u, cols[i]) + L(x + n * u + 18, y + 7, String(n), INK, 19); });
      return out;
    }
    s += T(100, 40, 'Bộ 1', 'Set 1', { size: 19, weight: 800, fill: INK }) + T(300, 40, 'Bộ 2', 'Set 2', { size: 19, weight: 800, fill: INK });
    s += set(28, 92, [3, 4, 5], [BLUE, TEAL, ORANGE]) + set(222, 92, [2, 3, 6], [BLUE, TEAL, ORANGE]);
    s += '<line x1="200" y1="66" x2="200" y2="200" stroke="#cbd5e1" stroke-width="2"/>';
    return pic(s, 220);
  })();

  /* Chain 1: why 2, 3, 6 does not fit (50 px per unit, base 6 from B(50) to C(350)) */
  var GB = { x: 50, y: 180 }, GC = { x: 350, y: 180 };
  function gapBase() { return stick(GB.x, GB.y, GC.x, ORANGE, 10) + L(GB.x - 18, GB.y + 7, 'B', INK, 19) + L(GC.x + 18, GC.y + 7, 'C', INK, 19) + L(200, GB.y + 32, '6', DARKO, 19); }
  function raised(degB, degC) {   // stick 2 at B raised degB, stick 3 at C raised degC; returns svg + tips
    var tB = { x: GB.x + 100 * Math.cos(degB / DEG), y: GB.y - 100 * Math.sin(degB / DEG) }, tC = { x: GC.x - 150 * Math.cos(degC / DEG), y: GC.y - 150 * Math.sin(degC / DEG) };
    return { svg: ln(GB, tB, BLUE, 9) + ln(GC, tC, TEAL, 9) + dot(tB, 5, BLUE) + dot(tC, 5, TEAL), tB: tB, tC: tC };
  }
  var picHinge = (function () {
    var r = raised(70, 60);
    var mB = { x: (GB.x + r.tB.x) / 2, y: (GB.y + r.tB.y) / 2 }, mC = { x: (GC.x + r.tC.x) / 2, y: (GC.y + r.tC.y) / 2 };
    return pic(gapBase() + r.svg + L(mB.x - 18, mB.y + 6, '2', DARKB, 19) + L(mC.x + 20, mC.y + 6, '3', TEAL, 19) +
      L(200, 70, '?', RED, 30));
  })();
  var picLower = (function () {
    var g = raised(70, 60), r = raised(22, 20);
    var s = ln(GB, g.tB, '#cbd5e1', 7, '6 6') + ln(GC, g.tC, '#cbd5e1', 7, '6 6');
    s += arc(GB, 100, -66, -28, MUTED, 3, false) + arrowHead({ x: GB.x + 100 * Math.cos(-34 / DEG), y: GB.y + 100 * Math.sin(-34 / DEG) }, { x: GB.x + 100 * Math.cos(-28 / DEG), y: GB.y + 100 * Math.sin(-28 / DEG) }, MUTED);
    s += arc(GC, 150, 208, 240, MUTED, 3, false) + arrowHead({ x: GC.x + 150 * Math.cos(214 / DEG), y: GC.y + 150 * Math.sin(214 / DEG) }, { x: GC.x + 150 * Math.cos(208 / DEG), y: GC.y + 150 * Math.sin(208 / DEG) }, MUTED);
    var mB = { x: (GB.x + r.tB.x) / 2, y: (GB.y + r.tB.y) / 2 }, mC = { x: (GC.x + r.tC.x) / 2, y: (GC.y + r.tC.y) / 2 };
    return pic(gapBase() + s + r.svg + L(r.tB.x + 18, r.tB.y + 6, '2', DARKB, 19) + L(r.tC.x - 18, r.tC.y + 8, '3', TEAL, 19));
  })();
  var picGap = (function () {
    var y = 162, s = gapBase();
    s += stick(GB.x, y, GB.x + 100, BLUE, 9) + stick(GC.x - 150, y, GC.x, TEAL, 9);
    s += L(GB.x + 50, y - 16, '2', DARKB, 19) + L(GC.x - 75, y - 16, '3', TEAL, 19);
    s += '<rect x="150" y="' + (y - 12) + '" width="50" height="24" fill="' + RED + '" fill-opacity="0.18"/>';
    s += '<path d="M150,124 l0,14 M150,131 L200,131 M200,124 l0,14" stroke="' + RED + '" stroke-width="3" fill="none"/>';
    s += T(175, 94, 'hở 1', 'gap 1', { size: 19, weight: 800, fill: RED });
    s += L(200, 52, '2 + 3 = 5 < 6', INK, 22);
    return pic(s);
  })();
  var picMeet = (function () {
    var u = 42, B = { x: 74, y: 186 }, p = triPts(6, 5, 4, { x: B.x, y: B.y, u: u });   // a = BC = 6, b = CA = 5, c = AB = 4
    var s = stick(p.B.x, p.B.y, p.C.x, ORANGE, 10) + ln(p.B, p.A, BLUE, 9) + ln(p.C, p.A, TEAL, 9) + dot(p.A, 6, GREEN);
    s += L(p.A.x, p.A.y - 14, 'A', INK, 19) + L(p.B.x - 16, p.B.y + 7, 'B', INK, 19) + L(p.C.x + 16, p.C.y + 7, 'C', INK, 19);
    s += L((p.A.x + p.B.x) / 2 - 16, (p.A.y + p.B.y) / 2 + 4, '4', DARKB, 19) + L((p.A.x + p.C.x) / 2 + 14, (p.A.y + p.C.y) / 2 - 10, '5', TEAL, 19) + L((p.B.x + p.C.x) / 2, p.B.y + 30, '6', DARKO, 19);
    s += L(310, 60, '4 + 5 = 9 > 6', GREEN, 20) + tick(372, 88);
    return pic(s, 220);
  })();

  /* Compass: 3, 4, 5 (arcs meet) next to 2, 3, 6 (arcs miss) */
  var figCompass = (function () {
    var s = '', u1 = 32, B1 = { x: 30, y: 196 }, p = triPts(5, 4, 3, { x: B1.x, y: B1.y, u: u1 });
    var C1 = p.C, A1 = p.A;
    var dB = scr(p.B, A1), dC = scr(C1, A1);
    s += arc(p.B, 3 * u1, dB - 32, dB + 32) + arc(C1, 4 * u1, dC - 32, dC + 32);
    s += ln(p.B, A1, GREEN, 5) + ln(C1, A1, GREEN, 5) + stick(p.B.x, p.B.y, C1.x, ORANGE, 8) + dot(A1, 6, GREEN);
    s += L(A1.x - 4, A1.y - 14, 'A', INK, 18) + L(p.B.x - 2, p.B.y + 26, 'B', INK, 18) + L(C1.x + 2, C1.y + 26, 'C', INK, 18);
    s += L((p.B.x + A1.x) / 2 - 16, (p.B.y + A1.y) / 2 + 4, '3', GREEN, 18) + L((C1.x + A1.x) / 2 + 14, (C1.y + A1.y) / 2 + 2, '4', GREEN, 18) + L((p.B.x + C1.x) / 2, C1.y + 26, '5', DARKO, 18);
    s += L(100, 34, '3, 4, 5', INK, 20) + tick(160, 30);
    // right panel: 2, 3, 6
    var u2 = 26, P = { x: 222, y: 196 }, Q = { x: 222 + 6 * u2, y: 196 };
    s += arc(P, 2 * u2, -90, 0) + arc(Q, 3 * u2, 180, 270);
    s += stick(P.x, P.y, Q.x, ORANGE, 8) + stick(P.x, P.y - 12, P.x + 2 * u2, BLUE, 6) + stick(Q.x - 3 * u2, Q.y - 12, Q.x, TEAL, 6);
    s += L(P.x - 2, P.y + 26, 'B', INK, 18) + L(Q.x + 2, Q.y + 26, 'C', INK, 18) + L((P.x + Q.x) / 2, P.y + 26, '6', DARKO, 18);
    s += '<rect x="' + (P.x + 2 * u2) + '" y="' + (P.y - 22) + '" width="' + u2 + '" height="20" fill="' + RED + '" fill-opacity="0.2"/>';
    s += L(300, 34, '2, 3, 6', INK, 20) + cross(362, 28);
    s += '<line x1="208" y1="56" x2="208" y2="226" stroke="#cbd5e1" stroke-width="2"/>';
    return pic(s, 236);
  })();

  /* Flat: 2, 3, 5 (48 px per unit). The two short sticks lie on the long one and meet ON it. */
  var figFlat = (function () {
    var u = 48, P = { x: 80, y: 186 }, Q = { x: 80 + 5 * u, y: 186 }, M = { x: 80 + 2 * u, y: 186 }, y = 170, s = '';
    s += arc(P, 2 * u, -90, 0) + arc(Q, 3 * u, 180, 270);
    s += stick(P.x, P.y, Q.x, ORANGE, 10) + stick(P.x, y, M.x, BLUE, 8) + stick(M.x, y, Q.x, TEAL, 8);
    s += '<circle cx="' + M.x + '" cy="' + y + '" r="8" fill="#fff" stroke="' + RED + '" stroke-width="4"/>';
    s += L(M.x, y - 34, 'A', INK, 19) + L(P.x - 18, P.y + 7, 'B', INK, 19) + L(Q.x + 18, Q.y + 7, 'C', INK, 19);
    s += L((P.x + M.x) / 2, y - 14, '2', DARKB, 19) + L((M.x + Q.x) / 2 + 40, y - 14, '3', TEAL, 19) + L(260, P.y + 30, '5', DARKO, 19);
    s += L(22, 40, '2 + 3 = 5', INK, 22, 'start');
    return pic(s, 230);
  })();

  /* Triangle 4, 5, 6 (a = BC = 6, b = CA = 5, c = AB = 4); angles about 83°, 56°, 41° */
  var A456 = angles(6, 5, 4);   // { A: 82.8, B: 55.8, C: 41.4 }
  function r0(x) { return Math.round(x) + '°'; }
  var picDetour = (function () {
    var p = triPts(6, 5, 4, { x: 70, y: 186, u: 40 }), s = '';
    s += ln(p.B, p.A, ORANGE, 5, '9 7') + ln(p.A, p.C, ORANGE, 5, '9 7') + ln(p.B, p.C, GREEN, 7);
    s += arrowHead(p.B, { x: (p.B.x + p.C.x) / 2 + 6, y: p.B.y }, GREEN) + arrowHead(p.B, { x: p.B.x + (p.A.x - p.B.x) * 0.55, y: p.B.y + (p.A.y - p.B.y) * 0.55 }, ORANGE) + arrowHead(p.A, { x: p.A.x + (p.C.x - p.A.x) * 0.55, y: p.A.y + (p.C.y - p.A.y) * 0.55 }, ORANGE);
    s += dot(p.A) + dot(p.B) + dot(p.C) + L(p.A.x, p.A.y - 14, 'A', INK, 19) + L(p.B.x - 16, p.B.y + 7, 'B', INK, 19) + L(p.C.x + 16, p.C.y + 7, 'C', INK, 19);
    s += L(310, 54, 'BC < BA + AC', INK, 20);
    return pic(s);
  })();
  var picThree = (function () {
    var p = triPts(6, 5, 4, { x: 30, y: 172, u: 30 }), s = '';
    s += triangle(p, { lens: { a: 'BC', b: 'CA', c: 'AB' }, lenSize: 18, lenOff: 26 });
    s += L(296, 72, 'AB < AC + BC', INK, 19) + L(296, 118, 'AC < AB + BC', INK, 19) + L(296, 164, 'BC < AB + AC', INK, 19);
    return pic(s);
  })();
  /* number line for the third side when the other two are 3 and 5: 2 < a < 8 */
  function numberLine(x0, x1, y, lo, hi, max, o) {
    o = o || {};
    var u = (x1 - x0) / max, s = ln({ x: x0, y: y }, { x: x1, y: y }, MUTED, 3);
    for (var i = 0; i <= max; i++) s += ln({ x: x0 + i * u, y: y - 6 }, { x: x0 + i * u, y: y + 6 }, MUTED, 2);
    s += ln({ x: x0 + lo * u, y: y }, { x: x0 + hi * u, y: y }, GREEN, 9);
    s += '<circle cx="' + f(x0 + lo * u) + '" cy="' + y + '" r="8" fill="#fff" stroke="' + GREEN + '" stroke-width="4"/><circle cx="' + f(x0 + hi * u) + '" cy="' + y + '" r="8" fill="#fff" stroke="' + GREEN + '" stroke-width="4"/>';
    [0, lo, hi, max].forEach(function (v) { s += L(x0 + v * u, y + 30, String(v), v === lo || v === hi ? GREEN : MUTED, o.size || 18); });
    return s;
  }
  var picDiff = (function () {
    var s = '';
    s += stick(40, 46, 40 + 3 * 22, BLUE, 9) + L(40 + 3 * 22 + 16, 53, '3', DARKB, 19);
    s += stick(40, 84, 40 + 5 * 22, TEAL, 9) + L(40 + 5 * 22 + 16, 91, '5', TEAL, 19);
    s += L(300, 60, '5 − 3 < a < 5 + 3', INK, 20) + L(300, 96, '2 < a < 8', GREEN, 22);
    s += numberLine(30, 370, 150, 2, 8, 10);
    return pic(s);
  })();
  var picQuick = (function () {
    var u = 22, s = '';
    [[6, BLUE], [7, TEAL], [9, ORANGE]].forEach(function (x, i) { var y = 50 + i * 40; s += stick(30, y, 30 + x[0] * u, x[1], 10) + L(30 + x[0] * u + 18, y + 7, String(x[0]), x[1] === ORANGE ? DARKO : x[1] === BLUE ? DARKB : TEAL, 19); });
    s += L(120, 192, '9 < 6 + 7 = 13', GREEN, 22) + tick(240, 184);
    s += L(322, 88, '6 < 7 + 9', MUTED, 18) + L(322, 124, '7 < 6 + 9', MUTED, 18);
    s += T(322, 158, 'tự đúng', 'automatic', { size: 18, weight: 800, fill: MUTED });
    return pic(s);
  })();

  /* Chain 3: angle and opposite side */
  var picOpp = (function () {
    var p = triPts(6, 5, 4, { x: 28, y: 186, u: 34 }), s = '';
    s += triangle(p, { sideColor: { a: BLUE, b: ORANGE, c: GREEN }, wedge: { A: BLUE, B: ORANGE, C: GREEN }, r: 30, w: 6 });
    s += L(318, 70, 'A ↔ BC', DARKB, 21) + L(318, 116, 'B ↔ CA', DARKO, 21) + L(318, 162, 'C ↔ AB', GREEN, 21);
    return pic(s);
  })();
  /* hinge: AB = AC = 4, BC = 4 gives 60°, BC = 6 gives about 97° */
  var picHinge2 = (function () {
    var u = 38, A = { x: 178, y: 186 }, B = { x: 178 + 4 * u, y: 186 }, s = '';
    var a1 = angles(4, 4, 4).A, a2 = angles(6, 4, 4).A;   // 60, 97.18
    var C1 = { x: A.x + 4 * u * Math.cos(a1 / DEG), y: A.y - 4 * u * Math.sin(a1 / DEG) }, C2 = { x: A.x + 4 * u * Math.cos(a2 / DEG), y: A.y - 4 * u * Math.sin(a2 / DEG) };
    s += wedge(A, C2, B, 52, ORANGE, 0.2) + wedge(A, C1, B, 34, BLUE, 0.35);
    s += ln(B, C2, ORANGE, 5, '9 6') + ln(B, C1, BLUE, 5, '9 6');
    s += ln(A, B, INK, 6) + ln(A, C1, '#475569', 6) + ln(A, C2, '#475569', 6);
    s += '<circle cx="' + A.x + '" cy="' + A.y + '" r="8" fill="#e2e8f0" stroke="#334155" stroke-width="3"/>';
    s += L(A.x, A.y + 28, 'A', INK, 19) + L(B.x + 16, B.y + 7, 'B', INK, 19) + L(C1.x + 4, C1.y - 12, 'C', DARKB, 19) + L(C2.x - 6, C2.y - 12, "C'", DARKO, 19);
    var m1 = { x: (B.x + C1.x) / 2, y: (B.y + C1.y) / 2 }, m2 = { x: (B.x + C2.x) / 2, y: (B.y + C2.y) / 2 };
    var n2 = unit(B, C2), p6 = { x: C2.x + (B.x - C2.x) * 0.3 - n2.y * 16, y: C2.y + (B.y - C2.y) * 0.3 + n2.x * 16 };
    s += L(m1.x + 18, m1.y + 2, '4', DARKB, 19) + L(p6.x, p6.y + 6, '6', DARKO, 19);
    var q1 = inside(A, C1, B, 58), q2 = { x: A.x + 70 * Math.cos(82 / DEG), y: A.y - 70 * Math.sin(82 / DEG) };
    s += L(q1.x + 14, q1.y + 6, r0(a1), DARKB, 18) + L(q2.x, q2.y + 6, r0(a2), DARKO, 18);
    return pic(s);
  })();
  var picBig = (function () {
    var p = triPts(6, 5, 4, { x: 70, y: 186, u: 40 }), s = '';
    s += triangle(p, { sideColor: { a: ORANGE, c: BLUE }, wedge: { A: ORANGE, B: GREY, C: BLUE }, r: 34, w: 7,
      angleText: { A: r0(A456.A), B: r0(A456.B), C: r0(A456.C) }, angleDist: 52, lens: { a: '6', b: '5', c: '4' } });
    return pic(s);
  })();
  /* converse: angles B = 75°, C = 40°, A = 65° (sides by the law of sines, BC = 5.2 units) */
  var picConverse = (function () {
    var sd = sidesFromAngles(65, 75, 40, 5.2), p = triPts(sd.a, sd.b, sd.c, { x: 64, y: 188, u: 40 }), s = '';
    s += triangle(p, { sideColor: { b: ORANGE, c: BLUE }, wedge: { A: GREY, B: ORANGE, C: BLUE }, r: 32, w: 7,
      angleText: { A: '65°', B: '75°', C: '40°' }, angleDist: 50 });
    s += L(338, 70, 'AC', DARKO, 22);
    s += T(338, 98, 'dài nhất', 'longest', { size: 18, weight: 800, fill: DARKO });
    return pic(s);
  })();

  /* right triangle 3, 4, 5: the hypotenuse is opposite the right angle */
  var picRight = (function () {
    var p = triPts(5, 4, 3, { x: 75, y: 176, u: 50 }), s = '';
    s += triangle(p, { sideColor: { a: ORANGE }, lens: { b: '4', c: '3' }, w: 7 });
    s += rightMark(p.A, p.B, p.C, 16, DARKO);
    s += T(200, 206, 'cạnh huyền = 5', 'hypotenuse = 5', { size: 18, weight: 800, fill: DARKO });
    return pic(s, 236);
  })();

  /* perpendicular and oblique segments from A to line d */
  function perpScene(withText) {
    var A = { x: 120, y: 46 }, H = { x: 120, y: 176 }, M = { x: 230, y: 176 }, N = { x: 330, y: 176 }, s = '';
    s += ln({ x: 24, y: 176 }, { x: 384, y: 176 }, INK, 3);
    s += ln(A, N, '#f59e0b', 5, '9 6') + ln(A, M, ORANGE, 5) + ln(A, H, GREEN, 7);
    s += rightMark(H, A, M, 15, GREEN);
    s += dot(A) + dot(H) + dot(M) + dot(N);
    s += L(A.x - 18, A.y + 6, 'A', INK, 19) + L(H.x, H.y + 28, 'H', INK, 19) + L(M.x, M.y + 28, 'M', INK, 19) + L(N.x, N.y + 28, 'N', INK, 19) + L(378, 166, 'd', INK, 19);
    if (withText) s += L(300, 66, 'AH < AM < AN', INK, 20);
    return pic(s);
  }
  var picPerp = perpScene(true), picPerpQ = perpScene(false);

  /* Bài 32, more questions (skill tri-perp). All drawn to scale at 42 px per cm, AH vertical so AH ⊥ d exactly. */
  var PU = 42;
  /* M and N on the same side of H: HM = 2 cm, HN = 5 cm, AH = 3 cm */
  var picFarther = (function () {
    var H = { x: 74, y: 176 }, A = { x: H.x, y: H.y - 3 * PU }, M = { x: H.x + 2 * PU, y: H.y }, N = { x: H.x + 5 * PU, y: H.y }, s = '';
    s += ln({ x: 24, y: H.y }, { x: 384, y: H.y }, INK, 3) + ln(A, N, '#f59e0b', 5) + ln(A, M, ORANGE, 5) + ln(A, H, GREEN, 7);
    s += rightMark(H, A, M, 15, GREEN) + dot(A) + dot(H) + dot(M) + dot(N);
    s += L(A.x - 18, A.y + 6, 'A', INK, 19) + L(H.x, H.y + 28, 'H', INK, 19) + L(M.x, M.y + 28, 'M', INK, 19) + L(N.x, N.y + 28, 'N', INK, 19) + L(378, 166, 'd', INK, 19);
    s += L(300, 62, 'HM = 2 cm', DARKO, 20) + L(300, 94, 'HN = 5 cm', '#b45309', 20);
    return pic(s);
  })();
  /* AH = 3 cm, AM = 5 cm (so HM = 4 cm, not written) */
  var picShortest = (function () {
    var H = { x: 96, y: 176 }, A = { x: H.x, y: H.y - 3 * PU }, M = { x: H.x + 4 * PU, y: H.y }, s = '';
    s += ln({ x: 24, y: H.y }, { x: 384, y: H.y }, INK, 3) + ln(A, M, ORANGE, 5) + ln(A, H, GREEN, 7);
    s += rightMark(H, A, M, 15, GREEN) + dot(A) + dot(H) + dot(M);
    s += L(A.x - 18, A.y + 6, 'A', INK, 19) + L(H.x, H.y + 28, 'H', INK, 19) + L(M.x, M.y + 28, 'M', INK, 19) + L(378, 166, 'd', INK, 19);
    s += L(H.x - 36, (A.y + H.y) / 2 + 7, '3 cm', GREEN, 19) + L((A.x + M.x) / 2 + 26, (A.y + M.y) / 2 - 8, '5 cm', DARKO, 19);
    return pic(s);
  })();
  /* a house A, a straight power line d with three poles; AH ⊥ d */
  var picWire = (function () {
    var y = 180, H = { x: 96, y: y }, A = { x: 96, y: 62 }, M = { x: 210, y: y }, N = { x: 330, y: y }, s = '';
    s += ln({ x: 24, y: y }, { x: 384, y: y }, '#475569', 4);
    [H, M, N].forEach(function (p) { s += '<rect x="' + (p.x - 4) + '" y="' + (y - 26) + '" width="8" height="26" fill="#78716c"/>'; });
    s += ln(A, N, '#f59e0b', 4, '8 6') + ln(A, M, ORANGE, 4, '8 6') + ln(A, H, GREEN, 5, '8 6');
    s += rightMark(H, A, M, 15, GREEN) + house({ x: A.x, y: A.y - 10 }, '#fde68a');
    s += L(A.x - 30, A.y + 4, 'A', INK, 19) + L(H.x, y + 28, 'H', INK, 19) + L(M.x, y + 28, 'M', INK, 19) + L(N.x, y + 28, 'N', INK, 19) + L(378, y - 12, 'd', INK, 19);
    return pic(s, 220);
  })();
  /* roof frame: AB = AC, BC horizontal, H the foot of the perpendicular from A (the midpoint), M between H and C */
  var picRoof = (function () {
    var B = { x: 60, y: 180 }, C = { x: 340, y: 180 }, A = { x: 200, y: 62 }, H = { x: 200, y: 180 }, M = { x: 280, y: 180 }, s = '';
    function mark(p, q) { var m = { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 }, u = unit(p, q); return ln({ x: m.x - 8 * u.y, y: m.y + 8 * u.x }, { x: m.x + 8 * u.y, y: m.y - 8 * u.x }, PURPLE, 3); }
    s += ln(A, B, INK, 5) + ln(A, C, INK, 5) + ln(B, C, WOOD, 8) + mark(A, B) + mark(A, C);
    s += ln(A, M, ORANGE, 4, '8 6') + ln(A, H, GREEN, 5);
    s += rightMark(H, A, C, 14, GREEN) + dot(H, 5, GREEN) + dot(M, 5, ORANGE);
    s += L(A.x, A.y - 14, 'A', INK, 19) + L(B.x - 16, B.y + 7, 'B', INK, 19) + L(C.x + 16, C.y + 7, 'C', INK, 19) + L(H.x, H.y + 28, 'H', INK, 19) + L(M.x, M.y + 28, 'M', INK, 19);
    return pic(s, 220);
  })();

  /* obtuse triangle: A = 115°, B = 40°, C = 25° (no side lengths shown) */
  var picObtuse = (function () {
    var sd = sidesFromAngles(115, 40, 25, 7), p = triPts(sd.a, sd.b, sd.c, { x: 60, y: 176, u: 40 }), s = '';
    s += triangle(p, { wedge: { A: ORANGE }, angleText: { A: '115°' }, angleDist: 40, r: 26 });
    return pic(s);
  })();

  /* practice: AB = 5, BC = 7, CA = 9 (a = 7, b = 9, c = 5), longest side CA as the base */
  var picOrder = (function () {
    var p = triPts(7, 9, 5, { x: 65, y: 182, u: 30, base: 'b' }), s = '';
    s += triangle(p, { lens: { a: '7 cm', b: '9 cm', c: '5 cm' }, lenOff: 30, wedge: { A: GREY, B: GREY, C: GREY }, r: 26 });
    return pic(s);
  })();

  /* apply: An's home, Binh's home, school drawn to scale (500 m, 400 m, 700 m; 0.43 px per m) */
  function house(p, color) {
    return '<path d="M' + (p.x - 16) + ',' + (p.y + 12) + ' l0,-18 l16,-14 l16,14 l0,18 z" fill="' + color + '" stroke="#334155" stroke-width="2.5" stroke-linejoin="round"/>';
  }
  var figRoute = (function () {
    var k = 300 / 700, An = { x: 50, y: 192 }, Sch = { x: 350, y: 192 }, bx = (500 * 500 + 700 * 700 - 400 * 400) / (2 * 700), by = Math.sqrt(500 * 500 - bx * bx);
    var Bi = { x: An.x + bx * k, y: An.y - by * k }, s = '';
    s += ln(An, Bi, BLUE, 5) + ln(Bi, Sch, TEAL, 5) + ln(An, Sch, ORANGE, 5, '10 7');
    s += house(An, '#fde68a') + house(Bi, '#bfdbfe');
    s += '<rect x="' + (Sch.x - 20) + '" y="' + (Sch.y - 14) + '" width="40" height="26" fill="#fecaca" stroke="#334155" stroke-width="2.5"/>' + ln({ x: Sch.x, y: Sch.y - 14 }, { x: Sch.x, y: Sch.y - 40 }, '#334155', 2.5) + '<path d="M' + Sch.x + ',' + (Sch.y - 40) + ' l16,6 l-16,6 z" fill="' + RED + '"/>';
    s += T(An.x + 6, An.y + 36, 'nhà An', "An's home", { size: 18, weight: 800, fill: INK });
    s += T(Bi.x, Bi.y - 54, 'nhà Bình', "Binh's home", { size: 18, weight: 800, fill: INK });
    s += T(Sch.x - 6, Sch.y + 36, 'trường', 'school', { size: 18, weight: 800, fill: INK });
    s += L((An.x + Bi.x) / 2 - 30, (An.y + Bi.y) / 2, '500 m', DARKB, 18) + L((Bi.x + Sch.x) / 2 + 34, (Bi.y + Sch.y) / 2, '400 m', TEAL, 18) + L(200, An.y + 4, '?', DARKO, 26);
    return pic(s, 252);
  })();

  /* summary map, 400 wide: the idea in the middle (three sides), six cells hanging from a spine */
  var figMap = (function () {
    var H = 694, s = '<svg viewBox="0 0 400 ' + H + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + H + '" rx="18" fill="#f8fafc"/>';
    var W = 182, CH = 180, XL = 8, XR = 210, rows = [118, 310, 502];
    function cell(x, y, color) { return '<rect x="' + x + '" y="' + y + '" width="' + W + '" height="' + CH + '" rx="16" fill="#fff" stroke="' + color + '" stroke-width="3"/>'; }
    function title(cx, y, vi, en, color) { return T(cx, y + 30, vi, en, { size: 18, weight: 800, fill: color }); }
    // spine and centre
    s += ln({ x: 200, y: 100 }, { x: 200, y: rows[2] + CH / 2 }, GREY, 3);
    rows.forEach(function (y) { s += ln({ x: XL + W, y: y + CH / 2 }, { x: XR, y: y + CH / 2 }, GREY, 3) + dot({ x: 200, y: y + CH / 2 }, 5, GREY); });
    s += '<rect x="60" y="10" width="280" height="92" rx="20" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="3"/>';
    s += T(200, 40, 'Ba cạnh a, b, c', 'Three sides a, b, c', { size: 21, weight: 800, fill: '#4c1d95' });
    s += L(200, 90, 'a = BC, b = CA, c = AB', '#4c1d95', 18);
    var y0, cx, x0, u;
    // row 1 left: it fits (3, 4, 5)
    y0 = rows[0]; cx = XL + W / 2; s += cell(XL, y0, GREEN) + title(cx, y0, 'Ghép được', 'It fits', GREEN);
    s += triangle(triPts(5, 4, 3, { x: cx - 60, y: y0 + 130, u: 24 }), { sideColor: { a: GREEN, b: GREEN, c: GREEN }, names: false, w: 5 });
    s += L(cx, y0 + 164, '5 < 3 + 4', GREEN, 19);
    // row 1 right: a gap (2, 3, 6)
    y0 = rows[0]; cx = XR + W / 2; x0 = cx - 72; u = 24; s += cell(XR, y0, RED) + title(cx, y0, 'Hở nhau', 'A gap', RED);
    s += stick(x0, y0 + 128, x0 + 6 * u, ORANGE, 8) + stick(x0, y0 + 114, x0 + 2 * u, BLUE, 6) + stick(x0 + 3 * u, y0 + 114, x0 + 6 * u, TEAL, 6);
    s += '<rect x="' + (x0 + 2 * u) + '" y="' + (y0 + 104) + '" width="' + u + '" height="20" fill="' + RED + '" fill-opacity="0.25"/>';
    s += L(cx, y0 + 164, '6 > 2 + 3', RED, 19);
    // row 2 left: in a line (2, 3, 5)
    y0 = rows[1]; cx = XL + W / 2; x0 = cx - 70; u = 28; s += cell(XL, y0, TEAL) + title(cx, y0, 'Thẳng hàng', 'In a line', TEAL);
    s += stick(x0, y0 + 128, x0 + 5 * u, ORANGE, 8) + stick(x0, y0 + 114, x0 + 2 * u, BLUE, 6) + stick(x0 + 2 * u, y0 + 114, x0 + 5 * u, TEAL, 6);
    s += '<circle cx="' + (x0 + 2 * u) + '" cy="' + (y0 + 114) + '" r="6" fill="#fff" stroke="' + RED + '" stroke-width="3"/>';
    s += L(cx, y0 + 164, '5 = 2 + 3', TEAL, 19);
    // row 2 right: the inequality
    y0 = rows[1]; cx = XR + W / 2; s += cell(XR, y0, GREEN) + title(cx, y0, 'Bất đẳng thức', 'Inequality', GREEN);
    s += L(cx, y0 + 82, 'a < b + c', INK, 19) + L(cx, y0 + 110, '|b − c| < a', INK, 19);
    s += ln({ x: XR + 16, y: y0 + 144 }, { x: XR + W - 16, y: y0 + 144 }, MUTED, 3) + ln({ x: XR + 50, y: y0 + 144 }, { x: XR + W - 50, y: y0 + 144 }, GREEN, 8);
    s += '<circle cx="' + (XR + 50) + '" cy="' + (y0 + 144) + '" r="7" fill="#fff" stroke="' + GREEN + '" stroke-width="3.5"/><circle cx="' + (XR + W - 50) + '" cy="' + (y0 + 144) + '" r="7" fill="#fff" stroke="' + GREEN + '" stroke-width="3.5"/>';
    s += L(XR + 50, y0 + 170, '|b − c|', GREEN, 18) + L(XR + W - 50, y0 + 170, 'b + c', GREEN, 18);
    // row 3 left: longest side, largest angle
    y0 = rows[2]; cx = XL + W / 2; s += cell(XL, y0, ORANGE) + title(cx, y0, 'Cạnh & góc lớn', 'Long side, big angle', DARKO);
    var q = triPts(6, 5, 4, { x: cx - 66, y: y0 + 160, u: 22 });
    s += triangle(q, { sideColor: { a: ORANGE }, wedge: { A: ORANGE }, r: 20, w: 6, names: false, angleText: { A: r0(A456.A) }, angleDist: 36, angleSize: 18 });
    // row 3 right: the perpendicular is shortest
    y0 = rows[2]; cx = XR + W / 2; s += cell(XR, y0, PURPLE) + title(cx, y0, 'AH ngắn nhất', 'AH is shortest', PURPLE);
    var A = { x: XR + 46, y: y0 + 76 }, Hh = { x: XR + 46, y: y0 + 150 }, M = { x: XR + 146, y: y0 + 150 };
    s += ln({ x: XR + 14, y: Hh.y }, { x: XR + W - 14, y: Hh.y }, INK, 3) + ln(A, M, ORANGE, 4) + ln(A, Hh, GREEN, 6) + rightMark(Hh, A, M, 11, GREEN);
    s += L(A.x - 16, A.y + 6, 'A', INK, 18) + L(Hh.x, Hh.y + 22, 'H', INK, 18) + L(M.x, M.y + 22, 'M', INK, 18) + L(XR + 128, y0 + 100, 'AH < AM', INK, 18);
    return s + '</svg>';
  })();

  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  KL.registerLesson({
    id: 'm7-triangle-sides',
    version: 5,
    minutes: 38,
    summary: { vi: 'Vì sao có bộ ba que không ghép được thành tam giác, và vì sao cạnh dài nhất luôn nằm đối diện góc lớn nhất?', en: 'Why do some sets of three sticks refuse to make a triangle, and why is the longest side always opposite the largest angle?' },

    terms: [
      { vi: 'tam giác ABC (ΔABC)', en: 'triangle ABC', note: { vi: 'ba đỉnh A, B, C không thẳng hàng', en: 'three corners A, B, C that are not on one line' } },
      { vi: 'góc đối diện, cạnh đối diện', en: 'opposite angle, opposite side', note: { vi: '∠A đối diện cạnh BC', en: '∠A is opposite side BC' } },
      { vi: 'bất đẳng thức tam giác', en: 'triangle inequality', note: { vi: 'mỗi cạnh nhỏ hơn tổng hai cạnh kia', en: 'each side is less than the sum of the other two' } },
      { vi: 'thẳng hàng', en: 'collinear (on one line)' },
      { vi: 'cạnh huyền', en: 'hypotenuse', note: { vi: 'cạnh đối diện góc vuông', en: 'the side opposite the right angle' } },
      { vi: 'tam giác tù', en: 'obtuse triangle', note: { vi: 'có một góc lớn hơn 90°', en: 'has one angle greater than 90°' } },
      { vi: 'đường vuông góc', en: 'perpendicular segment', note: { vi: 'đoạn AH với AH ⊥ d', en: 'the segment AH with AH ⊥ d' } },
      { vi: 'đường xiên', en: 'oblique segment', note: { vi: 'đoạn AM, M trên d và M khác H', en: 'a segment AM with M on d, M not H' } },
      { vi: 'chân đường vuông góc', en: 'foot of the perpendicular', note: { vi: 'điểm H', en: 'the point H' } },
      { vi: 'khoảng cách từ một điểm đến một đường thẳng', en: 'distance from a point to a line', note: { vi: 'độ dài đường vuông góc AH', en: 'the length of the perpendicular AH' } },
      { vi: 'compa', en: 'pair of compasses' }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học Toán Cùng Thầy Kenka - Tiến Sĩ Trần Hoan', verified: '2026-12-16',
        title: { vi: 'Thầy giáo kiểm tra ba đoạn có ghép thành tam giác không', en: 'A teacher checks whether three lengths make a triangle' },
        url: 'https://www.youtube.com/watch?v=ne7yr8fHaqo' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Bất đẳng thức tam giác', en: 'The triangle inequality' },
        url: 'https://www.youtube.com/watch?v=PFwAJqThEaA' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Cạnh lớn hơn đối diện góc lớn hơn', en: 'The longer side faces the larger angle' },
        url: 'https://www.youtube.com/watch?v=viRfL8eDQ1c' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Bất đẳng thức tam giác (tiếng Anh)', en: 'The triangle inequality theorem' },
        url: search('triangle inequality theorem') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Cạnh lớn nhất đối diện góc lớn nhất (tiếng Anh)', en: 'Largest side opposite the largest angle' },
        url: search('triangle largest side opposite largest angle') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: { vi: 'Con có hai bộ que tính. Bộ 1 gồm ba que dài 3 cm, 4 cm, 5 cm. Bộ 2 gồm ba que dài 2 cm, 3 cm, 6 cm. Bạn Minh nói: "Que nào cũng thẳng, nên ba que bất kì đều ghép được thành một tam giác."', en: 'You have two sets of sticks. Set 1 has sticks 3 cm, 4 cm and 5 cm long. Set 2 has sticks 2 cm, 3 cm and 6 cm long. Your friend Minh says: "Every stick is straight, so any three sticks will make a triangle."' },
        figure: { svg: figHook, alt: { vi: 'Hai bộ que vẽ đúng tỉ lệ. Bộ 1: que 3, 4, 5. Bộ 2: que 2, 3, 6; que 6 dài gấp ba que 2.', en: 'Two sets of sticks drawn to scale. Set 1: sticks 3, 4, 5. Set 2: sticks 2, 3, 6; the 6 is three times as long as the 2.' } },
        prompt: { vi: 'Bộ nào ghép được thành một tam giác, với đầu các que chạm nhau từng đôi?', en: 'Which set can be joined end to end into a triangle?' },
        options: [
          { text: { vi: 'Cả hai bộ đều ghép được.', en: 'Both sets.' } },
          { text: { vi: 'Chỉ bộ 3, 4, 5 ghép được.', en: 'Only the 3, 4, 5 set.' } },
          { text: { vi: 'Chỉ bộ 2, 3, 6, vì có que dài.', en: 'Only the 2, 3, 6 set, because it has a long stick.' } },
          { text: { vi: 'Không bộ nào ghép được.', en: 'Neither set.' } }
        ],
        answer: 1,
        reveal: { vi: 'Chỉ bộ 3, 4, 5 ghép được. Ở bộ 2, 3, 6, hai que ngắn nối lại mới dài 5 cm, ngắn hơn que 6 cm. Dù hạ sát xuống que 6, chúng vẫn hở nhau 1 cm. Vậy **không phải ba độ dài nào cũng là độ dài ba cạnh của một tam giác**.', en: 'Only the 3, 4, 5 set works. In the 2, 3, 6 set the two short sticks together are only 5 cm, shorter than the 6 cm stick. Even lying flat on it they stay 1 cm apart. So **not every three lengths can be the sides of a triangle**.' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Con chỉnh độ dài ba que a, b, c (từ 1 đến 12) bằng nút + và −, hoặc bấm một bộ que có sẵn. Nếu ghép được, máy vẽ tam giác **đúng tỉ lệ** theo ba cạnh. Cạnh dài nhất và góc đối diện tô cam, cạnh ngắn nhất và góc đối diện tô xanh. Nếu không ghép được, con sẽ thấy hai que hở nhau hoặc nằm thẳng hàng.', en: 'Set the lengths of sticks a, b, c (1 to 12) with + and −, or press a ready-made set. If they fit, the triangle is drawn **to scale** from its three sides. The longest side and the angle opposite it are orange; the shortest side and its opposite angle are blue. If they do not fit, you will see a gap or three sticks lying in a line.' },
        widget: 'm7-triangle-sides/sticks',
        tasks: [
          { id: 'gap', auto: true, text: { vi: 'Bấm bộ 6, 3, 2. Hai que ngắn có chạm nhau không? Chúng hở bao nhiêu?', en: 'Press the set 6, 3, 2. Do the two short sticks touch? How big is the gap?' } },
          { id: 'flat', auto: true, text: { vi: 'Tìm một bộ có hai que ngắn cộng lại bằng đúng que dài (ví dụ 5, 3, 2). Ba que nằm thế nào?', en: 'Find a set where the two short sticks add up to exactly the long one (for example 5, 3, 2). How do the sticks lie?' } },
          { id: 'largest', auto: true, text: { vi: 'Ghép vài tam giác sao cho que dài nhất lúc là a, lúc là b hoặc c. Cạnh cam luôn đối diện góc nào?', en: 'Make a few triangles where the longest stick is sometimes a, sometimes b or c. Which angle is the orange side always opposite?' } },
          { id: 'range', auto: true, text: { vi: 'Giữ nguyên b và c, bấm dải số của que a. Tìm số nhỏ nhất và số lớn nhất còn ghép được, rồi thử cả hai.', en: 'Keep b and c, and press the numbers on the strip for stick a. Find the smallest and the largest values that still fit, and try both.' } }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: { vi: 'Con vừa thấy có bộ que ghép được, có bộ không. Điều quyết định là hai que ngắn có **với tới nhau** được hay không.', en: 'You have seen that some sets fit and some do not. What decides it is whether the two short sticks can **reach each other**.' } },
          { type: 'chain', title: { vi: 'Vì sao bộ 2, 3, 6 không ghép được?', en: 'Why does the set 2, 3, 6 not fit?' }, items: [
            { svg: picHinge, alt: { vi: 'Que 6 nằm ngang làm đáy BC. Que 2 gắn ở B, que 3 gắn ở C, cả hai dựng lên, hai đầu còn lại cách xa nhau.', en: 'Stick 6 lies flat as base BC. Stick 2 is fixed at B and stick 3 at C, both standing up; their free ends are far apart.' },
              text: { vi: 'Đặt que dài nhất 6 làm đáy. Gắn que 2 ở B, que 3 ở C. Hai đầu tự do phải gặp nhau.', en: 'Lay the longest stick, 6, as the base. Fix stick 2 at B and stick 3 at C. Their free ends must meet.' } },
            { svg: picLower, alt: { vi: 'Hai que hạ thấp xuống theo chiều mũi tên; hai đầu tự do gần nhau hơn nhưng vẫn chưa chạm.', en: 'The two sticks are lowered (arrows show the turn); their free ends get closer but do not touch.' },
              text: { vi: 'Hạ hai que xuống thấp dần, hai đầu tự do lại gần nhau hơn nhưng vẫn chưa chạm.', en: 'Lower the two sticks: their free ends come closer, but they still do not touch.' } },
            { svg: picGap, alt: { vi: 'Hai que 2 và 3 nằm sát trên que 6, giữa hai đầu que còn một khoảng hở dài 1 tô đỏ. Ghi 2 + 3 = 5 < 6.', en: 'Sticks 2 and 3 lie flat on stick 6 with a red gap of 1 between their ends. It reads 2 + 3 = 5 < 6.' },
              text: { vi: 'Nằm sát đáy là lúc hai que với xa nhất. Nhưng 2 + 3 = 5 < 6, vẫn hở 1.', en: 'Lying flat is as far as they can reach. But 2 + 3 = 5 < 6: still a gap of 1.' } },
            { svg: picMeet, alt: { vi: 'Bộ 4, 5, 6: đáy BC = 6, que 4 ở B và que 5 ở C dựng lên gặp nhau ở đỉnh A. Ghi 4 + 5 = 9 > 6.', en: 'Set 4, 5, 6: base BC = 6, stick 4 at B and stick 5 at C rise and meet at corner A. It reads 4 + 5 = 9 > 6.' },
              text: { vi: 'Bộ 4, 5, 6 có 4 + 5 = 9 > 6. Hai que dư sức với tới nhau, gặp ở đỉnh A.', en: 'With 4, 5, 6 we have 4 + 5 = 9 > 6. The two sticks reach each other easily and meet at corner A.' } }
          ] },
          { type: 'figure', svg: figCompass,
            alt: { vi: 'Bên trái: cung tròn tâm B bán kính 3 và cung tròn tâm C bán kính 4 (vẽ bằng compa) cắt nhau ở A, có tam giác 3, 4, 5. Bên phải: cung tâm B bán kính 2 và cung tâm C bán kính 3 không gặp nhau trên đáy 6.', en: 'Left: the arc centred at B with radius 3 and the arc centred at C with radius 4 (drawn with compasses) cross at A, giving triangle 3, 4, 5. Right: the arcs of radius 2 at B and radius 3 at C never meet over the base 6.' },
            caption: { vi: 'Vẽ bằng compa: hai cung cắt nhau thì có đỉnh A. Với 2, 3, 6, hai cung không gặp nhau.', en: 'With compasses: where the two arcs cross is corner A. With 2, 3, 6 the arcs never meet.' } },
          { type: 'figure', svg: figFlat,
            alt: { vi: 'Que 2 và que 3 nằm thẳng trên que 5, chạm nhau đúng tại một điểm A nằm trên que 5. Hai cung compa chạm nhau tại đúng điểm đó. Ghi 2 + 3 = 5.', en: 'Sticks 2 and 3 lie flat on stick 5 and meet at a point A on stick 5. The two compass arcs touch at exactly that point. It reads 2 + 3 = 5.' },
            caption: { vi: 'Khi 2 + 3 = 5, hai que chỉ chạm nhau khi nằm thẳng trên que 5. Ba điểm A, B, C thẳng hàng nên không thành tam giác.', en: 'When 2 + 3 = 5, the sticks only touch when lying flat on the 5. A, B, C are on one line, so there is no triangle.' } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Ba que bất kì đều ghép được tam giác."** Sai. Với 1, 2, 4 thì 1 + 2 < 4, hai que ngắn hở nhau. Với 2, 3, 5 thì 2 + 3 = 5, ba que nằm thẳng hàng.', en: '**"Any three sticks make a triangle."** False. With 1, 2, 4, 1 + 2 < 4, so the short sticks leave a gap. With 2, 3, 5, 2 + 3 = 5, so the sticks lie in a line.' } },
          { type: 'chain', title: { vi: 'Bất đẳng thức tam giác', en: 'The triangle inequality' }, items: [
            { svg: picDetour, alt: { vi: 'Tam giác ABC. Đường đi thẳng từ B đến C tô xanh lá; đường vòng B đến A rồi đến C nét đứt cam. Ghi BC < BA + AC.', en: 'Triangle ABC. The straight path from B to C is green; the detour B to A to C is dashed orange. It reads BC < BA + AC.' },
              text: { vi: 'Đi từ B đến C, đường thẳng BC ngắn hơn đường vòng qua A. Vậy BC < BA + AC.', en: 'Going from B to C, the straight path BC is shorter than the detour through A. So BC < BA + AC.' } },
            { svg: picThree, alt: { vi: 'Tam giác ABC và ba bất đẳng thức: AB < AC + BC, AC < AB + BC, BC < AB + AC.', en: 'Triangle ABC and three inequalities: AB < AC + BC, AC < AB + BC, BC < AB + AC.' },
              text: { vi: 'Cạnh nào cũng thế, nên có ba bất đẳng thức tam giác: mỗi cạnh nhỏ hơn tổng hai cạnh còn lại.', en: 'This works for every side, so there are three triangle inequalities: each side is less than the sum of the other two.' } },
            { svg: picDiff, alt: { vi: 'Hai que 3 và 5. Trục số từ 0 đến 10, đoạn từ 2 đến 8 tô xanh, hai đầu 2 và 8 là chấm rỗng (không lấy). Ghi 5 − 3 < a < 5 + 3.', en: 'Sticks 3 and 5. A number line from 0 to 10 with the part from 2 to 8 in green; the ends 2 and 8 are open dots (not included). It reads 5 − 3 < a < 5 + 3.' },
              text: { vi: 'Mỗi cạnh còn lớn hơn **hiệu** hai cạnh kia. Hai cạnh 3 và 5 thì cạnh thứ ba nằm giữa 2 và 8.', en: 'Each side is also greater than the **difference** of the other two. With sides 3 and 5, the third side is between 2 and 8.' } },
            { svg: picQuick, alt: { vi: 'Bộ 6, 7, 9 vẽ đúng tỉ lệ. Ghi 9 < 6 + 7 = 13, có dấu đúng. Hai bất đẳng thức 6 < 7 + 9 và 7 < 6 + 9 ghi mờ, tự đúng.', en: 'The set 6, 7, 9 to scale. It reads 9 < 6 + 7 = 13 with a tick. The inequalities 6 < 7 + 9 and 7 < 6 + 9 are greyed: automatically true.' },
              text: { vi: 'Cách kiểm nhanh là chỉ cần cạnh lớn nhất nhỏ hơn tổng hai cạnh kia, hai bất đẳng thức còn lại tự đúng.', en: 'Quick check: only the longest side must be less than the sum of the other two. The other two inequalities hold by themselves.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"Chỉ cần kiểm một cạnh bất kì."** Không đủ. Với 1, 2, 4, kiểm cạnh 2 thì 2 < 1 + 4 đúng, nhưng cạnh lớn nhất 4 lại lớn hơn 1 + 2. Phải kiểm **cạnh lớn nhất**.', en: '**"Checking any one side is enough."** Not enough. For 1, 2, 4, checking side 2 gives 2 < 1 + 4, true, but the longest side 4 is greater than 1 + 2. Always check **the longest side**.' } },
          { type: 'check', question: { id: 'c-bamboo', type: 'mcq',
            prompt: { vi: 'Ba thanh tre dài 4 cm, 5 cm và 10 cm có ghép được thành một tam giác không?', en: 'Can bamboo sticks 4 cm, 5 cm and 10 cm long be joined into a triangle?' },
            options: [
              { text: { vi: 'Không, vì 4 + 5 = 9 < 10.', en: 'No, because 4 + 5 = 9 < 10.' }, correct: true, feedback: { vi: 'Cạnh lớn nhất 10 không nhỏ hơn tổng hai thanh kia, nên hai thanh ngắn hở nhau 1 cm.', en: 'The longest stick, 10, is not less than the sum of the other two, so the short sticks leave a 1 cm gap.' } },
              { text: { vi: 'Được, vì 4 < 5 + 10.', en: 'Yes, because 4 < 5 + 10.' }, feedback: { vi: 'Con mới kiểm thanh ngắn nhất. Thanh ngắn thì luôn nhỏ hơn tổng hai thanh kia, nên phép kiểm này không nói được gì.', en: 'You checked the shortest stick. A short stick is always less than the other two together, so this check tells you nothing.' } },
              { text: { vi: 'Được, que thẳng nào cũng ghép được.', en: 'Yes, straight sticks always fit.' }, feedback: { vi: 'Con nhớ lại bộ 2, 3, 6 ở bước trước, hai que ngắn hở nhau nên không chạm được.', en: 'Remember the set 2, 3, 6: the short sticks left a gap and could not touch.' } }
            ],
            explain: { vi: 'So cạnh lớn nhất với tổng hai cạnh kia: 10 > 4 + 5, nên không có tam giác.', en: 'Compare the longest side with the sum of the other two: 10 > 4 + 5, so no triangle.' } } },
          { type: 'chain', title: { vi: 'Cạnh lớn hơn thì góc đối diện lớn hơn', en: 'A longer side faces a larger angle' }, items: [
            { svg: picOpp, alt: { vi: 'Tam giác ABC; góc A và cạnh BC cùng màu xanh dương, góc B và cạnh CA cùng màu cam, góc C và cạnh AB cùng màu xanh lá.', en: 'Triangle ABC; angle A and side BC share blue, angle B and side CA share orange, angle C and side AB share green.' },
              text: { vi: '∠A đối diện cạnh BC, vì đỉnh A không nằm trên BC. Tương tự, ∠B đối diện CA, ∠C đối diện AB.', en: '∠A is opposite side BC, because corner A is not on BC. In the same way ∠B is opposite CA and ∠C is opposite AB.' } },
            { svg: picHinge2, alt: { vi: 'Hai cạnh AB và AC dài bằng nhau (4) như hai chân compa quay quanh A. Khi góc A là 60° thì BC = 4; khi góc A mở tới 97° thì BC\' = 6.', en: 'Sides AB and AC, both 4, turn about A like the legs of compasses. When angle A is 60°, BC = 4; when angle A opens to 97°, BC\' = 6.' },
              text: { vi: 'Giữ AB = AC = 4 như hai chân compa. Mở ∠A từ 60° lên 97° thì BC dài từ 4 lên 6.', en: 'Keep AB = AC = 4 like the legs of compasses. Open ∠A from 60° to 97° and BC grows from 4 to 6.' } },
            { svg: picBig, alt: { vi: 'Tam giác có BC = 6, CA = 5, AB = 4. Cạnh BC và góc A (khoảng 83°) tô cam, lớn nhất. Cạnh AB và góc C (khoảng 41°) tô xanh, nhỏ nhất. Góc B khoảng 56°.', en: 'Triangle with BC = 6, CA = 5, AB = 4. Side BC and angle A (about 83°) are orange: the largest. Side AB and angle C (about 41°) are blue: the smallest. Angle B is about 56°.' },
              text: { vi: 'Vì thế trong một tam giác, **góc đối diện với cạnh lớn hơn là góc lớn hơn** (định lí 1).', en: 'So in a triangle, **the angle opposite the longer side is the larger angle** (theorem 1).' } },
            { svg: picConverse, alt: { vi: 'Tam giác có ∠A = 65°, ∠B = 75°, ∠C = 40°. Góc B và cạnh AC tô cam: AC dài nhất. Góc C và cạnh AB tô xanh.', en: 'Triangle with ∠A = 65°, ∠B = 75°, ∠C = 40°. Angle B and side AC are orange: AC is the longest. Angle C and side AB are blue.' },
              text: { vi: 'Ngược lại, cạnh đối diện góc lớn hơn là cạnh lớn hơn. Ở đây ∠B = 75° lớn nhất nên AC dài nhất.', en: 'Conversely, the side opposite the larger angle is the longer side. Here ∠B = 75° is the largest, so AC is the longest.' } }
          ] },
          { type: 'callout', kind: 'model', text: { vi: 'Hình "đi vòng xa hơn đi thẳng" và hình "bản lề" giúp con thấy vì sao. SGK chứng minh chặt chẽ hơn, và bất đẳng thức tam giác cũng chứng minh được từ quan hệ giữa góc và cạnh đối diện.', en: 'The "detour is longer" and "hinge" pictures show why. The textbook gives careful proofs, and the triangle inequality itself can be proved from the angle–opposite side relation.' } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Cạnh lớn đối diện góc nhỏ"** và **"góc lớn nhất luôn là góc vuông"** đều sai. Cạnh lớn nhất đối diện góc lớn nhất. Tam giác 4, 5, 6 có góc lớn nhất chỉ khoảng 83°, không có góc vuông nào.', en: '**"A long side faces a small angle"** and **"the largest angle is always a right angle"** are both false. The longest side faces the largest angle. Triangle 4, 5, 6 has a largest angle of only about 83°, and no right angle.' } },
          { type: 'check', question: { id: 'c-def', type: 'mcq',
            prompt: { vi: 'Tam giác DEF có DE = 4 cm, EF = 7 cm, DF = 6 cm. Góc nào lớn nhất?', en: 'Triangle DEF has DE = 4 cm, EF = 7 cm, DF = 6 cm. Which angle is the largest?' },
            options: [
              { text: { vi: '∠D', en: '∠D' }, correct: true, feedback: { vi: 'EF = 7 là cạnh lớn nhất, và đỉnh D không nằm trên EF, nên ∠D đối diện EF và lớn nhất.', en: 'EF = 7 is the longest side and D is not on EF, so ∠D is opposite EF and is the largest.' } },
              { text: { vi: '∠E', en: '∠E' }, feedback: { vi: 'E là một đầu của cạnh EF. Góc ở đầu cạnh dài nhất không phải góc đối diện cạnh đó.', en: 'E is an end of side EF. An angle at an end of the longest side is not the angle opposite it.' } },
              { text: { vi: '∠F', en: '∠F' }, feedback: { vi: 'F cũng nằm trên cạnh EF. Con tìm đỉnh **không** nằm trên cạnh dài nhất.', en: 'F is on side EF too. Look for the corner that is **not** on the longest side.' } }
            ],
            explain: { vi: 'Tìm cạnh lớn nhất, rồi lấy góc ở đỉnh không nằm trên cạnh đó.', en: 'Find the longest side, then take the angle at the corner that is not on it.' } } },

          { type: 'check', question: { id: 'c-perp-short', type: 'mcq', kind: 'explain',
            figure: { svg: picShortest, alt: { vi: 'Điểm A ngoài đường thẳng d. AH vuông góc với d, AH = 3 cm. AM là đường xiên, AM = 5 cm.', en: 'Point A off line d. AH is perpendicular to d, AH = 3 cm. AM is oblique, AM = 5 cm.' } },
            prompt: { vi: 'AH ⊥ d, AH = 3 cm và đường xiên AM = 5 cm. Đoạn thẳng ngắn nhất nối A với một điểm của d dài bao nhiêu?', en: 'AH ⊥ d, AH = 3 cm and the oblique segment AM = 5 cm. How long is the shortest segment from A to a point of d?' },
            options: [
              { text: { vi: '3 cm', en: '3 cm' }, correct: true, feedback: { vi: 'AH vuông góc với d nên là đoạn ngắn nhất. Độ dài 3 cm gọi là khoảng cách từ A đến d.', en: 'AH is perpendicular to d, so it is the shortest. Its length, 3 cm, is the distance from A to d.' } },
              { text: { vi: '5 cm', en: '5 cm' }, feedback: { vi: 'AM là đường xiên. Tam giác AHM có góc vuông ở H nên AM dài hơn AH.', en: 'AM is oblique. Triangle AHM has its right angle at H, so AM is longer than AH.' } },
              { text: { vi: '2 cm', en: '2 cm' }, feedback: { vi: '2 cm là hiệu 5 − 3, không phải độ dài của đoạn nào nối A với d.', en: '2 cm is the difference 5 − 3, not the length of any segment from A to d.' } },
              { text: { vi: 'Ngắn hơn 3 cm', en: 'Less than 3 cm' }, feedback: { vi: 'Mọi đoạn khác từ A tới d đều là đường xiên, nên đều dài hơn AH = 3 cm.', en: 'Every other segment from A to d is oblique, so each is longer than AH = 3 cm.' } }
            ],
            explain: { vi: 'Đường vuông góc là đường ngắn nhất từ A đến d. Độ dài AH là khoảng cách từ A đến d.', en: 'The perpendicular is the shortest path from A to d. Its length AH is the distance from A to d.' } } },

          { type: 'check', question: { id: 'c-perp-far', type: 'mcq', kind: 'explain',
            figure: { svg: picFarther, alt: { vi: 'AH vuông góc với d. M và N nằm trên d cùng phía với H, HM = 2 cm, HN = 5 cm. Hai đường xiên AM và AN.', en: 'AH is perpendicular to d. M and N lie on d on the same side of H, HM = 2 cm, HN = 5 cm. Two oblique segments AM and AN.' } },
            prompt: { vi: 'AH ⊥ d. Hai điểm M, N trên d cùng phía với H, HM = 2 cm, HN = 5 cm. Đường xiên nào dài hơn?', en: 'AH ⊥ d. Points M and N are on d on the same side of H, HM = 2 cm, HN = 5 cm. Which oblique segment is longer?' },
            options: [
              { text: { vi: 'AN dài hơn AM', en: 'AN is longer than AM' }, correct: true, feedback: { vi: 'N xa chân H hơn M nên AN dài hơn. Trong tam giác AMN, góc ở M là góc tù nên AN đối diện góc tù.', en: 'N is farther from the foot H than M, so AN is longer. In triangle AMN the angle at M is obtuse, and AN faces it.' } },
              { text: { vi: 'AM dài hơn AN', en: 'AM is longer than AN' }, feedback: { vi: 'Ngược lại. Điểm trên d càng gần chân H thì đường xiên càng ngắn, mà HM = 2 cm < HN = 5 cm.', en: 'The other way round. The closer a point of d is to the foot H, the shorter the oblique segment, and HM = 2 cm < HN = 5 cm.' } },
              { text: { vi: 'AM = AN vì cùng đi từ A', en: 'AM = AN since both start at A' }, feedback: { vi: 'Cùng đi từ A chưa đủ. Hai đường xiên chỉ dài bằng nhau khi HM = HN.', en: 'Starting at A is not enough. Two oblique segments are equal only when HM = HN.' } },
              { text: { vi: 'Chưa so được vì thiếu AH', en: 'Cannot tell without AH' }, feedback: { vi: 'Không cần AH. Góc AMN tù vì kề bù với góc nhọn AMH, nên AN là cạnh lớn nhất của tam giác AMN.', en: 'AH is not needed. Angle AMN is obtuse, being supplementary to the acute angle AMH, so AN is the longest side of triangle AMN.' } }
            ],
            explain: { vi: 'Góc AMH nhọn nên góc kề bù AMN là góc tù. Trong tam giác AMN, cạnh AN đối diện góc tù nên AN > AM.', en: 'Angle AMH is acute, so its supplement AMN is obtuse. In triangle AMN the side AN faces the obtuse angle, so AN > AM.' } } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: { vi: 'Sơ đồ: trên cùng là ba cạnh a, b, c (a = BC, b = CA, c = AB). Sáu ô: ghép được khi 5 < 3 + 4; hở nhau khi 6 > 2 + 3; thẳng hàng khi 5 = 2 + 3; bất đẳng thức a < b + c và |b − c| < a; cạnh lớn nhất và góc đối diện (83°) cùng tô cam; đường vuông góc AH ngắn hơn đường xiên AM.', en: 'Map: at the top, three sides a, b, c (a = BC, b = CA, c = AB). Six boxes: it fits when 5 < 3 + 4; a gap when 6 > 2 + 3; in a line when 5 = 2 + 3; the inequality a < b + c and |b − c| < a; the longest side and its opposite angle (83°) both orange; the perpendicular AH is shorter than the oblique AM.' },
          caption: { vi: 'Cả bài trong một hình.', en: 'The whole lesson in one picture.' } },
        keyPoints: [
          { svg: figCompass, alt: { vi: 'Bộ 3, 4, 5: hai cung compa cắt nhau, có tam giác. Bộ 2, 3, 6: hai cung không gặp nhau.', en: 'Set 3, 4, 5: the compass arcs cross, a triangle. Set 2, 3, 6: the arcs never meet.' },
            text: { vi: 'Ghép được tam giác khi que dài nhất ngắn hơn tổng hai que kia.', en: 'Three sticks make a triangle when the longest is shorter than the other two together.' } },
          { svg: picDiff, alt: { vi: 'Hai cạnh 3 và 5, cạnh thứ ba nằm giữa 2 và 8, không lấy hai đầu.', en: 'Sides 3 and 5: the third side lies between 2 and 8, ends not included.' },
            text: { vi: 'Mỗi cạnh nhỏ hơn tổng, lớn hơn hiệu hai cạnh kia.', en: 'Each side is less than the sum and more than the difference of the other two.' } },
          { svg: figFlat, alt: { vi: 'Que 2 và 3 nằm thẳng trên que 5, ba điểm thẳng hàng.', en: 'Sticks 2 and 3 lie flat on stick 5: three points on one line.' },
            text: { vi: 'Hai que ngắn cộng lại bằng que dài: thẳng hàng, không thành tam giác.', en: 'Short sticks adding up to the long one: they lie in a line, no triangle.' } },
          { svg: picBig, alt: { vi: 'Tam giác 4, 5, 6: cạnh 6 và góc đối diện khoảng 83° cùng tô cam.', en: 'Triangle 4, 5, 6: side 6 and its opposite angle of about 83° are both orange.' },
            text: { vi: 'Trong tam giác, cạnh lớn hơn đối diện góc lớn hơn, và ngược lại.', en: 'In a triangle, the longer side faces the larger angle, and the other way round.' } },
          { svg: picRight, alt: { vi: 'Tam giác vuông tại A, cạnh 3, 4, 5. Cạnh huyền BC = 5 tô cam, đối diện góc vuông.', en: 'A right triangle at A with sides 3, 4, 5. The hypotenuse BC = 5 is orange, opposite the right angle.' },
            text: { vi: 'Tam giác vuông: góc vuông lớn nhất, nên cạnh huyền là cạnh lớn nhất.', en: 'Right triangle: the right angle is the largest, so the hypotenuse is the longest side.' } },
          { svg: picPerp, alt: { vi: 'Điểm A ngoài đường thẳng d. AH vuông góc với d tại H; AM và AN là đường xiên. AH < AM < AN.', en: 'Point A off line d. AH is perpendicular to d at H; AM and AN are oblique. AH < AM < AN.' },
            text: { vi: 'Từ A đến d, đường vuông góc AH ngắn hơn mọi đường xiên.', en: 'From A to d, the perpendicular AH is shorter than every oblique segment.' } }
        ],
        links: [
          { lesson: 'm7-angles', note: { vi: 'Khi ba que nằm thẳng hàng (2, 3, 5), chỗ hai que ngắn gặp nhau tạo thành góc bẹt 180°, như ở bài Góc. Vì vậy không còn tam giác.', en: 'When the sticks lie in a line (2, 3, 5), the two short sticks make a straight angle of 180° where they meet, as in the angles lesson. So there is no triangle left.' } }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-which-set', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Bộ ba độ dài nào dưới đây là độ dài ba cạnh của một tam giác?', en: 'Which three lengths can be the sides of a triangle?' },
            options: [
              { text: { vi: '3 cm, 5 cm, 8 cm', en: '3 cm, 5 cm, 8 cm' }, feedback: { vi: '3 + 5 = 8, đúng bằng cạnh lớn nhất. Ba que nằm thẳng hàng, không thành tam giác.', en: '3 + 5 = 8, exactly the longest side. The sticks lie in a line: no triangle.' } },
              { text: { vi: '4 cm, 5 cm, 8 cm', en: '4 cm, 5 cm, 8 cm' }, correct: true, feedback: { vi: 'Cạnh lớn nhất 8 < 4 + 5 = 9, nên ba độ dài này là ba cạnh của một tam giác.', en: 'The longest side 8 < 4 + 5 = 9, so these are the sides of a triangle.' } },
              { text: { vi: '2 cm, 4 cm, 7 cm', en: '2 cm, 4 cm, 7 cm' }, feedback: { vi: '2 + 4 = 6 < 7. Hai que ngắn hở nhau 1 cm.', en: '2 + 4 = 6 < 7. The short sticks leave a 1 cm gap.' } },
              { text: { vi: '2 cm, 2 cm, 5 cm', en: '2 cm, 2 cm, 5 cm' }, feedback: { vi: 'Hai cạnh bằng nhau không đủ. 2 + 2 = 4 < 5 nên hai que ngắn không chạm nhau.', en: 'Two equal sides are not enough. 2 + 2 = 4 < 5, so the short sticks never touch.' } }
            ],
            explain: { vi: 'Với mỗi bộ, so độ dài lớn nhất với tổng hai độ dài kia. Phải **nhỏ hơn hẳn**, bằng nhau cũng không được.', en: 'For each set, compare the longest length with the sum of the other two. It must be **strictly less**; equal is not enough.' } },

          { id: 'p-one-side', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Lan kiểm bộ 2 cm, 3 cm, 7 cm và viết: "3 < 2 + 7, vậy ghép được tam giác." Lan sai ở đâu?', en: 'Lan checks the set 2 cm, 3 cm, 7 cm and writes: "3 < 2 + 7, so it makes a triangle." Where is her mistake?' },
            options: [
              { text: { vi: 'Lan phải kiểm cạnh dài nhất, mà 7 > 2 + 3.', en: 'She must check the longest side, and 7 > 2 + 3.' }, correct: true, feedback: { vi: 'Cạnh 7 lớn hơn tổng 2 + 3 = 5 nên hai que ngắn hở nhau 2 cm. Chỉ một bất đẳng thức đúng là chưa đủ.', en: 'Side 7 is more than 2 + 3 = 5, so the short sticks are 2 cm apart. One true inequality is not enough.' } },
              { text: { vi: 'Lan đúng, chỉ cần một tổng lớn hơn là đủ.', en: 'Lan is right: one true inequality is enough.' }, feedback: { vi: 'Cần cả ba bất đẳng thức cùng đúng. Ở đây bất đẳng thức của cạnh 7 lại sai vì 7 < 2 + 3 là sai.', en: 'All three inequalities must hold. The one for side 7 fails: 7 < 2 + 3 is false.' } },
              { text: { vi: 'Lan sai vì que 2 cm quá ngắn, que ngắn không ghép được.', en: 'She is wrong because 2 cm is too short; short sticks never fit.' }, feedback: { vi: 'Que ngắn vẫn ghép được nếu hai que kia hợp, ví dụ 2, 3, 4 có 4 < 2 + 3. Vấn đề ở đây là que 7.', en: 'Short sticks can fit when the others suit them, e.g. 2, 3, 4 since 4 < 2 + 3. The problem here is the 7.' } }
            ],
            explain: { vi: 'Cạnh lớn nhất mới quyết định. Kiểm cạnh nhỏ thì lúc nào cũng đúng, nên không chứng minh được gì.', en: 'The longest side decides. Checking a short side is always true, so it proves nothing.' } },

          { id: 'p-whatif-flat', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Giữ hai que 4 cm và 6 cm. Nếu que thứ ba dài đúng 10 cm thì sao?', en: 'Keep sticks of 4 cm and 6 cm. What if the third stick is exactly 10 cm?' },
            options: [
              { text: { vi: 'Hai que ngắn nằm thẳng hàng trên que dài, không thành tam giác.', en: 'The short sticks lie flat on the long one: no triangle.' }, correct: true, feedback: { vi: '4 + 6 = 10, hai que ngắn chỉ chạm nhau khi nằm thẳng trên que 10. Ba điểm thẳng hàng.', en: '4 + 6 = 10: the short sticks only touch when lying flat on the 10. The three points are on one line.' } },
              { text: { vi: 'Tạo được một tam giác rất dẹt nhưng vẫn khép kín.', en: 'A very flat triangle, but still a triangle.' }, feedback: { vi: 'Dẹt hẳn thì ba đỉnh nằm trên một đường thẳng. Tam giác cần ba đỉnh không thẳng hàng.', en: 'Completely flat means the three corners are on one line. A triangle needs corners that are not in a line.' } },
              { text: { vi: 'Tạo được một tam giác vuông, vì 10 cm là cạnh dài nhất.', en: 'A right triangle, because 10 is the longest side.' }, feedback: { vi: 'Cạnh lớn nhất không có nghĩa là có góc vuông. Ở đây ba que còn không ghép thành tam giác.', en: 'Being longest does not mean there is a right angle. Here the sticks do not even form a triangle.' } }
            ],
            explain: { vi: 'Khi cạnh lớn nhất **bằng** tổng hai cạnh kia, hình dẹt hẳn thành đoạn thẳng. Phải nhỏ hơn hẳn mới tạo thành tam giác.', en: 'When the longest side **equals** the sum of the other two, the shape collapses into a segment. It must be strictly less.' } },

          { id: 'p-count', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Một tam giác có hai cạnh dài 2 cm và 9 cm. Cạnh thứ ba là một số nguyên (cm). Cạnh thứ ba có thể nhận bao nhiêu giá trị?', en: 'A triangle has two sides of 2 cm and 9 cm. The third side is a whole number of cm. How many values can it take?' },
            answer: 3, tolerance: 0, unit: { vi: 'giá trị', en: 'values' },
            commonErrors: [
              { value: 5, feedback: { vi: 'Con đã lấy cả hai đầu 7 và 11. Nhưng 7 = 9 − 2 và 11 = 9 + 2 đều làm ba que nằm thẳng hàng.', en: 'You included both ends, 7 and 11. But 7 = 9 − 2 and 11 = 9 + 2 both make the sticks lie in a line.' } },
              { value: 4, feedback: { vi: 'Con đã lấy một đầu (7 hoặc 11). Hai đầu đều không được, vì bất đẳng thức là dấu nhỏ hơn hẳn.', en: 'You kept one end (7 or 11). Neither end works: the inequalities are strict.' } },
              { value: 10, feedback: { vi: '10 là một giá trị có thể, nhưng câu hỏi là **có bao nhiêu** giá trị.', en: '10 is one possible value, but the question asks **how many** values.' } }
            ],
            wrongFeedback: { vi: 'Cạnh thứ ba x phải thoả 9 − 2 < x < 9 + 2, tức 7 < x < 11. Đếm các số nguyên nằm giữa, không lấy hai đầu.', en: 'The third side x must satisfy 9 − 2 < x < 9 + 2, that is 7 < x < 11. Count the whole numbers strictly between.' },
            explain: { vi: '7 < x < 11 nên x là 8, 9 hoặc 10: có 3 giá trị.', en: '7 < x < 11, so x is 8, 9 or 10: 3 values.' } },

          { id: 'p-angle-order', type: 'order', kind: 'explain',
            figure: { svg: picOrder, alt: { vi: 'Tam giác ABC vẽ đúng tỉ lệ với AB = 5 cm, BC = 7 cm, CA = 9 cm.', en: 'Triangle ABC drawn to scale with AB = 5 cm, BC = 7 cm, CA = 9 cm.' } },
            prompt: { vi: 'Tam giác ABC có AB = 5 cm, BC = 7 cm, CA = 9 cm. Xếp ba góc theo thứ tự từ bé đến lớn.', en: 'Triangle ABC has AB = 5 cm, BC = 7 cm, CA = 9 cm. Put the three angles in order from smallest to largest.' },
            items: [{ text: { vi: '∠C', en: '∠C' } }, { text: { vi: '∠A', en: '∠A' } }, { text: { vi: '∠B', en: '∠B' } }],
            wrongFeedback: { vi: 'Mỗi góc đi với cạnh đối diện: ∠C đối diện AB = 5, ∠A đối diện BC = 7, ∠B đối diện CA = 9. Cạnh càng dài thì góc đối diện càng lớn.', en: 'Each angle goes with its opposite side: ∠C faces AB = 5, ∠A faces BC = 7, ∠B faces CA = 9. The longer the side, the larger the opposite angle.' },
            explain: { vi: 'AB < BC < CA nên ∠C < ∠A < ∠B (định lí 1).', en: 'AB < BC < CA, so ∠C < ∠A < ∠B (theorem 1).' } },

          { id: 'p-opposite', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Bình nói: "Cạnh BC dài nhất, nên hai góc ở hai đầu cạnh BC là ∠B và ∠C phải lớn nhất." Bình sai ở đâu?', en: 'Binh says: "BC is the longest side, so the angles at its ends, ∠B and ∠C, must be the largest." What is wrong?' },
            options: [
              { text: { vi: 'Góc lớn nhất là ∠A vì nó nằm đối diện cạnh dài nhất BC.', en: 'The largest angle is ∠A because it sits opposite side BC.' }, correct: true, feedback: { vi: 'Cạnh lớn nhất đi với góc ở đỉnh không nằm trên cạnh đó. A không nằm trên BC nên ∠A lớn nhất.', en: 'The longest side goes with the angle at the corner not on it. A is not on BC, so ∠A is the largest.' } },
              { text: { vi: 'Bình đúng, góc nằm sát cạnh dài sẽ to hơn góc khác.', en: 'Binh is right: angles next to a long side are bigger.' }, feedback: { vi: 'Nhìn tam giác 4, 5, 6, hai góc ở hai đầu cạnh 6 khoảng 56° và 41°, còn góc đối diện khoảng 83°.', en: 'Look at triangle 4, 5, 6: the angles at the ends of side 6 are about 56° and 41°, the opposite one about 83°.' } },
              { text: { vi: 'Góc lớn nhất là góc vuông, tam giác nào cũng có một góc vuông.', en: 'The largest angle is the right angle; every triangle has one.' }, feedback: { vi: 'Không phải tam giác nào cũng có góc vuông. Tam giác 4, 5, 6 có ba góc đều nhọn.', en: 'Not every triangle has a right angle. Triangle 4, 5, 6 has three acute angles.' } }
            ],
            explain: { vi: 'Cạnh và góc **đối diện** đi thành cặp: cạnh lớn nhất đối diện góc lớn nhất.', en: 'A side and its **opposite** angle go together: the longest side faces the largest angle.' } },

          { id: 'p-obtuse', type: 'mcq', kind: 'explain',
            figure: { svg: picObtuse, alt: { vi: 'Tam giác ABC có góc A tù, bằng 115°.', en: 'Triangle ABC with an obtuse angle A of 115°.' } },
            prompt: { vi: 'Tam giác ABC có ∠A là góc tù. Cạnh nào lớn nhất?', en: 'Triangle ABC has an obtuse angle A. Which side is the longest?' },
            options: [
              { text: { vi: 'Cạnh BC', en: 'Side BC' }, correct: true, feedback: { vi: 'Góc tù lớn hơn 90°, hai góc kia cộng lại chưa tới 90°, nên ∠A lớn nhất. Cạnh đối diện ∠A là BC.', en: 'An obtuse angle is over 90° and the other two add to less than 90°, so ∠A is the largest. The side opposite ∠A is BC.' } },
              { text: { vi: 'Cạnh AB', en: 'Side AB' }, feedback: { vi: 'AB đối diện ∠C, mà ∠C nhỏ hơn ∠A. Vậy AB ngắn hơn BC.', en: 'AB faces ∠C, which is smaller than ∠A. So AB is shorter than BC.' } },
              { text: { vi: 'Cạnh AC', en: 'Side AC' }, feedback: { vi: 'AC đối diện ∠B, mà ∠B nhỏ hơn ∠A. Vậy AC ngắn hơn BC.', en: 'AC faces ∠B, which is smaller than ∠A. So AC is shorter than BC.' } },
              { text: { vi: 'Chưa biết, phải đo', en: 'Cannot tell without measuring' }, feedback: { vi: 'Định lí 2 cho phép so sánh cạnh mà không cần đo: con hãy tìm góc lớn nhất rồi xem cạnh đối diện nó.', en: 'Theorem 2 lets you compare sides without measuring: find the largest angle and check the side opposite it.' } }
            ],
            explain: { vi: 'Trong tam giác tù, cạnh đối diện góc tù là cạnh lớn nhất. Trong tam giác vuông, đó là cạnh huyền.', en: 'In an obtuse triangle, the side opposite the obtuse angle is the longest. In a right triangle, it is the hypotenuse.' } },

          { id: 'p-perp', type: 'mcq', kind: 'explain',
            figure: { svg: picPerpQ, alt: { vi: 'Điểm A ngoài đường thẳng d. AH vuông góc với d tại H; AM và AN là hai đường xiên.', en: 'Point A off line d. AH is perpendicular to d at H; AM and AN are two oblique segments.' } },
            prompt: { vi: 'Từ điểm A nằm ngoài đường thẳng d, kẻ đường vuông góc AH và đường xiên AM. Vì sao AH < AM?', en: 'From a point A off line d we draw the perpendicular AH and an oblique segment AM. Why is AH < AM?' },
            options: [
              { text: { vi: 'Trong tam giác AHM, ∠H = 90° là góc lớn nhất nên AM lớn nhất.', en: 'In triangle AHM, ∠H = 90° is the largest angle, so AM is the longest side.' }, correct: true, feedback: { vi: 'Hai góc còn lại của tam giác AHM cộng lại bằng 90°, nên mỗi góc nhỏ hơn 90°. Cạnh đối diện ∠H là AM, dài nhất.', en: 'The other two angles of AHM add to 90°, so each is less than 90°. The side opposite ∠H is AM, the longest.' } },
              { text: { vi: 'Vì AH thẳng đứng, mà đoạn thẳng đứng luôn ngắn hơn đoạn nằm nghiêng.', en: 'Because AH is upright, and upright segments are always shorter than slanted ones.' }, feedback: { vi: 'Xoay trang giấy thì AH không còn thẳng đứng mà vẫn ngắn nhất. Lí do là góc vuông tại H, không phải hướng vẽ.', en: 'Turn the page and AH is no longer upright, yet still the shortest. The reason is the right angle at H, not the direction.' } },
              { text: { vi: 'Không chắc, vì nếu M rất gần H thì AM có thể bằng AH.', en: 'Not sure: if M is very close to H, AM could equal AH.' }, feedback: { vi: 'M khác H thì tam giác AHM vẫn có góc vuông ở H, nên AM luôn lớn hơn AH, dù chỉ hơn một chút.', en: 'As long as M is not H, triangle AHM still has a right angle at H, so AM is always longer, even if only slightly.' } }
            ],
            explain: { vi: 'Đường vuông góc là đường ngắn nhất từ A đến d. Độ dài AH gọi là khoảng cách từ A đến d.', en: 'The perpendicular is the shortest path from A to d. Its length AH is the distance from A to d.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Bất đẳng thức tam giác có mặt quanh con: đi tắt qua bãi cỏ, đóng khung tam giác bằng gỗ, rào một mảnh vườn hình tam giác. Còn đường vuông góc giúp kéo dây, đặt cây chống sao cho ngắn nhất.', en: 'The triangle inequality is all around you: cutting across a lawn, building a triangular wooden frame, fencing a triangular garden. And the perpendicular gives the shortest wire or prop.' },
        figure: { svg: figRoute, alt: { vi: 'Nhà An, nhà Bình và trường là ba đỉnh của một tam giác. Nhà An đến nhà Bình 500 m, nhà Bình đến trường 400 m, nhà An đến trường chưa biết.', en: "An's home, Binh's home and the school are the corners of a triangle. An to Binh is 500 m, Binh to school is 400 m, An to school is unknown." } },
        questions: [
          { id: 'a-route', type: 'mcq', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 476\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Sơ đồ nối đường đi thẳng ngắn nhất với bất đẳng thức tam giác\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"240\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Ba điểm không thẳng hàng</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Three non-collinear points</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"107\" font-size=\"22\">Nhà An – nhà Bình: 500 m</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"130\" font-size=\"18\">An – Binh: 500 m</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"161\" font-size=\"22\">Nhà Bình – trường: 400 m</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"184\" font-size=\"18\">Binh – school: 400 m</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"215\" font-size=\"22\">Tạo thành một tam giác</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"238\" font-size=\"18\">They form a triangle</text></g><path d=\"M200,260 L200,288 M193,279 L200,288 L207,279\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"294\" width=\"372\" height=\"168\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"328\" font-size=\"22\">Bất đẳng thức tam giác</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"351\" font-size=\"18\">Triangle inequality</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"387\" font-size=\"20\">|500 − 400| &lt; d &lt; 500 + 400</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"421\" font-size=\"20\">Đoạn thẳng ngắn hơn đường vòng</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"444\" font-size=\"18\">Direct path is shorter than detour</text></g></svg>", alt: {"vi":"Khoảng cách thẳng từ nhà An tới trường nằm giữa hiệu và tổng hai đoạn đường còn lại.","en":"The straight distance from An’s home to school lies between the difference and sum of the other two sides."} },
            prompt: { vi: 'Nhà An cách nhà Bình 500 m, nhà Bình cách trường 400 m, ba nơi không thẳng hàng. Khoảng cách thẳng từ nhà An đến trường có thể là bao nhiêu?', en: "An's home is 500 m from Binh's, and Binh's home is 400 m from school; the three are not in a line. What could the straight distance from An's home to school be?" },
            options: [
              { text: { vi: '700 m', en: '700 m' }, correct: true, feedback: { vi: '500 − 400 < 700 < 500 + 400, tức 100 < 700 < 900. Ba nơi tạo thành một tam giác thật.', en: '500 − 400 < 700 < 500 + 400, that is 100 < 700 < 900. The three places make a real triangle.' } },
              { text: { vi: '900 m', en: '900 m' }, feedback: { vi: '900 = 500 + 400 chỉ xảy ra khi nhà Bình nằm ngay trên đường thẳng từ nhà An đến trường, mà ba nơi không thẳng hàng.', en: "900 = 500 + 400 only happens if Binh's home is on the straight line from An's home to school, but the three are not in a line." } },
              { text: { vi: '100 m', en: '100 m' }, feedback: { vi: '100 = 500 − 400 cũng chỉ xảy ra khi ba nơi thẳng hàng. Cạnh phải lớn hơn hẳn hiệu.', en: '100 = 500 − 400 also needs the three places in a line. The side must be strictly greater than the difference.' } },
              { text: { vi: '1 000 m', en: '1 000 m' }, feedback: { vi: '1 000 > 500 + 400. Đi thẳng không thể xa hơn đi vòng qua nhà Bình.', en: "1 000 > 500 + 400. Going straight cannot be longer than going round via Binh's home." } }
            ],
            explain: { vi: 'Khoảng cách phải nằm giữa hiệu và tổng: 100 m < khoảng cách < 900 m.', en: 'The distance must lie between the difference and the sum: 100 m < distance < 900 m.' } },

          { id: 'a-frame', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Bố có hai thanh gỗ dài 30 cm và 50 cm, muốn cưa thanh thứ ba để đóng một khung tam giác. Thanh thứ ba dài nhất là bao nhiêu xăng-ti-mét, nếu là số nguyên?', en: 'Dad has two wooden bars, 30 cm and 50 cm, and wants to cut a third bar to make a triangular frame. What is the longest the third bar can be, as a whole number of cm?' },
            answer: 79, tolerance: 0, unit: { vi: 'cm', en: 'cm' },
            commonErrors: [
              { value: 80, feedback: { vi: '80 = 30 + 50 nên ba thanh nằm thẳng hàng, khung bị dẹt. Thanh thứ ba phải nhỏ hơn 80.', en: '80 = 30 + 50: the bars lie in a line and the frame is flat. It must be less than 80.' } },
              { value: 20, feedback: { vi: '20 là hiệu 50 − 30, tức giới hạn **dưới**. Câu này hỏi thanh dài nhất có thể.', en: '20 = 50 − 30 is the **lower** limit. The question asks for the longest possible bar.' } },
              { value: 21, feedback: { vi: '21 là thanh **ngắn** nhất có thể. Câu này hỏi thanh dài nhất.', en: '21 is the **shortest** possible bar. The question asks for the longest.' } }
            ],
            wrongFeedback: { vi: 'Thanh thứ ba x phải thoả 50 − 30 < x < 50 + 30, tức 20 < x < 80.', en: 'The third bar x must satisfy 50 − 30 < x < 50 + 30, that is 20 < x < 80.' },
            explain: { vi: '20 < x < 80, số nguyên lớn nhất là 79 cm.', en: '20 < x < 80; the largest whole number is 79 cm.' } },

          { id: 'a-garden', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Một mảnh vườn hình tam giác cân có hai cạnh dài 3 m và 7 m. Cạnh thứ ba dài bao nhiêu?', en: 'An isosceles triangular garden has two sides of 3 m and 7 m. How long is the third side?' },
            options: [
              { text: { vi: '7 m', en: '7 m' }, correct: true, feedback: { vi: 'Ba cạnh 3, 7, 7: cạnh lớn nhất 7 < 3 + 7. Có tam giác cân.', en: 'Sides 3, 7, 7: the longest, 7, is less than 3 + 7. An isosceles triangle exists.' } },
              { text: { vi: '3 m', en: '3 m' }, feedback: { vi: 'Ba cạnh 3, 3, 7 thì 3 + 3 = 6 < 7, hai cạnh ngắn hở nhau. Không có tam giác.', en: 'Sides 3, 3, 7: 3 + 3 = 6 < 7, the short sides leave a gap. No triangle.' } },
              { text: { vi: '3 m hoặc 7 m', en: '3 m or 7 m' }, feedback: { vi: 'Con thử bất đẳng thức cho cả hai trường hợp: 3, 3, 7 không thành tam giác.', en: 'Test both cases: 3, 3, 7 does not make a triangle.' } },
              { text: { vi: '4 m', en: '4 m' }, feedback: { vi: 'Tam giác cân cần hai cạnh bằng nhau, nên cạnh thứ ba phải là 3 m hoặc 7 m.', en: 'An isosceles triangle needs two equal sides, so the third side must be 3 m or 7 m.' } }
            ],
            explain: { vi: 'Tam giác cân: thử cả hai khả năng rồi loại khả năng vi phạm bất đẳng thức tam giác.', en: 'Isosceles: try both options, then reject the one that breaks the triangle inequality.' } },

          { id: 'a-wire', type: 'mcq', kind: 'real-world',
            figure: { svg: picWire, alt: { vi: 'Ngôi nhà ở điểm A. Đường dây điện thẳng d có ba cột H, M, N. AH vuông góc với d.', en: 'A house at point A. A straight power line d with three poles H, M and N. AH is perpendicular to d.' } },
            prompt: { vi: 'Nhà ở điểm A, đường dây điện chạy thẳng theo đường d, AH ⊥ d. Kéo dây từ A tới cột nào thì tốn ít dây nhất?', en: 'A house is at A and a straight power line runs along d, with AH ⊥ d. To which pole is the wire from A shortest?' },
            options: [
              { text: { vi: 'Cột H', en: 'Pole H' }, correct: true, feedback: { vi: 'AH vuông góc với d nên AH là đoạn ngắn nhất từ A tới d.', en: 'AH is perpendicular to d, so it is the shortest segment from A to d.' } },
              { text: { vi: 'Cột M', en: 'Pole M' }, feedback: { vi: 'AM là đường xiên, nên dài hơn đường vuông góc AH.', en: 'AM is oblique, so it is longer than the perpendicular AH.' } },
              { text: { vi: 'Cột N', en: 'Pole N' }, feedback: { vi: 'N còn xa chân H hơn M, nên AN dài hơn cả AM.', en: 'N is even farther from the foot H than M, so AN is longer than AM too.' } },
              { text: { vi: 'Cột nào cũng như nhau', en: 'Any pole, all the same' }, feedback: { vi: 'Ba đoạn dây dài khác nhau. Chỉ AH vuông góc với d, hai đoạn kia là đường xiên.', en: 'The three wires differ. Only AH is perpendicular to d; the other two are oblique.' } }
            ],
            explain: { vi: 'Trong các đoạn kẻ từ A tới d, đường vuông góc AH ngắn nhất, nên nối tới cột H tốn ít dây nhất.', en: 'Of all segments from A to d the perpendicular AH is the shortest, so the wire to pole H is the shortest.' } },

          { id: 'a-roof', type: 'mcq', kind: 'real-world',
            figure: { svg: picRoof, alt: { vi: 'Khung mái nhà hình tam giác ABC với AB = AC, xà ngang BC. AH vuông góc với BC tại H; M là một điểm khác trên BC.', en: 'A roof frame, triangle ABC with AB = AC and the beam BC. AH is perpendicular to BC at H; M is another point of BC.' } },
            prompt: { vi: 'Khung mái nhà hình tam giác ABC có AB = AC. Cần một cây chống từ đỉnh A xuống xà ngang BC, càng ngắn càng tốt. Đặt chân cây chống ở đâu?', en: 'A roof frame is a triangle ABC with AB = AC. A prop must go from the top A down to the beam BC, as short as possible. Where should its foot be?' },
            options: [
              { text: { vi: 'Tại H trên xà, với AH ⊥ BC', en: 'At H on BC, with AH ⊥ BC' }, correct: true, feedback: { vi: 'AH là đường vuông góc từ A tới BC, ngắn hơn mọi đường xiên.', en: 'AH is the perpendicular from A to BC, shorter than every oblique segment.' } },
              { text: { vi: 'Tại B, ở đầu xà ngang', en: 'At B, the end of the beam' }, feedback: { vi: 'AB là một đường xiên nên dài hơn AH. Đặt ở đầu xà là cây chống dài nhất.', en: 'AB is oblique, so it is longer than AH. A foot at the end of the beam gives the longest prop.' } },
              { text: { vi: 'Tại M, điểm giữa H và C', en: 'At M, between H and C' }, feedback: { vi: 'M khác H nên AM là đường xiên, dài hơn AH.', en: 'M is not H, so AM is oblique and longer than AH.' } },
              { text: { vi: 'Chỗ nào trên BC cũng dài như nhau', en: 'Anywhere on BC, all the same' }, feedback: { vi: 'Cây chống đổi độ dài khi chân dời đi; hãy so đường vuông góc và đường xiên.', en: 'The prop changes length as its foot moves; compare the perpendicular segment with slant segments.' } }
            ],
            explain: { vi: 'Đoạn ngắn nhất từ A tới BC là đường vuông góc AH. Vì AB = AC nên H nằm chính giữa BC.', en: 'The shortest segment from A to BC is the perpendicular AH. Because AB = AC, H is the midpoint of BC.' } }
        ],
        mission: { vi: 'Con lấy que tính, hoặc nhờ bố mẹ cắt ống hút thành các đoạn 2, 3, 4, 5, 6 và 7 cm. Con thử ghép nhiều bộ ba, ghi lại bộ nào ghép được, bộ nào hở, bộ nào nằm thẳng hàng. Sau đó kiểm lại bằng quy tắc cạnh lớn nhất.', en: 'Use counting sticks, or ask a parent to cut straws into pieces of 2, 3, 4, 5, 6 and 7 cm. Try many sets of three and note which fit, which leave a gap and which lie in a line. Then check each with the longest-side rule.' }
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'rule', front: { vi: 'Làm sao biết nhanh ba độ dài có là ba cạnh của một tam giác không?', en: 'How can you quickly tell whether three lengths are the sides of a triangle?' }, back: { vi: 'So độ dài lớn nhất với tổng hai độ dài kia. Nhỏ hơn thì được; bằng hoặc lớn hơn thì không.', en: 'Compare the longest with the sum of the other two. Less: yes. Equal or more: no.' } },
          { id: 'why-gap', front: { vi: 'Vì sao bộ 2, 3, 6 không ghép được tam giác?', en: 'Why can 2, 3, 6 not make a triangle?' }, back: { vi: 'Hạ hai que ngắn sát que 6 là lúc hai que với xa nhất, mà 2 + 3 = 5 < 6 nên vẫn hở 1.', en: 'Lying flat on the 6 is as far as they reach: 2 + 3 = 5 < 6, still a gap of 1.' } },
          { id: 'flat', front: { vi: 'Ba độ dài 2, 3, 5 thì sao?', en: 'What about 2, 3, 5?' }, back: { vi: '2 + 3 = 5: hai que nằm thẳng trên que 5, ba điểm thẳng hàng, không thành tam giác.', en: '2 + 3 = 5: the two sticks lie flat on the 5, three points in a line, no triangle.' } },
          { id: 'inequality', front: { vi: 'Phát biểu bất đẳng thức tam giác và hệ quả về hiệu.', en: 'State the triangle inequality and its "difference" form.' }, back: { vi: 'Mỗi cạnh nhỏ hơn tổng hai cạnh kia và lớn hơn hiệu của chúng: |b − c| < a < b + c.', en: 'Each side is less than the sum of the other two and more than their difference: |b − c| < a < b + c.' } },
          { id: 'range', front: { vi: 'Tam giác có hai cạnh 3 và 8. Cạnh thứ ba nằm trong khoảng nào? Cho một ví dụ.', en: 'A triangle has sides 3 and 8. Where must the third side lie? Give an example.' }, back: { vi: '8 − 3 < x < 8 + 3, tức 5 < x < 11. Ví dụ x = 6.', en: '8 − 3 < x < 8 + 3, that is 5 < x < 11. For example x = 6.' } },
          { id: 'angle-side', front: { vi: 'Trong một tam giác, góc đối diện cạnh lớn hơn thì như thế nào? Cho ví dụ.', en: 'In a triangle, how does the angle opposite a longer side compare? Give an example.' }, back: { vi: 'Góc đó lớn hơn. Tam giác 4, 5, 6: góc đối diện cạnh 6 khoảng 83°, lớn nhất.', en: 'It is larger. In triangle 4, 5, 6 the angle opposite side 6 is about 83°, the largest.' } },
          { id: 'myth-one-side', front: { vi: 'Kiểm một cạnh bất kì có đủ để biết ba độ dài ghép được tam giác không?', en: 'Is checking any one side enough?' }, back: { vi: 'Không. Với 1, 2, 4: 2 < 1 + 4 đúng nhưng 4 > 1 + 2. Phải kiểm cạnh lớn nhất.', en: 'No. For 1, 2, 4: 2 < 1 + 4 is true but 4 > 1 + 2. Check the longest side.' } },
          { id: 'myth-right', front: { vi: 'Góc lớn nhất của một tam giác có luôn là góc vuông không? Cho ví dụ.', en: 'Is the largest angle of a triangle always a right angle? Give an example.' }, back: { vi: 'Không. Tam giác 4, 5, 6 có góc lớn nhất khoảng 83°; tam giác 5, 7, 9 có góc lớn nhất khoảng 96°.', en: 'No. Triangle 4, 5, 6 has a largest angle of about 83°; triangle 5, 7, 9 about 96°.' } },
          { id: 'perp', front: { vi: 'Vì sao đường vuông góc AH ngắn hơn mọi đường xiên AM?', en: 'Why is the perpendicular AH shorter than any oblique AM?' }, back: { vi: 'Tam giác AHM có ∠H = 90° là góc lớn nhất, nên cạnh đối diện AM là cạnh lớn nhất.', en: 'In triangle AHM, ∠H = 90° is the largest angle, so its opposite side AM is the longest.' } },
          { id: 'link-straight', front: { vi: 'Bộ que "dẹt" 2, 3, 5 liên quan gì tới góc bẹt ở bài Góc?', en: 'How is the "flat" set 2, 3, 5 linked to the straight angle from the angles lesson?' }, back: { vi: 'Chỗ hai que ngắn gặp nhau, chúng tạo góc bẹt 180°. Ba điểm thẳng hàng nên không còn tam giác.', en: 'Where the two short sticks meet they make a straight angle of 180°. Three points in a line: no triangle.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("m7-triangle-sides", {
 "figures": {
  "p-one-side": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"64\" y=\"48\" width=\"80\" height=\"16\" rx=\"6\" fill=\"#93c5fd\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"104\" y=\"40\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">2 cm</text><rect x=\"214\" y=\"48\" width=\"120\" height=\"16\" rx=\"6\" fill=\"#93c5fd\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"274\" y=\"40\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">3 cm</text><rect x=\"64\" y=\"138\" width=\"280\" height=\"16\" rx=\"6\" fill=\"#fdba74\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"204\" y=\"184\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">7 cm</text><text x=\"360\" y=\"108\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#dc2626\">?</text></svg>",
   "alt": {
    "vi": "Ba que rời nhau dài 2 cm, 3 cm và 7 cm kèm dấu chấm hỏi.",
    "en": "Three separate sticks of lengths 2 cm, 3 cm, and 7 cm with a question mark."
   }
  },
  "p-whatif-flat": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"40\" y1=\"156\" x2=\"360\" y2=\"156\" stroke=\"#1e293b\" stroke-width=\"6\" stroke-linecap=\"round\"/><line x1=\"40\" y1=\"156\" x2=\"162\" y2=\"118\" stroke=\"#2563eb\" stroke-width=\"6\" stroke-linecap=\"round\"/><line x1=\"360\" y1=\"156\" x2=\"176\" y2=\"118\" stroke=\"#ea580c\" stroke-width=\"6\" stroke-linecap=\"round\"/><line x1=\"110\" y1=\"96\" x2=\"116.1\" y2=\"117.3\" stroke=\"#64748b\" stroke-width=\"2\"/><polygon points=\"118,124 113,118.1 119.1,116.4\" fill=\"#64748b\"/><line x1=\"270\" y1=\"96\" x2=\"263.9\" y2=\"117.3\" stroke=\"#64748b\" stroke-width=\"2\"/><polygon points=\"262,124 260.9,116.4 267,118.1\" fill=\"#64748b\"/><text x=\"169\" y=\"92\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#dc2626\">?</text><text x=\"94\" y=\"118\" text-anchor=\"end\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">4 cm</text><text x=\"278\" y=\"118\" text-anchor=\"start\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">6 cm</text><text x=\"200\" y=\"188\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">10 cm</text></svg>",
   "alt": {
    "vi": "Que 10 cm ở dưới, hai que 4 cm và 6 cm hạ xuống gần thẳng hàng, dấu hỏi.",
    "en": "A 10 cm stick at the bottom with 4 cm and 6 cm sticks lowering toward it with a question mark."
   }
  }
 },
 "cards": {
  "rule": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"150,48 56,164 256,164\" fill=\"#eff6ff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><line x1=\"68\" y1=\"178\" x2=\"236\" y2=\"178\" stroke=\"#16a34a\" stroke-width=\"3\"/><polygon points=\"244,178 236,181.6 236,174.4\" fill=\"#16a34a\"/><text x=\"150\" y=\"38\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">C</text><text x=\"40\" y=\"174\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">A</text><text x=\"272\" y=\"174\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">B</text><text x=\"90\" y=\"102\" text-anchor=\"end\" font-size=\"20\" font-weight=\"700\" fill=\"#2563eb\">b</text><text x=\"214\" y=\"102\" text-anchor=\"start\" font-size=\"20\" font-weight=\"700\" fill=\"#2563eb\">a</text><text x=\"156\" y=\"156\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#16a34a\">c</text><rect x=\"266\" y=\"64\" width=\"124\" height=\"44\" rx=\"10\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"328\" y=\"93\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#166534\">a + b &gt; c</text></svg>",
   "alt": {
    "vi": "Tam giác ABC có cạnh a, b, c, công thức a + b > c và mũi tên đi thẳng.",
    "en": "Triangle ABC with sides a, b, c, formula a + b > c, and shortest direct arrow from A to B."
   }
  },
  "flat": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"40\" y1=\"86\" x2=\"168\" y2=\"86\" stroke=\"#2563eb\" stroke-width=\"6\" stroke-linecap=\"round\"/><line x1=\"168\" y1=\"86\" x2=\"360\" y2=\"86\" stroke=\"#ea580c\" stroke-width=\"6\" stroke-linecap=\"round\"/><line x1=\"40\" y1=\"108\" x2=\"360\" y2=\"108\" stroke=\"#1e293b\" stroke-width=\"6\" stroke-linecap=\"round\"/><text x=\"104\" y=\"72\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">4 cm</text><text x=\"264\" y=\"72\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">6 cm</text><text x=\"200\" y=\"134\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">10 cm</text><line x1=\"34\" y1=\"160\" x2=\"54\" y2=\"180\" stroke=\"#dc2626\" stroke-width=\"3.5\"/><line x1=\"54\" y1=\"160\" x2=\"34\" y2=\"180\" stroke=\"#dc2626\" stroke-width=\"3.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"220\" y=\"174\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">4 + 6 = 10: không thành tam giác</text><text class=\"en\" x=\"220\" y=\"193\" text-anchor=\"middle\" font-size=\"14\" fill=\"#dc2626\">4 + 6 = 10: no triangle</text></g></svg>",
   "alt": {
    "vi": "Ba đoạn 4 cm, 6 cm, 10 cm nằm thẳng hàng, gạch chéo đỏ không tạo tam giác.",
    "en": "Segments 4 cm, 6 cm, and 10 cm lying flat with a red cross showing they form no triangle."
   }
  },
  "angle-side": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"150,40 48,166 348,166\" fill=\"#fff7ed\" stroke=\"#1e293b\" stroke-width=\"2.2\"/><path d=\"M150,40 L128.6,63.8 A32,32 0 0 0 177.7,56 Z\" fill=\"#fed7aa\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><line x1=\"48\" y1=\"166\" x2=\"348\" y2=\"166\" stroke=\"#ea580c\" stroke-width=\"5\"/><line x1=\"158\" y1=\"78\" x2=\"191.9\" y2=\"144\" stroke=\"#ea580c\" stroke-width=\"3\"/><polygon points=\"196,152 188.3,145.8 195.5,142.1\" fill=\"#ea580c\"/><text x=\"150\" y=\"28\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">A</text><text x=\"34\" y=\"176\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">B</text><text x=\"364\" y=\"176\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">C</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"194\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">Cạnh đối diện dài nhất</text><text class=\"en\" x=\"200\" y=\"213\" text-anchor=\"middle\" font-size=\"14\" fill=\"#c2410c\">Longest opposite side</text></g></svg>",
   "alt": {
    "vi": "Tam giác ABC có góc A lớn nhất tô cam chỉ mũi tên sang cạnh đối diện BC dài nhất.",
    "en": "Triangle ABC with largest angle A highlighted orange pointing to the longest opposite side BC."
   }
  },
  "perp": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"30\" y1=\"172\" x2=\"370\" y2=\"172\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><line x1=\"140\" y1=\"42\" x2=\"140\" y2=\"172\" stroke=\"#16a34a\" stroke-width=\"3.5\"/><line x1=\"140\" y1=\"42\" x2=\"236\" y2=\"172\" stroke=\"#64748b\" stroke-width=\"2.2\"/><line x1=\"140\" y1=\"42\" x2=\"324\" y2=\"172\" stroke=\"#64748b\" stroke-width=\"2.2\"/><path d=\"M152,172 L152,160 L140,160\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"2\"/><circle cx=\"140\" cy=\"42\" r=\"4.5\" fill=\"#1e293b\"/><text x=\"140\" y=\"30\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">A</text><text x=\"140\" y=\"196\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#16a34a\">H</text><text x=\"236\" y=\"196\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#475569\">B</text><text x=\"324\" y=\"196\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#475569\">C</text><text x=\"368\" y=\"162\" text-anchor=\"end\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">d</text><g class=\"bi-svg\"><text class=\"vi\" x=\"76\" y=\"104\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#16a34a\">Ngắn nhất</text><text class=\"en\" x=\"76\" y=\"123\" text-anchor=\"middle\" font-size=\"14\" fill=\"#16a34a\">Shortest</text></g></svg>",
   "alt": {
    "vi": "Điểm A ngoài đường thẳng d có đường vuông góc AH ngắn nhất và hai đường xiên AB, AC.",
    "en": "Point A above line d with shortest perpendicular AH and longer slanted segments AB and AC."
   }
  }
 },
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "real-world",
  "prompt": {
   "vi": "Từ điểm A nối ống nước ngắn nhất ra bờ mương thẳng d, người thợ đặt ống vuông góc tại H thay vì đặt chéo sang B. Vì sao cách vuông góc luôn ngắn nhất?",
   "en": "To run the shortest water pipe from point A on a lawn to a straight canal bank d, a worker lays it perpendicular to d at H instead of slanted to B. Why is the perpendicular always shortest?"
  },
  "points": [
   {
    "vi": "Đoạn AH là đường vuông góc, còn mọi đoạn AB khác kẻ từ A tới d đều là đường xiên.",
    "en": "Segment AH is the perpendicular, while any other segment AB to d is an oblique line."
   },
   {
    "vi": "Trong ΔAHB vuông tại H, góc H = 90° lớn nhất nên cạnh huyền AB > AH.",
    "en": "In right triangle AHB (right at H), 90° is the largest angle, so opposite side AB > AH."
   },
   {
    "vi": "Vì thế AH < AB với mọi điểm B khác H trên bờ mương.",
    "en": "Thus AH < AB for every point B ≠ H along the bank."
   }
  ],
  "model": {
   "vi": "Vì ΔAHB vuông tại H nên góc H = 90° là góc lớn nhất trong tam giác, suy ra cạnh huyền AB (đường xiên) luôn dài hơn cạnh góc vuông AH (đường vuông góc). Do đó đặt ống vuông góc với bờ mương luôn ngắn nhất.",
   "en": "Since ΔAHB is right-angled at H, the 90° angle is the largest, making the hypotenuse AB (oblique) longer than leg AH (perpendicular). Thus laying the pipe perpendicular to the bank is always shortest."
  },
  "explain": {
   "vi": "Đường vuông góc luôn ngắn hơn mọi đường xiên kẻ từ cùng một điểm đến một đường thẳng.",
   "en": "The perpendicular segment is always shorter than every oblique segment from the same point to a line."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"16\" width=\"368\" height=\"136\" rx=\"10\" fill=\"#dcfce7\"/><rect x=\"16\" y=\"152\" width=\"368\" height=\"52\" rx=\"8\" fill=\"#bae6fd\"/><line x1=\"16\" y1=\"152\" x2=\"384\" y2=\"152\" stroke=\"#0369a1\" stroke-width=\"3\"/><circle cx=\"176\" cy=\"56\" r=\"6\" fill=\"#dc2626\"/><text x=\"176\" y=\"42\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">A</text><text x=\"364\" y=\"142\" text-anchor=\"end\" font-size=\"18\" font-weight=\"700\" fill=\"#0369a1\">d</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"176\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#0369a1\">Bờ mương</text><text class=\"en\" x=\"200\" y=\"195\" text-anchor=\"middle\" font-size=\"14\" fill=\"#0369a1\">Canal bank</text></g></svg>",
   "alt": {
    "vi": "Điểm A trên bãi cỏ phía trên bờ mương thẳng d, chưa vẽ đường ống nước.",
    "en": "Point A on a lawn above straight canal bank d with no water pipe drawn yet."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
