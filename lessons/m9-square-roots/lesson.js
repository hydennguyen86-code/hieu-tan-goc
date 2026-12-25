/* [Opus] m9-square-roots - Căn bậc hai và căn thức bậc hai (Toán 9 KNTT, Chương III, Bài 7).
 * Original text and figures; the textbook is used only for scope, order and terminology.
 * v5 (25/12/2026): checked against the grade-9 maths programme (GDPT 2018: square roots of a real number, radicands, √(A²) = |A|, conditions).
 * Every square is drawn to scale (one unit = u px both ways); every point on a number line sits at its exact value;
 * the graph of y = x² is computed, not sketched.
 * Colour code: PURPLE = the square / root being found, GREEN = correct value, ORANGE = the negative root, RED = mistake.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', MUTED = '#475569', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9';
  var FILL = { blue: '#bfdbfe', orange: '#fed7aa', green: '#bbf7d0', purple: '#ddd6fe', yellow: '#fef3c7' };
  var M = '−';   // true minus sign
  var R2 = Math.SQRT2, R3 = Math.sqrt(3), R5 = Math.sqrt(5), R6 = Math.sqrt(6), R7 = Math.sqrt(7);

  function r1(v) { return Math.round(v * 10) / 10; }
  function B(x, y, vi, en, color, size, anchor) { return T(r1(x), r1(y), vi, en, { size: size || 22, weight: 800, fill: color || INK, anchor: anchor }); }
  /** One label for both languages (numbers and formulas). */
  function F(x, y, s, color, size, anchor) { return B(x, y, s, s, color, size, anchor); }
  function cross(x, y) { return '<path class="cross" d="M' + x + ',' + y + ' l20,20 M' + (x + 20) + ',' + y + ' l-20,20" stroke="' + RED + '" stroke-width="5" stroke-linecap="round"/>'; }
  function tick(x, y) { return '<path d="M' + x + ',' + (y + 10) + ' l7,8 l13,-16" fill="none" stroke="' + GREEN + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function seg(x1, y1, x2, y2, color, w, dash) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + color + '" stroke-width="' + (w || 2) + '"' +
      (dash ? ' stroke-dasharray="7 5"' : '') + ' stroke-linecap="round"/>';
  }
  function dot(x, y, color, r) { return '<circle class="pt" cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + (r || 8) + '" fill="' + color + '" stroke="#fff" stroke-width="2"/>'; }
  /** A square standing on (x, base) with side `side` units of u px; cells = draw the unit grid inside (whole sides only). */
  function sq(x, base, side, u, fill, stroke, cells) {
    var w = r1(side * u), s = '<rect class="sq" data-side="' + (+side.toFixed(4)) + '" x="' + r1(x) + '" y="' + r1(base - side * u) + '" width="' + w + '" height="' + w + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>';
    if (cells) for (var i = 1; i < side; i++) s += seg(x + i * u, base - side * u, x + i * u, base, stroke, 1.5) + seg(x, base - i * u, x + side * u, base - i * u, stroke, 1.5);
    return s;
  }
  function num(v) { return (v < 0 ? M : '') + Math.abs(v); }
  /** Number line: value v sits at x0 + (v − from)·u; ticks at whole numbers, labels for all of them or for those in `labels`. */
  function nline(x0, y, u, from, to, labels) {
    var end = x0 + (to - from) * u, s = seg(x0 - 10, y, end + 12, y, INK, 3) + '<path d="M' + r1(end + 20) + ',' + y + ' l-10,-6 v12 z" fill="' + INK + '"/>';
    for (var v = from; v <= to; v++) {
      s += seg(x0 + (v - from) * u, y - 7, x0 + (v - from) * u, y + 7, INK, 2.5);
      if (!labels || labels.indexOf(v) >= 0) s += F(x0 + (v - from) * u, y + 28, num(v), MUTED);
    }
    return s;
  }
  /** y = x² for |x| ≤ xmax, origin (ox, oy), sx px per unit across, sy px per unit up. Computed point by point. */
  function parabola(ox, oy, sx, sy, xmax) {
    var d = '';
    for (var i = 0; i <= 60; i++) { var x = -xmax + 2 * xmax * i / 60; d += (i ? ' L' : 'M') + r1(ox + x * sx) + ',' + r1(oy - x * x * sy); }
    return '<path class="parabola" d="' + d + '" fill="none" stroke="' + PURPLE + '" stroke-width="3.5" stroke-linejoin="round"/>';
  }

  /* ---------- hook: the old bed, 1 m by 1 m; the new one is left open (its size is the question) ---------- */
  function plant(x, y) { return '<path d="M' + x + ',' + y + ' q-14,-4 -12,-16 q12,2 12,16 q14,-4 12,-16 q-12,2 -12,16 z" fill="#4ade80" stroke="#166534" stroke-width="1.5"/>'; }
  var figHook = card('<rect class="bed" x="40" y="62" width="100" height="100" rx="3" fill="#a16207" stroke="#713f12" stroke-width="5"/>' +
    [66, 114].map(function (x) { return plant(x, 104) + plant(x, 148); }).join('') + F(90, 44, '1 m²', BLUE) + F(90, 194, '1 m', BLUE) +
    arrow(160, 112, 200, 112) + '<path class="open" d="M232,40 V162 H370" fill="none" stroke="' + PURPLE + '" stroke-width="4" stroke-dasharray="9 7"/>' + F(302, 110, '2 m²', PURPLE) + F(302, 194, '? m', PURPLE), 212);

  /* ---------- chain 1: from a square to square roots ---------- */
  var pic9 = card(sq(44, 164, 3, 42, FILL.blue, BLUE, true) + F(107, 194, '3', BLUE) + F(24, 109, '3', BLUE) +
    B(286, 70, '9 ô vuông', '9 squares', INK) + F(286, 142, '3² = 9', GREEN, 28), 212);

  /* y = x²: origin (200, 196), 44 px per unit across, 14.5 px per unit up; points (−3; 9) and (3; 9) */
  var picParab = card(seg(46, 196, 354, 196, INK, 2.5) + seg(200, 210, 200, 44, INK, 2) + parabola(200, 196, 44, 14.5, 3.15) +
    seg(68, 65.5, 332, 65.5, MUTED, 2, true) + seg(68, 65.5, 68, 196, ORANGE, 2, true) + seg(332, 65.5, 332, 196, BLUE, 2, true) +
    dot(68, 65.5, ORANGE, 7) + dot(332, 65.5, BLUE, 7) + F(188, 58, '9', INK, 22, 'end') + F(68, 226, M + '3', ORANGE) + F(332, 226, '3', BLUE) +
    F(84, 30, '(' + M + '3)² = 9', ORANGE) + F(200, 30, 'y = x²', PURPLE) + F(322, 30, '3² = 9', BLUE), 240);

  /* y = x² cut by y = 4 (two points ±2), y = 0 (one point), y = −3 (none): origin (170, 140), 40 px across, 16 px up */
  var picLines = card(seg(170, 204, 170, 12, '#94a3b8', 2) + parabola(170, 140, 40, 16, 2.75) +
    seg(52, 76, 288, 76, GREEN, 3) + seg(52, 140, 288, 140, INK, 3) + seg(52, 188, 288, 188, RED, 3, true) +
    dot(90, 76, GREEN, 7) + dot(250, 76, GREEN, 7) + dot(170, 140, PURPLE, 7) + F(74, 105, M + '2', GREEN) + F(264, 105, '2', GREEN) +
    F(30, 84, '4', GREEN) + F(30, 148, '0', INK) + F(28, 196, M + '3', RED) +
    B(345, 84, 'hai căn', '2 roots', GREEN) + B(345, 148, 'một căn', '1 root', PURPLE) + B(345, 196, 'không', 'none', RED), 230);

  var picNeg = card(F(166, 52, '√(' + M + '100) = ' + M + '10', RED, 26) + cross(290, 33) + F(200, 112, '(' + M + '10)² = 100', ORANGE, 26) +
    B(200, 160, 'bình phương luôn ≥ 0', 'squares are always ≥ 0', INK), 200);

  /* √9 and −√9 on a number line −4..4 (40 px per unit) */
  var picArith = card(B(200, 32, 'hai căn bậc hai của 9', 'the two square roots of 9', INK) + nline(40, 118, 40, -4, 4) + dot(320, 118, GREEN) + dot(80, 118, ORANGE) +
    F(320, 92, '√9 = 3', GREEN) + F(80, 92, M + '√9 = ' + M + '3', ORANGE) + F(176, 200, '√9 = ±3', RED) + cross(246, 182), 218);

  /* ---------- chain 2: numbers that are not perfect squares ---------- */
  /* a 2 × 2 square (u = 65); joining the midpoints of its sides gives a square made of 4 half cells: area 2, side = a cell's diagonal */
  var picDiag = card(sq(40, 165, 2, 65, 'none', '#64748b', true) +
    '<path class="tilted" d="M105,35 L170,100 L105,165 L40,100 Z" fill="' + FILL.purple + '" fill-opacity="0.85" stroke="' + PURPLE + '" stroke-width="3"/>' +
    seg(40, 100, 170, 100, '#64748b', 1.5) + seg(105, 35, 105, 165, '#64748b', 1.5) +
    B(290, 58, '4 nửa ô vuông', '4 half squares', INK) + B(290, 108, 'rộng 2 ô', 'area 2', PURPLE) + B(290, 158, 'cạnh √2', 'side √2', PURPLE), 200);

  /* squares of side 1, √2, 2 on one baseline (u = 50) */
  var picNested = card(sq(16, 178, 1, 50, FILL.blue, BLUE) + sq(80, 178, R2, 50, FILL.purple, PURPLE) + sq(166, 178, 2, 50, FILL.blue, BLUE) +
    F(41, 161, '1', BLUE) + F(80 + 25 * R2, 151, '2', PURPLE) + F(216, 136, '4', BLUE) + F(41, 208, '1', BLUE) + F(80 + 25 * R2, 208, '√2', PURPLE) + F(216, 208, '2', BLUE) +
    B(104, 32, '1,4² = 1,96', '1.4² = 1.96', INK) + B(296, 32, '1,5² = 2,25', '1.5² = 2.25', INK) + B(336, 128, '√2 ≈ 1,4', '√2 ≈ 1.4', GREEN), 226);

  /* areas 3 and 6 at one scale (u = 44) */
  var picBigger = card(F(200, 34, '0 ≤ a < b ⇒ √a < √b', PURPLE) + sq(56, 168, R3, 44, FILL.blue, BLUE) + sq(228, 168, R6, 44, FILL.orange, ORANGE) +
    F(56 + 22 * R3, 138, '3', BLUE) + F(228 + 22 * R6, 122, '6', ORANGE) + F(180, 138, '<', INK, 26) +
    F(56 + 22 * R3, 200, '√3', BLUE) + F(180, 200, '<', INK, 26) + F(228 + 22 * R6, 200, '√6', ORANGE), 218);

  /* √7 between 2 and 3 on a number line 0..4 (80 px per unit) */
  var picSqrt7 = card(F(200, 34, '4 < 7 < 9', INK) + F(200, 66, '2 < √7 < 3', GREEN) + nline(40, 136, 80, 0, 4) + seg(200, 136, 280, 136, GREEN, 7) +
    dot(40 + 80 * R7, 136, PURPLE) + F(40 + 80 * R7, 112, '√7', PURPLE) + B(200, 200, '√7 ≈ 2,65', '√7 ≈ 2.65', PURPLE), 238);

  /* unit square on [0; 1], its diagonal √2 swung down to the number line (150 px per unit) */
  var XS2 = 40 + 150 * R2, XS3 = 40 + 150 * R3;
  var picLine = card(sq(40, 180, 1, 150, FILL.yellow, '#b45309') + seg(40, 180, 190, 30, PURPLE, 3.5) +
    '<path class="arc" d="M190,30 A' + r1(150 * R2) + ',' + r1(150 * R2) + ' 0 0 1 ' + r1(XS2) + ',180" fill="none" stroke="' + PURPLE + '" stroke-width="2.5" stroke-dasharray="7 5"/>' +
    seg(30, 180, 372, 180, INK, 3) + '<path d="M380,180 l-10,-6 v12 z" fill="' + INK + '"/>' + [40, 190, 340].map(function (x) { return seg(x, 173, x, 187, INK, 2.5); }).join('') +
    dot(XS2, 180, PURPLE, 7) + dot(XS3, 180, ORANGE, 7) + F(40, 210, '0', MUTED) + F(190, 210, '1', MUTED) + F(XS2, 210, '√2', PURPLE) + F(XS3, 210, '√3', ORANGE) + F(340, 210, '2', MUTED) +
    F(90, 96, '√2', PURPLE) + B(322, 56, '√2 ≈ 1,41', '√2 ≈ 1.41', PURPLE) + B(322, 110, '√3 ≈ 1,73', '√3 ≈ 1.73', ORANGE), 226);

  /* squares of area 9 and 16 next to each other, and the square of area 25 (u = 20) */
  var figSum = card(sq(20, 124, 3, 20, FILL.blue, BLUE) + sq(80, 124, 4, 20, FILL.orange, ORANGE) + sq(244, 124, 5, 20, FILL.green, GREEN) +
    F(50, 102, '9', BLUE) + F(120, 92, '16', ORANGE) + F(294, 82, '25', GREEN) + F(90, 156, '3 + 4 > 5', INK) + F(294, 156, '√25 = 5', GREEN) +
    F(200, 200, '√(9 + 16) ≠ √9 + √16', RED), 218);

  /* ---------- chain 3: √(A²) = |A| ---------- */
  function ball(x, y, s, color) { return '<circle cx="' + x + '" cy="' + y + '" r="28" fill="#fff" stroke="' + color + '" stroke-width="3"/>' + F(x, y + 8, s, color); }
  var picAbs = card(ball(56, 52, '5', BLUE) + ball(56, 148, M + '5', ORANGE) + ball(200, 100, '25', INK) + ball(344, 100, '5', GREEN) +
    arrow(88, 62, 168, 88) + arrow(88, 138, 168, 112) + arrow(234, 100, 308, 100) + F(134, 48, '( )²', MUTED) + F(271, 84, '√', MUTED, 26), 200);

  /* distance to 0 on a number line −6..6 (25 px per unit) */
  var picDist = card(F(137, 48, '|' + M + '5| = 5', ORANGE) + F(262, 48, '|5| = 5', BLUE) + seg(75, 72, 200, 72, GREEN, 4) + seg(200, 72, 325, 72, GREEN, 4) +
    [75, 200, 325].map(function (x) { return seg(x, 64, x, 80, GREEN, 3); }).join('') + nline(50, 106, 25, -6, 6, [-5, 0, 5]) + dot(75, 106, ORANGE) + dot(325, 106, BLUE) +
    F(200, 186, '√(A²) = |A|', PURPLE, 26), 206);

  /* 2 and √5 on a number line 0..3 (100 px per unit) */
  var picEx = card(F(200, 36, '√((2 ' + M + ' √5)²) = |2 ' + M + ' √5|', INK) + nline(50, 114, 100, 0, 3) + seg(250, 114, 50 + 100 * R5, 114, ORANGE, 7) +
    dot(250, 114, BLUE, 7) + dot(50 + 100 * R5, 114, PURPLE, 7) + F(54 + 100 * R5, 88, '√5', PURPLE) + F(200, 190, '|2 ' + M + ' √5| = √5 ' + M + ' 2', GREEN), 208);

  /* ---------- chain 4: when is √A defined? ---------- */
  var picDom1 = card(F(200, 40, '√(x ' + M + ' 1)', PURPLE, 26) + F(160, 90, 'x = 10 :  √9 = 3', GREEN) + tick(300, 72) + F(160, 130, 'x = 1 :  √0 = 0', GREEN) + tick(300, 112) +
    F(160, 170, 'x = 0 :  √(' + M + '1)', RED) + cross(300, 152), 192);
  /* number line −1..7 (36 px per unit): x ≥ 1 defined (green ray, closed dot at 1), x < 1 not defined */
  var picDom2 = card(B(92, 36, 'vô nghĩa', 'not defined', RED) + B(262, 36, 'xác định', 'defined', GREEN) + nline(40, 104, 36, -1, 7) + seg(40, 104, 102, 104, RED, 6, true) +
    seg(112, 104, 328, 104, GREEN, 7) + dot(112, 104, GREEN) + F(200, 180, 'x ' + M + ' 1 ≥ 0 ⇔ x ≥ 1', INK), 200);

  /* ---------- summary map: one question, three cases, then what √a is and what it can do ---------- */
  function box(x, y, w, h, color, fill) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + (fill || '#ffffff') + '" stroke="' + color + '" stroke-width="3"/>'; }
  var figMap = card(box(60, 12, 280, 66, PURPLE, '#ede9fe') + B(200, 40, 'Tìm x để x² = a', 'Find x so that x² = a', '#4c1d95') +
    arrow(110, 82, 80, 106) + arrow(200, 82, 200, 106) + arrow(290, 82, 320, 106) +
    box(12, 112, 116, 102, GREEN) + F(70, 140, 'a > 0', INK) + F(70, 172, '√a', GREEN) + F(70, 202, M + '√a', ORANGE) +
    box(142, 112, 116, 102, INK) + F(200, 140, 'a = 0', INK) + F(200, 172, '0', GREEN) +
    box(272, 112, 116, 102, RED) + F(330, 140, 'a < 0', INK) + B(330, 172, 'không', 'none', RED) +
    arrow(70, 218, 70, 242) + box(12, 248, 376, 88, PURPLE) + F(200, 278, '√a ≥ 0', GREEN) + B(200, 306, 'cạnh hình vuông rộng a', 'side of a square of area a', INK) +
    arrow(103, 340, 103, 364) + arrow(297, 340, 297, 364) +
    box(12, 370, 182, 112, BLUE) + B(103, 398, 'ước lượng', 'estimate', INK) + F(103, 444, '4 < 7 < 9', BLUE) + F(103, 472, '2 < √7 < 3', GREEN) +
    box(206, 370, 182, 112, BLUE) + B(297, 398, 'căn của A²', 'root of A²', INK) + F(297, 444, '√(A²) = |A|', PURPLE) + F(297, 472, '|' + M + '5| = 5', GREEN) +
    box(12, 498, 376, 64, GREEN) + B(200, 525, '√A xác định khi A ≥ 0', '√A is defined when A ≥ 0', INK) +
    box(12, 576, 376, 72, RED, '#fef2f2') + F(200, 604, 'a > 0, b > 0', INK) + F(200, 634, '√(a + b) ≠ √a + √b', RED), 660);

  /* ---------- key points ---------- */
  var kpSide = card(sq(30, 164, 3, 42, FILL.blue, BLUE) + F(93, 108, '9', BLUE) + F(93, 194, '3', BLUE) + sq(186, 164, R2, 42, FILL.purple, PURPLE) + F(186 + 21 * R2, 142, '2', PURPLE) + F(186 + 21 * R2, 194, '√2', PURPLE) +
    B(322, 84, 'rộng a', 'area a', INK) + B(322, 142, 'cạnh √a', 'side √a', PURPLE), 212);
  var kpTwo = card(F(200, 34, 'x² = 9', INK) + nline(40, 104, 40, -4, 4) + dot(320, 104, GREEN) + dot(80, 104, ORANGE) + F(320, 78, '√9', GREEN) + F(80, 78, M + '√9', ORANGE), 152);
  var kpAbs = card(F(200, 44, '√(A²) = |A|', PURPLE, 28) + F(200, 100, '√A', INK, 28) + nline(60, 140, 40, -3, 4, [0]) + seg(180, 140, 336, 140, GREEN, 7) + dot(180, 140, GREEN) + F(320, 116, 'A ≥ 0', GREEN), 188);
  var kpTrap = card(F(150, 56, '√9 = ±3', RED, 26) + cross(330, 37) + F(170, 116, '√(a + b) = √a + √b', RED) + cross(330, 98), 146);

  /* ---------- practice and apply ---------- */
  /* p-order: the grade-7 line with opposite numbers, and the rule for roots with its condition */
  var picOrder = card(B(200, 32, 'Lớp 7: trục số', 'Grade 7: number line', BLUE) + seg(30, 92, 366, 92, INK, 3) + '<path d="M376,92 l-10,-6 v12 z" fill="' + INK + '"/>' +
    [[70, M + 'b'], [130, M + 'a'], [200, '0'], [270, 'a'], [330, 'b']].map(function (p) { return seg(p[0], 85, p[0], 99, INK, 2.5) + F(p[0], 120, p[1], p[0] === 200 ? MUTED : INK); }).join('') +
    seg(24, 142, 376, 142, '#cbd5e1', 2) + B(200, 174, 'Lớp 9: căn bậc hai', 'Grade 9: square roots', GREEN) + F(200, 232, '0 ≤ a < b ⇔ √a < √b', GREEN), 252);

  /* a square stage seen from above; only its area is given */
  var figStage = card('<rect class="cover" x="118" y="12" width="164" height="164" fill="#bae6fd" stroke="#0369a1" stroke-width="3" stroke-dasharray="7 5"/>' +
    '<rect class="stage" x="130" y="24" width="140" height="140" fill="#fde68a" stroke="#92400e" stroke-width="3"/>' + F(200, 102, '30 m²', '#92400e') + F(200, 208, '? m', '#075985') , 226);

  /* a square mat of 36 m² with a trim on all four sides: no side length, no scale */
  var picMat = card('<rect class="trim" x="126" y="16" width="148" height="148" rx="4" fill="#a16207"/><rect class="mat" x="134" y="24" width="132" height="132" fill="' + FILL.blue + '"/>' +
    F(200, 98, '36 m²', BLUE) + B(200, 196, 'nẹp dài ? m', 'trim: ? m', ORANGE), 236);

  KL.registerLesson({
    id: 'm9-square-roots',
    version: 5,
    minutes: 32,
    summary: { vi: 'Muốn hình vuông rộng gấp đôi thì cạnh phải dài bao nhiêu? Và vì sao √9 chỉ bằng 3 dù (−3)² cũng bằng 9?', en: 'To double the area of a square, how long must its side be? And why is √9 only 3 even though (−3)² is also 9?' },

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
        scenario: { vi: 'Nhà con có một bồn rau hình vuông cạnh 1 m, rộng 1 m². Con muốn đóng một bồn vuông mới rộng gấp đôi, tức là 2 m².', en: 'At home you have a square vegetable bed with 1 m sides, so its area is 1 m². You want to build a new square bed with double the area: 2 m².' },
        figure: { svg: figHook, alt: { vi: 'Bồn rau vuông cạnh 1 m, rộng 1 m². Bên cạnh là góc của bồn mới rộng 2 m², cạnh chưa biết.', en: 'A square bed with 1 m sides and area 1 m². Next to it, one corner of the new 2 m² bed; its side is unknown.' } },
        prompt: { vi: 'Con đoán cạnh bồn mới dài bao nhiêu?', en: 'How long do you think the side of the new bed is?' },
        options: [
          { text: { vi: 'Bằng 2 m', en: 'Exactly 2 m' } },
          { text: { vi: 'Bằng 1,5 m', en: 'Exactly 1.5 m' } },
          { text: { vi: 'Khoảng 1,4 m', en: 'About 1.4 m' } }
        ],
        answer: 2,
        reveal: { vi: 'Cạnh khoảng 1,4 m. Cạnh dài gấp đôi thì bồn rộng gấp bốn, quá nhiều. Cạnh 1,5 m vẫn hơi thừa. Con cần một số có bình phương bằng 2. Số đó viết là √2, đọc là **căn bậc hai số học** của 2.', en: 'The side is about 1.4 m. If the side is twice as long, the bed is four times as large, far too much. Even 1.5 m is a little too long. You need a number whose square is 2. We write it √2, the **principal square root** of 2.' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Có bốn trò, mỗi trò bốn câu. Con đọc câu hỏi, bấm một ô để đoán, rồi xem hình kết quả. Mỗi câu chỉ tính lần đoán đầu tiên.', en: 'There are four games with four questions each. Read the question, press a box to guess, then look at the result. Only your first guess of each question counts.' },
        widget: 'm9-square-roots/square-stretch',
        tasks: [
          { id: 'perfect', auto: true, text: { vi: 'Trò Tìm cạnh: đoán đúng ngay lần đầu cạnh hình vuông ở 3 câu.', en: 'Find the side: guess the side of the square right the first time in 3 questions.' } },
          { id: 'two', auto: true, text: { vi: 'Trò Tìm x: đoán đúng ngay lần đầu ở 3 câu. Nhớ xét cả số âm.', en: 'Find x: guess right the first time in 3 questions. Think of negative numbers too.' } },
          { id: 'abs-neg', auto: true, text: { vi: 'Trò Căn của A²: đoán đúng ngay lần đầu ở 3 câu.', en: 'Root of A²: guess right the first time in 3 questions.' } },
          { id: 'formula', auto: true, text: { vi: 'Trò Căn của tổng: đoán đúng ngay lần đầu ở 3 câu.', en: 'Root of a sum: guess right the first time in 3 questions.' } }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: { vi: 'Biết diện tích hình vuông, con đi tìm cạnh. Đó là đi tìm một số khi đã biết bình phương của số ấy. Có mấy số như thế?', en: 'You know the area of a square and look for its side. That means finding a number when you know its square. How many such numbers are there?' } },
          { type: 'chain', title: { vi: 'Từ hình vuông đến căn bậc hai', en: 'From a square to square roots' }, items: [
            { svg: pic9, alt: { vi: 'Hình vuông 3 × 3 ô, có 9 ô vuông, cạnh 3.', en: 'A 3 × 3 square of 9 cells, side 3.' },
              text: { vi: 'Hình vuông rộng 9 ô có cạnh 3, vì 3² = 9.', en: 'A square of 9 cells has side 3, because 3² = 9.' } },
            { svg: picParab, alt: { vi: 'Đồ thị y = x². Hai điểm (−3; 9) và (3; 9) nằm trên cùng đường ngang y = 9.', en: 'The graph of y = x². The points (−3, 9) and (3, 9) lie on the same horizontal line y = 9.' },
              text: { vi: '(−3)² cũng bằng 9. **Căn bậc hai** của a là số x mà x² = a, nên 9 có hai căn 3 và −3.', en: '(−3)² is also 9. A **square root** of a is a number x with x² = a, so 9 has two roots: 3 and −3.' } },
            { svg: picLines, alt: { vi: 'Đồ thị y = x² và ba đường ngang: đường ở mức 4 cắt tại hai điểm có hoành độ −2 và 2; đường ở mức 0 chạm tại một điểm; đường ở mức −3 không cắt.', en: 'The graph of y = x² and three horizontal lines: the one at level 4 meets it at two points, above −2 and 2; the one at level 0 touches it at one point; the one at level −3 never meets it.' },
              text: { vi: 'Số dương có hai căn bậc hai đối nhau. Số 0 chỉ có một căn là 0. Số âm không có căn bậc hai.', en: 'A positive number has two opposite square roots. 0 has just one, 0 itself. A negative number has none.' } },
            { svg: picNeg, alt: { vi: '√(−100) = −10 bị gạch đỏ vì (−10)² = 100. Bình phương luôn từ 0 trở lên.', en: '√(−100) = −10 crossed out in red, because (−10)² = 100. Squares are always 0 or more.' },
              text: { vi: 'Viết √(−100) = −10 là sai, vì (−10)² = 100. Không số nào có bình phương bằng −100.', en: 'Writing √(−100) = −10 is wrong, because (−10)² = 100. No number has the square −100.' } },
            { svg: picArith, alt: { vi: 'Trục số từ −4 đến 4: điểm 3 ghi √9 = 3, điểm −3 ghi −√9 = −3. Dưới cùng, √9 = ±3 bị gạch.', en: 'A number line from −4 to 4: the point 3 is √9 = 3, the point −3 is −√9 = −3. At the bottom, √9 = ±3 is crossed out.' },
              text: { vi: 'Kí hiệu √a chỉ căn không âm, gọi là **căn bậc hai số học** của a. Căn còn lại viết là −√a.', en: 'The sign √a means only the root that is not negative, the **principal square root** of a. The other root is −√a.' } }
          ] },
          { type: 'check', question: { id: 'c-roots', type: 'mcq',
            prompt: { vi: 'Câu nào nói đúng về số 121?', en: 'Which sentence about the number 121 is correct?' },
            options: [
              { text: { vi: 'Có hai căn bậc hai là 11 và −11; √121 = 11', en: 'It has two square roots, 11 and −11; √121 = 11' }, correct: true, feedback: { vi: '11² và (−11)² đều bằng 121, còn kí hiệu √121 chỉ lấy căn không âm.', en: '11² and (−11)² are both 121, and the sign √121 takes only the root that is not negative.' } },
              { text: { vi: 'Có hai căn bậc hai là 11 và −11; √121 = ±11', en: 'It has two square roots, 11 and −11; √121 = ±11' }, feedback: { vi: 'Nửa đầu đúng. Nhưng kí hiệu √121 chỉ là một số, không thể là hai số cùng lúc.', en: 'The first half is right. But the sign √121 is one number; it cannot be two numbers at once.' } },
              { text: { vi: 'Chỉ có một căn bậc hai là 11; √121 = 11', en: 'It has only one square root, 11; √121 = 11' }, feedback: { vi: 'Con thử bình phương −11 xem được bao nhiêu.', en: 'Try squaring −11. What do you get?' } },
              { text: { vi: 'Có hai căn bậc hai là 60,5 và −60,5', en: 'It has two square roots, 60.5 and −60.5' }, feedback: { vi: 'Con đã chia đôi 121. Thử lại 60,5 · 60,5 thì được hơn 3000.', en: 'You halved 121. Check: 60.5 · 60.5 is more than 3000.' } }
            ],
            explain: { vi: 'Số dương a có hai căn bậc hai là √a và −√a. Kí hiệu √a luôn chỉ căn không âm.', en: 'A positive number a has two square roots, √a and −√a. The sign √a always means the one that is not negative.' } } },
          { type: 'callout', kind: 'myth', text: { vi: '**Ngộ nhận:** √9 = ±3. Số 9 có hai căn bậc hai là 3 và −3, nhưng √9 chỉ là một số, đó là 3.', en: '**Myth:** √9 = ±3. The number 9 has two square roots, 3 and −3, but √9 is just one number: 3.' } },
          { type: 'chain', title: { vi: 'Khi cạnh không phải số nguyên', en: 'When the side is not a whole number' }, items: [
            { svg: picDiag, alt: { vi: 'Hình vuông 2 × 2 ô. Nối trung điểm bốn cạnh được hình vuông xoay màu tím gồm 4 nửa ô, diện tích 2, cạnh √2.', en: 'A 2 × 2 square. Joining the midpoints of its sides gives a purple tilted square of 4 half cells: area 2, side √2.' },
              text: { vi: 'Hình vuông xoay gồm 4 nửa ô nên rộng 2 ô. Cạnh của hình là √2, vậy (√2)² bằng đúng 2.', en: 'The tilted square is made of 4 half cells, so its area is 2. Its side is √2, so (√2)² is exactly 2.' } },
            { svg: picNested, alt: { vi: 'Ba hình vuông vẽ cùng tỉ lệ, diện tích 1, 2 và 4, cạnh 1, √2 và 2. Phía trên: 1,4² = 1,96 và 1,5² = 2,25.', en: 'Three squares to the same scale, with areas 1, 2 and 4 and sides 1, √2 and 2. Above: 1.4² = 1.96 and 1.5² = 2.25.' },
              text: { vi: 'Số 2 nằm giữa 1,4² và 1,5², nên √2 nằm giữa 1,4 và 1,5.', en: '2 lies between 1.4² and 1.5², so √2 lies between 1.4 and 1.5.' } },
            { svg: picBigger, alt: { vi: 'Hình vuông diện tích 3 cạnh √3 và hình vuông diện tích 6 cạnh √6, vẽ cùng tỉ lệ. Nếu 0 ≤ a < b thì √a < √b.', en: 'A square of area 3 with side √3 and a square of area 6 with side √6, to the same scale. If 0 ≤ a < b, then √a < √b.' },
              text: { vi: 'Hình vuông rộng hơn thì cạnh dài hơn. Vậy nếu 0 ≤ a < b thì √a < √b.', en: 'A larger square has a longer side. So if 0 ≤ a < b, then √a < √b.' } },
            { svg: picSqrt7, alt: { vi: 'Trục số từ 0 đến 4; đoạn từ 2 đến 3 tô xanh; điểm √7 ≈ 2,65 nằm trong đoạn đó. Trên cùng: 4 < 7 < 9.', en: 'A number line from 0 to 4; the part from 2 to 3 is green; the point √7 ≈ 2.65 lies inside it. At the top: 4 < 7 < 9.' },
              text: { vi: 'Kẹp số giữa hai **số chính phương** liền nhau: 4 < 7 < 9 nên 2 < √7 < 3.', en: 'Squeeze the number between two neighbouring **perfect squares**: 4 < 7 < 9, so 2 < √7 < 3.' } },
            { svg: picLine, alt: { vi: 'Hình vuông cạnh 1 trên trục số; đường chéo dài √2 quay xuống trục số tới điểm √2. Điểm √3 nằm giữa √2 và 2.', en: 'A square of side 1 on the number line; its diagonal √2 swings down to the point √2. The point √3 lies between √2 and 2.' },
              text: { vi: 'Quay đường chéo xuống trục số thì được điểm √2. Các số √2 và √3 đều là số vô tỉ.', en: 'Swing the diagonal down to the number line to get the point √2. Both √2 and √3 are irrational numbers.' } }
          ] },
          { type: 'callout', kind: 'tip', text: { vi: 'Máy tính hiện √2 ≈ 1,41 là số đã làm tròn. Thử lại sẽ thấy 1,41² = 1,9881, chưa tới 2.', en: 'A calculator shows √2 ≈ 1.41, a rounded number. Check it: 1.41² = 1.9881, not quite 2.' } },
          { type: 'check', question: { id: 'c-bound', type: 'mcq',
            prompt: { vi: '√40 nằm giữa hai số nguyên liên tiếp nào?', en: 'Between which two consecutive whole numbers does √40 lie?' },
            options: [
              { text: { vi: '6 và 7', en: '6 and 7' }, correct: true, feedback: { vi: '6² = 36 và 7² = 49, mà 36 < 40 < 49.', en: '6² = 36 and 7² = 49, and 36 < 40 < 49.' } },
              { text: { vi: '20 và 21', en: '20 and 21' }, feedback: { vi: 'Con đã chia đôi 40. Thử lại 20² = 400, lớn hơn 40 rất nhiều.', en: 'You halved 40. Check: 20² = 400, far more than 40.' } },
              { text: { vi: '5 và 6', en: '5 and 6' }, feedback: { vi: 'Con thử lại số lớn hơn trong hai số này. Bình phương của số đó đã vượt 40 chưa?', en: 'Check the larger of these two numbers. Is its square already more than 40?' } },
              { text: { vi: '7 và 8', en: '7 and 8' }, feedback: { vi: 'Con thử lại số bé hơn trong hai số này. Bình phương của số đó có còn dưới 40 không?', en: 'Check the smaller of these two numbers. Is its square still less than 40?' } }
            ],
            explain: { vi: 'Tìm hai số chính phương liền nhau kẹp số đó. Nếu k² < a < (k + 1)² thì k < √a < k + 1.', en: 'Find the two neighbouring perfect squares around the number. If k² < a < (k + 1)², then k < √a < k + 1.' } } },
          { type: 'figure', svg: figSum,
            alt: { vi: 'Hai hình vuông diện tích 9 và 16 đặt sát nhau, hai cạnh đáy dài 3 và 4, cộng lại hơn 5. Bên phải là hình vuông diện tích 25, cạnh 5.', en: 'Two squares of area 9 and 16 side by side; their bases are 3 and 4, more than 5 together. On the right, a square of area 25 with side 5.' },
            caption: { vi: 'Gộp diện tích 9 và 16 thành một hình vuông thì cạnh chỉ là 5, ngắn hơn 3 + 4.', en: 'Put areas 9 and 16 together into one square and its side is only 5, less than 3 + 4.' } },
          { type: 'callout', kind: 'myth', text: { vi: '**Ngộ nhận:** √(a + b) = √a + √b. Cộng diện tích thì không phải là cộng cạnh. Con tính xong tổng dưới dấu căn rồi mới lấy căn.', en: '**Myth:** √(a + b) = √a + √b. Adding areas is not adding sides. Finish the sum under the root first, then take the root.' } },
          { type: 'chain', title: { vi: 'Vì sao √(A²) = |A|?', en: 'Why is √(A²) = |A|?' }, items: [
            { svg: picAbs, alt: { vi: 'Hai số 5 và −5 đều đi tới 25 khi bình phương. Lấy căn của 25 thì được 5.', en: 'Both 5 and −5 lead to 25 when squared. The root of 25 is 5.' },
              text: { vi: 'Bình phương 5 hay −5 đều ra 25, mà √25 = 5. Vì thế √((−5)²) = 5, dấu trừ đã mất.', en: 'Square 5 or −5 and you get 25, and √25 = 5. So √((−5)²) = 5: the minus sign is gone.' } },
            { svg: picDist, alt: { vi: 'Trục số từ −6 đến 6, điểm −5 và 5 cùng cách 0 năm đơn vị: |−5| = 5, |5| = 5. Dưới: √(A²) = |A|.', en: 'A number line from −6 to 6; the points −5 and 5 are both 5 units from 0: |−5| = 5, |5| = 5. Below: √(A²) = |A|.' },
              text: { vi: 'Kết quả luôn là khoảng cách từ A đến 0, tức là **giá trị tuyệt đối** |A|. Vậy √(A²) = |A| với mọi A.', en: 'The result is always the distance from A to 0, the **absolute value** |A|. So √(A²) = |A| for every A.' } },
            { svg: picEx, alt: { vi: 'Trục số từ 0 đến 3, điểm √5 nằm bên phải điểm 2. √((2 − √5)²) = |2 − √5| = √5 − 2.', en: 'A number line from 0 to 3; the point √5 is to the right of the point 2. √((2 − √5)²) = |2 − √5| = √5 − 2.' },
              text: { vi: 'Vì 2 < √5 nên 2 − √5 là số âm. Bỏ dấu | | phải đổi dấu, được √5 − 2.', en: 'Since 2 < √5, the number 2 − √5 is negative. Removing | | changes the signs: √5 − 2.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**Ngộ nhận:** √(a²) luôn bằng a. Khi a là số âm thì không thể, vì căn bậc hai số học không bao giờ âm.', en: '**Myth:** √(a²) is always a. That cannot be when a is negative, because a principal square root is never negative.' } },
          { type: 'chain', title: { vi: 'Căn thức bậc hai xác định khi nào?', en: 'When is a square root expression defined?' }, items: [
            { svg: picDom1, alt: { vi: '√(x − 1). Với x = 10 được √9 = 3; với x = 1 được √0 = 0; với x = 0 phải tính √(−1), bị gạch đỏ.', en: '√(x − 1). x = 10 gives √9 = 3; x = 1 gives √0 = 0; x = 0 would need √(−1), crossed out in red.' },
              text: { vi: '√(x − 1) là một **căn thức bậc hai**. Với x = 0 thì dưới dấu căn là −1, không lấy căn được.', en: '√(x − 1) is a **square root expression**. For x = 0 there is −1 under the root, so we cannot take it.' } },
            { svg: picDom2, alt: { vi: 'Trục số từ −1 đến 7: phần x ≥ 1 tô xanh, ghi xác định; phần x < 1 nét đứt đỏ, ghi vô nghĩa. Dưới: x − 1 ≥ 0 ⇔ x ≥ 1.', en: 'A number line from −1 to 7: the part x ≥ 1 is green, marked defined; the part x < 1 is dashed red, marked not defined. Below: x − 1 ≥ 0 ⇔ x ≥ 1.' },
              text: { vi: '√A xác định khi A ≥ 0. Ở đây x − 1 ≥ 0, tức là x ≥ 1.', en: '√A is defined when A ≥ 0. Here x − 1 ≥ 0, that is x ≥ 1.' } }
          ] },
          { type: 'check', question: { id: 'c-domain', type: 'mcq',
            prompt: { vi: 'Căn thức √(3 − x) xác định khi nào?', en: 'When is √(3 − x) defined?' },
            options: [
              { text: { vi: 'x ≤ 3', en: 'x ≤ 3' }, correct: true, feedback: { vi: 'Cần 3 − x ≥ 0, tức là x không vượt quá 3.', en: 'We need 3 − x ≥ 0, so x must not go above 3.' } },
              { text: { vi: 'x ≥ 3', en: 'x ≥ 3' }, feedback: { vi: 'Con thử x = 8 xem dưới dấu căn là số nào.', en: 'Try x = 8. What number is under the root?' } },
              { text: { vi: 'x ≥ 0', en: 'x ≥ 0' }, feedback: { vi: 'Phải xét cả biểu thức 3 − x, không chỉ xét x. Con thử x = 10 xem.', en: 'Look at the whole expression 3 − x, not just x. Try x = 10.' } },
              { text: { vi: 'Với mọi x', en: 'For every x' }, feedback: { vi: 'Con thử x = 5 xem dưới dấu căn là số nào.', en: 'Try x = 5. What number is under the root?' } }
            ],
            explain: { vi: '3 − x ≥ 0 khi x ≤ 3. Căn thức √A xác định khi cả biểu thức A không âm.', en: '3 − x ≥ 0 when x ≤ 3. √A is defined when the whole expression A is not negative.' } } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: { vi: 'Sơ đồ bắt đầu từ câu hỏi tìm x để x² = a. Nếu a > 0 có hai số √a và −√a; nếu a = 0 có số 0; nếu a < 0 không có số nào. √a ≥ 0 là cạnh hình vuông rộng a. Từ đó ước lượng 2 < √7 < 3 và √(A²) = |A|. √A xác định khi A ≥ 0. Với a, b dương, √(a + b) ≠ √a + √b.', en: 'The map starts from the question: find x so that x² = a. If a > 0 there are two numbers, √a and −√a; if a = 0 there is 0; if a < 0 there is none. √a ≥ 0 is the side of a square of area a. From it come the estimate 2 < √7 < 3 and √(A²) = |A|. √A is defined when A ≥ 0. For positive a and b, √(a + b) ≠ √a + √b.' },
          caption: { vi: 'Đọc từ trên xuống, bắt đầu từ câu hỏi tìm x.', en: 'Read from the top, starting with the question about x.' } },
        keyPoints: [
          { svg: kpSide, alt: { vi: 'Hình vuông diện tích 9 cạnh 3 và hình vuông diện tích 2 cạnh √2, vẽ cùng tỉ lệ.', en: 'A square of area 9 with side 3 and a square of area 2 with side √2, to the same scale.' },
            text: { vi: '√a là cạnh của hình vuông có diện tích a.', en: '√a is the side of a square with area a.' } },
          { svg: kpTwo, alt: { vi: 'x² = 9: trên trục số có hai điểm √9 = 3 và −√9 = −3.', en: 'x² = 9: two points on the number line, √9 = 3 and −√9 = −3.' },
            text: { vi: 'Số dương a có hai căn bậc hai là √a và −√a.', en: 'A positive number a has two square roots: √a and −√a.' } },
          { svg: picLines, alt: { vi: 'Đồ thị y = x²: đường ở mức 4 cắt tại hai điểm, ở mức 0 chạm một điểm, ở mức −3 không cắt.', en: 'The graph of y = x²: the line at level 4 meets it twice, at level 0 once, at level −3 never.' },
            text: { vi: 'Số 0 có một căn bậc hai, số âm không có.', en: '0 has one square root; a negative number has none.' } },
          { svg: picSqrt7, alt: { vi: '4 < 7 < 9 nên điểm √7 trên trục số nằm giữa 2 và 3.', en: '4 < 7 < 9, so the point √7 lies between 2 and 3 on the number line.' },
            text: { vi: 'Kẹp giữa hai số chính phương để ước lượng: 2 < √7 < 3.', en: 'Squeeze between two perfect squares to estimate: 2 < √7 < 3.' } },
          { svg: kpAbs, alt: { vi: '√(A²) = |A|. √A xác định trên tia A ≥ 0 của trục số.', en: '√(A²) = |A|. √A is defined on the ray A ≥ 0 of the number line.' },
            text: { vi: '√(A²) = |A|, và √A xác định khi A ≥ 0.', en: '√(A²) = |A|, and √A is defined when A ≥ 0.' } },
          { svg: kpTrap, alt: { vi: 'Hai cách viết sai bị gạch: √9 = ±3 và √(a + b) = √a + √b.', en: 'Two wrong lines crossed out: √9 = ±3 and √(a + b) = √a + √b.' },
            text: { vi: 'Đừng viết √9 = ±3 hay √(a + b) = √a + √b.', en: 'Do not write √9 = ±3 or √(a + b) = √a + √b.' } }
        ],
        links: [
          { lesson: 'm7-rational', note: { vi: 'Ở lớp 7, con đã đặt các số hữu tỉ lên trục số. √2 cũng có đúng một điểm trên trục số nhưng không viết được thành phân số, nên √2 là số vô tỉ.', en: 'In grade 7 you placed rational numbers on the number line. √2 also has its exact point on the line, but it cannot be written as a fraction, so it is irrational.' } },
          { lesson: 'm8-identities', note: { vi: 'Ở lớp 8, con thấy (a + b)² thường khác a² + b² vì còn 2ab. Cũng vì phần 2ab ấy mà √(a + b) khác √a + √b khi a, b dương.', en: 'In grade 8 you saw that (a + b)² is usually not a² + b², because of the extra 2ab. That kind of extra term is also why √(a + b) is not √a + √b when a and b are positive.' } }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-plusminus', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Đề bài: tìm mọi số x có x² = 900. Minh viết “x = √900, vậy x = 30” rồi dừng. Minh sai ở đâu?', en: 'The task: find every number x with x² = 900. Minh writes “x = √900, so x = 30” and stops. What is wrong?' },
            options: [
              { text: { vi: 'Bỏ sót một số cũng có bình phương 900', en: 'He missed another number whose square is 900' }, correct: true, feedback: { vi: '(−30)² = 900 nên x = −30 cũng là đáp số. Phải viết x = √900 hoặc x = −√900.', en: '(−30)² = 900, so x = −30 is an answer too. He should write x = √900 or x = −√900.' } },
              { text: { vi: 'Không sai, vì √900 chỉ bằng 30', en: 'Nothing, because √900 is only 30' }, feedback: { vi: 'Đúng là √900 = 30. Nhưng đề hỏi mọi số x, không hỏi riêng √900.', en: 'It is true that √900 = 30. But the task asks for every x, not just for √900.' } },
              { text: { vi: 'Tính sai √900, phải viết √900 = ±30', en: 'He got √900 wrong; it should be √900 = ±30' }, feedback: { vi: 'Minh tính √900 không sai. Kí hiệu √ chỉ cho một số không âm.', en: 'His √900 is fine. The sign √ gives a single number that is not negative.' } },
              { text: { vi: 'Phải lấy 900 chia đôi, được x = 450', en: 'He should halve 900 to get x = 450' }, feedback: { vi: 'Con thử lại 450 · 450 xem, kết quả lớn hơn 900 rất nhiều.', en: 'Check 450 · 450: it is far more than 900.' } }
            ],
            explain: { vi: 'Khi a > 0, có hai số x thoả mãn x² = a, đó là √a và −√a. Còn √a chỉ là một trong hai số ấy.', en: 'When a > 0, two numbers satisfy x² = a: √a and −√a. The sign √a names only one of them.' } },

          { id: 'p-sum', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Lan tính √(225 − 81) = √225 − √81 = 15 − 9 = 6. Lan sai ở bước nào?', en: 'Lan works out √(225 − 81) = √225 − √81 = 15 − 9 = 6. Which step is wrong?' },
            options: [
              { text: { vi: 'Tách √(225 − 81) thành √225 − √81', en: 'Splitting √(225 − 81) into √225 − √81' }, correct: true, feedback: { vi: 'Phải trừ trước: 225 − 81 = 144, rồi √144 = 12.', en: 'Subtract first: 225 − 81 = 144, then √144 = 12.' } },
              { text: { vi: 'Tính √225 = 15 và √81 = 9', en: 'Working out √225 = 15 and √81 = 9' }, feedback: { vi: 'Con thử lại 15² = 225 và 9² = 81. Hai phép này đúng.', en: 'Check: 15² = 225 and 9² = 81. These two are correct.' } },
              { text: { vi: 'Tính 15 − 9 = 6', en: 'Working out 15 − 9 = 6' }, feedback: { vi: 'Phép trừ này đúng. Con kiểm tra những bước còn lại.', en: 'That subtraction is correct. Check the other steps.' } },
              { text: { vi: 'Không sai bước nào, đáp số 6 là đúng', en: 'No step is wrong, 6 is the right answer' }, feedback: { vi: 'Con thử lại 6² = 36, trong khi 225 − 81 = 144.', en: 'Check: 6² = 36, but 225 − 81 = 144.' } }
            ],
            explain: { vi: 'Căn của một hiệu cũng không tách được, giống như căn của một tổng. Tính xong biểu thức dưới dấu căn rồi mới lấy căn.', en: 'The root of a difference cannot be split, just like the root of a sum. Finish what is under the root, then take the root.' } },

          { id: 'p-classify', type: 'classify', kind: 'explain',
            prompt: { vi: 'Mỗi số sau có bao nhiêu căn bậc hai? Xếp vào đúng ô.', en: 'How many square roots does each number have? Put it in the right box.' },
            buckets: [
              { id: 'two', label: { vi: 'Hai căn bậc hai', en: 'Two square roots' } },
              { id: 'one', label: { vi: 'Một căn bậc hai', en: 'One square root' } },
              { id: 'none', label: { vi: 'Không có căn bậc hai', en: 'No square root' } }
            ],
            items: [
              { text: { vi: '(−5)²', en: '(−5)²' }, bucket: 'two', feedback: { vi: '(−5)² = 25 là số dương nên có hai căn bậc hai, 5 và −5.', en: '(−5)² = 25 is positive, so it has two square roots, 5 and −5.' } },
              { text: { vi: '0,36', en: '0.36' }, bucket: 'two', feedback: { vi: '0,36 là số dương. 0,6 và −0,6 đều có bình phương bằng 0,36.', en: '0.36 is positive. Both 0.6 and −0.6 have the square 0.36.' } },
              { text: { vi: '10', en: '10' }, bucket: 'two', feedback: { vi: '10 không phải số chính phương nhưng vẫn dương, nên có hai căn là √10 và −√10.', en: '10 is not a perfect square, but it is positive, so it has two roots: √10 and −√10.' } },
              { text: { vi: '0', en: '0' }, bucket: 'one', feedback: { vi: 'Chỉ có 0² = 0, nên 0 có đúng một căn bậc hai là 0.', en: 'Only 0² = 0, so 0 has exactly one square root: 0.' } },
              { text: { vi: '−4²', en: '−4²' }, bucket: 'none', feedback: { vi: '−4² là số đối của 4², tức là −16. Số âm không có căn bậc hai.', en: '−4² is the opposite of 4², that is −16. A negative number has no square root.' } },
              { text: { vi: '−1', en: '−1' }, bucket: 'none', feedback: { vi: '1² và (−1)² đều bằng 1. Không số nào có bình phương bằng −1.', en: '1² and (−1)² are both 1. No number has the square −1.' } }
            ],
            explain: { vi: 'Tính xem số đó dương, bằng 0 hay âm trước, rồi mới đếm số căn bậc hai.', en: 'First work out whether the number is positive, zero or negative; then count its square roots.' } },

          { id: 'p-abs', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Nếu x < 20 thì √((x − 20)²) bằng biểu thức nào?', en: 'If x < 20, which expression is √((x − 20)²) equal to?' },
            options: [
              { text: { vi: '20 − x', en: '20 − x' }, correct: true, feedback: { vi: 'x < 20 thì x − 20 âm, nên |x − 20| là số đối của x − 20.', en: 'When x < 20, x − 20 is negative, so |x − 20| is the opposite of x − 20.' } },
              { text: { vi: 'x − 20', en: 'x − 20' }, feedback: { vi: 'Con thử x = 17. Căn ra √9 = 3, còn x − 20 ra −3.', en: 'Try x = 17. The root gives √9 = 3, but x − 20 gives −3.' } },
              { text: { vi: 'x + 20', en: 'x + 20' }, feedback: { vi: 'Đổi dấu trừ thành dấu cộng không phải là lấy giá trị tuyệt đối. Thử x = 17 thì x + 20 = 37, còn căn là √9.', en: 'Turning minus into plus is not taking the absolute value. With x = 17, x + 20 = 37, but the root is √9.' } },
              { text: { vi: '±(x − 20)', en: '±(x − 20)' }, feedback: { vi: 'Kí hiệu √ chỉ cho một số. Con thử x = 17 rồi xem lấy dấu nào.', en: 'The sign √ gives just one number. Try x = 17 and see which sign you need.' } }
            ],
            explain: { vi: '√((x − 20)²) = |x − 20|. Khi x < 20 thì x − 20 âm, nên bỏ dấu | | phải đổi dấu.', en: '√((x − 20)²) = |x − 20|. When x < 20, x − 20 is negative, so removing | | changes the signs.' } },

          { id: 'p-bound', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Có bao nhiêu số tự nhiên n để 3 ≤ √n < 4?', en: 'How many whole numbers n are there with 3 ≤ √n < 4?' },
            answer: 7, tolerance: 0,
            commonErrors: [
              { value: 6, feedback: { vi: 'Con đếm thiếu một số ở đầu dãy. Chỗ dấu ≤ thì √n có được bằng 3 không?', en: 'You missed a number at the start. With the sign ≤, may √n be equal to 3?' } },
              { value: 8, feedback: { vi: 'Con đếm thừa một số ở cuối dãy. Chỗ dấu < thì √n có được bằng 4 không?', en: 'You counted one too many at the end. With the sign <, may √n be equal to 4?' } },
              { value: 1, feedback: { vi: '√n không cần là số nguyên. Con thử n = 11 xem.', en: '√n does not have to be a whole number. Try n = 11.' } }
            ],
            wrongFeedback: { vi: 'Con bình phương 3 và 4 để biết n nằm trong khoảng nào, rồi đếm. Nhớ xét hai số ở hai đầu.', en: 'Square 3 and 4 to see where n can be, then count. Check the numbers at both ends.' },
            explain: { vi: '3 ≤ √n < 4 khi 9 ≤ n < 16. Các số là 9, 10, 11, 12, 13, 14, 15.', en: '3 ≤ √n < 4 when 9 ≤ n < 16. The numbers are 9, 10, 11, 12, 13, 14, 15.' } },

          { id: 'p-domain', type: 'multi', kind: 'explain',
            prompt: { vi: 'Khi x = −3, những căn thức nào xác định? Chọn tất cả.', en: 'When x = −3, which of these expressions are defined? Choose all.' },
            options: [
              { text: { vi: '√(−2x)', en: '√(−2x)' }, correct: true, feedback: { vi: '−2 · (−3) = 6 là số dương, dù trong biểu thức có dấu trừ.', en: '−2 · (−3) = 6 is positive, even though the expression has a minus sign.' } },
              { text: { vi: '√(x² − 9)', en: '√(x² − 9)' }, correct: true, feedback: { vi: '(−3)² − 9 = 0, mà √0 = 0 nên vẫn xác định.', en: '(−3)² − 9 = 0, and √0 = 0, so it is defined.' } },
              { text: { vi: '√(x + 2)', en: '√(x + 2)' }, feedback: { vi: 'Con thay x = −3 vào x + 2 rồi xem dấu.', en: 'Put x = −3 into x + 2 and look at the sign.' } },
              { text: { vi: '√(−x²)', en: '√(−x²)' }, feedback: { vi: 'Con tính (−3)² trước, rồi mới lấy số đối.', en: 'Work out (−3)² first, then take its opposite.' } }
            ],
            explain: { vi: 'Đừng nhìn dấu trừ mà đoán. Thay x vào, bốn biểu thức dưới dấu căn lần lượt là 6; 0; −1; −9.', en: 'Do not guess from the minus sign. Put x in: the four numbers under the roots are 6; 0; −1; −9.' } },

          { id: 'p-order', type: 'order', kind: 'connect',
            figure: { svg: picOrder, alt: { vi: 'Trục số có −b, −a, 0, a, b theo thứ tự từ trái sang phải. Dưới: nếu 0 ≤ a < b thì √a < √b và ngược lại.', en: 'A number line with −b, −a, 0, a, b from left to right. Below: 0 ≤ a < b exactly when √a < √b.' } },
            prompt: { vi: 'Ở lớp 7 con đã so sánh các số trên trục số. Hãy xếp các số sau từ bé đến lớn.', en: 'In grade 7 you compared numbers on the number line. Put these numbers in order from smallest to largest.' },
            items: [
              { text: { vi: '−√10', en: '−√10' } },
              { text: { vi: '−3', en: '−3' } },
              { text: { vi: '2,8', en: '2.8' } },
              { text: { vi: '√8', en: '√8' } },
              { text: { vi: '3', en: '3' } }
            ],
            wrongFeedback: { vi: 'Với các số dương, con so sánh bình phương của chúng. Với hai số âm, số nào xa 0 hơn thì bé hơn.', en: 'For the positive numbers, compare their squares. Of two negative numbers, the one farther from 0 is smaller.' },
            explain: { vi: '2,8² = 7,84 < 8 < 9 nên 2,8 < √8 < 3. Còn 3 < √10 nên −√10 < −3.', en: '2.8² = 7.84 < 8 < 9, so 2.8 < √8 < 3. And 3 < √10, so −√10 < −3.' } },

          { id: 'p-abs-num', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Tính √((−4)²) + (√3)².', en: 'Work out √((−4)²) + (√3)².' },
            answer: 7, tolerance: 0,
            commonErrors: [
              { value: -1, feedback: { vi: 'Con lấy số hạng đầu là số âm. Kí hiệu √ có cho ra số âm được không?', en: 'You took the first term as negative. Can the sign √ give a negative number?' } },
              { value: 19, feedback: { vi: 'Con mới bình phương −4 mà chưa lấy căn.', en: 'You squared −4 but did not take the root.' } },
              { value: 13, feedback: { vi: 'Con đã tính 3² thay cho (√3)². Hình vuông cạnh √3 rộng bao nhiêu?', en: 'You worked out 3² instead of (√3)². What is the area of a square with side √3?' } }
            ],
            wrongFeedback: { vi: 'Con tính riêng từng số hạng. Một chỗ bình phương trước rồi lấy căn, một chỗ lấy căn trước rồi bình phương.', en: 'Work out each term on its own. One squares first and then takes the root; the other takes the root first and then squares.' },
            explain: { vi: '√((−4)²) = |−4|, tức là 4. Còn (√3)² bằng 3. Tổng là 7.', en: '√((−4)²) = |−4|, which is 4. And (√3)² is 3. The sum is 7.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Biết diện tích hình vuông mà cần tìm cạnh thì con dùng căn bậc hai. Gặp bài thật, con còn phải chọn căn nào dùng được và làm tròn về phía nào.', en: 'When you know the area of a square and need its side, use a square root. In real problems you must also choose which root makes sense and which way to round.' },
        figure: { svg: figStage, alt: { vi: 'Sân khấu hình vuông rộng 30 m² nhìn từ trên xuống, tấm bạt vuông phủ kín, cạnh bạt chưa biết.', en: 'A square stage of 30 m² seen from above, fully covered by a square sheet whose side is unknown.' } },
        questions: [
          { id: 'a-floor', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Sân khấu hình vuông rộng 30 m². Cửa hàng có bốn cỡ bạt vuông. Con chọn cạnh nào để bạt che kín sân khấu mà ít thừa nhất?', en: 'A square stage has an area of 30 m². The shop has four sizes of square sheet. Which side do you choose to cover the whole stage with the least left over?' },
            options: [
              { text: { vi: '5,5 m', en: '5.5 m' }, correct: true, feedback: { vi: '5,5² = 30,25, vừa đủ hơn 30.', en: '5.5² = 30.25, just over 30.' } },
              { text: { vi: '5,4 m', en: '5.4 m' }, feedback: { vi: 'Con thử lại 5,4² = 29,16. So với 30 m² thì đủ che chưa?', en: 'Check: 5.4² = 29.16. Is that enough to cover 30 m²?' } },
              { text: { vi: '6 m', en: '6 m' }, feedback: { vi: 'Tấm này che kín. Con xem còn cỡ nào nhỏ hơn mà vẫn đủ không.', en: 'This one covers it. See whether a smaller size is still enough.' } },
              { text: { vi: '7,5 m', en: '7.5 m' }, feedback: { vi: 'Con đã chia 30 cho 4. Cách đó tìm cạnh từ chu vi, không phải từ diện tích.', en: 'You divided 30 by 4. That finds a side from a perimeter, not from an area.' } }
            ],
            explain: { vi: 'Cạnh sân khấu là √30, nằm giữa 5,4 và 5,5. Muốn che kín thì phải làm tròn lên.', en: 'The side of the stage is √30, between 5.4 and 5.5. To cover it all, you must round up.' } },

          { id: 'a-fall', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Bỏ qua sức cản không khí, sau t giây một vật rơi được khoảng h = 5t² mét. Hòn đá rơi từ vách núi cao 80 m thì khoảng bao nhiêu giây sau chạm đất?', en: 'Ignoring air resistance, in t seconds an object falls about h = 5t² metres. A stone falls from an 80 m cliff. After about how many seconds does it reach the ground?' },
            answer: 4, tolerance: 0, unit: { vi: 'giây', en: 'seconds' },
            commonErrors: [
              { value: 16, feedback: { vi: 'Đó mới là t². Con còn phải tìm t.', en: 'That is t². You still need t.' } },
              { value: -4, feedback: { vi: 'Số này thoả mãn phương trình, nhưng thời gian rơi có thể âm không?', en: 'This number fits the equation, but can a falling time be negative?' } },
              { value: 400, feedback: { vi: 'Con đã nhân 80 với 5. Trong công thức, 5 đang nhân với t², muốn tìm t² thì làm phép gì?', en: 'You multiplied 80 by 5. In the formula, 5 multiplies t², so what finds t²?' } }
            ],
            wrongFeedback: { vi: 'Thay h = 80 vào công thức, tìm t² trước, rồi chọn căn bậc hai hợp với thời gian.', en: 'Put h = 80 into the formula, find t² first, then choose the square root that makes sense for time.' },
            explain: { vi: 't² = 80 : 5 = 16 nên t là 4 hoặc −4. Thời gian không âm nên t = 4 giây.', en: 't² = 80 : 5 = 16, so t is 4 or −4. Time is not negative, so t = 4 seconds.' } },

          { id: 'a-double', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Mảnh vườn hình vuông rộng 196 m². Bố nới thành vườn hình vuông rộng 256 m². Mỗi cạnh dài thêm mấy mét?', en: 'A square garden has an area of 196 m². Dad enlarges it into a square garden of 256 m². How many metres longer is each side?' },
            answer: 2, tolerance: 0, unit: { vi: 'm', en: 'm' },
            commonErrors: [
              { value: 60, feedback: { vi: '60 m² là phần diện tích thêm vào, chưa phải phần cạnh dài thêm.', en: '60 m² is the extra area, not the extra length of a side.' } },
              { value: 15, feedback: { vi: 'Con chia 60 m² cho 4. Diện tích chia cho 4 không ra độ dài cạnh.', en: 'You divided 60 m² by 4. An area divided by 4 does not give a side length.' } },
              { value: 16, feedback: { vi: 'Đó là cạnh vườn mới. Đề hỏi cạnh dài thêm bao nhiêu.', en: 'That is the side of the new garden. The question asks how much longer it is.' } }
            ],
            wrongFeedback: { vi: 'Con tìm cạnh vườn cũ và cạnh vườn mới trước, rồi mới so sánh.', en: 'Find the side of the old garden and of the new garden first, then compare.' },
            explain: { vi: '√256 − √196 = 16 − 14 = 2 m. Không lấy √(256 − 196), vì hiệu hai diện tích không cho hiệu hai cạnh.', en: '√256 − √196 = 16 − 14 = 2 m. Do not take √(256 − 196): the difference of the areas does not give the difference of the sides.' } },

          { id: 'm9-sr-apply-tile-perimeter', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Câu lạc bộ võ trải một tấm thảm hình vuông rộng 36 m². Viền nẹp kín cả bốn cạnh thì cần bao nhiêu mét nẹp?', en: 'A martial arts club lays a square mat with an area of 36 m². How many metres of trim go all the way round its four sides?' },
            figure: { svg: picMat, alt: { vi: 'Tấm thảm hình vuông 36 m² có nẹp viền dọc bốn cạnh, độ dài nẹp chưa biết.', en: 'A square mat of 36 m² with trim along all four sides; the length of the trim is unknown.' } },
            options: [
              { text: { vi: '24 m', en: '24 m' }, correct: true, feedback: { vi: 'Cạnh dài √36 = 6 m, bốn cạnh là 4 · 6 = 24 m.', en: 'Each side is √36 = 6 m, so four sides make 4 · 6 = 24 m.' } },
              { text: { vi: '6 m', en: '6 m' }, feedback: { vi: 'Con đã tìm được một cạnh. Nẹp phải đi hết vòng quanh tấm thảm.', en: 'You found one side. The trim has to go all the way round the mat.' } },
              { text: { vi: '36 m', en: '36 m' }, feedback: { vi: '36 là số đo diện tích, tính bằng mét vuông. Con tìm cạnh trước đã.', en: '36 is the area, in square metres. Find the side first.' } }
            ],
            explain: { vi: 'Từ diện tích tìm cạnh bằng căn bậc hai, rồi từ cạnh mới tính chu vi: 4 · √36 = 24 m.', en: 'Use the square root to go from area to side, then work out the perimeter: 4 · √36 = 24 m.' } }
        ],
        mission: { vi: 'Trên giấy kẻ ô, con vẽ hình vuông 2 × 2 ô rồi nối trung điểm bốn cạnh. Hình vuông xoay ở trong rộng 2 ô. Đo cạnh của hình đó và cạnh một ô, rồi chia hai số cho nhau. Con có được khoảng 1,41 không? Sau đó đo một viên gạch lát nền hình vuông trong nhà và tính diện tích của viên gạch.', en: 'On squared paper, draw a 2 × 2 square and join the midpoints of its sides. The tilted square inside has an area of 2 cells. Measure its side and the side of one cell, then divide one by the other. Do you get about 1.41? Then measure a square floor tile at home and work out its area.' }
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
