/* [Qoder] m7-rational - lesson: rational numbers (Toan 7 KNTT, Bai 1-2).
 * Original content and figures; the textbook is used only for scope, order and terminology.
 * Colour code: BLUE = point A / first fraction, ORANGE = point B / second fraction, GREEN = result.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', BLUE = '#2563eb', ORANGE = '#ea580c', GREEN = '#15803d', MUTED = '#64748b', RED = '#dc2626', PURPLE = '#7c3aed';

  function ln(x1, y1, x2, y2, color, w, dash) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + (w || 3) + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
  }
  function dot(x, y, r, color) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 5) + '" fill="' + (color || INK) + '"/>'; }
  function L(x, y, s, color, size, anchor) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 18) + '" font-weight="800" fill="' + (color || INK) + '" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + s + '</text>';
  }
  function box(x, y, w, h, fill, stroke) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>';
  }

  /* Figure (hook): a thermometer at -2, warming by 5 */
  var figTherm = (function () {
    var s = '<svg viewBox="0 0 660 320" xmlns="http://www.w3.org/2000/svg"><rect width="660" height="320" fill="#f8fafc"/>';
    function y(d) { return 165 - 10 * d; }
    s += T(250, 24, 'Đỉnh Mẫu Sơn (Lạng Sơn)', 'Mau Son peak (Lang Son)', { size: 16, weight: 800, fill: INK });
    s += '<rect x="240" y="55" width="20" height="210" rx="10" fill="#e2e8f0" stroke="' + INK + '" stroke-width="2.5"/>';
    s += '<rect x="244" y="' + y(-2) + '" width="12" height="' + (265 - y(-2)) + '" fill="' + RED + '"/>';
    s += '<circle cx="250" cy="275" r="20" fill="' + RED + '" stroke="' + INK + '" stroke-width="2.5"/>';
    [-10, -5, 0, 5, 10].forEach(function (d) {
      s += ln(262, y(d), 274, y(d), INK, 2.5) + L(288, y(d) + 6, (d > 0 ? '+' : '') + String(d).replace('-', '−') + '°C', INK, 16, 'start');
    });
    s += ln(340, y(-2), 340, y(3) + 8, GREEN, 4) + '<path d="M340,' + (y(3)) + ' l-7,12 l14,0 z" fill="' + GREEN + '"/>';
    s += L(362, (y(-2) + y(3)) / 2 + 6, '+5°C', GREEN, 17, 'start');
    s += L(340, y(3) - 12, '?', PURPLE, 22);
    s += box(420, 70, 220, 130, '#ffffff', PURPLE);
    s += T(530, 100, 'Đêm qua: −2°C', 'Last night: -2°C', { size: 15, weight: 800, fill: INK });
    s += T(530, 136, 'Trưa nay ấm thêm 5°C', 'Noon: 5°C warmer', { size: 15, weight: 700, fill: INK });
    s += T(530, 172, 'Nhiệt độ mới = ?', 'New temperature = ?', { size: 15, weight: 800, fill: PURPLE });
    return s + '</svg>';
  })();

  /* Figure (why): placing fractions and the opposite pair on the line */
  var figLine = (function () {
    /* 400-wide so every label stays >= 18 on a phone (AGENTS.md mistake 4) */
    var s = '<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="220" rx="16" fill="#f8fafc"/>';
    function x(v) { return 200 + v * 58; }
    s += ln(12, 130, 388, 130, INK, 3.5) + '<path d="M390,130 l-11,-6 l0,12 z" fill="' + INK + '"/>';
    for (var v = -3; v <= 3; v += 0.5) {
      var big = v === Math.round(v);
      s += ln(x(v), 130 - (big ? 11 : 6), x(v), 130 + (big ? 11 : 6), big ? INK : MUTED, big ? 3 : 2.5);
      if (big) s += L(x(v), 160, String(v).replace('-', '−'), INK, 18);
    }
    s += '<path d="M' + x(-1.5) + ',130 A87,60 0 0 1 ' + x(1.5) + ',130" fill="none" stroke="' + PURPLE + '" stroke-width="2.5" stroke-dasharray="6 5"/>';
    s += T(200, 30, 'hai số đối cách đều 0', 'opposites: same distance to 0', { size: 18, weight: 800, fill: PURPLE });
    s += dot(x(-1.5), 130, 6, BLUE) + L(x(-1.5), 192, '−3/2', '#1d4ed8', 18);
    s += dot(x(1.5), 130, 6, BLUE) + L(x(1.5), 192, '3/2', '#1d4ed8', 18);
    s += dot(x(0.5), 130, 6, ORANGE) + L(x(0.5), 114, '1/2 = 0,5', '#c2410c', 18);
    return s + '</svg>';
  })();

  /* Figure (check c-compare): zoom on -1..0 in twelfths */
  var figCompare = (function () {
    var s = '<svg viewBox="0 0 640 220" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="220" fill="#f8fafc"/>';
    function x(v) { return 80 + (v + 1) * 480; }
    s += ln(60, 110, 580, 110, INK, 3.5) + '<path d="M580,110 l-11,-6 l0,12 z" fill="' + INK + '"/>';
    for (var k = 0; k <= 12; k++) {
      var xx = 80 + k * 40, big = k % 12 === 0;
      s += ln(xx, 110 - (big ? 11 : 6), xx, 110 + (big ? 11 : 6), big ? INK : MUTED, big ? 3 : 2.5);
    }
    s += L(80, 146, '−1', INK, 22) + L(560, 146, '0', INK, 22);
    s += T(320, 190, 'Mỗi ô nhỏ là 1/12', 'Each small cell is 1/12', { size: 18, weight: 700, fill: MUTED });
    return s + '</svg>';
  })();

  /* Figure (why): cutting halves and thirds into sixths to add */
  var figAdd = (function () {
    /* 400-wide so every label stays >= 18 on a phone (AGENTS.md mistake 4) */
    var s = '<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="220" rx="16" fill="#f8fafc"/>';
    var x0 = 76, w = 300;
    function bar(y, frac, color) {
      s += '<rect x="' + x0 + '" y="' + y + '" width="' + w + '" height="28" rx="6" fill="#ffffff" stroke="' + INK + '" stroke-width="2.5"/>';
      s += '<rect x="' + x0 + '" y="' + y + '" width="' + (w * frac) + '" height="28" rx="6" fill="' + color + '" fill-opacity="0.55"/>';
    }
    bar(22, 1 / 2, BLUE); bar(68, 1 / 3, ORANGE); bar(114, 5 / 6, GREEN);
    for (var k = 1; k < 6; k++) s += ln(x0 + k * 50, 14, x0 + k * 50, 152, MUTED, 2.5, '5 5');
    s += L(38, 43, '1/2', '#1d4ed8', 18) + L(38, 89, '1/3', '#c2410c', 18) + L(38, 135, '5/6', '#14532d', 18);
    s += L(x0 + 75, 176, '3/6', '#14532d', 18) + L(x0 + 200, 176, '2/6', '#14532d', 18);
    s += L(200, 206, '1/2 + 1/3 = 3/6 + 2/6 = 5/6', INK, 18);
    return s + '</svg>';
  })();

  /* Figure (check c-mult): a 2x3 grid, half of a third */
  var figGrid = (function () {
    var s = '<svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="260" fill="#f8fafc"/>';
    var x = 140, y = 50, cw = 60, ch = 90;
    s += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + (2 * ch) + '" fill="' + ORANGE + '" fill-opacity="0.35"/>';
    s += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" fill="' + GREEN + '" fill-opacity="0.75"/>';
    for (var i = 0; i <= 3; i++) s += ln(x + i * cw, y, x + i * cw, y + 2 * ch, INK, 2.5);
    for (var j = 0; j <= 2; j++) s += ln(x, y + j * ch, x + 3 * cw, y + j * ch, INK, 2.5);
    s += T(x + cw / 2, 24, '1/3 của hình', '1/3 of the shape', { size: 18, weight: 800, fill: '#c2410c' });
    s += T(x - 12, y + 44, 'phần lấy', 'taken', { size: 18, weight: 800, fill: GREEN, anchor: 'end' });   // beside the green cell: the cell is too narrow for the words
    s += box(380, 60, 240, 150, '#ffffff', PURPLE);
    s += T(500, 104, '1/2 của 1/3', '1/2 of 1/3', { size: 22, weight: 800, fill: PURPLE });
    s += T(500, 162, 'là mấy phần?', 'is what fraction?', { size: 22, weight: 800, fill: PURPLE });
    return s + '</svg>';
  })();

  /* ---------- Picture-first kit (SPEC §21): one idea per 400 × 220 card; numbers, number lines, bars and grids ---------- */
  function r1(v) { return Math.round(v * 10) / 10; }
  function pic(inner, h) { h = h || 220; return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>'; }
  function num(v) { return v < 0 ? '−' + (-v) : String(v); }
  /** Number line from v0 to v1 drawn from x0 to x1 at height y, ticks every 1/sub; o.labels: false | array of values to label (default: all integers) */
  function nl(x0, x1, y, v0, v1, sub, o) {
    o = o || {};
    var X = function (v) { return r1(x0 + (v - v0) * (x1 - x0) / (v1 - v0)); }, s = '';
    s += ln(x0 - 14, y, x1 + 18, y, INK, 3.5) + '<path d="M' + (x1 + 26) + ',' + y + ' l-11,-6 l0,12 z" fill="' + INK + '"/>';
    for (var k = Math.round(v0 * sub); k <= Math.round(v1 * sub); k++) {
      var v = k / sub, big = k % sub === 0;
      s += ln(X(v), y - (big ? 10 : 6), X(v), y + (big ? 10 : 6), big ? INK : MUTED, big ? 3 : 2);
      if (big && o.labels !== false && (!o.labels || o.labels.indexOf(v) >= 0)) s += L(X(v), y + 34, num(v), INK, o.ls || 17);
    }
    return { s: s, X: X };
  }
  /** bar of n equal cells; cells listed in `fill` as [from, to, colour] are shaded */
  function bar(x, y, w, h, n, fill, dashAt) {
    var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" fill="#ffffff" stroke="' + INK + '" stroke-width="2.5"/>';
    (fill || []).forEach(function (fl) { s += '<rect x="' + r1(x + w * fl[0] / n) + '" y="' + y + '" width="' + r1(w * (fl[1] - fl[0]) / n) + '" height="' + h + '" fill="' + fl[2] + '" fill-opacity="0.55"/>'; });
    for (var i = 1; i < n; i++) s += ln(r1(x + w * i / n), y, r1(x + w * i / n), y + h, INK, 2.5);
    if (dashAt) for (var j = 1; j < dashAt; j++) s += ln(r1(x + w * j / dashAt), y - 8, r1(x + w * j / dashAt), y + h + 8, MUTED, 2, '5 4');
    return s + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" fill="none" stroke="' + INK + '" stroke-width="2.5"/>';
  }
  function arrowR(x1, y1, x2, y2, color) {
    var a = Math.atan2(y2 - y1, x2 - x1), h = function (d) { return r1(x2 - 14 * Math.cos(a + d)) + ',' + r1(y2 - 14 * Math.sin(a + d)); };
    return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + ' M' + h(0.5) + ' L' + x2 + ',' + y2 + ' L' + h(-0.5) + '" fill="none" stroke="' + (color || MUTED) + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function toks(list, y, size) { return list.map(function (t) { return L(t[1], y, t[0], t[2] || INK, size); }).join(''); }
  function check(x, y, color) { return '<path d="M' + x + ',' + y + ' l10,12 l20,-24" fill="none" stroke="' + (color || GREEN) + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function cross(x, y, color) { return '<path d="M' + x + ',' + y + ' l22,22 M' + (x + 22) + ',' + y + ' l-22,22" stroke="' + (color || RED) + '" stroke-width="5" stroke-linecap="round"/>'; }
  /* 2 rows × 3 columns grid: one column is 1/3, its top cell is half of it */
  function grid6(x, y, cw, ch) {
    var s = '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + (2 * ch) + '" fill="' + ORANGE + '" fill-opacity="0.35"/>' +
      '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" fill="' + GREEN + '" fill-opacity="0.75"/>';
    for (var i = 0; i <= 3; i++) s += ln(x + i * cw, y, x + i * cw, y + 2 * ch, INK, 2.5);
    for (var j = 0; j <= 2; j++) s += ln(x, y + j * ch, x + 3 * cw, y + j * ch, INK, 2.5);
    return s;
  }

  /* chain 1: from counting to rational numbers */
  var picNat = (function () {
    var s = ln(40, 120, 168, 120, '#cbd5e1', 3, '7 6') + ln(180, 120, 366, 120, INK, 3.5) + '<path d="M376,120 l-11,-6 l0,12 z" fill="' + INK + '"/>';
    [0, 1, 2, 3].forEach(function (k) { var x = 180 + 50 * k; s += ln(x, 110, x, 130, INK, 3) + dot(x, 120, 7, PURPLE) + L(x, 156, String(k), INK, 18); });
    s += T(270, 70, 'đếm đồ vật', 'counting things', { size: 18, weight: 800, fill: PURPLE });
    s += L(104, 106, '?', RED, 30) + L(104, 160, '−2°C ?', RED, 18) + T(104, 192, 'nợ 5 nghìn ?', 'owe 5 thousand ?', { size: 18, weight: 800, fill: RED });
    return pic(s);
  })();
  var picInt = (function () {
    var n = nl(50, 330, 120, -3, 3, 1), s = n.s;
    [-3, -2, -1, 0, 1, 2, 3].forEach(function (k) { s += dot(n.X(k), 120, 7, BLUE); });
    s += L(n.X(-2), 86, '−2°C', GREEN, 18) + check(n.X(-2) - 15, 30, GREEN);
    s += L(n.X(0.5), 86, '1/2 ?', RED, 20) + L(n.X(0.5), 118, '?', RED, 22);
    s += T(200, 180, 'số nguyên', 'integers', { size: 18, weight: 800, fill: BLUE });
    return pic(s);
  })();
  var picFrac = pic(bar(120, 30, 230, 40, 2, [[0, 1, BLUE]]) + L(72, 58, '1/2', '#1d4ed8', 22) +
    bar(120, 92, 230, 40, 4, [[0, 3, ORANGE]]) + L(72, 120, '3/4', '#c2410c', 22) +
    T(200, 182, 'a/b: a, b nguyên, b ≠ 0', 'a/b: a, b integers, b ≠ 0', { size: 19, weight: 800, fill: PURPLE }));
  var picSets = pic('<ellipse cx="200" cy="105" rx="188" ry="95" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="3"/>' +
    '<ellipse cx="160" cy="118" rx="125" ry="70" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' +
    '<ellipse cx="125" cy="130" rx="66" ry="44" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3"/>' +
    L(352, 66, 'ℚ', PURPLE, 26) + L(258, 92, 'ℤ', BLUE, 24) + L(125, 113, 'ℕ', GREEN, 22) +
    L(105, 152, '5', INK, 20) + L(145, 152, '0', INK, 20) + L(228, 144, '−2', INK, 20) + L(330, 118, '1/2', INK, 20) + L(318, 160, '−3/4', INK, 20) +
    L(130, 230, '5 = 5/1', INK, 19) + L(270, 230, '−2 = −2/1', INK, 19), 245);

  /* chain 2: comparing */
  var picRight = (function () {
    var n = nl(50, 330, 140, -3, 3, 1), s = n.s;
    s += arrowR(60, 96, 340, 96, PURPLE) + T(200, 56, 'đi sang phải: lớn dần', 'going right: bigger', { size: 18, weight: 800, fill: PURPLE });
    s += dot(n.X(-2), 140, 8, BLUE) + dot(n.X(3), 140, 8, GREEN) + L(200, 210, '−2 < 3', INK, 22);
    return pic(s);
  })();
  var picTwelfths = pic(bar(150, 30, 216, 38, 12, [[0, 8, BLUE]]) + L(80, 57, '2/3 = 8/12', '#1d4ed8', 18) +
    bar(150, 92, 216, 38, 12, [[0, 9, ORANGE]]) + L(80, 119, '3/4 = 9/12', '#c2410c', 18) +
    L(200, 190, '8/12 < 9/12  ⇒  2/3 < 3/4', INK, 21));
  var picNegSixths = (function () {
    var n = nl(60, 340, 120, -1, 0, 6), s = n.s;
    s += dot(n.X(-5 / 6), 120, 8, ORANGE) + L(n.X(-5 / 6), 96, '−5/6', '#c2410c', 19);
    s += dot(n.X(-4 / 6), 120, 8, BLUE) + L(n.X(-4 / 6) + 28, 66, '−2/3 = −4/6', '#1d4ed8', 19) + ln(n.X(-4 / 6), 74, n.X(-4 / 6), 108, BLUE, 2);
    s += L(200, 205, '−5/6 < −2/3', INK, 22);
    return pic(s);
  })();
  var picZero = (function () {
    var n = nl(50, 330, 120, -3, 3, 1), s = '<rect x="36" y="88" width="' + (n.X(0) - 36) + '" height="64" fill="#fee2e2"/><rect x="' + n.X(0) + '" y="88" width="' + (354 - n.X(0)) + '" height="64" fill="#dcfce7"/>' + n.s;
    s += dot(n.X(0), 120, 9, PURPLE) + T(110, 44, 'số âm', 'negatives', { size: 19, weight: 800, fill: RED }) + T(275, 44, 'số dương', 'positives', { size: 19, weight: 800, fill: GREEN });
    s += T(200, 196, 'số âm < 0 < số dương', 'negative < 0 < positive', { size: 19, weight: 800, fill: INK });
    return pic(s);
  })();

  /* chain 3: adding fractions needs one piece size */
  var picSizes = pic(bar(120, 34, 240, 44, 2, [[0, 1, BLUE]]) + L(70, 64, '1/2', '#1d4ed8', 22) +
    bar(120, 104, 240, 44, 3, [[0, 1, ORANGE]]) + L(70, 134, '1/3', '#c2410c', 22) +
    T(200, 190, 'hai cỡ miếng khác nhau', 'two different piece sizes', { size: 19, weight: 800, fill: RED }));
  var picSixths = pic(bar(140, 34, 222, 44, 2, [[0, 1, BLUE]], 6) + L(72, 64, '1/2 = 3/6', '#1d4ed8', 19) +
    bar(140, 104, 222, 44, 3, [[0, 1, ORANGE]], 6) + L(72, 134, '1/3 = 2/6', '#c2410c', 19) +
    T(200, 192, 'cùng cỡ miếng 1/6', 'same piece size: 1/6', { size: 19, weight: 800, fill: GREEN }));
  var picSum = pic(bar(120, 30, 240, 44, 6, [[0, 3, BLUE], [3, 5, ORANGE]]) + L(70, 60, '5/6', '#14532d', 22) +
    toks([['3/6', 130, '#1d4ed8'], ['+', 175], ['2/6', 220, '#c2410c'], ['=', 262], ['5/6', 304, GREEN]], 126, 24) +
    L(200, 190, 'a/b + c/d = (a×d + c×b)/(b×d)', INK, 18));

  /* chain 4: multiplying and dividing */
  var picHalfThird = pic(grid6(40, 30, 60, 80) + L(70, 78, '1', '#052e16', 22) +
    L(300, 66, '1/2 × 1/3', INK, 22) + L(300, 112, '= 1/6', GREEN, 26) + T(300, 160, '1 ô trong 6 ô', '1 cell out of 6', { size: 18, weight: 800, fill: INK }));
  var picSigns = (function () {
    var x0 = 80, y0 = 22, cw = 56, ch = 40, s = '';
    s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + (3 * cw) + '" height="' + (3 * ch) + '" rx="8" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>';
    s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + (3 * cw) + '" height="' + ch + '" fill="#f1f5f9"/><rect x="' + x0 + '" y="' + y0 + '" width="' + cw + '" height="' + (3 * ch) + '" fill="#f1f5f9"/>';
    for (var i = 1; i < 3; i++) s += ln(x0 + i * cw, y0, x0 + i * cw, y0 + 3 * ch, INK, 2) + ln(x0, y0 + i * ch, x0 + 3 * cw, y0 + i * ch, INK, 2);
    s += L(x0 + cw / 2, y0 + 28, '×', INK, 22) + L(x0 + 1.5 * cw, y0 + 28, '+', INK, 24) + L(x0 + 2.5 * cw, y0 + 28, '−', INK, 24) + L(x0 + cw / 2, y0 + ch + 28, '+', INK, 24) + L(x0 + cw / 2, y0 + 2 * ch + 28, '−', INK, 24);
    s += L(x0 + 1.5 * cw, y0 + ch + 28, '+', GREEN, 26) + L(x0 + 2.5 * cw, y0 + ch + 28, '−', RED, 26) + L(x0 + 1.5 * cw, y0 + 2 * ch + 28, '−', RED, 26) + L(x0 + 2.5 * cw, y0 + 2 * ch + 28, '+', GREEN, 26);
    s += L(320, 90, '× 0 = 0', PURPLE, 24);
    s += L(200, 194, '(−2/3) × (−3/4) = 1/2', INK, 21);
    return pic(s);
  })();
  var picRecip = pic(L(200, 48, '2/3 × ? = 3/4', INK, 24) +
    '<rect x="105" y="74" width="190" height="46" rx="12" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>' + L(200, 106, '2/3 × 3/2 = 1', '#14532d', 22) +
    L(200, 166, '3/4 : 2/3 = 3/4 × 3/2 = 9/8', PURPLE, 20) + T(200, 206, 'số chia ≠ 0', 'divisor ≠ 0', { size: 17, weight: 800, fill: MUTED }), 240);

  /* chain 5: calculating efficiently */
  var picRegroup = pic(toks([['−2/3', 70, RED], ['+', 130], ['1/2', 185], ['+', 240], ['2/3', 300, RED]], 70, 26) +
    '<path d="M70,84 Q185,160 300,84" fill="none" stroke="' + RED + '" stroke-width="3" stroke-dasharray="7 5"/>' + L(185, 144, '0', RED, 22) +
    L(200, 200, '= 0 + 1/2 = 1/2', GREEN, 24));
  var picBrackets = pic(L(200, 58, '1/2 − (1/2 − 2/3)', INK, 26) + arrowR(200, 74, 200, 104, MUTED) +
    T(320, 92, 'đổi dấu', 'signs flip', { size: 17, weight: 800, fill: RED }) +
    toks([['1/2', 110], ['−', 156, RED], ['1/2', 200], ['+', 246, RED], ['2/3', 292]], 140, 26) + L(200, 200, '= 2/3', GREEN, 26));
  var picDistrib = pic(toks([['(−3/4)', 62, '#1d4ed8'], ['× 1/3', 136], ['+', 190], ['(−3/4)', 244, '#1d4ed8'], ['× 2/3', 320]], 52, 21) +
    arrowR(200, 66, 200, 92, MUTED) +
    toks([['(−3/4)', 112, '#1d4ed8'], ['×', 166], ['(1/3 + 2/3)', 258]], 124, 22) + L(200, 192, '= (−3/4) × 1 = −3/4', GREEN, 22));

  /* key-point extras */
  var picOpp = (function () {
    var n = nl(60, 340, 138, -2, 2, 2, { labels: [0] }), s = n.s;
    s += '<path d="M' + n.X(-1.5) + ',130 A105,62 0 0 1 ' + n.X(1.5) + ',130" fill="none" stroke="' + PURPLE + '" stroke-width="3" stroke-dasharray="7 5"/>';
    s += T(200, 36, 'cách đều 0', 'same distance to 0', { size: 18, weight: 800, fill: PURPLE });
    s += dot(n.X(-1.5), 138, 8, BLUE) + dot(n.X(1.5), 138, 8, BLUE) + L(n.X(-1.5), 174, '−3/2', '#1d4ed8', 20) + L(n.X(1.5), 174, '3/2', '#1d4ed8', 20);
    s += L(200, 214, '3 − 5 = 3 + (−5)', INK, 22);
    return pic(s, 235);
  })();
  var picDebt = (function () {
    var n = nl(40, 330, 130, -6, 1, 1), s = n.s;
    s += dot(n.X(-5), 130, 8, RED) + dot(n.X(-2), 130, 8, ORANGE);
    s += T(n.X(-5), 70, 'nợ 5 nghìn', 'owe 5 thousand', { size: 18, weight: 800, fill: RED }) + T(n.X(-2), 70, 'nợ 2 nghìn', 'owe 2 thousand', { size: 18, weight: 800, fill: '#c2410c' });
    s += L(200, 206, '−5 < −2', INK, 26);
    return pic(s);
  })();
  var picAddTrap = pic(L(170, 70, '1/2 + 1/3 = 5/6', GREEN, 26) + check(300, 52, GREEN) +
    L(170, 160, '1/2 + 1/3 = 2/5', RED, 26) + ln(70, 152, 270, 152, RED, 4) + cross(300, 140, RED));
  var picMulDiv = pic(L(200, 60, '1/2 × 1/3 = (1×1)/(2×3) = 1/6', INK, 19) + L(200, 128, '3/4 : 2/3 = 3/4 × 3/2', PURPLE, 23) +
    T(200, 182, 'số chia ≠ 0', 'divisor ≠ 0', { size: 17, weight: 800, fill: MUTED }));
  var picGrow = (function () {
    var n = nl(50, 330, 130, 0, 2, 8), s = n.s;
    s += dot(n.X(0.75), 130, 8, BLUE) + dot(n.X(1.125), 130, 8, GREEN) + L(n.X(0.75) - 6, 104, '3/4', '#1d4ed8', 19) + L(n.X(1.125) + 8, 104, '9/8', '#14532d', 19);
    s += '<path d="M' + n.X(0.75) + ',80 Q' + r1((n.X(0.75) + n.X(1.125)) / 2) + ',40 ' + r1(n.X(1.125) - 4) + ',78" fill="none" stroke="' + PURPLE + '" stroke-width="3.5"/>' + arrowR(r1(n.X(1.125) - 10), 70, r1(n.X(1.125) - 4), 80, PURPLE);
    s += L(250, 44, ': 2/3', PURPLE, 21) + L(200, 206, '9/8 > 3/4', GREEN, 24);
    return pic(s);
  })();

  /* ---------- Open-source ideas, batch 1 (07/12/2026): adding is joining arrows on the number line.
   * Idea only from IM K-12 Math grade 7 unit 5 (CC BY 4.0); words and pictures written here. Every x comes from nl().X(). */
  /** curved hop on the number line from x1 to x2 (arrowhead at x2) */
  function hop(x1, x2, y, lift, color) {
    var cx = r1((x1 + x2) / 2), cy = y - lift, a = Math.atan2(y - cy, x2 - cx);
    var h = function (d) { return r1(x2 - 14 * Math.cos(a + d)) + ',' + r1(y - 14 * Math.sin(a + d)); };
    return '<path d="M' + x1 + ',' + y + ' Q' + cx + ',' + cy + ' ' + x2 + ',' + y + ' M' + h(0.5) + ' L' + x2 + ',' + y + ' L' + h(-0.5) + '" fill="none" stroke="' + color + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  /* m7-rat-arrow-add: -2 + 5 = 3, axis -4..5, 36 px per unit, 0 at x = 184 */
  var ARROW_ADD = { a: -2, b: 5 };
  var picArrowAdd = (function () {
    var n = nl(40, 364, 148, -4, 5, 1, { ls: 18 }), X = n.X, a = ARROW_ADD.a, c = a + ARROW_ADD.b, s = n.s;
    s += L(200, 28, num(a) + ' + ' + ARROW_ADD.b + ' = ' + num(c), INK, 22);
    s += ln(X(0), 116, X(0), 148, MUTED, 2, '5 4') + arrowR(X(0), 116, X(a), 116, BLUE) + ln(X(a), 116, X(a), 148, BLUE, 2, '5 4');
    s += T(30, 102, '−2 (sang trái)', '-2 (left)', { size: 18, weight: 800, fill: '#1d4ed8', anchor: 'start' });
    s += dot(X(a), 80, 5, ORANGE) + arrowR(X(a), 80, X(c), 80, ORANGE);
    s += T(202, 52, '+5 (sang phải)', '+5 (right)', { size: 18, weight: 800, fill: '#c2410c' });
    s += ln(X(c), 80, X(c), 148, GREEN, 2, '5 4') + '<circle class="result" data-v="' + c + '" cx="' + X(c) + '" cy="148" r="8" fill="' + GREEN + '"/>';
    s += T(X(c), 212, 'Kết quả: 3', 'Result: 3', { size: 18, weight: 800, fill: GREEN });
    return pic(s, 240);
  })();
  /* m7-rat-whatif-neg: -2 + (-5), axis -8..2, 30 px per unit, 0 at x = 308; -7 is left unlabelled (the child predicts it) */
  var WHATIF_NEG = { a: -2, b: -5 };
  var picWhatifNeg = (function () {
    var n = nl(68, 368, 148, -8, 2, 1, { labels: [-8, -6, -5, -4, -3, -2, -1, 0, 1, 2], ls: 18 }), X = n.X, a = WHATIF_NEG.a, c = a + WHATIF_NEG.b, s = n.s;
    s += L(200, 26, '−2 + (−5) = ?', INK, 22);
    s += ln(X(0), 114, X(0), 148, MUTED, 2, '5 4') + arrowR(X(0), 114, X(a), 114, BLUE) + ln(X(a), 114, X(a), 148, BLUE, 2, '5 4');
    s += T(392, 104, '−2 (sang trái)', '-2 (left)', { size: 18, weight: 800, fill: '#1d4ed8', anchor: 'end' });
    s += dot(X(a), 80, 5, ORANGE) + arrowR(X(a), 80, X(c), 80, ORANGE);
    s += T(173, 54, '−5 (sang trái tiếp)', '-5 (more left)', { size: 18, weight: 800, fill: '#c2410c' });
    s += ln(X(c), 80, X(c), 148, PURPLE, 2, '5 4') + '<circle class="result" data-v="' + c + '" cx="' + X(c) + '" cy="148" r="8" fill="' + PURPLE + '"/>' + L(X(c), 182, '?', PURPLE, 24);
    s += T(200, 212, 'Cách 0 mấy đơn vị?', 'How far from 0?', { size: 18, weight: 800, fill: PURPLE });
    return pic(s, 240);
  })();
  /* m7-rat-err-negfrac: -3/4 + 1/2 on -1..0 in quarters, 72 px per quarter; -3/4 at x = 128, lands on -1/4 at x = 272 */
  var ERR_NEGFRAC = { a: -3 / 4, b: 1 / 2 };
  var picErrNegFrac = (function () {
    var n = nl(56, 344, 148, -1, 0, 4, { labels: [-1, 0], ls: 18 }), X = n.X, a = ERR_NEGFRAC.a, c = a + ERR_NEGFRAC.b, s = n.s;
    s += L(X(-3 / 4), 182, '−3/4', INK, 18) + L(X(-2 / 4), 182, '−2/4', INK, 18) + L(X(-1 / 4), 182, '−1/4', INK, 18);
    s += T(20, 34, 'Mỗi ô là 1/4', 'Each step is 1/4', { size: 18, weight: 800, fill: MUTED, anchor: 'start' });
    s += '<rect x="214" y="10" width="178" height="44" rx="10" fill="#fef2f2" stroke="' + RED + '" stroke-width="2.5"/>' + L(303, 39, '−3/4 + 1/2 ≠ −2/6', RED, 18);
    s += hop(X(a), X(a + 1 / 4), 140, 44, ORANGE) + hop(X(a + 1 / 4), X(c), 140, 44, ORANGE);
    s += L(200, 94, '+1/2 = +2/4', '#c2410c', 18);
    s += dot(X(a), 148, 8, BLUE) + '<circle class="result" data-v="' + c + '" cx="' + X(c) + '" cy="148" r="8" fill="' + GREEN + '"/>';
    s += T(X(c), 214, 'Dừng tại −1/4', 'Lands at -1/4', { size: 18, weight: 800, fill: GREEN });
    return pic(s, 240);
  })();

  /* Summary map: Q in the middle, four branches and one trap, each a small diagram + a short label */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 760 540" xmlns="http://www.w3.org/2000/svg"><rect width="760" height="540" fill="#f8fafc"/>';
    function cell(x, y, stroke, inner, vi, en, ink) {
      return '<rect x="' + x + '" y="' + y + '" width="250" height="250" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>' + inner +
        T(x + 125, y + 212, vi, en, { size: 17, weight: 800, fill: ink || INK });
    }
    s += '<g stroke="#94a3b8" stroke-width="3" fill="none"><path d="M275,110 L260,110"/><path d="M485,110 L500,110"/><path d="M300,200 L260,300"/><path d="M460,200 L500,300"/><path d="M380,200 L380,300"/></g>';
    var a = nl(40, 210, 110, -2, 2, 2, { labels: [-2, -1, 0, 1, 2], ls: 17 });
    s += cell(10, 10, BLUE, a.s + '<path d="M' + a.X(-1.5) + ',102 A64,52 0 0 1 ' + a.X(1.5) + ',102" fill="none" stroke="' + PURPLE + '" stroke-width="3" stroke-dasharray="6 5"/>' +
      dot(a.X(-1.5), 110, 7, BLUE) + dot(a.X(1.5), 110, 7, BLUE) + L(a.X(-1.5) - 20, 84, '−3/2', '#1d4ed8', 17) + L(a.X(1.5) + 18, 84, '3/2', '#1d4ed8', 17),
      'Mỗi số một điểm', 'One point each', '#1d4ed8');
    var b = nl(530, 700, 110, -6, 0, 1, { labels: [-6, -5, -4, -3, -2, -1, 0], ls: 17 });
    s += cell(500, 10, BLUE, b.s + dot(b.X(-5), 110, 7, RED) + dot(b.X(-2), 110, 7, ORANGE) + L(625, 64, '−5 < −2', INK, 22),
      'Bên phải lớn hơn', 'Right is greater', '#1d4ed8');
    s += cell(10, 280, ORANGE, bar(40, 320, 190, 40, 6, [[0, 3, BLUE], [3, 5, ORANGE]]) + L(135, 420, '3/6 + 2/6 = 5/6', INK, 20),
      'Quy đồng rồi mới cộng', 'Common denominator first', '#c2410c');
    s += cell(500, 280, ORANGE, grid6(530, 310, 34, 34) + L(690, 344, '= 1/6', GREEN, 22) + L(625, 420, ': 2/3 = × 3/2', PURPLE, 21),
      'Chia: nhân nghịch đảo', 'Divide: times the reciprocal', '#c2410c');
    s += '<rect x="275" y="40" width="210" height="160" rx="20" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="4"/>' +
      T(380, 84, 'SỐ HỮU TỈ', 'RATIONAL NUMBERS', { size: 22, weight: 800, fill: '#4c1d95' }) + L(380, 146, 'a/b, b ≠ 0', INK, 22) + L(380, 182, '5 = 5/1', PURPLE, 20);
    s += '<rect x="275" y="300" width="210" height="190" rx="18" fill="#fef2f2" stroke="' + RED + '" stroke-width="3"/>' +
      L(380, 372, '1/2 + 1/3 ≠ 2/5', RED, 21) + cross(369, 316, RED) + T(380, 430, 'Không cộng hai mẫu', 'Never add the bottoms', { size: 17, weight: 800, fill: RED });
    return s + '</svg>';
  })();

  /* Figure (apply): a river level gauge */
  var figGauge = (function () {
    var s = '<svg viewBox="0 0 660 300" xmlns="http://www.w3.org/2000/svg"><rect width="660" height="300" fill="#f8fafc"/>';
    function y(m) { return 150 - 100 * m; }
    s += T(330, 18, 'Trạm đo mực nước sông', 'River level gauge', { size: 16, weight: 800, fill: INK });
    s += '<rect x="120" y="40" width="200" height="220" fill="#eff6ff" stroke="' + INK + '" stroke-width="2.5"/>';
    s += '<rect x="122" y="' + y(-0.5) + '" width="196" height="' + (258 - y(-0.5)) + '" fill="' + BLUE + '" fill-opacity="0.45"/>';
    for (var m = -1; m <= 1; m += 0.25) {
      var big = m === 0 || m === Math.round(m);
      s += ln(104, y(m), 120, y(m), big ? INK : MUTED, big ? 3 : 2.5);
    }
    s += L(96, y(-0.5) + 6, '−1/2 m', '#1d4ed8', 15, 'end');
    s += ln(120, y(0), 320, y(0), PURPLE, 3, '7 5');
    s += T(98, y(0) + 5, 'vạch chuẩn 0', 'mark 0', { size: 15, weight: 800, fill: PURPLE, anchor: 'end' });
    s += box(460, 70, 180, 110, '#ffffff', PURPLE);
    s += T(550, 100, 'Dâng thêm 3/4 m', 'Rises 3/4 m', { size: 18, weight: 800, fill: GREEN });
    s += T(550, 146, 'Mực mới ở đâu?', 'New level where?', { size: 18, weight: 800, fill: PURPLE });
    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 'm7-rational',
    version: 5,
    minutes: 34,
    summary: { vi: 'Vì sao nợ 5 nghìn lại "nhỏ hơn" nợ 2 nghìn, và vì sao cộng 1/2 với 1/3 không thể ra 2/5.', en: 'Why owing 5 thousand is "less" than owing 2 thousand, and why adding 1/2 and 1/3 cannot give 2/5.' },

    terms: [
      { vi: 'số hữu tỉ', en: 'rational number', note: { vi: 'số viết được dạng a/b với a, b nguyên, b khác 0', en: 'a number writable as a/b with integers a, b and b not 0' } },
      { vi: 'tập hợp ℚ', en: 'the set ℚ', note: { vi: 'tập hợp tất cả các số hữu tỉ', en: 'the set of all rational numbers' } },
      { vi: 'số nguyên', en: 'integer' },
      { vi: 'phân số', en: 'fraction' },
      { vi: 'tử số', en: 'numerator' },
      { vi: 'mẫu số', en: 'denominator' },
      { vi: 'trục số', en: 'number line' },
      { vi: 'số đối', en: 'opposite (additive inverse)', note: { vi: 'hai số đối nhau cách 0 bằng nhau; số đối của 0 là 0', en: 'opposites are equally far from 0; the opposite of 0 is 0' } },
      { vi: 'quy đồng mẫu số', en: 'writing with a common denominator' },
      { vi: 'số nghịch đảo', en: 'reciprocal', note: { vi: 'nếu a và b khác 0, số nghịch đảo của a/b là b/a; tích bằng 1', en: 'if a and b are nonzero, the reciprocal of a/b is b/a; their product is 1' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Chia đơn vị để đặt số hữu tỉ lên trục số', en: 'Splitting units to place rationals on a number line' },
        url: 'https://www.youtube.com/watch?v=VWxgtyCTDDc' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'So sánh và sắp xếp số hữu tỉ', en: 'Comparing and ordering rational numbers' },
        url: 'https://www.youtube.com/watch?v=CLjtIxTJsvw' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Số hữu tỉ là gì, tập hợp Q', en: 'What a rational number is, the set Q' },
        url: 'https://www.youtube.com/watch?v=W9X0zGGSgvI' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Số hữu tỉ trên trục số và cộng phân số (tiếng Anh)', en: 'Rational numbers on the number line and adding fractions' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('rational numbers number line adding fractions Khan Academy') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: { vi: 'Trong bản tin thời tiết mùa đông, đêm qua đỉnh Mẫu Sơn (Lạng Sơn) lạnh −2°C. Đến trưa trời hửng nắng, nhiệt độ tăng thêm đúng 5°C so với đêm qua.', en: 'A winter weather report: last night the Mau Son peak (Lang Son) was at -2°C. By noon the sun comes out and the temperature rises exactly 5°C from last night.' },
        figure: { svg: figTherm, alt: { vi: 'Nhiệt kế chỉ −2°C, mũi tên xanh đi lên 5°C, dấu hỏi ở mức nhiệt độ mới.', en: 'A thermometer reading -2°C, a green arrow going up 5°C, a question mark at the new temperature.' } },
        prompt: { vi: 'Nhiệt độ lúc trưa ở Mẫu Sơn là bao nhiêu?', en: 'What is the temperature at noon on Mau Son?' },
        options: [
          { text: { vi: '7°C, vì lấy 2 cộng 5.', en: '7°C, because 2 plus 5.' } },
          { text: { vi: '3°C, vì −2 cộng 5.', en: '3°C, because -2 plus 5.' } },
          { text: { vi: '−7°C, vì đã âm thì lạnh thêm.', en: '-7°C, because once negative it only gets colder.' } }
        ],
        answer: 1,
        reveal: { vi: 'Đúng là 3°C. Xuất phát từ −2 rồi ấm thêm 5, con đi lên 5 nấc trên trục số, vượt qua 0 và tới 3. Những số như −2, 3, và cả những phân số như −1/2, 3/4 đều là **số hữu tỉ**. Hôm nay con sẽ tự thấy vì sao các số này xếp được lên một trục số, so sánh được, và cộng trừ nhân chia được, mà không cần học vẹt quy tắc.', en: 'It is 3°C: starting at -2 and warming by 5, you climb 5 notches on the number line, cross 0 and land on 3. Numbers like -2, 3, and fractions like -1/2, 3/4 are all **rational numbers**. Today you will see why they fit on one number line, can be compared, and can be added, subtracted, multiplied and divided without memorising rules by rote.' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Trục số dưới đây chạy từ −5 đến 5, mỗi ô nhỏ dài 1/6. Con **kéo điểm A và điểm B** (hoặc dùng thanh trượt) để đặt các số hữu tỉ. Bấm **Số đối của A** để thấy điểm biểu diễn số đối của A, đối xứng qua gốc 0. Rồi bấm **A đi thêm B** để xem phép cộng như một bước đi. Bài mô phỏng này chỉ chọn được các bội của 1/6. Chẳng hạn, 1/4 nằm giữa vạch 1/6 và 2/6, nên con không đặt được A đúng vào 1/4.', en: 'The number line below runs from -5 to 5 and is cut into small cells of 1/6. **Drag points A and B** (or use the sliders) to place rational numbers. Press **Opposite of A** to see the mirror point across 0, then **A walks B** to see addition as a walk. The simulator only selects multiples of 1/6. For instance, 1/4 lies between the 1/6 and 2/6 ticks, so you cannot put A exactly at 1/4.' },
        widget: 'm7-rational/line',
        tasks: [
          { id: 'place', auto: true, text: { vi: 'Kéo A đến ít nhất 3 vị trí khác nhau, trong đó có một điểm âm nằm giữa hai số nguyên (ví dụ giữa −2 và −1). Đọc giá trị phân số của nó.', en: 'Drag A to at least 3 different positions, including a negative point between two integers (for example between -2 and -1). Read its fraction value.' } },
          { id: 'compare', auto: true, text: { vi: 'Đặt A bên trái B, rồi đổi lại cho A bên phải B. Con nhìn dấu so sánh đổi chiều. Điểm ở bên nào thì lớn hơn?', en: 'Put A to the left of B, then swap so A is to the right of B. Watch the comparison sign flip: which side is greater?' } },
          { id: 'mirror', auto: true, text: { vi: 'Bật "Số đối của A" khi A dương và khi A âm. Hai điểm A và số đối của nó nằm thế nào so với 0?', en: 'Turn on "Opposite of A" with A positive and with A negative. How do A and its opposite sit relative to 0?' } },
          { id: 'walk', auto: true, text: { vi: 'Dùng "A đi thêm B", đặt A = −2, B = 5 rồi cho A đi, giống như bản tin thời tiết. Sau đó thử A = 1/2, B = 1/3 và đọc phép cộng ở dưới.', en: 'Use "A walks B": set A = -2, B = 5 and walk (just like the report). Then try A = 1/2, B = 1/3 and read the addition equation below.' } }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: { vi: 'Số tự nhiên để đếm, phân số để chia đều. Đời sống còn cần số âm: nhiệt độ dưới 0, tiền nợ, nước dưới vạch chuẩn nửa mét. Loại số nào chứa hết những số ấy?', en: 'Whole numbers count; fractions share equally. Life also needs negatives: temperatures below 0, money owed, water half a metre below the mark. What kind of number holds them all?' } },
          { type: 'chain', title: { vi: 'Từ đếm số đến số hữu tỉ', en: 'From counting to rational numbers' }, items: [
            { svg: picNat, alt: { vi: 'Tia số 0, 1, 2, 3 dùng để đếm; bên trái 0 là dấu hỏi: −2°C? nợ 5 nghìn?', en: 'A number ray 0, 1, 2, 3 for counting; left of 0 is a question mark: -2°C? owing 5 thousand?' },
              text: { vi: 'Số tự nhiên 0, 1, 2, 3… đếm được đồ vật, nhưng không biểu diễn được "nợ 5 nghìn" hay "−2°C".', en: 'Whole numbers 0, 1, 2, 3… count things, but cannot show "owing 5 thousand" or "−2°C".' } },
            { svg: picInt, alt: { vi: 'Trục số nguyên từ −3 đến 3: có −2°C, nhưng giữa 0 và 1 (chỗ 1/2) là dấu hỏi.', en: 'Integers from -3 to 3: -2°C fits, but between 0 and 1 (where 1/2 goes) is a question mark.' },
              text: { vi: 'Thêm số âm, được số nguyên: …, −2, −1, 0, 1, 2… Diễn được nợ, nhiệt độ âm, nhưng chưa có "nửa mét".', en: 'Adding negatives gives the integers: …, -2, -1, 0, 1, 2… They show debt and cold, but not "half a metre".' } },
            { svg: picFrac, alt: { vi: 'Thanh tô 1/2 và thanh tô 3/4; dòng chữ: a/b với a, b nguyên, b ≠ 0.', en: 'A bar with 1/2 shaded and a bar with 3/4 shaded; the line: a/b with integers a, b and b ≠ 0.' },
              text: { vi: 'Phân số như 1/2, 3/4 diễn phần chia đều. Gộp cả hai: số viết được dạng a/b với a, b nguyên, b ≠ 0.', en: 'Fractions like 1/2, 3/4 show equal shares. Combine both: numbers writable as a/b with integers a, b and b ≠ 0.' } },
            { svg: picSets, alt: { vi: 'Ba vòng lồng nhau: ℕ chứa 0 và 5, ℤ chứa thêm −2, ℚ chứa thêm 1/2 và −3/4. Dưới: 5 = 5/1, −2 = −2/1.', en: 'Three nested rings: ℕ holds 0 and 5, ℤ also holds −2, ℚ also holds 1/2 and −3/4. Below: 5 = 5/1, −2 = −2/1.' },
              text: { vi: 'Đó là **số hữu tỉ**, tập hợp **ℚ**. Mọi số nguyên, mọi phân số đều thuộc ℚ: 5 = 5/1, −2 = −2/1.', en: 'Those are the **rational numbers**, the set **ℚ**. Every integer and every fraction is in ℚ: 5 = 5/1, −2 = −2/1.' } },
            /* was a separate figure block; joined to this chain so the why step stays at 14 blocks (AGENTS.md mistake 3) */
            { svg: figLine,
              alt: { vi: 'Trục số từ −3 đến 3 chia nửa đơn vị. Điểm −3/2 và 3/2 đối nhau qua 0, cách 0 bằng nhau; điểm 1/2 = 0,5.', en: 'A number line from -3 to 3 in half units. The points -3/2 and 3/2 are opposites across 0 at equal distance; the point 1/2 = 0.5.' },
              text: { vi: 'Mỗi số hữu tỉ là một điểm trên trục số.', en: 'Each rational number is one point on the number line.' } }
          ] },
          { type: 'check', question: { id: 'c-place', type: 'mcq',
            prompt: { vi: 'Điểm biểu diễn số −3/2 trên trục số nằm ở đâu?', en: 'Where does the point for -3/2 sit on the number line?' },
            options: [
              { text: { vi: 'Giữa −2 và −1', en: 'Between -2 and -1' }, correct: true, feedback: { vi: '−3/2 = −1,5. Chia mỗi đơn vị làm 2 phần rồi đi 3 phần về bên trái từ 0, điểm sẽ rơi giữa −2 và −1.', en: '-3/2 = -1.5: cut each unit into 2 parts and step 3 parts left from 0; the point lands between -2 and -1.' } },
              { text: { vi: 'Giữa −1 và 0', en: 'Between -1 and 0' }, feedback: { vi: 'Đó là chỗ của −1/2. −3/2 có độ lớn 1,5 nên phải xa 0 hơn −1, tức là nằm bên trái −1.', en: 'That is where -1/2 sits. -3/2 has size 1.5, so it is farther from 0 than -1: left of -1.' } },
              { text: { vi: 'Giữa 1 và 2', en: 'Between 1 and 2' }, feedback: { vi: 'Số âm nằm bên trái 0. Con đã bỏ dấu âm và đặt 3/2 thay vì −3/2.', en: 'Negatives lie left of 0. You dropped the sign and placed 3/2 instead of -3/2.' } }
            ],
            explain: { vi: 'Con viết phân số với mẫu dương b, rồi chia mỗi đơn vị thành b phần bằng nhau. Từ 0, nếu a dương thì đi a phần sang phải. Nếu a âm thì đi sang trái số phần bằng số đối của a. Tử số bằng 0 thì ta được điểm 0.', en: 'Use a positive denominator b. Divide each unit into b equal parts. From 0, go a parts right if a is positive, or -a parts left if a is negative. A zero numerator gives the point 0.' } } },
          { type: 'chain', title: { vi: 'Vì sao số bên phải thì lớn hơn?', en: 'Comparing: why is the right greater?' }, items: [
            { svg: picRight, alt: { vi: 'Trục số từ −3 đến 3, mũi tên chỉ sang phải: lớn dần. Điểm −2 và 3: −2 < 3.', en: 'A number line from -3 to 3 with an arrow to the right: bigger. Points -2 and 3: -2 < 3.' },
              text: { vi: 'Trên trục số, đi sang phải là cộng thêm một số dương. Nên điểm bên phải luôn lớn hơn điểm bên trái.', en: 'On the number line, moving right adds a positive amount. So the right point is always greater than the left one.' } },
            { svg: picTwelfths, alt: { vi: 'Hai thanh 12 ô: 2/3 = 8/12 tô 8 ô, 3/4 = 9/12 tô 9 ô. Vậy 2/3 < 3/4.', en: 'Two bars of 12 cells: 2/3 = 8/12 has 8 shaded, 3/4 = 9/12 has 9. So 2/3 < 3/4.' },
              text: { vi: 'Hai phân số: quy đồng về cùng mẫu dương rồi so tử số. 2/3 = 8/12, 3/4 = 9/12, nên 2/3 < 3/4.', en: 'Two fractions: use the same positive denominator, then compare numerators. 2/3 = 8/12, 3/4 = 9/12, so 2/3 < 3/4.' } },
            { svg: picNegSixths, alt: { vi: 'Đoạn từ −1 đến 0 chia 6 phần: −5/6 nằm bên trái −2/3 = −4/6.', en: 'The segment from -1 to 0 in sixths: -5/6 lies left of -2/3 = -4/6.' },
              text: { vi: 'Số âm ngược trực giác: −2/3 = −4/6, mà −5 < −4 nên −5/6 < −2/3. Càng xa 0 về bên trái càng nhỏ.', en: 'Negatives go against instinct: -2/3 = -4/6, and -5 < -4, so -5/6 < -2/3. Farther left of 0 means smaller.' } },
            { svg: picZero, alt: { vi: 'Trục số: bên trái 0 tô đỏ là số âm, bên phải tô xanh là số dương; số âm < 0 < số dương.', en: 'Number line: left of 0 in red are the negatives, right of 0 in green the positives; negative < 0 < positive.' },
              text: { vi: 'Mọi số âm đều nhỏ hơn 0 và nhỏ hơn mọi số dương. Số 0 là ranh giới.', en: 'Every negative is less than 0 and less than every positive. Zero is the boundary.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"−5 lớn hơn −2 vì 5 lớn hơn 2."** Sai. Nợ 5 nghìn thì nghèo hơn nợ 2 nghìn; −5°C lạnh hơn −2°C. Trên trục số, −5 nằm bên trái −2. Số âm nào xa 0 hơn thì nhỏ hơn.', en: '**"-5 is greater than -2 because 5 is greater than 2."** Wrong. Owing 5 thousand is poorer than owing 2 thousand; -5°C is colder than -2°C. On the line, -5 lies left of -2. The negative farther from 0 is smaller.' } },
          { type: 'check', question: { id: 'c-compare', type: 'mcq',
            figure: { svg: figCompare, alt: { vi: 'Đoạn trục số từ −1 đến 0 chia 12 ô bằng nhau, mỗi ô 1/12. Con tự tìm chỗ của −3/4 và −2/3.', en: 'The segment from −1 to 0 cut into 12 equal cells, each 1/12. Find where −3/4 and −2/3 sit yourself.' } },
            prompt: { vi: 'So sánh −2/3 và −3/4. Dấu nào đúng?', en: 'Compare −2/3 and −3/4. Which sign is correct?' },
            options: [
              { text: { vi: '−2/3 > −3/4', en: '-2/3 > -3/4' }, correct: true, feedback: { vi: 'Quy đồng mẫu 12 thì −2/3 = −8/12 và −3/4 = −9/12. Vì −8 > −9 nên −2/3 > −3/4. Trên trục số, −2/3 nằm bên phải.', en: 'Common denominator 12: -2/3 = -8/12, -3/4 = -9/12. Since -8 > -9, -2/3 > -3/4; on the line -2/3 is to the right.' } },
              { text: { vi: '−2/3 < −3/4', en: '−2/3 < −3/4' }, feedback: { vi: 'Con thấy 8 < 9 nên nghĩ −8/12 < −9/12. Nhưng với số âm, số nào có tử lớn hơn (−8 > −9) mới là số lớn hơn, vì −8/12 nằm bên phải −9/12.', en: 'You saw 8 < 9 and thought −8/12 < −9/12. But for negatives the larger (less negative) numerator wins: −8 > −9, and −8/12 lies right of −9/12.' } },
              { text: { vi: '−2/3 = −3/4', en: '-2/3 = -3/4' }, feedback: { vi: 'Hai phân số chỉ bằng nhau khi quy đồng về cùng mẫu mà tử số cũng bằng nhau. Ở đây −8/12 khác −9/12. Nhìn hình thì hai điểm không trùng nhau.', en: 'Two fractions are equal only if a common denominator gives the same numerator: -8/12 differs from -9/12. In the picture the points do not coincide.' } }
            ],
            explain: { vi: 'Muốn so sánh số hữu tỉ âm, ta quy đồng về mẫu dương. Số nào có tử số lớn hơn thì số đó lớn hơn (ít âm hơn).', en: 'To compare negative rationals: use a common positive denominator; the larger numerator is the larger (less negative) number.' } } },
          /* m7-rat-arrow-add replaces the old text block; its caption keeps every idea of that text */
          { type: 'figure', id: 'm7-rat-arrow-add', svg: picArrowAdd,
            alt: { vi: 'Trục số minh hoạ −2 + 5 = 3 bằng hai mũi tên nối nhau: mũi tên xanh từ 0 sang trái tới −2, mũi tên cam nối tiếp sang phải 5 đơn vị tới 3.', en: 'Number line showing -2 + 5 = 3 with two joined arrows: a blue arrow left from 0 to -2, then an orange arrow right 5 units to 3.' },
            caption: { vi: 'Cộng trên trục số là nối hai mũi tên: dương sang phải, âm sang trái. Ví dụ: −2 + 5 = 3. Trừ một số là cộng số đối của nó: 3 − 5 = 3 + (−5) = −2.', en: 'Adding on a number line joins two arrows: positive goes right, negative goes left. Example: -2 + 5 = 3. Subtracting a number is adding its opposite: 3 - 5 = 3 + (-5) = -2.' } },
          { type: 'check', question: { id: 'm7-rat-whatif-neg', type: 'mcq', kind: 'what-if',
            figure: { svg: picWhatifNeg, alt: { vi: 'Trục số có mũi tên xanh từ 0 sang trái 2 đơn vị, nối tiếp mũi tên cam sang trái 5 đơn vị tới dấu hỏi.', en: 'Number line with a blue arrow 2 units left from 0, followed by an orange arrow 5 units further left to a question mark.' } },
            prompt: { vi: 'Đổi dấu số thứ hai trong ví dụ −2 + 5 thành −2 + (−5). Không cần tính vội, kết quả là số gì và cách 0 bao xa?', en: 'Change the sign of the second number in -2 + 5 to get -2 + (-5). Before calculating, is the result negative or positive, and how far from 0?' },
            options: [
              { text: { vi: 'Số âm, cách 0 đúng 7 đơn vị về bên trái', en: 'Negative, exactly 7 units to the left of 0' }, correct: true, feedback: { vi: 'Cả hai mũi tên đều đi sang trái: 2 bước rồi thêm 5 bước nữa, dừng tại −7, cách 0 là 7 đơn vị.', en: 'Both arrows go left: 2 units then 5 more units, landing at -7, which is 7 units from 0.' } },
              { text: { vi: 'Số dương, cách 0 đúng 7 đơn vị về bên phải', en: 'Positive, exactly 7 units to the right of 0' }, feedback: { vi: 'Hai số âm nhân nhau mới dương. Còn cộng hai số âm là nối hai mũi tên cùng sang trái nên kết quả vẫn âm.', en: 'Multiplying two negatives gives a positive, but adding two negatives joins two left arrows, so the sum stays negative.' } },
              { text: { vi: 'Số âm, cách 0 đúng 3 đơn vị về bên trái', en: 'Negative, exactly 3 units to the left of 0' }, feedback: { vi: '3 là khoảng cách khi hai mũi tên ngược chiều (−2 + 5). Ở đây cả hai cùng sang trái nên cộng độ dài: 2 + 5 = 7.', en: '3 is the distance when arrows go opposite ways (-2 + 5). Here both go left, so lengths add: 2 + 5 = 7.' } }
            ],
            explain: { vi: '−2 + (−5) = −7. Hai mũi tên cùng đi sang trái nối dài thêm, nên kết quả âm và cách 0 là 2 + 5 = 7 đơn vị.', en: '-2 + (-5) = -7. Two left-pointing arrows extend together, so the sum is negative and 2 + 5 = 7 units from 0.' } } },
          { type: 'chain', title: { vi: 'Vì sao khi cộng phân số phải cùng cỡ miếng?', en: 'Adding fractions: why the same piece size?' }, items: [
            { svg: picSizes, alt: { vi: 'Thanh 1/2 có 2 ô to, thanh 1/3 có 3 ô nhỏ hơn: hai cỡ miếng khác nhau.', en: 'The 1/2 bar has 2 big cells, the 1/3 bar 3 smaller cells: two different piece sizes.' },
              text: { vi: '1/2 là một miếng cỡ "nửa", 1/3 là một miếng cỡ "phần ba". Hai cỡ khác nhau thì chưa đếm gộp được.', en: '1/2 is one piece of size "half", 1/3 is one piece of size "third". Different sizes cannot be counted together yet.' } },
            { svg: picSixths, alt: { vi: 'Vạch đứt cắt cả hai thanh thành phần sáu: 1/2 = 3/6, 1/3 = 2/6.', en: 'Dashed lines cut both bars into sixths: 1/2 = 3/6, 1/3 = 2/6.' },
              text: { vi: 'Cắt cả hai thành miếng cỡ 1/6: 1/2 = 3/6, 1/3 = 2/6. Giờ cùng cỡ, đếm được: 3 + 2 = 5 miếng.', en: 'Cut both into pieces of size 1/6: 1/2 = 3/6, 1/3 = 2/6. Same size now, so count: 3 + 2 = 5 pieces.' } },
            { svg: picSum, alt: { vi: 'Thanh 6 ô: 3 ô xanh và 2 ô cam, tức 3/6 + 2/6 = 5/6; dưới là công thức tổng quát.', en: 'A bar of 6 cells: 3 blue and 2 orange, so 3/6 + 2/6 = 5/6; below is the general formula.' },
              text: { vi: 'Vậy 1/2 + 1/3 = 5/6. Tổng quát: a/b + c/d = (a×d + c×b)/(b×d). Phép trừ làm tương tự, hoặc cộng số đối.', en: 'So 1/2 + 1/3 = 5/6. In general: a/b + c/d = (a×d + c×b)/(b×d). Subtract the same way, or add the opposite.' } },
            /* was a separate figure block; joined to this chain so the why step stays at 14 blocks (AGENTS.md mistake 3) */
            { svg: figAdd,
              alt: { vi: 'Ba thanh bằng nhau: thanh 1 tô 1/2, thanh 2 tô 1/3, thanh 3 cắt thành 6 ô và tô 5 ô. Các vạch đứt cho thấy 1/2 = 3/6 và 1/3 = 2/6.', en: 'Three equal bars: the first shades 1/2, the second 1/3, the third is cut into 6 cells with 5 shaded. Dashed lines show 1/2 = 3/6 and 1/3 = 2/6.' },
              text: { vi: 'Cùng cỡ miếng 1/6 thì mới cộng được tử số.', en: 'Only with the same piece size 1/6 can the numerators add.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"1/2 + 1/3 = 2/5" (cộng tử với tử, mẫu với mẫu).** Sai. Thêm một lượng dương mà 2/5 lại nhỏ hơn 1/2: vô lí. Phải quy đồng mẫu rồi mới cộng tử số. (Nhân mới là tử nhân tử, mẫu nhân mẫu.)', en: '**"1/2 + 1/3 = 2/5" (add top to top, bottom to bottom).** Wrong. You add a positive amount, yet 2/5 is smaller than 1/2: absurd. Use a common denominator, then add the numerators. (Only multiplication is top×top, bottom×bottom.)' } },
          { type: 'check', question: { id: 'm7-rat-err-negfrac', type: 'mcq', kind: 'find-error',
            figure: { svg: picErrNegFrac, alt: { vi: 'Trục số từ −1 đến 0 chia 4 ô bằng nhau. Từ −3/4, mũi tên cam đi sang phải 2 ô (+2/4) dừng tại −1/4; khung đỏ ghi phép tính sai: −3/4 + 1/2 ≠ −2/6.', en: 'Number line from -1 to 0 in quarters. From -3/4, an orange arrow steps right 2 ticks (+2/4) to -1/4; a red box marks the wrong sum: -3/4 + 1/2 is not -2/6.' } },
            prompt: { vi: 'Bạn Minh tính −3/4 + 1/2 = (−3 + 1)/(4 + 2) = −2/6. Nhìn trục số chia phần tư, Minh sai ở đâu?', en: 'Minh calculates -3/4 + 1/2 = (-3 + 1)/(4 + 2) = -2/6. Looking at the number line in quarters, where did Minh go wrong?' },
            options: [
              { text: { vi: 'Không được cộng mẫu với mẫu; phải quy đồng 1/2 = 2/4 để ra −1/4', en: 'Never add denominators; rewrite 1/2 = 2/4 first to get -1/4' }, correct: true, feedback: { vi: 'Trên trục chia phần tư, từ −3/4 đi sang phải 2 ô (tức 2/4) sẽ dừng tại −1/4.', en: 'On the line in quarters, stepping right 2 ticks (2/4) from -3/4 lands on -1/4.' } },
              { text: { vi: 'Minh sai vì quên đổi dấu trừ của −3/4 thành dấu cộng', en: 'Minh forgot to flip the minus sign of -3/4 to a plus' }, feedback: { vi: 'Dấu trừ của −3/4 phải giữ nguyên. Lỗi của Minh là cộng hai mẫu số thay vì quy đồng về cùng mẫu 4.', en: 'The minus sign on -3/4 must stay. Minh\'s error was adding denominators instead of using common denominator 4.' } },
              { text: { vi: 'Minh tính đúng cách, chỉ cần đổi kết quả thành +1/4 là xong', en: 'Minh\'s method is right, just change the answer to +1/4' }, feedback: { vi: 'Không được cộng mẫu với mẫu. Hơn nữa 1/2 < 3/4 nên điểm đến vẫn nằm bên trái 0, là −1/4 chứ không phải +1/4.', en: 'Never add denominators. Also 1/2 < 3/4, so the landing point stays left of 0 at -1/4, not +1/4.' } }
            ],
            explain: { vi: 'Quy đồng mẫu số chung 4: −3/4 + 1/2 = −3/4 + 2/4 = −1/4. Không bao giờ cộng mẫu số với mẫu số.', en: 'Use common denominator 4: -3/4 + 1/2 = -3/4 + 2/4 = -1/4. Never add denominators together.' } } },
          { type: 'chain', title: { vi: 'Nhân và chia', en: 'Multiplying and dividing' }, items: [
            { svg: picHalfThird, alt: { vi: 'Lưới 6 ô (3 cột, 2 hàng): cột đầu là 1/3, nửa trên của nó tô đậm là 1 ô. 1/2 × 1/3 = 1/6.', en: 'A grid of 6 cells (3 columns, 2 rows): the first column is 1/3, its dark top half is 1 cell. 1/2 × 1/3 = 1/6.' },
              text: { vi: '1/2 × 1/3: lấy nửa của một phần ba, được 1 ô trong 6 ô. Ô lấy: 1×1, tổng ô: 2×3.', en: '1/2 × 1/3: take half of a third, which is 1 cell out of 6. Taken cells: 1×1, all cells: 2×3.' } },
            { svg: picSigns, alt: { vi: 'Bảng dấu: cùng dấu cho tích dương, khác dấu cho tích âm; × 0 = 0. Ví dụ (−2/3) × (−3/4) = 1/2.', en: 'Sign table: like signs give a positive product, unlike signs a negative one; × 0 = 0. Example (-2/3) × (-3/4) = 1/2.' },
              text: { vi: 'Hai thừa số khác 0: cùng dấu thì tích dương, khác dấu thì tích âm. Có thừa số 0 thì tích bằng 0.', en: 'Two nonzero factors: like signs give a positive product, unlike signs a negative one. A zero factor makes the product 0.' } },
            { svg: picRecip, alt: { vi: '2/3 × ? = 3/4. Vì 2/3 × 3/2 = 1 nên 3/4 : 2/3 = 3/4 × 3/2 = 9/8. Số chia khác 0.', en: '2/3 × ? = 3/4. Since 2/3 × 3/2 = 1, 3/4 : 2/3 = 3/4 × 3/2 = 9/8. The divisor is not 0.' },
              text: { vi: '3/4 : 2/3 hỏi "2/3 nhân mấy ra 3/4?". Vì 2/3 × 3/2 = 1, ta nhân 3/4 với nghịch đảo 3/2: được 9/8.', en: '3/4 : 2/3 asks "2/3 times what gives 3/4?". Since 2/3 × 3/2 = 1, multiply 3/4 by the reciprocal 3/2: 9/8.' } }
          ] },
          { type: 'chain', title: { vi: 'Tính nhanh nhờ đổi chỗ và nhóm lại', en: 'Calculate efficiently by reordering and grouping' }, items: [
            { svg: picRegroup, alt: { vi: '−2/3 + 1/2 + 2/3: hai số đối −2/3 và 2/3 được nối với nhau thành 0, còn lại 1/2.', en: '-2/3 + 1/2 + 2/3: the opposites -2/3 and 2/3 are linked and make 0, leaving 1/2.' },
              text: { vi: 'Trong một tổng, được đổi chỗ và nhóm các số hạng. Ghép hai số đối −2/3 và 2/3 thành 0.', en: 'In a sum you may reorder and group the terms. Pair the opposites -2/3 and 2/3 to make 0.' } },
            { svg: picBrackets, alt: { vi: '1/2 − (1/2 − 2/3) thành 1/2 − 1/2 + 2/3: hai dấu trong ngoặc đổi màu đỏ. Kết quả 2/3.', en: '1/2 - (1/2 - 2/3) becomes 1/2 - 1/2 + 2/3: the two signs from the brackets turn red. Result 2/3.' },
              text: { vi: 'Trừ một biểu thức là cộng số đối của nó. Nên bỏ ngoặc sau dấu trừ thì đổi dấu mọi số hạng trong ngoặc.', en: 'Subtracting an expression means adding its opposite. So when you drop brackets after a minus sign, flip the sign of every term inside.' } },
            { svg: picDistrib, alt: { vi: '(−3/4) × 1/3 + (−3/4) × 2/3 = (−3/4) × (1/3 + 2/3) = (−3/4) × 1 = −3/4.', en: '(-3/4) × 1/3 + (-3/4) × 2/3 = (-3/4) × (1/3 + 2/3) = (-3/4) × 1 = -3/4.' },
              text: { vi: 'Tính chất phân phối: đặt thừa số chung ra ngoài ngoặc. (−3/4) × 1/3 + (−3/4) × 2/3 = (−3/4) × 1.', en: 'The distributive property: take the common factor outside the brackets. (-3/4) × 1/3 + (-3/4) × 2/3 = (-3/4) × 1.' } }
          ] },
          { type: 'check', question: { id: 'c-mult', type: 'mcq',
            figure: { svg: figGrid, alt: { vi: 'Hình chữ nhật chia 6 ô bằng nhau (3 cột, 2 hàng). Cột đầu là 1/3 của hình; nửa trên của cột đó được tô đậm.', en: 'A rectangle cut into 6 equal cells (3 columns, 2 rows). The first column is 1/3 of the shape; its top half is shaded dark.' } },
            prompt: { vi: 'Nhìn lưới ô, vì sao 1/2 × 1/3 = 1/6?', en: 'Look at the cell grid: why is 1/2 × 1/3 = 1/6?' },
            options: [
              { text: { vi: 'Cả hình có 6 ô bằng nhau, phần lấy đúng 1 ô', en: 'The whole has 6 equal cells and the taken part is exactly 1 cell' }, correct: true, feedback: { vi: 'Lấy một nửa của một phần ba thì phần ba bị cắt đôi, lấy một nửa là 1 ô. Cả hình có 2×3 = 6 ô nên kết quả là 1/6.', en: 'Half of a third: the third is cut in two and one half taken is 1 cell; the whole has 2×3 = 6 cells, so it is 1/6.' } },
              { text: { vi: 'Vì cộng tử với tử, mẫu với mẫu', en: 'Because you add top to top and bottom to bottom' }, feedback: { vi: 'Cách đó đã sai cho phép cộng, và ở đây 1+1=2, 2+3=5 cho 2/5 chứ không phải 1/6. Nhân là lấy một phần của một phần.', en: 'That method is already wrong for addition, and here 1+1=2, 2+3=5 gives 2/5, not 1/6. Multiplication is taking a part of a part.' } },
              { text: { vi: 'Vì nhân luôn làm số lớn hơn nên phải hơn 1/3', en: 'Because multiplying always makes a number bigger, so it must exceed 1/3' }, feedback: { vi: 'Ở đây, nhân số dương 1/3 với 1/2 nghĩa là lấy một nửa của nó, nên kết quả nhỏ đi: 1/6 < 1/3. Nhìn lưới: phần đậm nhỏ hơn cột 1/3.', en: 'Here, multiplying the positive number 1/3 by 1/2 takes half of it, so the result is smaller: 1/6 < 1/3. In the grid the dark part is smaller than the 1/3 column.' } }
            ],
            explain: { vi: 'Hình cho thấy cách lấy một nửa của một phần ba. Quy tắc nhân phân số là nhân hai tử số và nhân hai mẫu số.', en: 'The grid shows half of a third. To multiply fractions, multiply their numerators and multiply their denominators.' } } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: { vi: 'Sơ đồ: giữa là Số hữu tỉ, a/b với b ≠ 0, ví dụ 5 = 5/1. Bốn nhánh: mỗi số một điểm trên trục số (−3/2 và 3/2 đối nhau); bên phải lớn hơn (−5 < −2); quy đồng rồi mới cộng (3/6 + 2/6 = 5/6); chia là nhân nghịch đảo (: 2/3 = × 3/2). Nhánh bẫy: 1/2 + 1/3 ≠ 2/5.', en: 'Map: in the middle, Rational numbers, a/b with b ≠ 0, e.g. 5 = 5/1. Four branches: each number is one point on the line (-3/2 and 3/2 are opposites); the right is greater (-5 < -2); use a common denominator before adding (3/6 + 2/6 = 5/6); dividing is multiplying by the reciprocal (÷ 2/3 = × 3/2). Trap branch: 1/2 + 1/3 ≠ 2/5.' },
          caption: { vi: 'Cả bài trong một hình.', en: 'The whole lesson in one picture.' } },
        keyPoints: [
          { svg: picSets, alt: { vi: 'ℕ nằm trong ℤ, ℤ nằm trong ℚ.', en: 'ℕ sits inside ℤ, and ℤ inside ℚ.' },
            text: { vi: 'Số hữu tỉ: viết được a/b, a và b nguyên, b ≠ 0.', en: 'A rational number can be written a/b, with integers a, b and b ≠ 0.' } },
          { svg: picOpp, alt: { vi: '−3/2 và 3/2 cách đều 0; 3 − 5 = 3 + (−5).', en: '-3/2 and 3/2 are equally far from 0; 3 - 5 = 3 + (-5).' },
            text: { vi: 'Hai số đối cách đều 0. Trừ là cộng số đối.', en: 'Opposites are equally far from 0. Subtracting is adding the opposite.' } },
          { svg: picDebt, alt: { vi: 'Nợ 5 nghìn nằm bên trái nợ 2 nghìn: −5 < −2.', en: 'Owing 5 thousand lies left of owing 2 thousand: -5 < -2.' },
            text: { vi: 'So sánh: quy đồng mẫu dương; số âm xa 0 hơn thì nhỏ hơn.', en: 'Compare: same positive denominator; the negative farther from 0 is smaller.' } },
          { svg: picAddTrap, alt: { vi: '1/2 + 1/3 = 5/6 đúng; 1/2 + 1/3 = 2/5 bị gạch.', en: '1/2 + 1/3 = 5/6 is right; 1/2 + 1/3 = 2/5 is crossed out.' },
            text: { vi: 'Cộng trừ: quy đồng cùng mẫu, không cộng mẫu với mẫu.', en: 'Add and subtract with a common denominator; never add the bottoms.' } },
          { svg: picMulDiv, alt: { vi: '1/2 × 1/3 = 1/6; 3/4 : 2/3 = 3/4 × 3/2; số chia khác 0.', en: '1/2 × 1/3 = 1/6; 3/4 ÷ 2/3 = 3/4 × 3/2; the divisor is not 0.' },
            text: { vi: 'Nhân: tử×tử, mẫu×mẫu. Chia cho số khác 0: nhân nghịch đảo.', en: 'Multiply: top×top, bottom×bottom. To divide by a nonzero number, multiply by its reciprocal. You cannot divide by 0.' } },
          { svg: picGrow, alt: { vi: 'Trên trục số, 3/4 chia cho 2/3 được 9/8, lớn hơn 3/4.', en: 'On the number line, 3/4 divided by 2/3 gives 9/8, more than 3/4.' },
            text: { vi: 'Số dương chia cho số giữa 0 và 1 thì được số lớn hơn.', en: 'A positive number divided by a number between 0 and 1 gets bigger.' } }
        ],
        links: [
          { lesson: 'm4-fractions', note: { vi: 'Lớp 4 con đã học phân số với tử số, mẫu số; bài này thêm dấu và đặt chúng lên trục số.', en: 'In grade 4 you learned fractions with a numerator and a denominator; here they get signs and a place on the number line.' } },
          { lesson: 'm5-decimals', note: { vi: 'Số thập phân như 0,5 hay −1,25 cũng là số hữu tỉ: 0,5 = 1/2, −1,25 = −5/4.', en: 'Decimals such as 0.5 or −1.25 are rational numbers too: 0.5 = 1/2, −1.25 = −5/4.' } }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-classify', type: 'classify', kind: 'explain',
            prompt: { vi: 'Xếp mỗi số vào đúng khoảng trên trục số.', en: 'Put each number in the right interval on the number line.' },
            buckets: [
              { id: 'lt', label: { vi: 'Nhỏ hơn −1', en: 'Less than -1' } },
              { id: 'mid', label: { vi: 'Từ −1 đến 0', en: 'From -1 to 0' } },
              { id: 'gt', label: { vi: 'Lớn hơn 0', en: 'Greater than 0' } }
            ],
            items: [
              { text: { vi: '−5/4', en: '-5/4' }, bucket: 'lt', feedback: { vi: '−5/4 = −1,25, nằm xa 0 hơn −1 về bên trái nên nhỏ hơn −1.', en: '-5/4 = -1.25: farther left of 0 than -1, so less than -1.' } },
              { text: { vi: '−2/3', en: '-2/3' }, bucket: 'mid', feedback: { vi: '−2/3 ≈ −0,67 nên nằm giữa −1 và 0.', en: '-2/3 is about -0.67: between -1 and 0.' } },
              { text: { vi: '0,3', en: '0.3' }, bucket: 'gt', feedback: { vi: '0,3 = 3/10 là số dương nên lớn hơn 0.', en: '0.3 = 3/10 is positive, so greater than 0.' } },
              { text: { vi: '−0,9', en: '-0.9' }, bucket: 'mid', feedback: { vi: '−0,9 = −9/10, gần 0 hơn −1 nên vẫn lớn hơn −1, tức là nằm trong khoảng từ −1 đến 0.', en: '-0.9 = -9/10: closer to 0 than -1, so still greater than -1, inside -1 to 0.' } },
              { text: { vi: '7/2', en: '7/2' }, bucket: 'gt', feedback: { vi: '7/2 = 3,5 là số dương nên lớn hơn 0.', en: '7/2 = 3.5 is positive, so greater than 0.' } },
              { text: { vi: '−3/2', en: '-3/2' }, bucket: 'lt', feedback: { vi: '−3/2 = −1,5 nên nằm bên trái −1, tức là nhỏ hơn −1.', en: '-3/2 = -1.5: left of -1, so less than -1.' } }
            ],
            explain: { vi: 'Con đổi mỗi số ra phân số hoặc số thập phân, rồi xem nó nằm ở đâu so với −1 và 0: bên trái −1, giữa −1 và 0, hay bên phải 0.', en: 'Turn each number into a fraction or decimal and see where it sits against -1 and 0: left of -1, between -1 and 0, or right of 0.' } },

          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: { vi: 'Sắp xếp các số từ **nhỏ nhất** đến **lớn nhất**.', en: 'Put the numbers from SMALLEST to LARGEST:' },
            items: [
              { text: { vi: '−3/2', en: '-3/2' } },
              { text: { vi: '−5/6', en: '-5/6' } },
              { text: { vi: '0', en: '0' } },
              { text: { vi: '1/4', en: '1/4' } },
              { text: { vi: '2/3', en: '2/3' } }
            ],
            wrongFeedback: { vi: 'Số âm đứng trước 0, số dương đứng sau. Trong các số âm, số nào nằm xa 0 hơn về bên trái thì nhỏ hơn. Chẳng hạn −3/2 = −1,5 nhỏ hơn −5/6 ≈ −0,83.', en: 'Negatives come before 0, positives after. Among negatives, the one farther left of 0 is smaller: -3/2 = -1.5 is less than -5/6 (about -0.83).' },
            explain: { vi: 'Thứ tự đúng là −3/2 < −5/6 < 0 < 1/4 < 2/3. Trên trục số, đi từ trái sang phải chính là đi từ nhỏ đến lớn.', en: 'Correct order: -3/2 < -5/6 < 0 < 1/4 < 2/3. On the line, left to right is smallest to largest.' } },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Bạn Mai tính 1/2 + 1/3 = 2/5 (cộng tử với tử, mẫu với mẫu). Mai sai ở đâu?', en: 'Mai computes 1/2 + 1/3 = 2/5 (adding top to top, bottom to bottom). Where is Mai wrong?' },
            options: [
              { text: { vi: 'Phải quy đồng mẫu rồi cộng tử số: 3/6 + 2/6 = 5/6', en: 'Use a common denominator then add numerators: 3/6 + 2/6 = 5/6' }, correct: true, feedback: { vi: 'Đúng. Hai phân số khác cỡ miếng phải cắt về cùng cỡ 1/6 rồi mới cộng: 3 + 2 = 5 miếng, tức là 5/6. Và 5/6 > 1/2, đúng như ta mong đợi khi cộng thêm một lượng dương.', en: 'Right. Different piece sizes must be cut to the same size 1/6 before adding: 3 + 2 = 5 pieces, i.e. 5/6. And 5/6 > 1/2, as expected when adding a positive.' } },
              { text: { vi: 'Mai chỉ sai vì chưa rút gọn 2/5', en: 'Mai is only wrong for not reducing 2/5' }, feedback: { vi: '2/5 đã tối giản rồi. Lỗi không nằm ở rút gọn mà ở cách cộng. Cộng tử với tử, mẫu với mẫu cho 2/5, nhỏ hơn 1/2 dù đang cộng thêm 1/3.', en: '2/5 is already in lowest terms. The error is not reducing but the method: adding tops and bottoms gives 2/5, less than 1/2 even though 1/3 was added.' } },
              { text: { vi: 'Phải lấy tử cộng tử nhưng mẫu nhân mẫu: 2/6', en: 'Add tops but multiply bottoms: 2/6' }, feedback: { vi: 'Đó là trộn lẫn quy tắc cộng và nhân. 6 là một mẫu chung đúng, nhưng phải đổi cả tử số: 1/2 = 3/6 và 1/3 = 2/6, nên tử của tổng là 3 + 2 = 5.', en: 'That mixes the addition and multiplication rules. 6 is a valid common denominator, but the numerators must change too: 1/2 = 3/6 and 1/3 = 2/6, so the sum has numerator 3 + 2 = 5.' } },
              { text: { vi: 'Không sai, cộng phân số là cộng tử với tử, mẫu với mẫu', en: 'Not wrong: adding fractions means adding tops and bottoms' }, feedback: { vi: 'Con thử 1/2 + 1/2 xem. Cách đó cho 2/4 = 1/2, tức là thêm một nửa mà số không tăng. Vô lí. Phải quy đồng mẫu.', en: 'Try 1/2 + 1/2: that method gives 2/4 = 1/2, adding a half with no growth. Absurd. Use a common denominator.' } }
            ],
            explain: { vi: 'Cộng phân số là đếm các miếng cùng cỡ: quy đồng mẫu rồi cộng tử số, không cộng mẫu số.', en: 'Adding fractions counts same-size pieces: common denominator then add numerators, never add denominators.' } },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Con đang ở điểm −1/2 trên trục số. Nếu con cộng thêm một số âm nữa, điểm đến nằm đâu so với −1/2?', en: 'You stand at -1/2 on the number line. If you add another negative number, where does the landing point sit relative to -1/2?' },
            options: [
              { text: { vi: 'Bên trái −1/2 (nhỏ hơn)', en: 'Left of -1/2 (smaller)' }, correct: true, feedback: { vi: 'Cộng số âm là bước sang trái, nên điểm đến nhỏ hơn −1/2. Ví dụ −1/2 + (−1/4) = −3/4.', en: 'Adding a negative steps left, so the landing point is less than -1/2. E.g. -1/2 + (-1/4) = -3/4.' } },
              { text: { vi: 'Bên phải, vì cộng thì luôn lớn hơn', en: 'Right, because adding always makes it greater' }, feedback: { vi: '"Cộng thì lớn hơn" chỉ đúng khi cộng số dương. Cộng số âm là đi sang trái. Chẳng hạn vay thêm 1 nghìn thì số dư ròng giảm thêm 1 nghìn.', en: '"Adding makes it greater" holds only for adding positives. Adding a negative steps left, for example, taking on another thousand of debt lowers the net balance by another thousand.' } },
              { text: { vi: 'Về 0, vì hai số âm triệt tiêu nhau', en: 'Back at 0, because two negatives cancel' }, feedback: { vi: 'Hai số âm cộng nhau càng âm hơn, không triệt tiêu. Chỉ số đối của nhau (như −1/2 và 1/2) mới cộng về 0.', en: 'Two negatives add to something more negative, they do not cancel. Only opposites (like -1/2 and 1/2) add to 0.' } }
            ],
            explain: { vi: 'Cộng số dương đi phải, cộng số âm đi trái. Dấu của số được cộng quyết định chiều bước đi.', en: 'Adding a positive steps right, adding a negative steps left. The sign of the added number sets the direction.' } },

          { id: 'p-temp', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Sa Pa đêm qua −3°C. Trưa nay nhiệt độ tăng 5°C. Nhiệt độ lúc trưa là bao nhiêu °C?', en: 'Sa Pa was -3°C last night. By noon the temperature rises 5°C. What is the noon temperature in °C?' },
            answer: 2, tolerance: 0, unit: { vi: '°C', en: '°C' },
            commonErrors: [
              { value: -8, feedback: { vi: 'Con lấy −3 − 5. Nhưng "tăng 5°C" là cộng 5, đi lên trên trục số, không phải đi xuống.', en: 'You did -3 - 5. But "rises 5°C" means add 5, stepping up the line, not down.' } },
              { value: 8, feedback: { vi: 'Con lấy 3 + 5, bỏ dấu âm của −3. Phải bắt đầu từ −3 rồi mới cộng 5.', en: 'You did 3 + 5, dropping the sign of -3. Start at -3, then add 5.' } },
              { value: -2, feedback: { vi: 'Con lấy 3 − 5. Nhiệt độ ban đầu là −3 chứ không phải 3; phải tính −3 + 5.', en: 'You did 3 − 5. The starting temperature is −3, not 3; work out −3 + 5.' } }
            ],
            wrongFeedback: { vi: 'Bắt đầu ở −3 rồi đi lên 5 nấc, vượt qua 0 để tới 2. Tức là −3 + 5 = 2.', en: 'Start at -3 and climb 5 notches: cross 0 to reach 2. That is -3 + 5 = 2.' },
            explain: { vi: '−3 + 5 = 2°C. Từ −3 đi lên 3 nấc tới 0, còn 2 nấc nữa tới 2.', en: '-3 + 5 = 2°C. From -3 climb 3 notches to 0, then 2 more to 2.' } },

          { id: 'p-water', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Mực nước hồ đang thấp hơn vạch chuẩn 1,25 m. Sau mưa, mực nước dâng thêm 3/4 m. Mực nước mới còn thấp hơn vạch chuẩn bao nhiêu mét? Ghi số thập phân dương.', en: 'A lake is 1.25 m below the mark. After rain the level rises 3/4 m. How many metres below the mark is the new level? Enter a positive decimal.' },
            answer: 0.5, tolerance: 0.001, unit: { vi: 'm', en: 'm' },
            commonErrors: [
              { value: 2, feedback: { vi: 'Con cộng 1,25 + 0,75 = 2, bỏ dấu âm của mực nước ban đầu. Mực nước bắt đầu ở −1,25, và dâng thêm 3/4 nghĩa là −1,25 + 0,75.', en: 'You added 1.25 + 0.75 = 2, dropping the sign of the starting level. It starts at −1.25; rising 3/4 is −1.25 + 0.75.' } },
              { value: -0.5, feedback: { vi: '−0,5 là độ cao so với vạch chuẩn (âm nghĩa là dưới vạch). Câu hỏi là "thấp hơn bao nhiêu", nên con ghi độ lớn 0,5.', en: '−0.5 is the height relative to the mark (negative = below). The question asks "how far below", so give the size 0.5.' } }
            ],
            wrongFeedback: { vi: 'Đưa hai số về cùng một dạng: 3/4 = 0,75 (hoặc 1,25 = 5/4). Rồi −1,25 + 0,75 = −0,5. Mực nước mới ở dưới vạch 0,5 m.', en: 'Put both numbers in one form: 3/4 = 0.75 (or 1.25 = 5/4). Then −1.25 + 0.75 = −0.5. The new level is 0.5 m below the mark.' },
            explain: { vi: 'Số thập phân cũng là số hữu tỉ: −1,25 = −5/4. Vậy −5/4 + 3/4 = −2/4 = −1/2, tức là mực nước vẫn thấp hơn vạch 0,5 m.', en: 'Decimals are rational numbers too: −1.25 = −5/4. So −5/4 + 3/4 = −2/4 = −1/2: still 0.5 m below the mark.' } },

          { id: 'p-sign', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Bạn Nam tính (−2/3) × (−3/4) = −1/2. Nam sai ở đâu?', en: 'Nam computes (-2/3) × (-3/4) = -1/2. Where is Nam wrong?' },
            options: [
              { text: { vi: 'Hai số âm nhân nhau cho số dương, phải là +1/2', en: 'Two negatives multiply to a positive: it must be +1/2' }, correct: true, feedback: { vi: 'Đúng. Độ lớn 2/3 × 3/4 = 6/12 = 1/2 là đúng, nhưng hai số cùng dấu âm thì tích dương, tức là +1/2.', en: 'Right. The size 2/3 × 3/4 = 6/12 = 1/2 is correct, but same (negative) signs give a positive product: +1/2.' } },
              { text: { vi: 'Không sai, tích hai số âm vẫn âm', en: 'Not wrong: the product of two negatives stays negative' }, feedback: { vi: 'Theo quy tắc dấu, hai số cùng dấu cho tích dương, hai số khác dấu cho tích âm. Hai số âm cùng dấu nên tích dương.', en: 'Sign rule: same signs give positive, different signs give negative. Two negatives share a sign, so the product is positive.' } },
              { text: { vi: 'Sai vì phải nghịch đảo số thứ hai rồi nhân', en: 'Wrong because you must flip the second number then multiply' }, feedback: { vi: 'Nghịch đảo chỉ dùng cho phép chia. Đây là phép nhân, nên con nhân thẳng tử với tử, mẫu với mẫu, rồi xét dấu.', en: 'Reciprocals are only for division. This is multiplication: multiply tops and bottoms directly, then fix the sign.' } }
            ],
            explain: { vi: 'Khi nhân số hữu tỉ, ta nhân độ lớn rồi đặt dấu theo quy tắc: cùng dấu thì dương, khác dấu thì âm.', en: 'Multiplying rationals: multiply the sizes, then set the sign by same-signs-positive, different-signs-negative.' } },

          { id: 'p-div', type: 'mcq', kind: 'predict',
            prompt: { vi: 'Con chia một số dương cho 2/3 (một số nhỏ hơn 1). Không cần tính, con đoán xem kết quả lớn hơn, nhỏ hơn hay bằng số ban đầu?', en: 'You divide a positive number by 2/3 (a number below 1). Without computing, predict the result against the starting number.' },
            options: [
              { text: { vi: 'Lớn hơn số ban đầu', en: 'Larger than the starting number' }, correct: true, feedback: { vi: 'Chia cho 2/3 là nhân với 3/2 > 1, nên kết quả tăng. Ví dụ 3/4 : 2/3 = 9/8 > 3/4.', en: 'Dividing by 2/3 is multiplying by 3/2 > 1, so the result grows. E.g. 3/4 : 2/3 = 9/8 > 3/4.' } },
              { text: { vi: 'Nhỏ hơn, vì phép chia luôn làm giảm', en: 'Smaller, because division always shrinks' }, feedback: { vi: 'Với số bị chia dương, chia cho số lớn hơn 1 làm kết quả nhỏ đi. Chia cho 2/3 lại là nhân với 3/2, nên kết quả lớn hơn.', en: 'With a positive dividend, dividing by a number greater than 1 makes the result smaller. But dividing by 2/3 is multiplying by 3/2, so the result is larger.' } },
              { text: { vi: 'Bằng số ban đầu', en: 'Equal to the starting number' }, feedback: { vi: 'Số dương này chỉ giữ nguyên nếu chia cho 1. Chia cho 2/3 là nhân với 3/2, nên kết quả tăng.', en: 'Dividing this positive number by 1 leaves it unchanged. Dividing by 2/3 multiplies it by 3/2, making it larger.' } }
            ],
            explain: { vi: 'Với số bị chia dương, chia cho số nằm giữa 0 và 1 làm kết quả lớn hơn. Chia cho số lớn hơn 1 làm kết quả nhỏ hơn.', en: 'For a positive dividend, dividing by a number between 0 and 1 makes it larger; dividing by more than 1 makes it smaller.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Số hữu tỉ có dấu xuất hiện mỗi ngày, như bản tin nhiệt độ, số dư tài khoản, trạm đo mực nước sông. Hãy dùng trục số và quy tắc dấu để tìm kết quả mà không cần máy tính.', en: 'Signed rationals appear every day: weather forecasts, account balances, river level gauges. Use the number line and the sign rules to work out results without a calculator.' },
        figure: { svg: figGauge,
          alt: { vi: 'Bể trạm đo mực nước: vạch chuẩn 0 ở giữa, mực nước đang ở −1/2 m. Khung bên phải: nước dâng thêm 3/4 m, mực mới ở đâu?', en: 'A gauge tank: mark 0 in the middle, the level at −1/2 m. Box on the right: the water rises 3/4 m; where is the new level?' },
          caption: { vi: 'Mực nước dưới vạch là số âm, dâng lên là cộng số dương.', en: 'Below the mark is negative; rising adds a positive.' } },
        questions: [
          { id: 'a-bank', type: 'mcq', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 421\" role=\"img\" aria-label=\"Sơ đồ nối trục số âm dương với số dư tài khoản ngân hàng\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Có 200 → chi 250</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Have 200 → spend 250</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">200 − 250 = −50</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"137\" font-size=\"22\">Dư nợ 50 nghìn (số âm)</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"160\" font-size=\"18\">Overdrawn by 50k (negative)</text></g><path d=\"M200,184 L200,212 M193,203 L200,212 L207,203\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"218\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"252\" font-size=\"22\">Cộng trừ số hữu tỉ</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"275\" font-size=\"18\">Rational addition</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"309\" font-size=\"24\">Trục số đi sang trái</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"334\" font-size=\"19\">Move left on the number line</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"366\" font-size=\"22\">Trừ thêm phí → âm sâu hơn</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"389\" font-size=\"18\">Subtract fee → more negative</text></g></svg>", alt: {"vi":"Chi vượt số tiền đang có đưa số dư sang phần âm trên trục số hữu tỉ.","en":"Spending more than the balance moves the account into the negative side of the number line."} },
            prompt: { vi: 'Tài khoản của bố có 200 nghìn đồng. Bố trả tiền điện 250 nghìn, và ngân hàng cho phép tài khoản bị âm (gọi là thấu chi). Số dư mới là bao nhiêu?', en: 'Dad\'s account holds 200 thousand dong. He pays a 250 thousand electricity bill (overdraft allowed). What is the new balance?' },
            options: [
              { text: { vi: '−50 nghìn (âm 50 nghìn)', en: '-50 thousand (negative 50 thousand)' }, correct: true, feedback: { vi: '200 − 250 = −50. Trả nhiều hơn số tiền đang có thì tài khoản bị âm, tức là bố nợ ngân hàng 50 nghìn.', en: '200 - 250 = -50: paying more than you hold makes the balance negative, i.e. Dad owes the bank 50 thousand.' } },
              { text: { vi: '50 nghìn', en: '50 thousand' }, feedback: { vi: '250 − 200 = 50 là số tiền còn thiếu. Số dư phải mang dấu âm. Trả nhiều hơn số tiền đang có thì số dư âm, nên 200 − 250 = −50, không phải +50.', en: '250 - 200 = 50 is the shortfall. The balance must carry a minus sign. Paying more than you hold must be negative: 200 - 250 = -50, not +50.' } },
              { text: { vi: '−450 nghìn', en: '-450 thousand' }, feedback: { vi: 'Con cộng 200 + 250 rồi đặt dấu âm. Trả tiền là trừ khỏi số dư: 200 − 250, không phải cộng hai số.', en: 'You added 200 + 250 then made it negative. Paying subtracts from the balance: 200 - 250, not adding the two.' } }
            ],
            explain: { vi: 'Số dư bằng số tiền có trừ số tiền trả. Kết quả âm nghĩa là nợ (thấu chi).', en: 'Balance = held - paid. A negative result means debt (overdraft).' } },

          { id: 'a-flood', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Mực nước sông tại trạm đo đang thấp hơn vạch chuẩn 1/2 m. Sau trận mưa, mực nước dâng 3/4 m. Mực nước mới so với vạch chuẩn thế nào?', en: 'The river at the gauge is 1/2 m below the mark. After a storm the level rises 3/4 m. How does the new level compare with the mark?' },
            options: [
              { text: { vi: 'Cao hơn vạch 1/4 m', en: '1/4 m above the mark' }, correct: true, feedback: { vi: '−1/2 + 3/4 = −2/4 + 3/4 = 1/4, tức là nước dâng quá vạch chuẩn 1/4 m.', en: '-1/2 + 3/4 = -2/4 + 3/4 = 1/4: it rises past the mark by 1/4 m.' } },
              { text: { vi: 'Thấp hơn vạch 1/4 m', en: '1/4 m below the mark' }, feedback: { vi: 'Con giữ dấu âm của mực nước cũ. Nhưng dâng 3/4 nhiều hơn khoảng dưới vạch 1/2, nên mực nước vượt lên trên vạch.', en: 'You kept the old negative sign. But rising 3/4 is more than the 1/2 below the mark, so the level crosses above it.' } },
              { text: { vi: 'Cao hơn vạch 5/4 m', en: '5/4 m above the mark' }, feedback: { vi: 'Con cộng 1/2 + 3/4 = 5/4, bỏ dấu âm ban đầu. Phải bắt đầu từ −1/2 rồi cộng 3/4.', en: 'You added 1/2 + 3/4 = 5/4, dropping the starting sign. Start at -1/2 then add 3/4.' } }
            ],
            explain: { vi: '−1/2 + 3/4 = 1/4, nên mực nước ở trên vạch 1/4 m. Nước dâng 3/4 m, nhiều hơn 1/2 m cần để vừa chạm vạch.', en: '-1/2 + 3/4 = 1/4 m above the mark. The water rose 3/4 m, more than the 1/2 m needed to reach the mark.' } },

          { id: 'a-temp', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Bản tin thời tiết cho biết Mẫu Sơn −4°C, Sa Pa −1°C, Hà Nội 12°C. Nơi nào lạnh nhất, và vì sao?', en: 'Forecast: Mau Son -4°C, Sa Pa -1°C, Ha Noi 12°C. Which place is coldest, and why?' },
            options: [
              { text: { vi: 'Mẫu Sơn, vì −4 < −1 < 12', en: 'Mau Son, because -4 < -1 < 12' }, correct: true, feedback: { vi: 'Nhiệt độ càng nhỏ càng lạnh. −4 nhỏ nhất nên Mẫu Sơn lạnh nhất.', en: 'The smaller the temperature, the colder. -4 is smallest, so Mau Son is coldest.' } },
              { text: { vi: 'Sa Pa, vì −1 gần 0 nhất', en: 'Sa Pa, because -1 is closest to 0' }, feedback: { vi: 'Gần 0 nhất trong các số âm nghĩa là **ấm** nhất trong các số âm, không phải lạnh nhất. Sa Pa ấm hơn Mẫu Sơn.', en: 'Closest to 0 among negatives means WARMEST among negatives, not coldest. Sa Pa is warmer than Mau Son.' } },
              { text: { vi: 'Mẫu Sơn, vì 4 lớn hơn 1', en: 'Mau Son, because 4 is greater than 1' }, feedback: { vi: 'Mẫu Sơn đúng là nơi lạnh nhất, nhưng lí do sai: nhiệt độ ở đó là −4°C chứ không phải 4°C, và −4 < −1. Con phải so sánh các số có dấu: −4 < −1 < 12.', en: 'Mau Son is right, but the reason is wrong: it is −4°C there, not 4°C, and −4 < −1. Compare the signed values: −4 < −1 < 12.' } }
            ],
            explain: { vi: 'So sánh nhiệt độ âm chính là so sánh số hữu tỉ: số càng nhỏ càng lạnh.', en: 'Comparing negative temperatures is comparing rationals: the smaller the number, the colder.' } },

          { id: 'a-mixed', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Bản tin ghi nhiệt độ Mẫu Sơn sáng nay là −1 1/2 °C. Bạn Lan đổi ra phân số: −1 1/2 = −1 + 1/2 = −1/2 °C. Lan đúng hay sai?', en: 'The forecast says Mau Son is −1 1/2 °C this morning. Lan turns it into a fraction: −1 1/2 = −1 + 1/2 = −1/2 °C. Is Lan right?' },
            options: [
              { text: { vi: 'Sai: −1 1/2 = −(1 + 1/2) = −3/2 °C', en: 'Wrong: −1 1/2 = −(1 + 1/2) = −3/2 °C' }, correct: true, feedback: { vi: 'Đúng. −1 1/2 là số đối của 1 1/2, nằm giữa −2 và −1 trên trục số. Còn −1/2 nằm giữa −1 và 0, ấm hơn hẳn.', en: 'Right. −1 1/2 is the opposite of 1 1/2, between −2 and −1 on the line. −1/2 sits between −1 and 0, clearly warmer.' } },
              { text: { vi: 'Đúng, hỗn số là phần nguyên cộng phần phân số', en: 'Right: a mixed number is the whole part plus the fraction part' }, feedback: { vi: 'Với hỗn số dương thì đúng: 1 1/2 = 1 + 1/2. Nhưng −1 1/2 là số đối của 1 1/2, nên dấu trừ áp cho cả hai phần: −(1 + 1/2).', en: 'That holds for a positive mixed number: 1 1/2 = 1 + 1/2. But −1 1/2 is the opposite of 1 1/2, so the minus covers both parts: −(1 + 1/2).' } },
              { text: { vi: 'Sai: phải nhân hai phần, −1 × 1/2', en: 'Wrong: multiply the parts, −1 × 1/2' }, feedback: { vi: 'Giữa hai phần của hỗn số không có phép nhân. Vả lại −1 × 1/2 vẫn ra −1/2, cùng kết quả sai của Lan.', en: 'There is no multiplication between the parts of a mixed number. Besides, −1 × 1/2 is still −1/2, Lan\'s same wrong result.' } },
              { text: { vi: 'Sai: phải là −11/2 °C', en: 'Wrong: it is −11/2 °C' }, feedback: { vi: 'Ghép chữ số 1 và 1 thành 11 là sai. −11/2 = −5,5 °C, lạnh hơn bản tin rất nhiều.', en: 'Joining the digits 1 and 1 into 11 is wrong. −11/2 = −5.5 °C, far colder than the forecast.' } }
            ],
            explain: { vi: 'Hỗn số âm là số đối của hỗn số dương: −1 1/2 = −(1 + 1/2) = −3/2 = −1,5.', en: 'A negative mixed number is the opposite of the positive one: −1 1/2 = −(1 + 1/2) = −3/2 = −1.5.' } },

          { id: 'a-cups', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Một bình có 3/2 lít nước. Con rót đầy các cốc, mỗi cốc đúng 1/4 lít. Rót được bao nhiêu cốc?', en: 'A jug holds 3/2 litres of water. You fill cups holding exactly 1/4 litre each. How many cups can you fill?' },
            answer: 6, tolerance: 0, unit: { vi: 'cốc', en: 'cups' },
            commonErrors: [
              { value: 0.375, feedback: { vi: 'Con nhân 3/2 × 1/4 = 3/8. Nhưng muốn biết có bao nhiêu cốc 1/4 lít trong 3/2 lít thì phải chia: 3/2 : 1/4.', en: 'You multiplied 3/2 × 1/4 = 3/8. But "how many 1/4 cups fit in 3/2" is division: 3/2 : 1/4.' } },
              { value: 1.25, feedback: { vi: 'Con trừ 3/2 − 1/4 = 5/4. Phép trừ chỉ cho phần còn lại sau **một** cốc. Muốn đếm số cốc thì phải chia.', en: 'You subtracted 3/2 - 1/4 = 5/4. Subtraction gives what is left after ONE cup; to count cups you divide.' } }
            ],
            wrongFeedback: { vi: 'Số cốc = 3/2 : 1/4 = 3/2 × 4 = 6. Chia cho 1/4 là nhân với nghịch đảo 4.', en: 'Cups = 3/2 : 1/4 = 3/2 × 4 = 6. Dividing by 1/4 is multiplying by its reciprocal 4.' },
            explain: { vi: '3/2 : 1/4 = 3/2 × 4/1 = 12/4 = 6 cốc. Mỗi lít có 4 cốc 1/4, nên 1,5 lít có 6 cốc.', en: '3/2 : 1/4 = 3/2 × 4/1 = 12/4 = 6 cups. One litre fills four cups of 1/4 litre each, so 1.5 litres fills six.' } }
        ],
        mission: { vi: 'Con hỏi bố mẹ nhiệt độ ngăn mát và ngăn đá của tủ lạnh nhà mình (thường khoảng 4°C và −18°C). Con vẽ đoạn trục số từ −25 đến 10 trên giấy (mở rộng nếu cần) và đặt hai nhiệt độ đó lên. Sau đó con tính xem ngăn mát ấm hơn ngăn đá bao nhiêu độ (4 − (−18)). Nếu ngăn đá giảm thêm 3°C thì nhiệt độ mới là bao nhiêu (−18 − 3)? Con ghi kết quả, rồi nhờ bố mẹ kiểm tra bằng nhiệt kế tủ lạnh nếu nhà có.', en: 'Ask your parents for the fridge and freezer temperatures at home (often about 4°C and -18°C). Draw the number line from -25 to 10 on paper (extend it if needed) and place both temperatures. Then work out: how much warmer is the fridge than the freezer (4 - (-18))? If the freezer drops 3°C more, what is the new temperature (-18 - 3)? Write the results and check with the fridge thermometer if there is one.' }
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'def', front: { vi: 'Số hữu tỉ là gì? Lấy ví dụ một số nguyên và một phân số cũng là số hữu tỉ.', en: 'What is a rational number? Show that an integer and a fraction are both rational.' },
            back: { vi: 'Số viết được dạng a/b với a, b nguyên, b khác 0. Ví dụ −2 = −2/1 và 3/4 đều là số hữu tỉ.', en: 'A number writable as a/b with integers a, b and b not 0. E.g. -2 = -2/1 and 3/4 are both rational.' } },
          { id: 'place', front: { vi: 'Đặt số −3/2 lên trục số thế nào?', en: 'How do you place -3/2 on the number line?' },
            back: { vi: 'Chia mỗi đơn vị làm 2 phần, rồi đi 3 phần về bên trái từ 0. Điểm đó rơi giữa −2 và −1 (là −1,5).', en: 'Cut each unit into 2 parts, step 3 parts left from 0: the point lands between -2 and -1 (-1.5).' } },
          { id: 'opposite', front: { vi: 'Số đối của a là gì? Hai điểm a và số đối nằm thế nào trên trục số?', en: 'What is the opposite of a? How do a and its opposite sit on the line?' },
            back: { vi: 'Số đối của a là −a. Nếu a ≠ 0 thì hai điểm ở hai phía của 0 và cách 0 bằng nhau. Số đối của 0 là 0. Luôn có a + (−a) = 0.', en: 'The opposite of a is -a; if a ≠ 0, the points lie on opposite sides of 0 at equal distance. The opposite of 0 is 0. Always a + (-a) = 0.' } },
          { id: 'compare', front: { vi: 'So sánh hai số hữu tỉ thế nào?', en: 'How do you compare two rational numbers?' },
            back: { vi: 'Quy đồng về cùng mẫu dương rồi so tử số. Hoặc nhìn trên trục số, điểm bên phải thì lớn hơn.', en: 'Write with a common positive denominator and compare numerators; or read the line: the right point is greater.' } },
          { id: 'myth-neg', front: { vi: 'Câu sau đúng hay sai? "−5 lớn hơn −2 vì 5 lớn hơn 2."', en: 'True or false: "-5 is greater than -2 because 5 is greater than 2."' },
            back: { vi: 'Sai. Nợ 5 nghìn thì nghèo hơn nợ 2 nghìn, và −5 nằm bên trái −2 nên −5 < −2.', en: 'False. Owing 5 thousand is poorer than owing 2; -5 lies left of -2, so -5 < -2.' } },
          { id: 'add-why', front: { vi: 'Vì sao cộng phân số phải quy đồng mẫu?', en: 'Why must adding fractions use a common denominator?' },
            back: { vi: 'Có cùng cỡ miếng thì mới đếm gộp được, ví dụ 1/2 + 1/3 = 3/6 + 2/6 = 5/6.', en: 'Only same-size pieces can be tallied: 1/2 + 1/3 = 3/6 + 2/6 = 5/6.' } },
          { id: 'myth-add', front: { vi: 'Câu sau đúng hay sai? "1/2 + 1/3 = 2/5."', en: 'True or false: "1/2 + 1/3 = 2/5."' },
            back: { vi: 'Sai. Cộng thêm một lượng dương thì số phải tăng, mà 2/5 < 1/2. Kết quả đúng là 5/6 sau khi quy đồng.', en: 'False. Adding a positive must grow, but 2/5 < 1/2. Correct is 5/6 after a common denominator.' } },
          { id: 'mult-div', front: { vi: 'Nhân và chia số hữu tỉ làm thế nào?', en: 'The rules for multiplying and dividing rationals?' },
            back: { vi: 'Nhân thì nhân hai tử số và nhân hai mẫu số. Chia cho số khác 0 thì nhân với số nghịch đảo của số chia. Không được chia cho 0.', en: 'Multiply the numerators and multiply the denominators. To divide by a nonzero number, multiply by its reciprocal. You cannot divide by 0.' } },
          { id: 'link', front: { vi: 'Phân số đã học ở lớp 4 giúp gì cho bài số hữu tỉ?', en: 'How do the fractions you learned in grade 4 help with rational numbers?' },
            back: { vi: 'Lớp 4 cho con phân số với tử số, mẫu số. Bài này thêm dấu âm, đặt số lên trục số và dạy cộng trừ nhân chia có dấu.', en: 'Grade 4 gave you fractions with a numerator and a denominator; this lesson adds signs, places them on the line and teaches signed operations.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("m7-rational", {
 "figures": {
  "p-error": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M118,76 L118,28 A48,48 0 0 1 118,124 Z\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"2\"/><path d=\"M118,76 L118,124 A48,48 0 0 1 118,28 Z\" fill=\"#e2e8f0\" stroke=\"#ffffff\" stroke-width=\"2\"/><text x=\"196\" y=\"84\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">+</text><path d=\"M274,76 L274,28 A48,48 0 0 1 315.6,100 Z\" fill=\"#059669\" stroke=\"#ffffff\" stroke-width=\"2\"/><path d=\"M274,76 L315.6,100 A48,48 0 1 1 274,28 Z\" fill=\"#e2e8f0\" stroke=\"#ffffff\" stroke-width=\"2\"/><rect x=\"52\" y=\"142\" width=\"296\" height=\"58\" rx=\"12\" fill=\"#fff7ed\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"200\" y=\"179\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">1/2 + 1/3 = 2/5 ?</text></svg>",
   "alt": {
    "vi": "Hai hình tròn tô 1/2 và 1/3 kèm lời Mai hỏi 1/2 + 1/3 bằng 2/5.",
    "en": "Two equal circles shaded 1/2 and 1/3 above Mai asking 1/2 + 1/3 = 2/5?."
   }
  },
  "p-whatif": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"28\" y1=\"128\" x2=\"364\" y2=\"128\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><polygon points=\"372,128 364,131.6 364,124.4\" fill=\"#1e293b\"/><line x1=\"70\" y1=\"118\" x2=\"70\" y2=\"138\" stroke=\"#1e293b\" stroke-width=\"2\"/><text x=\"70\" y=\"164\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">−1</text><line x1=\"130\" y1=\"118\" x2=\"130\" y2=\"138\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><text x=\"130\" y=\"164\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">−1/2</text><line x1=\"190\" y1=\"118\" x2=\"190\" y2=\"138\" stroke=\"#1e293b\" stroke-width=\"2\"/><text x=\"190\" y=\"164\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">0</text><line x1=\"310\" y1=\"118\" x2=\"310\" y2=\"138\" stroke=\"#1e293b\" stroke-width=\"2\"/><text x=\"310\" y=\"164\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">1</text><circle cx=\"130\" cy=\"128\" r=\"7\" fill=\"#dc2626\"/><line x1=\"118\" y1=\"96\" x2=\"82\" y2=\"96\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><polygon points=\"74,96 82,92.4 82,99.6\" fill=\"#2563eb\"/><line x1=\"142\" y1=\"96\" x2=\"178\" y2=\"96\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><polygon points=\"186,96 178,99.6 178,92.4\" fill=\"#ea580c\"/><text x=\"96\" y=\"82\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#2563eb\">?</text><text x=\"164\" y=\"82\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Trục số có vạch −1, −1/2, 0, 1 với chấm đỏ tại −1/2 và hai mũi tên trái phải.",
    "en": "Number line marked -1, -1/2, 0, 1 with red dot at -1/2 and left/right question arrows."
   }
  },
  "p-temp": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"116\" y=\"24\" width=\"24\" height=\"162\" rx=\"12\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"2\"/><circle cx=\"128\" cy=\"186\" r=\"18\" fill=\"#2563eb\"/><rect x=\"122\" y=\"128\" width=\"12\" height=\"54\" fill=\"#2563eb\"/><line x1=\"108\" y1=\"48\" x2=\"122\" y2=\"48\" stroke=\"#1e293b\" stroke-width=\"2\"/><text x=\"76\" y=\"54\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">5°C</text><line x1=\"108\" y1=\"98\" x2=\"122\" y2=\"98\" stroke=\"#1e293b\" stroke-width=\"2\"/><text x=\"76\" y=\"104\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">0°C</text><line x1=\"108\" y1=\"128\" x2=\"122\" y2=\"128\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"74\" y=\"134\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">−3°C</text><line x1=\"108\" y1=\"148\" x2=\"122\" y2=\"148\" stroke=\"#1e293b\" stroke-width=\"2\"/><text x=\"74\" y=\"158\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">−5°C</text><circle cx=\"128\" cy=\"128\" r=\"6\" fill=\"#dc2626\"/><line x1=\"188\" y1=\"128\" x2=\"188\" y2=\"86\" stroke=\"#ea580c\" stroke-width=\"3.5\"/><polygon points=\"188,78 191.6,86 184.4,86\" fill=\"#ea580c\"/><text x=\"284\" y=\"108\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">+5°C → ?</text></svg>",
   "alt": {
    "vi": "Nhiệt kế đứng có vạch −5, −3, 0, 5 độ C với mũi tên tăng thêm 5 độ C.",
    "en": "Vertical thermometer marked -5, -3, 0, 5 C with an upward arrow labeled +5 C -> ?."
   }
  },
  "p-water": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"126\" y1=\"24\" x2=\"126\" y2=\"196\" stroke=\"#0284c7\" stroke-width=\"4\"/><line x1=\"108\" y1=\"74\" x2=\"144\" y2=\"74\" stroke=\"#1e293b\" stroke-width=\"3\"/><text x=\"66\" y=\"80\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">0 m</text><line x1=\"108\" y1=\"158\" x2=\"144\" y2=\"158\" stroke=\"#2563eb\" stroke-width=\"3\"/><text x=\"58\" y=\"164\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">−1,25 m</text><line x1=\"182\" y1=\"158\" x2=\"182\" y2=\"105\" stroke=\"#059669\" stroke-width=\"3.5\"/><polygon points=\"182,96 186.1,105 178,105\" fill=\"#059669\"/><text x=\"286\" y=\"128\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#dc2626\">+ 3/4 m → ?</text></svg>",
   "alt": {
    "vi": "Thước đo mực nước đứng từ −1,25 m dâng lên thêm 3/4 m kèm chấm hỏi.",
    "en": "Vertical water gauge rising by +3/4 m from -1.25 m relative to 0 m mark."
   }
  },
  "p-sign": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"20\" y=\"48\" width=\"360\" height=\"124\" rx=\"14\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"200\" y=\"118\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">(−2/3) × (−3/4) = −1/2 ?</text></svg>",
   "alt": {
    "vi": "Thẻ phép nhân (−2/3) × (−3/4) = −1/2 ?.",
    "en": "Card showing (-2/3) × (-3/4) = -1/2 ?."
   }
  },
  "a-flood": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"114\" y=\"24\" width=\"24\" height=\"172\" rx=\"6\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2.5\"/><line x1=\"100\" y1=\"92\" x2=\"152\" y2=\"92\" stroke=\"#1e293b\" stroke-width=\"3\"/><text x=\"64\" y=\"98\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">0 m</text><line x1=\"100\" y1=\"146\" x2=\"152\" y2=\"146\" stroke=\"#2563eb\" stroke-width=\"3\"/><text x=\"56\" y=\"152\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">−1/2 m</text><line x1=\"188\" y1=\"146\" x2=\"188\" y2=\"69\" stroke=\"#0284c7\" stroke-width=\"3.5\"/><polygon points=\"188,60 192.1,69 184,69\" fill=\"#0284c7\"/><text x=\"286\" y=\"108\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#dc2626\">+3/4 m → ?</text></svg>",
   "alt": {
    "vi": "Cột đo mực nước sông: vạch chuẩn 0 m, mức đầu −1/2 m dâng thêm 3/4 m.",
    "en": "River water pole showing 0 m mark, initial -1/2 m rising by +3/4 m to question mark."
   }
  }
 },
 "cards": {
  "place": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"20\" y1=\"110\" x2=\"372\" y2=\"110\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><polygon points=\"380,110 372,113.6 372,106.4\" fill=\"#1e293b\"/><circle cx=\"60\" cy=\"110\" r=\"6\" fill=\"#2563eb\"/><text x=\"60\" y=\"148\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">−3/2</text><circle cx=\"150\" cy=\"110\" r=\"6\" fill=\"#2563eb\"/><text x=\"150\" y=\"148\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">−1/2</text><circle cx=\"195\" cy=\"110\" r=\"6\" fill=\"#1e293b\"/><text x=\"195\" y=\"148\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">0</text><circle cx=\"240\" cy=\"110\" r=\"6\" fill=\"#2563eb\"/><text x=\"240\" y=\"148\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">1/2</text><circle cx=\"330\" cy=\"110\" r=\"6\" fill=\"#2563eb\"/><text x=\"330\" y=\"148\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">3/2</text></svg>",
   "alt": {
    "vi": "Trục số chia mỗi đơn vị làm hai phần, chấm nổi bật −3/2, −1/2, 0, 1/2, 3/2.",
    "en": "Number line divided in halves highlighting -3/2, -1/2, 0, 1/2, and 3/2."
   }
  },
  "opposite": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"26\" y1=\"134\" x2=\"366\" y2=\"134\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><polygon points=\"374,134 366,137.6 366,130.4\" fill=\"#1e293b\"/><circle cx=\"200\" cy=\"134\" r=\"6\" fill=\"#1e293b\"/><text x=\"200\" y=\"166\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">0</text><circle cx=\"96\" cy=\"134\" r=\"6\" fill=\"#dc2626\"/><text x=\"96\" y=\"166\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">−3/4</text><circle cx=\"304\" cy=\"134\" r=\"6\" fill=\"#2563eb\"/><text x=\"304\" y=\"166\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">3/4</text><path d=\"M200,126 Q148,76 96,126\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><path d=\"M200,126 Q252,76 304,126\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"38\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Hai số đối nhau</text><text class=\"en\" x=\"200\" y=\"57\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">Opposite numbers</text></g></svg>",
   "alt": {
    "vi": "Trục số có 0 ở giữa, hai cung đối xứng nối tới −3/4 và 3/4.",
    "en": "Number line centered at 0 with symmetric arcs to -3/4 and 3/4."
   }
  },
  "compare": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"26\" y1=\"128\" x2=\"366\" y2=\"128\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><polygon points=\"374,128 366,131.6 366,124.4\" fill=\"#1e293b\"/><circle cx=\"60\" cy=\"128\" r=\"6\" fill=\"#2563eb\"/><text x=\"60\" y=\"162\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">−2</text><circle cx=\"210\" cy=\"128\" r=\"6\" fill=\"#2563eb\"/><text x=\"210\" y=\"162\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">−1/2</text><circle cx=\"260\" cy=\"128\" r=\"6\" fill=\"#2563eb\"/><text x=\"260\" y=\"162\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">0</text><circle cx=\"310\" cy=\"128\" r=\"6\" fill=\"#2563eb\"/><text x=\"310\" y=\"162\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">1/2</text><line x1=\"90\" y1=\"84\" x2=\"302\" y2=\"84\" stroke=\"#059669\" stroke-width=\"3\"/><polygon points=\"310,84 302,87.6 302,80.4\" fill=\"#059669\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"36\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#059669\">Nhỏ hơn &lt; Lớn hơn</text><text class=\"en\" x=\"200\" y=\"55\" text-anchor=\"middle\" font-size=\"14\" fill=\"#059669\">Smaller &lt; Larger</text></g></svg>",
   "alt": {
    "vi": "Trục số ngang tăng từ trái sang phải với các điểm −2, −1/2, 0, 1/2.",
    "en": "Horizontal number line increasing left to right marking -2 < -1/2 < 0 < 1/2."
   }
  },
  "add-why": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"26\" y=\"30\" width=\"30\" height=\"32\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"56\" y=\"30\" width=\"30\" height=\"32\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"86\" y=\"30\" width=\"30\" height=\"32\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"116\" y=\"30\" width=\"30\" height=\"32\" fill=\"#e2e8f0\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"146\" y=\"30\" width=\"30\" height=\"32\" fill=\"#e2e8f0\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"176\" y=\"30\" width=\"30\" height=\"32\" fill=\"#e2e8f0\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"296\" y=\"54\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" fill=\"#2563eb\">1/2 = 3/6</text><rect x=\"26\" y=\"90\" width=\"30\" height=\"32\" fill=\"#ea580c\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"56\" y=\"90\" width=\"30\" height=\"32\" fill=\"#ea580c\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"86\" y=\"90\" width=\"30\" height=\"32\" fill=\"#e2e8f0\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"116\" y=\"90\" width=\"30\" height=\"32\" fill=\"#e2e8f0\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"146\" y=\"90\" width=\"30\" height=\"32\" fill=\"#e2e8f0\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"176\" y=\"90\" width=\"30\" height=\"32\" fill=\"#e2e8f0\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"296\" y=\"114\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" fill=\"#ea580c\">1/3 = 2/6</text><rect x=\"26\" y=\"150\" width=\"30\" height=\"32\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"56\" y=\"150\" width=\"30\" height=\"32\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"86\" y=\"150\" width=\"30\" height=\"32\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"116\" y=\"150\" width=\"30\" height=\"32\" fill=\"#ea580c\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"146\" y=\"150\" width=\"30\" height=\"32\" fill=\"#ea580c\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"176\" y=\"150\" width=\"30\" height=\"32\" fill=\"#e2e8f0\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"296\" y=\"174\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#059669\">= 5/6</text></svg>",
   "alt": {
    "vi": "Hai thanh 1/2 đổi thành 3/6 và 1/3 đổi thành 2/6 ghép lại thành 5/6.",
    "en": "Fraction bars showing 1/2 as 3/6 and 1/3 as 2/6 combined into 5/6."
   }
  }
 },
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "connect",
  "prompt": {
   "vi": "Nhiệt kế ngoài trời ở Sa Pa chỉ −4°C, còn ở Mẫu Sơn chỉ −1,5°C. Trên trục số và trong thực tế, nơi nào lạnh hơn? Vì sao số có phần chữ số lớn hơn lại nhỏ hơn?",
   "en": "A thermometer reads −4°C in Sa Pa and −1.5°C in Mau Son. On the number line and in real life, which place is colder? Why is the number with the larger digit actually smaller?"
  },
  "points": [
   {
    "vi": "Sa Pa (−4°C) lạnh hơn Mẫu Sơn (−1,5°C) vì −4 < −1,5.",
    "en": "Sa Pa (−4°C) is colder than Mau Son (−1.5°C) because −4 < −1.5."
   },
   {
    "vi": "Trên trục số, điểm −4 nằm bên trái điểm −1,5 (xa 0 hơn về phía âm).",
    "en": "On the number line, −4 lies to the left of −1.5 (further from 0 on the negative side)."
   },
   {
    "vi": "Với hai số âm, số nào xa 0 hơn thì càng nhỏ hơn (dưới 0 độ càng sâu thì càng lạnh).",
    "en": "Between two negative numbers, the one further from 0 is smaller (further below zero means colder)."
   }
  ],
  "model": {
   "vi": "Sa Pa (−4°C) lạnh hơn Mẫu Sơn (−1,5°C). Trên trục số, −4 nằm xa số 0 về phía âm hơn nên nằm bên trái −1,5, suy ra −4 < −1,5. Giống như nhiệt độ càng tụt sâu dưới 0°C thì trời càng lạnh hơn.",
   "en": "Sa Pa (−4°C) is colder than Mau Son (−1.5°C). On the number line, −4 is further left from 0 than −1.5, so −4 < −1.5. Just like temperature, the further below 0°C it drops, the colder it gets."
  },
  "explain": {
   "vi": "Trên trục số nằm ngang, số nằm bên trái luôn nhỏ hơn số nằm bên phải.",
   "en": "On a horizontal number line, a number to the left is always smaller than one to the right."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"200\" y1=\"28\" x2=\"200\" y2=\"66\" stroke=\"#38bdf8\" stroke-width=\"3\"/><line x1=\"181\" y1=\"47\" x2=\"219\" y2=\"47\" stroke=\"#38bdf8\" stroke-width=\"3\"/><line x1=\"187\" y1=\"34\" x2=\"213\" y2=\"60\" stroke=\"#38bdf8\" stroke-width=\"2.5\"/><line x1=\"213\" y1=\"34\" x2=\"187\" y2=\"60\" stroke=\"#38bdf8\" stroke-width=\"2.5\"/><line x1=\"24\" y1=\"134\" x2=\"368\" y2=\"134\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><polygon points=\"376,134 368,137.6 368,130.4\" fill=\"#1e293b\"/><circle cx=\"64\" cy=\"134\" r=\"6\" fill=\"#2563eb\"/><text x=\"64\" y=\"170\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">−4</text><circle cx=\"194\" cy=\"134\" r=\"6\" fill=\"#2563eb\"/><text x=\"194\" y=\"170\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">−2</text><circle cx=\"227\" cy=\"134\" r=\"6\" fill=\"#2563eb\"/><text x=\"232\" y=\"170\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">−1,5</text><circle cx=\"324\" cy=\"134\" r=\"6\" fill=\"#2563eb\"/><text x=\"324\" y=\"170\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">0</text></svg>",
   "alt": {
    "vi": "Trục số ngang đánh dấu −4, −2, −1,5, 0 kèm biểu tượng bông tuyết nhỏ.",
    "en": "Horizontal number line marked -4, -2, -1.5, 0 with a small snowflake above."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
