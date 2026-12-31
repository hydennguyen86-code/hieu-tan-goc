/* [Opus] m7-proportion - Tỉ lệ thức và dãy tỉ số bằng nhau (Toán 7 KNTT, Bài 20–21).
 * Original text and figures; the textbook (OCR t7b 005–011) is used only for scope, order, terms and notation.
 * Colour code: BLUE = a and d (one cross product) / first person, ORANGE = b and c (other cross product) / second person,
 * GREEN = result, PURPLE = the rule.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow, onCircle = KL.svg.onCircle, esc = KL.svg.esc;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#2563eb', DBLUE = '#1d4ed8', ORANGE = '#ea580c', DORANGE = '#c2410c',
    GREEN = '#15803d', RED = '#dc2626', PURPLE = '#7c3aed', SOFTB = '#dbeafe', SOFTO = '#ffedd5';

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
  /** A row of fractions and signs centred at cx. parts: ['2','3'] or ['2','3',colourN,colourD] for a fraction, a string for a sign. */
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
  function spoon(x, y) {   // bowl centred at (x, y), handle up to y - 34
    return '<line x1="' + x + '" y1="' + (y - 10) + '" x2="' + x + '" y2="' + (y - 34) + '" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>' +
      '<ellipse cx="' + x + '" cy="' + y + '" rx="10" ry="13" fill="#e2e8f0" stroke="#64748b" stroke-width="2.5"/>' +
      '<ellipse cx="' + x + '" cy="' + (y - 2) + '" rx="6.5" ry="6" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>';
  }
  function cup(x, y) {     // top centre (x, y), 28 wide, 40 tall
    return '<path d="M' + (x - 14) + ',' + y + ' L' + (x + 14) + ',' + y + ' L' + (x + 11) + ',' + (y + 40) + ' L' + (x - 11) + ',' + (y + 40) + ' Z" fill="#f0f9ff" stroke="#0284c7" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M' + (x - 12.4) + ',' + (y + 12) + ' L' + (x + 12.4) + ',' + (y + 12) + ' L' + (x + 11) + ',' + (y + 40) + ' L' + (x - 11) + ',' + (y + 40) + ' Z" fill="#7dd3fc"/>';
  }
  /** n things in a row centred at cx, spacing gap. */
  function row(cx, y, n, gap, draw) { var s = ''; for (var i = 0; i < n; i++) s += draw(cx + (i - (n - 1) / 2) * gap, y); return s; }
  function jug(cx, y, w) {   // lemonade jug, top at y, body w wide and 64 tall
    w = w || 56;
    return '<path d="M' + (cx + w / 2) + ',' + (y + 14) + ' q22,4 18,24 q-3,16 -18,16" fill="none" stroke="#a16207" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M' + (cx - w / 2 - 8) + ',' + y + ' L' + (cx + w / 2) + ',' + y + ' L' + (cx + w / 2) + ',' + (y + 64) + ' Q' + (cx + w / 2) + ',' + (y + 70) + ' ' + (cx + w / 2 - 6) + ',' + (y + 70) +
      ' L' + (cx - w / 2 + 6) + ',' + (y + 70) + ' Q' + (cx - w / 2) + ',' + (y + 70) + ' ' + (cx - w / 2) + ',' + (y + 64) + ' L' + (cx - w / 2) + ',' + (y + 10) + ' Z" fill="#fef9c3" stroke="#a16207" stroke-width="3" stroke-linejoin="round"/>' +
      '<rect x="' + (cx - w / 2 + 3) + '" y="' + (y + 22) + '" width="' + (w - 6) + '" height="45" rx="5" fill="#fde047"/>';
  }
  /** A bar of n equal cells from x to x + w; cells listed in fills (one fill per cell). */
  function bar(x, y, w, hgt, fills, strokes, labels, lsize, lcolors) {
    var n = fills.length, cw = w / n, s = '';
    for (var i = 0; i < n; i++) {
      s += '<rect x="' + (x + i * cw) + '" y="' + y + '" width="' + cw + '" height="' + hgt + '" fill="' + fills[i] + '" stroke="' + strokes[i] + '" stroke-width="2.5"/>';
      if (labels) s += tx(x + i * cw + cw / 2, y + hgt / 2 + Math.round(lsize * 0.36), labels[i], lcolors[i], lsize);
    }
    return s + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + hgt + '" fill="none" stroke="' + INK + '" stroke-width="3"/>';
  }
  function bracket(x1, x2, y, up, color) {
    var m = (x1 + x2) / 2, k = up ? -9 : 9;
    return '<path d="M' + x1 + ',' + y + ' l0,' + k + ' L' + (m - 7) + ',' + (y + k) + ' l7,' + k + ' l7,' + (-k) + ' L' + x2 + ',' + (y + k) + ' l0,' + (-k) +
      '" fill="none" stroke="' + color + '" stroke-width="2.5" stroke-linejoin="round"/>';
  }
  function bands(cx, cy, rx, ry, deg) {   // the two crossing coloured bands of the cross products (blue: a·d, orange: b·c)
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + BLUE + '" fill-opacity="0.16" transform="rotate(' + deg + ' ' + cx + ' ' + cy + ')"/>' +
      '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + ORANGE + '" fill-opacity="0.16" transform="rotate(' + (-deg) + ' ' + cx + ' ' + cy + ')"/>';
  }
  function tick(x, y, color) { return '<path d="M' + x + ',' + y + ' l9,10 l18,-22" fill="none" stroke="' + (color || GREEN) + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function cross(x, y) { return '<path d="M' + x + ',' + y + ' l20,20 M' + (x + 20) + ',' + y + ' l-20,20" stroke="' + RED + '" stroke-width="6" stroke-linecap="round"/>'; }
  function rep(n, v) { var a = []; for (var i = 0; i < n; i++) a.push(v); return a; }

  /* 120 notebooks in the ratio 3 : 5: 8 equal cells, 3 for An (blue) and 5 for Binh (orange), each cell 15 */
  var SPLIT = { total: 120, ratio: [3, 5] };
  SPLIT.sum = SPLIT.ratio[0] + SPLIT.ratio[1];                    // 8
  SPLIT.unit = SPLIT.total / SPLIT.sum;                            // 15
  SPLIT.parts = SPLIT.ratio.map(function (r) { return r * SPLIT.unit; });   // 45, 75
  var SPLIT_FILLS = rep(3, SOFTB).concat(rep(5, SOFTO)), SPLIT_STROKES = rep(3, BLUE).concat(rep(5, ORANGE));
  var SPLIT_INK = rep(3, DBLUE).concat(rep(5, DORANGE));
  function splitBar(y, withUnit) { return bar(20, y, 360, 48, SPLIT_FILLS, SPLIT_STROKES, withUnit ? rep(8, String(SPLIT.unit)) : null, 20, SPLIT_INK); }

  /* ---------- figures ---------- */
  /* Hook: Lan's jug (2 spoons of sugar, 3 cups of water) and Mum's jug (4 spoons, 6 cups) */
  var figLemonade = (function () {
    var s = '<svg viewBox="0 0 640 290" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="290" rx="16" fill="#f8fafc"/>';
    s += '<rect x="6" y="12" width="290" height="266" rx="18" fill="#fff" stroke="#cbd5e1" stroke-width="2.5"/>';
    s += '<rect x="344" y="12" width="290" height="266" rx="18" fill="#fff" stroke="#cbd5e1" stroke-width="2.5"/>';
    s += T(151, 44, 'Bình của Lan', 'Lan\'s jug', { size: 24, weight: 800, fill: INK });
    s += T(489, 44, 'Bình của mẹ', 'Mum\'s jug', { size: 24, weight: 800, fill: INK });
    s += row(151, 112, 2, 36, spoon) + row(151, 140, 3, 42, cup);
    s += row(489, 112, 4, 36, spoon) + row(489, 140, 6, 40, cup);
    s += T(151, 226, '2 thìa đường, 3 cốc nước', '2 spoons of sugar, 3 cups of water', { size: 18, weight: 700, fill: INK });
    s += T(489, 226, '4 thìa đường, 6 cốc nước', '4 spoons of sugar, 6 cups of water', { size: 18, weight: 700, fill: INK });
    s += tx(320, 162, '?', PURPLE, 44);
    return s + '</svg>';
  })();

  /* Chain 1 */
  var picDouble = card(
    T(66, 24, 'Lan', 'Lan', { size: 20, weight: 800, fill: INK }) + T(272, 24, 'Mẹ', 'Mum', { size: 20, weight: 800, fill: INK }) +
    row(66, 94, 2, 30, spoon) + row(66, 120, 3, 34, cup) +
    '<rect x="150" y="52" width="118" height="116" rx="12" fill="none" stroke="' + PURPLE + '" stroke-width="2.5" stroke-dasharray="7 5"/>' +
    '<rect x="276" y="52" width="118" height="116" rx="12" fill="none" stroke="' + PURPLE + '" stroke-width="2.5" stroke-dasharray="7 5"/>' +
    row(209, 94, 2, 30, spoon) + row(209, 120, 3, 34, cup) + row(335, 94, 2, 30, spoon) + row(335, 120, 3, 34, cup) +
    tx(66, 202, '2 : 3', BLUE, 26) + tx(272, 202, '4 : 6', ORANGE, 26));
  var picReduce = card(
    eq(200, 82, [['4', '6', ORANGE], '=', ['4 : 2', '6 : 2'], '=', ['2', '3', BLUE]], 30) +
    T(200, 176, 'Hai tỉ số bằng nhau', 'The two ratios are equal', { size: 22, weight: 800, fill: GREEN }));
  var picDef = card(
    T(200, 34, 'Tỉ lệ thức', 'Proportion', { size: 22, weight: 800, fill: PURPLE }) +
    eq(200, 104, [['a', 'b'], '=', ['c', 'd']], 32, PURPLE) +
    tx(200, 176, 'a : b = c : d', INK, 24) + tx(200, 208, '2 : 3 = 4 : 6', MUTED, 21));

  /* Chain 2: cross products */
  var picCross = card(
    bands(200, 88, 112, 24, 19) +
    fr(128, 82, '2', '3', 40, DBLUE, DORANGE) + fr(272, 82, '4', '6', 40, DORANGE, DBLUE) + tx(200, 96, '=', INK, 40) +
    tx(200, 168, '2 · 6 = 12', DBLUE, 24) + tx(200, 202, '3 · 4 = 12', DORANGE, 24));
  var picWhy = card(
    eq(200, 50, [['a', 'b'], '=', ['c', 'd']], 26) +
    arrow(52, 90, 52, 146, MUTED) +
    T(220, 118, 'nhân hai vế với b · d', 'multiply both sides by b · d', { size: 21, weight: 700, fill: MUTED }) +
    tx(200, 186, 'a · d = b · c', PURPLE, 32));
  var picFour = card(
    tx(200, 40, '2 · 6 = 3 · 4', PURPLE, 28) +
    eq(105, 96, [['2', '3'], '=', ['4', '6']], 24) + eq(295, 96, [['2', '4'], '=', ['3', '6']], 24) +
    eq(105, 164, [['6', '3'], '=', ['4', '2']], 24) + eq(295, 164, [['6', '4'], '=', ['3', '2']], 24));

  /* Chain 3: find the unknown term */
  var picBarsX = card(
    bar(30, 26, 240, 44, rep(6, '#bbf7d0').concat(rep(2, '#fff')), rep(8, GREEN)) + fr(330, 50, '6', '8', 26, INK) +
    bar(30, 100, 240, 44, rep(3, '#bbf7d0').concat(['#fff']), rep(4, GREEN)) + fr(330, 124, 'x', '4', 26, GREEN, INK) +
    '<line x1="210" y1="18" x2="210" y2="152" stroke="' + PURPLE + '" stroke-width="2.5" stroke-dasharray="6 5"/>' +
    T(200, 192, 'Phần tô dài bằng nhau: x = 3', 'Same shaded length: x = 3', { size: 21, weight: 800, fill: GREEN }), 232);
  var picCrossX = card(
    bands(200, 76, 104, 22, 20) +
    fr(130, 70, 'x', '4', 36, GREEN, DORANGE) + fr(270, 70, '6', '8', 36, DORANGE, DBLUE) + tx(200, 83, '=', INK, 36) +
    tx(200, 160, 'x · 8 = 4 · 6', PURPLE, 26) + tx(200, 200, 'x · 8 = 24', PURPLE, 26));
  var picSolveX = card(
    tx(200, 50, 'x = 24 : 8 = 3', GREEN, 32) +
    eq(180, 118, [['3', '4', GREEN, INK], '=', ['6', '8']], 28) + tick(250, 118) +
    T(200, 192, 'Thử lại: 3 · 8 = 4 · 6 = 24', 'Check: 3 · 8 = 4 · 6 = 24', { size: 21, weight: 700, fill: MUTED }), 228);

  /* Chain 4: equal ratios (pouring jugs together) */
  var picMerge = card(
    jug(60, 26) + tx(126, 70, '+', INK, 32) + jug(190, 26) + arrow(240, 62, 282, 62, MUTED) + jug(334, 22, 72) +
    tx(60, 128, '2 : 3', BLUE, 21) + tx(190, 128, '4 : 6', ORANGE, 21) + tx(334, 128, '6 : 9', GREEN, 21) +
    eq(200, 176, [['2 + 4', '3 + 6'], '=', ['6', '9'], '=', ['2', '3']], 22, INK), 220);
  var picSub = card(
    jug(70, 26) + arrow(120, 62, 162, 62, MUTED) + jug(210, 26) + tx(272, 70, '+', INK, 32) + jug(334, 26) +
    tx(70, 128, '4 : 6', ORANGE, 21) + tx(210, 128, '2 : 3', BLUE, 21) + tx(334, 128, '2 : 3', GREEN, 21) +
    eq(200, 176, [['4 − 2', '6 − 3'], '=', ['2', '3']], 22, INK));
  var picRule = card(
    eq(200, 56, [['a', 'b'], '=', ['c', 'd'], '=', ['a + c', 'b + d'], '=', ['a − c', 'b − d']], 24, PURPLE) +
    eq(200, 146, [['a', 'b'], '=', ['c', 'd'], '=', ['e', 'f'], '=', ['a + c + e', 'b + d + f']], 22, INK) +
    T(200, 210, '(các tỉ số đều có nghĩa)', '(all the ratios are defined)', { size: 21, weight: 700, fill: MUTED }), 244);

  /* Chain 5: split 120 in the ratio 3 : 5 */
  var picParts8 = card(
    T(200, 24, '120 quyển vở', '120 notebooks', { size: 21, weight: 800, fill: INK }) + bracket(20, 380, 66, true, INK) + splitBar(74, false) +
    bracket(22, 153, 128, false, BLUE) + bracket(157, 378, 128, false, ORANGE) +
    T(87.5, 170, 'An: 3 phần', 'An: 3 parts', { size: 21, weight: 800, fill: DBLUE }) + T(267.5, 170, 'Bình: 5 phần', 'Binh: 5 parts', { size: 21, weight: 800, fill: DORANGE }));
  var picUnit = card(
    tx(200, 40, '120 : 8 = 15', PURPLE, 28) + splitBar(64, true) +
    T(200, 160, '3 + 5 = 8 phần bằng nhau', '3 + 5 = 8 equal parts', { size: 21, weight: 800, fill: INK }));
  var picShares = card(
    splitBar(24, true) + bracket(22, 153, 78, false, BLUE) + bracket(157, 378, 78, false, ORANGE) +
    T(87.5, 112, 'An', 'An', { size: 20, weight: 800, fill: DBLUE }) + tx(87.5, 160, '3 · 15 = 45', DBLUE, 21) +
    T(267.5, 112, 'Bình', 'Binh', { size: 20, weight: 800, fill: DORANGE }) + tx(267.5, 160, '5 · 15 = 75', DORANGE, 21) +
    tx(200, 204, '45 + 75 = 120', GREEN, 24));

  /* Apply: the national flag, width : length = 2 : 3 */
  var figFlag = (function () {
    var s = '<svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="250" rx="16" fill="#f8fafc"/>';
    s += '<rect x="90" y="24" width="240" height="160" fill="#da251d" stroke="#991b1b" stroke-width="2"/>';
    var pts = [];
    for (var i = 0; i < 10; i++) { var p = onCircle(210, 106, i % 2 ? 22 : 56, i * 36); pts.push(p.x + ',' + p.y); }
    s += '<polygon points="' + pts.join(' ') + '" fill="#ffde00"/>';
    s += '<line x1="78" y1="24" x2="78" y2="184" stroke="' + INK + '" stroke-width="2.5"/><line x1="72" y1="24" x2="84" y2="24" stroke="' + INK + '" stroke-width="2.5"/><line x1="72" y1="184" x2="84" y2="184" stroke="' + INK + '" stroke-width="2.5"/>';
    s += tx(68, 112, '20 cm', INK, 20, 'end');
    s += '<line x1="90" y1="202" x2="330" y2="202" stroke="' + INK + '" stroke-width="2.5"/><line x1="90" y1="196" x2="90" y2="208" stroke="' + INK + '" stroke-width="2.5"/><line x1="330" y1="196" x2="330" y2="208" stroke="' + INK + '" stroke-width="2.5"/>';
    s += tx(210, 232, '? cm', RED, 22);
    s += tx(380, 112, '2 : 3', PURPLE, 20, 'end');
    return s + '</svg>';
  })();

  /* Summary map: the proportion in the middle, four branches */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 560" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="560" rx="16" fill="#f8fafc"/>';
    s += '<path d="M200,120 L102,140 M200,120 L298,140 M200,120 L200,345" stroke="#cbd5e1" stroke-width="4" fill="none"/>';
    s += '<rect x="96" y="8" width="208" height="116" rx="22" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="3"/>';
    s += T(200, 32, 'Tỉ lệ thức', 'Proportion', { size: 20, weight: 800, fill: PURPLE });
    s += eq(200, 86, [['a', 'b'], '=', ['c', 'd']], 24, '#4c1d95');
    function cell(x, y, title, inner) {
      return '<rect x="' + x + '" y="' + y + '" width="186" height="196" rx="18" fill="#fff" stroke="#94a3b8" stroke-width="2.5"/>' +
        T(x + 93, y + 26, title[0], title[1], { size: 19, weight: 800, fill: INK }) + inner;
    }
    s += cell(8, 140, ['Tích chéo', 'Cross products'],
      bands(101, 222, 64, 16, 22) + fr(64, 218, 'a', 'b', 26, DBLUE, DORANGE) + fr(138, 218, 'c', 'd', 26, DORANGE, DBLUE) + tx(101, 227, '=', INK, 26) +
      tx(101, 312, 'a · d = b · c', PURPLE, 22));
    s += cell(206, 140, ['Tìm số chưa biết', 'Find the unknown'],
      eq(299, 222, [['x', '4', GREEN, INK], '=', ['6', '8']], 24) + tx(299, 290, 'x = 4 · 6 : 8', INK, 19) + tx(299, 320, 'x = 3', GREEN, 22));
    s += cell(8, 350, ['Tỉ số bằng nhau', 'Equal ratios'],
      eq(101, 428, [['a', 'b'], '=', ['c', 'd'], '=', ['a + c', 'b + d']], 18, PURPLE) +
      eq(101, 494, [['2', '3'], '=', ['4', '6'], '=', ['6', '9']], 18, INK));
    s += cell(206, 350, ['Chia theo 3 : 5', 'Share in 3 : 5'],
      bar(219, 402, 160, 30, SPLIT_FILLS, SPLIT_STROKES) + tx(299, 466, '120 : 8 = 15', PURPLE, 19) +
      T(299, 500, '45 và 75', '45 and 75', { size: 20, weight: 800, fill: GREEN }));
    return s + '</svg>';
  })();

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }


  /* ---------- open-source batch 2 (IM K-12 grade 7, ideas only) ---------- */
  var YEL = '#fde68a', YELS = '#d97706', SKY = '#bae6fd', SKYS = '#0284c7';
  /* m7-prp-tape-scale: tape 2 sugar : 3 water, then a scaling table x1, x2, x3 */
  var TAPE = { sugar: 2, water: 3, k: [1, 2, 3] };
  var picTapeScale = (function () {
    var u = 30, s = '';
    s += T(96, 38, 'Đường: 2 phần', 'Sugar: 2 parts', { size: 18, weight: 800, fill: '#92400e' });
    s += bar(196, 18, u * TAPE.sugar, 30, rep(TAPE.sugar, YEL), rep(TAPE.sugar, YELS));
    s += T(96, 88, 'Nước: 3 phần', 'Water: 3 parts', { size: 18, weight: 800, fill: SKYS });
    s += bar(196, 68, u * TAPE.water, 30, rep(TAPE.water, SKY), rep(TAPE.water, SKYS));
    var cx = [200, 270, 340];
    TAPE.k.forEach(function (k, i) {
      s += tx(cx[i], 132, '×' + k, PURPLE, 18);
      s += tx(cx[i], 164, String(TAPE.sugar * k), '#92400e', 22) + tx(cx[i], 196, String(TAPE.water * k), SKYS, 22);
    });
    s += '<rect x="112" y="148" width="20" height="20" fill="' + YEL + '" stroke="' + YELS + '" stroke-width="2.5"/>';
    s += '<rect x="112" y="180" width="20" height="20" fill="' + SKY + '" stroke="' + SKYS + '" stroke-width="2.5"/>';
    s += '<line x1="104" y1="140" x2="370" y2="140" stroke="#cbd5e1" stroke-width="2"/>';
    s += T(200, 228, 'Nhân cùng hệ số', 'Scale both equally', { size: 21, weight: 800, fill: GREEN });
    return card(s, 260);
  })();
  /* m7-prp-whatif-add-same: 4 : 6 (scaled) against 4 : 5 (added 2), the missing water cell dashed red */
  var picAddSame = (function () {
    var u = 26, x0 = 170, s = '';
    s += T(84, 52, 'Chuẩn: 4 : 6', 'Match: 4 : 6', { size: 18, weight: 800, fill: GREEN });
    s += bar(x0, 22, u * 4, 26, rep(4, YEL), rep(4, YELS)) + bar(x0, 54, u * 6, 26, rep(6, SKY), rep(6, SKYS));
    s += '<line x1="20" y1="104" x2="380" y2="104" stroke="#cbd5e1" stroke-width="2"/>';
    s += T(84, 152, 'Cộng 2: 4 : 5', 'Add 2: 4 : 5', { size: 18, weight: 800, fill: RED });
    s += bar(x0, 122, u * 4, 26, rep(4, YEL), rep(4, YELS)) + bar(x0, 154, u * 5, 26, rep(5, SKY), rep(5, SKYS));
    s += '<rect class="missing" x="' + (x0 + 5 * u) + '" y="154" width="' + u + '" height="26" fill="none" stroke="' + RED + '" stroke-width="2.5" stroke-dasharray="5 4"/>';
    return card(s, 200);
  })();
  /* m7-prp-apply-paint-tape: 3 blue parts (?), 5 yellow parts = 15 litres */
  var PAINT = { blue: 3, yellow: 5, litres: 15 };
  var picPaint = (function () {
    var u = 46, x0 = 128, s = '';
    s += tx(x0 + u * PAINT.blue / 2, 22, '? L', DBLUE, 20) + bracket(x0, x0 + u * PAINT.blue, 46, true, DBLUE);
    s += T(64, 70, 'Xanh dương', 'Blue', { size: 18, weight: 800, fill: DBLUE });
    s += bar(x0, 46, u * PAINT.blue, 38, rep(PAINT.blue, SOFTB), rep(PAINT.blue, BLUE), rep(PAINT.blue, '?'), 20, rep(PAINT.blue, DBLUE));
    s += T(64, 140, 'Vàng: 15 L', 'Yellow: 15 L', { size: 18, weight: 800, fill: '#92400e' });
    s += bar(x0, 116, u * PAINT.yellow, 38, rep(PAINT.yellow, YEL), rep(PAINT.yellow, YELS));
    s += bracket(x0, x0 + u * PAINT.yellow, 154, false, '#92400e') + tx(x0 + u * PAINT.yellow / 2, 196, '15 L', '#92400e', 20);
    return card(s, 216);
  })();

  function drawTrial(batches) {
    var groups = [];
    for (var i = 0; i < batches; i++) {
      var shapes = [];
      for (var j = 0; j < 2; j++) {
        shapes.push(KL.svg.el('g', { transform: 'translate(' + (14 + 37 * j) + ',3)' }, [
          KL.svg.el('circle', { cx: 16, cy: 20, r: 15, fill: '#ffad32', stroke: '#ce6712' }),
          KL.svg.el('path', { d: 'M16 6 Q19 -3 29 1 Q27 9 16 6', fill: '#237b51' }),
          KL.svg.el('path', { d: 'M6 19 Q7 13 12 12', fill: 'none', stroke: '#fff3cf', 'stroke-width': 3 })
        ]));
      }
      for (var k = 0; k < 3; k++) {
        shapes.push(KL.svg.el('g', { transform: 'translate(' + (119 + k * 31) + ',4)' }, [
          KL.svg.el('path', { d: 'M1 2H25L22 35H4Z', fill: 'white', stroke: '#37716e', 'stroke-width': 2 }),
          KL.svg.el('path', { d: 'M4 10H22L20 32H6Z', fill: '#ffa526' }),
          KL.svg.el('path', { d: 'M8 13L10 28', stroke: '#ffe4a7', 'stroke-width': 3 })
        ]));
      }
      shapes.push(KL.svg.el('path', { d: 'M89 22H111M104 15L111 22L104 29', stroke: '#276b61', 'stroke-width': 2, fill: 'none' }));
      groups.push(KL.svg.el('g', { transform: 'translate(0,' + i * 43 + ')' }, shapes));
    }
    return KL.explorations.picture(220, 43 * batches, q(2 * batches + ' quả cam cho ' + 3 * batches + ' ly.',
      2 * batches + ' oranges for ' + 3 * batches + ' glasses.'), groups);
  }

  KL.registerLesson({
    id: 'm7-proportion',
    exploration: {
      base: q('Một mẻ dùng 2 quả cam cho 3 ly. Mỗi quả cho cùng lượng nước. Các ly được rót đều nhau.',
        'One batch uses 2 oranges for 3 glasses. Each orange gives the same amount of juice. Each glass gets an equal share.'),
      draw: drawTrial, start: 1, first: 2,
      predict: q('Pha 6 ly như thế cần mấy quả cam?', 'How many oranges do you need for 6 such glasses?'),
      guesses: [q('3 quả', '3 oranges'), q('4 quả', '4 oranges')], correct: 1,
      control: q('Chọn số mẻ cần pha', 'Choose the number of batches'),
      choices: ['1', '2', '3', '4'], values: [1, 2, 3, 4],
      explain: function (n) {
        var cups = n * 3, fruit = n * 2;
        return [
          q('Theo số mẻ', 'By batch'),
          q('3 × ' + n + ' = ' + cups + ' ly. 2 × ' + n + ' = ' + fruit + ' quả.',
            '3 × ' + n + ' = ' + cups + ' glasses. 2 × ' + n + ' = ' + fruit + ' oranges.'),
          q('Tam suất thuận · Gọi số quả cần tìm là x. Tỉ số giữa số quả và số ly không đổi.',
            'Direct proportion · Let x be the number of oranges. The ratio of oranges to glasses stays the same.'),
          '2 : 3 = x : ' + cups,
          q('Nhân chéo, rồi chia hai vế cho 3.', 'Cross-multiply, then divide both sides by 3.'),
          '3 × x = 2 × ' + cups,
          'x = (2 × ' + cups + ') : 3 = ' + fruit
        ];
      },
      transfer: q('Cùng công thức, 15 ly cần mấy quả cam?', 'Using the same recipe, how many oranges do you need for 15 glasses?'),
      answers: [q('10 quả', '10 oranges'), q('12 quả', '12 oranges')], solution: 0,
      hint: q('Tìm số mẻ bằng cách lấy 15 chia cho 3.', 'Divide 15 by 3 to find the number of batches.'),
      proof: 'x = (2 × 15) : 3 = 10'
    },
    version: 5,
    minutes: 30,
    summary: q('Thêm đường, thêm nước mà nước chanh vẫn ngọt như cũ? Bí mật nằm ở tỉ lệ thức và dãy tỉ số bằng nhau.', 'More sugar, more water, yet the lemonade tastes the same? The secret is proportions and equal ratios.'),

    terms: [
      { vi: 'tỉ số', en: 'ratio', note: q('a : b, cũng viết a/b (b khác 0)', 'a : b, also written a/b (b not 0)') },
      { vi: 'tỉ lệ thức', en: 'proportion', note: q('đẳng thức của hai tỉ số a/b = c/d', 'an equation of two ratios a/b = c/d') },
      { vi: 'tích chéo', en: 'cross products', note: q('trong a/b = c/d, hai tích chéo là a · d và b · c', 'in a/b = c/d the cross products are a · d and b · c') },
      { vi: 'ngoại tỉ, trung tỉ', en: 'extremes, means', note: q('a, d là ngoại tỉ; b, c là trung tỉ. SGK Kết nối tri thức chỉ gọi a · d và b · c là tích chéo', 'a, d are the extremes; b, c are the means. The Vietnamese textbook simply calls a · d and b · c cross products') },
      { vi: 'số hạng chưa biết', en: 'unknown term' },
      { vi: 'dãy tỉ số bằng nhau', en: 'equal ratios (a chain of equal ratios)', note: q('ví dụ a/b = c/d = e/f', 'for example a/b = c/d = e/f') },
      { vi: 'tỉ lệ với', en: 'in proportion to', note: q('x, y, z tỉ lệ với 3; 5; 7 nghĩa là x/3 = y/5 = z/7, viết x : y : z = 3 : 5 : 7', 'x, y, z in proportion to 3, 5, 7 means x/3 = y/5 = z/7, written x : y : z = 3 : 5 : 7') },
      { vi: 'chia theo tỉ lệ', en: 'share in a ratio' }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Dãy tỉ số bằng nhau: chia theo tỉ lệ', en: 'Equal ratios: sharing in a given ratio' },
        url: 'https://www.youtube.com/watch?v=qZWW3Jg1BEY' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Tỉ lệ thức là gì, nhận biết hai tỉ số bằng nhau', en: 'What a proportion is, and spotting equal ratios' },
        url: 'https://www.youtube.com/watch?v=amOIGLpkxH0' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Tính chất tỉ lệ thức và lập tỉ lệ thức từ tích', en: 'Properties of proportions, built from a product' },
        url: 'https://www.youtube.com/watch?v=jWLn395NNkM' },
      { kind: 'search', lang: 'en', source: 'Khan Academy',
        title: q('Giải tỉ lệ thức bằng nhân chéo (tiếng Anh)', 'Solving proportions with cross products'),
        url: search('khan academy solving proportions cross multiplication') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Chia một số theo tỉ lệ (tiếng Anh)', 'Sharing an amount in a given ratio'),
        url: search('sharing an amount in a given ratio bar model') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: q('Lan pha nước chanh: 2 thìa đường với 3 cốc nước. Mẹ pha cho cả nhà một bình to: 4 thìa đường với 6 cốc nước.', 'Lan makes lemonade: 2 spoons of sugar with 3 cups of water. Mum makes a big jug for the whole family: 4 spoons of sugar with 6 cups of water.'),
        figure: { svg: figLemonade,
          alt: q('Bình của Lan: 2 thìa đường, 3 cốc nước. Bình của mẹ: 4 thìa đường, 6 cốc nước.', 'Lan\'s jug: 2 spoons of sugar, 3 cups of water. Mum\'s jug: 4 spoons of sugar, 6 cups of water.') },
        prompt: q('Bình của mẹ ngọt hơn, nhạt hơn hay ngọt như bình của Lan?', 'Is Mum\'s jug sweeter, less sweet, or just as sweet as Lan\'s?'),
        options: [
          { text: q('Ngọt hơn, vì bình mẹ nhiều đường hơn', 'Sweeter, because it has more sugar') },
          { text: q('Nhạt hơn, vì bình mẹ nhiều nước hơn', 'Less sweet, because it has more water') },
          { text: q('Ngọt như nhau, vì cùng gấp đôi', 'Just as sweet, since both doubled') }
        ],
        answer: 2,
        reveal: q('Ngọt như nhau. Bình của mẹ đúng bằng hai bình của Lan gộp lại, đường gấp đôi và nước cũng gấp đôi.\nTỉ số đường : nước không đổi, 2 : 3 = 4 : 6. Một đẳng thức như vậy gọi là **tỉ lệ thức**.', 'Just as sweet. Mum\'s jug is exactly two of Lan\'s jugs put together: twice the sugar and twice the water.\nThe sugar : water ratio stays the same: 2 : 3 = 4 : 6. An equation like this is called a **proportion**.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('Máy này có hai chế độ. Ở **Chia theo tỉ lệ**, con chọn tổng và tỉ lệ, thanh sẽ tự chia thành các phần bằng nhau. Ở **Kiểm tỉ lệ thức**, con chọn bốn số để xem hai tích chéo có bằng nhau không.', 'This lab does two jobs. **Split in a ratio**: choose a total and a ratio, and the bar is cut into equal parts. **Check a proportion**: choose four numbers and see whether the two cross products are equal.'),
        widget: 'm7-proportion/ratio-lab',
        tasks: [
          { id: 'split', auto: true, text: q('Chọn tổng 120 và tỉ lệ 3 : 5. Một phần là bao nhiêu? An được bao nhiêu quyển vở?', 'Choose the total 120 and the ratio 3 : 5. How much is one part? How many notebooks does An get?') },
          { id: 'three', auto: true, text: q('Bấm “3 người”, chọn tỉ lệ 2 : 3 : 4 và tổng 72. Mỗi người được bao nhiêu?', 'Press “3 people”, choose the ratio 2 : 3 : 4 and the total 72. How much does each person get?') },
          { id: 'nodiv', auto: true, text: q('Thử tổng 100 với tỉ lệ 3 : 4. Vì sao không chia được thành số tự nhiên?', 'Try the total 100 with the ratio 3 : 4. Why can it not be shared into whole numbers?') },
          { id: 'check', auto: true, text: q('Sang “Kiểm tỉ lệ thức”. Đổi các số cho đến khi dấu “=” hiện ra. Hai tích chéo lúc đó thế nào?', 'Go to “Check a proportion”. Change the numbers until the “=” sign appears. What do the two cross products look like then?') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: q('Ngọt hay nhạt không do lượng đường, mà do **tỉ số** đường so với nước.', 'Sweetness does not depend on the amount of sugar, but on the **ratio** of sugar to water.') },
          { type: 'chain', title: q('Vì sao hai bình ngọt như nhau?', 'Why are the two jugs equally sweet?'), items: [
            { svg: picDouble, alt: q('Bình của mẹ chia thành hai phần, mỗi phần 2 thìa đường và 3 cốc nước, giống bình của Lan.', 'Mum\'s jug split into two batches, each with 2 spoons and 3 cups, just like Lan\'s jug.'),
              text: q('Bình của mẹ là hai bình của Lan gộp lại. Mỗi phần vẫn là 2 thìa với 3 cốc.', 'Mum\'s jug is two of Lan\'s jugs put together. Each batch is still 2 spoons with 3 cups.') },
            { svg: picReduce, alt: q('4/6 chia cả tử và mẫu cho 2 được 2/3.', '4/6 with top and bottom divided by 2 gives 2/3.'),
              text: q('Rút gọn 4/6 được 2/3. Hai tỉ số bằng nhau.', 'Simplify 4/6 and you get 2/3. The two ratios are equal.') },
            { svg: picDef, alt: q('Tỉ lệ thức: a/b = c/d, còn viết a : b = c : d, ví dụ 2 : 3 = 4 : 6.', 'Proportion: a/b = c/d, also written a : b = c : d, for example 2 : 3 = 4 : 6.'),
              text: q('**Tỉ lệ thức** là đẳng thức của hai tỉ số a/b = c/d, còn viết a : b = c : d.', 'A **proportion** is an equation of two ratios a/b = c/d, also written a : b = c : d.') }
          ] },
          { type: 'figure', id: 'm7-prp-tape-scale', svg: picTapeScale,
            alt: q('Sơ đồ thanh 2 phần đường và 3 phần nước kèm bảng gấp lần: nhân cả hai với 2 được 4 và 6, nhân với 3 được 6 và 9, giữ nguyên tỉ lệ 2 : 3.', 'Tape diagram of 2 parts sugar and 3 parts water with a scaling table: doubling gives 4 and 6, tripling gives 6 and 9, keeping ratio 2 : 3.'),
            caption: q('Gấp đôi hay gấp ba cả hai dòng trên sơ đồ thanh thì tỉ số đường : nước vẫn giữ nguyên 2 : 3.', 'Doubling or tripling both rows of a tape diagram keeps the sugar-to-water ratio fixed at 2 : 3.') },
          { type: 'check', question: { id: 'c-ratio', type: 'mcq',
            prompt: q('Hai tỉ số 10 : 15 và 4 : 6 có lập thành một tỉ lệ thức không?', 'Do the ratios 10 : 15 and 4 : 6 form a proportion?'),
            options: [
              { text: q('Có, hai tỉ số cùng bằng 2/3', 'Yes, both simplify to 2/3'), correct: true, feedback: q('Đúng. 10/15 rút gọn cho 5 được 2/3, còn 4/6 rút gọn cho 2 cũng được 2/3.', 'Right. 10/15 divided by 5 gives 2/3, and 4/6 divided by 2 also gives 2/3.') },
              { text: q('Không, vì 15 − 10 khác 6 − 4', 'No, because 15 − 10 is not 6 − 4'), feedback: q('Tỉ số so sánh bằng phép chia, không bằng phép trừ. Rút gọn cả hai rồi so sánh.', 'A ratio compares by dividing, not subtracting. Simplify both and compare.') },
              { text: q('Không, vì 10 và 4 khác nhau', 'No, because 10 and 4 differ'), feedback: q('Các số khác nhau vẫn có thể cho tỉ số bằng nhau, như 2 : 3 và 4 : 6 của hai bình nước chanh.', 'Different numbers can still give equal ratios, like 2 : 3 and 4 : 6 in the two jugs.') }
            ],
            explain: q('Muốn biết hai tỉ số có lập thành tỉ lệ thức không, con rút gọn cả hai rồi so sánh.', 'To see whether two ratios form a proportion, simplify them and compare.') } },
          { type: 'chain', title: q('Tính chất: hai tích chéo bằng nhau', 'Property: the cross products are equal'), items: [
            { svg: picCross, alt: q('Tỉ lệ thức 2/3 = 4/6. Hai dải màu nối 2 với 6 và 3 với 4. 2 · 6 = 12 và 3 · 4 = 12.', 'The proportion 2/3 = 4/6. Two coloured bands join 2 with 6 and 3 with 4. 2 · 6 = 12 and 3 · 4 = 12.'),
              text: q('Nhân chéo: 2 · 6 = 12 và 3 · 4 = 12. Hai **tích chéo** bằng nhau.', 'Multiply across: 2 · 6 = 12 and 3 · 4 = 12. The two **cross products** are equal.') },
            { svg: picWhy, alt: q('Từ a/b = c/d, nhân hai vế với b · d được a · d = b · c.', 'From a/b = c/d, multiplying both sides by b · d gives a · d = b · c.'),
              text: q('Vì sao luôn đúng? Nhân hai vế của a/b = c/d với b · d thì được **a · d = b · c**.', 'Why is it always true? Multiply both sides of a/b = c/d by b · d and you get **a · d = b · c**.') },
            { svg: picFour, alt: q('Từ 2 · 6 = 3 · 4 lập được bốn tỉ lệ thức: 2/3 = 4/6; 2/4 = 3/6; 6/3 = 4/2; 6/4 = 3/2.', 'From 2 · 6 = 3 · 4 we get four proportions: 2/3 = 4/6; 2/4 = 3/6; 6/3 = 4/2; 6/4 = 3/2.'),
              text: q('Ngược lại, nếu a · d = b · c (cả bốn số khác 0) thì lập được bốn tỉ lệ thức.', 'Conversely, if a · d = b · c (all four not 0), we can write four proportions.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Tích chéo là a · b và c · d.”** Sai. Tích chéo nối hai số nằm chéo nhau là a với d (hai số ngoài cùng, gọi là ngoại tỉ) và b với c (hai số ở giữa, gọi là trung tỉ).', '**“The cross products are a · b and c · d.”** Wrong. A cross product joins two numbers lying across from each other: a with d (the outer pair, the extremes) and b with c (the inner pair, the means).') },
          { type: 'chain', title: q('Tìm số hạng chưa biết: x/4 = 6/8', 'Find the unknown term: x/4 = 6/8'), items: [
            { svg: picBarsX, alt: q('Thanh 8 ô tô 6 ô dài bằng thanh 4 ô tô 3 ô. Vậy x = 3.', 'A bar of 8 cells with 6 shaded is as long as a bar of 4 cells with 3 shaded. So x = 3.'),
              text: q('Tô 6 trong 8 ô dài bằng tô 3 trong 4 ô. Hình gợi ý x = 3.', 'Shading 6 of 8 cells covers as much as 3 of 4 cells. The picture suggests x = 3.') },
            { svg: picCrossX, alt: q('Nhân chéo x/4 = 6/8: x · 8 = 4 · 6 = 24.', 'Cross products of x/4 = 6/8: x · 8 = 4 · 6 = 24.'),
              text: q('Dùng tích chéo ta có x · 8 = 4 · 6, tức là x · 8 = 24.', 'Use the cross products: x · 8 = 4 · 6, so x · 8 = 24.') },
            { svg: picSolveX, alt: q('x = 24 : 8 = 3. Thử lại 3/4 = 6/8 vì 3 · 8 = 4 · 6 = 24.', 'x = 24 ÷ 8 = 3. Check: 3/4 = 6/8 because 3 · 8 = 4 · 6 = 24.'),
              text: q('x = 24 : 8 = 3. Thử lại: hai tích chéo đều bằng 24.', 'x = 24 ÷ 8 = 3. Check: both cross products are 24.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“x/4 = 6/8 thì x = 2, vì 8 − 6 = 2 nên x = 4 − 2.”** Sai. Tỉ số dùng phép chia: 2/4 = 1/2 khác 6/8 = 3/4. Dùng tích chéo: x = 4 · 6 : 8 = 3.', '**“x/4 = 6/8 gives x = 2, because 8 − 6 = 2 so x = 4 − 2.”** Wrong. Ratios use division: 2/4 = 1/2 but 6/8 = 3/4. Use the cross products: x = 4 · 6 ÷ 8 = 3.') },
          { type: 'chain', title: q('Dãy tỉ số bằng nhau: đổ chung hai bình', 'Equal ratios: pour the two jugs together'), items: [
            { svg: picMerge, alt: q('Bình 2 : 3 đổ chung với bình 4 : 6 được bình 6 : 9. (2 + 4)/(3 + 6) = 6/9 = 2/3.', 'A 2 : 3 jug poured together with a 4 : 6 jug gives a 6 : 9 jug. (2 + 4)/(3 + 6) = 6/9 = 2/3.'),
              text: q('Đổ chung hai bình được 6 thìa với 9 cốc, vẫn ngọt như cũ: (2 + 4)/(3 + 6) = 2/3.', 'Pour both jugs together: 6 spoons with 9 cups, just as sweet. (2 + 4)/(3 + 6) = 2/3.') },
            { svg: picSub, alt: q('Bình 4 : 6 rót ra một phần 2 : 3, phần còn lại là 2 : 3. (4 − 2)/(6 − 3) = 2/3.', 'From a 4 : 6 jug pour out a 2 : 3 batch; the rest is 2 : 3. (4 − 2)/(6 − 3) = 2/3.'),
              text: q('Rót bớt ra một phần 2 : 3, phần còn lại vẫn là 2 : 3.', 'Pour out a 2 : 3 batch, and what is left is still 2 : 3.') },
            { svg: picRule, alt: q('a/b = c/d = (a + c)/(b + d) = (a − c)/(b − d). Với ba tỉ số: a/b = c/d = e/f = (a + c + e)/(b + d + f).', 'a/b = c/d = (a + c)/(b + d) = (a − c)/(b − d). With three ratios: a/b = c/d = e/f = (a + c + e)/(b + d + f).'),
              text: q('**a/b = c/d = (a + c)/(b + d) = (a − c)/(b − d)**. Với ba tỉ số cũng vậy.', '**a/b = c/d = (a + c)/(b + d) = (a − c)/(b − d)**. The same works for three ratios.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“(a + c)/(b + d) = a/b + c/d.”** Sai. 2/3 + 4/6 = 4/3, nhưng (2 + 4)/(3 + 6) = 2/3. Đổ chung hai bình không làm nước chanh ngọt gấp đôi.', '**“(a + c)/(b + d) = a/b + c/d.”** Wrong. 2/3 + 4/6 = 4/3, but (2 + 4)/(3 + 6) = 2/3. Pouring two jugs together does not make the lemonade twice as sweet.') },
          { type: 'chain', title: q('Chia 120 quyển vở cho An và Bình theo tỉ lệ 3 : 5', 'Share 120 notebooks between An and Binh in the ratio 3 : 5'), items: [
            { svg: picParts8, alt: q('Thanh 120 quyển vở chia thành 8 ô bằng nhau: 3 ô xanh của An, 5 ô cam của Bình.', 'A bar of 120 notebooks cut into 8 equal cells: 3 blue cells for An, 5 orange cells for Binh.'),
              text: q('Tỉ lệ 3 : 5 nghĩa là An 3 phần, Bình 5 phần, các phần bằng nhau.', 'The ratio 3 : 5 means An gets 3 parts and Binh 5 parts, all parts equal.') },
            { svg: picUnit, alt: q('3 + 5 = 8 phần. 120 : 8 = 15, mỗi ô ghi 15.', '3 + 5 = 8 parts. 120 ÷ 8 = 15, each cell shows 15.'),
              text: q('Có 3 + 5 = 8 phần, nên mỗi phần là 120 : 8 = 15 quyển.', 'There are 3 + 5 = 8 parts. One part: 120 ÷ 8 = 15 notebooks.') },
            { svg: picShares, alt: q('An: 3 · 15 = 45. Bình: 5 · 15 = 75. 45 + 75 = 120.', 'An: 3 · 15 = 45. Binh: 5 · 15 = 75. 45 + 75 = 120.'),
              text: q('An 3 · 15 = 45, Bình 5 · 15 = 75. Đó chính là x/3 = y/5 = (x + y)/8 = 15.', 'An 3 · 15 = 45, Binh 5 · 15 = 75. That is exactly x/3 = y/5 = (x + y)/8 = 15.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Chia theo tỉ lệ 3 : 5 thì người ít nhận 3 quyển.”** Sai. 3 là số **phần**, không phải số quyển. Mỗi phần 15 quyển nên An nhận 45 quyển.', '**“Sharing in the ratio 3 : 5 gives the smaller share 3 notebooks.”** Wrong. 3 is the number of **parts**, not notebooks. Each part is 15 notebooks, so An gets 45.') },
          { type: 'check', question: { id: 'c-share', type: 'mcq',
            prompt: q('Chia 54 cái kẹo cho ba bạn theo tỉ lệ 2 : 3 : 4. Bạn có 4 phần nhận bao nhiêu cái?', 'Share 54 sweets among three friends in the ratio 2 : 3 : 4. How many does the friend with 4 parts get?'),
            options: [
              { text: q('24 cái', '24 sweets'), correct: true, feedback: q('Đúng. 2 + 3 + 4 = 9 phần, mỗi phần 54 : 9 = 6, nên 4 phần là 24 cái.', 'Right. 2 + 3 + 4 = 9 parts, one part is 54 ÷ 9 = 6, so 4 parts are 24 sweets.') },
              { text: q('4 cái', '4 sweets'), feedback: q('4 là số phần, chưa phải số kẹo. Một phần là 54 : 9 = 6 cái.', '4 is the number of parts, not sweets. One part is 54 ÷ 9 = 6.') },
              { text: q('18 cái', '18 sweets'), feedback: q('18 là chia đều 54 cho 3 bạn. Theo tỉ lệ thì bạn 4 phần nhận nhiều hơn.', '18 is 54 shared equally among 3 friends. In the ratio, the friend with 4 parts gets more.') },
              { text: q('13,5 cái', '13.5 sweets'), feedback: q('54 : 4 = 13,5 là chia cho số 4. Phải chia 54 cho tổng số phần 9 trước.', '54 ÷ 4 = 13.5 divides by the 4. First divide 54 by the total number of parts, 9.') }
            ],
            explain: q('Khi chia theo tỉ lệ, con cộng các số trong tỉ lệ để có tổng số phần, tìm một phần rồi nhân lên.', 'To share in a ratio: add the ratio numbers to get the parts, find one part, then multiply.') } },
          { type: 'callout', kind: 'real', text: q('Lá quốc kì Việt Nam to hay nhỏ đều có chiều rộng : chiều dài = 2 : 3. Nhờ tỉ lệ thức, lá cờ nào cũng cân đối như nhau.', 'Every Vietnamese national flag, big or small, has width : length = 2 : 3. Thanks to proportions, every flag has the same shape.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        conceptMap: {
          type: 'converge',
          title: q('Cùng công thức pha, vì sao hai cách cho cùng kết quả?', 'Why do both methods give the same result?'),
          nodes: [
            { title: q('2 quả cam pha được 3 ly', '2 oranges make 3 glasses'),
              svg: '<svg viewBox="0 0 160 54">' + row(80, 6, 3, 42, cup) + '</svg>',
              body: q('Mỗi quả cho cùng lượng nước. Các ly đầy như nhau. Pha 6 ly cần x quả.',
                'Each orange gives the same amount of juice. All glasses hold the same amount. We need x oranges for 6 glasses.') },
            { via: q('Tìm số mẻ', 'Count batches'),
              title: q('6 : 3 = 2 mẻ', '6 ÷ 3 = 2 batches'),
              body: q('Mỗi mẻ cần 2 quả nên x = 2 × 2.', 'Each batch takes 2 oranges, so x = 2 × 2.'),
              skill: 'pq-direct' },
            { via: q('Giữ tỉ số quả cam trên số ly', 'Keep the ratio of oranges to glasses'),
              title: q('Tam suất thuận', 'Direct proportion'),
              body: q('2 : 3 = x : 6. Nhân chéo được 3 × x = 2 × 6. Vậy x = (2 × 6) : 3.',
                '2 ÷ 3 = x ÷ 6. Cross multiply: 3 × x = 2 × 6. So x = (2 × 6) ÷ 3.'),
              skill: 'prop-cross' },
            { via: q('Cả hai cách đều cho', 'Both methods give'),
              title: q('4 quả cam', '4 oranges'),
              body: q('Thử lại: 4 : 6 = 2 : 3.', 'Check: 4 : 6 = 2 : 3.') }
          ]
        },
        figure: { svg: figMap,
          alt: q('Sơ đồ: tỉ lệ thức a/b = c/d ở giữa, bốn nhánh: tích chéo a · d = b · c; tìm x trong x/4 = 6/8 được x = 3; dãy tỉ số a/b = c/d = (a + c)/(b + d); chia 120 theo 3 : 5 được 45 và 75.', 'Map: the proportion a/b = c/d in the middle with four branches: cross products a · d = b · c; solving x/4 = 6/8 gives x = 3; equal ratios a/b = c/d = (a + c)/(b + d); sharing 120 in 3 : 5 gives 45 and 75.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        links: [
          { lesson: 'm7-rational', note: q('Tỉ số a/b là một số hữu tỉ, nên so sánh và rút gọn tỉ số giống như với phân số.', 'A ratio a/b is a rational number, so ratios are simplified and compared like fractions.') },
          { lesson: 'm7-proportional', note: q('Bài sau dùng tỉ lệ thức và dãy tỉ số bằng nhau để giải bài toán tỉ lệ thuận, tỉ lệ nghịch.', 'The next lesson uses proportions and equal ratios to solve direct and inverse proportion problems.') }
        ],
        keyPoints: [
          { svg: picDef, alt: q('Tỉ lệ thức a/b = c/d.', 'Proportion a/b = c/d.'), text: q('Tỉ lệ thức là hai tỉ số bằng nhau.', 'A proportion is two equal ratios.') },
          { svg: picCross, alt: q('2/3 = 4/6 có 2 · 6 = 3 · 4 = 12.', '2/3 = 4/6 with 2 · 6 = 3 · 4 = 12.'), text: q('Hai tích chéo bằng nhau: a · d = b · c.', 'The cross products are equal: a · d = b · c.') },
          { svg: picFour, alt: q('Bốn tỉ lệ thức từ 2 · 6 = 3 · 4.', 'Four proportions from 2 · 6 = 3 · 4.'), text: q('Một đẳng thức tích cho bốn tỉ lệ thức.', 'One product equation gives four proportions.') },
          { svg: picSolveX, alt: q('x/4 = 6/8 nên x = 24 : 8 = 3.', 'x/4 = 6/8 so x = 24 ÷ 8 = 3.'), text: q('Tìm x bằng tích chéo, không bằng phép trừ.', 'Find x with cross products, not by subtracting.') },
          { svg: picRule, alt: q('a/b = c/d = (a + c)/(b + d) = (a − c)/(b − d).', 'a/b = c/d = (a + c)/(b + d) = (a − c)/(b − d).'), text: q('Tỉ số bằng nhau: cộng tử với tử, mẫu với mẫu vẫn bằng.', 'Equal ratios: add the tops and add the bottoms, still equal.') },
          { svg: picShares, alt: q('120 chia theo 3 : 5 được 45 và 75.', '120 shared in 3 : 5 gives 45 and 75.'), text: q('Chia theo 3 : 5 là chia thành 8 phần bằng nhau.', 'Sharing in 3 : 5 means cutting into 8 equal parts.') }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-cross', type: 'mcq', kind: 'explain',
            prompt: q('Từ tỉ lệ thức 3/5 = 6/10, đẳng thức nào đúng?', 'From the proportion 3/5 = 6/10, which equation is true?'),
            options: [
              { text: q('3 · 10 = 5 · 6', '3 · 10 = 5 · 6'), correct: true, feedback: q('Đúng. Nhân chéo: 3 · 10 = 30 và 5 · 6 = 30.', 'Right. Across: 3 · 10 = 30 and 5 · 6 = 30.') },
              { text: q('3 · 5 = 6 · 10', '3 · 5 = 6 · 10'), feedback: q('Đây là nhân tử với mẫu của cùng một tỉ số, ra 15 và 60, không bằng nhau. Tích chéo nối hai số nằm chéo nhau.', 'This multiplies top and bottom of the same ratio: 15 and 60, not equal. A cross product joins numbers lying across from each other.') },
              { text: q('3 · 6 = 5 · 10', '3 · 6 = 5 · 10'), feedback: q('Đây là nhân hai tử với nhau và hai mẫu với nhau, ra 18 và 50, không bằng nhau.', 'This multiplies the two tops and the two bottoms: 18 and 50, not equal.') }
            ],
            explain: q('Trong a/b = c/d, hai tích chéo a · d và b · c bằng nhau.', 'In a/b = c/d the cross products a · d and b · c are equal.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Minh tìm x trong x/4 = 6/8 như sau: “8 − 6 = 2, nên x = 4 − 2 = 2.” Minh sai ở đâu?', 'Minh solves x/4 = 6/8 like this: “8 − 6 = 2, so x = 4 − 2 = 2.” What is wrong?'),
            options: [
              { text: q('Tỉ số dùng phép chia: x = 4 · 6 : 8', 'Ratios use division: x = 4 · 6 ÷ 8'), correct: true, feedback: q('Đúng. Tích chéo cho x · 8 = 24, nên x = 3. Còn 2/4 = 1/2 thì khác 6/8 = 3/4.', 'Right. Cross products give x · 8 = 24, so x = 3. And 2/4 = 1/2 is not 6/8 = 3/4.') },
              { text: q('Minh đúng, hai tỉ số hơn kém đều nhau', 'Minh is right, the gaps are the same'), feedback: q('Hai tỉ số bằng nhau khi thương bằng nhau, không phải khi hiệu bằng nhau. Thử lại: 2/4 = 0,5 còn 6/8 = 0,75.', 'Two ratios are equal when the quotients match, not the differences. Check: 2/4 = 0.5 but 6/8 = 0.75.') },
              { text: q('Minh phải cộng thêm: x = 4 + 2 = 6', 'Minh should add instead: x = 4 + 2'), feedback: q('Cộng hay trừ đều sai hướng. 6/4 lớn hơn 1, còn 6/8 bé hơn 1. Con dùng tích chéo nhé.', 'Adding or subtracting both go the wrong way. 6/4 is more than 1, but 6/8 is less than 1. Use the cross products.') }
            ],
            explain: q('Tìm số hạng chưa biết bằng tích chéo: x = 4 · 6 : 8 = 3. Thử lại bằng hai tích chéo.', 'Find an unknown term with cross products: x = 4 · 6 ÷ 8 = 3. Check with the two cross products.') },

          { id: 'p-sum', type: 'mcq', kind: 'find-error',
            prompt: q('Hà viết: “1/2 = 3/6 nên (1 + 3)/(2 + 6) = 1/2 + 3/6 = 1.” Kết quả đúng của (1 + 3)/(2 + 6) là bao nhiêu?', 'Ha writes: “1/2 = 3/6, so (1 + 3)/(2 + 6) = 1/2 + 3/6 = 1.” What does (1 + 3)/(2 + 6) really equal?'),
            options: [
              { text: q('4/8 = 1/2', '4/8 = 1/2'), correct: true, feedback: q('Đúng. Theo dãy tỉ số bằng nhau, (1 + 3)/(2 + 6) bằng chính 1/2.', 'Right. By the equal ratios property, (1 + 3)/(2 + 6) equals 1/2 itself.') },
              { text: q('2/2 = 1', '2/2 = 1'), feedback: q('Hà đã cộng hai phân số. Còn cộng tử với tử, mẫu với mẫu là phép khác, con cộng riêng tử và mẫu nhé.', 'Ha added the two fractions. Adding numerators and denominators separately is different; calculate both sums again.') },
              { text: q('4/12 = 1/3', '4/12 = 1/3'), feedback: q('2 + 6 không bằng 12. Con cộng lại mẫu số rồi rút gọn phân số vừa tìm được nhé.', '2 + 6 is not 12. Recalculate the denominator and simplify the resulting fraction.') }
            ],
            explain: q('(a + c)/(b + d) bằng a/b, không bằng a/b + c/d.', '(a + c)/(b + d) equals a/b, not a/b + c/d.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Có tỉ lệ thức 2/3 = 4/6. Nếu đổi chỗ 2 và 6 cho nhau thì sao?', 'Take the proportion 2/3 = 4/6. What if we swap 2 and 6?'),
            options: [
              { text: q('Vẫn là tỉ lệ thức: 6/3 = 4/2', 'Still a proportion: 6/3 = 4/2'), correct: true, feedback: q('Đúng. Tích chéo vẫn là 6 · 2 và 3 · 4, cùng bằng 12. Cả hai tỉ số đều bằng 2.', 'Right. The cross products are still 6 · 2 and 3 · 4, both 12. Both ratios equal 2.') },
              { text: q('Không còn là tỉ lệ thức nữa', 'It is no longer a proportion'), feedback: q('Thử tính thấy 6/3 = 2 và 4/2 = 2. Đổi chỗ hai số chéo nhau không làm thay đổi tích chéo.', 'Try it: 6/3 = 2 and 4/2 = 2. Swapping two numbers that lie across does not change the cross products.') },
              { text: q('Chỉ đúng khi đổi chỗ cả 3 và 4', 'Only valid if 3 and 4 swap too'), feedback: q('Đổi cả hai cặp cũng được (6/4 = 3/2), nhưng đổi riêng 2 với 6 cũng đã đúng.', 'Swapping both pairs also works (6/4 = 3/2), but swapping only 2 and 6 is already fine.') }
            ],
            explain: q('Trong a/b = c/d, đổi chỗ a với d, hoặc b với c, vẫn được tỉ lệ thức vì tích chéo không đổi.', 'In a/b = c/d, swapping a with d, or b with c, still gives a proportion because the cross products stay the same.') },

          { id: 'm7-prp-whatif-add-same', type: 'mcq', kind: 'what-if',
            prompt: q('Công thức chuẩn là 2 thìa đường cho 3 cốc nước. Nếu ta cộng thêm 2 vào cả hai (4 thìa đường, 5 cốc nước), bình mới có giữ đúng độ ngọt không?', 'The recipe uses 2 spoons of sugar for 3 cups of water. If we add 2 to both (4 spoons, 5 cups), does it keep the same sweetness?'),
            figure: { svg: picAddSame, alt: q('So sánh hai sơ đồ thanh: trên là 4 phần đường và 6 phần nước đúng tỉ lệ 2 : 3; dưới là 4 phần đường và 5 phần nước bị thiếu 1 phần nước.', 'Two tape diagrams: top shows 4 sugar and 6 water matching 2 : 3; bottom shows 4 sugar and 5 water, short by 1 water part.') },
            options: [
              { text: q('Không, bình mới ngọt hơn vì 4/5 lớn hơn 2/3', 'No, it tastes sweeter since 4/5 exceeds 2/3'), correct: true, feedback: q('Kiểm tích chéo: 4 · 3 = 12 > 5 · 2 = 10, nên 4/5 > 2/3. Muốn giữ nguyên tỉ số phải nhân (4/6), không được cộng cùng một số.', 'Cross products give 4 · 3 = 12 > 5 · 2 = 10, so 4/5 > 2/3. Keeping a ratio requires multiplying (4/6), not adding the same amount.') },
              { text: q('Có, vì cả đường và nước cùng tăng thêm 2', 'Yes, because sugar and water both grew by 2'), feedback: q('Tỉ lệ thức giữ nguyên khi nhân cả hai với cùng một số (2→4, 3→6), không giữ nguyên khi cộng thêm cùng một số.', 'Ratios stay equal when both numbers are multiplied by the same factor (4 and 6), not when adding the same number.') },
              { text: q('Không, bình mới nhạt hơn vì nước thành 5 cốc', 'No, it tastes weaker as water rose to 5 cups'), feedback: q('Đường tăng gấp đôi (từ 2 lên 4) còn nước chưa tăng gấp đôi (chỉ lên 5 thay vì 6), nên bình mới ngọt hơn chứ không nhạt hơn.', 'Sugar doubled (2 to 4) while water did not double (5 instead of 6), so the new pitcher is sweeter, not weaker.') }
            ],
            explain: q('2/3 = 10/15 còn 4/5 = 12/15, nên 4/5 > 2/3. Cộng cùng một số làm đổi tỉ số; chỉ nhân cùng hệ số mới giữ tỉ lệ thức.', '2/3 = 10/15 while 4/5 = 12/15, so 4/5 > 2/3. Adding the same number breaks a proportion; only scaling preserves it.') },

          { id: 'p-four', type: 'classify', kind: 'explain',
            prompt: q('Từ đẳng thức 2 · 6 = 3 · 4, tỉ lệ thức nào lập được?', 'From the equation 2 · 6 = 3 · 4, which proportions can we write?'),
            buckets: [ { id: 'yes', label: q('Lập được', 'Can be written') }, { id: 'no', label: q('Không lập được', 'Cannot be written') } ],
            items: [
              { text: q('2/3 = 4/6', '2/3 = 4/6'), bucket: 'yes', feedback: q('Tích chéo 2 · 6 và 3 · 4 đều bằng 12.', 'Cross products 2 · 6 and 3 · 4 are both 12.') },
              { text: q('2/4 = 3/6', '2/4 = 3/6'), bucket: 'yes', feedback: q('Tích chéo 2 · 6 và 4 · 3 đều bằng 12.', 'Cross products 2 · 6 and 4 · 3 are both 12.') },
              { text: q('6/3 = 4/2', '6/3 = 4/2'), bucket: 'yes', feedback: q('Tích chéo 6 · 2 và 3 · 4 đều bằng 12.', 'Cross products 6 · 2 and 3 · 4 are both 12.') },
              { text: q('6/4 = 3/2', '6/4 = 3/2'), bucket: 'yes', feedback: q('Tích chéo 6 · 2 và 4 · 3 đều bằng 12.', 'Cross products 6 · 2 and 4 · 3 are both 12.') },
              { text: q('2/6 = 3/4', '2/6 = 3/4'), bucket: 'no', feedback: q('Tích chéo 2 · 4 = 8 và 6 · 3 = 18 khác nhau. 2 và 6 phải nằm chéo nhau.', 'Cross products 2 · 4 = 8 and 6 · 3 = 18 differ. 2 and 6 must lie across from each other.') },
              { text: q('3/2 = 4/6', '3/2 = 4/6'), bucket: 'no', feedback: q('Tích chéo 3 · 6 = 18 và 2 · 4 = 8 khác nhau.', 'Cross products 3 · 6 = 18 and 2 · 4 = 8 differ.') }
            ],
            explain: q('Từ a · d = b · c chỉ lập được bốn tỉ lệ thức, trong đó a và d luôn nằm chéo nhau, b và c cũng vậy.', 'From a · d = b · c there are exactly four proportions: a and d always lie across from each other, and so do b and c.') },

          { id: 'p-x', type: 'numeric', kind: 'compute',
            prompt: q('Tìm x biết 6/x = 9/12.', 'Find x if 6/x = 9/12.'),
            answer: 8, tolerance: 0,
            commonErrors: [
              { value: 9, feedback: q('Có vẻ con lấy 12 − 9 = 3 rồi 6 + 3 = 9. Tỉ số không dùng phép trừ, con cần nhân chéo: 6 · 12 = 9 · x.', 'It looks like you did 12 − 9 = 3 and 6 + 3 = 9. Ratios do not use subtraction. Cross-multiply: 6 · 12 = 9 · x.') },
              { value: 4.5, feedback: q('6 · 9 : 12 = 4,5 là nhân nhầm cặp. Tích chéo đúng là 6 · 12 = 9 · x.', '6 · 9 ÷ 12 = 4.5 pairs the wrong numbers. The right cross products are 6 · 12 = 9 · x.') },
              { value: 18, feedback: q('9 · 12 : 6 = 18 là nhân nhầm cặp. x nằm chéo với 9, nên 9 · x = 6 · 12.', '9 · 12 ÷ 6 = 18 pairs the wrong numbers. x lies across from 9, so 9 · x = 6 · 12.') }
            ],
            wrongFeedback: q('Nhân chéo: 6 · 12 = 9 · x, rồi chia cho 9.', 'Cross-multiply: 6 · 12 = 9 · x, then divide by 9.'),
            explain: q('6 · 12 = 9 · x nên x = 72 : 9 = 8. Thử lại: 6/8 = 3/4 và 9/12 = 3/4.', '6 · 12 = 9 · x so x = 72 ÷ 9 = 8. Check: 6/8 = 3/4 and 9/12 = 3/4.') },

          { id: 'p-split', type: 'numeric', kind: 'compute',
            prompt: q('Chia 96 quyển vở cho hai tổ theo tỉ lệ 3 : 5. Tổ nhận ít hơn được bao nhiêu quyển?', 'Share 96 notebooks between two groups in the ratio 3 : 5. How many does the smaller share get?'),
            answer: 36, tolerance: 0, unit: q('quyển', 'notebooks'),
            commonErrors: [
              { value: 3, feedback: q('3 là số phần, chưa phải số quyển. Mỗi phần là 96 : 8 = 12 quyển.', '3 is the number of parts, not notebooks. One part is 96 ÷ 8 = 12.') },
              { value: 12, feedback: q('12 là một phần. Tổ này có 3 phần.', '12 is one part. This group has 3 parts.') },
              { value: 32, feedback: q('96 : 3 = 32 là chia cho 3. Phải chia cho tổng số phần 3 + 5 = 8.', '96 ÷ 3 = 32 divides by 3. Divide by the total number of parts, 3 + 5 = 8.') },
              { value: 48, feedback: q('48 là chia đôi. Tỉ lệ 3 : 5 thì hai tổ nhận khác nhau.', '48 is half. With the ratio 3 : 5 the groups get different amounts.') },
              { value: 60, feedback: q('60 là phần của tổ có 5 phần, tức là phần nhiều hơn.', '60 is the share with 5 parts, the bigger one.') }
            ],
            wrongFeedback: q('Cộng 3 + 5 để biết có mấy phần, tìm một phần, rồi lấy 3 phần.', 'Add 3 + 5 to get the parts, find one part, then take 3 parts.'),
            explain: q('3 + 5 = 8 phần, mỗi phần 96 : 8 = 12, nên tổ ít hơn nhận 3 · 12 = 36 quyển (tổ kia 60).', '3 + 5 = 8 parts, one part is 96 ÷ 8 = 12, so the smaller share is 3 · 12 = 36 notebooks (the other gets 60).') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Tỉ lệ thức có mặt khi con pha nước, phóng to ảnh, may cờ hay chia phần thưởng. Mỗi lần như vậy, con tìm hai tỉ số bằng nhau.', 'Proportions turn up when you mix drinks, enlarge photos, make flags or share prizes. Each time, look for two equal ratios.'),
        figure: { svg: figFlag,
          alt: q('Lá cờ đỏ sao vàng rộng 20 cm, chiều dài chưa biết, tỉ lệ rộng : dài = 2 : 3.', 'A red flag with a yellow star, 20 cm wide, length unknown, width : length = 2 : 3.'),
          caption: q('Quốc kì: chiều rộng : chiều dài = 2 : 3.', 'National flag: width : length = 2 : 3.') },
        questions: [
          { id: 'a-flag', type: 'mcq', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 421\" role=\"img\" aria-label=\"Sơ đồ nối tỉ lệ 2 : 3 với tỉ lệ thức tìm chiều dài lá cờ\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Tỉ lệ chuẩn lá cờ</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Standard flag ratio</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">rộng / dài = 2 / 3</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"130\" font-size=\"19\">width / length = 2 / 3</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"162\" font-size=\"22\">Hai đại lượng giữ tỉ số</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"185\" font-size=\"18\">Fixed ratio between sides</text></g><path d=\"M200,209 L200,237 M193,228 L200,237 L207,228\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"243\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"277\" font-size=\"22\">Tỉ lệ thức</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"300\" font-size=\"18\">Proportion equation</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"334\" font-size=\"24\">20 / x = 2 / 3</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"366\" font-size=\"22\">Nhân chéo để tìm x</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"389\" font-size=\"18\">Cross-multiply to find x</text></g></svg>", alt: {"vi":"Viết tỉ lệ thức 20 / x = 2 / 3 từ tỉ lệ chuẩn 2 : 3 rồi nhân chéo tìm chiều dài lá cờ.","en":"Set up 20 / x = 2 / 3 from the 2 : 3 ratio and cross-multiply to find the length."} },
            prompt: q('Con làm lá cờ giấy rộng 20 cm, đúng tỉ lệ 2 : 3. Chiều dài lá cờ là bao nhiêu?', 'You make a paper flag 20 cm wide in the ratio 2 : 3. How long is the flag?'),
            options: [
              { text: q('30 cm', '30 cm'), correct: true, feedback: q('Đúng. 2/3 = 20/x nên 2 · x = 3 · 20 = 60, x = 30 cm.', 'Right. 2/3 = 20/x so 2 · x = 3 · 20 = 60, x = 30 cm.') },
              { text: q('21 cm', '21 cm'), feedback: q('Dài hơn rộng 1 cm chỉ đúng với lá cờ 2 cm × 3 cm. Tỉ lệ là phép chia, không phải phép cộng.', 'Being 1 cm longer only works for a 2 cm × 3 cm flag. A ratio is about division, not adding.') },
              { text: q('Khoảng 13,3 cm', 'About 13.3 cm'), feedback: q('Kết quả này ngắn hơn chiều rộng, vậy là con đã đảo tỉ số. Chiều dài phải lớn hơn chiều rộng.', 'This is shorter than the width, so the ratio got flipped. The length must be longer than the width.') }
            ],
            explain: q('Viết tỉ lệ thức rộng/dài: 2/3 = 20/x, rồi dùng tích chéo.', 'Write width/length as a proportion: 2/3 = 20/x, then use cross products.') },

          { id: 'a-lemon', type: 'numeric', kind: 'real-world',
            prompt: q('Pha nước chanh theo tỉ lệ 2 thìa đường với 3 cốc nước. Lớp con cần pha 15 cốc nước. Cần bao nhiêu thìa đường?', 'Lemonade uses 2 spoons of sugar for 3 cups of water. Your class needs 15 cups of water. How many spoons of sugar?'),
            answer: 10, tolerance: 0, unit: q('thìa', 'spoons'),
            commonErrors: [
              { value: 14, feedback: q('15 − 1 = 14 là lấy hiệu như 3 − 2. Tỉ lệ dùng phép nhân: 15 cốc là gấp 5 lần 3 cốc.', '15 − 1 = 14 copies the gap 3 − 2. Ratios use multiplying: 15 cups is 5 times 3 cups.') },
              { value: 22.5, feedback: q('15 · 3 : 2 = 22,5 là đảo tỉ số. Đường ít hơn nước, nên số thìa phải bé hơn 15.', '15 · 3 ÷ 2 = 22.5 flips the ratio. There is less sugar than water, so it must be under 15 spoons.') },
              { value: 5, feedback: q('5 là số lần gấp (15 : 3). Mỗi lần cần 2 thìa.', '5 is how many times bigger (15 ÷ 3). Each time needs 2 spoons.') }
            ],
            wrongFeedback: q('Viết x/15 = 2/3 rồi dùng tích chéo.', 'Write x/15 = 2/3 and use cross products.'),
            explain: q('x/15 = 2/3 nên 3 · x = 30, x = 10 thìa.', 'x/15 = 2/3 so 3 · x = 30, x = 10 spoons.') },

          { id: 'a-trees', type: 'mcq', kind: 'real-world',
            prompt: q('Ba lớp trồng 150 cây, số cây tỉ lệ với 4; 5; 6. Mỗi lớp trồng bao nhiêu cây?', 'Three classes plant 150 trees in proportion to 4, 5, 6. How many trees does each class plant?'),
            options: [
              { text: q('40, 50 và 60 cây', '40, 50 and 60 trees'), correct: true, feedback: q('Đúng. 4 + 5 + 6 = 15 phần, mỗi phần 10 cây. Thử lại: 40 + 50 + 60 = 150.', 'Right. 4 + 5 + 6 = 15 parts, 10 trees each. Check: 40 + 50 + 60 = 150.') },
              { text: q('4, 5 và 6 cây', '4, 5 and 6 trees'), feedback: q('4; 5; 6 là số phần, cộng lại chỉ có 15 cây chứ không phải 150.', '4, 5, 6 are the parts; they add up to 15 trees, not 150.') },
              { text: q('Mỗi lớp 50 cây', '50 trees each'), feedback: q('Đó là chia đều. “Tỉ lệ với 4; 5; 6” nghĩa là lớp sau trồng nhiều hơn lớp trước.', 'That is an equal split. “In proportion to 4, 5, 6” means each class plants more than the one before.') },
              { text: q('60, 50 và 40 cây', '60, 50 and 40 trees'), feedback: q('Các số đúng nhưng đảo thứ tự. Lớp ứng với 4 phần nhận ít nhất: 40 cây.', 'Right numbers, wrong order. The class with 4 parts gets the fewest: 40 trees.') }
            ],
            explain: q('x/4 = y/5 = z/6 = (x + y + z)/(4 + 5 + 6) = 150/15 = 10.', 'x/4 = y/5 = z/6 = (x + y + z)/(4 + 5 + 6) = 150/15 = 10.') },

          { id: 'a-photo', type: 'mcq', kind: 'real-world',
            prompt: q('Một tấm ảnh rộng 4 cm, dài 6 cm. Phóng to để chiều rộng thành 10 cm mà ảnh không méo. Chiều dài mới là bao nhiêu?', 'A photo is 4 cm wide and 6 cm long. It is enlarged so the width becomes 10 cm without stretching. What is the new length?'),
            options: [
              { text: q('15 cm', '15 cm'), correct: true, feedback: q('Đúng. 4/6 = 10/x nên 4 · x = 60, x = 15 cm.', 'Right. 4/6 = 10/x so 4 · x = 60, x = 15 cm.') },
              { text: q('12 cm', '12 cm'), feedback: q('Cộng thêm 6 cm như chiều rộng sẽ làm ảnh méo: 10/12 khác 4/6.', 'Adding 6 cm like the width stretches the photo: 10/12 is not 4/6.') },
              { text: q('24 cm', '24 cm'), feedback: q('Chiều rộng chỉ gấp 2,5 lần (10 : 4), nên chiều dài cũng chỉ gấp 2,5 lần.', 'The width grew only 2.5 times (10 ÷ 4), so the length grows only 2.5 times too.') }
            ],
            explain: q('Ảnh không méo khi tỉ số rộng : dài giữ nguyên.', 'A photo keeps its shape when the width : length ratio stays the same.') },
          { id: 'm7-prp-apply-paint-tape', type: 'mcq', kind: 'real-world',
            prompt: q('Để pha sơn xanh lá, thợ trộn 3 phần sơn xanh dương với 5 phần sơn vàng. Nếu thợ dùng 15 lít sơn vàng, cần bao nhiêu lít sơn xanh dương?', 'To mix green paint, a painter combines 3 parts blue with 5 parts yellow. If 15 litres of yellow are used, how many litres of blue are needed?'),
            figure: { svg: picPaint, alt: q('Sơ đồ thanh pha sơn: hàng trên 3 ô sơn xanh dương chưa biết số lít, hàng dưới 5 ô sơn vàng tổng 15 lít.', 'Paint mixing tape diagram: top row has 3 blue parts with unknown litres, bottom row has 5 yellow parts totalling 15 litres.') },
            options: [
              { text: q('9 lít, vì mỗi phần ứng với 3 lít sơn', '9 litres, because each part is 3 litres'), correct: true, feedback: q('5 phần sơn vàng ứng với 15 lít nên mỗi phần là 15 : 5 = 3 lít. Vậy 3 phần sơn xanh dương là 3 · 3 = 9 lít.', '5 parts of yellow make 15 litres, so 1 part is 15 ÷ 5 = 3 litres. Then 3 parts of blue give 3 × 3 = 9 litres.') },
              { text: q('13 lít, vì 15 hơn 5 là 10 nên cộng vào 3', '13 litres, adding 10 to 3 since 15 − 5 = 10'), feedback: q('Tỉ lệ dùng phép nhân, không cộng chênh lệch. 15 gấp 3 lần 5 nên sơn xanh dương cũng gấp 3 lần.', 'Proportions use multiplication, not adding differences. 15 is 3 times 5, so multiply the blue paint by 3 as well.') },
              { text: q('25 lít, vì lấy 15 nhân 5 rồi chia 3', '25 litres, taking 15 times 5 then ÷ 3'), feedback: q('Con đặt ngược tỉ số rồi! Hãy lập tỉ lệ thức x/15 = 3/5 rồi tìm x bằng tích chéo nhé.', 'You inverted the ratio! Set up x/15 = 3/5 and solve for x by cross-multiplying.') }
            ],
            explain: q('Trên sơ đồ thanh, 5 phần vàng = 15 lít → 1 phần = 3 lít → 3 phần xanh dương = 9 lít (kiểm tra: 9/15 = 3/5).', 'On the tape diagram, 5 yellow parts = 15 L → 1 part = 3 L → 3 blue parts = 9 L (check: 9/15 = 3/5).') }
        ],
        mission: q('Cùng bố mẹ pha nước chanh theo tỉ lệ 1 thìa đường với 2 cốc nước, rồi pha một bình gấp ba (3 thìa, 6 cốc). Nếm thử xem hai bình có ngọt như nhau không.', 'With a parent, make lemonade with 1 spoon of sugar to 2 cups of water, then a jug three times as big (3 spoons, 6 cups). Taste them: are they equally sweet?')
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'def', front: q('Tỉ lệ thức là gì? Cho ví dụ.', 'What is a proportion? Give an example.'),
            back: q('Đẳng thức của hai tỉ số a/b = c/d, còn viết a : b = c : d. Ví dụ 2 : 3 = 4 : 6.', 'An equation of two ratios a/b = c/d, also written a : b = c : d. For example 2 : 3 = 4 : 6.'),
            figure: { svg: picDef, alt: q('Tỉ lệ thức a/b = c/d.', 'Proportion a/b = c/d.') } },
          { id: 'cross', front: q('Trong a/b = c/d, hai tích chéo là gì và vì sao bằng nhau?', 'In a/b = c/d, what are the cross products and why are they equal?'),
            back: q('a · d và b · c. Nhân hai vế với b · d thì được a · d = b · c.', 'a · d and b · c. Multiply both sides by b · d to get a · d = b · c.') },
          { id: 'four', front: q('Từ 3 · 20 = 4 · 15 lập được mấy tỉ lệ thức?', 'How many proportions come from 3 · 20 = 4 · 15?'),
            back: q('Bốn: 3/4 = 15/20; 3/15 = 4/20; 20/4 = 15/3; 20/15 = 4/3.', 'Four: 3/4 = 15/20; 3/15 = 4/20; 20/4 = 15/3; 20/15 = 4/3.') },
          { id: 'find-x', front: q('Tìm x trong x/4 = 6/8 như thế nào?', 'How do you solve x/4 = 6/8?'),
            back: q('Nhân chéo: x · 8 = 4 · 6 = 24, nên x = 3.', 'Cross-multiply: x · 8 = 4 · 6 = 24, so x = 3.') },
          { id: 'myth-sub', front: q('Vì sao không tìm x trong x/4 = 6/8 bằng phép trừ?', 'Why can you not solve x/4 = 6/8 by subtracting?'),
            back: q('Tỉ số so sánh bằng phép chia. Trừ ra x = 2, nhưng 2/4 = 1/2 khác 6/8 = 3/4.', 'Ratios compare by division. Subtracting gives x = 2, but 2/4 = 1/2 is not 6/8 = 3/4.') },
          { id: 'equal-ratios', front: q('Từ a/b = c/d suy ra được tỉ số nào nữa?', 'What other ratio follows from a/b = c/d?'),
            back: q('(a + c)/(b + d) và (a − c)/(b − d), cùng bằng a/b (khi các tỉ số có nghĩa).', '(a + c)/(b + d) and (a − c)/(b − d), both equal to a/b (when the ratios are defined).'),
            figure: { svg: picMerge, alt: q('Đổ chung hai bình 2 : 3 và 4 : 6 được 6 : 9 = 2 : 3.', 'Pouring 2 : 3 and 4 : 6 together gives 6 : 9 = 2 : 3.') } },
          { id: 'myth-add', front: q('(2 + 4)/(3 + 6) có bằng 2/3 + 4/6 không?', 'Is (2 + 4)/(3 + 6) equal to 2/3 + 4/6?'),
            back: q('Không. (2 + 4)/(3 + 6) = 2/3, còn 2/3 + 4/6 = 4/3.', 'No. (2 + 4)/(3 + 6) = 2/3, but 2/3 + 4/6 = 4/3.') },
          { id: 'split', front: q('Chia 120 theo tỉ lệ 3 : 5 thế nào?', 'How do you share 120 in the ratio 3 : 5?'),
            back: q('3 + 5 = 8 phần, mỗi phần 15. Hai phần là 45 và 75.', '3 + 5 = 8 parts, 15 each. The shares are 45 and 75.'),
            figure: { svg: picShares, alt: q('120 chia theo 3 : 5 được 45 và 75.', '120 shared in 3 : 5 gives 45 and 75.') } },
          { id: 'link', front: q('Tỉ lệ thức giúp gì cho bài tỉ lệ thuận, tỉ lệ nghịch?', 'How do proportions help with direct and inverse proportion?'),
            back: q('Bài sau, hai đại lượng tỉ lệ cho ta tỉ lệ thức hoặc dãy tỉ số bằng nhau để tìm số chưa biết.', 'In the next lesson, quantities in proportion give a proportion or equal ratios to find the unknown.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("m7-proportion", {
 "figures": {
  "p-cross": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><text x=\"122\" y=\"74\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#2563eb\">3</text><line x1=\"100\" y1=\"88\" x2=\"144\" y2=\"88\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><text x=\"122\" y=\"118\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#059669\">5</text><text x=\"200\" y=\"96\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">=</text><text x=\"278\" y=\"74\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#059669\">6</text><line x1=\"256\" y1=\"88\" x2=\"300\" y2=\"88\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><text x=\"278\" y=\"118\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#2563eb\">10</text><path d=\"M142,66 Q200,32 258,108\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><path d=\"M142,118 Q200,152 258,76\" fill=\"none\" stroke=\"#059669\" stroke-width=\"2.5\"/><text x=\"200\" y=\"188\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">? · ? = ? · ?</text></svg>",
   "alt": {
    "vi": "Tỉ lệ thức 3/5 = 6/10 với hai đường chéo nối 3 với 10 và 5 với 6.",
    "en": "Proportion 3/5 = 6/10 with two cross lines linking 3 to 10 and 5 to 6."
   }
  },
  "p-error": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"24\" width=\"352\" height=\"172\" rx=\"12\" fill=\"#ffffff\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><text x=\"200\" y=\"68\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">x / 4  =  6 / 8</text><line x1=\"200\" y1=\"80\" x2=\"200\" y2=\"105\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><polygon points=\"200,112 196.9,105 203.2,105\" fill=\"#ea580c\"/><text x=\"228\" y=\"102\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">?</text><text x=\"200\" y=\"144\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" fill=\"#dc2626\">8 − 6 = 2  →  x = 4 − 2 = 2</text></svg>",
   "alt": {
    "vi": "Bảng bài làm của Minh giải x/4 = 6/8 bằng phép trừ kèm chấm hỏi cam.",
    "en": "Minh work solving x/4 = 6/8 by subtracting 8 - 6 = 2 with an orange question mark."
   }
  },
  "p-sum": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"42\" width=\"60\" height=\"36\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"2\"/><rect x=\"84\" y=\"42\" width=\"60\" height=\"36\" fill=\"#e2e8f0\" stroke=\"#1e293b\" stroke-width=\"2\"/><text x=\"168\" y=\"68\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">1/2</text><rect x=\"24\" y=\"126\" width=\"24\" height=\"36\" fill=\"#059669\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"48\" y=\"126\" width=\"24\" height=\"36\" fill=\"#059669\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"72\" y=\"126\" width=\"24\" height=\"36\" fill=\"#059669\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"96\" y=\"126\" width=\"24\" height=\"36\" fill=\"#e2e8f0\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"120\" y=\"126\" width=\"24\" height=\"36\" fill=\"#e2e8f0\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"144\" y=\"126\" width=\"24\" height=\"36\" fill=\"#e2e8f0\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"192\" y=\"152\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#059669\">3/6</text><rect x=\"212\" y=\"68\" width=\"176\" height=\"74\" rx=\"10\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/><text x=\"300\" y=\"112\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">(1+3)/(2+6) = ?</text></svg>",
   "alt": {
    "vi": "Hai thanh tỉ lệ 1/2 và 3/6 kèm dấu ghép (1+3)/(2+6) chấm hỏi bên phải.",
    "en": "Two ratio bars for 1/2 and 3/6 beside the combined fraction (1+3)/(2+6) = ?."
   }
  },
  "p-whatif": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><text x=\"116\" y=\"98\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#2563eb\">2</text><line x1=\"94\" y1=\"110\" x2=\"138\" y2=\"110\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><text x=\"116\" y=\"138\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">3</text><text x=\"200\" y=\"118\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">=</text><text x=\"284\" y=\"98\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">4</text><line x1=\"262\" y1=\"110\" x2=\"306\" y2=\"110\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><text x=\"284\" y=\"138\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#2563eb\">6</text><path d=\"M124,70 C160,14 350,20 312,122\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"3\" stroke-dasharray=\"6 4\"/><polygon points=\"306,134 305,120 317,124\" fill=\"#ea580c\"/><text x=\"200\" y=\"186\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Tỉ lệ thức 2/3 = 4/6 có mũi tên cong từ số 2 tới số 6, kèm dấu hỏi.",
    "en": "Proportion 2/3 = 4/6 with a curved arrow from 2 to 6 and a question mark."
   }
  }
 },
 "cards": {
  "cross": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><text x=\"122\" y=\"74\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#2563eb\">a</text><line x1=\"100\" y1=\"88\" x2=\"144\" y2=\"88\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><text x=\"122\" y=\"118\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#059669\">b</text><text x=\"200\" y=\"96\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">=</text><text x=\"278\" y=\"74\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#059669\">c</text><line x1=\"256\" y1=\"88\" x2=\"300\" y2=\"88\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><text x=\"278\" y=\"118\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#2563eb\">d</text><path d=\"M142,66 Q200,32 258,108\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><path d=\"M142,118 Q200,152 258,76\" fill=\"none\" stroke=\"#059669\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"176\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" fill=\"#2563eb\">Nhân chéo: a · d = b · c</text><text class=\"en\" x=\"200\" y=\"196\" text-anchor=\"middle\" font-size=\"15\" fill=\"#2563eb\">Cross-multiply: a · d = b · c</text></g></svg>",
   "alt": {
    "vi": "Tỉ lệ thức a/b = c/d với hai đường chéo dẫn tới a·d = b·c.",
    "en": "Proportion a/b = c/d with blue and orange cross lines leading to a * d = b * c."
   }
  }
 },
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "find-error",
  "prompt": {
   "vi": "An pha 2 thìa đường với 3 cốc nước. Bình pha thêm 2 thìa đường và 2 cốc nước nữa thành 4 thìa với 5 cốc rồi nói hai bình ngọt như nhau. Bình sai ở đâu?",
   "en": "An mixes 2 spoons of sugar with 3 cups of water. Binh adds 2 spoons and 2 cups to get 4 spoons with 5 cups, claiming equal sweetness. Where is Binh wrong?"
  },
  "points": [
   {
    "vi": "Độ ngọt phụ thuộc vào tỉ số đường/nước, không phải cộng cùng một số vào tử và mẫu.",
    "en": "Sweetness depends on the sugar-to-water ratio, not adding the same number to both terms."
   },
   {
    "vi": "Kiểm tra tích chéo: 2 · 5 = 10 khác 3 · 4 = 12 nên 2/3 khác 4/5.",
    "en": "Cross products differ: 2 · 5 = 10 is not equal to 3 · 4 = 12, so 2/3 ≠ 4/5."
   },
   {
    "vi": "Muốn ngọt như nhau với 4 thìa đường, cần 6 cốc nước (vì 2/3 = 4/6).",
    "en": "For equal sweetness with 4 spoons of sugar, 6 cups of water are needed (2/3 = 4/6)."
   }
  ],
  "model": {
   "vi": "Bình sai khi cộng cùng 2 vào cả đường và nước. Độ ngọt giữ nguyên khi tỉ số không đổi, nhưng 2/3 khác 4/5 vì tích chéo 2 · 5 = 10 khác 3 · 4 = 12. Với 4 thìa đường, phải dùng 6 cốc nước mới ngọt như bình của An.",
   "en": "Binh wrongly added 2 to both sugar and water. Equal sweetness needs equal ratios, yet 2/3 ≠ 4/5 because 2 · 5 = 10 ≠ 3 · 4 = 12. Four spoons of sugar need 6 cups of water to match An's jug."
  },
  "explain": {
   "vi": "Tỉ lệ thức giữ nguyên khi nhân hoặc chia cùng một số khác 0, không phải khi cộng thêm cùng một số.",
   "en": "A proportion stays equal when both terms are multiplied or divided by the same non-zero number, not added."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"14\" y=\"14\" width=\"372\" height=\"90\" rx=\"14\" fill=\"#fef9c3\" stroke=\"#ca8a04\" stroke-width=\"2.5\"/><text x=\"64\" y=\"67\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">An</text><line x1=\"112\" y1=\"28\" x2=\"112\" y2=\"90\" stroke=\"#ca8a04\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"248\" y=\"54\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#b45309\">2 đường : 3 nước</text><text class=\"en\" x=\"248\" y=\"82\" text-anchor=\"middle\" font-size=\"16\" fill=\"#b45309\">2 sugar : 3 water</text></g><rect x=\"14\" y=\"116\" width=\"372\" height=\"90\" rx=\"14\" fill=\"#fef9c3\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"64\" y=\"156\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Bình</text><text class=\"en\" x=\"64\" y=\"180\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1e293b\">Binh</text></g><line x1=\"112\" y1=\"130\" x2=\"112\" y2=\"192\" stroke=\"#ea580c\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"248\" y=\"156\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">4 đường : 5 nước</text><text class=\"en\" x=\"248\" y=\"184\" text-anchor=\"middle\" font-size=\"16\" fill=\"#ea580c\">4 sugar : 5 water</text></g></svg>",
   "alt": {
    "vi": "Hai bình nước chanh: bình An tỉ lệ 2 đường : 3 nước, bình Bình 4 đường : 5 nước.",
    "en": "Two lemonade pitchers: An with 2 sugar : 3 water, Binh with 4 sugar : 5 water."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
