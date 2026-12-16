/* [Opus] m4-big-numbers - Số có nhiều chữ số: hàng và lớp (lớp 4). Original text and figures.
 * Pictures that are counted by tests/m4-big-numbers.test.js:
 *   base-ten blocks: <rect class="unit"> (1), <g class="rod"> (10), <g class="flat"> (100), <g class="cube"> (1 000),
 *   <rect class="box"> (a box of 100 000), <g class="crate"> (1 000 000), <rect class="box10k"> (a box of 10 000);
 *   the place-value board (3 houses x 3 rooms) comes from the widget model: <rect class="room" data-pow>, <text class="dg" data-pow>.
 * Every reading written in this file is the output of model.readVi / model.readEn for that number. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var M = KL.widgets['m4-big-numbers/place-board'].model;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', HI = '#fde047';
  var MIL = M.CLASSES[0], THO = M.CLASSES[1], UNI = M.CLASSES[2];
  var WOOD = '#fde68a', EDGE = '#92400e';

  function tick(x, y, k) { k = k || 1; return '<path d="M' + x + ',' + y + ' l' + 12 * k + ',' + 14 * k + ' l' + 24 * k + ',-' + 30 * k + '" fill="none" stroke="' + GREEN + '" stroke-width="' + 7 * k + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function cross(x, y, k) { k = k || 1; var d = 30 * k; return '<path d="M' + x + ',' + y + ' l' + d + ',' + d + ' M' + (x + d) + ',' + y + ' l-' + d + ',' + d + '" stroke="' + RED + '" stroke-width="' + 7 * k + '" stroke-linecap="round"/>'; }
  function num(x, y, s, size, fill, anchor) {   // a number: same in both languages, one line
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + size + '" font-weight="800" fill="' + (fill || INK) + '">' + s + '</text>';
  }

  /* ---------- base-ten blocks ---------- */
  function unit(x, y, s) { return '<rect class="unit" x="' + x + '" y="' + y + '" width="' + s + '" height="' + s + '" fill="' + WOOD + '" stroke="' + EDGE + '" stroke-width="2.5"/>'; }
  /* a rod of 10 units; vertical (w x 10w) or horizontal (10w x w) */
  function rod(x, y, w, horizontal) {
    var s = '<g class="rod"><rect x="' + x + '" y="' + y + '" width="' + (horizontal ? 10 * w : w) + '" height="' + (horizontal ? w : 10 * w) + '" fill="' + WOOD + '" stroke="' + EDGE + '" stroke-width="2.5"/>';
    for (var i = 1; i < 10; i++) s += horizontal
      ? '<path d="M' + (x + i * w) + ',' + y + ' v' + w + '" stroke="' + EDGE + '" stroke-width="1.2"/>'
      : '<path d="M' + x + ',' + (y + i * w) + ' h' + w + '" stroke="' + EDGE + '" stroke-width="1.2"/>';
    return s + '</g>';
  }
  /* a flat of 100 units: 10 x 10 grid, side 10w */
  function flat(x, y, w) {
    var s = '<g class="flat"><rect x="' + x + '" y="' + y + '" width="' + 10 * w + '" height="' + 10 * w + '" fill="' + WOOD + '" stroke="' + EDGE + '" stroke-width="2.5"/>';
    for (var i = 1; i < 10; i++) s += '<path d="M' + (x + i * w) + ',' + y + ' v' + 10 * w + ' M' + x + ',' + (y + i * w) + ' h' + 10 * w + '" stroke="' + EDGE + '" stroke-width="' + (w < 4 ? 0.6 : 1) + '"/>';
    return s + '</g>';
  }
  /* a cube of 1000 units seen from the front-top-right: front face 10a x 10a, depth d; 10 layers marked on the side */
  function cube(x, y, a, d) {
    var L = 10 * a, s = '<g class="cube">';
    s += '<path d="M' + x + ',' + y + ' l' + d + ',-' + d + ' h' + L + ' l-' + d + ',' + d + ' Z" fill="#fcd34d" stroke="' + EDGE + '" stroke-width="2.5" stroke-linejoin="round"/>';
    s += '<path d="M' + (x + L) + ',' + y + ' l' + d + ',-' + d + ' v' + L + ' l-' + d + ',' + d + ' Z" fill="#f59e0b" stroke="' + EDGE + '" stroke-width="2.5" stroke-linejoin="round"/>';
    s += '<rect x="' + x + '" y="' + y + '" width="' + L + '" height="' + L + '" fill="' + WOOD + '" stroke="' + EDGE + '" stroke-width="2.5"/>';
    for (var i = 1; i < 10; i++) {
      s += '<path d="M' + x + ',' + (y + i * a) + ' h' + L + ' l' + d + ',-' + d + '" fill="none" stroke="' + EDGE + '" stroke-width="1"/>';   // the 10 flats stacked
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
      T(92, 150, '10 đơn vị', '10 ones', { size: 24, weight: 800, fill: UNI.ink }) + T(308, 150, '1 chục', '1 ten', { size: 24, weight: 800, fill: UNI.ink });
  })());
  var picTenTens = card((function () {
    var s = '';
    for (var i = 0; i < 10; i++) s += rod(22 + i * 16, 16, 12);
    return s + arrow(192, 76, 232, 76, MUTED) + flat(250, 16, 12) +
      T(100, 170, '10 chục', '10 tens', { size: 24, weight: 800, fill: UNI.ink }) + T(310, 170, '1 trăm', '1 hundred', { size: 24, weight: 800, fill: UNI.ink });
  })());
  var picTenHundreds = card((function () {
    var s = '';
    for (var i = 0; i < 10; i++) s += flat(16 + (i % 5) * 34, 30 + Math.floor(i / 5) * 40, 3);
    return s + arrow(192, 62, 232, 62, MUTED) + cube(258, 30, 7, 22) +
      T(100, 150, '10 trăm', '10 hundreds', { size: 24, weight: 800, fill: UNI.ink }) + T(316, 150, '1 nghìn', '1 thousand', { size: 24, weight: 800, fill: THO.ink });
  })());
  var picTenHundredThousands = card((function () {
    var s = '';
    for (var i = 0; i < 10; i++) s += box(14 + (i % 5) * 36, 24 + Math.floor(i / 5) * 40, 30, 32, '#dbeafe', THO.ink);
    return s + arrow(200, 60, 236, 60, MUTED) +
      '<g class="crate"><rect x="248" y="14" width="140" height="92" rx="8" fill="' + MIL.fill + '" stroke="' + MIL.ink + '" stroke-width="4"/></g>' +
      num(318, 70, '1 000 000', 24, MIL.ink) +
      num(98, 140, '10 × 100 000', 24, THO.ink) + T(318, 140, '1 triệu', '1 million', { size: 24, weight: 800, fill: MIL.ink }) +
      T(112, 186, '10 trăm nghìn', '10 hundred thousands', { size: 22, weight: 700, fill: MUTED });
  })(), 220);

  /* ---------- chain 2: three houses ---------- */
  /* one big house: 3 rooms 124 wide; rooms[i] = { top: [vi, en] | null, val: '100' } */
  function bigHouse(c, rooms, valSize) {
    var x = 1, w = 398, s = '<path class="roof" d="M' + x + ',62 L' + (x + 30) + ',8 L' + (x + w - 30) + ',8 L' + (x + w) + ',62 Z" fill="' + c.fill + '" stroke="' + c.ink + '" stroke-width="3" stroke-linejoin="round"/>' +
      T(200, 31, c.vi, c.en, { size: 24, weight: 800, fill: c.ink });
    rooms.forEach(function (r, i) {
      var rx = x + i * w / 3;
      s += '<rect class="room" x="' + rx + '" y="66" width="' + w / 3 + '" height="' + (r.top ? 124 : 96) + '" fill="#fff" stroke="' + c.ink + '" stroke-width="3"/>';
      if (r.top) s += T(rx + w / 6, 104, r.top[0], r.top[1], { size: 24, weight: 800, fill: INK });
      var v = num(rx + w / 6, r.top ? 172 : 124, r.val, valSize || 24, c.ink);
      s += r.val.length > 10 ? v.replace('<text ', '<text letter-spacing="-0.6" ') : v;   // '100 000 000' stays inside its room
    });
    return s;
  }
  var picHouseUnits = card(bigHouse(UNI, [{ top: ['trăm', 'hundreds'], val: '100' }, { top: ['chục', 'tens'], val: '10' }, { top: ['đơn vị', 'ones'], val: '1' }], 26), 200);
  var picHouseThousands = card(bigHouse(THO, [{ val: '100 000' }, { val: '10 000' }, { val: '1 000' }], 24), 180);
  var picHouseMillions = card(bigHouse(MIL, [{ val: '100 000 000' }, { val: '10 000 000' }, { val: '1 000 000' }], 21), 180);
  var picBoard = card(M.boardSvg(7420260, { y: 8 }) + num(200, 196, '7 420 260', 36, INK), 220);

  /* ---------- chain 3: the value of a digit ---------- */
  var picFiveWhere = card(M.boardSvg(352000, { y: 8, hi: 4 }) + arrow(196, 186, 196, 142, RED) +
    T(200, 210, 'hàng chục nghìn', 'ten thousands place', { size: 24, weight: 800, fill: RED }), 250);
  var picFiveValue = card((function () {
    var s = '';
    for (var i = 0; i < 5; i++) {
      var bx = i < 3 ? 20 + i * 125 : 82.5 + (i - 3) * 125, by = i < 3 ? 14 : 66;
      s += '<rect class="box10k" x="' + bx + '" y="' + by + '" width="110" height="44" rx="6" fill="#dbeafe" stroke="' + THO.ink + '" stroke-width="3"/>' + num(bx + 55, by + 31, '10 000', 24, THO.ink);
    }
    return s + num(200, 154, '5 × 10 000 = 50 000', 30, INK) + T(200, 198, '5 chục nghìn', '5 ten thousands', { size: 22, weight: 700, fill: MUTED });
  })(), 240);
  /* the same digit 5 in three places: the 5 is red, its value on the right */
  function fiveRow(y, before, after, value) {
    return '<text x="150" y="' + y + '" text-anchor="end" font-size="32" font-weight="800" fill="' + INK + '">' + before + '<tspan fill="' + RED + '">5</tspan>' + after + '</text>' +
      arrow(168, y - 11, 206, y - 11, MUTED, 4) + num(222, y, value, 32, RED, 'start');
  }
  var picFiveGrows = card(fiveRow(62, '32', '', '5') + fiveRow(122, '3', '2 000', '50 000') + fiveRow(182, '', '32 000', '500 000'));

  /* ---------- chain 4: reading by periods ---------- */
  /* the periods of n as coloured boxes, centred; groups keep the SGK spaces */
  function periodBoxes(n, y, labels) {
    var g = M.groups(n), cls = M.CLASSES.slice(3 - g.length), widths = g.map(function (d) { return Math.max(labels ? 104 : 0, 30 + d.length * 26); });
    var total = widths.reduce(function (a, b) { return a + b; }, 0) + (g.length - 1) * 16, x = 200 - total / 2, s = '';
    g.forEach(function (d, i) {
      var c = cls[i], w = widths[i];
      s += '<rect class="period" x="' + x + '" y="' + y + '" width="' + w + '" height="58" rx="10" fill="' + c.fill + '" stroke="' + c.ink + '" stroke-width="3"/>' + num(x + w / 2, y + 42, d, 40, c.ink);
      if (labels) s += T(x + w / 2, y + 88, c.vi, c.en, { size: 22, weight: 800, fill: c.ink });
      x += w + 16;
    });
    return s;
  }
  var picSplit = card(periodBoxes(7420260, 34, true) + T(200, 186, 'đếm từ phải sang trái', 'count from the right', { size: 22, weight: 700, fill: MUTED }), 220);
  /* one row per period: the digits, then how they are read with the period's name */
  function readRow(y, digits, c, vi, en) {
    return '<rect x="10" y="' + (y - 30) + '" width="70" height="40" rx="8" fill="' + c.fill + '" stroke="' + c.ink + '" stroke-width="3"/>' + num(45, y - 1, digits, 26, c.ink) +
      T(92, y - 4, vi, en, { size: 22, weight: 800, fill: INK, anchor: 'start' });
  }
  var picReadRows = card(readRow(46, '7', MIL, 'bảy triệu', 'seven million') +
    readRow(110, '420', THO, 'bốn trăm hai mươi nghìn', 'four hundred twenty thousand') +
    readRow(174, '260', UNI, 'hai trăm sáu mươi', 'two hundred sixty'), 210);
  var picReadZeros = card(readRow(46, '3', MIL, 'ba triệu', 'three million') +
    readRow(110, '002', THO, 'không trăm linh hai nghìn', 'two thousand') +
    readRow(174, '000', UNI, '(không đọc)', '(not read)'), 210);

  /* ---------- myths ---------- */
  var picMissingZeros = card(num(140, 64, '32 000', 44, RED) + cross(270, 30) +
    '<text x="140" y="136" text-anchor="middle" font-size="44" font-weight="800"><tspan fill="' + MIL.ink + '">3</tspan> <tspan fill="' + THO.ink + '">002</tspan> <tspan fill="' + UNI.ink + '">000</tspan></text>' +
    tick(270, 108) + T(200, 186, 'mỗi lớp đủ 3 chữ số', '3 digits in every period', { size: 22, weight: 700, fill: MUTED }), 220);
  var picZeroInside = card(readRow(46, '100', THO, 'một trăm nghìn', 'one hundred thousand') +
    readRow(110, '500', UNI, 'năm trăm', 'five hundred') +
    num(200, 184, '105 000 ≠ 100 500', 32, RED), 210);
  var picPlaceVsPeriod = card(M.boardSvg(0, { y: 8, hi: 3, empty: true }) +
    '<rect x="130" y="6" width="136" height="140" rx="6" fill="none" stroke="' + GREEN + '" stroke-width="4" stroke-dasharray="10 6"/>' +
    arrow(268, 192, 241, 140, RED) + T(300, 214, 'hàng nghìn', 'thousands place', { size: 22, weight: 800, fill: RED }) +
    T(84, 182, 'lớp nghìn', 'thousands period', { size: 22, weight: 800, fill: GREEN }), 250);

  /* hook: the teacher reads a number aloud */
  var picHook = card('<path d="M24,10 H376 a14,14 0 0 1 14,14 V128 a14,14 0 0 1 -14,14 H120 L92,170 L96,142 H24 a14,14 0 0 1 -14,-14 V24 a14,14 0 0 1 14,-14 Z" fill="#fff" stroke="' + MUTED + '" stroke-width="3"/>' +
    T(200, 46, 'ba triệu', 'three million', { size: 26, weight: 800, fill: INK }) +
    T(200, 108, 'không trăm linh hai nghìn', 'two thousand', { size: 26, weight: 800, fill: INK }) +
    '<rect x="150" y="172" width="226" height="60" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="3"/>' + num(263, 216, '? ? ?', 36, '#ca8a04') +
    '<circle cx="62" cy="210" r="22" fill="#fcd9b6" stroke="' + INK + '" stroke-width="2.5"/><path d="M40,204 A22,22 0 0 1 84,204 Z" fill="#3f2a1d"/>', 244);

  /* summary: the whole lesson in four panels under one title */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 670" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="670" fill="#f8fafc"/>';
    s += '<rect x="90" y="10" width="220" height="56" rx="28" fill="#ede9fe" stroke="#7c3aed" stroke-width="4"/>' + T(200, 36, 'Hàng và lớp', 'Places and periods', { size: 24, weight: 800, fill: '#6d28d9' });
    function panel(y, title, inner, stroke) {
      return '<rect x="10" y="' + y + '" width="380" height="134" rx="16" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>' + T(200, y + 30, title[0], title[1], { size: 22, weight: 800, fill: INK }) + inner;
    }
    var ones = '';
    for (var i = 0; i < 10; i++) ones += rod(40 + i * 12, 140, 6);
    s += panel(78, ['Đủ 10 đổi 1', '10 make 1'], ones + arrow(170, 170, 214, 170, MUTED) + flat(232, 140, 6) + num(340, 182, '100', 30, UNI.ink), UNI.ink);
    var mini = '';
    M.CLASSES.forEach(function (c, ci) {
      var x = 30 + ci * 116;
      mini += '<path d="M' + x + ',312 L' + (x + 12) + ',290 L' + (x + 92) + ',290 L' + (x + 104) + ',312 Z" fill="' + c.fill + '" stroke="' + c.ink + '" stroke-width="3"/>';
      for (var k = 0; k < 3; k++) mini += '<rect x="' + (x + k * 104 / 3).toFixed(1) + '" y="314" width="' + (104 / 3).toFixed(1) + '" height="34" fill="#fff" stroke="' + c.ink + '" stroke-width="3"/>';
    });
    s += panel(226, ['3 lớp, 9 hàng', '3 periods, 9 places'], mini, THO.ink);
    s += panel(374, ['Giá trị theo hàng', 'Value depends on place'],
      '<text x="130" y="466" text-anchor="middle" font-size="36" font-weight="800" fill="' + INK + '">3<tspan fill="' + RED + '">5</tspan>2 000</text>' +
      arrow(214, 454, 250, 454, MUTED, 4) + num(316, 466, '50 000', 32, RED), RED);
    s += panel(522, ['Đọc từng lớp', 'Read period by period'],
      '<text x="200" y="616" text-anchor="middle" font-size="36" font-weight="800"><tspan fill="' + MIL.ink + '">3</tspan> <tspan fill="' + THO.ink + '">002</tspan> <tspan fill="' + UNI.ink + '">000</tspan></text>', MIL.ink);
    return s + '</svg>';
  })();

  /* ---------- Added 12/12/2026 (idea only from Illustrative Mathematics K–5, Grade 4 Unit 4 "From Hundredths to Hundred-Thousands", CC BY 4.0; words and pictures our own) ---------- */
  /* practice, after p-build: 7 420 260 drawn digit by digit (<text class="digit">), the 7 and the 4 circled in orange with a
   * two-headed swap arrow; below only "?" (the new number 4 720 260 is NOT written, so the child has to move the digits). */
  var picSwap74 = (function () {
    var D = ['7', '4', '2', '0', '2', '6', '0'], X = [90, 140, 170, 200, 250, 280, 310], s = '', OR = '#ea580c';
    D.forEach(function (d, i) { s += '<text class="digit" x="' + X[i] + '" y="122" text-anchor="middle" font-size="36" font-weight="800" fill="' + INK + '">' + d + '</text>'; });
    [X[0], X[1]].forEach(function (x) { s += '<circle class="swap" cx="' + x + '" cy="110" r="20" fill="none" stroke="' + OR + '" stroke-width="3" stroke-dasharray="6 4"/>'; });
    s += '<path d="M' + X[0] + ',86 Q115,50 ' + X[1] + ',86" fill="none" stroke="' + OR + '" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M' + (X[0] - 8) + ',74 L' + X[0] + ',86 L' + (X[0] + 10) + ',77 M' + (X[1] - 10) + ',77 L' + X[1] + ',86 L' + (X[1] + 8) + ',74" fill="none" stroke="' + OR + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
    s += '<circle cx="200" cy="176" r="26" fill="#fff7ed" stroke="' + OR + '" stroke-width="3"/>' + num(200, 187, '?', 30, OR);
    return card(s);
  })();

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  KL.registerLesson({
    id: 'm4-big-numbers',
    version: 4,
    minutes: 25,
    summary: q('Vì sao ba triệu không trăm linh hai nghìn lại viết là 3 002 000? Con sẽ hiểu hàng, lớp và cách đọc số thật lớn.', 'Why is three million two thousand written 3 002 000? Learn places, periods and how to read really big numbers.'),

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
        scenario: q('Cô giáo đọc một số: “ba triệu không trăm linh hai nghìn”. Cả lớp viết số đó vào vở.', 'The teacher reads a number aloud: “three million two thousand”. The class writes it down.'),
        figure: { svg: picHook, alt: q('Khung lời nói ghi “ba triệu không trăm linh hai nghìn”. Một bạn nhỏ nhìn trang vở còn trống có vẽ dấu hỏi.', 'A speech bubble says “three million two thousand”. A child looks at an empty notebook with question marks.') },
        prompt: q('Con sẽ viết số đó thế nào?', 'How would you write that number?'),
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
          { lesson: 'm3-money', note: q('Ở lớp 3 con đã đếm tiền đến 100 000 đồng. Bây giờ con biết 10 tờ 100 000 đồng là 1 000 000 đồng, tức là 1 triệu.', 'In grade 3 you counted money up to 100 000 dong. Now you know 10 notes of 100 000 dong are 1 000 000 dong: 1 million.') }
        ]
      },

      practice: {
        questions: [
          { id: 'p-read', type: 'mcq', kind: 'explain',
            prompt: q('Số 6 015 000 đọc là gì?', 'How do you read 6 015 000?'),
            options: [
              { text: q('sáu triệu không trăm mười lăm nghìn', 'six million fifteen thousand'), correct: true, feedback: q('Chuẩn rồi. Lớp triệu là 6, lớp nghìn là 015 nên đọc “không trăm mười lăm”, còn lớp 000 không đọc.', 'Yes! Millions 6, thousands 015 (fifteen), and the 000 period is not read.') },
              { text: q('sáu triệu một trăm năm mươi nghìn', 'six million one hundred fifty thousand'), feedback: q('Đó là số 6 150 000. Lớp nghìn là 015, có chữ số 0 đứng đầu nên phải đọc “không trăm mười lăm”.', 'That is 6 150 000. The thousands period is 015: it starts with 0, so it is fifteen, not one hundred fifty.') },
              { text: q('sáu nghìn không trăm mười lăm', 'six thousand fifteen'), feedback: q('Đó là số 6 015. Con quên mất lớp đơn vị 000 ở cuối nên đọc tụt mất một lớp.', 'That is 6 015. You forgot the 000 period at the end, so every period slid down by one.') }
            ],
            explain: q('Tách lớp: 6 | 015 | 000. Đọc từng lớp kèm tên lớp, lớp 000 không đọc.', 'Split: 6 | 015 | 000. Read each period with its name; a 000 period is not read.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Minh nghe “hai triệu không trăm linh năm nghìn” và viết 25 000. Minh sai ở đâu?', 'Minh hears “two million five thousand” and writes 25 000. What went wrong?'),
            options: [
              { text: q('Thiếu chữ số 0, phải là 2 005 000', 'Zeros missing: it is 2 005 000'), correct: true, feedback: q('Đúng vậy. Lớp nghìn phải đủ 3 chữ số là 005, còn lớp đơn vị là 000.', 'Yes! The thousands period needs 3 digits, 005, and the ones period is 000.') },
              { text: q('Minh viết đúng rồi, không sai chỗ nào', 'Minh is right, nothing is wrong'), feedback: q('25 000 chỉ là hai mươi lăm nghìn, chưa tới một triệu. Số Minh nghe có cả lớp triệu.', '25 000 is only twenty-five thousand, less than a million. The number Minh heard has a millions period.') },
              { text: q('Phải viết là 2 500 000', 'It should be 2 500 000'), feedback: q('2 500 000 là hai triệu năm trăm nghìn. Chữ số 5 phải ở hàng nghìn, không phải hàng trăm nghìn.', '2 500 000 is two million five hundred thousand. The 5 belongs in the thousands place, not hundred thousands.') }
            ],
            explain: q('Mỗi lớp đứng sau lớp đầu tiên phải đủ 3 chữ số. Chỗ trống thì viết 0.', 'Every period after the first must have 3 digits. Fill the gaps with 0.') },

          { id: 'p-value', type: 'mcq', kind: 'explain',
            prompt: q('Trong số 7 420 260, chữ số 4 có giá trị bao nhiêu?', 'In 7 420 260, what is the digit 4 worth?'),
            figure: { svg: picBoard, alt: q('Số 7 420 260 trên bảng hàng và lớp.', '7 420 260 on the place-value board.') },
            options: [
              { text: q('400 000', '400 000'), correct: true, feedback: q('Giỏi lắm. Chữ số 4 đứng ở hàng trăm nghìn nên có giá trị là 400 000.', 'Yes! The 4 is in the hundred thousands place, so it is worth 400 000.') },
              { text: q('4', '4'), feedback: q('4 chỉ là bản thân chữ số thôi. Giá trị còn phụ thuộc vào hàng mà chữ số đó đứng.', '4 is just the digit. Its value depends on its place.') },
              { text: q('4 000', '4 000'), feedback: q('Chữ số 4 thuộc lớp nghìn, nhưng đứng ở hàng trăm nghìn chứ không phải hàng nghìn.', 'The 4 is in the thousands period, but in the hundred thousands place, not the thousands place.') },
              { text: q('4 000 000', '4 000 000'), feedback: q('Con đếm từ trái sang nên thấy 4 đứng thứ hai. Phải đếm hàng từ phải sang trái, bắt đầu từ hàng đơn vị.', 'You counted from the left. Count places from the right, starting at the ones.') }
            ],
            explain: q('Giá trị của chữ số phụ thuộc vào hàng mà nó đứng.', 'The value of a digit depends on the place it stands in.') },

          { id: 'p-carry', type: 'mcq', kind: 'what-if',
            prompt: q('Hàng chục nghìn đang có chữ số 9. Nếu thêm 1 chục nghìn nữa thì sao?', 'The ten thousands place shows 9. What happens if you add 1 more ten thousand?'),
            options: [
              { text: q('Về 0, còn hàng trăm nghìn thêm 1', 'It goes to 0, hundred thousands go up 1'), correct: true, feedback: q('Đúng rồi đó. 10 chục nghìn đổi thành 1 trăm nghìn, giống như con đã thấy trên bảng.', 'Yes! 10 ten thousands make 1 hundred thousand, as you saw on the board.') },
              { text: q('Phòng hàng chục nghìn sẽ ghi số 10', 'The ten thousands room will show 10'), feedback: q('Mỗi phòng chỉ chứa một chữ số, từ 0 đến 9. Đủ 10 thì phải đổi lên hàng trên.', 'Each room holds one digit, 0 to 9. At 10 you must move 1 up to the next place.') },
              { text: q('Không thêm được nữa vì đã đến số 9', 'You cannot add any more after 9'), feedback: q('Vẫn thêm được con ạ. Nếu thử trên bảng, con sẽ thấy chữ số 9 về 0 và hàng bên trái tăng thêm 1.', 'You can. Try it on the board: the 9 goes to 0 and the place on the left goes up by 1.') }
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
            wrongFeedback: q('Con vẽ ba ngôi nhà, đặt 3 vào phòng triệu, 5 vào phòng chục nghìn, 2 vào phòng đơn vị, các phòng còn lại ghi 0.', 'Draw the three houses: 3 in the millions room, 5 in ten thousands, 2 in ones, 0 everywhere else.'),
            explain: q('3 | 050 | 002, tức là 3 050 002.', '3 | 050 | 002, that is 3 050 002.') },

          /* Added 12/12/2026 (idea only from Illustrative Mathematics K–5, Grade 4 Unit 4 "From Hundredths to Hundred-Thousands", CC BY 4.0; words and pictures our own) */
          { id: 'm4-bn-whatif-swap', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu đổi chỗ chữ số 7 và 4 trong số 7 420 260, chữ số 4 có giá trị mới là mấy?', 'If you swap digits 7 and 4 in 7 420 260, what is the new value of digit 4?'),
            figure: { svg: picSwap74, alt: q('Số 7 420 260 có chữ số 7 và 4 được khoanh tròn kèm mũi tên hai chiều đổi chỗ, bên dưới là dấu hỏi.', 'Number 7 420 260 with digits 7 and 4 circled and a double-headed swap arrow above them, with a question mark below.') },
            options: [
              { text: q('4 000 000', '4 000 000'), correct: true, feedback: q('Đúng! Số mới là 4 720 260, chữ số 4 đứng ở hàng triệu nên có giá trị 4 000 000.', 'Right! The new number is 4 720 260, so digit 4 is in the millions place: 4 000 000.') },
              { text: q('400 000', '400 000'), feedback: q('400 000 là giá trị cũ khi chữ số 4 ở hàng trăm nghìn. Đổi chỗ với 7 thì 4 lên hàng triệu.', '400 000 was its old value in the hundred thousands. Swapping with 7 moves 4 to millions.') },
              { text: q('700 000', '700 000'), feedback: q('700 000 là giá trị mới của chữ số 7. Đề hỏi chữ số 4, giờ đứng ở hàng triệu.', '700 000 is the new value of digit 7. The question asks for digit 4, now in the millions place.') }
            ],
            explain: q('Đổi chỗ 7 và 4 được số 4 720 260. Chữ số 4 ở hàng triệu nên có giá trị là 4 000 000.', 'Swapping 7 and 4 makes 4 720 260. Digit 4 is in the millions place, worth 4 000 000.') }
        ]
      },

      apply: {
        intro: q('Số lớn có mặt ở khắp nơi như trên tiền, quãng đường hay sách báo. Con thử đọc nhé.', 'Big numbers are everywhere: money, distances, books. Try these.'),
        questions: [
          { id: 'a-money', type: 'mcq', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 446\" role=\"img\" aria-label=\"Sơ đồ nối mệnh giá 100 000 đồng với hàng triệu lớp 4\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Lớp 3: Hàng trăm nghìn</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Gr 3: Hundred-thousands</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">10 tờ × 100 000 đồng</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"130\" font-size=\"19\">10 notes × 100 000 dong</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"162\" font-size=\"22\">Mười lần một trăm nghìn</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"185\" font-size=\"18\">Ten groups of 100 000</text></g><path d=\"M200,209 L200,237 M193,228 L200,237 L207,228\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"243\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"277\" font-size=\"22\">Lớp 4: Hàng triệu</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"300\" font-size=\"18\">Gr 4: Millions place</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"334\" font-size=\"24\">1 000 000 (1 triệu)</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"359\" font-size=\"19\">1 000 000 (1 million)</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"391\" font-size=\"22\">10 trăm nghìn = 1 triệu</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"414\" font-size=\"18\">10 hundred-thousands = 1 million</text></g></svg>", alt: {"vi":"10 tờ 100 000 đồng ghép lại thành 1 000 000 đồng, mở ra hàng triệu ở lớp 4.","en":"Ten 100 000 dong notes make 1 000 000 dong, introducing the millions place."} },
            prompt: q('Mẹ có 10 tờ tiền, mỗi tờ 100 000 đồng. Mẹ có tất cả bao nhiêu tiền?', 'Mum has 10 notes of 100 000 dong each. How much money does she have?'),
            options: [
              { text: q('1 000 000 đồng', '1 000 000 dong'), correct: true, feedback: q('Chính xác. 10 trăm nghìn là 1 triệu, viết là 1 000 000 đồng.', 'Yes! 10 hundred thousands make 1 million: 1 000 000 dong.') },
              { text: q('100 000 đồng', '100 000 dong'), feedback: q('Đó mới là một tờ thôi. Mẹ có tới 10 tờ như thế.', 'That is just one note. Mum has 10 of them.') },
              { text: q('10 000 000 đồng', '10 000 000 dong'), feedback: q('Con thêm thừa một chữ số 0 rồi. 10 tờ 100 000 là 10 trăm nghìn, tức là 1 triệu.', 'One zero too many. 10 notes of 100 000 are 10 hundred thousands: 1 million.') }
            ],
            explain: q('10 trăm nghìn = 1 triệu, như 10 chục = 1 trăm.', '10 hundred thousands = 1 million, just like 10 tens = 1 hundred.') },

          { id: 'a-sun', type: 'mcq', kind: 'real-world',
            prompt: q('Sách viết: Trái Đất cách Mặt Trời khoảng 150 000 000 km. Số đó đọc là gì?', 'A book says the Earth is about 150 000 000 km from the Sun. How do you read that number?'),
            options: [
              { text: q('một trăm năm mươi triệu', 'one hundred fifty million'), correct: true, feedback: q('Đúng lắm. Lớp triệu là 150, còn hai lớp sau đều là 000 nên không đọc.', 'Yes! The millions period is 150, and the two 000 periods are not read.') },
              { text: q('một trăm năm mươi nghìn', 'one hundred fifty thousand'), feedback: q('Đó là 150 000. Số này có thêm một lớp 000 nữa nên 150 nằm ở lớp triệu.', 'That is 150 000. This number has one more 000 period, so 150 is in the millions period.') },
              { text: q('mười lăm triệu', 'fifteen million'), feedback: q('Đó là 15 000 000. Con đếm lại xem, lớp triệu có 3 chữ số là 150.', 'That is 15 000 000. Count again: the millions period is 150.') }
            ],
            explain: q('Tách lớp: 150 | 000 | 000, đọc lớp triệu rồi bỏ qua hai lớp 000.', 'Split: 150 | 000 | 000. Read the millions period and skip the two 000 periods.') },

          { id: 'a-price', type: 'mcq', kind: 'real-world',
            prompt: q('Một chiếc xe đạp giá 2 350 000 đồng. Chữ số 3 ở hàng nào?', 'A bike costs 2 350 000 dong. Which place is the digit 3 in?'),
            options: [
              { text: q('hàng trăm nghìn', 'hundred thousands'), correct: true, feedback: q('Chuẩn rồi. Lớp nghìn là 350, chữ số 3 đứng ở phòng trăm nghìn nên có giá trị 300 000.', 'Yes! The thousands period is 350; the 3 is in the hundred thousands room, worth 300 000.') },
              { text: q('hàng nghìn', 'thousands'), feedback: q('Chữ số 3 thuộc lớp nghìn, nhưng hàng nghìn là phòng của chữ số 0. Chữ số 3 ở phòng trăm nghìn.', 'The 3 is in the thousands period, but the thousands room holds the 0. The 3 is in hundred thousands.') },
              { text: q('hàng chục nghìn', 'ten thousands'), feedback: q('Hàng chục nghìn là chữ số 5. Chữ số 3 đứng ngay bên trái, ở hàng cao hơn.', 'The ten thousands place holds the 5. The 3 is just to its left, one place higher.') },
              { text: q('hàng triệu', 'millions'), feedback: q('Hàng triệu là chữ số 2. Con đếm hàng từ phải sang, bắt đầu từ hàng đơn vị nhé.', 'The millions place holds the 2. Count places from the right, starting at the ones.') }
            ],
            explain: q('Tách lớp 2 | 350 | 000, rồi xem chữ số đứng ở phòng nào trong lớp.', 'Split 2 | 350 | 000, then see which room of the period the digit is in.') }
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
            back: q('Một trăm nghìn năm trăm. Còn “một trăm linh năm nghìn” là số 105 000.', 'One hundred thousand five hundred. “One hundred five thousand” is 105 000.') },
          { id: 'place-period', front: q('Hàng và lớp khác nhau thế nào? Cho một ví dụ.', 'How is a place different from a period? Give an example.'),
            back: q('Mỗi hàng giữ một chữ số. Một lớp gồm 3 hàng, ví dụ lớp nghìn gồm hàng nghìn, chục nghìn, trăm nghìn.', 'A place holds one digit. A period is 3 places, like thousands, ten thousands and hundred thousands.') },
          { id: 'money-million', front: q('Cần mấy tờ 100 000 đồng để được 1 000 000 đồng?', 'How many 100 000 dong notes make 1 000 000 dong?'),
            back: q('10 tờ, vì 10 trăm nghìn là 1 triệu.', '10 notes, because 10 hundred thousands make 1 million.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
