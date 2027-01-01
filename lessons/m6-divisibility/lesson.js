/* [Opus] m6-divisibility - Quan hệ chia hết và tính chất; Dấu hiệu chia hết cho 2, 5, 3, 9 (Toán 6 Bài 8–9, Kết nối tri thức).
 * Original text and figures. Notation as SGK: a ⋮ b, a ⋮̸ b, Ư(a), B(a), sets {1; 2; 3}, multiplication "·".
 * Every picture is counted: candies, unit squares and digits drawn match the numbers written next to them. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', MUTED = '#64748b', PURPLE = '#7c3aed', PINK = '#f472b6', PINK_D = '#9d174d', RED = '#dc2626',
    GREEN = '#15803d', BLUE = '#2563eb', ORANGE = '#ea580c';
  var DIV = '⋮', NDIV = '⋮̸';

  function candy(x, y, left, r) {
    return '<circle class="candy' + (left ? ' left' : '') + '" cx="' + x + '" cy="' + y + '" r="' + (r || 11) + '" fill="' + (left ? '#fecaca' : PINK) + '" stroke="' + (left ? RED : PINK_D) + '" stroke-width="2.5"/>';
  }
  function box(x, y, w, h, fill, stroke, rx, dash) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 12) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"' + (dash ? ' stroke-dasharray="8 6"' : '') + '/>';
  }
  /** rows x cols candies, top-left corner (x0, y0), one candy per cell. */
  function grid(x0, y0, rows, cols, cell, r) {
    var s = '';
    for (var i = 0; i < rows; i++) for (var j = 0; j < cols; j++) s += candy(x0 + j * cell + cell / 2, y0 + i * cell + cell / 2, false, r);
    return s;
  }
  /** n unit squares in a row, cut into groups of m (two greens taking turns); the n % m squares that do not fill a group are red.
   *  o.hiLast: colour the last full group orange (the leftovers of two numbers joined into one new group). */
  function strip(x, y, n, m, o) {
    o = o || {};
    var u = o.unit || 9, gap = 6, s = '', full = Math.floor(n / m) * m;
    for (var i = 0; i < n; i++) {
      var g = Math.floor(i / m), xx = x + i * u + g * gap, fill, stroke = '#065f46';
      if (i >= full) { fill = '#fecaca'; stroke = RED; }
      else if (o.hiLast && g === full / m - 1) { fill = '#fed7aa'; stroke = ORANGE; }
      else fill = g % 2 ? '#34d399' : '#a7f3d0';
      s += '<rect class="unit' + (i >= full ? ' rest' : '') + '" x="' + xx + '" y="' + y + '" width="' + (u - 1) + '" height="24" rx="2" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.5"/>';
    }
    return s;
  }
  function stripEnd(x, n, m, u) { return x + n * (u || 9) + Math.floor((n - 1) / m) * 6; }
  /** digit tiles; the tile with index hi is orange (the last digit). */
  function tiles(x, y, digits, size, hi) {
    var s = '';
    digits.forEach(function (d, i) {
      var on = i === hi;
      s += '<rect x="' + (x + i * size + 2) + '" y="' + y + '" width="' + (size - 4) + '" height="' + size + '" rx="8" fill="' + (on ? '#ffedd5' : '#ede9fe') + '" stroke="' + (on ? ORANGE : PURPLE) + '" stroke-width="' + (on ? 4 : 2.5) + '"/>' +
        '<text class="digit" x="' + (x + i * size + size / 2) + '" y="' + (y + size * 0.72) + '" text-anchor="middle" font-size="' + Math.round(size * 0.62) + '" font-weight="900" fill="' + INK + '">' + d + '</text>';
    });
    return s;
  }
  function check(x, y, c) { return '<path d="M' + (x - 10) + ',' + y + ' l7,8 l14,-16" fill="none" stroke="' + (c || GREEN) + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'; }
  /** one label shared by both languages */
  function n(x, y, str, fill, size, anchor) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 24) + '" font-weight="900" fill="' + (fill || INK) + '">' + str + '</text>';
  }
  function ln(x1, y1, x2, y2, c, w) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round"/>'; }
  var BIG = { size: 30, weight: 800, fill: PURPLE };

  /* ---------- hook: 133 books on 3 shelves ---------- */
  var figHook = card(tiles(24, 24, [1, 3, 3], 56, 2) + n(204, 64, DIV + ' 3 ?', PURPLE, 28, 'start') +
    [0, 1, 2].map(function (k) {
      var y = 44 + k * 40, s = '';
      for (var b = 0; b < 7; b++) s += '<rect x="' + (298 + b * 12) + '" y="' + (y - 22 + (b % 3) * 3) + '" width="10" height="' + (22 - (b % 3) * 3) + '" rx="1.5" fill="' + ['#60a5fa', '#f59e0b', '#34d399'][b % 3] + '"/>';
      return s + '<line x1="292" y1="' + (y + 2) + '" x2="388" y2="' + (y + 2) + '" stroke="#92400e" stroke-width="5" stroke-linecap="round"/>';
    }).join('') +
    T(200, 172, '133 cuốn sách, 3 kệ', '133 books, 3 shelves', { size: 23, weight: 800, fill: INK }), 212);

  /* ---------- chain 1: when is a divisible by b ---------- */
  var picRows34 = card(box(22, 14, 176, 132, '#fdf2f8', PINK_D) + grid(30, 20, 3, 4, 40, 13) +
    T(130, 178, '3 hàng, mỗi hàng 4', '3 rows, 4 in each', { size: 23, weight: 700, fill: INK }) +
    T(300, 54, '12 = 4 · 3', '12 = 4 · 3', BIG) +
    T(300, 98, 'không dư', 'no remainder', { size: 23, weight: 800, fill: GREEN }) +
    T(326, 190, '12 ' + DIV + ' 3', '12 ' + DIV + ' 3', { size: 36, weight: 900, fill: GREEN }));
  /* the "not divisible" sign is drawn: a slash over the three dots, big enough to see */
  var picRows5 = card(box(20, 16, 84, 186, '#fdf2f8', PINK_D) + grid(26, 20, 5, 2, 36, 13) +
    box(118, 82, 74, 46, '#fff1f2', RED, 12, true) + candy(138, 105, true, 12) + candy(172, 105, true, 12) +
    n(292, 52, '12 = 2 · 5 + 2', PURPLE, 25) +
    T(292, 98, 'dư 2 viên', '2 left over', { size: 23, weight: 800, fill: RED }) +
    n(262, 182, '12', RED, 32, 'end') + n(284, 182, DIV, RED, 32) + ln(276, 186, 292, 156, RED, 4) + n(306, 182, '5', RED, 32, 'start'), 218);
  var picGroups = card([55, 145, 235, 325].map(function (cx) {
    return box(cx - 38, 16, 76, 62, '#fde68a', '#b45309', 14) + candy(cx - 20, 47, false, 9) + candy(cx, 47, false, 9) + candy(cx + 20, 47, false, 9);
  }).join('') +
    T(200, 108, '4 nhóm, mỗi nhóm 3', '4 groups of 3', { size: 23, weight: 700, fill: MUTED }) +
    T(200, 172, 'a = k · b', 'a = k · b', { size: 34, weight: 900, fill: PURPLE }) +
    T(200, 214, '12 = 4 · 3  →  12 ' + DIV + ' 3', '12 = 4 · 3  →  12 ' + DIV + ' 3', { size: 24, weight: 800, fill: INK }), 228);

  /* ---------- chain 2: divisors and multiples ---------- */
  var picUocBoi = card('<ellipse cx="74" cy="110" rx="62" ry="42" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/>' +
    T(74, 121, '12 ' + DIV + ' 3', '12 ' + DIV + ' 3', { size: 30, weight: 900, fill: INK }) +
    arrow(138, 92, 170, 66, MUTED, 4) + arrow(138, 128, 170, 154, MUTED, 4) +
    T(180, 64, '3 là ước của 12', '3 is a divisor of 12', { size: 23, weight: 800, fill: GREEN, anchor: 'start' }) +
    T(180, 160, '12 là bội của 3', '12 is a multiple of 3', { size: 23, weight: 800, fill: BLUE, anchor: 'start' }));
  var picDivisors12 = card(grid(24, 16, 1, 12, 22, 8) + T(344, 35, '1 · 12', '1 · 12', { size: 22, weight: 800, fill: INK }) +
    grid(24, 56, 2, 6, 22, 8) + T(198, 88, '2 · 6', '2 · 6', { size: 22, weight: 800, fill: INK }) +
    grid(236, 56, 3, 4, 22, 8) + T(358, 98, '3 · 4', '3 · 4', { size: 22, weight: 800, fill: INK }) +
    T(200, 166, 'Ư(12) = {1; 2; 3; 4; 6; 12}', 'divisors of 12: 1, 2, 3, 4, 6, 12', { size: 22, weight: 900, fill: PURPLE }));
  var picMultiples4 = (function () {
    var x0 = 30, u = 8.5, s = '<line x1="22" y1="112" x2="384" y2="112" stroke="' + INK + '" stroke-width="3"/>', k;
    s += '<path d="M378,105 L388,112 L378,119" fill="none" stroke="' + INK + '" stroke-width="3"/>';
    for (k = 0; k <= 40; k++) if (k % 4) s += '<line x1="' + (x0 + k * u) + '" y1="107" x2="' + (x0 + k * u) + '" y2="117" stroke="#94a3b8" stroke-width="1.5"/>';
    for (k = 0; k <= 40; k += 4) {
      var x = x0 + k * u;
      if (k < 40) s += '<path d="M' + (x + 2) + ',104 Q' + (x + 2 * u) + ',76 ' + (x + 4 * u - 2) + ',104" fill="none" stroke="' + BLUE + '" stroke-width="2.5"/>';
      s += '<circle class="mult" cx="' + x + '" cy="112" r="6" fill="' + BLUE + '"/>' +
        '<text x="' + x + '" y="142" text-anchor="middle" font-size="21" font-weight="800" fill="' + INK + '">' + k + '</text>';
    }
    s += T(x0 + 2 * u, 72, '+4', '+4', { size: 23, weight: 800, fill: BLUE });
    s += T(200, 36, '4 · 0, 4 · 1, 4 · 2, 4 · 3, …', '4 · 0, 4 · 1, 4 · 2, 4 · 3, …', { size: 23, weight: 800, fill: INK });
    s += T(200, 184, 'B(4) = {0; 4; 8; 12; …}', 'multiples of 4: 0, 4, 8, 12, …', { size: 22, weight: 900, fill: BLUE });
    return card(s);
  })();

  /* ---------- chain 3: divisibility of a sum (groups of 3) ---------- */
  function sumCard(rows, bottom) {
    var s = '';
    rows.forEach(function (r, i) {
      var y = [22, 70, 128][i];
      s += T(30, y + 19, String(r.n), String(r.n), { size: 23, weight: 800, fill: INK });
      s += strip(56, y, r.n, 3, { hiLast: r.hiLast });
      if (r.label) s += T(stripEnd(56, r.n, 3) + 50, y + 20, r.label, r.label, { size: 22, weight: 900, fill: r.ok ? GREEN : RED });
    });
    s += '<line x1="56" y1="112" x2="384" y2="112" stroke="#cbd5e1" stroke-width="2"/>';
    return card(s + T(200, 198, bottom[0], bottom[0], { size: 26, weight: 900, fill: bottom[1] }));
  }
  var picSumYes = sumCard([{ n: 12, label: '12 ' + DIV + ' 3', ok: true }, { n: 18, label: '18 ' + DIV + ' 3', ok: true }, { n: 30 }], ['(12 + 18) ' + DIV + ' 3', GREEN]);
  var picSumNo = sumCard([{ n: 12, label: '12 ' + DIV + ' 3', ok: true }, { n: 7, label: '7 ' + NDIV + ' 3', ok: false }, { n: 19 }], ['(12 + 7) ' + NDIV + ' 3', RED]);
  var picSumTwo = sumCard([{ n: 7, label: '7 ' + NDIV + ' 3', ok: false }, { n: 5, label: '5 ' + NDIV + ' 3', ok: false }, { n: 12, hiLast: true }], ['(7 + 5) ' + DIV + ' 3', GREEN]);

  /* ---------- chain 4: tests for 2 and 5 ---------- */
  var picTen = card(box(22, 22, 166, 84, '#eff6ff', BLUE) + (function () {
    var s = '';
    for (var i = 0; i < 2; i++) for (var j = 0; j < 5; j++) s += '<circle class="ten-dot" cx="' + (45 + j * 30) + '" cy="' + (46 + i * 36) + '" r="11" fill="#93c5fd" stroke="' + BLUE + '" stroke-width="2.5"/>';
    return s;
  })() +
    T(105, 146, '10 = 2 · 5', '10 = 2 · 5', { size: 26, weight: 900, fill: BLUE }) +
    T(300, 58, '230 = 23 · 10', '230 = 23 · 10', { size: 24, weight: 800, fill: INK }) +
    T(300, 104, '23 chục', '23 tens', { size: 23, weight: 700, fill: MUTED }) +
    T(300, 166, '230 ' + DIV + ' 2', '230 ' + DIV + ' 2', { size: 26, weight: 900, fill: GREEN }) +
    T(300, 204, '230 ' + DIV + ' 5', '230 ' + DIV + ' 5', { size: 26, weight: 900, fill: GREEN }));
  var picSplit = card(T(200, 48, '234 = 230 + 4', '234 = 230 + 4', { size: 32, weight: 900, fill: INK }) +
    box(40, 74, 170, 120, '#f0fdf4', GREEN) + T(125, 112, '230', '230', { size: 30, weight: 900, fill: INK }) +
    T(125, 150, DIV + ' 2, ' + DIV + ' 5', DIV + ' 2, ' + DIV + ' 5', { size: 24, weight: 800, fill: GREEN }) +
    box(240, 74, 120, 120, '#ffedd5', ORANGE) + T(300, 112, '4', '4', { size: 30, weight: 900, fill: ORANGE }) +
    T(300, 148, 'tận cùng', 'last digit', { size: 23, weight: 800, fill: ORANGE }));
  var picDigits = (function () {
    var s = '', x0 = 74, w = 31, d;
    for (d = 0; d <= 9; d++) {
      var x = x0 + d * w, by2 = d % 2 === 0, by5 = d % 5 === 0;
      s += '<rect x="' + x + '" y="14" width="' + (w - 3) + '" height="40" rx="6" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="2"/>' +
        '<text class="digit" x="' + (x + (w - 3) / 2) + '" y="42" text-anchor="middle" font-size="22" font-weight="900" fill="' + INK + '">' + d + '</text>';
      s += '<rect class="' + (by2 ? 'yes2' : 'no2') + '" x="' + x + '" y="64" width="' + (w - 3) + '" height="40" rx="6" fill="' + (by2 ? '#bfdbfe' : '#ffffff') + '" stroke="' + (by2 ? BLUE : '#cbd5e1') + '" stroke-width="2"/>';
      if (by2) s += check(x + 14, 86, BLUE);
      s += '<rect class="' + (by5 ? 'yes5' : 'no5') + '" x="' + x + '" y="114" width="' + (w - 3) + '" height="40" rx="6" fill="' + (by5 ? '#fed7aa' : '#ffffff') + '" stroke="' + (by5 ? ORANGE : '#cbd5e1') + '" stroke-width="2"/>';
      if (by5) s += check(x + 14, 136, ORANGE);
    }
    s += T(38, 92, DIV + ' 2', DIV + ' 2', { size: 24, weight: 900, fill: BLUE }) + T(38, 142, DIV + ' 5', DIV + ' 5', { size: 24, weight: 900, fill: ORANGE });
    s += T(222, 188, 'chữ số tận cùng', 'last digit', { size: 23, weight: 800, fill: MUTED });
    return card(s);
  })();

  /* ---------- chain 5: tests for 9 and 3 ---------- */
  var picNines = card((function () {
    var s = '';
    for (var i = 0; i < 9; i++) s += '<circle class="nine" cx="' + (36 + i * 22) + '" cy="40" r="9" fill="#c4b5fd" stroke="' + PURPLE + '" stroke-width="2"/>';
    return s + '<circle class="one" cx="' + (36 + 9 * 22 + 10) + '" cy="40" r="9" fill="#fecaca" stroke="' + RED + '" stroke-width="2.5"/>';
  })() +
    T(330, 48, '10 = 9 + 1', '10 = 9 + 1', { size: 24, weight: 900, fill: INK }) +
    T(200, 104, '100 = 99 + 1', '100 = 99 + 1', { size: 24, weight: 900, fill: INK }) +
    T(200, 146, '1 000 = 999 + 1', '1 000 = 999 + 1', { size: 24, weight: 900, fill: INK }) +
    T(200, 188, 'chia cho 9 đều dư 1', 'each leaves 1 when divided by 9', { size: 23, weight: 800, fill: RED }));
  var picBreak = card(T(200, 54, '234 = 2 · 100 + 3 · 10 + 4', '234 = 2 · 100 + 3 · 10 + 4', { size: 24, weight: 900, fill: INK }) +
    T(214, 112, '= 2 · 99 + 3 · 9', '= 2 · 99 + 3 · 9', { size: 24, weight: 900, fill: INK, anchor: 'end' }) +
    T(228, 112, '+', '+', { size: 24, weight: 900, fill: INK }) +
    T(242, 112, '(2 + 3 + 4)', '(2 + 3 + 4)', { size: 24, weight: 900, fill: PURPLE, anchor: 'start' }) +
    '<path d="M48,126 L48,134 L212,134 L212,126" fill="none" stroke="' + GREEN + '" stroke-width="3"/>' +
    '<path d="M244,126 L244,134 L380,134 L380,126" fill="none" stroke="' + PURPLE + '" stroke-width="3"/>' +
    T(130, 166, DIV + ' 9', DIV + ' 9', { size: 26, weight: 900, fill: GREEN }) +
    T(296, 166, 'tổng các chữ số', 'digit sum', { size: 23, weight: 800, fill: PURPLE }));
  var picSum9 = card(tiles(28, 14, [2, 3, 4], 46, -1) + arrow(176, 38, 204, 38, MUTED, 4) +
    T(296, 47, '2 + 3 + 4 = 9', '2 + 3 + 4 = 9', { size: 24, weight: 900, fill: PURPLE }) +
    T(200, 94, '234 ' + DIV + ' 9,  234 ' + DIV + ' 3', '234 ' + DIV + ' 9,  234 ' + DIV + ' 3', { size: 24, weight: 900, fill: GREEN }) +
    tiles(28, 116, [1, 4, 3], 46, -1) + arrow(176, 140, 204, 140, MUTED, 4) +
    T(296, 149, '1 + 4 + 3 = 8', '1 + 4 + 3 = 8', { size: 24, weight: 900, fill: PURPLE }) +
    T(200, 199, '143 ' + NDIV + ' 3,  143 ' + NDIV + ' 9', '143 ' + NDIV + ' 3,  143 ' + NDIV + ' 9', { size: 24, weight: 900, fill: RED }));

  /* ---------- practice dv-p-grade3: 17 candies = 4 boxes of 4 + 1 loose ---------- */
  var picRem17 = card([0, 1, 2, 3].map(function (i) {
    var x = 16 + i * 74;
    return box(x, 18, 64, 64, '#fdf2f8', PINK_D) + grid(x + 6, 24, 2, 2, 26, 10);
  }).join('') + box(320, 18, 64, 64, '#fff1f2', RED, 12, true) + candy(352, 50, true, 10) +
    T(160, 116, '4 hộp, mỗi hộp 4 viên', '4 boxes of 4 candies', { size: 23, weight: 800, fill: INK }) +
    T(352, 116, '1 lẻ', '1 loose', { size: 23, weight: 800, fill: RED }) +
    T(200, 178, 'Thêm mấy viên thì đủ hộp?', 'How many more fill a box?', { size: 23, weight: 800, fill: PURPLE }), 218);

  /* ---------- summary map ---------- */
  function band(y, stroke, fill) { return '<rect x="10" y="' + y + '" width="380" height="92" rx="12" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>'; }
  var figMap = card(band(10, PINK_D, '#fdf2f8') + grid(23, 23, 3, 4, 22, 8) + n(162, 64, '12 ' + DIV + ' 3', PURPLE, 25) +
    T(302, 46, 'ước và bội', 'divisor, multiple', { size: 23, weight: 800, fill: PINK_D }) +
    band(112, GREEN, '#f0fdf4') + n(200, 144, 'a ' + DIV + ' m, b ' + DIV + ' m → (a + b) ' + DIV + ' m', GREEN, 24) +
    T(200, 172, 'mọi số hạng đều chia hết', 'every term is divisible', { size: 23, weight: 800, fill: INK }) +
    band(214, ORANGE, '#fff7ed') + n(76, 270, '23<tspan fill="' + ORANGE + '" text-decoration="underline">4</tspan>', INK, 30) +
    T(256, 252, 'cho 2, 5: số tận cùng', 'by 2, 5: last digit', { size: 23, weight: 800, fill: '#c2410c' }) +
    band(316, BLUE, '#eff6ff') + n(84, 370, '2 + 3 + 4', BLUE, 25) +
    T(268, 354, 'cho 3, 9: cộng lại', 'by 3, 9: add digits', { size: 23, weight: 800, fill: BLUE }), 418);

  /* ---------- apply: 36 children ---------- */
  var figTeams = card((function () {
    var s = '';
    for (var i = 0; i < 36; i++) {
      var c = i % 12, r = Math.floor(i / 12), x = 38 + c * 29 + (r % 2) * 8 + Math.round(2 * Math.sin(i * 1.7)), y = 34 + r * 40 + Math.round(4 * Math.cos(i * 2.3));
      s += '<circle class="kid" cx="' + x + '" cy="' + y + '" r="11" fill="#fdba74" stroke="#9a3412" stroke-width="2.5"/>';
    }
    return s;
  })() + T(200, 176, '36 bạn, đội 5 đến 10 bạn', '36 children, teams of 5 to 10', { size: 23, weight: 800, fill: INK }));

  function q(s, en) { return { vi: s, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  KL.registerLesson({
    id: 'm6-divisibility',
    version: 4,
    minutes: 30,
    summary: q('133 tận cùng là 3, vậy có chia hết cho 3 không? Xếp kẹo thành hàng đều để tìm ước, bội và các dấu hiệu chia hết.', '133 ends in 3, so is it divisible by 3? Put candies in equal rows to find divisors, multiples and the divisibility rules.'),

    terms: [
      { vi: 'chia hết', en: 'divisible', note: q('a ⋮ b: có số tự nhiên k để a = k · b (b ≠ 0)', 'a ⋮ b (Vietnamese notation): there is a natural number k with a = k · b (b ≠ 0)') },
      { vi: 'không chia hết', en: 'not divisible', note: q('viết a ⋮̸ b', 'written a ⋮̸ b') },
      { vi: 'ước', en: 'divisor (factor)', note: q('a ⋮ b thì b là ước của a', 'if a ⋮ b, then b is a divisor of a') },
      { vi: 'bội', en: 'multiple', note: q('a ⋮ b thì a là bội của b', 'if a ⋮ b, then a is a multiple of b') },
      { vi: 'Ư(a), B(a)', en: 'set of divisors, set of multiples', note: q('tập hợp các ước của a, tập hợp các bội của a', 'the set of all divisors of a, the set of all multiples of a') },
      { vi: 'số hạng của một tổng', en: 'term of a sum' },
      { vi: 'chữ số tận cùng', en: 'last digit' },
      { vi: 'tổng các chữ số', en: 'digit sum', note: q('234 có tổng các chữ số 2 + 3 + 4 = 9', 'the digit sum of 234 is 2 + 3 + 4 = 9') },
      { vi: 'dấu hiệu chia hết', en: 'divisibility rule' }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Tính chất chia hết của một tổng và bài toán chia đều', en: 'Divisibility of a sum and equal-sharing problems' },
        url: 'https://www.youtube.com/watch?v=7cKydWZ2RuM' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Quan hệ chia hết, cách tìm ước và bội số tự nhiên', en: 'Divisibility relation, factors, and multiples' },
        url: 'https://www.youtube.com/watch?v=N5RyeKGZggs' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-16',
        title: { vi: 'Nhận biết nhanh các số chia hết cho 2, 5, 3 và 9', en: 'Divisibility rules for 2, 5, 3, and 9' },
        url: 'https://www.youtube.com/watch?v=cepURweOq7E' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Ước và bội (tiếng Anh)', 'Factors and multiples (English)'),
        url: search('factors and multiples explained for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Dấu hiệu chia hết (tiếng Anh)', 'Divisibility rules (English)'),
        url: search('divisibility rules 2 3 5 9 why they work') }
    ],

    steps: {
      hook: {
        scenario: q('Thư viện lớp có 133 cuốn sách. Cô muốn xếp đều lên 3 kệ, không thừa cuốn nào.', 'The class library has 133 books. The teacher wants to put the same number on each of 3 shelves, with none left over.'),
        figure: { svg: figHook, alt: q('Số 133 với chữ số tận cùng 3 tô màu cam, dấu hỏi chia hết cho 3, và ba kệ sách.', 'The number 133 with its last digit 3 in orange, a question mark for divisible by 3, and three bookshelves.') },
        prompt: q('Số 133 tận cùng là 3. Xếp đều 133 cuốn lên 3 kệ có được không?', '133 ends in 3. Can 133 books be shared equally on 3 shelves?'),
        options: [
          { text: q('Được, vì 133 tận cùng là 3', 'Yes, because 133 ends in 3') },
          { text: q('Không được, còn thừa 1 cuốn', 'No, 1 book is left over') },
          { text: q('Không được, vì 133 là số lẻ', 'No, because 133 is odd') }
        ],
        answer: 1,
        reveal: q('Không được. 133 = 3 · 44 + 1, còn thừa 1 cuốn. Chữ số tận cùng chỉ giúp xét chia hết cho 2 và cho 5.\nVới 3, ta cộng các chữ số: 1 + 3 + 3 = 7, mà 7 không chia hết cho 3. Số lẻ vẫn có thể chia hết cho 3, như 15.', 'No. 133 = 3 · 44 + 1, so 1 book is left over. The last digit only helps with 2 and 5.\nFor 3 we add the digits: 1 + 3 + 3 = 7, and 7 is not divisible by 3. Odd numbers can still be divisible by 3, like 15.')
      },

      explore: {
        intro: q('Chế độ **Xếp hàng đều**: con chọn số kẹo và số hàng, đoán số dư rồi máy mới xếp. Chế độ **Dấu hiệu chia hết**: con tự nghĩ và gõ một số, máy chỉ chữ số tận cùng và tổng các chữ số.', '**Equal rows**: choose the number of candies and rows and predict what is left over; then the machine lines them up. **Divisibility rules**: think of a number and type it; the machine shows its last digit and its digit sum.'),
        widget: 'm6-divisibility/row-lab',
        tasks: [
          { id: 'all12', auto: true, text: q('Chọn 12 viên kẹo, đoán trước 12 có mấy cách xếp đều (mấy ước), rồi thử hết số hàng từ 1 đến 12 để kiểm chứng.', 'Choose 12 candies, predict how many equal-row ways (divisors) 12 has, then try 1 to 12 rows to check.') },
          { id: 'rest', auto: true, text: q('Chọn một cách xếp còn dư kẹo và đoán trước dư mấy viên. Số dư có nhỏ hơn số hàng không?', 'Choose rows that leave candies over and predict how many. Is it smaller than the number of rows?') },
          { id: 'last3', auto: true, text: q('Ở chế độ Dấu hiệu, gõ một số tận cùng là 3 mà không chia hết cho 3.', 'In Divisibility rules, type a number ending in 3 that is not divisible by 3.') },
          { id: 'by3not9', auto: true, text: q('Tìm một số chia hết cho 3 nhưng không chia hết cho 9.', 'Find a number divisible by 3 but not by 9.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Con xếp 12 viên kẹo thành các hàng bằng nhau. Có lúc xếp vừa khít, có lúc thừa ra vài viên.', 'Put 12 candies in equal rows. Sometimes they fit exactly, sometimes a few are left over.') },
          { type: 'chain', title: q('Khi nào a chia hết cho b?', 'When is a divisible by b?'), items: [
            { svg: picRows34, alt: q('12 viên kẹo xếp 3 hàng, mỗi hàng 4 viên, không dư. 12 = 4 · 3, 12 chia hết cho 3.', '12 candies in 3 rows of 4, nothing left over. 12 = 4 · 3, so 12 is divisible by 3.'),
              text: q('3 hàng, mỗi hàng 4, không dư: 12 = 4 · 3. Ta nói 12 chia hết cho 3, viết 12 ⋮ 3.', '3 rows of 4, nothing left: 12 = 4 · 3. We say 12 is divisible by 3 and write 12 ⋮ 3.') },
            { svg: picRows5, alt: q('12 viên kẹo xếp 5 hàng, mỗi hàng 2 viên, còn dư 2 viên. 12 không chia hết cho 5.', '12 candies in 5 rows of 2, with 2 left over. 12 is not divisible by 5.'),
              text: q('Xếp 5 hàng thì mỗi hàng 2 viên, dư 2. Vậy 12 không chia hết cho 5, viết 12 ⋮̸ 5.', 'With 5 rows there are 2 in each and 2 left over. So 12 is not divisible by 5: 12 ⋮̸ 5.') },
            { svg: picGroups, alt: q('4 túi, mỗi túi 3 viên kẹo. a = k · b, 12 = 4 · 3 nên 12 chia hết cho 3.', '4 bags with 3 candies each. a = k · b; 12 = 4 · 3, so 12 is divisible by 3.'),
              text: q('a ⋮ b khi có số tự nhiên k để a = k · b (b ≠ 0), tức là chia không dư.', 'a ⋮ b when there is a natural number k with a = k · b (b ≠ 0). That is, a ÷ b leaves no remainder.') }
          ] },
          { type: 'chain', title: q('Ước và bội', 'Divisors and multiples'), items: [
            { svg: picUocBoi, alt: q('12 chia hết cho 3 nên 3 là ước của 12 và 12 là bội của 3.', '12 is divisible by 3, so 3 is a divisor of 12 and 12 is a multiple of 3.'),
              text: q('Nếu a ⋮ b thì b là **ước** của a, còn a là **bội** của b.', 'If a ⋮ b, then b is a **divisor** of a and a is a **multiple** of b.') },
            { svg: picDivisors12, alt: q('12 viên kẹo xếp được 1 hàng 12, 2 hàng 6, 3 hàng 4. Ư(12) = {1; 2; 3; 4; 6; 12}.', '12 candies fit as 1 row of 12, 2 rows of 6, 3 rows of 4. The divisors of 12 are 1, 2, 3, 4, 6, 12.'),
              text: q('Tìm ước của 12: chia 12 lần lượt cho 1, 2, 3, …, 12. Số nào chia hết là ước.', 'To find the divisors of 12, divide 12 by 1, 2, 3, …, 12. Each one that leaves no remainder is a divisor.') },
            { svg: picMultiples4, alt: q('Tia số từ 0 đến 40, các bội của 4 là 0, 4, 8, …, 40 được tô xanh, mỗi bước nhảy 4.', 'A number line from 0 to 40 with the multiples of 4 (0, 4, 8, …, 40) marked in blue, jumps of 4.'),
              text: q('Tìm bội của 4: nhân 4 với 0, 1, 2, 3, … Số 0 là bội của mọi số khác 0.', 'To find multiples of 4, multiply 4 by 0, 1, 2, 3, … 0 is a multiple of every nonzero number.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“1 và 12 không phải ước của 12.”** Sai: 12 = 12 · 1 nên 12 ⋮ 1 và 12 ⋮ 12. Mọi số a lớn hơn 1 luôn có ít nhất hai ước là 1 và a.', '**“1 and 12 are not divisors of 12.”** Wrong: 12 = 12 · 1, so 12 ⋮ 1 and 12 ⋮ 12. Every number a greater than 1 has at least two divisors: 1 and a.') },
          { type: 'check', question: { id: 'dv-c-u18', type: 'mcq',
            prompt: q('Tập hợp nào là Ư(18)?', 'Which set is the set of divisors of 18?'),
            options: [
              { text: q('{1; 2; 3; 6; 9; 18}', '{1, 2, 3, 6, 9, 18}'), correct: true, feedback: q('Đúng. Chia 18 cho 1, 2, …, 18, chỉ sáu số này chia hết. Có cả 1 và 18.', 'Right. Dividing 18 by 1, 2, …, 18, only these six leave no remainder, including 1 and 18.') },
              { text: q('{2; 3; 6; 9}', '{2, 3, 6, 9}'), feedback: q('Con thử chia 18 cho 1 và cho chính nó. Có dư không?', 'Try dividing 18 by 1 and by itself. Is anything left over?') },
              { text: q('{1; 2; 3; 6; 9; 18; 36}', '{1, 2, 3, 6, 9, 18, 36}'), feedback: q('36 là bội của 18, không phải ước. Ước của 18 không lớn hơn 18.', '36 is a multiple of 18, not a divisor. A divisor of 18 is never bigger than 18.') }
            ],
            explain: q('Ước của a (a > 1) luôn có 1 và a, và không lớn hơn a.', 'The divisors of a (a > 1) always include 1 and a, and are never bigger than a.') } },
          { type: 'chain', title: q('Khi nào một tổng chia hết?', 'When is a sum divisible?'), items: [
            { svg: picSumYes, alt: q('12 ô là 4 nhóm 3, 18 ô là 6 nhóm 3. Ghép lại 30 ô là 10 nhóm 3, không dư.', '12 squares make 4 groups of 3, 18 squares make 6 groups of 3. Together 30 squares make 10 groups of 3, none left.'),
              text: q('12 và 18 đều xếp đủ nhóm 3. Ghép lại vẫn đủ nhóm 3: (12 + 18) ⋮ 3.', '12 and 18 both split into groups of 3. Joined, they still do: (12 + 18) ⋮ 3.') },
            { svg: picSumNo, alt: q('12 ô là 4 nhóm 3. 7 ô là 2 nhóm 3 và dư 1 ô đỏ. Ghép lại 19 ô vẫn dư 1 ô.', '12 squares make 4 groups of 3. 7 squares make 2 groups of 3 with 1 red square left. Joined, 19 squares still leave 1.'),
              text: q('Chỉ một số hạng không chia hết cho 3, các số còn lại chia hết: tổng không chia hết, (12 + 7) ⋮̸ 3.', 'Only one term is not divisible by 3 and the rest are: the sum is not divisible, (12 + 7) ⋮̸ 3.') },
            { svg: picSumTwo, alt: q('7 ô dư 1, 5 ô dư 2. Ghép lại 1 ô và 2 ô thành một nhóm 3 mới, nên 12 chia hết cho 3.', '7 squares leave 1 and 5 squares leave 2. The 1 and the 2 join into a new group of 3, so 12 is divisible by 3.'),
              text: q('Hai số hạng đều không chia hết thì chưa biết: phần dư 1 và 2 ghép thành nhóm mới, (7 + 5) ⋮ 3.', 'If two terms are not divisible, we cannot tell yet: leftovers 1 and 2 make a new group, (7 + 5) ⋮ 3.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Tổng chia hết cho 3 thì từng số hạng chia hết cho 3.”** Sai: 7 + 5 = 12 chia hết cho 3, mà 7 và 5 đều không chia hết cho 3.', '**“If a sum is divisible by 3, every term is.”** Wrong: 7 + 5 = 12 is divisible by 3, but neither 7 nor 5 is.') },
          { type: 'callout', kind: 'tip', text: q('Với tích cũng vậy: một thừa số chia hết cho m thì cả tích chia hết cho m. Ví dụ 35 ⋮ 5 nên (12 · 35) ⋮ 5.', 'Products work too: if one factor is divisible by m, the whole product is. For example 35 ⋮ 5, so (12 · 35) ⋮ 5.') },
          { type: 'chain', title: q('Vì sao chỉ cần xem chữ số tận cùng để xét chia hết cho 2, cho 5?', 'Why does the last digit decide divisibility by 2 and by 5?'), items: [
            { svg: picTen, alt: q('10 chấm xếp 2 hàng 5. 10 = 2 · 5. 230 = 23 · 10 nên 230 chia hết cho 2 và cho 5.', '10 dots in 2 rows of 5. 10 = 2 · 5. 230 = 23 · 10, so 230 is divisible by 2 and by 5.'),
              text: q('10 = 2 · 5, nên số tròn chục nào cũng chia hết cho 2 và cho 5.', '10 = 2 · 5, so every multiple of ten is divisible by 2 and by 5.') },
            { svg: picSplit, alt: q('234 = 230 + 4. Phần 230 chia hết cho 2 và 5. Phần 4 là chữ số tận cùng.', '234 = 230 + 4. The 230 part is divisible by 2 and 5. The 4 is the last digit.'),
              text: q('Tách 234 = 230 + 4. Phần 230 luôn chia hết, nên chỉ chữ số tận cùng 4 quyết định.', 'Split 234 = 230 + 4. The 230 part is always divisible, so only the last digit 4 decides.') },
            { svg: picDigits, alt: q('Bảng chữ số tận cùng 0 đến 9. Chia hết cho 2: 0, 2, 4, 6, 8. Chia hết cho 5: 0 và 5.', 'Table of last digits 0 to 9. Divisible by 2: 0, 2, 4, 6, 8. Divisible by 5: 0 and 5.'),
              text: q('Tận cùng là 0, 2, 4, 6, 8 thì chia hết cho 2. Tận cùng là 0 hoặc 5 thì chia hết cho 5.', 'Ending in 0, 2, 4, 6, 8: divisible by 2. Ending in 0 or 5: divisible by 5.') }
          ] },
          { type: 'chain', title: q('Vì sao cộng các chữ số để xét chia hết cho 9, cho 3?', 'Why add the digits to test for 9 and 3?'), items: [
            { svg: picNines, alt: q('10 chấm là 9 chấm tím và 1 chấm đỏ. 10 = 9 + 1, 100 = 99 + 1, 1 000 = 999 + 1.', '10 dots are 9 purple dots and 1 red dot. 10 = 9 + 1, 100 = 99 + 1, 1 000 = 999 + 1.'),
              text: q('Mỗi chục là 9 + 1, mỗi trăm là 99 + 1: chia cho 9 đều dư đúng 1.', 'Each ten is 9 + 1, each hundred is 99 + 1: dividing by 9 leaves exactly 1.') },
            { svg: picBreak, alt: q('234 = 2 · 99 + 3 · 9 + (2 + 3 + 4). Phần đầu chia hết cho 9, phần sau là tổng các chữ số.', '234 = 2 · 99 + 3 · 9 + (2 + 3 + 4). The first part is divisible by 9, the second is the digit sum.'),
              text: q('Vậy 234 bằng một số chia hết cho 9 cộng với tổng các chữ số 2 + 3 + 4.', 'So 234 is a multiple of 9 plus its digit sum 2 + 3 + 4.') },
            { svg: picSum9, alt: q('234 có tổng các chữ số 9 nên chia hết cho 9 và cho 3. 143 có tổng các chữ số 8 nên không chia hết cho 3, không chia hết cho 9.', '234 has digit sum 9, so it is divisible by 9 and by 3. 143 has digit sum 8, so it is divisible by neither.'),
              text: q('Tổng các chữ số chia hết cho 9 (cho 3) thì số đó chia hết cho 9 (cho 3), và ngược lại.', 'If the digit sum is divisible by 9 (by 3), the number is too, and the other way round.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Tận cùng là 3 thì chia hết cho 3.”** Sai: 13, 23, 53 đều không chia hết cho 3. Chữ số tận cùng chỉ dùng cho 2 và 5. Với 3 và 9, con cộng các chữ số.', '**“Ending in 3 means divisible by 3.”** Wrong: 13, 23 and 53 are not. The last digit only works for 2 and 5. For 3 and 9, add the digits.') },
          { type: 'callout', kind: 'myth', text: q('**“Chia hết cho 3 thì chia hết cho 9.”** Sai: 12 ⋮ 3 mà 12 ⋮̸ 9. Chiều ngược lại thì đúng: số chia hết cho 9 thì chia hết cho 3, vì 9 = 3 · 3.', '**“Divisible by 3 means divisible by 9.”** Wrong: 12 ⋮ 3 but 12 ⋮̸ 9. The other way is true: a number divisible by 9 is divisible by 3, because 9 = 3 · 3.') },
          { type: 'check', question: { id: 'dv-c-4302', type: 'mcq',
            prompt: q('Số 4 302 chia hết cho những số nào trong các số 2, 3, 5, 9?', 'Which of 2, 3, 5, 9 divide 4 302?'),
            options: [
              { text: q('2, 3 và 9', '2, 3 and 9'), correct: true, feedback: q('Đúng. Tận cùng là 2 nên chia hết cho 2, không chia hết cho 5. Tổng 4 + 3 + 0 + 2 = 9 nên chia hết cho 9 và cho 3.', 'Right. It ends in 2: divisible by 2, not by 5. Digit sum 4 + 3 + 0 + 2 = 9: divisible by 9 and by 3.') },
              { text: q('Chỉ có 2', 'Only 2'), feedback: q('Con mới xem chữ số tận cùng. Với 3 và 9 còn phải làm gì?', 'You only used the last digit. What else is needed for 3 and 9?') },
              { text: q('Chỉ 2 và 3', 'Only 2 and 3'), feedback: q('Con cộng lại các chữ số rồi xét tổng ấy với từng số.', 'Add the digits again and test that sum with each number.') }
            ],
            explain: q('2 và 5: xem chữ số tận cùng. 3 và 9: cộng các chữ số.', '2 and 5: look at the last digit. 3 and 9: add the digits.') } }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Bốn hàng. 12 kẹo xếp 3 hàng 4: 3 là ước, 12 là bội. a ⋮ m và b ⋮ m thì (a + b) ⋮ m. Cho 2, 5: xem chữ số tận cùng của 234. Cho 3, 9: cộng 2 + 3 + 4.', 'Four rows. 12 candies in 3 rows of 4: 3 is a divisor, 12 is a multiple. If a ⋮ m and b ⋮ m, then (a + b) ⋮ m. By 2 and 5: the last digit of 234. By 3 and 9: add 2 + 3 + 4.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        links: [
          { lesson: 'm3-mul-div', note: q('Lớp 3 con đã học phép chia có dư. Chia hết là khi số dư bằng 0.', 'In grade 3 you learned division with remainders. Divisible means the remainder is 0.') },
          { lesson: 'm6-primes', note: q('Bài sau dùng ước để tìm số nguyên tố: số chỉ có hai ước là 1 và chính nó.', 'The next lesson uses divisors to find prime numbers: numbers with exactly two divisors, 1 and themselves.') }
        ],
        keyPoints: [
          { svg: picRows34, alt: q('12 kẹo xếp 3 hàng 4, không dư.', '12 candies in 3 rows of 4, none left.'), text: q('a ⋮ b khi a = k · b, chia không dư.', 'a ⋮ b when a = k · b: no remainder.') },
          { svg: picDivisors12, alt: q('Các cách xếp 12 kẹo và Ư(12).', 'The ways to arrange 12 candies and the divisors of 12.'), text: q('Số a khác 0 luôn có ước 1 và a.', 'A nonzero number a always has divisors 1 and a.') },
          { svg: picMultiples4, alt: q('Các bội của 4 trên tia số.', 'Multiples of 4 on a number line.'), text: q('Bội của 4: nhân 4 với 0, 1, 2, 3, …', 'Multiples of 4: 4 times 0, 1, 2, 3, …') },
          { svg: picSumYes, alt: q('12 và 18 đều chia hết cho 3, tổng 30 cũng chia hết cho 3.', '12 and 18 are divisible by 3, and so is their sum 30.'), text: q('Mọi số hạng chia hết cho m thì tổng chia hết cho m.', 'If every term is divisible by m, so is the sum.') },
          { svg: picDigits, alt: q('Bảng chữ số tận cùng cho 2 và 5.', 'Table of last digits for 2 and 5.'), text: q('Chia hết cho 2, cho 5: xem chữ số tận cùng.', 'By 2 and by 5: look at the last digit.') },
          { svg: picSum9, alt: q('234 có tổng chữ số 9, 143 có tổng chữ số 8.', '234 has digit sum 9; 143 has digit sum 8.'), text: q('Chia hết cho 3, cho 9: cộng các chữ số.', 'By 3 and by 9: add the digits.') }
        ]
      },

      practice: {
        questions: [
          { id: 'dv-p-u20', type: 'classify', kind: 'explain',
            prompt: q('Số nào là ước của 20?', 'Which numbers are divisors of 20?'),
            buckets: [ { id: 'yes', label: q('Là ước của 20', 'Divisor of 20') }, { id: 'no', label: q('Không phải ước của 20', 'Not a divisor of 20') } ],
            items: [
              { text: q('1', '1'), bucket: 'yes', feedback: q('20 = 20 · 1, nên 1 là ước của 20. Số 1 là ước của mọi số.', '20 = 20 · 1, so 1 is a divisor of 20. 1 divides every number.') },
              { text: q('4', '4'), bucket: 'yes', feedback: q('20 = 5 · 4, không dư. 4 là ước của 20.', '20 = 5 · 4, no remainder. 4 is a divisor of 20.') },
              { text: q('5', '5'), bucket: 'yes', feedback: q('20 = 4 · 5. 5 là ước của 20.', '20 = 4 · 5. 5 is a divisor of 20.') },
              { text: q('20', '20'), bucket: 'yes', feedback: q('20 = 1 · 20. Số nào cũng là ước của chính nó.', '20 = 1 · 20. Every number is a divisor of itself.') },
              { text: q('3', '3'), bucket: 'no', feedback: q('20 = 3 · 6 + 2, còn dư 2. 3 không phải ước của 20.', '20 = 3 · 6 + 2, with 2 left. 3 is not a divisor of 20.') },
              { text: q('8', '8'), bucket: 'no', feedback: q('20 = 8 · 2 + 4, còn dư 4. 8 không phải ước của 20.', '20 = 8 · 2 + 4, with 4 left. 8 is not a divisor of 20.') },
              { text: q('40', '40'), bucket: 'no', feedback: q('40 = 20 · 2, nên 40 là bội của 20, không phải ước. Ước không lớn hơn 20.', '40 = 20 · 2, so 40 is a multiple of 20, not a divisor. No divisor is bigger than 20.') }
            ],
            explain: q('Ư(20) = {1; 2; 4; 5; 10; 20}. Đừng nhầm ước với bội.', 'The divisors of 20 are 1, 2, 4, 5, 10, 20. Do not mix up divisors and multiples.') },

          { id: 'dv-p-349', type: 'mcq', kind: 'find-error',
            prompt: q('Lan nói: “3 + 4 + 9 = 16, mà 16 chia hết cho 2, nên 349 chia hết cho 2.” Lan sai ở đâu?', 'Lan says: “3 + 4 + 9 = 16 and 16 is divisible by 2, so 349 is divisible by 2.” What is wrong?'),
            options: [
              { text: q('Xét cho 2 phải xem chữ số tận cùng', 'For 2, look at the last digit'), correct: true, feedback: q('Đúng. 349 tận cùng là 9 nên không chia hết cho 2. Cộng các chữ số chỉ dùng cho 3 và 9.', 'Right. 349 ends in 9, so it is not divisible by 2. Adding digits works only for 3 and 9.') },
              { text: q('Lan cộng sai, tổng phải là 17 mới đúng', 'The digit sum should be 17'), feedback: q('3 + 4 + 9 = 16, Lan cộng đúng. Con xem lại cách Lan dùng tổng ấy.', '3 + 4 + 9 = 16, so the sum is right. Look at how Lan uses it.') },
              { text: q('Lan không sai, vì tổng 16 là số chẵn', 'Nothing, as 16 is an even sum'), feedback: q('349 : 2 = 174 (dư 1). Vậy tổng chẵn chưa đủ để kết luận.', '349 ÷ 2 = 174 (remainder 1). So an even sum is not enough to conclude.') }
            ],
            explain: q('Chia hết cho 2, cho 5: xem chữ số tận cùng. Chia hết cho 3, cho 9: cộng các chữ số.', 'By 2 and 5: look at the last digit. By 3 and 9: add the digits.') },

          { id: 'dv-p-sum5', type: 'mcq', kind: 'what-if',
            prompt: q('Biết 35 ⋮ 5 và 20 ⋮ 5. Nếu thêm số hạng 3 thì tổng 35 + 20 + 3 có chia hết cho 5 không?', 'We know 35 ⋮ 5 and 20 ⋮ 5. If we add the term 3, is 35 + 20 + 3 divisible by 5?'),
            options: [
              { text: q('Không, chỉ có số 3 không chia hết cho 5', 'No, only the 3 is not divisible by 5'), correct: true, feedback: q('Đúng. 35 và 20 chia hết cho 5, riêng 3 thì không, nên tổng 58 không chia hết cho 5.', 'Right. 35 and 20 are divisible by 5 but 3 is not, so the sum 58 is not either.') },
              { text: q('Có, vì hai số hạng 35 và 20 đều chia hết', 'Yes, both 35 and 20 are divisible by 5'), feedback: q('Hai số hạng chia hết thì chưa đủ. Số 3 ghép được vào nhóm 5 nào không?', 'Two divisible terms are not enough. Can the 3 join any group of 5?') },
              { text: q('Chưa biết, phải cộng ra 58 rồi mới xét', 'Unsure until we add up to 58 and test'), feedback: q('Cộng ra cũng được, nhưng không cần. Con xét riêng từng số hạng.', 'Adding works but is not needed. Look at each term on its own.') }
            ],
            explain: q('Có đúng một số hạng không chia hết cho m, các số hạng còn lại chia hết, thì tổng không chia hết cho m.', 'If exactly one term is not divisible by m and the rest are, the sum is not divisible by m.') },

          { id: 'dv-p-twonot', type: 'mcq', kind: 'explain',
            prompt: q('Minh nói: “Hai số đều không chia hết cho 4 thì tổng của chúng cũng không chia hết cho 4.” Có đúng không?', 'Minh says: “If two numbers are both not divisible by 4, their sum is not divisible by 4 either.” Is that true?'),
            options: [
              { text: q('Sai, ví dụ 6 + 10 = 16 ⋮ 4', 'False: 6 + 10 = 16 ⋮ 4'), correct: true, feedback: q('Đúng. 6 và 10 đều dư 2, hai phần dư ghép thành 4. Một ví dụ như vậy đủ bác câu nói.', 'Right. 6 and 10 both leave 2, and the leftovers make 4. One such example is enough.') },
              { text: q('Sai, ví dụ 8 + 12 = 20 ⋮ 4', 'False: 8 + 12 = 20 ⋮ 4'), feedback: q('8 và 12 đều chia hết cho 4. Minh nói về hai số không chia hết cho 4.', '8 and 12 are both divisible by 4. Minh talks about numbers that are not.') },
              { text: q('Đúng, ví dụ 5 + 6 = 11 ⋮̸ 4', 'True: 5 + 6 = 11 ⋮̸ 4'), feedback: q('Một ví dụ khớp chưa đủ để nói lúc nào cũng đúng. Con thử thêm vài cặp số.', 'One example that fits does not make it always true. Try a few more pairs.') }
            ],
            explain: q('Khi có từ hai số hạng không chia hết trở lên, phải tính mới biết tổng có chia hết hay không.', 'With two or more terms not divisible, you must work it out to know.') },

          { id: 'dv-p-39', type: 'classify', kind: 'explain',
            prompt: q('Xếp mỗi số vào đúng ô.', 'Put each number in the right box.'),
            buckets: [ { id: 'nine', label: q('Chia hết cho 9', 'Divisible by 9') }, { id: 'three', label: q('Chia hết cho 3, không chia hết cho 9', 'Divisible by 3, not by 9') }, { id: 'none', label: q('Không chia hết cho 3', 'Not divisible by 3') } ],
            items: [
              { text: q('405', '405'), bucket: 'nine', feedback: q('4 + 0 + 5 = 9, chia hết cho 9 (nên cũng chia hết cho 3).', '4 + 0 + 5 = 9, divisible by 9 (so also by 3).') },
              { text: q('738', '738'), bucket: 'nine', feedback: q('7 + 3 + 8 = 18, chia hết cho 9.', '7 + 3 + 8 = 18, divisible by 9.') },
              { text: q('123', '123'), bucket: 'three', feedback: q('1 + 2 + 3 = 6: chia hết cho 3, không chia hết cho 9.', '1 + 2 + 3 = 6: divisible by 3, not by 9.') },
              { text: q('1 002', '1 002'), bucket: 'three', feedback: q('1 + 0 + 0 + 2 = 3: chia hết cho 3, không chia hết cho 9.', '1 + 0 + 0 + 2 = 3: divisible by 3, not by 9.') },
              { text: q('233', '233'), bucket: 'none', feedback: q('2 + 3 + 3 = 8, không chia hết cho 3. Tận cùng là 3 không có nghĩa gì ở đây.', '2 + 3 + 3 = 8, not divisible by 3. Ending in 3 means nothing here.') },
              { text: q('1 001', '1 001'), bucket: 'none', feedback: q('1 + 0 + 0 + 1 = 2, không chia hết cho 3.', '1 + 0 + 0 + 1 = 2, not divisible by 3.') }
            ],
            explain: q('Cộng các chữ số. Tổng chia hết cho 9 thì số chia hết cho 9; tổng chỉ chia hết cho 3 thì số chỉ chia hết cho 3.', 'Add the digits. If the sum is divisible by 9, so is the number; if the sum is only divisible by 3, so is the number.') },

          { id: 'dv-p-mult6', type: 'numeric', kind: 'compute',
            prompt: q('Có bao nhiêu bội của 6 nhỏ hơn 40 (kể cả số 0)?', 'How many multiples of 6 are less than 40 (including 0)?'),
            answer: 7, tolerance: 0,
            commonErrors: [
              { value: 6, feedback: q('Con quên số 0. 0 = 6 · 0 nên 0 cũng là bội của 6.', 'You forgot 0. 0 = 6 · 0, so 0 is a multiple of 6 too.') },
              { value: 8, feedback: q('6 · 7 = 42 đã lớn hơn 40, không tính.', '6 · 7 = 42 is already more than 40, so it does not count.') }
            ],
            wrongFeedback: q('Nhân 6 lần lượt với 0, 1, 2, 3, … và dừng khi kết quả vượt 40.', 'Multiply 6 by 0, 1, 2, 3, … and stop when the result goes past 40.'),
            explain: q('Các bội của 6 nhỏ hơn 40 là 0; 6; 12; 18; 24; 30; 36. Có 7 số.', 'The multiples of 6 below 40 are 0, 6, 12, 18, 24, 30, 36: 7 numbers.') },

          { id: 'dv-p-25x', type: 'numeric', kind: 'compute',
            prompt: q('Số 25* (chữ số * ở hàng đơn vị) chia hết cho cả 2 và 9. Chữ số * là mấy?', 'The number 25* (* is the ones digit) is divisible by both 2 and 9. What is the digit *?'),
            answer: 2, tolerance: 0,
            commonErrors: [
              { value: 0, feedback: q('250 chia hết cho 2, nhưng 2 + 5 + 0 = 7 không chia hết cho 9.', '250 is divisible by 2, but 2 + 5 + 0 = 7 is not divisible by 9.') },
              { value: 4, feedback: q('254 chia hết cho 2, nhưng 2 + 5 + 4 = 11 không chia hết cho 9.', '254 is divisible by 2, but 2 + 5 + 4 = 11 is not divisible by 9.') }
            ],
            wrongFeedback: q('Chia hết cho 9: 2 + 5 + * phải chia hết cho 9. Chia hết cho 2: * phải chẵn.', 'For 9: 2 + 5 + * must be divisible by 9. For 2: * must be even.'),
            explain: q('2 + 5 + * chia hết cho 9 thì * = 2 (tổng bằng 9). 2 chẵn, nên 252 chia hết cho cả 2 và 9.', '2 + 5 + * divisible by 9 gives * = 2 (sum 9). 2 is even, so 252 is divisible by both 2 and 9.') },

          { id: 'dv-p-grade3', type: 'mcq', kind: 'connect',
            figure: { svg: picRem17, alt: q('4 hộp, mỗi hộp 4 viên kẹo, và 1 viên kẹo lẻ. Hỏi thêm mấy viên thì đủ hộp.', '4 boxes of 4 candies and 1 loose candy. How many more fill a box?') },
            prompt: q('Ở lớp 3 con đã biết 17 : 4 = 4 (dư 1). Có 17 viên kẹo, hộp nào cũng phải đủ 4 viên. Cần thêm ít nhất mấy viên để không viên nào lẻ?', 'In grade 3 you learned 17 ÷ 4 = 4 remainder 1. There are 17 candies and every box must hold exactly 4. What is the fewest to add so none is loose?'),
            options: [
              { text: q('3 viên, để đủ thêm một hộp nữa', '3, to fill up one more box'), correct: true, feedback: q('Đúng. 1 viên lẻ thêm 3 viên thành một hộp: 17 + 3 = 20 = 4 · 5.', 'Right. 1 loose candy plus 3 fills a box: 17 + 3 = 20 = 4 · 5.') },
              { text: q('1 viên, bằng đúng số viên dư', '1, the same as the remainder'), feedback: q('17 + 1 = 18 = 4 · 4 + 2, vẫn còn viên lẻ.', '17 + 1 = 18 = 4 · 4 + 2, so some are still loose.') },
              { text: q('4 viên, bằng số viên một hộp', '4, the number in one box'), feedback: q('17 + 4 = 21 = 4 · 5 + 1, vẫn dư 1 viên như lúc đầu.', '17 + 4 = 21 = 4 · 5 + 1, still 1 loose, just as before.') }
            ],
            explain: q('Dư 1 thì thiếu 4 − 1 = 3 viên nữa mới đủ một nhóm 4.', 'With 1 left over, 4 − 1 = 3 more complete a group of 4.') }
        ]
      },

      apply: {
        intro: q('Chia đội, đóng gói, đếm tiền: hỏi “có chia đều được không?” là hỏi về chia hết.', 'Making teams, packing, counting money: “can it be shared equally?” is a question about divisibility.'),
        figure: { svg: figTeams,
          alt: q('36 bạn đứng lộn xộn, cần chia thành các đội bằng nhau, mỗi đội từ 5 đến 10 bạn.', '36 children standing around, to be split into equal teams of 5 to 10.'),
          caption: q('36 bạn chia đội bằng nhau.', '36 children in equal teams.') },
        questions: [
          { id: 'dv-a-teams', type: 'mcq', kind: 'real-world',
            prompt: q('36 bạn chia thành các đội có số bạn bằng nhau, mỗi đội từ 5 đến 10 bạn. Mỗi đội có thể có mấy bạn?', '36 children split into teams of equal size, with 5 to 10 in each team. How many can be in each team?'),
            options: [
              { text: q('Mỗi đội 6 bạn hoặc 9 bạn', 'Teams of 6 or 9 children'), correct: true, feedback: q('Đúng. Ư(36) = {1; 2; 3; 4; 6; 9; 12; 18; 36}. Trong khoảng 5 đến 10 chỉ có 6 và 9: 6 đội 6 bạn hoặc 4 đội 9 bạn.', 'Right. The divisors of 36 are 1, 2, 3, 4, 6, 9, 12, 18, 36. Only 6 and 9 are between 5 and 10: 6 teams of 6 or 4 teams of 9.') },
              { text: q('Mỗi đội 6, 8 hoặc 9 bạn', 'Teams of 6, 8 or 9 children'), feedback: q('36 = 8 · 4 + 4. Chia đội 8 thì còn thừa 4 bạn.', '36 = 8 · 4 + 4. Teams of 8 leave 4 children out.') },
              { text: q('Mỗi đội chỉ có thể 6 bạn', 'Only teams of 6 children'), feedback: q('Đội 6 bạn thì được. Con thử tiếp các số khác từ 5 đến 10.', 'Teams of 6 work. Now try the other sizes from 5 to 10.') }
            ],
            explain: q('Số bạn mỗi đội phải là ước của 36. Tìm hết ước rồi chọn số hợp điều kiện.', 'The team size must be a divisor of 36. List all divisors, then pick the ones that fit.') },
          { id: 'dv-a-pack9', type: 'mcq', kind: 'real-world',
            prompt: q('Giả sử cửa hàng có 3 708 viên kẹo, đóng vào các gói 9 viên. Có thừa viên nào không?', 'Suppose a shop has 3 708 candies to pack in bags of 9. Will any be left over?'),
            options: [
              { text: q('Không thừa, vì 3 + 7 + 0 + 8 = 18 ⋮ 9', 'None left, as 3 + 7 + 0 + 8 = 18 ⋮ 9'), correct: true, feedback: q('Đúng. Tổng các chữ số chia hết cho 9 nên 3 708 ⋮ 9: đóng vừa đủ 412 gói.', 'Right. The digit sum is divisible by 9, so 3 708 ⋮ 9: exactly 412 bags.') },
              { text: q('Có thừa, vì tận cùng là 8, không phải 9', 'Some left, as it ends in 8 and not in 9'), feedback: q('Chữ số tận cùng không cho biết chia hết cho 9. Con dùng dấu hiệu khác.', 'The last digit does not tell about 9. Use another test.') },
              { text: q('Chưa biết, phải đặt tính chia mới rõ', 'Unknown until we do the long division'), feedback: q('Chia ra cũng được, nhưng có dấu hiệu cho biết ngay. Con nhớ lại dấu hiệu cho 9.', 'Dividing works, but a test tells you at once. Recall the test for 9.') }
            ],
            explain: q('Đóng gói 9 viên không thừa khi số kẹo chia hết cho 9: cộng các chữ số để kiểm tra.', 'Bags of 9 come out exactly when the number is divisible by 9: add the digits to check.') },
          { id: 'dv-a-money', type: 'mcq', kind: 'real-world',
            prompt: q('Giả sử mỗi bạn góp đúng 5 nghìn đồng. Lớp trưởng đếm được 132 nghìn đồng. Có thể đếm đúng không?', 'Suppose each child gives exactly 5 thousand dong. The class monitor counts 132 thousand dong. Can the count be right?'),
            options: [
              { text: q('Không, vì 132 không chia hết cho 5', 'No, 132 is not divisible by 5'), correct: true, feedback: q('Đúng. Tổng tiền phải là bội của 5 nghìn. 132 tận cùng là 2, không chia hết cho 5, nên đã đếm sai.', 'Right. The total must be a multiple of 5 thousand. 132 ends in 2, not divisible by 5, so the count is wrong.') },
              { text: q('Có, vì 132 là số chẵn, chia hết cho 2', 'Yes, 132 is even, divisible by 2'), feedback: q('Mỗi bạn góp 5 nghìn. Con cần xét chia hết cho số nào?', 'Each child gives 5 thousand. Which number should you test for?') },
              { text: q('Có, vì 1 + 3 + 2 = 6 chia hết cho 3', 'Yes, as 1 + 3 + 2 = 6 ⋮ 3'), feedback: q('Tổng các chữ số cho biết về 3 và 9. Tiền góp ở đây là các tờ 5 nghìn.', 'The digit sum tells about 3 and 9. The money here comes in lots of 5 thousand.') }
            ],
            explain: q('Chọn đúng dấu hiệu: 2 và 5 xem chữ số tận cùng, 3 và 9 cộng các chữ số.', 'Pick the right rule: 2 and 5 use the last digit, 3 and 9 use the digit sum.') }
        ],
        mission: q('Con lấy 24 hạt đậu (hoặc cúc áo) và xếp thành các hàng bằng nhau. Tìm hết các cách xếp không thừa hạt nào, rồi viết Ư(24).', 'Take 24 beans (or buttons) and lay them in equal rows. Find every way with none left over, then write down the divisors of 24.')
      },

      review: {
        cards: [
          { id: 'dv-def', front: q('Khi nào a chia hết cho b?', 'When is a divisible by b?'),
            back: q('Khi có số tự nhiên k để a = k · b (b ≠ 0). Ví dụ 12 = 4 · 3 nên 12 ⋮ 3.', 'When there is a natural number k with a = k · b (b ≠ 0). For example 12 = 4 · 3, so 12 ⋮ 3.'),
            figure: { svg: picRows34, alt: q('12 kẹo xếp 3 hàng 4, không dư.', '12 candies in 3 rows of 4, none left.') } },
          { id: 'dv-uoc-boi', front: q('12 ⋮ 3 cho ta biết gì về ước và bội?', 'What does 12 ⋮ 3 tell us about divisors and multiples?'),
            back: q('3 là ước của 12, còn 12 là bội của 3.', '3 is a divisor of 12, and 12 is a multiple of 3.'),
            figure: { svg: picUocBoi, alt: q('12 ⋮ 3: 3 là ước của 12, 12 là bội của 3.', '12 ⋮ 3: 3 is a divisor of 12, 12 is a multiple of 3.') } },
          { id: 'dv-find-u', front: q('Tìm Ư(18) như thế nào?', 'How do you find the divisors of 18?'),
            back: q('Chia 18 lần lượt cho 1, 2, …, 18, số nào chia hết là ước: Ư(18) = {1; 2; 3; 6; 9; 18}.', 'Divide 18 by 1, 2, …, 18; each one that divides exactly is a divisor: 1, 2, 3, 6, 9, 18.') },
          { id: 'dv-find-b', front: q('Tìm các bội của 7 như thế nào?', 'How do you find the multiples of 7?'),
            back: q('Nhân 7 lần lượt với 0, 1, 2, 3, …: B(7) = {0; 7; 14; 21; …}.', 'Multiply 7 by 0, 1, 2, 3, …: 0, 7, 14, 21, …') },
          { id: 'dv-sum-myth', front: q('Tổng chia hết cho 3 thì từng số hạng có chắc chia hết cho 3 không?', 'If a sum is divisible by 3, must every term be?'),
            back: q('Không chắc. 7 + 5 = 12 ⋮ 3, nhưng 7 ⋮̸ 3 và 5 ⋮̸ 3.', 'No. 7 + 5 = 12 ⋮ 3, but 7 ⋮̸ 3 and 5 ⋮̸ 3.'),
            figure: { svg: picSumTwo, alt: q('7 dư 1, 5 dư 2, ghép lại thành 12 chia hết cho 3.', '7 leaves 1, 5 leaves 2, together 12 is divisible by 3.') } },
          { id: 'dv-last-digit', front: q('Vì sao chỉ cần xem chữ số tận cùng để xét chia hết cho 2, cho 5?', 'Why does only the last digit matter for 2 and 5?'),
            back: q('Phần tròn chục là bội của 10 = 2 · 5 nên luôn chia hết. Chỉ còn chữ số tận cùng quyết định.', 'The tens part is a multiple of 10 = 2 · 5, so it is always divisible. Only the last digit is left to decide.') },
          { id: 'dv-digit-sum', front: q('Vì sao cộng các chữ số để xét chia hết cho 9?', 'Why add the digits to test for 9?'),
            back: q('10 = 9 + 1, 100 = 99 + 1, nên mỗi số bằng một số chia hết cho 9 cộng với tổng các chữ số của nó.', '10 = 9 + 1 and 100 = 99 + 1, so every number is a multiple of 9 plus its digit sum.'),
            figure: { svg: picBreak, alt: q('234 = 2 · 99 + 3 · 9 + (2 + 3 + 4).', '234 = 2 · 99 + 3 · 9 + (2 + 3 + 4).') } },
          { id: 'dv-3-9', front: q('Chia hết cho 3 có chắc chia hết cho 9 không? Cho ví dụ.', 'Does divisible by 3 mean divisible by 9? Give an example.'),
            back: q('Không. 12 ⋮ 3 mà 12 ⋮̸ 9. Ngược lại, số chia hết cho 9 thì chắc chắn chia hết cho 3.', 'No. 12 ⋮ 3 but 12 ⋮̸ 9. The other way round, a number divisible by 9 is always divisible by 3.') },
          { id: 'dv-last3', front: q('133 tận cùng là 3. Có chia hết cho 3 không?', '133 ends in 3. Is it divisible by 3?'),
            back: q('Không. 1 + 3 + 3 = 7 không chia hết cho 3. Chữ số tận cùng chỉ dùng cho 2 và 5.', 'No. 1 + 3 + 3 = 7 is not divisible by 3. The last digit is only for 2 and 5.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
