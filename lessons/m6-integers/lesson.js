/* [Opus] m6-integers - lesson: integers, adding and subtracting integers (Toan 6 KNTT, Bai 13-14).
 * Original content and figures; the textbook is used only for scope, order and terminology.
 * Colour code: BLUE = first number / start, GREEN = move in the positive direction, RED = move in the negative direction.
 * Every number line is drawn to scale: one unit = the same number of pixels on the whole line, ticks at every integer.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', BLUE = '#2563eb', ORANGE = '#ea580c', GREEN = '#15803d', MUTED = '#64748b', RED = '#dc2626', PURPLE = '#7c3aed';
  var M = '−';

  function r1(v) { return Math.round(v * 10) / 10; }
  function f(n) { return n < 0 ? M + (-n) : String(n); }
  function ln(x1, y1, x2, y2, color, w, dash) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + (w || 3) + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
  }
  function dot(x, y, r, color) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 5) + '" fill="' + (color || INK) + '"/>'; }
  function ring(x, y, r, color) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + color + '" stroke-width="3.5"/>'; }
  function L(x, y, s, color, size, anchor) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 21) + '" font-weight="800" fill="' + (color || INK) + '" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + s + '</text>';
  }
  function box(x, y, w, h, fill, stroke, sw) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (sw || 2.5) + '"/>';
  }
  function pic(inner, h) { h = h || 220; return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>'; }
  function arrowR(x1, y1, x2, y2, color, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), hd = function (d) { return r1(x2 - 14 * Math.cos(a + d)) + ',' + r1(y2 - 14 * Math.sin(a + d)); };
    return '<path d="M' + r1(x1) + ',' + r1(y1) + ' L' + r1(x2) + ',' + r1(y2) + ' M' + hd(0.5) + ' L' + r1(x2) + ',' + r1(y2) + ' L' + hd(-0.5) + '" fill="none" stroke="' + (color || MUTED) + '" stroke-width="' + (w || 4) + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  /** Number line from v0 to v1 drawn from x0 to x1 at height y, a tick at every integer (to scale).
   *  o.labels: array of values to label (default: all; where a unit is under 34 px the numbers would touch, so only some are written); o.ray: start exactly at v0 (a ray, no left overhang). */
  function nl(x0, x1, y, v0, v1, o) {
    o = o || {};
    var X = function (v) { return r1(x0 + (v - v0) * (x1 - x0) / (v1 - v0)); }, s = '';
    s += ln(o.ray ? x0 : x0 - 14, y, x1 + 16, y, INK, 3.5) + '<path d="M' + (x1 + 26) + ',' + y + ' l-11,-6 l0,12 z" fill="' + INK + '"/>';
    for (var v = v0; v <= v1; v++) {
      var z = v === 0;
      s += ln(X(v), y - (z ? 11 : 8), X(v), y + (z ? 11 : 8), INK, z ? 3.5 : 2.5);
      if (!o.labels || o.labels.indexOf(v) >= 0) s += L(X(v), y + 32, f(v), INK);
    }
    return { s: s, X: X };
  }
  /** A move on the number line from a to b, drawn as an arrow at height y with a dashed drop line to the axis at b.
   *  at: the value the label sits over (default: the middle), moved when a dashed line of the next arrow would cross it. */
  function mv(n, a, b, y, axisY, color, label, at) {
    var s = arrowR(n.X(a), y, n.X(b), y, color);
    s += ln(n.X(b), y + 6, n.X(b), axisY - 12, MUTED, 2, '4 4');
    if (label) s += L(at === undefined ? r1((n.X(a) + n.X(b)) / 2) : n.X(at), y - 9, label, color);
    return s;
  }
  function coin(x, y, color, dashed) {
    return '<circle cx="' + x + '" cy="' + y + '" r="17" fill="' + (dashed ? '#fff' : color) + '" stroke="' + color + '" stroke-width="3"' + (dashed ? ' stroke-dasharray="5 4"' : '') + '/>' +
      '<text x="' + x + '" y="' + (y + 7) + '" text-anchor="middle" font-size="21" font-weight="800" fill="' + (dashed ? color : '#fff') + '">10</text>';
  }
  function plane(x, y) {
    return '<g fill="#e2e8f0" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round">' +
      '<path d="M' + (x - 44) + ',' + y + ' Q' + (x - 40) + ',' + (y - 9) + ' ' + (x - 20) + ',' + (y - 8) + ' L' + (x + 34) + ',' + (y - 6) + ' Q' + (x + 48) + ',' + (y - 2) + ' ' + (x + 34) + ',' + (y + 6) + ' L' + (x - 36) + ',' + (y + 6) + ' Z"/>' +
      '<path d="M' + (x - 4) + ',' + (y - 2) + ' L' + (x - 22) + ',' + (y + 20) + ' L' + (x - 10) + ',' + (y + 20) + ' L' + (x + 14) + ',' + (y - 2) + ' Z"/>' +
      '<path d="M' + (x - 36) + ',' + (y - 6) + ' L' + (x - 46) + ',' + (y - 22) + ' L' + (x - 36) + ',' + (y - 22) + ' L' + (x - 24) + ',' + (y - 8) + ' Z"/></g>';
  }
  function sub(x, y, ghost) {
    var st = ghost ? ' stroke-dasharray="6 5" fill="none"' : ' fill="#facc15"';
    return '<g stroke="' + INK + '" stroke-width="2.5"' + (ghost ? '' : '') + '>' +
      '<rect x="' + (x - 8) + '" y="' + (y - 22) + '" width="18" height="12" rx="3"' + st + '/>' +
      '<ellipse cx="' + x + '" cy="' + y + '" rx="40" ry="12"' + st + '/>' +
      (ghost ? '' : '<circle cx="' + (x - 18) + '" cy="' + y + '" r="3.5" fill="#fff"/><circle cx="' + (x - 4) + '" cy="' + y + '" r="3.5" fill="#fff"/><circle cx="' + (x + 10) + '" cy="' + y + '" r="3.5" fill="#fff"/>') + '</g>';
  }

  /* ---------- Hook: a thermometer at −1 °C that gets 4 °C colder (the arrow only shows the direction, never the end) ---------- */
  var figHook = (function () {
    var s = '', TX = 110;
    function y(v) { return 114 - 13 * v; }          // 6 °C at y = 36, −8 °C at y = 218
    s += '<rect x="' + (TX - 11) + '" y="24" width="22" height="206" rx="11" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>';
    s += '<rect x="' + (TX - 6) + '" y="' + y(-1) + '" width="12" height="' + (240 - y(-1)) + '" fill="' + RED + '"/>';
    s += '<circle cx="' + TX + '" cy="242" r="16" fill="' + RED + '" stroke="' + INK + '" stroke-width="2.5"/>';
    for (var v = -8; v <= 6; v++) {
      var big = v % 2 === 0;
      s += ln(TX - 13, y(v), TX - (big ? 27 : 21), y(v), v === 0 ? INK : MUTED, v === 0 ? 3 : 2);
      if (big) s += L(TX - 32, y(v) + 6, f(v), INK, 21, 'end');
    }
    s += L(TX + 16, 26, '°C', MUTED, 21, 'start');
    s += ln(TX + 14, y(-1), 158, y(-1), MUTED, 2, '4 4');
    s += '<path d="M146,' + y(-1) + ' V' + y(-2) + ' M139,' + (y(-2) - 6) + ' L146,' + (y(-2) + 1) + ' L153,' + (y(-2) - 6) + '" fill="none" stroke="' + BLUE + '" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>';
    [0.45, 0.2].forEach(function (o, i) { s += '<circle cx="146" cy="' + (y(-2) + 10 + 8 * i) + '" r="2.5" fill="' + BLUE + '" fill-opacity="' + o + '"/>'; });
    s += box(170, 22, 222, 236, '#ffffff', PURPLE);
    s += T(281, 56, 'Sáng: ' + f(-1) + ' °C', 'Morning: ' + f(-1) + ' °C', { size: 23, weight: 800, fill: RED });
    s += T(281, 120, 'Đêm: lạnh thêm', 'Night: colder by', { size: 23, weight: 800, fill: BLUE });
    s += L(281, 174, '4 °C', BLUE, 24);
    s += T(281, 214, 'Đêm: ? °C', 'Night: ? °C', { size: 23, weight: 800, fill: PURPLE });
    return pic(s, 272);
  })();

  /* ---------- Chain 1: negative numbers around us ---------- */
  var picTherm = (function () {
    var s = '', TX = 90;
    function y(v) { return 131 - 21.5 * v; }        // 5 °C at y = 23.5, −5 °C at y = 238.5
    s += '<rect x="30" y="' + y(0) + '" width="86" height="' + (y(-5) + 8 - y(0)) + '" fill="#dbeafe"/>';
    s += '<rect x="' + (TX - 11) + '" y="10" width="22" height="244" rx="11" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>';
    s += '<rect x="' + (TX - 6) + '" y="' + y(-4) + '" width="12" height="' + (262 - y(-4)) + '" fill="' + RED + '"/>';
    s += '<circle cx="' + TX + '" cy="264" r="15" fill="' + RED + '" stroke="' + INK + '" stroke-width="2.5"/>';
    for (var v = -5; v <= 5; v++) {
      s += ln(TX + 13, y(v), TX + 25, y(v), v === 0 ? INK : MUTED, v === 0 ? 3 : 2);
      s += L(TX + 30, y(v) + 6, f(v), v < 0 ? '#1d4ed8' : INK, 21, 'start');
    }
    s += ln(TX + 58, y(-4), 232, y(-4), MUTED, 2, '4 4');
    s += L(290, y(-4) + 10, f(-4) + ' °C', '#1d4ed8', 30);
    s += T(285, 60, 'đọc: âm 4 độ C', 'minus 4 degrees C', { size: 23, weight: 800, fill: INK });
    s += T(285, 150, 'dưới 0 °C', 'below 0 °C', { size: 23, weight: 800, fill: '#1d4ed8' });
    return pic(s, 288);
  })();

  var picHeight = (function () {
    var SEA = 122, K = 0.17, s = '';                  // 0.17 px per metre: 500 m → 85 px up, −200 m → 34 px down
    function y(m) { return r1(SEA - K * m); }
    s += '<rect x="96" y="0" width="304" height="' + SEA + '" fill="#e0f2fe"/><rect x="96" y="' + SEA + '" width="304" height="' + (215 - SEA) + '" fill="#bfdbfe"/>';
    s += '<path d="M96,' + SEA + ' q19,-6 38,0 q19,6 38,0 q19,-6 38,0 q19,6 38,0 q19,-6 38,0 q19,6 38,0 q19,-6 38,0 q19,6 38,0" fill="none" stroke="' + BLUE + '" stroke-width="3"/>';
    s += ln(96, 18, 96, 200, INK, 2.5);
    [[500, '500 m'], [0, '0 m'], [-200, f(-200) + ' m']].forEach(function (p) {
      s += ln(88, y(p[0]), 104, y(p[0]), INK, 3) + L(82, y(p[0]) + 6, p[1], p[0] < 0 ? '#1d4ed8' : INK, 21, 'end');
    });
    s += ln(106, y(500), 170, y(500), MUTED, 2, '4 4') + plane(220, y(500));
    s += ln(106, y(-200), 150, y(-200), MUTED, 2, '4 4') + sub(200, y(-200));
    s += T(306, 86, 'mực nước biển', 'sea level', { size: 23, weight: 800, fill: '#1e3a8a' });
    return pic(s, 215);
  })();

  var picMoney = (function () {
    var s = ln(200, 20, 200, 190, '#cbd5e1', 2.5);
    s += T(100, 34, 'có', 'have', { size: 23, weight: 800, fill: GREEN }) + T(300, 34, 'nợ', 'owe', { size: 23, weight: 800, fill: RED });
    for (var i = 0; i < 5; i++) s += coin(24 + 38 * i, 96, GREEN, false);
    s += coin(278, 96, RED, true) + coin(322, 96, RED, true);
    s += L(100, 165, '+50', GREEN, 30) + L(300, 165, f(-20), RED, 30);
    s += T(200, 222, 'đơn vị: nghìn đồng', 'unit: thousand dong', { size: 23, weight: 700, fill: MUTED });
    return pic(s, 260);
  })();

  var picSetZ = (function () {
    var xs = [30, 72, 118, 190, 262, 308, 356], tok = ['…', f(-2), f(-1), '0', '1', '2', '…'];
    var s = L(190, 44, 'ℤ', PURPLE, 34);
    tok.forEach(function (t, i) { s += L(xs[i], 92, t, i >= 1 && i <= 2 ? RED : (i >= 4 && i <= 5 ? GREEN : INK), 26); });
    s += '<path d="M52,106 v8 h86 v-8" fill="none" stroke="' + RED + '" stroke-width="3"/><path d="M242,106 v8 h86 v-8" fill="none" stroke="' + GREEN + '" stroke-width="3"/>';
    s += T(95, 144, 'số nguyên âm', 'negative integers', { size: 23, weight: 800, fill: RED });
    s += T(285, 144, 'số nguyên dương', 'positive integers', { size: 23, weight: 800, fill: GREEN });
    s += T(200, 206, '0: không âm, không dương', '0: neither negative nor positive', { size: 23, weight: 800, fill: MUTED });
    return pic(s, 244);
  })();

  /* ---------- Chain 2: the number line and order ---------- */
  var picAxis = (function () {
    var n = nl(40, 350, 136, -5, 5, { labels: [-4, -2, 0, 2, 4] }), s = n.s;
    s += L(n.X(0), 112, 'O', MUTED, 21);
    s += arrowR(n.X(0) + 10, 80, 360, 80, GREEN, 4) + arrowR(n.X(0) - 10, 80, 40, 80, RED, 4);
    s += T(290, 34, 'chiều dương', 'positive direction', { size: 23, weight: 800, fill: GREEN });
    s += T(104, 34, 'chiều âm', 'negative direction', { size: 23, weight: 800, fill: RED });
    s += T(200, 212, 'gốc O là điểm 0', 'origin O is the point 0', { size: 23, weight: 700, fill: MUTED });
    return pic(s, 250);
  })();

  var picCompare = (function () {
    var n = nl(40, 350, 128, -6, 1), s = n.s;
    s += dot(n.X(-5), 128, 8, RED) + dot(n.X(-2), 128, 8, ORANGE);
    s += arrowR(n.X(-2), 92, n.X(-5) + 4, 92, MUTED, 3.5) + T(r1((n.X(-2) + n.X(-5)) / 2), 50, 'nằm trước', 'comes first', { size: 23, weight: 800, fill: MUTED });
    s += L(200, 212, f(-5) + ' &lt; ' + f(-2), INK, 28);
    return pic(s, 230);
  })();

  var picZero = (function () {
    var n = nl(50, 330, 120, -3, 3), s = '<rect x="32" y="92" width="' + (n.X(0) - 32) + '" height="40" fill="#fee2e2"/><rect x="' + n.X(0) + '" y="92" width="' + (362 - n.X(0)) + '" height="40" fill="#dcfce7"/>' + n.s;
    s += dot(n.X(0), 120, 8, PURPLE) + T(105, 44, 'số âm', 'negatives', { size: 23, weight: 800, fill: RED }) + T(280, 44, 'số dương', 'positives', { size: 23, weight: 800, fill: GREEN });
    s += T(200, 198, 'số âm < 0 < số dương', 'negative < 0 < positive', { size: 23, weight: 800, fill: INK });
    return pic(s, 236);
  })();

  var picOpp = (function () {
    var n = nl(40, 350, 136, -5, 5, { labels: [-4, 0, 4] }), s = n.s;
    s += '<path d="M' + n.X(-4) + ',106 v-8 H' + n.X(0) + ' v8" fill="none" stroke="' + PURPLE + '" stroke-width="3"/><path d="M' + n.X(0) + ',106 v-8 H' + n.X(4) + ' v8" fill="none" stroke="' + PURPLE + '" stroke-width="3"/>';
    s += L(r1((n.X(-4) + n.X(0)) / 2), 90, '4', PURPLE, 21) + L(r1((n.X(4) + n.X(0)) / 2), 90, '4', PURPLE, 21);
    s += dot(n.X(-4), 136, 8, BLUE) + dot(n.X(4), 136, 8, BLUE);
    s += T(200, 34, 'cách O bằng nhau', 'same distance from O', { size: 23, weight: 800, fill: PURPLE });
    s += T(200, 212, '4 và ' + f(-4) + ' là hai số đối', '4 and ' + f(-4) + ' are opposites', { size: 23, weight: 800, fill: INK });
    return pic(s, 250);
  })();

  /* ---------- Chain 3: adding two integers with the same sign ---------- */
  var picAddPos = (function () {
    var n = nl(40, 350, 90, 0, 8, { ray: true }), s = n.s;
    s += mv(n, 0, 3, 50, 90, BLUE, '+3') + mv(n, 3, 8, 50, 90, GREEN, '+5');
    s += ring(n.X(8), 90, 10, GREEN);
    s += L(200, 168, '3 + 5 = 8', INK, 26);
    return pic(s, 186);
  })();
  var picAddNeg = (function () {
    var n = nl(40, 350, 90, -9, 1, { labels: [-8, -6, -4, -2, 0] }), s = n.s;
    s += mv(n, 0, -2, 50, 90, BLUE, f(-2)) + mv(n, -2, -8, 50, 90, RED, f(-6));
    s += ring(n.X(-8), 90, 10, RED);
    s += L(200, 168, '(' + f(-2) + ') + (' + f(-6) + ') = ' + f(-8), INK, 25);
    return pic(s, 186);
  })();
  var picParts = (function () {
    var s = L(170, 74, M, RED, 56) + L(206, 74, '8', BLUE, 56);
    s += arrowR(110, 116, 150, 86, RED, 3.5) + arrowR(262, 116, 222, 86, BLUE, 3.5);
    s += T(80, 144, 'phần dấu', 'sign part', { size: 23, weight: 800, fill: RED });
    s += T(275, 144, 'phần số tự nhiên', 'natural-number part', { size: 23, weight: 800, fill: BLUE });
    s += L(200, 212, '(' + f(-2) + ') + (' + f(-6) + ')', INK, 24);
    s += L(200, 248, '= ' + M + '(2 + 6) = ' + f(-8), INK, 24);
    return pic(s, 266);
  })();

  /* ---------- Chain 4: adding two integers with different signs ---------- */
  var picOppSum = (function () {
    var n = nl(40, 350, 136, -6, 2), s = n.s;
    s += mv(n, 0, -5, 96, 136, RED, f(-5)) + mv(n, -5, 0, 46, 136, GREEN, '+5');
    s += ring(n.X(0), 136, 10, GREEN);
    s += L(200, 212, '(' + f(-5) + ') + 5 = 0', INK, 25);
    return pic(s, 230);
  })();
  var picDiff1 = (function () {
    var n = nl(40, 350, 136, -6, 4, { labels: [-5, -2, 0, 3] }), s = n.s;
    s += mv(n, 0, -5, 96, 136, RED, f(-5), -3.5) + mv(n, -5, -2, 46, 136, GREEN, '+3');
    s += ring(n.X(-2), 136, 10, GREEN);
    s += L(200, 212, '(' + f(-5) + ') + 3 = ' + f(-2), INK, 25);
    return pic(s, 230);
  })();
  var picDiff2 = (function () {
    var n = nl(40, 350, 136, -6, 4, { labels: [-5, -2, 0, 3] }), s = n.s;
    s += mv(n, 0, -5, 96, 136, RED, f(-5)) + mv(n, -5, 3, 46, 136, GREEN, '+8');
    s += ring(n.X(3), 136, 10, GREEN);
    s += L(200, 212, '(' + f(-5) + ') + 8 = 3', INK, 25);
    return pic(s, 230);
  })();
  var picDiffRule = (function () {
    var s = '';
    s += L(200, 44, '(' + f(-5) + ') + 3 = ' + M + '(5 ' + M + ' 3) = ' + f(-2), INK, 24);
    s += L(200, 94, '(' + f(-5) + ') + 8 = 8 ' + M + ' 5 = 3', INK, 24);
    s += T(200, 148, 'số lớn trừ số nhỏ', 'bigger part minus smaller part', { size: 23, weight: 800, fill: PURPLE });
    s += T(200, 206, 'lấy dấu của phần lớn hơn', 'take the sign of the bigger part', { size: 23, weight: 800, fill: PURPLE });
    return pic(s, 244);
  })();

  /* ---------- Figure block: properties of addition ---------- */
  var figProps = (function () {
    var s = L(80, 50, '(' + f(-8) + ')', RED, 28) + L(142, 50, '+', INK, 28) + L(194, 50, '13', INK, 28) + L(246, 50, '+', INK, 28) + L(290, 50, '8', RED, 28);
    s += '<path d="M80,64 Q185,154 290,64" fill="none" stroke="' + RED + '" stroke-width="3" stroke-dasharray="7 5"/>' + L(185, 142, '0', RED, 26);
    s += L(200, 190, '= 0 + 13 = 13', GREEN, 28);
    return pic(s, 212);
  })();

  /* ---------- Chain 5: subtracting = adding the opposite ---------- */
  var picPattern = (function () {
    var rows = [[1, 2], [2, 1], [3, 0], [4, -1]], s = '';
    s += '<rect x="30" y="146" width="340" height="44" rx="10" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="2.5"/>';
    rows.forEach(function (r, i) {
      s += L(200, 44 + 44 * i, '3 ' + M + ' ' + r[0] + ' = 3 + (' + f(-r[0]) + ') = ' + f(r[1]), i === 3 ? PURPLE : INK, 24);
    });
    return pic(s, 204);
  })();
  var picSubSmall = (function () {
    var n = nl(40, 350, 136, -5, 3), s = n.s;
    s += mv(n, 0, 2, 96, 136, BLUE, '+2') + mv(n, 2, -4, 46, 136, RED, f(-6));
    s += ring(n.X(-4), 136, 10, RED);
    s += L(200, 212, '2 ' + M + ' 6 = 2 + (' + f(-6) + ') = ' + f(-4), INK, 24);
    return pic(s, 230);
  })();
  var picSubNeg = (function () {
    var n = nl(40, 350, 136, -1, 8), s = n.s;
    s += mv(n, 0, 4, 96, 136, BLUE, '+4') + mv(n, 4, 6, 46, 136, GREEN, '+2');
    s += ring(n.X(6), 136, 10, GREEN);
    s += L(200, 212, '4 ' + M + ' (' + f(-2) + ') = 4 + 2 = 6', INK, 24);
    return pic(s, 230);
  })();
  var picSubRule = (function () {
    var s = L(200, 56, 'a ' + M + ' b = a + (' + M + 'b)', PURPLE, 34);
    s += T(200, 112, 'trừ b là cộng số đối của b', 'subtract b = add the opposite of b', { size: 23, weight: 800, fill: INK });
    s += T(200, 174, 'số đối của ' + f(-2) + ' là 2', 'the opposite of ' + f(-2) + ' is 2', { size: 23, weight: 800, fill: GREEN });
    return pic(s, 212);
  })();

  /* ---------- Summary map: 400 wide, four rows (number line on the left, words on the right) ---------- */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 696" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="696" rx="16" fill="#f8fafc"/>';
    s += '<path d="M200,110 V584" stroke="#94a3b8" stroke-width="3" fill="none"/>';
    function row(i, stroke, line, eq, vi, en, ink) {
      var y = 124 + 114 * i;
      return '<rect x="10" y="' + y + '" width="380" height="102" rx="16" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>' + line(y + 58) +
        L(286, y + 32, eq, INK, 21) + T(286, y + 64, vi, en, { size: 23, weight: 800, fill: ink });
    }
    s += box(50, 10, 300, 100, '#ede9fe', PURPLE, 3.5);
    s += T(200, 40, 'SỐ NGUYÊN ℤ', 'INTEGERS ℤ', { size: 23, weight: 800, fill: '#4c1d95' });
    s += L(200, 96, '…; ' + f(-2) + '; ' + f(-1) + '; 0; 1; 2; …', INK, 21);
    s += row(0, BLUE, function (y) { var a = nl(36, 140, y, -6, 1, { labels: [-5, -2, 0] }); return a.s + dot(a.X(-5), y, 6, RED) + dot(a.X(-2), y, 6, ORANGE); },
      f(-5) + ' &lt; ' + f(-2), 'Trái: nhỏ hơn', 'Left is smaller', '#1d4ed8');
    s += row(1, PURPLE, function (y) { var b = nl(36, 140, y, -5, 5, { labels: [-4, 0, 4] }); return b.s + dot(b.X(-4), y, 6, BLUE) + dot(b.X(4), y, 6, BLUE); },
      '4 + (' + f(-4) + ') = 0', 'Hai số đối', 'Opposites', '#4c1d95');
    s += row(2, ORANGE, function (y) { var c = nl(36, 140, y, -9, 0, { labels: [-8, 0] }); return c.s + mv(c, 0, -2, y - 27, y, BLUE) + mv(c, -2, -8, y - 27, y, RED); },
      '(' + f(-2) + ') + (' + f(-6) + ') = ' + f(-8), 'Cùng dấu: cộng', 'Same signs: add', '#c2410c');
    s += row(3, ORANGE, function (y) { var d = nl(36, 140, y, -6, 4, { labels: [-5, 0, 3] }); return d.s + mv(d, 0, -5, y - 23, y, RED) + mv(d, -5, 3, y - 40, y, GREEN); },
      '(' + f(-5) + ') + 8 = 3', 'Khác dấu: trừ', 'Different: subtract', '#c2410c');
    s += box(10, 580, 380, 106, '#fff', PURPLE, 3);
    s += L(200, 616, 'a ' + M + ' b = a + (' + M + 'b)', PURPLE, 26);
    s += T(200, 648, 'Trừ là cộng với số đối', 'Subtracting = adding the opposite', { size: 23, weight: 800, fill: INK });
    return s + '</svg>';
  })();

  /* ---------- a-sub: a submarine 150 m below sea level dives 60 m deeper (vertical scale 0.8 px per metre) ---------- */
  var figSub = (function () {
    var SEA = 60, K = 0.8, s = '';
    function y(m) { return r1(SEA - K * m); }
    s += '<rect x="80" y="0" width="320" height="' + SEA + '" fill="#e0f2fe"/><rect x="80" y="' + SEA + '" width="320" height="' + (250 - SEA) + '" fill="#bfdbfe"/>';
    s += ln(80, SEA, 400, SEA, BLUE, 3);
    s += T(275, 27, 'mực nước biển: 0 m', 'sea level: 0 m', { size: 23, weight: 800, fill: '#1e3a8a' });
    s += ln(80, SEA, 80, 236, INK, 2.5);
    [0, -50, -100, -150, -200].forEach(function (m) { s += ln(72, y(m), 88, y(m), INK, 2.5) + L(66, y(m) + 6, f(m), INK, 21, 'end'); });
    s += ln(88, y(-150), 126, y(-150), MUTED, 2, '4 4') + sub(170, y(-150));
    s += sub(170, y(-210), true) + L(170, y(-210) + 8, '?', PURPLE, 23);
    s += arrowR(222, y(-150), 222, y(-210), RED, 4.5);
    s += T(310, r1((y(-150) + y(-210)) / 2) - 26, 'lặn thêm', 'dives', { size: 23, weight: 800, fill: RED }) + L(310, r1((y(-150) + y(-210)) / 2) + 26, '60 m', RED, 23);
    return pic(s, 250);
  })();

  /* ---------- Apply: a fridge, the sea, a building with a basement; no numbers ---------- */
  var figAround = (function () {
    var K = '#475569', B2 = '#1d4ed8', O = '#c2410c';
    function rc(x, y, w, h, fill, stroke, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>'; }
    var s = rc(34, 22, 72, 122, '#e0f2fe', B2, 10) + ln(34, 64, 106, 64, B2) + ln(92, 34, 92, 52, B2, 5) + ln(92, 78, 92, 106, B2, 5);
    [0, 1, 2].forEach(function (i) { var a = i * Math.PI / 3, x = 11 * Math.cos(a), y = 11 * Math.sin(a); s += ln(r1(62 - x), r1(43 - y), r1(62 + x), r1(43 + y), '#0284c7', 3); });
    s += rc(146, 62, 108, 82, '#bfdbfe', B2, 6) + sub(200, 110);
    s += rc(304, 22, 60, 72, '#fef3c7', O, 2);
    [0, 1, 2, 3].forEach(function (i) { s += rc(314 + (i % 2) * 24, 32 + Math.floor(i / 2) * 30, 14, 18, '#fff', O, 2); });
    s += rc(304, 94, 60, 50, '#d6d3d1', K, 2) + ln(286, 94, 384, 94, '#78350f', 5);
    [['tủ lạnh', 'fridge', 70, B2], ['dưới biển', 'under the sea', 200, B2], ['tầng hầm', 'basement', 328, O]].forEach(function (t) { s += T(t[2], 176, t[0], t[1], { size: 23, weight: 800, fill: t[3] }); });
    return pic(s, 216);
  })();

  KL.registerLesson({
    id: 'm6-integers',
    version: 4,
    minutes: 32,
    summary: { vi: 'Vì sao −5 lại nhỏ hơn −2, và vì sao 2 − 6 vẫn tính được? Con ếch nhảy trên trục số sẽ chỉ cho con.', en: 'Why is −5 less than −2, and why can you still work out 2 − 6? A frog hopping on the number line shows you.' },

    terms: [
      { vi: 'số nguyên âm', en: 'negative integer', note: { vi: 'các số −1; −2; −3; …', en: 'the numbers −1; −2; −3; …' } },
      { vi: 'số nguyên dương', en: 'positive integer', note: { vi: 'các số tự nhiên khác 0: 1; 2; 3; …', en: 'the counting numbers except 0: 1; 2; 3; …' } },
      { vi: 'tập hợp số nguyên ℤ', en: 'the set of integers ℤ', note: { vi: 'gồm số nguyên âm, số 0 và số nguyên dương', en: 'the negative integers, 0 and the positive integers' } },
      { vi: 'trục số, gốc O', en: 'number line, origin O' },
      { vi: 'chiều dương, chiều âm', en: 'positive direction, negative direction', note: { vi: 'từ trái sang phải là chiều dương', en: 'left to right is the positive direction' } },
      { vi: 'số đối', en: 'opposite number', note: { vi: 'hai số cách gốc O bằng nhau, ở hai phía; số đối của 0 là 0', en: 'two numbers at the same distance from O on opposite sides; the opposite of 0 is 0' } },
      { vi: 'phần dấu, phần số tự nhiên', en: 'sign part, natural-number part', note: { vi: 'số −8 có phần dấu "−" và phần số tự nhiên 8', en: 'the number −8 has the sign part "−" and the natural-number part 8' } },
      { vi: 'tính chất giao hoán', en: 'commutative property', note: { vi: 'a + b = b + a', en: 'a + b = b + a' } },
      { vi: 'tính chất kết hợp', en: 'associative property', note: { vi: '(a + b) + c = a + (b + c)', en: '(a + b) + c = a + (b + c)' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Làm quen số nguyên âm qua nhiệt độ, độ sâu, lãi lỗ', en: 'Negative integers in temperature, depth, and money' },
        url: 'https://www.youtube.com/watch?v=TgsHBrbrCRM' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Biểu diễn và so sánh các số nguyên trên trục số', en: 'Plotting and comparing integers on a number line' },
        url: 'https://www.youtube.com/watch?v=uRP7rFtbSwk' },
      { kind: 'video', lang: 'vi', source: 'Thầy Giang - Học Toán Không Khó', verified: '2026-12-16',
        title: { vi: 'Quy tắc cộng hai số nguyên cùng dấu, khác dấu và trừ', en: 'Adding and subtracting same- and opposite-sign integers' },
        url: 'https://www.youtube.com/watch?v=xxjJiJBF5kw' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Cộng, trừ số nguyên trên trục số (tiếng Anh)', en: 'Adding and subtracting integers on the number line' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('adding subtracting integers number line Khan Academy') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: { vi: 'Một ngày mùa đông trên núi cao, buổi sáng nhiệt kế chỉ −1 °C. Đến đêm, trời lạnh thêm 4 °C nữa.', en: 'On a winter day high in the mountains, the thermometer reads −1 °C in the morning. At night it gets 4 °C colder.' },
        figure: { svg: figHook, alt: { vi: 'Nhiệt kế chỉ −1 °C. Mũi tên chỉ xuống, ghi lạnh thêm 4 °C, chưa ghi nhiệt độ ban đêm.', en: 'A thermometer at −1 °C. An arrow points down, marked 4 °C colder; the night temperature is not shown.' } },
        prompt: { vi: 'Ban đêm nhiệt kế chỉ bao nhiêu độ?', en: 'What does the thermometer read at night?' },
        options: [
          { text: { vi: '3 °C, vì 4 − 1 = 3', en: '3 °C, because 4 − 1 = 3' } },
          { text: { vi: '−5 °C', en: '−5 °C' } },
          { text: { vi: '5 °C, vì 1 + 4 = 5', en: '5 °C, because 1 + 4 = 5' } }
        ],
        answer: 1,
        reveal: { vi: 'Đáp án là −5 °C. Lạnh thêm là đi xuống trên nhiệt kế: từ −1 xuống thêm 4 vạch thì tới −5. Ta viết (−1) + (−4) = −5, hay −1 − 4 = −5. Trời đã lạnh mà lạnh thêm thì càng âm, không thể thành số dương.', en: 'The answer is −5 °C. Getting colder means going down the thermometer: from −1, four more marks down is −5. We write (−1) + (−4) = −5, or −1 − 4 = −5. Cold that gets colder only goes further below 0; it cannot turn positive.' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Con ếch đứng trên trục số từ −8 đến 8. Con chọn **số bắt đầu**, chọn **cộng** hay **trừ**, chọn **số thứ hai**, **đoán chỗ dừng**, rồi bấm **Nhảy!**. Mỗi cặp số chỉ tính **lần đoán đầu**; đoán sai thì con thử cặp số khác rồi hãy quay lại. Chế độ **Nhiệt kế** dùng đúng các số ấy cho nhiệt độ tăng, giảm.', en: 'The frog stands on a number line from −8 to 8. Pick the **start**, choose **add** or **subtract**, pick the **second number**, **predict the landing spot**, then press **Jump!**. Only your **first guess** for each pair counts; if it is off, try another pair, then come back. **Thermometer** mode uses the same numbers for temperatures rising and dropping.' },
        widget: 'm6-integers/frog-line',
        tasks: [
          { id: 'same', auto: true, text: { vi: 'Đoán chỗ dừng trước rồi cộng hai số âm, ví dụ (−2) + (−6). Ếch đi về phía nào? Kết quả âm hay dương?', en: 'Predict the landing spot first, then add two negative numbers, for example (−2) + (−6). Which way does the frog go? Is the result negative or positive?' } },
          { id: 'diff', auto: true, text: { vi: 'Cộng hai số khác dấu, đoán trước chỗ dừng. Làm một lần ếch chưa qua 0, ví dụ (−5) + 3, và một lần ếch qua 0, ví dụ (−5) + 8.', en: 'Add two numbers with different signs, predicting first. Do one where the frog does not pass 0, such as (−5) + 3, and one where it does, such as (−5) + 8.' } },
          { id: 'sub', auto: true, text: { vi: 'Đoán chỗ dừng trước rồi trừ một số âm, ví dụ 4 − (−2). Ếch nhảy sang trái hay sang phải?', en: 'Predict the landing spot first, then subtract a negative number, for example 4 − (−2). Does the frog hop left or right?' } },
          { id: 'thermo', auto: true, text: { vi: 'Bật chế độ Nhiệt kế, đoán nhiệt độ mới trước rồi cho −1 °C giảm 4 °C và đọc kết quả.', en: 'Switch to Thermometer mode, predict the new temperature first, then start at −1 °C, drop 4 °C and read the result.' } }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: { vi: 'Số tự nhiên đếm được đồ vật. Nhưng nhiệt độ dưới 0 °C, chỗ sâu dưới mực nước biển, hay tiền đang nợ thì viết bằng số nào?', en: 'Counting numbers count things. But which numbers describe temperatures below 0 °C, depths below sea level, or money you owe?' } },
          { type: 'chain', title: { vi: 'Số nguyên âm ở quanh con', en: 'Negative integers around you' }, items: [
            { svg: picTherm, alt: { vi: 'Nhiệt kế từ −5 đến 5 độ C, vùng dưới 0 tô xanh. Cột đỏ dừng ở −4 °C.', en: 'A thermometer from −5 to 5 degrees C with the part below 0 shaded blue. The red column stops at −4 °C.' },
              text: { vi: 'Nhiệt kế có vạch dưới 0 °C. Bốn độ dưới 0 viết là −4 °C, đọc là "âm 4 độ C".', en: 'A thermometer has marks below 0 °C. Four degrees below 0 is written −4 °C and read "minus 4 degrees C".' } },
            { svg: picHeight, alt: { vi: 'Thước độ cao đúng tỉ lệ: máy bay ở 500 m, mực nước biển 0 m, tàu ngầm ở −200 m.', en: 'A height scale drawn to scale: a plane at 500 m, sea level 0 m, a submarine at −200 m.' },
              text: { vi: 'Mực nước biển là 0 m. Máy bay cao 500 m. Tàu ngầm ở 200 m dưới mặt biển có độ cao −200 m.', en: 'Sea level is 0 m. The plane is at 500 m. A submarine 200 m under the sea is at a height of −200 m.' } },
            { svg: picMoney, alt: { vi: 'Bên trái 5 đồng xu 10 nghìn đang có: +50. Bên phải 2 đồng xu đứt nét đang nợ: −20.', en: 'Left: 5 coins of 10 thousand that you have: +50. Right: 2 dashed coins that you owe: −20.' },
              text: { vi: 'Số dương chỉ tiền đang có, số âm chỉ tiền đang nợ. Có 50 nghìn là +50, nợ 20 nghìn là −20.', en: 'Positive numbers show money you have, negative numbers show money you owe. Having 50 thousand is +50, owing 20 thousand is −20.' } },
            { svg: picSetZ, alt: { vi: 'Tập hợp ℤ = {…; −2; −1; 0; 1; 2; …}: số nguyên âm màu đỏ, số nguyên dương màu xanh, số 0 ở giữa.', en: 'The set ℤ = {…; −2; −1; 0; 1; 2; …}: negative integers in red, positive integers in green, 0 in the middle.' },
              text: { vi: 'Số nguyên âm, số 0 và số nguyên dương gộp lại thành tập hợp số nguyên **ℤ**. Số 0 không âm, cũng không dương.', en: 'Negative integers, 0 and positive integers together make the set of integers **ℤ**. Zero is neither negative nor positive.' } }
          ] },
          { type: 'chain', title: { vi: 'Trục số: bên trái nhỏ hơn', en: 'The number line: left is smaller' }, items: [
            { svg: picAxis, alt: { vi: 'Trục số từ −5 đến 5, gốc O ở điểm 0. Mũi tên xanh sang phải là chiều dương, mũi tên đỏ sang trái là chiều âm.', en: 'A number line from −5 to 5 with origin O at 0. A green arrow to the right is the positive direction, a red arrow to the left the negative direction.' },
              text: { vi: 'Đặt số âm bên trái 0, ta được trục số gốc O. Từ trái sang phải là chiều dương, ngược lại là chiều âm.', en: 'Put negative numbers left of 0 to get a number line with origin O. Left to right is the positive direction; the other way is negative.' } },
            { svg: picCompare, alt: { vi: 'Trục số từ −6 đến 1: điểm −5 nằm trước điểm −2, nên −5 < −2.', en: 'A number line from −6 to 1: the point −5 comes before the point −2, so −5 < −2.' },
              text: { vi: 'Điểm a nằm trước (bên trái) điểm b thì a < b. Điểm −5 nằm trước −2, nên −5 < −2.', en: 'If point a comes before (left of) point b, then a < b. The point −5 is left of −2, so −5 < −2.' } },
            { svg: picZero, alt: { vi: 'Trục số: bên trái 0 tô đỏ là số âm, bên phải 0 tô xanh là số dương.', en: 'Number line: left of 0 in red are the negatives, right of 0 in green are the positives.' },
              text: { vi: 'Mọi số nguyên âm đều nằm trước 0. Vậy mọi số âm nhỏ hơn 0 và nhỏ hơn mọi số dương.', en: 'Every negative integer is left of 0. So every negative number is less than 0 and less than every positive number.' } },
            { svg: picOpp, alt: { vi: 'Trục số từ −5 đến 5: điểm −4 và điểm 4 cùng cách O 4 đơn vị, ở hai phía.', en: 'A number line from −5 to 5: the points −4 and 4 are both 4 units from O, on opposite sides.' },
              text: { vi: 'Điểm 4 và điểm −4 cách gốc O bằng nhau, ở hai phía. Ta gọi 4 và −4 là hai **số đối**.', en: 'The points 4 and −4 are the same distance from O, on opposite sides. We call 4 and −4 **opposite numbers**.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"−5 > −2 vì 5 > 2."** Sai. Trời −5 °C lạnh hơn −2 °C, nợ 5 nghìn nghèo hơn nợ 2 nghìn. Trên trục số, −5 nằm trước −2, nên −5 < −2.', en: '**"−5 > −2 because 5 > 2."** Wrong. −5 °C is colder than −2 °C, and owing 5 thousand is worse than owing 2 thousand. On the number line −5 comes before −2, so −5 < −2.' } },
          { type: 'check', question: { id: 'c-compare', type: 'mcq',
            prompt: { vi: 'Hai số −9 và −6, số nào lớn hơn?', en: 'Which is greater, −9 or −6?' },
            options: [
              { text: { vi: '−6', en: '−6' }, correct: true, feedback: { vi: 'Đúng. Trên trục số, −6 nằm sau −9 (bên phải), nên −6 > −9. Số âm nào gần 0 hơn thì lớn hơn.', en: 'Right. On the number line −6 is after −9 (to its right), so −6 > −9. The negative number closer to 0 is greater.' } },
              { text: { vi: '−9', en: '−9' }, feedback: { vi: 'Con đã so 9 với 6 rồi giữ nguyên chiều. Con đặt −9 và −6 lên trục số: điểm nào nằm bên phải?', en: 'You compared 9 with 6 and kept that order. Put −9 and −6 on the number line: which point is further right?' } },
              { text: { vi: 'Không so được', en: 'Cannot tell' }, feedback: { vi: 'Hai số nguyên nào cũng so sánh được. Con đặt −9 và −6 lên trục số.', en: 'Any two integers can be compared. Put −9 and −6 on the number line.' } }
            ],
            explain: { vi: 'So sánh hai số nguyên: số nào nằm bên phải trên trục số thì lớn hơn. Nếu a > b > 0 thì −a < −b.', en: 'To compare two integers: the one further right on the number line is greater. If a > b > 0, then −a < −b.' } } },
          { type: 'chain', title: { vi: 'Cộng hai số nguyên cùng dấu', en: 'Adding two integers with the same sign' }, items: [
            { svg: picAddPos, alt: { vi: 'Tia số từ 0 đến 8: mũi tên xanh dương 0 đến 3, mũi tên xanh lá 3 đến 8. 3 + 5 = 8.', en: 'A number ray from 0 to 8: a blue arrow 0 to 3, a green arrow 3 to 8. 3 + 5 = 8.' },
              text: { vi: 'Cộng số dương là đi theo chiều dương. 3 + 5: đi phải 3 bước, rồi đi tiếp 5 bước, tới 8.', en: 'Adding a positive number is moving in the positive direction. 3 + 5: go right 3 steps, then 5 more, to 8.' } },
            { svg: picAddNeg, alt: { vi: 'Trục số từ −9 đến 1: mũi tên xanh từ 0 sang trái 2 bước tới −2, mũi tên đỏ sang trái tiếp 6 bước tới −8.', en: 'A number line from −9 to 1: a blue arrow from 0 left 2 steps to −2, a red arrow left 6 more steps to −8.' },
              text: { vi: 'Cộng số âm là đi theo chiều âm. (−2) + (−6): đi trái 2 bước, rồi trái thêm 6 bước, tới −8.', en: 'Adding a negative number is moving in the negative direction. (−2) + (−6): go left 2 steps, then 6 more, to −8.' } },
            { svg: picParts, alt: { vi: 'Số −8 có phần dấu "−" và phần số tự nhiên 8. (−2) + (−6) = −(2 + 6) = −8.', en: 'The number −8 has the sign part "−" and the natural-number part 8. (−2) + (−6) = −(2 + 6) = −8.' },
              text: { vi: 'Muốn cộng hai số nguyên âm, ta cộng phần số tự nhiên rồi đặt dấu "−" trước kết quả.', en: 'To add two negative integers, add their natural-number parts, then put a "−" sign in front.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"(−2) + (−6) = 8."** Sai. Hai lần đi sang trái không thể đưa con sang bên phải 0. Lạnh rồi lạnh thêm thì càng lạnh. Tổng hai số âm luôn là số âm: −8.', en: '**"(−2) + (−6) = 8."** Wrong. Two moves to the left cannot bring you to the right of 0. Cold and then colder is even colder. The sum of two negative numbers is always negative: −8.' } },
          { type: 'chain', title: { vi: 'Cộng hai số nguyên khác dấu', en: 'Adding two integers with different signs' }, items: [
            { svg: picOppSum, alt: { vi: 'Trục số từ −6 đến 2: mũi tên đỏ từ 0 sang trái 5 bước tới −5, mũi tên xanh từ −5 sang phải 5 bước về 0.', en: 'A number line from −6 to 2: a red arrow from 0 left 5 steps to −5, a green arrow from −5 right 5 steps back to 0.' },
              text: { vi: 'Đi trái 5 bước rồi đi phải 5 bước thì về đúng 0. Tổng của hai số đối luôn bằng 0.', en: 'Go left 5 steps, then right 5 steps, and you are back at 0. The sum of two opposite numbers is always 0.' } },
            { svg: picDiff1, alt: { vi: 'Trục số từ −6 đến 4: từ 0 sang trái 5 bước tới −5, rồi sang phải 3 bước tới −2.', en: 'A number line from −6 to 4: from 0 left 5 steps to −5, then right 3 steps to −2.' },
              text: { vi: '(−5) + 3: từ −5 đi phải 3 bước, chưa tới 0, dừng ở −2. Phần âm lớn hơn nên kết quả âm.', en: '(−5) + 3: from −5 go right 3 steps; you stop at −2, before 0. The negative part is bigger, so the result is negative.' } },
            { svg: picDiff2, alt: { vi: 'Trục số từ −6 đến 4: từ 0 sang trái 5 bước tới −5, rồi sang phải 8 bước, qua 0, tới 3.', en: 'A number line from −6 to 4: from 0 left 5 steps to −5, then right 8 steps, past 0, to 3.' },
              text: { vi: '(−5) + 8: đi phải 8 bước thì 5 bước đầu về tới 0, còn 3 bước nữa tới 3. Kết quả dương.', en: '(−5) + 8: of the 8 steps right, the first 5 bring you to 0 and 3 more take you to 3. The result is positive.' } },
            { svg: picDiffRule, alt: { vi: '(−5) + 3 = −(5 − 3) = −2 và (−5) + 8 = 8 − 5 = 3: số lớn trừ số nhỏ, lấy dấu của phần lớn hơn.', en: '(−5) + 3 = −(5 − 3) = −2 and (−5) + 8 = 8 − 5 = 3: bigger part minus smaller part, sign of the bigger part.' },
              text: { vi: 'Khác dấu, không đối nhau: lấy phần số tự nhiên lớn trừ phần nhỏ, rồi đặt dấu của số có phần lớn hơn.', en: 'Different signs, not opposites: subtract the smaller natural-number part from the bigger one, then use the sign of the number with the bigger part.' } }
          ] },
          { type: 'check', question: { id: 'c-diff', type: 'mcq',
            prompt: { vi: 'Tính 7 + (−19).', en: 'Work out 7 + (−19).' },
            options: [
              { text: { vi: '−12', en: '−12' }, correct: true, feedback: { vi: 'Đúng. Khác dấu nên lấy 19 − 7 = 12. Phần 19 của số âm lớn hơn, nên đặt dấu "−": kết quả −12.', en: 'Right. Different signs, so 19 − 7 = 12. The negative number has the bigger part (19), so the sign is "−": the result is −12.' } },
              { text: { vi: '12', en: '12' }, feedback: { vi: 'Con lấy đúng hiệu hai phần. Từ 7 đi trái 19 bước thì dừng ở phía nào của số 0?', en: 'You found the difference of the two parts. From 7, 19 steps left: which side of 0 is that?' } },
              { text: { vi: '−26', en: '−26' }, feedback: { vi: 'Con đã cộng 7 + 19 như hai số cùng dấu. Con xem lại: ếch đứng ở bên nào của 0 rồi mới đi trái 19 bước?', en: 'You added 7 + 19 as if the signs were the same. Look again: on which side of 0 does the frog start before going 19 steps left?' } }
            ],
            explain: { vi: 'Cộng hai số khác dấu: lấy phần số tự nhiên lớn trừ phần nhỏ, rồi đặt dấu của số có phần lớn hơn.', en: 'Adding two numbers with different signs: subtract the smaller natural-number part from the bigger one and use the sign of the number with the bigger part.' } } },
          { type: 'figure', svg: figProps,
            alt: { vi: '(−8) + 13 + 8: nối −8 với 8 thành 0, còn lại 0 + 13 = 13.', en: '(−8) + 13 + 8: link −8 with 8 to make 0, leaving 0 + 13 = 13.' },
            caption: { vi: 'Đổi chỗ (tính chất giao hoán) và nhóm (tính chất kết hợp) hai số đối để tính nhanh.', en: 'Swap the order (commutative property) and group (associative property) the two opposites to work it out fast.' } },
          { type: 'chain', title: { vi: 'Trừ là cộng với số đối', en: 'Subtracting is adding the opposite' }, items: [
            { svg: picPattern, alt: { vi: 'Bốn dòng: 3 − 1 = 3 + (−1) = 2; 3 − 2 = 3 + (−2) = 1; 3 − 3 = 3 + (−3) = 0; 3 − 4 = 3 + (−4) = −1.', en: 'Four rows: 3 − 1 = 3 + (−1) = 2; 3 − 2 = 3 + (−2) = 1; 3 − 3 = 3 + (−3) = 0; 3 − 4 = 3 + (−4) = −1.' },
              text: { vi: 'Nhìn ba dòng đầu: trừ 1 cũng như cộng −1. Theo đúng quy luật ấy, 3 − 4 = 3 + (−4) = −1.', en: 'Look at the first three rows: subtracting 1 is the same as adding −1. Following the same pattern, 3 − 4 = 3 + (−4) = −1.' } },
            { svg: picSubSmall, alt: { vi: 'Trục số từ −5 đến 3: từ 0 sang phải 2 bước tới 2, rồi sang trái 6 bước tới −4.', en: 'A number line from −5 to 3: from 0 right 2 steps to 2, then left 6 steps to −4.' },
              text: { vi: 'Vậy 2 − 6 vẫn làm được: 2 + (−6), từ 2 đi trái 6 bước, qua 0, tới −4.', en: 'So 2 − 6 can be done: 2 + (−6), from 2 go 6 steps left, past 0, to −4.' } },
            { svg: picSubNeg, alt: { vi: 'Trục số từ −1 đến 8: từ 0 sang phải 4 bước tới 4, rồi sang phải tiếp 2 bước tới 6.', en: 'A number line from −1 to 8: from 0 right 4 steps to 4, then right 2 more steps to 6.' },
              text: { vi: 'Trừ một số âm: 4 − (−2) = 4 + 2 = 6. Số đối của −2 là 2, nên ếch đi sang phải.', en: 'Subtracting a negative: 4 − (−2) = 4 + 2 = 6. The opposite of −2 is 2, so the frog moves right.' } },
            { svg: picSubRule, alt: { vi: 'Quy tắc a − b = a + (−b): trừ b là cộng số đối của b. Số đối của −2 là 2.', en: 'The rule a − b = a + (−b): subtracting b is adding the opposite of b. The opposite of −2 is 2.' },
              text: { vi: 'Muốn trừ a cho b, ta cộng a với số đối của b: **a − b = a + (−b)**.', en: 'To subtract b from a, add a and the opposite of b: **a − b = a + (−b)**.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"2 − 6 không làm được"** và **"4 − (−2) = 4 − 2"**. Cả hai đều sai. Trên trục số, 2 − 6 = −4. Trừ một số âm là cộng số đối của nó: 4 − (−2) = 4 + 2 = 6.', en: '**"2 − 6 cannot be done"** and **"4 − (−2) = 4 − 2"**. Both are wrong. On the number line, 2 − 6 = −4. Subtracting a negative number is adding its opposite: 4 − (−2) = 4 + 2 = 6.' } },
          { type: 'check', question: { id: 'c-sub', type: 'mcq',
            prompt: { vi: 'Tính 5 − (−2).', en: 'Work out 5 − (−2).' },
            options: [
              { text: { vi: '7', en: '7' }, correct: true, feedback: { vi: 'Đúng. Số đối của −2 là 2, nên 5 − (−2) = 5 + 2 = 7.', en: 'Right. The opposite of −2 is 2, so 5 − (−2) = 5 + 2 = 7.' } },
              { text: { vi: '3', en: '3' }, feedback: { vi: 'Con đã bỏ ngoặc mà giữ dấu trừ: 5 − 2. Trừ −2 là cộng với số nào?', en: 'You dropped the brackets but kept the minus: 5 − 2. Subtracting −2 is adding which number?' } },
              { text: { vi: '−7', en: '−7' }, feedback: { vi: 'Nhiều dấu trừ không làm kết quả thành số âm. Ếch đứng ở 5 rồi trừ −2 thì đi sang phía nào?', en: 'More minus signs do not make the result negative. The frog stands at 5 and subtracts −2: which way does it go?' } }
            ],
            explain: { vi: 'Trừ đi một số là cộng với số đối của số đó: a − b = a + (−b).', en: 'Subtracting a number is adding its opposite: a − b = a + (−b).' } } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: { vi: 'Sơ đồ: ở trên là tập hợp số nguyên ℤ = {…; −2; −1; 0; 1; 2; …}. Bốn ô: bên trái thì nhỏ hơn (−5 < −2); hai số đối (4 + (−4) = 0); cùng dấu thì cộng ((−2) + (−6) = −8); khác dấu thì trừ ((−5) + 8 = 3). Ô dưới: trừ là cộng với số đối, a − b = a + (−b).', en: 'Map: at the top, the set of integers ℤ = {…; −2; −1; 0; 1; 2; …}. Four boxes: left is smaller (−5 < −2); opposites (4 + (−4) = 0); same signs: add ((−2) + (−6) = −8); different signs: subtract ((−5) + 8 = 3). Bottom box: subtracting is adding the opposite, a − b = a + (−b).' },
          caption: { vi: 'Cả bài trong một hình.', en: 'The whole lesson in one picture.' } },
        keyPoints: [
          { svg: picSetZ, alt: { vi: 'Tập hợp ℤ gồm số nguyên âm, số 0, số nguyên dương.', en: 'The set ℤ: negative integers, 0, positive integers.' },
            text: { vi: 'ℤ gồm số nguyên âm, số 0 và số nguyên dương.', en: 'ℤ is made of the negative integers, 0 and the positive integers.' } },
          { svg: picCompare, alt: { vi: '−5 nằm trước −2 trên trục số: −5 < −2.', en: '−5 comes before −2 on the number line: −5 < −2.' },
            text: { vi: 'Điểm nằm bên trái thì nhỏ hơn. Mọi số âm nhỏ hơn 0.', en: 'The point further left is smaller. Every negative number is less than 0.' } },
          { svg: picOpp, alt: { vi: '4 và −4 cách O bằng nhau: hai số đối.', en: '4 and −4 are the same distance from O: opposites.' },
            text: { vi: 'Hai số đối cách đều gốc O, tổng của chúng bằng 0.', en: 'Opposite numbers are equally far from O, and their sum is 0.' } },
          { svg: picParts, alt: { vi: '(−2) + (−6) = −(2 + 6) = −8.', en: '(−2) + (−6) = −(2 + 6) = −8.' },
            text: { vi: 'Hai số âm: cộng phần số tự nhiên, đặt dấu "−".', en: 'Two negatives: add the natural-number parts, put a "−" in front.' } },
          { svg: picDiffRule, alt: { vi: '(−5) + 3 = −2 và (−5) + 8 = 3.', en: '(−5) + 3 = −2 and (−5) + 8 = 3.' },
            text: { vi: 'Khác dấu: lấy hiệu hai phần, dấu theo phần lớn hơn.', en: 'Different signs: take the difference, with the sign of the bigger part.' } },
          { svg: picSubNeg, alt: { vi: '4 − (−2) = 4 + 2 = 6 trên trục số.', en: '4 − (−2) = 4 + 2 = 6 on the number line.' },
            text: { vi: 'Trừ là cộng với số đối: a − b = a + (−b).', en: 'Subtracting is adding the opposite: a − b = a + (−b).' } }
        ]
      ,
        links: [{"lesson":"m3-numbers-10000","note":{"vi":"Số nguyên mở rộng tập số tự nhiên về phía bên trái số 0 để biểu diễn nợ, độ sâu và nhiệt độ âm.","en":"Integers extend natural numbers to the left of 0 for debt, depth and below-zero temperatures."}},{"lesson":"m7-rational","note":{"vi":"Quy tắc cộng, trừ số nguyên ở bài này là nền tảng cho số hữu tỉ lớp 7.","en":"The rules here for adding and subtracting integers carry into Grade 7 rational numbers."}}]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: { vi: 'Sắp xếp các số theo thứ tự tăng dần (từ nhỏ đến lớn).', en: 'Put the numbers in increasing order (smallest to largest).' },
            items: [
              { text: { vi: '−7', en: '−7' } },
              { text: { vi: '−3', en: '−3' } },
              { text: { vi: '0', en: '0' } },
              { text: { vi: '2', en: '2' } },
              { text: { vi: '6', en: '6' } }
            ],
            wrongFeedback: { vi: 'Số âm đứng trước 0, số dương đứng sau 0. Trong hai số âm, số nào xa 0 hơn thì nhỏ hơn.', en: 'Negatives come before 0, positives after 0. Of two negatives, the one further from 0 is smaller.' },
            explain: { vi: 'Thứ tự đúng là −7 < −3 < 0 < 2 < 6, giống như đọc các điểm trên trục số từ trái sang phải.', en: 'The right order is −7 < −3 < 0 < 2 < 6, just like reading the points on the number line from left to right.' } },

          { id: 'p-sign', type: 'classify', kind: 'predict',
            prompt: { vi: 'Không cần tính hết, con đoán kết quả mỗi phép tính là số âm, số 0 hay số dương.', en: 'Without working everything out, predict whether each result is negative, zero or positive.' },
            buckets: [
              { id: 'neg', label: { vi: 'Số âm', en: 'Negative' } },
              { id: 'zero', label: { vi: 'Bằng 0', en: 'Zero' } },
              { id: 'pos', label: { vi: 'Số dương', en: 'Positive' } }
            ],
            items: [
              { text: { vi: '(−12) + (−25)', en: '(−12) + (−25)' }, bucket: 'neg', feedback: { vi: 'Hai số âm cộng lại vẫn âm: −37.', en: 'Two negatives add to a negative: −37.' } },
              { text: { vi: '(−17) + 17', en: '(−17) + 17' }, bucket: 'zero', feedback: { vi: '−17 và 17 là hai số đối, tổng bằng 0.', en: '−17 and 17 are opposites, so the sum is 0.' } },
              { text: { vi: '7 + (−3)', en: '7 + (−3)' }, bucket: 'pos', feedback: { vi: 'Khác dấu, phần 7 lớn hơn phần 3, nên lấy dấu "+": 4.', en: 'Different signs, and 7 is bigger than 3, so the sign is "+": 4.' } },
              { text: { vi: '(−9) + 5', en: '(−9) + 5' }, bucket: 'neg', feedback: { vi: 'Khác dấu, phần 9 của số âm lớn hơn, nên kết quả âm: −4.', en: 'Different signs, and the negative number has the bigger part (9), so it is negative: −4.' } },
              { text: { vi: '8 − 31', en: '8 − 31' }, bucket: 'neg', feedback: { vi: '8 − 31 = 8 + (−31): phần 31 của số âm lớn hơn, nên kết quả âm: −23.', en: '8 − 31 = 8 + (−31): the negative number has the bigger part (31), so it is negative: −23.' } },
              { text: { vi: '(−1) − (−8)', en: '(−1) − (−8)' }, bucket: 'pos', feedback: { vi: 'Trừ −8 là cộng 8: (−1) + 8 = 7, số dương.', en: 'Subtracting −8 is adding 8: (−1) + 8 = 7, positive.' } }
            ],
            explain: { vi: 'Nhìn dấu và phần số tự nhiên: hai số âm cho số âm; hai số đối cho 0; khác dấu thì theo dấu của số có phần lớn hơn. Phép trừ thì đổi sang cộng số đối trước.', en: 'Look at the signs and the natural-number parts: two negatives give a negative; opposites give 0; with different signs, follow the number with the bigger part. For subtraction, change to adding the opposite first.' } },

          { id: 'p-err-add', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Bạn Minh tính (−11) + 4 + (−9): Bước 1: = [(−11) + (−9)] + 4; Bước 2: = 20 + 4; Bước 3: = 24. Minh sai ở bước nào?', en: 'Minh works out (−11) + 4 + (−9): Step 1: = [(−11) + (−9)] + 4; Step 2: = 20 + 4; Step 3: = 24. Which step is wrong?' },
            options: [
              { text: { vi: 'Bước 2: (−11) + (−9) bằng −20, không phải 20', en: 'Step 2: (−11) + (−9) is −20, not 20' }, correct: true, feedback: { vi: 'Đúng. Cộng hai số âm phải giữ dấu "−": (−11) + (−9) = −20, rồi (−20) + 4 = −16.', en: 'Right. Adding two negatives keeps the "−" sign: (−11) + (−9) = −20, then (−20) + 4 = −16.' } },
              { text: { vi: 'Bước 1: không được đổi chỗ 4 và (−9)', en: 'Step 1: you cannot swap 4 and (−9)' }, feedback: { vi: 'Phép cộng số nguyên có tính chất giao hoán và kết hợp, nên đổi chỗ và nhóm hai số âm ở bước 1 là đúng.', en: 'Integer addition is commutative and associative, so swapping and grouping the two negatives in step 1 is valid.' } },
              { text: { vi: 'Bước 3: từ 20 + 4 phải trừ đi, không phải cộng', en: 'Step 3: from 20 + 4 you subtract, not add' }, feedback: { vi: '20 + 4 = 24 là đúng. Con kiểm hai bước trước đó.', en: '20 + 4 = 24 is right. Check the two steps before it.' } }
            ],
            explain: { vi: 'Bước 1 đúng nhờ giao hoán và kết hợp. Lỗi ở bước 2: tổng hai số nguyên âm vẫn âm, (−11) + (−9) = −20, nên kết quả đúng là −16.', en: 'Step 1 uses the commutative and associative properties. Step 2 is wrong: two negative integers add to a negative, (−11) + (−9) = −20, so the right result is −16.' } },

          { id: 'p-err-sub', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Bạn Lan tính 14 − (−6) − 9: Bước 1: = 14 − 6 − 9; Bước 2: = 8 − 9; Bước 3: = −1. Lan sai ở bước nào?', en: 'Lan works out 14 − (−6) − 9: Step 1: = 14 − 6 − 9; Step 2: = 8 − 9; Step 3: = −1. Which step is wrong?' },
            options: [
              { text: { vi: 'Bước 1: trừ (−6) phải đổi thành cộng 6', en: 'Step 1: subtracting (−6) must become adding 6' }, correct: true, feedback: { vi: 'Đúng. Số đối của −6 là 6, nên 14 − (−6) − 9 = 14 + 6 − 9 = 20 − 9 = 11.', en: 'Right. The opposite of −6 is 6, so 14 − (−6) − 9 = 14 + 6 − 9 = 20 − 9 = 11.' } },
              { text: { vi: 'Bước 2: phải tính 6 − 9 trước rồi mới trừ', en: 'Step 2: work out 6 − 9 first, then subtract' }, feedback: { vi: 'Dãy phép trừ làm từ trái sang phải, nên lấy 14 − 6 trước là đúng. Con kiểm các bước còn lại.', en: 'Subtractions go from left to right, so doing 14 − 6 first is right. Check the other steps.' } },
              { text: { vi: 'Bước 3: kết quả 8 − 9 phải là 1, không âm', en: 'Step 3: the result of 8 − 9 should be 1, not negative' }, feedback: { vi: '8 − 9 = 8 + (−9) = −1 là đúng. Con kiểm các bước còn lại.', en: '8 − 9 = 8 + (−9) = −1 is right. Check the other steps.' } }
            ],
            explain: { vi: 'a − b = a + (−b). Với b = −6 thì số đối là 6, nên 14 − (−6) − 9 = 14 + 6 − 9 = 11.', en: 'a − b = a + (−b). With b = −6 the opposite is 6, so 14 − (−6) − 9 = 14 + 6 − 9 = 11.' } },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Ếch đứng ở điểm −2. Con trừ đi một số nguyên âm. Ếch có chắc sẽ vượt qua điểm 0 không?', en: 'The frog stands at −2. You subtract a negative integer. Is it sure to go past 0?' },
            options: [
              { text: { vi: 'Chưa chắc, còn tuỳ số âm đem trừ', en: 'Not always: it depends on that number' }, correct: true, feedback: { vi: 'Đúng. (−2) − (−1) = −1, chưa tới 0. (−2) − (−6) = 4, đã vượt qua 0.', en: 'Right. (−2) − (−1) = −1, not yet at 0. (−2) − (−6) = 4, past 0.' } },
              { text: { vi: 'Chắc chắn, vì ếch luôn sang phải', en: 'Always, because the frog moves right' }, feedback: { vi: 'Ếch sang phải thật. Nhưng đi được mấy bước? Con thử trừ −1.', en: 'It does move right. But how many steps? Try subtracting −1.' } },
              { text: { vi: 'Không bao giờ, vì trừ thì nhỏ đi', en: 'Never, because subtracting makes less' }, feedback: { vi: 'Con thử trừ −6 trên trục số: ếch đi về phía nào, mấy bước?', en: 'Try subtracting −6 on the number line: which way does it go, and how many steps?' } }
            ],
            explain: { vi: 'Trừ một số âm thì ếch luôn sang phải. Muốn vượt qua 0 từ −2, nó phải đi hơn 2 bước.', en: 'Subtracting a negative always moves the frog right. To pass 0 from −2 it needs more than 2 steps.' } },

          { id: 'p-calc-add', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Trong một trò chơi, Nam đang có −15 điểm rồi được cộng thêm 9 điểm. Bây giờ Nam có bao nhiêu điểm?', en: 'In a game, Nam has −15 points and then gains 9 points. How many points does Nam have now?' },
            answer: -6, tolerance: 0,
            commonErrors: [
              { value: 6, feedback: { vi: 'Con lấy đúng hiệu 15 − 9. Nhưng 9 điểm ấy đã đủ bù hết 15 điểm âm chưa?', en: 'You found the difference 15 − 9. But are 9 points enough to make up for the 15 below 0?' } },
              { value: -24, feedback: { vi: 'Con đã trừ thêm 9 điểm. Đề nói Nam được cộng thêm.', en: 'You took 9 more points away. The question says Nam gains them.' } },
              { value: 24, feedback: { vi: 'Con bỏ dấu âm và cộng 15 + 9. Con bắt đầu từ −15 trên trục số.', en: 'You dropped the minus sign and added 15 + 9. Start from −15 on the number line.' } }
            ],
            wrongFeedback: { vi: 'Hai số khác dấu: lấy hiệu hai phần số tự nhiên rồi đặt dấu của số có phần lớn hơn.', en: 'Different signs: take the difference of the two natural-number parts and use the sign of the bigger part.' },
            explain: { vi: '(−15) + 9 = −(15 − 9) = −6. Từ −15 đi phải 9 bước, vẫn chưa tới 0.', en: '(−15) + 9 = −(15 − 9) = −6. From −15, 9 steps right does not reach 0 yet.' } },

          { id: 'p-calc-sub', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Tính (−7) − 8.', en: 'Work out (−7) − 8.' },
            answer: -15, tolerance: 0,
            commonErrors: [
              { value: 1, feedback: { vi: 'Con đã tính (−7) + 8. Trừ 8 là cộng số đối của 8, tức là cộng −8.', en: 'You worked out (−7) + 8. Subtracting 8 is adding the opposite of 8, that is −8.' } },
              { value: -1, feedback: { vi: 'Con lấy hiệu 8 − 7. Khi đổi phép trừ thành phép cộng, hai số cùng dấu hay khác dấu?', en: 'You took the difference 8 − 7. Once the subtraction becomes an addition, do the two numbers have the same sign or different signs?' } },
              { value: 15, feedback: { vi: 'Con cộng đúng hai phần số tự nhiên. Từ −7 đi trái thêm 8 bước thì dừng ở phía nào của số 0?', en: 'You added the two natural-number parts right. From −7, 8 more steps left: which side of 0 is that?' } }
            ],
            wrongFeedback: { vi: 'Đổi phép trừ thành cộng với số đối của 8, rồi xem hai số cùng dấu hay khác dấu.', en: 'Rewrite the subtraction as adding the opposite of 8, then see whether the two numbers have the same sign.' },
            explain: { vi: '(−7) − 8 = (−7) + (−8) = −(7 + 8) = −15.', en: '(−7) − 8 = (−7) + (−8) = −(7 + 8) = −15.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Số nguyên âm có ở quanh con: nhiệt độ trong tủ lạnh, độ sâu dưới mặt biển, tiền lãi và tiền lỗ, tầng hầm trong toà nhà. Hãy dùng trục số để tìm kết quả.', en: 'Negative integers are all around you: temperatures in the fridge, depths under the sea, profit and loss, basement floors. Use the number line to work out the results.' },
        figure: { svg: figAround,
          alt: { vi: 'Tủ lạnh có ngăn đá, tàu ngầm dưới biển, toà nhà có tầng hầm.', en: 'A fridge with a freezer, a submarine under the sea, a building with a basement.' },
          caption: { vi: 'Quanh con có nhiều chỗ dùng số nguyên âm.', en: 'Negative integers appear in many places around you.' } },
        questions: [
          { id: 'a-sub', type: 'mcq', kind: 'connect',
            figure: { svg: figSub, alt: { vi: 'Thước độ sâu dưới mực nước biển: tàu ngầm ở −150 m, mũi tên đỏ đi xuống thêm 60 m tới tàu ngầm đứt nét có dấu hỏi.', en: 'A depth scale below sea level: a submarine at −150 m, with a red arrow going 60 m deeper to a dashed submarine with a question mark.' } },
            prompt: { vi: 'Tàu ngầm đang ở độ cao −150 m. Tàu lặn sâu thêm 60 m. Độ cao mới của tàu là bao nhiêu?', en: 'A submarine is at a height of −150 m. It dives 60 m deeper. What is its new height?' },
            options: [
              { text: { vi: '−210 m', en: '−210 m' }, correct: true, feedback: { vi: 'Đúng. Lặn sâu thêm 60 m là cộng −60: (−150) + (−60) = −(150 + 60) = −210.', en: 'Right. Diving 60 m deeper is adding −60: (−150) + (−60) = −(150 + 60) = −210.' } },
              { text: { vi: '−90 m', en: '−90 m' }, feedback: { vi: 'Con lấy 150 − 60, như là tàu nổi lên. Lặn sâu thêm thì tàu gần hay xa mặt biển hơn?', en: 'You worked out 150 − 60, as if the submarine rose. After diving deeper, is it nearer to the surface or further away?' } },
              { text: { vi: '210 m', en: '210 m' }, feedback: { vi: 'Con cộng đúng 150 + 60. Nhưng với số ấy thì tàu ở phía nào của mực nước biển?', en: 'You added 150 + 60 correctly. But which side of sea level would that number put the submarine on?' } }
            ],
            explain: { vi: 'Đi xuống dưới mực nước biển là đi theo chiều âm. Hai số âm cộng lại vẫn âm.', en: 'Going down below sea level is moving in the negative direction. Two negatives add to a negative.' } },

          { id: 'a-fridge', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Ngăn mát tủ lạnh nhà Hà là 4 °C, ngăn đá là −18 °C. Ngăn mát ấm hơn ngăn đá bao nhiêu độ C?', en: 'In Ha\'s fridge the cool section is 4 °C and the freezer is −18 °C. How many degrees C warmer is the cool section?' },
            answer: 22, tolerance: 0, unit: { vi: '°C', en: '°C' },
            commonErrors: [
              { value: 14, feedback: { vi: 'Con lấy 18 − 4. Nhưng 4 và −18 nằm ở hai phía của số 0. Con xem lại trên nhiệt kế.', en: 'You did 18 − 4. But 4 and −18 are on opposite sides of 0. Look at a thermometer again.' } },
              { value: -22, feedback: { vi: 'Con tính (−18) − 4. Câu hỏi là ngăn mát ấm hơn bao nhiêu, nên phải lấy nhiệt độ ngăn mát trừ ngăn đá.', en: 'You did (−18) − 4. The question asks how much warmer the cool section is, so subtract the freezer temperature from the cool section.' } }
            ],
            wrongFeedback: { vi: 'Ngăn đá ở dưới 0, ngăn mát ở trên 0. Con vẽ nhiệt kế, đánh dấu hai số rồi đo khoảng cách.', en: 'The freezer is below 0, the cool section above 0. Draw a thermometer, mark both and measure the distance.' },
            explain: { vi: '4 − (−18) = 4 + 18 = 22 °C. Trừ một số âm là cộng số đối của nó.', en: '4 − (−18) = 4 + 18 = 22 °C. Subtracting a negative is adding its opposite.' } },

          { id: 'a-shop', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Cửa hàng của cô Hoa tuần đầu lãi 6 triệu đồng, tuần sau lỗ 9 triệu đồng. Sau hai tuần, cửa hàng lãi hay lỗ?', en: 'Ms Hoa\'s shop makes a 6 million dong profit in week one and a 9 million dong loss in week two. After two weeks, is it a profit or a loss?' },
            options: [
              { text: { vi: 'Lỗ 3 triệu đồng', en: 'A loss of 3 million dong' }, correct: true, feedback: { vi: 'Đúng. Lỗ 9 triệu là "lãi −9 triệu": 6 + (−9) = −3, tức là lỗ 3 triệu đồng.', en: 'Right. A 9 million loss is a "profit of −9 million": 6 + (−9) = −3, which is a 3 million loss.' } },
              { text: { vi: 'Lãi 3 triệu đồng', en: 'A profit of 3 million dong' }, feedback: { vi: 'Con lấy đúng hiệu 9 − 6. Nhưng tiền lãi tuần đầu có đủ bù tiền lỗ tuần sau không?', en: 'You found the difference 9 − 6. But is the week-one profit enough to cover the week-two loss?' } },
              { text: { vi: 'Lỗ 15 triệu đồng', en: 'A loss of 15 million dong' }, feedback: { vi: 'Con cộng 6 + 9 như hai tuần đều lỗ. Con xem lại tuần đầu.', en: 'You added 6 + 9 as if both weeks were losses. Look at week one again.' } }
            ],
            explain: { vi: 'Lãi là số dương, lỗ là số âm. Cộng hai số khác dấu: lấy 9 − 6 = 3, dấu theo số lỗ lớn hơn.', en: 'Profit is positive, loss is negative. Adding numbers with different signs: 9 − 6 = 3, with the sign of the bigger loss.' } },

          { id: 'a-lift', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Trong một toà nhà không bỏ số tầng nào, tầng trệt là 0, tầng hầm B2 ứng với số −2. Thang máy từ tầng B2 đi lên 5 tầng thì dừng ở tầng nào?', en: 'In a building that skips no floor numbers, the ground floor is 0 and basement B2 is −2. A lift goes up 5 floors from B2. Which floor does it stop at?' },
            options: [
              { text: { vi: 'Tầng 3', en: 'Floor 3' }, correct: true, feedback: { vi: 'Đúng. (−2) + 5 = 3: đi lên 2 tầng tới tầng trệt, rồi lên tiếp 3 tầng nữa.', en: 'Right. (−2) + 5 = 3: up 2 floors to the ground floor, then 3 more.' } },
              { text: { vi: 'Tầng 7', en: 'Floor 7' }, feedback: { vi: 'Con cộng 2 + 5, bỏ mất dấu âm của tầng hầm. Con đếm lại từng tầng, bắt đầu từ −2.', en: 'You added 2 + 5 and dropped the minus sign of the basement. Count floor by floor again, starting at −2.' } },
              { text: { vi: 'Tầng hầm B7', en: 'Basement B7' }, feedback: { vi: 'Con cộng như hai số âm. Đi lên là cộng số dương, nên thang đi về phía các tầng trên mặt đất.', en: 'You added as if both numbers were negative. Going up is adding a positive number, so the lift moves toward the floors above ground.' } }
            ],
            explain: { vi: 'Đi lên là cộng số dương, đi xuống là cộng số âm. (−2) + 5 = 3.', en: 'Going up adds a positive number, going down adds a negative. (−2) + 5 = 3.' } }
        ],
        mission: { vi: 'Con vẽ một trục số từ −10 đến 10 trên giấy, mỗi bước dài bằng nhau. Lấy một đồng xu làm "ếch". Con tự đặt ba phép tính, ví dụ (−4) + (−3), (−6) + 9 và 3 − (−5). Đoán kết quả trước, rồi cho đồng xu nhảy từng bước để kiểm tra. Nhà có tủ lạnh thì con nhờ bố mẹ đọc nhiệt độ ngăn đá và tìm nó trên trục số (mở rộng trục nếu cần).', en: 'Draw a number line from −10 to 10 on paper, with equal steps. Use a coin as the "frog". Make up three calculations, for example (−4) + (−3), (−6) + 9 and 3 − (−5). Guess the results first, then hop the coin step by step to check. If you have a fridge, ask your parents to read the freezer temperature and find it on your number line (extend the line if needed).' }
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'z-set', front: { vi: 'Tập hợp số nguyên ℤ gồm những số nào? Số 0 thuộc loại nào?', en: 'Which numbers make up the set of integers ℤ? What kind of number is 0?' },
            back: { vi: 'ℤ gồm các số nguyên âm, số 0 và các số nguyên dương. Số 0 không âm, cũng không dương.', en: 'ℤ is the negative integers, 0 and the positive integers. Zero is neither negative nor positive.' } },
          { id: 'neg-life', front: { vi: 'Cho hai ví dụ trong đời sống dùng số nguyên âm.', en: 'Give two everyday examples that use negative integers.' },
            back: { vi: 'Nhiệt độ dưới 0 °C, như −5 °C. Độ cao dưới mực nước biển, như tàu ngầm ở −200 m. Tiền nợ cũng viết bằng số âm.', en: 'Temperatures below 0 °C, like −5 °C. Heights below sea level, like a submarine at −200 m. Money owed is negative too.' } },
          { id: 'compare', front: { vi: 'Làm thế nào để so sánh hai số nguyên trên trục số?', en: 'How do you compare two integers on the number line?' },
            back: { vi: 'Điểm nào nằm trước (bên trái) thì số đó nhỏ hơn. Mọi số âm đều nhỏ hơn 0 và nhỏ hơn mọi số dương.', en: 'The point that comes first (further left) is the smaller number. Every negative number is less than 0 and less than every positive number.' } },
          { id: 'myth-compare', front: { vi: 'Câu sau đúng hay sai? "−8 > −3 vì 8 > 3."', en: 'True or false? "−8 > −3 because 8 > 3."' },
            back: { vi: 'Sai. −8 nằm trước −3 trên trục số, nên −8 < −3. Trời −8 °C lạnh hơn trời −3 °C.', en: 'False. −8 comes before −3 on the number line, so −8 < −3. −8 °C is colder than −3 °C.' } },
          { id: 'opposite', front: { vi: 'Số đối của 7 là gì? Số đối của −7 là gì? Tổng hai số đối bằng bao nhiêu?', en: 'What is the opposite of 7? Of −7? What is the sum of two opposites?' },
            back: { vi: 'Số đối của 7 là −7, số đối của −7 là 7. Tổng hai số đối luôn bằng 0. Số đối của 0 là 0.', en: 'The opposite of 7 is −7, and the opposite of −7 is 7. Two opposites always add to 0. The opposite of 0 is 0.' } },
          { id: 'add-same', front: { vi: 'Cộng hai số nguyên âm thế nào? Ví dụ (−5) + (−6).', en: 'How do you add two negative integers? Example: (−5) + (−6).' },
            back: { vi: 'Cộng phần số tự nhiên rồi đặt dấu "−": (−5) + (−6) = −(5 + 6) = −11.', en: 'Add the natural-number parts and put a "−" in front: (−5) + (−6) = −(5 + 6) = −11.' } },
          { id: 'add-diff', front: { vi: 'Cộng hai số nguyên khác dấu thế nào? Ví dụ (−10) + 4.', en: 'How do you add two integers with different signs? Example: (−10) + 4.' },
            back: { vi: 'Lấy phần lớn trừ phần nhỏ, đặt dấu của số có phần lớn hơn: (−10) + 4 = −(10 − 4) = −6.', en: 'Subtract the smaller part from the bigger one and use the sign of the number with the bigger part: (−10) + 4 = −(10 − 4) = −6.' } },
          { id: 'sub-rule', front: { vi: 'Vì sao 9 − (−2) lại bằng 11?', en: 'Why is 9 − (−2) equal to 11?' },
            back: { vi: 'Trừ một số là cộng với số đối của nó: 9 − (−2) = 9 + 2 = 11. Trên trục số, ếch đi sang phải.', en: 'Subtracting a number is adding its opposite: 9 − (−2) = 9 + 2 = 11. On the number line the frog moves right.' } },
          { id: 'link-rational', front: { vi: 'Lên lớp 7, những gì của bài này còn dùng tiếp với số hữu tỉ?', en: 'In grade 7, what from this lesson carries on to rational numbers?' },
            back: { vi: 'Trục số, số đối, so sánh "bên trái nhỏ hơn" và quy tắc a − b = a + (−b) đều dùng nguyên cho phân số âm như −1/2.', en: 'The number line, opposites, "left is smaller" and the rule a − b = a + (−b) all work the same for negative fractions such as −1/2.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
