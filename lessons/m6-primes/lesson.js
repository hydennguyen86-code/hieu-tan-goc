/* [Opus] m6-primes - Số nguyên tố, hợp số, phân tích ra thừa số nguyên tố (Toán 6 KNTT, Bài 10).
 * Original text and figures; the textbook is used only for scope, order, terms and notation
 * (sơ đồ cây, sơ đồ cột, 60 = 2² · 3 · 5, "×" between the two branches of a tree).
 * Colour code: GREEN = prime, ORANGE = composite, GREY = 0 and 1 (neither), PURPLE = method / emphasis.
 * Every factor tree is built from data and checked: a node must equal the product of its two children.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', MUTED = '#64748b', GREEN = '#15803d', GREEN_L = '#dcfce7', ORANGE = '#c2410c', ORANGE_L = '#ffedd5',
    GREY = '#64748b', GREY_L = '#e2e8f0', PURPLE = '#7c3aed', RED = '#dc2626';
  var CROSS = { 2: '#2563eb', 3: '#ea580c', 5: '#9333ea', 7: '#db2777' };

  function isPrime(n) { if (n < 2) return false; for (var d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; }
  function ln(x1, y1, x2, y2, color, w, dash) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + (w || 3) + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
  }
  /* plain label, same in both languages (numbers, equations) */
  function L(x, y, s, color, size, anchor, weight) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 18) + '" font-weight="' + (weight || 800) + '" fill="' + (color || INK) + '">' + s + '</text>';
  }
  function dot(x, y, r, fill, stroke) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="2"/>'; }
  function box(x, y, w, h, fill, stroke, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 14) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>'; }
  /* rows x cols dots, left-top dot at (x0, y0) */
  function grid(x0, y0, rows, cols, gap, r, fill, stroke) {
    var s = '';
    for (var i = 0; i < rows; i++) for (var j = 0; j < cols; j++) s += dot(x0 + j * gap, y0 + i * gap, r, fill, stroke);
    return s;
  }
  function arrowR(x1, y1, x2, y2, color) { return KL.svg.arrow(x1, y1, x2, y2, color, 4); }

  /* A factor tree from data { v, x, y, l, r } (l, r optional children). Throws if a node is not the product of its children. */
  var TREES_CHECKED = [];
  function tree(t, o) {
    o = o || {};
    var R = o.r || 19, size = o.size || 18, s = '';
    (function walk(n) {
      if (n.l || n.r) {
        if (!n.l || !n.r || n.l.v * n.r.v !== n.v) throw new Error('m6-primes: factor tree node ' + n.v + ' is not the product of its children');
        TREES_CHECKED.push(n.v + '=' + n.l.v + '×' + n.r.v);
        s += ln(n.x, n.y + R, n.l.x, n.l.y - R, MUTED, 2.5) + ln(n.x, n.y + R, n.r.x, n.r.y - R, MUTED, 2.5);
        if (!o.noX) s += L((n.l.x + n.r.x) / 2, n.l.y + 6, '×', MUTED, 18, 'middle', 700);
        walk(n.l); walk(n.r);
      }
    })(t);
    (function nodes(n) {
      var p = isPrime(n.v), warn = o.warn === n.v && !(n.l || n.r);
      s += '<circle cx="' + n.x + '" cy="' + n.y + '" r="' + R + '" fill="' + (p ? GREEN_L : ORANGE_L) + '" stroke="' + (warn ? RED : (p ? GREEN : ORANGE)) + '" stroke-width="' + (warn ? 4 : 3) + '"/>';
      s += L(n.x, n.y + Math.round(size * 0.36), String(n.v), p ? '#14532d' : '#9a3412', String(n.v).length > 2 ? size - 2 : size);
      if (n.l) { nodes(n.l); nodes(n.r); }
    })(t);
    return s;
  }
  function N(v, x, y, l, r) { return { v: v, x: x, y: y, l: l, r: r }; }

  /* ---------- hook: 12 makes rectangles, 13 only one row ---------- */
  var figHook = card(
    grid(40, 40, 3, 4, 28, 10, '#a78bfa', '#4c1d95') + L(82, 140, '12 = 3 · 4', INK, 18) +
    grid(222, 52, 2, 6, 28, 10, '#a78bfa', '#4c1d95') + L(292, 140, '12 = 2 · 6', INK, 18) +
    ln(20, 160, 380, 160, '#cbd5e1', 2, '6 5') +
    (function () { var s = ''; for (var i = 0; i < 13; i++) s += dot(56 + i * 24, 186, 9, '#fdba74', '#9a3412'); return s; })() +
    L(200, 228, '13 = ? · ?', RED, 20), 240);

  /* ---------- chain 1: counting divisors ---------- */
  var pic7 = card(
    (function () { var s = ''; for (var i = 0; i < 7; i++) s += dot(60 + i * 34, 44, 12, '#86efac', GREEN); return s; })() +
    T(200, 90, '1 hàng 7 chấm: được', '1 row of 7: works', { size: 18, weight: 800, fill: GREEN }) +
    (function () {
      var s = '';
      for (var i = 0; i < 4; i++) s += dot(60 + i * 34, 128, 12, '#86efac', GREEN);
      for (var j = 0; j < 3; j++) s += dot(60 + j * 34, 162, 12, '#86efac', GREEN);
      return s + '<circle cx="162" cy="162" r="12" fill="none" stroke="' + RED + '" stroke-width="3" stroke-dasharray="4 4"/>';
    })() +
    T(290, 140, '2 hàng: thiếu 1', '2 rows: 1 short', { size: 18, weight: 800, fill: RED }) +
    T(200, 206, 'ước của 7: 1 và 7', 'divisors of 7: 1 and 7', { size: 18, weight: 800, fill: INK }), 240);

  var pic12 = card(
    grid(30, 40, 2, 6, 26, 10, '#fdba74', '#9a3412') + L(95, 104, '2 · 6', INK, 18) +
    grid(250, 32, 3, 4, 26, 10, '#fdba74', '#9a3412') + L(289, 120, '3 · 4', INK, 18) +
    T(200, 160, 'ước của 12:', 'divisors of 12:', { size: 18, weight: 800, fill: INK }) +
    L(200, 216, '1; 2; 3; 4; 6; 12', ORANGE, 21), 240);

  function house(x, w, fill, stroke, title, sub, nums) {
    var cx = x + w / 2;
    return '<path d="M' + (x - 6) + ',58 L' + cx + ',14 L' + (x + w + 6) + ',58 Z" fill="' + stroke + '"/>' + box(x, 56, w, 154, fill, stroke, 8) +
      T(cx, 84, title[0], title[1], { size: 18, weight: 800, fill: stroke }) +
      T(cx, 132, sub[0], sub[1], { size: 18, weight: 700, fill: INK }) + L(cx, 190, nums, INK, 19);
  }
  var picHouses = card(house(16, 172, GREEN_L, GREEN, ['Số nguyên tố', 'Prime'], ['đúng 2 ước', 'exactly 2 divisors'], '2; 3; 5; 7; 11') +
    house(212, 172, ORANGE_L, ORANGE, ['Hợp số', 'Composite'], ['nhiều hơn 2 ước', 'more than 2 divisors'], '4; 6; 8; 9; 10'), 220);

  var pic01 = card(
    '<circle cx="100" cy="62" r="34" fill="' + GREY_L + '" stroke="' + GREY + '" stroke-width="3"/>' + L(100, 76, '1', GREY, 38) +
    T(100, 128, 'chỉ 1 ước', 'only 1 divisor', { size: 18, weight: 800, fill: INK }) +
    '<circle cx="300" cy="62" r="34" fill="' + GREY_L + '" stroke="' + GREY + '" stroke-width="3"/>' + L(300, 76, '0', GREY, 38) +
    L(300, 124, '0 = 2 · 0 = 3 · 0 …', INK, 18) +
    T(300, 152, 'vô số ước', 'endless divisors', { size: 18, weight: 800, fill: INK }) +
    ln(200, 24, 200, 166, '#cbd5e1', 2, '6 5') +
    T(200, 198, 'không là số nguyên tố, không là hợp số', 'neither prime nor composite', { size: 18, weight: 800, fill: GREY }), 230);

  /* ---------- chain 2: sieve of Eratosthenes on 1–50 ---------- */
  function sieveCard(used, final) {
    var s = '', x0 = 15, y0 = 14, cw = 37, ch = 38;
    for (var n = 1; n <= 50; n++) {
      var i = (n - 1) % 10, j = Math.floor((n - 1) / 10), cx = x0 + i * cw + cw / 2, cy = y0 + j * ch + ch / 2;
      var by = null;
      used.forEach(function (p) { if (!by && n > p && n % p === 0) by = p; });
      var circled = used.indexOf(n) >= 0 || (final && isPrime(n));
      if (n === 1) s += L(cx, cy + 6, '1', '#94a3b8', 18) + ln(cx - 12, cy + 9, cx + 12, cy - 9, GREY, 3);
      else if (circled) s += '<circle cx="' + cx + '" cy="' + cy + '" r="16" fill="' + GREEN_L + '" stroke="' + GREEN + '" stroke-width="3"/>' + L(cx, cy + 6, String(n), '#14532d', 18);
      else if (by) s += L(cx, cy + 6, String(n), '#94a3b8', 18, 'middle', 700) + ln(cx - 13, cy + 9, cx + 13, cy - 9, CROSS[by], 3);
      else s += L(cx, cy + 6, String(n), INK, 18);
    }
    return card(s, 220);
  }
  var picSieve1 = sieveCard([2], false), picSieve2 = sieveCard([2, 3, 5, 7], false), picSieve3 = sieveCard([2, 3, 5, 7], true);

  /* ---------- chain 3: prime factorization ---------- */
  var pic12f = card(
    L(118, 86, '12 =', INK, 30) +
    '<circle cx="200" cy="76" r="26" fill="' + GREEN_L + '" stroke="' + GREEN + '" stroke-width="3"/>' + L(200, 87, '2', '#14532d', 30) +
    L(262, 86, '· 6', INK, 30) +
    arrowR(200, 150, 200, 110, GREEN) +
    T(200, 176, 'số nguyên tố', 'a prime number', { size: 18, weight: 800, fill: GREEN }), 220);

  var tree60a = N(60, 200, 32, N(6, 120, 98, N(2, 80, 166), N(3, 160, 166)), N(10, 280, 98, N(2, 240, 166), N(5, 320, 166)));
  var picTree60a = card(tree(tree60a), 220);
  var tree60b = N(60, 90, 30, N(2, 46, 82), N(30, 140, 82, N(2, 96, 134), N(15, 190, 134, N(3, 146, 186), N(5, 236, 186))));
  var picTree60b = card(tree(tree60b) + L(322, 56, '2 · 2 · 3 · 5', GREEN, 20) +
    T(322, 96, 'vẫn bốn lá ấy', 'the same four leaves', { size: 18, weight: 700, fill: INK }), 220);
  var picCompact = card(
    L(200, 64, '60 = 2 · 2 · 3 · 5', INK, 26) + arrowR(200, 82, 200, 116, PURPLE) +
    L(200, 160, '60 = 2² · 3 · 5', GREEN, 32) +
    T(200, 198, 'từ bé đến lớn, viết gọn bằng luỹ thừa', 'smallest first, repeats as a power', { size: 18, weight: 700, fill: PURPLE }), 230);

  /* column method (sơ đồ cột) for 60 */
  var picColumn = (function () {
    var rows = [[60, 2], [30, 2], [15, 3], [5, 5], [1, null]], s = '';
    s += ln(150, 14, 150, 200, INK, 3);
    rows.forEach(function (r, i) {
      var y = 38 + i * 38;
      s += L(136, y, String(r[0]), INK, 21, 'end');
      if (r[1]) s += L(166, y, String(r[1]), GREEN, 21, 'start');
    });
    s += T(300, 46, 'sơ đồ cột', 'column method', { size: 18, weight: 800, fill: PURPLE });
    s += L(300, 112, '60 = 2² · 3 · 5', GREEN, 22);
    s += T(300, 160, 'chia đến khi còn 1', 'divide until 1 is left', { size: 18, weight: 700, fill: INK });
    return card(s, 220);
  })();

  var tree72 = N(72, 200, 30, N(8, 120, 92, N(2, 80, 154), N(4, 160, 154, N(2, 128, 212), N(2, 192, 212))), N(9, 290, 92, N(3, 250, 154), N(3, 330, 154)));
  var picTree72 = card(tree(tree72), 240);

  var tree90 = N(90, 200, 34, N(2, 130, 100), N(45, 270, 100, N(5, 220, 168), N(9, 320, 168)));
  var picTree90 = card(tree(tree90, { warn: 9 }) + L(358, 150, '?', RED, 26) + L(90, 186, '90 = 2 · 5 · 9', INK, 19), 220);

  /* ---------- summary map ---------- */
  var figMap = (function () {
    var s = '';
    s += box(10, 10, 185, 182, GREEN_L, GREEN) + T(102, 38, 'Số nguyên tố', 'Prime', { size: 18, weight: 800, fill: GREEN });
    for (var i = 0; i < 7; i++) s += dot(36 + i * 22, 92, 8, '#86efac', GREEN);
    s += T(102, 128, 'đúng 2 ước', 'exactly 2 divisors', { size: 18, weight: 700, fill: INK }) + L(96, 176, '2; 3; 5; 7; 11', INK, 18);
    s += box(205, 10, 185, 182, ORANGE_L, ORANGE) + T(297, 38, 'Hợp số', 'Composite', { size: 18, weight: 800, fill: ORANGE });
    s += grid(264, 72, 2, 4, 22, 8, '#fdba74', '#9a3412');
    s += T(297, 128, 'nhiều hơn 2 ước', 'more than 2 divisors', { size: 18, weight: 700, fill: INK }) + L(303, 176, '4; 6; 8; 9; 10', INK, 18);
    s += box(10, 208, 185, 182, '#f1f5f9', GREY);
    s += '<circle cx="66" cy="272" r="28" fill="' + GREY_L + '" stroke="' + GREY + '" stroke-width="3"/>' + L(66, 284, '0', GREY, 32);
    s += '<circle cx="138" cy="272" r="28" fill="' + GREY_L + '" stroke="' + GREY + '" stroke-width="3"/>' + L(138, 284, '1', GREY, 32);
    s += T(102, 342, 'không là cả hai', 'neither', { size: 18, weight: 800, fill: GREY });
    s += box(205, 208, 185, 182, '#f5f3ff', PURPLE);
    s += tree(N(60, 297, 238, N(6, 255, 280, N(2, 233, 324), N(3, 274, 324)), N(10, 339, 280, N(2, 320, 324), N(5, 361, 324))), { r: 17, size: 18, noX: true });
    s += L(297, 374, '2² · 3 · 5', GREEN, 20);
    s += '<circle cx="200" cy="200" r="38" fill="#ffffff" stroke="' + PURPLE + '" stroke-width="3"/>' + T(200, 198, 'số ước?', 'divisors?', { size: 18, weight: 800, fill: PURPLE });
    return card(s, 400);
  })();

  /* ---------- apply: 30 cakes in 5 boxes of 6 ---------- */
  var figBoxes = (function () {
    var s = '';
    for (var i = 0; i < 5; i++) { s += box(24, 18 + i * 38, 176, 32, '#fef3c7', '#b45309', 8); for (var j = 0; j < 6; j++) s += dot(42 + j * 28, 34 + i * 38, 10, '#fbbf24', '#92400e'); }
    s += L(305, 84, '30 = 2 · 3 · 5', INK, 22);
    s += T(305, 132, '5 hộp, mỗi hộp 6', '5 boxes of 6', { size: 18, weight: 800, fill: '#92400e' });
    return card(s, 220);
  })();

  function q(s, en) { return { vi: s, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  KL.registerLesson({
    id: 'm6-primes',
    version: 3,
    minutes: 25,
    summary: q('Vì sao 12 bạn xếp được nhiều kiểu hàng đều nhau, còn 13 bạn thì không? Đếm số ước sẽ trả lời.', 'Why can 12 children stand in equal rows in several ways, but 13 cannot? Counting divisors tells us.'),

    terms: [
      { vi: 'số nguyên tố', en: 'prime number', note: q('lớn hơn 1, chỉ có hai ước là 1 và chính nó', 'greater than 1, with only two divisors: 1 and itself') },
      { vi: 'hợp số', en: 'composite number', note: q('lớn hơn 1, có nhiều hơn hai ước', 'greater than 1, with more than two divisors') },
      { vi: 'ước nguyên tố', en: 'prime divisor', note: q('ước là số nguyên tố, ví dụ 2 là ước nguyên tố của 12', 'a divisor that is prime, e.g. 2 is a prime divisor of 12') },
      { vi: 'thừa số nguyên tố', en: 'prime factor' },
      { vi: 'phân tích ra thừa số nguyên tố', en: 'prime factorization', note: q('viết một số thành tích các số nguyên tố', 'writing a number as a product of primes') },
      { vi: 'sơ đồ cây', en: 'factor tree' },
      { vi: 'sơ đồ cột', en: 'column method (division ladder)' },
      { vi: 'sàng Eratosthenes', en: 'sieve of Eratosthenes', note: q('gạch dần bội của các số nguyên tố, số còn lại là số nguyên tố', 'cross out multiples of each prime; the numbers left are prime') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Phân biệt số nguyên tố, hợp số và trường hợp 0, 1', en: 'Prime vs. composite numbers and why 0, 1 are neither' },
        url: 'https://www.youtube.com/watch?v=3kFgP9K8J6Y' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Phân tích một số ra thừa số nguyên tố bằng sơ đồ cây', en: 'Prime factorization using a factor tree' },
        url: 'https://www.youtube.com/watch?v=bdg1A87akoU' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Phân tích một số ra thừa số nguyên tố bằng sơ đồ cột', en: 'Prime factorization using division by columns' },
        url: 'https://www.youtube.com/watch?v=tGal-DE-ZDE' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Số nguyên tố và hợp số (tiếng Anh)', 'Prime and composite numbers'),
        url: search('prime and composite numbers for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Sơ đồ cây phân tích thừa số (tiếng Anh)', 'Prime factorization with a factor tree'),
        url: search('prime factorization factor tree') }
    ],

    steps: {
      hook: {
        scenario: q('Cô giáo xếp 12 bạn thành các hàng đều nhau: 3 hàng 4 bạn, hoặc 2 hàng 6 bạn. Hôm nay lớp có thêm 1 bạn, thành 13 bạn.', 'The teacher lines up 12 children in equal rows: 3 rows of 4, or 2 rows of 6. Today one more child joins, so there are 13.'),
        figure: { svg: figHook,
          alt: q('Trên: 12 chấm xếp thành 3 hàng 4 chấm và 2 hàng 6 chấm. Dưới: 13 chấm nằm trên một hàng, 13 bằng mấy nhân mấy?', 'Top: 12 dots as 3 rows of 4 and as 2 rows of 6. Bottom: 13 dots in one row; 13 equals what times what?') },
        prompt: q('13 bạn xếp được mấy kiểu hàng đều nhau, nếu cần nhiều hơn 1 hàng và mỗi hàng nhiều hơn 1 bạn?', 'In how many ways can 13 children stand in equal rows, with more than 1 row and more than 1 child in each row?'),
        options: [
          { text: q('Nhiều kiểu hơn, vì 13 lớn hơn 12', 'More ways, because 13 is bigger than 12') },
          { text: q('Vẫn 2 kiểu như lúc có 12 bạn', 'Still 2 ways, the same as with 12') },
          { text: q('Không xếp được kiểu nào', 'No way at all') }
        ],
        answer: 2,
        reveal: q('Không xếp được kiểu nào. 13 chỉ có hai ước là 1 và 13, nên chỉ xếp được 1 hàng 13 bạn.\nSố chỉ có hai ước như 13 gọi là **số nguyên tố**. Còn 12 có sáu ước, nên 12 là **hợp số**.', 'There is no way. 13 has only two divisors, 1 and 13, so the only line-up is 1 row of 13.\nA number with only two divisors, like 13, is called a **prime number**. 12 has six divisors, so 12 is a **composite number**.')
      },

      explore: {
        intro: q('Máy có hai chế độ. Ở **Sàng số**, con bấm số nhỏ nhất chưa bị gạch, máy gạch các bội khác của nó. Ở **Cây thừa số**, con chọn số nguyên tố để tách, cây mọc đến khi mọi lá là số nguyên tố.', 'The lab has two modes. In **Number sieve**, press the smallest number not crossed out and its other multiples get crossed out. In **Factor tree**, pick primes to split the number until every leaf is prime.'),
        widget: 'm6-primes/prime-lab',
        tasks: [
          { id: 'sieve-2', auto: true, text: q('Ở chế độ Sàng số, bấm số 2. Những số nào bị gạch? Vì sao chúng là hợp số?', 'In Number sieve, press 2. Which numbers get crossed out? Why are they composite?') },
          { id: 'sieve-all', auto: true, text: q('Bấm tiếp 3, 5, 7 cho đến khi máy báo xong. Từ 1 đến 100 có bao nhiêu số nguyên tố?', 'Go on with 3, 5 and 7 until the lab says it is done. How many primes are there from 1 to 100?') },
          { id: 'tree-60', auto: true, text: q('Ở chế độ Cây thừa số, chọn 60 rồi bấm các số nguyên tố đến khi mọi lá là số nguyên tố.', 'In Factor tree, choose 60 and press primes until every leaf is prime.') },
          { id: 'tree-again', auto: true, text: q('Làm lại cây của cùng một số nhưng bấm số chia theo thứ tự khác. Kết quả có đổi không?', 'Grow the tree for the same number again, pressing the primes in another order. Does the result change?') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Ở bài trước con đã tìm ước của một số. Bài này ta **đếm số ước**, vì số ước cho biết số đó thuộc loại nào.', 'In the last lesson you found the divisors of a number. Now we **count the divisors**, because that count tells us what kind of number it is.') },
          { type: 'chain', title: q('Đếm ước để chia nhóm các số', 'Sorting numbers by counting divisors'), items: [
            { svg: pic7, alt: q('7 chấm xếp được 1 hàng. Xếp 2 hàng thì hàng dưới thiếu 1 chấm. Ước của 7 là 1 và 7.', '7 dots fit in 1 row. In 2 rows the second row is 1 dot short. The divisors of 7 are 1 and 7.'),
              text: q('7 chấm chỉ xếp được một hàng. 7 chỉ có hai ước là 1 và 7.', '7 dots fit only in one row. 7 has just two divisors: 1 and 7.') },
            { svg: pic12, alt: q('12 chấm xếp thành 2 hàng 6 và 3 hàng 4. Ước của 12 là 1, 2, 3, 4, 6, 12.', '12 dots as 2 rows of 6 and 3 rows of 4. The divisors of 12 are 1, 2, 3, 4, 6, 12.'),
              text: q('12 chấm xếp được nhiều hình chữ nhật, vì 12 có tới sáu ước.', '12 dots make several rectangles, because 12 has six divisors.') },
            { svg: picHouses, alt: q('Hai ngôi nhà. Nhà số nguyên tố, đúng 2 ước: 2, 3, 5, 7, 11. Nhà hợp số, nhiều hơn 2 ước: 4, 6, 8, 9, 10.', 'Two houses. Prime house, exactly 2 divisors: 2, 3, 5, 7, 11. Composite house, more than 2 divisors: 4, 6, 8, 9, 10.'),
              text: q('Số lớn hơn 1 chỉ có hai ước 1 và chính nó là **số nguyên tố**. Có nhiều hơn hai ước là **hợp số**.', 'A number greater than 1 whose only divisors are 1 and itself is **prime**. One with more than two divisors is **composite**.') },
            { svg: pic01, alt: q('Số 1 chỉ có 1 ước. Số 0 bằng 2 nhân 0, bằng 3 nhân 0, nên có vô số ước. Cả hai không là số nguyên tố, không là hợp số.', '1 has only 1 divisor. 0 equals 2 times 0, 3 times 0 and so on, so it has endless divisors. Neither is prime nor composite.'),
              text: q('1 có một ước, 0 có vô số ước. Nên **0 và 1 không là số nguyên tố, cũng không là hợp số**.', '1 has one divisor and 0 has endless divisors. So **0 and 1 are neither prime nor composite**.') }
          ] },
          { type: 'check', question: { id: 'c-nine', type: 'mcq',
            prompt: q('Số 9 là số lẻ. Vậy 9 là số nguyên tố hay hợp số?', '9 is an odd number. So is 9 prime or composite?'),
            options: [
              { text: q('Hợp số, vì 9 có ước 1, 3, 9', 'Composite: its divisors are 1, 3, 9'), correct: true, feedback: q('Chính xác. Ngoài 1 và 9, số 9 còn có ước 3, nên có ba ước.', 'Exactly. Besides 1 and 9, 9 also has the divisor 3, so it has three divisors.') },
              { text: q('Số nguyên tố, vì 9 là số lẻ', 'Prime, because 9 is odd'), feedback: q('Lẻ hay chẵn không quyết định. 9 = 3 · 3, nên 9 có thêm ước 3.', 'Odd or even does not decide it. 9 = 3 · 3, so 9 has the extra divisor 3.') },
              { text: q('Không là cả hai, như số 1', 'Neither, just like 1'), feedback: q('Chỉ 0 và 1 mới không là cả hai. 9 lớn hơn 1, nên 9 phải thuộc một trong hai loại.', 'Only 0 and 1 are neither. 9 is greater than 1, so it must be one of the two kinds.') }
            ],
            explain: q('Muốn biết, hãy đếm ước. 9 có ba ước nên là hợp số.', 'To decide, count the divisors. 9 has three divisors, so it is composite.') } },
          { type: 'callout', kind: 'myth', text: q('**“Số lẻ nào cũng là số nguyên tố.”** Sai: 9, 15, 21 đều lẻ nhưng là hợp số. Còn 2 là số chẵn mà lại là số nguyên tố, và là số nguyên tố chẵn duy nhất.', '**“Every odd number is prime.”** Wrong: 9, 15 and 21 are odd but composite. And 2 is even yet prime: it is the only even prime.') },
          { type: 'chain', title: q('Sàng Eratosthenes: lọc ra số nguyên tố nhỏ hơn 50', 'The sieve of Eratosthenes: finding the primes below 50'), items: [
            { svg: picSieve1, alt: q('Bảng số từ 1 đến 50. Số 1 bị gạch. Số 2 được khoanh. 4, 6, 8 và mọi số chẵn khác bị gạch màu xanh.', 'A board from 1 to 50. 1 is crossed out. 2 is circled. 4, 6, 8 and every other even number are crossed out in blue.'),
              text: q('Gạch số 1. Khoanh 2, rồi gạch mọi bội của 2 lớn hơn 2, vì chúng có thêm ước 2.', 'Cross out 1. Circle 2, then cross out every multiple of 2 above 2: each has the extra divisor 2.') },
            { svg: picSieve2, alt: q('Số 3, 5, 7 được khoanh. Các bội khác của 3, 5, 7 bị gạch bằng màu riêng.', '3, 5 and 7 are circled. Their other multiples are crossed out, each prime with its own colour.'),
              text: q('Số nhỏ nhất chưa bị gạch là 3: khoanh 3, gạch bội của 3. Làm tiếp với 5 rồi 7.', 'The smallest number not crossed out is 3: circle it and cross out its multiples. Then do 5, then 7.') },
            { svg: picSieve3, alt: q('Mười lăm số được khoanh: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47.', 'Fifteen numbers are circled: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47.'),
              text: q('Các số không bị gạch là số nguyên tố. Nhỏ hơn 50 có 15 số nguyên tố.', 'The numbers left are the primes. There are 15 primes below 50.') }
          ] },
          { type: 'chain', title: q('Phân tích một số ra thừa số nguyên tố', 'Writing a number as a product of primes'), items: [
            { svg: pic12f, alt: q('12 = 2 · 6, số 2 được khoanh và có mũi tên ghi số nguyên tố.', '12 = 2 · 6, with the 2 circled and an arrow saying prime number.'),
              text: q('12 = 2 · 6. Số 2 là số nguyên tố nên là một **ước nguyên tố** (**thừa số nguyên tố**) của 12.', '12 = 2 · 6. Since 2 is prime, 2 is a **prime divisor** of 12, also called a **prime factor**.') },
            { svg: picTree60a, alt: q('Sơ đồ cây: 60 tách thành 6 nhân 10; 6 thành 2 nhân 3; 10 thành 2 nhân 5. Các lá: 2, 3, 2, 5.', 'Factor tree: 60 splits into 6 times 10; 6 into 2 times 3; 10 into 2 times 5. Leaves: 2, 3, 2, 5.'),
              text: q('**Sơ đồ cây:** tách 60 thành tích, rồi tách tiếp mỗi hợp số cho đến khi mọi lá là số nguyên tố.', '**Factor tree:** split 60 into a product, then keep splitting each composite until every leaf is prime.') },
            { svg: picTree60b, alt: q('Cây khác: 60 thành 2 nhân 30; 30 thành 2 nhân 15; 15 thành 3 nhân 5. Vẫn ra 2, 2, 3, 5.', 'Another tree: 60 into 2 times 30; 30 into 2 times 15; 15 into 3 times 5. Still 2, 2, 3, 5.'),
              text: q('Tách theo cách khác, cây khác đi nhưng các lá vẫn là 2, 2, 3, 5.', 'Split another way: the tree looks different, but the leaves are still 2, 2, 3, 5.') },
            { svg: picCompact, alt: q('60 = 2 · 2 · 3 · 5, viết gọn là 60 = 2² · 3 · 5.', '60 = 2 · 2 · 3 · 5, written short as 60 = 2² · 3 · 5.'),
              text: q('Xếp thừa số từ bé đến lớn, gộp các thừa số giống nhau thành luỹ thừa: 60 = 2² · 3 · 5.', 'Write the factors from smallest to largest and group equal ones as a power: 60 = 2² · 3 · 5.') }
          ] },
          { type: 'check', question: { id: 'c-tree72', type: 'mcq',
            figure: { svg: picTree72, alt: q('Sơ đồ cây của 72: 72 thành 8 nhân 9; 8 thành 2 nhân 4; 4 thành 2 nhân 2; 9 thành 3 nhân 3.', 'Factor tree of 72: 72 into 8 times 9; 8 into 2 times 4; 4 into 2 times 2; 9 into 3 times 3.') },
            prompt: q('Nhìn sơ đồ cây của 72. Kết quả phân tích viết gọn là gì?', 'Look at the factor tree of 72. What is the short form of the result?'),
            options: [
              { text: q('72 = 2³ · 3²', '72 = 2³ · 3²'), correct: true, feedback: q('Đếm lá: ba lá 2 và hai lá 3, nên 72 = 2³ · 3².', 'Count the leaves: three 2s and two 3s, so 72 = 2³ · 3².') },
              { text: q('72 = 8 · 9', '72 = 8 · 9'), feedback: q('8 và 9 là hợp số, chưa phải lá cuối. Phải tách tiếp xuống tới các lá màu xanh.', '8 and 9 are composite, not the last leaves. Keep going down to the green leaves.') },
              { text: q('72 = 2² · 3³', '72 = 2² · 3³'), feedback: q('Số mũ bị đổi chỗ. Cây có ba lá 2 và hai lá 3, mà 2² · 3³ = 108.', 'The exponents are swapped. The tree has three 2s and two 3s, and 2² · 3³ = 108.') }
            ],
            explain: q('Số mũ là số lần thừa số đó xuất hiện ở các lá.', 'Each exponent is how many times that prime appears among the leaves.') } },
          { type: 'figure', svg: picColumn,
            alt: q('Sơ đồ cột của 60: 60 chia 2 được 30, 30 chia 2 được 15, 15 chia 3 được 5, 5 chia 5 được 1. Vậy 60 = 2² · 3 · 5.', 'Column method for 60: 60 divided by 2 is 30, 30 by 2 is 15, 15 by 3 is 5, 5 by 5 is 1. So 60 = 2² · 3 · 5.'),
            caption: q('Sơ đồ cột: mỗi bước chia cho ước nguyên tố nhỏ nhất, viết bên phải, đến khi còn 1.', 'Column method: each step divides by the smallest prime divisor, written on the right, until 1 is left.') },
          { type: 'callout', kind: 'myth', text: q('**“60 = 4 · 15 là đã phân tích xong.”** Chưa: 4 và 15 là hợp số, còn tách được. Chỉ dừng khi mọi thừa số đều là số nguyên tố: 60 = 2² · 3 · 5.', '**“60 = 4 · 15 is finished.”** Not yet: 4 and 15 are composite and can still be split. Stop only when every factor is prime: 60 = 2² · 3 · 5.') },
          { type: 'callout', kind: 'tip', text: q('Tách theo cách nào thì kết quả viết gọn cũng chỉ có một. Số nguyên tố không cần tách: dạng phân tích của 7 chính là 7.', 'However you split, the short form of the result is always the same. A prime needs no splitting: the factorization of 7 is just 7.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ bốn ô quanh câu hỏi “số ước?”. Số nguyên tố: đúng 2 ước, ví dụ 2, 3, 5, 7, 11. Hợp số: nhiều hơn 2 ước, ví dụ 4, 6, 8, 9, 10. Số 0 và 1: không là cả hai. Sơ đồ cây của 60 cho 2² · 3 · 5.', 'A map of four boxes around the question “divisors?”. Prime: exactly 2 divisors, e.g. 2, 3, 5, 7, 11. Composite: more than 2 divisors, e.g. 4, 6, 8, 9, 10. 0 and 1: neither. The factor tree of 60 gives 2² · 3 · 5.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        links: [
          { lesson: 'm6-divisibility', note: q('Bài trước dạy tìm ước và dấu hiệu chia hết cho 2, 3, 5, 9. Bài này đếm số ước để chia loại, và dùng dấu hiệu chia hết để tìm nhanh một ước khác 1 và chính nó.', 'The last lesson taught finding divisors and the tests for 2, 3, 5 and 9. Here we count divisors to sort numbers, and use those tests to spot a divisor other than 1 and the number itself.') }
        ],
        keyPoints: [
          { svg: pic7, alt: q('7 chấm chỉ xếp được một hàng.', '7 dots fit only in one row.'), text: q('Số nguyên tố lớn hơn 1, chỉ có ước 1 và chính nó.', 'A prime is greater than 1, with divisors 1 and itself only.') },
          { svg: pic12, alt: q('12 chấm xếp được nhiều hình chữ nhật.', '12 dots make several rectangles.'), text: q('Hợp số lớn hơn 1, có nhiều hơn hai ước.', 'A composite is greater than 1, with more than two divisors.') },
          { svg: pic01, alt: q('Số 0 và số 1.', 'The numbers 0 and 1.'), text: q('0 và 1 không là số nguyên tố, không là hợp số.', '0 and 1 are neither prime nor composite.') },
          { svg: picTree60a, alt: q('Sơ đồ cây của 60.', 'The factor tree of 60.'), text: q('Tách đến khi mọi lá là số nguyên tố.', 'Split until every leaf is prime.') },
          { svg: picTree60b, alt: q('Một cây khác của 60 vẫn ra 2, 2, 3, 5.', 'Another tree of 60 still gives 2, 2, 3, 5.'), text: q('Tách cách nào cũng ra cùng một kết quả.', 'Any way of splitting gives the same result.') },
          { svg: picCompact, alt: q('60 = 2² · 3 · 5.', '60 = 2² · 3 · 5.'), text: q('Viết thừa số từ bé đến lớn, gộp bằng luỹ thừa.', 'Write factors smallest first, grouped as powers.') }
        ]
      },

      practice: {
        questions: [
          { id: 'p-sort', type: 'classify', kind: 'explain',
            prompt: q('Xếp mỗi số vào đúng nhóm.', 'Put each number in the right group.'),
            buckets: [
              { id: 'prime', label: q('Số nguyên tố', 'Prime') },
              { id: 'comp', label: q('Hợp số', 'Composite') },
              { id: 'neither', label: q('Không là cả hai', 'Neither') }
            ],
            items: [
              { text: q('2', '2'), bucket: 'prime', feedback: q('2 chỉ có hai ước là 1 và 2. Số chẵn này là số nguyên tố.', '2 has only the divisors 1 and 2. This even number is prime.') },
              { text: q('1', '1'), bucket: 'neither', feedback: q('1 chỉ có một ước, không đủ hai ước để là số nguyên tố.', '1 has only one divisor, not the two a prime needs.') },
              { text: q('0', '0'), bucket: 'neither', feedback: q('0 chia hết cho mọi số khác 0, nên có vô số ước. 0 không thuộc nhóm nào.', '0 is divisible by every non-zero number, so it has endless divisors. It is in neither group.') },
              { text: q('15', '15'), bucket: 'comp', feedback: q('15 tận cùng là 5 nên chia hết cho 5: 15 = 3 · 5. Có thêm ước nên là hợp số.', '15 ends in 5, so 5 divides it: 15 = 3 · 5. Extra divisors make it composite.') },
              { text: q('17', '17'), bucket: 'prime', feedback: q('17 không chia hết cho 2, 3, 5 hay số nào khác ngoài 1 và 17.', '17 is not divisible by 2, 3, 5 or anything except 1 and 17.') },
              { text: q('21', '21'), bucket: 'comp', feedback: q('21 lẻ nhưng 21 = 3 · 7, nên là hợp số.', '21 is odd, but 21 = 3 · 7, so it is composite.') },
              { text: q('23', '23'), bucket: 'prime', feedback: q('23 chỉ có hai ước là 1 và 23.', '23 has only two divisors: 1 and 23.') },
              { text: q('51', '51'), bucket: 'comp', feedback: q('5 + 1 = 6 chia hết cho 3, nên 51 chia hết cho 3: 51 = 3 · 17.', '5 + 1 = 6 is divisible by 3, so 51 is too: 51 = 3 · 17.') }
            ],
            explain: q('Đếm ước: đúng hai ước là số nguyên tố, nhiều hơn hai là hợp số; 0 và 1 đứng riêng.', 'Count divisors: exactly two means prime, more than two means composite; 0 and 1 stand apart.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            figure: { svg: picTree90, alt: q('Cây của bạn An: 90 thành 2 nhân 45; 45 thành 5 nhân 9. Lá 9 có viền đỏ và dấu hỏi. An viết 90 = 2 · 5 · 9.', 'An’s tree: 90 into 2 times 45; 45 into 5 times 9. The leaf 9 has a red border and a question mark. An writes 90 = 2 · 5 · 9.') },
            prompt: q('Bạn An phân tích 90 ra thừa số nguyên tố và viết 90 = 2 · 5 · 9. An sai ở đâu?', 'An factorizes 90 into primes and writes 90 = 2 · 5 · 9. What is An’s mistake?'),
            options: [
              { text: q('9 chưa là số nguyên tố, phải tách tiếp', '9 is not prime and must be split again'), correct: true, feedback: q('9 = 3 · 3 nên còn tách được. Kết quả đúng: 90 = 2 · 3² · 5.', '9 = 3 · 3, so it can still be split. The right result is 90 = 2 · 3² · 5.') },
              { text: q('Không sai, vì 2 · 5 · 9 đúng bằng 90', 'No mistake, since 2 · 5 · 9 is 90'), feedback: q('Tích bằng 90 là chưa đủ. Mọi thừa số còn phải là số nguyên tố, mà 9 có ước 3.', 'A product equal to 90 is not enough. Every factor must be prime, and 9 has the divisor 3.') },
              { text: q('Sai vì phải bắt đầu tách 90 = 9 · 10', 'Wrong because 90 must start as 9 · 10'), feedback: q('Bắt đầu tách từ đâu cũng được. Lỗi nằm ở lá 9 chưa được tách.', 'You may start splitting anywhere. The mistake is the leaf 9 that was not split.') }
            ],
            explain: q('Phân tích xong khi mọi thừa số là số nguyên tố.', 'A factorization is finished only when every factor is prime.') },

          { id: 'p-two', type: 'mcq', kind: 'explain',
            prompt: q('Bạn Bình nói: “2 là hợp số vì 2 là số chẵn.” Con thấy thế nào?', 'Binh says: “2 is composite because 2 is even.” What do you think?'),
            options: [
              { text: q('Bình sai: 2 chỉ có hai ước là 1 và 2', 'Binh is wrong: 2 has only divisors 1 and 2'), correct: true, feedback: q('Chuẩn rồi. Số chẵn lớn hơn 2 mới có thêm ước 2. Riêng 2 thì ước 2 chính là nó.', 'Right. Even numbers above 2 gain the extra divisor 2. For 2 itself, that divisor is the number.') },
              { text: q('Bình đúng: số chẵn đều chia hết cho 2', 'Binh is right: all even numbers divide by 2'), feedback: q('2 chia hết cho 2, nhưng 2 là chính nó. Hợp số cần một ước khác 1 và chính nó.', '2 divides by 2, but that is itself. A composite needs a divisor other than 1 and itself.') },
              { text: q('Bình đúng: số nguyên tố luôn là số lẻ', 'Binh is right: primes are always odd'), feedback: q('Có một số nguyên tố chẵn, đó là 2. Mọi số nguyên tố khác mới là số lẻ.', 'There is one even prime: 2. All the other primes are odd.') }
            ],
            explain: q('2 là số nguyên tố chẵn duy nhất.', '2 is the only even prime.') },

          { id: 'p-connect', type: 'mcq', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 396\" role=\"img\" aria-label=\"Sơ đồ nối dấu hiệu chia hết cho 3 với nhận biết hợp số 111\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Bài trước: Chia hết cho 3</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Earlier: Divisible by 3</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">1 + 1 + 1 = 3 ⋮ 3</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"137\" font-size=\"22\">111 chia hết cho 3</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"160\" font-size=\"18\">111 is divisible by 3</text></g><path d=\"M200,184 L200,212 M193,203 L200,212 L207,203\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"218\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"252\" font-size=\"22\">Số nguyên tố / Hợp số</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"275\" font-size=\"18\">Prime vs composite</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"309\" font-size=\"24\">111 = 3 × 37</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"341\" font-size=\"22\">Có ước khác 1 và 111 → Hợp số</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"364\" font-size=\"18\">Extra factor → Composite</text></g></svg>", alt: {"vi":"Tổng các chữ số của 111 bằng 3 chia hết cho 3 nên 111 là hợp số.","en":"The digits of 111 sum to 3 (divisible by 3), so 111 is composite."} },
            prompt: q('Nhớ dấu hiệu chia hết cho 3 ở bài trước. Số 111 là số nguyên tố hay hợp số?', 'Remember the test for divisibility by 3 from the last lesson. Is 111 prime or composite?'),
            options: [
              { text: q('Hợp số, vì 1 + 1 + 1 = 3 chia hết cho 3', 'Composite: 1 + 1 + 1 = 3 divides by 3'), correct: true, feedback: q('Tổng các chữ số chia hết cho 3 nên 111 chia hết cho 3: 111 = 3 · 37.', 'The digit sum divides by 3, so 111 does too: 111 = 3 · 37.') },
              { text: q('Số nguyên tố, vì không chia hết cho 2 và 5', 'Prime, because 2 and 5 do not divide it'), feedback: q('Không chia hết cho 2 và 5 chưa đủ. Con thử tiếp dấu hiệu chia hết cho 3.', 'Not dividing by 2 or 5 is not enough. Try the test for 3 as well.') },
              { text: q('Số nguyên tố, vì 111 là số lẻ', 'Prime, because 111 is odd'), feedback: q('Số lẻ vẫn có thể là hợp số, như 9 hay 15. 111 có ước 3.', 'Odd numbers can be composite, like 9 or 15. 111 has the divisor 3.') }
            ],
            explain: q('Dấu hiệu chia hết giúp tìm nhanh một ước khác 1 và chính nó. Tìm được là biết hợp số.', 'Divisibility tests quickly find a divisor other than 1 and the number. Finding one proves it is composite.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu một số lớn hơn 5 và có chữ số tận cùng là 5 thì số đó là gì?', 'If a number is greater than 5 and ends in 5, what is it?'),
            options: [
              { text: q('Chắc chắn là hợp số', 'Surely composite'), correct: true, feedback: q('Nó chia hết cho 5, mà 5 khác 1 và khác chính nó. Ví dụ 25, 35, 95.', 'It is divisible by 5, and 5 is neither 1 nor the number. Examples: 25, 35, 95.') },
              { text: q('Chắc chắn là số nguyên tố', 'Surely prime'), feedback: q('Thử 15: 15 = 3 · 5, có bốn ước. Tận cùng là 5 thì luôn có thêm ước 5.', 'Try 15: 15 = 3 · 5, with four divisors. Ending in 5 always gives the extra divisor 5.') },
              { text: q('Là số nguyên tố nếu nó lẻ', 'Prime if it is odd'), feedback: q('Số tận cùng là 5 luôn lẻ, mà 25 vẫn là hợp số vì 25 = 5 · 5.', 'A number ending in 5 is always odd, yet 25 = 5 · 5 is composite.') }
            ],
            explain: q('Chỉ cần tìm được một ước khác 1 và chính nó là đủ kết luận hợp số.', 'One divisor other than 1 and the number is enough to call it composite.') },

          { id: 'p-same', type: 'mcq', kind: 'what-if',
            prompt: q('Lan bắt đầu tách 36 = 4 · 9, còn Minh bắt đầu 36 = 6 · 6. Tách đến cùng, kết quả thế nào?', 'Lan starts with 36 = 4 · 9, Minh starts with 36 = 6 · 6. After splitting all the way, what happens?'),
            options: [
              { text: q('Cả hai cùng ra 2² · 3²', 'Both get 2² · 3²'), correct: true, feedback: q('Lan: 4 = 2 · 2, 9 = 3 · 3. Minh: 6 = 2 · 3 hai lần. Đều là hai số 2 và hai số 3.', 'Lan: 4 = 2 · 2, 9 = 3 · 3. Minh: 6 = 2 · 3 twice. Both have two 2s and two 3s.') },
              { text: q('Khác nhau, vì cách tách khác', 'Different, since they split differently'), feedback: q('Cây có thể khác, nhưng các lá luôn như nhau. Con thử tách cả hai cây xem.', 'The trees can differ, but the leaves are always the same. Try splitting both trees.') },
              { text: q('Minh ra 6², Lan ra 2² · 3²', 'Minh gets 6², Lan gets 2² · 3²'), feedback: q('6 là hợp số nên chưa được dừng. Tách 6 = 2 · 3 thì Minh cũng ra 2² · 3².', '6 is composite, so Minh cannot stop there. Splitting 6 = 2 · 3 also gives 2² · 3².') }
            ],
            explain: q('Một số chỉ có một cách phân tích ra thừa số nguyên tố, không kể thứ tự.', 'A number has only one prime factorization, apart from the order.') },

          { id: 'p-sieve', type: 'order', kind: 'explain',
            prompt: q('Xếp các bước của sàng Eratosthenes theo đúng thứ tự.', 'Put the steps of the sieve of Eratosthenes in order.'),
            items: [
              { text: q('Gạch số 1', 'Cross out 1') },
              { text: q('Khoanh 2, gạch các bội của 2 lớn hơn 2', 'Circle 2, cross out multiples of 2 above 2') },
              { text: q('Khoanh 3, gạch các bội của 3 lớn hơn 3', 'Circle 3, cross out multiples of 3 above 3') },
              { text: q('Làm tiếp với 5, rồi 7', 'Go on with 5, then 7') },
              { text: q('Các số không bị gạch là số nguyên tố', 'The numbers left are the primes') }
            ],
            wrongFeedback: q('Mỗi lần, con khoanh số nhỏ nhất chưa bị gạch rồi mới gạch bội của nó. Số 1 bị gạch đầu tiên.', 'Each time, circle the smallest number not crossed out, then cross out its multiples. 1 goes first.'),
            explain: q('Số chưa bị gạch thì không là bội của số nào nhỏ hơn nó (trừ 1), nên là số nguyên tố.', 'A number never crossed out is not a multiple of any smaller number except 1, so it is prime.') },

          { id: 'p-count', type: 'numeric', kind: 'compute',
            prompt: q('Có bao nhiêu số nguyên tố nhỏ hơn 20?', 'How many primes are less than 20?'),
            answer: 8, tolerance: 0,
            commonErrors: [
              { value: 9, feedback: q('Có lẽ con đã đếm cả số 1. Số 1 không là số nguyên tố.', 'You probably counted 1. 1 is not a prime.') },
              { value: 7, feedback: q('Có lẽ con đã bỏ quên số 2. Số 2 chẵn nhưng vẫn là số nguyên tố.', 'You probably left out 2. It is even but still prime.') }
            ],
            wrongFeedback: q('Con viết các số từ 1 đến 19, gạch 1 rồi gạch bội của 2 và 3 (trừ 2 và 3), sau đó đếm số còn lại.', 'Write 1 to 19, cross out 1, then the multiples of 2 and 3 (keeping 2 and 3), and count what is left.'),
            explain: q('Đó là 2, 3, 5, 7, 11, 13, 17, 19: tất cả 8 số.', 'They are 2, 3, 5, 7, 11, 13, 17, 19: 8 numbers.') }
        ]
      },

      apply: {
        intro: q('Số nguyên tố có mặt ở những chỗ cần **chia đều**: xếp hàng, đóng hộp, và cả trong mật mã máy tính.', 'Primes show up wherever we **share equally**: lining up, packing boxes, even computer codes.'),
        figure: { svg: figBoxes,
          alt: q('30 cái bánh xếp vào 5 hộp, mỗi hộp 6 cái. 30 = 2 · 3 · 5.', '30 cakes packed in 5 boxes of 6. 30 = 2 · 3 · 5.'),
          caption: q('30 = 2 · 3 · 5 nên có nhiều cách chia hộp đều.', '30 = 2 · 3 · 5, so there are many equal ways to box them.') },
        questions: [
          { id: 'a-rows', type: 'mcq', kind: 'real-world',
            prompt: q('Thầy muốn xếp 29 bạn thành nhiều hàng đều nhau, mỗi hàng nhiều hơn 1 bạn. Có được không?', 'The teacher wants 29 children in several equal rows, more than 1 child per row. Is it possible?'),
            options: [
              { text: q('Không, vì 29 là số nguyên tố', 'No, because 29 is prime'), correct: true, feedback: q('29 chỉ có ước 1 và 29, nên chỉ xếp được 1 hàng 29 bạn hoặc 29 hàng 1 bạn.', '29 has only the divisors 1 and 29: one row of 29, or 29 rows of 1.') },
              { text: q('Được: 3 hàng, mỗi hàng 9 bạn', 'Yes: 3 rows of 9'), feedback: q('3 · 9 = 27, còn thừa 2 bạn. 29 không chia hết cho 3.', '3 · 9 = 27, leaving 2 children out. 29 is not divisible by 3.') },
              { text: q('Được: 2 hàng, mỗi hàng 14 bạn', 'Yes: 2 rows of 14'), feedback: q('2 · 14 = 28, còn thừa 1 bạn. 29 là số lẻ nên không chia hết cho 2.', '2 · 14 = 28, leaving 1 child out. 29 is odd, so 2 does not divide it.') }
            ],
            explain: q('Số người là số nguyên tố thì không xếp được thành nhiều hàng đều nhau.', 'A prime number of people cannot form several equal rows.') },

          { id: 'a-boxes', type: 'multi', kind: 'real-world',
            prompt: q('Có 30 cái bánh, xếp vào các hộp, mỗi hộp số bánh như nhau và nhiều hơn 1 cái. Mỗi hộp có thể có mấy cái? Chọn mọi đáp án đúng.', '30 cakes go into boxes with the same number in each, more than 1 per box. How many can each box hold? Choose all correct answers.'),
            options: [
              { text: q('2 cái', '2 cakes'), correct: true, feedback: q('30 = 2 · 15: 15 hộp, mỗi hộp 2 cái.', '30 = 2 · 15: 15 boxes of 2.') },
              { text: q('4 cái', '4 cakes'), feedback: q('30 không có thừa số 2², nên không chia hết cho 4: 30 : 4 dư 2.', '30 has no factor 2², so 4 does not divide it: 30 ÷ 4 leaves 2.') },
              { text: q('6 cái', '6 cakes'), correct: true, feedback: q('6 = 2 · 3 nằm trong 2 · 3 · 5: 5 hộp, mỗi hộp 6 cái.', '6 = 2 · 3 is inside 2 · 3 · 5: 5 boxes of 6.') },
              { text: q('7 cái', '7 cakes'), feedback: q('7 không có trong 2 · 3 · 5, nên 30 không chia hết cho 7.', '7 is not among 2 · 3 · 5, so 7 does not divide 30.') },
              { text: q('15 cái', '15 cakes'), correct: true, feedback: q('15 = 3 · 5: 2 hộp, mỗi hộp 15 cái.', '15 = 3 · 5: 2 boxes of 15.') }
            ],
            explain: q('Số bánh mỗi hộp phải là ước của 30 = 2 · 3 · 5, tức là tích của một vài thừa số trong đó.', 'The number per box must divide 30 = 2 · 3 · 5, so it is a product of some of those factors.') },

          { id: 'a-code', type: 'mcq', kind: 'real-world',
            prompt: q('Một trò mật mã giấu số 91 là tích của hai số nguyên tố. Đó là hai số nào?', 'A code game hides 91 as the product of two primes. Which two?'),
            options: [
              { text: q('7 và 13', '7 and 13'), correct: true, feedback: q('7 · 13 = 91, và cả 7 lẫn 13 đều là số nguyên tố.', '7 · 13 = 91, and both 7 and 13 are prime.') },
              { text: q('1 và 91', '1 and 91'), feedback: q('1 · 91 = 91, nhưng 1 không là số nguyên tố, và 91 cũng không.', '1 · 91 = 91, but 1 is not prime, and neither is 91.') },
              { text: q('3 và 31', '3 and 31'), feedback: q('3 · 31 = 93, không phải 91. Tổng chữ số của 91 là 10, nên 91 không chia hết cho 3.', '3 · 31 = 93, not 91. The digit sum of 91 is 10, so 3 does not divide it.') }
            ],
            explain: q('91 trông giống số nguyên tố nhưng là hợp số: 91 = 7 · 13. Máy tính giữ bí mật nhờ tích của những số nguyên tố rất lớn.', '91 looks prime but is composite: 91 = 7 · 13. Computers keep secrets with products of very large primes.') }
        ],
        mission: q('Con lấy 12 hạt đậu, rồi 13 hạt đậu. Thử xếp mỗi đống thành hình chữ nhật nhiều hàng đều nhau. Đống nào xếp được, đống nào không? Thử thêm với 15 và 17 hạt.', 'Take 12 beans, then 13 beans. Try to lay each pile out as a rectangle of equal rows. Which pile works and which does not? Try 15 and 17 beans too.')
      },

      review: {
        cards: [
          { id: 'prime-def', front: q('Số nguyên tố là gì? Cho ví dụ.', 'What is a prime number? Give examples.'),
            back: q('Số tự nhiên lớn hơn 1, chỉ có hai ước là 1 và chính nó. Ví dụ 2, 3, 5, 7, 11, 13.', 'A natural number greater than 1 whose only divisors are 1 and itself. For example 2, 3, 5, 7, 11, 13.'),
            figure: { svg: pic7, alt: q('7 chấm chỉ xếp được một hàng.', '7 dots fit only in one row.') } },
          { id: 'odd-nine', front: q('Vì sao 9 là hợp số dù 9 là số lẻ?', 'Why is 9 composite even though it is odd?'),
            back: q('9 = 3 · 3, nên 9 có ba ước 1, 3, 9. Lẻ hay chẵn không quyết định số nguyên tố.', '9 = 3 · 3, so 9 has three divisors: 1, 3, 9. Odd or even does not decide primality.') },
          { id: 'zero-one', front: q('Vì sao 1 không là số nguyên tố?', 'Why is 1 not a prime?'),
            back: q('1 chỉ có một ước là 1, mà số nguyên tố cần đúng hai ước. 1 cũng không là hợp số.', '1 has only one divisor, 1, but a prime needs exactly two. 1 is not composite either.') },
          { id: 'even-prime', front: q('Số nguyên tố chẵn nào là duy nhất? Vì sao?', 'Which is the only even prime? Why?'),
            back: q('Số 2. Mọi số chẵn lớn hơn 2 đều có thêm ước 2, nên là hợp số.', '2. Every even number above 2 has the extra divisor 2, so it is composite.') },
          { id: 'tree-stop', front: q('Khi nào sơ đồ cây dừng lại?', 'When does a factor tree stop?'),
            back: q('Khi mọi lá đều là số nguyên tố. Đếm lá để viết số mũ: 72 = 2³ · 3².', 'When every leaf is prime. Count the leaves for the exponents: 72 = 2³ · 3².'),
            figure: { svg: picTree72, alt: q('Sơ đồ cây của 72 với các lá 2, 2, 2, 3, 3.', 'Factor tree of 72 with leaves 2, 2, 2, 3, 3.') } },
          { id: 'not-done', front: q('60 = 4 · 15 đã là phân tích ra thừa số nguyên tố chưa?', 'Is 60 = 4 · 15 a prime factorization?'),
            back: q('Chưa. 4 và 15 là hợp số. Tách tiếp được 60 = 2² · 3 · 5.', 'No. 4 and 15 are composite. Splitting further gives 60 = 2² · 3 · 5.') },
          { id: 'same-result', front: q('Hai bạn tách 60 theo hai cây khác nhau. Kết quả có khác không?', 'Two friends split 60 with different trees. Do the results differ?'),
            back: q('Không. Xếp từ bé đến lớn, cả hai đều được 60 = 2² · 3 · 5.', 'No. Written smallest first, both get 60 = 2² · 3 · 5.') },
          { id: 'link-tests', front: q('Dấu hiệu chia hết giúp gì khi xét một số có là hợp số không?', 'How do divisibility tests help decide whether a number is composite?'),
            back: q('Chúng tìm nhanh một ước khác 1 và chính nó. Ví dụ 1 235 tận cùng là 5, nên chia hết cho 5 và là hợp số.', 'They quickly find a divisor other than 1 and the number. For example 1 235 ends in 5, so 5 divides it and it is composite.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
