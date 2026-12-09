/* [Sonnet-A] m7-angles - lesson: supplementary (adjacent) angles and vertical angles.
 * Original content and figures. Graph data (title, prerequisites) lives in lessons/manifest.js.
 * Colour code used in every figure: BLUE = one pair of vertical angles, ORANGE = the other pair.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', BLUE = '#2563eb', ORANGE = '#ea580c', GREEN = '#15803d', MUTED = '#64748b', RED = '#dc2626';

  /* ---------- small SVG string helpers ---------- */
  function f(n) { return Math.round(n * 10) / 10; }
  function P(cx, cy, r, deg) { var a = deg * Math.PI / 180; return [f(cx + r * Math.cos(a)), f(cy - r * Math.sin(a))]; }
  function sec(cx, cy, r, a0, a1, color, op) {
    var p0 = P(cx, cy, r, a0), p1 = P(cx, cy, r, a1);
    return '<path d="M' + cx + ',' + cy + ' L' + p0[0] + ',' + p0[1] + ' A' + r + ',' + r + ' 0 ' + ((a1 - a0) > 180 ? 1 : 0) + ' 0 ' + p1[0] + ',' + p1[1] + ' Z" fill="' + color + '" fill-opacity="' + (op || 0.28) + '" stroke="' + color + '" stroke-width="2"/>';
  }
  function arc(cx, cy, r, a0, a1, color, w) {
    var p0 = P(cx, cy, r, a0), p1 = P(cx, cy, r, a1);
    return '<path d="M' + p0[0] + ',' + p0[1] + ' A' + r + ',' + r + ' 0 ' + ((a1 - a0) > 180 ? 1 : 0) + ' 0 ' + p1[0] + ',' + p1[1] + '" fill="none" stroke="' + color + '" stroke-width="' + (w || 3) + '"/>';
  }
  function ln(x1, y1, x2, y2, color, w, dash) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + (w || 4) + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
  }
  function ray(cx, cy, r, deg, color, w, dash) { var p = P(cx, cy, r, deg); return ln(cx, cy, p[0], p[1], color, w, dash); }
  function dot(x, y, r, color) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 5) + '" fill="' + (color || INK) + '"/>'; }
  function L(x, y, s, color, size, anchor) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 18) + '" font-weight="800" fill="' + (color || INK) + '" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + s + '</text>';
  }
  function box(x, y, w, h, fill, stroke) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>';
  }
  /** Two crossing lines at centre (cx,cy): line AC horizontal, line BD at theta degrees. Returns svg fragments. */
  function crossing(cx, cy, theta, len, o) {
    o = o || {};
    var a = [0, theta, 180, 180 + theta], names = ['A', 'B', 'C', 'D'], s = '';
    var secs = [[0, theta, BLUE], [theta, 180, ORANGE], [180, 180 + theta, BLUE], [180 + theta, 360, ORANGE]];
    if (!o.noSectors) secs.forEach(function (x, i) { if (!o.only || o.only.indexOf(i) >= 0) s += sec(cx, cy, o.r || 60, x[0], x[1], x[2], o.op); });
    s += ln(P(cx, cy, len, 0)[0], P(cx, cy, len, 0)[1], P(cx, cy, len, 180)[0], P(cx, cy, len, 180)[1], INK, 4);
    s += ln(P(cx, cy, len, theta)[0], P(cx, cy, len, theta)[1], P(cx, cy, len, 180 + theta)[0], P(cx, cy, len, 180 + theta)[1], INK, 4);
    a.forEach(function (d, i) { var p = P(cx, cy, len + 18, d); s += L(p[0], p[1] + 6, names[i], INK, 18); });
    s += dot(cx, cy, 5.5) + L(cx + 4, cy + 26, 'O', INK, 18);
    return s;
  }

  /* Figure: scissors are two crossing lines (hook) */
  var figScissors = (function () {
    var cx = 330, cy = 140, s = '<svg viewBox="0 0 660 290" xmlns="http://www.w3.org/2000/svg"><rect width="660" height="290" fill="#f8fafc"/>';
    var th = 24;          // half of the opening angle
    // blades (right) and handles (left)
    s += sec(cx, cy, 78, 180 - th, 180 + th, BLUE, 0.28) + sec(cx, cy, 78, -th, th, BLUE, 0.28);
    [th, -th, 180 - th, 180 + th].forEach(function (d) { s += ray(cx, cy, 220, d, '#475569', 11); });
    [180 - th, 180 + th].forEach(function (d) { var p = P(cx, cy, 255, d); s += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="36" ry="26" fill="none" stroke="#475569" stroke-width="9"/>'; });
    [th, -th].forEach(function (d) { var p = P(cx, cy, 222, d); s += dot(p[0], p[1], 7, '#475569'); });
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="11" fill="#e2e8f0" stroke="#334155" stroke-width="4"/>';
    s += arc(cx, cy, 98, 180 - th + 2, 180 + th - 2, BLUE, 4) + arc(cx, cy, 98, -th + 2, th - 2, BLUE, 4);
    s += T(78, 132, 'tay cầm', 'handles', { size: 17, weight: 800, fill: INK }) + T(582, 132, 'lưỡi kéo', 'blades', { size: 17, weight: 800, fill: INK });
    s += T(228, 272, 'góc mở của tay cầm', 'handle opening', { size: 15, weight: 700, fill: BLUE });
    s += T(452, 272, 'góc mở của lưỡi: ?', 'blade opening: ?', { size: 15, weight: 700, fill: BLUE });
    return s + '</svg>';
  })();

  /* Figure: a straight angle split by a ray */
  var figStraight = (function () {
    var cx = 330, cy = 170, th = 62, s = '<svg viewBox="0 0 660 250" xmlns="http://www.w3.org/2000/svg"><rect width="660" height="250" fill="#f8fafc"/>';
    s += sec(cx, cy, 110, 0, th, BLUE, 0.28) + sec(cx, cy, 110, th, 180, ORANGE, 0.28);
    s += ln(60, cy, 600, cy, INK, 4) + ray(cx, cy, 150, th, INK, 4);   // short enough that B stays inside the frame
    s += dot(cx, cy, 5.5) + L(cx + 4, cy + 28, 'O', INK, 18) + L(612, cy + 7, 'A', INK, 18) + L(48, cy + 7, 'C', INK, 18);
    var pb = P(cx, cy, 168, th); s += L(pb[0], pb[1] + 6, 'B', INK, 18);
    s += L(cx + 70, cy - 22, 'AOB', '#1d4ed8', 17) + L(cx - 78, cy - 62, 'BOC', '#c2410c', 17);
    s += T(cx, cy + 56, 'A, O, C thẳng hàng nên AOC là góc bẹt = 180°', 'A, O, C lie on one line: AOC is a straight angle = 180°', { size: 15, weight: 700, fill: INK });
    return s + '</svg>';
  })();

  /* Figure: the three-step proof picture (theta = 50) */
  var figProof = (function () {
    var cx = 250, cy = 150, th = 50, s = '<svg viewBox="0 0 700 300" xmlns="http://www.w3.org/2000/svg"><rect width="700" height="300" fill="#f8fafc"/>';
    s += sec(cx, cy, 80, th, 180, ORANGE, 0.3) + sec(cx, cy, 64, 0, th, BLUE, 0.3) + sec(cx, cy, 64, 180, 180 + th, BLUE, 0.3);
    s += crossing(cx, cy, th, 140, { noSectors: true });
    s += arc(cx, cy, 36, 2, th - 2, BLUE, 3) + arc(cx, cy, 36, 182, 180 + th - 2, BLUE, 3) + arc(cx, cy, 36, th + 2, 178, ORANGE, 3) + arc(cx, cy, 44, th + 2, 178, ORANGE, 3);
    s += L(cx + 98, cy - 34, 'AOB', '#1d4ed8', 16) + L(cx - 100, cy + 52, 'COD', '#1d4ed8', 16) + L(cx - 40, cy - 94, 'BOC', '#c2410c', 17);
    s += box(460, 30, 234, 64, '#ffffff', ORANGE) + T(577, 56, 'AOB và BOC kề bù', 'AOB and BOC are supplementary', { size: 16, weight: 800, fill: INK }) ;
    s += box(460, 118, 234, 64, '#ffffff', ORANGE) + T(577, 144, 'COD và BOC kề bù', 'COD and BOC are supplementary', { size: 16, weight: 800, fill: INK });
    s += box(460, 206, 234, 64, '#ecfdf5', GREEN) + T(577, 232, 'Vậy AOB = COD', 'So AOB = COD', { size: 17, weight: 800, fill: '#14532d' });
    s += '<path d="M577,94 L577,118 M577,182 L577,206" stroke="' + MUTED + '" stroke-width="3" fill="none"/>';
    return s + '</svg>';
  })();

  /* Figure: a paper fan - equal angles with a common vertex that are NOT vertical */
  var figFan = (function () {
    var cx = 330, cy = 210, s = '<svg viewBox="0 0 660 250" xmlns="http://www.w3.org/2000/svg"><rect width="660" height="250" fill="#f8fafc"/>';
    s += sec(cx, cy, 170, 40, 80, BLUE, 0.28) + sec(cx, cy, 170, 80, 120, ORANGE, 0.28);
    s += ray(cx, cy, 190, 40, INK, 4) + ray(cx, cy, 190, 80, INK, 4) + ray(cx, cy, 190, 120, INK, 4);
    s += dot(cx, cy, 5.5) + L(cx + 4, cy + 26, 'O', INK, 18);
    var px = P(cx, cy, 208, 40), py = P(cx, cy, 196, 80), pz = P(cx, cy, 208, 120);
    s += L(px[0], px[1] + 6, 'X', INK, 18) + L(py[0], py[1] + 2, 'Y', INK, 18) + L(pz[0], pz[1] + 6, 'Z', INK, 18);
    s += arc(cx, cy, 70, 42, 78, BLUE, 3) + arc(cx, cy, 70, 82, 118, ORANGE, 3);
    s += L(cx + 70, cy - 78, '40°', '#1d4ed8', 18) + L(cx - 22, cy - 117, '40°', '#c2410c', 18);
    return s + '</svg>';
  })();

  /* Figure: same angle, different arm lengths */
  var figArms = (function () {
    var s = '<svg viewBox="0 0 660 200" xmlns="http://www.w3.org/2000/svg"><rect width="660" height="200" fill="#f8fafc"/>';
    s += sec(70, 160, 60, 0, 40, BLUE, 0.28) + ln(70, 160, 270, 160, INK, 4) + ray(70, 160, 200, 40, INK, 4) + dot(70, 160, 5) + arc(70, 160, 40, 2, 38, BLUE, 3);
    s += sec(420, 160, 60, 0, 40, BLUE, 0.28) + ln(420, 160, 480, 160, INK, 4) + ray(420, 160, 60, 40, INK, 4) + dot(420, 160, 5) + arc(420, 160, 40, 2, 38, BLUE, 3);
    s += L(140, 142, '40°', '#1d4ed8', 18) + L(492, 142, '40°', '#1d4ed8', 18);
    s += T(170, 30, 'cạnh vẽ dài', 'long arms', { size: 15, weight: 700, fill: INK }) + T(450, 30, 'cạnh vẽ ngắn', 'short arms', { size: 15, weight: 700, fill: INK });
    s += T(560, 130, 'cùng 40°', 'same 40°', { size: 17, weight: 800, fill: GREEN });
    return s + '</svg>';
  })();

  /* Figure: question figure, crossing lines with one known angle */
  function figCross(theta, label) {
    var s = '<svg viewBox="0 0 620 270" xmlns="http://www.w3.org/2000/svg"><rect width="620" height="270" fill="#f8fafc"/>';
    s += crossing(310, 135, theta, 195, { op: 0.28, r: 60 });
    s += arc(310, 135, 34, 2, theta - 2, BLUE, 3);
    var m = P(310, 135, 90, theta / 2); s += L(m[0] + 6, m[1] + 6, label, '#1d4ed8', 18);
    return s + '</svg>';
  }

  /* Figure: bisector of an angle */
  var figBisect = (function () {
    var cx = 150, cy = 238, s = '<svg viewBox="0 0 620 262" xmlns="http://www.w3.org/2000/svg"><rect width="620" height="262" fill="#f8fafc"/>';
    s += sec(cx, cy, 120, 0, 38, BLUE, 0.28) + sec(cx, cy, 120, 38, 76, ORANGE, 0.28);
    s += ray(cx, cy, 300, 0, INK, 4) + ray(cx, cy, 200, 76, INK, 4) + ray(cx, cy, 250, 38, GREEN, 4, '10 7');
    s += dot(cx, cy, 5.5) + L(cx - 6, cy + 20, 'O', INK, 18);
    var px = P(cx, cy, 300, 0), pt = P(cx, cy, 262, 38), py = P(cx, cy, 216, 76);
    s += L(px[0] + 14, px[1] + 6, 'x', INK, 18) + L(pt[0] + 10, pt[1] + 2, 't', GREEN, 18) + L(py[0] + 4, py[1] - 4, 'y', INK, 18);
    s += L(cx + 95, cy - 25, '?', '#1d4ed8', 20) + L(cx + 62, cy - 85, '?', '#c2410c', 20);
    s += T(470, 160, 'xOy = 76°', 'xOy = 76°', { size: 16, weight: 700, fill: INK }) + T(470, 184, 'Ot là phân giác', 'Ot is the bisector', { size: 15, weight: 700, fill: GREEN });
    return s + '</svg>';
  })();

  /* Figure: folding chair (two crossing wooden bars) */
  var figChair = (function () {
    var cx = 310, cy = 120, th = 56, s = '<svg viewBox="0 0 620 270" xmlns="http://www.w3.org/2000/svg"><rect width="620" height="270" fill="#f8fafc"/>';
    s += '<rect x="40" y="236" width="540" height="10" rx="4" fill="#cbd5e1"/>';
    var tl = P(cx, cy, 120, 90 + th / 2), tr = P(cx, cy, 120, 90 - th / 2), bl = P(cx, cy, 120, 270 - th / 2), br = P(cx, cy, 120, 270 + th / 2);
    s += ln(tl[0], tl[1], br[0], br[1], '#92400e', 12) + ln(tr[0], tr[1], bl[0], bl[1], '#92400e', 12);
    s += ln(tl[0] - 8, tl[1], tr[0] + 8, tr[1], '#92400e', 14);
    s += dot(cx, cy, 9, '#e2e8f0') + '<circle cx="' + cx + '" cy="' + cy + '" r="9" fill="none" stroke="#334155" stroke-width="3"/>';
    s += arc(cx, cy, 52, 270 - th / 2 + 5, 270 + th / 2 - 5, BLUE, 4);
    s += L(cx, cy + 82, '56°', '#1d4ed8', 19);
    s += T(cx + 150, 62, 'góc phía trên chốt: ?', 'angle above the pivot: ?', { size: 15, weight: 700, fill: ORANGE, anchor: 'start' });
    s += T(cx - 150, 62, 'mặt ghế', 'seat', { size: 15, weight: 700, fill: INK, anchor: 'end' });
    s += T(cx + 85, 205, 'góc giữa hai chân = 56°', 'angle between the legs = 56°', { size: 14, weight: 700, fill: BLUE, anchor: 'start' });
    s += sec(cx, cy, 40, 90 - th / 2, 90 + th / 2, ORANGE, 0.25);
    return s + '</svg>';
  })();

  /* ---------- Picture-first kit (SPEC §21): one idea per 400 × 220 card, numbers and short labels only ---------- */
  var PURPLE = '#7c3aed';
  function pic(inner, h) { h = h || 220; return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>'; }
  var LP = 52;   // the 52° / 128° crossing used in the cards and in the summary map
  /* A straight line through O with ray OB at LP degrees. o: sectors, ob (highlight OB), line (highlight line AC), nums, names */
  function pairScene(cx, cy, len, o) {
    var s = '';
    if (o.sectors) s += sec(cx, cy, len * 0.44, 0, LP, BLUE, 0.3) + sec(cx, cy, len * 0.37, LP, 180, ORANGE, 0.3);
    if (o.line) s += arc(cx, cy, len * 0.3, 2, 178, PURPLE, 3);
    s += ln(cx - len, cy, cx + len, cy, o.line ? PURPLE : INK, o.line ? 7 : 4);
    s += ray(cx, cy, len * 0.88, LP, o.ob ? GREEN : (o.line ? MUTED : INK), o.ob ? 7 : 4, o.line ? '9 7' : null);
    s += dot(cx, cy, 5.5);
    if (o.names !== false) {
      var pb = P(cx, cy, len * 0.88 + 18, LP);
      s += L(cx + len + 14, cy + 6, 'A', INK, 18) + L(cx - len - 14, cy + 6, 'C', INK, 18) + L(pb[0], pb[1] + 6, 'B', INK, 18) + L(cx + 4, cy + 28, 'O', INK, 18);
    }
    if (o.nums) {
      var m1 = P(cx, cy, len * 0.62, LP / 2), m2 = P(cx, cy, len * 0.55, (LP + 180) / 2);
      s += L(m1[0], m1[1] + 7, LP + '°', '#1d4ed8', 19) + L(m2[0], m2[1] + 7, (180 - LP) + '°', '#c2410c', 19);
    }
    return s;
  }
  /* Two lines crossing at O (line AC horizontal, BD at theta). paint: { AOB, BOC, COD, DOA: [color, opacity] }, hl: 'AC' | 'BD' */
  function xScene(cx, cy, len, theta, paint, o) {
    o = o || {};
    var s = '', spans = { AOB: [0, theta], BOC: [theta, 180], COD: [180, 180 + theta], DOA: [180 + theta, 360] };
    Object.keys(paint || {}).forEach(function (k) { s += sec(cx, cy, o.r || len * 0.5, spans[k][0], spans[k][1], paint[k][0], paint[k][1] || 0.3); });
    var a0 = P(cx, cy, len, 0), a1 = P(cx, cy, len, 180), b0 = P(cx, cy, len, theta), b1 = P(cx, cy, len, 180 + theta);
    s += ln(a0[0], a0[1], a1[0], a1[1], o.hl === 'AC' ? PURPLE : INK, o.hl === 'AC' ? 7 : 4);
    s += ln(b0[0], b0[1], b1[0], b1[1], o.hl === 'BD' ? PURPLE : INK, o.hl === 'BD' ? 7 : 4);
    if (o.names !== false) [['A', 0], ['B', theta], ['C', 180], ['D', 180 + theta]].forEach(function (n) { var p = P(cx, cy, len + 17, n[1]); s += L(p[0], p[1] + 6, n[0], INK, 18); });
    s += dot(cx, cy, 5.5);
    if (o.names !== false) s += L(cx + 22, cy + 22, 'O', INK, 18);
    return s;
  }
  function mid(cx, cy, r, a0, a1) { return P(cx, cy, r, (a0 + a1) / 2); }
  function lab(p, s, color, size) { return L(p[0], p[1] + 7, s, color, size || 19); }
  function rightMark(cx, cy, d, size, color) {   // small square in the corner between directions d and d + 90
    var a = P(cx, cy, size, d), b = P(cx, cy, size * Math.SQRT2, d + 45), c = P(cx, cy, size, d + 90);
    return '<path d="M' + a[0] + ',' + a[1] + ' L' + b[0] + ',' + b[1] + ' L' + c[0] + ',' + c[1] + '" fill="none" stroke="' + (color || INK) + '" stroke-width="2.5"/>';
  }

  /* chain 1: why a linear pair adds to 180° */
  var picShare = pic(pairScene(200, 160, 160, { sectors: true, ob: true }) +
    T(100, 44, 'chung cạnh OB', 'shared side OB', { size: 19, weight: 800, fill: GREEN }));
  var picStraight = pic(pairScene(200, 160, 160, { line: true }) +
    L(160, 104, '180°', PURPLE, 20) + T(100, 44, 'góc bẹt AOC', 'straight angle AOC', { size: 19, weight: 800, fill: PURPLE }));
  var picLinear = pic(pairScene(200, 160, 160, { sectors: true, nums: true }) +
    L(104, 42, LP + '° + ' + (180 - LP) + '° = 180°', INK, 20));

  /* chain 2: why vertical angles are equal (theta = LP; BOC is the go-between) */
  var XC = 200, XY = 112, XL = 95;
  var picThird = pic(xScene(XC, XY, XL, LP, { BOC: [ORANGE, 0.35], AOB: [BLUE, 0.12], COD: [BLUE, 0.12] }) +
    lab(mid(XC, XY, 66, 0, LP), '?', '#1d4ed8', 22) + lab(mid(XC, XY, 66, 180, 180 + LP), '?', '#1d4ed8', 22) +
    T(72, 40, 'góc thứ ba', 'a third angle', { size: 18, weight: 800, fill: '#c2410c' }) + lab(mid(XC, XY, 68, LP, 180), 'BOC', '#c2410c', 18));
  var picStepA = pic(xScene(XC, XY, XL, LP, { AOB: [BLUE, 0.35], BOC: [ORANGE, 0.35] }, { hl: 'AC' }) +
    L(300, 196, 'AOB = 180° − BOC', '#1d4ed8', 19));
  var picStepC = pic(xScene(XC, XY, XL, LP, { COD: [BLUE, 0.35], BOC: [ORANGE, 0.35] }, { hl: 'BD' }) +
    L(300, 196, 'COD = 180° − BOC', '#1d4ed8', 19));
  var picEqual = pic(xScene(XC, XY, XL, LP, { AOB: [BLUE, 0.4], COD: [BLUE, 0.4] }) +
    L(312, 196, 'AOB = COD', GREEN, 22) + '<path d="M40,58 l12,14 l24,-30" fill="none" stroke="' + GREEN + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>');

  /* chain 3: the bisector, folding paper */
  var picFold = pic('<path d="M90,190 L' + P(90, 190, 175, 0).join(',') + ' A175,175 0 0 0 ' + P(90, 190, 175, 70).join(',') + ' Z" fill="#fef3c7" stroke="#b45309" stroke-width="3"/>' +
    ray(90, 190, 190, 35, GREEN, 4, '10 7') + arc(90, 190, 120, 8, 62, MUTED, 4) +
    (function () { var e = P(90, 190, 120, 62), a = P(90, 190, 108, 55), b = P(90, 190, 132, 55); return '<path d="M' + a[0] + ',' + a[1] + ' L' + e[0] + ',' + e[1] + ' L' + b[0] + ',' + b[1] + '" fill="none" stroke="' + MUTED + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'; })() +
    dot(90, 190, 5.5) + T(320, 92, 'nếp gấp', 'crease', { size: 19, weight: 800, fill: GREEN }) + T(320, 150, 'gấp đôi', 'fold in half', { size: 17, weight: 700, fill: MUTED }));
  var picBisect = pic(sec(70, 190, 120, 0, 35, BLUE, 0.3) + sec(70, 190, 120, 35, 70, ORANGE, 0.3) +
    ray(70, 190, 240, 0, INK, 4) + ray(70, 190, 165, 70, INK, 4) + ray(70, 190, 190, 35, GREEN, 4, '10 7') + dot(70, 190, 5.5) +
    L(318, 196, 'x', INK, 18) + lab(P(70, 190, 182, 70), 'y', INK, 18) + lab(P(70, 190, 206, 35), 't', GREEN, 18) + L(56, 210, 'O', INK, 18) +
    lab(mid(70, 190, 92, 0, 35), '35°', '#1d4ed8') + lab(mid(70, 190, 92, 35, 70), '35°', '#c2410c') +
    L(322, 44, '70° : 2 = 35°', INK, 20));
  var picHalfStraight = pic(sec(200, 170, 60, 0, 90, BLUE, 0.3) + sec(200, 170, 60, 90, 180, ORANGE, 0.3) +
    ln(40, 170, 360, 170, INK, 4) + ray(200, 170, 140, 90, GREEN, 4, '10 7') + rightMark(200, 170, 0, 20) + rightMark(200, 170, 90, 20) + dot(200, 170, 5.5) +
    lab(mid(200, 170, 92, 0, 90), '90°', '#1d4ed8') + lab(mid(200, 170, 92, 90, 180), '90°', '#c2410c') +
    L(110, 40, '180° : 2 = 90°', INK, 20));

  /* key-point extras: the paper fan (equal, same vertex, NOT vertical) and the right-angle crossing */
  var picFanCard = pic(sec(250, 205, 115, 40, 80, BLUE, 0.3) + sec(250, 205, 115, 80, 120, ORANGE, 0.3) +
    ray(250, 205, 150, 40, INK, 4) + ray(250, 205, 150, 80, INK, 4) + ray(250, 205, 150, 120, INK, 4) + dot(250, 205, 5.5) +
    lab(mid(250, 205, 86, 40, 80), '40°', '#1d4ed8') + lab(mid(250, 205, 86, 80, 120), '40°', '#c2410c') +
    '<path d="M24,26 l26,26 M50,26 l-26,26" stroke="' + RED + '" stroke-width="6" stroke-linecap="round"/>' +
    T(62, 46, 'không đối đỉnh', 'not vertical', { size: 18, weight: 800, fill: RED, anchor: 'start' }));
  var picRight = pic(xScene(XC, XY, XL, 90, { AOB: [BLUE, 0.3], BOC: [ORANGE, 0.3], COD: [BLUE, 0.3], DOA: [ORANGE, 0.3] }, { names: false, r: 40 }) +
    [0, 90, 180, 270].map(function (d) { return rightMark(XC, XY, d, 18); }).join('') +
    [45, 135, 225, 315].map(function (d) { return lab(P(XC, XY, 62, d), '90°', d % 180 === 45 ? '#1d4ed8' : '#c2410c', 18); }).join(''));

  /* Summary map: the crossing in the middle, four branches (each a small diagram + a short label) */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 760 560" xmlns="http://www.w3.org/2000/svg"><rect width="760" height="560" fill="#f8fafc"/>';
    function cell(x, y, stroke, inner, vi, en, ink) {
      return '<rect x="' + x + '" y="' + y + '" width="230" height="250" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>' + inner +
        T(x + 115, y + 212, vi, en, { size: 17, weight: 800, fill: ink || INK });
    }
    s += '<g stroke="#94a3b8" stroke-width="3" fill="none"><path d="M318,226 L240,180"/><path d="M442,226 L520,180"/><path d="M318,334 L240,380"/><path d="M442,334 L520,380"/></g>';
    s += T(380, 64, 'HAI ĐƯỜNG THẲNG', 'TWO LINES', { size: 19, weight: 800, fill: '#4c1d95' }) + T(380, 112, 'CẮT NHAU', 'CROSSING', { size: 19, weight: 800, fill: '#4c1d95' });
    s += xScene(380, 290, 100, LP, { AOB: [BLUE, 0.3], BOC: [ORANGE, 0.3], COD: [BLUE, 0.3], DOA: [ORANGE, 0.3] }, { r: 52 }) +
      lab(mid(380, 290, 72, 0, LP), LP + '°', '#1d4ed8', 18) + lab(mid(380, 290, 70, LP, 180), (180 - LP) + '°', '#c2410c', 18);
    /* top left: linear pair */
    s += cell(10, 15, ORANGE,
      sec(125, 155, 58, 0, LP, BLUE, 0.3) + sec(125, 155, 50, LP, 180, ORANGE, 0.3) + ln(28, 155, 222, 155, INK, 4) + ray(125, 155, 112, LP, INK, 4) + dot(125, 155, 5) +
      lab(mid(125, 155, 84, 0, LP), LP + '°', '#1d4ed8', 18) + lab(mid(125, 155, 76, LP, 180), (180 - LP) + '°', '#c2410c', 18),
      'Kề bù: tổng 180°', 'Linear pair: sum 180°', '#9a3412');
    /* top right: vertical angles */
    s += cell(520, 15, BLUE,
      xScene(635, 115, 88, LP, { AOB: [BLUE, 0.35], COD: [BLUE, 0.35] }, { names: false, r: 52 }) +
      lab(mid(635, 115, 72, 0, LP), LP + '°', '#1d4ed8', 18) + lab(mid(635, 115, 72, 180, 180 + LP), LP + '°', '#1d4ed8', 18),
      'Đối đỉnh: bằng nhau', 'Vertical: equal', '#1d4ed8');
    /* bottom left: bisector */
    s += cell(10, 295, GREEN,
      sec(40, 460, 110, 0, 35, BLUE, 0.3) + sec(40, 460, 110, 35, 70, ORANGE, 0.3) + ray(40, 460, 185, 0, INK, 4) + ray(40, 460, 140, 70, INK, 4) + ray(40, 460, 165, 35, GREEN, 4, '9 6') + dot(40, 460, 5) +
      lab(mid(40, 460, 140, 0, 35), '35°', '#1d4ed8', 18) + lab(mid(40, 460, 86, 35, 70), '35°', '#c2410c', 18),
      'Phân giác: chia đôi', 'Bisector: halves it', '#14532d');
    /* bottom right: right angles */
    s += cell(520, 295, PURPLE,
      xScene(635, 400, 80, 90, { AOB: [BLUE, 0.3], BOC: [ORANGE, 0.3], COD: [BLUE, 0.3], DOA: [ORANGE, 0.3] }, { names: false, r: 40 }) +
      [0, 90, 180, 270].map(function (d) { return rightMark(635, 400, d, 16); }).join('') + lab(P(635, 400, 60, 45), '90°', '#1d4ed8', 18),
      '1 góc vuông: cả 4 vuông', '1 right angle: all 4', '#4c1d95');
    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 'm7-angles',
    version: 5,
    minutes: 34,
    summary: { vi: 'Vì sao con mở tay cầm kéo ra bao nhiêu thì lưỡi kéo cũng mở ra đúng bấy nhiêu, và vì sao điều đó đúng với mọi cặp đường thẳng cắt nhau.', en: 'Why opening the handles of scissors opens the blades by exactly the same angle, and why that holds for any two crossing lines.' },

    terms: [
      { vi: 'góc', en: 'angle', note: { vi: 'hình gồm hai tia có chung gốc', en: 'two rays that start at the same point' } },
      { vi: 'đỉnh, cạnh của góc', en: 'vertex, sides of an angle' },
      { vi: 'độ (°)', en: 'degree (°)', note: { vi: 'một vòng tròn đầy là 360°', en: 'a full turn is 360°' } },
      { vi: 'góc bẹt', en: 'straight angle', note: { vi: 'góc 180°, hai cạnh là hai tia đối nhau', en: 'a 180° angle whose sides are opposite rays' } },
      { vi: 'hai tia đối nhau', en: 'opposite rays' },
      { vi: 'hai góc kề bù', en: 'adjacent supplementary angles', note: { vi: 'sách tiếng Anh gọi là linear pair', en: 'also called a linear pair' } },
      { vi: 'hai góc bù nhau', en: 'supplementary angles', note: { vi: 'tổng 180°, không cần kề nhau', en: 'sum 180°, they need not be adjacent' } },
      { vi: 'hai góc đối đỉnh', en: 'vertical angles', note: { vi: 'còn gọi là vertically opposite angles', en: 'also called vertically opposite angles' } },
      { vi: 'hai đường thẳng cắt nhau', en: 'intersecting lines' },
      { vi: 'tia phân giác của một góc', en: 'angle bisector', note: { vi: 'tia nằm giữa hai cạnh, chia góc thành hai góc bằng nhau', en: 'a ray between the sides that splits the angle into two equal angles' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-11-30',
        title: { vi: 'Hai góc kề bù', en: 'Adjacent supplementary angles' },
        url: 'https://www.youtube.com/watch?v=svUvQ5yvIEk' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-11-30',
        title: { vi: 'Hai góc đối đỉnh', en: 'Vertically opposite angles' },
        url: 'https://www.youtube.com/watch?v=N8NfhlCwaio' },
      { kind: 'video', lang: 'en', source: 'Khan Academy', verified: '2026-11-30',
        title: { vi: 'Góc đối đỉnh và góc kề bù', en: 'Vertical angles and linear pairs' },
        url: 'https://www.youtube.com/watch?v=vAlazPPFlyY' }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: { vi: 'Con cầm cái kéo cắt giấy. Hai tay cầm ở phía con, hai lưỡi kéo ở phía bên kia chốt. Con khép tay cầm thì lưỡi kéo khép lại, mở tay cầm thì lưỡi kéo mở ra. Bây giờ con mở hai tay cầm rộng thêm đúng 10°.', en: 'You hold scissors to cut paper. The two handles are on your side, the two blades are on the far side of the pivot. Squeeze the handles and the blades close; open the handles and the blades open. Now you open the handles exactly 10° wider than before.' },
        figure: { svg: figScissors, alt: { vi: 'Cái kéo vẽ như hai đường thẳng bắt chéo nhau tại chốt: hai tay cầm bên trái tạo một góc, hai lưỡi bên phải tạo một góc.', en: 'Scissors drawn as two lines crossing at the pivot: the handles on the left make one angle, the blades on the right make another.' } },
        prompt: { vi: 'Hai lưỡi kéo sẽ mở rộng thêm bao nhiêu?', en: 'By how much do the blades open wider?' },
        options: [
          { text: { vi: 'Nhiều hơn 10°, vì đầu lưỡi kéo ở xa chốt nên "phóng đại" lên.', en: 'More than 10°, because the blade tips are far from the pivot and "magnify" the motion.' } },
          { text: { vi: 'Đúng 10°, bằng với góc tay cầm mở thêm.', en: 'Exactly 10°, the same as the handles.' } },
          { text: { vi: 'Ít hơn 10°, vì lưỡi kéo ngắn hơn phần tay cầm.', en: 'Less than 10°, because the blades are shorter than the handle part.' } }
        ],
        answer: 1,
        reveal: { vi: 'Hai tay cầm và hai lưỡi kéo nằm trên hai đường thẳng cắt nhau ở chốt. Góc giữa hai tay cầm và góc giữa hai lưỡi là hai góc **đối đỉnh**, và hai góc đối đỉnh luôn bằng nhau. Cạnh dài hay ngắn thì góc cũng không đổi. Hôm nay con sẽ tự thấy vì sao điều này đúng với mọi cặp đường thẳng cắt nhau, không riêng gì cái kéo.', en: 'The handles and the blades lie on two lines that cross at the pivot. The angle between the handles and the angle between the blades are **vertical angles**, and vertical angles are always equal. The length of the sides does not change the angle. Today you will see why this holds for any two crossing lines, not just scissors.' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Hai đường thẳng AC và BD cắt nhau tại O. Con **kéo điểm B** (hoặc dùng thanh trượt) để xoay đường BD. Hai góc **cùng màu** là một cặp. Thanh dài ở dưới cho con thấy hai góc kề nhau ghép lại thế nào. Hãy thử mọi thứ trước khi trả lời.', en: 'Lines AC and BD cross at O. **Drag point B** (or use the slider) to turn line BD. Two angles of the **same colour** form a pair. The long bar below shows how two neighbouring angles fit together. Try everything before you answer.' },
        widget: 'm7-angles/crossing',
        tasks: [
          { id: 'sum', auto: true, text: { vi: 'Xoay BD sang ít nhất 3 vị trí mới, cách nhau từ 10° trở lên. Mỗi lần, nhìn thanh 180°: hai góc kề nhau cộng lại bằng bao nhiêu?', en: 'Turn BD to at least 3 new positions, at least 10° apart. Each time, look at the 180° bar: what do two neighbouring angles add up to?' } },
          { id: 'spin', auto: true, text: { vi: 'Bấm "Xoay nửa vòng quanh O". Hai hình mờ rơi vào đâu? Điều đó nói gì về hai góc đối đỉnh?', en: 'Press "Half-turn about O". Where do the two faint shapes land? What does that say about vertical angles?' } },
          { id: 'predict', auto: true, text: { vi: 'Bấm "Thử thách". Máy cho trước góc AOB. Con đoán ba góc còn lại mà không nhìn số, rồi bấm Kiểm tra.', en: 'Press "Challenge". Given angle AOB, predict all three other angles without seeing numbers, then press Check.' } },
          { id: 'right', auto: true, text: { vi: 'Xoay để một góc đúng 90°. Ba góc còn lại là bao nhiêu? Con đoán được trước không?', en: 'Turn until one angle is exactly 90°. What are the other three? Could you have guessed?' } }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: { vi: '**Góc** là hai tia chung gốc, gốc là **đỉnh**. Đo góc bằng **độ**; nửa vòng là 180°. Hai cạnh trên cùng một đường thẳng, về hai phía của đỉnh, là **hai tia đối nhau** và tạo **góc bẹt** 180°.', en: 'An **angle** is two rays from one point, the **vertex**. We measure it in **degrees**; a half-turn is 180°. Two sides on one line, on either side of the vertex, are **opposite rays** and make a **straight angle** of 180°.' } },
          { type: 'figure', svg: figStraight,
            alt: { vi: 'Đường thẳng AC đi qua O. Tia OB chia góc bẹt AOC thành hai góc: AOB màu xanh và BOC màu cam.', en: 'Line AC passes through O. Ray OB splits the straight angle AOC into two angles: AOB in blue and BOC in orange.' },
            caption: { vi: 'Tia OB chia góc bẹt thành hai phần.', en: 'Ray OB cuts the straight angle into two parts.' } },
          { type: 'chain', title: { vi: 'Vì sao hai góc kề nhau cộng lại được 180°?', en: 'Why do two neighbouring angles add up to 180°?' }, items: [
            { svg: picShare, alt: { vi: 'Góc AOB màu xanh và góc BOC màu cam nằm sát nhau, chung cạnh OB tô xanh lá.', en: 'Angle AOB in blue and angle BOC in orange sit side by side, sharing side OB in green.' },
              text: { vi: 'AOB và BOC **chung cạnh OB**: chúng nằm sát nhau, không chồng lên nhau.', en: 'AOB and BOC **share side OB**: they sit side by side without overlapping.' } },
            { svg: picStraight, alt: { vi: 'Đường thẳng AC tô tím, cung nửa vòng ghi 180°: A, O, C thẳng hàng, tạo góc bẹt AOC.', en: 'Line AC in purple with a half-turn arc marked 180°: A, O, C lie on one line and make the straight angle AOC.' },
              text: { vi: 'Hai cạnh còn lại OA, OC là **hai tia đối nhau**: A, O, C thẳng hàng, tạo **góc bẹt** AOC = 180°.', en: 'The other sides, OA and OC, are **opposite rays**: A, O, C are on one line, making the **straight angle** AOC = 180°.' } },
            { svg: picLinear, alt: { vi: 'Góc AOB = 52° và góc BOC = 128° lấp đầy góc bẹt: 52° + 128° = 180°.', en: 'Angle AOB = 52° and angle BOC = 128° fill the straight angle: 52° + 128° = 180°.' },
              text: { vi: 'OB chỉ chia góc bẹt làm hai, không thêm, không bớt: AOB + BOC = 180°. Đó là **hai góc kề bù**.', en: 'OB only splits the straight angle in two, adding and losing nothing: AOB + BOC = 180°. They are **adjacent supplementary angles**.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"Hai góc cộng lại 180° thì là kề bù."** Chưa chắc. Góc 100° vẽ ở nhà và góc 80° ở sân trường **bù nhau** (tổng 180°) nhưng không kề nhau, không ghép thành góc bẹt. Kề bù cần cả hai: **kề nhau** và **tổng 180°**.', en: '**"Two angles that add to 180° are a linear pair."** Not necessarily. A 100° angle drawn at home and an 80° angle drawn in the school yard are **supplementary** (sum 180°), but they are not neighbours, so they do not fill a straight angle. A linear pair needs both: **adjacent** and **sum 180°**.' } },
          { type: 'check', question: { id: 'c-adj', type: 'mcq',
            prompt: { vi: 'Ba điểm x, O, x\' thẳng hàng (O ở giữa). Tia Om nằm ở một phía của đường thẳng và góc xOm = 72°. Góc mOx\' bằng bao nhiêu?', en: 'Points x, O, x\' are on one line (O in the middle). Ray Om lies on one side of the line and angle xOm = 72°. What is angle mOx\'?' },
            options: [
              { text: { vi: '108° (180° − 72°)', en: '108° (180° − 72°)' }, correct: true, feedback: { vi: 'xOm và mOx\' chung cạnh Om, còn Ox và Ox\' là hai tia đối nhau, nên hai góc kề bù: 72° + 108° = 180°.', en: 'xOm and mOx\' share side Om, and Ox and Ox\' are opposite rays, so they are a linear pair: 72° + 108° = 180°.' } },
              { text: { vi: '72° (bằng góc xOm)', en: '72° (same as angle xOm)' }, feedback: { vi: 'Hai góc này không đối đỉnh, mà kề nhau. Nếu cả hai cùng 72° thì chúng chỉ chiếm 144°, chưa lấp đầy nửa vòng 180°.', en: 'These two angles are not vertical; they are neighbours. If both were 72° they would fill only 144°, not the half-turn of 180°.' } },
              { text: { vi: '18° (90° − 72°)', en: '18° (90° − 72°)' }, feedback: { vi: 'Con đã lấy 90° trừ 72°. Nhưng ở đây hai góc ghép thành góc bẹt (180°), không phải góc vuông (90°).', en: 'That is 90° − 72°. But here the two angles fill a straight angle (180°), not a right angle (90°).' } }
            ],
            explain: { vi: 'Kề bù nghĩa là ghép thành góc bẹt, nên phần còn lại luôn là 180° trừ góc đã biết.', en: 'A linear pair fills a straight angle, so the rest is always 180° minus the known angle.' } } },
          { type: 'text', text: { vi: 'Hai đường thẳng cắt nhau tại O: OA đối OC, OB đối OD. AOB và COD nằm đối diện nhau qua O, mỗi cạnh góc này là tia đối của một cạnh góc kia. Đó là **hai góc đối đỉnh**.', en: 'Two lines cross at O: OA is opposite OC, OB is opposite OD. AOB and COD face each other across O, and each side of one is the opposite ray of a side of the other. They are **vertical angles**.' } },
          { type: 'chain', title: { vi: 'Vì sao hai góc đối đỉnh bằng nhau?', en: 'Why are vertical angles equal?' }, items: [
            { svg: picThird, alt: { vi: 'Hai đường thẳng AC và BD cắt nhau tại O. Góc BOC tô cam nằm giữa hai góc AOB và COD, hai góc này có dấu hỏi.', en: 'Lines AC and BD cross at O. Angle BOC in orange sits between angles AOB and COD, which are marked with question marks.' },
              text: { vi: 'Nhìn góc thứ ba **BOC**, nằm giữa AOB và COD.', en: 'Look at a third angle, **BOC**, between AOB and COD.' } },
            { svg: picStepA, alt: { vi: 'Góc AOB (xanh) và BOC (cam) ghép thành góc bẹt trên đường AC: AOB = 180° − BOC.', en: 'Angles AOB (blue) and BOC (orange) fill the straight angle on line AC: AOB = 180° − BOC.' },
              text: { vi: 'AOB và BOC kề bù (lấp đầy góc bẹt AOC), nên AOB = 180° − BOC.', en: 'AOB and BOC are a linear pair (they fill the straight angle AOC), so AOB = 180° − BOC.' } },
            { svg: picStepC, alt: { vi: 'Góc COD (xanh) và BOC (cam) ghép thành góc bẹt trên đường BD: COD = 180° − BOC.', en: 'Angles COD (blue) and BOC (orange) fill the straight angle on line BD: COD = 180° − BOC.' },
              text: { vi: 'COD và BOC cũng kề bù (chung cạnh OC; OB, OD là hai tia đối nhau), nên COD = 180° − BOC.', en: 'COD and BOC are a linear pair too (they share side OC; OB and OD are opposite rays), so COD = 180° − BOC.' } },
            { svg: picEqual, alt: { vi: 'Hai góc đối đỉnh AOB và COD cùng tô xanh: AOB = COD.', en: 'The vertical angles AOB and COD, both in blue: AOB = COD.' },
              text: { vi: 'Hai góc cùng bằng 180° − BOC, nên **AOB = COD**. Không đo gì cả, và đúng với mọi góc BOC.', en: 'Both equal 180° − BOC, so **AOB = COD**. We measured nothing, and it works for every angle BOC.' } }
          ] },
          { type: 'figure', svg: figProof,
            alt: { vi: 'Hai đường thẳng cắt nhau tại O. Góc BOC màu cam kề bù với cả AOB và COD (màu xanh). Ba ô bên phải: AOB và BOC kề bù; COD và BOC kề bù; vậy AOB bằng COD.', en: 'Two lines cross at O. The orange angle BOC is supplementary to both AOB and COD (blue). Three boxes on the right: AOB and BOC supplementary; COD and BOC supplementary; so AOB equals COD.' },
            caption: { vi: 'Góc cam là "người trung gian".', en: 'The orange angle is the "go-between".' } },
          { type: 'check', question: { id: 'c-proof', type: 'order',
            prompt: { vi: 'Sắp xếp các bước lập luận cho đúng thứ tự để chứng minh AOB = COD, bắt đầu từ bước xét góc AOB.', en: 'Put the steps in the right order to show that AOB = COD, starting with the step about AOB.' },
            items: [
              { text: { vi: 'AOB kề bù với BOC, nên AOB = 180° − BOC.', en: 'AOB and BOC are a linear pair, so AOB = 180° − BOC.' } },
              { text: { vi: 'COD cũng kề bù với BOC, nên COD = 180° − BOC.', en: 'COD and BOC are also a linear pair, so COD = 180° − BOC.' } },
              { text: { vi: 'Hai góc cùng bằng 180° − BOC, nên AOB = COD.', en: 'Both equal 180° − BOC, so AOB = COD.' } }
            ],
            wrongFeedback: { vi: 'Con thử nghĩ xem. Trước hết ta cần hai điều "cùng bằng một số", rồi mới kết luận hai góc bằng nhau. Kết luận luôn đứng cuối.', en: 'Think: first we need two facts saying "equal to the same number", and only then can we conclude they are equal. The conclusion comes last.' },
            explain: { vi: 'Hai thứ cùng bằng một thứ thứ ba thì bằng nhau. Đó là cách suy luận quen thuộc trong hình học.', en: 'Two things that are both equal to a third thing are equal to each other. This is a basic move in geometry.' } } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Hai góc bằng nhau và chung đỉnh thì đối đỉnh."** Sai. Hai nan quạt giấy cạnh nhau tạo hai góc 40° chung đỉnh O, nhưng chúng kề nhau. Đối đỉnh cần **cạnh này là tia đối của cạnh kia**, không chỉ cần bằng nhau.', en: '**"Equal angles with the same vertex are vertical."** Wrong. Two neighbouring slats of a paper fan make two 40° angles at O, but they are neighbours. Vertical angles need **each side to be the opposite ray of a side of the other**, not just equal size.' } },
          { type: 'figure', svg: figArms,
            alt: { vi: 'Hai góc cùng 40°: một góc vẽ với hai cạnh dài, một góc vẽ với hai cạnh ngắn.', en: 'Two angles of 40°: one drawn with long sides, one with short sides.' },
            caption: { vi: 'Cạnh vẽ dài hay ngắn thì góc cũng không to hơn hay nhỏ đi. Cạnh là một tia, kéo dài mãi.', en: 'Long or short drawn sides do not change the angle. A side is a ray that goes on forever.' } },
          { type: 'callout', kind: 'model', text: { vi: 'Hình vẽ chỉ là một ví dụ. Thước đo góc chỉ cho số gần đúng (lệch vài độ là thường). Lập luận kề bù thì **đúng cho mọi hình**. Kéo thật gần đúng là hai thanh cứng quay quanh chốt.', en: 'A drawing is only one example. A protractor gives approximate values (a few degrees off is normal). The linear-pair argument is **true for every picture**. Real scissors are roughly two rigid bars turning about the pivot.' } },
          { type: 'chain', title: { vi: 'Tia phân giác chia đôi một góc', en: 'Angle bisector: cutting an angle in half' }, items: [
            { svg: picFold, alt: { vi: 'Tờ giấy hình góc được gấp đôi, nếp gấp nét đứt đi từ đỉnh, nằm giữa hai cạnh.', en: 'A paper angle folded in half; the dashed crease runs from the vertex between the two sides.' },
              text: { vi: 'Gấp tờ giấy hình góc cho hai cạnh trùng nhau. Nếp gấp là một tia từ đỉnh, nằm giữa hai cạnh.', en: 'Fold a paper angle so its two sides land on each other. The crease is a ray from the vertex, between the sides.' } },
            { svg: picBisect, alt: { vi: 'Góc xOy = 70°, tia Ot chia nó thành hai góc 35°.', en: 'Angle xOy = 70°; ray Ot splits it into two 35° angles.' },
              text: { vi: 'Hai nửa trùng khít nên **bằng nhau**: nếp gấp là **tia phân giác**. xOy = 70° thì xOt = tOy = 35°.', en: 'The halves match exactly, so they are **equal**: the crease is the **angle bisector**. If xOy = 70°, then xOt = tOy = 35°.' } },
            { svg: picHalfStraight, alt: { vi: 'Góc bẹt 180° có tia phân giác vuông góc với đường thẳng, chia thành hai góc 90°.', en: 'A 180° straight angle; its bisector is perpendicular to the line and makes two 90° angles.' },
              text: { vi: 'Góc bẹt cũng có phân giác: mỗi nửa 90°, nên nó vuông góc với đường thẳng. Mỗi góc chỉ có **một** tia phân giác.', en: 'A straight angle has a bisector too: each half is 90°, so it is perpendicular to the line. Every angle has exactly **one** bisector.' } }
          ] },
          { type: 'callout', kind: 'real', text: { vi: 'Kéo, ghế xếp chữ X, kìm, cầu thang xếp: đều là hai thanh cắt nhau. Một góc mở thêm bao nhiêu thì góc đối đỉnh của nó mở thêm đúng bấy nhiêu. Vì thế lưỡi kéo mở thêm đúng bằng tay cầm.', en: 'Scissors, an X-shaped folding chair, pliers, a folding ladder: all are two crossing bars. Open one angle by some amount and its vertical partner opens by exactly as much. That is why the blades open exactly as much as the handles.' } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: { vi: 'Sơ đồ: giữa là hai đường thẳng cắt nhau tạo các góc 52° và 128°. Bốn nhánh: kề bù, 52° + 128° = 180°; đối đỉnh, hai góc 52° bằng nhau; phân giác chia góc 70° thành hai góc 35°; một góc vuông thì cả bốn góc vuông.', en: 'Map: in the middle two crossing lines make angles of 52° and 128°. Four branches: linear pair, 52° + 128° = 180°; vertical angles, two equal 52° angles; a bisector splits 70° into two 35° angles; one right angle makes all four right angles.' },
          caption: { vi: 'Cả bài trong một hình.', en: 'The whole lesson in one picture.' } },
        keyPoints: [
          { svg: picLinear, alt: { vi: 'Hai góc kề bù 52° và 128° lấp đầy góc bẹt.', en: 'A linear pair, 52° and 128°, fills a straight angle.' },
            text: { vi: 'Kề bù: chung một cạnh, hai cạnh kia đối nhau, tổng 180°.', en: 'Linear pair: one shared side, opposite outer sides, sum 180°.' } },
          { svg: picEqual, alt: { vi: 'Hai góc đối đỉnh AOB và COD tô cùng màu.', en: 'The vertical angles AOB and COD in the same colour.' },
            text: { vi: 'Hai góc đối đỉnh luôn bằng nhau.', en: 'Vertical angles are always equal.' } },
          { svg: picThird, alt: { vi: 'Góc BOC nằm giữa AOB và COD.', en: 'Angle BOC sits between AOB and COD.' },
            text: { vi: 'Vì sao: cả hai cùng kề bù với góc thứ ba BOC.', en: 'Why: both form a linear pair with the third angle BOC.' } },
          { svg: picFanCard, alt: { vi: 'Hai góc 40° kề nhau trong chiếc quạt, chung đỉnh nhưng không đối đỉnh.', en: 'Two neighbouring 40° angles in a fan: same vertex, but not vertical.' },
            text: { vi: 'Bằng nhau, chung đỉnh chưa chắc đối đỉnh; tổng 180° chưa chắc kề bù.', en: 'Equal with one vertex is not always vertical; sum 180° is not always a linear pair.' } },
          { svg: picBisect, alt: { vi: 'Tia Ot chia góc 70° thành hai góc 35°.', en: 'Ray Ot splits 70° into two 35° angles.' },
            text: { vi: 'Tia phân giác chia góc thành hai góc bằng nhau.', en: 'The bisector splits an angle into two equal angles.' } },
          { svg: picRight, alt: { vi: 'Hai đường thẳng vuông góc tạo bốn góc 90°.', en: 'Two perpendicular lines make four 90° angles.' },
            text: { vi: 'Một góc vuông thì cả bốn góc đều vuông.', en: 'One right angle means all four are right angles.' } }
        ],
        links: [
          { lesson: 'm7-parallel', note: { vi: 'Bài sau dùng kề bù và đối đỉnh để tìm góc so le trong, góc đồng vị.', en: 'The next lesson uses linear pairs and vertical angles to find alternate and corresponding angles.' } }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-sort', type: 'classify', kind: 'explain',
            prompt: { vi: 'Xếp mỗi mô tả vào đúng nhóm.', en: 'Put each description in the right group.' },
            buckets: [
              { id: 'adj', label: { vi: 'Kề bù', en: 'Linear pair' } },
              { id: 'vert', label: { vi: 'Đối đỉnh', en: 'Vertical' } },
              { id: 'none', label: { vi: 'Cả hai đều không', en: 'Neither' } }
            ],
            items: [
              { text: { vi: 'Hai góc chung cạnh OB; hai cạnh còn lại OA và OC là hai tia đối nhau.', en: 'Two angles share side OB; the other sides OA and OC are opposite rays.' }, bucket: 'adj', feedback: { vi: 'Hai góc chung một cạnh, còn hai cạnh kia ghép thành đường thẳng AC, nên đó là hai góc kề bù.', en: 'One shared side and the other two sides form line AC: a linear pair.' } },
              { text: { vi: 'Hai góc mà hai cạnh của góc này là hai tia đối của hai cạnh góc kia.', en: 'Two angles whose sides are the opposite rays of the other angle\'s sides.' }, bucket: 'vert', feedback: { vi: 'Đúng định nghĩa góc đối đỉnh. Hai góc này đứng đối diện nhau qua đỉnh.', en: 'This is exactly the definition of vertical angles: they face each other across the vertex.' } },
              { text: { vi: 'Hai góc cùng bằng 40° nằm cạnh nhau trong một chiếc quạt giấy.', en: 'Two 40° angles side by side in a paper fan.' }, bucket: 'none', feedback: { vi: 'Chúng bằng nhau và kề nhau, nhưng hai cạnh ngoài không phải tia đối nhau (tổng chỉ 80°), và chúng cũng không đối diện nhau.', en: 'They are equal and neighbours, but their outer sides are not opposite rays (the total is only 80°), and they do not face each other.' } },
              { text: { vi: 'Một góc 100° vẽ trên giấy ở nhà và một góc 80° vẽ ở sân trường.', en: 'A 100° angle drawn on paper at home and an 80° angle drawn in the school yard.' }, bucket: 'none', feedback: { vi: 'Tổng 180° nên chúng bù nhau, nhưng không kề nhau nên không phải kề bù.', en: 'The sum is 180°, so they are supplementary, but they are not neighbours, so not a linear pair.' } },
              { text: { vi: 'Góc ở hai lưỡi kéo và góc ở hai tay cầm (hai bên chốt).', en: 'The angle between the blades and the angle between the handles (on either side of the pivot).' }, bucket: 'vert', feedback: { vi: 'Hai đường thẳng cắt nhau ở chốt, và hai góc này đối diện nhau qua chốt, nên chúng đối đỉnh.', en: 'Two lines cross at the pivot and the two angles face each other across it: vertical.' } },
              { text: { vi: 'Góc xOy và góc yOx\', trong đó xx\' là một đường thẳng và O nằm giữa x và x\'.', en: 'Angle xOy and angle yOx\', where xx\' is a line and O lies between x and x\'.' }, bucket: 'adj', feedback: { vi: 'Hai góc chung cạnh Oy, còn Ox và Ox\' là hai tia đối nhau vì xx\' là đường thẳng, nên chúng kề bù.', en: 'They share side Oy; Ox and Ox\' are opposite because xx\' is a line: a linear pair.' } }
            ],
            explain: { vi: 'Con hãy luôn tự hỏi hai điều. Hai góc có chung cạnh không? Các cạnh còn lại có là tia đối nhau không? Số đo chỉ là hệ quả.', en: 'Always ask two questions: do they share a side, and are the remaining sides opposite rays? The sizes are only a consequence.' } },

          { id: 'p-fan', type: 'mcq', kind: 'find-error',
            figure: { svg: figFan, alt: { vi: 'Chiếc quạt có ba nan OX, OY, OZ. Góc XOY = 40° (xanh) và góc YOZ = 40° (cam), hai góc kề nhau chung cạnh OY.', en: 'A fan with three slats OX, OY, OZ. Angle XOY = 40° (blue) and angle YOZ = 40° (orange), neighbours sharing side OY.' } },
            prompt: { vi: 'Mai nhìn chiếc quạt và nói: "XOY = YOZ = 40° và cùng đỉnh O, nên hai góc này đối đỉnh." Mai sai ở đâu?', en: 'Mai looks at the fan and says: "XOY = YOZ = 40° and they share vertex O, so they are vertical angles." What is wrong?' },
            options: [
              { text: { vi: 'Hai góc này kề nhau, chung cạnh OY, nên không đối đỉnh.', en: 'These angles are neighbours sharing side OY, so they are not vertical.' }, correct: true, feedback: { vi: 'Đúng. Bằng nhau và chung đỉnh chưa đủ. Ở đây OX và OZ không phải tia đối nhau, nên hai góc không đối đỉnh.', en: 'Right. Equal and a shared vertex are not enough. Here OX and OZ are not opposite rays, so the angles are not vertical.' } },
              { text: { vi: 'Mai không sai, vì hai góc bằng nhau và chung đỉnh thì là đối đỉnh.', en: 'Mai is not wrong: equal angles with a shared vertex are vertical.' }, feedback: { vi: 'Chiếc quạt cho thấy điều đó sai, vì hai góc bằng nhau, chung đỉnh mà vẫn đứng cạnh nhau. Khi con xoay hai đường thẳng ở bước 2, các góc đối đỉnh luôn đứng đối diện nhau.', en: 'The fan is a counter-example: equal angles with a shared vertex that still sit side by side. In the lab, vertical angles always faced each other.' } },
              { text: { vi: 'Mai chưa đo bằng thước, nên chưa biết hai góc có thật bằng 40° không.', en: 'Mai has not used a protractor, so she cannot know both are really 40°.' }, feedback: { vi: 'Hình đã cho sẵn hai góc cùng 40°. Lỗi không nằm ở số đo mà ở vị trí hai góc: chúng kề nhau, nên đo kĩ đến đâu cũng không thành đối đỉnh.', en: 'The figure already gives both angles as 40°. The error is not the measurement but the position: they are neighbours, so careful measuring cannot make them vertical.' } },
              { text: { vi: 'Góc nhọn như 40° thì không thể có góc đối đỉnh với nó.', en: 'An acute angle like 40° cannot have a vertical partner.' }, feedback: { vi: 'Góc nào cũng có thể là góc đối đỉnh, từ hơn 0° đến dưới 180°. Điều quyết định là vị trí của các cạnh, không phải độ lớn.', en: 'Any angle greater than 0° and less than 180° can be a vertical angle. What matters is the position of the sides, not the size.' } }
            ],
            explain: { vi: 'Hai góc có đối đỉnh hay không là do **vị trí của các cạnh** (tia đối nhau). Bằng nhau chỉ là hệ quả của vị trí đó, không dùng để nhận ra góc đối đỉnh.', en: 'Being vertical is about the **position of the sides** (opposite rays). Equal size is a consequence of that position, not a test for it.' } },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Hai đường thẳng cắt nhau tạo các góc 30°, 150°, 30°, 150°. Con giữ nguyên một đường và xoay đường kia cho một góc 30° thành 60°. Lúc này bốn góc là gì?', en: 'Two lines cross making angles 30°, 150°, 30°, 150°. You keep one line fixed and turn the other until a 30° angle becomes 60°. What are the four angles now?' },
            options: [
              { text: { vi: '60°, 120°, 60°, 120°', en: '60°, 120°, 60°, 120°' }, correct: true, feedback: { vi: 'Góc đối đỉnh với góc 60° cũng 60°. Hai góc còn lại kề bù với 60° nên mỗi góc 180° − 60° = 120°.', en: 'The vertical partner of the 60° angle is also 60°. The other two are supplementary to 60°, so each is 180° − 60° = 120°.' } },
              { text: { vi: '60°, 150°, 30°, 150°', en: '60°, 150°, 30°, 150°' }, feedback: { vi: 'Nếu một góc tăng mà các góc kề nó không giảm thì tổng quanh O vượt 360°. Hơn nữa góc đối đỉnh với 60° buộc phải 60°.', en: 'If one angle grows and its neighbours do not shrink, the total around O exceeds 360°. Also the vertical partner of 60° is forced to be 60°.' } },
              { text: { vi: '60°, 60°, 60°, 60°', en: '60°, 60°, 60°, 60°' }, feedback: { vi: 'Hai góc kề nhau phải cộng thành 180°. Bốn góc 60° chỉ cộng được 240°, không đủ một vòng 360°.', en: 'Two neighbouring angles must add to 180°. Four 60° angles total only 240°, not a full turn of 360°.' } },
              { text: { vi: '60°, 60°, 150°, 150°', en: '60°, 60°, 150°, 150°' }, feedback: { vi: 'Hai góc 60° này kề nhau chứ không đối đỉnh. Hai góc kề nhau phải bù nhau, nên không thể cùng là 60°.', en: 'Those two 60° angles would be neighbours, not vertical. Neighbours must be supplementary, so they cannot both be 60°.' } }
            ],
            explain: { vi: 'Khi một góc đổi, góc đối đỉnh đổi cùng, và hai góc kề bù đổi ngược lại để tổng vẫn là 180°. Bốn góc quanh O luôn cộng thành 360°.', en: 'When one angle changes, its vertical partner changes with it, and the two linear-pair angles change the other way so the sum stays 180°. The four angles around O always total 360°.' } },

          { id: 'p-total', type: 'mcq', kind: 'predict',
            prompt: { vi: 'Hai đường thẳng cắt nhau tại O. Con cộng cả bốn góc quanh O lại. Dự đoán kết quả trước khi tính.', en: 'Two lines cross at O. You add up all four angles around O. Predict the result before calculating.' },
            options: [
              { text: { vi: '360°, không phụ thuộc hai đường nghiêng thế nào', en: '360°, no matter how the lines are tilted' }, correct: true, feedback: { vi: 'Ghép thành hai cặp kề bù thì 180° + 180° = 360°, đúng một vòng quanh O. Con cũng thấy điều này khi xoay đường BD.', en: 'Pair them as two linear pairs: 180° + 180° = 360°, exactly one full turn around O. You can see this as you turn line BD.' } },
              { text: { vi: '180°', en: '180°' }, feedback: { vi: '180° chỉ là tổng của **một** cặp kề bù (nửa vòng). Bốn góc quanh O phủ kín cả vòng quanh điểm O.', en: '180° is the sum of ONE linear pair (a half-turn). The four angles cover the whole way around O.' } },
              { text: { vi: 'Thay đổi, bé khi hai đường gần vuông góc, lớn khi chúng lệch nhau nhiều', en: 'It changes: smaller when the lines are nearly perpendicular, larger when they are very slanted' }, feedback: { vi: 'Khi xoay BD, hai góc tăng thì hai góc kia giảm đúng bấy nhiêu, nên tổng giữ nguyên. Tổng quanh một điểm không đổi.', en: 'When you turn BD, two angles grow and the other two shrink by exactly as much, so the total stays the same. The total around a point is fixed.' } }
            ],
            explain: { vi: 'Quanh một điểm luôn đủ một vòng 360°. Hai đường cắt nhau chỉ chia vòng đó thành bốn phần, tổng vẫn không đổi.', en: 'There is always one full turn of 360° around a point. Crossing lines only cut it into four parts without changing the total.' } },

          { id: 'p-measure', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Tuấn vẽ hai đường cắt nhau, đo thấy AOB = 50° và COD = 50°, rồi kết luận: "Vậy đã chứng minh hai góc đối đỉnh luôn bằng nhau." Lan nói: "Chưa chứng minh được." Ai đúng?', en: 'Tuan draws two crossing lines, measures AOB = 50° and COD = 50°, and concludes: "So I have proved that vertical angles are always equal." Lan says: "That is not a proof." Who is right?' },
            options: [
              { text: { vi: 'Lan đúng, vì đo chỉ cho biết một hình, muốn chắc cho mọi hình phải lập luận.', en: 'Lan is right: measuring tells about one drawing; to be sure about all drawings we must reason.' }, correct: true, feedback: { vi: 'Đúng. Một phép đo không cho ta biết các hình khác, và thước có thể lệch vài độ. Lập luận mới bao quát mọi trường hợp.', en: 'Right. One measurement says nothing about other drawings, and the protractor can be off by a few degrees. A reasoned argument covers every case.' } },
              { text: { vi: 'Tuấn đúng, vì đo ra hai góc bằng nhau là chứng minh xong, không cần gì thêm.', en: 'Tuan is right: two equal measurements finish the proof, nothing more needed.' }, feedback: { vi: 'Hai số đo bằng nhau chỉ là một ví dụ. Có thể hình này trùng hợp, hoặc ta làm tròn. Ví dụ không thể thay cho chứng minh.', en: 'Two equal measurements are one example. This drawing could be a coincidence, or we may have rounded. An example is not a proof.' } },
              { text: { vi: 'Lan chưa đúng hẳn, vì chỉ cần đo thêm 100 hình nữa là thành chứng minh.', en: 'Lan is not quite right: measuring 100 more drawings would make it a proof.' }, feedback: { vi: '100 hình đo vẫn chỉ là 100 ví dụ, còn vô số hình khác chưa vẽ. Chứng minh phải đúng với mọi hình.', en: '100 drawings are still just 100 examples, and there are endless drawings not yet made. A proof must work for every drawing.' } },
              { text: { vi: 'Tuấn đúng nếu thước đo của bạn ấy chính xác tuyệt đối, không sai chút nào.', en: 'Tuan is right if his protractor is perfectly accurate, with no error at all.' }, feedback: { vi: 'Dù thước chính xác tuyệt đối thì đó vẫn chỉ là một hình. Hình khác thì sao? Chỉ lập luận mới trả lời được cho mọi hình.', en: 'Even a perfect protractor still measures only one drawing. What about the other drawings? Only reasoning answers for all of them.' } }
            ],
            explain: { vi: 'Đo giúp con **nghi** ra một quy luật, lập luận giúp con **chắc chắn** nó đúng. Cả hai đều cần.', en: 'Measuring helps you **suspect** a rule; reasoning makes you **sure** it holds. You need both.' } },

          { id: 'p-compute', type: 'numeric', kind: 'compute',
            figure: { svg: figCross(35, '35°'), alt: { vi: 'Hai đường thẳng AC và BD cắt nhau tại O, góc AOB = 35°.', en: 'Lines AC and BD cross at O; angle AOB = 35°.' } },
            prompt: { vi: 'Hai đường thẳng cắt nhau tại O và AOB = 35°. Tính góc BOC (đơn vị độ).', en: 'Two lines cross at O and AOB = 35°. Find angle BOC (in degrees).' },
            answer: 145, tolerance: 0, unit: { vi: 'độ', en: 'degrees' },
            commonErrors: [
              { value: 55, feedback: { vi: 'Con lấy 90° trừ 35°. Nhưng BOC và AOB ghép thành góc bẹt (180°), không phải góc vuông (90°).', en: 'You did 90° − 35°. But BOC and AOB make a straight angle (180°), not a right angle (90°).' } },
              { value: 35, feedback: { vi: 'BOC không đối đỉnh với AOB mà kề bù với nó. Góc đối đỉnh với AOB là COD.', en: 'BOC is not vertical to AOB; it is supplementary to it. The vertical partner of AOB is COD.' } },
              { value: 325, feedback: { vi: 'Con lấy 360° trừ 35°. Nhưng BOC và AOB chỉ ghép thành nửa vòng (180°), không phải cả vòng.', en: 'You did 360° − 35°. But BOC and AOB make only a half-turn (180°), not a full turn.' } }
            ],
            wrongFeedback: { vi: 'BOC và AOB là hai góc kề bù, ghép thành góc bẹt. Vậy BOC = 180° trừ góc đã biết.', en: 'BOC and AOB are a linear pair making a straight angle. So BOC = 180° minus the known angle.' },
            explain: { vi: 'BOC = 180° − 35° = 145°. Và góc đối đỉnh với BOC là DOA cũng 145°.', en: 'BOC = 180° − 35° = 145°. Its vertical partner DOA is also 145°.' } },

          { id: 'p-bisect', type: 'numeric', kind: 'compute',
            figure: { svg: figBisect, alt: { vi: 'Góc xOy = 76°, tia Ot nằm giữa hai cạnh và chia góc thành hai góc bằng nhau.', en: 'Angle xOy = 76°; ray Ot lies between the sides and splits the angle into two equal angles.' } },
            prompt: { vi: 'Góc xOy = 76° và Ot là tia phân giác của nó. Tính góc xOt (đơn vị độ).', en: 'Angle xOy = 76° and Ot is its bisector. Find angle xOt (in degrees).' },
            answer: 38, tolerance: 0, unit: { vi: 'độ', en: 'degrees' },
            commonErrors: [
              { value: 76, feedback: { vi: 'Đó là cả góc xOy. Tia phân giác chia góc làm hai phần bằng nhau, nên xOt chỉ là một phần.', en: 'That is the whole angle xOy. The bisector splits it into two equal parts, so xOt is only one part.' } },
              { value: 104, feedback: { vi: 'Con đã lấy 180° trừ 76°. Nhưng ở đây hai góc không ghép thành góc bẹt. Ta đang chia đôi góc 76°.', en: 'You did 180° − 76°. But nothing makes a straight angle here; we are cutting the 76° angle in half.' } },
              { value: 152, feedback: { vi: 'Con đã nhân đôi. Chia đôi một góc thì mỗi phần nhỏ hơn góc ban đầu, không lớn hơn.', en: 'You doubled it. Cutting an angle in half makes each part smaller than the original, not bigger.' } }
            ],
            wrongFeedback: { vi: 'Phân giác chia góc làm hai góc bằng nhau, nên xOt = góc xOy chia 2.', en: 'The bisector splits the angle into two equal angles, so xOt = angle xOy divided by 2.' },
            explain: { vi: 'xOt = 76° : 2 = 38°, và tOy cũng 38°. Hai góc nhỏ cộng lại phải ra góc lớn: 38° + 38° = 76°.', en: 'xOt = 76° : 2 = 38°, and tOy is also 38°. The two small angles must add up to the big one: 38° + 38° = 76°.' } },

          { id: 'p-multi', type: 'multi', kind: 'explain',
            prompt: { vi: 'Hai đường thẳng AC và BD cắt nhau tại O, biết AOB = 70°. Chọn **tất cả** khẳng định đúng.', en: 'Lines AC and BD cross at O and AOB = 70°. Choose **all** the true statements.' },
            options: [
              { text: { vi: 'COD = 70°, vì đối đỉnh với AOB', en: 'COD = 70°, because it is vertical to AOB' }, correct: true, feedback: { vi: 'Đúng, hai góc đối đỉnh thì bằng nhau.', en: 'True: vertical angles are equal.' } },
              { text: { vi: 'BOC = 110°, vì kề bù với AOB', en: 'BOC = 110°, because it is supplementary to AOB' }, correct: true, feedback: { vi: 'Đúng, vì 180° − 70° = 110°.', en: 'True: 180° − 70° = 110°.' } },
              { text: { vi: 'DOA = 110°, vì đối đỉnh với BOC', en: 'DOA = 110°, because it is vertical to BOC' }, correct: true, feedback: { vi: 'Đúng, vì DOA đối đỉnh với BOC = 110° nên cũng bằng 110°.', en: 'True: DOA is vertical to BOC = 110°, so it is 110° too.' } },
              { text: { vi: 'BOC = 70°, vì hai góc ở trên đường thẳng AC bằng nhau', en: 'BOC = 70°, because the two angles above line AC are equal' }, feedback: { vi: 'Hai góc cạnh nhau trên một đường thẳng chỉ bằng nhau khi mỗi góc 90°. Ở đây chúng cộng thành 180°, mà 70° + 70° = 140°.', en: 'Two neighbours on a line are equal only when each is 90°. Here they add to 180°, but 70° + 70° = 140°.' } },
              { text: { vi: 'AOB + COD = 180°, vì hai góc này bù nhau', en: 'AOB + COD = 180°, because these two angles are supplementary' }, feedback: { vi: 'AOB và COD là đối đỉnh, mỗi góc 70°, tổng 140°. Cặp kề bù luôn cộng thành 180°, còn cặp đối đỉnh này thì không.', en: 'AOB and COD are vertical, each 70°, total 140°. A linear pair always adds to 180°; this vertical pair does not.' } }
            ],
            explain: { vi: 'Biết một góc là suy ra cả bốn: hai góc 70° (đối đỉnh) và hai góc 110° (kề bù với 70°, và đối đỉnh với nhau).', en: 'One angle gives all four: two 70° angles (vertical) and two 110° angles (supplementary to 70°, and vertical to each other).' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Quanh con có rất nhiều đường thẳng cắt nhau, như cái kéo, kìm, ghế xếp, cổng sắt có thanh chéo. Hãy dùng hai điều con vừa học để tính góc mà không cần đo.', en: 'Crossing lines are everywhere around you: scissors, pliers, folding chairs, gates with crossed bars. Use the two facts you just learned to work out angles without measuring.' },
        figure: { svg: figChair, alt: { vi: 'Ghế xếp chữ X: hai thanh gỗ bắt chéo nhau tại chốt. Góc giữa hai chân ghế phía dưới là 56°; góc giữa hai thanh phía trên chốt cần tìm.', en: 'An X-shaped folding chair: two wooden bars cross at the pivot. The angle between the legs below is 56°; the angle between the bars above the pivot is unknown.' } },
        questions: [
          { id: 'a-chair', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Chiếc ghế xếp chữ X có hai chân bắt chéo, góc giữa hai chân phía dưới chốt là 56°. Góc giữa hai thanh phía trên chốt (chỗ đỡ mặt ghế) là bao nhiêu?', en: 'The X-shaped folding chair has crossed legs, and the angle between the legs below the pivot is 56°. What is the angle between the bars above the pivot (under the seat)?' },
            options: [
              { text: { vi: '56°', en: '56°' }, correct: true, feedback: { vi: 'Hai góc này đối diện nhau qua chốt nên đối đỉnh, tức là bằng nhau.', en: 'These two angles face each other across the pivot, so they are vertical: equal.' } },
              { text: { vi: '124°', en: '124°' }, feedback: { vi: '124° là góc bên cạnh (kề bù với 56°). Góc phía trên chốt không kề mà đối diện với góc 56°.', en: '124° is the side angle (supplementary to 56°). The angle above the pivot does not neighbour the 56° angle; it faces it.' } },
              { text: { vi: '34°', en: '34°' }, feedback: { vi: 'Con lấy 90° trừ 56°. Không có góc vuông nào trong bài này, nên không có lí do gì để lấy 90° trừ đi.', en: 'You did 90° − 56°. There is no right angle here, so subtracting from 90° has no basis.' } }
            ],
            explain: { vi: 'Hai thanh bắt chéo luôn cho hai cặp góc đối đỉnh. Biết một góc là biết cả bốn.', en: 'Two crossed bars always give two pairs of vertical angles. Knowing one angle gives all four.' } },

          { id: 'a-scissors', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Con mở hai tay cầm của kéo thành góc 30°. Khi đó góc giữa hai lưỡi kéo (bên kia chốt) và góc giữa một tay cầm với lưỡi kéo bên cạnh lần lượt là bao nhiêu?', en: 'You open the scissor handles to an angle of 30°. What is the angle between the two blades (the far side of the pivot), and the angle between one handle and the neighbouring blade?' },
            options: [
              { text: { vi: '30° và 150°', en: '30° and 150°' }, correct: true, feedback: { vi: 'Hai lưỡi đối đỉnh với hai tay cầm nên 30°. Một tay cầm và lưỡi bên cạnh kề bù với góc 30° nên 180° − 30° = 150°.', en: 'The blades are vertical to the handles, so 30°. A handle and the neighbouring blade are supplementary to the 30° angle: 180° − 30° = 150°.' } },
              { text: { vi: '30° và 60°', en: '30° and 60°' }, feedback: { vi: '60° không từ đâu ra cả. Hai góc kề nhau trên một đường thẳng phải cộng thành 180°, nên 30° đi với 150°.', en: '60° comes from nowhere. Two neighbours on a line must add to 180°, so 30° goes with 150°.' } },
              { text: { vi: '150° và 150°', en: '150° and 150°' }, feedback: { vi: 'Hai góc bên là 150° nhưng góc giữa hai lưỡi đối đỉnh với góc giữa hai tay cầm, tức là 30°, không phải 150°.', en: 'The two side angles are 150°, but the angle between the blades is vertical to the handles\' 30°, not 150°.' } }
            ],
            explain: { vi: 'Với hai đường thẳng cắt nhau bất kì, hai góc đối đỉnh luôn bằng nhau và hai góc kề nhau luôn bù nhau.', en: 'For any two crossing lines: vertical angles are equal and neighbouring angles are supplementary.' } },

          { id: 'a-measure', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Con dùng thước đo góc đo hai thanh bắt chéo và được 49°, 131°, 50°, 130° (theo thứ tự quanh chốt). Điều này có "mâu thuẫn" với điều đã học không?', en: 'You measure two crossed bars with a protractor and read 49°, 131°, 50°, 130° (in order around the pivot). Does this "contradict" what you learned?' },
            options: [
              { text: { vi: 'Không, đo lệch vài độ là bình thường, thật ra là 50° và 130°.', en: 'No: a few degrees of error is normal; the true values are probably 50° and 130°.' }, correct: true, feedback: { vi: 'Đúng. Mọi phép đo đều có sai số. Lí thuyết nói đối đỉnh bằng nhau và kề nhau cộng 180°, nên ta dùng nó để kiểm tra việc đo, chứ không phải ngược lại.', en: 'Right. Every measurement has error. The theory says vertical angles are equal and neighbours sum to 180°, so we use it to check the measuring, not the other way round.' } },
              { text: { vi: 'Có, đo ra 49° khác 50° nên điều đã học về góc đối đỉnh là sai.', en: 'Yes: 49° differs from 50°, so what we learned about vertical angles is wrong.' }, feedback: { vi: 'Điều đã học được chứng minh bằng lập luận cho mọi hình, nên một lần đo lệch không làm nó sai. Nên nghi ngờ phép đo trước.', en: 'What we learned was proved by reasoning for every drawing, so one slightly-off measurement does not make it wrong. Doubt the measurement first.' } },
              { text: { vi: 'Có, số đo lệch nghĩa là hai thanh không thật sự cắt nhau ở một điểm.', en: 'Yes: uneven readings mean the two bars do not really cross at one point.' }, feedback: { vi: 'Hai thanh bắt chéo ở một chốt thì cắt nhau. Hai số 49° và 50° chỉ lệch 1° do đo, không liên quan việc có cắt hay không.', en: 'Two bars crossed at a pivot do cross. 49° and 50° differ by 1° because of measuring, nothing to do with whether they cross.' } }
            ],
            explain: { vi: 'Thước đo chỉ cho số gần đúng. Còn định lí cho ta quan hệ đúng tuyệt đối (đối đỉnh bằng nhau, kề bù cộng 180°), chứ không cho số đo của từng góc. Khi các số đo lệch nhau chút ít, ta tin định lí và tìm lỗi ở cách đo.', en: 'A protractor gives approximate numbers; a theorem gives exact relations (vertical angles equal, a linear pair sums to 180°), not the size of the angle. When the measurements differ slightly, trust the theorem and look for error in the measuring.' } },
          { id: 'a-bisect', type: 'mcq', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 396\" role=\"img\" aria-label=\"Sơ đồ nối hai góc đối đỉnh với tia phân giác của một góc\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Hai góc đối đỉnh</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Vertical angles</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">∠AOB = ∠COD = 80°</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"137\" font-size=\"22\">Hai đường thẳng cắt nhau</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"160\" font-size=\"18\">Two intersecting lines</text></g><path d=\"M200,184 L200,212 M193,203 L200,212 L207,203\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"218\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"252\" font-size=\"22\">Tia phân giác Ot</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"275\" font-size=\"18\">Angle bisector Ot</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"309\" font-size=\"24\">80° : 2 = 40°</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"341\" font-size=\"22\">Chia góc làm hai phần bằng nhau</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"364\" font-size=\"18\">Splits angle into two halves</text></g></svg>", alt: {"vi":"Kết hợp tính chất góc đối đỉnh bằng nhau và tia phân giác chia đôi góc để tìm số đo.","en":"Combine equal vertical angles with the bisector splitting an angle in half."} },
            prompt: { vi: 'Hai đường thẳng AC và BD cắt nhau tại O, AOB = 80°, tia Ot là phân giác của góc AOB. Tia đối của tia Ot sẽ chia góc COD như thế nào?', en: 'Lines AC and BD cross at O and AOB = 80°. Ray Ot is the bisector of AOB. If you extend Ot to the other side of O, what does the opposite ray do to angle COD?' },
            options: [
              { text: { vi: 'Chia COD thành hai góc 40° bằng nhau', en: 'Splits COD into two equal angles of 40°' }, correct: true, feedback: { vi: 'COD đối đỉnh với AOB nên cũng 80°. Tia đối của Ot tạo với OC và OD hai góc, mỗi góc đối đỉnh với một góc 40°, nên mỗi góc cũng bằng 40°.', en: 'COD is vertical to AOB so it is 80° too. The opposite ray of Ot makes angles with OC and OD that are vertical to the two 40° angles, so each is 40°.' } },
              { text: { vi: 'Chia COD thành hai góc 50° bằng nhau', en: 'Splits COD into two equal angles of 50°' }, feedback: { vi: 'Con đã lấy 100° : 2. Nhưng COD = 80° (đối đỉnh với AOB), nên chia đôi được 40°.', en: 'That is 100° : 2. But COD = 80° (vertical to AOB), so halving gives 40°.' } },
              { text: { vi: 'Chia COD thành hai góc không bằng nhau', en: 'Splits COD into two unequal angles' }, feedback: { vi: 'Hai nửa của AOB bằng nhau (40° và 40°). Xoay nửa vòng quanh O đưa AOB lên COD, nên hai nửa cũng bằng nhau.', en: 'The two halves of AOB are equal (40° and 40°). A half-turn about O carries AOB onto COD, so its two halves are equal too.' } }
            ],
            explain: { vi: 'Hai góc đối đỉnh luôn bằng nhau, nên tia phân giác của một góc, khi kéo dài về phía bên kia, cũng chia đôi góc đối đỉnh với góc đó.', en: 'Vertical angles are equal, so the extended bisector of an angle also bisects its vertical partner.' } }
        ],
        mission: { vi: 'Con lấy hai chiếc đũa hoặc hai cây thước, đặt bắt chéo nhau trên một tờ giấy. Con dùng thước đo góc đo cả bốn góc và ghi lại. Góc của tờ giấy A4 chỉ giúp nhận ra góc vuông, không thay được thước đo. Nếu nhà không có thước đo góc, con gấp tờ giấy sao cho hai cạnh của một góc trùng nhau. Nếp gấp chính là tia phân giác, và con so hai nửa với nhau. Sau đó con xoay một chiếc đi một chút rồi đo lại. Cặp góc nào luôn bằng nhau? Cặp nào luôn cộng thành 180°?', en: 'Take two chopsticks or two rulers and lay them crossed on a sheet of paper. Use a protractor to measure all four angles and write them down (the corner of an A4 sheet only helps you spot a right angle; it cannot replace the protractor). If you have no protractor, fold a sheet so the two sides of an angle land on each other: the crease is the bisector, and you can compare the two halves. Then turn one a little and measure again. Which pairs are always equal? Which always add to 180°?' }
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'straight', front: { vi: 'Góc bẹt là gì? Hai cạnh của nó có đặc điểm gì?', en: 'What is a straight angle? What is special about its sides?' }, back: { vi: 'Góc bẹt bằng 180° (nửa vòng). Hai cạnh của nó là hai tia đối nhau, nằm trên cùng một đường thẳng.', en: 'A straight angle is 180° (a half-turn). Its two sides are opposite rays on one line.' } },
          { id: 'adj-def', front: { vi: 'Hai góc kề bù cần thoả hai điều kiện nào?', en: 'What two conditions make two angles a linear pair?' }, back: { vi: 'Chung một cạnh, và hai cạnh còn lại là hai tia đối nhau. Khi đó tổng của chúng là 180°.', en: 'They share one side, and their other two sides are opposite rays. Then they add up to 180°.' } },
          { id: 'adj-why', front: { vi: 'Vì sao hai góc kề bù cộng lại là 180°?', en: 'Why does a linear pair add up to 180°?' }, back: { vi: 'Hai cạnh ngoài tạo thành góc bẹt (180°), còn cạnh chung chỉ chia góc bẹt làm hai phần.', en: 'The outer sides make a straight angle (180°), and the shared side just splits it into two parts.' } },
          { id: 'vert-why', front: { vi: 'Vì sao hai góc đối đỉnh luôn bằng nhau?', en: 'Why are vertical angles always equal?' }, back: { vi: 'Cả hai đều kề bù với một góc thứ ba, nên cùng bằng 180° trừ góc thứ ba đó.', en: 'Both are supplementary to the same third angle, so both equal 180° minus that angle.' } },
          { id: 'myth-fan', front: { vi: 'Hai góc bằng nhau và chung đỉnh có chắc là đối đỉnh không? Cho ví dụ.', en: 'Are equal angles with a shared vertex always vertical? Give an example.' }, back: { vi: 'Không. Hai nan cạnh nhau của chiếc quạt cho hai góc bằng nhau, chung đỉnh nhưng kề nhau, không đối nhau.', en: 'No. Two neighbouring slats of a fan give equal angles with a shared vertex, but they are neighbours, not facing each other.' } },
          { id: 'myth-sum', front: { vi: 'Hai góc cộng lại 180° có chắc là kề bù không?', en: 'Do two angles adding to 180° have to be a linear pair?' }, back: { vi: 'Không. Chúng chỉ "bù nhau". Muốn kề bù, hai góc còn phải kề nhau, tức là chung một cạnh, không chồng lên nhau, và hai cạnh còn lại là hai tia đối nhau.', en: 'No. They are only "supplementary". To be a linear pair they must also be neighbours: share one side, not overlap, and their other two sides must be opposite rays.' } },
          { id: 'total', front: { vi: 'Hai đường thẳng cắt nhau tạo bốn góc. Tổng bốn góc là bao nhiêu, vì sao?', en: 'Two crossing lines make four angles. What is their total, and why?' }, back: { vi: '360°, vì có hai cặp kề bù, mỗi cặp 180°. Đó cũng là một vòng đầy quanh điểm O.', en: '360°: two linear pairs of 180° each. It is also one full turn around point O.' } },
          { id: 'bisect', front: { vi: 'Tia phân giác của một góc là gì? Nếu góc 70° thì mỗi nửa bao nhiêu?', en: 'What is an angle bisector? If the angle is 70°, how big is each half?' }, back: { vi: 'Là tia nằm giữa hai cạnh và chia góc thành hai góc bằng nhau. Góc 70° được chia thành hai góc 35°.', en: 'A ray between the sides that splits the angle into two equal angles. A 70° angle splits into two 35° angles.' } },
          { id: 'next', front: { vi: 'Con sẽ dùng kề bù và đối đỉnh ở bài nào tiếp theo? Để làm gì?', en: 'In which next lesson will you use supplementary and vertical angles? For what?' }, back: { vi: 'Bài "Góc so le trong và hai đường thẳng song song", để suy ra góc so le trong từ góc đồng vị.', en: 'The lesson "Alternate interior angles and parallel lines": to get alternate angles from corresponding angles.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("m7-angles", {
 "figures": {
  "p-whatif": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"40\" y1=\"120\" x2=\"360\" y2=\"120\" stroke=\"#1e293b\" stroke-width=\"3\"/><line x1=\"70\" y1=\"195\" x2=\"330\" y2=\"45\" stroke=\"#2563eb\" stroke-width=\"3\"/><path d=\"M200,120 L244,120 A44,44 0 0 0 238.1,98 Z\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><path d=\"M200,120 L156,120 A44,44 0 0 0 161.9,142 Z\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><path d=\"M227.7,104 A32,32 0 0 0 168,120\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"270\" y=\"108\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">30°</text><text x=\"130\" y=\"146\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">30°</text><text x=\"174\" y=\"82\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">150°</text><text x=\"226\" y=\"174\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">150°</text><path d=\"M292,72 A98,98 0 0 0 264,44\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><polygon points=\"260,40 272,41 264,51\" fill=\"#dc2626\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"322\" y=\"166\" text-anchor=\"middle\" font-size=\"18\" fill=\"#dc2626\">Xoay mở rộng</text><text class=\"en\" x=\"322\" y=\"185\" text-anchor=\"middle\" font-size=\"14\" fill=\"#dc2626\">Rotate wider</text></g></svg>",
   "alt": {
    "vi": "Hai đường thẳng cắt nhau tạo bốn góc 30 độ và 150 độ, kèm mũi tên xoay mở rộng.",
    "en": "Two intersecting lines forming 30 and 150 degree angles with a curved rotation arrow."
   }
  },
  "p-measure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fff7ed\"/><path d=\"M84,142 A66,66 0 0 1 216,142 Z\" fill=\"#e0f2fe\" stroke=\"#38bdf8\" stroke-width=\"1.5\" opacity=\"0.7\"/><line x1=\"40\" y1=\"142\" x2=\"260\" y2=\"142\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><line x1=\"94\" y1=\"208\" x2=\"206\" y2=\"76\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><path d=\"M150,142 L180,142 A30,30 0 0 0 169.3,119 Z\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><path d=\"M150,142 L120,142 A30,30 0 0 0 130.7,165 Z\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"150\" y=\"164\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">O</text><text x=\"198\" y=\"128\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">50°</text><text x=\"100\" y=\"168\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">50°</text><circle cx=\"318\" cy=\"168\" r=\"18\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><circle cx=\"312.2\" cy=\"164.4\" r=\"2\" fill=\"#1e293b\"/><circle cx=\"323.8\" cy=\"164.4\" r=\"2\" fill=\"#1e293b\"/><path d=\"M311.7,171.6 Q318,177.9 324.3,171.6\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><rect x=\"228\" y=\"24\" width=\"156\" height=\"84\" rx=\"12\" fill=\"#ffffff\" stroke=\"#ea580c\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"306\" y=\"58\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Đo bằng nhau!</text><text class=\"en\" x=\"306\" y=\"77\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">Measured equal!</text></g></svg>",
   "alt": {
    "vi": "Hai đường thẳng cắt tại O có thước đo góc mờ đo hai góc 50 độ.",
    "en": "Two lines crossing at O with a faint protractor measuring two 50 degree angles."
   }
  },
  "a-chair": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><line x1=\"112\" y1=\"30\" x2=\"112\" y2=\"96\" stroke=\"#92400e\" stroke-width=\"6\" stroke-linecap=\"round\"/><line x1=\"112\" y1=\"96\" x2=\"238\" y2=\"96\" stroke=\"#92400e\" stroke-width=\"6\" stroke-linecap=\"round\"/><line x1=\"151.4\" y1=\"96\" x2=\"206.6\" y2=\"200\" stroke=\"#2563eb\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"206.6\" y1=\"96\" x2=\"151.4\" y2=\"200\" stroke=\"#2563eb\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"179\" cy=\"148\" r=\"5.5\" fill=\"#dc2626\"/><path d=\"M179,148 L167.7,169.2 A24,24 0 0 0 190.3,169.2 Z\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><path d=\"M179,148 L190.3,126.8 A24,24 0 0 0 167.7,126.8 Z\" fill=\"#d1fae5\" stroke=\"#059669\" stroke-width=\"2\"/><text x=\"179\" y=\"198\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">56°</text><text x=\"179\" y=\"117\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#059669\">?</text><line x1=\"276\" y1=\"148\" x2=\"199\" y2=\"148\" stroke=\"#dc2626\" stroke-width=\"2\"/><polygon points=\"192,148 199,144.9 199,151.1\" fill=\"#dc2626\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"322\" y=\"146\" text-anchor=\"middle\" font-size=\"18\" fill=\"#dc2626\">Chốt</text><text class=\"en\" x=\"322\" y=\"165\" text-anchor=\"middle\" font-size=\"14\" fill=\"#dc2626\">Pivot</text></g></svg>",
   "alt": {
    "vi": "Ghế xếp chữ X nhìn ngang, góc dưới chốt 56 độ và góc trên chốt dấu chấm hỏi.",
    "en": "Side view of an X-frame folding chair with 56 degrees below the pivot and question mark above."
   }
  }
 },
 "cards": {
  "straight": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f0f9ff\"/><line x1=\"36\" y1=\"138\" x2=\"364\" y2=\"138\" stroke=\"#1e293b\" stroke-width=\"3\"/><polygon points=\"36,138 48,132 48,144\" fill=\"#1e293b\"/><polygon points=\"364,138 352,132 352,144\" fill=\"#1e293b\"/><path d=\"M200,138 L256,138 A56,56 0 0 0 144,138 Z\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><circle cx=\"200\" cy=\"138\" r=\"5\" fill=\"#dc2626\"/><text x=\"200\" y=\"166\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">O</text><text x=\"52\" y=\"164\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">x</text><text x=\"348\" y=\"164\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">y</text><text x=\"200\" y=\"114\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#2563eb\">180°</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"36\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Hai tia đối nhau</text><text class=\"en\" x=\"200\" y=\"55\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">Opposite rays</text></g></svg>",
   "alt": {
    "vi": "Đường thẳng ngang có điểm O ở giữa, hai tia đối nhau Ox, Oy tạo góc bẹt 180 độ.",
    "en": "Horizontal straight line with midpoint O and opposite rays forming a 180 degree straight angle."
   }
  },
  "adj-def": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f0fdf4\"/><line x1=\"40\" y1=\"164\" x2=\"360\" y2=\"164\" stroke=\"#1e293b\" stroke-width=\"3\"/><line x1=\"200\" y1=\"164\" x2=\"296\" y2=\"56\" stroke=\"#059669\" stroke-width=\"3.5\"/><path d=\"M200,164 L248,164 A48,48 0 0 0 232.1,128.3 Z\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><path d=\"M200,164 L232.1,128.3 A48,48 0 0 0 152,164 Z\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><circle cx=\"200\" cy=\"164\" r=\"4.5\" fill=\"#1e293b\"/><line x1=\"176\" y1=\"56\" x2=\"243.8\" y2=\"92.7\" stroke=\"#059669\" stroke-width=\"2\"/><polygon points=\"250,96 242.3,95.4 245.3,89.9\" fill=\"#059669\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"106\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#059669\">Cạnh chung</text><text class=\"en\" x=\"106\" y=\"65\" text-anchor=\"middle\" font-size=\"14\" fill=\"#059669\">Shared side</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"194\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Tổng 180°</text><text class=\"en\" x=\"200\" y=\"213\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">Sum 180°</text></g></svg>",
   "alt": {
    "vi": "Đường thẳng ngang qua O và tia Oz chia góc bẹt thành hai góc kề bù màu xanh và cam.",
    "en": "Horizontal line through O and ray Oz splitting a straight angle into blue and orange adjacent angles."
   }
  },
  "vert-why": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fff7ed\"/><line x1=\"24\" y1=\"115\" x2=\"216\" y2=\"115\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><line x1=\"56\" y1=\"186\" x2=\"184\" y2=\"44\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M120,115 L156,115 A36,36 0 0 0 144.1,88.2 Z\" fill=\"#bfdbfe\" stroke=\"#2563eb\" stroke-width=\"2\"/><path d=\"M120,115 L84,115 A36,36 0 0 0 95.9,141.8 Z\" fill=\"#bfdbfe\" stroke=\"#2563eb\" stroke-width=\"2\"/><path d=\"M120,115 L144.1,88.2 A36,36 0 0 0 84,115 Z\" fill=\"#fef08a\" stroke=\"#ca8a04\" stroke-width=\"2\"/><text x=\"166\" y=\"102\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">1</text><text x=\"74\" y=\"144\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">3</text><text x=\"106\" y=\"80\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#a16207\">2</text><text x=\"306\" y=\"86\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">∠1 + ∠2 = 180°</text><text x=\"306\" y=\"134\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">∠3 + ∠2 = 180°</text><text x=\"306\" y=\"174\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" fill=\"#2563eb\">⇒ ∠1 = ∠3</text></svg>",
   "alt": {
    "vi": "Hai đường cắt tại O tô màu góc đối đỉnh 1, 3 và góc kề bù 2.",
    "en": "Intersecting lines at O with vertical angles 1 and 3 in blue and angle 2 in yellow."
   }
  },
  "bisect": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#eff6ff\"/><line x1=\"60\" y1=\"172\" x2=\"310\" y2=\"172\" stroke=\"#1e293b\" stroke-width=\"3\"/><line x1=\"60\" y1=\"172\" x2=\"112.7\" y2=\"27.3\" stroke=\"#1e293b\" stroke-width=\"3\"/><line x1=\"60\" y1=\"172\" x2=\"232\" y2=\"51.5\" stroke=\"#dc2626\" stroke-width=\"3.5\"/><path d=\"M122,172 A62,62 0 0 0 110.8,136.4\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><path d=\"M119,130.7 A72,72 0 0 0 84.6,104.3\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"156\" y=\"150\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">35°</text><text x=\"128\" y=\"96\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">35°</text><g class=\"bi-svg\"><text class=\"vi\" x=\"306\" y=\"92\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">Tia phân giác</text><text class=\"en\" x=\"306\" y=\"111\" text-anchor=\"middle\" font-size=\"14\" fill=\"#dc2626\">Angle bisector</text></g></svg>",
   "alt": {
    "vi": "Góc 70 độ có tia phân giác đỏ chia thành hai góc 35 độ đánh dấu bằng nhau.",
    "en": "A 70 degree angle split by a red bisector ray into two equal 35 degree angles."
   }
  }
 },
 "games": [
  {
   "step": "apply",
   "replace": null,
   "q": {
    "id": "a-angle-sort",
    "type": "classify",
    "kind": "connect",
    "prompt": {
     "vi": "Xếp mỗi vật thật quanh con vào cặp góc mà nó tạo ra (nối hình học với đời sống).",
     "en": "Sort each everyday object by the angle pair it forms."
    },
    "explain": {
     "vi": "Đồ vật bắt chéo tạo góc đối đỉnh; tia tựa vào đường thẳng tạo góc kề bù; nếp gấp đôi góc là tia phân giác.",
     "en": "Crossing parts make vertical angles, a ray on a straight line makes a linear pair, and an equal fold is a bisector."
    },
    "buckets": [
     {
      "id": "b1",
      "label": {
       "vi": "Góc đối đỉnh",
       "en": "Vertical angles"
      }
     },
     {
      "id": "b2",
      "label": {
       "vi": "Góc kề bù",
       "en": "Linear pair"
      }
     },
     {
      "id": "b3",
      "label": {
       "vi": "Tia phân giác",
       "en": "Angle bisector"
      }
     }
    ],
    "items": [
     {
      "text": {
       "vi": "Hai lưỡi và tay cầm kéo",
       "en": "Scissors blades and handles"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"34\" y1=\"30\" x2=\"166\" y2=\"110\" stroke=\"#64748b\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"34\" y1=\"110\" x2=\"166\" y2=\"30\" stroke=\"#64748b\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"100\" cy=\"70\" r=\"5\" fill=\"#64748b\"/><path d=\"M100,70 L79.2,58 A24,24 0 0 0 79.2,82 Z\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><path d=\"M100,70 L120.8,82 A24,24 0 0 0 120.8,58 Z\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/></svg>",
      "alt": {
       "vi": "Cây kéo mở hình chữ X đánh dấu hai góc đối đỉnh qua chốt.",
       "en": "Open scissors forming an X with two vertical angles marked across the pivot."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Hai thanh kéo bắt chéo qua chốt tạo cặp góc đối đỉnh bằng nhau.",
       "en": "Crossing scissors blades form equal vertical angles at the pivot."
      }
     },
     {
      "text": {
       "vi": "Cành cây mọc từ thân thẳng",
       "en": "Branch on straight trunk"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"76\" y1=\"18\" x2=\"76\" y2=\"124\" stroke=\"#64748b\" stroke-width=\"6\" stroke-linecap=\"round\"/><line x1=\"76\" y1=\"74\" x2=\"156\" y2=\"32\" stroke=\"#64748b\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M76,74 L99,61.8 A26,26 0 0 0 76,48 Z\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><path d=\"M76,74 L76,100 A26,26 0 0 0 99,61.8 Z\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/></svg>",
      "alt": {
       "vi": "Thân cây thẳng đứng có một cành chếch ra tạo hai góc kề nhau.",
       "en": "Straight tree trunk with a slanted branch forming two adjacent angles."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Thân cây thẳng và cành chung cạnh tạo hai góc kề bù tổng 180°.",
       "en": "A straight trunk and branch share a side to make a 180° linear pair."
      }
     },
     {
      "text": {
       "vi": "Nếp gấp đôi góc tờ giấy",
       "en": "Fold splitting paper corner"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"54\" y1=\"114\" x2=\"54\" y2=\"24\" stroke=\"#64748b\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"54\" y1=\"114\" x2=\"148\" y2=\"114\" stroke=\"#64748b\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"54\" y1=\"114\" x2=\"132\" y2=\"36\" stroke=\"#64748b\" stroke-width=\"3\" stroke-dasharray=\"6,4\"/><path d=\"M54,114 L82,114 A28,28 0 0 0 73.8,94.2 Z\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><path d=\"M54,114 L73.8,94.2 A28,28 0 0 0 54,86 Z\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/></svg>",
      "alt": {
       "vi": "Tờ giấy gấp chéo chia góc vuông 90 độ thành hai góc 45 độ.",
       "en": "Folded square paper splitting a 90 degree corner into two 45 degree angles."
      },
      "bucket": "b3",
      "feedback": {
       "vi": "Nếp gấp chia góc thành hai phần bằng nhau chính là tia phân giác.",
       "en": "A fold splitting an angle into two equal halves is an angle bisector."
      }
     },
     {
      "text": {
       "vi": "Chân ghế xếp hình chữ X",
       "en": "X-shaped folding chair legs"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"42\" y1=\"26\" x2=\"158\" y2=\"114\" stroke=\"#64748b\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"158\" y1=\"26\" x2=\"42\" y2=\"114\" stroke=\"#64748b\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"100\" cy=\"70\" r=\"5\" fill=\"#64748b\"/><path d=\"M100,70 L117.3,56.5 A22,22 0 0 0 82.7,56.5 Z\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><path d=\"M100,70 L82.7,83.5 A22,22 0 0 0 117.3,83.5 Z\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/></svg>",
      "alt": {
       "vi": "Hai chân ghế xếp bắt chéo chữ X đánh dấu góc trên và dưới chốt.",
       "en": "Crossing X-shaped folding chair legs with top and bottom angles marked."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Hai chân ghế xếp bắt chéo tại chốt tạo cặp góc đối đỉnh.",
       "en": "Crossing chair legs form vertical angles across the hinge."
      }
     },
     {
      "text": {
       "vi": "Thanh chắn tàu nằm nghiêng",
       "en": "Slanted train barrier"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"20\" y1=\"108\" x2=\"180\" y2=\"108\" stroke=\"#64748b\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"90\" y1=\"108\" x2=\"164\" y2=\"38\" stroke=\"#64748b\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M90,108 L118,108 A28,28 0 0 0 110.1,88.5 Z\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><path d=\"M90,108 L110.1,88.5 A28,28 0 0 0 62,108 Z\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/></svg>",
      "alt": {
       "vi": "Thanh chắn tàu nằm nghiêng tựa trên mặt đường ngang tạo hai góc kề bù.",
       "en": "Slanted train barrier meeting a horizontal road to form two supplementary angles."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Mặt đường thẳng và thanh chắn tạo hai góc kề bù cộng lại 180°.",
       "en": "The straight road and slanted barrier form a linear pair summing to 180°."
      }
     }
    ]
   }
  }
 ],
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "find-error",
  "prompt": {
   "vi": "Khôi thấy hai góc chung đỉnh O cùng bằng 45° nên kết luận ngay chúng là hai góc đối đỉnh. Khôi nói đúng hay sai? Con giải thích và nêu một ví dụ phản bác.",
   "en": "Khoi sees two angles sharing vertex O both equal 45°, so he says they are vertical angles. Is he right? Explain with a counterexample."
  },
  "points": [
   {
    "vi": "Hai góc đối đỉnh cần mỗi cạnh của góc này là tia đối cạnh góc kia",
    "en": "Vertical angles need opposite rays for both pairs of sides"
   },
   {
    "vi": "Hai góc bằng nhau và chung đỉnh vẫn có thể nằm kề nhau như hai nan quạt",
    "en": "Equal angles sharing a vertex can lie side by side like fan ribs"
   },
   {
    "vi": "Khôi sai vì chỉ bằng nhau và chung đỉnh chưa đủ để kết luận đối đỉnh",
    "en": "Khoi is wrong because equal measure and shared vertex are not enough"
   }
  ],
  "model": {
   "vi": "Khôi sai. Hai góc đối đỉnh phải có các cạnh là từng cặp tia đối nhau. Ví dụ hai góc 45° nằm kề nhau trên chiếc quạt chung đỉnh O và bằng nhau nhưng không phải đối đỉnh.",
   "en": "Khoi is wrong. Vertical angles must be formed by two pairs of opposite rays. Two adjacent 45° angles on a fan share a vertex and match in size, yet are not vertical."
  },
  "explain": {
   "vi": "Luôn kiểm tra đủ điều kiện hình học (hai cặp tia đối nhau) chứ không chỉ nhìn số đo bằng nhau.",
   "en": "Always check the full geometric condition (two pairs of opposite rays), not just equal angle measures."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fff7ed\"/><path d=\"M200,186 L94,80 A150,150 0 0 1 306,80 Z\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/><line x1=\"200\" y1=\"186\" x2=\"100\" y2=\"86\" stroke=\"#1e293b\" stroke-width=\"3\"/><line x1=\"200\" y1=\"186\" x2=\"200\" y2=\"44\" stroke=\"#2563eb\" stroke-width=\"3\"/><line x1=\"200\" y1=\"186\" x2=\"300\" y2=\"86\" stroke=\"#1e293b\" stroke-width=\"3\"/><path d=\"M233.9,152.1 A48,48 0 0 0 200,138\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><path d=\"M200,132 A54,54 0 0 0 161.8,147.8\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><circle cx=\"200\" cy=\"186\" r=\"5\" fill=\"#dc2626\"/><text x=\"200\" y=\"210\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">O</text><text x=\"162\" y=\"118\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">45°</text><text x=\"238\" y=\"118\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">45°</text></svg>",
   "alt": {
    "vi": "Chiếc quạt nan mở ra có ba tia chung gốc O tạo hai góc kề nhau cùng bằng 45 độ.",
    "en": "Open hand fan with three rays from O creating two adjacent 45 degree angles."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
