/* [Opus] m6-gcd-lcm - Ước chung, ƯCLN; bội chung, BCNN (Toán 6 Bài 11–12, Kết nối tri thức). Original text and figures. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', RED_SOFT = '#fecaca', GREEN = '#16a34a', GREEN_SOFT = '#bbf7d0',
    GOLD = '#f59e0b', GOLD_DARK = '#b45309', PURPLE = '#7c3aed', BLUE = '#2563eb';

  function rect(x, y, w, h, fill, stroke, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"' + (extra || '') + '/>';
  }
  function tick(x, y, color) {
    return '<path d="M' + x + ',' + y + ' l9,11 l18,-22" fill="none" stroke="' + (color || GREEN) + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function num(x, y, s, size, fill) { return T(x, y, String(s), String(s), { size: size || 23, weight: 800, fill: fill || INK }); }

  /* Type is at least 21 (Vietnamese, shared) and 18 (English) at width 400. */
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
  /* Two ribbons, 18 cm (red) and 27 cm (green), at 10 px per cm, with the lengths on the left. */
  function twoRibbons(piece, ok) {
    var u = 10, x0 = 66;
    var s = num(34, 54, 18, 24, RED) + ribbon(x0, 30, 18, u, piece, RED, RED_SOFT) +
      num(34, 114, 27, 24, GREEN) + ribbon(x0, 90, 27, u, piece, GREEN, GREEN_SOFT);
    if (piece) {
      s += (18 % piece === 0 ? tick(x0 + 18 * u + 12, 47) : num(x0 + 18 * u + 26, 54, '+' + (18 % piece), 23, RED));
      s += (27 % piece === 0 ? tick(x0 + 27 * u + 10, 107) : num(x0 + 27 * u + 18, 152, '+' + (27 % piece), 23, RED));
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
      num(cx, cy + Math.round(r * 0.4), n, Math.round(r * 1.15), lit ? '#fff' : INK);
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
      s += '<path d="M' + x(m) + ',' + (axisY - 6) + ' L' + x(m) + ',' + (axisY + 6) + '" stroke="' + INK + '" stroke-width="3"/>' + num(x(m), axisY + 29, m, 23, m === gold ? GOLD_DARK : INK);
    });
    rows.forEach(function (r) {
      s += '<path d="M' + X0 + ',' + r.y + ' L' + X1 + ',' + r.y + '" stroke="' + r.soft + '" stroke-width="4"/>';
      for (var m = 0; m <= N; m += r.step) s += '<circle class="beat" cx="' + x(m) + '" cy="' + r.y + '" r="7" fill="' + r.color + '" stroke="' + r.color + '" stroke-width="2"/>';
      s += lamp(38, r.y, r.step, r.color, r.soft, true, 20, 9);
    });
    return s;
  }
  var RED_ROW = { step: 10, y: 40, color: RED, soft: RED_SOFT }, GREEN_ROW = { step: 15, y: 100, color: GREEN, soft: GREEN_SOFT };

  /* Prime-factor beads and the Venn picture of 18 = 2·3·3 and 27 = 3·3·3: left only {2}, both {3, 3}, right only {3}. */
  function bead(x, y, p, fill, stroke) {
    return '<circle class="bead" cx="' + x + '" cy="' + y + '" r="18" fill="' + (fill || '#ede9fe') + '" stroke="' + (stroke || PURPLE) + '" stroke-width="3"/>' + num(x, y + 8, p, 23, INK);
  }
  function venn(mode) {   /* mode: 'plain' | 'gcd' (middle gold) | 'lcm' (everything gold) */
    var hiMid = mode === 'gcd' || mode === 'lcm', hiAll = mode === 'lcm';
    var s = '<circle cx="160" cy="95" r="72" fill="' + (hiAll ? '#fef3c7' : '#fee2e2') + '" fill-opacity="0.7" stroke="' + RED + '" stroke-width="3"/>' +
      '<circle cx="240" cy="95" r="72" fill="' + (hiAll ? '#fef3c7' : '#dcfce7') + '" fill-opacity="0.7" stroke="' + GREEN + '" stroke-width="3"/>';
    if (hiMid) s += '<path d="M200,35.1 A72,72 0 0 1 200,154.9 A72,72 0 0 1 200,35.1 Z" fill="' + GOLD + '" fill-opacity="0.55" stroke="' + GOLD_DARK + '" stroke-width="3"/>';
    s += num(74, 38, 18, 24, RED) + num(326, 38, 27, 24, GREEN);
    s += bead(122, 95, 2, hiAll ? '#fde68a' : null, hiAll ? GOLD_DARK : null) + bead(200, 72, 3, hiMid ? '#fde68a' : null, hiMid ? GOLD_DARK : null) +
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
  var picCut3 = card(twoRibbons(3) + T(200, 182, 'Đoạn 3 cm: cả hai vừa khít', 'Pieces of 3 cm: both fit', { size: 22, weight: 800, fill: GREEN }), 220);
  var picCut2 = card(twoRibbons(2) + T(200, 186, 'Đoạn 2 cm: dải 27 thừa 1 cm', 'Pieces of 2 cm: 1 cm of 27 is left', { size: 22, weight: 800, fill: RED }), 220);
  /* divisors of 18 and of 27: the three shared ones stand first, inside the dashed frame */
  var picLists = card((function () {
    function row(y, n, color, cls, list) {
      return num(38, y + 8, n, 26, color) + list.map(function (d, i) {
        var x = 94 + i * 50 + (i > 2 ? 16 : 0), both = i < 3;
        return '<circle class="' + cls + '" cx="' + x + '" cy="' + y + '" r="20" fill="' + (both ? '#fde68a' : '#fff') + '" stroke="' + (both ? GOLD_DARK : color) + '" stroke-width="3"/>' + num(x, y + 8, d, 23);
      }).join('');
    }
    return '<rect x="66" y="12" width="157" height="120" rx="14" fill="#fffbeb" stroke="' + GOLD_DARK + '" stroke-width="3" stroke-dasharray="8 6"/>' +
      row(42, 18, RED, 'div18', [1, 3, 9, 2, 6, 18]) + row(102, 27, GREEN, 'div27', [1, 3, 9, 27]) +
      T(200, 164, 'ƯC(18, 27) = {1; 3; 9}', 'Common divisors: 1, 3, 9', { size: 23, weight: 800, fill: GOLD_DARK });
  })(), 204);
  var picGcd9 = card(twoRibbons(9) + T(200, 186, 'ƯCLN(18, 27) = 9', 'GCD(18, 27) = 9', { size: 24, weight: 800, fill: GOLD_DARK }), 220);

  var picRed = card(timeline(60, [RED_ROW], [0, 10, 20, 30, 40, 50, 60], [], null, 90) +
    T(200, 160, 'Bội của 10: 0; 10; 20; 30; …', 'Multiples of 10: 0, 10, 20, 30, ...', { size: 22, weight: 800, fill: RED }), 200);
  var picGreen = card(timeline(60, [{ step: 15, y: 46, color: GREEN, soft: GREEN_SOFT }], [0, 15, 30, 45, 60], [], null, 90) +
    T(200, 160, 'Bội của 15: 0; 15; 30; 45; …', 'Multiples of 15: 0, 15, 30, 45, ...', { size: 22, weight: 800, fill: GREEN }), 200);
  var picBoth = card(timeline(60, [RED_ROW, GREEN_ROW], [0, 30, 60], [30, 60], null, 146) +
    T(200, 206, 'BC(10, 15) = {0; 30; 60; …}', 'Common multiples: 0, 30, 60, ...', { size: 22, weight: 800, fill: INK }), 246);
  var picLcm = card(timeline(60, [RED_ROW, GREEN_ROW], [0, 30, 60], [30, 60], 30, 146) +
    T(200, 206, 'BCNN(10, 15) = 30', 'LCM(10, 15) = 30', { size: 24, weight: 800, fill: GOLD_DARK }), 246);

  var picBeads = card((function () {
    var s = num(70, 64, '18 =', 24, RED) + bead(130, 56, 2) + bead(172, 56, 3) + bead(214, 56, 3) +
      num(70, 134, '27 =', 24, GREEN) + bead(130, 126, 3) + bead(172, 126, 3) + bead(214, 126, 3);
    s += T(320, 64, '2 · 3²', '2 · 3²', { size: 24, weight: 800, fill: RED }) + T(320, 134, '3³', '3³', { size: 24, weight: 800, fill: GREEN });
    return s + T(200, 190, 'Phân tích ra thừa số nguyên tố', 'Write each as a product of primes', { size: 22, weight: 800, fill: PURPLE });
  })(), 220);
  var picVennGcd = card(venn('gcd') + T(200, 204, 'ƯCLN = 3² = 9', 'GCD = 3² = 9', { size: 22, weight: 800, fill: GOLD_DARK }), 240);
  var picVennLcm = card(venn('lcm') + T(200, 204, 'BCNN = 2 · 3³ = 54', 'LCM = 2 · 3³ = 54', { size: 22, weight: 800, fill: GOLD_DARK }), 240);
  var picProduct = card(T(200, 60, '9 · 54 = 486', '9 · 54 = 486', { size: 30, weight: 800, fill: GOLD_DARK }) +
    T(200, 120, '18 · 27 = 486', '18 · 27 = 486', { size: 30, weight: 800, fill: PURPLE }) +
    T(200, 180, 'ƯCLN · BCNN = a · b', 'GCD · LCM = a · b', { size: 22, weight: 800, fill: INK }), 220);

  var picSimplify = card(num(48, 59, '18/27', 23, INK) + fracBar(96, 32, 270, 40, 27, 18, '#c4b5fd', '#a78bfa', 9) +
    num(48, 141, '2/3', 23, PURPLE) + fracBar(96, 114, 270, 40, 3, 2, '#c4b5fd', '#a78bfa') +
    T(120, 188, '18 : 9 = 2', '18 ÷ 9 = 2', { size: 22, weight: 800, fill: GOLD_DARK }) + T(290, 188, '27 : 9 = 3', '27 ÷ 9 = 3', { size: 22, weight: 800, fill: GOLD_DARK }), 220);
  var picCoprime = card((function () {
    var s = num(50, 62, 2, 26, PURPLE) + num(50, 132, 3, 26, PURPLE);
    [[1, 2], [1, 3]].forEach(function (row, r) {
      row.forEach(function (d, i) { s += '<circle cx="' + (120 + i * 60) + '" cy="' + (54 + r * 70) + '" r="20" fill="' + (d === 1 ? '#fde68a' : '#fff') + '" stroke="' + PURPLE + '" stroke-width="3"/>' + num(120 + i * 60, 62 + r * 70, d, 23); });
    });
    s += T(300, 82, 'ƯCLN(2, 3)', 'GCD(2, 3)', { size: 22, weight: 800, fill: INK }) + T(300, 138, '= 1', '= 1', { size: 26, weight: 800, fill: GOLD_DARK });
    return s + T(200, 188, '2/3 là phân số tối giản', '2/3 is in simplest form', { size: 22, weight: 800, fill: PURPLE });
  })(), 220);
  var picCommonDen = card(num(40, 48, '1/10', 23, RED) + fracBar(86, 24, 240, 32, 30, 3, RED_SOFT, '#fca5a5', 3) + num(362, 48, '3/30', 23, RED) +
    num(40, 102, '1/15', 23, GREEN) + fracBar(86, 78, 240, 32, 30, 2, GREEN_SOFT, '#86efac', 2) + num(362, 102, '2/30', 23, GREEN) +
    num(40, 156, '=', 26, INK) + fracBar(86, 132, 240, 32, 30, 5, '#c4b5fd', '#a78bfa', 0) + num(362, 156, '5/30', 23, PURPLE) +
    T(200, 204, 'Mẫu chung: BCNN(10, 15) = 30', 'Common denominator: LCM(10, 15) = 30', { size: 22, weight: 800, fill: GOLD_DARK }), 240);

  /* divisor or multiple? The picture asks and does not say which problem needs which. */
  var picWhich = card((function () {
    var s = '<rect x="10" y="10" width="380" height="112" rx="12" fill="#fff7ed" stroke="#c2410c" stroke-width="3"/>' +
      '<rect x="10" y="132" width="380" height="112" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="3"/>';
    s += ribbon(28, 34, 3, 38, 1, RED, RED_SOFT, 26) + ribbon(28, 74, 2, 38, 1, GREEN, GREEN_SOFT, 26) +
      T(266, 60, 'Ước chung?', 'A common divisor?', { size: 23, weight: 800, fill: '#c2410c' });
    s += lamp(58, 188, 'a', RED, RED_SOFT, true, 20, 11) + lamp(134, 188, 'b', GREEN, GREEN_SOFT, true, 20, 11) +
      T(277, 180, 'Hay bội chung?', 'Or a common multiple?', { size: 23, weight: 800, fill: BLUE });
    return s + T(200, 274, 'Hỏi trước, tính sau', 'Ask first, then work it out', { size: 23, weight: 800, fill: INK });
  })(), 312);

  var picHook = card(lamp(110, 86, 10, RED, RED_SOFT, true, 34) + lamp(290, 86, 15, GREEN, GREEN_SOFT, true, 34) +
    T(110, 166, 'mỗi 10 giây', 'every 10 s', { size: 22, weight: 800, fill: RED }) + T(290, 166, 'mỗi 15 giây', 'every 15 s', { size: 22, weight: 800, fill: GREEN }) +
    T(200, 94, '?', '?', { size: 40, weight: 800, fill: INK }), 220);

  var picConnect4060 = card([[40, 10, 48, RED, '#fee2e2'], [60, 15, 114, GREEN, '#dcfce7']].map(function (r) {
    return num(60, r[2] + 8, r[0] + ' =', 24, r[3]) + bead(136, r[2], 4, r[4], r[3]) + num(176, r[2] + 8, '·', 28, INK) +
      '<circle class="bead" cx="220" cy="' + r[2] + '" r="21" fill="#ffedd5" stroke="' + GOLD_DARK + '" stroke-width="3" stroke-dasharray="5 4"/>' + num(220, r[2] + 8, r[1], 23, INK) +
      num(268, r[2] + 9, '?', 26, r[3]);
  }).join('') + T(200, 176, 'ƯCLN(40, 60) là 4?', 'Is GCD(40, 60) really 4?', { size: 23, weight: 800, fill: INK }), 214);

  /* Summary map: the Venn of 18 and 27 in the middle, GCD and LCM below. */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 576" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="576" rx="16" fill="#f8fafc"/>';
    s += venn('gcd') + T(200, 196, '9 · 54 = 18 · 27', '9 · 54 = 18 · 27', { size: 23, weight: 800, fill: PURPLE });
    s += '<rect x="8" y="212" width="384" height="170" rx="16" fill="#fef3c7" stroke="' + GOLD_DARK + '" stroke-width="3"/>' +
      T(200, 242, 'ƯCLN(18, 27) = 9', 'GCD(18, 27) = 9', { size: 24, weight: 800, fill: GOLD_DARK }) +
      T(200, 294, 'thừa số chung, mũ nhỏ nhất', 'common factors, smallest powers', { size: 22, weight: 700, fill: INK }) +
      T(200, 344, 'rút gọn: 18/27 = 2/3', 'simplify: 18/27 = 2/3', { size: 22, weight: 800, fill: GOLD_DARK });
    s += '<rect x="8" y="394" width="384" height="170" rx="16" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' +
      T(200, 424, 'BCNN(18, 27) = 54', 'LCM(18, 27) = 54', { size: 24, weight: 800, fill: BLUE }) +
      T(200, 476, 'chung và riêng, mũ lớn nhất', 'all prime factors, largest powers', { size: 22, weight: 700, fill: INK }) +
      T(200, 526, 'quy đồng: 1/18 + 1/27 = 5/54', 'adding: 1/18 + 1/27 = 5/54', { size: 22, weight: 800, fill: BLUE });
    return s + '</svg>';
  })();

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  KL.registerLesson({
    id: 'm6-gcd-lcm',
    version: 4,
    minutes: 30,
    summary: q('Hai dây đèn nháy mỗi 10 giây và mỗi 15 giây. Bao lâu thì chúng lại nháy cùng lúc? Con sẽ tìm bằng bội chung, và chia đều bằng ước chung.', 'Two strings of lights blink every 10 and every 15 seconds. When do they blink together again? Use common multiples to find out, and common divisors to share equally.'),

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
        scenario: q('Trên cây thông có hai dây đèn. Dây đỏ cứ 10 giây nháy một lần, dây xanh cứ 15 giây. Vừa rồi hai dây nháy cùng lúc.', 'A tree has two strings of lights. The red one blinks every 10 seconds, the green one every 15 seconds. They just blinked at the same moment.'),
        figure: { svg: picHook, alt: q('Đèn đỏ nháy mỗi 10 giây, đèn xanh nháy mỗi 15 giây.', 'A red lamp blinks every 10 seconds, a green lamp every 15 seconds.') },
        prompt: q('Sau ít nhất bao nhiêu giây hai dây lại nháy cùng lúc?', 'After how many seconds, at the least, do they blink together again?'),
        options: [
          { text: q('150 giây, vì 10 · 15 = 150', '150 seconds, because 10 · 15 = 150') },
          { text: q('30 giây', '30 seconds') },
          { text: q('25 giây, vì 10 + 15 = 25', '25 seconds, because 10 + 15 = 25') },
          { text: q('5 giây', '5 seconds') }
        ],
        answer: 1,
        reveal: q('30 giây. Đèn đỏ nháy ở giây 10, 20, 30. Đèn xanh nháy ở giây 15, 30. Giây 30 là lần đầu trùng nhau.\n150 cũng trùng, nhưng muộn hơn nhiều. Số 30 gọi là bội chung nhỏ nhất của 10 và 15.', '30 seconds. The red lamp blinks at 10, 20, 30. The green lamp blinks at 15, 30. Second 30 is the first time they meet.\n150 also works, but much later. The number 30 is the least common multiple of 10 and 15.')
      },

      explore: {
        intro: q('Có hai chế độ. **Hai đèn nháy**: bấm từng nhịp và xem khi nào hai đèn cùng sáng. **Cắt hai dải ruy băng**: tìm đoạn dài nhất cắt vừa khít cả hai dải.', 'There are two views. **Two blinking lamps**: step through the blinks and see when both light up. **Cut two ribbons**: find the longest piece that cuts both ribbons exactly.'),
        widget: 'm6-gcd-lcm/two-beats',
        tasks: [
          { id: 'lcm', auto: true, text: q('Chọn đèn 9 và 12, hoặc 6 và 15. Đoán giây đầu tiên hai đèn cùng nháy rồi bấm “Nhịp tiếp theo” để kiểm chứng.', 'Choose lamps 9 and 12, or 6 and 15. Predict the first second they blink together, then press “Next blink” to check.') },
          { id: 'coprime', auto: true, text: q('Chọn đèn 5 và 8, hoặc 3 và 11: hai số chỉ có ước chung là 1. Đoán rồi kiểm chứng. Giây cùng nháy liên quan gì với hai số ấy?', 'Choose lamps 5 and 8, or 3 and 11: their only common divisor is 1. Predict, then check. How is the shared second related to the two numbers?') },
          { id: 'gcd', auto: true, text: q('Ở chế độ ruy băng, đoán đoạn dài nhất cắt vừa khít cả hai dải, rồi cắt để kiểm chứng.', 'In the ribbon view, predict the longest piece that fits both ribbons, then cut to check.') },
          { id: 'factors', auto: true, text: q('Cũng ở chế độ ruy băng, mở “Cách tính bằng thừa số nguyên tố” và chọn cách viết đúng của ƯCLN.', 'Still in the ribbon view, open “Use prime factors” and choose the right way to write the GCD.') }
        ]
      },

      why: {
        blocks: [
          { type: 'chain', title: q('Đoạn dài nhất cắt vừa khít cả hai dải', 'The longest piece that cuts both ribbons'), items: [
            { svg: picCut3, alt: q('Dải 18 cm cắt thành 6 đoạn 3 cm, dải 27 cm cắt thành 9 đoạn 3 cm. Cả hai vừa khít.', 'An 18 cm ribbon cut into 6 pieces of 3 cm and a 27 cm ribbon into 9 pieces of 3 cm. Both fit.'),
              text: q('Đoạn 3 cm cắt vừa khít cả hai dải, vì 3 là ước của 18 và cũng là ước của 27.', 'Pieces of 3 cm fit both ribbons, because 3 divides 18 and also divides 27.') },
            { svg: picCut2, alt: q('Đoạn 2 cm: dải 18 cm được 9 đoạn, dải 27 cm được 13 đoạn và thừa 1 cm.', 'Pieces of 2 cm: the 18 cm ribbon gives 9 pieces, the 27 cm ribbon gives 13 pieces and 1 cm left.'),
              text: q('Đoạn 2 cm thì dải 27 cm thừa 1 cm. 2 là ước của 18 nhưng không là ước của 27.', 'With 2 cm pieces, the 27 cm ribbon has 1 cm left. 2 divides 18 but not 27.') },
            { svg: picLists, alt: q('Ước của 18: 1, 2, 3, 6, 9, 18. Ước của 27: 1, 3, 9, 27. Chung: 1, 3, 9.', 'Divisors of 18: 1, 2, 3, 6, 9, 18. Divisors of 27: 1, 3, 9, 27. Common: 1, 3, 9.'),
              text: q('Các số vừa là ước của 18, vừa là ước của 27 gọi là **ước chung**.', 'Numbers that divide both 18 and 27 are their **common divisors**.') },
            { svg: picGcd9, alt: q('Đoạn 9 cm: dải 18 cm được 2 đoạn, dải 27 cm được 3 đoạn. ƯCLN(18, 27) = 9.', 'Pieces of 9 cm: 2 pieces from 18 cm, 3 pieces from 27 cm. GCD(18, 27) = 9.'),
              text: q('Ước chung lớn nhất là 9, nên đoạn dài nhất là 9 cm. Ta viết **ƯCLN(18, 27) = 9**.', 'The greatest common divisor is 9, so the longest piece is 9 cm. We write **GCD(18, 27) = 9**.') }
          ] },
          { type: 'text', text: q('**ƯC(a, b)** là tập hợp các ước chung của a và b. **ƯCLN(a, b)** chỉ là một số: số lớn nhất trong tập hợp đó.', '**The common divisors of a and b** form a set. **GCD(a, b)** is just one number: the largest in that set.') },
          { type: 'check', question: { id: 'c-rope', type: 'mcq',
            prompt: q('Hai sợi dây dài 12 m và 16 m. Cắt cả hai thành các đoạn bằng nhau, không thừa. Mỗi đoạn dài nhất là bao nhiêu?', 'Two ropes are 12 m and 16 m long. Cut both into equal pieces with nothing left. What is the longest piece?'),
            options: [
              { text: q('4 m', '4 m'), correct: true, feedback: q('Đúng. 12 : 4 = 3 và 16 : 4 = 4, vừa khít. Không số nào lớn hơn 4 là ước của cả 12 và 16.', 'Right. 12 ÷ 4 = 3 and 16 ÷ 4 = 4, both exact. No number bigger than 4 divides both 12 and 16.') },
              { text: q('2 m', '2 m'), feedback: q('2 m vừa khít cả hai. Còn đoạn nào dài hơn cũng vừa khít không?', '2 m fits both. Is there a longer piece that also fits both?') },
              { text: q('48 m', '48 m'), feedback: q('48 m dài hơn cả hai sợi dây, không cắt ra được.', '48 m is longer than both ropes, so it cannot be cut from them.') }
            ],
            explain: q('Đoạn dài nhất cắt vừa khít cả hai là ƯCLN của 12 và 16, tức 4 m.', 'The longest piece that fits both is the GCD of 12 and 16, namely 4 m.') } },
          { type: 'chain', title: q('Khi nào hai đèn lại cùng nháy?', 'When do the two lamps blink together again?'), items: [
            { svg: picRed, alt: q('Trục thời gian 0 đến 60 giây. Đèn đỏ nháy ở 0, 10, 20, 30, 40, 50, 60.', 'Time line from 0 to 60 seconds. The red lamp blinks at 0, 10, 20, 30, 40, 50, 60.'),
              text: q('Đèn đỏ nháy ở giây 10, 20, 30… Đó là các **bội** của 10.', 'The red lamp blinks at 10, 20, 30... These are the **multiples** of 10.') },
            { svg: picGreen, alt: q('Đèn xanh nháy ở 0, 15, 30, 45, 60.', 'The green lamp blinks at 0, 15, 30, 45, 60.'),
              text: q('Đèn xanh nháy ở các bội của 15: giây 15, 30, 45, 60…', 'The green lamp blinks at the multiples of 15: 15, 30, 45, 60...') },
            { svg: picBoth, alt: q('Hai hàng chấm trùng nhau ở giây 0, 30 và 60.', 'The two rows of dots meet at seconds 0, 30 and 60.'),
              text: q('Hai đèn cùng nháy ở các số vừa là bội của 10, vừa là bội của 15: **bội chung**.', 'Both blink at numbers that are multiples of 10 and of 15: the **common multiples**.') },
            { svg: picLcm, alt: q('Lần đầu trùng nhau (khác 0) là giây 30. BCNN(10, 15) = 30.', 'The first meeting after 0 is at second 30. LCM(10, 15) = 30.'),
              text: q('Số nhỏ nhất khác 0 trong các bội chung là 30. Ta viết **BCNN(10, 15) = 30**.', 'The smallest common multiple other than 0 is 30. We write **LCM(10, 15) = 30**.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“BCNN(a, b) luôn bằng a · b.”** Không đúng: BCNN(10, 15) = 30, nhỏ hơn 10 · 15 = 150. Chỉ khi ƯCLN(a, b) = 1, ví dụ 5 và 7, thì BCNN mới bằng a · b.', '**“LCM(a, b) is always a · b.”** Not true: LCM(10, 15) = 30, less than 10 · 15 = 150. Only when GCD(a, b) = 1, like 5 and 7, is the LCM equal to a · b.') },
          { type: 'check', question: { id: 'c-lamp', type: 'mcq',
            prompt: q('Đèn A nháy mỗi 6 giây, đèn B mỗi 8 giây. Chúng vừa nháy cùng lúc. Sau ít nhất bao nhiêu giây lại cùng nháy?', 'Lamp A blinks every 6 s, lamp B every 8 s. They just blinked together. After how many seconds, at the least, do they blink together again?'),
            options: [
              { text: q('24 giây', '24 seconds'), correct: true, feedback: q('Bội của 6: 6, 12, 18, 24. Bội của 8: 8, 16, 24. Lần đầu trùng là 24.', 'Multiples of 6: 6, 12, 18, 24. Multiples of 8: 8, 16, 24. They first meet at 24.') },
              { text: q('48 giây', '48 seconds'), feedback: q('48 = 6 · 8 là bội chung. Trước đó hai đèn đã gặp nhau lần nào chưa? Con viết dãy bội của 8.', '48 = 6 · 8 is a common multiple. Did the lamps meet before that? List the multiples of 8.') },
              { text: q('2 giây', '2 seconds'), feedback: q('Ở giây 2 chưa đèn nào nháy.', 'At second 2 neither lamp blinks.') }
            ],
            explain: q('Chờ hai việc lặp lại trùng nhau sớm nhất thì tìm BCNN: với 6 và 8, hai đèn gặp nhau lần đầu ở giây thứ 24.', 'To find when two repeating things first meet again, find the LCM: for 6 and 8 they first meet at second 24.') } },
          { type: 'chain', title: q('Tìm nhanh bằng thừa số nguyên tố', 'A quick way with prime factors'), items: [
            { svg: picBeads, alt: q('18 là ba hạt 2, 3, 3. 27 là ba hạt 3, 3, 3.', '18 is three beads 2, 3, 3. 27 is three beads 3, 3, 3.'),
              text: q('Phân tích mỗi số ra thừa số nguyên tố, như ở bài trước: 18 = 2 · 3² và 27 = 3³.', 'Write each number as a product of primes, as in the last lesson: 18 = 2 · 3² and 27 = 3³.') },
            { svg: picVennGcd, alt: q('Hai vòng tròn 18 và 27. Phần chung có hai hạt 3, tô vàng. ƯCLN = 9.', 'Two circles, 18 and 27. The shared part holds two beads 3, in gold. GCD = 9.'),
              text: q('ƯCLN lấy các thừa số **chung**, mỗi thừa số với **số mũ nhỏ nhất**: 3² = 9.', 'The GCD takes the **common** factors, each with its **smallest power**: 3² = 9.') },
            { svg: picVennLcm, alt: q('Cả hai vòng tô vàng: các hạt 2, 3, 3, 3. BCNN = 54.', 'Both circles in gold: beads 2, 3, 3, 3. LCM = 54.'),
              text: q('BCNN lấy các thừa số **chung và riêng**, mỗi thừa số với **số mũ lớn nhất**: 2 · 3³ = 54.', 'The LCM takes the factors **in either number**, each with its **largest power**: 2 · 3³ = 54.') },
            { svg: picProduct, alt: q('9 · 54 = 486 và 18 · 27 = 486.', '9 · 54 = 486 and 18 · 27 = 486.'),
              text: q('Kiểm tra: ƯCLN · BCNN = 9 · 54 = 486, đúng bằng 18 · 27.', 'Check: GCD · LCM = 9 · 54 = 486, exactly 18 · 27.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“ƯCLN phải có đủ mọi thừa số nguyên tố.”** Sai: 27 không có thừa số 2, nên 2 không thể nằm trong ƯCLN(18, 27). Chỉ lấy thừa số có ở cả hai số.', '**“The GCD must contain every prime factor.”** Wrong: 27 has no factor 2, so 2 cannot be in GCD(18, 27). Take only factors found in both numbers.') },
          { type: 'check', question: { id: 'c-factors', type: 'mcq',
            prompt: q('Biết 20 = 2² · 5 và 30 = 2 · 3 · 5. ƯCLN(20, 30) bằng bao nhiêu?', 'Given 20 = 2² · 5 and 30 = 2 · 3 · 5. What is GCD(20, 30)?'),
            options: [
              { text: q('2 · 5 = 10', '2 · 5 = 10'), correct: true, feedback: q('Thừa số chung là 2 và 5, lấy số mũ nhỏ nhất: 2 · 5 = 10.', 'The common factors are 2 and 5, with their smallest powers: 2 · 5 = 10.') },
              { text: q('2² · 5 = 20', '2² · 5 = 20'), feedback: q('Con đã lấy số mũ lớn nhất của 2. Nhưng 30 không chia hết cho 20, nên 20 không là ước chung.', 'You took the largest power of 2. But 30 is not divisible by 20, so 20 is not a common divisor.') },
              { text: q('2² · 3 · 5 = 60', '2² · 3 · 5 = 60'), feedback: q('60 là BCNN: lấy cả thừa số riêng 3 và số mũ lớn nhất. ƯCLN chỉ lấy thừa số chung.', '60 is the LCM: it takes the extra factor 3 and the largest powers. The GCD takes only common factors.') }
            ],
            explain: q('ƯCLN: thừa số chung, số mũ nhỏ nhất. BCNN: thừa số chung và riêng, số mũ lớn nhất.', 'GCD: common factors, smallest powers. LCM: all the factors, largest powers.') } },
          { type: 'chain', title: q('ƯCLN và BCNN giúp làm phân số', 'GCD and LCM help with fractions'), items: [
            { svg: picSimplify, alt: q('Thanh 18/27 và thanh 2/3 dài bằng nhau, phần tô bằng nhau.', 'An 18/27 bar and a 2/3 bar of the same length, with the same part shaded.'),
              text: q('Chia cả tử và mẫu của 18/27 cho ƯCLN(18, 27) = 9, ta được ngay 2/3.', 'Divide the top and bottom of 18/27 by GCD(18, 27) = 9 and you get 2/3 at once.') },
            { svg: picCoprime, alt: q('Ước của 2 là 1, 2. Ước của 3 là 1, 3. Chỉ chung số 1.', 'The divisors of 2 are 1, 2. The divisors of 3 are 1, 3. Only 1 is shared.'),
              text: q('ƯCLN(2, 3) = 1: 2 và 3 là hai số nguyên tố cùng nhau, nên 2/3 là phân số tối giản.', 'GCD(2, 3) = 1: 2 and 3 are coprime, so 2/3 is in simplest form.') },
            { svg: picCommonDen, alt: q('1/10 bằng 3/30, 1/15 bằng 2/30, cộng lại được 5/30.', '1/10 equals 3/30, 1/15 equals 2/30, together 5/30.'),
              text: q('Muốn cộng 1/10 + 1/15, lấy mẫu chung là BCNN(10, 15) = 30: 3/30 + 2/30 = 5/30.', 'To add 1/10 + 1/15, use the common denominator LCM(10, 15) = 30: 3/30 + 2/30 = 5/30.') }
          ] },
          { type: 'callout', kind: 'tip', text: q('Trường hợp đặc biệt: nếu a chia hết cho b thì ƯCLN(a, b) = b và BCNN(a, b) = a. Ví dụ ƯCLN(7, 21) = 7, BCNN(7, 21) = 21.', 'A special case: if b divides a, then GCD(a, b) = b and LCM(a, b) = a. For example GCD(7, 21) = 7 and LCM(7, 21) = 21.') },
          { type: 'callout', kind: 'real', text: q('Tự hỏi trước khi tính: **đáp số phải là ước hay là bội của các số đã cho?** Tính xong thì thử lại: ước không lớn hơn số nào, bội khác 0 không nhỏ hơn số nào.', 'Ask first: **must the answer be a divisor or a multiple of the given numbers?** Then check: a divisor is never bigger than them, and a nonzero multiple is never smaller.') },
          { type: 'check', question: { id: 'c-which', type: 'mcq',
            prompt: q('Tháng này có 30 ngày. An trực 3 ngày một lần, Bình 4 ngày một lần. Mùng 1 cả hai cùng trực. Sau đó hai bạn còn cùng trực những ngày nào trong tháng?', 'This month has 30 days. An is on duty every 3 days, Binh every 4 days. Both are on duty on the 1st. On which later days this month are both on duty?'),
            options: [
              { text: q('Ngày 13 và ngày 25', 'The 13th and the 25th'), correct: true, feedback: q('Đúng. BCNN(3, 4) = 12. Từ mùng 1 đếm thêm 12 ngày là ngày 13, thêm 12 ngày nữa là ngày 25.', 'Right. LCM(3, 4) = 12. Counting 12 days on from the 1st gives the 13th, then the 25th.') },
              { text: q('Ngày 12 và ngày 24', 'The 12th and the 24th'), feedback: q('Con viết thử lịch của An: 1, 4, 7, 10… Có ngày 12 không?', 'Write out the days for An: 1, 4, 7, 10... Is the 12th there?') },
              { text: q('Ngày 8, 15, 22, 29', 'The 8th, 15th, 22nd, 29th'), feedback: q('Con đã cộng 3 + 4. Lịch của An là 1, 4, 7, 10…, không có ngày 8.', 'You added 3 + 4. The days for An are 1, 4, 7, 10..., with no 8th.') }
            ],
            explain: q('Khoảng cách giữa hai lần cùng trực là bội chung nhỏ nhất. Còn ngày trong lịch thì đếm tiếp từ mùng 1.', 'The gap between shared days is the least common multiple. The date is counted on from the 1st.') } }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ: 18 = 2 · 3 · 3 và 27 = 3 · 3 · 3 trong hai vòng tròn giao nhau. ƯCLN(18, 27) = 9 lấy thừa số chung, số mũ nhỏ nhất để rút gọn 18/27 = 2/3. BCNN(18, 27) = 54 lấy chung và riêng, số mũ lớn nhất để quy đồng 1/18 + 1/27 = 5/54. Giữa: 9 · 54 = 18 · 27.',
            'Map: 18 = 2 · 3 · 3 and 27 = 3 · 3 · 3 in two overlapping circles. GCD(18, 27) = 9 uses common factors with smallest powers to simplify 18/27 = 2/3. LCM(18, 27) = 54 uses all factors with largest powers for 1/18 + 1/27 = 5/54. Middle: 9 · 54 = 18 · 27.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        links: [
          { lesson: 'm6-primes', note: q('Bài Số nguyên tố dạy cách phân tích một số ra thừa số nguyên tố. Bài này dùng chính các phân tích đó để tìm ƯCLN và BCNN.', 'The prime numbers lesson showed how to write a number as a product of primes. This lesson uses those factorisations to find the GCD and the LCM.') }
        ],
        keyPoints: [
          { svg: picGcd9, alt: q('Đoạn 9 cm cắt vừa khít dải 18 cm và dải 27 cm.', 'Pieces of 9 cm fit both the 18 cm and the 27 cm ribbon.'), text: q('ƯCLN: số lớn nhất trong các ước chung.', 'GCD: the biggest of the common divisors.') },
          { svg: picLcm, alt: q('Hai đèn 10 giây và 15 giây trùng nhau lần đầu ở giây 30.', 'Lamps of 10 s and 15 s first meet at second 30.'), text: q('BCNN: bội chung nhỏ nhất khác 0, lần đầu hai nhịp trùng nhau.', 'LCM: the smallest common multiple other than 0, the first meeting.') },
          { svg: picVennGcd, alt: q('Phần chung của hai vòng: 3² = 9.', 'The shared part of the circles: 3² = 9.'), text: q('ƯCLN: thừa số chung, số mũ nhỏ nhất.', 'GCD: common factors, smallest powers.') },
          { svg: picVennLcm, alt: q('Cả hai vòng: 2 · 3³ = 54.', 'Both circles: 2 · 3³ = 54.'), text: q('BCNN: thừa số chung và riêng, số mũ lớn nhất.', 'LCM: all the factors, largest powers.') },
          { svg: picCommonDen, alt: q('1/10 + 1/15 = 3/30 + 2/30 = 5/30.', '1/10 + 1/15 = 3/30 + 2/30 = 5/30.'), text: q('Rút gọn chia cho ƯCLN, quy đồng mẫu dùng BCNN.', 'Simplify with the GCD, find common denominators with the LCM.') }
        ]
      },

      practice: {
        questions: [
          { id: 'p-product', type: 'mcq', kind: 'find-error',
            prompt: q('Lan viết bội của 6: 6; 12; 24; 30; 36. Bội của 9: 9; 18; 27; 36. Lan kết luận BCNN(6, 9) = 36. Lan sai ở đâu?', 'Lan lists multiples of 6: 6, 12, 24, 30, 36, and of 9: 9, 18, 27, 36, then says LCM(6, 9) = 36. What is wrong?'),
            options: [
              { text: q('Viết sót số 18 trong bội của 6', '18 is missing from the 6 list'), correct: true, feedback: q('Đúng. 18 = 6 · 3 = 9 · 2, là bội chung nhỏ hơn 36.', 'Right. 18 = 6 · 3 = 9 · 2 is a common multiple smaller than 36.') },
              { text: q('Không sai, vì 36 là bội chung', 'Nothing: 36 is in both lists'), feedback: q('36 là bội chung thật. Nhưng hai dãy đã viết đủ chưa?', '36 really is a common multiple. But are both lists complete?') },
              { text: q('Phải lấy tích 6 · 9 = 54 mới đúng', 'It should be 6 · 9 = 54'), feedback: q('54 còn lớn hơn 36, nên không thể là số nhỏ nhất.', '54 is even bigger than 36, so it cannot be the smallest.') }
            ],
            explain: q('Bội của 6: 6; 12; 18; … Bội của 9: 9; 18; … BCNN(6, 9) = 18.', 'Multiples of 6: 6, 12, 18, ... Multiples of 9: 9, 18, ... LCM(6, 9) = 18.') },

          { id: 'p-exponent', type: 'mcq', kind: 'find-error',
            prompt: q('Minh tìm ƯCLN(16, 20) như sau: 16 = 2⁴, 20 = 2² · 5, nên lấy 2⁴ = 16. Minh sai ở đâu?', 'Minh finds GCD(16, 20) like this: 16 = 2⁴, 20 = 2² · 5, so take 2⁴ = 16. What is wrong?'),
            options: [
              { text: q('Phải lấy số mũ nhỏ nhất: 2² (là 4)', 'Take the smallest power: 2² (4)'), correct: true, feedback: q('Đúng. 2² có trong cả 16 và 20, còn 2⁴ thì không có trong 20.', 'Right. 2² is inside both 16 and 20, but 2⁴ is not inside 20.') },
              { text: q('Phải lấy thêm số 5: 2⁴ · 5 (là 80)', 'Take the 5 as well: 2⁴ · 5 (80)'), feedback: q('80 lớn hơn cả 16 và 20, nên không thể là ước chung.', '80 is bigger than both 16 and 20, so it cannot be a common divisor.') },
              { text: q('Minh đúng, vì 16 là số nhỏ hơn', 'Minh is right: 16 is the smaller'), feedback: q('Con thử xem 20 có chia hết cho 16 không.', 'Check whether 20 is divisible by 16.') }
            ],
            explain: q('ƯCLN lấy thừa số chung với số mũ nhỏ nhất: ƯCLN(16, 20) = 2² = 4.', 'The GCD takes common factors with the smallest powers: GCD(16, 20) = 2² = 4.') },

          { id: 'p-connect', type: 'mcq', kind: 'connect',
            figure: { svg: picConnect4060, alt: q('Hai dòng hạt thừa số: 40 tách thành 4 nhân 10 và 60 tách thành 4 nhân 15, cạnh 10 và 15 có dấu chấm hỏi, hỏi ƯCLN(40, 60) có đúng là 4 không.', 'Two rows of factor beads: 40 as 4 times 10 and 60 as 4 times 15, with question marks beside 10 and 15, asking if GCD(40, 60) is really 4.') },
            prompt: q('Hà viết 40 = 4 · 10 và 60 = 4 · 15, rồi nói: “Thừa số chung là 4, vậy ƯCLN(40, 60) là 4.” Hà sai ở đâu?', 'Ha writes 40 = 4 · 10 and 60 = 4 · 15, then says: “The common factor is 4, so GCD(40, 60) is 4.” What is wrong?'),
            options: [
              { text: q('Chưa tách hết: 10 và 15 còn chung ước 5', 'Not fully split: 10 and 15 still share 5'), correct: true, feedback: q('Đúng. 40 = 2³ · 5, 60 = 2² · 3 · 5. Thừa số chung là 2² và 5, nên ƯCLN bằng 20.', 'Right. 40 = 2³ · 5, 60 = 2² · 3 · 5. The common factors are 2² and 5, so the GCD is 20.') },
              { text: q('Hà đúng, vì 4 là ước chung của 40 và 60', 'Ha is right: 4 divides both 40 and 60'), feedback: q('4 là một ước chung thật. Nhưng 10 và 15 còn tách tiếp được không?', '4 really is a common divisor. But can 10 and 15 be split further?') },
              { text: q('Phải nhân cả ba số: 4 · 10 · 15 = 600', 'Multiply all three: 4 · 10 · 15 = 600'), feedback: q('600 lớn hơn cả 40 và 60, nên không thể là ước chung.', '600 is bigger than 40 and 60, so it cannot be a common divisor.') }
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
              { text: q('4', '4'), correct: true, feedback: q('24 : 4 = 6 và 36 : 4 = 9, đều chia hết.', '24 ÷ 4 = 6 and 36 ÷ 4 = 9, both exact.') },
              { text: q('6', '6'), correct: true, feedback: q('24 : 6 = 4 và 36 : 6 = 6, đều chia hết.', '24 ÷ 6 = 4 and 36 ÷ 6 = 6, both exact.') },
              { text: q('12', '12'), correct: true, feedback: q('12 là ước của cả 24 và 36. Đây là ƯCLN(24, 36).', '12 divides both 24 and 36. It is GCD(24, 36).') },
              { text: q('8', '8'), feedback: q('8 là ước của 24 nhưng 36 : 8 còn dư 4.', '8 divides 24, but 36 ÷ 8 leaves 4.') },
              { text: q('72', '72'), feedback: q('72 là bội chung của 24 và 36, không phải ước chung.', '72 is a common multiple of 24 and 36, not a common divisor.') }
            ],
            explain: q('ƯCLN của 24 và 36 là 12, nên các ước chung chính là các ước của 12: 1, 2, 3, 4, 6, 12.', 'The GCD of 24 and 36 is 12, so the common divisors are exactly the divisors of 12: 1, 2, 3, 4, 6, 12.') },

          { id: 'p-steps', type: 'order', kind: 'explain',
            prompt: q('Xếp các bước tìm BCNN bằng thừa số nguyên tố theo đúng thứ tự.', 'Put the steps for finding the LCM with prime factors in order.'),
            items: [
              { text: q('Phân tích mỗi số ra thừa số nguyên tố', 'Write each number as a product of primes') },
              { text: q('Chọn các thừa số nguyên tố chung và riêng', 'Pick the prime factors that appear in any of the numbers') },
              { text: q('Mỗi thừa số lấy với số mũ lớn nhất', 'Give each factor its largest power') },
              { text: q('Nhân các thừa số đã chọn, được BCNN', 'Multiply the chosen factors to get the LCM') }
            ],
            wrongFeedback: q('Con hỏi ở mỗi bước: muốn làm bước này thì phải có sẵn gì?', 'Ask at each step: what must already be there before I can do this?'),
            explain: q('Phân tích, chọn chung và riêng, lấy số mũ lớn nhất, nhân lại. Với ƯCLN thì chỉ chọn chung và lấy số mũ nhỏ nhất.', 'Factorise, pick all the factors, take the largest powers, multiply. For the GCD, pick only common ones and take the smallest powers.') },

          { id: 'p-lcm', type: 'numeric', kind: 'compute',
            prompt: q('Tìm BCNN(8, 12).', 'Find LCM(8, 12).'),
            answer: 24, tolerance: 0,
            commonErrors: [
              { value: 96, feedback: q('96 = 8 · 12 là một bội chung, nhưng chưa nhỏ nhất vì 8 và 12 có ước chung 4.', '96 = 8 · 12 is a common multiple, but not the smallest, because 8 and 12 share the divisor 4.') },
              { value: 4, feedback: q('4 là ƯCLN(8, 12). Bội chung phải lớn hơn hoặc bằng cả 8 và 12.', '4 is GCD(8, 12). A common multiple must be at least as big as 8 and 12.') },
              { value: 48, feedback: q('48 là bội chung, nhưng còn bội chung khác nhỏ hơn.', '48 is a common multiple, but there is a smaller one.') }
            ],
            wrongFeedback: q('Con viết lần lượt các bội của 12. Số đầu tiên nào chia hết cho 8?', 'List the multiples of 12 one by one. Which is the first one divisible by 8?'),
            explain: q('8 = 2³, 12 = 2² · 3. Tích 2³ · 3 cho BCNN là 24.', '8 = 2³, 12 = 2² · 3. The product 2³ · 3 gives an LCM of 24.') },

          { id: 'p-denom', type: 'mcq', kind: 'explain',
            prompt: q('Muốn cộng 5/12 + 7/24, mẫu chung nhỏ nhất là bao nhiêu?', 'To add 5/12 + 7/24, what is the smallest common denominator?'),
            options: [
              { text: q('24', '24'), correct: true, feedback: q('Đúng. 24 chia hết cho 12 nên BCNN(12, 24) = 24: 10/24 + 7/24 = 17/24.', 'Right. 24 is divisible by 12, so LCM(12, 24) = 24: 10/24 + 7/24 = 17/24.') },
              { text: q('288', '288'), feedback: q('288 = 12 · 24 dùng được, nhưng chưa nhỏ nhất.', '288 = 12 · 24 works, but it is not the smallest.') },
              { text: q('36', '36'), feedback: q('36 = 12 + 24, mà 36 không chia hết cho 24.', '36 = 12 + 24, and 36 is not divisible by 24.') },
              { text: q('12', '12'), feedback: q('12 là ƯCLN. Mẫu chung phải chia hết cho cả hai mẫu.', '12 is the GCD. A common denominator must be divisible by both.') }
            ],
            explain: q('Mẫu chung là một bội chung của các mẫu. Mẫu chung nhỏ nhất là BCNN của các mẫu.', 'A common denominator is a common multiple of the denominators. The smallest one is their LCM.') }
        ]
      },

      apply: {
        intro: q('Trước mỗi bài, con hỏi: đáp số là ước chung hay bội chung?', 'Before each problem, ask: is the answer a common divisor or a common multiple?'),
        figure: { svg: picWhich,
          alt: q('Hai dải ruy băng cắt đều và hai đèn nháy. Hỏi: ước chung hay bội chung?', 'Two ribbons cut equally and two blinking lamps. Common divisor or common multiple?'),
          caption: q('Mỗi bài dưới đây cần loại nào?', 'Which kind does each problem below need?') },
        questions: [
          { id: 'a-sort', type: 'classify', kind: 'real-world',
            prompt: q('Mỗi bài cần tìm ƯCLN hay BCNN? Xếp vào đúng ô.', 'Does each problem need the GCD or the LCM? Put it in the right box.'),
            buckets: [ { id: 'gcd', label: q('ƯCLN', 'GCD') }, { id: 'lcm', label: q('BCNN', 'LCM') } ],
            items: [
              { text: q('Chia 30 quyển vở và 45 cây bút vào nhiều phần quà nhất, các phần như nhau.', 'Share 30 notebooks and 45 pens into as many equal gift packs as possible.'), bucket: 'gcd', feedback: q('Số phần quà phải là ước của cả 30 và 45, và nhiều nhất: ƯCLN(30, 45) = 15.', 'The number of packs must divide both 30 and 45 and be the largest: GCD(30, 45) = 15.') },
              { text: q('Hai xe buýt cùng xuất bến, xe này 15 phút một chuyến, xe kia 25 phút. Khi nào lại cùng xuất bến?', 'Two buses leave together, one every 15 minutes, the other every 25. When do they leave together again?'), bucket: 'lcm', feedback: q('Chờ hai việc lặp lại trùng nhau: BCNN(15, 25) = 75 phút.', 'Waiting for two repeats to meet: LCM(15, 25) = 75 minutes.') },
              { text: q('Cắt tấm bìa 24 cm × 40 cm thành các hình vuông bằng nhau to nhất, không thừa.', 'Cut a 24 cm × 40 cm card into the biggest equal squares, with nothing left.'), bucket: 'gcd', feedback: q('Cạnh hình vuông phải là ước của cả 24 và 40, lớn nhất: ƯCLN(24, 40) = 8 cm.', 'The side must divide 24 and 40 and be the largest: GCD(24, 40) = 8 cm.') },
              { text: q('Một lớp xếp hàng 8 hay hàng 10 đều vừa đủ. Lớp có ít nhất bao nhiêu bạn?', 'A class fits exactly in rows of 8 or rows of 10. What is the smallest class size?'), bucket: 'lcm', feedback: q('Số bạn là bội của cả 8 và 10, nhỏ nhất khác 0: BCNN(8, 10) = 40.', 'The class size is a multiple of 8 and of 10, the smallest one: LCM(8, 10) = 40.') },
              { text: q('Bé tưới cây 2 ngày một lần, lau bể cá 5 ngày một lần. Sau mấy ngày lại làm cả hai cùng hôm?', 'You water the plants every 2 days and clean the fish tank every 5 days. After how many days do both fall on the same day?'), bucket: 'lcm', feedback: q('Hai việc lặp lại trùng nhau: BCNN(2, 5) = 10 ngày.', 'Two repeating jobs meeting: LCM(2, 5) = 10 days.') },
              { text: q('Rút gọn phân số 20/28 về tối giản.', 'Reduce 20/28 to simplest form.'), bucket: 'gcd', feedback: q('Chia cả tử và mẫu cho ƯCLN(20, 28) = 4: 20/28 = 5/7.', 'Divide top and bottom by GCD(20, 28) = 4: 20/28 = 5/7.') }
            ],
            explain: q('Chia ra đều, lớn nhất (và rút gọn phân số): ƯCLN. Chờ lặp lại cùng lúc, sớm nhất (và tìm mẫu chung): BCNN.', 'Biggest equal split (and simplifying fractions): GCD. Soonest repeat together (and common denominators): LCM.') },

          { id: 'a-gifts', type: 'mcq', kind: 'real-world',
            prompt: q('Có 36 bút chì và 60 cục tẩy, chia hết vào các túi quà. Túi nào cũng có số bút như nhau và số tẩy như nhau. Được nhiều nhất bao nhiêu túi?', '36 pencils and 60 erasers all go into gift bags. Every bag has the same number of pencils and the same number of erasers. What is the most bags?'),
            options: [
              { text: q('12 túi', '12 bags'), correct: true, feedback: q('Đúng. ƯCLN(36, 60) = 12. Mỗi túi có 3 bút chì và 5 cục tẩy.', 'Right. GCD(36, 60) = 12. Each bag holds 3 pencils and 5 erasers.') },
              { text: q('6 túi', '6 bags'), feedback: q('6 túi thì chia đều được, nhưng đã nhiều nhất chưa? Mỗi túi khi ấy có 6 bút và 10 tẩy.', '6 bags work, but is that the most? Each bag would hold 6 pencils and 10 erasers.') },
              { text: q('180 túi', '180 bags'), feedback: q('180 là BCNN. Chỉ có 36 bút chì thì không đủ cho 180 túi.', '180 is the LCM. 36 pencils are not enough for 180 bags.') },
              { text: q('96 túi', '96 bags'), feedback: q('96 = 36 + 60 là tổng số đồ vật, không phải số túi.', '96 = 36 + 60 counts the items, not the bags.') }
            ],
            explain: q('Số túi phải là ước chung của 36 và 60. Nhiều nhất là ƯCLN(36, 60) = 12.', 'The number of bags must be a common divisor of 36 and 60. The most is GCD(36, 60) = 12.') },

          { id: 'a-bus', type: 'numeric', kind: 'real-world',
            prompt: q('Tuyến xe buýt A cứ 12 phút có một chuyến, tuyến B cứ 20 phút. Lúc 7 giờ hai tuyến cùng xuất bến. Sau ít nhất bao nhiêu phút chúng lại cùng xuất bến?', 'Bus route A leaves every 12 minutes, route B every 20 minutes. At 7:00 both leave together. After how many minutes, at the least, do they leave together again?'),
            answer: 60, tolerance: 0, unit: q('phút', 'minutes'),
            commonErrors: [
              { value: 240, feedback: q('240 = 12 · 20 là bội chung nhưng chưa nhỏ nhất, vì 12 và 20 có ước chung 4.', '240 = 12 · 20 is a common multiple but not the smallest, because 12 and 20 share the divisor 4.') },
              { value: 4, feedback: q('4 là ƯCLN(12, 20). Sau 4 phút chưa tuyến nào xuất bến.', '4 is GCD(12, 20). After 4 minutes no bus has left yet.') },
              { value: 32, feedback: q('32 = 12 + 20. Cộng hai số không cho lúc trùng nhau: 32 không chia hết cho 12.', '32 = 12 + 20. Adding does not give a shared time: 32 is not divisible by 12.') }
            ],
            wrongFeedback: q('Con viết lần lượt các bội của 20. Số đầu tiên nào chia hết cho 12?', 'List the multiples of 20 one by one. Which is the first one divisible by 12?'),
            explain: q('12 = 2² · 3, 20 = 2² · 5. BCNN = 2² · 3 · 5 = 60 phút, tức là lúc 8 giờ.', '12 = 2² · 3, 20 = 2² · 5. LCM = 2² · 3 · 5 = 60 minutes, so at 8:00.') },

          { id: 'a-tiles', type: 'mcq', kind: 'real-world',
            prompt: q('Cắt hết tấm bìa 30 cm × 42 cm thành các ô vuông bằng nhau. Có bốn khuôn vuông cạnh 3, 6, 14 và 15 cm. Dùng khuôn nào để ô to nhất mà không thừa bìa?', 'A 30 cm × 42 cm card is cut into equal squares. There are four square cutters: 3, 6, 14 and 15 cm. Which gives the biggest squares with no waste?'),
            options: [
              { text: q('6 cm', '6 cm'), correct: true, feedback: q('Đúng. ƯCLN(30, 42) = 6. Được 5 hàng, mỗi hàng 7 ô.', 'Right. GCD(30, 42) = 6. That gives 5 rows of 7 squares.') },
              { text: q('3 cm', '3 cm'), feedback: q('Khuôn 3 cm vừa khít. Còn khuôn nào to hơn cũng vừa khít không?', 'The 3 cm cutter fits. Is there a bigger one that also fits?') },
              { text: q('15 cm', '15 cm'), feedback: q('30 chia hết cho 15, nhưng 42 : 15 còn dư 12, thừa bìa.', '30 is divisible by 15, but 42 ÷ 15 leaves 12, so card is wasted.') },
              { text: q('14 cm', '14 cm'), feedback: q('42 chia hết cho 14, nhưng 30 : 14 còn dư 2, thừa bìa.', '42 is divisible by 14, but 30 ÷ 14 leaves 2, so card is wasted.') }
            ],
            explain: q('Cạnh ô phải là ước của cả hai cạnh tấm bìa, to nhất là ƯCLN(30, 42) = 6 cm.', 'The square side must divide both sides of the card; the biggest is GCD(30, 42) = 6 cm.') },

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
            back: q('Là số lớn nhất trong các ước chung của a và b. Ví dụ ƯCLN(18, 27) = 9.', 'The biggest of the common divisors of a and b. For example GCD(18, 27) = 9.'),
            figure: { svg: picGcd9, alt: q('Đoạn 9 cm cắt vừa khít dải 18 cm và 27 cm.', 'Pieces of 9 cm fit both the 18 cm and 27 cm ribbons.') } },
          { id: 'lcm-what', front: q('BCNN(a, b) là gì? Cho một ví dụ.', 'What is LCM(a, b)? Give an example.'),
            back: q('Là số nhỏ nhất khác 0 vừa là bội của a, vừa là bội của b. Ví dụ BCNN(10, 15) = 30.', 'The smallest number other than 0 that is a multiple of both a and b. For example LCM(10, 15) = 30.'),
            figure: { svg: picLcm, alt: q('Hai đèn 10 giây và 15 giây gặp nhau lần đầu ở giây 30.', 'Lamps of 10 s and 15 s first meet at second 30.') } },
          { id: 'set-number', front: q('ƯC(a, b) và ƯCLN(a, b) khác nhau thế nào?', 'How are the common divisors of a and b different from GCD(a, b)?'),
            back: q('ƯC(a, b) là một tập hợp, ví dụ ƯC(18, 27) = {1; 3; 9}. ƯCLN(a, b) là một số: 9.', 'The common divisors form a set, like 1, 3, 9 for 18 and 27. GCD(a, b) is one number: 9.') },
          { id: 'powers', front: q('Tìm bằng thừa số nguyên tố: ƯCLN lấy số mũ nào, BCNN lấy số mũ nào?', 'With prime factors: which powers does the GCD take, and the LCM?'),
            back: q('ƯCLN: thừa số chung, số mũ nhỏ nhất. BCNN: thừa số chung và riêng, số mũ lớn nhất.', 'GCD: common factors, smallest powers. LCM: all the factors, largest powers.'),
            figure: { svg: picVennGcd, alt: q('Phần chung của 18 và 27 là 3² = 9.', 'The shared part of 18 and 27 is 3² = 9.') } },
          { id: 'myth-product', front: q('Vì sao BCNN(a, b) không phải lúc nào cũng bằng a · b?', 'Why is LCM(a, b) not always a · b?'),
            back: q('Nếu a, b có ước chung khác 1 thì hai nhịp gặp nhau sớm hơn. BCNN(10, 15) = 30, không phải 150.', 'If a and b share a divisor other than 1, the beats meet sooner. LCM(10, 15) = 30, not 150.') },
          { id: 'divisible', front: q('Nếu a chia hết cho b thì ƯCLN(a, b) và BCNN(a, b) bằng bao nhiêu? Ví dụ?', 'If b divides a, what are GCD(a, b) and LCM(a, b)? Example?'),
            back: q('ƯCLN(a, b) = b và BCNN(a, b) = a. Ví dụ ƯCLN(7, 21) = 7, BCNN(7, 21) = 21.', 'GCD(a, b) = b and LCM(a, b) = a. For example GCD(7, 21) = 7, LCM(7, 21) = 21.') },
          { id: 'coprime', front: q('Hai số nguyên tố cùng nhau là gì? Cho ví dụ hai hợp số như vậy.', 'What are coprime numbers? Give two composite numbers that are coprime.'),
            back: q('Hai số có ƯCLN bằng 1. Ví dụ 8 và 9: cả hai đều là hợp số mà ƯCLN(8, 9) = 1.', 'Two numbers whose GCD is 1. For example 8 and 9: both are composite, yet GCD(8, 9) = 1.') },
          { id: 'word', front: q('Làm sao biết bài toán lời cần ƯCLN hay BCNN?', 'How do you tell whether a word problem needs the GCD or the LCM?'),
            back: q('Hỏi: đáp số phải là ước hay là bội của các số đã cho? Ước chung lớn nhất là ƯCLN, bội chung nhỏ nhất là BCNN.', 'Ask: must the answer be a divisor or a multiple of the given numbers? The greatest common divisor is the GCD, the least common multiple the LCM.') },
          { id: 'product', front: q('ƯCLN(a, b) · BCNN(a, b) bằng gì? Kiểm tra với 18 và 27.', 'What does GCD(a, b) · LCM(a, b) equal? Check with 18 and 27.'),
            back: q('Bằng a · b. 9 · 54 = 486 = 18 · 27.', 'It equals a · b. 9 · 54 = 486 = 18 · 27.') },
          { id: 'link-primes', front: q('Bài Số nguyên tố giúp gì cho bài này?', 'How does the prime numbers lesson help here?'),
            back: q('Phân tích ra thừa số nguyên tố cho ta các thừa số chung và riêng, từ đó tính ngay ƯCLN và BCNN.', 'Writing numbers as products of primes shows the common and other factors, so the GCD and LCM follow at once.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
