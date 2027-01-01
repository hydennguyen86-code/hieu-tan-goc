/* [Qoder-dot10] m7-real - Số thập phân vô hạn tuần hoàn, căn bậc hai số học và số thực
 * (Toán 7 KNTT, Chương II Bài 5-7; OCR t7a PDF 027-039 = trang in 26-38).
 * Nội dung và hình tự viết/tự vẽ; SGK chỉ dùng để chốt phạm vi, thứ tự và thuật ngữ.
 * Colour code: BLUE = số hữu tỉ / chữ số đang giữ, ORANGE = chu kì / bước nhảy lên,
 * GREEN = đúng / dứt điểm, PURPLE = số vô tỉ, RED = chỗ sai hay gặp.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', BLUE = '#2563eb', ORANGE = '#ea580c', GREEN = '#15803d', MUTED = '#64748b',
    RED = '#dc2626', PURPLE = '#7c3aed', LINE = '#94a3b8';

  /* ---------- drawing kit (copied from lessons/m7-rational/lesson.js lines 9-20, 110-130; not called across files) ---------- */
  function ln(x1, y1, x2, y2, color, w, dash) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + (w || 3) +
      '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
  }
  function dot(x, y, r, color) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 5) + '" fill="' + (color || INK) + '"/>'; }
  /** one-line label (numbers and formulas are the same in both languages, so no English line is needed) */
  function L(x, y, s, color, size, anchor) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 24) +
      '" font-weight="800" fill="' + (color || INK) + '" stroke="#fff" stroke-width="5" paint-order="stroke" stroke-linejoin="round">' + s + '</text>';
  }
  function box(x, y, w, h, fill, stroke, rx) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 12 : rx) +
      '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>';
  }
  function pic(inner, h) {
    h = h || 240;
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }
  /** exact proportional map v -> x, so every point and tick sits where the maths says it does */
  function mapX(x0, x1, v0, v1) { return function (v) { return Math.round((x0 + (v - v0) * (x1 - x0) / (v1 - v0)) * 100) / 100; }; }
  /** number line from a to b, integer ticks at 1/sub steps */
  function axis(x0, x1, y, a, b, sub, o) {
    o = o || {};
    var X = mapX(x0, x1, a, b), s = '';
    s += ln(x0 - 12, y, x1 + 14, y, INK, 3.5) + '<path d="M' + (x1 + 16) + ',' + y + ' l-11,-6 l0,12 z" fill="' + INK + '"/>';
    for (var k = Math.round(a * sub); k <= Math.round(b * sub); k++) {
      var v = k / sub, big = k % sub === 0;
      if (o.skip && o.skip(v)) continue;
      s += ln(X(v), y - (big ? 11 : 6), X(v), y + (big ? 11 : 6), big ? INK : MUTED, big ? 3 : 2.5);
      if (big && o.label !== false) s += L(X(v), y + 32, o.fmt ? o.fmt(v) : String(v), INK, o.size || 24);
    }
    return { X: X, s: s };
  }
  function dbox(x, y, d, fill, stroke, w) {
    w = w || 46;
    return '<rect x="' + (x - w / 2) + '" y="' + (y - 40) + '" width="' + (w - 6) + '" height="42" rx="9" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>' +
      L(x - w / 2 + (w - 6) / 2, y - 8, d, stroke, 28);
  }
  function chip(x, y, w, txt, color, size) {
    return box(x - w / 2, y - 26, w, 42, '#ffffff', color, 12) + L(x, y + 4, txt, color, size || 26);
  }
  function cross(x, y, r, color) {
    return ln(x - r, y - r, x + r, y + r, color, 5) + ln(x + r, y - r, x - r, y + r, color, 5);
  }
  var R2 = Math.sqrt(2), R3 = Math.sqrt(3), PI = Math.PI;
  function ell(cx, cy, rx, ry, fill, stroke) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>';
  }

  /* ---------- 1. HOOK: a square whose side is not a fraction ---------- */
  var figArea2 = (function () {
    var s = '<svg viewBox="0 0 400 326" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="326" fill="#f8fafc"/>';
    /* the 2 x 2 sheet (2 dm = 2k px) cut along its two diagonals: 4 right triangles of area 1 dm^2 each */
    var k = 44, x = 44, y = 74, c = { x: x + k, y: y + k };
    s += box(x, y, 2 * k, 2 * k, '#ffffff', INK, 4);
    s += '<path d="M' + x + ',' + y + ' L' + (x + 2 * k) + ',' + y + ' L' + c.x + ',' + c.y + ' z" fill="' + BLUE + '" fill-opacity="0.55"/>';
    s += '<path d="M' + x + ',' + (y + 2 * k) + ' L' + (x + 2 * k) + ',' + (y + 2 * k) + ' L' + c.x + ',' + c.y + ' z" fill="' + BLUE + '" fill-opacity="0.55"/>';
    s += ln(x, y, x + 2 * k, y + 2 * k, MUTED, 2.5, '6 5') + ln(x + 2 * k, y, x, y + 2 * k, MUTED, 2.5, '6 5');
    s += L(x + k, y - 14, '2 dm', INK, 24);
    s += T(x + k, y + 2 * k + 30, 'tấm vuông 2 dm', 'a 2 dm square', { size: 22, weight: 800, fill: MUTED });
    /* the new square, SAME scale: side = k * sqrt(2) px = sqrt(2) dm, area 2 dm^2 (the two shaded triangles) */
    var side = k * R2, cx = 298, cy = 118, h = side / 2;
    s += '<g data-role="new-square" data-side="' + side.toFixed(3) + '" data-unit="' + k + '">';
    s += '<path d="M' + (cx - h) + ',' + (cy - h) + ' L' + (cx + h) + ',' + (cy - h) + ' L' + (cx + h) + ',' + (cy + h) + ' z" fill="' + BLUE + '" fill-opacity="0.55"/>';
    s += '<path d="M' + (cx - h) + ',' + (cy - h) + ' L' + (cx - h) + ',' + (cy + h) + ' L' + (cx + h) + ',' + (cy + h) + ' z" fill="' + BLUE + '" fill-opacity="0.55"/>';
    s += '<rect x="' + (cx - h) + '" y="' + (cy - h) + '" width="' + side + '" height="' + side + '" fill="none" stroke="' + PURPLE + '" stroke-width="4"/></g>';
    s += ln(cx - h, cy - h, cx + h, cy + h, MUTED, 2.5, '6 5');
    s += L(cx - h - 18, cy + 9, 'x', PURPLE, 28);
    s += T(cx, 38, 'ghép 2 tam giác', 'join 2 triangles', { size: 22, weight: 800, fill: INK });
    s += L(cx, cy + h + 34, 'S = 2 dm²', '#6d28d9', 26);
    s += KL.svg.arrow(146, 118, 224, 118, MUTED, 5);
    s += T(200, 246, 'cạnh x bằng số nào?', 'which number is the side x?', { size: 22, weight: 800, fill: RED });
    s += L(200, 308, 'x² = 2', INK, 28);
    return s + '</svg>';
  })();

  /* ---------- 3. WHY, chain 1: fractions become decimals ---------- */
  var picDivStop = pic(
    T(200, 34, 'Đặt tính 3 : 4', 'Long division 3 ÷ 4', { size: 24, weight: 800, fill: INK }) +
    L(76, 118, '0,', INK, 32) + dbox(146, 118, '7', '#e0e7ff', '#1d4ed8') + dbox(192, 118, '5', '#e0e7ff', '#1d4ed8') +
    ln(112, 130, 226, 130, INK, 3) +
    T(310, 112, 'hết', 'done', { size: 24, weight: 800, fill: GREEN }) +
    '<circle cx="150" cy="180" r="30" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="4"/>' + L(150, 191, '0', GREEN, 30) +
    L(296, 190, '3 : 4 = 0,75', INK, 24) +
    T(200, 230, 'dư 0: phép chia dừng', 'remainder 0: it stops', { size: 22, weight: 700, fill: MUTED }), 262);

  var picDivLoop = (function () {
    var s = T(200, 34, 'Đặt tính 1 : 3', 'Long division 1 ÷ 3', { size: 24, weight: 800, fill: INK }) +
      L(60, 116, '0,', INK, 32), xs = [104, 150, 196, 242];
    xs.forEach(function (x) {
      s += dbox(x, 116, '3', '#e0e7ff', '#1d4ed8');
      s += '<circle cx="' + (x - 3) + '" cy="168" r="17" fill="#fee2e2" stroke="' + RED + '" stroke-width="3"/>' + L(x - 3, 176, '1', RED, 22);
    });
    s += L(292, 116, '…', ORANGE, 34) + L(292, 176, '…', RED, 30) + ln(84, 128, 262, 128, INK, 3);
    s += T(200, 226, 'dư luôn là 1: chia mãi không hết', 'remainder is always 1: it never ends', { size: 22, weight: 700, fill: MUTED });
    return pic(s, 260);
  })();

  var picCycle = (function () {
    var s = T(200, 32, 'Chu kì nằm trong ngoặc', 'the period sits in brackets', { size: 22, weight: 800, fill: INK });
    [[96, 92, 128, '0,(3)', '3'], [290, 92, 138, '0,2(7)', '7'], [96, 196, 148, '0,3(18)', '18'], [290, 196, 138, '0,(01)', '01']].forEach(function (c) {
      s += chip(c[0], c[1], c[2], c[3], BLUE, 28) + T(c[0], c[1] + 44, 'chu kì ' + c[4], 'period ' + c[4], { size: 22, weight: 800, fill: ORANGE });
    });
    return pic(s, 268);
  })();

  var picSample = pic(
    T(200, 32, 'Phân số tối giản: nhìn mẫu', 'lowest terms: look at the bottom', { size: 22, weight: 800, fill: INK }) +
    box(28, 60, 164, 112, '#f0fdf4', GREEN) + L(110, 96, '3/4', INK, 30) + L(110, 128, '4 = 2 · 2', GREEN, 22) +
    L(110, 160, '= 0,75', GREEN, 22) +
    box(208, 60, 164, 112, '#fef2f2', RED) + L(290, 96, '3/7', INK, 30) + L(290, 128, '7 = 7', RED, 22) +
    L(290, 160, '= 0,(428571)', RED, 22) +
    T(110, 202, 'chỉ có 2 và 5', 'only 2s and 5s', { size: 22, weight: 800, fill: GREEN }) +
    T(290, 202, 'có thừa số 7', 'has the factor 7', { size: 22, weight: 800, fill: RED }), 238);

  /* ---------- chain 2: irrational numbers and the arithmetic square root ---------- */
  var picSqueeze = pic(
    T(200, 30, 'Bình phương chỉ tiến gần 2', 'the squares only get close to 2', { size: 22, weight: 800, fill: INK }) +
    L(60, 86, '1,4²', MUTED, 24, 'start') + L(230, 86, '= 1,96', RED, 24, 'start') +
    L(60, 124, '1,41²', MUTED, 24, 'start') + L(230, 124, '= 1,9881', RED, 24, 'start') +
    L(60, 162, '1,414²', MUTED, 24, 'start') + L(230, 162, '= 1,999396', RED, 24, 'start') +
    L(60, 200, '1,414213562²', MUTED, 22, 'start') + L(280, 200, '≠ 2', RED, 24, 'start'), 222);

  var picSqrtDef = pic(
    T(200, 32, 'Căn bậc hai số học', 'the arithmetic square root', { size: 24, weight: 800, fill: INK }) +
    L(200, 98, '√a = x', INK, 34) +
    box(46, 116, 140, 62, '#eff6ff', BLUE) + L(116, 156, 'x ≥ 0', BLUE, 28) +
    box(214, 116, 140, 62, '#f0fdf4', GREEN) + L(284, 156, 'x² = a', GREEN, 28) +
    T(116, 206, 'không âm', 'not negative', { size: 22, weight: 800, fill: BLUE }) +
    T(284, 206, 'bình phương = a', 'its square is a', { size: 22, weight: 800, fill: GREEN }), 240);

  var picNotPM = pic(
    T(200, 32, 'Hai câu hỏi khác nhau', 'two different questions', { size: 22, weight: 800, fill: INK }) +
    box(26, 62, 168, 112, '#eff6ff', BLUE) + L(110, 104, '√16', BLUE, 32) + L(110, 150, '= 4', BLUE, 30) +
    T(110, 204, 'chỉ một số', 'just one number', { size: 22, weight: 700, fill: BLUE }) +
    box(206, 62, 168, 112, '#faf5ff', PURPLE) + L(290, 104, 'x² = 16', PURPLE, 28) + L(290, 150, 'x = ±4', PURPLE, 30) +
    T(290, 204, 'hai số', 'two numbers', { size: 22, weight: 700, fill: PURPLE }) +
    T(200, 250, 'Dấu √ chỉ lấy số không âm', '√ takes only the non-negative one', { size: 22, weight: 800, fill: INK }), 282);

  var picEst20 = (function () {
    var top = axis(46, 356, 100, 5, 20, 1, { label: false });
    var bot = axis(46, 356, 200, 2, 5, 1);
    var s = T(200, 30, 'Vây √10 giữa hai số tự nhiên', 'trap √10 between whole numbers', { size: 22, weight: 800, fill: INK });
    s += top.s + bot.s;
    s += ln(top.X(9), 100, bot.X(3), 200, MUTED, 2.5, '6 6') + ln(top.X(16), 100, bot.X(4), 200, MUTED, 2.5, '6 6');
    s += L(top.X(9), 82, '9 = 3²', GREEN, 24) + L(top.X(16), 82, '16 = 4²', GREEN, 24);
    s += dot(top.X(10), 100, 9, RED) + L(top.X(10), 134, '10', RED, 24);
    s += '<rect x="' + bot.X(3) + '" y="188" width="' + (bot.X(4) - bot.X(3)) + '" height="24" rx="8" fill="' + ORANGE + '" fill-opacity="0.5"/>';
    s += dot(bot.X(Math.sqrt(10)), 200, 8, PURPLE) + L(bot.X(Math.sqrt(10)), 180, '√10', PURPLE, 24);
    s += L(200, 268, '9 < 10 < 16 ⇒ 3 < √10 < 4', INK, 22);
    return pic(s, 284);
  })();

  /* ---------- Added 10/12/2026: nguồn mở đợt 3 (idea only from Illustrative Mathematics 6–8, grade 8 unit 8, CC BY 4.0; words and pictures our own) ---------- */
  /* why chain 2: a tilted square of area 2 drawn on a 2 x 2 grid (four half-cells), no Pythagoras */
  var picTiltedSq = (function () {
    var s = '', x0 = 46, y0 = 38, u = 72, cx = x0 + u, cy = y0 + u;
    for (var i = 0; i < 2; i++) for (var j = 0; j < 2; j++) s += '<rect x="' + (x0 + i * u) + '" y="' + (y0 + j * u) + '" width="' + u + '" height="' + u + '" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/>';
    s += '<path d="M' + cx + ',' + y0 + ' L' + (x0 + 2 * u) + ',' + cy + ' L' + cx + ',' + (y0 + 2 * u) + ' L' + x0 + ',' + cy + ' Z" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="4" stroke-linejoin="round"/>';
    s += ln(cx, y0, cx, y0 + 2 * u, LINE, 2, '5 5') + ln(x0, cy, x0 + 2 * u, cy, LINE, 2, '5 5');
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (d) { s += L(cx + d[0] * 26, cy + d[1] * 22 + 7, '1/2', PURPLE, 20); });
    s += L(170, 66, '√2', PURPLE, 20, 'start');
    s += L(300, 96, 'S = 4 × 1/2 = 2', INK, 20);
    s += T(300, 140, 'cạnh = √2', 'side = √2', { size: 22, weight: 800, fill: PURPLE });
    return pic(s, 220);
  })();
  /* why check: round √2 to tenths by squaring the midpoint 1.45 (no point for √2 drawn) */
  var picApproxR2 = (function () {
    var X = mapX(56, 344, 1.4, 1.5), s = '';
    s += ln(36, 112, 364, 112, INK, 3.5);
    s += ln(X(1.4), 100, X(1.4), 124, INK, 3) + ln(X(1.5), 100, X(1.5), 124, INK, 3) + ln(X(1.45), 70, X(1.45), 128, MUTED, 2.5, '6 5');
    s += L(X(1.4), 154, '1,4', INK, 20) + L(X(1.45), 154, '1,45', MUTED, 20) + L(X(1.5), 154, '1,5', INK, 20);
    s += L(20, 86, '1,4² = 1,96', BLUE, 20, 'start') + L(380, 86, '1,5² = 2,25', ORANGE, 20, 'end') + L(200, 52, '1,45² = 2,1025', INK, 20);
    return pic(s, 220);
  })();
  /* apply: a 42 m² square rug next to three comparison cards (answer not highlighted) */
  var picCarpet42 = pic(
    box(40, 42, 124, 124, '#dbeafe', BLUE, 4) + L(102, 110, 'S = 42 m²', INK, 20) + L(102, 188, '√42 m', BLUE, 20) +
    box(220, 34, 150, 42, '#f0fdf4', GREEN, 10) + L(295, 62, '6² = 36', GREEN, 20) +
    '<rect x="220" y="90" width="150" height="42" rx="10" fill="#ffffff" stroke="' + MUTED + '" stroke-width="2.5" stroke-dasharray="6 5"/>' + L(295, 118, '6,5² = 42,25', MUTED, 20) +
    box(220, 146, 150, 42, '#fff7ed', ORANGE, 10) + L(295, 174, '7² = 49', ORANGE, 20), 220);
  /* ---------- chain 3: the real numbers fill the line ---------- */
  /* Set picture. Geometry is computed and checked by tests/m7-real.test.js:
   * N inside Z inside Q inside R, I inside R and disjoint from Q; every sample number lies in its own set only. */
  var SETS = {
    R: { cx: 200, cy: 116, rx: 192, ry: 104 },
    Q: { cx: 135, cy: 122, rx: 115, ry: 78 },
    Z: { cx: 115, cy: 135, rx: 78, ry: 52 },
    N: { cx: 100, cy: 150, rx: 40, ry: 28 },
    I: { cx: 318, cy: 122, rx: 50, ry: 56 }
  };
  var picSets = (function () {
    var S = SETS;
    var s = ell(S.R.cx, S.R.cy, S.R.rx, S.R.ry, '#ede9fe', PURPLE) + ell(S.Q.cx, S.Q.cy, S.Q.rx, S.Q.ry, '#dbeafe', BLUE) +
      ell(S.Z.cx, S.Z.cy, S.Z.rx, S.Z.ry, '#dcfce7', GREEN) + ell(S.N.cx, S.N.cy, S.N.rx, S.N.ry, '#fef9c3', '#a16207') +
      ell(S.I.cx, S.I.cy, S.I.rx, S.I.ry, '#ffe4e6', RED);
    s += L(200, 38, 'ℝ', PURPLE, 28) + L(210, 94, 'ℚ', BLUE, 26) + L(150, 110, 'ℤ', GREEN, 24) + L(100, 145, 'ℕ', '#854d0e', 22) +
      L(318, 100, '𝕀', RED, 26);
    s += L(100, 172, '5', '#854d0e', 22) + L(160, 166, '−3', GREEN, 22) + L(213, 156, '1/2', BLUE, 22) +
      L(300, 156, '√2', RED, 22) + L(338, 156, 'π', RED, 22);
    s += L(200, 248, 'ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ;  𝕀 ⊂ ℝ', INK, 24);
    return pic(s, 264);
  })();

  var picLineFull = (function () {
    var n = axis(34, 366, 132, -2, 4, 1, { fmt: function (v) { return v < 0 ? '−' + (-v) : String(v); } });
    var s = T(200, 32, 'Trục số thực', 'the real number line', { size: 24, weight: 800, fill: INK }) + n.s;
    s += dot(n.X(-R3), 132, 8, PURPLE) + L(n.X(-R3) + 4, 104, '−√3', '#6d28d9', 24);
    s += dot(n.X(1 / 3), 132, 8, BLUE) + L(n.X(1 / 3), 104, '0,(3)', '#1d4ed8', 24);
    s += dot(n.X(R2), 132, 8, PURPLE) + L(n.X(R2) + 4, 104, '√2', '#6d28d9', 24);
    s += dot(n.X(PI), 132, 8, PURPLE) + L(n.X(PI), 104, 'π', '#6d28d9', 24);
    s += T(200, 212, '√2 ≈ 1,414;  √3 ≈ 1,732', '√2 ≈ 1.414;  √3 ≈ 1.732', { size: 22, weight: 800, fill: INK });
    return pic(s, 244);
  })();

  var picAbs = (function () {
    var n = axis(40, 360, 132, -3, 3, 1, { fmt: function (v) { return v < 0 ? '−' + (-v) : String(v); } });
    var s = T(200, 32, '|a| là khoảng cách tới 0', '|a| is the distance to 0', { size: 22, weight: 800, fill: INK }) + n.s;
    s += '<rect x="' + n.X(-2.5) + '" y="120" width="' + (n.X(0) - n.X(-2.5)) + '" height="24" fill="' + ORANGE + '" fill-opacity="0.45"/>';
    s += dot(n.X(-2.5), 132, 9, PURPLE) + L(n.X(-2.5), 104, '−2,5', '#6d28d9', 24);
    s += dot(n.X(2.5), 132, 9, BLUE) + L(n.X(2.5), 104, '2,5', '#1d4ed8', 24);
    s += L(200, 220, '|−2,5| = |2,5| = 2,5', INK, 28);
    return pic(s, 240);
  })();

  /* ---------- chain 4: rounding and estimating ---------- */
  var picRule5 = (function () {
    var n = axis(50, 350, 130, 2.3, 2.4, 20, { label: false });
    var s = T(200, 32, 'Làm tròn 2,35 đến hàng phần mười', 'rounding 2.35 to tenths', { size: 22, weight: 800, fill: INK }) + n.s;
    s += L(n.X(2.3), 172, '2,3', BLUE, 26) + L(n.X(2.4), 172, '2,4', ORANGE, 26);
    s += ln(n.X(2.3), 118, n.X(2.3), 142, BLUE, 4) + ln(n.X(2.4), 118, n.X(2.4), 142, ORANGE, 4);
    s += dot(n.X(2.35), 130, 10, PURPLE);
    s += KL.svg.arrow(n.X(2.35), 106, n.X(2.4), 106, ORANGE, 5);
    s += T(200, 210, 'chữ số sau là 5 ⇒ tăng 1', 'next digit is 5 ⇒ round up', { size: 22, weight: 800, fill: INK });
    s += L(200, 262, '2,35 ≈ 2,4', ORANGE, 30);
    return pic(s, 278);
  })();

  var picPrec = (function () {
    var s = T(200, 30, 'Độ chính xác = nửa đơn vị hàng', 'accuracy = half a unit of the place', { size: 22, weight: 800, fill: INK });
    var top = 70, rh = 58, rows = [['0,5', 'hàng đơn vị', 'ones'], ['0,05', 'hàng phần mười', 'tenths'], ['0,005', 'hàng phần trăm', 'hundredths']];
    s += ln(40, top, 40, top + 3 * rh, LINE, 3) + ln(160, top, 160, top + 3 * rh, LINE, 3) + ln(360, top, 360, top + 3 * rh, LINE, 3);
    for (var i = 0; i <= 3; i++) s += ln(40, top + i * rh, 360, top + i * rh, LINE, 3);
    rows.forEach(function (r, i) {
      var y = top + i * rh;
      s += L(100, y + 38, r[0], INK, 26) + T(260, y + 28, r[1], r[2], { size: 22, weight: 800, fill: BLUE });
    });
    return pic(s, 262);
  })();

  var picEstimate = pic(
    T(200, 30, 'Ước lượng nhanh một tích', 'estimate a product fast', { size: 22, weight: 800, fill: INK }) +
    L(200, 92, '31,(81) · 4,9', INK, 28) +
    KL.svg.arrow(200, 104, 200, 128, ORANGE, 5) +
    L(200, 160, '≈ 32 · 5', ORANGE, 30) + L(200, 198, '= 160', ORANGE, 32) +
    T(200, 238, 'giá trị đúng ≈ 155,9', 'true value ≈ 155.9', { size: 22, weight: 800, fill: BLUE }), 272);

  /* ---------- 4. SUMMARY MAP ---------- */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 478" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="478" fill="#f8fafc"/>';
    s += box(80, 14, 240, 68, '#ede9fe', PURPLE, 16) + T(200, 44, 'SỐ THỰC ℝ', 'REAL NUMBERS R', { size: 24, weight: 800, fill: '#5b21b6' });
    s += KL.svg.arrow(200, 84, 200, 108, MUTED, 4);
    s += box(14, 112, 180, 110, '#eff6ff', BLUE) + T(104, 142, 'hữu tỉ ℚ', 'rational Q', { size: 22, weight: 800, fill: '#1d4ed8' }) + L(104, 204, '0,75; 0,(3)', BLUE, 22);
    s += box(206, 112, 180, 110, '#ffe4e6', RED) + T(296, 142, 'vô tỉ 𝕀', 'irrational I', { size: 22, weight: 800, fill: RED }) + L(296, 204, '√2; π', RED, 24);
    s += box(14, 236, 180, 104, '#f0fdf4', GREEN) + L(104, 276, '√a ≥ 0', GREEN, 24) + L(104, 318, '√9 = 3', GREEN, 24);
    s += box(206, 236, 180, 104, '#fff7ed', ORANGE) + L(296, 276, '|x| ≥ 0', '#9a3412', 24) + L(296, 318, '|−2,5| = 2,5', ORANGE, 22);
    s += box(14, 354, 372, 110, '#fff7ed', ORANGE) + T(200, 386, 'làm tròn', 'rounding', { size: 22, weight: 800, fill: '#9a3412' }) + L(200, 446, '2,71828 ≈ 2,72', ORANGE, 24);
    return s + '</svg>';
  })();

  var keySets = picSets;

  var keySqrt = pic(
    L(200, 76, '√9 = 3', INK, 40) +
    chip(120, 146, 100, '−3', RED, 30) + cross(120, 136, 24, RED) +
    T(120, 194, 'loại', 'rejected', { size: 22, weight: 800, fill: RED }) +
    L(280, 146, '3² = 9', GREEN, 26) + T(280, 194, 'và 3 ≥ 0', 'and 3 ≥ 0', { size: 22, weight: 800, fill: GREEN }) +
    T(200, 244, 'chỉ lấy số không âm', 'only the non-negative one', { size: 22, weight: 700, fill: MUTED }), 276);

  var keyBracket = pic(
    L(200, 66, '√10 = ?', INK, 32) +
    box(60, 92, 130, 56, '#f0fdf4', GREEN) + L(125, 126, '3² = 9', GREEN, 26) +
    box(210, 92, 130, 56, '#f0fdf4', GREEN) + L(275, 126, '4² = 16', GREEN, 26) +
    L(200, 190, '9 < 10 < 16', BLUE, 28) +
    L(200, 226, '3 < √10 < 4', PURPLE, 30) +
    T(200, 262, 'so bình phương, đừng đoán', 'compare squares, do not guess', { size: 22, weight: 700, fill: MUTED }), 294);

  /* review card: the same picture for √20 */
  var cardBracket20 = pic(
    L(200, 66, '√20 = ?', INK, 32) +
    box(60, 92, 130, 56, '#f0fdf4', GREEN) + L(125, 126, '4² = 16', GREEN, 26) +
    box(210, 92, 130, 56, '#f0fdf4', GREEN) + L(275, 126, '5² = 25', GREEN, 26) +
    L(200, 190, '16 < 20 < 25', BLUE, 28) +
    L(200, 226, '4 < √20 < 5', PURPLE, 30) +
    T(200, 262, 'so bình phương, đừng đoán', 'compare squares, do not guess', { size: 22, weight: 700, fill: MUTED }), 294);

  var keyRound = pic(
    L(200, 64, '2,35 → 2,4', ORANGE, 32) +
    T(115, 118, 'chữ số sau', 'next digit', { size: 22, weight: 800, fill: MUTED }) + L(115, 186, '5', RED, 36) +
    T(285, 118, '5 trở lên', '5 or more', { size: 22, weight: 800, fill: GREEN }) + L(285, 186, '+1', GREEN, 36) +
    ln(200, 100, 200, 196, LINE, 3) +
    T(200, 236, 'dưới 5: giữ nguyên', 'below 5: keep it', { size: 22, weight: 800, fill: BLUE }), 270);

  var keyPrec = pic(
    L(200, 60, '0,005', INK, 34) + KL.svg.arrow(200, 78, 200, 102, MUTED, 5) +
    T(200, 136, 'hàng phần trăm', 'hundredths', { size: 26, weight: 800, fill: BLUE }) +
    L(200, 206, '2,71828 ≈ 2,72', INK, 28) +
    T(200, 244, 'nửa đơn vị của hàng', 'half a unit of the place', { size: 22, weight: 700, fill: MUTED }), 276);

  /* ---------- 6. APPLY figure: the weightlifting floor ---------- */
  var figFloor = (function () {
    var s = T(200, 30, 'Sàn cử tạ hình vuông', 'a square lifting floor', { size: 22, weight: 800, fill: INK });
    var x = 125, y = 76, k = 150;
    s += box(x, y, k, k, '#dbeafe', BLUE, 6);
    s += L(x + k / 2, y + k / 2 - 4, 'S = 144 m²', '#1d4ed8', 24);
    s += L(x + k / 2, y + k / 2 + 34, '√144 = ?', INK, 24);
    s += L(x - 30, y + k / 2 + 8, '?', BLUE, 28) + L(x + k / 2, y + k + 32, '? m', BLUE, 26);
    return pic(s, 270);
  })();

  /* =============================================================== */
  KL.registerLesson({
    id: 'm7-real',
    version: 6,
    owner: 'Qoder-dot10',
    minutes: 38,
    summary: {
      vi: 'Có những độ dài không viết được thành phân số. Con học số vô tỉ, căn bậc hai số học, cách vây √10 giữa 3 và 4, và cách làm tròn số.',
      en: 'Some lengths cannot be written as fractions. You meet irrational numbers, the arithmetic square root, how to bracket √10 between 3 and 4, and how to round.'
    },

    terms: [
      { vi: 'số thập phân vô hạn tuần hoàn', en: 'recurring decimal', note: { vi: 'thương có chữ số lặp lại mãi, viết gọn 0,(3)', en: 'the quotient digits repeat for ever: 0.(3)' } },
      { vi: 'chu kì', en: 'period (repeating block)', note: { vi: 'nhóm chữ số lặp lại, đặt trong ngoặc đơn', en: 'the block of digits that repeats, put in brackets' } },
      { vi: 'số vô tỉ', en: 'irrational number', note: { vi: 'số thập phân vô hạn không tuần hoàn', en: 'a non-terminating, non-recurring decimal' } },
      { vi: 'tập hợp 𝕀', en: 'the set I', note: { vi: 'tập hợp các số vô tỉ', en: 'the set of all irrational numbers' } },
      { vi: 'căn bậc hai số học', en: 'arithmetic square root', note: { vi: 'số x không âm sao cho x² = a, kí hiệu √a', en: 'the number x ≥ 0 with x² = a, written √a' } },
      { vi: 'số chính phương', en: 'perfect square', note: { vi: 'bình phương của một số tự nhiên: 1, 4, 9, 16, 25…', en: 'the square of a natural number: 1, 4, 9, 16, 25…' } },
      { vi: 'số thực', en: 'real number', note: { vi: 'số hữu tỉ và số vô tỉ gọi chung là số thực, tập ℝ', en: 'rationals and irrationals together form the set R' } },
      { vi: 'trục số thực', en: 'real number line', note: { vi: 'mỗi điểm biểu diễn đúng một số thực', en: 'each point stands for exactly one real number' } },
      { vi: 'giá trị tuyệt đối', en: 'absolute value', note: { vi: 'khoảng cách từ điểm a đến gốc O, kí hiệu |a|', en: 'the distance from point a to the origin, written |a|' } },
      { vi: 'số thập phân hữu hạn', en: 'terminating decimal', note: { vi: 'phép chia dừng lại: 0,8; 1,25', en: 'the division stops: 0.8; 1.25' } },
      { vi: 'số đối', en: 'opposite', note: { vi: 'mỗi số thực a có số đối −a', en: 'every real number a has an opposite −a' } },
      { vi: 'độ chính xác', en: 'accuracy', note: { vi: 'bằng nửa đơn vị của hàng làm tròn', en: 'half a unit of the rounding place' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Căn bậc hai số học và cách tính gần đúng', en: 'Square roots and how to estimate them' },
        url: 'https://www.youtube.com/watch?v=LsLO-H1K60U' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Số thập phân vô hạn không tuần hoàn: số vô tỉ', en: 'Non-repeating endless decimals: irrational numbers' },
        url: 'https://www.youtube.com/watch?v=zxo0-lRsy2A' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Đặt số thực lên trục số', en: 'Placing real numbers on the number line' },
        url: 'https://www.youtube.com/watch?v=mQ99iD8p02U' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Số vô tỉ và căn bậc hai (tiếng Anh)', en: 'Irrational numbers and estimating square roots' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('irrational numbers estimating square roots Khan Academy') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: {
          vi: 'Một bạn lấy tấm vuông cạnh 2 dm, cắt theo hai đường chéo rồi ghép hai tam giác lại thành hình vuông mới. Hình vuông mới có diện tích đúng bằng 2 dm².',
          en: 'A student takes a 2 dm square sheet, cuts along both diagonals and joins two of the triangles into a new square. The new square has area exactly 2 dm².'
        },
        figure: {
          svg: figArea2,
          alt: { vi: 'Tấm vuông cạnh 2 dm cắt theo hai đường chéo, hai tam giác màu xanh được ghép thành hình vuông mới có S = 2 dm², cạnh chưa biết.', en: 'A 2 dm square cut along its diagonals; two shaded triangles are reassembled into a square of area 2 dm² with an unknown side.' }
        },
        prompt: { vi: 'Có phân số nào mà bình phương đúng bằng 2 không?', en: 'Is there a fraction whose square is exactly 2?' },
        options: [
          { text: { vi: 'Có, 7/5 vì 7/5 = 1,4 rất gần.', en: 'Yes, 7/5, since 7/5 = 1.4 is very close.' }, feedback: { vi: '1,4² = 1,96, còn thiếu 0,04. Gần không nghĩa là bằng. Muốn đúng bằng 2 thì bình phương phải ra chính xác 2.', en: '1.4² = 1.96, short by 0.04. Close is not equal: the square must be exactly 2.' } },
          { text: { vi: 'Không, không phân số nào cả.', en: 'No, there is no such fraction.' }, feedback: { vi: 'Đúng. Người ta chứng minh được không có số hữu tỉ nào bình phương bằng 2, nên cạnh ấy là số vô tỉ √2 ≈ 1,414213562…', en: 'Right. It can be proved that no rational squares to 2, so that side is the irrational √2 ≈ 1.414213562…' } },
          { text: { vi: 'Có, 141421356/100000000.', en: 'Yes, 141421356/100000000.' }, feedback: { vi: 'Phân số đó bình phương ra 1,99999999… chứ không ra 2. Kéo dài thêm bao nhiêu chữ số cũng chỉ tới gần, không bao giờ đúng bằng.', en: 'That fraction squares to 1.99999999…, not 2. Any finite number of digits only approaches it.' } }
        ],
        answer: 1,
        reveal: {
          vi: 'Không phân số nào bình phương đúng bằng 2. Độ dài cạnh đó là một loại số mới: số vô tỉ.',
          en: 'No fraction squares exactly to 2. That side length is a new kind of number: an irrational number.'
        }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: {
          vi: 'Bảng "Máy chia dài" cho con xem phép chia dừng hay lặp. Bảng "Kìm căn bậc hai" vây √n giữa hai số tự nhiên rồi siết dần. Bảng "Làm tròn" cho con thấy chữ số quyết định.',
          en: 'The long-division bench shows whether a division stops or loops. The root bench brackets √n between two natural numbers and squeezes. The rounding bench reveals the deciding digit.'
        },
        widget: 'm7-real/real-lab',
        tasks: [
          { id: 'chia-dung', auto: true, text: { vi: 'Chọn một phép chia có thương dừng lại (dư về 0) và chia hết các chữ số, ví dụ 3 : 4 hoặc 1 : 2.', en: 'Pick a division whose quotient stops (remainder 0) and reveal all its digits, for example 3 ÷ 4 or 1 ÷ 2.' } },
          { id: 'chu-ki', auto: true, text: { vi: 'Chọn một phép chia lặp lại và bấm cho đến khi máy gạch chân chu kì, ví dụ 5 : 18 hoặc 1 : 9.', en: 'Pick a division that loops and keep tapping until the machine underlines the period, e.g. 5 ÷ 18 or 1 ÷ 9.' } },
          { id: 'chen-giua', auto: true, text: { vi: 'Sang bảng "Kìm căn bậc hai", chọn S = 70 rồi bấm "Siết khoảng" một lần. Đọc hai số tự nhiên vây √70.', en: 'On the root bench choose A = 70 and press "Tighten" once. Read the two natural numbers that bracket √70.' } },
          { id: 'nam-len', auto: true, text: { vi: 'Sang bảng "Làm tròn", bấm một lần để chữ số sau hàng làm tròn đúng bằng 5 và xem số nhảy lên.', en: 'On the rounding bench find a case where the digit after the place is exactly 5 and watch the number jump up.' } }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: { vi: 'Mỗi phân số đều chia ra một số thập phân. Câu hỏi là: phép chia ấy có dừng lại không, và nếu không thì nó lặp thế nào.', en: 'Every fraction can be divided out into a decimal. The question is whether the division ever stops, and if not, how it repeats.' },
            title: { vi: 'Phân số thành số thập phân', en: 'Fractions into decimals' } },
          { type: 'chain', title: { vi: 'Máy chia dài nói gì?', en: 'What the long division says' }, items: [
            { svg: picDivStop, alt: { vi: 'Phép chia 3 cho 4 cho thương 0,75 với số dư cuối cùng bằng 0 trong vòng xanh.', en: 'The division 3 by 4 gives 0.75 and the last remainder 0 inside a green ring.' },
              text: { vi: 'Chia 3 cho 4: sau hai chữ số thì dư 0, phép chia dứt điểm.', en: '3 divided by 4: after two digits the remainder is 0 and it stops.' } },
            { svg: picDivLoop, alt: { vi: 'Phép chia 1 cho 3 cho các chữ số 3 lặp lại; dưới mỗi chữ số là số dư 1 trong vòng đỏ.', en: 'The division 1 by 3 gives the digit 3 again and again; under each digit the remainder 1 sits in a red ring.' },
              text: { vi: 'Chia 1 cho 3: dư 1 quay lại mãi, thương viết không bao giờ hết.', en: '1 divided by 3: remainder 1 returns for ever, the quotient never ends.' } },
            { svg: picCycle, alt: { vi: 'Bốn thẻ ghi 0,(3), 0,2(7), 0,3(18), 0,(01) kèm dòng chữ chu kì bên dưới mỗi thẻ.', en: 'Four cards reading 0.(3), 0.2(7), 0.3(18), 0.(01) with the period written under each card.' },
              text: { vi: 'Chữ số lặp lại gọi là chu kì, đặt trong ngoặc đơn.', en: 'The repeating part is the period, written inside brackets.' } },
            { svg: picSample, alt: { vi: 'Hai thẻ: 3/4 với mẫu 4 = 2 nhân 2 cho 0,75; 3/7 với mẫu 7 cho 0,(428571).', en: 'Two cards: 3/4 with denominator 4 = 2 x 2 giving 0.75, and 3/7 with denominator 7 giving 0.(428571).' },
              text: { vi: 'Phân số tối giản, mẫu dương: mẫu chỉ có thừa số 2 và 5 thì dừng; có thừa số khác thì lặp.', en: 'In lowest terms with a positive bottom: only 2s and 5s in the bottom means it stops; any other factor means it loops.' } }
          ] },
          { type: 'callout', kind: 'myth', text: {
            vi: '**"Số thập phân vô hạn là số vô tỉ."** Sai. 0,(3) = 1/3 là số HỮU TỈ dù viết mãi không hết. Vô hạn mà lặp lại thì vẫn là phân số. Vô hạn và KHÔNG lặp mới là vô tỉ.',
            en: '**"An infinite decimal is irrational."** Wrong. 0.(3) = 1/3 is RATIONAL even though it never ends. Infinite but repeating is still a fraction; infinite and NOT repeating is irrational.' } },
          { type: 'check', question: { id: 'c-cycle', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Quan hệ giữa 0,(3) và 1/3 là gì?', en: 'How do 0.(3) and 1/3 compare?' },
            options: [
              { text: { vi: 'Bằng nhau, vì 1 : 3 ra đúng 0,333…', en: 'Equal, since 1 ÷ 3 gives exactly 0.333…' }, correct: true, feedback: { vi: 'Phép chia 1 cho 3 lặp chữ số 3 vô hạn lần, nên 0,(3) chính là 1/3, không thừa không thiếu.', en: 'Dividing 1 by 3 repeats the digit 3 for ever, so 0.(3) IS 1/3, exactly.' } },
              { text: { vi: '0,(3) nhỏ hơn 1/3 một chút.', en: '0.(3) is a little less than 1/3.' }, feedback: { vi: 'Nếu nhỏ hơn thì 1 : 3 phải để lại dư, nhưng dư luôn quay lại bằng 1. 0,(3) không thiếu chỗ nào: nó bằng đúng 1/3.', en: 'If it were smaller, the division would leave a remainder, but the remainder keeps returning as 1. 0.(3) is exactly 1/3.' } },
              { text: { vi: '0,(3) lớn hơn 1/3 vì nhiều chữ số hơn.', en: '0.(3) is more than 1/3 because it has more digits.' }, feedback: { vi: 'Số chữ số dài không làm số lớn lên. 0,(3) và 3/4 dài khác nhau nhưng 3/4 vẫn lớn hơn.', en: 'More digits do not make a number bigger. 0.(3) and 3/4 differ in length, yet 3/4 is larger.' } }
            ],
            explain: { vi: 'Mỗi số thập phân vô hạn tuần hoàn đều biểu diễn một số hữu tỉ.', en: 'Every recurring decimal stands for a rational number.' } } },

          { type: 'chain', title: { vi: 'Số vô tỉ và căn bậc hai số học', en: 'Irrational numbers and the arithmetic root' }, items: [
            { svg: picSqueeze, alt: { vi: 'Bốn dòng bình phương: 1,4 mũ 2 bằng 1,96; 1,41 mũ 2 bằng 1,9881; 1,414 mũ 2 bằng 1,999396; 1,414213562 mũ 2 khác 2.', en: 'Four rows of squares: 1.4² = 1.96, 1.41² = 1.9881, 1.414² = 1.999396 and 1.414213562² ≠ 2.' },
              text: { vi: 'Kéo dài bao nhiêu chữ số, bình phương vẫn chỉ tới gần 2.', en: 'However many digits you add, the square only approaches 2.' } },
            { svg: picSqrtDef, alt: { vi: 'Định nghĩa: căn bậc hai số học của a là x với hai điều kiện x không âm và x bình phương bằng a.', en: 'Definition: the arithmetic square root of a is x with two conditions, x is not negative and x squared equals a.' },
              text: { vi: '√a là số KHÔNG ÂM có bình phương bằng a, thiếu một điều kiện là sai.', en: '√a is the NON-NEGATIVE number squaring to a; drop one condition and it is wrong.' } },
            { svg: picNotPM, alt: { vi: 'Hai thẻ: căn bậc hai số học của 16 bằng 4; phương trình x bình phương bằng 16 có hai nghiệm ±4.', en: 'Two cards: the arithmetic root of 16 is 4; the equation x squared equals 16 has two answers, plus or minus 4.' },
              text: { vi: '√16 chỉ bằng 4. Câu "số nào bình phương bằng 16" mới có hai đáp số ±4.', en: '√16 is just 4. Only "which numbers square to 16" has two answers, ±4.' } },
            { svg: picEst20, alt: { vi: 'Trục trên ghi 9 và 16 với số 10 ở giữa; trục dưới ghi 3 và 4 với đoạn cam vây √10.', en: 'The top axis shows 9 and 16 with 10 between them; the bottom axis shows 3 and 4 with an orange band bracketing √10.' },
              text: { vi: 'Vì 3² = 9 nhỏ hơn 10 và 10 nhỏ hơn 16 = 4² nên 3 < √10 < 4.', en: 'Since 3² = 9 is below 10 and 10 is below 16 = 4², we get 3 < √10 < 4.' } },
            { svg: picTiltedSq, alt: { vi: 'Lưới vuông 2 × 2 với hình vuông nghiêng nối 4 trung điểm, gồm 4 nửa ô có tổng diện tích 2 ô và cạnh √2.', en: 'A 2 × 2 grid with a tilted square joining the four midpoints, made of 4 half-squares with total area 2 and side √2.' },
              text: { vi: 'Nối trung điểm 4 cạnh hình vuông 2 × 2 được hình vuông nghiêng 4 nửa ô (2 ô), nên cạnh bằng √2.', en: 'Joining the midpoints of a 2 × 2 square makes a tilted square of 4 half-squares = 2 squares, so its side is √2.' } }
          ] },
          { type: 'callout', kind: 'myth', text: {
            vi: '**"√4 = 2 nên mọi căn bậc hai đều ra số hữu tỉ."** Sai. 4 là số chính phương nên căn mới đẹp. √2 = 1,414213562… và √10 = 3,1622776… là số thập phân vô hạn không tuần hoàn: số vô tỉ.',
            en: '**"√4 = 2, so every square root is rational."** Wrong. 4 is a perfect square, so its root looks tidy. √2 = 1.414213562… and √10 = 3.1622776… are non-terminating, non-recurring decimals: irrationals.' } },
          { type: 'check', question: { id: 'c-sqrt', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Căn bậc hai số học của 25 là số nào?', en: 'Which number is the arithmetic square root of 25?' },
            options: [
              { text: { vi: '5', en: '5' }, correct: true, feedback: { vi: '5 ≥ 0 và 5² = 25, đúng cả hai điều kiện của định nghĩa.', en: '5 ≥ 0 and 5² = 25: both conditions of the definition hold.' } },
              { text: { vi: '+5 và −5', en: '+5 and −5' }, feedback: { vi: '−5 bình phương đúng bằng 25 nhưng −5 < 0. Dấu √ chỉ lấy số không âm, nên căn bậc hai số học của 25 chỉ có một giá trị là 5.', en: '(-5)² is 25, but -5 < 0. The sign √ keeps only the non-negative one, so the arithmetic root is 5 alone.' } },
              { text: { vi: '12,5', en: '12.5' }, feedback: { vi: '12,5 là 25 chia 2. Con phải tìm số mà bình phương ra 25; 12,5² = 156,25 thì xa 25 lắm.', en: '12.5 is 25 divided by 2. You need a number whose square is 25, and 12.5² = 156.25 is nowhere near it.' } }
            ],
            explain: { vi: 'Căn bậc hai số học của a ≥ 0 là số x ≥ 0 sao cho x² = a. Nó luôn duy nhất.', en: 'The arithmetic square root of a ≥ 0 is the single number x ≥ 0 with x² = a.' } } },
          { type: 'check', question: { id: 'm7-re-chk-approx-r2', type: 'mcq', kind: 'compute',
            prompt: { vi: 'Không bấm máy, ta thử 1,4² = 1,96, 1,45² = 2,1025 và 1,5² = 2,25. Làm tròn √2 đến hàng phần mười được số nào?', en: 'Without a calculator, 1.4² = 1.96, 1.45² = 2.1025 and 1.5² = 2.25. What is √2 rounded to the nearest tenth?' },
            figure: { svg: picApproxR2, alt: { vi: 'Trục số từ 1,4 đến 1,5 với mốc giữa 1,45, kèm các bình phương 1,96, 2,1025 và 2,25.', en: 'A number line from 1.4 to 1.5 with midpoint 1.45, labelled with squares 1.96, 2.1025 and 2.25.' } },
            options: [
              { text: { vi: '1,4', en: '1.4' }, correct: true, feedback: { vi: 'Đúng. Vì 1,4² = 1,96 < 2 < 2,1025 = 1,45² nên 1,4 < √2 < 1,45, làm tròn đến hàng phần mười là 1,4.', en: 'Right. Since 1.4² = 1.96 < 2 < 2.1025 = 1.45², we have 1.4 < √2 < 1.45, rounding to 1.4.' } },
              { text: { vi: '1,5', en: '1.5' }, feedback: { vi: 'So với mốc giữa 1,45: vì 1,45² = 2,1025 > 2 nên √2 < 1,45, nằm gần 1,4 hơn 1,5.', en: 'Compare with the midpoint 1.45: since 1.45² = 2.1025 > 2, √2 < 1.45, so it is closer to 1.4 than 1.5.' } },
              { text: { vi: '1,45', en: '1.45' }, feedback: { vi: '1,45 có hai chữ số thập phân (hàng phần trăm), và 1,45² = 2,1025 vẫn lớn hơn 2.', en: '1.45 has two decimal places (hundredths), and 1.45² = 2.1025 is still greater than 2.' } }
            ],
            explain: { vi: 'Muốn biết √2 gần 1,4 hay 1,5 hơn, so với trung điểm 1,45: vì 1,45² = 2,1025 > 2 nên √2 < 1,45, làm tròn thành 1,4.', en: 'To see whether √2 is closer to 1.4 or 1.5, test the midpoint 1.45: since 1.45² = 2.1025 > 2, √2 < 1.45, rounding to 1.4.' } } },

          { type: 'chain', title: { vi: 'Số thực lấp đầy trục số', en: 'The reals fill the line' }, items: [
            { svg: picSets, alt: { vi: 'Bốn hình lồng nhau: ℕ trong ℤ trong ℚ trong ℝ, cùng hình 𝕀 nằm trong ℝ nhưng rời ℚ.', en: 'Four nested shapes: N inside Z inside Q inside R, plus the shape I inside R but separate from Q.' },
              text: { vi: 'ℚ và 𝕀 rời nhau; gộp lại thành tập số thực ℝ.', en: 'Q and I are disjoint; together they make the real set R.' } },
            { svg: picLineFull, alt: { vi: 'Trục số từ −2 đến 4 với các điểm −√3, 0,(3), √2 và π đặt đúng vị trí.', en: 'A number line from −2 to 4 with the points -√3, 0.(3), √2 and pi placed exactly.' },
              text: { vi: 'Mỗi số thực là một điểm, mỗi điểm là một số thực: trục không còn chỗ trống.', en: 'Each real is a point and each point is a real: the line has no gaps left.' } },
            { svg: picAbs, alt: { vi: 'Trục số từ −3 đến 3, đoạn cam từ điểm −2,5 đến gốc 0 và điểm 2,5 đối diện.', en: 'A line from −3 to 3 with an orange band from −2.5 to the origin and the opposite point 2.5.' },
              text: { vi: '|a| là khoảng cách tới 0 nên |a| không bao giờ âm.', en: '|a| is a distance to 0, so |a| is never negative.' } }
          ] },
          { type: 'callout', kind: 'myth', text: {
            vi: '**Minh viết |−2,5| = −2,5.** Sai. Giá trị tuyệt đối là khoảng cách tới gốc 0, khoảng cách thì không âm: |−2,5| = 2,5. Với a < 0 thì |a| = −a (một số dương).',
            en: '**Minh writes |−2.5| = −2.5.** Wrong. Absolute value is a distance to 0, and distances are not negative: |−2.5| = 2.5. When a < 0, |a| = −a, a positive number.' } },
          { type: 'check', question: { id: 'c-line', type: 'mcq', kind: 'predict',
            prompt: { vi: 'Điểm biểu diễn −√2 nằm ở khoảng nào trên trục số?', en: 'Which interval holds the point for −√2?' },
            options: [
              { text: { vi: 'Giữa −2 và −1', en: 'Between −2 and −1' }, correct: true, feedback: { vi: '√2 ≈ 1,414 nên −√2 ≈ −1,414, nằm giữa −2 và −1, gần −1 hơn.', en: '√2 ≈ 1.414, so −√2 ≈ −1.414, between −2 and −1 and nearer to −1.' } },
              { text: { vi: 'Giữa −1 và 0', en: 'Between −1 and 0' }, feedback: { vi: 'Muốn vậy thì √2 phải nhỏ hơn 1, nhưng 1² = 1 < 2 nên √2 > 1. Điểm phải nằm xa 0 hơn mức −1.', en: 'That would need √2 < 1, but 1² = 1 < 2 so √2 > 1. The point lies past −1, away from 0.' } },
              { text: { vi: 'Bên trái −2', en: 'Left of −2' }, feedback: { vi: 'Bên trái −2 nghĩa là √2 > 2, mà 2² = 4 > 2. Căn của 2 nhỏ hơn 2, nên −√2 nằm bên phải −2.', en: 'Left of −2 would mean √2 > 2, but 2² = 4 > 2. So √2 < 2 and −√2 lies to the right of −2.' } },
              { text: { vi: 'Không đặt được vì √2 viết mãi không hết', en: 'It cannot be placed: √2 has endless digits' }, feedback: { vi: 'SGK dựng được bằng compa: hình vuông cạnh 2 có nửa đường chéo đúng bằng √2, quay cung tròn là ra điểm. Viết hết chữ số không cần thiết.', en: 'The textbook builds it with compasses: half the diagonal of a side-2 square is exactly √2, and an arc drops it onto the line. Writing all digits is not needed.' } }
            ],
            explain: { vi: 'Số vô tỉ cũng là một điểm xác định trên trục số thực.', en: 'An irrational is still one definite point on the real line.' } } },

          { type: 'chain', title: { vi: 'Làm tròn và ước lượng', en: 'Rounding and estimating' }, items: [
            { svg: picRule5, alt: { vi: 'Trục số từ 2,3 đến 2,4; điểm 2,35 nằm chính giữa và mũi tên cam chỉ về 2,4.', en: 'An axis from 2.3 to 2.4; the point 2.35 sits in the middle with an orange arrow jumping to 2.4.' },
              text: { vi: 'Chữ số ngay sau hàng làm tròn từ 5 trở lên thì tăng thêm 1.', en: 'If the digit right after the place is 5 or more, add 1.' } },
            { svg: picPrec, alt: { vi: 'Bảng ba dòng: độ chính xác 0,5 ứng hàng đơn vị, 0,05 ứng hàng phần mười, 0,005 ứng hàng phần trăm.', en: 'A three-row table: accuracy 0.5 with the ones place, 0.05 with tenths, 0.005 with hundredths.' },
              text: { vi: 'Độ chính xác bằng nửa đơn vị của hàng làm tròn.', en: 'The accuracy equals half a unit of the rounding place.' } },
            { svg: picEstimate, alt: { vi: 'Tích 31,(81) nhân 4,9 được ước lượng bằng 32 nhân 5 bằng 160, kết quả đúng xấp xỉ 155,9.', en: 'The product 31.(81) times 4.9 is estimated as 32 times 5 = 160 while the exact value is about 155.9.' },
              text: { vi: 'Làm tròn hai thừa số trước rồi nhân: nhẩm nhanh, chỉ lệch khoảng 4.', en: 'Round both factors first, then multiply: fast, off by about 4.' } }
          ] },
          { type: 'callout', kind: 'model', text: {
            vi: 'Mô hình "máy chia dài" chỉ đúng với phân số. Với √2 hay π thì không có chu kì để dò, con phải dùng khoảng vây như bảng Kìm căn.',
            en: 'The long-division model only works for fractions. For √2 or π there is no period to hunt, so you bracket the value instead.' } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ hộp SỐ THỰC ℝ ở giữa, năm nhánh: hữu tỉ ℚ (0,75; 0,(3)), vô tỉ 𝕀 (√2; π), √a ≥ 0 (√9 = 3), |x| ≥ 0 (|−2,5| = 2,5), làm tròn (2,71828 ≈ 2,72).', en: 'A map with REAL NUMBERS R in the middle and five branches: rational Q (0.75; 0.(3)), irrational I (√2; π), √a ≥ 0 (√9 = 3), |x| ≥ 0 (|−2.5| = 2.5), rounding (2.71828 ≈ 2.72).' }
        },
        keyPoints: [
          { svg: keySets, alt: { vi: 'Bốn tập hợp lồng nhau ℕ, ℤ, ℚ, ℝ và tập 𝕀 rời ℚ.', en: 'The four nested sets N, Z, Q, R and the set I apart from Q.' },
            text: { vi: 'ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ, 𝕀 ⊂ ℝ', en: 'N ⊂ Z ⊂ Q ⊂ R, I ⊂ R' } },
          { svg: keySqrt, alt: { vi: '√9 = 3, số −3 bị gạch chéo đỏ.', en: '√9 = 3 with −3 crossed out in red.' },
            text: { vi: '√9 = 3, không phải ±3', en: '√9 = 3, not ±3' } },
          { svg: keyBracket, alt: { vi: 'Hai thẻ 3² = 9 và 4² = 16 vây số 10, kết luận 3 < √10 < 4.', en: 'Two cards 3² = 9 and 4² = 16 bracket 10, giving 3 < √10 < 4.' },
            text: { vi: 'Vây căn: 3 < √10 < 4', en: 'Bracket: 3 < √10 < 4' } },
          { svg: keyRound, alt: { vi: '2,35 làm tròn thành 2,4 vì chữ số sau hàng bằng 5.', en: '2.35 rounds to 2.4 because the digit after the place is 5.' },
            text: { vi: 'Sau ≥ 5 thì tăng 1', en: '5 or more goes up' } },
          { svg: keyPrec, alt: { vi: 'Độ chính xác 0,005 dẫn đến hàng phần trăm, 2,71828 thành 2,72.', en: 'Accuracy 0.005 leads to hundredths: 2.71828 becomes 2.72.' },
            text: { vi: '0,005 ⇒ hàng phần trăm', en: '0.005 ⇒ hundredths' } }
        ],
        links: [
          { lesson: 'm7-rational', note: { vi: 'Bài số hữu tỉ cho con nền: phân số, số đối, trục số và so sánh. Ở đây con chỉ thêm một loại số mới (vô tỉ) rồi làm tròn, còn mọi quy tắc dấu giữ nguyên.', en: 'The rational-numbers lesson gives the base: fractions, opposites, the line and comparison. Here a new kind of number is added and rounding joins in, while every sign rule stays the same.' } }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-classify', type: 'classify', kind: 'explain',
            prompt: { vi: 'Gán mỗi số vào đúng tập hợp.', en: 'Put each number in the right set.' },
            buckets: [
              { id: 'huu-ti', label: { vi: 'Hữu tỉ (ℚ)', en: 'Rational (Q)' } },
              { id: 'vo-ti', label: { vi: 'Vô tỉ (𝕀)', en: 'Irrational (I)' } }
            ],
            items: [
              { text: { vi: '√49', en: '√49' }, bucket: 'huu-ti', feedback: { vi: '49 = 7² nên √49 = 7. Số chính phương cho căn đẹp, và 7 là số hữu tỉ.', en: '49 = 7² so √49 = 7. A perfect square gives a tidy root, and 7 is rational.' } },
              { text: { vi: '0,(27)', en: '0.(27)' }, bucket: 'huu-ti', feedback: { vi: 'Vô hạn nhưng TUẦN HOÀN thì vẫn là phân số: 0,(27) = 27/99 = 3/11.', en: 'Infinite but RECURRING still means a fraction: 0.(27) = 27/99 = 3/11.' } },
              { text: { vi: '√7', en: '√7' }, bucket: 'vo-ti', feedback: { vi: '7 không phải số chính phương, nên √7 = 2,6457513… vô hạn không tuần hoàn.', en: '7 is not a perfect square, so √7 = 2.6457513… never terminates or recurs.' } },
              { text: { vi: 'π', en: 'π' }, bucket: 'vo-ti', feedback: { vi: 'π = 3,14159265358… không tuần hoàn, nên π là số vô tỉ.', en: 'π = 3.14159265358… never recurs, so π is irrational.' } },
              { text: { vi: '3,14', en: '3.14' }, bucket: 'huu-ti', feedback: { vi: 'Chú ý: 3,14 có hai chữ số nên = 314/100. Nó chỉ là giá trị LÀM TRÒN của π, còn bản thân π mới vô tỉ.', en: 'Careful: 3.14 has two digits, so it is 314/100. It is only a ROUNDED value of π; π itself is irrational.' } },
              { text: { vi: '−√81', en: '−√81' }, bucket: 'huu-ti', feedback: { vi: '√81 = 9 nên −√81 = −9, một số nguyên và cũng là số hữu tỉ. Dấu trừ không làm nó thành vô tỉ.', en: '√81 = 9 so −√81 = −9, an integer and therefore rational. The minus sign does not make it irrational.' } }
            ],
            explain: { vi: 'Hữu tỉ viết được thành a/b; vô tỉ thì không. Số thập phân vô hạn TUẦN HOÀN vẫn hữu tỉ.', en: 'Rationals are a/b; irrationals are not. A RECURRING decimal is still rational.' } },

          { id: 'p-sqrt', type: 'mcq', kind: 'compute',
            prompt: { vi: 'Tính √36.', en: 'Compute √36.' },
            options: [
              { text: { vi: '6', en: '6' }, correct: true, feedback: { vi: 'Vì 6 không âm và 6² = 36 nên căn bậc hai số học của 36 chính là 6.', en: 'Since 6 is non-negative and 6² = 36, the arithmetic square root of 36 is 6.' } },
              { text: { vi: '±6', en: '±6' }, feedback: { vi: 'Câu hỏi chỉ xin căn bậc hai SỐ HỌC, tức số không âm. Hai số có bình phương bằng 36 mới là ±6.', en: 'The question asks for the ARITHMETIC root, the non-negative one. Only "which numbers square to 36" gives ±6.' } },
              { text: { vi: '18', en: '18' }, feedback: { vi: '18 là 36 chia 2. Hãy tìm số mà bình phương ra 36: 18² = 324.', en: '18 is 36 halved. Look for a number whose square is 36: 18² = 324.' } },
              { text: { vi: '216', en: '216' }, feedback: { vi: '216 = 36 × 6, tức là con đã nhân thay vì khai căn. Cần số x với x² = 36.', en: '216 = 36 × 6, so you multiplied instead of taking a root. You need x with x² = 36.' } }
            ],
            explain: { vi: '√a là số duy nhất x ≥ 0 với x² = a.', en: '√a is the single number x ≥ 0 with x² = a.' } },

          { id: 'p-between', type: 'mcq', kind: 'predict',
            prompt: { vi: '√20 nằm giữa hai số tự nhiên liên tiếp nào?', en: 'Which two consecutive natural numbers bracket √20?' },
            options: [
              { text: { vi: '4 và 5', en: '4 and 5' }, correct: true, feedback: { vi: '4² = 16 < 20 < 25 = 5², vậy √20 ở giữa 4 và 5.', en: '4² = 16 < 20 < 25 = 5², so √20 sits between 4 and 5.' } },
              { text: { vi: '5 và 6', en: '5 and 6' }, feedback: { vi: '5² đã là 25, lớn hơn 20 rồi. Căn của một số nhỏ hơn 25 phải nhỏ hơn 5.', en: '5² is already 25, past 20. The root of something below 25 must be below 5.' } },
              { text: { vi: '2 và 10', en: '2 and 10' }, feedback: { vi: 'Hai số này không liên tiếp và khoảng thì quá rộng: 2² = 4, 10² = 100. Hãy dò bảng bình phương gần 20 nhất.', en: 'These are not consecutive and the gap is far too wide: 2² = 4 and 10² = 100. Check the squares nearest 20.' } },
              { text: { vi: '19 và 21', en: '19 and 21' }, feedback: { vi: 'Con nhìn con số 20 chứ không nhìn bình phương. Bình phương của 4 là 16, của 5 là 25.', en: 'You read the number 20 instead of its square. 4² = 16 and 5² = 25.' } }
            ],
            explain: { vi: 'Nếu 0 < a < b thì √a < √b, nên chỉ cần vây số đã cho giữa hai số chính phương.', en: 'For 0 < a < b we have √a < √b, so just bracket the number between two perfect squares.' } },

          { id: 'p-round', type: 'mcq', kind: 'compute',
            prompt: { vi: 'Làm tròn 3,14159 đến hàng phần trăm (độ chính xác 0,005).', en: 'Round 3.14159 to hundredths (accuracy 0.005).' },
            options: [
              { text: { vi: '3,14', en: '3.14' }, correct: true, feedback: { vi: 'Chữ số ngay sau hàng phần trăm là 1, nhỏ hơn 5 nên chữ số 4 đứng yên: 3,14.', en: 'The digit after the hundredths place is 1, below 5, so the 4 stays: 3.14.' } },
              { text: { vi: '3,15', en: '3.15' }, feedback: { vi: 'Con nhìn chữ số thứ tư (5) thay vì chữ số NGAY SAU hàng làm tròn. Hàng phần trăm thì chỉ được nhìn hàng phần nghìn, tức chữ số 1.', en: 'You looked at the fourth digit (5) instead of the digit RIGHT AFTER the place. For hundredths, only the thousandths digit counts, and that is 1.' } },
              { text: { vi: '3,141', en: '3.141' }, feedback: { vi: 'Đó là cắt bớt chứ không làm tròn, và nó giữ tới hàng phần nghìn. Hàng phần trăm thì kết quả chỉ có hai chữ số thập phân.', en: 'That is truncating, not rounding, and it keeps thousandths. A hundredths answer has exactly two decimal digits.' } },
              { text: { vi: '3,1', en: '3.1' }, feedback: { vi: '3,1 là làm tròn đến hàng PHẦN MƯỜI. Độ chính xác 0,005 ứng hàng phần trăm, cần giữ hai chữ số.', en: '3.1 is rounding to TENTHS. Accuracy 0.005 matches the hundredths place, keeping two decimals.' } }
            ],
            explain: { vi: 'Chỉ nhìn đúng một chữ số: chữ số ngay bên phải hàng làm tròn.', en: 'Look at exactly one digit: the one immediately right of the rounding place.' } },

          { id: 'p-err', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Bạn Lan viết: √(9 + 16) = √9 + √16 = 3 + 4 = 7. Bạn Lan sai chỗ nào?', en: 'Lan writes √(9 + 16) = √9 + √16 = 3 + 4 = 7. Where is the mistake?' },
            options: [
              { text: { vi: 'Sai từ đầu: √(9 + 16) = √25 = 5', en: 'Wrong from the start: √(9 + 16) = √25 = 5' }, correct: true, feedback: { vi: 'Cộng trong căn trước: 9 + 16 = 25, căn của 25 là 5. Dấu √ không chia đều cho từng số hạng.', en: 'Add inside the root first: 9 + 16 = 25, whose root is 5. The sign √ does not split over terms.' } },
              { text: { vi: 'Sai ở 3 + 4 vì √16 bằng ±4', en: 'Wrong at 3 + 4 since √16 is ±4' }, feedback: { vi: '√16 = 4 chứ không phải ±4 (căn bậc hai số học lấy số không âm). Lỗi thật nằm ở bước tách căn, trước cả phép cộng.', en: '√16 is 4, not ±4 (the arithmetic root is non-negative). The real error is splitting the root, before any addition.' } },
              { text: { vi: 'Không sai: căn tổng bằng tổng căn', en: 'Not wrong: root of sum equals sum of roots' }, feedback: { vi: 'Phản ví dụ ngay: √(1 + 1) = √2 ≈ 1,414, còn √1 + √1 = 2. Hai kết quả khác nhau, nên quy tắc này không có.', en: 'A quick counterexample: √(1 + 1) = √2 ≈ 1.414 while √1 + √1 = 2. They differ, so that rule does not exist.' } }
            ],
            explain: { vi: 'Dấu √ không tách qua phép cộng: phải cộng các số trong căn trước, rồi mới khai căn.', en: 'The sign √ does not split over addition: add the numbers inside the root first, then take the root.' } },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Làm tròn 2,35 đến hàng phần mười được 2,4. Nếu số đó là 2,34 thì kết quả thế nào?', en: 'Rounding 2.35 to tenths gives 2.4. What happens with 2.34?' },
            options: [
              { text: { vi: 'Thành 2,3, vì 4 < 5', en: 'It becomes 2.3, because 4 < 5' }, correct: true, feedback: { vi: 'Chữ số sau hàng phần mười là 4, nhỏ hơn 5 nên chữ số 3 giữ nguyên: 2,34 ≈ 2,3.', en: 'The digit after the tenths place is 4, below 5, so the 3 stays: 2.34 ≈ 2.3.' } },
              { text: { vi: 'Vẫn 2,4, vì gần 2,35', en: 'Still 2.4, close to 2.35' }, feedback: { vi: 'Hai số sát nhau vẫn có thể rơi vào hai ô làm tròn khác nhau. Ranh giới ngay tại 2,35: từ đó trở lên thì lên 2,4, dưới đó thì xuống 2,3.', en: 'Neighbouring numbers can still land in different rounding cells. The boundary is exactly 2.35: at or above it goes to 2.4, below it goes to 2.3.' } },
              { text: { vi: 'Giữ nguyên 2,34', en: 'Keep 2.34 as written' }, feedback: { vi: 'Làm tròn đến hàng phần mười thì kết quả chỉ còn MỘT chữ số thập phân. Giữ hai chữ số là làm tròn đến hàng phần trăm.', en: 'Rounding to tenths leaves ONE decimal digit. Keeping two digits would be rounding to hundredths.' } }
            ],
            explain: { vi: 'Chỉ một chữ số quyết định: chữ số ngay sau hàng làm tròn. Bằng 5 là ngả lên.', en: 'One digit decides: the one right after the place. Exactly 5 goes up.' } },

          { id: 'p-abs', type: 'multi', kind: 'explain',
            prompt: { vi: 'Chọn những khẳng định ĐÚNG với mọi số thực a.', en: 'Choose the statements that hold for every real number a.' },
            options: [
              { text: { vi: '|a| ≥ 0', en: '|a| ≥ 0' }, correct: true, feedback: { vi: 'Đúng. |a| là khoảng cách tới gốc 0, mà khoảng cách không bao giờ âm.', en: 'True. |a| is a distance to the origin, and distances are never negative.' } },
              { text: { vi: '|−a| = |a|', en: '|−a| = |a|' }, correct: true, feedback: { vi: 'Đúng. Hai số đối nhau cách 0 bằng nhau nên giá trị tuyệt đối bằng nhau.', en: 'True. Opposites are equally far from 0, so their absolute values match.' } },
              { text: { vi: 'a = |a| với mọi a', en: 'a = |a| for every a' }, feedback: { vi: 'Sai với a âm: |−2,5| = 2,5 chứ không phải −2,5. Đẳng thức này chỉ đúng khi a ≥ 0.', en: 'False for negative a: |−2.5| = 2.5, not −2.5. It holds only when a ≥ 0.' } },
              { text: { vi: '|a| = −a với mọi a', en: '|a| = −a for every a' }, feedback: { vi: 'Sai với a dương: |3| = 3 chứ không phải −3. Công thức |a| = −a chỉ dùng khi a < 0.', en: 'False for positive a: |3| = 3, not −3. The formula |a| = −a applies only when a < 0.' } }
            ],
            explain: { vi: '|a| = a khi a ≥ 0; |a| = −a khi a < 0. Luôn có |a| ≥ 0.', en: '|a| = a when a ≥ 0, and |a| = −a when a < 0. Always |a| ≥ 0.' } },

          { id: 'p-connect', type: 'mcq', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 446\" role=\"img\" aria-label=\"Sơ đồ nối tập số hữu tỉ Q với tập số thực R gồm cả số vô tỉ\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Bài trước: Số hữu tỉ ℚ</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Earlier: Rationals ℚ</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">Viết được dạng a / b</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"130\" font-size=\"19\">Can be written as a / b</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"162\" font-size=\"22\">Thập phân hữu hạn / tuần hoàn</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"185\" font-size=\"18\">Terminating / repeating decimals</text></g><path d=\"M200,209 L200,237 M193,228 L200,237 L207,228\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"243\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"277\" font-size=\"22\">Số thực ℝ = ℚ ∪ 𝕀</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"300\" font-size=\"18\">Reals ℝ = ℚ ∪ 𝕀</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"334\" font-size=\"24\">Thêm √2, π (số vô tỉ)</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"359\" font-size=\"19\">Add √2, π (irrational numbers)</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"391\" font-size=\"22\">Lấp kín toàn bộ trục số</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"414\" font-size=\"18\">Fills every point on the line</text></g></svg>", alt: {"vi":"Tập số thực mở rộng từ số hữu tỉ bằng cách thêm các số vô tỉ như √2, π để lấp kín trục số.","en":"The real numbers extend the rationals by adding irrationals like √2 and π to fill the whole number line."} },
            prompt: { vi: 'Bài số hữu tỉ và bài này khác nhau ở điểm nào?', en: 'How does the rational-numbers lesson differ from this one?' },
            options: [
              { text: { vi: 'Hữu tỉ viết được thành a/b, vô tỉ thì không', en: 'Rationals can be written as a/b, irrationals cannot' }, correct: true, feedback: { vi: 'Đúng. Số thực = hữu tỉ + vô tỉ. Mọi quy tắc dấu, số đối, trục số của bài trước vẫn dùng nguyên.', en: 'Right. Reals = rationals + irrationals. Every sign, opposite and number-line rule from before still applies.' } },
              { text: { vi: 'Hữu tỉ luôn nhỏ hơn 1, vô tỉ luôn lớn hơn 1', en: 'Rationals are always below 1, irrationals above 1' }, feedback: { vi: 'Cả hai đều sai: 5/2 = 2,5 là hữu tỉ lớn hơn 1, còn √2 − 1 ≈ 0,414 là vô tỉ nhỏ hơn 1.', en: 'Both halves fail: 5/2 = 2.5 is rational yet above 1, and √2 − 1 ≈ 0.414 is irrational yet below 1.' } },
              { text: { vi: 'Hữu tỉ có ít chữ số hơn nên dễ nhận ra hơn', en: 'Rationals have fewer digits, so they are easier to spot' }, feedback: { vi: 'Độ dài không quyết định loại số. 0,(27) dài vô hạn mà vẫn hữu tỉ; √7 cũng dài vô hạn nhưng không tuần hoàn nên vô tỉ.', en: 'Length decides nothing. 0.(27) is endless yet rational; √7 is endless too but never recurs, so it is irrational.' } }
            ],
            explain: { vi: 'Tiêu chí là "viết được thành phân số hay không", không phải độ dài chữ số.', en: 'The test is "can it be written as a fraction", not how many digits it has.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Căn bậc hai số học xuất hiện mỗi khi con biết diện tích mà cần tìm cạnh.', en: 'The arithmetic root appears whenever a known area must be turned back into a side length.' },
        figure: {
          svg: figFloor,
          alt: { vi: 'Hình vuông xanh ghi S = 144 m² và √144 = ?, cạnh chưa biết.', en: 'A blue square labelled S = 144 m² and √144 = ?, with the side unknown.' },
          caption: { vi: 'Biết diện tích, khai căn để ra cạnh.', en: 'Know the area? Take the root to get the side.' }
        },
        questions: [
          { id: 'a-gym', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Sàn thi đấu cử tạ là hình vuông diện tích 144 m². Chu vi sàn bằng bao nhiêu?', en: 'A weightlifting floor is a square of area 144 m². What is its perimeter?' },
            options: [
              { text: { vi: '48 m', en: '48 m' }, correct: true, feedback: { vi: 'Cạnh là √144 = 12 m vì 12 ≥ 0 và 12² = 144. Chu vi = 4 · 12 = 48 m.', en: 'The side is √144 = 12 m since 12 ≥ 0 and 12² = 144. Perimeter = 4 × 12 = 48 m.' } },
              { text: { vi: '12 m', en: '12 m' }, feedback: { vi: '12 m mới là MỘT cạnh. Chu vi phải đi hết bốn cạnh: 12 · 4 = 48 m.', en: '12 m is only ONE side. The perimeter walks all four: 12 × 4 = 48 m.' } },
              { text: { vi: '576 m', en: '576 m' }, feedback: { vi: '576 = 144 · 4, tức con lấy diện tích nhân 4. Phải khai căn trước để có cạnh rồi mới nhân 4.', en: '576 = 144 × 4, so you multiplied the area by 4. Take the root first to get the side, then multiply by 4.' } },
              { text: { vi: '36 m', en: '36 m' }, feedback: { vi: '36 là 144 chia 4, không phải căn. Cạnh phải thoả cạnh² = 144, tức 12 m.', en: '36 is 144 ÷ 4, not a root. The side must satisfy side² = 144, so it is 12 m.' } }
            ],
            explain: { vi: 'Từ diện tích suy ra cạnh bằng căn bậc hai số học, rồi mới tính chu vi.', en: 'Go from area to side with the arithmetic root, then to the perimeter.' } },

          { id: 'a-kheops', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Đáy kim tự tháp Kheops là hình vuông diện tích 52 198,16 m². Cạnh đáy dài bao nhiêu mét? Làm tròn đến hàng phần mười.', en: 'The base of the Great Pyramid is a square of area 52 198.16 m². How long is one side in metres? Round to tenths.' },
            answer: 228.5, tolerance: 0.05, unit: { vi: 'm', en: 'm' },
            commonErrors: [
              { value: 228.4, feedback: { vi: 'Con cắt bớt thay vì làm tròn. √52 198,16 = 228,469166…; chữ số ngay sau hàng phần mười là 6 ≥ 5 nên phải lên 228,5.', en: 'You truncated instead of rounding. √52198.16 = 228.469166…, and the digit after the tenths place is 6 ≥ 5, so it goes up to 228.5.' } },
              { value: 13049.5, feedback: { vi: 'Đó là 52 198,16 chia 4. Chia cho 4 là tính chu vi khi đã biết cạnh, ở đây con ngược lại: phải khai căn.', en: 'That is 52198.16 ÷ 4. Dividing by 4 gives a perimeter from a known side; here you need the root instead.' } },
              { value: 22.8, feedback: { vi: 'Lệch một chữ số hàng chục. 22,8² = 519,84 mới chỉ gần 520, còn xa 52 198,16. Thử 228² = 51 984 rồi tinh dần.', en: 'Off by one place. 22.8² = 519.84 is nowhere near 52198.16, while 228² = 51984 is close.' } }
            ],
            wrongFeedback: { vi: 'Cạnh = √52 198,16 ≈ 228,469166 m. Hàng phần mười nhìn chữ số phần trăm là 6, từ 5 trở lên nên tăng: 228,5 m.', en: 'Side = √52198.16 ≈ 228.469166 m. The tenths place looks at 6, which is ≥ 5, so it rounds to 228.5 m.' },
            explain: { vi: 'Máy tính cho 228,469166…; làm tròn đến hàng phần mười được 228,5 m.', en: 'A calculator gives 228.469166…; rounded to tenths that is 228.5 m.' } },

          { id: 'a-line', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Bạn Nam nói điểm √2 nằm giữa 1 và 2 và gần 1 hơn. Bạn ấy nói vậy đúng chưa?', en: 'Nam says the point √2 lies between 1 and 2 and is nearer to 1. Is that right?' },
            options: [
              { text: { vi: 'Nam nói đúng: √2 ≈ 1,414', en: 'Nam is right: √2 ≈ 1.414' }, correct: true, feedback: { vi: '1² = 1 < 2 < 4 = 2² nên 1 < √2 < 2. Trung điểm là 1,5 mà √2 nhỏ hơn 1,5 nên nó gần 1 hơn.', en: '1² = 1 < 2 < 4 = 2² gives 1 < √2 < 2. The midpoint is 1.5 and √2 is below it, so it is nearer to 1.' } },
              { text: { vi: 'Sai, vì 2 > 1 nên gần 2 hơn', en: 'Wrong, since 2 > 1 it nears 2' }, feedback: { vi: 'Số lớn hơn không tự động gần hơn. Chỉ cần so với trung điểm 1,5: √2 ≈ 1,414 < 1,5 nên gần 1.', en: 'The bigger endpoint is not automatically nearer. Compare with the midpoint 1.5: √2 ≈ 1.414 < 1.5, so it is closer to 1.' } },
              { text: { vi: 'Sai, vì √2 nằm giữa 2 và 3', en: 'Wrong, √2 lies between 2 and 3' }, feedback: { vi: 'Nếu √2 > 2 thì bình phương phải lớn hơn 4, mà 2 nhỏ hơn 4. Vậy √2 < 2.', en: 'If √2 > 2 then its square would exceed 4, but 2 < 4. So √2 < 2.' } },
              { text: { vi: 'Sai, √2 = 1,5 ở chính giữa', en: 'Wrong, √2 = 1.5, the midpoint' }, feedback: { vi: '1,5² = 2,25 > 2 nên √2 < 1,5, gần 1 hơn.', en: '1.5² = 2.25 > 2, so √2 < 1.5, nearer to 1.' } }
            ],
            explain: { vi: 'Vây bằng số chính phương rồi so với trung điểm để biết gần đầu nào hơn.', en: 'Bracket with perfect squares, then compare with the midpoint.' } },

          { id: 'm7-re-apply-carpet-42', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Một tấm thảm hình vuông có diện tích 42 m² (minh hoạ). Làm tròn đến hàng đơn vị, cạnh tấm thảm dài khoảng bao nhiêu mét?', en: 'A square rug has area 42 m² (illustrative). Rounded to the nearest whole number, about how long is its side in metres?' },
            figure: { svg: picCarpet42, alt: { vi: 'Tấm thảm hình vuông diện tích 42 m² cạnh √42 m đặt cạnh ba thẻ 6² = 36, 6,5² = 42,25 và 7² = 49.', en: 'A 42 m² square rug with side √42 m beside three cards showing 6² = 36, 6.5² = 42.25 and 7² = 49.' } },
            options: [
              { text: { vi: '6 m', en: '6 m' }, correct: true, feedback: { vi: 'Đúng. 6² = 36 < 42 < 42,25 = 6,5², nên 6 < √42 < 6,5, làm tròn được 6 m.', en: 'Right. 6² = 36 < 42 < 42.25 = 6.5², so 6 < √42 < 6.5, rounding to 6 m.' } },
              { text: { vi: '7 m', en: '7 m' }, feedback: { vi: '42 nằm giữa 36 và 49, nhưng phải so với mốc giữa: 6,5² = 42,25 > 42 nên √42 < 6,5, làm tròn được 6 m.', en: '42 lies between 36 and 49, but check the midpoint: 6.5² = 42.25 > 42 so √42 < 6.5, rounding to 6 m.' } },
              { text: { vi: '21 m', en: '21 m' }, feedback: { vi: 'Con lấy 42 : 2. Cạnh hình vuông là √42, số có bình phương bằng 42. Thử lại 21² = 441, quá xa 42.', en: 'You computed 42 ÷ 2. The side of a square is √42, whose square is 42. Note 21² = 441, far from 42.' } }
            ],
            explain: { vi: 'Ta có 6² = 36 < 42 < 42,25 = 6,5² < 49 = 7², nên 6 < √42 < 6,5. Cạnh thảm gần 6 m hơn (≈ 6,48 m).', en: 'Since 6² = 36 < 42 < 42.25 = 6.5² < 49 = 7², we get 6 < √42 < 6.5. The side is closer to 6 m (≈ 6.48 m).' } }
        ],
        mission: {
          vi: 'Con tìm một viên gạch vuông trong nhà (hoặc vẽ một hình vuông trên giấy). Đo cạnh a bằng thước, rồi đo đường chéo. Hình vuông cạnh 1 có đường chéo √2, nên đường chéo hình vuông cạnh a dài a · √2 ≈ a · 1,414. Con tính a · 1,414 rồi so với số đo, làm tròn đến hàng milimét. Nhờ bố mẹ đọc lại số đo.',
          en: 'Find a square tile at home (or draw a square on paper). Measure its side a with a ruler, then measure the diagonal. A square of side 1 has diagonal √2, so a square of side a has diagonal a · √2 ≈ a · 1.414. Work out a · 1.414 and compare it with your measurement, rounded to millimetres. Ask a parent to read the measurement back to you.'
        }
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'irr-def', front: { vi: 'Số vô tỉ là gì? Kể hai ví dụ.', en: 'What is an irrational number? Give two examples.' },
            back: { vi: 'Số viết được dưới dạng số thập phân vô hạn KHÔNG tuần hoàn, tập kí hiệu 𝕀. Ví dụ π = 3,14159265358… và √2 = 1,414213562…', en: 'A number whose decimal never terminates and never recurs; the set is I. Examples: π = 3.14159265358… and √2 = 1.414213562…' } },
          { id: 'sqrt-def', front: { vi: 'Căn bậc hai số học của a (a ≥ 0) là gì?', en: 'What is the arithmetic square root of a (a ≥ 0)?' },
            back: { vi: 'Là số x KHÔNG ÂM sao cho x² = a, kí hiệu √a. Nó duy nhất: √9 = 3.', en: 'The NON-NEGATIVE number x with x² = a, written √a. It is unique: √9 = 3.' },
            figure: { svg: keySqrt, alt: { vi: '√9 = 3 và số −3 bị gạch chéo.', en: '√9 = 3 with −3 crossed out.' } } },
          { id: 'myth-sqrt', front: { vi: 'Câu sau đúng hay sai? "√9 = ±3."', en: 'True or false: "√9 = ±3."' },
            back: { vi: 'Sai. Căn bậc hai số học chỉ lấy số không âm nên √9 = 3. Phát biểu đúng là: các số có bình phương bằng 9 là 3 và −3.', en: 'False. The arithmetic root keeps only the non-negative value, so √9 = 3. The correct statement is: the numbers squaring to 9 are 3 and −3.' } },
          { id: 'cycle-eq', front: { vi: '0,(3) có bằng 1/3 không, hay chỉ gần bằng?', en: 'Is 0.(3) equal to 1/3, or only close?' },
            back: { vi: 'Bằng nhau. 1 : 3 lặp chữ số 3 vô hạn lần mà không để lại dư nào khác, nên 0,(3) = 1/3 đúng. Tương tự 0,(9) = 1.', en: 'They are equal. 1 ÷ 3 repeats the digit 3 for ever and leaves no other remainder, so 0.(3) = 1/3 exactly. Likewise 0.(9) = 1.' } },
          { id: 'est', front: { vi: 'Không bấm máy, hãy nói √20 nằm giữa hai số tự nhiên nào và vì sao.', en: 'Without a calculator, say which two natural numbers bracket √20 and why.' },
            back: { vi: '4 và 5, vì 4² = 16 < 20 < 25 = 5² và a < b thì √a < √b.', en: '4 and 5, because 4² = 16 < 20 < 25 = 5² and a < b implies √a < √b.' },
            figure: { svg: cardBracket20, alt: { vi: 'Hai thẻ 4² = 16 và 5² = 25 vây số 20.', en: 'Two cards 4² = 16 and 5² = 25 bracketing 20.' } } },
          { id: 'round-rule', front: { vi: 'Làm tròn đến hàng phần trăm thì nhìn chữ số nào? Độ chính xác là bao nhiêu?', en: 'When rounding to hundredths, which digit do you read? What is the accuracy?' },
            back: { vi: 'Nhìn chữ số ngay bên phải, tức hàng phần nghìn. Từ 5 trở lên thì tăng chữ số phần trăm thêm 1. Độ chính xác là 0,005.', en: 'Read the digit immediately to the right, the thousandths. If it is 5 or more, raise the hundredths digit by 1. The accuracy is 0.005.' } },
          { id: 'myth-infinite', front: { vi: 'Câu sau đúng hay sai? "Mọi số thập phân vô hạn đều là số vô tỉ."', en: 'True or false: "Every infinite decimal is irrational."' },
            back: { vi: 'Sai. 0,(27) vô hạn nhưng tuần hoàn nên bằng 3/11, tức hữu tỉ. Chỉ số thập phân vô hạn KHÔNG tuần hoàn mới vô tỉ.', en: 'False. 0.(27) is infinite but recurring, so it equals 3/11 and is rational. Only non-recurring infinite decimals are irrational.' } },
          { id: 'sets', front: { vi: 'Viết quan hệ bao hàm giữa ℕ, ℤ, ℚ, ℝ và cho biết 𝕀 đứng ở đâu.', en: 'Write the inclusions among N, Z, Q, R and say where I sits.' },
            back: { vi: 'ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ. 𝕀 cũng nằm trong ℝ và rời ℚ; ℝ là hợp của ℚ và 𝕀, lấp đầy trục số.', en: 'N ⊂ Z ⊂ Q ⊂ R. I also lies in R and is disjoint from Q; R is the union of Q and I and fills the line.' },
            figure: { svg: keySets, alt: { vi: 'Các tập hợp lồng nhau ℕ, ℤ, ℚ, ℝ với 𝕀 rời ℚ.', en: 'Nested sets N, Z, Q, R with I apart from Q.' } } },
          { id: 'myth-abs', front: { vi: '|−2,5| bằng bao nhiêu? Tìm mọi x biết |x| = 2,5.', en: 'What is |−2.5|? Find every x with |x| = 2.5.' },
            back: { vi: '|−2,5| = 2,5 vì đó là khoảng cách tới 0. Phương trình |x| = 2,5 có hai nghiệm: x = 2,5 và x = −2,5.', en: '|−2.5| = 2.5, being a distance to 0. The equation |x| = 2.5 has two answers: x = 2.5 and x = −2.5.' } },
          { id: 'link', front: { vi: 'Bài số hữu tỉ trước giúp gì cho bài số thực này?', en: 'How did the earlier rational-numbers lesson prepare this one?' },
            back: { vi: 'Nó cho con quy tắc dấu, số đối và cách đặt điểm trên trục số. Bài này chỉ mở rộng trục số cho số vô tỉ và thêm làm tròn.', en: 'It gave the sign rules, opposites and plotting points. This lesson only extends the line to irrationals and adds rounding.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("m7-real", {
 "figures": {
  "p-between": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"26\" y1=\"128\" x2=\"366\" y2=\"128\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><polygon points=\"374,128 366,131.6 366,124.4\" fill=\"#1e293b\"/><circle cx=\"74\" cy=\"128\" r=\"5\" fill=\"#2563eb\"/><text x=\"74\" y=\"158\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" fill=\"#1e293b\">3</text><text x=\"74\" y=\"188\" text-anchor=\"middle\" font-size=\"18\" fill=\"#64748b\">9</text><circle cx=\"158\" cy=\"128\" r=\"5\" fill=\"#2563eb\"/><text x=\"158\" y=\"158\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" fill=\"#1e293b\">4</text><text x=\"158\" y=\"188\" text-anchor=\"middle\" font-size=\"18\" fill=\"#64748b\">16</text><circle cx=\"242\" cy=\"128\" r=\"5\" fill=\"#2563eb\"/><text x=\"242\" y=\"158\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" fill=\"#1e293b\">5</text><text x=\"242\" y=\"188\" text-anchor=\"middle\" font-size=\"18\" fill=\"#64748b\">25</text><circle cx=\"326\" cy=\"128\" r=\"5\" fill=\"#2563eb\"/><text x=\"326\" y=\"158\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" fill=\"#1e293b\">6</text><text x=\"326\" y=\"188\" text-anchor=\"middle\" font-size=\"18\" fill=\"#64748b\">36</text><rect x=\"150\" y=\"24\" width=\"100\" height=\"44\" rx=\"10\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><text x=\"200\" y=\"54\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#ea580c\">√20  ?</text></svg>",
   "alt": {
    "vi": "Trục số có vạch 3, 4, 5, 6 kèm bình phương 9, 16, 25, 36 và căn 20 phía trên.",
    "en": "Number line 3, 4, 5, 6 with squares 9, 16, 25, 36 below and sqrt(20) hovering above."
   }
  },
  "p-round": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"184\" y1=\"128\" x2=\"212\" y2=\"128\" stroke=\"#2563eb\" stroke-width=\"4\"/><text x=\"200\" y=\"116\" text-anchor=\"middle\" font-size=\"42\" font-weight=\"700\" fill=\"#1e293b\">3,14159</text><text x=\"200\" y=\"174\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">≈ ?</text></svg>",
   "alt": {
    "vi": "Số 3,14159 cỡ lớn chỉ gạch chân chữ số 4 hàng phần trăm.",
    "en": "Large 3.14159 with only digit 4 in the hundredths place underlined."
   }
  },
  "p-err": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"20\" y=\"34\" width=\"360\" height=\"152\" rx=\"12\" fill=\"#ffffff\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><circle cx=\"130\" cy=\"101\" r=\"14\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><text x=\"130\" y=\"74\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">?</text><text x=\"118\" y=\"108\" text-anchor=\"end\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">√(9</text><text x=\"130\" y=\"108\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#ea580c\">+</text><text x=\"142\" y=\"108\" text-anchor=\"start\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">16)  =  √9 + √16</text><text x=\"200\" y=\"158\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#dc2626\">=  3 + 4  =  7</text></svg>",
   "alt": {
    "vi": "Bài làm của Lan tách √(9 + 16) thành √9 + √16 kèm chấm hỏi cam trên dấu bằng.",
    "en": "Lan work splitting sqrt(9 + 16) into sqrt(9) + sqrt(16) with an orange question mark above equals."
   }
  },
  "p-whatif": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"30\" y1=\"134\" x2=\"362\" y2=\"134\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><polygon points=\"370,134 362,137.6 362,130.4\" fill=\"#1e293b\"/><line x1=\"64\" y1=\"122\" x2=\"64\" y2=\"146\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><text x=\"64\" y=\"174\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">2,3</text><line x1=\"336\" y1=\"122\" x2=\"336\" y2=\"146\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><text x=\"336\" y=\"174\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">2,4</text><circle cx=\"200\" cy=\"134\" r=\"7\" fill=\"#2563eb\"/><text x=\"200\" y=\"174\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">2,35</text><circle cx=\"172\" cy=\"134\" r=\"7\" fill=\"#ea580c\"/><text x=\"172\" y=\"96\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" fill=\"#ea580c\">2,34 → ?</text></svg>",
   "alt": {
    "vi": "Trục số từ 2,3 đến 2,4 có chấm xanh ở 2,35 và chấm cam ở 2,34 kèm chấm hỏi.",
    "en": "Zoomed number line from 2.3 to 2.4 showing blue dot at 2.35 and orange dot at 2.34."
   }
  },
  "a-gym": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"136\" y=\"22\" width=\"128\" height=\"128\" rx=\"6\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"3\"/><text x=\"200\" y=\"92\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#2563eb\">S = 144 m²</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"178\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" fill=\"#dc2626\">Chu vi = ? m</text><text class=\"en\" x=\"200\" y=\"198\" text-anchor=\"middle\" font-size=\"15\" fill=\"#dc2626\">Perimeter = ? m</text></g></svg>",
   "alt": {
    "vi": "Sàn thi đấu hình vuông xanh nhạt diện tích 144 m² và viền ghi Chu vi chấm hỏi.",
    "en": "Light blue square gym floor with area S = 144 m² and perimeter question mark."
   }
  },
  "a-line": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"40\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">√2 nằm đâu trên [1; 2]?</text><text class=\"en\" x=\"200\" y=\"59\" text-anchor=\"middle\" font-size=\"14\" fill=\"#2563eb\">Where is √2 on [1; 2]?</text></g><line x1=\"28\" y1=\"134\" x2=\"364\" y2=\"134\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><polygon points=\"372,134 364,137.6 364,130.4\" fill=\"#1e293b\"/><line x1=\"64\" y1=\"124\" x2=\"64\" y2=\"144\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><text x=\"64\" y=\"174\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">0</text><line x1=\"200\" y1=\"124\" x2=\"200\" y2=\"144\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><text x=\"200\" y=\"174\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">1</text><line x1=\"268\" y1=\"124\" x2=\"268\" y2=\"144\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><text x=\"268\" y=\"174\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#64748b\">1,5</text><line x1=\"336\" y1=\"124\" x2=\"336\" y2=\"144\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><text x=\"336\" y=\"174\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">2</text></svg>",
   "alt": {
    "vi": "Trục số từ 0 đến 2 có trung điểm 1,5 hỏi vị trí căn 2 trên đoạn 1 đến 2.",
    "en": "Number line from 0 to 2 with midpoint 1.5 asking where sqrt(2) lies on [1; 2]."
   }
  }
 },
 "cards": {
  "myth-sqrt": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"14\" y=\"24\" width=\"180\" height=\"172\" rx=\"12\" fill=\"#ecfdf5\" stroke=\"#059669\" stroke-width=\"2.5\"/><text x=\"104\" y=\"72\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#059669\">√(9 + 16)</text><text x=\"104\" y=\"114\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#059669\">= √25 = 5</text><text x=\"104\" y=\"166\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#059669\">✓</text><rect x=\"206\" y=\"24\" width=\"180\" height=\"172\" rx=\"12\" fill=\"#fff7ed\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><text x=\"296\" y=\"72\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#ea580c\">√9 + √16</text><text x=\"296\" y=\"114\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#ea580c\">= 3 + 4 = 7</text><text x=\"296\" y=\"166\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#dc2626\">✕</text></svg>",
   "alt": {
    "vi": "So sánh √(9 + 16) = 5 đúng bên trái với √9 + √16 = 7 sai bên phải.",
    "en": "Comparison of sqrt(9+16) = 5 with check mark versus sqrt(9) + sqrt(16) = 7 crossed out."
   }
  }
 },
 "games": [
  {
   "step": "apply",
   "replace": null,
   "q": {
    "id": "a-real-steps-order",
    "type": "order",
    "kind": "connect",
    "prompt": {
     "vi": "Một mảnh đất hình vuông có diện tích 50 m². Sắp các bước tìm chu vi mảnh đất rồi làm tròn đến hàng phần mười.",
     "en": "A square plot has area 50 m². Order the steps to find its perimeter rounded to the nearest tenth."
    },
    "explain": {
     "vi": "Tìm cạnh hình vuông bằng căn bậc hai √50 ≈ 7,071 m, nhân 4 được chu vi 28,284 m, rồi làm tròn ở bước cuối thành 28,3 m.",
     "en": "Find the side √50 ≈ 7.071 m, multiply by 4 to get 28.284 m, and round at the end to 28.3 m."
    },
    "items": [
     {
      "text": {
       "vi": "Biểu diễn cạnh là √50",
       "en": "Express side as √50"
      },
      "svg": "<svg viewBox=\"0 0 260 150\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"260\" height=\"150\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"68\" y=\"20\" width=\"124\" height=\"84\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"130\" y=\"68\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">S = 50 m²</text><text x=\"130\" y=\"132\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">a = √50</text></svg>",
      "alt": {
       "vi": "Hình vuông ghi diện tích S = 50 m² và cạnh a = √50.",
       "en": "Square labelled area S = 50 m² and side a = sqrt(50)."
      }
     },
     {
      "text": {
       "vi": "Tìm gần đúng √50 ≈ 7,071",
       "en": "Approximate √50 ≈ 7.071"
      },
      "svg": "<svg viewBox=\"0 0 260 150\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"260\" height=\"150\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"32\" y=\"36\" width=\"196\" height=\"76\" rx=\"10\" fill=\"#e2e8f0\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"130\" y=\"80\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">√50 ≈ 7,071...</text></svg>",
      "alt": {
       "vi": "Màn hình máy tính hiển thị √50 xấp xỉ 7,071.",
       "en": "Calculator screen displaying sqrt(50) approximately 7.071."
      }
     },
     {
      "text": {
       "vi": "Nhân 4 tính chu vi",
       "en": "Multiply by 4 for perimeter"
      },
      "svg": "<svg viewBox=\"0 0 260 150\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"260\" height=\"150\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"10\" y=\"44\" width=\"240\" height=\"60\" rx=\"10\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"130\" y=\"80\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">4 · 7,071 = 28,284</text></svg>",
      "alt": {
       "vi": "Phép nhân 4 nhân 7,071 bằng 28,284.",
       "en": "Multiplication 4 times 7.071 equals 28.284."
      }
     },
     {
      "text": {
       "vi": "Làm tròn thành 28,3 m",
       "en": "Round result to 28.3 m"
      },
      "svg": "<svg viewBox=\"0 0 260 150\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"260\" height=\"150\" rx=\"16\" fill=\"#f8fafc\"/><text x=\"130\" y=\"56\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">28,284</text><line x1=\"130\" y1=\"66\" x2=\"130\" y2=\"86\" stroke=\"#64748b\" stroke-width=\"2.5\"/><polygon points=\"130,92 127.3,86 132.7,86\" fill=\"#64748b\"/><text x=\"130\" y=\"120\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">28,3 m</text></svg>",
      "alt": {
       "vi": "Làm tròn 28,284 thành 28,3 m với chữ số 8 nổi bật.",
       "en": "Rounding 28.284 to 28.3 m highlighting digit 8."
      }
     }
    ],
    "wrongFeedback": {
     "vi": "Từ diện tích hình vuông 50 m², bước đầu là viết cạnh bằng √50 m.",
     "en": "From the square area 50 m², first express the side length as √50 m."
    }
   }
  }
 ],
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "explain",
  "prompt": {
   "vi": "Đường chéo viên gạch vuông cạnh 1 m dài √2 m. Vì sao √2 không viết được thành phân số nguyên a/b, và dạng thập phân của nó thế nào?",
   "en": "Measuring the diagonal of a 1 m square tile gives √2 m. Why can √2 not be written as an integer fraction a/b, and what does its decimal form look like?"
  },
  "points": [
   {
    "vi": "√2 là số vô tỉ nên không thể viết dưới dạng phân số a/b với a, b nguyên.",
    "en": "√2 is irrational, so it cannot be written as a fraction a/b of integers."
   },
   {
    "vi": "Dạng thập phân của √2 là số thập phân vô hạn không tuần hoàn (1,4142135...).",
    "en": "Its decimal form is infinite and non-repeating (1.4142135...)."
   }
  ],
  "model": {
   "vi": "√2 là số vô tỉ nên không viết được dưới dạng phân số a/b với a, b là số nguyên. Khi viết dưới dạng số thập phân, √2 là số thập phân vô hạn không tuần hoàn (1,4142135...), các chữ số kéo dài mãi mà không lặp theo chu kì.",
   "en": "√2 is an irrational number, so it cannot be written as an integer fraction a/b. In decimal form, √2 is infinite and non-repeating (1.4142135...), continuing forever without a repeating cycle."
  },
  "explain": {
   "vi": "Số vô tỉ là số viết được dưới dạng số thập phân vô hạn không tuần hoàn, khác hẳn số hữu tỉ.",
   "en": "An irrational number has an infinite non-repeating decimal, unlike any rational number."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"116\" y=\"32\" width=\"144\" height=\"144\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><line x1=\"116\" y1=\"176\" x2=\"260\" y2=\"32\" stroke=\"#dc2626\" stroke-width=\"3.5\"/><text x=\"188\" y=\"202\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">1 m</text><text x=\"84\" y=\"110\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">1 m</text><text x=\"322\" y=\"108\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">√2 m</text></svg>",
   "alt": {
    "vi": "Viên gạch vuông cạnh 1 m tô đậm đường chéo ghi √2 m.",
    "en": "1 m square tile with a bold diagonal labelled √2 m."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
