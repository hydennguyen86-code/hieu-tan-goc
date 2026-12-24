/* [Opus] m6-percent - Một số bài toán về tỉ số và tỉ số phần trăm (Toán 6 KNTT, Bài 31).
 * Original text and figures; the textbook (OCR t6b 039–043) is used only for scope, order, terms and notation:
 * tỉ số a : b (b ≠ 0, two quantities in the same unit), tỉ số phần trăm a/b · 100%,
 * Bài toán 1: m% của số a là a · m/100; Bài toán 2: biết m% của một số là b, số đó là b : m/100.
 * Colour code: BLUE = the part / the first number, ORANGE = the second number, GREEN = result,
 * RED = the discount, PURPLE = the rule. Every bar and grid is drawn to scale (tests count the shaded cells).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow, esc = KL.svg.esc;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#2563eb', DBLUE = '#1d4ed8', ORANGE = '#ea580c', DORANGE = '#c2410c',
    GREEN = '#15803d', RED = '#dc2626', PURPLE = '#7c3aed', SOFTB = '#dbeafe', SOFTG = '#dcfce7', SOFTR = '#fee2e2', SOFTO = '#ffedd5';

  /* ---------- drawing kit ---------- */
  function tx(x, y, s, color, size, anchor) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 20) + '" font-weight="800" fill="' + (color || INK) + '">' + esc(String(s)) + '</text>';
  }
  function fw(n, d, size) { return Math.max(String(n).length, String(d).length) * size * 0.56 + 10; }
  /** Stacked fraction centred at cx, fraction bar at y. */
  function fr(cx, y, n, d, size, cn, cd) {
    var w = fw(n, d, size);
    return tx(cx, y - Math.round(size * 0.24), n, cn || INK, size) +
      '<line x1="' + (cx - w / 2) + '" y1="' + y + '" x2="' + (cx + w / 2) + '" y2="' + y + '" stroke="' + INK + '" stroke-width="' + Math.max(2.5, size / 10) + '" stroke-linecap="round"/>' +
      tx(cx, y + Math.round(size * 0.98), d, cd || cn || INK, size);
  }
  /** A row of fractions and signs centred at cx. parts: ['2','3'] for a fraction, a string for anything else. */
  function eq(cx, y, parts, size, color) {
    var ws = parts.map(function (p) { return typeof p === 'string' ? p.length * size * 0.56 + 14 : fw(p[0], p[1], size) + 10; });
    var total = ws.reduce(function (s, w) { return s + w; }, 0), x = cx - total / 2, out = '';
    parts.forEach(function (p, i) {
      var c = x + ws[i] / 2;
      out += typeof p === 'string' ? tx(c, y + Math.round(size * 0.36), p, color || INK, size) : fr(c, y, p[0], p[1], size, p[2] || color, p[3] || p[2] || color);
      x += ws[i];
    });
    return out;
  }
  /** rows × cols grid of square cells from (x, y); the first k cells (row by row) are shaded.
   *  Shaded cells carry class "pc-on", the others "pc-off" (tests count them). */
  function grid(x, y, cell, rows, cols, k, fill, stroke) {
    var s = '';
    for (var i = 0; i < rows * cols; i++) {
      var r = Math.floor(i / cols), c = i % cols, on = i < k;
      s += '<rect class="' + (on ? 'pc-on' : 'pc-off') + '" x="' + (x + c * cell) + '" y="' + (y + r * cell) + '" width="' + cell + '" height="' + cell +
        '" fill="' + (on ? fill : '#fff') + '" stroke="' + (on ? stroke : '#cbd5e1') + '" stroke-width="1.5"/>';
    }
    return s + '<rect x="' + x + '" y="' + y + '" width="' + cols * cell + '" height="' + rows * cell + '" fill="none" stroke="' + INK + '" stroke-width="2.5"/>';
  }
  /** A bar of n equal cells from x to x + w. fills/strokes/labels: one per cell. */
  function bar(x, y, w, hgt, fills, strokes, labels, lsize, lcolors) {
    var n = fills.length, cw = w / n, s = '';
    for (var i = 0; i < n; i++) {
      s += '<rect class="pc-seg" x="' + +(x + i * cw).toFixed(2) + '" y="' + y + '" width="' + +cw.toFixed(2) + '" height="' + hgt + '" fill="' + fills[i] + '" stroke="' + strokes[i] + '" stroke-width="2"/>';
      if (labels && labels[i]) s += tx(+(x + i * cw + cw / 2).toFixed(2), y + hgt / 2 + Math.round(lsize * 0.36), labels[i], lcolors[i], lsize);
    }
    return s + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + hgt + '" fill="none" stroke="' + INK + '" stroke-width="2.5"/>';
  }
  /** One plain bar piece (for money bars drawn to scale): data-value keeps the amount it stands for. */
  function piece(x, y, w, hgt, fill, stroke, value) {
    return '<rect class="pc-money" data-value="' + value + '" x="' + +x.toFixed(2) + '" y="' + y + '" width="' + +w.toFixed(2) + '" height="' + hgt + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>';
  }
  function bracket(x1, x2, y, up, color) {
    var m = (x1 + x2) / 2, k = up ? -9 : 9;
    return '<path d="M' + x1 + ',' + y + ' l0,' + k + ' L' + (m - 7) + ',' + (y + k) + ' l7,' + k + ' l7,' + (-k) + ' L' + x2 + ',' + (y + k) + ' l0,' + (-k) +
      '" fill="none" stroke="' + color + '" stroke-width="2.5" stroke-linejoin="round"/>';
  }
  function rep(n, v) { var a = []; for (var i = 0; i < n; i++) a.push(v); return a; }
  /** Pencil lying from x to x + len (tip on the right), 16 tall. */
  function pencil(x, y, len) {
    return '<rect x="' + x + '" y="' + y + '" width="' + (len - 16) + '" height="16" rx="2" fill="#facc15" stroke="#a16207" stroke-width="2"/>' +
      '<rect x="' + x + '" y="' + y + '" width="8" height="16" fill="#f9a8d4" stroke="#a16207" stroke-width="2"/>' +
      '<path d="M' + (x + len - 16) + ',' + y + ' L' + (x + len) + ',' + (y + 8) + ' L' + (x + len - 16) + ',' + (y + 16) + ' Z" fill="#fde68a" stroke="#a16207" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M' + (x + len - 5) + ',' + (y + 5.2) + ' L' + (x + len) + ',' + (y + 8) + ' L' + (x + len - 5) + ',' + (y + 10.8) + ' Z" fill="' + INK + '"/>';
  }
  /** Ruler from x to x + len, hgt tall, a tick every `step` px (a long one every 5th). */
  function ruler(x, y, len, hgt, step) {
    var s = '<rect x="' + x + '" y="' + y + '" width="' + len + '" height="' + hgt + '" rx="3" fill="#fef3c7" stroke="#a16207" stroke-width="2"/>';
    for (var i = 1, px = step; px < len - 0.5; i++, px = i * step) {
      s += '<line x1="' + +(x + px).toFixed(2) + '" y1="' + y + '" x2="' + +(x + px).toFixed(2) + '" y2="' + (y + (i % 5 ? hgt * 0.3 : hgt * 0.55)) + '" stroke="#a16207" stroke-width="1.5"/>';
    }
    return s;
  }
  function stick(x, y, len) {
    return '<rect x="' + x + '" y="' + y + '" width="' + len + '" height="14" rx="7" fill="#d6a46b" stroke="#7c4a1e" stroke-width="2"/>';
  }
  /** Price tag centred at (cx, cy), 112 × 56, with a hole on the left. */
  function tag(cx, cy, label, color, size) {
    return '<path d="M' + (cx - 56) + ',' + (cy - 14) + ' L' + (cx - 44) + ',' + (cy - 28) + ' L' + (cx + 56) + ',' + (cy - 28) + ' L' + (cx + 56) + ',' + (cy + 28) +
      ' L' + (cx - 44) + ',' + (cy + 28) + ' L' + (cx - 56) + ',' + (cy + 14) + ' Z" fill="#fff" stroke="' + color + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<circle cx="' + (cx - 45) + '" cy="' + cy + '" r="4" fill="#f8fafc" stroke="' + color + '" stroke-width="2"/>' +
      tx(cx + 8, cy + Math.round(size * 0.36), label, color, size);
  }
  function shirt(cx, y, fill) {
    return '<path d="M' + (cx - 14) + ',' + y + ' Q' + cx + ',' + (y + 12) + ' ' + (cx + 14) + ',' + y + ' L' + (cx + 40) + ',' + (y + 14) + ' L' + (cx + 32) + ',' + (y + 34) +
      ' L' + (cx + 24) + ',' + (y + 30) + ' L' + (cx + 24) + ',' + (y + 70) + ' L' + (cx - 24) + ',' + (y + 70) + ' L' + (cx - 24) + ',' + (y + 30) +
      ' L' + (cx - 32) + ',' + (y + 34) + ' L' + (cx - 40) + ',' + (y + 14) + ' Z" fill="' + (fill || '#93c5fd') + '" stroke="' + DBLUE + '" stroke-width="3" stroke-linejoin="round"/>';
  }

  /* ---------- the money example of the hook, drawn to scale: 360 px = 100 000 dong ---------- */
  var SHIRT = { price: 100000, m: 20 };
  SHIRT.off = SHIRT.price * SHIRT.m / 100;                 // 20 000
  SHIRT.down = SHIRT.price - SHIRT.off;                    // 80 000
  SHIRT.up = SHIRT.down * SHIRT.m / 100;                   // 16 000
  SHIRT.final = SHIRT.down + SHIRT.up;                     // 96 000
  SHIRT.gap = SHIRT.price - SHIRT.final;                   // 4 000
  var PX = 360 / SHIRT.price;                              // px per dong
  function money(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }

  /* ---------- figures ---------- */
  /* Hook: a shirt, 100 000 dong, down 20% then up 20% */
  var figHook = card(
    shirt(200, 8) +
    tag(60, 130, money(SHIRT.price), INK, 21) + tag(200, 130, '?', PURPLE, 28) + tag(340, 130, '?', PURPLE, 28) +
    arrow(119, 130, 142, 130, RED, 4) + arrow(259, 130, 282, 130, GREEN, 4) +
    tx(131, 95, '−20%', RED, 22) + tx(269, 95, '+20%', GREEN, 22) +
    T(200, 190, 'Giảm 20% rồi tăng 20% (đồng)', 'Down 20%, then up 20% (dong)', { size: 23, weight: 800, fill: INK }), 228);

  /* Chain 1: ratio = a divided by b; order matters; same unit */
  var picRatio = card(
    T(40, 30, 'Bút chì: 15 cm', 'Pencil: 15 cm', { size: 23, weight: 800, fill: DBLUE, anchor: 'start' }) + pencil(40, 64, 120) +
    ruler(40, 92, 240, 26, 8) + T(40, 150, 'Thước: 30 cm', 'Ruler: 30 cm', { size: 23, weight: 800, fill: DORANGE, anchor: 'start' }) +
    '<line x1="160" y1="64" x2="160" y2="126" stroke="' + PURPLE + '" stroke-width="2.5" stroke-dasharray="6 5"/>' +
    tx(337, 96, '15 : 30', PURPLE, 26) + tx(337, 142, '= 1/2', PURPLE, 30), 190);
  var picOrder = card(
    pencil(30, 30, 60) + ruler(30, 54, 120, 20, 4) + tx(282, 64, '15 : 30 = 1/2', DBLUE, 24) +
    ruler(30, 104, 120, 20, 4) + pencil(30, 134, 60) + tx(282, 140, '30 : 15 = 2', DORANGE, 24) +
    T(200, 192, 'Đổi thứ tự thì tỉ số khác', 'Swap the order, get another ratio', { size: 23, weight: 800, fill: INK }), 230);
  /* 3 px = 1 minute: 50 minutes = 150 px, 120 minutes = 360 px */
  var picTimes = card(
    T(20, 30, 'Bơi: 50 phút', 'Swimming: 50 min', { size: 23, weight: 800, fill: DBLUE, anchor: 'start' }) +
    '<rect class="pc-time" data-min="50" x="20" y="66" width="150" height="26" rx="4" fill="#93c5fd" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    T(20, 126, 'Đạp xe: 2 giờ = 120 phút', 'Cycling: 2 h = 120 min', { size: 23, weight: 800, fill: DORANGE, anchor: 'start' }) +
    '<rect class="pc-time" data-min="120" x="20" y="162" width="360" height="26" rx="4" fill="#fdba74" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
    tx(200, 232, '50 : 120 = 5/12', GREEN, 28), 250);

  /* Chain 2: percentage */
  var picGrid25 = card(
    grid(20, 20, 18, 10, 10, 25, '#93c5fd', BLUE) +
    fr(300, 92, '25', '100', 34, DBLUE, INK) + tx(300, 180, '= 25%', DBLUE, 36));
  var picClass = card(
    T(90, 34, '10 trong 40', '10 out of 40', { size: 23, weight: 800, fill: DBLUE }) +
    grid(20, 68, 14, 4, 10, 10, '#93c5fd', BLUE) +
    arrow(172, 96, 224, 96, MUTED, 4) +
    grid(240, 14, 13, 10, 10, 25, '#93c5fd', BLUE) +
    T(312, 172, '25 trong 100', '25 out of 100', { size: 23, weight: 800, fill: DBLUE }) +
    eq(114, 172, [['10', '40'], '· 100% = 25%'], 22, PURPLE), 214);
  var JUG_TOP = 40, JUG_BOT = 200, JUG_ML = 1500, JUG_WATER = 900;
  var jugY = function (ml) { return JUG_BOT - (JUG_BOT - JUG_TOP) * ml / JUG_ML; };
  var picJug = card(
    '<rect x="50" y="' + JUG_TOP + '" width="90" height="' + (JUG_BOT - JUG_TOP) + '" rx="6" fill="#f0f9ff" stroke="#0284c7" stroke-width="3"/>' +
    '<rect class="pc-water" data-ml="' + JUG_WATER + '" x="51.5" y="' + jugY(JUG_WATER) + '" width="87" height="' + (JUG_BOT - jugY(JUG_WATER) - 1.5) + '" fill="#7dd3fc"/>' +
    [500, 1000, 1500].map(function (ml) {
      return '<line x1="120" y1="' + jugY(ml) + '" x2="140" y2="' + jugY(ml) + '" stroke="#0369a1" stroke-width="2.5"/>' +
        tx(148, jugY(ml) + 7, money(ml), '#0369a1', 21, 'start');
    }).join('') +
    tx(95, 176, '900', '#075985', 21) +
    eq(302, 92, [['900', '1 500'], '· 100%'], 22, INK) + tx(302, 176, '= 60%', GREEN, 30) +
    T(200, 232, '1,5 l = 1 500 ml', '1.5 l = 1 500 ml', { size: 23, weight: 800, fill: INK }), 268);

  /* Chain 3: Bài toán 1, m% of a number */
  var picGrid20 = card(
    grid(14, 24, 16, 10, 10, 20, '#fca5a5', RED) +
    T(288, 44, '1 ô = 1 000 đồng', '1 cell = 1 000 dong', { size: 23, weight: 800, fill: INK }) +
    T(288, 106, '20 ô', '20 cells', { size: 24, weight: 800, fill: RED }) +
    T(288, 170, '20 000 đồng', '20 000 dong', { size: 24, weight: 800, fill: GREEN }));
  var picRule1 = card(
    T(200, 32, 'Muốn tìm m% của số a, ta tính', 'To find m% of a number a, work out', { size: 23, weight: 800, fill: INK }) +
    eq(200, 100, ['a ·', ['m', '100']], 30, PURPLE) +
    eq(200, 172, ['100 000 ·', ['20', '100'], '=', '20 000'], 22, INK));
  var picQuarter = card(
    tx(200, 24, '60', INK, 22) + bracket(20, 380, 52, true, INK) +
    bar(20, 58, 360, 44, [SOFTB, '#fff', '#fff', '#fff'], [BLUE, '#94a3b8', '#94a3b8', '#94a3b8'], ['15', '15', '15', '15'], 22, [DBLUE, MUTED, MUTED, MUTED]) +
    bracket(22, 108, 108, false, BLUE) + tx(65, 148, '25%', DBLUE, 22) + tx(262, 148, '25% = 25/100 = 1/4', PURPLE, 22) +
    eq(200, 188, ['60 ·', ['25', '100'], '= 15'], 22, GREEN), 222);

  /* Chain 4: why down 20% then up 20% does not come back (to scale) */
  var X0 = 20;
  var picDown = card(
    T(200, 26, '100 000 đồng, giảm 20%', '100 000 dong, 20% off', { size: 23, weight: 800, fill: INK }) +
    piece(X0, 58, SHIRT.down * PX, 40, SOFTG, GREEN, SHIRT.down) + piece(X0 + SHIRT.down * PX, 58, SHIRT.off * PX, 40, SOFTR, RED, SHIRT.off) +
    [1, 2, 3].map(function (i) { var x = +(X0 + i * SHIRT.off * PX).toFixed(2); return '<line x1="' + x + '" y1="58" x2="' + x + '" y2="98" stroke="' + GREEN + '" stroke-width="1.5" stroke-dasharray="4 4"/>'; }).join('') +
    tx(X0 + (SHIRT.down + SHIRT.off / 2) * PX + 4, 126, money(SHIRT.off), RED, 22) +
    bracket(X0 + 2, X0 + SHIRT.down * PX - 2, 106, false, GREEN) + tx(X0 + SHIRT.down * PX / 2, 144, money(SHIRT.down), GREEN, 24) +
    tx(200, 192, '100 000 − 20 000 = 80 000', INK, 22));
  var picUp = card(
    T(X0, 26, '80 000 đồng, tăng 20%', '80 000 dong, up 20%', { size: 23, weight: 800, fill: INK, anchor: 'start' }) +
    piece(X0, 58, SHIRT.down * PX, 40, SOFTG, GREEN, SHIRT.down) + piece(X0 + SHIRT.down * PX, 58, SHIRT.up * PX, 40, SOFTO, ORANGE, SHIRT.up) +
    [1, 2, 3, 4].map(function (i) { var x = +(X0 + i * SHIRT.up * PX).toFixed(2); return '<line x1="' + x + '" y1="58" x2="' + x + '" y2="98" stroke="' + GREEN + '" stroke-width="1.5" stroke-dasharray="4 4"/>'; }).join('') +
    '<line x1="' + (X0 + SHIRT.price * PX) + '" y1="48" x2="' + (X0 + SHIRT.price * PX) + '" y2="104" stroke="' + RED + '" stroke-width="2.5" stroke-dasharray="6 4"/>' +
    tx(392, 40, '100 000', RED, 22, 'end') +
    tx(X0 + (SHIRT.down + SHIRT.up / 2) * PX, 126, '16 000', DORANGE, 22) +
    tx(200, 162, '80 000 + 16 000 = 96 000', INK, 22) +
    T(200, 198, 'Vẫn thiếu 4 000 đồng', 'Still 4 000 dong short', { size: 23, weight: 800, fill: RED }), 236);
  var picCompare = card(
    T(X0, 24, '20% của 100 000', '20% of 100 000', { size: 23, weight: 800, fill: INK, anchor: 'start' }) +
    piece(X0, 58, SHIRT.down * PX, 34, '#fff', '#94a3b8', SHIRT.down) + piece(X0 + SHIRT.down * PX, 58, SHIRT.off * PX, 34, '#fca5a5', RED, SHIRT.off) +
    tx(X0 + SHIRT.down * PX - 10, 83, money(SHIRT.off), '#b91c1c', 22, 'end') +
    T(X0, 118, '20% của 80 000', '20% of 80 000', { size: 23, weight: 800, fill: INK, anchor: 'start' }) +
    piece(X0, 152, (SHIRT.down - SHIRT.up) * PX, 34, '#fff', '#94a3b8', SHIRT.down - SHIRT.up) + piece(X0 + (SHIRT.down - SHIRT.up) * PX, 152, SHIRT.up * PX, 34, '#fdba74', ORANGE, SHIRT.up) +
    tx(X0 + (SHIRT.down - SHIRT.up) * PX - 10, 177, money(SHIRT.up), DORANGE, 22, 'end') +
    tx(200, 220, '20 000 ≠ 16 000', PURPLE, 24), 236);

  /* Chain 5: Bài toán 2, find the number from m% of it (75 pages = 30% of a book) */
  var BOOK = { part: 75, m: 30 };
  BOOK.cells = BOOK.m / 10;               // 3 cells of 10%
  BOOK.cell = BOOK.part / BOOK.cells;     // 25 pages
  BOOK.whole = BOOK.part * 100 / BOOK.m;  // 250 pages
  var bookFills = rep(3, SOFTB).concat(rep(7, '#fff')), bookStrokes = rep(3, BLUE).concat(rep(7, '#94a3b8'));
  var picPart = card(
    T(200, 26, '75 trang = 30% cuốn sách', '75 pages = 30% of the book', { size: 23, weight: 800, fill: INK }) +
    bar(20, 72, 360, 44, bookFills, bookStrokes, ['25', '25', '25'], 21, rep(3, DBLUE)) +
    bracket(22, 126, 122, false, BLUE) + tx(74, 164, '30% = 75', DBLUE, 22) + T(270, 162, '1 ô = 10%', '1 cell = 10%', { size: 23, weight: 800, fill: MUTED }) +
    tx(200, 222, '75 : 3 = 25', PURPLE, 24), 238);
  var picWhole = card(
    T(200, 26, '100% = 10 ô', '100% = 10 cells', { size: 23, weight: 800, fill: INK }) +
    bracket(22, 378, 78, true, INK) +
    bar(20, 86, 360, 44, rep(3, SOFTB).concat(rep(7, SOFTG)), rep(3, BLUE).concat(rep(7, GREEN)), rep(10, '25'), 21, rep(3, DBLUE).concat(rep(7, GREEN))) +
    tx(200, 170, '10 · 25 = 250', GREEN, 28) +
    T(200, 206, 'Cuốn sách dày 250 trang', 'The book has 250 pages', { size: 23, weight: 800, fill: INK }), 244);
  var picRule2 = card(
    T(200, 32, 'Biết m% của một số là b, tính', 'If m% of a number is b, work out', { size: 23, weight: 800, fill: INK }) +
    eq(200, 100, ['b :', ['m', '100']], 30, PURPLE) +
    eq(200, 172, ['75 :', ['30', '100'], '= 250'], 22, INK));

  /* Apply: a pair of shoes, list price 250 000 dong, 20% off */
  var figShoe = card(
    '<path d="M40,150 L40,96 Q62,90 78,104 L118,124 Q168,128 186,146 L186,150 Z" fill="#fca5a5" stroke="#b91c1c" stroke-width="3" stroke-linejoin="round"/>' +
    '<rect x="36" y="150" width="154" height="14" rx="6" fill="#fff" stroke="#64748b" stroke-width="3"/>' +
    '<path d="M74,108 l14,-6 M86,114 l14,-6 M98,120 l14,-6" stroke="#fff" stroke-width="3" stroke-linecap="round"/>' +
    '<rect x="214" y="88" width="166" height="60" rx="12" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' +
    tx(297, 127, '250 000', INK, 26) +
    '<circle cx="340" cy="44" r="36" fill="' + RED + '"/>' + tx(340, 52, '−20%', '#fff', 22) +
    T(200, 192, 'Giá niêm yết (đồng)', 'List price (dong)', { size: 23, weight: 800, fill: INK }), 230);
  var picShoeBar = card(
    '<path d="M30,78 L30,36 Q48,28 58,42 L88,60 Q128,62 136,78 Z" fill="#fca5a5" stroke="#b91c1c" stroke-width="3" stroke-linejoin="round"/>' +
    '<rect x="24" y="78" width="118" height="12" rx="5" fill="#fff" stroke="#64748b" stroke-width="3"/>' +
    '<rect x="196" y="34" width="180" height="56" rx="10" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + tx(286, 71, '250 000', INK, 26) +
    '<rect x="20" y="116" width="288" height="44" fill="' + SOFTG + '" stroke="' + GREEN + '" stroke-width="3"/>' +
    '<rect x="308" y="116" width="72" height="44" fill="' + SOFTR + '" stroke="' + RED + '" stroke-width="3"/>' +
    tx(164, 148, '?', GREEN, 28) + tx(344, 146, '20%', RED, 24) +
    T(164, 188, 'phải trả (đồng)', 'to pay (dong)', { size: 23, weight: 800, fill: GREEN }) + T(340, 188, 'giảm', 'off', { size: 23, weight: 800, fill: RED }), 226);

  /* Practice: 20 equal cells, 8 shaded */
  var figTwenty = '<svg viewBox="0 0 400 190" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="190" rx="16" fill="#f8fafc"/>' +
    grid(110, 23, 36, 4, 5, 8, '#86efac', GREEN) + '</svg>';

  /* Summary map */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 580" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="580" rx="16" fill="#f8fafc"/>';
    s += '<path d="M200,120 L102,142 M200,120 L298,142 M200,120 L200,358" stroke="#cbd5e1" stroke-width="4" fill="none"/>';
    s += '<rect x="86" y="8" width="228" height="118" rx="22" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="3"/>';
    s += T(200, 34, 'Tỉ số phần trăm', 'Percentage', { size: 23, weight: 800, fill: PURPLE });
    s += eq(200, 90, [['a', 'b'], '· 100%'], 24, '#4c1d95');
    function cell(x, y, title, inner) {
      return '<rect x="' + x + '" y="' + y + '" width="186" height="210" rx="18" fill="#fff" stroke="#94a3b8" stroke-width="2.5"/>' +
        T(x + 93, y + 28, title[0], title[1], { size: 23, weight: 800, fill: INK }) + inner;
    }
    s += cell(8, 142, ['Tỉ số', 'Ratio'],
      tx(101, 230, 'a : b', PURPLE, 28) +
      T(101, 268, '50 phút, 2 giờ', '50 min, 2 h', { size: 23, weight: 800, fill: MUTED }) +
      tx(101, 330, '50 : 120 = 5/12', GREEN, 21));
    s += cell(206, 142, ['Phần trăm', 'Percent'],
      grid(244, 204, 11, 10, 10, 25, '#93c5fd', BLUE) + tx(299, 341, '25/100 = 25%', DBLUE, 22));
    s += cell(8, 362, ['Tìm m% của a', 'Find m% of a'],
      eq(101, 454, ['a ·', ['m', '100']], 26, PURPLE) +
      T(101, 508, '25% của 60', '25% of 60', { size: 23, weight: 800, fill: MUTED }) +
      tx(101, 562, '= 15', GREEN, 24));
    s += cell(206, 362, ['Tìm số từ m%', 'Number from m%'],
      eq(299, 454, ['b :', ['m', '100']], 26, PURPLE) +
      T(299, 508, '30% là 75', '30% is 75', { size: 23, weight: 800, fill: MUTED }) +
      tx(299, 562, '100% = 250', GREEN, 22));
    return s + '</svg>';
  })();

  /* ---------- Added 12/12/2026 (idea only from Illustrative Mathematics 6–8, v3, Grade 6 Unit 3 "Unit Rates and Percentages", CC BY 4.0; words and pictures our own) ---------- */
  /* why, after the "real" callout: a double number line. Both lines run x = 50..350, 75 px a step, so 0, 30, 60, 90, 120 books sit
   * exactly over 0%, 25%, 50%, 75%, 100% (120 books = 100%). The pair 90 / 75% is boxed in green (x = 243..307). */
  var picDoubleLine = (function () {
    var X = [50, 125, 200, 275, 350], BOOKS = [0, 30, 60, 90, 120], PCT = [0, 25, 50, 75, 100], s = '';
    s += '<rect class="pc-hi" x="243" y="62" width="64" height="142" rx="10" fill="' + SOFTG + '" fill-opacity="0.45" stroke="' + GREEN + '" stroke-width="3"/>';
    s += '<line x1="50" y1="102" x2="350" y2="102" stroke="' + BLUE + '" stroke-width="3"/>' + '<line x1="50" y1="164" x2="350" y2="164" stroke="' + ORANGE + '" stroke-width="3"/>';
    X.forEach(function (x, i) {
      s += '<line class="pc-pair" x1="' + x + '" y1="102" x2="' + x + '" y2="164" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 5" data-books="' + BOOKS[i] + '" data-pct="' + PCT[i] + '"/>' +
        '<line x1="' + x + '" y1="94" x2="' + x + '" y2="110" stroke="' + BLUE + '" stroke-width="3"/>' + '<line x1="' + x + '" y1="156" x2="' + x + '" y2="172" stroke="' + ORANGE + '" stroke-width="3"/>' +
        tx(x, 86, BOOKS[i], DBLUE, 21) + tx(x, 195, PCT[i] + '%', DORANGE, 21);
    });
    s += T(14, 28, 'Số sách', 'Books', { size: 23, weight: 800, fill: DBLUE, anchor: 'start' }) +
      T(14, 232, 'Phần trăm', 'Percent', { size: 23, weight: 800, fill: DORANGE, anchor: 'start' });
    return card(s, 270);
  })();
  /* practice, after p-whole: the known case (14 members = 25% -> 56 members, grey), the change 25% -> 20% (orange badge), and the
   * new case ending in "?" (blue). The answer 70 is not written. */
  var picWhole30 = card(T(200, 42, '14 bạn = 25% → 56 bạn', '14 members = 25% → 56 members', { size: 23, weight: 800, fill: MUTED }) +
    '<rect x="124" y="92" width="152" height="38" rx="19" fill="' + SOFTO + '" stroke="' + ORANGE + '" stroke-width="3"/>' + tx(200, 119, '25% → 20%', DORANGE, 22) +
    T(200, 164, '14 bạn = 20% → ? bạn', '14 members = 20% → ? members', { size: 23, weight: 800, fill: DBLUE }));

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  KL.registerLesson({
    id: 'm6-percent',
    version: 5,
    minutes: 30,
    summary: q('Áo giảm 20% rồi tăng lại 20%, giá có về như cũ không? Tỉ số phần trăm sẽ trả lời.', 'A shirt goes 20% down, then 20% up. Is it back to the old price? Percentages give the answer.'),

    terms: [
      { vi: 'tỉ số', en: 'ratio', note: q('tỉ số của a và b (b ≠ 0) là thương a : b, còn viết a/b', 'the ratio of a to b (b not 0) is the quotient a : b, also written a/b') },
      { vi: 'tỉ số phần trăm', en: 'percentage', note: q('tỉ số phần trăm của a và b là a/b · 100%', 'the percentage of a out of b is a/b · 100%') },
      { vi: 'phần trăm (%)', en: 'percent (%)', note: q('m% nghĩa là m/100, tức m phần trong 100 phần bằng nhau', 'm% means m/100: m parts out of 100 equal parts') },
      { vi: 'giá trị phần trăm của một số', en: 'a percentage of a number', note: q('m% của số a là a · m/100', 'm% of a number a is a · m/100') },
      { vi: 'cùng đơn vị đo', en: 'the same unit', note: q('hai đại lượng cùng loại phải đổi về cùng đơn vị trước khi lập tỉ số', 'change two quantities of the same kind to the same unit before writing their ratio') },
      { vi: 'giá niêm yết', en: 'list price' },
      { vi: 'giảm giá', en: 'discount' },
      { vi: 'lãi suất', en: 'interest rate', note: q('tỉ số phần trăm của tiền lãi sau một năm và tiền gửi', 'the percentage of the interest after one year out of the money deposited') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Toán Trực Quan', verified: '2026-12-16',
        title: { vi: 'Tính giá áo sau giảm 20% bằng 3 cách trực quan', en: '3 visual ways to calculate a 20% discount price' },
        url: 'https://www.youtube.com/watch?v=iGOIs-kQnOI' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Cách tính tỉ số và tỉ số phần trăm hai số', en: 'How to find ratios and percentages of two numbers' },
        url: 'https://www.youtube.com/watch?v=ujVLVxe_lEQ' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Tìm m% của một số và tìm số biết m% của nó', en: 'Find m% of a number and find the whole from m%' },
        url: 'https://www.youtube.com/watch?v=fxFI-FU9UxE' },
      { kind: 'search', lang: 'en', source: 'Khan Academy',
        title: q('Phần trăm của một số (tiếng Anh)', 'Finding a percent of a number'),
        url: search('khan academy finding a percent of a number') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Vì sao giảm 20% rồi tăng 20% không về giá cũ (tiếng Anh)', 'Why 20% down then 20% up is not the same price'),
        url: search('percent decrease then increase same percent not original price') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: q('Chiếc áo giá 100 000 đồng. Tuần này cửa hàng giảm giá 20%. Tuần sau, cửa hàng tăng giá chiếc áo đó lên 20%.', 'A shirt costs 100 000 dong. This week the shop takes 20% off. Next week the shop puts the price of that shirt up by 20%.'),
        figure: { svg: figHook,
          alt: q('Mác giá 100 000 đồng, mũi tên giảm 20% tới mác giá chưa biết, rồi mũi tên tăng 20% tới mác giá chưa biết.', 'A price tag of 100 000 dong, an arrow for 20% off to an unknown price, then an arrow for 20% up to another unknown price.') },
        prompt: q('Sau hai lần đổi giá, chiếc áo giá bao nhiêu?', 'After the two changes, what does the shirt cost?'),
        options: [
          { text: q('Đúng 100 000 đồng như cũ', 'Exactly 100 000 dong again') },
          { text: q('Cao hơn 100 000 đồng', 'More than 100 000 dong') },
          { text: q('Thấp hơn 100 000 đồng', 'Less than 100 000 dong') }
        ],
        answer: 2,
        reveal: q('Thấp hơn, chỉ còn 96 000 đồng. Lần giảm, 20% của 100 000 là 20 000 nên còn 80 000. Lần tăng, 20% của 80 000 chỉ là 16 000.\nHai lần “20%” tính trên **hai số khác nhau**, nên không bù được cho nhau.', 'Less: only 96 000 dong. Going down, 20% of 100 000 is 20 000, leaving 80 000. Going up, 20% of 80 000 is only 16 000.\nThe two “20%” are taken of **two different numbers**, so they do not cancel out.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('Ở **Lưới trăm ô**, con chọn phần trăm và số a. Ở **Giảm giá**, con chọn giá và phần trăm giảm. Con đoán trước, máy mới cho xem kết quả.', 'In **Hundred grid**, choose a percent and a number a. In **Discount**, choose a price and a percent off. Predict first; only then does the lab show the result.'),
        widget: 'm6-percent/percent-lab',
        tasks: [
          { id: 'grid', auto: true, text: q('Ở Lưới trăm ô, chọn 25% của 100. Đoán xem kết quả ít hơn, bằng hay nhiều hơn một nửa của 100, rồi bấm Kiểm tra dự đoán.', 'In Hundred grid, choose 25% of 100. Predict whether it is less than, equal to or more than half of 100, then press Check prediction.') },
          { id: 'of', auto: true, text: q('Ở Lưới trăm ô, chọn 25% của 60. Đoán xem kết quả ít hơn, bằng hay nhiều hơn một nửa của 60, rồi bấm Kiểm tra dự đoán.', 'In Hundred grid, choose 25% of 60. Predict whether it is less than, equal to or more than half of 60, then press Check prediction.') },
          { id: 'sale', auto: true, text: q('Sang Giảm giá, chọn 100 000 đồng giảm 20%. Đoán số tiền còn phải trả rồi bấm Kiểm tra dự đoán.', 'Go to Discount and choose 100 000 dong with 20% off. Predict the amount left to pay, then press Check prediction.') },
          { id: 'back', auto: true, text: q('Bấm “Tăng lại 20%”. Đoán giá cuối thấp hơn, bằng hay cao hơn giá cũ, rồi bấm Kiểm tra dự đoán.', 'Press “Back up 20%”. Predict whether the final price is lower than, equal to or higher than the old price, then press Check prediction.') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: q('Muốn hiểu vì sao giá áo không về như cũ, ta bắt đầu từ cách so sánh hai số bằng phép chia: **tỉ số**.', 'To see why the shirt price does not come back, start with comparing two numbers by dividing: the **ratio**.') },
          { type: 'chain', title: q('Tỉ số: so sánh hai số bằng phép chia', 'Ratio: compare two numbers by dividing'), items: [
            { svg: picRatio, alt: q('Bút chì dài 15 cm nằm trên thước dài 30 cm; bút chì dài đúng nửa thước. 15 : 30 = 1/2.', 'A 15 cm pencil above a 30 cm ruler; the pencil is exactly half the ruler. 15 : 30 = 1/2.'),
              text: q('**Tỉ số** của a và b (b ≠ 0) là thương a : b. Bút chì so với thước: 15 : 30 = 1/2.', 'The **ratio** of a to b (b not 0) is the quotient a : b. Pencil to ruler: 15 : 30 = 1/2.') },
            { svg: picOrder, alt: q('Bút chì so với thước: 15 : 30 = 1/2. Thước so với bút chì: 30 : 15 = 2.', 'Pencil to ruler: 15 : 30 = 1/2. Ruler to pencil: 30 : 15 = 2.'),
              text: q('Thứ tự rất quan trọng. Thước so với bút chì là 30 : 15 = 2, khác 1/2.', 'The order matters. Ruler to pencil is 30 : 15 = 2, not 1/2.') },
            { svg: picTimes, alt: q('Thanh 50 phút bơi ngắn hơn thanh 120 phút đạp xe, vẽ đúng tỉ lệ. 50 : 120 = 5/12.', 'A 50-minute swimming bar and a longer 120-minute cycling bar, drawn to scale. 50 : 120 = 5/12.'),
              text: q('Lan bơi 50 phút, đạp xe 2 giờ. Đổi 2 giờ = 120 phút rồi mới chia: 50 : 120 = 5/12.', 'Lan swims for 50 minutes and cycles for 2 hours. Change 2 hours to 120 minutes first: 50 : 120 = 5/12.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Tỉ số của 50 phút và 2 giờ là 50 : 2 = 25.”** Sai. 25 nghĩa là bơi lâu gấp 25 lần đạp xe. Hai đại lượng cùng loại phải **cùng đơn vị**: 50 : 120 = 5/12.', '**“The ratio of 50 minutes to 2 hours is 50 : 2 = 25.”** Wrong. 25 would mean the swim lasted 25 times as long as the ride. Two quantities of the same kind need **the same unit**: 50 : 120 = 5/12.') },
          { type: 'chain', title: q('Tỉ số phần trăm: so với 100', 'Percentage: compare with 100'), items: [
            { svg: picGrid25, alt: q('Lưới 10 × 10 ô, tô 25 ô. 25/100 = 25%.', 'A 10 × 10 grid with 25 cells shaded. 25/100 = 25%.'),
              text: q('25% đọc là “hai mươi lăm phần trăm”, nghĩa là 25 phần trong 100 phần bằng nhau: 25% = 25/100.', '25% reads “twenty-five percent”: 25 parts out of 100 equal parts, so 25% = 25/100.') },
            { svg: picClass, alt: q('Lớp 40 bạn vẽ thành 40 ô, tô 10 ô. Lưới 100 ô tô 25 ô, phần tô bằng nhau. 10/40 · 100% = 25%.', 'A class of 40 drawn as 40 cells with 10 shaded. A 100-cell grid with 25 shaded covers the same share. 10/40 · 100% = 25%.'),
              text: q('Có 10 trong 40 bạn đeo kính. **Tỉ số phần trăm** của a và b là a/b · 100%: 10/40 · 100% = 25%.', '10 of the 40 pupils wear glasses. The **percentage** of a out of b is a/b · 100%: 10/40 · 100% = 25%.') },
            { svg: picJug, alt: q('Bình chia vạch 1 500 ml đang chứa 900 ml nước. 1,5 l = 1 500 ml. 900/1 500 · 100% = 60%.', 'A jug marked up to 1 500 ml holds 900 ml of water. 1.5 l = 1 500 ml. 900/1 500 · 100% = 60%.'),
              text: q('Bình 1,5 l chứa 900 ml nước. Đổi 1,5 l = 1 500 ml rồi mới tính: 900/1 500 · 100% = 60%.', 'A 1.5 l jug holds 900 ml of water. Change 1.5 l to 1 500 ml first: 900/1 500 · 100% = 60%.') }
          ] },
          { type: 'check', question: { id: 'c-bike', type: 'mcq',
            prompt: q('Lớp 6A có 40 bạn, 30 bạn đi xe đạp đến trường. Số bạn đi xe đạp chiếm bao nhiêu phần trăm?', 'Class 6A has 40 pupils; 30 cycle to school. What percentage of the class cycles?'),
            options: [
              { text: q('75%', '75%'), correct: true, feedback: q('Đúng. 30/40 · 100% = 75%. Ba phần tư lớp đi xe đạp.', 'Right. 30/40 · 100% = 75%. Three quarters of the class cycle.') },
              { text: q('30%', '30%'), feedback: q('30 là số bạn, chưa phải phần trăm. Phải chia 30 cho 40 rồi nhân 100%.', '30 is the number of pupils, not a percentage. Divide 30 by 40, then multiply by 100%.') },
              { text: q('10%', '10%'), feedback: q('10 là hiệu 40 − 30. Tỉ số so sánh bằng phép chia, không bằng phép trừ.', '10 is the difference 40 − 30. A ratio compares by dividing, not subtracting.') },
              { text: q('Khoảng 133%', 'About 133%'), feedback: q('Con đã lấy 40 : 30, đảo thứ tự. Số bạn đi xe đạp đứng trước: 30 : 40.', 'You worked out 40 ÷ 30, the wrong way round. The cyclists come first: 30 ÷ 40.') }
            ],
            explain: q('Tỉ số phần trăm của a và b là a/b · 100%, a là phần cần so, b là cả.', 'The percentage of a out of b is a/b · 100%: a is the part, b is the whole.') } },
          { type: 'chain', title: q('Bài toán 1: tìm giá trị phần trăm của một số', 'Problem 1: find a percentage of a number'), items: [
            { svg: picGrid20, alt: q('Lưới 100 ô là 100 000 đồng, mỗi ô 1 000 đồng. 20 ô tô đỏ là 20 000 đồng.', 'A 100-cell grid is 100 000 dong, 1 000 dong per cell. 20 red cells are 20 000 dong.'),
              text: q('Coi 100 000 đồng là 100 ô, mỗi ô 1 000 đồng. 20% là 20 ô, tức 20 000 đồng.', 'Think of 100 000 dong as 100 cells of 1 000 dong. 20% is 20 cells: 20 000 dong.') },
            { svg: picRule1, alt: q('m% của số a là a · m/100. Ví dụ 20% của 100 000 là 20 000.', 'm% of a number a is a · m/100. For example 20% of 100 000 is 20 000.'),
              text: q('Muốn tìm m% của số a, ta tính **a · m/100**.', 'To find m% of a number a, work out **a · m/100**.') },
            { svg: picQuarter, alt: q('Thanh 60 chia 4 phần bằng nhau, mỗi phần 15. 25% = 1/4, nên 25% của 60 là 15.', 'A bar of 60 cut into 4 equal parts of 15. 25% = 1/4, so 25% of 60 is 15.'),
              text: q('25% = 1/4, nên 25% của 60 là 60 · 25/100 = 15, một phần tư của 60.', '25% = 1/4, so 25% of 60 is 60 · 25/100 = 15, a quarter of 60.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“25% của 60 là 60 : 25 = 2,4.”** Sai. 25% là 25/100, phải nhân: 60 · 25/100 = 15. Một phần tư của 60 không thể chỉ là 2,4.', '**“25% of 60 is 60 ÷ 25 = 2.4.”** Wrong. 25% is 25/100, so multiply: 60 · 25/100 = 15. A quarter of 60 cannot be just 2.4.') },
          { type: 'chain', title: q('Vì sao giá áo không về 100 000 đồng?', 'Why does the shirt not go back to 100 000 dong?'), items: [
            { svg: picDown, alt: q('Thanh 100 000 đồng chia 5 phần, phần cuối 20 000 đồng tô đỏ bị bớt đi. Còn 80 000 đồng.', 'A bar of 100 000 dong in 5 parts; the last part, 20 000 dong, is red and taken off. 80 000 dong is left.'),
              text: q('Giảm 20%: 20% của 100 000 là 20 000 đồng. Áo còn 80 000 đồng.', '20% off: 20% of 100 000 is 20 000 dong. The shirt now costs 80 000 dong.') },
            { svg: picUp, alt: q('Thanh 80 000 đồng thêm một phần 16 000 đồng màu cam, được 96 000 đồng, chưa chạm vạch 100 000.', 'An 80 000 dong bar gets an orange part of 16 000 dong, making 96 000 dong, short of the 100 000 line.'),
              text: q('Tăng 20%: lần này 20% tính trên 80 000, chỉ được 16 000 đồng. Giá mới 96 000 đồng.', '20% up: this time 20% is taken of 80 000, only 16 000 dong. The new price is 96 000 dong.') },
            { svg: picCompare, alt: q('Hai thanh vẽ cùng tỉ lệ: 20% của 100 000 là 20 000, dài hơn 20% của 80 000 là 16 000.', 'Two bars to the same scale: 20% of 100 000 is 20 000, longer than 20% of 80 000, which is 16 000.'),
              text: q('Cùng là 20% nhưng của hai số khác nhau: 20 000 ≠ 16 000.', 'Both are 20%, but of two different numbers: 20 000 ≠ 16 000.') }
          ] },
          { type: 'chain', title: q('Bài toán 2: tìm một số khi biết giá trị phần trăm của nó', 'Problem 2: find a number from a percentage of it'), items: [
            { svg: picPart, alt: q('Thanh 10 ô, mỗi ô 10%. 3 ô đầu là 75 trang, mỗi ô 25 trang.', 'A bar of 10 cells, each 10%. The first 3 cells are 75 pages, so each cell is 25 pages.'),
              text: q('Đọc được 75 trang, bằng 30% cuốn sách. 30% là 3 ô 10%, nên mỗi ô là 75 : 3 = 25 trang.', 'You have read 75 pages, 30% of the book. 30% is 3 cells of 10%, so one cell is 75 ÷ 3 = 25 pages.') },
            { svg: picWhole, alt: q('Cả 10 ô đều là 25 trang. 10 · 25 = 250 trang.', 'All 10 cells are 25 pages. 10 · 25 = 250 pages.'),
              text: q('Cả cuốn sách là 100%, tức 10 ô: 10 · 25 = 250 trang.', 'The whole book is 100%, that is 10 cells: 10 · 25 = 250 pages.') },
            { svg: picRule2, alt: q('Biết m% của một số là b thì số đó là b : m/100. Ví dụ 75 : 30/100 = 250.', 'If m% of a number is b, the number is b ÷ m/100. For example 75 ÷ 30/100 = 250.'),
              text: q('Muốn tìm một số khi biết m% của số đó là b, ta tính **b : m/100**.', 'To find a number when m% of it is b, work out **b ÷ m/100**.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Biết 30% cuốn sách là 75 trang thì cả cuốn là 75 · 30/100 = 22,5 trang.”** Sai. Đó là 30% của 75. Cả cuốn phải nhiều hơn 75 trang: 75 : 30/100 = 250.', '**“30% of a book is 75 pages, so the book is 75 · 30/100 = 22.5 pages.”** Wrong. That is 30% of 75. The whole book must be more than 75 pages: 75 ÷ 30/100 = 250.') },
          { type: 'check', question: { id: 'c-gift', type: 'mcq',
            prompt: q('Lan để dành 42 000 đồng, bằng 15% số tiền mừng tuổi. Lan được mừng tuổi bao nhiêu?', 'Lan saved 42 000 dong, which is 15% of her New Year money. How much New Year money did she get?'),
            options: [
              { text: q('280 000 đồng', '280 000 dong'), correct: true, feedback: q('Đúng. 42 000 : 15/100 = 42 000 · 100 : 15 = 280 000. Thử lại: 15% của 280 000 là 42 000.', 'Right. 42 000 ÷ 15/100 = 42 000 · 100 ÷ 15 = 280 000. Check: 15% of 280 000 is 42 000.') },
              { text: q('6 300 đồng', '6 300 dong'), feedback: q('Đó là 15% của 42 000. Ở đây 42 000 mới là phần, cần tìm cả.', 'That is 15% of 42 000. Here 42 000 is the part; you need the whole.') },
              { text: q('2 800 đồng', '2 800 dong'), feedback: q('42 000 : 15 = 2 800 mới là 1%. Cả là 100%, còn phải nhân 100.', '42 000 ÷ 15 = 2 800 is only 1%. The whole is 100%, so multiply by 100.') },
              { text: q('420 000 đồng', '420 000 dong'), feedback: q('Nhân 42 000 với 10 là coi 42 000 như 10%. Nhưng 42 000 là 15%.', 'Multiplying 42 000 by 10 treats it as 10%. But 42 000 is 15%.') }
            ],
            explain: q('Biết m% của một số là b, số đó là b : m/100. Kết quả phải lớn hơn b khi m < 100.', 'If m% of a number is b, the number is b ÷ m/100. It must be bigger than b when m < 100.') } },
          { type: 'callout', kind: 'real', text: q('Giả sử ngân hàng có lãi suất 5% một năm. Gửi 2 000 000 đồng thì sau một năm tiền lãi là 5% của 2 000 000, tức 100 000 đồng.', 'Suppose a bank pays 5% interest a year. Deposit 2 000 000 dong and after one year the interest is 5% of 2 000 000, that is 100 000 dong.') },
          /* Added 12/12/2026 (idea only from Illustrative Mathematics 6–8, v3, Grade 6 Unit 3 "Unit Rates and Percentages", CC BY 4.0; words and pictures our own) */
          { type: 'figure', id: 'm6-pc-chain-doubleline', svg: picDoubleLine,
            alt: q('Hai tia số song song: tia trên ghi số sách 0, 30, 60, 90, 120; tia dưới ghi 0%, 25%, 50%, 75%, 100%; cặp 90 và 75% được khoanh nổi bật.', 'Two parallel number lines: top shows books 0, 30, 60, 90, 120; bottom shows 0%, 25%, 50%, 75%, 100%, with 90 and 75% highlighted.'),
            caption: q('Trục số đôi: 120 cuốn sách là 100%, nên 25%, 50%, 75% là 30, 60, 90 cuốn.', 'Double number line: 120 books is 100%, so 25%, 50%, and 75% are 30, 60, and 90 books.') }
        ]

      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ: tỉ số phần trăm a/b · 100% ở giữa, bốn nhánh: tỉ số a : b cùng đơn vị (50 phút và 2 giờ: 50 : 120 = 5/12); lưới 100 ô tô 25 ô là 25%; m% của a là a · m/100 (25% của 60 là 15); biết m% của số là b thì số đó là b : m/100 (30% là 75 thì cả số là 250).', 'Map: the percentage a/b · 100% in the middle with four branches: the ratio a : b in the same unit (50 minutes and 2 hours: 50 : 120 = 5/12); a 100-cell grid with 25 shaded is 25%; m% of a is a · m/100 (25% of 60 is 15); if m% of a number is b, the number is b ÷ m/100 (30% is 75, so the whole is 250).'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        links: [
          { lesson: 'm5-decimals', note: q('Phần trăm là phân số thập phân có mẫu 100: 25% = 25/100 = 0,25.', 'A percent is a decimal fraction over 100: 25% = 25/100 = 0.25.') },
          { lesson: 'm7-proportion', note: q('Lên lớp 7, hai tỉ số bằng nhau lập thành tỉ lệ thức, như 15 : 30 = 1 : 2.', 'In grade 7, two equal ratios form a proportion, such as 15 : 30 = 1 : 2.') }
        ],
        keyPoints: [
          { svg: picRatio, alt: q('15 : 30 = 1/2.', '15 : 30 = 1/2.'), text: q('Tỉ số a : b là thương của a chia cho b.', 'The ratio a : b is a divided by b.') },
          { svg: picTimes, alt: q('50 phút và 2 giờ: 50 : 120 = 5/12.', '50 minutes and 2 hours: 50 : 120 = 5/12.'), text: q('Hai đại lượng cùng loại phải đổi về cùng đơn vị.', 'Change two quantities of one kind to the same unit.') },
          { svg: picGrid25, alt: q('25 ô trong 100 ô là 25%.', '25 cells out of 100 is 25%.'), text: q('m% là m phần trong 100 phần bằng nhau.', 'm% is m parts out of 100 equal parts.') },
          { svg: picClass, alt: q('10/40 · 100% = 25%.', '10/40 · 100% = 25%.'), text: q('Tỉ số phần trăm của a và b là a/b · 100%.', 'The percentage of a out of b is a/b · 100%.') },
          { svg: picRule1, alt: q('m% của a là a · m/100.', 'm% of a is a · m/100.'), text: q('m% của số a: tính a · m/100.', 'm% of a number a: work out a · m/100.') },
          { svg: picRule2, alt: q('Biết m% của số là b: số đó là b : m/100.', 'If m% of a number is b, it is b ÷ m/100.'), text: q('Biết m% của một số là b: tính b : m/100.', 'If m% of a number is b: work out b ÷ m/100.') }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-order', type: 'mcq', kind: 'explain',
            prompt: q('Hộp có 6 bút đỏ và 9 bút xanh. Tỉ số của số bút đỏ và số bút xanh là bao nhiêu?', 'A box has 6 red pens and 9 blue pens. What is the ratio of red pens to blue pens?'),
            options: [
              { text: q('2/3', '2/3'), correct: true, feedback: q('Đúng. 6 : 9 = 6/9, rút gọn được 2/3.', 'Right. 6 : 9 = 6/9, which simplifies to 2/3.') },
              { text: q('3/2', '3/2'), feedback: q('Đây là 9 : 6, bút xanh so với bút đỏ. Tỉ số của a và b là a : b, số đứng trước đem chia.', 'This is 9 : 6, blue to red. The ratio of a to b is a : b; the first number is the one divided.') },
              { text: q('2/5', '2/5'), feedback: q('6/15 = 2/5 là so bút đỏ với cả hộp 15 bút. Đề hỏi so với số bút xanh.', '6/15 = 2/5 compares red pens with all 15 pens. The question compares them with blue pens.') },
              { text: q('3', '3'), feedback: q('3 là hiệu 9 − 6. Tỉ số so sánh bằng phép chia, không bằng phép trừ.', '3 is the difference 9 − 6. A ratio compares by dividing, not subtracting.') }
            ],
            explain: q('Tỉ số của a và b là a : b. Giữ đúng thứ tự đề cho, rồi rút gọn như phân số.', 'The ratio of a to b is a : b. Keep the order given, then simplify like a fraction.') },

          { id: 'p-units', type: 'mcq', kind: 'find-error',
            prompt: q('Minh viết: “Tỉ số độ dài của thước 30 cm và cây gậy 2 m là 30 : 2 = 15.” Minh sai ở đâu?', 'Minh writes: “The ratio of a 30 cm ruler to a 2 m stick is 30 : 2 = 15.” What is wrong?'),
            options: [
              { text: q('Chưa đổi 2 m ra 200 cm', '2 m was not changed to 200 cm'), correct: true, feedback: q('Đúng. Hai độ dài phải cùng đơn vị: 30 : 200 = 3/20. Thước ngắn hơn gậy nên tỉ số phải bé hơn 1.', 'Right. Both lengths need the same unit: 30 : 200 = 3/20. The ruler is shorter, so the ratio must be less than 1.') },
              { text: q('Phải lấy 2 : 30 mới đúng', 'It should be 2 : 30 instead'), feedback: q('Đổi thứ tự là tính tỉ số của gậy và thước, khác câu hỏi. Con so hai số đo trong đề.', 'Swapping gives the ratio of the stick to the ruler, a different question. Compare the two measurements given.') },
              { text: q('Minh đúng, tỉ số là 15', 'Minh is right: it is 15'), feedback: q('15 nghĩa là thước dài gấp 15 lần gậy. Có hợp lí không?', '15 would mean the ruler is 15 times as long as the stick. Does that make sense?') },
              { text: q('Phải lấy 30 − 2 = 28', 'It should be 30 − 2 = 28'), feedback: q('Tỉ số là phép chia, không phải phép trừ.', 'A ratio is a division, not a subtraction.') }
            ],
            explain: q('Trước khi lập tỉ số của hai đại lượng cùng loại, con đổi chúng về cùng một đơn vị đo.', 'Before writing the ratio of two quantities of the same kind, change them to the same unit.') },

          { id: 'p-grid', type: 'mcq', kind: 'explain',
            figure: { svg: figTwenty, alt: q('Hình gồm 20 ô vuông bằng nhau, 8 ô tô màu xanh lá.', 'A shape of 20 equal squares, 8 of them shaded green.') },
            prompt: q('Hình có 20 ô bằng nhau, 8 ô được tô. Phần tô chiếm bao nhiêu phần trăm hình?', 'The shape has 20 equal cells and 8 are shaded. What percentage of the shape is shaded?'),
            options: [
              { text: q('40%', '40%'), correct: true, feedback: q('Đúng. 8/20 · 100% = 40%. Nhân hình lên 5 lần thành 100 ô thì có 40 ô tô.', 'Right. 8/20 · 100% = 40%. Make the shape 5 times bigger, 100 cells, and 40 are shaded.') },
              { text: q('8%', '8%'), feedback: q('8% là 8 ô trong 100 ô. Hình này chỉ có 20 ô, nên phải chia 8 cho 20.', '8% is 8 cells out of 100. This shape has only 20 cells, so divide 8 by 20.') },
              { text: q('60%', '60%'), feedback: q('60% là phần không tô, 12 ô. Đề hỏi phần được tô.', '60% is the unshaded part, 12 cells. The question asks about the shaded part.') },
              { text: q('80%', '80%'), feedback: q('Nhân 8 với 10 là coi hình có 10 ô. Con đếm lại số ô của cả hình.', 'Multiplying 8 by 10 treats the shape as 10 cells. Count all the cells again.') }
            ],
            explain: q('Phần trăm luôn so với 100. Chia phần cho cả rồi nhân 100%.', 'A percent always compares with 100. Divide the part by the whole, then multiply by 100%.') },

          { id: 'p-updown', type: 'mcq', kind: 'what-if',
            prompt: q('Chiếc cặp giá 200 000 đồng. Cửa hàng A tăng 10% rồi giảm 10%; cửa hàng B giảm 10% rồi tăng 10%. So sánh giá cuối hai nơi?', 'A bag costs 200 000 dong. Shop A raises 10% then cuts 10%; shop B cuts 10% then raises 10%. Compare the final prices.'),
            options: [
              { text: q('Bằng nhau, đều thấp hơn giá gốc', 'Equal, both below the old price'), correct: true, feedback: q('Đúng. A: 220 000 giảm 22 000 còn 198 000. B: 180 000 tăng 18 000 cũng được 198 000 đồng.', 'Right. A: 220 000 minus 22 000 is 198 000. B: 180 000 plus 18 000 is also 198 000 dong.') },
              { text: q('Cửa hàng A có giá cuối cao hơn B', 'Shop A ends higher than shop B'), feedback: q('A tăng nhiều tiền hơn, nhưng sau đó cũng giảm nhiều tiền hơn. Con tính từng bước ở cả hai nơi.', 'A goes up by more money, but then also comes down by more. Work out each step for both shops.') },
              { text: q('Cả hai đều quay về 200 000 đồng', 'Both return to 200 000 dong'), feedback: q('10% lần sau tính trên giá mới, không phải trên 200 000. Con tính lại lần sau.', 'The second 10% is taken of the new price, not of 200 000. Work out the second step again.') }
            ],
            explain: q('Mỗi lần đổi giá tính trên giá lúc đó; đổi thứ tự tăng 10% và giảm 10% vẫn cho cùng giá cuối 198 000 đồng.', 'Each change applies to the current price; swapping +10% and −10% still gives the same 198 000 dong.') },

          { id: 'p-two-problems', type: 'classify', kind: 'explain',
            prompt: q('Mỗi bài sau là Bài toán 1 (tìm m% của một số) hay Bài toán 2 (tìm một số khi biết m% của nó)?', 'Is each problem Problem 1 (find m% of a number) or Problem 2 (find a number from m% of it)?'),
            buckets: [ { id: 'part', label: q('Biết số, tìm m% của nó', 'Know the number, find m% of it') }, { id: 'whole', label: q('Biết m% của số, tìm số đó', 'Know m% of it, find the number') } ],
            items: [
              { text: q('Vé xem phim 90 000 đồng giảm 30%. Được giảm bao nhiêu tiền?', 'A 90 000 dong film ticket is 30% off. How much is taken off?'), bucket: 'part', feedback: q('Biết giá vé, tìm 30% của nó: 90 000 · 30/100 = 27 000 đồng.', 'The price is known; find 30% of it: 90 000 · 30/100 = 27 000 dong.') },
              { text: q('Lớp 40 bạn, 35% thích bóng đá. Bao nhiêu bạn thích bóng đá?', '35% of a class of 40 like football. How many is that?'), bucket: 'part', feedback: q('Biết cả lớp, tìm 35%: 40 · 35/100 = 14 bạn.', 'The class is known; find 35%: 40 · 35/100 = 14 pupils.') },
              { text: q('Trường có 600 học sinh, 45% là nữ. Có bao nhiêu bạn nữ?', 'A school has 600 pupils; 45% are girls. How many girls?'), bucket: 'part', feedback: q('Biết cả trường, tìm 45%: 600 · 45/100 = 270 bạn.', 'The whole school is known; find 45%: 600 · 45/100 = 270 girls.') },
              { text: q('Vòi chảy 18 lít thì được 45% bể. Bể chứa bao nhiêu lít?', '18 litres fill 45% of a tank. How many litres does the tank hold?'), bucket: 'whole', feedback: q('Biết 45% là 18 lít, tìm cả bể: 18 : 45/100 = 40 lít.', '45% is 18 litres; find the whole: 18 ÷ 45/100 = 40 litres.') },
              { text: q('Đi được 9 km, bằng 75% quãng đường. Quãng đường dài bao nhiêu?', '9 km is 75% of a trip. How long is the trip?'), bucket: 'whole', feedback: q('Biết 75% là 9 km, tìm cả: 9 : 75/100 = 12 km.', '75% is 9 km; find the whole: 9 ÷ 75/100 = 12 km.') },
              { text: q('Được giảm 36 000 đồng, bằng 15% giá áo. Giá áo là bao nhiêu?', '36 000 dong off is 15% of the price. What is the price?'), bucket: 'whole', feedback: q('Biết 15% là 36 000, tìm cả: 36 000 : 15/100 = 240 000 đồng.', '15% is 36 000; find the whole: 36 000 ÷ 15/100 = 240 000 dong.') }
            ],
            explain: q('Biết cả, tìm phần thì nhân với m/100. Biết phần, tìm cả thì chia cho m/100.', 'Know the whole, find a part: multiply by m/100. Know a part, find the whole: divide by m/100.') },

          { id: 'p-of', type: 'numeric', kind: 'compute',
            prompt: q('Tính 25% của 80.', 'Work out 25% of 80.'),
            answer: 20, tolerance: 0,
            commonErrors: [
              { value: 3.2, feedback: q('80 : 25 = 3,2 là chia cho 25. 25% là 25/100, nên phải nhân với 25/100.', '80 ÷ 25 = 3.2 divides by 25. 25% is 25/100, so multiply by 25/100.') },
              { value: 2000, feedback: q('80 · 25 = 2 000 là quên chia cho 100.', '80 · 25 = 2 000 forgets to divide by 100.') },
              { value: 55, feedback: q('80 − 25 = 55 là trừ đi. Phần trăm của một số là phép nhân với m/100.', '80 − 25 = 55 subtracts. A percentage of a number means multiplying by m/100.') },
              { value: 320, feedback: q('80 · 4 = 320 lớn hơn cả số 80. Một phần của 80 có thể lớn hơn 80 không?', '80 · 4 = 320 is bigger than 80 itself. Can a part of 80 be bigger than 80?') }
            ],
            wrongFeedback: q('Muốn tìm m% của a, con tính a · m/100.', 'To find m% of a, work out a · m/100.'),
            explain: q('80 · 25/100 = 2 000/100 = 20. Đúng bằng một phần tư của 80.', '80 · 25/100 = 2 000/100 = 20. Exactly a quarter of 80.') },

          { id: 'p-whole', type: 'numeric', kind: 'compute',
            prompt: q('Lớp 6B có 12 bạn nữ, bằng 40% số học sinh cả lớp. Lớp 6B có bao nhiêu học sinh?', 'Class 6B has 12 girls, which is 40% of the class. How many pupils are in class 6B?'),
            answer: 30, tolerance: 0, unit: q('học sinh', 'pupils'),
            commonErrors: [
              { value: 4.8, feedback: q('12 · 40/100 = 4,8 là tìm 40% của 12. Ở đây 12 mới là phần, cả lớp phải đông hơn 12.', '12 · 40/100 = 4.8 is 40% of 12. Here 12 is the part; the whole class must be more than 12.') },
              { value: 0.3, feedback: q('12 : 40 = 0,3 là quên nhân 100. Tính 12 : 40/100 = 12 · 100 : 40.', '12 ÷ 40 = 0.3 forgets the 100. Work out 12 ÷ 40/100 = 12 · 100 ÷ 40.') },
              { value: 52, feedback: q('12 + 40 = 52 là cộng số bạn với số phần trăm, hai thứ khác loại.', '12 + 40 = 52 adds pupils to a percent, two different kinds of thing.') },
              { value: 480, feedback: q('12 · 40 = 480 là nhân. Biết phần, tìm cả thì chia cho m/100.', '12 · 40 = 480 multiplies. Know the part, find the whole: divide by m/100.') }
            ],
            wrongFeedback: q('Biết 40% số học sinh là 12, con tính 12 : 40/100.', '40% of the class is 12, so work out 12 ÷ 40/100.'),
            explain: q('12 : 40/100 = 12 · 100 : 40 = 30. Thử lại: 40% của 30 là 12.', '12 ÷ 40/100 = 12 · 100 ÷ 40 = 30. Check: 40% of 30 is 12.') },

          /* Added 12/12/2026 (idea only from Illustrative Mathematics 6–8, v3, Grade 6 Unit 3 "Unit Rates and Percentages", CC BY 4.0; words and pictures our own) */
          { id: 'm6-pc-whatif-whole', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu 14 bạn thích bơi chiếm 25% thì câu lạc bộ có 56 bạn. Nếu 14 bạn đó chỉ chiếm 20% thì câu lạc bộ có bao nhiêu bạn?', 'If 14 swimmers are 25%, the club has 56 members. If those 14 are only 20%, how many members are in the club?'),
            figure: { svg: picWhole30, alt: q('Dòng trên ghi 14 bạn = 25% cho 56 bạn; nhãn cam đổi 25% thành 20%, dòng dưới hỏi tổng số bạn.', 'Top line shows 14 members = 25% gives 56 members; orange badge changes 25% to 20%, bottom line asks for total members.') },
            options: [
              { text: q('70 bạn', '70 members'), correct: true, feedback: q('Đúng! Ta tính 14 : 20/100 = 14 · 100 : 20 = 70 bạn. Cùng 14 bạn mà tỉ lệ nhỏ đi thì cả nhóm phải đông hơn.', 'Right! Compute 14 ÷ 20/100 = 14 · 100 ÷ 20 = 70 members. When the same 14 are a smaller percent, the club must be larger.') },
              { text: q('Vẫn 56 bạn', 'Still 56 members'), feedback: q('14 bạn giờ chỉ là 20%, tức phần nhỏ hơn của cả nhóm, nên nhóm phải đông hơn 56. Thử lại: 20% của 56 là 11,2, không phải 14.', '14 members are now only 20%, a smaller share, so the club must exceed 56. Check: 20% of 56 is 11.2, not 14.') },
              { text: q('280 bạn', '280 members'), feedback: q('280 là 14 · 20. Con thử lại: 20% của 280 là 56, không phải 14.', '280 is 14 · 20. Check it: 20% of 280 is 56, not 14.') }
            ],
            explain: q('Biết 20% số thành viên là 14, tổng số thành viên là 14 : 20/100 = 70 bạn.', 'Knowing 20% of the club is 14, the total is 14 ÷ 20/100 = 70 members.') }
        ]

      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Phần trăm có mặt ở mác giảm giá, sổ tiết kiệm, điểm số và kết quả thi đấu. Mỗi lần, con hỏi: phần trăm này tính trên số nào?', 'Percentages are on sale tags, in savings books, in marks and in match results. Each time, ask: a percentage of which number?'),
        figure: { svg: figShoe,
          alt: q('Đôi giày có mác giá 250 000 đồng, nhãn đỏ ghi giảm 20%.', 'A shoe with a price tag of 250 000 dong and a red label saying 20% off.'),
          caption: q('Giá niêm yết 250 000 đồng, giảm 20%.', 'List price 250 000 dong, 20% off.') },
        questions: [
          { id: 'a-shoes', type: 'mcq', kind: 'connect',
            figure: { svg: picShoeBar, alt: q('Đôi giày giá 250 000 đồng; thanh giá có phần giảm 20%, phần phải trả ghi dấu hỏi.', 'Shoes at 250 000 dong; a price bar with 20% off and a question mark on the part to pay.') },
            prompt: q('Đôi giày giá niêm yết 250 000 đồng, đang giảm 20%. Mẹ phải trả bao nhiêu tiền?', 'The shoes have a list price of 250 000 dong and are 20% off. How much does Mum pay?'),
            options: [
              { text: q('200 000 đồng', '200 000 dong'), correct: true, feedback: q('Đúng. 20% của 250 000 là 50 000, còn 250 000 − 50 000 = 200 000 đồng.', 'Right. 20% of 250 000 is 50 000, so 250 000 − 50 000 = 200 000 dong.') },
              { text: q('50 000 đồng', '50 000 dong'), feedback: q('50 000 đồng là số tiền được giảm, chưa phải số tiền mẹ trả.', '50 000 dong is the amount taken off, not what Mum pays.') },
              { text: q('230 000 đồng', '230 000 dong'), feedback: q('Con đã trừ 20 000 đồng. 20% không phải là 20 000 đồng: đó là 20% của giá niêm yết.', 'You took off 20 000 dong. 20% is not 20 000 dong: it is 20% of the list price.') }
            ],
            explain: q('Giá phải trả = giá niêm yết − m% của giá niêm yết.', 'Price to pay = list price − m% of the list price.') },

          { id: 'a-two-shops', type: 'mcq', kind: 'real-world',
            prompt: q('Chiếc áo giá 150 000 đồng. Cửa hàng A giảm 20%, cửa hàng B giảm 25 000 đồng. Mua ở đâu rẻ hơn?', 'A shirt costs 150 000 dong. Shop A takes 20% off, shop B takes 25 000 dong off. Where is it cheaper?'),
            options: [
              { text: q('Cửa hàng A', 'Shop A'), correct: true, feedback: q('Đúng. A giảm 150 000 · 20/100 = 30 000 đồng, nhiều hơn 25 000. Ở A áo còn 120 000 đồng.', 'Right. A takes off 150 000 · 20/100 = 30 000 dong, more than 25 000. At A it costs 120 000 dong.') },
              { text: q('Cửa hàng B', 'Shop B'), feedback: q('25 000 lớn hơn 20 chỉ là so hai con số. Con đổi 20% ra tiền trước đã.', '25 000 is bigger than 20, but that only compares the digits. Turn 20% into money first.') },
              { text: q('Như nhau', 'The same'), feedback: q('Phần trăm và số tiền không so trực tiếp được. Con tính 20% của giá áo.', 'A percentage and an amount cannot be compared directly. Work out 20% of the shirt price.') }
            ],
            explain: q('Muốn so phần trăm với số tiền, con đổi phần trăm ra tiền trước.', 'To compare a percentage with an amount of money, turn the percentage into money first.') },

          { id: 'a-wins', type: 'mcq', kind: 'real-world',
            prompt: q('Đội bóng của lớp đá 20 trận, thắng 13 trận. Tỉ số phần trăm số trận thắng là bao nhiêu?', 'The class team played 20 matches and won 13. What percentage of the matches did they win?'),
            options: [
              { text: q('65%', '65%'), correct: true, feedback: q('Đúng. 13/20 · 100% = 65%.', 'Right. 13/20 · 100% = 65%.') },
              { text: q('13%', '13%'), feedback: q('13% là 13 trận trong 100 trận. Đội chỉ đá 20 trận, nên phải chia 13 cho 20.', '13% would be 13 out of 100 matches. The team played only 20, so divide 13 by 20.') },
              { text: q('35%', '35%'), feedback: q('35% là các trận không thắng (7 trận). Đề hỏi số trận thắng.', '35% is the matches not won (7 matches). The question asks about wins.') },
              { text: q('Khoảng 154%', 'About 154%'), feedback: q('20 : 13 là đảo thứ tự. Số trận thắng đứng trước: 13 : 20.', '20 ÷ 13 is the wrong way round. Wins come first: 13 ÷ 20.') }
            ],
            explain: q('Tỉ số phần trăm = phần : cả · 100%.', 'Percentage = part ÷ whole · 100%.') },

          { id: 'a-interest', type: 'numeric', kind: 'real-world',
            prompt: q('Giả sử bác Hoà gửi 5 000 000 đồng vào ngân hàng, lãi suất 6% một năm. Sau một năm, tiền lãi là bao nhiêu nghìn đồng?', 'Suppose Hoa puts 5 000 000 dong in a bank at 6% interest a year. After one year, how many thousand dong is the interest?'),
            answer: 300, tolerance: 0, unit: q('nghìn đồng', 'thousand dong'),
            commonErrors: [
              { value: 5300, feedback: q('5 300 nghìn đồng là cả tiền gửi lẫn tiền lãi. Đề chỉ hỏi tiền lãi.', '5 300 thousand dong is the deposit plus the interest. The question asks only for the interest.') },
              { value: 30, feedback: q('Con thiếu một chữ số 0. Viết tiền lãi bằng đồng trước, rồi đổi sang nghìn đồng.', 'One zero is missing. Write the interest in dong first, then change to thousand dong.') },
              { value: 3000, feedback: q('Con thừa một chữ số 0. Viết tiền lãi bằng đồng trước, rồi đổi sang nghìn đồng.', 'One zero too many. Write the interest in dong first, then change to thousand dong.') }
            ],
            wrongFeedback: q('Tiền lãi một năm là 6% của số tiền gửi. Đáp số viết theo nghìn đồng.', 'One year of interest is 6% of the deposit. Give the answer in thousand dong.'),
            explain: q('5 000 000 · 6/100 = 300 000 đồng = 300 nghìn đồng.', '5 000 000 · 6/100 = 300 000 dong = 300 thousand dong.') }
        ],
        mission: q('Khi đi chợ hay siêu thị cùng bố mẹ, con tìm một mác giảm giá (ví dụ giảm 10% hoặc 20%). Tính số tiền được giảm và giá phải trả, rồi so với hoá đơn.', 'When you go shopping with a parent, find a sale tag (for example 10% or 20% off). Work out the money taken off and the price to pay, then compare with the receipt.')
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'ratio', front: q('Tỉ số của a và b là gì? Cho ví dụ.', 'What is the ratio of a to b? Give an example.'),
            back: q('Là thương a : b (b ≠ 0), còn viết a/b. Ví dụ 6 bút đỏ và 9 bút xanh: 6 : 9 = 2/3.', 'It is the quotient a : b (b not 0), also written a/b. For example 6 red pens and 9 blue pens: 6 : 9 = 2/3.'),
            figure: { svg: picRatio, alt: q('15 : 30 = 1/2.', '15 : 30 = 1/2.') } },
          { id: 'order', front: q('Tỉ số a : b và b : a có như nhau không?', 'Are the ratios a : b and b : a the same?'),
            back: q('Không. 15 : 30 = 1/2 nhưng 30 : 15 = 2.', 'No. 15 : 30 = 1/2 but 30 : 15 = 2.') },
          { id: 'units', front: q('Vì sao phải đổi về cùng đơn vị trước khi lập tỉ số?', 'Why change to the same unit before writing a ratio?'),
            back: q('Với 50 phút và 2 giờ, phép tính 50 : 2 = 25 sai vì bơi đâu lâu gấp 25 lần đạp xe. Đổi 2 giờ = 120 phút: 50 : 120 = 5/12.', 'With 50 minutes and 2 hours, 50 ÷ 2 = 25 is wrong: the swim was not 25 times as long as the ride. 2 hours = 120 minutes: 50 : 120 = 5/12.'),
            figure: { svg: picTimes, alt: q('50 : 120 = 5/12.', '50 : 120 = 5/12.') } },
          { id: 'percent', front: q('Tỉ số phần trăm của a và b tính thế nào?', 'How do you work out the percentage of a out of b?'),
            back: q('Tính a/b · 100%. Ví dụ 30 bạn trong 40 bạn: 30/40 · 100% = 75%.', 'Work out a/b · 100%. For example 30 pupils out of 40: 30/40 · 100% = 75%.') },
          { id: 'part', front: q('Muốn tìm m% của số a, con làm thế nào?', 'How do you find m% of a number a?'),
            back: q('Tính a · m/100. Ví dụ 25% của 60 là 60 · 25/100 = 15.', 'Work out a · m/100. For example 25% of 60 is 60 · 25/100 = 15.') },
          { id: 'whole', front: q('Biết m% của một số là b, tìm số đó thế nào?', 'If m% of a number is b, how do you find the number?'),
            back: q('Tính b : m/100. Ví dụ 30% của một số là 75 thì số đó là 75 : 30/100 = 250.', 'Work out b ÷ m/100. For example if 30% of a number is 75, the number is 75 ÷ 30/100 = 250.') },
          { id: 'myth-divide', front: q('Vì sao 25% của 60 không phải là 60 : 25?', 'Why is 25% of 60 not 60 ÷ 25?'),
            back: q('25% là 25/100, phải nhân: 60 · 25/100 = 15. Còn 60 : 25 = 2,4, quá nhỏ so với một phần tư của 60.', '25% is 25/100, so multiply: 60 · 25/100 = 15. And 60 ÷ 25 = 2.4 is far too small for a quarter of 60.') },
          { id: 'myth-updown', front: q('Vì sao giảm 20% rồi tăng 20% không về giá cũ?', 'Why does 20% down then 20% up not give the old price?'),
            back: q('Hai lần 20% tính trên hai số khác nhau. 100 000 giảm 20 000 còn 80 000, rồi chỉ tăng 16 000 thành 96 000.', 'The two 20% are of different numbers. 100 000 loses 20 000 to 80 000, then gains only 16 000 to 96 000.'),
            figure: { svg: picCompare, alt: q('20% của 100 000 là 20 000; 20% của 80 000 là 16 000.', '20% of 100 000 is 20 000; 20% of 80 000 is 16 000.') } },
          { id: 'link', front: q('Lên lớp 7, tỉ số được dùng để làm gì?', 'What are ratios used for in grade 7?'),
            back: q('Hai tỉ số bằng nhau lập thành tỉ lệ thức, như 15 : 30 = 1 : 2, dùng để tìm số chưa biết.', 'Two equal ratios form a proportion, such as 15 : 30 = 1 : 2, used to find an unknown number.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
