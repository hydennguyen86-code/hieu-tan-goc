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
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 18) + '" font-weight="800" fill="' + (color || INK) + '" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + s + '</text>';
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
   *  o.labels: array of values to label (default: all); o.ls label size; o.ray: start exactly at v0 (a ray, no left overhang). */
  function nl(x0, x1, y, v0, v1, o) {
    o = o || {};
    var X = function (v) { return r1(x0 + (v - v0) * (x1 - x0) / (v1 - v0)); }, s = '';
    s += ln(o.ray ? x0 : x0 - 14, y, x1 + 16, y, INK, 3.5) + '<path d="M' + (x1 + 26) + ',' + y + ' l-11,-6 l0,12 z" fill="' + INK + '"/>';
    for (var v = v0; v <= v1; v++) {
      var z = v === 0;
      s += ln(X(v), y - (z ? 11 : 8), X(v), y + (z ? 11 : 8), INK, z ? 3.5 : 2.5);
      if (!o.labels || o.labels.indexOf(v) >= 0) s += L(X(v), y + 32, f(v), INK, o.ls || 18);
    }
    return { s: s, X: X };
  }
  /** A move on the number line from a to b, drawn as an arrow at height y with a dashed drop line to the axis at b. */
  function mv(n, a, b, y, axisY, color, label, ls) {
    var s = arrowR(n.X(a), y, n.X(b), y, color);
    s += ln(n.X(b), y + 6, n.X(b), axisY - 12, MUTED, 2, '4 4');
    if (label) s += L(r1((n.X(a) + n.X(b)) / 2), y - 9, label, color, ls || 18);
    return s;
  }
  function coin(x, y, color, dashed) {
    return '<circle cx="' + x + '" cy="' + y + '" r="17" fill="' + (dashed ? '#fff' : color) + '" stroke="' + color + '" stroke-width="3"' + (dashed ? ' stroke-dasharray="5 4"' : '') + '/>' +
      '<text x="' + x + '" y="' + (y + 6) + '" text-anchor="middle" font-size="18" font-weight="800" fill="' + (dashed ? color : '#fff') + '">10</text>';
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

  /* ---------- Hook: a thermometer at −2 °C that gets 4 °C colder ---------- */
  var figHook = (function () {
    var s = '', TX = 110;
    function y(v) { return 110 - 13 * v; }          // 6 °C at y = 32, −8 °C at y = 214
    s += '<rect x="' + (TX - 11) + '" y="20" width="22" height="206" rx="11" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>';
    s += '<rect x="' + (TX - 6) + '" y="' + y(-2) + '" width="12" height="' + (236 - y(-2)) + '" fill="' + RED + '"/>';
    s += '<circle cx="' + TX + '" cy="238" r="16" fill="' + RED + '" stroke="' + INK + '" stroke-width="2.5"/>';
    for (var v = -8; v <= 6; v++) {
      var big = v % 2 === 0;
      s += ln(TX - 13, y(v), TX - (big ? 27 : 21), y(v), v === 0 ? INK : MUTED, v === 0 ? 3 : 2);
      if (big) s += L(TX - 32, y(v) + 6, f(v), INK, 18, 'end');
    }
    s += L(TX + 18, 22, '°C', MUTED, 18, 'start');
    s += ln(TX + 14, y(-2), 172, y(-2), MUTED, 2, '4 4');
    s += arrowR(160, y(-2), 160, y(-6), BLUE, 4.5) + ln(TX + 14, y(-6), 172, y(-6), MUTED, 2, '4 4');
    s += L(176, y(-6) + 7, '?', PURPLE, 26, 'start');
    s += box(210, 30, 180, 190, '#ffffff', PURPLE);
    s += T(300, 66, 'Sáng: ' + f(-2) + ' °C', 'Morning: ' + f(-2) + ' °C', { size: 18, weight: 800, fill: RED });
    s += T(300, 122, 'Đêm: lạnh thêm', 'Night: colder by', { size: 18, weight: 800, fill: BLUE });
    s += L(300, 164, '4 °C', BLUE, 22);
    s += T(300, 193, 'Đêm: ? °C', 'Night: ? °C', { size: 20, weight: 800, fill: PURPLE });
    return pic(s, 262);
  })();

  /* ---------- Chain 1: negative numbers around us ---------- */
  var picTherm = (function () {
    var s = '', TX = 90;
    function y(v) { return 112 - 18 * v; }          // 5 °C at y = 22, −5 °C at y = 202
    s += '<rect x="30" y="' + y(0) + '" width="130" height="' + (y(-5) + 8 - y(0)) + '" fill="#dbeafe"/>';
    s += '<rect x="' + (TX - 11) + '" y="14" width="22" height="200" rx="11" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>';
    s += '<rect x="' + (TX - 6) + '" y="' + y(-3) + '" width="12" height="' + (222 - y(-3)) + '" fill="' + RED + '"/>';
    s += '<circle cx="' + TX + '" cy="222" r="15" fill="' + RED + '" stroke="' + INK + '" stroke-width="2.5"/>';
    for (var v = -5; v <= 5; v++) {
      s += ln(TX + 13, y(v), TX + 25, y(v), v === 0 ? INK : MUTED, v === 0 ? 3 : 2);
      s += L(TX + 30, y(v) + 6, f(v), v < 0 ? '#1d4ed8' : INK, 18, 'start');
    }
    s += ln(TX + 54, y(-3), 210, y(-3), MUTED, 2, '4 4');
    s += L(290, y(-3) + 10, f(-3) + ' °C', '#1d4ed8', 30);
    s += T(290, 70, 'đọc: âm 3 độ C', 'read: minus 3 degrees C', { size: 18, weight: 800, fill: INK });
    s += T(290, 205, 'dưới 0 °C', 'below 0 °C', { size: 18, weight: 800, fill: '#1d4ed8' });
    return pic(s, 245);
  })();

  var picHeight = (function () {
    var SEA = 122, K = 0.17, s = '';                  // 0.17 px per metre: 500 m → 85 px up, −200 m → 34 px down
    function y(m) { return r1(SEA - K * m); }
    s += '<rect x="0" y="0" width="400" height="' + SEA + '" rx="16" fill="#e0f2fe"/><rect x="0" y="' + SEA + '" width="400" height="' + (235 - SEA) + '" fill="#bfdbfe"/>';
    s += '<path d="M0,' + SEA + ' q20,-6 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0" fill="none" stroke="' + BLUE + '" stroke-width="3"/>';
    s += ln(86, 18, 86, 200, INK, 2.5);
    [[500, '500 m'], [0, '0 m'], [-200, f(-200) + ' m']].forEach(function (p) {
      s += ln(78, y(p[0]), 94, y(p[0]), INK, 3) + L(72, y(p[0]) + 6, p[1], p[0] < 0 ? '#1d4ed8' : INK, 18, 'end');
    });
    s += ln(96, y(500), 170, y(500), MUTED, 2, '4 4') + plane(220, y(500));
    s += ln(96, y(-200), 150, y(-200), MUTED, 2, '4 4') + sub(200, y(-200));
    s += T(320, 150, 'mực nước biển', 'sea level', { size: 18, weight: 800, fill: '#1e3a8a' });
    return pic(s, 235);
  })();

  var picMoney = (function () {
    var s = ln(200, 20, 200, 190, '#cbd5e1', 2.5);
    s += T(100, 34, 'có', 'have', { size: 20, weight: 800, fill: GREEN }) + T(300, 34, 'nợ', 'owe', { size: 20, weight: 800, fill: RED });
    for (var i = 0; i < 5; i++) s += coin(24 + 38 * i, 96, GREEN, false);
    s += coin(278, 96, RED, true) + coin(322, 96, RED, true);
    s += L(100, 165, '+50', GREEN, 30) + L(300, 165, f(-20), RED, 30);
    s += T(200, 214, 'đơn vị: nghìn đồng', 'unit: thousand dong', { size: 18, weight: 700, fill: MUTED });
    return pic(s, 240);
  })();

  var picSetZ = (function () {
    var xs = [25, 70, 115, 160, 205, 250, 295, 340, 380], tok = ['…', f(-3), f(-2), f(-1), '0', '1', '2', '3', '…'];
    var s = L(200, 44, 'ℤ', PURPLE, 34);
    tok.forEach(function (t, i) { s += L(xs[i], 92, t, i >= 1 && i <= 3 ? RED : (i >= 5 && i <= 7 ? GREEN : INK), 24); });
    s += '<path d="M55,106 v8 h120 v-8" fill="none" stroke="' + RED + '" stroke-width="3"/><path d="M235,106 v8 h120 v-8" fill="none" stroke="' + GREEN + '" stroke-width="3"/>';
    s += T(115, 142, 'số nguyên âm', 'negative integers', { size: 18, weight: 800, fill: RED });
    s += T(295, 142, 'số nguyên dương', 'positive integers', { size: 18, weight: 800, fill: GREEN });
    s += T(205, 194, '0: không âm, không dương', '0: neither negative nor positive', { size: 18, weight: 800, fill: MUTED });
    return pic(s, 225);
  })();

  /* ---------- Chain 2: the number line and order ---------- */
  var picAxis = (function () {
    var n = nl(40, 350, 132, -5, 5), s = n.s;
    s += L(n.X(0), 108, 'O', MUTED, 18);
    s += arrowR(n.X(0) + 10, 80, 360, 80, GREEN, 4) + arrowR(n.X(0) - 10, 80, 40, 80, RED, 4);
    s += T(280, 34, 'chiều dương', 'positive direction', { size: 18, weight: 800, fill: GREEN });
    s += T(110, 34, 'chiều âm', 'negative direction', { size: 18, weight: 800, fill: RED });
    s += T(200, 205, 'gốc O là điểm 0', 'origin O is the point 0', { size: 18, weight: 700, fill: MUTED });
    return pic(s, 230);
  })();

  var picCompare = (function () {
    var n = nl(40, 350, 120, -6, 1), s = n.s;
    s += dot(n.X(-5), 120, 8, RED) + dot(n.X(-2), 120, 8, ORANGE);
    s += arrowR(n.X(-2), 84, n.X(-5) + 4, 84, MUTED, 3.5) + T(r1((n.X(-2) + n.X(-5)) / 2), 52, 'nằm trước', 'comes first', { size: 18, weight: 800, fill: MUTED });
    s += L(200, 205, f(-5) + ' &lt; ' + f(-2), INK, 28);
    return pic(s);
  })();

  var picZero = (function () {
    var n = nl(50, 330, 120, -3, 3), s = '<rect x="36" y="92" width="' + (n.X(0) - 36) + '" height="56" fill="#fee2e2"/><rect x="' + n.X(0) + '" y="92" width="' + (354 - n.X(0)) + '" height="56" fill="#dcfce7"/>' + n.s;
    s += dot(n.X(0), 120, 8, PURPLE) + T(110, 44, 'số âm', 'negatives', { size: 19, weight: 800, fill: RED }) + T(275, 44, 'số dương', 'positives', { size: 19, weight: 800, fill: GREEN });
    s += T(200, 196, 'số âm < 0 < số dương', 'negative < 0 < positive', { size: 19, weight: 800, fill: INK });
    return pic(s, 230);
  })();

  var picOpp = (function () {
    var n = nl(40, 360, 128, -4, 4), s = n.s;
    s += '<path d="M' + n.X(-3) + ',96 v-8 H' + n.X(0) + ' v8" fill="none" stroke="' + PURPLE + '" stroke-width="3"/><path d="M' + n.X(0) + ',96 v-8 H' + n.X(3) + ' v8" fill="none" stroke="' + PURPLE + '" stroke-width="3"/>';
    s += L(r1((n.X(-3) + n.X(0)) / 2), 80, '3', PURPLE, 18) + L(r1((n.X(3) + n.X(0)) / 2), 80, '3', PURPLE, 18);
    s += dot(n.X(-3), 128, 8, BLUE) + dot(n.X(3), 128, 8, BLUE);
    s += T(200, 36, 'cách O bằng nhau', 'same distance from O', { size: 18, weight: 800, fill: PURPLE });
    s += T(200, 202, '3 và ' + f(-3) + ' là hai số đối', '3 and ' + f(-3) + ' are opposites', { size: 19, weight: 800, fill: INK });
    return pic(s, 235);
  })();

  /* ---------- Chain 3: adding two integers with the same sign ---------- */
  var picAddPos = (function () {
    var n = nl(40, 350, 140, 0, 8, { ray: true }), s = n.s;
    s += mv(n, 0, 3, 100, 140, BLUE, '+3') + mv(n, 3, 7, 100, 140, GREEN, '+4');
    s += ring(n.X(7), 140, 10, GREEN);
    s += L(200, 212, '3 + 4 = 7', INK, 26);
    return pic(s, 230);
  })();
  var picAddNeg = (function () {
    var n = nl(40, 350, 140, -8, 1), s = n.s;
    s += mv(n, 0, -3, 100, 140, BLUE, f(-3)) + mv(n, -3, -7, 100, 140, RED, f(-4));
    s += ring(n.X(-7), 140, 10, RED);
    s += L(200, 212, '(' + f(-3) + ') + (' + f(-4) + ') = ' + f(-7), INK, 24);
    return pic(s, 230);
  })();
  var picParts = (function () {
    var s = L(170, 74, M, RED, 56) + L(206, 74, '7', BLUE, 56);
    s += arrowR(110, 118, 150, 86, RED, 3.5) + arrowR(262, 118, 222, 86, BLUE, 3.5);
    s += T(95, 140, 'phần dấu', 'sign part', { size: 18, weight: 800, fill: RED });
    s += T(282, 140, 'phần số tự nhiên', 'natural-number part', { size: 18, weight: 800, fill: BLUE });
    s += L(200, 206, '(' + f(-3) + ') + (' + f(-4) + ')', INK, 22);
    s += L(200, 240, '= ' + M + '(3 + 4) = ' + f(-7), INK, 22);
    return pic(s, 260);
  })();

  /* ---------- Chain 4: adding two integers with different signs ---------- */
  var picOppSum = (function () {
    var n = nl(40, 350, 150, -6, 2), s = n.s;
    s += mv(n, 0, -5, 112, 150, RED, f(-5)) + mv(n, -5, 0, 66, 150, GREEN, '+5');
    s += ring(n.X(0), 150, 10, GREEN);
    s += L(200, 222, '(' + f(-5) + ') + 5 = 0', INK, 24);
    return pic(s, 240);
  })();
  var picDiff1 = (function () {
    var n = nl(40, 350, 150, -6, 4), s = n.s;
    s += mv(n, 0, -5, 112, 150, RED, f(-5)) + mv(n, -5, -2, 66, 150, GREEN, '+3');
    s += ring(n.X(-2), 150, 10, GREEN);
    s += L(200, 222, '(' + f(-5) + ') + 3 = ' + f(-2), INK, 24);
    return pic(s, 240);
  })();
  var picDiff2 = (function () {
    var n = nl(40, 350, 150, -6, 4), s = n.s;
    s += mv(n, 0, -5, 112, 150, RED, f(-5)) + mv(n, -5, 3, 66, 150, GREEN, '+8');
    s += ring(n.X(3), 150, 10, GREEN);
    s += L(200, 222, '(' + f(-5) + ') + 8 = 3', INK, 24);
    return pic(s, 240);
  })();
  var picDiffRule = (function () {
    var s = '';
    s += L(200, 50, '(' + f(-5) + ') + 3 = ' + M + '(5 ' + M + ' 3) = ' + f(-2), INK, 22);
    s += L(200, 106, '(' + f(-5) + ') + 8 = 8 ' + M + ' 5 = 3', INK, 22);
    s += T(200, 152, 'số lớn trừ số nhỏ', 'bigger part minus smaller part', { size: 19, weight: 800, fill: PURPLE });
    s += T(200, 200, 'lấy dấu của phần lớn hơn', 'take the sign of the bigger part', { size: 19, weight: 800, fill: PURPLE });
    return pic(s, 235);
  })();

  /* ---------- Figure block: properties of addition ---------- */
  var figProps = (function () {
    var s = L(70, 66, '(' + f(-8) + ')', RED, 26) + L(128, 66, '+', INK, 26) + L(175, 66, '13', INK, 26) + L(222, 66, '+', INK, 26) + L(262, 66, '8', RED, 26);
    s += '<path d="M70,80 Q166,170 262,80" fill="none" stroke="' + RED + '" stroke-width="3" stroke-dasharray="7 5"/>' + L(166, 160, '0', RED, 22);
    s += L(200, 200, '= 0 + 13 = 13', GREEN, 26);
    return pic(s);
  })();

  /* ---------- Chain 5: subtracting = adding the opposite ---------- */
  var picPattern = (function () {
    var rows = [[1, 2], [2, 1], [3, 0], [4, -1]], s = '';
    s += '<rect x="40" y="148" width="320" height="40" rx="10" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="2.5"/>';
    rows.forEach(function (r, i) {
      s += L(200, 50 + 42 * i, '3 ' + M + ' ' + r[0] + ' = 3 + (' + f(-r[0]) + ') = ' + f(r[1]), i === 3 ? PURPLE : INK, 21);
    });
    return pic(s);
  })();
  var picSubSmall = (function () {
    var n = nl(40, 350, 150, -4, 4), s = n.s;
    s += mv(n, 0, 2, 112, 150, BLUE, '+2') + mv(n, 2, -3, 66, 150, RED, f(-5));
    s += ring(n.X(-3), 150, 10, RED);
    s += L(200, 222, '2 ' + M + ' 5 = 2 + (' + f(-5) + ') = ' + f(-3), INK, 22);
    return pic(s, 240);
  })();
  var picSubNeg = (function () {
    var n = nl(40, 350, 150, -1, 8), s = n.s;
    s += mv(n, 0, 4, 112, 150, BLUE, '+4') + mv(n, 4, 7, 66, 150, GREEN, '+3');
    s += ring(n.X(7), 150, 10, GREEN);
    s += L(200, 222, '4 ' + M + ' (' + f(-3) + ') = 4 + 3 = 7', INK, 22);
    return pic(s, 240);
  })();
  var picSubRule = (function () {
    var s = L(200, 70, 'a ' + M + ' b = a + (' + M + 'b)', PURPLE, 32);
    s += T(200, 128, 'trừ b là cộng số đối của b', 'subtract b = add the opposite of b', { size: 18, weight: 800, fill: INK });
    s += T(200, 190, 'số đối của ' + f(-3) + ' là 3', 'the opposite of ' + f(-3) + ' is 3', { size: 18, weight: 800, fill: GREEN });
    return pic(s, 225);
  })();

  /* ---------- Summary map: 400 wide, stacked (text ≥ 16 in a 400 frame) ---------- */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="620" rx="16" fill="#f8fafc"/>';
    s += '<g stroke="#94a3b8" stroke-width="3" fill="none"><path d="M140,110 L100,130"/><path d="M260,110 L300,130"/><path d="M200,110 V510"/></g>';
    function cell(x, y, stroke, inner, vi, en, ink) {
      return '<rect x="' + x + '" y="' + y + '" width="185" height="175" rx="16" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>' + inner +
        T(x + 92, y + 138, vi, en, { size: 18, weight: 800, fill: ink || INK });
    }
    s += box(60, 10, 280, 100, '#ede9fe', PURPLE, 3.5);
    s += T(200, 42, 'SỐ NGUYÊN ℤ', 'INTEGERS ℤ', { size: 22, weight: 800, fill: '#4c1d95' });
    s += L(200, 96, '…; ' + f(-2) + '; ' + f(-1) + '; 0; 1; 2; …', INK, 20);
    var a = nl(30, 160, 215, -6, 1, { labels: [-5, -2, 0], ls: 18 });
    s += cell(10, 130, BLUE, a.s + dot(a.X(-5), 215, 6, RED) + dot(a.X(-2), 215, 6, ORANGE) + L(102, 172, f(-5) + ' &lt; ' + f(-2), INK, 22),
      'Bên trái nhỏ hơn', 'Left is smaller', '#1d4ed8');
    var b = nl(225, 362, 215, -4, 4, { labels: [-3, 0, 3], ls: 18 });
    s += cell(205, 130, PURPLE, b.s + dot(b.X(-3), 215, 6, BLUE) + dot(b.X(3), 215, 6, BLUE) + L(297, 172, '3 + (' + f(-3) + ') = 0', INK, 19),
      'Hai số đối', 'Opposites', '#4c1d95');
    var c = nl(30, 160, 405, -8, 0, { labels: [-7, -3, 0], ls: 18 });
    s += cell(10, 320, ORANGE, c.s + mv(c, 0, -3, 378, 405, BLUE) + mv(c, -3, -7, 378, 405, RED) + L(100, 352, '(' + f(-3) + ') + (' + f(-4) + ') = ' + f(-7), INK, 18),
      'Cùng dấu: giữ dấu', 'Same signs: keep sign', '#c2410c');
    var d = nl(225, 362, 405, -6, 4, { labels: [-5, 0, 3], ls: 18 });
    s += cell(205, 320, ORANGE, d.s + mv(d, 0, -5, 384, 405, RED) + mv(d, -5, 3, 368, 405, GREEN) + L(297, 352, '(' + f(-5) + ') + 8 = 3', INK, 19),
      'Khác dấu: lấy hiệu', 'Different signs: subtract', '#c2410c');
    s += box(10, 510, 380, 100, '#fff', PURPLE, 3);
    s += L(200, 550, 'a ' + M + ' b = a + (' + M + 'b)', PURPLE, 24);
    s += T(200, 584, 'Trừ là cộng với số đối', 'Subtracting = adding the opposite', { size: 18, weight: 800, fill: INK });
    return s + '</svg>';
  })();

  /* ---------- Apply: a submarine 150 m below sea level dives 60 m deeper (vertical scale 0.8 px per metre) ---------- */
  var figSub = (function () {
    var SEA = 60, K = 0.8, s = '';
    function y(m) { return r1(SEA - K * m); }
    s += '<rect x="0" y="0" width="400" height="' + SEA + '" rx="16" fill="#e0f2fe"/><rect x="0" y="' + SEA + '" width="400" height="' + (250 - SEA) + '" fill="#bfdbfe"/>';
    s += ln(0, SEA, 400, SEA, BLUE, 3);
    s += T(300, 26, 'mực nước biển: 0 m', 'sea level: 0 m', { size: 18, weight: 800, fill: '#1e3a8a' });
    s += ln(80, SEA, 80, 236, INK, 2.5);
    [0, -50, -100, -150, -200].forEach(function (m) { s += ln(72, y(m), 88, y(m), INK, 2.5) + L(66, y(m) + 6, f(m), INK, 18, 'end'); });
    s += ln(88, y(-150), 150, y(-150), MUTED, 2, '4 4') + sub(200, y(-150));
    s += sub(200, y(-210), true) + L(200, y(-210) + 7, '?', PURPLE, 20);
    s += arrowR(290, y(-150), 290, y(-210), RED, 4.5);
    s += T(340, r1((y(-150) + y(-210)) / 2) - 4, 'lặn thêm', 'dives', { size: 18, weight: 800, fill: RED }) + L(280, r1((y(-150) + y(-210)) / 2) + 6, '60 m', RED, 18, 'end');
    return pic(s, 250);
  })();

  KL.registerLesson({
    id: 'm6-integers',
    version: 3,
    minutes: 32,
    summary: { vi: 'Vì sao −5 lại nhỏ hơn −2, và vì sao 2 − 5 vẫn tính được? Con ếch nhảy trên trục số sẽ chỉ cho con.', en: 'Why is −5 less than −2, and why can you still work out 2 − 5? A frog hopping on the number line shows you.' },

    terms: [
      { vi: 'số nguyên âm', en: 'negative integer', note: { vi: 'các số −1; −2; −3; …', en: 'the numbers −1; −2; −3; …' } },
      { vi: 'số nguyên dương', en: 'positive integer', note: { vi: 'các số tự nhiên khác 0: 1; 2; 3; …', en: 'the counting numbers except 0: 1; 2; 3; …' } },
      { vi: 'tập hợp số nguyên ℤ', en: 'the set of integers ℤ', note: { vi: 'gồm số nguyên âm, số 0 và số nguyên dương', en: 'the negative integers, 0 and the positive integers' } },
      { vi: 'trục số, gốc O', en: 'number line, origin O' },
      { vi: 'chiều dương, chiều âm', en: 'positive direction, negative direction', note: { vi: 'từ trái sang phải là chiều dương', en: 'left to right is the positive direction' } },
      { vi: 'số đối', en: 'opposite number', note: { vi: 'hai số cách gốc O bằng nhau, ở hai phía; số đối của 0 là 0', en: 'two numbers at the same distance from O on opposite sides; the opposite of 0 is 0' } },
      { vi: 'phần dấu, phần số tự nhiên', en: 'sign part, natural-number part', note: { vi: 'số −7 có phần dấu "−" và phần số tự nhiên 7', en: 'the number −7 has the sign part "−" and the natural-number part 7' } },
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
        scenario: { vi: 'Một ngày mùa đông trên núi cao, buổi sáng nhiệt kế chỉ −2 °C. Đến đêm, trời lạnh thêm 4 °C nữa.', en: 'On a winter day high in the mountains, the thermometer reads −2 °C in the morning. At night it gets 4 °C colder.' },
        figure: { svg: figHook, alt: { vi: 'Nhiệt kế chỉ −2 °C. Mũi tên xanh đi xuống 4 vạch, tới dấu hỏi.', en: 'A thermometer at −2 °C. A blue arrow goes down 4 marks to a question mark.' } },
        prompt: { vi: 'Ban đêm nhiệt kế chỉ bao nhiêu độ?', en: 'What does the thermometer read at night?' },
        options: [
          { text: { vi: '2 °C, vì 4 − 2 = 2', en: '2 °C, because 4 − 2 = 2' } },
          { text: { vi: '−6 °C', en: '−6 °C' } },
          { text: { vi: '6 °C, vì 2 + 4 = 6', en: '6 °C, because 2 + 4 = 6' } }
        ],
        answer: 1,
        reveal: { vi: 'Đáp án là −6 °C. Lạnh thêm là đi xuống trên nhiệt kế: từ −2 xuống thêm 4 vạch thì tới −6. Ta viết (−2) + (−4) = −6, hay −2 − 4 = −6. Trời đã lạnh mà lạnh thêm thì càng âm, không thể thành số dương.', en: 'The answer is −6 °C. Getting colder means going down the thermometer: from −2, four more marks down is −6. We write (−2) + (−4) = −6, or −2 − 4 = −6. Cold that gets colder only goes further below 0; it cannot turn positive.' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Con ếch đứng trên trục số từ −8 đến 8. Con chọn **số bắt đầu**, chọn **cộng** hay **trừ**, chọn **số thứ hai**, rồi bấm **Nhảy!**. Ếch nhảy từng bước một, mũi tên cho thấy nó đi về phía nào và đi bao xa. Đoán kết quả trước khi bấm nhé. Chế độ **Nhiệt kế** dùng đúng các số ấy cho nhiệt độ tăng, giảm.', en: 'The frog stands on a number line from −8 to 8. Pick the **start**, choose **add** or **subtract**, pick the **second number**, then press **Jump!**. The frog hops one step at a time, and an arrow shows which way it went and how far. Guess the result before you press. **Thermometer** mode uses the same numbers for temperatures rising and dropping.' },
        widget: 'm6-integers/frog-line',
        tasks: [
          { id: 'same', auto: true, text: { vi: 'Cộng hai số âm, ví dụ (−3) + (−4). Ếch đi về phía nào? Kết quả âm hay dương?', en: 'Add two negative numbers, for example (−3) + (−4). Which way does the frog go? Is the result negative or positive?' } },
          { id: 'diff', auto: true, text: { vi: 'Cộng hai số khác dấu, ví dụ (−5) + 3 rồi (−5) + 8. Lần nào ếch vượt qua 0?', en: 'Add two numbers with different signs, for example (−5) + 3, then (−5) + 8. Which time does the frog cross 0?' } },
          { id: 'sub', auto: true, text: { vi: 'Làm một phép trừ cho số âm, ví dụ 4 − (−3). Ếch nhảy sang trái hay sang phải?', en: 'Subtract a negative number, for example 4 − (−3). Does the frog hop left or right?' } },
          { id: 'thermo', auto: true, text: { vi: 'Bật chế độ Nhiệt kế. Cho nhiệt độ −2 °C giảm 4 °C và đọc nhiệt độ mới.', en: 'Switch to Thermometer mode. Start at −2 °C, drop 4 °C and read the new temperature.' } }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: { vi: 'Số tự nhiên đếm được đồ vật. Nhưng nhiệt độ dưới 0 °C, chỗ sâu dưới mực nước biển, hay tiền đang nợ thì viết bằng số nào?', en: 'Counting numbers count things. But which numbers describe temperatures below 0 °C, depths below sea level, or money you owe?' } },
          { type: 'chain', title: { vi: 'Số nguyên âm ở quanh con', en: 'Negative integers around you' }, items: [
            { svg: picTherm, alt: { vi: 'Nhiệt kế từ −5 đến 5 độ C, vùng dưới 0 tô xanh. Cột đỏ dừng ở −3 °C.', en: 'A thermometer from −5 to 5 degrees C with the part below 0 shaded blue. The red column stops at −3 °C.' },
              text: { vi: 'Nhiệt kế có vạch dưới 0 °C. Ba độ dưới 0 viết là −3 °C, đọc là "âm 3 độ C".', en: 'A thermometer has marks below 0 °C. Three degrees below 0 is written −3 °C and read "minus 3 degrees C".' } },
            { svg: picHeight, alt: { vi: 'Thước độ cao đúng tỉ lệ: máy bay ở 500 m, mực nước biển 0 m, tàu ngầm ở −200 m.', en: 'A height scale drawn to scale: a plane at 500 m, sea level 0 m, a submarine at −200 m.' },
              text: { vi: 'Mực nước biển là 0 m. Máy bay cao 500 m. Tàu ngầm ở 200 m dưới mặt biển có độ cao −200 m.', en: 'Sea level is 0 m. The plane is at 500 m. A submarine 200 m under the sea is at a height of −200 m.' } },
            { svg: picMoney, alt: { vi: 'Bên trái 5 đồng xu 10 nghìn đang có: +50. Bên phải 2 đồng xu đứt nét đang nợ: −20.', en: 'Left: 5 coins of 10 thousand that you have: +50. Right: 2 dashed coins that you owe: −20.' },
              text: { vi: 'Số dương chỉ tiền đang có, số âm chỉ tiền đang nợ. Có 50 nghìn là +50, nợ 20 nghìn là −20.', en: 'Positive numbers show money you have, negative numbers show money you owe. Having 50 thousand is +50, owing 20 thousand is −20.' } },
            { svg: picSetZ, alt: { vi: 'Tập hợp ℤ = {…; −3; −2; −1; 0; 1; 2; 3; …}: số nguyên âm màu đỏ, số nguyên dương màu xanh, số 0 ở giữa.', en: 'The set ℤ = {…; −3; −2; −1; 0; 1; 2; 3; …}: negative integers in red, positive integers in green, 0 in the middle.' },
              text: { vi: 'Số nguyên âm, số 0 và số nguyên dương gộp lại thành tập hợp số nguyên **ℤ**. Số 0 không âm, cũng không dương.', en: 'Negative integers, 0 and positive integers together make the set of integers **ℤ**. Zero is neither negative nor positive.' } }
          ] },
          { type: 'chain', title: { vi: 'Trục số: bên trái nhỏ hơn', en: 'The number line: left is smaller' }, items: [
            { svg: picAxis, alt: { vi: 'Trục số từ −5 đến 5, gốc O ở điểm 0. Mũi tên xanh sang phải là chiều dương, mũi tên đỏ sang trái là chiều âm.', en: 'A number line from −5 to 5 with origin O at 0. A green arrow to the right is the positive direction, a red arrow to the left the negative direction.' },
              text: { vi: 'Đặt số âm bên trái 0, ta được trục số gốc O. Từ trái sang phải là chiều dương, ngược lại là chiều âm.', en: 'Put the negative numbers left of 0 to get a number line with origin O. Left to right is the positive direction; the other way is negative.' } },
            { svg: picCompare, alt: { vi: 'Trục số từ −6 đến 1: điểm −5 nằm trước điểm −2, nên −5 < −2.', en: 'A number line from −6 to 1: the point −5 comes before the point −2, so −5 < −2.' },
              text: { vi: 'Điểm a nằm trước (bên trái) điểm b thì a < b. Điểm −5 nằm trước −2, nên −5 < −2.', en: 'If point a comes before (left of) point b, then a < b. The point −5 is left of −2, so −5 < −2.' } },
            { svg: picZero, alt: { vi: 'Trục số: bên trái 0 tô đỏ là số âm, bên phải 0 tô xanh là số dương.', en: 'Number line: left of 0 in red are the negatives, right of 0 in green are the positives.' },
              text: { vi: 'Mọi số nguyên âm đều nằm trước 0. Vậy mọi số âm nhỏ hơn 0 và nhỏ hơn mọi số dương.', en: 'Every negative integer is left of 0. So every negative number is less than 0 and less than every positive number.' } },
            { svg: picOpp, alt: { vi: 'Trục số từ −4 đến 4: điểm −3 và điểm 3 cùng cách O 3 đơn vị, ở hai phía.', en: 'A number line from −4 to 4: the points −3 and 3 are both 3 units from O, on opposite sides.' },
              text: { vi: 'Điểm 3 và điểm −3 cách gốc O bằng nhau, ở hai phía. Ta gọi 3 và −3 là hai **số đối**.', en: 'The points 3 and −3 are the same distance from O, on opposite sides. We call 3 and −3 **opposite numbers**.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"−5 > −2 vì 5 > 2."** Sai. Trời −5 °C lạnh hơn −2 °C, nợ 5 nghìn nghèo hơn nợ 2 nghìn. Trên trục số, −5 nằm trước −2, nên −5 < −2.', en: '**"−5 > −2 because 5 > 2."** Wrong. −5 °C is colder than −2 °C, and owing 5 thousand is worse than owing 2 thousand. On the number line −5 comes before −2, so −5 < −2.' } },
          { type: 'check', question: { id: 'c-compare', type: 'mcq',
            prompt: { vi: 'Hai số −9 và −6, số nào lớn hơn?', en: 'Which is greater, −9 or −6?' },
            options: [
              { text: { vi: '−6', en: '−6' }, correct: true, feedback: { vi: 'Đúng. Trên trục số, −6 nằm sau −9 (bên phải), nên −6 > −9. Số âm nào gần 0 hơn thì lớn hơn.', en: 'Right. On the number line −6 is after −9 (to its right), so −6 > −9. The negative number closer to 0 is greater.' } },
              { text: { vi: '−9', en: '−9' }, feedback: { vi: 'Con đã so 9 với 6 rồi giữ nguyên chiều. Với số âm thì ngược lại: −9 nằm trước −6 trên trục số, nên −9 nhỏ hơn.', en: 'You compared 9 with 6 and kept that order. For negatives it flips: −9 comes before −6 on the line, so −9 is smaller.' } },
              { text: { vi: 'Bằng nhau', en: 'They are equal' }, feedback: { vi: 'Hai số này ứng với hai điểm khác nhau trên trục số, nên không bằng nhau. Điểm −6 nằm bên phải điểm −9.', en: 'These are two different points on the number line, so they are not equal. The point −6 is to the right of −9.' } }
            ],
            explain: { vi: 'So sánh hai số nguyên: số nào nằm bên phải trên trục số thì lớn hơn. Nếu a > b > 0 thì −a < −b.', en: 'To compare two integers: the one further right on the number line is greater. If a > b > 0, then −a < −b.' } } },
          { type: 'chain', title: { vi: 'Cộng hai số nguyên cùng dấu', en: 'Adding two integers with the same sign' }, items: [
            { svg: picAddPos, alt: { vi: 'Tia số từ 0 đến 8: mũi tên xanh dương 0 đến 3, mũi tên xanh lá 3 đến 7. 3 + 4 = 7.', en: 'A number ray from 0 to 8: a blue arrow 0 to 3, a green arrow 3 to 7. 3 + 4 = 7.' },
              text: { vi: 'Cộng số dương là đi theo chiều dương. 3 + 4: đi phải 3 bước, rồi đi tiếp 4 bước, tới 7.', en: 'Adding a positive number is moving in the positive direction. 3 + 4: go right 3 steps, then 4 more, to 7.' } },
            { svg: picAddNeg, alt: { vi: 'Trục số từ −8 đến 1: mũi tên xanh từ 0 sang trái 3 bước tới −3, mũi tên đỏ sang trái tiếp 4 bước tới −7.', en: 'A number line from −8 to 1: a blue arrow from 0 left 3 steps to −3, a red arrow left 4 more steps to −7.' },
              text: { vi: 'Cộng số âm là đi theo chiều âm. (−3) + (−4): đi trái 3 bước, rồi trái thêm 4 bước, tới −7.', en: 'Adding a negative number is moving in the negative direction. (−3) + (−4): go left 3 steps, then 4 more, to −7.' } },
            { svg: picParts, alt: { vi: 'Số −7 có phần dấu "−" và phần số tự nhiên 7. (−3) + (−4) = −(3 + 4) = −7.', en: 'The number −7 has the sign part "−" and the natural-number part 7. (−3) + (−4) = −(3 + 4) = −7.' },
              text: { vi: 'Muốn cộng hai số nguyên âm, ta cộng phần số tự nhiên rồi đặt dấu "−" trước kết quả.', en: 'To add two negative integers, add their natural-number parts, then put a "−" sign in front.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"(−3) + (−4) = 7."** Sai. Hai lần đi sang trái không thể đưa con sang bên phải 0. Lạnh rồi lạnh thêm thì càng lạnh. Tổng hai số âm luôn là số âm: −7.', en: '**"(−3) + (−4) = 7."** Wrong. Two moves to the left cannot bring you to the right of 0. Cold and then colder is even colder. The sum of two negative numbers is always negative: −7.' } },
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
            prompt: { vi: 'Tính 6 + (−9).', en: 'Work out 6 + (−9).' },
            options: [
              { text: { vi: '−3', en: '−3' }, correct: true, feedback: { vi: 'Đúng. Khác dấu nên lấy 9 − 6 = 3. Phần 9 của số âm lớn hơn, nên đặt dấu "−": kết quả −3.', en: 'Right. Different signs, so 9 − 6 = 3. The negative number has the bigger part (9), so the sign is "−": the result is −3.' } },
              { text: { vi: '3', en: '3' }, feedback: { vi: 'Con lấy đúng hiệu 9 − 6 = 3 nhưng quên dấu. Từ 6 đi trái 9 bước thì vượt qua 0 về phía âm, nên kết quả là −3.', en: 'You found the difference 9 − 6 = 3 but lost the sign. From 6, going 9 steps left crosses 0 to the negative side, so it is −3.' } },
              { text: { vi: '−15', en: '−15' }, feedback: { vi: 'Con đã cộng 6 + 9 như hai số cùng dấu. Ở đây hai số khác dấu: hai chiều đi bù trừ nhau, nên phải lấy hiệu 9 − 6.', en: 'You added 6 + 9 as if the signs were the same. Here the signs differ: the two moves cancel partly, so take the difference 9 − 6.' } }
            ],
            explain: { vi: 'Cộng hai số khác dấu: lấy phần số tự nhiên lớn trừ phần nhỏ, rồi đặt dấu của số có phần lớn hơn.', en: 'Adding two numbers with different signs: subtract the smaller natural-number part from the bigger one and use the sign of the number with the bigger part.' } } },
          { type: 'figure', svg: figProps,
            alt: { vi: '(−8) + 13 + 8: nối −8 với 8 thành 0, còn lại 0 + 13 = 13.', en: '(−8) + 13 + 8: link −8 with 8 to make 0, leaving 0 + 13 = 13.' },
            caption: { vi: 'Đổi chỗ (tính chất giao hoán) và nhóm (tính chất kết hợp) hai số đối để tính nhanh.', en: 'Swap the order (commutative property) and group (associative property) the two opposites to work it out fast.' } },
          { type: 'chain', title: { vi: 'Trừ là cộng với số đối', en: 'Subtracting is adding the opposite' }, items: [
            { svg: picPattern, alt: { vi: 'Bốn dòng: 3 − 1 = 3 + (−1) = 2; 3 − 2 = 3 + (−2) = 1; 3 − 3 = 3 + (−3) = 0; 3 − 4 = 3 + (−4) = −1.', en: 'Four rows: 3 − 1 = 3 + (−1) = 2; 3 − 2 = 3 + (−2) = 1; 3 − 3 = 3 + (−3) = 0; 3 − 4 = 3 + (−4) = −1.' },
              text: { vi: 'Nhìn ba dòng đầu: trừ 1 cũng như cộng −1. Theo đúng quy luật ấy, 3 − 4 = 3 + (−4) = −1.', en: 'Look at the first three rows: subtracting 1 is the same as adding −1. Following the same pattern, 3 − 4 = 3 + (−4) = −1.' } },
            { svg: picSubSmall, alt: { vi: 'Trục số từ −4 đến 4: từ 0 sang phải 2 bước tới 2, rồi sang trái 5 bước tới −3.', en: 'A number line from −4 to 4: from 0 right 2 steps to 2, then left 5 steps to −3.' },
              text: { vi: 'Vậy 2 − 5 vẫn làm được: 2 + (−5), từ 2 đi trái 5 bước, qua 0, tới −3.', en: 'So 2 − 5 can be done: 2 + (−5), from 2 go 5 steps left, past 0, to −3.' } },
            { svg: picSubNeg, alt: { vi: 'Trục số từ −1 đến 8: từ 0 sang phải 4 bước tới 4, rồi sang phải tiếp 3 bước tới 7.', en: 'A number line from −1 to 8: from 0 right 4 steps to 4, then right 3 more steps to 7.' },
              text: { vi: 'Trừ một số âm: 4 − (−3) = 4 + 3 = 7. Số đối của −3 là 3, nên ếch đi sang phải.', en: 'Subtracting a negative: 4 − (−3) = 4 + 3 = 7. The opposite of −3 is 3, so the frog moves right.' } },
            { svg: picSubRule, alt: { vi: 'Quy tắc a − b = a + (−b): trừ b là cộng số đối của b. Số đối của −3 là 3.', en: 'The rule a − b = a + (−b): subtracting b is adding the opposite of b. The opposite of −3 is 3.' },
              text: { vi: 'Muốn trừ a cho b, ta cộng a với số đối của b: **a − b = a + (−b)**.', en: 'To subtract b from a, add a and the opposite of b: **a − b = a + (−b)**.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"2 − 5 không làm được"** và **"4 − (−3) = 4 − 3"**. Cả hai đều sai. Trên trục số, 2 − 5 = −3. Trừ một số âm là cộng số đối của nó: 4 − (−3) = 4 + 3 = 7.', en: '**"2 − 5 cannot be done"** and **"4 − (−3) = 4 − 3"**. Both are wrong. On the number line, 2 − 5 = −3. Subtracting a negative number is adding its opposite: 4 − (−3) = 4 + 3 = 7.' } },
          { type: 'check', question: { id: 'c-sub', type: 'mcq',
            prompt: { vi: 'Tính 5 − (−2).', en: 'Work out 5 − (−2).' },
            options: [
              { text: { vi: '7', en: '7' }, correct: true, feedback: { vi: 'Đúng. Số đối của −2 là 2, nên 5 − (−2) = 5 + 2 = 7.', en: 'Right. The opposite of −2 is 2, so 5 − (−2) = 5 + 2 = 7.' } },
              { text: { vi: '3', en: '3' }, feedback: { vi: 'Con đã bỏ ngoặc mà giữ dấu trừ: 5 − 2. Phải đổi −2 thành số đối của nó là 2, rồi cộng: 5 + 2.', en: 'You dropped the brackets but kept the minus: 5 − 2. Change −2 into its opposite, 2, then add: 5 + 2.' } },
              { text: { vi: '−7', en: '−7' }, feedback: { vi: 'Nhiều dấu trừ không làm kết quả âm. 5 − (−2) = 5 + 2: ếch từ 5 đi sang phải, nên kết quả lớn hơn 5.', en: 'More minus signs do not make the result negative. 5 − (−2) = 5 + 2: the frog goes right from 5, so the result is bigger than 5.' } }
            ],
            explain: { vi: 'Trừ đi một số là cộng với số đối của số đó: a − b = a + (−b).', en: 'Subtracting a number is adding its opposite: a − b = a + (−b).' } } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: { vi: 'Sơ đồ: ở trên là tập hợp số nguyên ℤ = {…; −2; −1; 0; 1; 2; …}. Bốn ô: bên trái nhỏ hơn (−5 < −2); hai số đối (3 + (−3) = 0); cùng dấu thì cộng, giữ dấu ((−3) + (−4) = −7); khác dấu thì lấy hiệu ((−5) + 8 = 3). Ô dưới: trừ là cộng với số đối, a − b = a + (−b).', en: 'Map: at the top, the set of integers ℤ = {…; −2; −1; 0; 1; 2; …}. Four boxes: left is smaller (−5 < −2); opposites (3 + (−3) = 0); same signs: add and keep the sign ((−3) + (−4) = −7); different signs: take the difference ((−5) + 8 = 3). Bottom box: subtracting is adding the opposite, a − b = a + (−b).' },
          caption: { vi: 'Cả bài trong một hình.', en: 'The whole lesson in one picture.' } },
        keyPoints: [
          { svg: picSetZ, alt: { vi: 'Tập hợp ℤ gồm số nguyên âm, số 0, số nguyên dương.', en: 'The set ℤ: negative integers, 0, positive integers.' },
            text: { vi: 'ℤ gồm số nguyên âm, số 0 và số nguyên dương.', en: 'ℤ is made of the negative integers, 0 and the positive integers.' } },
          { svg: picCompare, alt: { vi: '−5 nằm trước −2 trên trục số: −5 < −2.', en: '−5 comes before −2 on the number line: −5 < −2.' },
            text: { vi: 'Điểm nằm bên trái thì nhỏ hơn. Mọi số âm nhỏ hơn 0.', en: 'The point further left is smaller. Every negative number is less than 0.' } },
          { svg: picOpp, alt: { vi: '3 và −3 cách O bằng nhau: hai số đối.', en: '3 and −3 are the same distance from O: opposites.' },
            text: { vi: 'Hai số đối cách đều gốc O, tổng của chúng bằng 0.', en: 'Opposite numbers are equally far from O, and their sum is 0.' } },
          { svg: picParts, alt: { vi: '(−3) + (−4) = −(3 + 4) = −7.', en: '(−3) + (−4) = −(3 + 4) = −7.' },
            text: { vi: 'Hai số âm: cộng phần số tự nhiên, đặt dấu "−".', en: 'Two negatives: add the natural-number parts, put a "−" in front.' } },
          { svg: picDiffRule, alt: { vi: '(−5) + 3 = −2 và (−5) + 8 = 3.', en: '(−5) + 3 = −2 and (−5) + 8 = 3.' },
            text: { vi: 'Khác dấu: lấy hiệu hai phần, dấu theo phần lớn hơn.', en: 'Different signs: take the difference, with the sign of the bigger part.' } },
          { svg: picSubNeg, alt: { vi: '4 − (−3) = 4 + 3 = 7 trên trục số.', en: '4 − (−3) = 4 + 3 = 7 on the number line.' },
            text: { vi: 'Trừ là cộng với số đối: a − b = a + (−b).', en: 'Subtracting is adding the opposite: a − b = a + (−b).' } }
        ]
      ,
        links: [{"lesson":"m3-numbers-10000","note":{"vi":"Số nguyên mở rộng tập số tự nhiên về phía bên trái số 0 để biểu diễn nợ, độ sâu và nhiệt độ âm.","en":"Integers extend natural numbers to the left of 0 for debt, depth and below-zero temperatures."}},{"lesson":"m7-rational","note":{"vi":"Quy tắc dấu cộng, trừ, nhân số nguyên ở bài này là nền tảng cho số hữu tỉ lớp 7.","en":"The sign rules learned here carry straight into Grade 7 rational numbers."}}]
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
            wrongFeedback: { vi: 'Số âm đứng trước 0, số dương đứng sau 0. Trong hai số âm, số nào xa 0 hơn thì nhỏ hơn: −7 < −3.', en: 'Negatives come before 0, positives after 0. Of two negatives, the one further from 0 is smaller: −7 < −3.' },
            explain: { vi: 'Thứ tự đúng là −7 < −3 < 0 < 2 < 6, giống như đọc các điểm trên trục số từ trái sang phải.', en: 'The right order is −7 < −3 < 0 < 2 < 6, just like reading the points on the number line from left to right.' } },

          { id: 'p-sign', type: 'classify', kind: 'predict',
            prompt: { vi: 'Không cần tính hết, con đoán kết quả mỗi phép tính là số âm, số 0 hay số dương.', en: 'Without working everything out, predict whether each result is negative, zero or positive.' },
            buckets: [
              { id: 'neg', label: { vi: 'Số âm', en: 'Negative' } },
              { id: 'zero', label: { vi: 'Bằng 0', en: 'Zero' } },
              { id: 'pos', label: { vi: 'Số dương', en: 'Positive' } }
            ],
            items: [
              { text: { vi: '(−6) + (−2)', en: '(−6) + (−2)' }, bucket: 'neg', feedback: { vi: 'Hai số âm cộng lại vẫn âm: −8.', en: 'Two negatives add to a negative: −8.' } },
              { text: { vi: '(−4) + 4', en: '(−4) + 4' }, bucket: 'zero', feedback: { vi: '−4 và 4 là hai số đối, tổng bằng 0.', en: '−4 and 4 are opposites, so the sum is 0.' } },
              { text: { vi: '7 + (−3)', en: '7 + (−3)' }, bucket: 'pos', feedback: { vi: 'Khác dấu, phần 7 lớn hơn phần 3, nên lấy dấu "+": 4.', en: 'Different signs, and 7 is bigger than 3, so the sign is "+": 4.' } },
              { text: { vi: '(−9) + 5', en: '(−9) + 5' }, bucket: 'neg', feedback: { vi: 'Khác dấu, phần 9 của số âm lớn hơn, nên kết quả âm: −4.', en: 'Different signs, and the negative number has the bigger part (9), so it is negative: −4.' } },
              { text: { vi: '2 − 6', en: '2 − 6' }, bucket: 'neg', feedback: { vi: '2 − 6 = 2 + (−6): đi trái 6 bước từ 2 thì qua 0, tới −4.', en: '2 − 6 = 2 + (−6): 6 steps left from 2 crosses 0, to −4.' } },
              { text: { vi: '(−1) − (−8)', en: '(−1) − (−8)' }, bucket: 'pos', feedback: { vi: 'Trừ −8 là cộng 8: (−1) + 8 = 7, số dương.', en: 'Subtracting −8 is adding 8: (−1) + 8 = 7, positive.' } }
            ],
            explain: { vi: 'Nhìn dấu và phần số tự nhiên: hai số âm cho số âm; hai số đối cho 0; khác dấu thì theo dấu của số có phần lớn hơn. Phép trừ thì đổi sang cộng số đối trước.', en: 'Look at the signs and the natural-number parts: two negatives give a negative; opposites give 0; with different signs, follow the number with the bigger part. For subtraction, change to adding the opposite first.' } },

          { id: 'p-err-add', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Bạn Minh viết (−6) + (−3) = 9. Minh sai ở đâu?', en: 'Minh writes (−6) + (−3) = 9. Where is Minh wrong?' },
            options: [
              { text: { vi: 'Tổng hai số âm là số âm: −9', en: 'Two negatives add to a negative: −9' }, correct: true, feedback: { vi: 'Đúng. Cộng phần số tự nhiên 6 + 3 = 9 rồi giữ dấu "−". Đi trái 6 bước rồi trái thêm 3 bước thì tới −9.', en: 'Right. Add the parts 6 + 3 = 9 and keep the "−" sign. Six steps left and three more steps left lands on −9.' } },
              { text: { vi: 'Phải lấy 6 − 3, kết quả là 3', en: 'It should be 6 − 3, giving 3' }, feedback: { vi: 'Lấy hiệu chỉ dùng khi hai số khác dấu. Ở đây cả hai số đều âm, hai bước đi cùng chiều nên phải cộng dồn.', en: 'Taking the difference is only for different signs. Here both numbers are negative, so the two moves go the same way and add up.' } },
              { text: { vi: 'Minh đúng, hai dấu trừ thành dấu cộng', en: 'Minh is right, two minuses make a plus' }, feedback: { vi: 'Phép cộng hai số âm không có quy tắc "hai dấu trừ thành cộng". Lạnh rồi lạnh thêm thì càng lạnh: kết quả là −9.', en: 'There is no "two minuses make a plus" rule for adding two negatives. Cold then colder is even colder: the result is −9.' } }
            ],
            explain: { vi: 'Muốn cộng hai số nguyên âm, ta cộng phần số tự nhiên của chúng rồi đặt dấu "−" trước kết quả.', en: 'To add two negative integers, add their natural-number parts and put a "−" sign in front of the result.' } },

          { id: 'p-err-sub', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Bạn Lan tính 4 − (−6) = 4 − 6 = −2. Lan sai ở bước nào?', en: 'Lan works out 4 − (−6) = 4 − 6 = −2. Which step is wrong?' },
            options: [
              { text: { vi: 'Trừ −6 phải thành cộng 6: 10', en: 'Subtracting −6 must become adding 6: 10' }, correct: true, feedback: { vi: 'Đúng. Số đối của −6 là 6, nên 4 − (−6) = 4 + 6 = 10. Lan đã bỏ ngoặc mà không đổi dấu.', en: 'Right. The opposite of −6 is 6, so 4 − (−6) = 4 + 6 = 10. Lan dropped the brackets without changing the sign.' } },
              { text: { vi: 'Bước cuối: 4 − 6 phải bằng 2', en: 'The last step: 4 − 6 should be 2' }, feedback: { vi: '4 − 6 = −2 là đúng: từ 4 đi trái 6 bước thì tới −2. Lỗi nằm ở bước đầu, khi Lan đổi 4 − (−6) thành 4 − 6.', en: '4 − 6 = −2 is correct: 6 steps left from 4 is −2. The mistake is in the first step, turning 4 − (−6) into 4 − 6.' } },
              { text: { vi: 'Không sai, bỏ ngoặc là xong', en: 'Nothing is wrong, just drop the brackets' }, feedback: { vi: 'Bỏ ngoặc như vậy là coi 4 − (−6) giống 4 − 6, mà hai phép tính này khác nhau. Trừ một số âm là cộng số đối của nó.', en: 'Dropping the brackets like that treats 4 − (−6) as 4 − 6, but they are different. Subtracting a negative means adding its opposite.' } }
            ],
            explain: { vi: 'a − b = a + (−b). Với b = −6 thì số đối là 6, nên 4 − (−6) = 4 + 6 = 10.', en: 'a − b = a + (−b). With b = −6 the opposite is 6, so 4 − (−6) = 4 + 6 = 10.' } },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Ếch đang đứng ở điểm −2. Nếu con **trừ** đi một số nguyên âm thì ếch dừng ở đâu so với −2?', en: 'The frog stands at −2. If you **subtract** a negative integer, where does the frog stop compared with −2?' },
            options: [
              { text: { vi: 'Bên phải −2 (lớn hơn)', en: 'Right of −2 (greater)' }, correct: true, feedback: { vi: 'Đúng. Trừ một số âm là cộng số đối của nó, mà số đối ấy dương. Ví dụ (−2) − (−3) = (−2) + 3 = 1.', en: 'Right. Subtracting a negative is adding its opposite, which is positive. For example (−2) − (−3) = (−2) + 3 = 1.' } },
              { text: { vi: 'Bên trái −2, vì trừ thì nhỏ đi', en: 'Left of −2, because subtracting makes smaller' }, feedback: { vi: '"Trừ thì nhỏ đi" chỉ đúng khi trừ số dương. Trừ số âm là cộng một số dương, nên ếch nhảy sang phải.', en: '"Subtracting makes it smaller" is only true for positive numbers. Subtracting a negative adds a positive, so the frog hops right.' } },
              { text: { vi: 'Đứng yên ở −2', en: 'It stays at −2' }, feedback: { vi: 'Ếch chỉ đứng yên khi trừ 0. Trừ −3 chẳng hạn là cộng 3, nên ếch nhảy 3 bước sang phải.', en: 'The frog only stays put when you subtract 0. Subtracting −3, for example, is adding 3, so it hops 3 steps right.' } }
            ],
            explain: { vi: 'Dấu của số được cộng quyết định chiều đi. Trừ số âm là cộng số dương, nên luôn đi sang phải.', en: 'The sign of the number you add decides the direction. Subtracting a negative is adding a positive, so you always move right.' } },

          { id: 'p-calc-add', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Tính (−15) + 9.', en: 'Work out (−15) + 9.' },
            answer: -6, tolerance: 0,
            commonErrors: [
              { value: 6, feedback: { vi: 'Con lấy đúng 15 − 9 = 6 nhưng quên dấu. Số âm có phần 15 lớn hơn, nên kết quả mang dấu "−".', en: 'You found 15 − 9 = 6 but lost the sign. The negative number has the bigger part (15), so the result is negative.' } },
              { value: -24, feedback: { vi: 'Con cộng 15 + 9 như hai số cùng dấu. Hai số khác dấu thì phải lấy hiệu 15 − 9.', en: 'You added 15 + 9 as if the signs were the same. With different signs, take the difference 15 − 9.' } },
              { value: 24, feedback: { vi: 'Con bỏ dấu âm và cộng 15 + 9. Phải bắt đầu từ −15 rồi đi phải 9 bước.', en: 'You dropped the minus sign and added 15 + 9. Start at −15 and go 9 steps right.' } }
            ],
            wrongFeedback: { vi: 'Khác dấu: 15 − 9 = 6. Phần 15 của số âm lớn hơn, nên kết quả là −6.', en: 'Different signs: 15 − 9 = 6. The negative number has the bigger part, so the result is −6.' },
            explain: { vi: '(−15) + 9 = −(15 − 9) = −6. Từ −15 đi phải 9 bước, vẫn chưa tới 0.', en: '(−15) + 9 = −(15 − 9) = −6. From −15, 9 steps right does not reach 0 yet.' } },

          { id: 'p-calc-sub', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Tính (−7) − 8.', en: 'Work out (−7) − 8.' },
            answer: -15, tolerance: 0,
            commonErrors: [
              { value: 1, feedback: { vi: 'Con đã tính (−7) + 8. Trừ 8 là cộng số đối của 8, tức là cộng −8.', en: 'You worked out (−7) + 8. Subtracting 8 is adding the opposite of 8, that is −8.' } },
              { value: -1, feedback: { vi: 'Con lấy hiệu 8 − 7 như hai số khác dấu. Nhưng (−7) − 8 = (−7) + (−8): hai số âm, phải cộng dồn.', en: 'You took the difference 8 − 7 as if the signs were different. But (−7) − 8 = (−7) + (−8): two negatives, so they add up.' } },
              { value: 15, feedback: { vi: 'Con cộng đúng 7 + 8 = 15 nhưng quên dấu. Đi trái từ −7 thêm 8 bước thì càng xa về phía âm.', en: 'You added 7 + 8 = 15 but lost the sign. Going 8 more steps left from −7 takes you further into the negatives.' } }
            ],
            wrongFeedback: { vi: '(−7) − 8 = (−7) + (−8). Hai số âm: cộng 7 + 8 = 15 rồi đặt dấu "−".', en: '(−7) − 8 = (−7) + (−8). Two negatives: add 7 + 8 = 15 and put a "−" in front.' },
            explain: { vi: '(−7) − 8 = (−7) + (−8) = −(7 + 8) = −15.', en: '(−7) − 8 = (−7) + (−8) = −(7 + 8) = −15.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Số nguyên âm có ở quanh con: nhiệt độ trong tủ lạnh, độ sâu dưới mặt biển, tiền lãi và tiền lỗ, tầng hầm trong toà nhà. Hãy dùng trục số để tìm kết quả.', en: 'Negative integers are all around you: temperatures in the fridge, depths under the sea, profit and loss, basement floors. Use the number line to work out the results.' },
        figure: { svg: figSub,
          alt: { vi: 'Thước độ sâu đúng tỉ lệ từ 0 m đến −200 m. Tàu ngầm ở −150 m, mũi tên đỏ đi xuống 60 m tới một tàu ngầm đứt nét có dấu hỏi.', en: 'A depth scale drawn to scale from 0 m to −200 m. A submarine at −150 m, a red arrow going down 60 m to a dashed submarine with a question mark.' },
          caption: { vi: 'Dưới mực nước biển là độ cao âm. Lặn sâu thêm là cộng một số âm.', en: 'Below sea level the height is negative. Diving deeper is adding a negative number.' } },
        questions: [
          { id: 'a-sub', type: 'mcq', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 421\" role=\"img\" aria-label=\"Sơ đồ nối trục số nguyên âm với độ sâu tàu ngầm dưới mực nước biển\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Mực nước biển = 0 m</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Sea level = 0 m</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">Đang ở −150 m</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"130\" font-size=\"19\">Now at −150 m</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"162\" font-size=\"22\">Dưới mặt nước ghi dấu âm</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"185\" font-size=\"18\">Below sea level is negative</text></g><path d=\"M200,209 L200,237 M193,228 L200,237 L207,228\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"243\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"277\" font-size=\"22\">Lặn sâu thêm 60 m</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"300\" font-size=\"18\">Dives 60 m deeper</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"334\" font-size=\"24\">−150 − 60 = −210 m</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"366\" font-size=\"22\">Đi tiếp về phía âm</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"389\" font-size=\"18\">Moves further negative</text></g></svg>", alt: {"vi":"Tàu ngầm ở −150 m lặn sâu thêm 60 m tương ứng phép tính −150 − 60 = −210 m.","en":"Diving 60 m deeper from −150 m corresponds to −150 − 60 = −210 m."} },
            prompt: { vi: 'Tàu ngầm đang ở độ cao −150 m. Tàu lặn sâu thêm 60 m. Độ cao mới của tàu là bao nhiêu?', en: 'A submarine is at a height of −150 m. It dives 60 m deeper. What is its new height?' },
            options: [
              { text: { vi: '−210 m', en: '−210 m' }, correct: true, feedback: { vi: 'Đúng. Lặn sâu thêm 60 m là cộng −60: (−150) + (−60) = −(150 + 60) = −210.', en: 'Right. Diving 60 m deeper is adding −60: (−150) + (−60) = −(150 + 60) = −210.' } },
              { text: { vi: '−90 m', en: '−90 m' }, feedback: { vi: 'Con lấy 150 − 60, như là tàu nổi lên. Tàu lặn sâu thêm thì càng xa mặt biển, nên số đo càng âm.', en: 'You worked out 150 − 60, as if the submarine rose. Diving deeper takes it further from the surface, so the number gets more negative.' } },
              { text: { vi: '210 m', en: '210 m' }, feedback: { vi: 'Con đã tính đúng 150 + 60 = 210 nhưng bỏ mất dấu. Tàu ở dưới mực nước biển nên độ cao phải là số âm.', en: 'You found 150 + 60 = 210 but dropped the sign. The submarine is below sea level, so its height must be negative.' } }
            ],
            explain: { vi: 'Đi xuống dưới mực nước biển là đi theo chiều âm. Hai số âm cộng lại vẫn âm.', en: 'Going down below sea level is moving in the negative direction. Two negatives add to a negative.' } },

          { id: 'a-fridge', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Ngăn mát tủ lạnh nhà Hà là 4 °C, ngăn đá là −18 °C. Ngăn mát ấm hơn ngăn đá bao nhiêu độ C?', en: 'In Ha\'s fridge the cool section is 4 °C and the freezer is −18 °C. How many degrees C warmer is the cool section?' },
            answer: 22, tolerance: 0, unit: { vi: '°C', en: '°C' },
            commonErrors: [
              { value: 14, feedback: { vi: 'Con lấy 18 − 4. Nhưng từ −18 lên 0 đã là 18 độ, rồi lên tiếp 4 độ nữa mới tới 4 °C.', en: 'You did 18 − 4. But from −18 up to 0 is already 18 degrees, and then 4 more degrees up to 4 °C.' } },
              { value: -22, feedback: { vi: 'Con tính (−18) − 4. Câu hỏi là ngăn mát ấm hơn bao nhiêu, nên lấy 4 − (−18) = 22.', en: 'You did (−18) − 4. The question asks how much warmer the cool section is, so take 4 − (−18) = 22.' } }
            ],
            wrongFeedback: { vi: 'Chênh lệch là 4 − (−18) = 4 + 18 = 22. Trên nhiệt kế: từ −18 lên 0 là 18 độ, lên tiếp tới 4 là thêm 4 độ.', en: 'The difference is 4 − (−18) = 4 + 18 = 22. On a thermometer: from −18 up to 0 is 18 degrees, then 4 more up to 4.' },
            explain: { vi: '4 − (−18) = 4 + 18 = 22 °C. Trừ một số âm là cộng số đối của nó.', en: '4 − (−18) = 4 + 18 = 22 °C. Subtracting a negative is adding its opposite.' } },

          { id: 'a-shop', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Cửa hàng của cô Hoa tuần đầu lãi 6 triệu đồng, tuần sau lỗ 9 triệu đồng. Sau hai tuần, cửa hàng lãi hay lỗ?', en: 'Ms Hoa\'s shop makes a 6 million dong profit in week one and a 9 million dong loss in week two. After two weeks, is it a profit or a loss?' },
            options: [
              { text: { vi: 'Lỗ 3 triệu đồng', en: 'A loss of 3 million dong' }, correct: true, feedback: { vi: 'Đúng. Lỗ 9 triệu là "lãi −9 triệu": 6 + (−9) = −3, tức là lỗ 3 triệu đồng.', en: 'Right. A 9 million loss is a "profit of −9 million": 6 + (−9) = −3, which is a 3 million loss.' } },
              { text: { vi: 'Lãi 3 triệu đồng', en: 'A profit of 3 million dong' }, feedback: { vi: 'Con lấy đúng 9 − 6 = 3 nhưng chọn sai dấu. Số lỗ 9 triệu lớn hơn số lãi 6 triệu, nên tổng là lỗ.', en: 'You found 9 − 6 = 3 but picked the wrong sign. The 9 million loss is bigger than the 6 million profit, so overall it is a loss.' } },
              { text: { vi: 'Lỗ 15 triệu đồng', en: 'A loss of 15 million dong' }, feedback: { vi: 'Con cộng 6 + 9 như hai lần lỗ. Tuần đầu là lãi, nên tiền lãi bù bớt cho tiền lỗ: 6 + (−9).', en: 'You added 6 + 9 as if both weeks were losses. Week one was a profit, so it makes up for part of the loss: 6 + (−9).' } }
            ],
            explain: { vi: 'Lãi là số dương, lỗ là số âm. Cộng hai số khác dấu: lấy 9 − 6 = 3, dấu theo số lỗ lớn hơn.', en: 'Profit is positive, loss is negative. Adding numbers with different signs: 9 − 6 = 3, with the sign of the bigger loss.' } },

          { id: 'a-lift', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Trong một toà nhà, tầng trệt ứng với số 0, tầng hầm B2 ứng với số −2. Thang máy từ tầng B2 đi lên 5 tầng. Thang dừng ở tầng nào?', en: 'In a building the ground floor is 0 and basement B2 is −2. The lift goes up 5 floors from B2. Which floor does it stop at?' },
            options: [
              { text: { vi: 'Tầng 3', en: 'Floor 3' }, correct: true, feedback: { vi: 'Đúng. (−2) + 5 = 3: đi lên 2 tầng tới tầng trệt, rồi lên tiếp 3 tầng nữa.', en: 'Right. (−2) + 5 = 3: up 2 floors to the ground floor, then 3 more.' } },
              { text: { vi: 'Tầng 7', en: 'Floor 7' }, feedback: { vi: 'Con cộng 2 + 5, bỏ mất dấu âm của tầng hầm. Thang bắt đầu ở −2, nên phải tính (−2) + 5.', en: 'You added 2 + 5 and dropped the minus sign of the basement. The lift starts at −2, so work out (−2) + 5.' } },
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
