/* [Opus] m6-fractions - Phân số bằng nhau, tính chất cơ bản, rút gọn; so sánh phân số, hỗn số dương (Toán 6 Bài 23–24, KNTT).
 * Original text and figures; the textbook is used only for scope, order and terms.
 * Every fraction bar is <g class="fbar" data-a="k" data-b="n"> holding n equal <rect class="cell"> (the first k also "on"),
 * so tests can check that the shaded part is exactly k/n of the bar. Bars compared in one picture have the same length.
 * Round shapes: <path class="slice"> (shaded: "slice on"). Numbers use the minus sign "−" (U+2212).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow, onCircle = KL.svg.onCircle;
  var INK = '#1e293b', MUTED = '#64748b', PURPLE = '#7c3aed', RED = '#dc2626', GREEN = '#15803d';
  var BLUE = '#1d4ed8', BLUE_F = '#93c5fd', ORG = '#c2410c', ORG_F = '#fdba74', OFF = '#ffffff';

  function r2(v) { return +v.toFixed(2); }
  /* fraction bar: w long, n equal cells, the first k shaded; thick lines every `group` cells (to show the old parts) */
  function bar(x, y, w, h, n, k, fill, group) {
    var s = '<g class="fbar" data-a="' + k + '" data-b="' + n + '">';
    for (var i = 0; i < n; i++) {
      s += '<rect class="cell' + (i < k ? ' on' : '') + '" x="' + r2(x + i * w / n) + '" y="' + y + '" width="' + r2(w / n) + '" height="' + h +
        '" fill="' + (i < k ? fill : OFF) + '" stroke="' + INK + '" stroke-width="2"/>';
    }
    if (group) for (var j = group; j < n; j += group) s += '<line x1="' + r2(x + j * w / n) + '" y1="' + (y - 4) + '" x2="' + r2(x + j * w / n) + '" y2="' + (y + h + 4) + '" stroke="' + INK + '" stroke-width="4"/>';
    return s + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="none" stroke="' + INK + '" stroke-width="3"/></g>';
  }
  /* a fraction written the school way: numerator, bar, denominator (a, b may be strings) */
  function frac(x, y, a, b, size, fill, gap) {   // gap: extra room around the bar (for brackets, which reach below the line)
    a = String(a); b = String(b); gap = gap || 0;
    var half = Math.round(Math.max(a.length, b.length) * size * 0.28 + 5), ly = y + Math.round(size * 0.3 + gap / 2);
    return T(x, y, a, a, { size: size, weight: 800, fill: fill || INK }) +
      '<path d="M' + (x - half) + ',' + ly + ' L' + (x + half) + ',' + ly + '" stroke="' + (fill || INK) + '" stroke-width="3" stroke-linecap="round"/>' +
      T(x, y + Math.round(size * 1.15 + gap), b, b, { size: size, weight: 800, fill: fill || INK });
  }
  function ln(x1, y1, x2, y2, color, w, dash) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + (w || 3) + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
  }
  function dot(x, y, color) { return '<circle cx="' + r2(x) + '" cy="' + y + '" r="7" fill="' + color + '" stroke="#fff" stroke-width="2"/>'; }
  function same(x, y, s, size, fill) { return T(x, y, s, s, { size: size, weight: 800, fill: fill || INK }); }
  /* number line from v0 to v1 drawn from x0 to x1 at height y, ticks every 1/sub, integers labelled below */
  function nline(x0, x1, y, v0, v1, sub) {
    var X = function (v) { return r2(x0 + (v - v0) * (x1 - x0) / (v1 - v0)); }, s = ln(x0 - 14, y, x1 + 14, y, INK, 3);
    s += '<path d="M' + (x1 + 26) + ',' + y + ' l-12,-6 l0,12 z" fill="' + INK + '"/>';
    for (var k = Math.round(v0 * sub); k <= Math.round(v1 * sub); k++) {
      var v = k / sub, big = k % sub === 0;
      s += ln(X(v), y - (big ? 11 : 7), X(v), y + (big ? 11 : 7), big ? INK : MUTED, big ? 3 : 2);
      if (big) s += same(X(v), y + 34, v < 0 ? '−' + (-v) : String(v), 20);
    }
    return { s: s, X: X };
  }
  /* round shape cut into n equal slices, the first k shaded (clockwise from 12 o'clock) */
  function pie(cx, cy, r, n, k, fill) {
    var s = '';
    for (var i = 0; i < n; i++) {
      var a = onCircle(cx, cy, r, i * 360 / n), b = onCircle(cx, cy, r, (i + 1) * 360 / n);
      s += '<path class="slice' + (i < k ? ' on' : '') + '" d="M' + cx + ',' + cy + ' L' + a.x + ',' + a.y + ' A' + r + ',' + r + ' 0 0 1 ' + b.x + ',' + b.y +
        ' Z" fill="' + (i < k ? (fill || ORG_F) : OFF) + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
    }
    return s;
  }
  function curved(x1, y1, cx, cy, x2, y2, color) {   // curved arrow with a head at (x2, y2)
    var a = Math.atan2(y2 - cy, x2 - cx), L = 12;
    return '<path d="M' + x1 + ',' + y1 + ' Q' + cx + ',' + cy + ' ' + x2 + ',' + y2 + '" fill="none" stroke="' + color + '" stroke-width="3"/>' +
      '<path d="M' + r2(x2 - L * Math.cos(a - 0.5)) + ',' + r2(y2 - L * Math.sin(a - 0.5)) + ' L' + x2 + ',' + y2 + ' L' + r2(x2 - L * Math.cos(a + 0.5)) + ',' + r2(y2 - L * Math.sin(a + 0.5)) +
      '" fill="none" stroke="' + color + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function tick(x, y) { return '<path d="M' + x + ',' + y + ' l10,12 l20,-24" fill="none" stroke="' + GREEN + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function cross(x, y) { return '<path d="M' + x + ',' + y + ' l22,22 M' + (x + 22) + ',' + y + ' l-22,22" stroke="' + RED + '" stroke-width="5" stroke-linecap="round"/>'; }

  /* ---------- 2/3 and 4/6: two bars of the same length (x 100..370) ---------- */
  var BX = 100, BW = 270;
  var picHook = card(frac(52, 52, '2', '3', 26, BLUE) + bar(BX, 34, BW, 50, 3, 0, BLUE_F) +
    frac(52, 142, '4', '6', 26, ORG) + bar(BX, 124, BW, 50, 6, 0, ORG_F) + same(BX + BW / 2, 206, '?', 26, PURPLE));
  var picEqual = card(frac(52, 52, '2', '3', 26, BLUE) + bar(BX, 34, BW, 50, 3, 2, BLUE_F) +
    frac(52, 142, '4', '6', 26, ORG) + bar(BX, 124, BW, 50, 6, 4, ORG_F) +
    ln(BX + BW * 2 / 3, 22, BX + BW * 2 / 3, 186, GREEN, 4, '8 6') +
    T(235, 210, 'phần tô dài bằng nhau', 'shaded parts: same length', { size: 18, weight: 800, fill: GREEN }), 236);
  /* cut every third in two: 2/3 = (2 · 2)/(3 · 2) = 4/6 */
  var picDouble = card(bar(20, 40, 200, 48, 3, 2, BLUE_F) + bar(20, 124, 200, 48, 6, 4, ORG_F, 2) +
    frac(280, 94, '2', '3', 34, BLUE) + same(325, 114, '=', 34) + frac(370, 94, '4', '6', 34, ORG) +
    curved(290, 60, 325, 22, 360, 60, PURPLE) + same(325, 26, '× 2', 20, PURPLE) +
    curved(290, 146, 325, 184, 360, 146, PURPLE) + same(325, 210, '× 2', 20, PURPLE));
  /* cross products */
  function crossPic(a, b, c, d, ad, bc, title, ok, o) {   // o: { x1, x2, size, l1, l2, rs } positions for wider numbers
    o = o || { x1: 60, x2: 160, size: 38, l1: 86, l2: 132, rs: 22 };
    return card(same(110, 34, title, 22) +
      frac(o.x1, 84, a, b, o.size, BLUE) + frac(o.x2, 84, c, d, o.size, ORG) +
      ln(o.l1, 70, o.l2, 118, BLUE, 3, '6 4') + ln(o.l1, 118, o.l2, 70, ORG, 3, '6 4') +
      same(298, 80, ad, o.rs, BLUE) + same(298, 130, bc, o.rs, ORG) +
      T(298, 186, ok[0], ok[1], { size: 22, weight: 800, fill: PURPLE }));
  }
  var picCross = crossPic('2', '3', '4', '6', '2 · 6 = 12', '3 · 4 = 12', '2/3 = 4/6', ['a · d = b · c', 'a · d = b · c']);
  var picThreeQuarter = card(bar(60, 70, 280, 70, 4, 3, BLUE_F));
  /* myth: add 1 to top and bottom */
  var picPlusOne = card(frac(52, 52, '1', '2', 26, BLUE) + bar(BX, 34, BW, 50, 2, 1, BLUE_F) +
    frac(52, 142, '2', '3', 26, ORG) + bar(BX, 124, BW, 50, 3, 2, ORG_F) +
    ln(BX + BW / 2, 22, BX + BW / 2, 186, BLUE, 4, '8 6') + ln(BX + BW * 2 / 3, 22, BX + BW * 2 / 3, 186, ORG, 4, '3 6') +
    same(235, 210, '(1 + 1)/(2 + 1) = 2/3 ≠ 1/2', 20, RED), 226);

  /* ---------- negative numbers ---------- */
  var picNegDiv = (function () {
    var L = nline(40, 360, 124, -1, 1, 5);
    return card(same(200, 34, '(−2) : 5 = −2/5', 24) + L.s + frac(L.X(-0.4), 64, '−2', '5', 22, RED) +
      arrow(L.X(0), 106, L.X(-0.4) + 4, 106, RED, 4) + dot(L.X(-0.4), 124, RED) +
      T(200, 200, 'âm hai phần năm', 'minus two fifths', { size: 20, weight: 800, fill: MUTED }), 230);
  })();
  var picSign = card(frac(56, 92, '2', '−5', 32, ORG) + same(110, 112, '=', 30) +
    frac(208, 88, '2 · (−1)', '(−5) · (−1)', 22, INK, 10) + same(306, 112, '=', 30) + frac(352, 92, '−2', '5', 32, GREEN) +
    arrow(318, 168, 344, 142, GREEN, 4) + T(296, 192, 'mẫu dương', 'positive denominator', { size: 18, weight: 800, fill: GREEN }));
  var picNegCross = crossPic('−2', '5', '4', '−10', '(−2) · (−10) = 20', '5 · 4 = 20', '−2/5 = 4/−10', ['bằng nhau', 'equal'],
    { x1: 54, x2: 166, size: 32, l1: 82, l2: 136, rs: 20 });

  /* ---------- simplifying ---------- */
  var picReduce = card(frac(52, 46, '12', '18', 24, BLUE) + bar(110, 30, 270, 46, 18, 12, BLUE_F, 6) +
    same(52, 112, ': 6', 20, PURPLE) +
    frac(52, 146, '2', '3', 24, GREEN) + bar(110, 128, 270, 46, 3, 2, '#86efac') +
    ln(290, 20, 290, 184, GREEN, 4, '8 6') +
    T(245, 210, 'phần tô dài như cũ', 'shaded part: same length', { size: 18, weight: 800, fill: GREEN }), 240);
  var picLowest = card(frac(70, 96, '2', '3', 44, GREEN) +
    T(255, 62, 'Ư(2): ±1; ±2', 'Divisors of 2: ±1; ±2', { size: 20, weight: 800, fill: INK }) +
    T(255, 122, 'Ư(3): ±1; ±3', 'Divisors of 3: ±1; ±3', { size: 20, weight: 800, fill: INK }) +
    T(255, 184, 'chung: chỉ ±1', 'shared: only ±1', { size: 20, weight: 800, fill: GREEN }));

  /* ---------- comparing ---------- */
  var picSameDen = (function () {
    var L = nline(40, 360, 124, -1, 1, 7), s = L.s;
    [[-4, RED], [-1, ORG], [3, BLUE]].forEach(function (p) { s += frac(L.X(p[0] / 7), 66, p[0] < 0 ? '−' + (-p[0]) : String(p[0]), '7', 22, p[1]) + dot(L.X(p[0] / 7), 124, p[1]); });
    return card(s + same(200, 200, '−4/7 < −1/7 < 3/7', 22));
  })();
  var picCommon = card(frac(26, 52, '2', '3', 22, BLUE) + same(54, 66, '=', 22) + frac(90, 52, '8', '12', 22, BLUE) + bar(130, 36, 264, 44, 12, 8, BLUE_F, 4) +
    frac(26, 130, '3', '4', 22, ORG) + same(54, 144, '=', 22) + frac(90, 130, '9', '12', 22, ORG) + bar(130, 114, 264, 44, 12, 9, ORG_F, 3) +
    ln(306, 26, 306, 170, BLUE, 4, '8 5') + ln(328, 26, 328, 170, ORG, 4, '3 5') +
    T(200, 204, '8/12 < 9/12 nên 2/3 < 3/4', '8/12 < 9/12, so 2/3 < 3/4', { size: 20, weight: 800, fill: INK }), 236);
  var picSameNum = card(frac(52, 52, '2', '3', 26, BLUE) + bar(BX, 34, BW, 50, 3, 2, BLUE_F) +
    frac(52, 142, '2', '5', 26, ORG) + bar(BX, 124, BW, 50, 5, 2, ORG_F) +
    ln(BX + BW * 2 / 3, 22, BX + BW * 2 / 3, 186, BLUE, 4, '8 6') + ln(BX + BW * 2 / 5, 22, BX + BW * 2 / 5, 186, ORG, 4, '3 6') +
    T(235, 210, 'mảnh 1/5 nhỏ hơn mảnh 1/3', 'a fifth is smaller than a third', { size: 18, weight: 800, fill: INK }), 236);
  var picNegCompare = (function () {
    var L = nline(40, 360, 114, -1, 0, 12);
    return card(L.s + frac(L.X(-3 / 4), 62, '−3', '4', 22, RED) + dot(L.X(-3 / 4), 114, RED) +
      frac(L.X(-2 / 3), 150, '−2', '3', 22, BLUE) + dot(L.X(-2 / 3), 114, BLUE) +
      T(250, 204, 'mỗi vạch nhỏ là 1/12', 'each small step is 1/12', { size: 18, weight: 700, fill: MUTED }), 230);
  })();

  /* ---------- mixed numbers: 7/3 = 2 1/3 ---------- */
  function mixed(x, y, w, n, d, size, fill) {   // whole number big, fraction part small on its right
    return same(x, y + Math.round(size * 0.5), String(w), size * 1.5, fill) + frac(x + Math.round(size * 1.15), y - Math.round(size * 0.2), n, d, size, fill);
  }
  var picMixed = card(pie(58, 92, 44, 3, 3) + pie(158, 92, 44, 3, 3) + pie(258, 92, 44, 3, 1) +
    same(58, 166, '1', 22) + same(158, 166, '1', 22) + same(258, 166, '1/3', 22) +
    frac(345, 46, '7', '3', 26) + same(345, 108, '=', 30) + mixed(328, 150, 2, '1', '3', 24, ORG) +
    T(200, 206, '7 : 3 = 2 dư 1', '7 ÷ 3 = 2 remainder 1', { size: 18, weight: 800, fill: MUTED }), 236);
  var picMixedBack = card(mixed(60, 104, 2, '1', '3', 30, ORG) + same(134, 114, '=', 30) +
    frac(224, 92, '2 · 3 + 1', '3', 26) + same(316, 114, '=', 30) + frac(356, 92, '7', '3', 30) +
    T(60, 34, 'phần nguyên', 'whole part', { size: 18, weight: 800, fill: PURPLE }) + arrow(60, 60, 60, 74, PURPLE, 3) +
    T(130, 182, 'phần phân số', 'fraction part', { size: 18, weight: 800, fill: PURPLE }) + arrow(112, 162, 104, 140, PURPLE, 3));

  /* ---------- summary map: the whole lesson in one picture (400 × 690) ---------- */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 690" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="690" rx="16" fill="#f8fafc"/>';
    s += ln(200, 66, 200, 676, '#cbd5e1', 4);
    s += '<rect x="110" y="14" width="180" height="52" rx="26" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="3"/>' + same(200, 49, 'a/b, b ≠ 0', 24, PURPLE);
    function cell(col, row, inner, label, stroke) {
      var ox = col ? 206 : 8, oy = 84 + row * 202;
      return '<rect x="' + ox + '" y="' + oy + '" width="186" height="190" rx="16" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>' + inner(ox, oy) +
        T(ox + 93, oy + 154, label[0], label[1], { size: 18, weight: 800, fill: stroke });
    }
    s += cell(0, 0, function (ox, oy) {
      return frac(ox + 50, oy + 48, '2', '3', 28, BLUE) + frac(ox + 136, oy + 48, '4', '6', 28, ORG) +
        ln(ox + 66, oy + 38, ox + 120, oy + 74, BLUE, 3, '5 4') + ln(ox + 66, oy + 74, ox + 120, oy + 38, ORG, 3, '5 4') + same(ox + 93, oy + 118, 'a · d = b · c', 20, PURPLE);
    }, ['Phân số bằng nhau', 'Equal fractions'], PURPLE);
    s += cell(1, 0, function (ox, oy) {
      return bar(ox + 18, oy + 16, 150, 26, 3, 2, BLUE_F) + bar(ox + 18, oy + 54, 150, 26, 6, 4, ORG_F, 2) + same(ox + 93, oy + 114, '(a·m)/(b·m) = a/b', 18, INK);
    }, ['Tính chất cơ bản', 'Basic property'], BLUE);
    s += cell(0, 1, function (ox, oy) {
      return same(ox + 93, oy + 56, '12/18 = 2/3', 26, INK) + T(ox + 93, oy + 96, 'chia cho ƯCLN 6', 'divide by the GCD 6', { size: 18, weight: 700, fill: MUTED });
    }, ['Rút gọn → tối giản', 'Simplify fully'], GREEN);
    s += cell(1, 1, function (ox, oy) {
      return same(ox + 93, oy + 56, '2/−5 = −2/5', 26, INK) + T(ox + 93, oy + 96, '× (−1) cả tử và mẫu', '× (−1) top and bottom', { size: 18, weight: 700, fill: MUTED });
    }, ['Đưa về mẫu dương', 'Positive denominator'], ORG);
    s += cell(0, 2, function (ox, oy) {
      return bar(ox + 18, oy + 16, 150, 26, 12, 8, BLUE_F, 4) + bar(ox + 18, oy + 54, 150, 26, 12, 9, ORG_F, 3) + same(ox + 93, oy + 114, '8/12 < 9/12', 20, INK);
    }, ['Quy đồng rồi so tử', 'Common denominator'], BLUE);
    s += cell(1, 2, function (ox, oy) {
      return pie(ox + 38, oy + 44, 26, 3, 3) + pie(ox + 94, oy + 44, 26, 3, 3) + pie(ox + 150, oy + 44, 26, 3, 1) +
        same(ox + 62, oy + 118, '7/3 =', 22, INK) + mixed(ox + 112, oy + 104, 2, '1', '3', 18, ORG);
    }, ['Hỗn số dương', 'Positive mixed number'], ORG);
    return s + '</svg>';
  })();

  /* apply: two pizzas of the same size, 3/8 and 1/3 left */
  var picPizza = card(pie(100, 96, 72, 8, 3) + pie(300, 96, 72, 3, 1) +
    T(100, 196, 'nhóm An', 'An\'s group', { size: 18, weight: 800, fill: INK }) + T(300, 196, 'nhóm Bình', 'Binh\'s group', { size: 18, weight: 800, fill: INK }));

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  KL.registerLesson({
    id: 'm6-fractions',
    version: 3,
    minutes: 35,
    summary: q('Bẻ sô-cô-la thành 3 phần lấy 2, hay 6 phần lấy 4: cách nào nhiều hơn? Con sẽ biết khi nào hai phân số bằng nhau và cách so sánh chúng.',
      'Break a chocolate bar into 3 and take 2, or into 6 and take 4: which gives more? Learn when two fractions are equal and how to compare them.'),

    terms: [
      { vi: 'phân số', en: 'fraction', note: q('a/b với a, b là số nguyên, b ≠ 0', 'a/b where a, b are integers, b ≠ 0') },
      { vi: 'tử số, mẫu số', en: 'numerator, denominator', note: q('a là tử số, b là mẫu số; mẫu luôn khác 0', 'a is the numerator, b the denominator; b is never 0') },
      { vi: 'phân số bằng nhau', en: 'equal fractions', note: q('a/b = c/d khi a · d = b · c', 'a/b = c/d when a · d = b · c') },
      { vi: 'tính chất cơ bản của phân số', en: 'basic property of fractions', note: q('nhân hoặc chia cả tử và mẫu cho cùng một số (khác 0, là ước chung) thì được phân số bằng nó', 'multiply or divide top and bottom by the same number (not 0, a common divisor): the fraction stays equal') },
      { vi: 'rút gọn phân số', en: 'simplifying a fraction', note: q('chia cả tử và mẫu cho một ước chung khác 1 và −1', 'divide top and bottom by a common divisor other than 1 and −1') },
      { vi: 'phân số tối giản', en: 'fraction in lowest terms', note: q('tử và mẫu chỉ có ước chung là 1 và −1', 'the only common divisors of top and bottom are 1 and −1') },
      { vi: 'quy đồng mẫu', en: 'bringing to a common denominator' },
      { vi: 'mẫu chung', en: 'common denominator', note: q('thường lấy BCNN của các mẫu dương', 'usually the LCM of the positive denominators') },
      { vi: 'thừa số phụ', en: 'multiplying factor', note: q('mẫu chung chia cho từng mẫu', 'the common denominator divided by each denominator') },
      { vi: 'hỗn số dương', en: 'positive mixed number', note: q('như 2 1/3 = 2 + 1/3: phần nguyên 2, phần phân số 1/3 (luôn nhỏ hơn 1)', 'like 2 1/3 = 2 + 1/3: whole part 2, fraction part 1/3 (always less than 1)') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'So sánh hai phân số cùng mẫu và khác mẫu dương', en: 'Comparing fractions with like and unlike denominators' },
        url: 'https://www.youtube.com/watch?v=MnYlHFLZvkQ' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-16',
        title: { vi: 'Nhận biết hai phân số bằng nhau qua tích chéo', en: 'Recognizing equal fractions using cross products' },
        url: 'https://www.youtube.com/watch?v=gvt86IlyBD0' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-16',
        title: { vi: 'Tính chất cơ bản và cách rút gọn phân số tối giản', en: 'Basic fraction properties and simplifying fractions' },
        url: 'https://www.youtube.com/watch?v=KiOcDLWHkCQ' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Phân số bằng nhau (tiếng Anh)', 'Equivalent fractions (English)'),
        url: search('equivalent fractions explained') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('So sánh phân số khác mẫu (tiếng Anh)', 'Comparing fractions with unlike denominators (English)'),
        url: search('comparing fractions with unlike denominators') }
    ],

    steps: {
      hook: {
        scenario: q('Hai thanh sô-cô-la to bằng nhau. Con bẻ thanh của mình thành 3 phần bằng nhau và lấy 2 phần. Em bẻ thanh kia thành 6 phần bằng nhau và lấy 4 phần.',
          'Two chocolate bars of the same size. You break yours into 3 equal pieces and take 2. Your little sister breaks the other into 6 equal pieces and takes 4.'),
        figure: { svg: picHook, alt: q('Hai thanh dài bằng nhau: thanh trên chia 3 phần, ghi 2/3; thanh dưới chia 6 phần, ghi 4/6.', 'Two bars of the same length: the top one in 3 pieces, marked 2/3; the bottom one in 6 pieces, marked 4/6.') },
        prompt: q('Ai được nhiều sô-cô-la hơn?', 'Who gets more chocolate?'),
        options: [
          { text: q('Em, vì 4 phần nhiều hơn 2 phần', 'Your sister: 4 pieces are more than 2') },
          { text: q('Hai người được bằng nhau', 'You both get the same') },
          { text: q('Con, vì mẫu 3 bé hơn nên mỗi phần to hơn', 'You: 3 is smaller, so each piece is bigger') }
        ],
        answer: 1,
        reveal: q('Hai người được bằng nhau, vì 2/3 = 4/6. Mỗi phần của em chỉ to bằng nửa phần của con, nên 4 phần nhỏ bằng đúng 2 phần to.',
          'You both get the same: 2/3 = 4/6. Each of her pieces is half the size of yours, so 4 small pieces equal 2 big ones.')
      },

      explore: {
        intro: q('Hai thanh A và B nằm trên cùng một trục số, mỗi đơn vị dài như nhau. Con bấm nút để đổi tử, mẫu và xem phần tô dừng ở đâu.',
          'Bars A and B sit on the same number line, every unit the same length. Press the buttons to change top and bottom and see where the shading stops.'),
        widget: 'm6-fractions/fraction-bars',
        tasks: [
          { id: 'equal', auto: true, text: q('Thanh A là 2/3. Con đổi thanh B (khác 2/3) sao cho phần tô dừng đúng chỗ của A. Lúc đó hai tích chéo thế nào?', 'Bar A is 2/3. Change bar B (not 2/3 itself) so its shading stops exactly where A stops. What do the cross products show?') },
          { id: 'reduce', auto: true, text: q('Đặt một phân số chưa tối giản, ví dụ 4/6, rồi bấm “Rút gọn”. Phần tô có ngắn đi không?', 'Make a fraction that is not in lowest terms, such as 4/6, and press “Simplify”. Does the shading get shorter?') },
          { id: 'same-num', auto: true, text: q('Đặt A = 2/3 và B = 2/5 (cùng tử 2). Phân số nào lớn hơn, vì sao?', 'Set A = 2/3 and B = 2/5 (same top 2). Which is greater, and why?') },
          { id: 'sign', auto: true, text: q('Bấm “× (−1) cả hai” (nhân cả tử và mẫu với −1). Phân số viết khác đi, còn thanh có dịch chỗ không?', 'Press “× (−1) both” (top and bottom times −1). The fraction looks different, but does the bar move?') }
        ]
      },

      why: {
        blocks: [
          { type: 'chain', title: q('Khi nào hai phân số bằng nhau?', 'When are two fractions equal?'), items: [
            { svg: picEqual, alt: q('Thanh 3 phần tô 2 và thanh 6 phần tô 4, cùng dài; phần tô dừng ở cùng một vạch.', 'A bar in 3 with 2 shaded and a bar in 6 with 4 shaded, same length; the shading stops at the same line.'),
              text: q('Hai thanh dài bằng nhau. Phần tô của 2/3 và của 4/6 dừng ở cùng một chỗ, nên **2/3 = 4/6**.', 'The bars are the same length. The shading of 2/3 and of 4/6 stops at the same place, so **2/3 = 4/6**.') },
            { svg: picDouble, alt: q('Cắt đôi mỗi phần của thanh 2/3: số phần gấp đôi, số phần tô gấp đôi. 2/3 nhân 2 cả tử và mẫu được 4/6.', 'Each piece of the 2/3 bar cut in two: twice the pieces, twice the shaded. 2/3 times 2 on top and bottom gives 4/6.'),
              text: q('Cắt đôi mỗi phần: số phần và số phần tô đều gấp đôi. Nhân cả tử và mẫu với 2, phân số không đổi.', 'Cut every piece in two: twice the pieces and twice the shaded ones. Times 2 on top and bottom: the fraction stays the same.') },
            { svg: picCross, alt: q('2/3 và 4/6 với hai đường chéo: 2 · 6 = 12 và 3 · 4 = 12.', '2/3 and 4/6 with two cross lines: 2 · 6 = 12 and 3 · 4 = 12.'),
              text: q('Nhân chéo: 2 · 6 = 3 · 4 = 12. Quy tắc: **a/b = c/d nếu a · d = b · c**.', 'Cross multiply: 2 · 6 = 3 · 4 = 12. The rule: **a/b = c/d if a · d = b · c**.') }
          ] },
          { type: 'check', question: { id: 'c-equal', type: 'mcq',
            prompt: q('Thanh này tô 3/4. Phân số nào bằng 3/4?', 'This bar shows 3/4. Which fraction equals 3/4?'),
            figure: { svg: picThreeQuarter, alt: q('Thanh chia 4 phần bằng nhau, tô 3 phần.', 'A bar in 4 equal pieces, 3 shaded.') },
            options: [
              { text: q('6/8', '6/8'), correct: true, feedback: q('Chuẩn rồi. Nhân cả tử và mẫu với 2: 3/4 = 6/8. Nhân chéo cũng khớp: 3 · 8 = 4 · 6 = 24.', 'Right. Times 2 on top and bottom: 3/4 = 6/8. Cross products match too: 3 · 8 = 4 · 6 = 24.') },
              { text: q('4/5', '4/5'), feedback: q('Cộng thêm 1 vào tử và mẫu không giữ được phân số. Nhân chéo: 3 · 5 = 15, còn 4 · 4 = 16.', 'Adding 1 to top and bottom does not keep the fraction. Cross products: 3 · 5 = 15 but 4 · 4 = 16.') },
              { text: q('3/8', '3/8'), feedback: q('Chỉ nhân mẫu với 2 thì mỗi phần nhỏ đi một nửa, phần tô chỉ còn một nửa. Phải nhân cả tử nữa.', 'Doubling only the bottom halves every piece, so the shading is half as long. Double the top as well.') }
            ],
            explain: q('Nhân cả tử và mẫu với cùng một số khác 0 thì được phân số bằng nó.', 'Multiplying top and bottom by the same non-zero number gives an equal fraction.') } },
          { type: 'callout', kind: 'myth', text: q('**“Cộng cùng một số vào tử và mẫu thì phân số không đổi.”** Sai. 1/2 cộng 1 vào tử và mẫu thành 2/3, mà 2/3 lớn hơn 1/2. Chỉ **nhân** hoặc **chia** mới giữ được phân số.',
            '**“Adding the same number to top and bottom keeps the fraction.”** False. 1/2 with 1 added to both becomes 2/3, and 2/3 is greater than 1/2. Only **multiplying** or **dividing** keeps it.') },
          { type: 'figure', svg: picPlusOne,
            alt: q('Thanh 1/2 và thanh 2/3 cùng dài: phần tô dừng ở hai chỗ khác nhau, nên 2/3 khác 1/2.', 'Bars for 1/2 and 2/3 of the same length: the shading stops at different places, so 2/3 is not 1/2.') },
          { type: 'chain', title: q('Tử và mẫu là số nguyên', 'Integers on top and bottom'), items: [
            { svg: picNegDiv, alt: q('Trục số từ −1 đến 1, mỗi đơn vị chia 5. Điểm −2/5 nằm bên trái 0, cách 0 hai vạch.', 'A number line from −1 to 1, each unit in 5. The point −2/5 is two steps left of 0.'),
              text: q('Phép chia (−2) : 5 cũng viết thành phân số −2/5, đọc là “âm hai phần năm”. Nó nằm bên trái số 0.', 'The division (−2) ÷ 5 is also written as the fraction −2/5, read “minus two fifths”. It lies left of 0.') },
            { svg: picSign, alt: q('2/−5 = (2 · (−1))/((−5) · (−1)) = −2/5: nhân cả tử và mẫu với −1 thì mẫu thành dương.', '2/−5 = (2 · (−1))/((−5) · (−1)) = −2/5: multiplying top and bottom by −1 makes the bottom positive.'),
              text: q('Nhân cả tử và mẫu với −1: 2/−5 = −2/5. Vì vậy mọi phân số đều viết được với **mẫu dương**.', 'Multiply top and bottom by −1: 2/−5 = −2/5. So every fraction can be written with a **positive denominator**.') },
            { svg: picNegCross, alt: q('−2/5 và 4/−10: (−2) · (−10) = 20 và 5 · 4 = 20, nên hai phân số bằng nhau.', '−2/5 and 4/−10: (−2) · (−10) = 20 and 5 · 4 = 20, so the fractions are equal.'),
              text: q('Quy tắc nhân chéo vẫn dùng được với số âm: (−2) · (−10) = 5 · 4 = 20, nên −2/5 = 4/−10.', 'Cross multiplying still works with negatives: (−2) · (−10) = 5 · 4 = 20, so −2/5 = 4/−10.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“−2/5 và 2/−5 là hai số khác nhau.”** Không phải. Nhân chéo: (−2) · (−5) = 10 và 5 · 2 = 10. Chúng là cùng một điểm trên trục số, chỉ viết khác nhau.',
            '**“−2/5 and 2/−5 are different numbers.”** No. Cross products: (−2) · (−5) = 10 and 5 · 2 = 10. They are the same point on the number line, written differently.') },
          { type: 'chain', title: q('Rút gọn phân số', 'Simplifying a fraction'), items: [
            { svg: picReduce, alt: q('Thanh 18 ô tô 12 ô và thanh 3 phần tô 2 phần dài bằng nhau; phần tô dừng cùng chỗ. 12/18 chia 6 được 2/3.', 'A bar of 18 cells with 12 shaded and a bar of 3 pieces with 2 shaded, same length; the shading stops at the same place. 12/18 divided by 6 is 2/3.'),
              text: q('Chia cả tử và mẫu cho ước chung 6: 12/18 = 2/3. Mỗi 6 ô nhỏ gộp thành 1 phần, phần tô không đổi.', 'Divide top and bottom by the common divisor 6: 12/18 = 2/3. Every 6 small cells join into one piece; the shading stays the same.') },
            { svg: picLowest, alt: q('Phân số 2/3: ước của 2 là ±1, ±2; ước của 3 là ±1, ±3; chỉ chung ±1.', 'The fraction 2/3: divisors of 2 are ±1, ±2; of 3 are ±1, ±3; only ±1 are shared.'),
              text: q('2 và 3 chỉ có ước chung là 1 và −1, nên không rút gọn được nữa. 2/3 là **phân số tối giản**.', '2 and 3 share only the divisors 1 and −1, so it cannot be simplified further. 2/3 is in **lowest terms**.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Rút gọn là gạch chữ số giống nhau ở tử và mẫu.”** Gạch chữ số 2 trong 12/24 được 1/4, nhưng 12/24 = 1/2. Rút gọn là **chia** cả tử và mẫu cho một ước chung.',
            '**“Simplifying means crossing out the same digit on top and bottom.”** Crossing out the 2s in 12/24 gives 1/4, but 12/24 = 1/2. Simplifying means **dividing** top and bottom by a common divisor.') },
          { type: 'chain', title: q('So sánh hai phân số', 'Comparing two fractions'), items: [
            { svg: picSameDen, alt: q('Trục số từ −1 đến 1 chia phần bảy, có ba điểm −4/7, −1/7 và 3/7 xếp từ trái sang phải.', 'A number line from −1 to 1 in sevenths with three points −4/7, −1/7 and 3/7 from left to right.'),
              text: q('Cùng mẫu dương: tử nào lớn hơn thì phân số lớn hơn. −4 < −1 < 3 nên −4/7 < −1/7 < 3/7.', 'Same positive denominator: the bigger top gives the bigger fraction. As −4 < −1 < 3, −4/7 < −1/7 < 3/7.') },
            { svg: picCommon, alt: q('2/3 = 8/12 và 3/4 = 9/12: hai thanh cùng dài chia 12 ô, tô 8 ô và 9 ô.', '2/3 = 8/12 and 3/4 = 9/12: two bars of the same length in 12 cells, 8 and 9 shaded.'),
              text: q('Khác mẫu thì **quy đồng mẫu**: mẫu chung 12 = BCNN(3, 4). 2/3 = 8/12, 3/4 = 9/12. So tử: 8 < 9.', 'Different bottoms: find a **common denominator**, 12 = LCM(3, 4). 2/3 = 8/12, 3/4 = 9/12. Compare tops: 8 < 9.') },
            { svg: picSameNum, alt: q('Thanh 2/3 và thanh 2/5 cùng dài; mỗi mảnh 1/5 nhỏ hơn mảnh 1/3, nên phần tô của 2/5 ngắn hơn.', 'Bars for 2/3 and 2/5 of the same length; each fifth is smaller than a third, so 2/5 has the shorter shading.'),
              text: q('Cùng tử 2: chia thành nhiều phần hơn thì mỗi mảnh nhỏ hơn. Quy đồng: 2/5 = 6/15 < 10/15 = 2/3.', 'Same top 2: more pieces means smaller pieces. Common denominator: 2/5 = 6/15 < 10/15 = 2/3.') }
          ] },
          { type: 'check', question: { id: 'c-compare', type: 'mcq',
            prompt: q('Quy đồng mẫu 12 rồi so sánh −3/4 và −2/3. Kết quả nào đúng?', 'Use the common denominator 12 to compare −3/4 and −2/3. Which is right?'),
            figure: { svg: picNegCompare, alt: q('Trục số từ −1 đến 0 chia 12 vạch nhỏ: −3/4 ở vạch thứ 3 tính từ −1, −2/3 ở vạch thứ 4.', 'A number line from −1 to 0 in 12 small steps: −3/4 is 3 steps from −1, −2/3 is 4 steps from −1.') },
            options: [
              { text: q('−3/4 < −2/3', '−3/4 < −2/3'), correct: true, feedback: q('Đúng. −3/4 = −9/12 và −2/3 = −8/12. Vì −9 < −8 nên −3/4 < −2/3; trên trục số nó nằm bên trái.', 'Yes. −3/4 = −9/12 and −2/3 = −8/12. As −9 < −8, −3/4 < −2/3; it lies further left.') },
              { text: q('−3/4 > −2/3', '−3/4 > −2/3'), feedback: q('Con đang so như số dương. Với số âm, −9 < −8, nên −9/12 nằm bên trái và nhỏ hơn.', 'You compared them like positive numbers. For negatives, −9 < −8, so −9/12 lies further left and is smaller.') },
              { text: q('−3/4 = −2/3', '−3/4 = −2/3'), feedback: q('Nhân chéo: (−3) · 3 = −9, còn 4 · (−2) = −8. Hai tích khác nhau nên hai phân số không bằng nhau.', 'Cross products: (−3) · 3 = −9 but 4 · (−2) = −8. They differ, so the fractions are not equal.') }
            ],
            explain: q('Quy đồng về cùng một mẫu dương rồi so tử: tử nào lớn hơn thì phân số đó lớn hơn, kể cả khi tử âm.', 'Bring to one positive denominator and compare the tops: the bigger top wins, even when the tops are negative.') } },
          { type: 'callout', kind: 'myth', text: q('**“2/3 < 2/5 vì 3 < 5.”** Sai. Mẫu lớn hơn nghĩa là bẻ thành nhiều mảnh hơn, nên mỗi mảnh nhỏ hơn. Cùng lấy 2 mảnh thì 2/5 < 2/3.',
            '**“2/3 < 2/5 because 3 < 5.”** False. A bigger bottom means more pieces, so each piece is smaller. Taking 2 pieces each, 2/5 < 2/3.') },
          { type: 'chain', title: q('Hỗn số dương', 'Positive mixed numbers'), items: [
            { svg: picMixed, alt: q('Ba hình tròn chia 3 phần: hai hình tô hết, hình thứ ba tô 1 phần. Tất cả 7 phần ba, bằng 2 và 1/3.', 'Three circles cut in 3: two fully shaded, the third with 1 piece shaded. 7 thirds in all, equal to 2 and 1/3.'),
              text: q('7 phần ba là 2 hình tròn đầy và thêm 1/3: 7/3 = 2 + 1/3, viết gọn là **hỗn số 2 1/3**.', '7 thirds are 2 full circles and 1/3 more: 7/3 = 2 + 1/3, written as the **mixed number 2 1/3**.') },
            { svg: picMixedBack, alt: q('2 1/3 = (2 · 3 + 1)/3 = 7/3; số 2 là phần nguyên, 1/3 là phần phân số.', '2 1/3 = (2 · 3 + 1)/3 = 7/3; 2 is the whole part, 1/3 the fraction part.'),
              text: q('2 là **phần nguyên**, 1/3 là **phần phân số** (luôn nhỏ hơn 1). Ngược lại: 2 1/3 = (2 · 3 + 1)/3.', '2 is the **whole part**, 1/3 the **fraction part** (always less than 1). Back again: 2 1/3 = (2 · 3 + 1)/3.') }
          ] },
          { type: 'check', question: { id: 'c-mixed', type: 'mcq',
            prompt: q('Viết 11/4 thành hỗn số.', 'Write 11/4 as a mixed number.'),
            options: [
              { text: q('2 3/4', '2 3/4'), correct: true, feedback: q('Chuẩn. 11 : 4 = 2 dư 3, nên 11/4 = 2 + 3/4. Kiểm lại: 2 · 4 + 3 = 11.', 'Right. 11 ÷ 4 = 2 remainder 3, so 11/4 = 2 + 3/4. Check: 2 · 4 + 3 = 11.') },
              { text: q('3 2/4', '3 2/4'), feedback: q('Thương và số dư bị đổi chỗ. Thương 2 là phần nguyên, số dư 3 là tử của phần phân số.', 'Quotient and remainder are swapped. The quotient 2 is the whole part, the remainder 3 the top of the fraction part.') },
              { text: q('1 7/4', '1 7/4'), feedback: q('1 · 4 + 7 = 11 thật, nhưng 7/4 lớn hơn 1. Phần phân số của hỗn số phải nhỏ hơn 1.', '1 · 4 + 7 = 11 is true, but 7/4 is more than 1. The fraction part of a mixed number must be less than 1.') }
            ],
            explain: q('Chia tử cho mẫu: thương là phần nguyên, số dư là tử của phần phân số, mẫu giữ nguyên.', 'Divide top by bottom: the quotient is the whole part, the remainder the new top, the bottom stays.') } },
          { type: 'callout', kind: 'model', text: q('Thanh và hình tròn chỉ so được khi chúng to bằng nhau, tức là cùng một đơn vị. Phân số âm không vẽ được bằng phần bánh, nên ta đặt nó trên trục số, bên trái số 0.',
            'Bars and circles can only be compared when they are the same size, that is, the same unit. A negative fraction is not a piece of cake, so we place it on the number line, left of 0.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ quanh phân số a/b, b ≠ 0, có sáu ô: phân số bằng nhau khi a · d = b · c; tính chất cơ bản, nhân hoặc chia cả tử và mẫu; rút gọn 12/18 = 2/3 bằng cách chia cho ƯCLN; đưa về mẫu dương 2/−5 = −2/5; so sánh bằng quy đồng 8/12 < 9/12; hỗn số dương 7/3 = 2 1/3.',
            'A map around the fraction a/b, b ≠ 0, with six boxes: equal fractions when a · d = b · c; the basic property, multiply or divide top and bottom; simplify 12/18 = 2/3 by dividing by the GCD; positive denominator 2/−5 = −2/5; compare with a common denominator 8/12 < 9/12; positive mixed number 7/3 = 2 1/3.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picCross, alt: q('2 · 6 = 3 · 4 = 12 nên 2/3 = 4/6.', '2 · 6 = 3 · 4 = 12, so 2/3 = 4/6.'), text: q('a/b = c/d khi a · d = b · c.', 'a/b = c/d when a · d = b · c.') },
          { svg: picDouble, alt: q('Nhân cả tử và mẫu của 2/3 với 2 được 4/6.', 'Times 2 on top and bottom of 2/3 gives 4/6.'), text: q('Nhân tử và mẫu với cùng một số khác 0: phân số không đổi.', 'Multiply top and bottom by the same non-zero number: the value stays.') },
          { svg: picReduce, alt: q('12/18 chia cả tử và mẫu cho 6 được 2/3.', '12/18 divided by 6 on top and bottom gives 2/3.'), text: q('Rút gọn: chia tử và mẫu cho ước chung, đến khi tối giản.', 'Simplify: divide top and bottom by a common divisor until in lowest terms.') },
          { svg: picSign, alt: q('2/−5 = −2/5.', '2/−5 = −2/5.'), text: q('Mọi phân số viết được với mẫu dương: 2/−5 = −2/5.', 'Every fraction can have a positive bottom: 2/−5 = −2/5.') },
          { svg: picCommon, alt: q('2/3 = 8/12 nhỏ hơn 3/4 = 9/12.', '2/3 = 8/12 is less than 3/4 = 9/12.'), text: q('So sánh: quy đồng mẫu dương, tử nào lớn hơn thì lớn hơn.', 'To compare: use a positive common denominator; the bigger top wins.') },
          { svg: picMixed, alt: q('7/3 = 2 1/3 với hai hình tròn đầy và 1/3 hình tròn.', '7/3 = 2 1/3 with two full circles and 1/3 of a circle.'), text: q('Phân số lớn hơn 1 viết được thành hỗn số: 7/3 = 2 1/3.', 'A fraction greater than 1 can be a mixed number: 7/3 = 2 1/3.') }
        ],
        links: [
          { lesson: 'm4-fractions', note: q('Ở lớp 4 con đã biết 3 : 4 = 3/4 với số tự nhiên. Lớp 6 cho tử và mẫu là số nguyên: (−3) : 4 = −3/4.', 'In grade 4 you learned 3 ÷ 4 = 3/4 with whole numbers. Grade 6 allows integers: (−3) ÷ 4 = −3/4.') },
          { lesson: 'm6-gcd-lcm', note: q('Rút gọn nhanh nhất là chia cho **ƯCLN** của tử và mẫu; mẫu chung khi quy đồng thường là **BCNN** của các mẫu.', 'The quickest way to simplify is to divide by the **GCD** of top and bottom; the common denominator is usually the **LCM** of the bottoms.') }
        ]
      },

      practice: {
        questions: [
          { id: 'p-equal', type: 'classify', kind: 'explain',
            prompt: q('Phân số nào bằng 2/3, phân số nào không?', 'Which fractions equal 2/3 and which do not?'),
            buckets: [ { id: 'eq', label: q('Bằng 2/3', 'Equal to 2/3') }, { id: 'ne', label: q('Không bằng 2/3', 'Not equal to 2/3') } ],
            items: [
              { text: q('4/6', '4/6'), bucket: 'eq', feedback: q('2 · 6 = 3 · 4 = 12, nên 4/6 = 2/3.', '2 · 6 = 3 · 4 = 12, so 4/6 = 2/3.') },
              { text: q('10/15', '10/15'), bucket: 'eq', feedback: q('Nhân cả tử và mẫu của 2/3 với 5 được 10/15.', 'Times 5 on top and bottom of 2/3 gives 10/15.') },
              { text: q('−2/−3', '−2/−3'), bucket: 'eq', feedback: q('Nhân cả tử và mẫu của 2/3 với −1 được −2/−3.', 'Times −1 on top and bottom of 2/3 gives −2/−3.') },
              { text: q('3/4', '3/4'), bucket: 'ne', feedback: q('Thêm 1 vào tử và mẫu không giữ phân số: 2 · 4 = 8 nhưng 3 · 3 = 9.', 'Adding 1 to both does not keep the fraction: 2 · 4 = 8 but 3 · 3 = 9.') },
              { text: q('2/5', '2/5'), bucket: 'ne', feedback: q('Cùng tử 2 nhưng mảnh 1/5 nhỏ hơn mảnh 1/3, nên 2/5 < 2/3.', 'Same top 2, but a fifth is smaller than a third, so 2/5 < 2/3.') },
              { text: q('−2/3', '−2/3'), bucket: 'ne', feedback: q('−2/3 là số âm, nằm bên trái 0, còn 2/3 nằm bên phải 0.', '−2/3 is negative, left of 0, while 2/3 is right of 0.') }
            ],
            explain: q('Kiểm bằng nhân chéo: a/b = c/d khi a · d = b · c.', 'Check with cross products: a/b = c/d when a · d = b · c.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Bình rút gọn 12/24 bằng cách gạch chữ số 2 ở cả tử và mẫu, được 1/4. Bình sai ở đâu?', 'Binh simplifies 12/24 by crossing out the digit 2 on top and bottom and gets 1/4. What is wrong?'),
            options: [
              { text: q('Phải chia cả tử và mẫu cho một ước chung', 'Top and bottom must be divided by a common divisor'), correct: true,
                feedback: q('Đúng. ƯCLN(12, 24) = 12, nên 12/24 = 1/2. Nhân chéo 1/4 với 12/24: 1 · 24 = 24 còn 4 · 12 = 48, khác nhau.', 'Yes. GCD(12, 24) = 12, so 12/24 = 1/2. Cross products for 1/4 and 12/24: 1 · 24 = 24 but 4 · 12 = 48.') },
              { text: q('Bình đúng, vì tử và mẫu cùng có chữ số 2', 'Binh is right: top and bottom both have a 2'),
                feedback: q('Gạch chữ số không phải là phép chia. Nhân chéo: 12 · 4 = 48 còn 24 · 1 = 24, nên 12/24 không bằng 1/4.', 'Crossing out digits is not dividing. Cross products: 12 · 4 = 48 but 24 · 1 = 24, so 12/24 is not 1/4.') },
              { text: q('Chỉ cần chia tử cho 12, giữ nguyên mẫu', 'Only divide the top by 12 and keep the bottom'),
                feedback: q('Chia riêng tử thì được 1/24, nhỏ hơn 12/24 tới 12 lần. Phải chia cả tử lẫn mẫu cho cùng một số.', 'Dividing only the top gives 1/24, twelve times smaller. Divide top and bottom by the same number.') }
            ],
            explain: q('Rút gọn là chia cả tử và mẫu cho cùng một ước chung, không phải gạch chữ số.', 'Simplifying is dividing top and bottom by the same common divisor, not crossing out digits.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Ta biết 2/3 = 4/6. Nếu cộng thêm 1 vào cả tử và mẫu của 2/3 thì được 3/4. Vậy 3/4 có bằng 2/3 không?', 'We know 2/3 = 4/6. Adding 1 to both top and bottom of 2/3 gives 3/4. Is 3/4 equal to 2/3?'),
            options: [
              { text: q('Không, vì 2 · 4 khác 3 · 3', 'No, because 2 · 4 is not 3 · 3'), correct: true,
                feedback: q('Chính xác. 2 · 4 = 8 còn 3 · 3 = 9. Cộng thêm cùng một số không giữ được phân số, chỉ nhân hoặc chia mới giữ.', 'Exactly. 2 · 4 = 8 but 3 · 3 = 9. Adding the same number does not keep a fraction; only multiplying or dividing does.') },
              { text: q('Có, vì tử và mẫu đều thêm 1 như nhau', 'Yes, both top and bottom got 1 more'),
                feedback: q('Thêm 1 vào mẫu làm mọi mảnh đổi cỡ, khác hẳn thêm 1 mảnh vào tử. Nhân chéo: 8 khác 9.', 'Adding 1 to the bottom changes the size of every piece, unlike adding 1 piece on top. Cross products: 8 is not 9.') },
              { text: q('Có, vì cả hai đều thiếu 1 phần là đủ 1', 'Yes, both are one piece short of 1'),
                feedback: q('Thiếu 1/3 khác thiếu 1/4. Mảnh 1/3 to hơn, nên 2/3 thiếu nhiều hơn, tức là 2/3 < 3/4.', 'Missing 1/3 is not missing 1/4. A third is bigger, so 2/3 is further from 1: 2/3 < 3/4.') }
            ],
            explain: q('Chỉ nhân hoặc chia cả tử và mẫu cho cùng một số (khác 0) mới được phân số bằng nó.', 'Only multiplying or dividing top and bottom by the same (non-zero) number gives an equal fraction.') },

          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: q('Xếp các số sau từ bé đến lớn.', 'Put these in order, smallest first.'),
            items: [
              { text: q('−5/6', '−5/6') },
              { text: q('−1/2', '−1/2') },
              { text: q('1/3', '1/3') },
              { text: q('3/4', '3/4') },
              { text: q('5/4', '5/4') }
            ],
            wrongFeedback: q('Số âm luôn nhỏ hơn số dương. Quy đồng mẫu 12: −10/12, −6/12, 4/12, 9/12, 15/12, rồi so các tử.', 'Negatives are always below positives. With denominator 12: −10/12, −6/12, 4/12, 9/12, 15/12; then compare the tops.'),
            explain: q('Quy đồng về mẫu dương 12 rồi xếp theo tử: −10 < −6 < 4 < 9 < 15.', 'Bring all to the positive denominator 12 and order the tops: −10 < −6 < 4 < 9 < 15.') },

          { id: 'p-simplify', type: 'numeric', kind: 'compute',
            prompt: q('Rút gọn 18/24 thành phân số tối giản. Tử số của phân số tối giản đó là bao nhiêu?', 'Simplify 18/24 to lowest terms. What is the numerator of the result?'),
            answer: 3, tolerance: 0,
            commonErrors: [
              { value: 9, feedback: q('9/12 mới chia cho 2 nên chưa tối giản: 9 và 12 còn ước chung 3.', '9/12 is only divided by 2, not lowest terms yet: 9 and 12 still share 3.') },
              { value: 6, feedback: q('6/8 mới chia cho 3 nên chưa tối giản: 6 và 8 còn ước chung 2.', '6/8 is only divided by 3, not lowest terms yet: 6 and 8 still share 2.') }
            ],
            wrongFeedback: q('ƯCLN(18, 24) = 6. Chia cả tử và mẫu cho 6.', 'GCD(18, 24) = 6. Divide top and bottom by 6.'),
            explain: q('18/24 = (18 : 6)/(24 : 6) = 3/4. Chia cho ƯCLN thì chỉ một lần là tối giản.', '18/24 = (18 ÷ 6)/(24 ÷ 6) = 3/4. Dividing by the GCD reaches lowest terms in one go.') },

          { id: 'p-sign', type: 'mcq', kind: 'explain',
            prompt: q('Phân số nào bằng −3/4?', 'Which fraction equals −3/4?'),
            options: [
              { text: q('3/−4', '3/−4'), correct: true, feedback: q('Đúng. Nhân cả tử và mẫu của 3/−4 với −1 được −3/4. Nhân chéo: 3 · 4 = 12 và (−4) · (−3) = 12.', 'Yes. Times −1 on top and bottom of 3/−4 gives −3/4. Cross products: 3 · 4 = 12 and (−4) · (−3) = 12.') },
              { text: q('−3/−4', '−3/−4'), feedback: q('Nhân cả tử và mẫu của −3/−4 với −1 được 3/4. Đó là số dương, không bằng −3/4.', 'Times −1 on top and bottom of −3/−4 gives 3/4, a positive number, not −3/4.') },
              { text: q('−4/3', '−4/3'), feedback: q('Tử và mẫu bị đảo chỗ. −4/3 nhỏ hơn −1, còn −3/4 nằm giữa −1 và 0.', 'Top and bottom are swapped. −4/3 is below −1, while −3/4 lies between −1 and 0.') }
            ],
            explain: q('Đổi dấu cả tử và mẫu (nhân với −1) thì phân số không đổi; đổi dấu một chỗ thì thành số đối.', 'Changing the sign of both top and bottom keeps the fraction; changing only one gives its opposite.') },

          { id: 'p-mixed', type: 'numeric', kind: 'compute',
            prompt: q('Viết hỗn số 3 2/5 (đọc là “ba hai phần năm”) thành phân số có mẫu 5. Tử số là bao nhiêu?', 'Write the mixed number 3 2/5 (three and two fifths) as a fraction with bottom 5. What is the top?'),
            answer: 17, tolerance: 0,
            commonErrors: [
              { value: 32, feedback: q('3 2/5 không phải 32/5. Phần nguyên 3 là 3 đơn vị, mỗi đơn vị là 5/5.', '3 2/5 is not 32/5. The whole part 3 means 3 units, and each unit is 5/5.') },
              { value: 11, feedback: q('3 · 2 + 5 = 11 là nhân nhầm phần nguyên với tử. Phải lấy 3 · 5 + 2.', '3 · 2 + 5 = 11 multiplies the whole part by the wrong number. It is 3 · 5 + 2.') }
            ],
            wrongFeedback: q('Mỗi đơn vị là 5/5, nên 3 đơn vị là 15/5; thêm 2/5 nữa.', 'Each unit is 5/5, so 3 units are 15/5; then add 2/5.'),
            explain: q('3 2/5 = (3 · 5 + 2)/5 = 17/5.', '3 2/5 = (3 · 5 + 2)/5 = 17/5.') }
        ]
      },

      apply: {
        intro: q('Phân số có ở bữa tiệc, ở giờ đọc sách và khi chia bánh. Con thử nhé.', 'Fractions show up at parties, at reading time and when sharing cakes. Try these.'),
        figure: { svg: picPizza,
          alt: q('Hai chiếc pizza to bằng nhau. Pizza của nhóm An chia 8 miếng, còn 3 miếng. Pizza của nhóm Bình chia 3 miếng, còn 1 miếng.', 'Two pizzas of the same size. An\'s group: cut in 8, 3 slices left. Binh\'s group: cut in 3, 1 slice left.'),
          caption: q('Phần tô màu là phần pizza còn lại.', 'The coloured part is the pizza that is left.') },
        questions: [
          { id: 'a-pizza', type: 'mcq', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 469\" role=\"img\" aria-label=\"Sơ đồ nối phân số bằng nhau lớp 4 với so sánh hai phần pizza lớp 6\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Lớp 4: Phân số cùng mẫu</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Gr 4: Common denominator</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">Quy đồng mẫu hai phân số</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"130\" font-size=\"19\">Common denominator for both</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"162\" font-size=\"22\">Đưa về cùng cỡ miếng cắt</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"185\" font-size=\"18\">Compare equal-sized slices</text></g><path d=\"M200,209 L200,237 M193,228 L200,237 L207,228\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"243\" width=\"372\" height=\"212\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"277\" font-size=\"22\">So sánh hai nhóm</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"300\" font-size=\"18\">Compare both groups</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"334\" font-size=\"24\">So tử khi cùng mẫu dương</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"359\" font-size=\"19\">Same denominator: compare tops</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"414\" font-size=\"22\">Tử lớn hơn → phần nhiều hơn</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"437\" font-size=\"18\">Larger numerator → more pizza</text></g></svg>", alt: {"vi":"Quy đồng hai phân số về cùng mẫu dương giúp so sánh chính xác nhóm nào còn nhiều pizza hơn.","en":"Putting both fractions over a common positive denominator shows which group has more pizza."} },
            prompt: q('Hai chiếc pizza to bằng nhau. Nhóm An còn 3/8 chiếc, nhóm Bình còn 1/3 chiếc. Nhóm nào còn nhiều pizza hơn?', 'Two pizzas of the same size. An\'s group has 3/8 left, Binh\'s group has 1/3 left. Which group has more left?'),
            options: [
              { text: q('Nhóm An', 'An\'s group'), correct: true, feedback: q('Đúng. Mẫu chung 24: 3/8 = 9/24 và 1/3 = 8/24. Vì 9 > 8 nên nhóm An còn nhiều hơn một chút.', 'Yes. Common denominator 24: 3/8 = 9/24 and 1/3 = 8/24. As 9 > 8, An\'s group has a little more.') },
              { text: q('Nhóm Bình', 'Binh\'s group'), feedback: q('Miếng 1/3 to hơn miếng 1/8 thật, nhưng nhóm An còn 3 miếng. Quy đồng: 9/24 > 8/24.', 'A third is bigger than an eighth, but An\'s group has 3 slices. Common denominator: 9/24 > 8/24.') },
              { text: q('Bằng nhau', 'The same'), feedback: q('Nhân chéo: 3 · 3 = 9 còn 8 · 1 = 8. Hai tích khác nhau nên hai phần không bằng nhau.', 'Cross products: 3 · 3 = 9 but 8 · 1 = 8. They differ, so the amounts are not equal.') }
            ],
            explain: q('Hai phân số khác mẫu: quy đồng mẫu rồi so tử.', 'Two fractions with different bottoms: use a common denominator and compare the tops.') },

          { id: 'a-time', type: 'mcq', kind: 'real-world',
            prompt: q('Con đọc sách 20 phút. Thời gian đó bằng mấy phần của một giờ (viết phân số tối giản)?', 'You read for 20 minutes. What fraction of an hour is that, in lowest terms?'),
            options: [
              { text: q('1/3 giờ', '1/3 hour'), correct: true, feedback: q('Chuẩn. Một giờ có 60 phút: 20/60 chia cả tử và mẫu cho 20 được 1/3.', 'Right. An hour has 60 minutes: 20/60 divided by 20 on top and bottom is 1/3.') },
              { text: q('1/5 giờ', '1/5 hour'), feedback: q('1/5 giờ là 12 phút, vì con đang coi một giờ là 100 phút. Một giờ chỉ có 60 phút.', '1/5 hour is 12 minutes: that treats an hour as 100 minutes. An hour has 60 minutes.') },
              { text: q('2/6 giờ', '2/6 hour'), feedback: q('2/6 đúng là bằng 1/3, nhưng chưa tối giản vì 2 và 6 còn ước chung 2.', '2/6 does equal 1/3, but it is not in lowest terms: 2 and 6 still share 2.') }
            ],
            explain: q('Đổi phút ra giờ: số phút/60, rồi rút gọn đến tối giản.', 'Minutes to hours: minutes/60, then simplify to lowest terms.') },

          { id: 'a-share', type: 'mcq', kind: 'real-world',
            prompt: q('Chia đều 7 cái bánh cho 2 bạn. Mỗi bạn được bao nhiêu cái bánh?', '7 cakes are shared equally between 2 friends. How much does each get?'),
            options: [
              { text: q('3 1/2 cái', '3 1/2 cakes'), correct: true, feedback: q('Đúng. 7 : 2 = 7/2 = 3 dư 1, tức là 3 cái và nửa cái, hỗn số 3 1/2.', 'Yes. 7 ÷ 2 = 7/2 = 3 remainder 1: 3 cakes and a half, the mixed number 3 1/2.') },
              { text: q('2/7 cái', '2/7 cake'), feedback: q('Tử và mẫu bị đảo. Số bánh đem chia (7) là tử, số bạn (2) là mẫu: 7/2.', 'Top and bottom are swapped. The cakes (7) go on top, the friends (2) below: 7/2.') },
              { text: q('3 cái, thừa 1 cái', '3 each, 1 left over'), feedback: q('Cái bánh thừa vẫn cắt đôi được, mỗi bạn thêm 1/2. Vậy mỗi bạn được 3 1/2 cái.', 'The last cake can still be cut in half, 1/2 more each. So each gets 3 1/2 cakes.') }
            ],
            explain: q('a : b = a/b; nếu a/b lớn hơn 1 thì viết được thành hỗn số.', 'a ÷ b = a/b; when a/b is more than 1 it can be written as a mixed number.') }
        ],
        mission: q('Con cắt hai băng giấy dài bằng nhau. Gấp băng thứ nhất thành 3 phần bằng nhau, tô 2 phần. Gấp băng thứ hai thành 6 phần, tô 4 phần. Đặt hai băng sát nhau xem phần tô có dài bằng nhau không.',
          'Cut two paper strips of the same length. Fold the first into 3 equal parts and colour 2. Fold the second into 6 parts and colour 4. Lay them side by side: are the coloured parts the same length?')
      },

      review: {
        cards: [
          { id: 'equal-rule', front: q('Làm sao biết 6/9 và 2/3 có bằng nhau không?', 'How can you tell whether 6/9 and 2/3 are equal?'),
            back: q('Nhân chéo: 6 · 3 = 18 và 9 · 2 = 18. Hai tích bằng nhau nên 6/9 = 2/3.', 'Cross multiply: 6 · 3 = 18 and 9 · 2 = 18. Equal products, so 6/9 = 2/3.'),
            figure: { svg: picCross, alt: q('Nhân chéo 2/3 và 4/6: 2 · 6 = 3 · 4 = 12.', 'Cross products of 2/3 and 4/6: 2 · 6 = 3 · 4 = 12.') } },
          { id: 'plus-one', front: q('Vì sao cộng 1 vào cả tử và mẫu của 1/2 lại không được phân số bằng 1/2?', 'Why does adding 1 to top and bottom of 1/2 not give a fraction equal to 1/2?'),
            back: q('Được 2/3, mà 1 · 3 = 3 còn 2 · 2 = 4. Chỉ nhân hoặc chia cả tử và mẫu mới giữ phân số.', 'You get 2/3, and 1 · 3 = 3 but 2 · 2 = 4. Only multiplying or dividing both keeps the fraction.') },
          { id: 'lowest', front: q('Phân số tối giản là gì? Cho một ví dụ.', 'What is a fraction in lowest terms? Give an example.'),
            back: q('Tử và mẫu chỉ có ước chung là 1 và −1, ví dụ 2/3 hay −3/7.', 'Its top and bottom share only the divisors 1 and −1, like 2/3 or −3/7.') },
          { id: 'sign', front: q('Vì sao 2/−5 = −2/5?', 'Why is 2/−5 = −2/5?'),
            back: q('Nhân cả tử và mẫu với −1 thì phân số không đổi: (2 · (−1))/((−5) · (−1)) = −2/5.', 'Multiplying top and bottom by −1 keeps the fraction: (2 · (−1))/((−5) · (−1)) = −2/5.'),
            figure: { svg: picSign, alt: q('2/−5 = −2/5, mẫu thành dương.', '2/−5 = −2/5, the bottom becomes positive.') } },
          { id: 'same-top', front: q('Vì sao 2/5 < 2/3 dù 5 > 3?', 'Why is 2/5 < 2/3 even though 5 > 3?'),
            back: q('Mẫu lớn hơn thì mỗi mảnh nhỏ hơn. Cùng lấy 2 mảnh thì 2 mảnh 1/5 ít hơn 2 mảnh 1/3.', 'A bigger bottom means smaller pieces. Two fifths are less than two thirds.') },
          { id: 'compare-steps', front: q('Muốn so sánh 3/8 và 1/3, con làm thế nào?', 'How do you compare 3/8 and 1/3?'),
            back: q('Quy đồng mẫu 24 = BCNN(8, 3): 9/24 và 8/24. Tử 9 > 8 nên 3/8 > 1/3.', 'Common denominator 24 = LCM(8, 3): 9/24 and 8/24. 9 > 8, so 3/8 > 1/3.') },
          { id: 'mixed', front: q('Viết 7/3 thành hỗn số thế nào?', 'How do you write 7/3 as a mixed number?'),
            back: q('7 : 3 = 2 dư 1, nên 7/3 = 2 1/3: phần nguyên 2, phần phân số 1/3.', '7 ÷ 3 = 2 remainder 1, so 7/3 = 2 1/3: whole part 2, fraction part 1/3.'),
            figure: { svg: picMixed, alt: q('Hai hình tròn đầy và 1/3 hình tròn: 7/3 = 2 1/3.', 'Two full circles and 1/3 of a circle: 7/3 = 2 1/3.') } },
          { id: 'from-grade4', front: q('Ở lớp 4 con biết 3 : 4 = 3/4. Lên lớp 6 phân số rộng hơn thế nào?', 'In grade 4 you learned 3 ÷ 4 = 3/4. How are fractions wider in grade 6?'),
            back: q('Tử và mẫu có thể là số nguyên âm, như (−3) : 4 = −3/4; mẫu vẫn phải khác 0.', 'Top and bottom may be negative integers, like (−3) ÷ 4 = −3/4; the bottom still cannot be 0.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
