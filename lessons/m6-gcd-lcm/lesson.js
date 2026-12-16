/* [Opus] m6-gcd-lcm - Ước chung, ƯCLN; bội chung, BCNN (Toán 6 Bài 11–12, Kết nối tri thức). Original text and figures. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', RED_SOFT = '#fecaca', GREEN = '#16a34a', GREEN_SOFT = '#bbf7d0',
    GOLD = '#f59e0b', GOLD_DARK = '#b45309', PURPLE = '#7c3aed', BLUE = '#2563eb';

  function rect(x, y, w, h, fill, stroke, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"' + (extra || '') + '/>';
  }
  function tick(x, y, color) {
    return '<path d="M' + x + ',' + y + ' l9,11 l18,-22" fill="none" stroke="' + (color || GREEN) + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function num(x, y, s, size, fill) { return T(x, y, String(s), String(s), { size: size || 22, weight: 800, fill: fill || INK }); }

  /* A ribbon of length len (cm) drawn to scale (u px per cm) from x0, cut into pieces of length piece (0 = not cut).
   * Whole pieces alternate white / colour; what is left over is red, dashed and struck through. */
  function ribbon(x0, y, len, u, piece, color, soft, h) {
    h = h || 34;
    if (!piece) return rect(x0, y, len * u, h, soft, color, ' rx="5"');
    var n = Math.floor(len / piece), rest = len - n * piece, s = '', k;
    for (k = 0; k < n; k++) s += rect(x0 + k * piece * u, y, piece * u, h, k % 2 ? soft : '#fff', color, ' class="piece"');
    if (rest) {
      var rx = x0 + n * piece * u;
      s += rect(rx, y, rest * u, h, '#fee2e2', RED, ' stroke-dasharray="6 5" class="rest"') +
        '<path d="M' + (rx + 4) + ',' + (y + h - 4) + ' L' + (rx + rest * u - 4) + ',' + (y + 4) + '" stroke="' + RED + '" stroke-width="3"/>';
    }
    return s;
  }
  /* Two ribbons, 12 cm (red) and 18 cm (green), at 16 px per cm, with the lengths on the left. */
  function twoRibbons(piece, ok) {
    var u = 16, x0 = 66;
    var s = num(34, 54, 12, 24, RED) + ribbon(x0, 30, 12, u, piece, RED, RED_SOFT) +
      num(34, 114, 18, 24, GREEN) + ribbon(x0, 90, 18, u, piece, GREEN, GREEN_SOFT);
    if (piece) {
      s += (12 % piece === 0 ? tick(x0 + 12 * u + 12, 47) : num(x0 + 12 * u + 26, 54, '+' + (12 % piece), 20, RED));
      s += (18 % piece === 0 ? tick(x0 + 18 * u + 10, 107) : num(x0 + 18 * u + 18, 154, '+' + (18 % piece), 20, RED));
    }
    return s + (ok || '');
  }

  /* A lamp: circle with its number; a lit lamp has rays. */
  function lamp(cx, cy, n, color, soft, lit, r, ray) {
    r = r || 18; ray = ray || 13;
    var s = '', i;
    if (lit) for (i = 0; i < 8; i++) {
      var p0 = KL.svg.onCircle(cx, cy, r + 5, i * 45), p1 = KL.svg.onCircle(cx, cy, r + ray, i * 45);
      s += '<path d="M' + p0.x + ',' + p0.y + ' L' + p1.x + ',' + p1.y + '" stroke="' + color + '" stroke-width="3.5" stroke-linecap="round"/>';
    }
    return s + '<circle class="lamp" cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (lit ? color : soft) + '" stroke="' + color + '" stroke-width="3"/>' +
      num(cx, cy + Math.round(r * 0.4), n, Math.round(r * 1.1), lit ? '#fff' : INK);
  }

  /* Time line 0..N seconds from x 70 to 372. rows: [{ step, y, color, soft }]: one dot (class "beat") at every multiple of step.
   * labels: axis numbers; guides: seconds with a dashed line (gold = the first common one). */
  function timeline(N, rows, labels, guides, gold, axisY) {
    var X0 = 84, X1 = 372, u = (X1 - X0) / N, s = '';
    var x = function (v) { return +(X0 + v * u).toFixed(1); };
    (guides || []).forEach(function (m) {
      s += '<path d="M' + x(m) + ',' + (rows[0].y - 18) + ' L' + x(m) + ',' + axisY + '" stroke="' + (m === gold ? GOLD : '#94a3b8') + '" stroke-width="' + (m === gold ? 4 : 2.5) + '" stroke-dasharray="6 5"/>';
    });
    s += '<path d="M' + X0 + ',' + axisY + ' L' + (X1 + 14) + ',' + axisY + ' M' + (X1 + 6) + ',' + (axisY - 6) + ' L' + (X1 + 15) + ',' + axisY + ' L' + (X1 + 6) + ',' + (axisY + 6) + '" fill="none" stroke="' + INK + '" stroke-width="3"/>';
    labels.forEach(function (m) {
      s += '<path d="M' + x(m) + ',' + (axisY - 6) + ' L' + x(m) + ',' + (axisY + 6) + '" stroke="' + INK + '" stroke-width="3"/>' + num(x(m), axisY + 26, m, 18, m === gold ? GOLD_DARK : INK);
    });
    rows.forEach(function (r) {
      s += '<path d="M' + X0 + ',' + r.y + ' L' + X1 + ',' + r.y + '" stroke="' + r.soft + '" stroke-width="4"/>';
      for (var m = 0; m <= N; m += r.step) s += '<circle class="beat" cx="' + x(m) + '" cy="' + r.y + '" r="7" fill="' + r.color + '" stroke="' + r.color + '" stroke-width="2"/>';
      s += lamp(38, r.y, r.step, r.color, r.soft, true, 16, 10);
    });
    return s;
  }
  var RED_ROW = { step: 4, y: 40, color: RED, soft: RED_SOFT }, GREEN_ROW = { step: 6, y: 100, color: GREEN, soft: GREEN_SOFT };

  /* Prime-factor beads and the Venn picture of 12 = 2·2·3 and 18 = 2·3·3: left only {2}, both {2, 3}, right only {3}. */
  function bead(x, y, p, fill, stroke) {
    return '<circle class="bead" cx="' + x + '" cy="' + y + '" r="16" fill="' + (fill || '#ede9fe') + '" stroke="' + (stroke || PURPLE) + '" stroke-width="3"/>' + num(x, y + 7, p, 20, INK);
  }
  function venn(mode) {   /* mode: 'plain' | 'gcd' (middle gold) | 'lcm' (everything gold) */
    var hiMid = mode === 'gcd' || mode === 'lcm', hiAll = mode === 'lcm';
    var s = '<circle cx="160" cy="95" r="72" fill="' + (hiAll ? '#fef3c7' : '#fee2e2') + '" fill-opacity="0.7" stroke="' + RED + '" stroke-width="3"/>' +
      '<circle cx="240" cy="95" r="72" fill="' + (hiAll ? '#fef3c7' : '#dcfce7') + '" fill-opacity="0.7" stroke="' + GREEN + '" stroke-width="3"/>';
    if (hiMid) s += '<path d="M200,35.1 A72,72 0 0 1 200,154.9 A72,72 0 0 1 200,35.1 Z" fill="' + GOLD + '" fill-opacity="0.55" stroke="' + GOLD_DARK + '" stroke-width="3"/>';
    s += num(74, 38, 12, 24, RED) + num(326, 38, 18, 24, GREEN);
    s += bead(122, 95, 2, hiAll ? '#fde68a' : null, hiAll ? GOLD_DARK : null) + bead(200, 72, 2, hiMid ? '#fde68a' : null, hiMid ? GOLD_DARK : null) +
      bead(200, 118, 3, hiMid ? '#fde68a' : null, hiMid ? GOLD_DARK : null) + bead(278, 95, 3, hiAll ? '#fde68a' : null, hiAll ? GOLD_DARK : null);
    return s;
  }

  /* A fraction bar: parts equal cells, the first `shaded` coloured; a thick line every `group` cells. */
  function fracBar(x, y, w, h, parts, shaded, color, soft, group) {
    var c = w / parts, s = '', k;
    for (k = 0; k < parts; k++) s += '<rect class="cell" x="' + (x + k * c).toFixed(1) + '" y="' + y + '" width="' + c.toFixed(1) + '" height="' + h + '" fill="' + (k < shaded ? color : '#fff') + '" stroke="' + soft + '" stroke-width="1.5"/>';
    if (group) for (k = group; k < parts; k += group) s += '<path d="M' + (x + k * c).toFixed(1) + ',' + y + ' L' + (x + k * c).toFixed(1) + ',' + (y + h) + '" stroke="' + INK + '" stroke-width="3"/>';
    return s + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="none" stroke="' + INK + '" stroke-width="3"/>';
  }

  /* ---------- picture cards ---------- */
  var picCut3 = card(twoRibbons(3) + T(200, 182, 'Đoạn 3 cm: cả hai vừa khít', 'Pieces of 3 cm: both fit', { size: 20, weight: 800, fill: GREEN }), 220);
  var picCut4 = card(twoRibbons(4) + T(200, 182, 'Đoạn 4 cm: dải 18 thừa 2 cm', 'Pieces of 4 cm: 2 cm of the 18 is left', { size: 20, weight: 800, fill: RED }), 220);
  var picLists = card((function () {
    var top = [1, 2, 3, 6, 4, 12], bot = [1, 2, 3, 6, 9, 18], s = '';
    s += '<rect x="84" y="20" width="204" height="126" rx="16" fill="#fef3c7" stroke="' + GOLD_DARK + '" stroke-width="3" stroke-dasharray="8 6"/>';
    top.forEach(function (d, i) { s += '<circle class="div12" cx="' + (110 + i * 50) + '" cy="50" r="19" fill="' + (i < 4 ? '#fde68a' : '#fff') + '" stroke="' + RED + '" stroke-width="3"/>' + num(110 + i * 50, 57, d, 18); });
    bot.forEach(function (d, i) { s += '<circle class="div18" cx="' + (110 + i * 50) + '" cy="116" r="19" fill="' + (i < 4 ? '#fde68a' : '#fff') + '" stroke="' + GREEN + '" stroke-width="3"/>' + num(110 + i * 50, 123, d, 18); });
    return s + num(42, 58, 12, 24, RED) + num(42, 124, 18, 24, GREEN) +
      T(200, 184, 'ƯC(12, 18) = {1; 2; 3; 6}', 'Common divisors: 1, 2, 3, 6', { size: 20, weight: 800, fill: GOLD_DARK });
  })(), 220);
  var picGcd6 = card(twoRibbons(6) + T(200, 186, 'ƯCLN(12, 18) = 6', 'GCD(12, 18) = 6', { size: 24, weight: 800, fill: GOLD_DARK }), 220);

  var picRed = card(timeline(24, [RED_ROW], [0, 4, 8, 12, 16, 20, 24], [], null, 90) +
    T(200, 160, 'Bội của 4: 0; 4; 8; 12; 16; …', 'Multiples of 4: 0, 4, 8, 12, 16, ...', { size: 18, weight: 800, fill: RED }), 200);
  var picGreen = card(timeline(24, [{ step: 6, y: 46, color: GREEN, soft: GREEN_SOFT }], [0, 6, 12, 18, 24], [], null, 90) +
    T(200, 160, 'Bội của 6: 0; 6; 12; 18; 24; …', 'Multiples of 6: 0, 6, 12, 18, 24, ...', { size: 18, weight: 800, fill: GREEN }), 200);
  var picBoth = card(timeline(24, [RED_ROW, GREEN_ROW], [0, 12, 24], [12, 24], null, 146) +
    T(200, 206, 'BC(4, 6) = {0; 12; 24; …}', 'Common multiples: 0, 12, 24, ...', { size: 20, weight: 800, fill: INK }), 246);
  var picLcm = card(timeline(24, [RED_ROW, GREEN_ROW], [0, 12, 24], [12, 24], 12, 146) +
    T(200, 206, 'BCNN(4, 6) = 12, không phải 24', 'LCM(4, 6) = 12, not 24', { size: 20, weight: 800, fill: GOLD_DARK }), 246);

  var picBeads = card((function () {
    var s = num(70, 64, '12 =', 24, RED) + bead(130, 56, 2) + bead(172, 56, 2) + bead(214, 56, 3) +
      num(70, 134, '18 =', 24, GREEN) + bead(130, 126, 2) + bead(172, 126, 3) + bead(214, 126, 3);
    s += T(320, 64, '2² · 3', '2² · 3', { size: 24, weight: 800, fill: RED }) + T(320, 134, '2 · 3²', '2 · 3²', { size: 24, weight: 800, fill: GREEN });
    return s + T(200, 190, 'Phân tích ra thừa số nguyên tố', 'Write each as a product of primes', { size: 18, weight: 800, fill: PURPLE });
  })(), 220);
  var picVennGcd = card(venn('gcd') + T(200, 204, 'ƯCLN = 2 · 3 = 6', 'GCD = 2 · 3 = 6', { size: 22, weight: 800, fill: GOLD_DARK }), 240);
  var picVennLcm = card(venn('lcm') + T(200, 204, 'BCNN = 2² · 3² = 36', 'LCM = 2² · 3² = 36', { size: 22, weight: 800, fill: GOLD_DARK }), 240);
  var picProduct = card(T(200, 60, '6 · 36 = 216', '6 · 36 = 216', { size: 30, weight: 800, fill: GOLD_DARK }) +
    T(200, 120, '12 · 18 = 216', '12 · 18 = 216', { size: 30, weight: 800, fill: PURPLE }) +
    T(200, 180, 'ƯCLN · BCNN = a · b', 'GCD · LCM = a · b', { size: 22, weight: 800, fill: INK }), 220);

  var picSimplify = card(num(48, 58, '12/18', 22, INK) + fracBar(96, 32, 270, 40, 18, 12, '#c4b5fd', '#a78bfa', 6) +
    num(48, 140, '2/3', 22, PURPLE) + fracBar(96, 114, 270, 40, 3, 2, '#c4b5fd', '#a78bfa') +
    T(120, 188, '12 : 6 = 2', '12 ÷ 6 = 2', { size: 20, weight: 800, fill: GOLD_DARK }) + T(290, 188, '18 : 6 = 3', '18 ÷ 6 = 3', { size: 20, weight: 800, fill: GOLD_DARK }), 220);
  var picCoprime = card((function () {
    var s = num(50, 62, 2, 26, PURPLE) + num(50, 132, 3, 26, PURPLE);
    [[1, 2], [1, 3]].forEach(function (row, r) {
      row.forEach(function (d, i) { s += '<circle cx="' + (120 + i * 60) + '" cy="' + (54 + r * 70) + '" r="20" fill="' + (d === 1 ? '#fde68a' : '#fff') + '" stroke="' + PURPLE + '" stroke-width="3"/>' + num(120 + i * 60, 61 + r * 70, d, 20); });
    });
    s += T(300, 82, 'ƯCLN(2, 3)', 'GCD(2, 3)', { size: 20, weight: 800, fill: INK }) + T(300, 138, '= 1', '= 1', { size: 26, weight: 800, fill: GOLD_DARK });
    return s + T(200, 192, '2/3 là phân số tối giản', '2/3 is in simplest form', { size: 20, weight: 800, fill: PURPLE });
  })(), 220);
  var picCommonDen = card(num(46, 46, '1/4', 20, RED) + fracBar(86, 24, 240, 32, 12, 3, RED_SOFT, '#fca5a5', 3) + num(360, 46, '3/12', 20, RED) +
    num(46, 100, '1/6', 20, GREEN) + fracBar(86, 78, 240, 32, 12, 2, GREEN_SOFT, '#86efac', 2) + num(360, 100, '2/12', 20, GREEN) +
    num(46, 156, '=', 24, INK) + fracBar(86, 132, 240, 32, 12, 5, '#c4b5fd', '#a78bfa', 0) + num(360, 154, '5/12', 20, PURPLE) +
    T(200, 204, 'Mẫu chung: BCNN(4, 6) = 12', 'Common denominator: LCM(4, 6) = 12', { size: 18, weight: 800, fill: GOLD_DARK }), 240);

  /* which one does a word problem need? */
  var picWhich = card((function () {
    var s = '<rect x="12" y="14" width="182" height="150" rx="16" fill="#fff" stroke="' + GOLD_DARK + '" stroke-width="3"/>' +
      '<rect x="206" y="14" width="182" height="150" rx="16" fill="#fff" stroke="' + BLUE + '" stroke-width="3"/>';
    s += ribbon(34, 36, 12, 11.5, 4, RED, RED_SOFT, 26) + ribbon(34, 74, 8, 11.5, 4, GREEN, GREEN_SOFT, 26);
    s += T(103, 136, 'chia đều, lớn nhất', 'split equally, biggest', { size: 18, weight: 800, fill: INK });
    s += lamp(238, 70, 4, RED, RED_SOFT, true, 18, 8) + lamp(298, 70, 6, GREEN, GREEN_SOFT, true, 18, 8) +
      '<path d="M350,52 A18,18 0 1 1 337.3,82.7" fill="none" stroke="' + BLUE + '" stroke-width="4" stroke-linecap="round"/>' + arrow(344, 88.5, 337.3, 82.7, BLUE, 4);
    s += T(297, 136, 'lặp lại, sớm nhất', 'meet again, soonest', { size: 18, weight: 800, fill: INK });
    return s + T(103, 196, 'ƯCLN', 'GCD', { size: 26, weight: 800, fill: GOLD_DARK }) + T(297, 196, 'BCNN', 'LCM', { size: 26, weight: 800, fill: BLUE });
  })(), 230);

  var picHook = card(lamp(110, 86, 4, RED, RED_SOFT, true, 34) + lamp(290, 86, 6, GREEN, GREEN_SOFT, true, 34) +
    T(110, 166, 'mỗi 4 giây', 'every 4 s', { size: 22, weight: 800, fill: RED }) + T(290, 166, 'mỗi 6 giây', 'every 6 s', { size: 22, weight: 800, fill: GREEN }) +
    T(200, 94, '?', '?', { size: 40, weight: 800, fill: INK }), 220);

  /* Summary map: the Venn of 12 and 18 in the middle, GCD on the left, LCM on the right, their uses below. */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 576" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="576" rx="16" fill="#f8fafc"/>';
    s += venn('gcd') + T(200, 196, '6 · 36 = 12 · 18', '6 · 36 = 12 · 18', { size: 20, weight: 800, fill: PURPLE });
    s += '<rect x="8" y="212" width="384" height="170" rx="16" fill="#fef3c7" stroke="' + GOLD_DARK + '" stroke-width="3"/>' +
      T(200, 242, 'ƯCLN(12, 18) = 6', 'GCD(12, 18) = 6', { size: 24, weight: 800, fill: GOLD_DARK }) +
      T(200, 294, 'thừa số chung, mũ nhỏ nhất', 'common factors, smallest powers', { size: 18, weight: 700, fill: INK }) +
      T(200, 344, 'rút gọn: 12/18 = 2/3', 'simplify: 12/18 = 2/3', { size: 18, weight: 800, fill: GOLD_DARK });
    s += '<rect x="8" y="394" width="384" height="170" rx="16" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' +
      T(200, 424, 'BCNN(12, 18) = 36', 'LCM(12, 18) = 36', { size: 24, weight: 800, fill: BLUE }) +
      T(200, 476, 'chung và riêng, mũ lớn nhất', 'all prime factors, largest powers', { size: 18, weight: 700, fill: INK }) +
      T(200, 526, 'quy đồng: 1/12 + 1/18 = 5/36', 'common denominator: 1/12 + 1/18 = 5/36', { size: 18, weight: 800, fill: BLUE });
    return s + '</svg>';
  })();

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  KL.registerLesson({
    id: 'm6-gcd-lcm',
    version: 3,
    minutes: 30,
    summary: q('Hai dây đèn nháy mỗi 4 giây và mỗi 6 giây. Vì sao chúng lại nháy cùng lúc sau 12 giây chứ không phải 24?', 'Two strings of lights blink every 4 and every 6 seconds. Why do they blink together again after 12 seconds, not 24?'),

    terms: [
      { vi: 'ước chung', en: 'common divisor', note: q('số là ước của tất cả các số đã cho', 'a number that divides all the given numbers') },
      { vi: 'ước chung lớn nhất (ƯCLN)', en: 'greatest common divisor (GCD)', note: q('số lớn nhất trong các ước chung', 'the largest common divisor; also called HCF or GCF') },
      { vi: 'bội chung', en: 'common multiple', note: q('số là bội của tất cả các số đã cho', 'a number that is a multiple of all the given numbers') },
      { vi: 'bội chung nhỏ nhất (BCNN)', en: 'least common multiple (LCM)', note: q('số nhỏ nhất khác 0 trong các bội chung', 'the smallest common multiple other than 0') },
      { vi: 'thừa số nguyên tố chung', en: 'common prime factor', note: q('có mặt trong phân tích của cả hai số', 'appears in the factorisation of both numbers') },
      { vi: 'thừa số nguyên tố riêng', en: 'prime factor of only one number' },
      { vi: 'hai số nguyên tố cùng nhau', en: 'coprime numbers', note: q('hai số có ƯCLN bằng 1', 'two numbers whose GCD is 1') },
      { vi: 'phân số tối giản', en: 'fraction in simplest form', note: q('tử và mẫu có ƯCLN bằng 1', 'the GCD of top and bottom is 1') },
      { vi: 'quy đồng mẫu', en: 'writing fractions with a common denominator' }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-16',
        title: { vi: 'Giải bài toán thực tế chia đều bằng ƯC và ƯCLN', en: 'Solving real-world equal-sharing problems with GCD' },
        url: 'https://www.youtube.com/watch?v=LGCa8EWBwmE' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-16',
        title: { vi: 'Giải bài toán thực tế lặp lại cùng lúc bằng BCNN', en: 'Solving repeating-cycle word problems with LCM' },
        url: 'https://www.youtube.com/watch?v=e_GxjE0-EOM' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Tìm ƯCLN và ứng dụng rút gọn về phân số tối giản', en: 'Finding GCD and simplifying fractions to lowest terms' },
        url: 'https://www.youtube.com/watch?v=K67bkhE93I4' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('ƯCLN và BCNN bằng thừa số nguyên tố (tiếng Anh)', 'GCD and LCM with prime factorization (English)'),
        url: search('greatest common factor least common multiple prime factorization') }
    ],

    steps: {
      hook: {
        scenario: q('Trên cây thông có hai dây đèn. Dây đỏ cứ 4 giây nháy một lần, dây xanh cứ 6 giây. Vừa rồi hai dây nháy cùng lúc.', 'A tree has two strings of lights. The red one blinks every 4 seconds, the green one every 6 seconds. They just blinked at the same moment.'),
        figure: { svg: picHook, alt: q('Đèn đỏ nháy mỗi 4 giây, đèn xanh nháy mỗi 6 giây.', 'A red lamp blinks every 4 seconds, a green lamp every 6 seconds.') },
        prompt: q('Sau ít nhất bao nhiêu giây hai dây lại nháy cùng lúc?', 'After how many seconds, at the least, do they blink together again?'),
        options: [
          { text: q('24 giây, vì 4 · 6 = 24', '24 seconds, because 4 · 6 = 24') },
          { text: q('12 giây', '12 seconds') },
          { text: q('10 giây, vì 4 + 6 = 10', '10 seconds, because 4 + 6 = 10') },
          { text: q('2 giây', '2 seconds') }
        ],
        answer: 1,
        reveal: q('12 giây. Đèn đỏ nháy ở giây 4, 8, 12. Đèn xanh nháy ở giây 6, 12. Giây 12 là lần đầu trùng nhau.\n24 cũng trùng, nhưng là lần thứ hai. Số 12 gọi là bội chung nhỏ nhất của 4 và 6.', '12 seconds. The red lamp blinks at 4, 8, 12. The green lamp blinks at 6, 12. Second 12 is the first time they meet.\n24 also works, but it is the second time. The number 12 is the least common multiple of 4 and 6.')
      },

      explore: {
        intro: q('Có hai chế độ. **Hai đèn nháy**: bấm từng nhịp và xem khi nào hai đèn cùng sáng. **Cắt hai dải ruy băng**: tìm đoạn dài nhất cắt vừa khít cả hai dải.', 'There are two views. **Two blinking lamps**: step through the blinks and see when both light up. **Cut two ribbons**: find the longest piece that cuts both ribbons exactly.'),
        widget: 'm6-gcd-lcm/two-beats',
        tasks: [
          { id: 'lcm', auto: true, text: q('Với đèn 4 giây và 6 giây, con bấm “Nhịp tiếp theo” tới khi hai đèn cùng nháy lần đầu. Đó là giây thứ mấy?', 'With lamps of 4 s and 6 s, press “Next blink” until both blink together for the first time. Which second is it?') },
          { id: 'coprime', auto: true, text: q('Đổi sang 4 và 5. Lần đầu cùng nháy có bằng 4 · 5 không? Còn 4 và 6 thì sao?', 'Change to 4 and 5. Is the first time together equal to 4 · 5? What about 4 and 6?') },
          { id: 'gcd', auto: true, text: q('Ở chế độ ruy băng, dải 12 cm và 18 cm: tìm đoạn dài nhất cắt vừa khít cả hai.', 'In the ribbon view, 12 cm and 18 cm: find the longest piece that cuts both exactly.') },
          { id: 'factors', auto: true, text: q('Bấm “Cách tính bằng thừa số nguyên tố” và so kết quả với điều con vừa thấy.', 'Press “Use prime factors” and compare the result with what you just saw.') }
        ]
      },

      why: {
        blocks: [
          { type: 'chain', title: q('Đoạn dài nhất cắt vừa khít cả hai dải', 'The longest piece that cuts both ribbons'), items: [
            { svg: picCut3, alt: q('Dải 12 cm cắt thành 4 đoạn 3 cm, dải 18 cm cắt thành 6 đoạn 3 cm. Cả hai vừa khít.', 'A 12 cm ribbon cut into 4 pieces of 3 cm and an 18 cm ribbon into 6 pieces of 3 cm. Both fit.'),
              text: q('Đoạn 3 cm cắt vừa khít cả hai dải, vì 3 là ước của 12 và cũng là ước của 18.', 'Pieces of 3 cm fit both ribbons, because 3 divides 12 and also divides 18.') },
            { svg: picCut4, alt: q('Đoạn 4 cm: dải 12 cm được 3 đoạn, dải 18 cm được 4 đoạn và thừa 2 cm.', 'Pieces of 4 cm: the 12 cm ribbon gives 3 pieces, the 18 cm ribbon gives 4 pieces and 2 cm left.'),
              text: q('Đoạn 4 cm thì dải 18 cm thừa 2 cm. 4 là ước của 12 nhưng không là ước của 18.', 'With 4 cm pieces, the 18 cm ribbon has 2 cm left. 4 divides 12 but not 18.') },
            { svg: picLists, alt: q('Ước của 12: 1, 2, 3, 4, 6, 12. Ước của 18: 1, 2, 3, 6, 9, 18. Chung: 1, 2, 3, 6.', 'Divisors of 12: 1, 2, 3, 4, 6, 12. Divisors of 18: 1, 2, 3, 6, 9, 18. Common: 1, 2, 3, 6.'),
              text: q('Các số vừa là ước của 12, vừa là ước của 18 gọi là **ước chung**.', 'Numbers that divide both 12 and 18 are their **common divisors**.') },
            { svg: picGcd6, alt: q('Đoạn 6 cm: dải 12 cm được 2 đoạn, dải 18 cm được 3 đoạn. ƯCLN(12, 18) = 6.', 'Pieces of 6 cm: 2 pieces from 12 cm, 3 pieces from 18 cm. GCD(12, 18) = 6.'),
              text: q('Ước chung lớn nhất là 6, nên đoạn dài nhất là 6 cm. Ta viết **ƯCLN(12, 18) = 6**.', 'The greatest common divisor is 6, so the longest piece is 6 cm. We write **GCD(12, 18) = 6**.') }
          ] },
          { type: 'text', text: q('**ƯC(a, b)** là tập hợp các ước chung của a và b. **ƯCLN(a, b)** chỉ là một số: số lớn nhất trong tập hợp đó.', '**The common divisors of a and b** form a set. **GCD(a, b)** is just one number: the largest in that set.') },
          { type: 'check', question: { id: 'c-rope', type: 'mcq',
            prompt: q('Hai sợi dây dài 8 m và 12 m. Cắt cả hai thành các đoạn bằng nhau, không thừa. Mỗi đoạn dài nhất là bao nhiêu?', 'Two ropes are 8 m and 12 m long. Cut both into equal pieces with nothing left. What is the longest piece?'),
            options: [
              { text: q('4 m', '4 m'), correct: true, feedback: q('8 : 4 = 2 và 12 : 4 = 3, vừa khít. Không số nào lớn hơn 4 chia hết cả 8 và 12.', '8 ÷ 4 = 2 and 12 ÷ 4 = 3, both exact. No number bigger than 4 divides both 8 and 12.') },
              { text: q('2 m', '2 m'), feedback: q('2 m vừa khít, nhưng chưa dài nhất. 4 m cũng vừa khít cả hai.', '2 m fits, but it is not the longest. 4 m also fits both.') },
              { text: q('24 m', '24 m'), feedback: q('24 là bội chung, dài hơn cả hai sợi dây. Cắt ra thì đoạn phải là ước của 8 và 12.', '24 is a common multiple, longer than both ropes. A cut piece must divide 8 and 12.') }
            ],
            explain: q('Đoạn dài nhất cắt vừa khít cả hai là ƯCLN của hai độ dài: ƯCLN(8, 12) = 4.', 'The longest piece that fits both is the GCD of the two lengths: GCD(8, 12) = 4.') } },
          { type: 'chain', title: q('Khi nào hai đèn lại cùng nháy?', 'When do the two lamps blink together again?'), items: [
            { svg: picRed, alt: q('Trục thời gian 0 đến 24 giây. Đèn đỏ nháy ở 0, 4, 8, 12, 16, 20, 24.', 'Time line from 0 to 24 seconds. The red lamp blinks at 0, 4, 8, 12, 16, 20, 24.'),
              text: q('Đèn đỏ nháy ở giây 4, 8, 12… Đó là các **bội** của 4.', 'The red lamp blinks at 4, 8, 12... These are the **multiples** of 4.') },
            { svg: picGreen, alt: q('Đèn xanh nháy ở 0, 6, 12, 18, 24.', 'The green lamp blinks at 0, 6, 12, 18, 24.'),
              text: q('Đèn xanh nháy ở các bội của 6: giây 6, 12, 18, 24…', 'The green lamp blinks at the multiples of 6: 6, 12, 18, 24...') },
            { svg: picBoth, alt: q('Hai hàng chấm trùng nhau ở giây 0, 12 và 24.', 'The two rows of dots meet at seconds 0, 12 and 24.'),
              text: q('Hai đèn cùng nháy ở các số vừa là bội của 4, vừa là bội của 6: **bội chung**.', 'Both blink at numbers that are multiples of 4 and of 6: the **common multiples**.') },
            { svg: picLcm, alt: q('Lần đầu trùng nhau (khác 0) là giây 12. BCNN(4, 6) = 12.', 'The first meeting after 0 is at second 12. LCM(4, 6) = 12.'),
              text: q('Số nhỏ nhất khác 0 trong các bội chung là 12. Ta viết **BCNN(4, 6) = 12**.', 'The smallest common multiple other than 0 is 12. We write **LCM(4, 6) = 12**.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“BCNN(a, b) luôn bằng a · b.”** Không đúng: BCNN(4, 6) = 12, nhỏ hơn 4 · 6 = 24. Chỉ khi ƯCLN(a, b) = 1, ví dụ 4 và 5, thì BCNN mới bằng a · b.', '**“LCM(a, b) is always a · b.”** Not true: LCM(4, 6) = 12, less than 4 · 6 = 24. Only when GCD(a, b) = 1, like 4 and 5, is the LCM equal to a · b.') },
          { type: 'check', question: { id: 'c-lamp', type: 'mcq',
            prompt: q('Đèn A nháy mỗi 6 giây, đèn B mỗi 8 giây. Chúng vừa nháy cùng lúc. Sau ít nhất bao nhiêu giây lại cùng nháy?', 'Lamp A blinks every 6 s, lamp B every 8 s. They just blinked together. After how many seconds, at the least, do they blink together again?'),
            options: [
              { text: q('24 giây', '24 seconds'), correct: true, feedback: q('Bội của 6: 6, 12, 18, 24. Bội của 8: 8, 16, 24. Lần đầu trùng là 24.', 'Multiples of 6: 6, 12, 18, 24. Multiples of 8: 8, 16, 24. They first meet at 24.') },
              { text: q('48 giây', '48 seconds'), feedback: q('48 = 6 · 8 cũng là bội chung, nhưng không nhỏ nhất. Hai đèn đã gặp nhau ở giây 24.', '48 = 6 · 8 is a common multiple, but not the smallest. The lamps already met at second 24.') },
              { text: q('2 giây', '2 seconds'), feedback: q('2 là ƯCLN(6, 8). Ở giây 2 chưa đèn nào nháy cả. Hỏi “lại cùng lúc” là hỏi bội chung.', '2 is GCD(6, 8). At second 2 neither lamp blinks. “Together again” asks for a common multiple.') }
            ],
            explain: q('Chờ hai việc lặp lại trùng nhau sớm nhất thì tìm BCNN: BCNN(6, 8) = 24.', 'To find when two repeating things first meet again, find the LCM: LCM(6, 8) = 24.') } },
          { type: 'chain', title: q('Tìm nhanh bằng thừa số nguyên tố', 'A quick way with prime factors'), items: [
            { svg: picBeads, alt: q('12 là ba hạt 2, 2, 3. 18 là ba hạt 2, 3, 3.', '12 is three beads 2, 2, 3. 18 is three beads 2, 3, 3.'),
              text: q('Phân tích mỗi số ra thừa số nguyên tố, như ở bài trước: 12 = 2² · 3 và 18 = 2 · 3².', 'Write each number as a product of primes, as in the last lesson: 12 = 2² · 3 and 18 = 2 · 3².') },
            { svg: picVennGcd, alt: q('Hai vòng tròn 12 và 18. Phần chung có hạt 2 và hạt 3, tô vàng. ƯCLN = 6.', 'Two circles, 12 and 18. The shared part holds beads 2 and 3, in gold. GCD = 6.'),
              text: q('ƯCLN lấy các thừa số **chung**, mỗi thừa số với **số mũ nhỏ nhất**: 2 · 3 = 6.', 'The GCD takes the **common** factors, each with its **smallest power**: 2 · 3 = 6.') },
            { svg: picVennLcm, alt: q('Cả hai vòng tô vàng: các hạt 2, 2, 3, 3. BCNN = 36.', 'Both circles in gold: beads 2, 2, 3, 3. LCM = 36.'),
              text: q('BCNN lấy các thừa số **chung và riêng**, mỗi thừa số với **số mũ lớn nhất**: 2² · 3² = 36.', 'The LCM takes the factors **in either number**, each with its **largest power**: 2² · 3² = 36.') },
            { svg: picProduct, alt: q('6 · 36 = 216 và 12 · 18 = 216.', '6 · 36 = 216 and 12 · 18 = 216.'),
              text: q('Kiểm tra: ƯCLN · BCNN = 6 · 36 = 216, đúng bằng 12 · 18.', 'Check: GCD · LCM = 6 · 36 = 216, exactly 12 · 18.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“ƯCLN cũng lấy số mũ lớn nhất.”** Sai: ƯCLN là ước nên không thể lớn hơn các số đã cho. 2² · 3² = 36 lớn hơn 12, không thể là ước của 12.', '**“The GCD also takes the largest powers.”** Wrong: the GCD is a divisor, so it cannot be bigger than the numbers. 2² · 3² = 36 is bigger than 12, so it cannot divide 12.') },
          { type: 'check', question: { id: 'c-factors', type: 'mcq',
            prompt: q('Biết 20 = 2² · 5 và 30 = 2 · 3 · 5. ƯCLN(20, 30) bằng bao nhiêu?', 'Given 20 = 2² · 5 and 30 = 2 · 3 · 5. What is GCD(20, 30)?'),
            options: [
              { text: q('2 · 5 = 10', '2 · 5 = 10'), correct: true, feedback: q('Thừa số chung là 2 và 5, lấy số mũ nhỏ nhất: 2 · 5 = 10.', 'The common factors are 2 and 5, with their smallest powers: 2 · 5 = 10.') },
              { text: q('2² · 5 = 20', '2² · 5 = 20'), feedback: q('Con đã lấy số mũ lớn nhất của 2. Nhưng 30 không chia hết cho 20, nên 20 không là ước chung.', 'You took the largest power of 2. But 30 is not divisible by 20, so 20 is not a common divisor.') },
              { text: q('2² · 3 · 5 = 60', '2² · 3 · 5 = 60'), feedback: q('60 là BCNN: lấy cả thừa số riêng 3 và số mũ lớn nhất. ƯCLN chỉ lấy thừa số chung.', '60 is the LCM: it takes the extra factor 3 and the largest powers. The GCD takes only common factors.') }
            ],
            explain: q('ƯCLN: thừa số chung, số mũ nhỏ nhất. BCNN: thừa số chung và riêng, số mũ lớn nhất.', 'GCD: common factors, smallest powers. LCM: all the factors, largest powers.') } },
          { type: 'chain', title: q('ƯCLN và BCNN giúp làm phân số', 'GCD and LCM help with fractions'), items: [
            { svg: picSimplify, alt: q('Thanh 12/18 và thanh 2/3 dài bằng nhau, phần tô bằng nhau.', 'A 12/18 bar and a 2/3 bar of the same length, with the same part shaded.'),
              text: q('Chia cả tử và mẫu của 12/18 cho ƯCLN(12, 18) = 6, ta được ngay 2/3.', 'Divide the top and bottom of 12/18 by GCD(12, 18) = 6 and you get 2/3 at once.') },
            { svg: picCoprime, alt: q('Ước của 2 là 1, 2. Ước của 3 là 1, 3. Chỉ chung số 1.', 'The divisors of 2 are 1, 2. The divisors of 3 are 1, 3. Only 1 is shared.'),
              text: q('ƯCLN(2, 3) = 1: 2 và 3 là hai số nguyên tố cùng nhau, nên 2/3 là phân số tối giản.', 'GCD(2, 3) = 1: 2 and 3 are coprime, so 2/3 is in simplest form.') },
            { svg: picCommonDen, alt: q('1/4 bằng 3/12, 1/6 bằng 2/12, cộng lại được 5/12.', '1/4 equals 3/12, 1/6 equals 2/12, together 5/12.'),
              text: q('Muốn cộng 1/4 + 1/6, lấy mẫu chung là BCNN(4, 6) = 12: 3/12 + 2/12 = 5/12.', 'To add 1/4 + 1/6, use the common denominator LCM(4, 6) = 12: 3/12 + 2/12 = 5/12.') }
          ] },
          { type: 'callout', kind: 'tip', text: q('Trường hợp đặc biệt: nếu a chia hết cho b thì ƯCLN(a, b) = b và BCNN(a, b) = a. Ví dụ ƯCLN(6, 18) = 6, BCNN(6, 18) = 18.', 'A special case: if b divides a, then GCD(a, b) = b and LCM(a, b) = a. For example GCD(6, 18) = 6 and LCM(6, 18) = 18.') },
          { type: 'callout', kind: 'real', text: q('Bài toán lời: **chia ra thành phần bằng nhau, lớn nhất** (cắt dây, chia túi quà) thì tìm ƯCLN. **Chờ lặp lại cùng lúc, sớm nhất** (đèn, xe buýt, lịch trực) thì tìm BCNN.', 'Word problems: **split into equal parts, as big as possible** (cutting ropes, gift bags) means GCD. **Waiting for things to happen together again, as soon as possible** (lights, buses, duty rotas) means LCM.') },
          { type: 'check', question: { id: 'c-which', type: 'mcq',
            prompt: q('An trực nhật cứ 3 ngày một lần, Bình cứ 4 ngày một lần. Hôm nay hai bạn cùng trực. Sau ít nhất mấy ngày lại cùng trực?', 'An is on class duty every 3 days, Binh every 4 days. Today they are both on duty. After how many days, at the least, are they on duty together again?'),
            options: [
              { text: q('12 ngày, vì BCNN(3, 4) = 12', '12 days, because LCM(3, 4) = 12'), correct: true, feedback: q('Chờ hai việc lặp lại trùng nhau thì tìm BCNN. 3 và 4 có ƯCLN là 1 nên BCNN = 3 · 4.', 'Waiting for two repeating things to meet means LCM. GCD(3, 4) = 1, so the LCM is 3 · 4.') },
              { text: q('1 ngày, vì ƯCLN(3, 4) = 1', '1 day, because GCD(3, 4) = 1'), feedback: q('Ngày mai không bạn nào trực. ƯCLN dùng khi chia nhỏ ra, còn ở đây là chờ lặp lại.', 'Tomorrow neither is on duty. The GCD is for splitting up; here we wait for a repeat.') },
              { text: q('7 ngày, vì 3 + 4 = 7', '7 days, because 3 + 4 = 7'), feedback: q('Ngày 7 không là bội của 3, cũng không là bội của 4. Cộng hai số không cho ngày trùng.', 'Day 7 is not a multiple of 3 or of 4. Adding the numbers does not give a shared day.') }
            ],
            explain: q('Ngày cùng trực phải là bội của cả 3 và 4. Ngày sớm nhất là BCNN(3, 4) = 12.', 'A shared duty day must be a multiple of both 3 and 4. The first one is LCM(3, 4) = 12.') } }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ: 12 = 2 · 2 · 3 và 18 = 2 · 3 · 3 trong hai vòng tròn giao nhau. Bên trái: ƯCLN(12, 18) = 6, lấy thừa số chung, số mũ nhỏ nhất; dùng để rút gọn 12/18 = 2/3. Bên phải: BCNN(12, 18) = 36, lấy thừa số chung và riêng, số mũ lớn nhất; dùng làm mẫu chung: 1/12 + 1/18 = 5/36. Giữa: 6 · 36 = 12 · 18.',
            'Map: 12 = 2 · 2 · 3 and 18 = 2 · 3 · 3 in two overlapping circles. Left: GCD(12, 18) = 6, common factors with smallest powers; used to simplify 12/18 = 2/3. Right: LCM(12, 18) = 36, all factors with largest powers; used as the common denominator: 1/12 + 1/18 = 5/36. Middle: 6 · 36 = 12 · 18.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        links: [
          { lesson: 'm6-primes', note: q('Bài Số nguyên tố dạy cách phân tích một số ra thừa số nguyên tố. Bài này dùng chính các phân tích đó để tìm ƯCLN và BCNN.', 'The prime numbers lesson showed how to write a number as a product of primes. This lesson uses those factorisations to find the GCD and the LCM.') }
        ],
        keyPoints: [
          { svg: picGcd6, alt: q('Đoạn 6 cm cắt vừa khít dải 12 cm và dải 18 cm.', 'Pieces of 6 cm fit both the 12 cm and the 18 cm ribbon.'), text: q('ƯCLN: số lớn nhất chia hết cả hai số.', 'GCD: the biggest number that divides both.') },
          { svg: picLcm, alt: q('Hai đèn 4 giây và 6 giây trùng nhau lần đầu ở giây 12.', 'Lamps of 4 s and 6 s first meet at second 12.'), text: q('BCNN: bội chung nhỏ nhất khác 0, lần đầu hai nhịp trùng nhau.', 'LCM: the smallest common multiple other than 0, the first meeting.') },
          { svg: picVennGcd, alt: q('Phần chung của hai vòng: 2 · 3 = 6.', 'The shared part of the circles: 2 · 3 = 6.'), text: q('ƯCLN: thừa số chung, số mũ nhỏ nhất.', 'GCD: common factors, smallest powers.') },
          { svg: picVennLcm, alt: q('Cả hai vòng: 2² · 3² = 36.', 'Both circles: 2² · 3² = 36.'), text: q('BCNN: thừa số chung và riêng, số mũ lớn nhất.', 'LCM: all the factors, largest powers.') },
          { svg: picCommonDen, alt: q('1/4 + 1/6 = 3/12 + 2/12 = 5/12.', '1/4 + 1/6 = 3/12 + 2/12 = 5/12.'), text: q('Rút gọn chia cho ƯCLN, quy đồng mẫu dùng BCNN.', 'Simplify with the GCD, find common denominators with the LCM.') }
        ]
      },

      practice: {
        questions: [
          { id: 'p-product', type: 'mcq', kind: 'find-error',
            prompt: q('Lan viết: “BCNN(6, 9) = 6 · 9 = 54.” Lan sai ở đâu?', 'Lan writes: “LCM(6, 9) = 6 · 9 = 54.” What is wrong?'),
            options: [
              { text: q('6 và 9 có ước chung 3, nên BCNN nhỏ hơn 54: là 18', '6 and 9 share the divisor 3, so the LCM is less than 54: it is 18'), correct: true, feedback: q('18 là bội của 6 (6 · 3) và của 9 (9 · 2), và nhỏ hơn 54. Chỉ nhân thẳng khi ƯCLN bằng 1.', '18 is a multiple of 6 (6 · 3) and of 9 (9 · 2), and less than 54. Just multiply only when the GCD is 1.') },
              { text: q('Lan đúng, BCNN của hai số luôn là tích của chúng', 'Lan is right, the LCM is always the product'), feedback: q('Thử đếm: bội của 6 là 6, 12, 18; bội của 9 là 9, 18. Đã gặp nhau ở 18, trước 54.', 'Count: multiples of 6 are 6, 12, 18; of 9 are 9, 18. They meet at 18, before 54.') },
              { text: q('Phải cộng mới đúng: BCNN(6, 9) = 15', 'She should add: LCM(6, 9) = 15'), feedback: q('15 không chia hết cho 6, nên không là bội của 6. Cộng hai số không cho bội chung.', '15 is not divisible by 6, so it is not a multiple of 6. Adding does not give a common multiple.') }
            ],
            explain: q('BCNN(a, b) = a · b chỉ khi a và b nguyên tố cùng nhau. 6 = 2 · 3 và 9 = 3², BCNN = 2 · 3² = 18.', 'LCM(a, b) = a · b only when a and b are coprime. 6 = 2 · 3 and 9 = 3², so the LCM is 2 · 3² = 18.') },

          { id: 'p-exponent', type: 'mcq', kind: 'find-error',
            prompt: q('Minh tìm ƯCLN(8, 12) như sau: 8 = 2³, 12 = 2² · 3, lấy 2³ = 8. Minh sai ở đâu?', 'Minh finds GCD(8, 12) like this: 8 = 2³, 12 = 2² · 3, so take 2³ = 8. What is wrong?'),
            options: [
              { text: q('Phải lấy số mũ nhỏ nhất: 2² = 4', 'He must take the smallest power: 2² = 4'), correct: true, feedback: q('12 không chia hết cho 8. Với ƯCLN, thừa số chung 2 lấy số mũ nhỏ nhất là 2, được 4.', '12 is not divisible by 8. For the GCD, the common factor 2 takes its smallest power, 2, giving 4.') },
              { text: q('Phải lấy cả thừa số 3: 2³ · 3 = 24', 'He must also take the 3: 2³ · 3 = 24'), feedback: q('24 là BCNN(8, 12), lớn hơn cả 8 và 12. Ước chung không thể lớn hơn các số đã cho.', '24 is LCM(8, 12), bigger than both 8 and 12. A common divisor cannot be bigger than the numbers.') },
              { text: q('Minh đúng, vì 8 là số nhỏ hơn', 'Minh is right, because 8 is the smaller one'), feedback: q('Số nhỏ hơn chỉ là ƯCLN khi nó chia hết số kia. 12 : 8 còn dư 4.', 'The smaller number is the GCD only if it divides the other. 12 ÷ 8 leaves 4.') }
            ],
            explain: q('ƯCLN: thừa số chung, số mũ nhỏ nhất. ƯCLN(8, 12) = 2² = 4.', 'GCD: common factors, smallest powers. GCD(8, 12) = 2² = 4.') },

          { id: 'p-connect', type: 'mcq', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 421\" role=\"img\" aria-label=\"Sơ đồ nối phân tích thừa số nguyên tố với tìm ước chung lớn nhất\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Bài trước: Thừa số nguyên tố</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Earlier: Prime factors</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">40 = 2³·5  |  60 = 2²·3·5</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"137\" font-size=\"22\">Phải tách tới số nguyên tố</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"160\" font-size=\"18\">Factor all the way to primes</text></g><path d=\"M200,184 L200,212 M193,203 L200,212 L207,203\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"218\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"252\" font-size=\"22\">Tìm ƯCLN (40, 60)</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"275\" font-size=\"18\">Find GCD (40, 60)</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"309\" font-size=\"24\">ƯCLN = 2² · 5 = 20</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"334\" font-size=\"19\">GCD = 2² · 5 = 20</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"366\" font-size=\"22\">10 và 15 vẫn còn ước chung 5!</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"389\" font-size=\"18\">10 and 15 still share factor 5!</text></g></svg>", alt: {"vi":"Phải phân tích triệt để ra thừa số nguyên tố vì 10 và 15 vẫn còn thừa số chung là 5.","en":"Factor completely into primes because 10 and 15 still share the prime factor 5."} },
            prompt: q('Hà viết 40 = 4 · 10 và 60 = 4 · 15, rồi nói: “Thừa số chung là 4, vậy ƯCLN(40, 60) = 4.” Theo bài Số nguyên tố, Hà sai ở đâu?', 'Ha writes 40 = 4 · 10 and 60 = 4 · 15, then says: “The common factor is 4, so GCD(40, 60) = 4.” Using the prime numbers lesson, what is wrong?'),
            options: [
              { text: q('Chưa phân tích hết ra thừa số nguyên tố: 10 và 15 còn chung 5', 'The factors are not all prime yet: 10 and 15 still share 5'), correct: true, feedback: q('40 = 2³ · 5, 60 = 2² · 3 · 5. Thừa số chung là 2² và 5, nên ƯCLN = 20.', '40 = 2³ · 5, 60 = 2² · 3 · 5. The common factors are 2² and 5, so the GCD is 20.') },
              { text: q('Hà đúng, vì 4 chia hết cả 40 và 60', 'Ha is right, because 4 divides both 40 and 60'), feedback: q('4 là một ước chung, nhưng 20 cũng chia hết cả 40 và 60, và lớn hơn 4.', '4 is a common divisor, but 20 also divides both 40 and 60, and it is bigger.') },
              { text: q('Phải lấy 4 · 10 · 15 = 600', 'She should take 4 · 10 · 15 = 600'), feedback: q('600 là một bội chung, không phải ước. ƯCLN không thể lớn hơn 40.', '600 is a common multiple, not a divisor. The GCD cannot be bigger than 40.') }
            ],
            explain: q('Muốn tìm ƯCLN, BCNN bằng thừa số, phải phân tích tới khi mọi thừa số đều là số nguyên tố.', 'To find the GCD or LCM with factors, keep splitting until every factor is prime.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Đèn đỏ 4 giây, đèn xanh 6 giây gặp nhau ở giây 12. Nếu đèn xanh đổi thành 5 giây thì lần đầu gặp nhau ở giây mấy?', 'Red 4 s and green 6 s meet at second 12. If the green lamp changes to 5 s, when do they first meet?'),
            options: [
              { text: q('Giây 20', 'Second 20'), correct: true, feedback: q('Bội của 4: 4, 8, 12, 16, 20. Bội của 5: 5, 10, 15, 20. ƯCLN(4, 5) = 1 nên BCNN = 4 · 5.', 'Multiples of 4: 4, 8, 12, 16, 20. Multiples of 5: 5, 10, 15, 20. GCD(4, 5) = 1, so the LCM is 4 · 5.') },
              { text: q('Vẫn giây 12', 'Still second 12'), feedback: q('12 không chia hết cho 5, nên đèn xanh mới không nháy ở giây 12.', '12 is not divisible by 5, so the new green lamp does not blink at 12.') },
              { text: q('Giây 10', 'Second 10'), feedback: q('10 là bội của 5 nhưng không là bội của 4. Đèn đỏ không nháy ở giây 10.', '10 is a multiple of 5 but not of 4. The red lamp does not blink at 10.') },
              { text: q('Giây 1', 'Second 1'), feedback: q('1 là ƯCLN(4, 5). Ở giây 1 chưa đèn nào nháy.', '1 is GCD(4, 5). At second 1 no lamp has blinked yet.') }
            ],
            explain: q('Khi ƯCLN(a, b) = 1 (hai số nguyên tố cùng nhau), BCNN(a, b) = a · b.', 'When GCD(a, b) = 1 (the numbers are coprime), LCM(a, b) = a · b.') },

          { id: 'p-common', type: 'multi', kind: 'explain',
            prompt: q('Những số nào là ước chung của 24 và 36? Chọn tất cả.', 'Which numbers are common divisors of 24 and 36? Choose all.'),
            options: [
              { text: q('4', '4'), correct: true, feedback: q('24 : 4 = 6 và 36 : 4 = 9, chia hết cả hai.', '24 ÷ 4 = 6 and 36 ÷ 4 = 9: it divides both.') },
              { text: q('6', '6'), correct: true, feedback: q('24 : 6 = 4 và 36 : 6 = 6, chia hết cả hai.', '24 ÷ 6 = 4 and 36 ÷ 6 = 6: it divides both.') },
              { text: q('12', '12'), correct: true, feedback: q('12 chia hết cả 24 và 36. Đây là ƯCLN(24, 36).', '12 divides both 24 and 36. It is GCD(24, 36).') },
              { text: q('8', '8'), feedback: q('8 là ước của 24 nhưng 36 : 8 còn dư 4.', '8 divides 24, but 36 ÷ 8 leaves 4.') },
              { text: q('72', '72'), feedback: q('72 là bội chung của 24 và 36, không phải ước chung.', '72 is a common multiple of 24 and 36, not a common divisor.') }
            ],
            explain: q('ƯCLN(24, 36) = 12, và các ước chung chính là các ước của 12: 1, 2, 3, 4, 6, 12.', 'GCD(24, 36) = 12, and the common divisors are exactly the divisors of 12: 1, 2, 3, 4, 6, 12.') },

          { id: 'p-steps', type: 'order', kind: 'explain',
            prompt: q('Xếp các bước tìm BCNN bằng thừa số nguyên tố theo đúng thứ tự.', 'Put the steps for finding the LCM with prime factors in order.'),
            items: [
              { text: q('Phân tích mỗi số ra thừa số nguyên tố', 'Write each number as a product of primes') },
              { text: q('Chọn các thừa số nguyên tố chung và riêng', 'Pick the prime factors that appear in any of the numbers') },
              { text: q('Mỗi thừa số lấy với số mũ lớn nhất', 'Give each factor its largest power') },
              { text: q('Nhân các thừa số đã chọn, được BCNN', 'Multiply the chosen factors to get the LCM') }
            ],
            wrongFeedback: q('Phải có các thừa số nguyên tố trước, rồi mới chọn, mới lấy số mũ, cuối cùng mới nhân.', 'You need the prime factors first, then choose them, then the powers, and multiply last.'),
            explain: q('Phân tích, chọn chung và riêng, lấy số mũ lớn nhất, nhân lại. Với ƯCLN thì chỉ chọn chung và lấy số mũ nhỏ nhất.', 'Factorise, pick all the factors, take the largest powers, multiply. For the GCD, pick only common ones and take the smallest powers.') },

          { id: 'p-lcm', type: 'numeric', kind: 'compute',
            prompt: q('Tìm BCNN(8, 12).', 'Find LCM(8, 12).'),
            answer: 24, tolerance: 0,
            commonErrors: [
              { value: 96, feedback: q('96 = 8 · 12 là một bội chung, nhưng chưa nhỏ nhất vì 8 và 12 có ước chung 4.', '96 = 8 · 12 is a common multiple, but not the smallest, because 8 and 12 share the divisor 4.') },
              { value: 4, feedback: q('4 là ƯCLN(8, 12). Bội chung phải lớn hơn hoặc bằng cả 8 và 12.', '4 is GCD(8, 12). A common multiple must be at least as big as 8 and 12.') },
              { value: 48, feedback: q('48 là bội chung, nhưng 24 cũng chia hết cho 8 và 12 và nhỏ hơn.', '48 is a common multiple, but 24 is also divisible by 8 and 12, and smaller.') }
            ],
            wrongFeedback: q('Con đếm bội của 12: 12, 24, 36… Số nào đầu tiên chia hết cho 8?', 'Count the multiples of 12: 12, 24, 36... Which is the first one divisible by 8?'),
            explain: q('8 = 2³, 12 = 2² · 3. BCNN = 2³ · 3 = 24.', '8 = 2³, 12 = 2² · 3. LCM = 2³ · 3 = 24.') },

          { id: 'p-denom', type: 'mcq', kind: 'explain',
            prompt: q('Muốn cộng 5/6 + 3/8, mẫu chung nhỏ nhất là bao nhiêu?', 'To add 5/6 + 3/8, what is the smallest common denominator?'),
            options: [
              { text: q('24', '24'), correct: true, feedback: q('BCNN(6, 8) = 24. 5/6 = 20/24 và 3/8 = 9/24.', 'LCM(6, 8) = 24. 5/6 = 20/24 and 3/8 = 9/24.') },
              { text: q('48', '48'), feedback: q('48 = 6 · 8 cũng dùng được làm mẫu chung, nhưng không nhỏ nhất, số sẽ to hơn cần thiết.', '48 = 6 · 8 also works, but it is not the smallest, so the numbers get bigger than needed.') },
              { text: q('14', '14'), feedback: q('14 = 6 + 8, nhưng 14 không chia hết cho 6 hay 8, nên không làm mẫu chung được.', '14 = 6 + 8, but 14 is divisible by neither 6 nor 8, so it cannot be a common denominator.') },
              { text: q('2', '2'), feedback: q('2 là ƯCLN(6, 8). Mẫu chung phải là bội của cả hai mẫu.', '2 is GCD(6, 8). A common denominator must be a multiple of both.') }
            ],
            explain: q('Mẫu chung là một bội chung của các mẫu. Mẫu chung nhỏ nhất là BCNN của các mẫu.', 'A common denominator is a common multiple of the denominators. The smallest one is their LCM.') }
        ]
      },

      apply: {
        intro: q('Trong đời sống, trước hết con hỏi: bài này **chia ra cho đều** hay **chờ lặp lại cùng lúc**?', 'In real life, first ask: is this about **splitting equally** or **waiting to happen together again**?'),
        figure: { svg: picWhich,
          alt: q('Bên trái: hai dải ruy băng cắt đều, ghi ƯCLN. Bên phải: hai đèn và mũi tên vòng, ghi BCNN.', 'Left: two ribbons cut into equal pieces, marked GCD. Right: two lamps and a loop arrow, marked LCM.'),
          caption: q('Chia đều lớn nhất: ƯCLN. Cùng lặp lại sớm nhất: BCNN.', 'Biggest equal split: GCD. Soonest repeat together: LCM.') },
        questions: [
          { id: 'a-sort', type: 'classify', kind: 'real-world',
            prompt: q('Mỗi bài cần tìm ƯCLN hay BCNN? Xếp vào đúng ô.', 'Does each problem need the GCD or the LCM? Put it in the right box.'),
            buckets: [ { id: 'gcd', label: q('ƯCLN', 'GCD') }, { id: 'lcm', label: q('BCNN', 'LCM') } ],
            items: [
              { text: q('Chia 30 quyển vở và 45 cây bút vào nhiều phần quà nhất, các phần như nhau.', 'Share 30 notebooks and 45 pens into as many equal gift packs as possible.'), bucket: 'gcd', feedback: q('Số phần quà phải chia hết cả 30 và 45, và nhiều nhất: ƯCLN(30, 45) = 15.', 'The number of packs must divide both 30 and 45 and be the largest: GCD(30, 45) = 15.') },
              { text: q('Hai xe buýt cùng xuất bến, xe 10 phút một chuyến, xe kia 15 phút. Khi nào lại cùng xuất bến?', 'Two buses leave together, one every 10 minutes, the other every 15. When do they leave together again?'), bucket: 'lcm', feedback: q('Chờ hai việc lặp lại trùng nhau: BCNN(10, 15) = 30 phút.', 'Waiting for two repeats to meet: LCM(10, 15) = 30 minutes.') },
              { text: q('Cắt tấm bìa 24 cm × 40 cm thành các hình vuông bằng nhau to nhất, không thừa.', 'Cut a 24 cm × 40 cm card into the biggest equal squares, with nothing left.'), bucket: 'gcd', feedback: q('Cạnh hình vuông phải chia hết 24 và 40, lớn nhất: ƯCLN(24, 40) = 8 cm.', 'The side must divide 24 and 40 and be the largest: GCD(24, 40) = 8 cm.') },
              { text: q('Một lớp xếp hàng 4 hay hàng 6 đều vừa đủ. Lớp có ít nhất bao nhiêu bạn?', 'A class fits exactly in rows of 4 or rows of 6. What is the smallest class size?'), bucket: 'lcm', feedback: q('Số bạn là bội của cả 4 và 6, nhỏ nhất khác 0: BCNN(4, 6) = 12.', 'The class size is a multiple of 4 and of 6, the smallest one: LCM(4, 6) = 12.') },
              { text: q('Bé tưới cây 2 ngày một lần, lau bể cá 5 ngày một lần. Sau mấy ngày lại làm cả hai cùng hôm?', 'You water the plants every 2 days and clean the fish tank every 5 days. After how many days do both fall on the same day?'), bucket: 'lcm', feedback: q('Hai việc lặp lại trùng nhau: BCNN(2, 5) = 10 ngày.', 'Two repeating jobs meeting: LCM(2, 5) = 10 days.') },
              { text: q('Rút gọn phân số 18/27 về tối giản.', 'Reduce 18/27 to simplest form.'), bucket: 'gcd', feedback: q('Chia cả tử và mẫu cho ƯCLN(18, 27) = 9: 18/27 = 2/3.', 'Divide top and bottom by GCD(18, 27) = 9: 18/27 = 2/3.') }
            ],
            explain: q('Chia ra đều, lớn nhất (và rút gọn phân số): ƯCLN. Chờ lặp lại cùng lúc, sớm nhất (và tìm mẫu chung): BCNN.', 'Biggest equal split (and simplifying fractions): GCD. Soonest repeat together (and common denominators): LCM.') },

          { id: 'a-gifts', type: 'mcq', kind: 'real-world',
            prompt: q('Có 24 bút chì và 36 cục tẩy. Chia vào các túi quà sao cho túi nào cũng có số bút như nhau, số tẩy như nhau, không thừa. Nhiều nhất bao nhiêu túi?', 'There are 24 pencils and 36 erasers. Pack them so every bag has the same number of pencils and the same number of erasers, nothing left. What is the most bags?'),
            options: [
              { text: q('12 túi', '12 bags'), correct: true, feedback: q('ƯCLN(24, 36) = 12. Mỗi túi có 2 bút chì và 3 cục tẩy.', 'GCD(24, 36) = 12. Each bag holds 2 pencils and 3 erasers.') },
              { text: q('6 túi', '6 bags'), feedback: q('6 túi cũng chia đều được, nhưng chưa nhiều nhất: 12 cũng chia hết cả 24 và 36.', '6 bags also works, but it is not the most: 12 also divides both 24 and 36.') },
              { text: q('72 túi', '72 bags'), feedback: q('72 là BCNN. Chỉ có 24 bút chì thì không thể có 72 túi đều có bút.', '72 is the LCM. With only 24 pencils, 72 bags cannot each get a pencil.') },
              { text: q('60 túi', '60 bags'), feedback: q('60 = 24 + 36 là tổng số đồ vật, không phải số túi chia đều.', '60 = 24 + 36 is the number of items, not the number of equal bags.') }
            ],
            explain: q('Số túi phải là ước chung của 24 và 36. Nhiều túi nhất là ƯCLN(24, 36) = 12.', 'The number of bags must be a common divisor of 24 and 36. The most is GCD(24, 36) = 12.') },

          { id: 'a-bus', type: 'numeric', kind: 'real-world',
            prompt: q('Tuyến xe buýt A cứ 12 phút có một chuyến, tuyến B cứ 20 phút. Lúc 7 giờ hai tuyến cùng xuất bến. Sau ít nhất bao nhiêu phút chúng lại cùng xuất bến?', 'Bus route A leaves every 12 minutes, route B every 20 minutes. At 7:00 both leave together. After how many minutes, at the least, do they leave together again?'),
            answer: 60, tolerance: 0, unit: q('phút', 'minutes'),
            commonErrors: [
              { value: 240, feedback: q('240 = 12 · 20 là bội chung nhưng chưa nhỏ nhất, vì 12 và 20 có ước chung 4.', '240 = 12 · 20 is a common multiple but not the smallest, because 12 and 20 share the divisor 4.') },
              { value: 4, feedback: q('4 là ƯCLN(12, 20). Sau 4 phút chưa tuyến nào xuất bến.', '4 is GCD(12, 20). After 4 minutes no bus has left yet.') },
              { value: 32, feedback: q('32 = 12 + 20. Cộng hai số không cho lúc trùng nhau: 32 không chia hết cho 12.', '32 = 12 + 20. Adding does not give a shared time: 32 is not divisible by 12.') }
            ],
            wrongFeedback: q('Con viết các bội của 20: 20, 40, 60… Số nào đầu tiên chia hết cho 12?', 'List the multiples of 20: 20, 40, 60... Which is the first one divisible by 12?'),
            explain: q('12 = 2² · 3, 20 = 2² · 5. BCNN = 2² · 3 · 5 = 60 phút, tức là lúc 8 giờ.', '12 = 2² · 3, 20 = 2² · 5. LCM = 2² · 3 · 5 = 60 minutes, so at 8:00.') },

          { id: 'a-tiles', type: 'mcq', kind: 'real-world',
            prompt: q('Tờ giấy hình chữ nhật 30 cm × 42 cm. Cắt thành các ô vuông bằng nhau to nhất, không thừa. Cạnh mỗi ô dài bao nhiêu?', 'A sheet of paper is 30 cm × 42 cm. Cut it into the biggest equal squares, with nothing left. How long is each side?'),
            options: [
              { text: q('6 cm', '6 cm'), correct: true, feedback: q('ƯCLN(30, 42) = 6. Được 5 hàng, mỗi hàng 7 ô vuông.', 'GCD(30, 42) = 6. That gives 5 rows of 7 squares.') },
              { text: q('3 cm', '3 cm'), feedback: q('3 cm vừa khít, nhưng ô chưa to nhất: 6 cũng chia hết cả 30 và 42.', '3 cm fits, but the squares are not the biggest: 6 also divides both 30 and 42.') },
              { text: q('210 cm', '210 cm'), feedback: q('210 là BCNN(30, 42), to hơn cả tờ giấy. Cạnh ô phải là ước chung.', '210 is LCM(30, 42), bigger than the sheet. The side must be a common divisor.') },
              { text: q('12 cm', '12 cm'), feedback: q('42 : 12 còn dư 6, nên cạnh 42 cm sẽ bị thừa giấy.', '42 ÷ 12 leaves 6, so paper is left along the 42 cm side.') }
            ],
            explain: q('Cạnh ô vuông phải chia hết cả hai cạnh tờ giấy, to nhất là ƯCLN(30, 42) = 6 cm.', 'The square side must divide both sides of the sheet; the biggest is GCD(30, 42) = 6 cm.') },

          { id: 'a-fraction', type: 'mcq', kind: 'real-world',
            prompt: q('Lớp có 24 bạn, 18 bạn thích bóng đá. Phân số chỉ phần các bạn thích bóng đá, viết ở dạng tối giản, là gì?', 'A class has 24 pupils and 18 like football. As a fraction in simplest form, what part of the class likes football?'),
            options: [
              { text: q('3/4', '3/4'), correct: true, feedback: q('ƯCLN(18, 24) = 6. 18 : 6 = 3 và 24 : 6 = 4, nên 18/24 = 3/4.', 'GCD(18, 24) = 6. 18 ÷ 6 = 3 and 24 ÷ 6 = 4, so 18/24 = 3/4.') },
              { text: q('9/12', '9/12'), feedback: q('9/12 đúng giá trị nhưng chưa tối giản: 9 và 12 còn chung ước 3.', '9/12 has the right value but is not simplest: 9 and 12 still share 3.') },
              { text: q('6/8', '6/8'), feedback: q('6/8 chưa tối giản: 6 và 8 còn chung ước 2. Chia ngay cho ƯCLN thì một lần là xong.', '6/8 is not simplest: 6 and 8 still share 2. Divide by the GCD and you finish in one step.') },
              { text: q('18/24', '18/24'), feedback: q('18 và 24 có ước chung 6, nên phân số này chưa tối giản.', '18 and 24 share the divisor 6, so this fraction is not in simplest form.') }
            ],
            explain: q('Chia cả tử và mẫu cho ƯCLN của chúng thì được ngay phân số tối giản.', 'Dividing top and bottom by their GCD gives the simplest form at once.') }
        ],
        mission: q('Con tìm hai việc lặp lại trong nhà, ví dụ tưới cây 2 ngày một lần, thay nước bể cá 3 ngày một lần. Đánh dấu trên lịch rồi xem ngày nào làm cả hai. Có đúng bằng BCNN không?', 'Find two jobs at home that repeat, for example watering plants every 2 days and changing the fish water every 3 days. Mark them on a calendar and see which days have both. Is it the LCM?')
      },

      review: {
        cards: [
          { id: 'gcd-what', front: q('ƯCLN(a, b) là gì? Cho một ví dụ.', 'What is GCD(a, b)? Give an example.'),
            back: q('Là số lớn nhất chia hết cả a và b. Ví dụ ƯCLN(12, 18) = 6.', 'The biggest number that divides both a and b. For example GCD(12, 18) = 6.'),
            figure: { svg: picGcd6, alt: q('Đoạn 6 cm cắt vừa khít dải 12 cm và 18 cm.', 'Pieces of 6 cm fit both the 12 cm and 18 cm ribbons.') } },
          { id: 'lcm-what', front: q('BCNN(a, b) là gì? Cho một ví dụ.', 'What is LCM(a, b)? Give an example.'),
            back: q('Là số nhỏ nhất khác 0 vừa là bội của a, vừa là bội của b. Ví dụ BCNN(4, 6) = 12.', 'The smallest number other than 0 that is a multiple of both a and b. For example LCM(4, 6) = 12.'),
            figure: { svg: picLcm, alt: q('Hai đèn 4 giây và 6 giây gặp nhau lần đầu ở giây 12.', 'Lamps of 4 s and 6 s first meet at second 12.') } },
          { id: 'set-number', front: q('ƯC(a, b) và ƯCLN(a, b) khác nhau thế nào?', 'How are the common divisors of a and b different from GCD(a, b)?'),
            back: q('ƯC(a, b) là một tập hợp, ví dụ ƯC(12, 18) = {1; 2; 3; 6}. ƯCLN(a, b) là một số: 6.', 'The common divisors form a set, like 1, 2, 3, 6 for 12 and 18. GCD(a, b) is one number: 6.') },
          { id: 'powers', front: q('Tìm bằng thừa số nguyên tố: ƯCLN lấy số mũ nào, BCNN lấy số mũ nào?', 'With prime factors: which powers does the GCD take, and the LCM?'),
            back: q('ƯCLN: thừa số chung, số mũ nhỏ nhất. BCNN: thừa số chung và riêng, số mũ lớn nhất.', 'GCD: common factors, smallest powers. LCM: all the factors, largest powers.'),
            figure: { svg: picVennGcd, alt: q('Phần chung của 12 và 18 là 2 · 3 = 6.', 'The shared part of 12 and 18 is 2 · 3 = 6.') } },
          { id: 'myth-product', front: q('Vì sao BCNN(a, b) không phải lúc nào cũng bằng a · b?', 'Why is LCM(a, b) not always a · b?'),
            back: q('Nếu a, b có ước chung khác 1 thì hai nhịp gặp nhau sớm hơn. BCNN(4, 6) = 12, không phải 24.', 'If a and b share a divisor other than 1, the beats meet sooner. LCM(4, 6) = 12, not 24.') },
          { id: 'divisible', front: q('Nếu a chia hết cho b thì ƯCLN(a, b) và BCNN(a, b) bằng bao nhiêu? Ví dụ?', 'If b divides a, what are GCD(a, b) and LCM(a, b)? Example?'),
            back: q('ƯCLN(a, b) = b và BCNN(a, b) = a. Ví dụ ƯCLN(5, 20) = 5, BCNN(5, 20) = 20.', 'GCD(a, b) = b and LCM(a, b) = a. For example GCD(5, 20) = 5, LCM(5, 20) = 20.') },
          { id: 'coprime', front: q('Hai số nguyên tố cùng nhau là gì? Cho ví dụ hai hợp số như vậy.', 'What are coprime numbers? Give two composite numbers that are coprime.'),
            back: q('Hai số có ƯCLN bằng 1. Ví dụ 8 và 9: cả hai đều là hợp số mà ƯCLN(8, 9) = 1.', 'Two numbers whose GCD is 1. For example 8 and 9: both are composite, yet GCD(8, 9) = 1.') },
          { id: 'word', front: q('Làm sao biết bài toán lời cần ƯCLN hay BCNN?', 'How do you tell whether a word problem needs the GCD or the LCM?'),
            back: q('Chia ra đều, lớn nhất: ƯCLN. Chờ lặp lại cùng lúc, sớm nhất: BCNN.', 'Biggest equal split: GCD. Soonest repeat together: LCM.') },
          { id: 'product', front: q('ƯCLN(a, b) · BCNN(a, b) bằng gì? Kiểm tra với 12 và 18.', 'What does GCD(a, b) · LCM(a, b) equal? Check with 12 and 18.'),
            back: q('Bằng a · b. 6 · 36 = 216 = 12 · 18.', 'It equals a · b. 6 · 36 = 216 = 12 · 18.') },
          { id: 'link-primes', front: q('Bài Số nguyên tố giúp gì cho bài này?', 'How does the prime numbers lesson help here?'),
            back: q('Phân tích ra thừa số nguyên tố cho ta các thừa số chung và riêng, từ đó tính ngay ƯCLN và BCNN.', 'Writing numbers as products of primes shows the common and other factors, so the GCD and LCM follow at once.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
