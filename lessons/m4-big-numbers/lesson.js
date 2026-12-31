/* [Opus] m4-big-numbers - Số có nhiều chữ số: hàng và lớp (lớp 4). Original text and figures.
 * Pictures that are counted by tests/m4-big-numbers.test.js:
 *   base-ten blocks: <rect class="unit"> (1), <g class="rod"> (10), <g class="flat"> (100), <g class="cube"> (1 000),
 *   <rect class="box"> (a box of 100 000), <g class="crate"> (1 000 000), <rect class="box10k"> (a box of 10 000);
 *   the place-value board (3 houses x 3 rooms) comes from the widget model: <rect class="room" data-pow>, <text class="dg" data-pow>.
 * Every reading written in this file is the output of model.readVi / model.readEn for that number. */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card, arrow = KL.svg.arrow;
  var M = KL.widgets['m4-big-numbers/place-board'].model;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', HI = '#fde047';
  var MIL = M.CLASSES[0], THO = M.CLASSES[1], UNI = M.CLASSES[2];
  var WOOD = '#fde68a', EDGE = '#92400e';

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  /* Local Rule 91 bilingual SVG text helper: Grade 4 VI >= 21, EN >= 18, gap >= 1.15 * fs; plain <text> when VI === EN */
  function T(x, y, vi, en, opt) {
    opt = opt || {};
    var fs = Math.max(21, opt.size || 21);
    var fill = opt.fill || INK;
    var weight = opt.weight || 800;
    var anchor = opt.anchor || 'middle';
    var a = ' x="' + x + '" text-anchor="' + anchor + '" fill="' + fill + '" font-weight="' + weight + '"';
    if (!en || en === vi) return '<text' + a + ' y="' + y + '" font-size="' + fs + '">' + esc(vi) + '</text>';
    var enFs = Math.max(18, Math.round(fs * 0.82));
    var gap = Math.ceil(fs * 1.15);
    return '<g class="bi-svg"><text class="vi"' + a + ' y="' + y + '" font-size="' + fs + '">' + esc(vi) + '</text>' +
      '<text class="en"' + a + ' y="' + (y + gap) + '" font-size="' + enFs + '">' + esc(en) + '</text></g>';
  }

  function tick(x, y, k) { k = k || 1; return '<path d="M' + x + ',' + y + ' l' + 12 * k + ',' + 14 * k + ' l' + 24 * k + ',-' + 30 * k + '" fill="none" stroke="' + GREEN + '" stroke-width="' + 7 * k + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function cross(x, y, k) { k = k || 1; var d = 30 * k; return '<path d="M' + x + ',' + y + ' l' + d + ',' + d + ' M' + (x + d) + ',' + y + ' l-' + d + ',' + d + '" stroke="' + RED + '" stroke-width="' + 7 * k + '" stroke-linecap="round"/>'; }
  function num(x, y, s, size, fill, anchor) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + size + '" font-weight="800" fill="' + (fill || INK) + '">' + s + '</text>';
  }

  /* ---------- base-ten blocks ---------- */
  function unit(x, y, s) { return '<rect class="unit" x="' + x + '" y="' + y + '" width="' + s + '" height="' + s + '" fill="' + WOOD + '" stroke="' + EDGE + '" stroke-width="2.5"/>'; }
  function rod(x, y, w, horizontal) {
    var s = '<g class="rod"><rect x="' + x + '" y="' + y + '" width="' + (horizontal ? 10 * w : w) + '" height="' + (horizontal ? w : 10 * w) + '" fill="' + WOOD + '" stroke="' + EDGE + '" stroke-width="2.5"/>';
    for (var i = 1; i < 10; i++) s += horizontal
      ? '<path d="M' + (x + i * w) + ',' + y + ' v' + w + '" stroke="' + EDGE + '" stroke-width="1.2"/>'
      : '<path d="M' + x + ',' + (y + i * w) + ' h' + w + '" stroke="' + EDGE + '" stroke-width="1.2"/>';
    return s + '</g>';
  }
  function flat(x, y, w) {
    var s = '<g class="flat"><rect x="' + x + '" y="' + y + '" width="' + 10 * w + '" height="' + 10 * w + '" fill="' + WOOD + '" stroke="' + EDGE + '" stroke-width="2.5"/>';
    for (var i = 1; i < 10; i++) s += '<path d="M' + (x + i * w) + ',' + y + ' v' + 10 * w + ' M' + x + ',' + (y + i * w) + ' h' + 10 * w + '" stroke="' + EDGE + '" stroke-width="' + (w < 4 ? 0.6 : 1) + '"/>';
    return s + '</g>';
  }
  function cube(x, y, a, d) {
    var L = 10 * a, s = '<g class="cube">';
    s += '<path d="M' + x + ',' + y + ' l' + d + ',-' + d + ' h' + L + ' l-' + d + ',' + d + ' Z" fill="#fcd34d" stroke="' + EDGE + '" stroke-width="2.5" stroke-linejoin="round"/>';
    s += '<path d="M' + (x + L) + ',' + y + ' l' + d + ',-' + d + ' v' + L + ' l-' + d + ',' + d + ' Z" fill="#f59e0b" stroke="' + EDGE + '" stroke-width="2.5" stroke-linejoin="round"/>';
    s += '<rect x="' + x + '" y="' + y + '" width="' + L + '" height="' + L + '" fill="' + WOOD + '" stroke="' + EDGE + '" stroke-width="2.5"/>';
    for (var i = 1; i < 10; i++) {
      s += '<path d="M' + x + ',' + (y + i * a) + ' h' + L + ' l' + d + ',-' + d + '" fill="none" stroke="' + EDGE + '" stroke-width="1"/>';
      s += '<path d="M' + (x + i * a) + ',' + y + ' v' + L + '" stroke="' + EDGE + '" stroke-width="0.6"/>';
    }
    return s + '</g>';
  }
  function box(x, y, w, h, fill, stroke, cls) {
    return '<rect class="' + (cls || 'box') + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>' +
      '<path d="M' + (x + w / 2) + ',' + y + ' v' + h + '" stroke="' + stroke + '" stroke-width="2" opacity=".5"/>';
  }

  /* ---------- chain 1: 10 make 1 ---------- */
  var picTenOnes = card((function () {
    var s = '';
    for (var i = 0; i < 10; i++) s += unit(28 + (i % 5) * 28, 52 + Math.floor(i / 5) * 28, 22);
    return s + arrow(178, 78, 222, 78, MUTED) + rod(238, 67, 14, true) +
      T(92, 150, '10 đơn vị', '10 ones', { size: 22, weight: 800, fill: UNI.ink }) + T(308, 150, '1 chục', '1 ten', { size: 22, weight: 800, fill: UNI.ink });
  })());
  var picTenTens = card((function () {
    var s = '';
    for (var i = 0; i < 10; i++) s += rod(22 + i * 16, 16, 12);
    return s + arrow(192, 76, 232, 76, MUTED) + flat(250, 16, 12) +
      T(100, 168, '10 chục', '10 tens', { size: 22, weight: 800, fill: UNI.ink }) + T(310, 168, '1 trăm', '1 hundred', { size: 22, weight: 800, fill: UNI.ink });
  })());
  var picTenHundreds = card((function () {
    var s = '';
    for (var i = 0; i < 10; i++) s += flat(16 + (i % 5) * 34, 30 + Math.floor(i / 5) * 40, 3);
    return s + arrow(192, 62, 232, 62, MUTED) + cube(258, 30, 7, 22) +
      T(100, 150, '10 trăm', '10 hundreds', { size: 22, weight: 800, fill: UNI.ink }) + T(316, 150, '1 nghìn', '1 thousand', { size: 22, weight: 800, fill: THO.ink });
  })());
  var picTenHundredThousands = card((function () {
    var s = '';
    for (var i = 0; i < 10; i++) s += box(14 + (i % 5) * 36, 24 + Math.floor(i / 5) * 40, 30, 32, '#dbeafe', THO.ink);
    return s + arrow(200, 60, 236, 60, MUTED) +
      '<g class="crate"><rect x="248" y="14" width="140" height="92" rx="8" fill="' + MIL.fill + '" stroke="' + MIL.ink + '" stroke-width="4"/></g>' +
      num(318, 70, '1 000 000', 22, MIL.ink) +
      num(98, 140, '10 × 100 000', 22, THO.ink) + T(318, 140, '1 triệu', '1 million', { size: 22, weight: 800, fill: MIL.ink }) +
      T(116, 186, '10 trăm nghìn', '10 hundred thousands', { size: 21, weight: 700, fill: MUTED });
  })(), 224);

  /* ---------- chain 2: three houses ---------- */
  function bigHouse(c, rooms, valSize) {
    var x = 1, w = 398, s = '<path class="roof" d="M' + x + ',62 L' + (x + 30) + ',8 L' + (x + w - 30) + ',8 L' + (x + w) + ',62 Z" fill="' + c.fill + '" stroke="' + c.ink + '" stroke-width="3" stroke-linejoin="round"/>' +
      T(200, 30, c.vi, c.en, { size: 22, weight: 800, fill: c.ink });
    rooms.forEach(function (r, i) {
      var rx = x + i * w / 3;
      s += '<rect class="room" x="' + rx + '" y="66" width="' + w / 3 + '" height="' + (r.top ? 124 : 96) + '" fill="#fff" stroke="' + c.ink + '" stroke-width="3"/>';
      if (r.top) s += T(rx + w / 6, 102, r.top[0], r.top[1], { size: 22, weight: 800, fill: INK });
      var v = num(rx + w / 6, r.top ? 172 : 124, r.val, valSize || 22, c.ink);
      s += r.val.length > 10 ? v.replace('<text ', '<text letter-spacing="-1.2" ') : v;
    });
    return s;
  }
  var picHouseUnits = card(bigHouse(UNI, [{ top: ['trăm', 'hundreds'], val: '100' }, { top: ['chục', 'tens'], val: '10' }, { top: ['đơn vị', 'ones'], val: '1' }], 26), 200);
  var picHouseThousands = card(bigHouse(THO, [{ val: '100 000' }, { val: '10 000' }, { val: '1 000' }], 24), 180);
  var picHouseMillions = card(bigHouse(MIL, [{ val: '100 000 000' }, { val: '10 000 000' }, { val: '1 000 000' }], 21), 180);
  var picBoard = card(M.boardSvg(7420260, { y: 8 }) + num(200, 196, '7 420 260', 36, INK), 220);

  /* ---------- chain 3: the value of a digit ---------- */
  var picFiveWhere = card(M.boardSvg(352000, { y: 8, hi: 4 }) + arrow(196, 186, 196, 142, RED) +
    T(200, 210, 'hàng chục nghìn', 'ten thousands place', { size: 22, weight: 800, fill: RED }), 252);
  var picFiveValue = card((function () {
    var s = '';
    for (var i = 0; i < 5; i++) {
      var bx = i < 3 ? 20 + i * 125 : 82.5 + (i - 3) * 125, by = i < 3 ? 14 : 66;
      s += '<rect class="box10k" x="' + bx + '" y="' + by + '" width="110" height="44" rx="6" fill="#dbeafe" stroke="' + THO.ink + '" stroke-width="3"/>' + num(bx + 55, by + 31, '10 000', 22, THO.ink);
    }
    return s + num(200, 154, '5 × 10 000 = 50 000', 28, INK) + T(200, 198, '5 chục nghìn', '5 ten thousands', { size: 21, weight: 700, fill: MUTED });
  })(), 240);
  function fiveRow(y, before, after, value) {
    return '<text x="150" y="' + y + '" text-anchor="end" font-size="30" font-weight="800" fill="' + INK + '">' + before + '<tspan fill="' + RED + '">5</tspan>' + after + '</text>' +
      arrow(168, y - 11, 206, y - 11, MUTED, 4) + num(222, y, value, 30, RED, 'start');
  }
  var picFiveGrows = card(fiveRow(62, '32', '', '5') + fiveRow(122, '3', '2 000', '50 000') + fiveRow(182, '', '32 000', '500 000'));

  /* ---------- chain 4: reading by periods ---------- */
  function periodBoxes(n, y, labels) {
    var g = M.groups(n), cls = M.CLASSES.slice(3 - g.length), widths = g.map(function (d) { return Math.max(labels ? 104 : 0, 30 + d.length * 26); });
    var total = widths.reduce(function (a, b) { return a + b; }, 0) + (g.length - 1) * 16, x = 200 - total / 2, s = '';
    g.forEach(function (d, i) {
      var c = cls[i], w = widths[i];
      s += '<rect class="period" x="' + x + '" y="' + y + '" width="' + w + '" height="58" rx="10" fill="' + c.fill + '" stroke="' + c.ink + '" stroke-width="3"/>' + num(x + w / 2, y + 42, d, 40, c.ink);
      if (labels) s += T(x + w / 2, y + 88, c.vi, c.en, { size: 21, weight: 800, fill: c.ink });
      x += w + 16;
    });
    return s;
  }
  var picSplit = card(periodBoxes(7420260, 34, true) + T(200, 186, 'đếm từ phải sang trái', 'count from the right', { size: 21, weight: 700, fill: MUTED }), 224);
  function readRow(y, digits, c, vi, en) {
    return '<rect x="10" y="' + (y - 30) + '" width="70" height="40" rx="8" fill="' + c.fill + '" stroke="' + c.ink + '" stroke-width="3"/>' + num(45, y - 1, digits, 24, c.ink) +
      T(92, y - 4, vi, en, { size: 21, weight: 800, fill: INK, anchor: 'start' });
  }
  var picReadRows = card(readRow(46, '7', MIL, 'bảy triệu', 'seven million') +
    readRow(110, '420', THO, 'bốn trăm hai mươi nghìn', 'four hundred twenty thousand') +
    readRow(174, '260', UNI, 'hai trăm sáu mươi', 'two hundred sixty'), 214);
  var picReadZeros = card(readRow(46, '3', MIL, 'ba triệu', 'three million') +
    readRow(110, '002', THO, 'không trăm linh hai nghìn', 'two thousand') +
    readRow(174, '000', UNI, '(không đọc)', '(not read)'), 214);

  /* ---------- myths ---------- */
  var picMissingZeros = card(num(140, 64, '32 000', 44, RED) + cross(270, 30) +
    '<text x="140" y="136" text-anchor="middle" font-size="44" font-weight="800"><tspan fill="' + MIL.ink + '">3</tspan> <tspan fill="' + THO.ink + '">002</tspan> <tspan fill="' + UNI.ink + '">000</tspan></text>' +
    tick(270, 108) + T(200, 186, 'mỗi lớp đủ 3 chữ số', '3 digits in every period', { size: 21, weight: 700, fill: MUTED }), 224);
  var picZeroInside = card(readRow(46, '100', THO, 'một trăm nghìn', 'one hundred thousand') +
    readRow(110, '500', UNI, 'năm trăm', 'five hundred') +
    num(200, 186, '105 000 ≠ 100 500', 30, RED), 214);
  var picPlaceVsPeriod = card(M.boardSvg(0, { y: 8, hi: 3, empty: true }) +
    '<rect x="130" y="6" width="136" height="140" rx="6" fill="none" stroke="' + GREEN + '" stroke-width="4" stroke-dasharray="10 6"/>' +
    arrow(268, 192, 241, 140, RED) + T(304, 214, 'hàng nghìn', 'thousands place', { size: 21, weight: 800, fill: RED }) +
    T(88, 182, 'lớp nghìn', 'thousands period', { size: 21, weight: 800, fill: GREEN }), 254);

  /* hook: the speaker reads a number aloud */
  var picHook = card('<path d="M24,10 H376 a14,14 0 0 1 14,14 V134 a14,14 0 0 1 -14,14 H120 L92,174 L96,148 H24 a14,14 0 0 1 -14,-14 V24 a14,14 0 0 1 14,-14 Z" fill="#fff" stroke="' + MUTED + '" stroke-width="3"/>' +
    T(200, 44, 'ba triệu', 'three million', { size: 23, weight: 800, fill: INK }) +
    T(200, 106, 'không trăm linh hai nghìn', 'two thousand', { size: 22, weight: 800, fill: INK }) +
    '<rect x="150" y="176" width="226" height="60" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="3"/>' + num(263, 218, '? ? ?', 36, '#ca8a04') +
    '<circle cx="62" cy="212" r="22" fill="#fcd9b6" stroke="' + INK + '" stroke-width="2.5"/><path d="M40,206 A22,22 0 0 1 84,206 Z" fill="#3f2a1d"/>', 248);

  /* connect money diagram (Rule 91 compliant, no answer leak) */
  var picConnectMoney = (function () {
    var s = '<svg viewBox="0 0 400 412" role="img" aria-label="Sơ đồ nối các tờ 100 000 đồng với hàng triệu lớp 4">';
    s += '<rect x="14" y="14" width="372" height="196" rx="12" fill="#EFF6FF" stroke="#2563EB" stroke-width="2"/>';
    s += T(200, 48, 'Lớp 3: Hàng trăm nghìn', 'Gr 3: Hundred-thousands', { size: 21, weight: 700, fill: '#1D4ED8' });
    s += T(200, 108, '12 tờ × 100 000 đồng', '12 notes × 100 000 dong', { size: 22, weight: 700, fill: '#1E3A8A' });
    s += T(200, 168, 'Đủ 10 tờ thì đổi hàng', '10 notes: move up a place', { size: 21, weight: 600, fill: '#334155' });
    s += '<path d="M200,216 L200,248 M193,239 L200,248 L207,239" fill="none" stroke="#64748B" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>';
    s += '<rect x="14" y="254" width="372" height="144" rx="12" fill="#ECFDF5" stroke="#059669" stroke-width="2"/>';
    s += T(200, 290, 'Lớp 4: Hàng triệu', 'Gr 4: Millions place', { size: 21, weight: 700, fill: '#047857' });
    s += T(200, 352, '? đồng', '? dong', { size: 22, weight: 700, fill: '#065F46' });
    return s + '</svg>';
  })();

  /* summary: the whole lesson in four panels under one title */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 680" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="680" fill="#f8fafc"/>';
    s += '<rect x="84" y="8" width="232" height="62" rx="28" fill="#ede9fe" stroke="#7c3aed" stroke-width="4"/>' + T(200, 34, 'Hàng và lớp', 'Places and periods', { size: 22, weight: 800, fill: '#6d28d9' });
    function panel(y, title, inner, stroke) {
      return '<rect x="10" y="' + y + '" width="380" height="136" rx="16" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>' + T(200, y + 28, title[0], title[1], { size: 21, weight: 800, fill: INK }) + inner;
    }
    var ones = '';
    for (var i = 0; i < 10; i++) ones += rod(40 + i * 12, 144, 6);
    s += panel(82, ['Đủ 10 đổi 1', '10 make 1'], ones + arrow(170, 174, 214, 174, MUTED) + flat(232, 144, 6) + num(340, 186, '100', 30, UNI.ink), UNI.ink);
    var mini = '';
    M.CLASSES.forEach(function (c, ci) {
      var x = 30 + ci * 116;
      mini += '<path d="M' + x + ',316 L' + (x + 12) + ',294 L' + (x + 92) + ',294 L' + (x + 104) + ',316 Z" fill="' + c.fill + '" stroke="' + c.ink + '" stroke-width="3"/>';
      for (var k = 0; k < 3; k++) mini += '<rect x="' + (x + k * 104 / 3).toFixed(1) + '" y="318" width="' + (104 / 3).toFixed(1) + '" height="34" fill="#fff" stroke="' + c.ink + '" stroke-width="3"/>';
    });
    s += panel(230, ['3 lớp, 9 hàng', '3 periods, 9 places'], mini, THO.ink);
    s += panel(378, ['Giá trị theo hàng', 'Value depends on place'],
      '<text x="130" y="472" text-anchor="middle" font-size="34" font-weight="800" fill="' + INK + '">3<tspan fill="' + RED + '">5</tspan>2 000</text>' +
      arrow(214, 460, 250, 460, MUTED, 4) + num(316, 472, '50 000', 30, RED), RED);
    s += panel(526, ['Đọc từng lớp', 'Read period by period'],
      '<text x="200" y="622" text-anchor="middle" font-size="36" font-weight="800"><tspan fill="' + MIL.ink + '">3</tspan> <tspan fill="' + THO.ink + '">002</tspan> <tspan fill="' + UNI.ink + '">000</tspan></text>', MIL.ink);
    return s + '</svg>';
  })();

  /* ---------- Added 12/12/2026 (idea only from Illustrative Mathematics K–5, Grade 4 Unit 4 "From Hundredths to Hundred-Thousands", CC BY 4.0; words and pictures our own) ---------- */
  var picSwap94 = (function () {
    var D = ['9', '4', '6', '0', '2', '5', '0'], X = [80, 132, 172, 202, 252, 282, 312], s = '', OR = '#ea580c';
    D.forEach(function (d, i) { s += '<text class="digit" x="' + X[i] + '" y="122" text-anchor="middle" font-size="36" font-weight="800" fill="' + INK + '">' + d + '</text>'; });
    [X[0], X[1]].forEach(function (x) { s += '<circle class="swap" cx="' + x + '" cy="110" r="20" fill="none" stroke="' + OR + '" stroke-width="3" stroke-dasharray="6 4"/>'; });
    s += '<path d="M' + X[0] + ',86 Q' + (X[0] + X[1]) / 2 + ',50 ' + X[1] + ',86" fill="none" stroke="' + OR + '" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M' + (X[0] - 8) + ',74 L' + X[0] + ',86 L' + (X[0] + 10) + ',77 M' + (X[1] - 10) + ',77 L' + X[1] + ',86 L' + (X[1] + 8) + ',74" fill="none" stroke="' + OR + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
    s += '<circle cx="200" cy="176" r="26" fill="#fff7ed" stroke="' + OR + '" stroke-width="3"/>' + num(200, 187, '?', 30, OR);
    return card(s);
  })();

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  KL.registerLesson({
    id: 'm4-big-numbers',
    version: 5,
    minutes: 25,
    summary: q('Số ba triệu không trăm linh hai nghìn viết thế nào cho đúng? Con sẽ hiểu hàng, lớp và cách đọc số thật lớn.', 'How do you write three million two thousand correctly? Learn places, periods and how to read really big numbers.'),

    terms: [
      { vi: 'chữ số', en: 'digit', note: q('mười kí hiệu 0, 1, 2, …, 9 dùng để viết số', 'the ten symbols 0, 1, 2, ..., 9 used to write numbers') },
      { vi: 'hàng', en: 'place', note: q('chỗ đứng của một chữ số: đơn vị, chục, trăm, nghìn…', 'where a digit stands: ones, tens, hundreds, thousands...') },
      { vi: 'lớp', en: 'period', note: q('ba hàng liền nhau gộp lại: lớp đơn vị, lớp nghìn, lớp triệu', 'three places side by side: the ones, thousands and millions periods') },
      { vi: 'lớp đơn vị', en: 'ones period', note: q('hàng đơn vị, hàng chục, hàng trăm', 'ones, tens, hundreds') },
      { vi: 'lớp nghìn', en: 'thousands period', note: q('hàng nghìn, hàng chục nghìn, hàng trăm nghìn', 'thousands, ten thousands, hundred thousands') },
      { vi: 'lớp triệu', en: 'millions period', note: q('hàng triệu, hàng chục triệu, hàng trăm triệu', 'millions, ten millions, hundred millions') },
      { vi: 'giá trị của chữ số', en: 'value of a digit', note: q('chữ số 5 ở hàng chục nghìn có giá trị 50 000', 'a 5 in the ten thousands place is worth 50 000') },
      { vi: 'triệu', en: 'million', note: q('1 000 000, bằng 10 trăm nghìn', '1 000 000, the same as 10 hundred thousands') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Đọc, viết số lớn đến hàng trăm triệu và lớp triệu', en: 'Reading and writing big numbers up to hundred millions' },
        url: 'https://www.youtube.com/watch?v=odLbVGWlJgU' },
      { kind: 'video', lang: 'vi', source: 'VioEdu TV', verified: '2026-12-16',
        title: { vi: 'Phân biệt lớp đơn vị, lớp nghìn và các hàng số', en: 'Place value: ones period, thousands period, and digits' },
        url: 'https://www.youtube.com/watch?v=_78OsABM5Go' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Đọc, viết số có sáu chữ số đến 100 000 trở lên', en: 'Reading and writing 6-digit numbers from 100 000' },
        url: 'https://www.youtube.com/watch?v=HCs92pspq9g' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Giá trị theo hàng đến hàng triệu (tiếng Anh)', 'Place value to millions for kids (English)'),
        url: search('place value to millions for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Đọc số lớn theo từng lớp (tiếng Anh)', 'Reading large numbers by periods (English)'),
        url: search('reading large numbers periods place value grade 4') }
    ],

    steps: {
      hook: {
        scenario: q('Trên loa trường, cô giáo đọc tổng số trang sách cả trường đã đọc trong năm: “ba triệu không trăm linh hai nghìn” trang. Cả lớp ghi số vào phiếu.', 'Over the school speaker, a teacher reads out how many book pages the whole school has read this year: “three million two thousand” pages. Everyone writes it on a slip.'),
        figure: { svg: picHook, alt: q('Khung lời nói ghi “ba triệu không trăm linh hai nghìn”. Một bạn nhỏ nhìn phiếu ghi còn trống có vẽ dấu hỏi.', 'A speech bubble says “three million two thousand”. A child looks at an empty slip with question marks.') },
        prompt: q('Con ghi số đó vào phiếu thế nào?', 'How would you write that number on the slip?'),
        options: [
          { text: q('32 000', '32 000') },
          { text: q('3 200 000', '3 200 000') },
          { text: q('3 002 000', '3 002 000') }
        ],
        answer: 2,
        reveal: q('Viết đúng là 3 002 000. Lớp triệu có chữ số 3, lớp nghìn là 002, lớp đơn vị là 000.\nNhiều bạn viết nhầm thành 32 000 vì quên các chữ số 0. Hôm nay con sẽ hiểu vì sao mỗi lớp phải đủ 3 chữ số.', 'The right answer is 3 002 000. The millions period has 3, the thousands period is 002, the ones period is 000.\nMany children write 32 000 because they forget the zeros. Today you will see why every period needs 3 digits.')
      },

      explore: {
        intro: q('Đây là **bảng hàng và lớp** gồm ba ngôi nhà, mỗi nhà có ba phòng. Con chạm vào một phòng rồi bấm **Thêm 1** hoặc **Bớt 1**.', 'This is the **place-value board**: three houses with three rooms each. Tap a room, then press **Add 1** or **Take away 1**.'),
        widget: 'm4-big-numbers/place-board',
        tasks: [
          { id: 'value-5', auto: true, text: q('Con bấm nút 352 000, rồi chạm vào phòng có chữ số 5. Chữ số 5 có giá trị bao nhiêu?', 'Press 352 000, then tap the room with the digit 5. What is the 5 worth?') },
          { id: 'million', auto: true, text: q('Con bấm nút 999 999, chọn hàng đơn vị rồi bấm Thêm 1. Số mới là số nào?', 'Press 999 999, choose the ones place and press Add 1. What is the new number?') },
          { id: 'build-105', auto: true, text: q('Con tự tạo số 105 000 rồi nghe cách đọc.', 'Make the number 105 000 yourself and look at how it is read.') },
          { id: 'build-3002', auto: true, text: q('Con tạo số ba triệu không trăm linh hai nghìn. Lớp nghìn có mấy chữ số?', 'Make three million two thousand. How many digits does the thousands period have?') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Mọi số chỉ dùng mười chữ số từ 0 đến 9. Bí mật nằm ở **chỗ đứng** của chữ số.', 'Every number uses only the ten digits 0 to 9. The secret is **where** each digit stands.') },
          { type: 'chain', title: q('Đủ 10 thì đổi lên hàng trên', '10 make 1 of the next place'), items: [
            { svg: picTenOnes, alt: q('10 khối lập phương nhỏ ghép thành 1 thanh chục.', '10 small cubes join into 1 rod of ten.'),
              text: q('10 đơn vị gộp lại thành 1 chục.', '10 ones make 1 ten.') },
            { svg: picTenTens, alt: q('10 thanh chục ghép thành 1 tấm trăm có 10 hàng 10 ô.', '10 rods make 1 flat of a hundred, 10 rows of 10 squares.'),
              text: q('10 chục gộp lại thành 1 trăm.', '10 tens make 1 hundred.') },
            { svg: picTenHundreds, alt: q('10 tấm trăm xếp chồng lên nhau thành 1 khối nghìn.', '10 flats stacked up make 1 cube of a thousand.'),
              text: q('10 trăm xếp chồng thành 1 nghìn.', '10 hundreds stacked up make 1 thousand.') },
            { svg: picTenHundredThousands, alt: q('10 hộp, mỗi hộp 100 000, gộp thành 1 thùng 1 000 000.', '10 boxes of 100 000 each make 1 crate of 1 000 000.'),
              text: q('Cứ thế, 10 trăm nghìn gộp lại thành 1 triệu.', 'And so on: 10 hundred thousands make 1 million.') }
          ] },
          { type: 'chain', title: q('Ba ngôi nhà, mỗi nhà ba phòng', 'Three houses, three rooms each'), items: [
            { svg: picHouseUnits, alt: q('Ngôi nhà lớp đơn vị có ba phòng: trăm (100), chục (10), đơn vị (1).', 'The ones period house has three rooms: hundreds (100), tens (10), ones (1).'),
              text: q('Lớp đơn vị gồm hàng trăm, hàng chục, hàng đơn vị.', 'The ones period: hundreds, tens and ones.') },
            { svg: picHouseThousands, alt: q('Ngôi nhà lớp nghìn có ba phòng: 100 000, 10 000, 1 000.', 'The thousands period house has three rooms: 100 000, 10 000, 1 000.'),
              text: q('Lớp nghìn gồm hàng trăm nghìn, chục nghìn và nghìn.', 'The thousands period: hundred thousands, ten thousands, thousands.') },
            { svg: picHouseMillions, alt: q('Ngôi nhà lớp triệu có ba phòng: 100 000 000, 10 000 000, 1 000 000.', 'The millions period house has three rooms: 100 000 000, 10 000 000, 1 000 000.'),
              text: q('Lớp triệu gồm hàng trăm triệu, chục triệu và triệu.', 'The millions period: hundred millions, ten millions, millions.') },
            { svg: picBoard, alt: q('Ba ngôi nhà đứng cạnh nhau chứa số 7 420 260, mỗi phòng một chữ số.', 'The three houses side by side hold 7 420 260, one digit per room.'),
              text: q('Mỗi phòng một chữ số. Giữa hai lớp viết cách một khoảng trắng.', 'One digit per room. Leave a space between two periods.') }
          ] },
          { type: 'chain', title: q('Giá trị của chữ số phụ thuộc vào hàng', 'The value of a digit depends on its place'), items: [
            { svg: picFiveWhere, alt: q('Số 352 000 trên bảng hàng và lớp, chữ số 5 ở phòng hàng chục nghìn được tô vàng.', '352 000 on the board; the 5 in the ten thousands room is yellow.'),
              text: q('Trong 352 000, chữ số 5 đứng ở hàng chục nghìn.', 'In 352 000, the digit 5 is in the ten thousands place.') },
            { svg: picFiveValue, alt: q('5 hộp, mỗi hộp 10 000. 5 × 10 000 = 50 000.', '5 boxes of 10 000 each. 5 × 10 000 = 50 000.'),
              text: q('5 chục nghìn là 50 000. Đó là giá trị của chữ số 5.', '5 ten thousands is 50 000. That is the value of the 5.') },
            { svg: picFiveGrows, alt: q('Chữ số 5 trong 325 có giá trị 5, trong 352 000 là 50 000, trong 532 000 là 500 000.', 'The 5 in 325 is worth 5, in 352 000 it is worth 50 000, in 532 000 it is worth 500 000.'),
              text: q('Cùng chữ số 5, đứng hàng càng cao thì giá trị càng lớn.', 'The same digit 5 is worth more in a higher place.') }
          ] },
          { type: 'check', question: { id: 'c-value', type: 'mcq',
            prompt: q('Trong số 352 000, chữ số 3 có giá trị bao nhiêu?', 'In 352 000, what is the digit 3 worth?'),
            figure: { svg: card(M.boardSvg(352000, { y: 8, hi: 5 }), 150), alt: q('Số 352 000 trên bảng hàng và lớp, phòng chữ số 3 được tô vàng.', '352 000 on the board; the room with the 3 is yellow.') },
            options: [
              { text: q('300 000', '300 000'), correct: true, feedback: q('Đúng rồi. Chữ số 3 đứng ở hàng trăm nghìn nên có giá trị là 3 trăm nghìn, tức 300 000.', 'Yes! The 3 is in the hundred thousands place, so it is worth 3 hundred thousands: 300 000.') },
              { text: q('3', '3'), feedback: q('3 mới chỉ là chữ số thôi. Giá trị còn tuỳ vào chỗ đứng, mà chữ số này lại đứng ở hàng trăm nghìn.', '3 is just the digit itself. Its value depends on where it stands: the hundred thousands place.') },
              { text: q('3 000 000', '3 000 000'), feedback: q('Số 352 000 chỉ có 6 chữ số, chưa có lớp triệu. Con đếm hàng từ phải sang trái nhé.', '352 000 has only 6 digits: no millions period. Count places from the right.') },
              { text: q('3 000', '3 000'), feedback: q('Chữ số 3 đúng là thuộc lớp nghìn, nhưng trong lớp nghìn, chữ số này đứng ở phòng trăm nghìn chứ không phải hàng nghìn.', 'You may think it is in the thousands place because it is in the thousands period. Inside that period it is in the hundred thousands room.') }
            ],
            explain: q('Giá trị của chữ số = chữ số đó nhân với giá trị của hàng nó đứng.', 'The value of a digit = the digit times the value of its place.') } },
          { type: 'chain', title: q('Đọc số theo từng lớp', 'Reading a number period by period'), items: [
            { svg: picSplit, alt: q('Số 7 420 260 tách thành ba lớp: 7 là lớp triệu, 420 là lớp nghìn, 260 là lớp đơn vị.', '7 420 260 split into three periods: 7 millions, 420 thousands, 260 ones.'),
              text: q('Tách số thành từng lớp 3 chữ số, đếm từ phải sang trái.', 'Split the number into periods of 3 digits, counting from the right.') },
            { svg: picReadRows, alt: q('7 đọc là bảy triệu, 420 đọc là bốn trăm hai mươi nghìn, 260 đọc là hai trăm sáu mươi.', '7: seven million; 420: four hundred twenty thousand; 260: two hundred sixty.'),
              text: q('Đọc từng lớp từ trái sang phải, kèm tên lớp triệu, nghìn.', 'Read each period from left to right, adding million or thousand.') },
            { svg: picReadZeros, alt: q('3 đọc là ba triệu, 002 đọc là không trăm linh hai nghìn, lớp 000 không đọc.', '3: three million; 002: two thousand; the 000 period is not read.'),
              text: q('Lớp 002 đọc là “không trăm linh hai”. Lớp 000 thì không đọc.', 'The 002 period is read as two. A 000 period is not read.') }
          ] },
          { type: 'check', question: { id: 'c-read', type: 'mcq',
            prompt: q('Số 105 000 đọc là gì?', 'How do you read 105 000?'),
            options: [
              { text: q('một trăm linh năm nghìn', 'one hundred five thousand'), correct: true, feedback: q('Chính xác. Lớp nghìn là 105, đọc là “một trăm linh năm” rồi thêm chữ nghìn, còn lớp 000 thì không đọc.', 'Yes! The thousands period is 105, read one hundred five, then thousand. The 000 period is not read.') },
              { text: q('một trăm năm mươi nghìn', 'one hundred fifty thousand'), feedback: q('Đó là số 150 000. Trong 105 có chữ số 0 ở hàng chục nên phải đọc là “linh năm”.', 'That is 150 000. In 105 the tens digit is 0, so it is one hundred five, not one hundred fifty.') },
              { text: q('một nghìn không trăm linh năm', 'one thousand five'), feedback: q('Đó là số 1 005. Con đếm lại xem, lớp nghìn của 105 000 có 3 chữ số là 105.', 'That is 1 005. Count again: the thousands period of 105 000 is 105.') }
            ],
            explain: q('Tách lớp trước rồi mới đọc: 105 | 000.', 'Split into periods first, then read: 105 | 000.') } },
          { type: 'callout', kind: 'myth', text: q('**“Ba triệu không trăm linh hai nghìn viết là 32 000.”** Sai rồi. Lớp nghìn phải đủ 3 chữ số 002, lớp đơn vị là 000. Viết đúng là 3 002 000.', '**“Three million two thousand is 32 000.”** Wrong. The thousands period needs all 3 digits, 002, and the ones period is 000. The right way: 3 002 000.') },
          { type: 'figure', svg: picMissingZeros,
            alt: q('32 000 có dấu sai. 3 002 000 có dấu đúng, ba lớp tô ba màu.', '32 000 has a cross. 3 002 000 has a tick, its three periods in three colours.') },
          { type: 'callout', kind: 'myth', text: q('**“100 500 đọc là một trăm linh năm nghìn.”** Không phải. Lớp nghìn là 100, lớp đơn vị là 500. Đọc đúng là một trăm nghìn năm trăm.', '**“100 500 is one hundred five thousand.”** No. The thousands period is 100 and the ones period is 500. Read it: one hundred thousand five hundred.') },
          { type: 'figure', svg: picZeroInside,
            alt: q('100 500 có lớp nghìn là 100, đọc một trăm nghìn, và lớp đơn vị là 500, đọc năm trăm. 105 000 khác 100 500.', '100 500 split into the thousands period 100 and the ones period 500: one hundred thousand five hundred. 105 000 is not 100 500.') },
          { type: 'callout', kind: 'myth', text: q('**“Hàng nghìn và lớp nghìn là một.”** Không đâu. Hàng nghìn chỉ là một phòng. Lớp nghìn là cả ngôi nhà có 3 phòng.', '**“The thousands place and the thousands period are the same.”** No. The thousands place is one room. The thousands period is the whole house of 3 rooms.') },
          { type: 'figure', svg: picPlaceVsPeriod,
            alt: q('Bảng hàng và lớp còn trống: phòng hàng nghìn tô vàng, cả ngôi nhà lớp nghìn có viền xanh lá đứt nét.', 'The board: the thousands room is yellow; the whole thousands house has a dashed green outline.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ Hàng và lớp gồm bốn ô. Đủ 10 đổi 1: 10 thanh chục thành 1 tấm trăm. 3 lớp, 9 hàng: ba ngôi nhà, mỗi nhà ba phòng. Giá trị theo hàng: chữ số 5 trong 352 000 có giá trị 50 000. Đọc từng lớp: 3 002 000.', 'A map of places and periods in four panels. 10 make 1: 10 rods become 1 flat. 3 periods, 9 places: three houses with three rooms each. Value depends on place: the 5 in 352 000 is worth 50 000. Read period by period: 3 002 000.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picTenHundredThousands, alt: q('10 hộp 100 000 gộp thành 1 000 000.', '10 boxes of 100 000 make 1 000 000.'), text: q('Đủ 10 thì đổi lên hàng trên.', '10 of a place make 1 of the next.') },
          { svg: picBoard, alt: q('Ba ngôi nhà chứa số 7 420 260.', 'Three houses holding 7 420 260.'), text: q('Ba lớp: đơn vị, nghìn, triệu.', 'Three periods: ones, thousands, millions.') },
          { svg: picHouseThousands, alt: q('Ngôi nhà lớp nghìn có 3 phòng.', 'The thousands house has 3 rooms.'), text: q('Mỗi lớp có 3 hàng.', 'Each period has 3 places.') },
          { svg: picFiveGrows, alt: q('Chữ số 5 có giá trị 5, 50 000 hoặc 500 000 tuỳ chỗ đứng.', 'The 5 is worth 5, 50 000 or 500 000 depending on its place.'), text: q('Giá trị chữ số phụ thuộc vào hàng.', 'A digit\'s value depends on its place.') },
          { svg: picReadRows, alt: q('7 420 260 đọc từng lớp.', '7 420 260 read period by period.'), text: q('Đọc từng lớp, từ trái sang phải.', 'Read each period, left to right.') },
          { svg: picMissingZeros, alt: q('32 000 sai, 3 002 000 đúng.', '32 000 wrong, 3 002 000 right.'), text: q('Lớp thiếu chữ số thì viết 0.', 'Fill a short period with zeros.') }
        ],
        links: [
          { lesson: 'm3-money', note: q('Ở lớp 3 con đã đếm tiền đến hàng trăm nghìn. Lên lớp 4 con ghép 10 đơn vị của hàng trăm nghìn để bước sang lớp triệu.', 'In grade 3 you counted money up to the hundred thousands place. In grade 4 you group 10 of that place to step into the millions period.') }
        ]
      },

      practice: {
        questions: [
          { id: 'p-read', type: 'mcq', kind: 'explain',
            prompt: q('Số 2 040 500 đọc là gì?', 'How do you read 2 040 500?'),
            options: [
              { text: q('hai triệu không trăm bốn mươi nghìn năm trăm', 'two million forty thousand five hundred'), correct: true, feedback: q('Đúng rồi. Tách lớp: 2 | 040 | 500, rồi đọc từng lớp.', 'Yes. Split it into 2 | 040 | 500, then read each period.') },
              { text: q('hai triệu bốn trăm nghìn không trăm linh năm', 'two million four hundred thousand five'), feedback: q('Đó là số 2 400 005. Con xem lại chỗ đứng của chữ số 4 và chữ số 5.', 'That is 2 400 005. Check where the 4 and the 5 stand.') },
              { text: q('hai triệu không trăm linh bốn nghìn năm trăm', 'two million four thousand five hundred'), feedback: q('Đó là số 2 004 500. Trong 040, chữ số 4 ở hàng chục nghìn.', 'That is 2 004 500. In 040, the 4 is in the ten thousands place.') }
            ],
            explain: q('Tách lớp: 2 | 040 | 500. Đọc từng lớp từ trái sang phải.', 'Split it: 2 | 040 | 500. Read each period from left to right.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Minh nghe “sáu triệu không trăm hai mươi nghìn” và viết 6 200 000. Minh sai ở đâu?', 'Minh hears “six million twenty thousand” and writes 6 200 000. What went wrong?'),
            options: [
              { text: q('Chữ số 2 sai hàng, phải là 6 020 000', 'The 2 is misplaced: it is 6 020 000'), correct: true, feedback: q('Đúng rồi. 20 nghìn thì lớp nghìn là 020, chữ số 2 ở hàng chục nghìn.', 'Yes. 20 thousand makes the thousands period 020, with the 2 in the ten thousands place.') },
              { text: q('Minh viết đúng rồi, không sai chỗ nào', 'Minh is right, nothing is wrong'), feedback: q('6 200 000 là sáu triệu hai trăm nghìn, nhiều hơn số Minh nghe.', '6 200 000 is six million two hundred thousand, more than Minh heard.') },
              { text: q('Thừa chữ số 0, phải là 620 000', 'There is one zero too many: 620 000'), feedback: q('620 000 chưa có lớp triệu. Minh nghe thấy “sáu triệu”.', '620 000 has no millions. Minh heard “six million”.') }
            ],
            explain: q('Lớp nghìn phải đủ 3 chữ số: 6 | 020 | 000.', 'The thousands period needs 3 digits: 6 | 020 | 000.') },

          { id: 'p-value', type: 'mcq', kind: 'explain',
            prompt: q('Trong số 8 614 350, chữ số nào có giá trị 10 000?', 'In 8 614 350, which digit is worth 10 000?'),
            options: [
              { text: q('chữ số 1', 'the digit 1'), correct: true, feedback: q('Đúng rồi. Chữ số 1 đứng ở hàng chục nghìn nên có giá trị 10 000.', 'Yes. The 1 is in the ten thousands place, so it is worth 10 000.') },
              { text: q('chữ số 4', 'the digit 4'), feedback: q('Chữ số 4 đứng ở hàng nghìn nên có giá trị 4 000.', 'The 4 is in the thousands place, so it is worth 4 000.') },
              { text: q('chữ số 6', 'the digit 6'), feedback: q('Chữ số 6 đứng ở hàng trăm nghìn nên có giá trị 600 000.', 'The 6 is in the hundred thousands place, so it is worth 600 000.') },
              { text: q('chữ số 8', 'the digit 8'), feedback: q('Chữ số 8 đứng ở hàng triệu nên có giá trị 8 000 000.', 'The 8 is in the millions place, so it is worth 8 000 000.') }
            ],
            explain: q('Đếm hàng từ phải sang trái: đơn vị, chục, trăm, nghìn, chục nghìn.', 'Count places from the right: ones, tens, hundreds, thousands, ten thousands.') },

          { id: 'p-carry', type: 'mcq', kind: 'what-if',
            prompt: q('Hàng chục nghìn đang có chữ số 9. Nếu thêm 1 chục nghìn nữa thì sao?', 'The ten thousands place shows 9. What happens if you add 1 more ten thousand?'),
            options: [
              { text: q('Về 0, còn hàng trăm nghìn thêm 1', 'It goes to 0, hundred thousands go up 1'), correct: true, feedback: q('Đúng rồi đó. 10 chục nghìn đổi thành 1 trăm nghìn, giống như con đã thấy trên bảng.', 'Yes! 10 ten thousands make 1 hundred thousand, as you saw on the board.') },
              { text: q('Phòng hàng chục nghìn sẽ ghi số 10', 'The ten thousands room will show 10'), feedback: q('Mỗi phòng chỉ chứa một chữ số, từ 0 đến 9. Đủ 10 thì phải đổi lên hàng trên.', 'Each room holds one digit, 0 to 9. At 10 you must move 1 up to the next place.') },
              { text: q('Không thêm được nữa vì đã đến số 9', 'You cannot add any more after number 9'), feedback: q('Vẫn thêm được con ạ. Khi một hàng đủ 10 đơn vị, con nhớ lại cách đổi sang hàng liền trên nhé.', 'You can still add 1. When a place reaches 10, remember how it regroups to the next place on the left.') }
            ],
            explain: q('10 đơn vị của một hàng bằng 1 đơn vị của hàng liền trên.', '10 of one place equal 1 of the next place up.') },

          { id: 'p-classify', type: 'classify', kind: 'explain',
            prompt: q('Mỗi hàng dưới đây thuộc lớp nào?', 'Which period does each place belong to?'),
            buckets: [ { id: 'units', label: q('Lớp đơn vị', 'Ones period') }, { id: 'thousands', label: q('Lớp nghìn', 'Thousands period') }, { id: 'millions', label: q('Lớp triệu', 'Millions period') } ],
            items: [
              { text: q('hàng chục', 'tens'), bucket: 'units', feedback: q('Hàng chục ở ngôi nhà đầu tiên bên phải, cùng hàng đơn vị và hàng trăm.', 'Tens live in the first house on the right, with ones and hundreds.') },
              { text: q('hàng trăm', 'hundreds'), bucket: 'units', feedback: q('Hàng trăm là phòng thứ ba của lớp đơn vị.', 'Hundreds is the third room of the ones period.') },
              { text: q('hàng nghìn', 'thousands'), bucket: 'thousands', feedback: q('Hàng nghìn là phòng đầu tiên của lớp nghìn.', 'Thousands is the first room of the thousands period.') },
              { text: q('hàng trăm nghìn', 'hundred thousands'), bucket: 'thousands', feedback: q('Hàng trăm nghìn là phòng cao nhất của lớp nghìn.', 'Hundred thousands is the top room of the thousands period.') },
              { text: q('hàng chục nghìn', 'ten thousands'), bucket: 'thousands', feedback: q('Hàng chục nghìn nằm giữa hàng nghìn và hàng trăm nghìn.', 'Ten thousands sits between thousands and hundred thousands.') },
              { text: q('hàng triệu', 'millions'), bucket: 'millions', feedback: q('Hàng triệu mở đầu lớp triệu.', 'Millions starts the millions period.') },
              { text: q('hàng chục triệu', 'ten millions'), bucket: 'millions', feedback: q('Hàng chục triệu thuộc lớp triệu.', 'Ten millions belongs to the millions period.') },
              { text: q('hàng trăm triệu', 'hundred millions'), bucket: 'millions', feedback: q('Hàng trăm triệu là phòng cao nhất của lớp triệu.', 'Hundred millions is the top room of the millions period.') }
            ],
            explain: q('Mỗi lớp gồm 3 hàng liền nhau: đơn vị, chục, trăm của lớp đó.', 'Each period has 3 places side by side: its ones, tens and hundreds.') },

          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: q('Xếp các hàng từ thấp đến cao, bắt đầu từ hàng đơn vị.', 'Put the places in order from lowest to highest, starting with ones.'),
            items: [
              { text: q('hàng đơn vị', 'ones') },
              { text: q('hàng chục', 'tens') },
              { text: q('hàng trăm', 'hundreds') },
              { text: q('hàng nghìn', 'thousands') },
              { text: q('hàng chục nghìn', 'ten thousands') },
              { text: q('hàng trăm nghìn', 'hundred thousands') }
            ],
            wrongFeedback: q('Mỗi hàng lớn gấp 10 lần hàng ngay trước nó. Con thử nhớ lại 10 đơn vị là 1 chục, 10 chục là 1 trăm…', 'Each place is 10 times the one before it. Remember: 10 ones make 1 ten, 10 tens make 1 hundred...'),
            explain: q('Cứ 10 đơn vị của một hàng thì bằng 1 đơn vị của hàng liền trên.', '10 of one place make 1 of the next place up.') },

          { id: 'p-build', type: 'numeric', kind: 'compute',
            prompt: q('Số gồm 3 triệu, 5 chục nghìn và 2 đơn vị là số nào?', 'Which number is made of 3 millions, 5 ten thousands and 2 ones?'),
            answer: 3050002, tolerance: 0,
            commonErrors: [
              { value: 352, feedback: q('Con viết liền 3, 5, 2 mà quên các hàng ở giữa. Các hàng trống phải viết chữ số 0.', 'You wrote 3, 5, 2 side by side and left out the places between. Empty places need a 0.') },
              { value: 3500002, feedback: q('Chữ số 5 đang ở hàng trăm nghìn rồi. Đề bài cho 5 chục nghìn nên lớp nghìn phải là 050.', 'That puts the 5 in the hundred thousands place. 5 ten thousands means the thousands period is 050.') },
              { value: 3052, feedback: q('Con mới viết tới lớp nghìn thôi. Có 3 triệu thì số phải có đủ ba lớp.', 'That stops at the thousands. With 3 millions the number needs all three periods.') }
            ],
            wrongFeedback: q('Con vẽ ba ngôi nhà rồi đặt từng chữ số vào đúng phòng. Phòng trống thì ghi 0.', 'Draw the three houses and put each digit in its room. Empty rooms get a 0.'),
            explain: q('3 | 050 | 002, tức là 3 050 002.', '3 | 050 | 002, that is 3 050 002.') },

          /* Added 12/12/2026 (idea only from Illustrative Mathematics K–5, Grade 4 Unit 4 "From Hundredths to Hundred-Thousands", CC BY 4.0; words and pictures our own) */
          { id: 'm4-bn-whatif-swap', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu đổi chỗ chữ số 9 và 4 trong số 9 460 250, chữ số 4 có giá trị mới là mấy?', 'If you swap digits 9 and 4 in 9 460 250, what is the new value of digit 4?'),
            figure: { svg: picSwap94, alt: q('Số 9 460 250 có chữ số 9 và 4 được khoanh tròn kèm mũi tên hai chiều đổi chỗ, bên dưới là dấu hỏi.', 'Number 9 460 250 with digits 9 and 4 circled and a double-headed swap arrow above them, with a question mark below.') },
            options: [
              { text: q('4 000 000', '4 000 000'), correct: true, feedback: q('Đúng! Số mới là 4 960 250, chữ số 4 đứng ở hàng triệu nên có giá trị 4 000 000.', 'Right! The new number is 4 960 250, so digit 4 is in the millions place: 4 000 000.') },
              { text: q('400 000', '400 000'), feedback: q('400 000 là giá trị cũ khi chữ số 4 ở hàng trăm nghìn. Đổi chỗ với 9 thì 4 lên hàng triệu.', '400 000 was its old value in the hundred thousands. Swapping with 9 moves 4 to millions.') },
              { text: q('900 000', '900 000'), feedback: q('900 000 là giá trị mới của chữ số 9. Đề hỏi chữ số 4, giờ đứng ở hàng triệu.', '900 000 is the new value of digit 9. The question asks for digit 4, now in the millions place.') }
            ],
            explain: q('Đổi chỗ 9 và 4 được số 4 960 250. Chữ số 4 ở hàng triệu nên có giá trị là 4 000 000.', 'Swapping 9 and 4 makes 4 960 250. Digit 4 is in the millions place, worth 4 000 000.') }
        ]
      },

      apply: {
        intro: q('Số lớn có mặt ở khắp nơi như trên tiền, hoá đơn hay giá đồ dùng. Con thử áp dụng nhé.', 'Big numbers are everywhere: money, receipts and price tags. Try these.'),
        questions: [
          { id: 'a-money', type: 'mcq', kind: 'connect',
            figure: { svg: picConnectMoney, alt: q('12 tờ 100 000 đồng, ô kết quả ở lớp 4 để dấu hỏi.', 'Twelve 100 000 dong notes; the grade 4 result box shows a question mark.') },
            prompt: q('Mẹ có 12 tờ tiền, mỗi tờ 100 000 đồng. Mẹ có tất cả bao nhiêu tiền?', 'Mum has 12 notes of 100 000 dong each. How much money does she have?'),
            options: [
              { text: q('1 200 000 đồng', '1 200 000 dong'), correct: true, feedback: q('Đúng rồi. 10 tờ là 1 triệu, thêm 2 tờ là 200 000 đồng nữa.', 'Yes. 10 notes make 1 million, and 2 more notes add 200 000 dong.') },
              { text: q('1 020 000 đồng', '1 020 000 dong'), feedback: q('1 020 000 chỉ hơn 1 triệu 20 000 đồng. Hai tờ còn lại đáng bao nhiêu?', '1 020 000 is only 20 000 more than a million. How much are the other two notes worth?') },
              { text: q('12 000 000 đồng', '12 000 000 dong'), feedback: q('12 000 000 đồng là 12 triệu. Đổi 10 tờ trước, rồi đếm số tờ còn lại.', '12 000 000 dong is 12 million. Trade 10 notes first, then count what is left.') }
            ],
            explain: q('12 trăm nghìn = 10 trăm nghìn + 2 trăm nghìn = 1 200 000.', '12 hundred thousands = 10 hundred thousands + 2 hundred thousands = 1 200 000.') },

          { id: 'a-sun', type: 'mcq', kind: 'real-world',
            prompt: q('Cô thu ngân đọc giá bộ bàn học là “bốn triệu không trăm tám mươi nghìn” đồng. Cách viết nào đúng trên hoá đơn?', 'The cashier reads a desk price as “four million eighty thousand” dong. Which way is right on the receipt?'),
            options: [
              { text: q('4 080 000 đồng', '4 080 000 dong'), correct: true, feedback: q('Đúng lắm. Lớp triệu là 4, lớp nghìn là 080 và lớp đơn vị là 000.', 'Yes! The millions period is 4, the thousands period is 080 and the ones period is 000.') },
              { text: q('4 800 000 đồng', '4 800 000 dong'), feedback: q('4 800 000 đọc là bốn triệu tám trăm nghìn, lớn hơn số tiền cô thu ngân đọc.', '4 800 000 is four million eight hundred thousand, which is more than the cashier said.') },
              { text: q('4 008 000 đồng', '4 008 000 dong'), feedback: q('4 008 000 đọc là bốn triệu không trăm linh tám nghìn, chữ số 8 đang ở hàng nghìn thay vì hàng chục nghìn.', '4 008 000 is four million eight thousand; digit 8 sits in thousands instead of ten thousands.') }
            ],
            explain: q('Viết từng lớp đủ 3 chữ số: 4 | 080 | 000.', 'Write each period with 3 digits: 4 | 080 | 000.') },

          { id: 'a-price', type: 'mcq', kind: 'real-world',
            prompt: q('Một chiếc xe đạp giá 2 380 000 đồng. Chữ số 8 ở hàng nào?', 'A bike costs 2 380 000 dong. Which place is the digit 8 in?'),
            options: [
              { text: q('hàng chục nghìn', 'ten thousands'), correct: true, feedback: q('Đúng rồi. Lớp nghìn là 380, chữ số 8 đứng giữa nên ở hàng chục nghìn.', 'Yes. The thousands period is 380; the 8 is in the middle, the ten thousands place.') },
              { text: q('hàng nghìn', 'thousands'), feedback: q('Hàng nghìn là chữ số 0 đứng cuối lớp nghìn.', 'The thousands place holds the 0 at the end of that period.') },
              { text: q('hàng trăm nghìn', 'hundred thousands'), feedback: q('Hàng trăm nghìn là chữ số 3.', 'The hundred thousands place holds the 3.') },
              { text: q('hàng triệu', 'millions'), feedback: q('Hàng triệu là chữ số 2. Con đếm hàng từ phải sang, bắt đầu từ hàng đơn vị nhé.', 'The millions place holds the 2. Count places from the right, starting at the ones.') }
            ],
            explain: q('Tách lớp 2 | 380 | 000, rồi xem chữ số đứng ở phòng nào trong lớp.', 'Split 2 | 380 | 000, then see which room of the period the digit is in.') }
        ],
        mission: q('Con tìm một số có từ 6 chữ số trở lên trên hoá đơn, vỏ hộp hay sách báo. Con viết lại, tách lớp bằng khoảng trắng rồi đọc cho bố mẹ nghe.', 'Find a number with 6 or more digits on a bill, a box or in a book. Copy it with spaces between periods and read it to your parents.')
      },

      review: {
        cards: [
          { id: 'ten-make-one', front: q('Vì sao 10 trăm nghìn bằng 1 triệu?', 'Why do 10 hundred thousands make 1 million?'),
            back: q('Vì 10 đơn vị của một hàng bằng 1 đơn vị của hàng liền trên. Hàng triệu đứng ngay trên hàng trăm nghìn.', 'Because 10 of one place make 1 of the next place up, and millions come right after hundred thousands.'),
            figure: { svg: picTenHundredThousands, alt: q('10 hộp 100 000 gộp thành 1 000 000.', '10 boxes of 100 000 make 1 000 000.') } },
          { id: 'thousands-period', front: q('Lớp nghìn gồm những hàng nào?', 'Which places make up the thousands period?'),
            back: q('Hàng nghìn, hàng chục nghìn và hàng trăm nghìn.', 'Thousands, ten thousands and hundred thousands.') },
          { id: 'value-five', front: q('Chữ số 5 trong 352 000 có giá trị bao nhiêu? Vì sao?', 'What is the 5 in 352 000 worth? Why?'),
            back: q('50 000, vì chữ số 5 đứng ở hàng chục nghìn.', '50 000, because the 5 is in the ten thousands place.') },
          { id: 'missing-zeros', front: q('Ba triệu không trăm linh hai nghìn viết thế nào? Vì sao không phải 32 000?', 'How do you write three million two thousand? Why not 32 000?'),
            back: q('3 002 000. Lớp nghìn phải đủ 3 chữ số 002, lớp đơn vị là 000.', '3 002 000. The thousands period needs 3 digits, 002, and the ones period is 000.') },
          { id: 'zero-inside', front: q('100 500 đọc thế nào?', 'How do you read 100 500?'),
            back: q('Một trăm nghìn năm trăm. Tách lớp 100 | 500 trước khi đọc để không nhầm sang 105 000.', 'One hundred thousand five hundred. Split 100 | 500 before reading so you do not mix it up with 105 000.') },
          { id: 'place-period', front: q('Hàng và lớp khác nhau thế nào? Cho một ví dụ.', 'How is a place different from a period? Give an example.'),
            back: q('Mỗi hàng giữ một chữ số. Một lớp gồm 3 hàng, ví dụ lớp nghìn gồm hàng nghìn, chục nghìn, trăm nghìn.', 'A place holds one digit. A period is 3 places, like thousands, ten thousands and hundred thousands.') },
          { id: 'money-million', front: q('Cần mấy tờ 100 000 đồng để đủ 1 triệu đồng?', 'How many 100 000 dong notes make 1 million dong?'),
            back: q('10 tờ, vì 10 trăm nghìn bằng 1 triệu.', '10 notes, because 10 hundred thousands make 1 million.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
