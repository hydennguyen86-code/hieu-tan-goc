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
  /** Price tag centred at (cx, cy), 104 × 56, with a hole on the left. */
  function tag(cx, cy, label, color, size) {
    return '<path d="M' + (cx - 52) + ',' + (cy - 14) + ' L' + (cx - 38) + ',' + (cy - 28) + ' L' + (cx + 52) + ',' + (cy - 28) + ' L' + (cx + 52) + ',' + (cy + 28) +
      ' L' + (cx - 38) + ',' + (cy + 28) + ' L' + (cx - 52) + ',' + (cy + 14) + ' Z" fill="#fff" stroke="' + (color || INK) + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<circle cx="' + (cx - 40) + '" cy="' + cy + '" r="4.5" fill="#f8fafc" stroke="' + (color || INK) + '" stroke-width="2"/>' +
      tx(cx + 8, cy + Math.round((size || 20) * 0.36), label, color || INK, size || 20);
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
    shirt(200, 12) +
    tag(62, 130, money(SHIRT.price), INK, 19) + tag(200, 130, '?', PURPLE, 28) + tag(338, 130, '?', PURPLE, 28) +
    arrow(117, 130, 145, 130, RED, 4) + arrow(255, 130, 283, 130, GREEN, 4) +
    tx(131, 96, '−20%', RED, 18) + tx(269, 96, '+20%', GREEN, 18) +
    T(200, 196, 'Giá áo (đồng): giảm 20% rồi tăng 20%', 'Shirt price (dong): down 20%, then up 20%', { size: 18, weight: 800, fill: INK }), 228);

  /* Chain 1: ratio = a divided by b; order matters; same unit */
  var picRatio = card(
    T(40, 30, 'Bút chì: 15 cm', 'Pencil: 15 cm', { size: 18, weight: 800, fill: DBLUE, anchor: 'start' }) + pencil(40, 64, 120) +
    ruler(40, 92, 240, 26, 8) + T(40, 150, 'Thước: 30 cm', 'Ruler: 30 cm', { size: 18, weight: 800, fill: DORANGE, anchor: 'start' }) +
    '<line x1="160" y1="58" x2="160" y2="126" stroke="' + PURPLE + '" stroke-width="2.5" stroke-dasharray="6 5"/>' +
    tx(337, 96, '15 : 30', PURPLE, 26) + tx(337, 142, '= 1/2', PURPLE, 30), 190);
  var picOrder = card(
    pencil(30, 30, 60) + ruler(30, 54, 120, 20, 4) + tx(282, 64, '15 : 30 = 1/2', DBLUE, 24) +
    ruler(30, 104, 120, 20, 4) + pencil(30, 134, 60) + tx(282, 140, '30 : 15 = 2', DORANGE, 24) +
    T(200, 192, 'Đổi thứ tự thì tỉ số khác', 'Swap the order, get another ratio', { size: 18, weight: 800, fill: INK }), 225);
  var picUnits = card(
    T(40, 28, 'Thước: 30 cm', 'Ruler: 30 cm', { size: 18, weight: 800, fill: DORANGE, anchor: 'start' }) + ruler(40, 58, 48, 20, 8) +
    T(40, 106, 'Gậy: 2 m = 200 cm', 'Stick: 2 m = 200 cm', { size: 18, weight: 800, fill: '#7c4a1e', anchor: 'start' }) + stick(40, 136, 320) +
    tx(200, 186, '30 : 200 = 3/20', GREEN, 26) +
    tx(200, 220, '30 : 2 = 15', RED, 18) + '<line x1="146" y1="214" x2="254" y2="214" stroke="' + RED + '" stroke-width="3"/>', 234);

  /* Chain 2: percentage */
  var picGrid25 = card(
    grid(20, 20, 18, 10, 10, 25, '#93c5fd', BLUE) +
    fr(300, 92, '25', '100', 34, DBLUE, INK) + tx(300, 180, '= 25%', DBLUE, 36));
  var picClass = card(
    T(90, 36, '10 trong 40', '10 out of 40', { size: 18, weight: 800, fill: DBLUE }) +
    grid(20, 64, 14, 4, 10, 10, '#93c5fd', BLUE) +
    arrow(172, 92, 224, 92, MUTED, 4) +
    grid(240, 14, 13, 10, 10, 25, '#93c5fd', BLUE) +
    T(305, 170, '25 trong 100', '25 out of 100', { size: 18, weight: 800, fill: DBLUE }) +
    eq(100, 166, [['10', '40'], '· 100% = 25%'], 20, PURPLE), 230);
  var JUG_TOP = 40, JUG_BOT = 200, JUG_ML = 1500, JUG_WATER = 600;
  var jugY = function (ml) { return JUG_BOT - (JUG_BOT - JUG_TOP) * ml / JUG_ML; };
  var picJug = card(
    '<rect x="50" y="' + JUG_TOP + '" width="90" height="' + (JUG_BOT - JUG_TOP) + '" rx="6" fill="#f0f9ff" stroke="#0284c7" stroke-width="3"/>' +
    '<rect class="pc-water" data-ml="' + JUG_WATER + '" x="51.5" y="' + jugY(JUG_WATER) + '" width="87" height="' + (JUG_BOT - jugY(JUG_WATER) - 1.5) + '" fill="#7dd3fc"/>' +
    [500, 1000, 1500].map(function (ml) {
      return '<line x1="120" y1="' + jugY(ml) + '" x2="140" y2="' + jugY(ml) + '" stroke="#0369a1" stroke-width="2.5"/>' +
        tx(148, jugY(ml) + 6, money(ml) + (ml === 1500 ? ' ml' : ''), '#0369a1', 18, 'start');
    }).join('') +
    tx(95, 178, '600 ml', '#075985', 18) +
    T(316, 40, '1,5 l = 1 500 ml', '1.5 l = 1 500 ml', { size: 18, weight: 800, fill: INK }) +
    eq(305, 118, [['600', '1 500'], '· 100%'], 22, INK) + tx(305, 190, '= 40%', GREEN, 30), 230);

  /* Chain 3: Bài toán 1, m% of a number */
  var picGrid20 = card(
    grid(16, 20, 18, 10, 10, 20, '#fca5a5', RED) +
    T(300, 44, '1 ô = 1 000 đồng', '1 cell = 1 000 dong', { size: 18, weight: 800, fill: INK }) +
    T(300, 104, '20 ô', '20 cells', { size: 24, weight: 800, fill: RED }) +
    T(300, 170, '20 000 đồng', '20 000 dong', { size: 24, weight: 800, fill: GREEN }));
  var picRule1 = card(
    T(200, 34, 'Muốn tìm m% của số a, ta tính', 'To find m% of a number a, work out', { size: 18, weight: 800, fill: INK }) +
    eq(200, 100, ['a ·', ['m', '100']], 30, PURPLE) +
    eq(200, 172, ['100 000 ·', ['20', '100'], '= 20 000'], 22, INK));
  var picQuarter = card(
    tx(200, 24, '80', INK, 22) + bracket(20, 380, 52, true, INK) +
    bar(20, 58, 360, 44, [SOFTB, '#fff', '#fff', '#fff'], [BLUE, '#94a3b8', '#94a3b8', '#94a3b8'], ['20', '20', '20', '20'], 20, [DBLUE, MUTED, MUTED, MUTED]) +
    bracket(22, 108, 108, false, BLUE) + tx(65, 146, '25%', DBLUE, 20) + tx(255, 146, '25% = 25/100 = 1/4', PURPLE, 20) +
    eq(200, 184, ['80 ·', ['25', '100'], '= 20'], 22, GREEN));

  /* Chain 4: why down 20% then up 20% does not come back (to scale) */
  var X0 = 20;
  var picDown = card(
    T(200, 26, '100 000 đồng, giảm 20%', '100 000 dong, 20% off', { size: 18, weight: 800, fill: INK }) +
    piece(X0, 58, SHIRT.down * PX, 40, SOFTG, GREEN, SHIRT.down) + piece(X0 + SHIRT.down * PX, 58, SHIRT.off * PX, 40, SOFTR, RED, SHIRT.off) +
    [1, 2, 3].map(function (i) { var x = +(X0 + i * SHIRT.off * PX).toFixed(2); return '<line x1="' + x + '" y1="58" x2="' + x + '" y2="98" stroke="' + GREEN + '" stroke-width="1.5" stroke-dasharray="4 4"/>'; }).join('') +
    tx(X0 + (SHIRT.down + SHIRT.off / 2) * PX, 84, money(SHIRT.off), RED, 18) +
    bracket(X0 + 2, X0 + SHIRT.down * PX - 2, 106, false, GREEN) + tx(X0 + SHIRT.down * PX / 2, 144, money(SHIRT.down), GREEN, 24) +
    tx(200, 194, '100 000 − 20 000 = 80 000', INK, 20));
  var picUp = card(
    T(170, 26, '80 000 đồng, tăng 20%', '80 000 dong, up 20%', { size: 18, weight: 800, fill: INK }) +
    piece(X0, 58, SHIRT.down * PX, 40, SOFTG, GREEN, SHIRT.down) + piece(X0 + SHIRT.down * PX, 58, SHIRT.up * PX, 40, SOFTO, ORANGE, SHIRT.up) +
    [1, 2, 3, 4].map(function (i) { var x = +(X0 + i * SHIRT.up * PX).toFixed(2); return '<line x1="' + x + '" y1="58" x2="' + x + '" y2="98" stroke="' + GREEN + '" stroke-width="1.5" stroke-dasharray="4 4"/>'; }).join('') +
    '<line x1="' + (X0 + SHIRT.price * PX) + '" y1="44" x2="' + (X0 + SHIRT.price * PX) + '" y2="110" stroke="' + RED + '" stroke-width="2.5" stroke-dasharray="6 4"/>' +
    tx(392, 40, '100 000', RED, 18, 'end') +
    tx(X0 + (SHIRT.down + SHIRT.up / 2) * PX, 122, '16 000', DORANGE, 18) +
    tx(200, 158, '80 000 + 16 000 = 96 000', INK, 22) +
    T(200, 196, 'Còn thiếu 4 000 đồng so với giá cũ', '4 000 dong short of the old price', { size: 18, weight: 800, fill: RED }), 225);
  var picCompare = card(
    T(200, 22, '20% của 100 000', '20% of 100 000', { size: 18, weight: 800, fill: INK }) +
    piece(X0, 50, SHIRT.down * PX, 32, '#fff', '#94a3b8', SHIRT.down) + piece(X0 + SHIRT.down * PX, 50, SHIRT.off * PX, 32, '#fca5a5', RED, SHIRT.off) +
    tx(X0 + (SHIRT.down + SHIRT.off / 2) * PX, 72, money(SHIRT.off), '#7f1d1d', 18) +
    T(160, 112, '20% của 80 000', '20% of 80 000', { size: 18, weight: 800, fill: INK }) +
    piece(X0, 140, (SHIRT.down - SHIRT.up) * PX, 32, '#fff', '#94a3b8', SHIRT.down - SHIRT.up) + piece(X0 + (SHIRT.down - SHIRT.up) * PX, 140, SHIRT.up * PX, 32, '#fdba74', ORANGE, SHIRT.up) +
    tx(X0 + SHIRT.down * PX + 10, 163, money(SHIRT.up), DORANGE, 18, 'start') +
    tx(200, 208, '20 000 ≠ 16 000', PURPLE, 22));

  /* Chain 5: Bài toán 2, find the number from m% of it (60 pages = 30% of a book) */
  var BOOK = { part: 60, m: 30 };
  BOOK.cells = BOOK.m / 10;               // 3 cells of 10%
  BOOK.cell = BOOK.part / BOOK.cells;     // 20 pages
  BOOK.whole = BOOK.part * 100 / BOOK.m;  // 200 pages
  var bookFills = rep(3, SOFTB).concat(rep(7, '#fff')), bookStrokes = rep(3, BLUE).concat(rep(7, '#94a3b8'));
  var picPart = card(
    T(200, 26, '60 trang = 30% cuốn sách', '60 pages = 30% of the book', { size: 18, weight: 800, fill: INK }) +
    bar(20, 72, 360, 44, bookFills, bookStrokes, ['20', '20', '20'], 20, rep(3, DBLUE)) +
    bracket(22, 126, 122, false, BLUE) + tx(74, 160, '30% = 60', DBLUE, 20) + T(270, 160, '1 ô = 10%', '1 cell = 10%', { size: 18, weight: 800, fill: MUTED }) +
    tx(200, 210, '60 : 3 = 20', PURPLE, 24));
  var picWhole = card(
    T(200, 26, '100% = 10 ô', '100% = 10 cells', { size: 18, weight: 800, fill: INK }) +
    bracket(22, 378, 72, true, INK) +
    bar(20, 80, 360, 44, rep(3, SOFTB).concat(rep(7, SOFTG)), rep(3, BLUE).concat(rep(7, GREEN)), rep(10, '20'), 18, rep(3, DBLUE).concat(rep(7, GREEN))) +
    tx(200, 164, '10 · 20 = 200', GREEN, 28) +
    T(200, 200, 'Cuốn sách dày 200 trang', 'The book has 200 pages', { size: 18, weight: 800, fill: INK }), 225);
  var picRule2 = card(
    T(200, 34, 'Biết m% của một số là b, ta tính', 'If m% of a number is b, work out', { size: 18, weight: 800, fill: INK }) +
    eq(200, 100, ['b :', ['m', '100']], 30, PURPLE) +
    eq(200, 172, ['60 :', ['30', '100'], '= 200'], 22, INK));

  /* Apply: a pair of shoes, list price 250 000 dong, 20% off */
  var figShoe = card(
    '<path d="M40,150 L40,96 Q62,90 78,104 L118,124 Q168,128 186,146 L186,150 Z" fill="#fca5a5" stroke="#b91c1c" stroke-width="3" stroke-linejoin="round"/>' +
    '<rect x="36" y="150" width="154" height="14" rx="6" fill="#fff" stroke="#64748b" stroke-width="3"/>' +
    '<path d="M74,108 l14,-6 M86,114 l14,-6 M98,120 l14,-6" stroke="#fff" stroke-width="3" stroke-linecap="round"/>' +
    '<rect x="214" y="70" width="166" height="64" rx="12" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' +
    tx(297, 110, '250 000 đ', INK, 24) +
    '<circle cx="366" cy="62" r="30" fill="' + RED + '"/>' + tx(366, 69, '−20%', '#fff', 18) +
    T(200, 196, 'Giá niêm yết 250 000 đồng, giảm 20%', 'List price 250 000 dong, 20% off', { size: 18, weight: 800, fill: INK }), 225);

  /* Practice: 20 equal cells, 8 shaded */
  var figTwenty = '<svg viewBox="0 0 400 190" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="190" rx="16" fill="#f8fafc"/>' +
    grid(110, 23, 36, 4, 5, 8, '#86efac', GREEN) + '</svg>';

  /* Summary map */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 580" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="580" rx="16" fill="#f8fafc"/>';
    s += '<path d="M200,120 L102,142 M200,120 L298,142 M200,120 L200,358" stroke="#cbd5e1" stroke-width="4" fill="none"/>';
    s += '<rect x="86" y="8" width="228" height="118" rx="22" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="3"/>';
    s += T(200, 34, 'Tỉ số phần trăm', 'Percentage', { size: 20, weight: 800, fill: PURPLE });
    s += eq(200, 88, [['a', 'b'], '· 100%'], 24, '#4c1d95');
    function cell(x, y, title, inner) {
      return '<rect x="' + x + '" y="' + y + '" width="186" height="200" rx="18" fill="#fff" stroke="#94a3b8" stroke-width="2.5"/>' +
        T(x + 93, y + 26, title[0], title[1], { size: 18, weight: 800, fill: INK }) + inner;
    }
    s += cell(8, 142, ['Tỉ số (cùng đơn vị)', 'Ratio (same unit)'],
      tx(101, 222, 'a : b', PURPLE, 28) +
      T(101, 266, '30 cm và 2 m', '30 cm and 2 m', { size: 18, weight: 800, fill: MUTED }) +
      tx(101, 320, '30 : 200 = 3/20', GREEN, 18));
    s += cell(206, 142, ['Phần trăm', 'Percent'],
      grid(244, 196, 11, 10, 10, 25, '#93c5fd', BLUE) + tx(299, 330, '25/100 = 25%', DBLUE, 18));
    s += cell(8, 358, ['Tìm m% của a', 'Find m% of a'],
      eq(101, 436, ['a ·', ['m', '100']], 26, PURPLE) +
      T(101, 500, '25% của 80', '25% of 80', { size: 18, weight: 800, fill: INK }) +
      tx(101, 542, '80 · 25/100 = 20', GREEN, 18));
    s += cell(206, 358, ['Tìm số khi biết m%', 'Number from its m%'],
      eq(299, 436, ['b :', ['m', '100']], 26, PURPLE) +
      T(299, 500, '30% của số là 60', '30% of it is 60', { size: 18, weight: 800, fill: INK }) +
      tx(299, 542, '60 : 30/100 = 200', GREEN, 18));
    return s + '</svg>';
  })();

  /* ---------- Added 12/12/2026 (idea only from Illustrative Mathematics 6–8, v3, Grade 6 Unit 3 "Unit Rates and Percentages", CC BY 4.0; words and pictures our own) ---------- */
  /* why, after the "real" callout: a double number line. Both lines run x = 110..350, 60 px a step, so 0, 30, 60, 90, 120 books sit
   * exactly over 0%, 25%, 50%, 75%, 100% (120 books = 100%). The pair 90 / 75% is boxed in green (x = 262..318). */
  var picDoubleLine = (function () {
    var X = [110, 170, 230, 290, 350], BOOKS = [0, 30, 60, 90, 120], PCT = [0, 25, 50, 75, 100], s = '';
    s += '<rect class="pc-hi" x="262" y="36" width="56" height="148" rx="10" fill="' + SOFTG + '" fill-opacity="0.45" stroke="' + GREEN + '" stroke-width="3"/>';
    s += '<line x1="110" y1="74" x2="350" y2="74" stroke="' + BLUE + '" stroke-width="3"/>' + '<line x1="110" y1="146" x2="350" y2="146" stroke="' + ORANGE + '" stroke-width="3"/>';
    X.forEach(function (x, i) {
      s += '<line class="pc-pair" x1="' + x + '" y1="74" x2="' + x + '" y2="146" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 5" data-books="' + BOOKS[i] + '" data-pct="' + PCT[i] + '"/>' +
        '<line x1="' + x + '" y1="66" x2="' + x + '" y2="82" stroke="' + BLUE + '" stroke-width="3"/>' + '<line x1="' + x + '" y1="138" x2="' + x + '" y2="154" stroke="' + ORANGE + '" stroke-width="3"/>' +
        tx(x, 56, BOOKS[i], DBLUE, 18) + tx(x, 174, PCT[i] + '%', DORANGE, 18);
    });
    s += T(14, 79, 'Số sách', 'Books', { size: 18, weight: 800, fill: DBLUE, anchor: 'start' }) +
      T(14, 151, 'Phần trăm', 'Percent', { size: 18, weight: 800, fill: DORANGE, anchor: 'start' });
    return card(s);
  })();
  /* practice, after p-whole: the known case (12 girls = 40% -> 30 pupils, grey), the change 40% -> 30% (orange badge), and the
   * new case ending in "?" (blue). The answer 40 is not written. */
  var picWhole30 = card(T(200, 50, '12 bạn = 40% → 30 học sinh', '12 girls = 40% → 30 pupils', { size: 20, weight: 800, fill: MUTED }) +
    '<rect x="124" y="92" width="152" height="38" rx="19" fill="' + SOFTO + '" stroke="' + ORANGE + '" stroke-width="3"/>' + tx(200, 118, '40% → 30%', DORANGE, 20) +
    T(200, 168, '12 bạn = 30% → ? học sinh', '12 girls = 30% → ? pupils', { size: 20, weight: 800, fill: DBLUE }));

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  KL.registerLesson({
    id: 'm6-percent',
    version: 4,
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
        intro: q('Máy có hai chế độ. Ở **Lưới trăm ô**, con chọn phần trăm, lưới tô đúng bấy nhiêu ô trong 100 ô. Ở **Giảm giá**, con chọn giá và phần trăm giảm, các thanh vẽ đúng tỉ lệ.', 'The lab has two modes. In **Hundred grid**, choose a percent and the grid shades that many of its 100 cells. In **Discount**, choose a price and a percent off; the bars are drawn to scale.'),
        widget: 'm6-percent/percent-lab',
        tasks: [
          { id: 'grid', auto: true, text: q('Ở Lưới trăm ô, chọn 25%. Lưới tô bao nhiêu ô? Phần tô bằng mấy phần của cả lưới?', 'In Hundred grid, choose 25%. How many cells are shaded? What fraction of the grid is that?') },
          { id: 'of', auto: true, text: q('Giữ 25% và chọn số 80. Mỗi ô là bao nhiêu? 25% của 80 là bao nhiêu?', 'Keep 25% and choose the number 80. How much is one cell? What is 25% of 80?') },
          { id: 'sale', auto: true, text: q('Sang Giảm giá. Chọn giá 100 000 đồng, giảm 20%. Giá mới là bao nhiêu?', 'Go to Discount. Choose 100 000 dong and 20% off. What is the new price?') },
          { id: 'back', auto: true, text: q('Bấm “Tăng lại 20%”. Thanh cuối có chạm vạch giá cũ không? Thiếu bao nhiêu?', 'Press “Back up 20%”. Does the last bar reach the old price line? How much is missing?') }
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
            { svg: picUnits, alt: q('Thước 30 cm rất ngắn so với gậy 2 m = 200 cm, vẽ đúng tỉ lệ. 30 : 200 = 3/20; còn 30 : 2 = 15 bị gạch.', 'A 30 cm ruler is very short next to a 2 m = 200 cm stick, drawn to scale. 30 : 200 = 3/20; 30 : 2 = 15 is crossed out.'),
              text: q('Gậy dài 2 m. Đổi 2 m = 200 cm rồi mới chia: 30 : 200 = 3/20.', 'The stick is 2 m long. Change 2 m to 200 cm first, then divide: 30 : 200 = 3/20.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Tỉ số của 30 cm và 2 m là 30 : 2 = 15.”** Sai. 15 nghĩa là thước dài gấp 15 lần gậy, vô lí. Hai đại lượng cùng loại phải **cùng đơn vị**: 30 : 200 = 3/20.', '**“The ratio of 30 cm to 2 m is 30 : 2 = 15.”** Wrong. 15 would mean the ruler is 15 times as long as the stick. Two quantities of the same kind need **the same unit**: 30 : 200 = 3/20.') },
          { type: 'chain', title: q('Tỉ số phần trăm: so với 100', 'Percentage: compare with 100'), items: [
            { svg: picGrid25, alt: q('Lưới 10 × 10 ô, tô 25 ô. 25/100 = 25%.', 'A 10 × 10 grid with 25 cells shaded. 25/100 = 25%.'),
              text: q('25% đọc là “hai mươi lăm phần trăm”, nghĩa là 25 phần trong 100 phần bằng nhau: 25% = 25/100.', '25% reads “twenty-five percent”: 25 parts out of 100 equal parts, so 25% = 25/100.') },
            { svg: picClass, alt: q('Lớp 40 bạn vẽ thành 40 ô, tô 10 ô. Lưới 100 ô tô 25 ô, phần tô bằng nhau. 10/40 · 100% = 25%.', 'A class of 40 drawn as 40 cells with 10 shaded. A 100-cell grid with 25 shaded covers the same share. 10/40 · 100% = 25%.'),
              text: q('Có 10 trong 40 bạn đeo kính. **Tỉ số phần trăm** của a và b là a/b · 100%: 10/40 · 100% = 25%.', '10 of the 40 pupils wear glasses. The **percentage** of a out of b is a/b · 100%: 10/40 · 100% = 25%.') },
            { svg: picJug, alt: q('Bình chia vạch 1 500 ml đang chứa 600 ml nước. 1,5 l = 1 500 ml. 600/1 500 · 100% = 40%.', 'A jug marked up to 1 500 ml holds 600 ml of water. 1.5 l = 1 500 ml. 600/1 500 · 100% = 40%.'),
              text: q('Bình 1,5 l chứa 600 ml nước. Đổi 1,5 l = 1 500 ml rồi mới tính: 600/1 500 · 100% = 40%.', 'A 1.5 l jug holds 600 ml of water. Change 1.5 l to 1 500 ml first: 600/1 500 · 100% = 40%.') }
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
            { svg: picRule1, alt: q('m% của số a là a · m/100. Ví dụ 100 000 · 20/100 = 20 000.', 'm% of a number a is a · m/100. For example 100 000 · 20/100 = 20 000.'),
              text: q('Muốn tìm m% của số a, ta tính **a · m/100**.', 'To find m% of a number a, work out **a · m/100**.') },
            { svg: picQuarter, alt: q('Thanh 80 chia 4 phần bằng nhau, mỗi phần 20. 25% = 1/4, nên 25% của 80 là 20.', 'A bar of 80 cut into 4 equal parts of 20. 25% = 1/4, so 25% of 80 is 20.'),
              text: q('25% = 1/4, nên 25% của 80 là 80 · 25/100 = 20, một phần tư của 80.', '25% = 1/4, so 25% of 80 is 80 · 25/100 = 20, a quarter of 80.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“25% của 80 là 80 : 25 = 3,2.”** Sai. 25% là 25/100, phải nhân: 80 · 25/100 = 20. Một phần tư của 80 không thể chỉ là 3,2.', '**“25% of 80 is 80 ÷ 25 = 3.2.”** Wrong. 25% is 25/100, so multiply: 80 · 25/100 = 20. A quarter of 80 cannot be just 3.2.') },
          { type: 'chain', title: q('Vì sao giá áo không về 100 000 đồng?', 'Why does the shirt not go back to 100 000 dong?'), items: [
            { svg: picDown, alt: q('Thanh 100 000 đồng chia 5 phần, phần cuối 20 000 đồng tô đỏ bị bớt đi. Còn 80 000 đồng.', 'A bar of 100 000 dong in 5 parts; the last part, 20 000 dong, is red and taken off. 80 000 dong is left.'),
              text: q('Giảm 20%: 20% của 100 000 là 20 000 đồng. Áo còn 80 000 đồng.', '20% off: 20% of 100 000 is 20 000 dong. The shirt now costs 80 000 dong.') },
            { svg: picUp, alt: q('Thanh 80 000 đồng thêm một phần 16 000 đồng màu cam, được 96 000 đồng, chưa chạm vạch 100 000.', 'An 80 000 dong bar gets an orange part of 16 000 dong, making 96 000 dong, short of the 100 000 line.'),
              text: q('Tăng 20%: lần này 20% tính trên 80 000, chỉ được 16 000 đồng. Giá mới 96 000 đồng.', '20% up: this time 20% is taken of 80 000, only 16 000 dong. The new price is 96 000 dong.') },
            { svg: picCompare, alt: q('Hai thanh vẽ cùng tỉ lệ: 20% của 100 000 là 20 000, dài hơn 20% của 80 000 là 16 000.', 'Two bars to the same scale: 20% of 100 000 is 20 000, longer than 20% of 80 000, which is 16 000.'),
              text: q('Cùng là 20% nhưng của hai số khác nhau: 20 000 ≠ 16 000.', 'Both are 20%, but of two different numbers: 20 000 ≠ 16 000.') }
          ] },
          { type: 'chain', title: q('Bài toán 2: tìm một số khi biết giá trị phần trăm của nó', 'Problem 2: find a number from a percentage of it'), items: [
            { svg: picPart, alt: q('Thanh 10 ô, mỗi ô 10%. 3 ô đầu là 60 trang, mỗi ô 20 trang.', 'A bar of 10 cells, each 10%. The first 3 cells are 60 pages, so each cell is 20 pages.'),
              text: q('Đọc được 60 trang, bằng 30% cuốn sách. 30% là 3 ô 10%, nên mỗi ô là 60 : 3 = 20 trang.', 'You have read 60 pages, 30% of the book. 30% is 3 cells of 10%, so one cell is 60 ÷ 3 = 20 pages.') },
            { svg: picWhole, alt: q('Cả 10 ô đều là 20 trang. 10 · 20 = 200 trang.', 'All 10 cells are 20 pages. 10 · 20 = 200 pages.'),
              text: q('Cả cuốn sách là 100%, tức 10 ô: 10 · 20 = 200 trang.', 'The whole book is 100%, that is 10 cells: 10 · 20 = 200 pages.') },
            { svg: picRule2, alt: q('Biết m% của một số là b thì số đó là b : m/100. Ví dụ 60 : 30/100 = 200.', 'If m% of a number is b, the number is b ÷ m/100. For example 60 ÷ 30/100 = 200.'),
              text: q('Muốn tìm một số khi biết m% của số đó là b, ta tính **b : m/100**.', 'To find a number when m% of it is b, work out **b ÷ m/100**.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Biết 30% cuốn sách là 60 trang thì cả cuốn là 60 · 30/100 = 18 trang.”** Sai. Đó là 30% của 60. Cả cuốn phải nhiều hơn 60 trang: 60 : 30/100 = 200.', '**“30% of a book is 60 pages, so the book is 60 · 30/100 = 18 pages.”** Wrong. That is 30% of 60. The whole book must be more than 60 pages: 60 ÷ 30/100 = 200.') },
          { type: 'check', question: { id: 'c-gift', type: 'mcq',
            prompt: q('Lan để dành 45 000 đồng, bằng 15% số tiền mừng tuổi. Lan được mừng tuổi bao nhiêu?', 'Lan saved 45 000 dong, which is 15% of her New Year money. How much New Year money did she get?'),
            options: [
              { text: q('300 000 đồng', '300 000 dong'), correct: true, feedback: q('Đúng. 45 000 : 15/100 = 45 000 · 100 : 15 = 300 000. Thử lại: 15% của 300 000 là 45 000.', 'Right. 45 000 ÷ 15/100 = 45 000 · 100 ÷ 15 = 300 000. Check: 15% of 300 000 is 45 000.') },
              { text: q('6 750 đồng', '6 750 dong'), feedback: q('Đó là 15% của 45 000. Ở đây 45 000 mới là phần, cần tìm cả.', 'That is 15% of 45 000. Here 45 000 is the part; you need the whole.') },
              { text: q('3 000 đồng', '3 000 dong'), feedback: q('45 000 : 15 = 3 000 mới là 1%. Cả là 100%, còn phải nhân 100.', '45 000 ÷ 15 = 3 000 is only 1%. The whole is 100%, so multiply by 100.') },
              { text: q('450 000 đồng', '450 000 dong'), feedback: q('Nhân 45 000 với 10 là coi 45 000 như 10%. Nhưng 45 000 là 15%.', 'Multiplying 45 000 by 10 treats it as 10%. But 45 000 is 15%.') }
            ],
            explain: q('Biết m% của một số là b, số đó là b : m/100. Kết quả phải lớn hơn b khi m < 100.', 'If m% of a number is b, the number is b ÷ m/100. It must be bigger than b when m < 100.') } },
          { type: 'callout', kind: 'real', text: q('Ngân hàng ghi lãi suất 6% một năm. Gửi 2 000 000 đồng thì sau một năm tiền lãi là 6% của 2 000 000, tức 120 000 đồng.', 'A bank pays 6% interest a year. Deposit 2 000 000 dong and after one year the interest is 6% of 2 000 000, that is 120 000 dong.') },
          /* Added 12/12/2026 (idea only from Illustrative Mathematics 6–8, v3, Grade 6 Unit 3 "Unit Rates and Percentages", CC BY 4.0; words and pictures our own) */
          { type: 'figure', id: 'm6-pc-chain-doubleline', svg: picDoubleLine,
            alt: q('Hai tia số song song: tia trên ghi số sách 0, 30, 60, 90, 120; tia dưới ghi 0%, 25%, 50%, 75%, 100%; cặp 90 và 75% được khoanh nổi bật.', 'Two parallel number lines: top shows books 0, 30, 60, 90, 120; bottom shows 0%, 25%, 50%, 75%, 100%, with 90 and 75% highlighted.'),
            caption: q('Trục số đôi: 120 cuốn sách là 100%, nên 25%, 50%, 75% là 30, 60, 90 cuốn.', 'Double number line: 120 books is 100%, so 25%, 50%, and 75% are 30, 60, and 90 books.') }
        ]

      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ: tỉ số phần trăm a/b · 100% ở giữa, bốn nhánh: tỉ số a : b cùng đơn vị (30 : 200 = 3/20); lưới 100 ô tô 25 ô là 25%; m% của a là a · m/100 (25% của 80 là 20); biết m% của số là b thì số đó là b : m/100 (60 : 30/100 = 200).', 'Map: the percentage a/b · 100% in the middle with four branches: the ratio a : b in the same unit (30 : 200 = 3/20); a 100-cell grid with 25 shaded is 25%; m% of a is a · m/100 (25% of 80 is 20); if m% of a number is b, the number is b ÷ m/100 (60 ÷ 30/100 = 200).'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        links: [
          { lesson: 'm5-decimals', note: q('Phần trăm là phân số thập phân có mẫu 100: 25% = 25/100 = 0,25.', 'A percent is a decimal fraction over 100: 25% = 25/100 = 0.25.') },
          { lesson: 'm7-proportion', note: q('Lên lớp 7, hai tỉ số bằng nhau lập thành tỉ lệ thức, như 15 : 30 = 1 : 2.', 'In grade 7, two equal ratios form a proportion, such as 15 : 30 = 1 : 2.') }
        ],
        keyPoints: [
          { svg: picRatio, alt: q('15 : 30 = 1/2.', '15 : 30 = 1/2.'), text: q('Tỉ số a : b là thương của a chia cho b.', 'The ratio a : b is a divided by b.') },
          { svg: picUnits, alt: q('30 cm và 2 m: 30 : 200 = 3/20.', '30 cm and 2 m: 30 : 200 = 3/20.'), text: q('Hai đại lượng cùng loại phải đổi về cùng đơn vị.', 'Change two quantities of one kind to the same unit.') },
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
              { text: q('Chưa đổi 2 m ra 200 cm', 'He did not change 2 m to 200 cm'), correct: true, feedback: q('Đúng. Hai độ dài phải cùng đơn vị: 30 : 200 = 3/20. Thước ngắn hơn gậy nên tỉ số phải bé hơn 1.', 'Right. Both lengths need the same unit: 30 : 200 = 3/20. The ruler is shorter, so the ratio must be less than 1.') },
              { text: q('Phải lấy 2 : 30 mới đúng', 'It should be 2 : 30'), feedback: q('Đổi thứ tự là tính tỉ số của gậy và thước, khác câu hỏi. Lỗi thật là hai đơn vị khác nhau.', 'Swapping gives the ratio of the stick to the ruler, a different question. The real mistake is the two different units.') },
              { text: q('Minh đúng, tỉ số là 15', 'Minh is right, it is 15'), feedback: q('15 nghĩa là thước dài gấp 15 lần gậy, vô lí vì thước chỉ dài 30 cm.', '15 would mean the ruler is 15 times as long as the stick, which is impossible for a 30 cm ruler.') },
              { text: q('Phải lấy 30 − 2 = 28', 'It should be 30 − 2 = 28'), feedback: q('Tỉ số là phép chia, không phải phép trừ. Và vẫn phải đổi về cùng đơn vị trước.', 'A ratio is a division, not a subtraction. And the units still need to match first.') }
            ],
            explain: q('Trước khi lập tỉ số của hai đại lượng cùng loại, con đổi chúng về cùng một đơn vị đo.', 'Before writing the ratio of two quantities of the same kind, change them to the same unit.') },

          { id: 'p-grid', type: 'mcq', kind: 'explain',
            figure: { svg: figTwenty, alt: q('Hình gồm 20 ô vuông bằng nhau, 8 ô tô màu xanh lá.', 'A shape of 20 equal squares, 8 of them shaded green.') },
            prompt: q('Hình có 20 ô bằng nhau, 8 ô được tô. Phần tô chiếm bao nhiêu phần trăm hình?', 'The shape has 20 equal cells and 8 are shaded. What percentage of the shape is shaded?'),
            options: [
              { text: q('40%', '40%'), correct: true, feedback: q('Đúng. 8/20 · 100% = 40%. Nhân hình lên 5 lần thành 100 ô thì có 40 ô tô.', 'Right. 8/20 · 100% = 40%. Make the shape 5 times bigger, 100 cells, and 40 are shaded.') },
              { text: q('8%', '8%'), feedback: q('8% là 8 ô trong 100 ô. Hình này chỉ có 20 ô, nên phải chia 8 cho 20.', '8% is 8 cells out of 100. This shape has only 20 cells, so divide 8 by 20.') },
              { text: q('60%', '60%'), feedback: q('60% là phần không tô, 12 ô. Đề hỏi phần được tô.', '60% is the unshaded part, 12 cells. The question asks about the shaded part.') },
              { text: q('80%', '80%'), feedback: q('Nhân 8 với 10 là coi hình có 10 ô. Hình có 20 ô, nên 8/20 = 40/100.', 'Multiplying 8 by 10 treats the shape as 10 cells. It has 20, so 8/20 = 40/100.') }
            ],
            explain: q('Phần trăm luôn so với 100. Chia phần cho cả rồi nhân 100%.', 'A percent always compares with 100. Divide the part by the whole, then multiply by 100%.') },

          { id: 'p-updown', type: 'mcq', kind: 'what-if',
            prompt: q('Chiếc cặp giá 200 000 đồng. Nếu tăng giá 10% rồi lại giảm 10% thì giá cuối là bao nhiêu?', 'A school bag costs 200 000 dong. If the price goes up 10% and then down 10%, what is the final price?'),
            options: [
              { text: q('198 000 đồng', '198 000 dong'), correct: true, feedback: q('Đúng. Tăng 10% được 220 000. Giảm 10% của 220 000 là 22 000, còn 198 000 đồng.', 'Right. Up 10% gives 220 000. Down 10% of 220 000 is 22 000, leaving 198 000 dong.') },
              { text: q('200 000 đồng', '200 000 dong'), feedback: q('Hai lần 10% tính trên hai số khác nhau: 10% của 200 000 là 20 000, nhưng 10% của 220 000 là 22 000.', 'The two 10% are of different numbers: 10% of 200 000 is 20 000, but 10% of 220 000 is 22 000.') },
              { text: q('220 000 đồng', '220 000 dong'), feedback: q('Đây mới là giá sau khi tăng. Còn phải giảm 10% của 220 000, tức 22 000 đồng.', 'That is only the price after going up. You still take off 10% of 220 000, that is 22 000 dong.') }
            ],
            explain: q('Mỗi lần đổi giá theo phần trăm, phần trăm tính trên giá lúc đó, không phải giá ban đầu.', 'Each percentage change is taken of the price at that moment, not the starting price.') },

          { id: 'p-two-problems', type: 'classify', kind: 'explain',
            prompt: q('Mỗi bài sau là Bài toán 1 (tìm m% của một số) hay Bài toán 2 (tìm một số khi biết m% của nó)?', 'Is each problem Problem 1 (find m% of a number) or Problem 2 (find a number from m% of it)?'),
            buckets: [ { id: 'part', label: q('Biết số, tìm m% của nó', 'Know the number, find m% of it') }, { id: 'whole', label: q('Biết m% của số, tìm số đó', 'Know m% of it, find the number') } ],
            items: [
              { text: q('Áo 150 000 đồng giảm 20%. Được giảm bao nhiêu tiền?', 'A 150 000 dong shirt is 20% off. How much is taken off?'), bucket: 'part', feedback: q('Biết giá áo, tìm 20% của nó: 150 000 · 20/100 = 30 000 đồng.', 'The price is known; find 20% of it: 150 000 · 20/100 = 30 000 dong.') },
              { text: q('Lớp 40 bạn, 35% thích bóng đá. Bao nhiêu bạn thích bóng đá?', '35% of a class of 40 like football. How many is that?'), bucket: 'part', feedback: q('Biết cả lớp, tìm 35%: 40 · 35/100 = 14 bạn.', 'The class is known; find 35%: 40 · 35/100 = 14 pupils.') },
              { text: q('Gửi 2 000 000 đồng, lãi suất 6% một năm. Tiền lãi sau một năm?', '2 000 000 dong at 6% a year. What is the interest after a year?'), bucket: 'part', feedback: q('Biết tiền gửi, tìm 6%: 2 000 000 · 6/100 = 120 000 đồng.', 'The deposit is known; find 6%: 2 000 000 · 6/100 = 120 000 dong.') },
              { text: q('Vòi chảy 18 lít thì được 45% bể. Bể chứa bao nhiêu lít?', '18 litres fill 45% of a tank. How many litres does the tank hold?'), bucket: 'whole', feedback: q('Biết 45% là 18 lít, tìm cả bể: 18 : 45/100 = 40 lít.', '45% is 18 litres; find the whole: 18 ÷ 45/100 = 40 litres.') },
              { text: q('Đi được 9 km, bằng 75% quãng đường. Quãng đường dài bao nhiêu?', '9 km is 75% of a trip. How long is the trip?'), bucket: 'whole', feedback: q('Biết 75% là 9 km, tìm cả: 9 : 75/100 = 12 km.', '75% is 9 km; find the whole: 9 ÷ 75/100 = 12 km.') },
              { text: q('Được giảm 30 000 đồng, bằng 15% giá áo. Giá áo là bao nhiêu?', '30 000 dong off is 15% of the price. What is the price?'), bucket: 'whole', feedback: q('Biết 15% là 30 000, tìm cả: 30 000 : 15/100 = 200 000 đồng.', '15% is 30 000; find the whole: 30 000 ÷ 15/100 = 200 000 dong.') }
            ],
            explain: q('Biết cả, tìm phần thì nhân với m/100. Biết phần, tìm cả thì chia cho m/100.', 'Know the whole, find a part: multiply by m/100. Know a part, find the whole: divide by m/100.') },

          { id: 'p-of', type: 'numeric', kind: 'compute',
            prompt: q('Tính 25% của 80.', 'Work out 25% of 80.'),
            answer: 20, tolerance: 0,
            commonErrors: [
              { value: 3.2, feedback: q('80 : 25 = 3,2 là chia cho 25. 25% là 25/100, nên tính 80 · 25/100.', '80 ÷ 25 = 3.2 divides by 25. 25% is 25/100, so work out 80 · 25/100.') },
              { value: 2000, feedback: q('80 · 25 = 2 000 là quên chia cho 100.', '80 · 25 = 2 000 forgets to divide by 100.') },
              { value: 55, feedback: q('80 − 25 = 55 là trừ đi. Phần trăm của một số là phép nhân với m/100.', '80 − 25 = 55 subtracts. A percentage of a number means multiplying by m/100.') },
              { value: 320, feedback: q('25% là một phần tư, nên phải chia 80 cho 4, không nhân 80 với 4.', '25% is a quarter, so divide 80 by 4; do not multiply by 4.') }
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
            prompt: q('Nếu 12 bạn nữ bằng 40% thì cả lớp có 30 học sinh. Nếu 12 bạn nữ chỉ bằng 30% thì cả lớp có bao nhiêu học sinh?', 'If 12 girls are 40%, the class has 30 pupils. If 12 girls are only 30%, how many pupils are in the class?'),
            figure: { svg: picWhole30, alt: q('Dòng trên ghi 12 bạn = 40% cho 30 học sinh; mũi tên đổi 40% thành 30%, dòng dưới hỏi số học sinh cả lớp.', 'Top line shows 12 girls = 40% gives 30 pupils; a badge changes 40% to 30%, bottom line asks for the total pupils.') },
            options: [
              { text: q('40 học sinh', '40 pupils'), correct: true, feedback: q('Đúng! Ta tính 12 : 30/100 = 12 · 100 : 30 = 40 học sinh. Cùng 12 bạn mà tỉ lệ nhỏ đi thì cả lớp phải đông hơn.', 'Right! Compute 12 ÷ 30/100 = 12 · 100 ÷ 30 = 40 pupils. When the same 12 girls are a smaller percent, the class must be larger.') },
              { text: q('Vẫn 30 học sinh', 'Still 30 pupils'), feedback: q('12 bạn giờ chỉ là 30%, tức phần nhỏ hơn của cả lớp, nên cả lớp phải đông hơn 30. Thử lại: 30% của 30 là 9, không phải 12.', '12 girls are now only 30%, a smaller share of the class, so the class must exceed 30. Check: 30% of 30 is 9, not 12.') },
              { text: q('360 học sinh', '360 pupils'), feedback: q('360 là 12 · 30. Muốn tìm cả lớp khi biết 30% là 12, con phải chia: 12 : 30/100 = 40.', '360 is 12 · 30. To find the whole when 30% is 12, divide: 12 ÷ 30/100 = 40.') }
            ],
            explain: q('Biết 30% số học sinh là 12, số học sinh cả lớp là 12 : 30/100 = 40 học sinh.', 'Knowing 30% of the class is 12, the total is 12 ÷ 30/100 = 40 pupils.') }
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
            figure: { svg: "<svg viewBox=\"0 0 400 446\" role=\"img\" aria-label=\"Sơ đồ nối số thập phân lớp 5 với tính giá sau khi giảm 20% ở lớp 6\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Lớp 5: Tỉ số phần trăm</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Gr 5: Percentages</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">Giảm 20% = 0,20 × giá</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"130\" font-size=\"19\">20% off = 0.20 × price</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"162\" font-size=\"22\">Còn phải trả 80% giá gốc</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"185\" font-size=\"18\">Pay 80% of original price</text></g><path d=\"M200,209 L200,237 M193,228 L200,237 L207,228\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"243\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"277\" font-size=\"22\">Tính giá phải trả</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"300\" font-size=\"18\">Discounted price</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"334\" font-size=\"24\">250 000 × 80% = 200 000 đ</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"359\" font-size=\"19\">250 000 × 80% = 200 000 dong</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"391\" font-size=\"22\">Lấy giá gốc trừ phần giảm</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"414\" font-size=\"18\">Original minus 20% discount</text></g></svg>", alt: {"vi":"Giảm 20% nghĩa là chỉ phải trả 80% giá niêm yết: 250 000 × 0,8 = 200 000 đồng.","en":"A 20% discount means paying 80% of the list price: 250 000 × 0.8 = 200 000 dong."} },
            prompt: q('Đôi giày giá niêm yết 250 000 đồng, đang giảm 20%. Mẹ phải trả bao nhiêu tiền?', 'The shoes have a list price of 250 000 dong and are 20% off. How much does Mum pay?'),
            options: [
              { text: q('200 000 đồng', '200 000 dong'), correct: true, feedback: q('Đúng. 20% của 250 000 là 50 000, còn 250 000 − 50 000 = 200 000 đồng.', 'Right. 20% of 250 000 is 50 000, so 250 000 − 50 000 = 200 000 dong.') },
              { text: q('50 000 đồng', '50 000 dong'), feedback: q('50 000 đồng là số tiền được giảm, chưa phải số tiền mẹ trả.', '50 000 dong is the amount taken off, not what Mum pays.') },
              { text: q('230 000 đồng', '230 000 dong'), feedback: q('Con đã trừ 20 000 đồng. Giảm 20% là giảm 20% của 250 000, tức 50 000 đồng.', 'You took off 20 000 dong. 20% off means 20% of 250 000, that is 50 000 dong.') }
            ],
            explain: q('Giá phải trả = giá niêm yết − m% của giá niêm yết.', 'Price to pay = list price − m% of the list price.') },

          { id: 'a-two-shops', type: 'mcq', kind: 'real-world',
            prompt: q('Chiếc áo giá 150 000 đồng. Cửa hàng A giảm 20%, cửa hàng B giảm 25 000 đồng. Mua ở đâu rẻ hơn?', 'A shirt costs 150 000 dong. Shop A takes 20% off, shop B takes 25 000 dong off. Where is it cheaper?'),
            options: [
              { text: q('Cửa hàng A', 'Shop A'), correct: true, feedback: q('Đúng. A giảm 150 000 · 20/100 = 30 000 đồng, nhiều hơn 25 000. Ở A áo còn 120 000 đồng.', 'Right. A takes off 150 000 · 20/100 = 30 000 dong, more than 25 000. At A it costs 120 000 dong.') },
              { text: q('Cửa hàng B', 'Shop B'), feedback: q('B giảm 25 000 đồng, còn A giảm 20% của 150 000 là 30 000 đồng. Ở B áo còn 125 000 đồng.', 'B takes off 25 000 dong, but A takes 20% of 150 000, which is 30 000 dong. At B it costs 125 000 dong.') },
              { text: q('Như nhau', 'The same'), feedback: q('20% và 25 000 đồng không so trực tiếp được. Đổi 20% ra tiền: 30 000 đồng, khác 25 000.', '20% and 25 000 dong cannot be compared directly. Turn 20% into money: 30 000 dong, not 25 000.') }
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
            prompt: q('Bác Hoà gửi 5 000 000 đồng vào ngân hàng, lãi suất 6% một năm. Sau một năm, tiền lãi là bao nhiêu nghìn đồng?', 'Mr Hoa puts 5 000 000 dong in a bank at 6% interest a year. After one year, how many thousand dong of interest does he get?'),
            answer: 300, tolerance: 0, unit: q('nghìn đồng', 'thousand dong'),
            commonErrors: [
              { value: 5300, feedback: q('5 300 nghìn đồng là cả tiền gửi lẫn tiền lãi. Đề chỉ hỏi tiền lãi.', '5 300 thousand dong is the deposit plus the interest. The question asks only for the interest.') },
              { value: 30, feedback: q('Kiểm tra lại các chữ số 0: 5 000 000 · 6/100 = 300 000 đồng, tức 300 nghìn đồng.', 'Check the zeros: 5 000 000 · 6/100 = 300 000 dong, that is 300 thousand dong.') },
              { value: 3000, feedback: q('Thừa một chữ số 0: 300 000 đồng là 300 nghìn đồng.', 'One zero too many: 300 000 dong is 300 thousand dong.') }
            ],
            wrongFeedback: q('Tiền lãi một năm là 6% của tiền gửi: 5 000 000 · 6/100.', 'One year of interest is 6% of the deposit: 5 000 000 · 6/100.'),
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
            back: q('Với 30 cm và 2 m, phép tính 30 : 2 = 15 sai vì thước đâu dài gấp 15 lần gậy. Đổi 2 m = 200 cm: 30 : 200 = 3/20.', 'With 30 cm and 2 m, 30 ÷ 2 = 15 is wrong: the ruler is not 15 times as long as the stick. Change 2 m to 200 cm: 30 : 200 = 3/20.'),
            figure: { svg: picUnits, alt: q('30 : 200 = 3/20.', '30 : 200 = 3/20.') } },
          { id: 'percent', front: q('Tỉ số phần trăm của a và b tính thế nào?', 'How do you work out the percentage of a out of b?'),
            back: q('Tính a/b · 100%. Ví dụ 30 bạn trong 40 bạn: 30/40 · 100% = 75%.', 'Work out a/b · 100%. For example 30 pupils out of 40: 30/40 · 100% = 75%.') },
          { id: 'part', front: q('Muốn tìm m% của số a, con làm thế nào?', 'How do you find m% of a number a?'),
            back: q('Tính a · m/100. Ví dụ 25% của 80 là 80 · 25/100 = 20.', 'Work out a · m/100. For example 25% of 80 is 80 · 25/100 = 20.') },
          { id: 'whole', front: q('Biết m% của một số là b, tìm số đó thế nào?', 'If m% of a number is b, how do you find the number?'),
            back: q('Tính b : m/100. Ví dụ 30% của một số là 60 thì số đó là 60 : 30/100 = 200.', 'Work out b ÷ m/100. For example if 30% of a number is 60, the number is 60 ÷ 30/100 = 200.') },
          { id: 'myth-divide', front: q('Vì sao 25% của 80 không phải là 80 : 25?', 'Why is 25% of 80 not 80 ÷ 25?'),
            back: q('25% là 25/100, phải nhân: 80 · 25/100 = 20. Còn 80 : 25 = 3,2, quá nhỏ so với một phần tư của 80.', '25% is 25/100, so multiply: 80 · 25/100 = 20. And 80 ÷ 25 = 3.2 is far too small for a quarter of 80.') },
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
