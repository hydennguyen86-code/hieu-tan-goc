/* [Opus] m9-square-roots - Căn bậc hai và căn thức bậc hai (Toán 9 KNTT, Chương III, Bài 7).
 * Original text and figures; the textbook is used only for scope, order and terminology.
 * Every square is drawn to scale (one unit = u px both ways); every point on a number line sits at its exact value
 * (√2 = 1.41421…, √3 = 1.73205…, √5 = 2.23607…, √7 = 2.64575…); the graph of y = x² is computed, not sketched.
 * Colour code: PURPLE = the square / root being found, GREEN = correct value, ORANGE = the negative root, RED = mistake.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9';
  var FILL = { blue: '#bfdbfe', orange: '#fed7aa', green: '#bbf7d0', purple: '#ddd6fe', yellow: '#fef3c7', grey: '#f1f5f9' };
  var M = '−';   // true minus sign
  var R2 = Math.SQRT2, R3 = Math.sqrt(3), R5 = Math.sqrt(5), R7 = Math.sqrt(7), R20 = Math.sqrt(20);

  function r1(v) { return Math.round(v * 10) / 10; }
  /** One-language label (numbers and formulas read the same in both languages). parts: string or [[text, colour], ...] */
  function F(x, y, parts, color, size, anchor) {
    var inner = typeof parts === 'string' ? parts : parts.map(function (p) { return '<tspan fill="' + (p[1] || INK) + '">' + p[0] + '</tspan>'; }).join('');
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 20) + '" font-weight="800" fill="' + (color || INK) +
      '" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + inner + '</text>';
  }
  function B(x, y, vi, en, size, color) { return T(x, y, vi, en, { size: size || 18, weight: 800, fill: color || INK }); }
  function cross(x, y) { return '<path d="M' + x + ',' + y + ' l20,20 M' + (x + 20) + ',' + y + ' l-20,20" stroke="' + RED + '" stroke-width="5" stroke-linecap="round"/>'; }
  function tick(x, y) { return '<path d="M' + x + ',' + (y + 10) + ' l7,8 l13,-16" fill="none" stroke="' + GREEN + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function seg(x1, y1, x2, y2, color, w, dash) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + color + '" stroke-width="' + (w || 2) + '"' +
      (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linecap="round"/>';
  }
  function dot(x, y, color, r, cls) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + (r || 6) + '" fill="' + color + '" stroke="#fff" stroke-width="2"/>'; }
  /** A square standing on (x, yBase) with side `side` units of u px; cells = draw the unit grid inside (whole sides only). */
  function sq(x, yBase, side, u, fill, stroke, cells, dash) {
    var w = r1(side * u), s = '<rect class="sq" data-side="' + (+side.toFixed(4)) + '" x="' + r1(x) + '" y="' + r1(yBase - side * u) + '" width="' + w + '" height="' + w +
      '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"' + (dash ? ' stroke-dasharray="7 5"' : '') + '/>';
    if (cells) for (var i = 1; i < side; i++) {
      s += seg(x + i * u, yBase - side * u, x + i * u, yBase, stroke, 1) + seg(x, yBase - i * u, x + side * u, yBase - i * u, stroke, 1);
    }
    return s;
  }
  function num(v) { return (v < 0 ? M : '') + Math.abs(v); }
  /** Number line: value v sits at x0 + (v − vmin)·u. Integer ticks; labels for the values in `labels` (default: all integers). */
  function nline(x0, y, u, vmin, vmax, labels, opts) {
    opts = opts || {};
    var s = seg(x0 - 10, y, x0 + (vmax - vmin) * u + 12, y, INK, 3) +
      '<path d="M' + r1(x0 + (vmax - vmin) * u + 18) + ',' + y + ' l-10,-6 l0,12 z" fill="' + INK + '"/>';
    for (var v = vmin; v <= vmax; v++) {
      s += seg(x0 + (v - vmin) * u, y - 7, x0 + (v - vmin) * u, y + 7, INK, 2.5);
      if (!labels || labels.indexOf(v) >= 0) s += F(x0 + (v - vmin) * u, y + 26, num(v), opts.labelColor || MUTED, opts.size || 17);
    }
    return s;
  }
  /** y = x² for |x| ≤ xmax, origin (ox, oy), sx px per unit across, sy px per unit up. Computed point by point. */
  function parabola(ox, oy, sx, sy, xmax, color) {
    var d = '';
    for (var i = 0; i <= 60; i++) {
      var x = -xmax + 2 * xmax * i / 60;
      d += (i ? ' L' : 'M') + r1(ox + x * sx) + ',' + r1(oy - x * x * sy);
    }
    return '<path class="parabola" d="' + d + '" fill="none" stroke="' + (color || PURPLE) + '" stroke-width="3.5" stroke-linejoin="round"/>';
  }

  /* ---------- hook: a 1 m² square and a square of double area (u = 70 px per metre, so √2 m = 99 px) ---------- */
  var figHook = card(
    sq(36, 162, 1, 70, FILL.blue, BLUE) + F(71, 134, '1 m²', BLUE, 18) + F(71, 190, '1 m', BLUE, 19) +
    sq(146, 162, R2, 70, FILL.purple, PURPLE, false, true) + F(146 + 49.5, 120, '2 m²', PURPLE, 22) + F(146 + 49.5, 190, '? m', PURPLE, 22) +
    B(322, 48, 'diện tích', 'double', 19, INK) + B(322, 94, 'gấp đôi', 'the area', 19, INK) + F(322, 142, '1 m² → 2 m²', INK, 20) +
    B(322, 180, 'cạnh = ? m', 'side = ? m', 19, PURPLE), 220);

  /* ---------- chain 1: from a square to square roots ---------- */
  var pic9 = card(sq(40, 165, 3, 40, FILL.blue, BLUE, true) + F(100, 113, 'S = 9', BLUE, 24) +
    F(100, 192, '3', BLUE, 22) + F(28, 112, '3', BLUE, 22, 'end') +
    F(290, 70, 'x · x = 9', INK, 26) + F(290, 120, 'x² = 9', INK, 26) + F(290, 175, 'x = 3', GREEN, 30), 220);

  /* y = x²: origin (200, 196), 44 px per unit across, 16 px per unit up; points (−3; 9) and (3; 9) */
  var picParab = card(
    seg(50, 196, 356, 196, INK, 2.5) + seg(200, 214, 200, 14, INK, 2) +
    parabola(200, 196, 44, 16, 3.4) +
    seg(68, 52, 332, 52, MUTED, 2, '6 5') + seg(68, 52, 68, 196, ORANGE, 2, '6 5') + seg(332, 52, 332, 196, BLUE, 2, '6 5') +
    dot(68, 52, ORANGE, 7, 'pt') + dot(332, 52, BLUE, 7, 'pt') +
    F(192, 44, '9', INK, 18, 'end') + F(68, 220, M + '3', ORANGE, 18) + F(332, 220, '3', BLUE, 18) +
    F(152, 122, '(' + M + '3)² = 9', ORANGE, 19) + F(256, 122, '3² = 9', BLUE, 19) +
    F(122, 28, 'y = x²', PURPLE, 18), 230);

  /* y = x² cut by y = 4 (two points ±2), y = 0 (one point), y = −3 (none): origin (180, 130), 40 px across, 15 px up */
  var picLines = card(
    seg(180, 205, 180, 8, '#cbd5e1', 2) +
    parabola(180, 130, 40, 15, 2.8) +
    seg(52, 70, 304, 70, GREEN, 3) + seg(52, 130, 304, 130, INK, 3) + seg(52, 175, 304, 175, RED, 3, '8 6') +
    dot(100, 70, GREEN, 7, 'pt') + dot(260, 70, GREEN, 7, 'pt') + dot(180, 130, PURPLE, 7, 'pt') +
    F(84, 98, M + '2', GREEN, 18) + F(276, 98, '2', GREEN, 18) +
    F(28, 76, '4', GREEN, 19) + F(28, 136, '0', INK, 19) + F(26, 181, M + '3', RED, 19) +
    B(352, 74, 'hai căn', '2 roots', 18, GREEN) + B(352, 134, 'một căn', '1 root', 18, PURPLE) + B(352, 179, 'không có', 'none', 18, RED), 220);

  var picNeg = card(F(170, 58, '√(' + M + '4) = ' + M + '2 ?', RED, 28) + cross(300, 38) +
    F(200, 112, '(' + M + '2)² = +4', ORANGE, 26) +
    B(200, 152, 'bình phương không bao giờ âm', 'a square is never negative', 19, INK) + F(200, 206, 'x² ≥ 0', PURPLE, 26), 220);

  /* √9 and −√9 on a number line −4..4 (40 px per unit) */
  var picArith = card(B(200, 38, 'hai căn bậc hai của 9', 'the two square roots of 9', 19, INK) +
    nline(40, 120, 40, -4, 4) + dot(320, 120, GREEN, 8, 'pt') + dot(80, 120, ORANGE, 8, 'pt') +
    F(320, 96, '√9 = 3', GREEN, 22) + F(80, 96, M + '√9 = ' + M + '3', ORANGE, 22) +
    F(180, 200, '√9 = ±3', RED, 26) + cross(250, 182), 220);

  /* ---------- chain 2: numbers that are not perfect squares ---------- */
  /* a 2 × 2 square (u = 60); joining the midpoints of its sides gives a square made of 4 half cells: area 2, side = a cell's diagonal */
  var picDiag = card(
    '<rect x="40" y="45" width="60" height="60" fill="' + FILL.yellow + '"/>' +
    sq(40, 165, 2, 60, 'none', '#94a3b8', true) +
    '<path class="tilted" d="M100,45 L160,105 L100,165 L40,105 Z" fill="' + FILL.purple + '" fill-opacity="0.85" stroke="' + PURPLE + '" stroke-width="3"/>' +
    seg(40, 105, 160, 105, '#94a3b8', 1) + seg(100, 45, 100, 165, '#94a3b8', 1) +
    F(100, 113, 'S = 2', PURPLE, 20) + F(60, 68, '√2', PURPLE, 18) + F(100, 192, '2 × 2 = 4', MUTED, 18) +
    B(290, 66, '4 nửa ô vuông', '4 half squares', 19, INK) + F(290, 128, 'S = 2', PURPLE, 26) +
    B(290, 172, 'cạnh = √2', 'side = √2', 22, PURPLE), 220);

  /* squares of side 1, √2, 2 side by side on one baseline (u = 50) */
  var picNested = card(
    sq(20, 180, 1, 50, FILL.blue, BLUE) + sq(88, 180, R2, 50, FILL.purple, PURPLE) + sq(178, 180, 2, 50, FILL.blue, BLUE) +
    F(45, 162, '1', BLUE, 18) + F(88 + 35.4, 152, '2', PURPLE, 20) + F(228, 138, '4', BLUE, 20) +
    F(45, 204, '1', BLUE, 18) + F(88 + 35.4, 204, '√2', PURPLE, 18) + F(228, 204, '2', BLUE, 18) +
    F(140, 38, '1 < 2 < 4', INK, 22) + F(140, 66, '1 < √2 < 2', PURPLE, 22) +
    B(340, 70, '1,4² = 1,96', '1.4² = 1.96', 18, INK) + B(340, 122, '1,5² = 2,25', '1.5² = 2.25', 18, INK) +
    B(340, 176, '√2 ≈ 1,41', '√2 ≈ 1.41', 20, GREEN), 220);

  /* √7 between 2 and 3 on a number line 0..4 (80 px per unit) */
  var X7 = 40 + 80 * R7;
  var picSqrt7 = card(F(200, 42, '2² = 4 < 7 < 9 = 3²', INK, 22) + F(200, 74, '2 < √7 < 3', GREEN, 22) +
    nline(40, 130, 80, 0, 4) + seg(200, 130, 280, 130, GREEN, 7) + dot(X7, 130, PURPLE, 8, 'pt') + F(X7, 108, '√7', PURPLE, 21) +
    B(200, 190, '√7 ≈ 2,65', '√7 ≈ 2.65', 20, PURPLE), 220);

  /* unit square on [0; 1], its diagonal √2 swung down to the number line (150 px per unit); √3 and √4 = 2 marked */
  var XS2 = 40 + 150 * R2, XS3 = 40 + 150 * R3;
  var picLine = card(
    sq(40, 180, 1, 150, FILL.yellow, '#b45309') + seg(40, 180, 190, 30, PURPLE, 3.5) +
    '<path class="arc" d="M190,30 A' + r1(150 * R2) + ',' + r1(150 * R2) + ' 0 0 1 ' + r1(XS2) + ',180" fill="none" stroke="' + PURPLE + '" stroke-width="2.5" stroke-dasharray="7 5"/>' +
    seg(30, 180, 372, 180, INK, 3) + '<path d="M378,180 l-10,-6 l0,12 z" fill="' + INK + '"/>' +
    seg(40, 173, 40, 187, INK, 2.5) + seg(190, 173, 190, 187, INK, 2.5) + seg(340, 173, 340, 187, INK, 2.5) +
    dot(XS2, 180, PURPLE, 7, 'pt') + dot(XS3, 180, ORANGE, 7, 'pt') + dot(340, 180, GREEN, 7, 'pt') +
    F(40, 206, '0', MUTED, 18) + F(190, 206, '1', MUTED, 18) + F(XS2, 206, '√2', PURPLE, 18) + F(XS3, 206, '√3', ORANGE, 18) + F(340, 206, '2', GREEN, 18) +
    F(340, 162, '√4', GREEN, 18) + F(92, 100, '√2', PURPLE, 18) +
    B(306, 52, '√2 ≈ 1,41', '√2 ≈ 1.41', 19, PURPLE) + B(306, 106, '√3 ≈ 1,73', '√3 ≈ 1.73', 19, ORANGE), 220);

  /* √(9 + 16) vs √9 + √16: squares of area 9 and 16 next to each other, and the square of area 25 (u = 20) */
  var figSum = card(F(200, 38, '√(9 + 16) ≠ √9 + √16', RED, 22) +
    sq(20, 170, 3, 20, FILL.blue, BLUE, true) + sq(80, 170, 4, 20, FILL.orange, ORANGE, true) + sq(230, 170, 5, 20, FILL.green, GREEN, true) +
    F(50, 146, '9', BLUE, 20) + F(120, 136, '16', ORANGE, 20) + F(280, 126, '25', GREEN, 22) +
    seg(22, 184, 78, 184, BLUE, 5) + seg(82, 184, 158, 184, ORANGE, 5) + seg(232, 184, 328, 184, GREEN, 5) +
    F(90, 210, '3 + 4 = 7', RED, 19) + F(280, 210, '√25 = 5', GREEN, 19), 225);

  /* ---------- chain 3: √(A²) = |A| ---------- */
  var picAbs = card(F(200, 62, '√(5²) = √25 = 5', BLUE, 26) + F(200, 122, '√((' + M + '5)²) = √25 = 5', ORANGE, 26) +
    B(200, 176, 'kết quả là 5, không phải ' + M + '5', 'the result is 5, not ' + M + '5', 20, RED), 220);

  /* distance to 0 on a number line −6..6 (25 px per unit) */
  var picDist = card(F(137, 50, '|' + M + '5| = 5', ORANGE, 20) + F(262, 50, '|5| = 5', BLUE, 20) +
    seg(75, 86, 200, 86, GREEN, 4) + seg(200, 86, 325, 86, GREEN, 4) +
    seg(75, 78, 75, 94, GREEN, 3) + seg(200, 78, 200, 94, GREEN, 3) + seg(325, 78, 325, 94, GREEN, 3) +
    nline(50, 120, 25, -6, 6, [-5, 0, 5]) + dot(75, 120, ORANGE, 8, 'pt') + dot(325, 120, BLUE, 8, 'pt') +
    F(200, 196, '√(A²) = |A|', PURPLE, 28), 220);

  /* 2 and √5 on a number line 0..3 (100 px per unit) */
  var XS5 = 50 + 100 * R5;
  var picEx = card(F(200, 44, '√((2 ' + M + ' √5)²) = |2 ' + M + ' √5|', INK, 22) +
    nline(50, 124, 100, 0, 3) + seg(250, 124, XS5, 124, ORANGE, 7) + dot(250, 124, BLUE, 7, 'pt') + dot(XS5, 124, PURPLE, 7, 'pt') +
    F(XS5 + 4, 100, '√5', PURPLE, 21) +
    B(200, 184, '2 < √5 nên kết quả là √5 ' + M + ' 2', '2 < √5, so the result is √5 ' + M + ' 2', 19, GREEN), 220);

  /* ---------- chain 4: when is √A defined? ---------- */
  var picDom1 = card(F(200, 50, '√(x ' + M + ' 2)', PURPLE, 32) +
    B(200, 82, 'biểu thức dưới dấu căn: x ' + M + ' 2', 'the expression under the root: x ' + M + ' 2', 18, MUTED) +
    F(170, 136, 'x = 6:  √4 = 2', GREEN, 21) + tick(292, 118) +
    F(170, 168, 'x = 2:  √0 = 0', GREEN, 21) + tick(292, 150) +
    F(170, 200, 'x = 1:  √(' + M + '1) ?', RED, 21) + cross(292, 182), 220);

  /* number line −1..7 (36 px per unit): x ≥ 2 defined (green ray, closed dot at 2), x < 2 not defined */
  var picDom2 = card(B(250, 72, 'xác định', 'defined', 19, GREEN) + B(84, 72, 'không xác định', 'not defined', 18, RED) +
    nline(40, 120, 36, -1, 7) + seg(40, 120, 142, 120, RED, 6, '8 6') + seg(148, 120, 340, 120, GREEN, 7) +
    '<path d="M350,120 l-12,-8 l0,16 z" fill="' + GREEN + '"/>' + dot(148, 120, GREEN, 8, 'pt') +
    F(200, 196, 'x ' + M + ' 2 ≥ 0  ⇔  x ≥ 2', INK, 24), 220);

  /* ---------- summary map ---------- */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 480 640" xmlns="http://www.w3.org/2000/svg"><rect width="480" height="640" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="225" height="225" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>'; }
    s += '<g stroke="#94a3b8" stroke-width="3" fill="none"><path d="M180,82 L122,100"/><path d="M300,82 L358,100"/><path d="M200,82 L122,340"/><path d="M280,82 L358,340"/></g>';
    s += '<rect x="110" y="10" width="260" height="72" rx="18" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="4"/>' +
      T(240, 44, 'CĂN BẬC HAI', 'SQUARE ROOTS', { size: 24, weight: 800, fill: '#4c1d95' });
    /* 1: area 9, side 3 (u = 30) */
    s += cell(10, 100, BLUE) + sq(77, 212, 3, 30, FILL.blue, BLUE, true) + F(122, 176, '9', BLUE, 26) + F(122, 236, '3', BLUE, 20) +
      B(122, 266, 'cạnh = √diện tích', 'side = √area', 19, INK) + F(122, 314, '√9 = 3', BLUE, 22);
    /* 2: x² = 9 has two solutions, 3 and −3 (number line −3..3, 28 px per unit) */
    s += cell(245, 100, PURPLE) + F(357, 148, 'x² = 9', INK, 24) +
      arrow(340, 158, 285, 192, ORANGE, 3) + arrow(374, 158, 429, 192, GREEN, 3) +
      seg(263, 205, 451, 205, INK, 3) + seg(357, 198, 357, 212, INK, 2.5) + dot(273, 205, ORANGE, 8) + dot(441, 205, GREEN, 8) +
      F(273, 232, M + '3', ORANGE, 19) + F(357, 232, '0', MUTED, 18) + F(441, 232, '3', GREEN, 19) +
      B(357, 266, 'hai căn đối nhau', 'two opposite roots', 19, INK) + F(357, 314, '√9 = 3 ≥ 0', GREEN, 22);
    /* 3: 2 < √7 < 3 on 0..4 (48 px per unit) */
    var x7 = 26 + 48 * R7;
    s += cell(10, 340, ORANGE) + F(122, 388, '4 < 7 < 9', INK, 22) +
      seg(18, 440, 226, 440, INK, 3) + seg(122, 440, 170, 440, GREEN, 7);
    for (var v = 0; v <= 4; v++) s += seg(26 + 48 * v, 433, 26 + 48 * v, 447, INK, 2.5) + F(26 + 48 * v, 466, String(v), MUTED, 18);
    s += dot(x7, 440, PURPLE, 8) + F(x7, 420, '√7', PURPLE, 19) +
      B(122, 506, 'ước lượng √7', 'estimating √7', 19, INK) + F(122, 550, '2 < √7 < 3', GREEN, 22);
    /* 4: √(A²) = |A| and the condition A ≥ 0 */
    s += cell(245, 340, GREEN) + F(357, 392, '√(A²) = |A|', PURPLE, 24) + F(357, 430, '√((' + M + '5)²) = 5', ORANGE, 20) +
      seg(270, 452, 444, 452, '#cbd5e1', 2) + F(357, 494, '√A', INK, 26) + B(357, 528, 'xác định khi A ≥ 0', 'defined when A ≥ 0', 19, INK);
    s += '<rect x="40" y="582" width="400" height="48" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="3"/>' + cross(60, 596) +
      F(256, 614, '√(a + b) ≠ √a + √b', RED, 22);
    return s + '</svg>';
  })();

  /* ---------- key points ---------- */
  var kpSide = card(sq(40, 170, 3, 40, FILL.blue, BLUE, true) + F(100, 118, '9', BLUE, 24) + F(100, 194, '3', BLUE, 20) +
    sq(196, 170, R2, 40, FILL.purple, PURPLE) + F(196 + 28.3, 149, '2', PURPLE, 20) + F(196 + 28.3, 194, '√2', PURPLE, 20) +
    B(330, 100, 'diện tích S', 'area S', 20, INK) + B(330, 150, 'cạnh √S', 'side √S', 22, PURPLE), 220);
  var kpTwo = card(F(200, 46, 'x² = 9  ⇒  x = 3 ; x = ' + M + '3', INK, 22) +
    nline(40, 120, 40, -4, 4) + dot(320, 120, GREEN, 8) + dot(80, 120, ORANGE, 8) +
    F(320, 96, '√9', GREEN, 22) + F(80, 96, M + '√9', ORANGE, 22) +
    B(200, 186, 'căn bậc hai số học: √9 = 3', 'principal square root: √9 = 3', 19, GREEN), 220);
  var kpBound = card(F(200, 56, '4 < 7 < 9', INK, 28) + F(200, 100, '2 < √7 < 3', GREEN, 28) +
    nline(60, 156, 70, 0, 4) + seg(200, 156, 270, 156, GREEN, 7) + dot(60 + 70 * R7, 156, PURPLE, 8, 'pt') + F(60 + 70 * R7, 136, '√7', PURPLE, 20), 220);
  var kpAbs = card(F(200, 74, '√(A²) = |A|', PURPLE, 32) + B(200, 146, '√A xác định khi A ≥ 0', '√A is defined when A ≥ 0', 24, INK), 220);
  var kpTrap = card(F(150, 76, '√9 = ±3', RED, 28) + cross(290, 56) +
    F(150, 156, '√(a + b) = √a + √b', RED, 24) + cross(300, 136), 220);

  /* ---------- apply: a square floor of 20 m² between 16 m² and 25 m² (u = 30 px per metre, all from one corner) ---------- */
  var figFloor = card(
    sq(40, 200, 5, 30, 'none', ORANGE, false, true) + sq(40, 200, R20, 30, FILL.purple, PURPLE) + sq(40, 200, 4, 30, 'none', BLUE, false, true) +
    F(100, 150, '16', BLUE, 20) + F(115, 40, '25', ORANGE, 18) +
    B(300, 64, 'nền phòng 20 m²', 'a floor of 20 m²', 19, PURPLE) +
    F(300, 124, [['16', BLUE], [' < ', INK], ['20', PURPLE], [' < ', INK], ['25', ORANGE]], INK, 22) +
    F(300, 166, '4 < √20 < 5', GREEN, 22) + B(300, 204, 'cạnh = ? m', 'side = ? m', 19, PURPLE), 230);

  /* Added 12/12/2026 (Tự soạn theo SGK Toán 9 Kết nối tri thức, tập một, Chương III, Bài 7; words and pictures our own) */
  /* A square rug of 36 m² with a wooden trim on all four sides. No side length, no scale: only the area and "perimeter = ? m". */
  var picRugTrimQ = card(
    '<rect class="rug-trim" x="130" y="36" width="140" height="140" rx="4" fill="#a16207"/>' +
    '<rect class="rug" x="136" y="42" width="128" height="128" fill="' + FILL.blue + '"/>' +
    '<path d="M136 42 h128 v128 h-128 z" fill="none" stroke="#fde68a" stroke-width="1.5" stroke-dasharray="10 8"/>' +
    F(200, 113, 'S = 36 m²', BLUE, 20) +
    B(200, 206, 'Chu vi = ? m', 'Perimeter = ? m', 19, ORANGE), 236);

  KL.registerLesson({
    id: 'm9-square-roots',
    version: 4,
    minutes: 32,
    summary: { vi: 'Vì sao √9 chỉ bằng 3 dù (−3)² cũng bằng 9, và làm sao biết hình vuông 2 m² có cạnh khoảng 1,41 m.', en: 'Why √9 is only 3 even though (−3)² is also 9, and how to see that a 2 m² square has sides of about 1.41 m.' },

    terms: [
      { vi: 'căn bậc hai', en: 'square root', note: { vi: 'căn bậc hai của a ≥ 0 là số x sao cho x² = a', en: 'a square root of a ≥ 0 is a number x with x² = a' } },
      { vi: 'căn bậc hai số học', en: 'principal (arithmetic) square root', note: { vi: 'căn không âm, kí hiệu √a', en: 'the root that is not negative, written √a' } },
      { vi: 'căn thức bậc hai', en: 'square root expression (radical)', note: { vi: 'biểu thức dạng √A, với A là một biểu thức đại số', en: 'an expression √A, where A is an algebraic expression' } },
      { vi: 'biểu thức dưới dấu căn', en: 'radicand', note: { vi: 'biểu thức A nằm dưới dấu √', en: 'the expression A under the √ sign' } },
      { vi: 'số chính phương', en: 'perfect square', note: { vi: 'bình phương của một số tự nhiên: 0, 1, 4, 9, 16, …', en: 'the square of a whole number: 0, 1, 4, 9, 16, …' } },
      { vi: 'giá trị tuyệt đối', en: 'absolute value', note: { vi: '|A| là khoảng cách từ A đến 0 trên trục số', en: '|A| is the distance from A to 0 on the number line' } },
      { vi: 'số vô tỉ', en: 'irrational number', note: { vi: 'số thập phân vô hạn không tuần hoàn, như √2', en: 'a decimal that never ends and never repeats, like √2' } },
      { vi: 'xác định', en: 'defined', note: { vi: '√A xác định khi A ≥ 0', en: '√A is defined when A ≥ 0' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Tìm căn bậc hai của số dương và cạnh hình vuông', en: 'Square roots of positive numbers and square sides' },
        url: 'https://www.youtube.com/watch?v=K5_ZUcj6y7g' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Tìm điều kiện xác định của căn thức bậc hai', en: 'Domain conditions for square root expressions' },
        url: 'https://www.youtube.com/watch?v=-DF9D9hUfKg' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Tính căn bậc hai của bình phương bằng trị tuyệt đối', en: 'Square root of a square using absolute value' },
        url: 'https://www.youtube.com/watch?v=lo9xeBnc4Vk' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Giới thiệu căn bậc hai (tiếng Anh)', en: 'Introduction to square roots' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('introduction to square roots principal root') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Ước lượng căn bậc hai giữa hai số nguyên (tiếng Anh)', en: 'Estimating square roots between two whole numbers' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('estimating square roots between two integers') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: { vi: 'Con có một tấm bìa hình vuông cạnh 1 m, diện tích 1 m². Con muốn cắt một tấm bìa hình vuông khác có diện tích gấp đôi, tức là 2 m².', en: 'You have a square card with sides of 1 m, so its area is 1 m². You want to cut another square card with double the area: 2 m².' },
        figure: { svg: figHook, alt: { vi: 'Hình vuông cạnh 1 m, diện tích 1 m², đứng cạnh hình vuông nét đứt diện tích 2 m² có cạnh ghi dấu hỏi. Hai hình vẽ cùng tỉ lệ.', en: 'A square of side 1 m and area 1 m² next to a dashed square of area 2 m² whose side is marked with a question mark. Both are drawn to the same scale.' } },
        prompt: { vi: 'Cạnh của tấm bìa mới dài bao nhiêu?', en: 'How long is the side of the new card?' },
        options: [
          { text: { vi: '2 m, vì diện tích gấp đôi thì cạnh gấp đôi', en: '2 m, because double the area means double the side' } },
          { text: { vi: '1,5 m, nằm giữa 1 m và 2 m', en: '1.5 m, halfway between 1 m and 2 m' } },
          { text: { vi: 'Khoảng 1,41 m', en: 'About 1.41 m' } }
        ],
        answer: 2,
        reveal: { vi: 'Cạnh khoảng 1,41 m. Cạnh 2 m cho diện tích 2² = 4 m², gấp bốn chứ không gấp đôi. Cạnh 1,5 m cũng hơi thừa vì 1,5² = 2,25. Cạnh cần tìm là số x mà x² = 2, viết là √2 ≈ 1,41. Hôm nay con học về **căn bậc hai**.', en: 'The side is about 1.41 m. A side of 2 m gives 2² = 4 m², four times the area, not double. 1.5 m is a little too much too, since 1.5² = 2.25. The side is the number x with x² = 2, written √2 ≈ 1.41. Today you learn about **square roots**.' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Hình vuông dưới đây vẽ đúng tỉ lệ trên lưới ô vuông đơn vị, cạnh đáy nằm trên trục số. Con bấm nút để đổi diện tích S và xem cạnh dài bao nhiêu. Sau đó thử hai chế độ còn lại.', en: 'The square below is drawn to scale on a grid of unit squares, with its bottom side on a number line. Press the buttons to change the area S and see how long the side is. Then try the other two modes.' },
        widget: 'm9-square-roots/square-stretch',
        tasks: [
          { id: 'perfect', auto: true, text: { vi: 'Ở chế độ Hình vuông, con tìm một S cho cạnh là số nguyên và một S thì không. Với S = 7, cạnh nằm giữa hai số nguyên nào?', en: 'In Square mode, find an S that gives a whole-number side and one that does not. For S = 7, the side lies between which two whole numbers?' } },
          { id: 'two', auto: true, text: { vi: 'Đặt S = 2. Cạnh dài khoảng bao nhiêu? Có khớp với câu trả lời ở bước 1 không?', en: 'Set S = 2. About how long is the side? Does it match the answer in step 1?' } },
          { id: 'abs-neg', auto: true, text: { vi: 'Ở chế độ √(A²), con thử một số A âm. √(A²) bằng A hay bằng −A?', en: 'In the √(A²) mode, try a negative A. Is √(A²) equal to A or to −A?' } },
          { id: 'formula', auto: true, text: { vi: 'Ở chế độ Thử công thức, chọn a = 9, b = 16. √(a + b) có bằng √a + √b không?', en: 'In Test a formula, choose a = 9 and b = 16. Is √(a + b) equal to √a + √b?' } }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: { vi: 'Ở bước 2, diện tích 9 cho cạnh đúng bằng 3, còn diện tích 2 cho cạnh không phải số nguyên. Ta bắt đầu từ câu hỏi: số nào bình phương lên bằng 9?', en: 'In step 2, an area of 9 gave a side of exactly 3, but an area of 2 gave a side that is not a whole number. Start with the question: which number squared gives 9?' } },
          { type: 'chain', title: { vi: 'Từ hình vuông đến căn bậc hai', en: 'From a square to square roots' }, items: [
            { svg: pic9, alt: { vi: 'Hình vuông 3 × 3 ô, diện tích 9, cạnh 3. Bên cạnh: x · x = 9, x² = 9, x = 3.', en: 'A 3 × 3 square of 9 cells, side 3. Beside it: x · x = 9, x² = 9, x = 3.' },
              text: { vi: 'Hình vuông diện tích 9 có cạnh 3, vì 3² = 9. Tìm cạnh tức là tìm số x sao cho x² = 9.', en: 'A square of area 9 has side 3, because 3² = 9. Finding the side means finding x with x² = 9.' } },
            { svg: picParab, alt: { vi: 'Đồ thị y = x². Hai điểm (−3; 9) và (3; 9) nằm trên cùng đường ngang y = 9: (−3)² = 9 và 3² = 9.', en: 'The graph of y = x². The points (−3, 9) and (3, 9) lie on the same horizontal line y = 9: (−3)² = 9 and 3² = 9.' },
              text: { vi: '(−3)² cũng bằng 9. **Căn bậc hai** của a là số x mà x² = a, nên 9 có hai căn 3 và −3.', en: '(−3)² is also 9. A **square root** of a is a number x with x² = a, so 9 has two roots: 3 and −3.' } },
            { svg: picLines, alt: { vi: 'Đồ thị y = x² và ba đường ngang: y = 4 cắt đồ thị tại hai điểm x = −2 và x = 2; y = 0 chạm tại một điểm; y = −3 không cắt.', en: 'The graph of y = x² and three horizontal lines: y = 4 meets it at x = −2 and x = 2; y = 0 touches it at one point; y = −3 never meets it.' },
              text: { vi: 'Số dương có hai căn bậc hai đối nhau. Số 0 chỉ có một là 0. Số âm thì không có căn nào.', en: 'A positive number has two opposite square roots. 0 has just one, 0 itself. A negative number has none.' } },
            { svg: picNeg, alt: { vi: '√(−4) = −2 bị gạch đỏ vì (−2)² = +4. Bình phương không bao giờ âm, luôn có x² ≥ 0.', en: '√(−4) = −2 crossed out in red, because (−2)² = +4. A square is never negative: x² ≥ 0.' },
              text: { vi: 'Viết √(−4) = −2 là sai, vì (−2)² = 4. Mọi bình phương đều không âm.', en: 'Writing √(−4) = −2 is wrong, because (−2)² = 4. Every square is non-negative.' } },
            { svg: picArith, alt: { vi: 'Trục số từ −4 đến 4: điểm 3 ghi √9 = 3, điểm −3 ghi −√9 = −3. Dưới cùng, √9 = ±3 bị gạch.', en: 'A number line from −4 to 4: the point 3 is √9 = 3, the point −3 is −√9 = −3. At the bottom, √9 = ±3 is crossed out.' },
              text: { vi: 'Kí hiệu √a chỉ căn không âm, gọi là **căn bậc hai số học** của a. Căn âm viết là −√a.', en: 'The sign √a means only the root that is not negative, the **principal square root** of a. The negative root is written −√a.' } }
          ] },
          { type: 'check', question: { id: 'c-roots', type: 'mcq',
            prompt: { vi: 'Câu nào nói đúng về số 16?', en: 'Which sentence about the number 16 is correct?' },
            options: [
              { text: { vi: 'Có hai căn bậc hai 4 và −4; √16 = 4', en: 'It has two square roots, 4 and −4; √16 = 4' }, correct: true, feedback: { vi: 'Đúng rồi. Vì 4² = (−4)² = 16 nên 16 có hai căn bậc hai, còn kí hiệu √16 chỉ lấy căn không âm là 4.', en: 'Right. 4² = (−4)² = 16, so 16 has two square roots, and the sign √16 takes only the non-negative one, 4.' } },
              { text: { vi: 'Có hai căn bậc hai 4 và −4; √16 = ±4', en: 'It has two square roots, 4 and −4; √16 = ±4' }, feedback: { vi: 'Nửa đầu đúng, nhưng √16 là một số không âm, bằng 4. Muốn nói cả hai căn thì viết 4 và −√16 = −4.', en: 'The first half is right, but √16 is one non-negative number, 4. For both roots, write 4 and −√16 = −4.' } },
              { text: { vi: 'Chỉ có một căn bậc hai là 4', en: 'It has only one square root, 4' }, feedback: { vi: 'Con quên mất số âm rồi. Vì (−4)² = 16 nên −4 cũng là một căn bậc hai của 16.', en: 'You forgot the negative number. (−4)² = 16, so −4 is also a square root of 16.' } },
              { text: { vi: 'Có hai căn bậc hai 8 và −8', en: 'It has two square roots, 8 and −8' }, feedback: { vi: 'Con đã chia đôi 16. Căn bậc hai là số nhân với chính nó, mà 8 · 8 = 64 chứ không phải 16.', en: 'You halved 16. A square root is multiplied by itself: 8 · 8 = 64, not 16.' } }
            ],
            explain: { vi: 'Số dương a có hai căn bậc hai là √a và −√a; kí hiệu √a luôn chỉ căn không âm.', en: 'A positive number a has two square roots, √a and −√a; the sign √a always means the non-negative one.' } } },
          { type: 'callout', kind: 'myth', text: { vi: '**Ngộ nhận:** √9 = ±3. Thật ra kí hiệu √9 chỉ là một số không âm, bằng 3. Câu đúng là: 9 có hai căn bậc hai, đó là √9 = 3 và −√9 = −3.', en: '**Myth:** √9 = ±3. In fact the sign √9 is one non-negative number: 3. The correct sentence is: 9 has two square roots, √9 = 3 and −√9 = −3.' } },
          { type: 'chain', title: { vi: 'Khi số không phải số chính phương', en: 'When the number is not a perfect square' }, items: [
            { svg: picDiag, alt: { vi: 'Hình vuông 2 × 2 ô. Nối trung điểm bốn cạnh được hình vuông xoay màu tím gồm 4 nửa ô, diện tích 2; mỗi cạnh là đường chéo một ô, ghi √2.', en: 'A 2 × 2 square. Joining the midpoints of its sides gives a purple tilted square of 4 half cells, area 2; its side is the diagonal of one cell, marked √2.' },
              text: { vi: 'Hình vuông xoay gồm 4 nửa ô nên có diện tích 2. Mỗi cạnh là đường chéo của một ô, dài √2.', en: 'The tilted square is made of 4 half cells, so its area is 2. Its side is the diagonal of one cell: √2 long.' } },
            { svg: picNested, alt: { vi: 'Ba hình vuông vẽ cùng tỉ lệ: cạnh 1 (diện tích 1), cạnh √2 (diện tích 2), cạnh 2 (diện tích 4). Bên phải: 1,4² = 1,96; 1,5² = 2,25; √2 ≈ 1,41.', en: 'Three squares to the same scale: side 1 (area 1), side √2 (area 2), side 2 (area 4). On the right: 1.4² = 1.96; 1.5² = 2.25; √2 ≈ 1.41.' },
              text: { vi: '1 < 2 < 4 nên 1 < √2 < 2. Thử 1,4² = 1,96 và 1,5² = 2,25, nên √2 ≈ 1,41.', en: 'Since 1 < 2 < 4, we get 1 < √2 < 2. Then 1.4² = 1.96 and 1.5² = 2.25 give √2 ≈ 1.41.' } },
            { svg: picSqrt7, alt: { vi: 'Trục số từ 0 đến 4; đoạn từ 2 đến 3 tô xanh; điểm √7 ≈ 2,65 nằm trong đoạn đó. Trên cùng: 2² = 4 < 7 < 9 = 3².', en: 'A number line from 0 to 4; the part from 2 to 3 is green; the point √7 ≈ 2.65 lies inside it. At the top: 2² = 4 < 7 < 9 = 3².' },
              text: { vi: 'Kẹp số giữa hai **số chính phương** liền nhau: 4 < 7 < 9 nên 2 < √7 < 3.', en: 'Squeeze the number between two neighbouring **perfect squares**: 4 < 7 < 9, so 2 < √7 < 3.' } },
            { svg: picLine, alt: { vi: 'Hình vuông cạnh 1 trên trục số; đường chéo dài √2 quay xuống trục số tới điểm √2. Các điểm √2, √3 và √4 = 2 đặt đúng vị trí.', en: 'A square of side 1 on the number line; its diagonal √2 swings down to the point √2. The points √2, √3 and √4 = 2 are placed exactly.' },
              text: { vi: 'Quay đường chéo xuống trục số được điểm √2. Các số √2 ≈ 1,41 và √3 ≈ 1,73 là số vô tỉ.', en: 'Swing the diagonal down to the number line to get the point √2. √2 ≈ 1.41 and √3 ≈ 1.73 are irrational numbers.' } }
          ] },
          { type: 'callout', kind: 'tip', text: { vi: 'Máy tính bỏ túi chỉ hiện số đã làm tròn. Ví dụ 1,41² = 1,9881, chưa bằng 2. Vì √2 là số vô tỉ nên mọi số thập phân viết ra chỉ là giá trị gần đúng.', en: 'A calculator only shows a rounded number. For example 1.41² = 1.9881, not quite 2. Since √2 is irrational, any decimal you write for it is only an approximation.' } },
          { type: 'check', question: { id: 'c-bound', type: 'mcq',
            prompt: { vi: '√40 nằm giữa hai số nguyên liên tiếp nào?', en: 'Between which two consecutive whole numbers does √40 lie?' },
            options: [
              { text: { vi: '6 và 7', en: '6 and 7' }, correct: true, feedback: { vi: 'Chuẩn rồi. Vì 36 < 40 < 49, tức 6² < 40 < 7², nên 6 < √40 < 7.', en: 'Right. 36 < 40 < 49, that is 6² < 40 < 7², so 6 < √40 < 7.' } },
              { text: { vi: '20 và 21', en: '20 and 21' }, feedback: { vi: 'Con đã chia 40 cho 2. Nhưng 20² = 400, lớn hơn 40 rất nhiều.', en: 'You divided 40 by 2. But 20² = 400, far more than 40.' } },
              { text: { vi: '5 và 6', en: '5 and 6' }, feedback: { vi: 'Vì 6² = 36 vẫn nhỏ hơn 40 nên √40 lớn hơn 6.', en: '6² = 36 is still less than 40, so √40 is more than 6.' } },
              { text: { vi: '7 và 8', en: '7 and 8' }, feedback: { vi: 'Vì 7² = 49 đã lớn hơn 40 nên √40 nhỏ hơn 7.', en: '7² = 49 is already more than 40, so √40 is less than 7.' } }
            ],
            explain: { vi: 'Tìm hai số chính phương liền nhau kẹp số đó: k² < a < (k + 1)² thì k < √a < k + 1.', en: 'Find the two neighbouring perfect squares around the number: if k² < a < (k + 1)², then k < √a < k + 1.' } } },
          { type: 'figure', svg: figSum,
            alt: { vi: 'Hai hình vuông diện tích 9 (cạnh 3) và 16 (cạnh 4) đặt sát nhau, cạnh đáy dài 3 + 4 = 7. Bên phải là hình vuông diện tích 25, cạnh √25 = 5. Trên cùng: √(9 + 16) ≠ √9 + √16.', en: 'Two squares of area 9 (side 3) and 16 (side 4) side by side; their bases add to 3 + 4 = 7. On the right, a square of area 25 with side √25 = 5. At the top: √(9 + 16) ≠ √9 + √16.' },
            caption: { vi: 'Diện tích 9 và 16 gộp lại là 25, nhưng hình vuông diện tích 25 có cạnh 5, không phải 7.', en: 'Areas 9 and 16 together make 25, but the square of area 25 has side 5, not 7.' } },
          { type: 'callout', kind: 'myth', text: { vi: '**Ngộ nhận:** √(a + b) = √a + √b. Thử a = 9, b = 16 sẽ thấy √(9 + 16) = √25 = 5, còn √9 + √16 = 3 + 4 = 7. Cộng diện tích không phải là cộng cạnh.', en: '**Myth:** √(a + b) = √a + √b. Try a = 9, b = 16: √(9 + 16) = √25 = 5, but √9 + √16 = 3 + 4 = 7. Adding areas is not adding sides.' } },
          { type: 'chain', title: { vi: 'Vì sao √(A²) = |A|?', en: 'Why is √(A²) = |A|?' }, items: [
            { svg: picAbs, alt: { vi: '√(5²) = √25 = 5 và √((−5)²) = √25 = 5. Kết quả là 5, không phải −5.', en: '√(5²) = √25 = 5 and √((−5)²) = √25 = 5. The result is 5, not −5.' },
              text: { vi: '√(5²) = 5. Còn với −5 thì (−5)² = 25, mà √25 = 5, nên √((−5)²) = 5 chứ không phải −5.', en: '√(5²) = 5. For −5, (−5)² = 25 and √25 = 5, so √((−5)²) = 5, not −5.' } },
            { svg: picDist, alt: { vi: 'Trục số từ −6 đến 6, điểm −5 và 5 cùng cách 0 năm đơn vị: |−5| = 5, |5| = 5. Dưới: √(A²) = |A|.', en: 'A number line from −6 to 6; the points −5 and 5 are both 5 units from 0: |−5| = 5, |5| = 5. Below: √(A²) = |A|.' },
              text: { vi: 'Kết quả luôn là khoảng cách từ A đến 0, tức là **giá trị tuyệt đối** |A|. Vậy √(A²) = |A| với mọi A.', en: 'The result is always the distance from A to 0, the **absolute value** |A|. So √(A²) = |A| for every A.' } },
            { svg: picEx, alt: { vi: 'Trục số từ 0 đến 3, điểm 2 và điểm √5 ≈ 2,24 nằm bên phải 2. √((2 − √5)²) = |2 − √5| = √5 − 2.', en: 'A number line from 0 to 3; the point 2 and the point √5 ≈ 2.24 to its right. √((2 − √5)²) = |2 − √5| = √5 − 2.' },
              text: { vi: 'Vì 2 < √5 nên 2 − √5 là số âm. Do đó √((2 − √5)²) = |2 − √5| = √5 − 2.', en: 'Since 2 < √5, the number 2 − √5 is negative. So √((2 − √5)²) = |2 − √5| = √5 − 2.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**Ngộ nhận:** √(a²) = a với mọi a. Điều này chỉ đúng khi a ≥ 0. Với a = −5 thì √((−5)²) = 5, bằng −a. Hãy nhớ √(a²) = |a|.', en: '**Myth:** √(a²) = a for every a. This is only true when a ≥ 0. For a = −5, √((−5)²) = 5, which is −a. Remember √(a²) = |a|.' } },
          { type: 'chain', title: { vi: 'Căn thức bậc hai xác định khi nào?', en: 'When is a square root expression defined?' }, items: [
            { svg: picDom1, alt: { vi: '√(x − 2), biểu thức dưới dấu căn là x − 2. Với x = 6 được √4 = 2; với x = 2 được √0 = 0; với x = 1 phải tính √(−1), bị gạch đỏ.', en: '√(x − 2), the expression under the root is x − 2. x = 6 gives √4 = 2; x = 2 gives √0 = 0; x = 1 would need √(−1), crossed out in red.' },
              text: { vi: '√(x − 2) là một **căn thức bậc hai**. Với x = 1 phải tính √(−1), mà số âm không có căn bậc hai.', en: '√(x − 2) is a **square root expression**. For x = 1 we would need √(−1), and a negative number has no square root.' } },
            { svg: picDom2, alt: { vi: 'Trục số từ −1 đến 7: phần x ≥ 2 tô xanh, ghi xác định; phần x < 2 nét đứt đỏ, ghi không xác định. Dưới: x − 2 ≥ 0 ⇔ x ≥ 2.', en: 'A number line from −1 to 7: the part x ≥ 2 is green, marked defined; the part x < 2 is dashed red, marked not defined. Below: x − 2 ≥ 0 ⇔ x ≥ 2.' },
              text: { vi: '√(x − 2) xác định khi x − 2 ≥ 0, tức x ≥ 2. Tổng quát, √A xác định khi A ≥ 0.', en: 'So √(x − 2) is defined when x − 2 ≥ 0, that is x ≥ 2. In general, √A is defined when A ≥ 0.' } }
          ] },
          { type: 'check', question: { id: 'c-domain', type: 'mcq',
            prompt: { vi: 'Căn thức √(3 − x) xác định khi nào?', en: 'When is √(3 − x) defined?' },
            options: [
              { text: { vi: 'x ≤ 3', en: 'x ≤ 3' }, correct: true, feedback: { vi: 'Đúng vậy. Cần 3 − x ≥ 0, tức là 3 ≥ x. Thử x = 5 thì phải tính √(−2), không được.', en: 'Yes. We need 3 − x ≥ 0, that is 3 ≥ x. Try x = 5: it would need √(−2), which is impossible.' } },
              { text: { vi: 'x ≥ 3', en: 'x ≥ 3' }, feedback: { vi: 'Con bị ngược chiều rồi. Thử x = 4 thì 3 − 4 = −1 là số âm.', en: 'That is the wrong way round. Try x = 4: 3 − 4 = −1 is negative.' } },
              { text: { vi: 'x ≥ 0', en: 'x ≥ 0' }, feedback: { vi: 'Phải xét cả biểu thức dưới dấu căn là 3 − x, không chỉ xét x. Thử x = 10 thì 3 − 10 = −7.', en: 'Look at the whole expression under the root, 3 − x, not just x. Try x = 10: 3 − 10 = −7.' } },
              { text: { vi: 'Với mọi x', en: 'For every x' }, feedback: { vi: 'Có những x làm 3 − x âm, ví dụ x = 5. Khi đó căn thức không xác định.', en: 'Some x make 3 − x negative, for example x = 5. Then the expression is not defined.' } }
            ],
            explain: { vi: 'Căn thức √A xác định khi biểu thức dưới dấu căn không âm, tức A ≥ 0.', en: '√A is defined when the expression under the root is not negative: A ≥ 0.' } } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: { vi: 'Sơ đồ: giữa là Căn bậc hai. Bốn ô: hình vuông diện tích 9 có cạnh 3, cạnh bằng căn của diện tích; x² = 9 cho hai căn đối nhau 3 và −3, √9 = 3; trục số với 4 < 7 < 9 nên 2 < √7 < 3; √(A²) = |A| và √A xác định khi A ≥ 0. Dưới cùng, ô đỏ: √(a + b) ≠ √a + √b.', en: 'Map: Square roots in the middle. Four boxes: a square of area 9 has side 3, the side is the root of the area; x² = 9 gives two opposite roots 3 and −3, √9 = 3; a number line with 4 < 7 < 9 so 2 < √7 < 3; √(A²) = |A| and √A is defined when A ≥ 0. At the bottom, in red: √(a + b) ≠ √a + √b.' },
          caption: { vi: 'Cả bài trong một hình.', en: 'The whole lesson in one picture.' } },
        keyPoints: [
          { svg: kpSide, alt: { vi: 'Hình vuông diện tích 9 cạnh 3 và hình vuông diện tích 2 cạnh √2, vẽ cùng tỉ lệ.', en: 'A square of area 9 with side 3 and a square of area 2 with side √2, to the same scale.' },
            text: { vi: '√a là cạnh của hình vuông có diện tích a.', en: '√a is the side of a square with area a.' } },
          { svg: kpTwo, alt: { vi: 'x² = 9 cho x = 3 và x = −3. Trên trục số: √9 = 3 và −√9 = −3.', en: 'x² = 9 gives x = 3 and x = −3. On the number line: √9 = 3 and −√9 = −3.' },
            text: { vi: 'Số dương a có hai căn bậc hai là √a và −√a.', en: 'A positive number a has two square roots: √a and −√a.' } },
          { svg: picLines, alt: { vi: 'Đồ thị y = x²: đường y = 4 cắt tại hai điểm, y = 0 tại một điểm, y = −3 không cắt.', en: 'The graph of y = x²: the line y = 4 meets it twice, y = 0 once, y = −3 never.' },
            text: { vi: 'Số 0 có một căn bậc hai, số âm không có.', en: '0 has one square root; a negative number has none.' } },
          { svg: kpBound, alt: { vi: '4 < 7 < 9 nên 2 < √7 < 3, điểm √7 trên trục số nằm giữa 2 và 3.', en: '4 < 7 < 9, so 2 < √7 < 3; the point √7 lies between 2 and 3 on the number line.' },
            text: { vi: 'Kẹp giữa hai số chính phương để ước lượng: 2 < √7 < 3.', en: 'Squeeze between two perfect squares to estimate: 2 < √7 < 3.' } },
          { svg: kpAbs, alt: { vi: '√(A²) = |A|. √A xác định khi A ≥ 0.', en: '√(A²) = |A|. √A is defined when A ≥ 0.' },
            text: { vi: '√(A²) = |A|, và √A xác định khi A ≥ 0.', en: '√(A²) = |A|, and √A is defined when A ≥ 0.' } },
          { svg: kpTrap, alt: { vi: 'Hai đẳng thức sai bị gạch: √9 = ±3 và √(a + b) = √a + √b.', en: 'Two wrong equations crossed out: √9 = ±3 and √(a + b) = √a + √b.' },
            text: { vi: 'Đừng viết √9 = ±3 hay √(a + b) = √a + √b.', en: 'Never write √9 = ±3 or √(a + b) = √a + √b.' } }
        ],
        links: [
          { lesson: 'm7-rational', note: { vi: 'Ở lớp 7, con đã đặt các số hữu tỉ lên trục số. √2 cũng có đúng một điểm trên trục số nhưng không viết được thành phân số, nên √2 là số vô tỉ.', en: 'In grade 7 you placed rational numbers on the number line. √2 also has its exact point on the line, but it cannot be written as a fraction, so it is irrational.' } },
          { lesson: 'm8-identities', note: { vi: 'Ở lớp 8, con thấy (a + b)² ≠ a² + b². Bài này có bẫy giống hệt theo chiều ngược lại, đó là √(a + b) ≠ √a + √b.', en: 'In grade 8 you saw that (a + b)² ≠ a² + b². This lesson has the same trap the other way round: √(a + b) ≠ √a + √b.' } }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-plusminus', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Minh viết √9 = ±3, vì 3² = 9 và (−3)² = 9. Minh sai ở đâu?', en: 'Minh writes √9 = ±3, because 3² = 9 and (−3)² = 9. What is wrong?' },
            options: [
              { text: { vi: '√9 chỉ là căn không âm, tức là 3', en: '√9 is only the non-negative root: 3' }, correct: true, feedback: { vi: 'Chính xác. 9 đúng là có hai căn bậc hai, nhưng kí hiệu √9 chỉ lấy căn không âm. Căn âm phải viết là −√9.', en: 'Exactly. 9 does have two square roots, but the sign √9 takes only the non-negative one. The negative root is written −√9.' } },
              { text: { vi: 'Không sai, vì 9 có hai căn bậc hai', en: 'Nothing, since 9 has two square roots' }, feedback: { vi: '9 có hai căn bậc hai là đúng, nhưng √9 chỉ là một số không âm. Nếu √9 = ±3 thì √9 sẽ là hai số cùng lúc.', en: 'It is true that 9 has two square roots, but √9 is one non-negative number. If √9 = ±3, it would be two numbers at once.' } },
              { text: { vi: 'Phải viết √9 = −3 mới đúng', en: 'He should write √9 = −3' }, feedback: { vi: '−3 là căn âm, viết là −√9. Còn √9 luôn không âm.', en: '−3 is the negative root, written −√9. √9 itself is never negative.' } },
              { text: { vi: 'Phải viết √9 = 4,5 vì 9 : 2 = 4,5', en: 'It is √9 = 4.5, as 9 : 2 = 4.5' }, feedback: { vi: 'Lấy căn không phải chia đôi. Thử lại: 4,5² = 20,25, không phải 9.', en: 'Taking a root is not halving. Check: 4.5² = 20.25, not 9.' } }
            ],
            explain: { vi: '"Căn bậc hai của 9" là hai số 3 và −3; còn "√9" là một số, bằng 3.', en: '"The square roots of 9" are two numbers, 3 and −3; "√9" is one number, 3.' } },

          { id: 'p-sum', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Lan tính √(16 + 9) = √16 + √9 = 4 + 3 = 7. Lan sai ở bước nào?', en: 'Lan works out √(16 + 9) = √16 + √9 = 4 + 3 = 7. Which step is wrong?' },
            options: [
              { text: { vi: 'Tách √(16 + 9) thành √16 + √9', en: 'Splitting √(16 + 9) into √16 + √9' }, correct: true, feedback: { vi: 'Đúng rồi. Căn của một tổng không tách được. Phải cộng trước: √(16 + 9) = √25 = 5.', en: 'Right. The root of a sum cannot be split. Add first: √(16 + 9) = √25 = 5.' } },
              { text: { vi: 'Tính √16 = 4 và √9 = 3', en: 'Working out √16 = 4 and √9 = 3' }, feedback: { vi: 'Hai phép tính này đúng, vì 4² = 16 và 3² = 9. Lỗi nằm ở bước trước đó.', en: 'Those two are correct: 4² = 16 and 3² = 9. The mistake is in the step before.' } },
              { text: { vi: 'Cộng 4 + 3 = 7', en: 'Adding 4 + 3 = 7' }, feedback: { vi: 'Phép cộng này đúng. Lỗi nằm ở chỗ tách căn của một tổng.', en: 'That addition is correct. The mistake is splitting the root of a sum.' } },
              { text: { vi: 'Không sai bước nào, đáp số 7 là đúng', en: 'No step is wrong, 7 is the right answer' }, feedback: { vi: 'Kiểm tra lại: 7² = 49, không phải 25. Nên √25 không thể bằng 7.', en: 'Check: 7² = 49, not 25. So √25 cannot be 7.' } }
            ],
            explain: { vi: '√(a + b) ≠ √a + √b (trừ khi a hoặc b bằng 0). Luôn tính biểu thức dưới dấu căn trước.', en: '√(a + b) ≠ √a + √b (unless a or b is 0). Always work out the expression under the root first.' } },

          { id: 'p-classify', type: 'classify', kind: 'explain',
            prompt: { vi: 'Mỗi số sau có bao nhiêu căn bậc hai? Xếp vào đúng ô.', en: 'How many square roots does each number have? Put it in the right box.' },
            buckets: [
              { id: 'two', label: { vi: 'Hai căn bậc hai', en: 'Two square roots' } },
              { id: 'one', label: { vi: 'Một căn bậc hai', en: 'One square root' } },
              { id: 'none', label: { vi: 'Không có căn bậc hai', en: 'No square root' } }
            ],
            items: [
              { text: { vi: '25', en: '25' }, bucket: 'two', feedback: { vi: '25 là số dương nên có hai căn bậc hai: 5 và −5.', en: '25 is positive, so it has two square roots: 5 and −5.' } },
              { text: { vi: '0,36', en: '0.36' }, bucket: 'two', feedback: { vi: '0,36 dương nên có hai căn: 0,6 và −0,6, vì 0,6² = 0,36.', en: '0.36 is positive, so it has two roots: 0.6 and −0.6, since 0.6² = 0.36.' } },
              { text: { vi: '2', en: '2' }, bucket: 'two', feedback: { vi: '2 không chính phương nhưng vẫn dương, nên vẫn có hai căn là √2 và −√2.', en: '2 is not a perfect square but it is positive, so it still has two roots: √2 and −√2.' } },
              { text: { vi: '0', en: '0' }, bucket: 'one', feedback: { vi: 'Chỉ có 0² = 0, nên 0 có đúng một căn bậc hai là 0.', en: 'Only 0² = 0, so 0 has exactly one square root: 0.' } },
              { text: { vi: '−9', en: '−9' }, bucket: 'none', feedback: { vi: 'Không có số nào bình phương lên ra −9, vì bình phương luôn không âm. Cả 3² và (−3)² đều bằng +9.', en: 'No number squared gives −9, because squares are never negative. Both 3² and (−3)² are +9.' } },
              { text: { vi: '−1', en: '−1' }, bucket: 'none', feedback: { vi: 'Số âm không có căn bậc hai, vì 1² = (−1)² = 1 chứ không bằng −1.', en: 'A negative number has no square root: 1² = (−1)² = 1, not −1.' } }
            ],
            explain: { vi: 'Số dương có hai căn bậc hai đối nhau, số 0 có một, số âm không có.', en: 'A positive number has two opposite square roots, 0 has one, a negative number has none.' } },

          { id: 'p-abs', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Nếu x < 0 thì √(x²) bằng biểu thức nào?', en: 'If x < 0, which expression is √(x²) equal to?' },
            options: [
              { text: { vi: '−x', en: '−x' }, correct: true, feedback: { vi: 'Đúng thế. √(x²) = |x|, mà x âm nên |x| = −x. Thử x = −3 sẽ thấy √9 = 3 = −(−3).', en: 'Yes. √(x²) = |x|, and for negative x, |x| = −x. Try x = −3: √9 = 3 = −(−3).' } },
              { text: { vi: 'x', en: 'x' }, feedback: { vi: 'Với x = −3, ta có √((−3)²) = √9 = 3, không phải −3. Căn bậc hai số học không bao giờ âm.', en: 'With x = −3, √((−3)²) = √9 = 3, not −3. A principal square root is never negative.' } },
              { text: { vi: 'x²', en: 'x²' }, feedback: { vi: 'Lấy căn làm ngược phép bình phương, nên kết quả không thể vẫn là x². Thử x = −3 sẽ được 3, không phải 9.', en: 'Taking the root undoes squaring, so the result cannot still be x². With x = −3 you get 3, not 9.' } },
              { text: { vi: 'Không xác định', en: 'Not defined' }, feedback: { vi: 'x âm nhưng x² dương, nên √(x²) vẫn xác định. Chỉ cần biểu thức dưới dấu căn không âm.', en: 'x is negative but x² is positive, so √(x²) is defined. Only the expression under the root must be non-negative.' } }
            ],
            explain: { vi: '√(A²) = |A|, tức bằng A khi A ≥ 0 và bằng −A khi A < 0.', en: '√(A²) = |A|: it is A when A ≥ 0 and −A when A < 0.' } },

          { id: 'p-bound', type: 'numeric', kind: 'compute',
            prompt: { vi: '√53 nằm giữa hai số nguyên liên tiếp. Số nhỏ hơn là số nào?', en: '√53 lies between two consecutive whole numbers. What is the smaller one?' },
            answer: 7, tolerance: 0,
            commonErrors: [
              { value: 8, feedback: { vi: '8 là số lớn hơn, vì 64 > 53. Đề hỏi số nhỏ hơn.', en: '8 is the larger one, since 64 > 53. The question asks for the smaller one.' } },
              { value: 26, feedback: { vi: 'Con đã chia đôi 53. Nhưng 26² = 676, lớn hơn 53 rất nhiều.', en: 'You halved 53. But 26² = 676, far more than 53.' } },
              { value: 26.5, feedback: { vi: 'Lấy căn không phải chia đôi. Hãy tìm số chính phương ngay dưới 53.', en: 'Taking a root is not halving. Find the perfect square just below 53.' } },
              { value: 49, feedback: { vi: '49 là số chính phương ngay dưới 53. Đề hỏi căn của nó, tức √49 = 7.', en: '49 is the perfect square just below 53. The question asks for its root: √49 = 7.' } }
            ],
            wrongFeedback: { vi: 'Tìm hai số chính phương liền nhau kẹp 53: … < 53 < …', en: 'Find the two neighbouring perfect squares around 53: … < 53 < …' },
            explain: { vi: '49 < 53 < 64, tức 7² < 53 < 8², nên 7 < √53 < 8.', en: '49 < 53 < 64, that is 7² < 53 < 8², so 7 < √53 < 8.' } },

          { id: 'p-domain', type: 'multi', kind: 'explain',
            prompt: { vi: 'Với những giá trị nào của x thì √(x − 2) xác định? Chọn tất cả.', en: 'For which values of x is √(x − 2) defined? Choose all.' },
            options: [
              { text: { vi: 'x = 2', en: 'x = 2' }, correct: true, feedback: { vi: 'x − 2 = 0 và √0 = 0, nên vẫn xác định.', en: 'x − 2 = 0 and √0 = 0, so it is defined.' } },
              { text: { vi: 'x = 11', en: 'x = 11' }, correct: true, feedback: { vi: 'x − 2 = 9 và √9 = 3.', en: 'x − 2 = 9 and √9 = 3.' } },
              { text: { vi: 'x = 0', en: 'x = 0' }, feedback: { vi: 'x − 2 = −2 âm, nên √(−2) không có nghĩa.', en: 'x − 2 = −2 is negative, so √(−2) means nothing.' } },
              { text: { vi: 'x = 1,5', en: 'x = 1.5' }, feedback: { vi: 'x − 2 = −0,5 vẫn âm. Phải có x ≥ 2.', en: 'x − 2 = −0.5 is still negative. We need x ≥ 2.' } }
            ],
            explain: { vi: '√(x − 2) xác định khi x − 2 ≥ 0, tức là x ≥ 2 (kể cả x = 2).', en: '√(x − 2) is defined when x − 2 ≥ 0, that is x ≥ 2 (x = 2 included).' } },

          { id: 'p-order', type: 'order', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 421\" role=\"img\" aria-label=\"Sơ đồ nối so sánh trên trục số lớp 7 với so sánh căn bậc hai lớp 9\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Lớp 7: Trục số thực</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Gr 7: Real number line</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">a &lt; b ⇔ √a &lt; √b</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"137\" font-size=\"22\">Đưa cùng dạng để so sánh</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"160\" font-size=\"18\">Put in same form to compare</text></g><path d=\"M200,184 L200,212 M193,203 L200,212 L207,203\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"218\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"252\" font-size=\"22\">So sánh căn bậc hai</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"275\" font-size=\"18\">Comparing square roots</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"309\" font-size=\"24\">Bình phương hai số dương</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"334\" font-size=\"19\">Square two positive numbers</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"366\" font-size=\"22\">Số nhỏ nằm bên trái trục số</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"389\" font-size=\"18\">Smaller lies to the left</text></g></svg>", alt: {"vi":"Đưa các số về cùng dạng căn hoặc so bình phương giúp sắp xếp đúng thứ tự trên trục số.","en":"Writing numbers under one square root or comparing squares puts them in order on the number line."} },
            prompt: { vi: 'Ở lớp 7 con đã so sánh các số trên trục số. Hãy xếp các số sau từ bé đến lớn.', en: 'In grade 7 you compared numbers on the number line. Put these numbers in order from smallest to largest.' },
            items: [
              { text: { vi: '1,4', en: '1.4' } },
              { text: { vi: '√2', en: '√2' } },
              { text: { vi: '1,5', en: '1.5' } },
              { text: { vi: '√3', en: '√3' } },
              { text: { vi: '2', en: '2' } }
            ],
            wrongFeedback: { vi: 'So sánh bình phương: 1,4² = 1,96 < 2 nên 1,4 < √2; 1,5² = 2,25 nằm giữa 2 và 3; còn 2² = 4 > 3.', en: 'Compare the squares: 1.4² = 1.96 < 2, so 1.4 < √2; 1.5² = 2.25 lies between 2 and 3; and 2² = 4 > 3.' },
            explain: { vi: 'Với các số không âm, số nào có bình phương lớn hơn thì lớn hơn: 1,96 < 2 < 2,25 < 3 < 4.', en: 'For non-negative numbers, the one with the larger square is larger: 1.96 < 2 < 2.25 < 3 < 4.' } },

          { id: 'p-abs-num', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Tính √((−7)²).', en: 'Work out √((−7)²).' },
            answer: 7, tolerance: 0,
            commonErrors: [
              { value: -7, feedback: { vi: 'Căn bậc hai số học không bao giờ âm. (−7)² = 49, mà √49 = 7.', en: 'A principal square root is never negative. (−7)² = 49 and √49 = 7.' } },
              { value: 49, feedback: { vi: 'Con mới bình phương thôi, còn phải lấy căn nữa, được √49 = 7.', en: 'You only squared. Now take the root: √49 = 7.' } }
            ],
            wrongFeedback: { vi: 'Bình phương trước: (−7)² = 49. Sau đó lấy căn: √49 = ?', en: 'Square first: (−7)² = 49. Then take the root: √49 = ?' },
            explain: { vi: '√((−7)²) = |−7| = 7.', en: '√((−7)²) = |−7| = 7.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Căn bậc hai xuất hiện mỗi khi con biết diện tích hình vuông mà cần tìm cạnh, hay biết một bình phương mà cần tìm số ban đầu.', en: 'Square roots appear whenever you know the area of a square and need its side, or know a square and need the number it came from.' },
        figure: { svg: figFloor, alt: { vi: 'Ba hình vuông chung một góc, vẽ đúng tỉ lệ: nét đứt xanh 16 m² (cạnh 4 m), tô tím 20 m², nét đứt cam 25 m² (cạnh 5 m). 16 < 20 < 25 nên 4 < √20 < 5.', en: 'Three squares sharing one corner, drawn to scale: dashed blue 16 m² (side 4 m), purple 20 m², dashed orange 25 m² (side 5 m). 16 < 20 < 25, so 4 < √20 < 5.' } },
        questions: [
          { id: 'a-floor', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Nền một căn phòng hình vuông có diện tích 20 m². Cạnh phòng dài khoảng bao nhiêu mét?', en: 'A square room has a floor area of 20 m². About how long is each side?' },
            options: [
              { text: { vi: 'Khoảng 4,47 m', en: 'About 4.47 m' }, correct: true, feedback: { vi: 'Đúng rồi. Cạnh là √20 ≈ 4,47 m. Kiểm tra: 4,47² ≈ 19,98, rất gần 20.', en: 'Right. The side is √20 ≈ 4.47 m. Check: 4.47² ≈ 19.98, very close to 20.' } },
              { text: { vi: '10 m, vì 20 : 2 = 10', en: '10 m, because 20 : 2 = 10' }, feedback: { vi: 'Lấy căn không phải chia đôi. Phòng cạnh 10 m có diện tích tới 100 m².', en: 'Taking a root is not halving. A room with 10 m sides has an area of 100 m².' } },
              { text: { vi: '400 m, vì 20² = 400', en: '400 m, because 20² = 400' }, feedback: { vi: 'Con đã bình phương thay vì lấy căn. Đề cho diện tích, cần tìm cạnh nên phải tìm số mà bình phương lên bằng 20.', en: 'You squared instead of taking the root. The area is given; the side is the number whose square is 20.' } },
              { text: { vi: '4 m, vì 4² = 16 gần 20', en: '4 m, because 4² = 16 is near 20' }, feedback: { vi: '4 m chỉ là cận dưới. Vì 16 < 20 nên cạnh phải dài hơn 4 m một chút.', en: '4 m is only the lower bound. Since 16 < 20, the side must be a bit longer than 4 m.' } }
            ],
            explain: { vi: 'Biết diện tích S của hình vuông thì cạnh là √S. Kẹp: 16 < 20 < 25 nên 4 < √20 < 5.', en: 'If a square has area S, its side is √S. Squeeze: 16 < 20 < 25, so 4 < √20 < 5.' } },

          { id: 'a-fall', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Bỏ qua sức cản không khí, quãng đường một vật rơi được sau t giây gần bằng h = 5t² (mét). Một hòn đá rơi từ vách núi cao 80 m thì sau bao nhiêu giây chạm đất?', en: 'Ignoring air resistance, an object falls about h = 5t² metres in t seconds. A stone falls from an 80 m cliff. After how many seconds does it reach the ground?' },
            answer: 4, tolerance: 0, unit: { vi: 'giây', en: 'seconds' },
            commonErrors: [
              { value: 16, feedback: { vi: 'Con mới tìm được t² = 16. Còn phải lấy căn nữa, t = √16.', en: 'You found t² = 16. Now take the root: t = √16.' } },
              { value: -4, feedback: { vi: '−4 cũng là một căn bậc hai của 16, nhưng thời gian không thể âm, nên chỉ lấy căn không âm.', en: '−4 is also a square root of 16, but time cannot be negative, so take the non-negative root.' } },
              { value: 400, feedback: { vi: 'Con đã nhân 80 với 5. Phải chia: t² = 80 : 5 = 16.', en: 'You multiplied 80 by 5. Divide instead: t² = 80 : 5 = 16.' } }
            ],
            wrongFeedback: { vi: '5t² = 80 nên t² = 16. Thời gian không âm nên t = √16.', en: '5t² = 80, so t² = 16. Time is not negative, so t = √16.' },
            explain: { vi: 't² = 80 : 5 = 16, nên t = √16 = 4 giây (bỏ nghiệm −4 vì thời gian không âm).', en: 't² = 80 : 5 = 16, so t = √16 = 4 seconds (drop −4, since time is not negative).' } },

          { id: 'a-double', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Bố muốn làm một vườn rau hình vuông có diện tích gấp 4 lần vườn cũ. Cạnh vườn mới dài gấp mấy lần cạnh vườn cũ?', en: 'Dad wants a new square vegetable garden with 4 times the area of the old one. How many times longer is the new side?' },
            answer: 2, tolerance: 0,
            commonErrors: [
              { value: 4, feedback: { vi: 'Cạnh gấp 4 lần thì diện tích gấp 4 · 4 = 16 lần. Diện tích gấp k lần thì cạnh chỉ gấp √k lần.', en: 'Sides 4 times longer give 4 · 4 = 16 times the area. Area k times bigger means sides only √k times longer.' } },
              { value: 16, feedback: { vi: 'Con đã bình phương 4 thay vì lấy căn. Cạnh gấp √4 lần.', en: 'You squared 4 instead of taking its root. The side grows √4 times.' } }
            ],
            wrongFeedback: { vi: 'Cạnh cũ là a thì diện tích cũ là a². Cạnh nào cho diện tích 4a²?', en: 'If the old side is a, the old area is a². Which side gives an area of 4a²?' },
            explain: { vi: '√(4a²) = 2a (a > 0), nên cạnh gấp √4 = 2 lần.', en: '√(4a²) = 2a (a > 0), so the side is √4 = 2 times longer.' } },

          { id: 'm9-sr-apply-tile-perimeter', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Một tấm thảm hình vuông có diện tích 36 m². Người ta muốn đóng nẹp gỗ viền kín cả bốn cạnh của tấm thảm đó thì cần ít nhất bao nhiêu mét nẹp?', en: 'A square rug has an area of 36 m². At least how many metres of wooden trim are needed to border all four sides?' },
            figure: { svg: picRugTrimQ, alt: { vi: 'Tấm thảm hình vuông diện tích 36 m² có thanh nẹp gỗ viền dọc theo bốn cạnh kèm dấu hỏi tổng độ dài nẹp.', en: 'Square rug of area 36 m² bordered with wooden trim along all four sides and a question mark for the perimeter.' } },
            options: [
              { text: { vi: '24 m', en: '24 m' }, correct: true, feedback: { vi: 'Đúng! Cạnh tấm thảm vuông là √36 = 6 m, nên chu vi cả bốn cạnh là 6 · 4 = 24 m.', en: 'Right! Each side is √36 = 6 m, so the perimeter of all four sides is 6 × 4 = 24 m.' } },
              { text: { vi: '6 m', en: '6 m' }, feedback: { vi: '6 m mới là độ dài một cạnh tấm thảm. Cần viền kín cả bốn cạnh nên phải nhân thêm 4 được 24 m.', en: '6 m is only one side. To border all four sides, multiply by 4 to get 24 m.' } },
              { text: { vi: '36 m', en: '36 m' }, feedback: { vi: '36 m² là diện tích, không phải chu vi. Tìm cạnh trước: √36 = 6 m, rồi tính chu vi 6 · 4 = 24 m.', en: '36 m² is the area, not the perimeter. Find the side √36 = 6 m first, then multiply by 4.' } }
            ],
            explain: { vi: 'Độ dài một cạnh là √36 = 6 m, chu vi tấm thảm vuông là 4 · 6 = 24 m.', en: 'One side is √36 = 6 m, so the square\'s perimeter is 4 × 6 = 24 m.' } }
        ],
        mission: { vi: 'Trên giấy kẻ ô, con vẽ hình vuông 2 × 2 ô rồi nối trung điểm bốn cạnh để được hình vuông xoay có diện tích 2 ô. Dùng thước đo cạnh hình vuông xoay và cạnh một ô, rồi chia hai số đó cho nhau. Con có được khoảng 1,41 không? Sau đó tìm một viên gạch lát nền hình vuông trong nhà, đo cạnh và tính diện tích.', en: 'On squared paper, draw a 2 × 2 square and join the midpoints of its sides to get a tilted square of area 2 cells. Measure the side of the tilted square and the side of one cell with a ruler, then divide one by the other. Do you get about 1.41? Then find a square floor tile at home, measure its side and work out its area.' }
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'sr-two-roots', front: { vi: 'Vì sao 9 có hai căn bậc hai?', en: 'Why does 9 have two square roots?' },
            back: { vi: 'Vì cả 3² và (−3)² đều bằng 9. Số dương nào cũng có hai căn bậc hai đối nhau.', en: 'Because 3² and (−3)² are both 9. Every positive number has two opposite square roots.' } },
          { id: 'sr-principal', front: { vi: '√9 bằng 3 hay ±3? Vì sao?', en: 'Is √9 equal to 3 or ±3? Why?' },
            back: { vi: '√9 = 3. Kí hiệu √ chỉ căn bậc hai số học, tức căn không âm; căn âm viết là −√9.', en: '√9 = 3. The sign √ means the principal root, the non-negative one; the negative root is −√9.' } },
          { id: 'sr-negative', front: { vi: 'Vì sao số âm không có căn bậc hai?', en: 'Why does a negative number have no square root?' },
            back: { vi: 'Bình phương của mọi số đều không âm, nên không có số nào bình phương lên ra số âm.', en: 'The square of any number is never negative, so no number squared gives a negative number.' } },
          { id: 'sr-estimate', front: { vi: 'Làm sao biết √30 nằm giữa hai số nguyên nào?', en: 'How can you tell which two whole numbers √30 lies between?' },
            back: { vi: 'Tìm hai số chính phương kẹp 30: 25 < 30 < 36, nên 5 < √30 < 6.', en: 'Find the perfect squares around 30: 25 < 30 < 36, so 5 < √30 < 6.' } },
          { id: 'sr-abs', front: { vi: 'Cho một ví dụ cho thấy √(a²) = a là sai.', en: 'Give an example showing that √(a²) = a is wrong.' },
            back: { vi: 'Với a = −5, √((−5)²) = √25 = 5, không bằng −5. Đúng phải là √(a²) = |a|.', en: 'With a = −5, √((−5)²) = √25 = 5, not −5. The correct rule is √(a²) = |a|.' } },
          { id: 'sr-domain', front: { vi: 'Căn thức √(x + 1) xác định khi nào?', en: 'When is √(x + 1) defined?' },
            back: { vi: 'Khi x + 1 ≥ 0, tức là x ≥ −1.', en: 'When x + 1 ≥ 0, that is x ≥ −1.' } },
          { id: 'sr-sum', front: { vi: 'Vì sao √(9 + 16) không bằng √9 + √16?', en: 'Why is √(9 + 16) not √9 + √16?' },
            back: { vi: '√(9 + 16) = √25 = 5, còn √9 + √16 = 7. Cộng diện tích hai hình vuông không làm cạnh cộng lại.', en: '√(9 + 16) = √25 = 5, but √9 + √16 = 7. Adding the areas of two squares does not add their sides.' } },
          { id: 'sr-irrational', front: { vi: 'Liên hệ lớp 7, √2 là số gì và nằm ở đâu trên trục số?', en: 'Link to grade 7: what kind of number is √2, and where is it on the number line?' },
            back: { vi: '√2 là số vô tỉ, khoảng 1,41. Điểm √2 chính là chỗ đường chéo hình vuông cạnh 1 chạm vào trục số khi quay xuống.', en: '√2 is irrational, about 1.41. It is where the diagonal of a unit square lands when swung down to the number line.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
