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
      if (big) s += same(X(v), y + 34, v < 0 ? '−' + (-v) : String(v), 22);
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
  var picEqual = card(frac(52, 52, '2', '5', 26, BLUE) + bar(BX, 34, BW, 50, 5, 2, BLUE_F) +
    frac(52, 142, '4', '10', 26, ORG) + bar(BX, 124, BW, 50, 10, 4, ORG_F) +
    ln(BX + BW * 2 / 5, 22, BX + BW * 2 / 5, 186, GREEN, 4, '8 6') +
    T(235, 212, 'phần tô dài bằng nhau', 'shaded parts: same length', { size: 23, weight: 800, fill: GREEN }), 246);
  /* cut every fifth in two: 2/5 = (2 · 2)/(5 · 2) = 4/10 */
  var picDouble = card(bar(20, 40, 200, 48, 5, 2, BLUE_F) + bar(20, 124, 200, 48, 10, 4, ORG_F, 2) +
    frac(280, 94, '2', '5', 34, BLUE) + same(325, 114, '=', 34) + frac(370, 94, '4', '10', 34, ORG) +
    curved(290, 60, 325, 22, 360, 60, PURPLE) + same(325, 26, '× 2', 22, PURPLE) +
    curved(290, 146, 325, 184, 360, 146, PURPLE) + same(325, 210, '× 2', 22, PURPLE));
  /* cross products */
  function crossPic(a, b, c, d, ad, bc, title, ok, o) {   // o: { x1, x2, size, l1, l2, rs } positions for wider numbers
    o = o || { x1: 60, x2: 160, size: 38, l1: 86, l2: 132, rs: 22 };
    return card(same(110, 34, title, 22) +
      frac(o.x1, 84, a, b, o.size, BLUE) + frac(o.x2, 84, c, d, o.size, ORG) +
      ln(o.l1, 70, o.l2, 118, BLUE, 3, '6 4') + ln(o.l1, 118, o.l2, 70, ORG, 3, '6 4') +
      same(298, 80, ad, o.rs, BLUE) + same(298, 130, bc, o.rs, ORG) +
      T(298, 186, ok[0], ok[1], { size: 22, weight: 800, fill: PURPLE }));
  }
  var picCross = crossPic('2', '5', '4', '10', '2 · 10 = 20', '5 · 4 = 20', '2/5 = 4/10', ['a · d = b · c', 'a · d = b · c']);
  var picThreeQuarter = card(bar(60, 70, 280, 70, 4, 3, BLUE_F));
  /* myth: add 1 to top and bottom */
  var picPlusOne = card(frac(52, 52, '1', '2', 26, BLUE) + bar(BX, 34, BW, 50, 2, 1, BLUE_F) +
    frac(52, 142, '2', '3', 26, ORG) + bar(BX, 124, BW, 50, 3, 2, ORG_F) +
    ln(BX + BW / 2, 22, BX + BW / 2, 186, BLUE, 4, '8 6') + ln(BX + BW * 2 / 3, 22, BX + BW * 2 / 3, 186, ORG, 4, '3 6') +
    same(200, 212, '(1 + 1)/(2 + 1) = 2/3 ≠ 1/2', 22, RED), 226);

  /* ---------- negative numbers ---------- */
  var picNegDiv = (function () {
    var L = nline(40, 360, 124, -1, 1, 5);
    return card(same(200, 34, '(−2) : 5 = −2/5', 24) + L.s + frac(L.X(-0.4), 64, '−2', '5', 22, RED) +
      arrow(L.X(0), 106, L.X(-0.4) + 4, 106, RED, 4) + dot(L.X(-0.4), 124, RED) +
      T(200, 196, 'âm hai phần năm', 'minus two fifths', { size: 23, weight: 800, fill: MUTED }), 230);
  })();
  var picSign = card(frac(56, 92, '2', '−5', 32, ORG) + same(110, 112, '=', 30) +
    frac(208, 88, '2 · (−1)', '(−5) · (−1)', 22, INK, 10) + same(306, 112, '=', 30) + frac(352, 92, '−2', '5', 32, GREEN) +
    arrow(318, 168, 344, 142, GREEN, 4) + T(290, 192, 'mẫu dương', 'positive denominator', { size: 23, weight: 800, fill: GREEN }), 226);
  var picNegCross = crossPic('−2', '5', '4', '−10', '(−2) · (−10) = 20', '5 · 4 = 20', '−2/5 = 4/−10', ['bằng nhau', 'equal'],
    { x1: 54, x2: 166, size: 32, l1: 82, l2: 136, rs: 21 });

  /* ---------- simplifying ---------- */
  var picReduce = card(frac(52, 46, '12', '18', 24, BLUE) + bar(110, 30, 270, 46, 18, 12, BLUE_F, 6) +
    same(52, 112, ': 6', 22, PURPLE) +
    frac(52, 146, '2', '3', 24, GREEN) + bar(110, 128, 270, 46, 3, 2, '#86efac') +
    ln(290, 20, 290, 184, GREEN, 4, '8 6') +
    T(245, 212, 'phần tô dài như cũ', 'shaded part: same length', { size: 23, weight: 800, fill: GREEN }), 246);
  var picLowest = card(frac(70, 96, '2', '3', 44, GREEN) +
    T(255, 62, 'Ư(2): ±1; ±2', 'Divisors of 2: ±1; ±2', { size: 23, weight: 800, fill: INK }) +
    T(255, 122, 'Ư(3): ±1; ±3', 'Divisors of 3: ±1; ±3', { size: 23, weight: 800, fill: INK }) +
    T(255, 184, 'chung: chỉ ±1', 'shared: only ±1', { size: 23, weight: 800, fill: GREEN }));

  /* ---------- comparing ---------- */
  var picSameDen = (function () {
    var L = nline(40, 360, 124, -1, 1, 7), s = L.s;
    [[-4, RED], [-1, ORG], [3, BLUE]].forEach(function (p) { s += frac(L.X(p[0] / 7), 66, p[0] < 0 ? '−' + (-p[0]) : String(p[0]), '7', 22, p[1]) + dot(L.X(p[0] / 7), 124, p[1]); });
    return card(s + same(200, 200, '−4/7 < −1/7 < 3/7', 22));
  })();
  var picCommon = card(frac(26, 52, '1', '4', 22, BLUE) + same(54, 66, '=', 22) + frac(90, 52, '5', '20', 22, BLUE) + bar(130, 36, 260, 44, 20, 5, BLUE_F, 5) +
    frac(26, 130, '2', '5', 22, ORG) + same(54, 144, '=', 22) + frac(90, 130, '8', '20', 22, ORG) + bar(130, 114, 260, 44, 20, 8, ORG_F, 4) +
    ln(195, 26, 195, 170, BLUE, 4, '8 5') + ln(234, 26, 234, 170, ORG, 4, '3 5') +
    T(200, 204, '5/20 < 8/20 nên 1/4 < 2/5', '5/20 < 8/20, so 1/4 < 2/5', { size: 23, weight: 800, fill: INK }), 238);
  var picSameNum = card(frac(52, 52, '2', '3', 26, BLUE) + bar(BX, 34, BW, 50, 3, 2, BLUE_F) +
    frac(52, 142, '2', '5', 26, ORG) + bar(BX, 124, BW, 50, 5, 2, ORG_F) +
    ln(BX + BW * 2 / 3, 22, BX + BW * 2 / 3, 186, BLUE, 4, '8 6') + ln(BX + BW * 2 / 5, 22, BX + BW * 2 / 5, 186, ORG, 4, '3 6') +
    T(200, 212, 'mảnh 1/5 nhỏ hơn mảnh 1/3', 'a fifth is smaller than a third', { size: 23, weight: 800, fill: INK }), 246);
  /* c-compare: an empty number line, the child places −3/4 and −2/3 */
  var picEmptyLine = (function () {
    var s = ln(22, 66, 378, 66, INK, 4);
    for (var k = 0; k <= 12; k++) s += ln(40 + k * 26, 66 - (k % 12 ? 9 : 15), 40 + k * 26, 66 + (k % 12 ? 9 : 15), k % 12 ? MUTED : INK, k % 12 ? 3 : 4);
    return card(s + same(40, 112, '−1', 26) + same(352, 112, '0', 26) + T(200, 146, '1 vạch nhỏ = 1/12', '1 small step = 1/12', { size: 23, weight: 800, fill: MUTED }), 184);
  })();

  /* ---------- mixed numbers: 7/3 = 2 1/3 ---------- */
  function mixed(x, y, w, n, d, size, fill) {   // whole number big, fraction part small on its right
    return same(x, y + Math.round(size * 0.5), String(w), size * 1.5, fill) + frac(x + Math.round(size * 1.15), y - Math.round(size * 0.2), n, d, size, fill);
  }
  var picMixed = card(pie(58, 92, 44, 3, 3) + pie(158, 92, 44, 3, 3) + pie(258, 92, 44, 3, 1) +
    same(58, 166, '1', 22) + same(158, 166, '1', 22) + same(258, 166, '1/3', 22) +
    frac(345, 46, '7', '3', 26) + same(345, 108, '=', 30) + mixed(328, 150, 2, '1', '3', 24, ORG) +
    T(200, 206, '7 : 3 = 2 dư 1', '7 ÷ 3 = 2 remainder 1', { size: 23, weight: 800, fill: MUTED }), 240);
  var picMixedBack = card(mixed(60, 104, 2, '1', '3', 30, ORG) + same(134, 114, '=', 30) +
    frac(224, 92, '2 · 3 + 1', '3', 26) + same(316, 114, '=', 30) + frac(356, 92, '7', '3', 30) +
    T(80, 30, 'phần nguyên', 'whole part', { size: 23, weight: 800, fill: PURPLE }) + arrow(60, 62, 60, 80, PURPLE, 3) +
    T(130, 184, 'phần phân số', 'fraction part', { size: 23, weight: 800, fill: PURPLE }) + arrow(112, 162, 104, 140, PURPLE, 3));

  /* ---------- summary map: the whole lesson in one picture (400 × 644) ---------- */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 644" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="644" rx="16" fill="#f8fafc"/>';
    s += ln(200, 66, 200, 630, '#cbd5e1', 4);
    s += '<rect x="110" y="14" width="180" height="52" rx="26" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="3"/>' + same(200, 49, 'a/b, b ≠ 0', 24, PURPLE);
    function cell(col, row, inner, label, stroke) {
      var ox = col ? 204 : 6, oy = 80 + row * 186;
      return '<rect x="' + ox + '" y="' + oy + '" width="190" height="176" rx="16" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>' + inner(ox, oy) +
        T(ox + 95, oy + 144, label[0], label[1], { size: 23, weight: 800, fill: stroke });
    }
    s += cell(0, 0, function (ox, oy) {
      return frac(ox + 50, oy + 44, '2', '5', 28, BLUE) + frac(ox + 140, oy + 44, '4', '10', 28, ORG) +
        ln(ox + 68, oy + 34, ox + 120, oy + 70, BLUE, 3, '5 4') + ln(ox + 68, oy + 70, ox + 120, oy + 34, ORG, 3, '5 4') + same(ox + 95, oy + 112, 'a · d = b · c', 22, PURPLE);
    }, ['Bằng nhau', 'Equal fractions'], PURPLE);
    s += cell(1, 0, function (ox, oy) {
      return bar(ox + 20, oy + 9, 150, 26, 5, 2, BLUE_F) + bar(ox + 20, oy + 42, 150, 26, 10, 4, ORG_F, 2) + T(ox + 95, oy + 95, 'nhân hoặc chia', 'times or divide', { size: 22, weight: 700, fill: MUTED });
    }, ['Tính chất', 'Basic property'], BLUE);
    s += cell(0, 1, function (ox, oy) {
      return same(ox + 95, oy + 48, '12/18 = 2/3', 26, INK) + T(ox + 95, oy + 86, 'chia cho ƯCLN 6', 'divide by GCD 6', { size: 22, weight: 700, fill: MUTED });
    }, ['Rút gọn', 'Simplify'], GREEN);
    s += cell(1, 1, function (ox, oy) {
      return same(ox + 95, oy + 48, '2/−5 = −2/5', 26, INK) + T(ox + 95, oy + 86, '× (−1) cả hai', '× (−1) both', { size: 22, weight: 700, fill: MUTED });
    }, ['Mẫu dương', 'Positive bottom'], ORG);
    s += cell(0, 2, function (ox, oy) {
      return bar(ox + 20, oy + 16, 150, 26, 20, 5, BLUE_F, 5) + bar(ox + 20, oy + 54, 150, 26, 20, 8, ORG_F, 4) + same(ox + 95, oy + 112, '5/20 < 8/20', 22, INK);
    }, ['Quy đồng', 'Common bottom'], BLUE);
    s += cell(1, 2, function (ox, oy) {
      return pie(ox + 38, oy + 42, 26, 3, 3) + pie(ox + 95, oy + 42, 26, 3, 3) + pie(ox + 152, oy + 42, 26, 3, 1) +
        same(ox + 62, oy + 110, '7/3 =', 22, INK) + mixed(ox + 112, oy + 98, 2, '1', '3', 21, ORG);
    }, ['Hỗn số dương', 'Mixed number'], ORG);
    return s + '</svg>';
  })();

  /* apply: two pizzas of the same size, 3/8 and 1/3 left */
  var picPizza = card(pie(100, 96, 72, 8, 3) + pie(300, 96, 72, 3, 1) +
    T(100, 196, 'nhóm An', 'An\'s group', { size: 23, weight: 800, fill: INK }) + T(300, 196, 'nhóm Bình', 'Binh\'s group', { size: 23, weight: 800, fill: INK }), 230);
  /* real-object pizza slice plates for a-pizza (no answer leaked) */
  var picPizzaPlates = card('<circle cx="105" cy="98" r="68" fill="#fff" stroke="#cbd5e1" stroke-width="4"/>' + pie(105, 98, 56, 8, 1, ORG_F) +
    '<circle cx="295" cy="98" r="68" fill="#fff" stroke="#cbd5e1" stroke-width="4"/>' + pie(295, 98, 56, 3, 1, BLUE_F) +
    T(105, 194, '1 miếng: 1/8', '1 slice: 1/8', { size: 23, weight: 800, fill: ORG }) +
    T(295, 194, '1 miếng: 1/3', '1 slice: 1/3', { size: 23, weight: 800, fill: BLUE }), 228);

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  KL.registerLesson({
    id: 'm6-fractions',
    version: 4,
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
        intro: q('Hai thanh A và B nằm trên cùng một trục số. Con **đoán phần tô trước**, rồi mới kiểm tra. Chỉ lần đoán đầu tiên được tính; đoán sai thì con thử trường hợp khác rồi quay lại.',
          'Bars A and B sit on the same number line. **Predict the shaded parts first**, then check. Only your first guess counts; if you miss, try another case and come back.'),
        widget: 'm6-fractions/fraction-bars',
        tasks: [
          { id: 'equal', auto: true, text: q('Thanh A là 2/5. Đổi thanh B (khác 2/5) để hai phần tô sẽ dài bằng nhau. Con đoán phần tô nào dài hơn rồi bấm “Kiểm tra dự đoán”.', 'Bar A is 2/5. Change bar B (not 2/5 itself) so both shaded parts will be the same length. Predict which is longer, then press “Check prediction”.') },
          { id: 'reduce', auto: true, text: q('Đặt một phân số chưa tối giản, ví dụ 6/10, rồi bấm “Rút gọn”. Con đoán phần tô khi chỉ chia tử và khi chia cả tử lẫn mẫu, rồi kiểm tra.', 'Make a fraction not in lowest terms, like 6/10, and press “Simplify”. Predict the shading when only the top is divided and when both are, then check.') },
          { id: 'same-num', auto: true, text: q('Đặt hai phân số dương cùng tử, khác mẫu, ví dụ A = 2/3 và B = 2/5. Con đoán phần tô nào dài hơn rồi kiểm tra.', 'Set two positive fractions with the same top and different bottoms, like A = 2/3 and B = 2/5. Predict which shaded part is longer, then check.') },
          { id: 'sign', auto: true, text: q('Bấm “× (−1)” ở một thanh. Con đoán phần tô khi chỉ nhân tử và khi nhân cả tử lẫn mẫu với −1, rồi kiểm tra.', 'Press “× (−1)” on one bar. Predict the shading when only the top is multiplied by −1 and when both are, then check.') }
        ]
      },

      why: {
        blocks: [
          { type: 'chain', title: q('Khi nào hai phân số bằng nhau?', 'When are two fractions equal?'), items: [
            { svg: picEqual, alt: q('Thanh 5 phần tô 2 và thanh 10 phần tô 4, cùng dài; phần tô dừng ở cùng một vạch.', 'A bar in 5 with 2 shaded and a bar in 10 with 4 shaded, same length; the shading stops at the same line.'),
              text: q('Hai thanh dài bằng nhau. Phần tô của 2/5 và của 4/10 dừng ở cùng một chỗ, nên **2/5 = 4/10**.', 'The bars are the same length. The shading of 2/5 and of 4/10 stops at the same place, so **2/5 = 4/10**.') },
            { svg: picDouble, alt: q('Cắt đôi mỗi phần của thanh 2/5: số phần gấp đôi, số phần tô gấp đôi. 2/5 nhân 2 cả tử và mẫu được 4/10.', 'Each piece of the 2/5 bar cut in two: twice the pieces, twice the shaded. 2/5 times 2 on top and bottom gives 4/10.'),
              text: q('Cắt đôi mỗi phần: số phần và số phần tô đều gấp đôi. Nhân cả tử và mẫu với 2, phân số không đổi.', 'Cut every piece in two: twice the pieces and twice the shaded ones. Times 2 on top and bottom: the fraction stays the same.') },
            { svg: picCross, alt: q('2/5 và 4/10 với hai đường chéo: 2 · 10 = 20 và 5 · 4 = 20.', '2/5 and 4/10 with two cross lines: 2 · 10 = 20 and 5 · 4 = 20.'),
              text: q('Hai tích 2 · 10 = 5 · 4 = 20 (nhân chéo). **a/b = c/d nếu a · d = b · c**.', 'The products 2 · 10 = 5 · 4 = 20 (cross multiply). **a/b = c/d if a · d = b · c**.') }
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
          { type: 'callout', kind: 'myth', text: q('**“Rút gọn xong thì phân số bé đi.”** Sai. 12/18 = 2/3: tử và mẫu bé đi, nhưng phần tô trên thanh vẫn dài như cũ. Rút gọn là **chia** cả tử và mẫu cho một ước chung.',
            '**“Simplifying makes the fraction smaller.”** Wrong. 12/18 = 2/3: the top and bottom get smaller, but the shading on the bar stays the same. Simplifying means **dividing** top and bottom by a common divisor.') },
          { type: 'chain', title: q('So sánh hai phân số', 'Comparing two fractions'), items: [
            { svg: picSameDen, alt: q('Trục số từ −1 đến 1 chia phần bảy, có ba điểm −4/7, −1/7 và 3/7 xếp từ trái sang phải.', 'A number line from −1 to 1 in sevenths with three points −4/7, −1/7 and 3/7 from left to right.'),
              text: q('Cùng mẫu dương: tử nào lớn hơn thì phân số lớn hơn. −4 < −1 < 3 nên −4/7 < −1/7 < 3/7.', 'Same positive denominator: the bigger top gives the bigger fraction. As −4 < −1 < 3, −4/7 < −1/7 < 3/7.') },
            { svg: picCommon, alt: q('1/4 = 5/20 và 2/5 = 8/20: hai thanh cùng dài chia 20 ô, tô 5 ô và 8 ô.', '1/4 = 5/20 and 2/5 = 8/20: two bars of the same length in 20 cells, 5 and 8 shaded.'),
              text: q('Khác mẫu thì **quy đồng mẫu**: mẫu chung 20 = BCNN(4, 5). 1/4 = 5/20, 2/5 = 8/20. So tử: 5 < 8.', 'Different bottoms: find a **common denominator**, 20 = LCM(4, 5). 1/4 = 5/20, 2/5 = 8/20. Compare tops: 5 < 8.') },
            { svg: picSameNum, alt: q('Thanh 2/3 và thanh 2/5 cùng dài; mỗi mảnh 1/5 nhỏ hơn mảnh 1/3, nên phần tô của 2/5 ngắn hơn.', 'Bars for 2/3 and 2/5 of the same length; each fifth is smaller than a third, so 2/5 has the shorter shading.'),
              text: q('Cùng tử 2: chia thành nhiều phần hơn thì mỗi mảnh nhỏ hơn. Quy đồng: 2/5 = 6/15 < 10/15 = 2/3.', 'Same top 2: more pieces means smaller pieces. Common denominator: 2/5 = 6/15 < 10/15 = 2/3.') }
          ] },
          { type: 'check', question: { id: 'c-compare', type: 'mcq',
            prompt: q('Quy đồng mẫu 12 rồi so sánh −3/4 và −2/3. Kết quả nào đúng?', 'Use the common denominator 12 to compare −3/4 and −2/3. Which is right?'),
            figure: { svg: picEmptyLine, alt: q('Trục số từ −1 đến 0 chia 12 vạch nhỏ, chưa đặt điểm nào.', 'A number line from −1 to 0 in 12 small steps, with no points marked.') },
            options: [
              { text: q('−3/4 < −2/3', '−3/4 < −2/3'), correct: true, feedback: q('Đúng. −3/4 = −9/12 và −2/3 = −8/12. Vì −9 < −8 nên −3/4 < −2/3; trên trục số nó nằm bên trái.', 'Yes. −3/4 = −9/12 and −2/3 = −8/12. As −9 < −8, −3/4 < −2/3; it lies further left.') },
              { text: q('−3/4 > −2/3', '−3/4 > −2/3'), feedback: q('Con đang so như số dương. Với số âm, con so −9 và −8 rồi xem số nào nằm bên trái trục số.', 'You are comparing like positive numbers. For negative numbers, compare −9 and −8 to see which is further left.') },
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
              { text: q('3 2/4', '3 2/4'), feedback: q('Con đổi chỗ thương và số dư của 11 : 4. Số nào cho biết có mấy đơn vị đầy đủ?', 'You swapped the quotient and remainder of 11 ÷ 4. Which one tells how many whole units there are?') },
              { text: q('1 7/4', '1 7/4'), feedback: q('1 · 4 + 7 = 11 thật, nhưng 7/4 lớn hơn 1. Phần phân số của hỗn số phải nhỏ hơn 1.', '1 · 4 + 7 = 11 is true, but 7/4 is more than 1. The fraction part of a mixed number must be less than 1.') }
            ],
            explain: q('Chia tử cho mẫu: thương là phần nguyên, số dư là tử của phần phân số, mẫu giữ nguyên.', 'Divide top by bottom: the quotient is the whole part, the remainder the new top, the bottom stays.') } },
          { type: 'callout', kind: 'model', text: q('Thanh và hình tròn chỉ so được khi chúng to bằng nhau, tức là cùng một đơn vị. Phân số âm không vẽ được bằng phần bánh, nên ta đặt nó trên trục số, bên trái số 0.',
            'Bars and circles can only be compared when they are the same size, that is, the same unit. A negative fraction is not a piece of cake, so we place it on the number line, left of 0.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ quanh phân số a/b, b ≠ 0, có sáu ô: phân số bằng nhau khi a · d = b · c; tính chất cơ bản, nhân hoặc chia cả tử và mẫu; rút gọn 12/18 = 2/3 bằng cách chia cho ƯCLN; đưa về mẫu dương 2/−5 = −2/5; so sánh bằng quy đồng 5/20 < 8/20; hỗn số dương 7/3 = 2 1/3.',
            'A map around the fraction a/b, b ≠ 0, with six boxes: equal fractions when a · d = b · c; the basic property, multiply or divide top and bottom; simplify 12/18 = 2/3 by dividing by the GCD; positive denominator 2/−5 = −2/5; compare with a common denominator 5/20 < 8/20; positive mixed number 7/3 = 2 1/3.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picCross, alt: q('2 · 10 = 5 · 4 = 20 nên 2/5 = 4/10.', '2 · 10 = 5 · 4 = 20, so 2/5 = 4/10.'), text: q('a/b = c/d khi a · d = b · c.', 'a/b = c/d when a · d = b · c.') },
          { svg: picDouble, alt: q('Nhân cả tử và mẫu của 2/5 với 2 được 4/10.', 'Times 2 on top and bottom of 2/5 gives 4/10.'), text: q('Nhân tử và mẫu với cùng một số khác 0: phân số không đổi.', 'Multiply top and bottom by the same non-zero number: the value stays.') },
          { svg: picReduce, alt: q('12/18 chia cả tử và mẫu cho 6 được 2/3.', '12/18 divided by 6 on top and bottom gives 2/3.'), text: q('Rút gọn: chia tử và mẫu cho ước chung, đến khi tối giản.', 'Simplify: divide top and bottom by a common divisor until in lowest terms.') },
          { svg: picSign, alt: q('2/−5 = −2/5.', '2/−5 = −2/5.'), text: q('Mọi phân số viết được với mẫu dương: 2/−5 = −2/5.', 'Every fraction can have a positive bottom: 2/−5 = −2/5.') },
          { svg: picCommon, alt: q('1/4 = 5/20 nhỏ hơn 2/5 = 8/20.', '1/4 = 5/20 is less than 2/5 = 8/20.'), text: q('So sánh: quy đồng mẫu dương, tử nào lớn hơn thì lớn hơn.', 'To compare: use a positive common denominator; the bigger top wins.') },
          { svg: picMixed, alt: q('7/3 = 2 1/3 với hai hình tròn đầy và 1/3 hình tròn.', '7/3 = 2 1/3 with two full circles and 1/3 of a circle.'), text: q('Phân số lớn hơn 1 viết được thành hỗn số: 7/3 = 2 1/3.', 'A fraction greater than 1 can be a mixed number: 7/3 = 2 1/3.') }
        ],
        links: [
          { lesson: 'm4-fractions', note: q('Ở lớp 4 con đã biết 2 : 5 = 2/5 với số tự nhiên. Lớp 6 cho tử và mẫu là số nguyên: (−2) : 5 = −2/5.', 'In grade 4 you learned 2 ÷ 5 = 2/5 with whole numbers. Grade 6 allows integers: (−2) ÷ 5 = −2/5.') },
          { lesson: 'm6-gcd-lcm', note: q('Rút gọn nhanh nhất là chia cho **ƯCLN** của tử và mẫu; mẫu chung khi quy đồng thường là **BCNN** của các mẫu.', 'The quickest way to simplify is to divide by the **GCD** of top and bottom; the common denominator is usually the **LCM** of the bottoms.') }
        ]
      },

      practice: {
        questions: [
          { id: 'p-equal', type: 'classify', kind: 'explain',
            prompt: q('Phân số nào bằng 2/3, phân số nào không?', 'Which fractions equal 2/3 and which do not?'),
            buckets: [ { id: 'eq', label: q('Bằng 2/3', 'Equal to 2/3') }, { id: 'ne', label: q('Không bằng 2/3', 'Not equal to 2/3') } ],
            items: [
              { text: q('6/9', '6/9'), bucket: 'eq', feedback: q('2 · 9 = 3 · 6 = 18, nên 6/9 = 2/3.', '2 · 9 = 3 · 6 = 18, so 6/9 = 2/3.') },
              { text: q('14/21', '14/21'), bucket: 'eq', feedback: q('Nhân cả tử và mẫu của 2/3 với 7 được 14/21.', 'Times 7 on top and bottom of 2/3 gives 14/21.') },
              { text: q('−2/−3', '−2/−3'), bucket: 'eq', feedback: q('Nhân cả tử và mẫu của 2/3 với −1 được −2/−3.', 'Times −1 on top and bottom of 2/3 gives −2/−3.') },
              { text: q('3/4', '3/4'), bucket: 'ne', feedback: q('Thêm 1 vào tử và mẫu không giữ phân số: 2 · 4 = 8 nhưng 3 · 3 = 9.', 'Adding 1 to both does not keep the fraction: 2 · 4 = 8 but 3 · 3 = 9.') },
              { text: q('4/9', '4/9'), bucket: 'ne', feedback: q('Tử nhân 2 mà mẫu nhân 3. Nhân chéo: 2 · 9 = 18 nhưng 3 · 4 = 12.', 'The top is times 2 but the bottom is times 3. Cross products: 2 · 9 = 18 but 3 · 4 = 12.') },
              { text: q('−2/3', '−2/3'), bucket: 'ne', feedback: q('−2/3 là số âm, nằm bên trái 0, còn 2/3 nằm bên phải 0.', '−2/3 is negative, left of 0, while 2/3 is right of 0.') }
            ],
            explain: q('Kiểm bằng nhân chéo: a/b = c/d khi a · d = b · c.', 'Check with cross products: a/b = c/d when a · d = b · c.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Bình rút gọn 12/24 bằng cách gạch chữ số 2 ở cả tử và mẫu, được 1/4. Điều nào cho thấy ngay kết quả ấy sai?', 'Binh simplifies 12/24 by crossing out the digit 2 on top and bottom and gets 1/4. What shows at once that this is wrong?'),
            options: [
              { text: q('12 bằng nửa 24, còn 1 không bằng nửa 4', '12 is half of 24, but 1 is not half of 4'), correct: true,
                feedback: q('Đúng. 12/24 là một nửa, 1/4 thì không. Chia cả tử và mẫu cho 12 mới được 1/2.', 'Right. 12/24 is a half and 1/4 is not. Dividing top and bottom by 12 gives 1/2.') },
              { text: q('Tử và mẫu của 1/4 đều bé hơn lúc đầu', 'The top and bottom of 1/4 are both smaller'),
                feedback: q('Rút gọn đúng thì tử và mẫu cũng bé đi. Con so độ lớn của hai phân số.', 'A correct answer also has a smaller top and bottom. Compare how big the two fractions are.') },
              { text: q('1/4 vẫn chưa phải là phân số tối giản', '1/4 is still not in lowest terms at all'),
                feedback: q('1 và 4 chỉ có ước chung là 1 và −1, nên 1/4 đã tối giản. Vấn đề là nó có bằng 12/24 không.', '1 and 4 share only 1 and −1, so 1/4 is in lowest terms. The point is whether it equals 12/24.') }
            ],
            explain: q('Rút gọn chỉ đổi cách viết, không đổi độ lớn. Ước lượng nhanh giúp con bắt được lỗi.', 'Simplifying changes the writing, not the size. A quick estimate catches the mistake.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Cộng thêm 1 vào cả tử và mẫu của 5/3 thì được 6/4. Con đoán xem 6/4 lớn hơn, bé hơn hay bằng 5/3?', 'Adding 1 to both top and bottom of 5/3 gives 6/4. Predict: is 6/4 greater than, less than or equal to 5/3?'),
            options: [
              { text: q('Bé hơn 5/3', 'Less than 5/3'), correct: true,
                feedback: q('Đúng. 6/4 = 18/12 và 5/3 = 20/12. Với phân số lớn hơn 1, cộng thêm 1 vào cả hai làm nó bé đi.', 'Right. 6/4 = 18/12 and 5/3 = 20/12. For a fraction above 1, adding 1 to both makes it smaller.') },
              { text: q('Bằng 5/3', 'Equal to 5/3'),
                feedback: q('Chỉ nhân hoặc chia mới giữ được phân số. Con quy đồng mẫu rồi so hai tử.', 'Only multiplying or dividing keeps a fraction. Use a common denominator and compare the tops.') },
              { text: q('Lớn hơn 5/3', 'Greater than 5/3'),
                feedback: q('Với 1/2 thì đúng là lớn lên. Nhưng 5/3 lớn hơn 1. Con đổi cả hai ra hỗn số rồi so.', 'That happens with 1/2. But 5/3 is more than 1. Change both to mixed numbers and compare.') }
            ],
            explain: q('5/3 = 1 2/3 và 6/4 = 1 2/4. Cộng cùng một số dương vào tử và mẫu dương kéo phân số về gần 1.', '5/3 = 1 2/3 and 6/4 = 1 2/4. Adding the same positive number to a positive top and bottom pulls the fraction towards 1.') },

          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: q('Xếp các số sau từ bé đến lớn.', 'Put these in order, smallest first.'),
            items: [
              { text: q('−5/6', '−5/6') },
              { text: q('−1/2', '−1/2') },
              { text: q('1/3', '1/3') },
              { text: q('3/4', '3/4') },
              { text: q('5/4', '5/4') }
            ],
            wrongFeedback: q('Số âm luôn nhỏ hơn số dương. Với các số cùng dấu, con quy đồng về mẫu dương 12 rồi so tử.', 'Negatives are always below positives. For numbers of the same sign, use the denominator 12 and compare the tops.'),
            explain: q('Quy đồng về mẫu dương 12 rồi xếp theo tử: −10 < −6 < 4 < 9 < 15.', 'Bring all to the positive denominator 12 and order the tops: −10 < −6 < 4 < 9 < 15.') },

          { id: 'p-simplify', type: 'numeric', kind: 'compute',
            prompt: q('Rút gọn 18/24 thành phân số tối giản. Tử số của phân số tối giản đó là bao nhiêu?', 'Simplify 18/24 to lowest terms. What is the numerator of the result?'),
            answer: 3, tolerance: 0,
            commonErrors: [
              { value: 9, feedback: q('9/12 mới chia cho 2 nên chưa tối giản: 9 và 12 còn ước chung 3.', '9/12 is only divided by 2, not lowest terms yet: 9 and 12 still share 3.') },
              { value: 6, feedback: q('6/8 mới chia cho 3 nên chưa tối giản: 6 và 8 còn ước chung 2.', '6/8 is only divided by 3, not lowest terms yet: 6 and 8 still share 2.') }
            ],
            wrongFeedback: q('Con tìm ƯCLN của 18 và 24, rồi chia cả tử và mẫu cho số đó.', 'Find the GCD of 18 and 24, then divide top and bottom by it.'),
            explain: q('18/24 = (18 : 6)/(24 : 6) = 3/4. Chia cho ƯCLN thì chỉ một lần là tối giản.', '18/24 = (18 ÷ 6)/(24 ÷ 6) = 3/4. Dividing by the GCD reaches lowest terms in one go.') },

          { id: 'p-sign', type: 'mcq', kind: 'explain',
            prompt: q('Phân số nào bằng −3/4?', 'Which fraction equals −3/4?'),
            options: [
              { text: q('6/−8', '6/−8'), correct: true, feedback: q('Đúng. Nhân cả tử và mẫu của −3/4 với −2 được 6/−8. Nhân chéo: 6 · 4 = 24 và (−8) · (−3) = 24.', 'Yes. Times −2 on top and bottom of −3/4 gives 6/−8. Cross products: 6 · 4 = 24 and (−8) · (−3) = 24.') },
              { text: q('−6/−8', '−6/−8'), feedback: q('Nhân cả tử và mẫu của −6/−8 với −1 được 6/8 = 3/4. Đó là số dương, không bằng −3/4.', 'Times −1 on top and bottom of −6/−8 gives 6/8 = 3/4, a positive number, not −3/4.') },
              { text: q('−8/6', '−8/6'), feedback: q('Tử và mẫu bị đảo chỗ. −8/6 nhỏ hơn −1, còn −3/4 nằm giữa −1 và 0.', 'Top and bottom are swapped. −8/6 is below −1, while −3/4 lies between −1 and 0.') }
            ],
            explain: q('Nhân cả tử và mẫu với cùng một số nguyên âm (như −2) vừa đổi dấu vừa giữ nguyên giá trị phân số.', 'Multiplying top and bottom by the same negative integer (like −2) flips the signs while keeping the fraction equal.') },

          { id: 'p-mixed', type: 'numeric', kind: 'compute',
            prompt: q('Viết hỗn số 3 2/5 (đọc là “ba hai phần năm”) thành phân số có mẫu 5. Tử số là bao nhiêu?', 'Write the mixed number 3 2/5 (three and two fifths) as a fraction with bottom 5. What is the top?'),
            answer: 17, tolerance: 0,
            commonErrors: [
              { value: 32, feedback: q('3 2/5 không phải 32/5. Phần nguyên 3 là 3 đơn vị, mỗi đơn vị là 5/5.', '3 2/5 is not 32/5. The whole part 3 means 3 units, and each unit is 5/5.') },
              { value: 11, feedback: q('Con nhân phần nguyên 3 với tử 2. Mỗi đơn vị có mấy phần năm?', 'You multiplied the whole part 3 by the top 2. How many fifths are in one unit?') }
            ],
            wrongFeedback: q('Mỗi đơn vị có mấy phần năm? Con đổi 3 đơn vị trước, rồi thêm 2 phần năm.', 'How many fifths are in one unit? Change the 3 units first, then add 2 fifths.'),
            explain: q('3 2/5 = (3 · 5 + 2)/5 = 17/5.', '3 2/5 = (3 · 5 + 2)/5 = 17/5.') }
        ]
      },

      apply: {
        intro: q('Phân số có ở bữa tiệc, ở giờ đọc sách và khi cắt dây buộc quà. Con thử nhé.', 'Fractions show up at parties, at reading time and when cutting gift ribbon. Try these.'),
        figure: { svg: picPizza,
          alt: q('Hai chiếc pizza to bằng nhau. Pizza của nhóm An chia 8 miếng, còn 3 miếng. Pizza của nhóm Bình chia 3 miếng, còn 1 miếng.', 'Two pizzas of the same size. An\'s group: cut in 8, 3 slices left. Binh\'s group: cut in 3, 1 slice left.'),
          caption: q('Phần tô màu là phần pizza còn lại.', 'The coloured part is the pizza that is left.') },
        questions: [
          { id: 'a-pizza', type: 'mcq', kind: 'connect',
            figure: { svg: picPizzaPlates, alt: q('Hai đĩa đặt hai miếng pizza cỡ khác nhau: một miếng 1/8 chiếc bánh và một miếng 1/3 chiếc bánh.', 'Two plates with one slice of different sizes: one 1/8 slice and one 1/3 slice.') },
            prompt: q('Hai chiếc pizza to bằng nhau. Nhóm An còn 3/8 chiếc, nhóm Bình còn 1/3 chiếc. Nhóm nào còn nhiều pizza hơn?', 'Two pizzas of the same size. An\'s group has 3/8 left, Binh\'s group has 1/3 left. Which group has more left?'),
            options: [
              { text: q('Nhóm An', 'An\'s group'), correct: true, feedback: q('Đúng. Mẫu chung 24: 3/8 = 9/24 và 1/3 = 8/24. Vì 9 > 8 nên nhóm An còn nhiều hơn một chút.', 'Yes. Common denominator 24: 3/8 = 9/24 and 1/3 = 8/24. As 9 > 8, An\'s group has a little more.') },
              { text: q('Nhóm Bình', 'Binh\'s group'), feedback: q('Một miếng 1/3 to hơn một miếng 1/8 thật, nhưng nhóm An còn 3 miếng. Con quy đồng rồi so.', 'One third is bigger than one eighth, but An\'s group has 3 slices. Use a common denominator and compare.') },
              { text: q('Bằng nhau', 'The same'), feedback: q('Nhân chéo: 3 · 3 = 9 còn 8 · 1 = 8. Hai tích khác nhau nên hai phần không bằng nhau.', 'Cross products: 3 · 3 = 9 but 8 · 1 = 8. They differ, so the amounts are not equal.') }
            ],
            explain: q('Hai phân số khác mẫu: quy đồng mẫu rồi so tử.', 'Two fractions with different bottoms: use a common denominator and compare the tops.') },

          { id: 'a-time', type: 'mcq', kind: 'real-world',
            prompt: q('Con đọc sách 20 phút. Thời gian đó bằng mấy phần của một giờ (viết phân số tối giản)?', 'You read for 20 minutes. What fraction of an hour is that, in lowest terms?'),
            options: [
              { text: q('1/3 giờ', '1/3 hour'), correct: true, feedback: q('Chuẩn. Một giờ có 60 phút: 20/60 chia cả tử và mẫu cho 20 được 1/3.', 'Right. An hour has 60 minutes: 20/60 divided by 20 on top and bottom is 1/3.') },
              { text: q('1/5 giờ', '1/5 hour'), feedback: q('1/5 giờ là 12 phút, vì con đang coi một giờ là 100 phút. Một giờ chỉ có 60 phút.', '1/5 hour is 12 minutes: that treats an hour as 100 minutes. An hour has 60 minutes.') },
              { text: q('2/6 giờ', '2/6 hour'), feedback: q('2/6 đúng giá trị nhưng chưa tối giản vì 2 và 6 còn ước chung là 2.', '2/6 has the right value, but it is not in simplest form because 2 and 6 share a common factor of 2.') }
            ],
            explain: q('Đổi phút ra giờ: số phút/60, rồi rút gọn đến tối giản.', 'Minutes to hours: minutes/60, then simplify to lowest terms.') },

          { id: 'a-share', type: 'mcq', kind: 'real-world',
            prompt: q('Bốn bạn chia đều 9 m dây ruy băng và 9 quả bóng bay. Dây thì cắt được, bóng thì không. Mỗi bạn được nhiều nhất bao nhiêu?', 'Four friends share 9 m of ribbon and 9 balloons equally. Ribbon can be cut, balloons cannot. What is the most each can get?'),
            options: [
              { text: q('2 1/4 m dây và 2 quả bóng', '2 1/4 m of ribbon, 2 balloons'), correct: true,
                feedback: q('Đúng. 1 m dây thừa cắt được thành 4 đoạn 1/4 m. Còn 1 quả bóng thừa thì để lại.', 'Right. The spare 1 m is cut into four 1/4 m pieces. The spare balloon is left over.') },
              { text: q('2 m dây và 2 quả bóng', '2 m of ribbon, 2 balloons'),
                feedback: q('Còn thừa 1 m dây và 1 quả bóng. Thứ nào chia tiếp được?', '1 m of ribbon and 1 balloon are left. Which one can still be shared?') },
              { text: q('2 1/4 m dây và 2 1/4 quả bóng', '2 1/4 m of ribbon, 2 1/4 balloons'),
                feedback: q('9 : 4 đúng là 2 1/4. Nhưng con có chia được một phần tư quả bóng không?', '9 ÷ 4 is 2 1/4. But can you share out a quarter of a balloon?') }
            ],
            explain: q('Cùng là 9 : 4, vật cắt được thì viết hỗn số, vật không cắt được thì nói thương và số dư.', 'Both are 9 ÷ 4. If it can be cut, use a mixed number; if not, give the quotient and what is left over.') }
        ],
        mission: q('Con cắt hai băng giấy dài bằng nhau. Gấp băng thứ nhất thành 3 phần bằng nhau, tô 2 phần. Gấp băng thứ hai thành 6 phần, tô 4 phần. Đặt hai băng sát nhau xem phần tô có dài bằng nhau không.',
          'Cut two paper strips of the same length. Fold the first into 3 equal parts and colour 2. Fold the second into 6 parts and colour 4. Lay them side by side: are the coloured parts the same length?')
      },

      review: {
        cards: [
          { id: 'equal-rule', front: q('Làm sao biết 6/9 và 2/3 có bằng nhau không?', 'How can you tell whether 6/9 and 2/3 are equal?'),
            back: q('Nhân chéo: 6 · 3 = 18 và 9 · 2 = 18. Hai tích bằng nhau nên 6/9 = 2/3.', 'Cross multiply: 6 · 3 = 18 and 9 · 2 = 18. Equal products, so 6/9 = 2/3.'),
            figure: { svg: picCross, alt: q('Nhân chéo 2/5 và 4/10: 2 · 10 = 5 · 4 = 20.', 'Cross products of 2/5 and 4/10: 2 · 10 = 5 · 4 = 20.') } },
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
