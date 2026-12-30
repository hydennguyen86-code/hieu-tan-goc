/* [Opus] m7-proportional - lesson: directly and inversely proportional quantities (Toan 7 KNTT, Bai 22-23).
 * Original content and figures; the textbook is used only for scope, order, terms and notation
 * (SGK writes the constant as "he so ti le a" for both: y = ax and y = a/x).
 * Colour code: BLUE = direct proportion, ORANGE = inverse proportion, GREEN = the constant / result, RED = trap.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', BLUE = '#2563eb', DBLUE = '#1d4ed8', ORANGE = '#ea580c', DORANGE = '#c2410c', GREEN = '#15803d',
    MUTED = '#64748b', RED = '#dc2626', PURPLE = '#7c3aed', YELLOW = '#f59e0b';

  /* ---------- drawing kit ---------- */
  function r1(v) { return Math.round(v * 10) / 10; }
  function pic(inner, h) { h = h || 220; return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>'; }
  function ln(x1, y1, x2, y2, color, w, dash) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + (w || 3) + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
  }
  /** one-language label (numbers, formulas): same text in vi and en */
  function L(x, y, s, color, size, anchor) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 18) + '" font-weight="800" fill="' + (color || INK) + '" stroke="#f8fafc" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + s + '</text>';
  }
  function rect(x, y, w, h, fill, stroke, rx, sw) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + (rx == null ? 6 : rx) + '" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (sw || 2.5) + '"/>';
  }
  /** curved arrow from (x1,y) to (x2,y) bulging by `bulge` (negative = up); label at the top of the curve */
  function arc(x1, x2, y, bulge, color, label) {
    var cx = (x1 + x2) / 2, cy = y + 2 * bulge, a = Math.atan2(y - cy, x2 - cx), H = 12;
    var p = function (d) { return r1(x2 - H * Math.cos(a + d)) + ',' + r1(y - H * Math.sin(a + d)); };
    var s = '<path d="M' + x1 + ',' + y + ' Q' + cx + ',' + cy + ' ' + x2 + ',' + y + '" fill="none" stroke="' + color + '" stroke-width="3"/>' +
      '<path d="M' + p(0.5) + ' L' + x2 + ',' + y + ' L' + p(-0.5) + '" fill="none" stroke="' + color + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
    if (label) s += L(cx, bulge < 0 ? y + bulge - 6 : y + bulge + 20, label, color, 19);
    return s;
  }
  /** value table. rows: [{ vi, en, cells: [..], color?, fill? }]; returns { s, cx: [column centres], top, bottom } */
  function table(x0, y0, lw, cw, rh, rows, o) {
    o = o || {};
    var n = rows[0].cells.length, W = lw + n * cw, s = '', cx = [];
    for (var c = 0; c < n; c++) cx.push(x0 + lw + cw * c + cw / 2);
    rows.forEach(function (r, i) {
      var y = y0 + i * rh;
      s += rect(x0, y, W, rh, r.fill || '#ffffff', 'none', 0);
      s += rect(x0, y, lw, rh, r.head || '#f1f5f9', 'none', 0);
      if (r.en && r.en !== r.vi) s += T(x0 + lw / 2, y + rh / 2 - 2, r.vi, r.en, { size: o.ls || 18, weight: 800, fill: r.color || INK });
      else s += L(x0 + lw / 2, y + rh / 2 + 7, r.vi, r.color || INK, o.ls || 19);
      r.cells.forEach(function (v, c) { s += L(cx[c], y + rh / 2 + 7, v, r.color || INK, o.size || 20); });
    });
    for (var i = 1; i < rows.length; i++) s += ln(x0, y0 + i * rh, x0 + W, y0 + i * rh, MUTED, 2);
    for (var c2 = 0; c2 < n; c2++) s += ln(x0 + lw + cw * c2, y0, x0 + lw + cw * c2, y0 + rows.length * rh, MUTED, 2);
    s += rect(x0, y0, W, rows.length * rh, 'none', INK, 8);
    return { s: s, cx: cx, top: y0, bottom: y0 + rows.length * rh };
  }
  /** a painter: helmet, head, body, legs; feet at (x, y) */
  function worker(x, y, color) {
    return '<path d="M' + (x - 7) + ',' + (y - 33) + ' a7,7 0 0 1 14,0 z" fill="' + YELLOW + '" stroke="#92400e" stroke-width="1.5"/>' +
      '<circle cx="' + x + '" cy="' + (y - 29) + '" r="6" fill="#fde68a" stroke="#92400e" stroke-width="1.5"/>' +
      rect(x - 7, y - 22, 14, 15, color || BLUE, 'none', 4) +
      ln(x - 3, y - 8, x - 4, y, INK, 3) + ln(x + 3, y - 8, x + 4, y, INK, 3);
  }
  /** a calendar page (one day) with top-left corner (x, y) */
  function day(x, y) {
    return rect(x, y, 24, 24, '#ffffff', INK, 4, 2) + rect(x, y, 24, 7, RED, 'none', 2) + ln(x + 6, y + 14, x + 18, y + 14, '#cbd5e1', 2) + ln(x + 6, y + 19, x + 15, y + 19, '#cbd5e1', 2);
  }
  /** a notebook: w x h with a spine */
  function book(x, y, color) {
    return rect(x, y, 16, 21, color || '#93c5fd', DBLUE, 3, 2) + ln(x + 4, y + 2, x + 4, y + 19, DBLUE, 2);
  }
  /** a sack of beans, bottom centre at (x, y) */
  function sack(x, y, scale, color) {
    var k = scale || 1, w = 22 * k, h = 26 * k;
    return '<path d="M' + r1(x - w / 2 + 3 * k) + ',' + r1(y - h) + ' L' + r1(x + w / 2 - 3 * k) + ',' + r1(y - h) + ' L' + r1(x + w / 2) + ',' + r1(y - 4 * k) + ' Q' + r1(x + w / 2) + ',' + y + ' ' + r1(x + w / 2 - 4 * k) + ',' + y +
      ' L' + r1(x - w / 2 + 4 * k) + ',' + y + ' Q' + r1(x - w / 2) + ',' + y + ' ' + r1(x - w / 2) + ',' + r1(y - 4 * k) + ' Z" fill="' + (color || '#fcd34d') + '" stroke="#92400e" stroke-width="2"/>' +
      ln(r1(x - w / 2 + 4 * k), r1(y - h + 5 * k), r1(x + w / 2 - 4 * k), r1(y - h + 5 * k), '#92400e', 2);
  }
  /** rectangle of w x h unit squares (u px each), grid drawn: exactly w*h squares */
  function gridRect(x, y, w, h, u, fill, stroke) {
    var s = rect(x, y, w * u, h * u, fill, 'none', 0);
    for (var i = 1; i < w; i++) s += ln(x + i * u, y, x + i * u, y + h * u, stroke, 1.5);
    for (var j = 1; j < h; j++) s += ln(x, y + j * u, x + w * u, y + j * u, stroke, 1.5);
    return s + rect(x, y, w * u, h * u, 'none', stroke, 0, 3);
  }
  function cross(x, y, color) { return '<path d="M' + x + ',' + y + ' l20,20 M' + (x + 20) + ',' + y + ' l-20,20" stroke="' + (color || RED) + '" stroke-width="5" stroke-linecap="round"/>'; }
  function tick(x, y, color) { return '<path d="M' + x + ',' + y + ' l9,11 l18,-22" fill="none" stroke="' + (color || GREEN) + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'; }

  /* ---------- hook: 4 painters take 6 days; 8 painters take ? days ---------- */
  var figHook = (function () {
    var s = T(200, 26, 'Sơn xong cùng một bức tường', 'Painting the same wall', { size: 19, weight: 800, fill: INK });
    var i;
    for (i = 0; i < 4; i++) s += worker(28 + 20 * i, 104, BLUE);
    for (i = 0; i < 8; i++) s += worker(28 + 20 * i, 196, ORANGE);
    s += KL.svg.arrow(190, 86, 214, 86, MUTED, 4) + KL.svg.arrow(190, 178, 214, 178, MUTED, 4);
    for (i = 0; i < 6; i++) s += day(226 + 28 * i, 64);
    s += T(309, 118, '6 ngày', '6 days', { size: 18, weight: 800, fill: INK });
    s += L(270, 194, '?', PURPLE, 44) + T(320, 186, 'ngày', 'days', { size: 18, weight: 800, fill: PURPLE });
    s += L(58, 130, '4', DBLUE, 20) + L(98, 222, '8', DORANGE, 20);
    return pic(s, 240);
  })();

  /* ---------- chain 1: direct proportion (notebooks at 6 thousand each) ---------- */
  var picBooks = (function () {
    var s = T(16, 40, 'nghìn đồng', 'thousand dong', { size: 18, weight: 800, fill: MUTED, anchor: 'start' });
    s += ln(40, 150, 370, 150, INK, 3);
    [1, 2, 3].forEach(function (n, i) {
      var cx = 90 + 110 * i, h = 36 * n, k;
      s += rect(cx - 28, 150 - h, 56, h, '#bfdbfe', DBLUE, 4);
      for (k = 1; k < n; k++) s += ln(cx - 28, 150 - 36 * k, cx + 28, 150 - 36 * k, DBLUE, 2, '5 4');
      s += L(cx, 150 - h - 10, String(6 * n), DBLUE, 22);
      for (k = 0; k < n; k++) s += book(cx - 10 * n + 20 * k + 2, 160, '#93c5fd');
      s += T(cx, 206, n + ' quyển', n === 1 ? '1 book' : n + ' books', { size: 18, weight: 800, fill: INK });
    });
    return pic(s, 240);
  })();
  function propTable(rows, yArrows, xArrowColor, yArrowColor, h) {
    var t = table(14, 90, 132, 72, 48, rows), s = t.s;   // rows 48 high: room for the English line under each row name
    s += arc(t.cx[0], t.cx[1], t.top - 2, -14, xArrowColor, '×2') + arc(t.cx[0], t.cx[2], t.top - 2, -62, xArrowColor, '×3');
    if (yArrows === 'same') s += arc(t.cx[0], t.cx[1], t.bottom + 2, 14, yArrowColor, '×2') + arc(t.cx[0], t.cx[2], t.bottom + 2, 62, yArrowColor, '×3');
    else s += arc(t.cx[1], t.cx[0], t.bottom + 2, 14, yArrowColor, '×2') + arc(t.cx[2], t.cx[0], t.bottom + 2, 62, yArrowColor, '×3');
    return pic(s, h || 280);
  }
  var picDirTable = propTable([
    { vi: 'x (quyển)', en: 'x (books)', cells: ['1', '2', '3'] },
    { vi: 'y (nghìn đ)', en: 'y (thousand)', cells: ['6', '12', '18'], color: DBLUE }
  ], 'same', PURPLE, BLUE);
  var picDirRatio = (function () {
    var t = table(14, 18, 132, 80, 44, [
      { vi: 'x (quyển)', en: 'x (books)', cells: ['1', '2', '3'] },
      { vi: 'y (nghìn đ)', en: 'y (thousand)', cells: ['6', '12', '18'], color: DBLUE },
      { vi: 'y/x', cells: ['6', '6', '6'], color: GREEN, fill: '#dcfce7', head: '#bbf7d0' }
    ]);
    return pic(t.s + L(200, 186, '6/1 = 12/2 = 18/3 = 6', GREEN, 22) + L(200, 214, 'y = 6x', DBLUE, 22), 230);
  })();
  var picDirDef = pic(
    L(150, 64, 'y = a · x', DBLUE, 40) + T(320, 56, 'a ≠ 0', 'a ≠ 0', { size: 20, weight: 800, fill: MUTED }) +
    T(150, 98, 'hệ số tỉ lệ a', 'constant of proportionality a', { size: 18, weight: 800, fill: GREEN }) +
    KL.svg.arrow(150, 126, 150, 146, MUTED, 4) +
    L(150, 178, 'x = (1/a) · y', DBLUE, 30) + T(320, 172, 'hệ số 1/a', 'constant 1/a', { size: 18, weight: 800, fill: GREEN }) +
    L(200, 222, 'y = 6x  ⇔  x = (1/6) · y', INK, 20), 240);

  /* ---------- chain 2: inverse proportion (rectangles of 12 unit squares, drawn to scale) ---------- */
  var picRects = (function () {
    var u = 20, s = '';
    s += gridRect(24, 20, 12, 1, u, '#fed7aa', DORANGE) + L(330, 37, '1 × 12', DORANGE, 21);
    s += gridRect(24, 58, 6, 2, u, '#fed7aa', DORANGE) + L(330, 85, '2 × 6', DORANGE, 21);
    s += gridRect(24, 116, 4, 3, u, '#fed7aa', DORANGE) + L(330, 153, '3 × 4', DORANGE, 21);
    s += T(200, 208, 'cả ba hình đều có 12 ô vuông', 'each shape has 12 unit squares', { size: 18, weight: 800, fill: INK });
    return pic(s, 240);
  })();
  var picInvTable = propTable([
    { vi: 'x (rộng)', en: 'x (width)', cells: ['1', '2', '3'] },
    { vi: 'y (dài)', en: 'y (length)', cells: ['12', '6', '4'], color: DORANGE }
  ], 'opposite', PURPLE, ORANGE);
  var picInvProd = (function () {
    var t = table(14, 18, 132, 80, 44, [
      { vi: 'x (rộng)', en: 'x (width)', cells: ['1', '2', '3'] },
      { vi: 'y (dài)', en: 'y (length)', cells: ['12', '6', '4'], color: DORANGE },
      { vi: 'x · y', cells: ['12', '12', '12'], color: GREEN, fill: '#dcfce7', head: '#bbf7d0' }
    ]);
    return pic(t.s + L(200, 186, '2 · 6 = 3 · 4 = 1 · 12 = 12', GREEN, 22) + L(200, 214, 'xy = 12', DORANGE, 22), 230);
  })();
  var picInvDef = pic(
    L(150, 64, 'y = a/x', DORANGE, 40) + T(320, 56, 'a ≠ 0', 'a ≠ 0', { size: 20, weight: 800, fill: MUTED }) +
    T(150, 98, 'hay x · y = a', 'or x · y = a', { size: 20, weight: 800, fill: GREEN }) +
    KL.svg.arrow(150, 126, 150, 146, MUTED, 4) +
    L(150, 178, 'x = a/y', DORANGE, 30) + T(320, 172, 'vẫn hệ số a', 'still constant a', { size: 18, weight: 800, fill: GREEN }) +
    L(200, 222, 'y = 12/x  ⇔  xy = 12', INK, 20), 240);

  /* ---------- check figure: both change, but in neither way ---------- */
  var figNeither = (function () {
    var t = table(14, 40, 60, 62, 46, [
      { vi: 'x', cells: ['1', '2', '3', '4'] },
      { vi: 'y', cells: ['10', '9', '8', '7'], color: PURPLE }
    ]);
    var s = t.s + KL.svg.arrow(330, 63, 382, 63, GREEN, 4) + KL.svg.arrow(330, 109, 382, 109, RED, 4);
    s += T(356, 30, 'tăng', 'goes up', { size: 18, weight: 800, fill: GREEN }) + T(356, 150, 'giảm', 'goes down', { size: 18, weight: 800, fill: RED });
    return pic(s, 190);
  })();

  /* ---------- chain 3: solving problems ---------- */
  function frac(cx, cy, num, den, color, size) {
    var z = size || 24;
    return L(cx, cy - 11, num, color || INK, z) + ln(cx - 20, cy, cx + 20, cy, color || INK, 3) + L(cx, cy + z + 2, den, color || INK, z);
  }
  var picSolveDir = (function () {
    var t = table(14, 22, 44, 52, 42, [
      { vi: 'x', cells: ['5', '8'] },
      { vi: 'y', cells: ['30', '?'], color: DBLUE }
    ]);
    var s = t.s;
    s += frac(240, 64, '30', '5', DBLUE) + L(285, 72, '=', INK, 26) + frac(330, 64, 'y', '8', DBLUE);
    s += ln(258, 47, 272, 56, PURPLE, 3) + ln(298, 73, 312, 82, PURPLE, 3) + ln(258, 82, 272, 73, PURPLE, 3) + ln(298, 56, 312, 47, PURPLE, 3);
    s += T(285, 128, 'tỉ lệ thức: nhân chéo', 'a proportion: cross-multiply', { size: 18, weight: 800, fill: PURPLE });
    s += L(200, 182, '5 · y = 30 · 8', INK, 24) + L(200, 216, 'y = 240 : 5 = 48', GREEN, 24);
    return pic(s, 232);
  })();
  var picSolveInv = (function () {
    var t = table(14, 22, 76, 46, 48, [
      { vi: 'người', en: 'people', cells: ['4', '8'] },
      { vi: 'ngày', en: 'days', cells: ['6', '?'], color: DORANGE }
    ], { ls: 18 });
    var s = t.s;
    s += L(290, 58, '8 · y = 4 · 6', DORANGE, 24);
    s += T(290, 96, 'tích không đổi', 'the product stays the same', { size: 18, weight: 800, fill: PURPLE });
    s += L(200, 172, '8 · y = 24', INK, 24) + L(200, 210, 'y = 24 : 8 = 3', GREEN, 24);
    return pic(s, 232);
  })();
  var picShare = (function () {
    var s = L(200, 36, 'x/4 = y/6 = 60/10 = 6', INK, 22), x0 = 50, w = 30, k;
    for (k = 0; k < 10; k++) {
      s += rect(x0 + k * w, 62, w, 40, k < 4 ? '#bfdbfe' : '#fed7aa', 'none', 0) + L(x0 + k * w + w / 2, 89, '6', k < 4 ? DBLUE : DORANGE, 18);
    }
    for (k = 1; k < 10; k++) s += ln(x0 + k * w, 62, x0 + k * w, 102, k === 4 ? INK : MUTED, k === 4 ? 4 : 1.5);
    s += rect(x0, 62, 10 * w, 40, 'none', INK, 4, 3);
    s += L(x0 + 2 * w, 136, 'x = 4 · 6 = 24', DBLUE, 19) + L(x0 + 7 * w, 136, 'y = 6 · 6 = 36', DORANGE, 19);
    s += T(200, 186, 'Chia 60 quyển vở theo tỉ lệ 4 : 6', 'Share 60 notebooks in the ratio 4 : 6', { size: 18, weight: 800, fill: INK });
    return pic(s, 222);
  })();
  var picRatios = (function () {
    var s = ln(200, 14, 200, 226, '#cbd5e1', 2);
    var a = table(36, 58, 36, 50, 38, [{ vi: 'x', cells: ['2', '3'] }, { vi: 'y', cells: ['6', '9'], color: DBLUE }], { size: 19 });
    var b = table(236, 58, 36, 50, 38, [{ vi: 'x', cells: ['2', '3'] }, { vi: 'y', cells: ['6', '4'], color: DORANGE }], { size: 19 });
    s += T(100, 26, 'thuận', 'direct', { size: 18, weight: 800, fill: DBLUE }) + T(300, 26, 'nghịch', 'inverse', { size: 18, weight: 800, fill: DORANGE });
    s += a.s + b.s;
    s += L(100, 172, 'x₁/x₂ = y₁/y₂', DBLUE, 20) + L(100, 210, '2/3 = 6/9', GREEN, 22);
    s += L(300, 172, 'x₁/x₂ = y₂/y₁', DORANGE, 20) + L(300, 210, '2/3 = 4/6', GREEN, 22);
    return pic(s, 232);
  })();

  /* ---------- key-point extras ---------- */
  var picBothArrows = (function () {
    var s = ln(200, 14, 200, 232, '#cbd5e1', 2);
    function mini(x0, cells, kind, color) {
      var t = table(x0, 70, 28, 58, 40, [{ vi: 'x', cells: ['1', '2'] }, { vi: 'y', cells: cells, color: color }], { size: 20 });
      var o = t.s + arc(t.cx[0], t.cx[1], t.top - 2, -16, PURPLE, '×2');
      o += kind === 'same' ? arc(t.cx[0], t.cx[1], t.bottom + 2, 16, color, '×2') : arc(t.cx[1], t.cx[0], t.bottom + 2, 16, color, '×2');
      return o;
    }
    s += mini(42, ['3', '6'], 'same', BLUE) + mini(242, ['6', '3'], 'opposite', ORANGE);
    s += T(100, 212, 'thuận: cùng chiều', 'direct: same way', { size: 18, weight: 800, fill: DBLUE });
    s += T(300, 212, 'nghịch: ngược chiều', 'inverse: opposite way', { size: 18, weight: 800, fill: DORANGE });
    return pic(s, 244);
  })();
  var picTrap = (function () {
    var s = ln(200, 14, 200, 226, '#cbd5e1', 2);
    s += L(100, 48, 'y = x + 2', INK, 24) + L(100, 98, '3/1 ≠ 4/2', RED, 22);
    s += T(100, 140, 'cùng tăng', 'both go up', { size: 18, weight: 800, fill: INK });
    s += T(100, 186, 'không tỉ lệ thuận', 'not direct', { size: 18, weight: 800, fill: RED });
    s += L(300, 48, 'y = 11 − x', INK, 24) + L(300, 98, '1 · 10 ≠ 2 · 9', RED, 22);
    s += T(300, 140, 'một tăng, một giảm', 'one up, one down', { size: 18, weight: 800, fill: INK });
    s += T(300, 186, 'không tỉ lệ nghịch', 'not inverse', { size: 18, weight: 800, fill: RED });
    return pic(s, 220);
  })();
  var picSolveBoth = pic(
    T(100, 34, 'thuận', 'direct', { size: 18, weight: 800, fill: DBLUE }) + T(300, 34, 'nghịch', 'inverse', { size: 18, weight: 800, fill: DORANGE }) +
    ln(200, 14, 200, 150, '#cbd5e1', 2) +
    frac(62, 98, 'y₁', 'x₁', DBLUE) + L(100, 106, '=', INK, 24) + frac(138, 98, 'y₂', 'x₂', DBLUE) +
    L(300, 106, 'x₁y₁ = x₂y₂', DORANGE, 22) +
    T(200, 186, 'biết 3 số, tìm số thứ tư', 'know 3 numbers, find the 4th', { size: 18, weight: 800, fill: GREEN }), 220);

  /* ---------- summary map ---------- */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 760 500" xmlns="http://www.w3.org/2000/svg"><rect width="760" height="500" fill="#f8fafc"/>';
    s += ln(380, 100, 192, 140, MUTED, 3) + ln(380, 100, 568, 140, MUTED, 3) + ln(380, 100, 380, 372, MUTED, 3, '7 6');
    s += rect(230, 16, 300, 84, '#ede9fe', PURPLE, 18, 3.5) + T(380, 54, 'Hai đại lượng x, y', 'Two quantities x, y', { size: 24, weight: 800, fill: '#4c1d95' });
    // direct
    s += rect(16, 140, 352, 212, '#eff6ff', BLUE, 18, 3) + T(192, 176, 'TỈ LỆ THUẬN', 'DIRECT PROPORTION', { size: 24, weight: 800, fill: DBLUE });
    s += ln(36, 332, 196, 332, INK, 2.5);
    [1, 2, 3].forEach(function (n, i) { s += rect(50 + 50 * i, 332 - 40 * n, 36, 40 * n, '#bfdbfe', DBLUE, 3, 2); });
    s += L(286, 262, 'y = ax', DBLUE, 32) + L(286, 314, 'y/x = a', GREEN, 28);
    // inverse
    s += rect(392, 140, 352, 212, '#fff7ed', ORANGE, 18, 3) + T(568, 176, 'TỈ LỆ NGHỊCH', 'INVERSE PROPORTION', { size: 24, weight: 800, fill: DORANGE });
    s += gridRect(412, 228, 12, 1, 12, '#fed7aa', DORANGE) + gridRect(412, 252, 6, 2, 12, '#fed7aa', DORANGE) + gridRect(412, 288, 4, 3, 12, '#fed7aa', DORANGE);
    s += L(662, 262, 'y = a/x', DORANGE, 32) + L(662, 314, 'xy = a', GREEN, 28);
    // trap + check
    s += rect(100, 372, 560, 116, '#fef2f2', RED, 16, 3);
    s += T(380, 406, 'Kiểm: y/x hay x · y có không đổi?', 'Check: is y/x or x · y constant?', { size: 22, weight: 800, fill: INK });
    s += L(250, 470, 'y = x + 2', RED, 24) + cross(324, 452, RED) + L(500, 470, 'y = 11 − x', RED, 24) + cross(584, 452, RED);
    return s + '</svg>';
  })();

  /* ---------- apply figure: 24 kg of beans in 2 kg bags ---------- */
  var figBeans = (function () {
    var s = T(200, 26, '24 kg đậu đóng vào các túi bằng nhau', '24 kg of beans in equal bags', { size: 18, weight: 800, fill: INK });
    for (var i = 0; i < 12; i++) s += sack(40 + 34 * (i % 4), 80 + 40 * Math.floor(i / 4), 1, '#fcd34d');
    s += T(91, 198, '12 túi × 2 kg', '12 bags × 2 kg', { size: 18, weight: 800, fill: INK });
    s += KL.svg.arrow(186, 108, 222, 108, MUTED, 4);
    s += sack(268, 150, 1.5, '#fdba74') + L(330, 140, '× ?', PURPLE, 30);
    s += T(290, 198, '? túi × 3 kg', '? bags × 3 kg', { size: 18, weight: 800, fill: PURPLE });
    return pic(s, 230);
  })();


  /* ---------- apply figure (open-source batch 2): two apple stalls, which price list is proportional? ---------- */
  var picApples = (function () {
    var s = '';
    function stall(x0, vi, en, rows) {
      var o = rect(x0, 12, 182, 178, '#ffffff', INK, 12, 2.5);
      o += T(x0 + 91, 42, vi, en, { size: 20, weight: 800, fill: PURPLE });
      o += ln(x0 + 14, 68, x0 + 168, 68, '#cbd5e1', 2);
      rows.forEach(function (r, i) { o += L(x0 + 91, 102 + 34 * i, r[0] + ' kg → ' + r[1] + 'k', INK, 20); });
      return o;
    }
    s += stall(12, 'Quầy A', 'Stall A', [[2, 70], [4, 140], [6, 210]]);
    s += stall(206, 'Quầy B', 'Stall B', [[2, 70], [4, 130], [6, 190]]);
    s += T(200, 216, 'Minh hoạ: k = nghìn đồng', 'Illustration: k = thousand dong', { size: 18, weight: 800, fill: MUTED });
    return pic(s, 250);
  })();

  KL.registerLesson({
    id: 'm7-proportional',
    version: 6,
    minutes: 34,
    summary: { vi: 'Vì sao 4 thợ sơn xong tường trong 6 ngày mà 8 thợ lại chỉ mất 3 ngày, chứ không phải 12 ngày.', en: 'Why 4 painters finish a wall in 6 days but 8 painters need only 3 days, not 12.' },

    terms: [
      { vi: 'đại lượng tỉ lệ thuận', en: 'directly proportional quantities', note: { vi: 'y = ax với a là hằng số khác 0', en: 'y = ax with a a nonzero constant' } },
      { vi: 'đại lượng tỉ lệ nghịch', en: 'inversely proportional quantities', note: { vi: 'y = a/x, tức là xy = a, với a là hằng số khác 0', en: 'y = a/x, that is xy = a, with a a nonzero constant' } },
      { vi: 'hệ số tỉ lệ', en: 'constant of proportionality' },
      { vi: 'giá trị tương ứng', en: 'corresponding values', note: { vi: 'hai giá trị x và y đi cùng nhau trong một cột của bảng', en: 'an x and a y that belong together in one column of the table' } },
      { vi: 'tỉ số', en: 'ratio' },
      { vi: 'tích', en: 'product' },
      { vi: 'số nghịch đảo', en: 'reciprocal' },
      { vi: 'tỉ lệ thức', en: 'proportion (equality of two ratios)' },
      { vi: 'dãy tỉ số bằng nhau', en: 'chain of equal ratios' },
      { vi: 'năng suất', en: 'work rate (productivity)' }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Giải bài toán thực tế với tỉ lệ nghịch', en: 'Solving real problems with inverse proportion' },
        url: 'https://www.youtube.com/watch?v=qAKsNisXk4Y' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Tỉ lệ thuận y = ax và hệ số tỉ lệ', en: 'Direct proportion y = ax and the constant' },
        url: 'https://www.youtube.com/watch?v=SVik5exJ-Qk' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Tỉ lệ nghịch y = a/x qua ví dụ thật', en: 'Inverse proportion y = a/x with real examples' },
        url: 'https://www.youtube.com/watch?v=rqEPA9mTrXM' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Tỉ lệ thuận và tỉ lệ nghịch (tiếng Anh)', en: 'Direct and inverse proportion' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('direct and inverse proportion Khan Academy') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: { vi: 'Bốn bác thợ sơn xong một bức tường trong 6 ngày. Chủ nhà muốn xong sớm nên gọi thêm người, tổng cộng 8 bác thợ. Ai cũng sơn nhanh như nhau.', en: 'Four painters finish a wall in 6 days. The owner wants it done sooner and hires more, 8 painters in all. Everyone paints equally fast.' },
        figure: { svg: figHook, alt: { vi: 'Hàng trên: 4 bác thợ, mũi tên tới 6 tờ lịch, ghi 6 ngày. Hàng dưới: 8 bác thợ, mũi tên tới dấu hỏi: bao nhiêu ngày?', en: 'Top row: 4 painters, an arrow to 6 calendar pages, labelled 6 days. Bottom row: 8 painters, an arrow to a question mark: how many days?' } },
        prompt: { vi: '8 bác thợ sơn xong bức tường đó trong bao nhiêu ngày?', en: 'How many days do 8 painters need for the same wall?' },
        options: [
          { text: { vi: '12 ngày, vì số người gấp đôi.', en: '12 days, because there are twice as many people.' } },
          { text: { vi: '3 ngày, vì mỗi người làm ít đi một nửa.', en: '3 days, because each person does half as much.' } },
          { text: { vi: '6 ngày, vì bức tường vẫn như cũ.', en: '6 days, because the wall is the same.' } }
        ],
        answer: 1,
        reveal: { vi: 'Đúng là 3 ngày. Bức tường cần 4 × 6 = 24 "ngày công". Có 8 người thì 8 × 3 = 24, nên chỉ mất 3 ngày. Số người gấp 2 thì số ngày giảm 2 lần, đó là hai **đại lượng tỉ lệ nghịch**. Còn số vở mua và số tiền trả thì cùng gấp 2, đó là **tỉ lệ thuận**. Hôm nay con học cách nhận ra hai kiểu này.', en: 'It is 3 days. The wall needs 4 × 6 = 24 "person-days". With 8 people, 8 × 3 = 24, so 3 days. Twice the people means half the days: the two quantities are **inversely proportional**. Notebooks bought and money paid double together: that is **direct proportion**. Today you learn to tell the two apart.' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Con chọn kiểu **Thuận** hoặc **Nghịch**, chọn hệ số a, rồi bấm các giá trị x để đưa vào bảng. Kiểu thuận vẽ cột cao bằng y. Kiểu nghịch vẽ hình chữ nhật rộng x, dài y. Dòng cuối của bảng là y/x hoặc x · y. Cuối cùng vào chế độ **Đoán** và tự nhận ra kiểu của từng bảng.', en: 'Choose **Direct** or **Inverse**, pick the constant a, then tap x values to put them in the table. Direct draws a bar as tall as y. Inverse draws a rectangle x wide and y long. The last row of the table shows y/x or x · y. Finally open **Guess** and identify the type of each table yourself.' },
        widget: 'm7-proportional/table-lab',
        tasks: [
          { id: 'direct', auto: true, text: { vi: 'Ở kiểu Thuận, đưa ít nhất 3 giá trị x vào bảng. Dòng y/x thay đổi thế nào?', en: 'In Direct, put at least 3 x values in the table. What happens to the y/x row?' } },
          { id: 'inverse', auto: true, text: { vi: 'Ở kiểu Nghịch, đưa ít nhất 3 giá trị x vào bảng. Đếm ô vuông trong mỗi hình chữ nhật.', en: 'In Inverse, put at least 3 x values in the table. Count the unit squares in each rectangle.' } },
          { id: 'double', auto: true, text: { vi: 'Ở kiểu Nghịch, chọn một số x và cả số gấp đôi nó (ví dụ 2 và 4). y thay đổi ra sao?', en: 'In Inverse, choose some x and also its double (for example 2 and 4). How does y change?' } },
          { id: 'guess', auto: true, text: { vi: 'Ở chế độ Đoán, đoán đúng 3 bảng.', en: 'In Guess mode, get 3 tables right.' } }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: { vi: 'Nhiều cặp đại lượng thay đổi cùng nhau: số vở và số tiền, số thợ và số ngày, vận tốc và thời gian. Có hai kiểu thay đổi đặc biệt đều đặn. Ta xem từng kiểu bằng bảng giá trị.', en: 'Many pairs of quantities change together: notebooks and money, painters and days, speed and time. Two ways of changing are especially regular. Let us look at each one with a table of values.' } },
          { type: 'chain', title: { vi: 'Tỉ lệ thuận: gấp bao nhiêu lần thì gấp bấy nhiêu lần', en: 'Direct proportion: multiply one, multiply the other' }, items: [
            { svg: picBooks, alt: { vi: 'Ba cột cao 6, 12, 18 nghìn đồng; dưới mỗi cột là 1, 2, 3 quyển vở. Mỗi quyển thêm một khúc cột bằng nhau.', en: 'Three bars 6, 12 and 18 thousand dong tall; under them 1, 2 and 3 notebooks. Each book adds an equal piece of bar.' },
              text: { vi: 'Mỗi quyển vở giá 6 nghìn đồng. Thêm một quyển thì cột tiền cao thêm đúng một khúc 6 nghìn.', en: 'Each notebook costs 6 thousand dong. One more book adds exactly one more 6-thousand piece to the bar.' } },
            { svg: picDirTable, alt: { vi: 'Bảng: x = 1, 2, 3 quyển; y = 6, 12, 18 nghìn. Mũi tên ×2, ×3 ở dòng x và ở dòng y đều chỉ sang phải.', en: 'Table: x = 1, 2, 3 books; y = 6, 12, 18 thousand. The ×2 and ×3 arrows on the x row and on the y row both point right.' },
              text: { vi: 'Số vở gấp 2, gấp 3 thì số tiền cũng gấp 2, gấp 3. Hai dòng mũi tên cùng chiều.', en: 'Twice or three times the books means twice or three times the money. Both rows of arrows point the same way.' } },
            { svg: picDirRatio, alt: { vi: 'Dòng thứ ba của bảng là y/x: 6, 6, 6. Dưới bảng: 6/1 = 12/2 = 18/3 = 6, và y = 6x.', en: 'The third row is y/x: 6, 6, 6. Below: 6/1 = 12/2 = 18/3 = 6, and y = 6x.' },
              text: { vi: 'Lấy y chia x ở mỗi cột, lần nào cũng được 6, chính là giá một quyển. Vậy y = 6x.', en: 'Divide y by x in each column and you always get 6, the price of one book. So y = 6x.' } },
            { svg: picDirDef, alt: { vi: 'y = a · x với a ≠ 0, hệ số tỉ lệ a. Mũi tên xuống: x = (1/a) · y, hệ số 1/a. Ví dụ y = 6x thì x = (1/6) · y.', en: 'y = a · x with a ≠ 0, constant a. Arrow down: x = (1/a) · y, constant 1/a. Example: y = 6x gives x = (1/6) · y.' },
              text: { vi: 'Khi **y = ax** (a ≠ 0), y **tỉ lệ thuận** với x theo hệ số tỉ lệ a. Ngược lại, x = (1/a)y.', en: 'When **y = ax** (a ≠ 0), y is **directly proportional** to x with constant a. The other way round, x = (1/a)y.' } }
          ] },
          { type: 'check', question: { id: 'c-coef', type: 'mcq',
            prompt: { vi: 'y tỉ lệ thuận với x. Khi x = 4 thì y = 10. Hệ số tỉ lệ a trong y = ax là bao nhiêu?', en: 'y is directly proportional to x. When x = 4, y = 10. What is the constant a in y = ax?' },
            options: [
              { text: { vi: 'a = 2,5', en: 'a = 2.5' }, correct: true, feedback: { vi: 'Từ y = ax suy ra a = y/x = 10/4 = 2,5. Thử lại: 2,5 · 4 = 10.', en: 'From y = ax, a = y/x = 10/4 = 2.5. Check: 2.5 · 4 = 10.' } },
              { text: { vi: 'a = 0,4', en: 'a = 0.4' }, feedback: { vi: 'Con đang lấy x chia y là 4/10 = 0,4. Đó là hệ số khi đổi vai, tức x = 0,4y. Trong y = ax thì a = y/x.', en: 'You divided x by y: 4/10 = 0.4. That is the constant with the roles swapped, x = 0.4y. In y = ax, a = y/x.' } },
              { text: { vi: 'a = 40', en: 'a = 40' }, feedback: { vi: 'Con nhân 4 · 10. Nhưng a phải thoả 10 = a · 4, nên a = 10 : 4, không phải 10 · 4.', en: 'You multiplied 4 · 10. But a must satisfy 10 = a · 4, so a = 10 : 4, not 10 · 4.' } }
            ],
            explain: { vi: 'Hệ số tỉ lệ thuận của y theo x là a = y/x. Nếu đổi vai thì hệ số của x theo y là nghịch đảo 1/a.', en: 'The constant of y with respect to x is a = y/x. With the roles swapped, the constant of x with respect to y is the reciprocal 1/a.' } } },
          { type: 'chain', title: { vi: 'Tỉ lệ nghịch: gấp bao nhiêu lần thì giảm bấy nhiêu lần', en: 'Inverse proportion: multiply one, divide the other' }, items: [
            { svg: picRects, alt: { vi: 'Ba hình chữ nhật vẽ đúng tỉ lệ: 1 × 12, 2 × 6, 3 × 4. Mỗi hình có đúng 12 ô vuông.', en: 'Three rectangles drawn to scale: 1 × 12, 2 × 6, 3 × 4. Each has exactly 12 unit squares.' },
              text: { vi: 'Ba hình chữ nhật cùng có 12 ô vuông. Chiều rộng là 1, 2, 3 thì chiều dài là 12, 6, 4.', en: 'Three rectangles all have 12 unit squares. Widths 1, 2, 3 go with lengths 12, 6, 4.' } },
            { svg: picInvTable, alt: { vi: 'Bảng: x = 1, 2, 3; y = 12, 6, 4. Mũi tên ×2, ×3 ở dòng x chỉ sang phải; ở dòng y chỉ sang trái.', en: 'Table: x = 1, 2, 3; y = 12, 6, 4. The ×2, ×3 arrows on the x row point right; on the y row they point left.' },
              text: { vi: 'Chiều rộng gấp 2, gấp 3 thì chiều dài giảm 2 lần, 3 lần. Mũi tên dòng dưới ngược chiều.', en: 'Twice or three times the width means half or a third of the length. The lower arrows point the other way.' } },
            { svg: picInvProd, alt: { vi: 'Dòng thứ ba là x · y: 12, 12, 12. Dưới bảng: 2 · 6 = 3 · 4 = 1 · 12 = 12, và xy = 12.', en: 'The third row is x · y: 12, 12, 12. Below: 2 · 6 = 3 · 4 = 1 · 12 = 12, and xy = 12.' },
              text: { vi: 'Nhân x với y ở mỗi cột, lần nào cũng được 12, chính là số ô vuông. Vậy xy = 12.', en: 'Multiply x by y in each column and you always get 12, the number of squares. So xy = 12.' } },
            { svg: picInvDef, alt: { vi: 'y = a/x với a ≠ 0, hay x · y = a. Mũi tên xuống: x = a/y, vẫn hệ số a. Ví dụ y = 12/x thì xy = 12.', en: 'y = a/x with a ≠ 0, or x · y = a. Arrow down: x = a/y, still constant a. Example: y = 12/x means xy = 12.' },
              text: { vi: 'Khi **y = a/x** (a ≠ 0), y **tỉ lệ nghịch** với x theo hệ số a. Đổi vai, hệ số vẫn là a.', en: 'When **y = a/x** (a ≠ 0), y is **inversely proportional** to x with constant a. Swap the roles and the constant is still a.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"Hai đại lượng cùng tăng là tỉ lệ thuận."** Sai. Tuổi và chiều cao cùng tăng, nhưng 14 tuổi không cao gấp đôi lúc 7 tuổi. Con phải kiểm tra xem y/x có luôn bằng nhau không.', en: '**"Two quantities that grow together are directly proportional."** Wrong. Age and height both grow, but at 14 you are not twice as tall as at 7. Check whether y/x always stays the same.' } },
          { type: 'check', question: { id: 'c-neither', type: 'mcq',
            figure: { svg: figNeither, alt: { vi: 'Bảng: x = 1, 2, 3, 4; y = 10, 9, 8, 7. Mũi tên xanh: x tăng. Mũi tên đỏ: y giảm.', en: 'Table: x = 1, 2, 3, 4; y = 10, 9, 8, 7. Green arrow: x goes up. Red arrow: y goes down.' } },
            prompt: { vi: 'Nhìn bảng, x và y có tỉ lệ với nhau không? Nếu có thì theo kiểu nào?', en: 'From the table, are x and y proportional at all? If so, which kind?' },
            options: [
              { text: { vi: 'Không phải cả hai', en: 'Neither' }, correct: true, feedback: { vi: 'y/x là 10; 4,5; … không bằng nhau, nên không thuận. Tích x · y là 10, 18, 24, 28 cũng khác nhau, nên không nghịch. Ở đây x + y = 11.', en: 'y/x is 10, 4.5, … not equal, so not direct. The products x · y are 10, 18, 24, 28, also different, so not inverse. Here x + y = 11.' } },
              { text: { vi: 'Tỉ lệ nghịch', en: 'Inversely proportional' }, feedback: { vi: 'Con chỉ nhìn "x tăng, y giảm". Tỉ lệ nghịch đòi hỏi tích x · y không đổi, mà ở đây 1 · 10 = 10 còn 2 · 9 = 18.', en: 'You only saw "x up, y down". Inverse proportion needs x · y to stay the same, but 1 · 10 = 10 while 2 · 9 = 18.' } },
              { text: { vi: 'Tỉ lệ thuận', en: 'Directly proportional' }, feedback: { vi: 'Tỉ lệ thuận thì x gấp 2 thì y cũng gấp 2. Ở đây x từ 1 lên 2 mà y lại giảm từ 10 xuống 9.', en: 'In direct proportion, doubling x doubles y. Here x goes from 1 to 2 but y drops from 10 to 9.' } }
            ],
            explain: { vi: 'Muốn biết kiểu nào, con tính từng cột: y/x không đổi là tỉ lệ thuận, x · y không đổi là tỉ lệ nghịch. Cả hai đều đổi thì không phải cả hai.', en: 'To decide, compute each column: constant y/x means direct, constant x · y means inverse. If neither stays the same, it is neither.' } } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Một đại lượng tăng, đại lượng kia giảm là tỉ lệ nghịch."** Sai. Với cuốn sách 11 trang, đọc x trang thì còn y = 11 − x trang. Nhưng 1 · 10 = 10 còn 2 · 9 = 18, tích không giữ nguyên.', en: '**"One goes up while the other goes down, so it is inverse proportion."** Wrong. An 11-page book: read x pages and y = 11 - x are left. But 1 · 10 = 10 and 2 · 9 = 18: the product does not stay the same.' } },
          { type: 'chain', title: { vi: 'Giải toán: biết ba số, tìm số thứ tư', en: 'Solving problems: know three numbers, find the fourth' }, items: [
            { svg: picSolveDir, alt: { vi: 'Bảng x = 5, 8; y = 30, ?. Tỉ lệ thức 30/5 = y/8 với hai đường nhân chéo. Ra 5 · y = 30 · 8, y = 48.', en: 'Table x = 5, 8; y = 30, ?. The proportion 30/5 = y/8 with two cross-multiplying lines. So 5 · y = 30 · 8, y = 48.' },
              text: { vi: 'Thuận: 5 quyển giá 30 nghìn, 8 quyển giá y nghìn. y/x không đổi nên 30/5 = y/8, nhân chéo ra y = 48.', en: 'Direct: 5 books cost 30 thousand, 8 books cost y. Since y/x is constant, 30/5 = y/8; cross-multiply to get y = 48.' } },
            { svg: picSolveInv, alt: { vi: 'Bảng số người 4, 8; số ngày 6, ?. 8 · y = 4 · 6 nên 8 · y = 24, y = 3.', en: 'Table people 4, 8; days 6, ?. 8 · y = 4 · 6, so 8 · y = 24 and y = 3.' },
              text: { vi: 'Nghịch: 4 người làm 6 ngày thì 8 người làm y ngày. Tích không đổi nên 8 · y = 24, y = 3.', en: 'Inverse: 4 people take 6 days, so 8 people take y days. The product is constant, so 8 · y = 24 and y = 3.' } },
            { svg: picShare, alt: { vi: 'Thanh 10 phần bằng nhau, mỗi phần 6: 4 phần xanh là x = 24, 6 phần cam là y = 36. Trên cùng: x/4 = y/6 = 60/10 = 6.', en: 'A bar of 10 equal parts of 6 each: 4 blue parts give x = 24, 6 orange parts give y = 36. Top: x/4 = y/6 = 60/10 = 6.' },
              text: { vi: 'Chia 60 quyển tỉ lệ thuận với 4 và 6 thì x/4 = y/6 = 60/10 = 6, nhờ dãy tỉ số bằng nhau.', en: 'Sharing 60 books in direct proportion to 4 and 6 gives x/4 = y/6 = 60/10 = 6, by the chain of equal ratios.' } },
            { svg: picRatios, alt: { vi: 'Bên trái, thuận: x = 2, 3; y = 6, 9; x₁/x₂ = y₁/y₂, 2/3 = 6/9. Bên phải, nghịch: x = 2, 3; y = 6, 4; x₁/x₂ = y₂/y₁, 2/3 = 4/6.', en: 'Left, direct: x = 2, 3; y = 6, 9; x₁/x₂ = y₁/y₂, 2/3 = 6/9. Right, inverse: x = 2, 3; y = 6, 4; x₁/x₂ = y₂/y₁, 2/3 = 4/6.' },
              text: { vi: 'Thuận: tỉ số hai giá trị của x bằng tỉ số hai giá trị tương ứng của y. Nghịch: bằng tỉ số **nghịch đảo**.', en: 'Direct: the ratio of two x values equals the ratio of the matching y values. Inverse: it equals the **reciprocal** ratio.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"4 người làm 6 ngày thì 8 người làm 12 ngày."** Sai, đây là dùng cách tính tỉ lệ thuận cho bài tỉ lệ nghịch. Trước khi tính, con hỏi: x gấp 2 thì y gấp 2 hay giảm 2 lần?', en: '**"4 people take 6 days, so 8 people take 12 days."** Wrong: that uses the direct rule on an inverse problem. Before computing, ask: when x doubles, does y double or halve?' } },
          { type: 'callout', kind: 'model', text: { vi: 'Bài toán thợ sơn giả sử mọi người làm nhanh như nhau và không vướng nhau. Ngoài đời, 100 người không thể sơn xong bức tường trong vài phút. Tỉ lệ nghịch chỉ đúng trong một giới hạn hợp lí.', en: 'The painter problem assumes everyone works equally fast and nobody gets in the way. In real life, 100 people cannot paint the wall in a few minutes. Inverse proportion only holds within sensible limits.' } },
          { type: 'check', question: { id: 'c-speed', type: 'mcq',
            prompt: { vi: 'Một xe đi một quãng đường với vận tốc 40 km/h hết 3 giờ. Trên cùng quãng đường đó, đi với vận tốc 60 km/h thì hết bao lâu?', en: 'A car covers a road at 40 km/h in 3 hours. On the same road at 60 km/h, how long does it take?' },
            options: [
              { text: { vi: '2 giờ', en: '2 hours' }, correct: true, feedback: { vi: 'Cùng quãng đường thì vận tốc và thời gian tỉ lệ nghịch, nên 40 · 3 = 60 · t, suy ra t = 120 : 60 = 2 giờ.', en: 'On the same road, speed and time are inversely proportional: 40 · 3 = 60 · t, so t = 120 : 60 = 2 hours.' } },
              { text: { vi: '4,5 giờ', en: '4.5 hours' }, feedback: { vi: 'Con dùng cách tính tỉ lệ thuận: 3 · 60/40 = 4,5. Nhưng đi nhanh hơn thì phải tới sớm hơn, không thể lâu hơn.', en: 'You used the direct rule: 3 · 60/40 = 4.5. But going faster must get you there sooner, not later.' } },
              { text: { vi: '1 giờ', en: '1 hour' }, feedback: { vi: 'Con thấy vận tốc tăng 20 nên bớt thời gian bằng phép trừ. Tỉ lệ nghịch đi theo phép nhân, nên 40 · 3 = 60 · t.', en: 'You saw the speed rise by 20 and took time away by subtracting. Inverse proportion works by multiplying: 40 · 3 = 60 · t.' } }
            ],
            explain: { vi: 'Trên cùng một quãng đường s, vận tốc và thời gian tỉ lệ nghịch với hệ số s: v · t = s.', en: 'On the same distance s, speed and time are inversely proportional with constant s: v · t = s.' } } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: { vi: 'Sơ đồ: giữa là hai đại lượng x, y. Nhánh trái tỉ lệ thuận: ba cột cao dần đều, y = ax, y/x = a. Nhánh phải tỉ lệ nghịch: ba hình chữ nhật cùng 12 ô, y = a/x, xy = a. Ô đỏ dưới cùng: kiểm y/x hay x · y có không đổi; y = x + 2 và y = 11 − x bị gạch.', en: 'Map: in the middle, two quantities x, y. Left branch, direct proportion: three evenly rising bars, y = ax, y/x = a. Right branch, inverse proportion: three rectangles of 12 squares, y = a/x, xy = a. Red box at the bottom: check whether y/x or x · y is constant; y = x + 2 and y = 11 - x are crossed out.' },
          caption: { vi: 'Cả bài trong một hình.', en: 'The whole lesson in one picture.' } },
        keyPoints: [
          { svg: picDirRatio, alt: { vi: 'Bảng có dòng y/x = 6, 6, 6 và y = 6x.', en: 'A table with the row y/x = 6, 6, 6 and y = 6x.' },
            text: { vi: 'Tỉ lệ thuận: y = ax, thương y/x luôn bằng a.', en: 'Direct proportion: y = ax, and y/x always equals a.' } },
          { svg: picInvProd, alt: { vi: 'Bảng có dòng x · y = 12, 12, 12 và xy = 12.', en: 'A table with the row x · y = 12, 12, 12 and xy = 12.' },
            text: { vi: 'Tỉ lệ nghịch: y = a/x, tích xy luôn bằng a.', en: 'Inverse proportion: y = a/x, and xy always equals a.' } },
          { svg: picBothArrows, alt: { vi: 'Hai bảng nhỏ: thuận có mũi tên ×2 cùng chiều ở hai dòng; nghịch có mũi tên ×2 ngược chiều.', en: 'Two small tables: direct has ×2 arrows pointing the same way on both rows; inverse has them pointing opposite ways.' },
            text: { vi: 'x gấp 2 thì y gấp 2 (thuận) hoặc giảm 2 lần (nghịch).', en: 'Double x: y doubles (direct) or halves (inverse).' } },
          { svg: picTrap, alt: { vi: 'y = x + 2: cùng tăng nhưng 3/1 ≠ 4/2, không thuận. y = 11 − x: một tăng một giảm nhưng 1 · 10 ≠ 2 · 9, không nghịch.', en: 'y = x + 2: both go up but 3/1 ≠ 4/2, not direct. y = 11 - x: one up, one down, but 1 · 10 ≠ 2 · 9, not inverse.' },
            text: { vi: 'Cùng tăng chưa chắc thuận; một tăng một giảm chưa chắc nghịch.', en: 'Growing together is not always direct; one up, one down is not always inverse.' } },
          { svg: picSolveBoth, alt: { vi: 'Thuận: y₁/x₁ = y₂/x₂. Nghịch: x₁y₁ = x₂y₂. Biết 3 số, tìm số thứ tư.', en: 'Direct: y₁/x₁ = y₂/x₂. Inverse: x₁y₁ = x₂y₂. Know 3 numbers, find the 4th.' },
            text: { vi: 'Giải toán: lập tỉ lệ thức (thuận) hoặc đẳng thức tích (nghịch).', en: 'To solve: write a proportion (direct) or an equal-products equation (inverse).' } }
        ],
        links: [
          { lesson: 'm7-proportion', note: { vi: 'Ở bài trước, con đã học tỉ lệ thức a/b = c/d thì ad = bc, và dãy tỉ số bằng nhau. Bài này dùng chính hai công cụ đó để tìm số chưa biết và chia một số theo tỉ lệ.', en: 'Last lesson you learnt that a/b = c/d gives ad = bc, and chains of equal ratios. This lesson uses exactly those to find missing values and to share a number in a ratio.' } }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-classify', type: 'classify', kind: 'explain',
            prompt: { vi: 'Xếp mỗi cặp đại lượng vào đúng nhóm.', en: 'Put each pair of quantities in the right group.' },
            buckets: [
              { id: 'direct', label: { vi: 'Tỉ lệ thuận', en: 'Directly proportional' } },
              { id: 'inverse', label: { vi: 'Tỉ lệ nghịch', en: 'Inversely proportional' } },
              { id: 'neither', label: { vi: 'Không phải cả hai', en: 'Neither' } }
            ],
            items: [
              { text: { vi: 'Số vở mua và số tiền trả (giá mỗi quyển như nhau)', en: 'Notebooks bought and money paid (same price each)' }, bucket: 'direct', feedback: { vi: 'Tiền = giá một quyển × số quyển, dạng y = ax.', en: 'Money = price of one book × number of books, of the form y = ax.' } },
              { text: { vi: 'Chu vi hình vuông và độ dài cạnh', en: 'The perimeter of a square and its side length' }, bucket: 'direct', feedback: { vi: 'P = 4 · cạnh, nên chu vi tỉ lệ thuận với cạnh theo hệ số 4.', en: 'P = 4 · side, so the perimeter is directly proportional to the side with constant 4.' } },
              { text: { vi: 'Vận tốc và thời gian đi hết cùng một quãng đường', en: 'Speed and time to cover the same distance' }, bucket: 'inverse', feedback: { vi: 'v · t = quãng đường, không đổi. Tích không đổi nên tỉ lệ nghịch.', en: 'v · t = distance, which is fixed. A constant product means inverse.' } },
              { text: { vi: 'Số người và số ngày làm xong một việc (năng suất như nhau)', en: 'People and days to finish a job (equal work rates)' }, bucket: 'inverse', feedback: { vi: 'Số người × số ngày = số ngày công cần làm, không đổi.', en: 'People × days = the person-days the job needs, which is fixed.' } },
              { text: { vi: 'Tuổi và chiều cao của một bạn', en: 'A child\'s age and height' }, bucket: 'neither', feedback: { vi: 'Cùng tăng nhưng không theo dạng y = ax, vì gấp đôi tuổi không gấp đôi chiều cao.', en: 'Both grow, but not as y = ax: double the age does not mean double the height.' } },
              { text: { vi: 'Số trang đã đọc và số trang còn lại của một cuốn sách', en: 'Pages read and pages left in a book' }, bucket: 'neither', feedback: { vi: 'Tổng hai số không đổi (y = 11 − x nếu sách 11 trang), chứ không phải tích không đổi.', en: 'Their sum is fixed (y = 11 - x for an 11-page book), not their product.' } }
            ],
            explain: { vi: 'Con tìm công thức nối hai đại lượng. Dạng y = ax là thuận, dạng xy = a là nghịch. Tổng không đổi hay "cùng tăng" chưa đủ.', en: 'Find the formula linking the two quantities. y = ax is direct, xy = a is inverse. A fixed sum or "growing together" is not enough.' } },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Bạn Minh giải: "3 máy bơm hút cạn bể trong 8 giờ. Vậy 6 máy cùng loại hút cạn bể trong 16 giờ." Minh sai ở đâu?', en: 'Minh writes: "3 pumps empty a tank in 8 hours, so 6 identical pumps empty it in 16 hours." Where is Minh wrong?' },
            options: [
              { text: { vi: 'Số máy và số giờ tỉ lệ nghịch, phải là 4 giờ', en: 'Pumps and hours are inverse: it is 4 hours' }, correct: true, feedback: { vi: 'Nhiều máy hơn thì xong nhanh hơn. 3 · 8 = 6 · t nên t = 4 giờ.', en: 'More pumps finish sooner. 3 · 8 = 6 · t, so t = 4 hours.' } },
              { text: { vi: 'Minh đúng, vì số máy gấp đôi thì giờ gấp đôi', en: 'Minh is right: double the pumps, double the hours' }, feedback: { vi: 'Đây chính là lỗi dùng tỉ lệ thuận cho bài tỉ lệ nghịch. Thêm máy mà lại hút lâu hơn là vô lí.', en: 'That is exactly the error of using the direct rule on an inverse problem. More pumps taking longer makes no sense.' } },
              { text: { vi: 'Phải cộng thêm: 8 + 3 = 11 giờ', en: 'You add instead: 8 + 3 = 11 hours' }, feedback: { vi: 'Thêm 3 máy không có nghĩa là thêm 3 giờ. Hai đại lượng tỉ lệ đi theo phép nhân, không theo phép cộng.', en: 'Adding 3 pumps does not mean adding 3 hours. Proportional quantities work by multiplying, not adding.' } }
            ],
            explain: { vi: 'Trước khi tính, con hỏi xem x gấp 2 thì y gấp 2 hay giảm 2 lần. Ở đây máy gấp 2 nên giờ giảm 2 lần.', en: 'Before computing, ask: when x doubles, does y double or halve? Here double the pumps halves the hours.' } },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'y tỉ lệ nghịch với x. Nếu x tăng gấp 3 lần thì y thay đổi thế nào?', en: 'y is inversely proportional to x. If x is multiplied by 3, what happens to y?' },
            options: [
              { text: { vi: 'y giảm 3 lần', en: 'y is divided by 3' }, correct: true, feedback: { vi: 'Tích xy giữ nguyên bằng a. x gấp 3 thì y phải bằng một phần ba lúc trước.', en: 'The product xy stays equal to a. If x is tripled, y must become a third of what it was.' } },
              { text: { vi: 'y tăng gấp 3 lần', en: 'y is multiplied by 3' }, feedback: { vi: 'Đó là tỉ lệ thuận. Với tỉ lệ nghịch, y gấp 3 thì tích xy gấp 9, không còn bằng a.', en: 'That is direct proportion. In inverse proportion, tripling y too would make xy nine times bigger, no longer a.' } },
              { text: { vi: 'y giảm đi 3 đơn vị', en: 'y goes down by 3' }, feedback: { vi: 'Tỉ lệ nghịch đi theo phép chia, không theo phép trừ. Ví dụ y = 12/x, khi x từ 1 lên 3 thì y từ 12 xuống 4, giảm 3 lần.', en: 'Inverse proportion divides, it does not subtract. With y = 12/x, x from 1 to 3 takes y from 12 to 4: divided by 3.' } }
            ],
            explain: { vi: 'Tỉ lệ nghịch: x gấp k lần thì y giảm k lần, vì xy luôn bằng a.', en: 'Inverse proportion: x times k means y divided by k, because xy always equals a.' } },

          { id: 'p-connect', type: 'mcq', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 396\" role=\"img\" aria-label=\"Sơ đồ nối tỉ lệ thức ad = bc với đại lượng tỉ lệ thuận\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Bài trước: Tỉ lệ thức</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Earlier: Proportion</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">y₁ / x₁ = y₂ / x₂</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"137\" font-size=\"22\">Hai tỉ số bằng nhau</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"160\" font-size=\"18\">Equal ratios</text></g><path d=\"M200,184 L200,212 M193,203 L200,212 L207,203\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"218\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"252\" font-size=\"22\">Tỉ lệ thuận (y = kx)</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"275\" font-size=\"18\">Direct proportion</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"309\" font-size=\"24\">y₁·x₂ = y₂·x₁</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"341\" font-size=\"22\">Tỉ số y/x luôn không đổi</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"364\" font-size=\"18\">Ratio y/x stays constant</text></g></svg>", alt: {"vi":"Trong tỉ lệ thuận, tỉ số y/x không đổi nên hai cặp giá trị lập thành một tỉ lệ thức.","en":"In direct proportion, y/x stays constant, so any two pairs form a proportion."} },
            prompt: { vi: 'Ở bài tỉ lệ thức, con biết a/b = c/d thì ad = bc. y tỉ lệ thuận với x; x = 3 thì y = 12. Lập phép tính nào để tìm y khi x = 5?', en: 'From the proportions lesson, a/b = c/d gives ad = bc. y is directly proportional to x; when x = 3, y = 12. Which working finds y when x = 5?' },
            options: [
              { text: { vi: '12/3 = y/5 nên 3y = 60, y = 20', en: '12/3 = y/5, so 3y = 60, y = 20' }, correct: true, feedback: { vi: 'Vì tỉ lệ thuận nên y/x không đổi, ta có 12/3 = y/5. Đó là một tỉ lệ thức, nhân chéo được 3 · y = 12 · 5.', en: 'Direct, so y/x is constant: 12/3 = y/5. That is a proportion; cross-multiply to get 3 · y = 12 · 5.' } },
              { text: { vi: '3 · 12 = 5 · y nên y = 7,2', en: '3 · 12 = 5 · y, so y = 7.2' }, feedback: { vi: 'Đẳng thức tích x₁y₁ = x₂y₂ là của tỉ lệ nghịch. Bài này tỉ lệ thuận nên x tăng thì y phải tăng.', en: 'The equal-products equation x₁y₁ = x₂y₂ belongs to inverse proportion. This is direct: y must grow when x grows.' } },
              { text: { vi: '12/3 = 5/y nên 12y = 15', en: '12/3 = 5/y, so 12y = 15' }, feedback: { vi: 'Con đặt nhầm vị trí rồi. Bên trái là y/x thì bên phải cũng phải là y/x, tức y/5, không phải 5/y.', en: 'Wrong positions: if the left side is y/x, the right side must also be y/x, which is y/5, not 5/y.' } }
            ],
            explain: { vi: 'Bài toán tỉ lệ thuận quy về một tỉ lệ thức y₁/x₁ = y₂/x₂. Tìm số hạng chưa biết như ở bài trước.', en: 'A direct-proportion problem turns into the proportion y₁/x₁ = y₂/x₂. Find the missing term as in the previous lesson.' } },

          { id: 'p-share', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Chia 90 cái kẹo cho hai nhóm tỉ lệ thuận với số bạn của mỗi nhóm: nhóm A có 4 bạn, nhóm B có 5 bạn. Nhóm B được bao nhiêu cái kẹo?', en: 'Share 90 sweets between two groups in direct proportion to their sizes: group A has 4 children, group B has 5. How many sweets does group B get?' },
            answer: 50, tolerance: 0, unit: { vi: 'cái', en: 'sweets' },
            commonErrors: [
              { value: 40, feedback: { vi: 'Đó là phần của nhóm A (4 · 10). Câu này hỏi nhóm B có 5 bạn.', en: 'That is group A\'s share (4 · 10). The question asks about group B, with 5 children.' } },
              { value: 45, feedback: { vi: 'Con chia đều 90 : 2. Nhưng hai nhóm đông khác nhau nên phải chia theo tỉ lệ 4 : 5.', en: 'You split 90 : 2 evenly. The groups differ in size, so share in the ratio 4 : 5.' } },
              { value: 10, feedback: { vi: '10 là giá trị một phần (90 : 9). Nhóm B có 5 phần nên được 5 · 10.', en: '10 is the value of one part (90 : 9). Group B has 5 parts, so 5 · 10.' } }
            ],
            wrongFeedback: { vi: 'Gọi số kẹo là x và y: x/4 = y/5 = (x + y)/(4 + 5) = 90/9 = 10. Vậy y = 5 · 10.', en: 'Call the shares x and y: x/4 = y/5 = (x + y)/(4 + 5) = 90/9 = 10. So y = 5 · 10.' },
            explain: { vi: 'x/4 = y/5 = 90/9 = 10, nên nhóm A được 40 cái, nhóm B được 50 cái.', en: 'x/4 = y/5 = 90/9 = 10, so group A gets 40 and group B gets 50.' } },

          { id: 'p-pumps', type: 'numeric', kind: 'compute',
            prompt: { vi: '6 bạn trực nhật lau xong các cửa sổ của lớp trong 20 phút. Nếu chỉ có 4 bạn (làm nhanh như nhau) thì lau xong trong bao nhiêu phút?', en: '6 children on duty clean the classroom windows in 20 minutes. With only 4 children (working equally fast), how many minutes does it take?' },
            answer: 30, tolerance: 0, unit: { vi: 'phút', en: 'minutes' },
            commonErrors: [
              { value: 40 / 3, feedback: { vi: 'Con dùng tỉ lệ thuận: 20 · 4/6. Ít người hơn thì phải lâu hơn, không thể nhanh hơn.', en: 'You used the direct rule: 20 · 4/6. Fewer people must take longer, not less time.' } },
              { value: 22, feedback: { vi: 'Bớt 2 người không phải là thêm 2 phút. Dùng tích: 6 · 20 = 4 · t.', en: 'Two fewer people does not mean 2 more minutes. Use the product: 6 · 20 = 4 · t.' } }
            ],
            wrongFeedback: { vi: 'Số bạn và số phút tỉ lệ nghịch: 6 · 20 = 4 · t, nên t = 120 : 4.', en: 'Children and minutes are inversely proportional: 6 · 20 = 4 · t, so t = 120 : 4.' },
            explain: { vi: '6 · 20 = 120 "phút công". 4 bạn cần 120 : 4 = 30 phút.', en: '6 · 20 = 120 "person-minutes". 4 children need 120 : 4 = 30 minutes.' } },

          { id: 'p-ratio', type: 'mcq', kind: 'explain',
            prompt: { vi: 'x và y tỉ lệ nghịch. Hai giá trị x₁, x₂ có x₁/x₂ = 2/5. Tỉ số y₁/y₂ của hai giá trị tương ứng bằng bao nhiêu?', en: 'x and y are inversely proportional. Two values have x₁/x₂ = 2/5. What is the ratio y₁/y₂ of the matching values?' },
            options: [
              { text: { vi: '5/2', en: '5/2' }, correct: true, feedback: { vi: 'Tỉ lệ nghịch: tỉ số hai giá trị của x bằng nghịch đảo tỉ số các giá trị tương ứng của y. Nghịch đảo của 2/5 là 5/2.', en: 'Inverse: the ratio of two x values is the reciprocal of the matching y ratio. The reciprocal of 2/5 is 5/2.' } },
              { text: { vi: '2/5', en: '2/5' }, feedback: { vi: 'Hai tỉ số bằng nhau là tính chất của tỉ lệ thuận. Tỉ lệ nghịch thì lật ngược: x₁/x₂ = y₂/y₁.', en: 'Equal ratios belong to direct proportion. Inverse flips it: x₁/x₂ = y₂/y₁.' } },
              { text: { vi: 'Chưa tính được vì chưa biết a', en: 'Cannot tell without knowing a' }, feedback: { vi: 'Không cần a. Từ x₁y₁ = x₂y₂ = a chia hai vế là ra y₁/y₂ = x₂/x₁, với mọi a.', en: 'You do not need a. From x₁y₁ = x₂y₂ = a, dividing gives y₁/y₂ = x₂/x₁ for any a.' } }
            ],
            explain: { vi: 'Thuận: x₁/x₂ = y₁/y₂. Nghịch: x₁/x₂ = y₂/y₁. Cả hai suy ra từ y/x không đổi hoặc xy không đổi.', en: 'Direct: x₁/x₂ = y₁/y₂. Inverse: x₁/x₂ = y₂/y₁. Both follow from constant y/x or constant xy.' } },

          { id: 'p-swap', type: 'mcq', kind: 'predict',
            prompt: { vi: 'y tỉ lệ thuận với x theo hệ số 4. Hỏi x tỉ lệ thuận với y theo hệ số nào?', en: 'y is directly proportional to x with constant 4. With which constant is x directly proportional to y?' },
            options: [
              { text: { vi: '1/4', en: '1/4' }, correct: true, feedback: { vi: 'y = 4x thì x = y/4 = (1/4) · y. Đổi vai thì hệ số thành số nghịch đảo.', en: 'y = 4x gives x = y/4 = (1/4) · y. Swapping the roles turns the constant into its reciprocal.' } },
              { text: { vi: '4', en: '4' }, feedback: { vi: 'Hệ số 4 chỉ giữ nguyên khi đổi vai ở tỉ lệ nghịch. Ở tỉ lệ thuận, hệ số đổi thành số nghịch đảo.', en: 'The constant 4 only stays the same for inverse proportion. For direct proportion, take the reciprocal.' } },
              { text: { vi: '−4', en: '-4' }, feedback: { vi: 'Đổi vai không đổi dấu hệ số. Từ y = 4x, con chia cả hai vế cho 4 để tìm hệ số mới nhé.', en: 'Swapping variables does not change the sign. Divide both sides of y = 4x by 4 to find the new constant.' } }
            ],
            explain: { vi: 'Thuận: y = ax thì x = (1/a)y. Nghịch: xy = a thì đổi vai hệ số vẫn là a.', en: 'Direct: y = ax gives x = (1/a)y. Inverse: xy = a, so swapping keeps the constant a.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Ở chợ, ở bếp, trên đường đi học đều có tỉ lệ thuận và tỉ lệ nghịch. Trước mỗi bài, con hỏi: một đại lượng gấp 2 thì đại lượng kia gấp 2 hay giảm 2 lần, hay không theo kiểu nào?', en: 'At the market, in the kitchen and on the way to school you meet direct and inverse proportion. Before each problem, ask: when one doubles, does the other double, halve, or neither?' },
        figure: { svg: figBeans,
          alt: { vi: 'Bên trái 12 túi đậu nhỏ, ghi 12 túi × 2 kg. Mũi tên sang một túi to hơn ghi × ?, và ? túi × 3 kg.', en: 'Left: 12 small bags of beans, labelled 12 bags × 2 kg. An arrow to a bigger bag marked × ?, and ? bags × 3 kg.' },
          caption: { vi: 'Cùng 24 kg đậu: túi to hơn thì số túi ít hơn.', en: 'The same 24 kg: bigger bags means fewer bags.' } },
        questions: [
          { id: 'a-beans', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Cô bán hàng đóng 24 kg đậu vào các túi bằng nhau. Túi 2 kg thì được 12 túi. Nếu đóng túi 3 kg thì được bao nhiêu túi?', en: 'A shopkeeper packs 24 kg of beans into equal bags. With 2 kg bags she gets 12 bags. With 3 kg bags, how many bags?' },
            options: [
              { text: { vi: '8 túi', en: '8 bags' }, correct: true, feedback: { vi: 'Khối lượng mỗi túi × số túi = 24 kg, không đổi. 3 · 8 = 24.', en: 'Mass per bag × number of bags = 24 kg, which is fixed. 3 · 8 = 24.' } },
              { text: { vi: '18 túi', en: '18 bags' }, feedback: { vi: 'Con dùng tỉ lệ thuận: 12 · 3/2. Túi to hơn thì phải ít túi hơn, vì tổng chỉ có 24 kg.', en: 'You used the direct rule: 12 · 3/2. Bigger bags must mean fewer bags, since there are only 24 kg.' } },
              { text: { vi: '11 túi', en: '11 bags' }, feedback: { vi: 'Con nghĩ túi nặng thêm 1 kg thì bớt 1 túi. Nhưng 3 · 11 = 33 kg, nhiều hơn 24 kg đang có.', en: 'You thought 1 kg more per bag means 1 bag fewer. But 3 · 11 = 33 kg, more than the 24 kg there is.' } }
            ],
            explain: { vi: 'Cùng một lượng đậu, khối lượng mỗi túi và số túi tỉ lệ nghịch với hệ số 24.', en: 'For a fixed amount of beans, mass per bag and number of bags are inversely proportional with constant 24.' } },

          { id: 'a-bike', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'An đi bộ từ nhà đến trường với vận tốc 4 km/h hết 45 phút. Nếu An đi xe đạp với vận tốc 12 km/h trên cùng đường đó thì hết bao lâu?', en: 'An walks to school at 4 km/h in 45 minutes. Cycling the same way at 12 km/h, how long does it take?' },
            options: [
              { text: { vi: '15 phút', en: '15 minutes' }, correct: true, feedback: { vi: 'Vận tốc gấp 3 lần (4 lên 12) nên thời gian giảm 3 lần: 45 : 3 = 15 phút.', en: 'The speed is 3 times as much (4 to 12), so the time is a third: 45 : 3 = 15 minutes.' } },
              { text: { vi: '135 phút', en: '135 minutes' }, feedback: { vi: 'Con nhân 45 · 3 như tỉ lệ thuận. Đi xe đạp nhanh hơn thì tới sớm hơn, không thể mất hơn 2 giờ.', en: 'You did 45 · 3 as if it were direct. Cycling faster gets there sooner, it cannot take over 2 hours.' } },
              { text: { vi: '37 phút', en: '37 minutes' }, feedback: { vi: 'Con thấy vận tốc tăng 8 nên bớt 8 phút. Tỉ lệ nghịch đi theo phép chia, vận tốc gấp 3 thì thời gian giảm 3 lần.', en: 'You saw the speed rise by 8 and took off 8 minutes. Inverse proportion divides: 3 times the speed, a third of the time.' } }
            ],
            explain: { vi: 'Cùng quãng đường thì vận tốc và thời gian tỉ lệ nghịch: vận tốc gấp k lần thì thời gian giảm k lần.', en: 'For the same distance, speed and time are inversely proportional: k times the speed means the time divided by k.' } },

          { id: 'a-lemon', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Mẹ pha nước chanh theo công thức: cứ 2 lít nước thì dùng 3 quả chanh. Mẹ muốn pha 6 lít cùng độ chua. Cần bao nhiêu quả chanh?', en: 'Mum makes lemonade with this recipe: 3 lemons for every 2 litres of water. She wants 6 litres just as sour. How many lemons?' },
            answer: 9, tolerance: 0, unit: { vi: 'quả', en: 'lemons' },
            commonErrors: [
              { value: 7, feedback: { vi: 'Con cộng: nước thêm 4 lít thì chanh thêm 4 quả. Tỉ lệ thuận đi theo phép nhân: nước gấp 3 thì chanh gấp 3.', en: 'You added: 4 more litres, 4 more lemons. Direct proportion multiplies: 3 times the water, 3 times the lemons.' } },
              { value: 4, feedback: { vi: 'Con lấy 6 · 2/3, đặt ngược tỉ số. Số chanh/số lít phải giữ bằng 3/2, nên y/6 = 3/2.', en: 'You did 6 · 2/3, flipping the ratio. Lemons per litre must stay 3/2, so y/6 = 3/2.' } }
            ],
            wrongFeedback: { vi: 'Cùng độ chua thì số chanh tỉ lệ thuận với số lít: 3/2 = y/6, nên y = 9.', en: 'Same sourness means lemons are directly proportional to litres: 3/2 = y/6, so y = 9.' },
            explain: { vi: '6 lít gấp 3 lần 2 lít, nên số chanh cũng gấp 3: 3 · 3 = 9 quả.', en: '6 litres is 3 times 2 litres, so the lemons are 3 times as many too: 3 · 3 = 9.' } },

          /* open-source batch 2 (IM K-12 grade 7 unit 2, ideas only): check y : x in every column of two price lists */
          { id: 'm7-prop-apply-apple-table', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Quầy A bán táo: 2 kg 70k, 4 kg 140k, 6 kg 210k. Quầy B: 2 kg 70k, 4 kg 130k, 6 kg 190k. Quầy nào bán theo tỉ lệ thuận?', en: 'Stall A sells apples at 2 kg for 70k, 4 kg for 140k, 6 kg for 210k. Stall B: 2 kg 70k, 4 kg 130k, 6 kg 190k. Which stall is proportional?' },
            figure: { svg: picApples, alt: { vi: 'Hai bảng giá táo: Quầy A (2 kg 70k, 4 kg 140k, 6 kg 210k); Quầy B (2 kg 70k, 4 kg 130k, 6 kg 190k). Số liệu minh hoạ, k là nghìn đồng.', en: 'Two apple price lists: Stall A (70k, 140k, 210k for 2, 4, 6 kg); Stall B (70k, 130k, 190k). Made-up numbers, k means thousand dong.' } },
            options: [
              { text: { vi: 'Chỉ quầy A, với hệ số tỉ lệ 35 nghìn/kg', en: 'Only Stall A, with constant ratio 35k per kg' }, correct: true, feedback: { vi: 'Quầy A có 70 : 2 = 140 : 4 = 210 : 6 = 35 nghìn/kg không đổi. Quầy B có 70 : 2 = 35 nhưng 130 : 4 = 32,5.', en: 'Stall A keeps 70 : 2 = 140 : 4 = 210 : 6 = 35k/kg. Stall B changes from 35 to 130 : 4 = 32.5.' } },
              { text: { vi: 'Chỉ quầy B, vì mua càng nhiều giá càng rẻ', en: 'Only Stall B, because buying more gets cheaper' }, feedback: { vi: 'Quầy B có ưu đãi giảm đơn giá khi mua nhiều nên tỉ số tiền : kg bị thay đổi, không còn tỉ lệ thuận.', en: 'Stall B lowers the unit price for bulk buys, which changes the cost-per-kg ratio so it is not proportional.' } },
              { text: { vi: 'Cả hai quầy, vì cứ thêm 2 kg đều tăng tiền', en: 'Both stalls, because adding 2 kg raises the price' }, feedback: { vi: 'Quầy B tăng đều 60 nghìn mỗi 2 kg nhưng không bắt đầu từ 0 nghìn ở 0 kg (2 kg đầu là 70 nghìn), nên tỉ số lệch.', en: 'Stall B adds 60k per extra 2 kg but charges 70k for the first 2 kg, so the cost-per-kg ratio is not constant.' } }
            ],
            explain: { vi: 'Quầy A giữ nguyên đơn giá 35 nghìn/kg ở mọi mức mua (tỉ lệ thuận); quầy B giảm đơn giá nên không tỉ lệ thuận.', en: 'Stall A keeps a steady 35k/kg at every weight (proportional); Stall B discounts bulk weight so it is not proportional.' } },

          { id: 'a-taxi', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Một hãng taxi (số liệu minh hoạ) tính 10 nghìn đồng lúc mở cửa, sau đó 15 nghìn đồng mỗi km. Tiền taxi có tỉ lệ thuận với số km không?', en: 'A taxi firm (made-up numbers) charges 10 thousand dong to start, then 15 thousand per km. Is the fare directly proportional to the distance?' },
            options: [
              { text: { vi: 'Không, vì y/x thay đổi', en: 'No, because y/x changes' }, correct: true, feedback: { vi: 'Đi 1 km trả 25 nghìn, đi 2 km trả 40 nghìn: 25/1 khác 40/2. Tiền mở cửa làm hỏng dạng y = ax.', en: '1 km costs 25 thousand, 2 km costs 40: 25/1 is not 40/2. The starting charge breaks the form y = ax.' } },
              { text: { vi: 'Có, vì đi xa thì trả nhiều', en: 'Yes, because further costs more' }, feedback: { vi: 'Cùng tăng chưa chắc là tỉ lệ thuận. Đi 2 km không phải trả gấp đôi đi 1 km (40 so với 25).', en: 'Growing together is not enough. 2 km does not cost twice as much as 1 km (40 against 25).' } },
              { text: { vi: 'Có, hệ số tỉ lệ là 15', en: 'Yes, with constant 15' }, feedback: { vi: 'Nếu y = 15x thì đi 1 km chỉ trả 15 nghìn. Thực tế phải trả 25 nghìn vì có 10 nghìn mở cửa.', en: 'If y = 15x, 1 km would cost only 15 thousand. It actually costs 25 because of the 10 thousand start charge.' } }
            ],
            explain: { vi: 'Tiền taxi là y = 15x + 10, không có dạng y = ax nên không tỉ lệ thuận với số km.', en: 'The fare is y = 15x + 10, not of the form y = ax, so it is not directly proportional to the distance.' } },
          {
            id: "a-own",
            type: "open",
            kind: "find-error",
            prompt: {
              vi: "Lan nói: \"Càng lớn tuổi thì càng cao, vậy chiều cao tỉ lệ thuận với tuổi.\" Lan đúng hay sai? Con giải thích bằng lời và một ví dụ số.",
              en: "Lan says: \"The older you are, the taller you are, so height is directly proportional to age.\" Is Lan right? Explain in words with a number example."
            },
            points: [
              {
                vi: "Tỉ lệ thuận cần thương y/x luôn bằng một số a (y = ax)",
                en: "Direct proportion needs y/x to stay equal to one number a (y = ax)"
              },
              {
                vi: "Ví dụ: 1 tuổi cao khoảng 75 cm, 10 tuổi khoảng 140 cm: tuổi gấp 10, chiều cao chưa gấp 2",
                en: "Example: about 75 cm at age 1, about 140 cm at age 10: age is 10 times, height not even 2 times"
              },
              {
                vi: "Cùng tăng chưa chắc tỉ lệ thuận, nên Lan sai",
                en: "Both growing does not mean direct proportion, so Lan is wrong"
              }
            ],
            model: {
              vi: "Lan sai. Muốn tỉ lệ thuận thì chiều cao chia tuổi phải luôn bằng một số. Bé 1 tuổi cao khoảng 75 cm, lên 10 tuổi cao khoảng 140 cm: tuổi gấp 10 lần mà chiều cao chưa gấp 2 lần. Hai đại lượng cùng tăng chưa chắc tỉ lệ thuận.",
              en: "Lan is wrong. For direct proportion, height divided by age must always be the same number. A 1-year-old is about 75 cm and a 10-year-old about 140 cm: age is 10 times bigger but height is not even doubled. Two quantities growing together are not always directly proportional."
            },
            explain: {
              vi: "Muốn biết có tỉ lệ thuận không, kiểm thương y/x có luôn bằng nhau không, đừng chỉ nhìn \"cùng tăng\".",
              en: "To test direct proportion, check whether y/x stays the same; do not just look at \"both grow\"."
            }
          }
        ],
        mission: { vi: 'Con lấy 12 viên kẹo (hoặc 12 hạt đậu) và xếp thành hình chữ nhật theo mọi cách có thể: 1 hàng 12 viên, 2 hàng 6 viên, … Con ghi bảng số hàng và số viên mỗi hàng, rồi tính tích ở mỗi cột. Sau đó con hỏi bố mẹ giá một món đồ quen thuộc ở chợ, lập bảng tiền cho 1, 2, 3, 4 món và tính y/x. Bảng nào là tỉ lệ thuận, bảng nào là tỉ lệ nghịch?', en: 'Take 12 sweets (or 12 beans) and arrange them into rectangles in every possible way: 1 row of 12, 2 rows of 6, … Write a table of rows and sweets per row and compute the product in each column. Then ask your parents the price of a familiar item at the market, make a cost table for 1, 2, 3, 4 items and compute y/x. Which table is direct, which is inverse?' }
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'def-direct', front: { vi: 'Khi nào y tỉ lệ thuận với x? Cho ví dụ.', en: 'When is y directly proportional to x? Give an example.' },
            back: { vi: 'Khi y = ax với a là hằng số khác 0. Ví dụ số tiền y = 6x khi mỗi quyển vở giá 6 nghìn.', en: 'When y = ax with a a nonzero constant. Example: money y = 6x when each notebook costs 6 thousand.' } },
          { id: 'def-inverse', front: { vi: 'Khi nào y tỉ lệ nghịch với x? Cho ví dụ.', en: 'When is y inversely proportional to x? Give an example.' },
            back: { vi: 'Khi y = a/x, tức là xy = a, với a khác 0. Ví dụ rộng × dài = 12 ô vuông.', en: 'When y = a/x, that is xy = a, with a nonzero. Example: width × length = 12 unit squares.' } },
          { id: 'swap', front: { vi: 'Đổi vai x và y thì hệ số tỉ lệ thay đổi thế nào?', en: 'What happens to the constant when x and y swap roles?' },
            back: { vi: 'Thuận: hệ số a thành 1/a. Nghịch: hệ số vẫn là a.', en: 'Direct: the constant a becomes 1/a. Inverse: it stays a.' } },
          { id: 'ratios', front: { vi: 'Tỉ số hai giá trị của x liên hệ thế nào với tỉ số hai giá trị tương ứng của y?', en: 'How does the ratio of two x values relate to the ratio of the matching y values?' },
            back: { vi: 'Thuận: hai tỉ số bằng nhau. Nghịch: tỉ số này bằng nghịch đảo của tỉ số kia.', en: 'Direct: the two ratios are equal. Inverse: one ratio is the reciprocal of the other.' } },
          { id: 'myth-grow', front: { vi: 'Câu sau đúng hay sai? "Tuổi và chiều cao cùng tăng nên tỉ lệ thuận."', en: 'True or false: "Age and height grow together, so they are directly proportional."' },
            back: { vi: 'Sai. Gấp đôi tuổi không gấp đôi chiều cao, nên chiều cao/tuổi không giữ nguyên.', en: 'False. Double the age is not double the height, so height/age does not stay the same.' } },
          { id: 'myth-workers', front: { vi: 'Vì sao "4 người làm 6 ngày thì 8 người làm 12 ngày" là sai?', en: 'Why is "4 people take 6 days, so 8 people take 12 days" wrong?' },
            back: { vi: 'Số người và số ngày tỉ lệ nghịch: 4 · 6 = 8 · y, nên 8 người chỉ mất 3 ngày.', en: 'People and days are inversely proportional: 4 · 6 = 8 · y, so 8 people take only 3 days.' } },
          { id: 'check-table', front: { vi: 'Cho một bảng giá trị, làm sao biết thuận, nghịch hay không phải?', en: 'Given a table of values, how do you tell direct, inverse or neither?' },
            back: { vi: 'Tính y/x và x · y ở mọi cột. Giá trị nào không đổi thì cho biết kiểu tỉ lệ; cả hai đều đổi thì không phải cả hai.', en: 'Compute y/x and x · y in every column. Whichever stays the same gives the type; if neither does, it is neither.' } },
          { id: 'link-proportion', front: { vi: 'Tỉ lệ thức và dãy tỉ số bằng nhau giúp gì ở bài này?', en: 'How do proportions and equal-ratio chains help in this lesson?' },
            back: { vi: 'Tỉ lệ thuận cho tỉ lệ thức y₁/x₁ = y₂/x₂ để tìm số chưa biết. Chia theo tỉ lệ dùng dãy tỉ số bằng nhau.', en: 'Direct proportion gives the proportion y₁/x₁ = y₂/x₂ to find a missing value. Sharing in a ratio uses equal-ratio chains.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("m7-proportional", {
 "figures": {
  "p-error": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"42\" width=\"156\" height=\"92\" rx=\"8\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"102\" y=\"82\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">3 máy bơm</text><text class=\"en\" x=\"102\" y=\"101\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">3 pumps</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"102\" y=\"162\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">8 giờ</text><text class=\"en\" x=\"102\" y=\"181\" text-anchor=\"middle\" font-size=\"14\" fill=\"#2563eb\">8 hours</text></g><rect x=\"220\" y=\"42\" width=\"156\" height=\"92\" rx=\"8\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"298\" y=\"82\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">6 máy bơm</text><text class=\"en\" x=\"298\" y=\"101\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">6 pumps</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"298\" y=\"162\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">16 giờ?</text><text class=\"en\" x=\"298\" y=\"181\" text-anchor=\"middle\" font-size=\"14\" fill=\"#ea580c\">16 hours?</text></g></svg>",
   "alt": {
    "vi": "Hai bể nước: trái 3 máy bơm hết 8 giờ, phải 6 máy bơm 16 giờ chấm hỏi.",
    "en": "Two equal water tanks: 3 pumps in 8 h on left versus 6 pumps with 16 h? on right."
   }
  },
  "p-whatif": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"44\" y=\"44\" width=\"110\" height=\"44\" rx=\"8\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"99\" y=\"74\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">x</text><line x1=\"162\" y1=\"66\" x2=\"228\" y2=\"66\" stroke=\"#2563eb\" stroke-width=\"3\"/><polygon points=\"236,66 228,69.6 228,62.4\" fill=\"#2563eb\"/><text x=\"199\" y=\"54\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#2563eb\">× 3</text><rect x=\"244\" y=\"44\" width=\"110\" height=\"44\" rx=\"8\" fill=\"#bfdbfe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"299\" y=\"74\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">3x</text><rect x=\"44\" y=\"132\" width=\"110\" height=\"44\" rx=\"8\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"99\" y=\"162\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">y</text><line x1=\"162\" y1=\"154\" x2=\"228\" y2=\"154\" stroke=\"#dc2626\" stroke-width=\"3\"/><polygon points=\"236,154 228,157.6 228,150.4\" fill=\"#dc2626\"/><text x=\"199\" y=\"142\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#dc2626\">?</text><rect x=\"244\" y=\"132\" width=\"110\" height=\"44\" rx=\"8\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"299\" y=\"162\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#dc2626\">?</text></svg>",
   "alt": {
    "vi": "Hai thanh đại lượng tỉ lệ nghịch: mũi tên x nhân 3, mũi tên y dấu chấm hỏi.",
    "en": "Two inversely proportional bars: x arrow times 3, y arrow question mark."
   }
  },
  "p-share": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"132\" y=\"18\" width=\"136\" height=\"52\" rx=\"12\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"42\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#b45309\">90 cái kẹo</text><text class=\"en\" x=\"200\" y=\"61\" text-anchor=\"middle\" font-size=\"14\" fill=\"#b45309\">90 candies</text></g><line x1=\"164\" y1=\"74\" x2=\"113.5\" y2=\"113.7\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><polygon points=\"108,118 111.6,111.2 115.5,116.2\" fill=\"#2563eb\"/><line x1=\"236\" y1=\"74\" x2=\"286.5\" y2=\"113.7\" stroke=\"#059669\" stroke-width=\"2.5\"/><polygon points=\"292,118 284.5,116.2 288.4,111.2\" fill=\"#059669\"/><rect x=\"34\" y=\"124\" width=\"144\" height=\"72\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"106\" y=\"154\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">Nhóm A: ?</text><text class=\"en\" x=\"106\" y=\"173\" text-anchor=\"middle\" font-size=\"14\" fill=\"#2563eb\">Group A: ?</text></g><rect x=\"222\" y=\"124\" width=\"144\" height=\"72\" rx=\"10\" fill=\"#ecfdf5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"294\" y=\"154\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#059669\">Nhóm B: ?</text><text class=\"en\" x=\"294\" y=\"173\" text-anchor=\"middle\" font-size=\"14\" fill=\"#059669\">Group B: ?</text></g></svg>",
   "alt": {
    "vi": "Túi 90 cái kẹo chia về hai nhóm A và B kèm dấu chấm hỏi.",
    "en": "Bag of 90 candies split between Group A and Group B with question marks."
   }
  },
  "p-pumps": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"30\" y=\"28\" width=\"146\" height=\"106\" rx=\"8\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"3\"/><line x1=\"103\" y1=\"28\" x2=\"103\" y2=\"134\" stroke=\"#0284c7\" stroke-width=\"2\"/><line x1=\"30\" y1=\"81\" x2=\"176\" y2=\"81\" stroke=\"#0284c7\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"103\" y=\"162\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">6 bạn: 20 phút</text><text class=\"en\" x=\"103\" y=\"181\" text-anchor=\"middle\" font-size=\"14\" fill=\"#2563eb\">6 kids: 20 min</text></g><rect x=\"224\" y=\"28\" width=\"146\" height=\"106\" rx=\"8\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"3\"/><line x1=\"297\" y1=\"28\" x2=\"297\" y2=\"134\" stroke=\"#0284c7\" stroke-width=\"2\"/><line x1=\"224\" y1=\"81\" x2=\"370\" y2=\"81\" stroke=\"#0284c7\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"297\" y=\"162\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">4 bạn: ? phút</text><text class=\"en\" x=\"297\" y=\"181\" text-anchor=\"middle\" font-size=\"14\" fill=\"#dc2626\">4 kids: ? min</text></g></svg>",
   "alt": {
    "vi": "Hai khung cửa sổ lớp: trái 6 bạn lau hết 20 phút, phải 4 bạn ghi chấm hỏi phút.",
    "en": "Two classroom windows: 6 students taking 20 minutes on left versus 4 students on right."
   }
  },
  "a-beans": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"20\" y=\"66\" width=\"96\" height=\"86\" rx=\"14\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2.5\"/><text x=\"68\" y=\"116\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#92400e\">24 kg</text><line x1=\"122\" y1=\"92\" x2=\"167.9\" y2=\"65.5\" stroke=\"#059669\" stroke-width=\"2.5\"/><polygon points=\"174,62 169.5,68.2 166.4,62.8\" fill=\"#059669\"/><line x1=\"122\" y1=\"126\" x2=\"167.9\" y2=\"152.5\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><polygon points=\"174,156 166.4,155.2 169.5,149.8\" fill=\"#ea580c\"/><rect x=\"180\" y=\"30\" width=\"198\" height=\"60\" rx=\"10\" fill=\"#ecfdf5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"279\" y=\"56\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#059669\">2 kg → 12 túi</text><text class=\"en\" x=\"279\" y=\"75\" text-anchor=\"middle\" font-size=\"14\" fill=\"#059669\">2 kg → 12 bags</text></g><rect x=\"180\" y=\"124\" width=\"198\" height=\"60\" rx=\"10\" fill=\"#fff7ed\" stroke=\"#ea580c\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"279\" y=\"150\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">Túi lớn → ? túi</text><text class=\"en\" x=\"279\" y=\"169\" text-anchor=\"middle\" font-size=\"14\" fill=\"#dc2626\">Bigger → ? bags</text></g></svg>",
   "alt": {
    "vi": "Bao đậu 24 kg chia sang hàng túi 2 kg được 12 túi và hàng túi lớn chấm hỏi.",
    "en": "24 kg bean sack divided into 2 kg bags (12 bags) and larger bags with question mark."
   }
  }
 },
 "cards": {
  "def-direct": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"34\" width=\"194\" height=\"148\" rx=\"10\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"98\" y=\"78\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">x: 1 → 2 → 3</text><text x=\"98\" y=\"128\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#059669\">y: 4 → 8 → 12</text><line x1=\"186\" y1=\"156\" x2=\"186\" y2=\"63\" stroke=\"#059669\" stroke-width=\"3\"/><polygon points=\"186,56 189.2,63 182.9,63\" fill=\"#059669\"/><text x=\"306\" y=\"96\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#2563eb\">y = k · x</text><text x=\"306\" y=\"134\" text-anchor=\"middle\" font-size=\"18\" fill=\"#475569\">(k ≠ 0)</text></svg>",
   "alt": {
    "vi": "Bảng x tăng 1→2→3 và y tăng 4→8→12 cùng chiều, kèm công thức y = k · x.",
    "en": "Table with x rising 1-2-3 and y rising 4-8-12 together beside y = k * x."
   }
  },
  "def-inverse": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"20\" y=\"34\" width=\"166\" height=\"148\" rx=\"10\" fill=\"#ffffff\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"88\" y=\"76\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">x: 2→4→6</text><text x=\"88\" y=\"134\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">y: 12→6→4</text><line x1=\"164\" y1=\"90\" x2=\"164\" y2=\"58\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><polygon points=\"164,52 166.7,58 161.3,58\" fill=\"#2563eb\"/><line x1=\"164\" y1=\"114\" x2=\"164\" y2=\"146\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><polygon points=\"164,152 161.3,146 166.7,146\" fill=\"#ea580c\"/><text x=\"296\" y=\"96\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">x · y = a</text><text x=\"296\" y=\"134\" text-anchor=\"middle\" font-size=\"18\" fill=\"#475569\">(a ≠ 0)</text></svg>",
   "alt": {
    "vi": "Bảng x tăng 2→4→6 và y giảm 12→6→4 ngược chiều, kèm công thức x · y = a.",
    "en": "Table with x rising 2-4-6 and y falling 12-6-4 oppositely beside x * y = a."
   }
  },
  "myth-grow": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"36\" y1=\"148\" x2=\"168\" y2=\"148\" stroke=\"#475569\" stroke-width=\"2\"/><polygon points=\"174,148 168,150.7 168,145.3\" fill=\"#475569\"/><line x1=\"36\" y1=\"148\" x2=\"36\" y2=\"36\" stroke=\"#475569\" stroke-width=\"2\"/><polygon points=\"36,30 38.7,36 33.3,36\" fill=\"#475569\"/><line x1=\"36\" y1=\"148\" x2=\"156\" y2=\"42\" stroke=\"#059669\" stroke-width=\"3.5\"/><circle cx=\"36\" cy=\"148\" r=\"5\" fill=\"#059669\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"106\" y=\"178\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#059669\">Qua gốc O ✓</text><text class=\"en\" x=\"106\" y=\"197\" text-anchor=\"middle\" font-size=\"14\" fill=\"#059669\">Through O</text></g><line x1=\"236\" y1=\"148\" x2=\"368\" y2=\"148\" stroke=\"#475569\" stroke-width=\"2\"/><polygon points=\"374,148 368,150.7 368,145.3\" fill=\"#475569\"/><line x1=\"236\" y1=\"148\" x2=\"236\" y2=\"36\" stroke=\"#475569\" stroke-width=\"2\"/><polygon points=\"236,30 238.7,36 233.3,36\" fill=\"#475569\"/><line x1=\"236\" y1=\"112\" x2=\"356\" y2=\"34\" stroke=\"#dc2626\" stroke-width=\"3.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"306\" y=\"178\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">Không qua O ✕</text><text class=\"en\" x=\"306\" y=\"197\" text-anchor=\"middle\" font-size=\"14\" fill=\"#dc2626\">Not through O</text></g></svg>",
   "alt": {
    "vi": "So sánh đồ thị đường thẳng qua gốc O với đường thẳng không qua gốc O.",
    "en": "Comparison of a straight line through origin O versus one not passing through O."
   }
  },
  "myth-workers": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"66\" cy=\"62\" r=\"14\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><circle cx=\"61.5\" cy=\"59.2\" r=\"2\" fill=\"#1e293b\"/><circle cx=\"70.5\" cy=\"59.2\" r=\"2\" fill=\"#1e293b\"/><path d=\"M61.1,64.8 Q66,69.7 70.9,64.8\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><circle cx=\"106\" cy=\"62\" r=\"14\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><circle cx=\"101.5\" cy=\"59.2\" r=\"2\" fill=\"#1e293b\"/><circle cx=\"110.5\" cy=\"59.2\" r=\"2\" fill=\"#1e293b\"/><path d=\"M101.1,64.8 Q106,69.7 110.9,64.8\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"86\" y=\"108\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">6 giờ</text><text class=\"en\" x=\"86\" y=\"127\" text-anchor=\"middle\" font-size=\"14\" fill=\"#2563eb\">6 hours</text></g><circle cx=\"236\" cy=\"62\" r=\"13\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><circle cx=\"231.8\" cy=\"59.4\" r=\"2\" fill=\"#1e293b\"/><circle cx=\"240.2\" cy=\"59.4\" r=\"2\" fill=\"#1e293b\"/><path d=\"M231.5,64.6 Q236,69.2 240.6,64.6\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><circle cx=\"270\" cy=\"62\" r=\"13\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><circle cx=\"265.8\" cy=\"59.4\" r=\"2\" fill=\"#1e293b\"/><circle cx=\"274.2\" cy=\"59.4\" r=\"2\" fill=\"#1e293b\"/><path d=\"M265.5,64.6 Q270,69.2 274.6,64.6\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><circle cx=\"304\" cy=\"62\" r=\"13\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><circle cx=\"299.8\" cy=\"59.4\" r=\"2\" fill=\"#1e293b\"/><circle cx=\"308.2\" cy=\"59.4\" r=\"2\" fill=\"#1e293b\"/><path d=\"M299.5,64.6 Q304,69.2 308.6,64.6\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><circle cx=\"338\" cy=\"62\" r=\"13\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><circle cx=\"333.8\" cy=\"59.4\" r=\"2\" fill=\"#1e293b\"/><circle cx=\"342.2\" cy=\"59.4\" r=\"2\" fill=\"#1e293b\"/><path d=\"M333.5,64.6 Q338,69.2 342.6,64.6\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"288\" y=\"108\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#059669\">3 giờ</text><text class=\"en\" x=\"288\" y=\"127\" text-anchor=\"middle\" font-size=\"14\" fill=\"#059669\">3 hours</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"174\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">Người tăng → giờ giảm</text><text class=\"en\" x=\"200\" y=\"193\" text-anchor=\"middle\" font-size=\"14\" fill=\"#ea580c\">More workers → less time</text></g></svg>",
   "alt": {
    "vi": "So sánh 2 người làm 6 giờ và 4 người làm 3 giờ: người tăng thì giờ giảm.",
    "en": "Comparison of 2 workers in 6 hours versus 4 workers in 3 hours."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
