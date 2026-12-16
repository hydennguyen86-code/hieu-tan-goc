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
  var BIG = { size: 30, weight: 800, fill: PURPLE };

  /* ---------- hook: 133 books on 3 shelves ---------- */
  var figHook = card(tiles(40, 40, [1, 3, 3], 50, 2) + T(250, 84, DIV + ' 3 ?', DIV + ' 3 ?', { size: 38, weight: 900, fill: PURPLE }) +
    [0, 1, 2].map(function (k) {
      var y = 40 + k * 34, s = '<line x1="300" y1="' + (y + 26) + '" x2="384" y2="' + (y + 26) + '" stroke="#92400e" stroke-width="5" stroke-linecap="round"/>';
      for (var b = 0; b < 7; b++) s += '<rect x="' + (304 + b * 11) + '" y="' + (y + 4 + (b % 3) * 2) + '" width="9" height="' + (20 - (b % 3) * 2) + '" rx="1.5" fill="' + ['#60a5fa', '#f59e0b', '#34d399'][b % 3] + '"/>';
      return s;
    }).join('') +
    T(200, 168, '133 cuốn sách, 3 kệ', '133 books, 3 shelves', { size: 22, weight: 800, fill: INK }));

  /* ---------- chain 1: when is a divisible by b ---------- */
  var picRows34 = card(box(22, 26, 176, 136, '#fdf2f8', PINK_D) + grid(30, 34, 3, 4, 40, 13) +
    T(110, 192, '3 hàng, mỗi hàng 4', '3 rows, 4 in each', { size: 18, weight: 700, fill: INK }) +
    T(300, 66, '12 = 4 · 3', '12 = 4 · 3', BIG) +
    T(300, 112, 'không dư', 'no remainder', { size: 22, weight: 800, fill: GREEN }) +
    T(300, 186, '12 ' + DIV + ' 3', '12 ' + DIV + ' 3', { size: 38, weight: 900, fill: GREEN }));
  var picRows5 = card(box(22, 14, 84, 186, '#fdf2f8', PINK_D) + grid(30, 22, 5, 2, 34, 12) +
    box(124, 74, 76, 50, '#fff1f2', RED, 12, true) + candy(146, 99, true, 12) + candy(178, 99, true, 12) +
    T(162, 150, 'dư', 'left', { size: 18, weight: 800, fill: RED }) +
    T(300, 62, '12 = 2 · 5 + 2', '12 = 2 · 5 + 2', { size: 26, weight: 800, fill: PURPLE }) +
    T(300, 108, 'dư 2', 'remainder 2', { size: 22, weight: 800, fill: RED }) +
    T(300, 186, '12 ' + NDIV + ' 5', '12 ' + NDIV + ' 5', { size: 38, weight: 900, fill: RED }));
  var picGroups = card([55, 145, 235, 325].map(function (cx) {
    return box(cx - 38, 20, 76, 62, '#fde68a', '#b45309', 14) + candy(cx - 20, 51, false, 9) + candy(cx, 51, false, 9) + candy(cx + 20, 51, false, 9);
  }).join('') +
    T(200, 108, '4 nhóm, mỗi nhóm 3', '4 groups of 3', { size: 18, weight: 700, fill: MUTED }) +
    T(200, 166, 'a = k · b', 'a = k · b', { size: 34, weight: 900, fill: PURPLE }) +
    T(200, 206, '12 = 4 · 3  →  12 ' + DIV + ' 3', '12 = 4 · 3  →  12 ' + DIV + ' 3', { size: 24, weight: 800, fill: INK }));

  /* ---------- chain 2: divisors and multiples ---------- */
  var picUocBoi = card('<ellipse cx="86" cy="110" rx="66" ry="42" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/>' +
    T(86, 121, '12 ' + DIV + ' 3', '12 ' + DIV + ' 3', { size: 30, weight: 900, fill: INK }) +
    arrow(156, 92, 190, 66, MUTED, 4) + arrow(156, 128, 190, 154, MUTED, 4) +
    T(200, 64, '3 là ước của 12', '3 is a divisor of 12', { size: 21, weight: 800, fill: GREEN, anchor: 'start' }) +
    T(200, 160, '12 là bội của 3', '12 is a multiple of 3', { size: 21, weight: 800, fill: BLUE, anchor: 'start' }));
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
        '<text x="' + x + '" y="142" text-anchor="middle" font-size="18" font-weight="800" fill="' + INK + '">' + k + '</text>';
    }
    s += T(x0 + 2 * u, 72, '+4', '+4', { size: 18, weight: 800, fill: BLUE });
    s += T(200, 36, '4 · 0, 4 · 1, 4 · 2, 4 · 3, …', '4 · 0, 4 · 1, 4 · 2, 4 · 3, …', { size: 20, weight: 800, fill: INK });
    s += T(200, 184, 'B(4) = {0; 4; 8; 12; …}', 'multiples of 4: 0, 4, 8, 12, …', { size: 22, weight: 900, fill: BLUE });
    return card(s);
  })();

  /* ---------- chain 3: divisibility of a sum (groups of 3) ---------- */
  function sumCard(rows, bottom) {
    var s = '';
    rows.forEach(function (r, i) {
      var y = [22, 70, 128][i];
      s += T(30, y + 19, String(r.n), String(r.n), { size: 20, weight: 800, fill: INK });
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
    T(300, 104, '23 chục', '23 tens', { size: 20, weight: 700, fill: MUTED }) +
    T(300, 166, '230 ' + DIV + ' 2', '230 ' + DIV + ' 2', { size: 26, weight: 900, fill: GREEN }) +
    T(300, 204, '230 ' + DIV + ' 5', '230 ' + DIV + ' 5', { size: 26, weight: 900, fill: GREEN }));
  var picSplit = card(T(200, 48, '234 = 230 + 4', '234 = 230 + 4', { size: 32, weight: 900, fill: INK }) +
    box(40, 74, 170, 120, '#f0fdf4', GREEN) + T(125, 112, '230', '230', { size: 30, weight: 900, fill: INK }) +
    T(125, 150, DIV + ' 2, ' + DIV + ' 5', DIV + ' 2, ' + DIV + ' 5', { size: 24, weight: 800, fill: GREEN }) +
    box(240, 74, 120, 120, '#ffedd5', ORANGE) + T(300, 112, '4', '4', { size: 30, weight: 900, fill: ORANGE }) +
    T(300, 148, 'tận cùng', 'last digit', { size: 20, weight: 800, fill: ORANGE }));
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
    s += T(222, 190, 'chữ số tận cùng', 'last digit', { size: 20, weight: 800, fill: MUTED });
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
    T(200, 188, 'chia cho 9 đều dư 1', 'each leaves 1 when divided by 9', { size: 20, weight: 800, fill: RED }));
  var picBreak = card(T(200, 54, '234 = 2 · 100 + 3 · 10 + 4', '234 = 2 · 100 + 3 · 10 + 4', { size: 24, weight: 900, fill: INK }) +
    T(226, 112, '= 2 · 99 + 3 · 9', '= 2 · 99 + 3 · 9', { size: 24, weight: 900, fill: INK, anchor: 'end' }) +
    T(240, 112, '+', '+', { size: 24, weight: 900, fill: INK }) +
    T(254, 112, '(2 + 3 + 4)', '(2 + 3 + 4)', { size: 24, weight: 900, fill: PURPLE, anchor: 'start' }) +
    '<path d="M64,126 L64,134 L224,134 L224,126" fill="none" stroke="' + GREEN + '" stroke-width="3"/>' +
    '<path d="M256,126 L256,134 L378,134 L378,126" fill="none" stroke="' + PURPLE + '" stroke-width="3"/>' +
    T(144, 166, DIV + ' 9', DIV + ' 9', { size: 26, weight: 900, fill: GREEN }) +
    T(317, 164, 'tổng các chữ số', 'digit sum', { size: 18, weight: 800, fill: PURPLE }));
  var picSum9 = card(tiles(28, 14, [2, 3, 4], 46, -1) + arrow(176, 38, 204, 38, MUTED, 4) +
    T(296, 47, '2 + 3 + 4 = 9', '2 + 3 + 4 = 9', { size: 24, weight: 900, fill: PURPLE }) +
    T(200, 94, '234 ' + DIV + ' 9,  234 ' + DIV + ' 3', '234 ' + DIV + ' 9,  234 ' + DIV + ' 3', { size: 24, weight: 900, fill: GREEN }) +
    tiles(28, 116, [1, 3, 3], 46, -1) + arrow(176, 140, 204, 140, MUTED, 4) +
    T(296, 149, '1 + 3 + 3 = 7', '1 + 3 + 3 = 7', { size: 24, weight: 900, fill: PURPLE }) +
    T(200, 199, '133 ' + NDIV + ' 3,  133 ' + NDIV + ' 9', '133 ' + NDIV + ' 3,  133 ' + NDIV + ' 9', { size: 24, weight: 900, fill: RED }));

  /* ---------- summary map ---------- */
  var figMap = (function () {
    function cell(x, y, inner, title, sub, stroke) {
      return '<rect x="' + x + '" y="' + y + '" width="330" height="230" rx="20" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>' + inner +
        T(x + 165, y + 150, title[0], title[1], { size: 22, weight: 800, fill: INK }) + T(x + 165, y + 200, sub[0], sub[1], { size: 20, weight: 800, fill: stroke });
    }
    var s = '<svg viewBox="0 0 760 520" xmlns="http://www.w3.org/2000/svg"><rect width="760" height="520" fill="#f8fafc"/>';
    s += '<line x1="190" y1="135" x2="570" y2="385" stroke="#cbd5e1" stroke-width="4"/><line x1="570" y1="135" x2="190" y2="385" stroke="#cbd5e1" stroke-width="4"/>';
    s += cell(20, 20, grid(50, 30, 3, 4, 26, 9) + T(250, 70, '12 ' + DIV + ' 3', '12 ' + DIV + ' 3', { size: 30, weight: 900, fill: PURPLE }),
      ['Ước và bội', 'Divisors and multiples'], ['3 là ước, 12 là bội', '3 divides 12, 12 is a multiple'], PURPLE);
    s += cell(410, 20, T(575, 62, 'a ' + DIV + ' m,  b ' + DIV + ' m', 'a ' + DIV + ' m,  b ' + DIV + ' m', { size: 26, weight: 900, fill: INK }) +
      T(575, 108, '→ (a + b) ' + DIV + ' m', '→ (a + b) ' + DIV + ' m', { size: 26, weight: 900, fill: GREEN }),
      ['Chia hết của một tổng', 'Divisibility of a sum'], ['mọi số hạng chia hết', 'every term divisible'], GREEN);
    s += cell(20, 270, tiles(70, 290, [2, 3, 4], 50, 2) + T(270, 312, DIV + ' 2', DIV + ' 2', { size: 26, weight: 900, fill: GREEN }) + T(270, 350, NDIV + ' 5', NDIV + ' 5', { size: 26, weight: 900, fill: RED }),
      ['Chia hết cho 2, cho 5', 'Divisible by 2, by 5'], ['xem chữ số tận cùng', 'look at the last digit'], ORANGE);
    s += cell(410, 270, tiles(436, 290, [2], 48, -1) + tiles(506, 290, [3], 48, -1) + tiles(576, 290, [4], 48, -1) +
      T(495, 324, '+', '+', { size: 26, weight: 900, fill: PURPLE }) + T(565, 324, '+', '+', { size: 26, weight: 900, fill: PURPLE }) +
      T(672, 326, '= 9', '= 9', { size: 30, weight: 900, fill: PURPLE }),
      ['Chia hết cho 3, cho 9', 'Divisible by 3, by 9'], ['cộng các chữ số', 'add the digits'], BLUE);
    s += '<circle cx="380" cy="260" r="54" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="4"/>' + T(380, 271, 'a ' + DIV + ' b', 'a ' + DIV + ' b', { size: 32, weight: 900, fill: '#4c1d95' });
    return s + '</svg>';
  })();

  /* ---------- apply: 36 children ---------- */
  var figTeams = card((function () {
    var s = '';
    for (var i = 0; i < 36; i++) {
      var c = i % 12, r = Math.floor(i / 12), x = 38 + c * 29 + (r % 2) * 8 + Math.round(2 * Math.sin(i * 1.7)), y = 34 + r * 40 + Math.round(4 * Math.cos(i * 2.3));
      s += '<circle class="kid" cx="' + x + '" cy="' + y + '" r="11" fill="#fdba74" stroke="#9a3412" stroke-width="2.5"/>';
    }
    return s;
  })() + T(200, 176, '36 bạn, đội 5 đến 10 bạn', '36 children, teams of 5 to 10', { size: 22, weight: 800, fill: INK }));

  function q(s, en) { return { vi: s, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  KL.registerLesson({
    id: 'm6-divisibility',
    version: 3,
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
        intro: q('Chế độ **Xếp hàng đều**: con chọn số kẹo và số hàng, máy xếp và báo dư mấy viên. Chế độ **Dấu hiệu chia hết**: con gõ một số, máy chỉ chữ số tận cùng và tổng các chữ số.', '**Equal rows**: choose the number of candies and rows; the machine lines them up and shows what is left over. **Divisibility rules**: type a number; the machine shows its last digit and its digit sum.'),
        widget: 'm6-divisibility/row-lab',
        tasks: [
          { id: 'all12', auto: true, text: q('Chọn 12 viên kẹo. Thử số hàng từ 1 đến 12. Số hàng nào xếp đều, không dư? Đó là các ước của 12.', 'Choose 12 candies. Try 1 to 12 rows. Which numbers of rows leave nothing over? Those are the divisors of 12.') },
          { id: 'rest', auto: true, text: q('Chọn một cách xếp còn dư kẹo. Dư mấy viên? Số dư có nhỏ hơn số hàng không?', 'Find a way of arranging that leaves candies over. How many? Is it smaller than the number of rows?') },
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
              text: q('Tìm bội của 4: nhân 4 lần lượt với 0, 1, 2, 3, … Số 0 cũng là bội của 4.', 'To find multiples of 4, multiply 4 by 0, 1, 2, 3, … 0 is a multiple of 4 too.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“1 và 12 không phải ước của 12.”** Sai: 12 = 12 · 1 nên 12 ⋮ 1 và 12 ⋮ 12. Mọi số a lớn hơn 1 luôn có ít nhất hai ước là 1 và a.', '**“1 and 12 are not divisors of 12.”** Wrong: 12 = 12 · 1, so 12 ⋮ 1 and 12 ⋮ 12. Every number a greater than 1 has at least two divisors: 1 and a.') },
          { type: 'check', question: { id: 'dv-c-u18', type: 'mcq',
            prompt: q('Tập hợp nào là Ư(18)?', 'Which set is the set of divisors of 18?'),
            options: [
              { text: q('{1; 2; 3; 6; 9; 18}', '{1, 2, 3, 6, 9, 18}'), correct: true, feedback: q('Đúng. Chia 18 cho 1, 2, …, 18, chỉ sáu số này chia hết. Có cả 1 và 18.', 'Right. Dividing 18 by 1, 2, …, 18, only these six leave no remainder, including 1 and 18.') },
              { text: q('{2; 3; 6; 9}', '{2, 3, 6, 9}'), feedback: q('Thiếu 1 và 18. 18 = 18 · 1 nên 1 và 18 cũng là ước của 18.', '1 and 18 are missing. 18 = 18 · 1, so 1 and 18 are divisors too.') },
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
              text: q('Tách 234 = 230 + 4. Phần 230 luôn chia hết, nên chỉ chữ số tận cùng 4 quyết định.', 'Split 234 = 230 + 4. The 230 part always divides, so only the last digit 4 decides.') },
            { svg: picDigits, alt: q('Bảng chữ số tận cùng 0 đến 9. Chia hết cho 2: 0, 2, 4, 6, 8. Chia hết cho 5: 0 và 5.', 'Table of last digits 0 to 9. Divisible by 2: 0, 2, 4, 6, 8. Divisible by 5: 0 and 5.'),
              text: q('Tận cùng là 0, 2, 4, 6, 8 thì chia hết cho 2. Tận cùng là 0 hoặc 5 thì chia hết cho 5.', 'Ending in 0, 2, 4, 6, 8: divisible by 2. Ending in 0 or 5: divisible by 5.') }
          ] },
          { type: 'chain', title: q('Vì sao cộng các chữ số để xét chia hết cho 9, cho 3?', 'Why add the digits to test for 9 and 3?'), items: [
            { svg: picNines, alt: q('10 chấm là 9 chấm tím và 1 chấm đỏ. 10 = 9 + 1, 100 = 99 + 1, 1 000 = 999 + 1.', '10 dots are 9 purple dots and 1 red dot. 10 = 9 + 1, 100 = 99 + 1, 1 000 = 999 + 1.'),
              text: q('Mỗi chục là 9 + 1, mỗi trăm là 99 + 1: chia cho 9 đều dư đúng 1.', 'Each ten is 9 + 1, each hundred is 99 + 1: dividing by 9 leaves exactly 1.') },
            { svg: picBreak, alt: q('234 = 2 · 99 + 3 · 9 + (2 + 3 + 4). Phần đầu chia hết cho 9, phần sau là tổng các chữ số.', '234 = 2 · 99 + 3 · 9 + (2 + 3 + 4). The first part is divisible by 9, the second is the digit sum.'),
              text: q('Vậy 234 bằng một số chia hết cho 9 cộng với tổng các chữ số 2 + 3 + 4.', 'So 234 is a multiple of 9 plus its digit sum 2 + 3 + 4.') },
            { svg: picSum9, alt: q('234 có tổng các chữ số 9 nên chia hết cho 9 và cho 3. 133 có tổng các chữ số 7 nên không chia hết cho 3, không chia hết cho 9.', '234 has digit sum 9, so it is divisible by 9 and by 3. 133 has digit sum 7, so it is divisible by neither.'),
              text: q('Tổng các chữ số chia hết cho 9 (cho 3) thì số đó chia hết cho 9 (cho 3), và ngược lại.', 'If the digit sum is divisible by 9 (by 3), the number is too, and the other way round.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Tận cùng là 3 thì chia hết cho 3.”** Sai: 13, 23, 133 đều không chia hết cho 3. Chữ số tận cùng chỉ dùng cho 2 và 5. Với 3 và 9, con cộng các chữ số.', '**“Ending in 3 means divisible by 3.”** Wrong: 13, 23 and 133 are not. The last digit only works for 2 and 5. For 3 and 9, add the digits.') },
          { type: 'callout', kind: 'myth', text: q('**“Chia hết cho 3 thì chia hết cho 9.”** Sai: 12 ⋮ 3 mà 12 ⋮̸ 9. Chiều ngược lại thì đúng: số chia hết cho 9 thì chia hết cho 3, vì 9 = 3 · 3.', '**“Divisible by 3 means divisible by 9.”** Wrong: 12 ⋮ 3 but 12 ⋮̸ 9. The other way is true: a number divisible by 9 is divisible by 3, because 9 = 3 · 3.') },
          { type: 'check', question: { id: 'dv-c-4302', type: 'mcq',
            prompt: q('Số 4 302 chia hết cho những số nào trong các số 2, 3, 5, 9?', 'Which of 2, 3, 5, 9 divide 4 302?'),
            options: [
              { text: q('2, 3 và 9', '2, 3 and 9'), correct: true, feedback: q('Đúng. Tận cùng là 2 nên chia hết cho 2, không chia hết cho 5. Tổng 4 + 3 + 0 + 2 = 9 nên chia hết cho 9 và cho 3.', 'Right. It ends in 2: divisible by 2, not by 5. Digit sum 4 + 3 + 0 + 2 = 9: divisible by 9 and by 3.') },
              { text: q('Chỉ 2', 'Only 2'), feedback: q('Con mới xét chữ số tận cùng. Với 3 và 9 phải cộng các chữ số: 4 + 3 + 0 + 2 = 9.', 'You only checked the last digit. For 3 and 9 add the digits: 4 + 3 + 0 + 2 = 9.') },
              { text: q('2 và 3, không có 9', '2 and 3, not 9'), feedback: q('Tổng các chữ số là 9, chia hết cho 9. Vậy 4 302 cũng chia hết cho 9.', 'The digit sum is 9, which is divisible by 9. So 4 302 is divisible by 9 too.') }
            ],
            explain: q('2 và 5: xem chữ số tận cùng. 3 và 9: cộng các chữ số.', '2 and 5: look at the last digit. 3 and 9: add the digits.') } }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ quanh “a ⋮ b”. Ước và bội: 12 kẹo xếp 3 hàng 4, 3 là ước, 12 là bội. Tổng: a ⋮ m và b ⋮ m thì (a + b) ⋮ m. Chia hết cho 2, 5: xem chữ số tận cùng của 234. Chia hết cho 3, 9: 2 + 3 + 4 = 9.', 'A map around “a ⋮ b”. Divisors and multiples: 12 candies in 3 rows of 4; 3 divides 12. Sums: if a ⋮ m and b ⋮ m then (a + b) ⋮ m. By 2 and 5: look at the last digit of 234. By 3 and 9: 2 + 3 + 4 = 9.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        links: [
          { lesson: 'm3-mul-div', note: q('Lớp 3 con đã học phép chia có dư. Chia hết là khi số dư bằng 0.', 'In grade 3 you learned division with remainders. Divisible means the remainder is 0.') },
          { lesson: 'm6-primes', note: q('Bài sau dùng ước để tìm số nguyên tố: số chỉ có hai ước là 1 và chính nó.', 'The next lesson uses divisors to find prime numbers: numbers with exactly two divisors, 1 and themselves.') }
        ],
        keyPoints: [
          { svg: picRows34, alt: q('12 kẹo xếp 3 hàng 4, không dư.', '12 candies in 3 rows of 4, none left.'), text: q('a ⋮ b khi a = k · b, chia không dư.', 'a ⋮ b when a = k · b: no remainder.') },
          { svg: picDivisors12, alt: q('Các cách xếp 12 kẹo và Ư(12).', 'The ways to arrange 12 candies and the divisors of 12.'), text: q('Ước của a luôn có 1 và chính a.', 'The divisors of a always include 1 and a.') },
          { svg: picMultiples4, alt: q('Các bội của 4 trên tia số.', 'Multiples of 4 on a number line.'), text: q('Bội của 4: nhân 4 với 0, 1, 2, 3, …', 'Multiples of 4: 4 times 0, 1, 2, 3, …') },
          { svg: picSumYes, alt: q('12 và 18 đều chia hết cho 3, tổng 30 cũng chia hết cho 3.', '12 and 18 are divisible by 3, and so is their sum 30.'), text: q('Mọi số hạng chia hết cho m thì tổng chia hết cho m.', 'If every term is divisible by m, so is the sum.') },
          { svg: picDigits, alt: q('Bảng chữ số tận cùng cho 2 và 5.', 'Table of last digits for 2 and 5.'), text: q('Chia hết cho 2, cho 5: xem chữ số tận cùng.', 'By 2 and by 5: look at the last digit.') },
          { svg: picSum9, alt: q('234 có tổng chữ số 9, 133 có tổng chữ số 7.', '234 has digit sum 9; 133 has digit sum 7.'), text: q('Chia hết cho 3, cho 9: cộng các chữ số.', 'By 3 and by 9: add the digits.') }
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
            prompt: q('Lan nói: “349 tận cùng là 9 nên 349 chia hết cho 9.” Lan sai ở đâu?', 'Lan says: “349 ends in 9, so 349 is divisible by 9.” What is wrong?'),
            options: [
              { text: q('Phải cộng các chữ số: 3 + 4 + 9 = 16', 'You must add the digits: 3 + 4 + 9 = 16'), correct: true, feedback: q('Đúng. 16 không chia hết cho 9 nên 349 không chia hết cho 9. Chữ số tận cùng chỉ dùng cho 2 và 5.', 'Right. 16 is not divisible by 9, so neither is 349. The last digit only works for 2 and 5.') },
              { text: q('Lan đúng, tận cùng 9 là chia hết cho 9', 'Lan is right: ending in 9 means divisible by 9'), feedback: q('Thử số nhỏ: 19 tận cùng là 9 mà 19 : 9 = 2 dư 1. Chữ số tận cùng không quyết định chia hết cho 9.', 'Try a small one: 19 ends in 9 but 19 ÷ 9 = 2 remainder 1. The last digit does not decide divisibility by 9.') },
              { text: q('Lan sai, vì số lẻ không chia hết cho 9', 'Lan is wrong because odd numbers are never divisible by 9'), feedback: q('Kết luận đúng nhưng lí do sai: 27 và 45 lẻ mà vẫn chia hết cho 9.', 'Right conclusion, wrong reason: 27 and 45 are odd and still divisible by 9.') }
            ],
            explain: q('Chia hết cho 9 hay cho 3: xét tổng các chữ số, không xét chữ số tận cùng.', 'For 9 or 3, look at the digit sum, not the last digit.') },

          { id: 'dv-p-sum5', type: 'mcq', kind: 'what-if',
            prompt: q('Biết 35 ⋮ 5 và 20 ⋮ 5. Nếu thêm số hạng 3 thì tổng 35 + 20 + 3 có chia hết cho 5 không?', 'We know 35 ⋮ 5 and 20 ⋮ 5. If we add the term 3, is 35 + 20 + 3 divisible by 5?'),
            options: [
              { text: q('Không, vì chỉ có 3 không chia hết cho 5', 'No, only 3 is not divisible by 5'), correct: true, feedback: q('Đúng. Đúng một số hạng không chia hết, các số hạng khác chia hết, nên tổng không chia hết. Thật vậy 58 tận cùng là 8.', 'Right. Exactly one term is not divisible and the others are, so the sum is not. Indeed 58 ends in 8.') },
              { text: q('Có, vì hai trong ba số hạng chia hết', 'Yes, two of the three terms are divisible'), feedback: q('Không phải cứ nhiều số hạng chia hết là được. Số 3 thừa ra 3 đơn vị, không ghép được với ai.', 'Having most terms divisible is not enough. The 3 leaves 3 extra units that nothing can join.') },
              { text: q('Phải cộng ra 58 rồi mới biết', 'We must add up to 58 first'), feedback: q('Cộng thì cũng ra, nhưng không cần. Tính chất của tổng cho biết ngay: chỉ một số hạng không chia hết thì tổng không chia hết.', 'Adding works but is not needed. The sum property tells us at once: one term not divisible means the sum is not.') }
            ],
            explain: q('Có đúng một số hạng không chia hết cho m, các số hạng còn lại chia hết, thì tổng không chia hết cho m.', 'If exactly one term is not divisible by m and the rest are, the sum is not divisible by m.') },

          { id: 'dv-p-twonot', type: 'mcq', kind: 'explain',
            prompt: q('Minh nói: “Hai số đều không chia hết cho 4 thì tổng của chúng cũng không chia hết cho 4.” Có đúng không?', 'Minh says: “If two numbers are both not divisible by 4, their sum is not divisible by 4 either.” Is that true?'),
            options: [
              { text: q('Sai, ví dụ 6 + 10 = 16 ⋮ 4', 'False: 6 + 10 = 16 ⋮ 4'), correct: true, feedback: q('Đúng. 6 dư 2, 10 dư 2, hai phần dư ghép thành 4. Một ví dụ sai là đủ bác câu nói.', 'Right. 6 leaves 2 and 10 leaves 2; the leftovers join into 4. One counterexample is enough.') },
              { text: q('Đúng, đó chính là tính chất 2', 'True, that is property 2'), feedback: q('Tính chất 2 cần đúng một số hạng không chia hết. Ở đây cả hai số đều không chia hết, nên chưa biết.', 'Property 2 needs exactly one term not divisible. Here both are not, so we cannot tell.') },
              { text: q('Đúng, vì dư cộng dư thì vẫn dư', 'True, leftovers plus leftovers stay leftovers'), feedback: q('Phần dư có thể ghép thành một nhóm đủ: 2 + 2 = 4. Hãy nhớ hình 7 + 5 = 12 ⋮ 3.', 'Leftovers can join into a full group: 2 + 2 = 4. Remember 7 + 5 = 12 ⋮ 3.') }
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
            prompt: q('Có bao nhiêu bội của 6 nhỏ hơn 40?', 'How many multiples of 6 are less than 40?'),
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
            figure: { svg: "<svg viewBox=\"0 0 400 476\" role=\"img\" aria-label=\"Sơ đồ nối phép chia có dư lớp 3 với quan hệ chia hết lớp 6\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Lớp 3: Chia có dư</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Gr 3: Division remainder</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">13 : 4 = 3 (dư 1)</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"130\" font-size=\"19\">13 : 4 = 3 (remainder 1)</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"162\" font-size=\"22\">Số dư khác 0</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"185\" font-size=\"18\">Remainder is not 0</text></g><path d=\"M200,209 L200,237 M193,228 L200,237 L207,228\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"243\" width=\"372\" height=\"219\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"277\" font-size=\"22\">Lớp 6: Quan hệ chia hết</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"300\" font-size=\"18\">Gr 6: Divisibility</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"334\" font-size=\"24\">13 ∤ 4  (13 không chia hết</text><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"364\" font-size=\"24\">4)</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"389\" font-size=\"19\">13 ∤ 4  (13 is not divisible by 4)</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"421\" font-size=\"22\">Chia hết khi và chỉ khi dư 0</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"444\" font-size=\"18\">Divisible only when remainder is 0</text></g></svg>", alt: {"vi":"Vì 13 chia 4 dư 1 khác 0 nên 13 không chia hết cho 4.","en":"Because 13 divided by 4 leaves remainder 1 (not 0), 13 is not divisible by 4."} },
            prompt: q('Ở lớp 3 con đã biết 13 : 4 = 3 (dư 1). Vậy 13 có chia hết cho 4 không?', 'In grade 3 you saw 13 ÷ 4 = 3 remainder 1. So is 13 divisible by 4?'),
            options: [
              { text: q('Không, vì còn dư 1', 'No, there is 1 left over'), correct: true, feedback: q('Đúng. Chia hết nghĩa là số dư bằng 0. 13 = 4 · 3 + 1 nên 13 ⋮̸ 4.', 'Right. Divisible means the remainder is 0. 13 = 4 · 3 + 1, so 13 ⋮̸ 4.') },
              { text: q('Có, vì chia được 3 nhóm 4', 'Yes, it makes 3 groups of 4'), feedback: q('Chia được 3 nhóm nhưng vẫn thừa 1. Chia hết thì không được thừa.', 'It makes 3 groups but 1 is still left. Divisible means nothing left.') },
              { text: q('Có, vì số dư 1 rất nhỏ', 'Yes, the remainder 1 is tiny'), feedback: q('Dư nhỏ hay lớn cũng là dư. Chỉ khi dư 0 mới là chia hết.', 'Small or big, a remainder is a remainder. Only remainder 0 means divisible.') }
            ],
            explain: q('a chia hết cho b khi phép chia a cho b có số dư bằng 0.', 'a is divisible by b when a ÷ b leaves remainder 0.') }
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
              { text: q('6 bạn hoặc 9 bạn', '6 or 9 children'), correct: true, feedback: q('Đúng. Ư(36) = {1; 2; 3; 4; 6; 9; 12; 18; 36}. Trong khoảng 5 đến 10 chỉ có 6 và 9: 6 đội 6 bạn hoặc 4 đội 9 bạn.', 'Right. The divisors of 36 are 1, 2, 3, 4, 6, 9, 12, 18, 36. Only 6 and 9 are between 5 and 10: 6 teams of 6 or 4 teams of 9.') },
              { text: q('6, 8 hoặc 9 bạn', '6, 8 or 9 children'), feedback: q('36 = 8 · 4 + 4, còn thừa 4 bạn. 8 không phải ước của 36.', '36 = 8 · 4 + 4, so 4 children are left. 8 is not a divisor of 36.') },
              { text: q('Chỉ 6 bạn', 'Only 6 children'), feedback: q('Còn 9 nữa: 36 = 9 · 4, chia được 4 đội 9 bạn.', '9 works too: 36 = 9 · 4, giving 4 teams of 9.') }
            ],
            explain: q('Số bạn mỗi đội phải là ước của 36. Tìm hết ước rồi chọn số hợp điều kiện.', 'The team size must be a divisor of 36. List all divisors, then pick the ones that fit.') },
          { id: 'dv-a-pack9', type: 'mcq', kind: 'real-world',
            prompt: q('Cửa hàng có 2 340 viên kẹo, đóng vào các gói 9 viên. Có thừa viên nào không?', 'A shop has 2 340 candies to pack in bags of 9. Will any be left over?'),
            options: [
              { text: q('Không thừa, vì 2 + 3 + 4 + 0 = 9', 'None, as 2 + 3 + 4 + 0 = 9'), correct: true, feedback: q('Đúng. Tổng các chữ số là 9, chia hết cho 9, nên 2 340 ⋮ 9: đóng vừa đủ 260 gói.', 'Right. The digit sum is 9, divisible by 9, so 2 340 ⋮ 9: exactly 260 bags.') },
              { text: q('Có thừa, vì tận cùng là 0, không phải 9', 'Yes, it ends in 0, not 9'), feedback: q('Chữ số tận cùng không quyết định chia hết cho 9. Phải cộng các chữ số.', 'The last digit does not decide divisibility by 9. Add the digits.') },
              { text: q('Phải chia hết ra giấy mới biết', 'You must do the long division to know'), feedback: q('Chia ra cũng được, nhưng dấu hiệu chia hết cho 9 cho biết ngay mà không cần tính.', 'Dividing works, but the rule for 9 tells you at once with no long division.') }
            ],
            explain: q('Đóng gói 9 viên không thừa khi số kẹo chia hết cho 9: cộng các chữ số để kiểm tra.', 'Bags of 9 come out exactly when the number is divisible by 9: add the digits to check.') },
          { id: 'dv-a-money', type: 'mcq', kind: 'real-world',
            prompt: q('Mỗi bạn góp 5 nghìn đồng. Lớp trưởng đếm được 132 nghìn đồng. Có thể đếm đúng không?', 'Each child gives 5 thousand dong. The class monitor counts 132 thousand dong. Can the count be right?'),
            options: [
              { text: q('Không, vì 132 không chia hết cho 5', 'No, 132 is not divisible by 5'), correct: true, feedback: q('Đúng. Tổng tiền phải là bội của 5 nghìn. 132 tận cùng là 2, không chia hết cho 5, nên đã đếm sai.', 'Right. The total must be a multiple of 5 thousand. 132 ends in 2, not divisible by 5, so the count is wrong.') },
              { text: q('Có, vì 132 chia hết cho 2', 'Yes, 132 is divisible by 2'), feedback: q('Mỗi bạn góp 5 nghìn, nên phải xét chia hết cho 5, không phải cho 2.', 'Each gives 5 thousand, so we test for 5, not for 2.') },
              { text: q('Có, vì 1 + 3 + 2 = 6 chia hết cho 3', 'Yes, 1 + 3 + 2 = 6 is divisible by 3'), feedback: q('Tổng các chữ số dùng cho 3 và 9. Ở đây cần xét chia hết cho 5: xem chữ số tận cùng.', 'The digit sum is for 3 and 9. Here we need 5: look at the last digit.') }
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
            back: q('Phần tròn chục là bội của 10 = 2 · 5 nên luôn chia hết. Chỉ còn chữ số tận cùng quyết định.', 'The tens part is a multiple of 10 = 2 · 5, so it always divides. Only the last digit is left to decide.') },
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
