/* [Opus] m2-add-sub-100 · Cộng, trừ có nhớ trong phạm vi 100 (grade 2, Toán). docs/LOP1-LOP2.md §3.4.
 * Based on the Toán 2 programme (GDPT 2018), topic "Phép cộng, phép trừ (có nhớ) trong phạm vi 100". CHỜ ĐỐI CHIẾU SGK:
 * lesson name, lesson number and wording ("đặt tính", "viết 3 nhớ 1", "thanh chục", "khối đơn vị", "đổi 1 chục lấy 10
 * đơn vị") have not been checked against the Kết nối tri thức book (no Toán 2 PDF in Book Source on 06/12/2026).
 * The pictures use base-ten blocks (a rod = 1 chục, a cube = 1 đơn vị). The book may say "nhớ 1" for subtraction too (the
 * usual Vietnamese wording adds the 1 to the tens of the number taken away); this lesson shows the same idea as "đổi 1
 * chục lấy 10 đơn vị" with blocks, and the written column only carries the small 1 for addition.
 * Grade 2: three picture answers per question (two real mistakes each, for the read-aloud gate).
 * Counting rule used by the tests: obj-rod (one ten), obj-cube (one), obj-gone (crossed out), obj-stick, obj-bundle.
 * All text and drawings are original.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', RED = '#dc2626', GREY = '#475569', GREEN = '#15803d', BLUE = '#2563eb', OR = '#fdba74', SKY = '#93c5fd';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) { return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>'; }
  function say(x, y, s, size, fill) { return T(x, y, String(s), String(s), { size: size || 34, weight: 800, fill: fill || INK }); }
  function label(x, y, vi, en, size, fill) { return T(x, y, vi, en, { size: size || 26, weight: 800, fill: fill || INK }); }

  /* ---------- drawing kit ---------- */
  /** a rod of ten (cell c), standing at (x, y top) */
  function rod(x, y, c, fill, gone) {
    var s = '<g class="obj-rod' + (gone ? ' obj-gone' : '') + '"' + (gone ? ' opacity=".35"' : '') + '>';
    for (var j = 0; j < 10; j++) s += '<rect x="' + x + '" y="' + (y + j * c) + '" width="' + c + '" height="' + c + '" fill="' + (fill || OR) + '" stroke="' + INK + '" stroke-width="1.2"/>';
    if (gone) s += '<path d="M' + (x - 3) + ',' + (y + c) + ' L' + (x + c + 3) + ',' + (y + 9 * c) + '" stroke="#0f172a" stroke-width="4"/>';
    return s + '</g>';
  }
  function cube(x, y, c, fill, gone) {
    var s = '<rect class="obj-cube' + (gone ? ' obj-gone' : '') + '" x="' + x + '" y="' + y + '" width="' + c + '" height="' + c + '" fill="' + (fill || OR) + '" stroke="' + INK + '" stroke-width="1.5"' + (gone ? ' opacity=".35"' : '') + '/>';
    if (gone) s += '<path d="M' + (x + 2) + ',' + (y + 2) + ' L' + (x + c - 2) + ',' + (y + c - 2) + ' M' + (x + c - 2) + ',' + (y + 2) + ' L' + (x + 2) + ',' + (y + c - 2) + '" stroke="#0f172a" stroke-width="3"/>';
    return s;
  }
  /** blocks for numbers: groups = [[tens, ones, fill]], drawn tens at x0.., ones in a grid of `cols` at ox..; gone = { rods, cubes } crossed from the end */
  function blocks(groups, x0, ox, y, c, cols, gone) {
    var s = '', r = 0, k = 0, totalR = 0, totalC = 0;
    gone = gone || {};
    groups.forEach(function (g) { totalR += g[0]; totalC += g[1]; });
    groups.forEach(function (g) {
      for (var i = 0; i < g[0]; i++, r++) s += rod(x0 + r * (c + 5), y, c, g[2], r >= totalR - (gone.rods || 0));
      for (var j = 0; j < g[1]; j++, k++) s += cube(ox + (k % cols) * (c + 4), y + Math.floor(k / cols) * (c + 4), c, g[2], k >= totalC - (gone.cubes || 0));
    });
    return s;
  }
  function mat(x, y, w, h) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#fff" stroke="' + GREY + '" stroke-width="2"/><line x1="' + (x + w / 2) + '" y1="' + y + '" x2="' + (x + w / 2) + '" y2="' + (y + h) + '" stroke="' + GREY + '" stroke-width="3"/>';
  }
  /** a written column sum: digits right-aligned on the ones column at x, row height dy; carry: small digit over the tens */
  function column(x, y, top, bot, sign, res, opts) {
    opts = opts || {};
    var size = opts.size || 38, dx = size * 0.62, dy = size * 1.1, s = '';
    function num(str, yy, fill, shift) { str = String(str); for (var i = 0; i < str.length; i++) s += say(x - (str.length - 1 - i + (shift || 0)) * dx, yy, str[i], size, fill); }
    if (opts.carry) s += say(x - dx, y - size * 0.85, opts.carry, Math.max(22, Math.round(size * 0.6)), RED);
    num(top, y);
    num(bot, y + dy, opts.botFill, opts.botShift);
    s += say(x - 2.4 * dx, y + dy, sign, size);
    s += '<line x1="' + (x - 2.9 * dx) + '" y1="' + (y + dy + 12) + '" x2="' + (x + dx * 0.6) + '" y2="' + (y + dy + 12) + '" stroke="' + INK + '" stroke-width="3"/>';
    if (res !== '' && res != null) num(res, y + 2 * dy + 6, opts.resFill || INK);
    return s;
  }
  function bundle(x, y, h) {
    var s = '<g class="obj-bundle">';
    for (var i = 0; i < 10; i++) s += '<rect x="' + (x + i * 4) + '" y="' + y + '" width="3.5" height="' + h + '" fill="#f59e0b" stroke="#92400e" stroke-width=".8"/>';
    return s + '<rect x="' + (x - 2) + '" y="' + (y + h / 2 - 5) + '" width="44" height="10" rx="3" fill="' + RED + '"/></g>';
  }
  function sticks(n, x, y, h) { var s = ''; for (var i = 0; i < n; i++) s += '<rect class="obj-stick" x="' + (x + i * 9) + '" y="' + y + '" width="5" height="' + h + '" rx="2" fill="#f59e0b" stroke="#92400e" stroke-width="1"/>'; return s; }
  function numCard(n) { return pic(say(80, 82, n, String(n).length > 2 ? 48 : 56)); }
  function slate(text) { return '<rect x="60" y="14" width="280" height="76" rx="12" fill="#14532d" stroke="#78350f" stroke-width="8"/>' + T(200, 66, text, text, { size: 34, weight: 800, fill: '#f8fafc' }); }

  /* ---------- figures ---------- */
  var figHook = card(bundle(24, 30, 90) + bundle(74, 30, 90) + bundle(124, 30, 90) + sticks(8, 24, 136, 50) + say(100, 222, 38, 34) +
    say(200, 120, '+', 40) + bundle(232, 30, 90) + bundle(282, 30, 90) + sticks(4, 256, 136, 50) + say(300, 222, 24, 34), 240);

  var C = 13;
  var chain46 = card(mat(20, 14, 360, 158) + blocks([[4, 6, OR]], 44, 228, 22, C, 5) + label(110, 204, '4 chục', '4 tens', 28) + label(290, 204, '6 đơn vị', '6 ones', 28), 248);
  var chainAlign = card('<rect x="183" y="14" width="40" height="160" fill="#fef3c7"/><rect x="223" y="14" width="40" height="160" fill="#dbeafe"/>' +
    column(243, 66, 46, 7, '+', '', { size: 56 }) + label(110, 206, 'chục', 'tens', 26) + label(320, 206, 'đơn vị', 'ones', 26, BLUE) +
    arrow(140, 196, 196, 170, GREY, 3) + arrow(286, 196, 252, 170, BLUE, 3), 248);
  var chainCarry1 = card(mat(20, 14, 360, 160) + blocks([[3, 8, OR], [2, 4, SKY]], 40, 218, 22, C, 5) + say(200, 206, '8 + 4 = 12', 30), 225);
  var chainCarry2 = card(mat(20, 14, 360, 160) + blocks([[3, 0, OR], [2, 0, SKY]], 40, 218, 22, C, 5) + rod(40 + 5 * 18, 22, C, '#86efac') +
    blocks([[0, 2, SKY]], 0, 240, 108, C, 5) + (function () { var t = ''; for (var i = 0; i < 10; i++) t += '<rect class="obj-cube obj-moved" x="' + (222 + (i % 5) * 18) + '" y="' + (32 + Math.floor(i / 5) * 22) + '" width="' + C + '" height="' + C + '" fill="' + (i < 8 ? OR : SKY) + '" stroke="' + INK + '" stroke-width="1.5" opacity=".4"/>'; return t; })() +
    '<rect x="214" y="24" width="102" height="54" rx="8" fill="none" stroke="' + GREEN + '" stroke-width="3" stroke-dasharray="6 4"/>' +
    arrow(212, 52, 152, 52, GREEN, 4) + label(200, 206, '10 khối = 1 thanh', '10 cubes = 1 rod', 26), 248);
  var chainCarry3 = card(column(230, 70, 38, 24, '+', 62, { carry: 1, resFill: GREEN }) + label(80, 110, 'nhớ 1', 'carry 1', 28, RED) + arrow(124, 98, 186, 50, RED, 3), 225);

  var fig4736 = card(mat(20, 14, 360, 160) + blocks([[4, 7, OR], [3, 6, SKY]], 34, 218, 22, C, 5) + say(200, 208, '47 + 36 = ?', 34), 225);

  var chainBorrow1 = card(mat(20, 14, 360, 160) + blocks([[5, 2, OR]], 50, 224, 22, C, 5) + [2, 3, 4, 5, 6].map(function (k) { return '<rect class="missing" x="' + (224 + (k % 5) * 17) + '" y="' + (22 + Math.floor(k / 5) * 17) + '" width="' + C + '" height="' + C + '" fill="none" stroke="' + RED + '" stroke-width="2.5" stroke-dasharray="4 3"/>'; }).join('') +
    say(200, 206, '52 − 17 = ?', 32), 225);
  var chainBorrow2 = card(mat(20, 14, 360, 160) + blocks([[4, 12, OR]], 50, 224, 22, C, 5) + '<rect x="216" y="16" width="' + (5 * 17 + 12) + '" height="' + (2 * 17 + 4) + '" fill="none" stroke="' + GREEN + '" stroke-width="3" stroke-dasharray="6 4"/>' +
    label(200, 204, '1 thanh = 10 khối', '1 rod = 10 cubes', 26), 248);
  var chainBorrow3 = card(mat(20, 14, 360, 160) + blocks([[4, 12, OR]], 50, 224, 22, C, 5, { rods: 1, cubes: 7 }) + say(200, 206, '52 − 17 = 35', 32, GREEN), 225);

  var fig6427 = card(mat(20, 14, 360, 160) + blocks([[6, 4, OR]], 40, 224, 22, C, 5) + say(200, 206, '64 − 27 = ?', 32), 225);

  var figSummary = (function () {
    function box(x, y) { return '<rect x="' + x + '" y="' + y + '" width="180" height="176" rx="14" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>'; }
    var s = box(14, 14) + box(206, 14) + box(14, 202) + box(206, 202);
    s += column(122, 54, 46, 7, '+', '', { size: 28 }) + label(104, 152, 'thẳng cột', 'line up', 26);
    s += column(314, 54, 38, 24, '+', 62, { size: 26, carry: 1 }) + label(296, 152, 'nhớ 1', 'carry 1', 26, RED);
    s += blocks([[5, 11, OR]], 24, 108, 220, 9, 5, { rods: 2, cubes: 3 }) + label(104, 344, 'đổi 1 chục', 'break a ten', 26);
    s += say(296, 256, '61 − 23 = 38', 26) + say(296, 294, '38 + 23 = 61', 26, GREEN) + label(296, 344, 'thử lại', 'check', 26);
    return card(s, 392);
  })();

  var kp46 = card(blocks([[4, 6, OR]], 20, 104, 24, 11, 3) + say(286, 100, '46 = 40 + 6', 30), 170);
  var kpAlign = card('<rect x="156" y="20" width="28" height="134" fill="#dbeafe"/>' + column(170, 60, 46, 7, '+', 53), 175);
  var kpCarry = card(column(160, 60, 38, 24, '+', 62, { carry: 1 }) + label(300, 100, 'nhớ 1', 'carry 1', 30, RED), 175);
  var kpBorrow = card(blocks([[4, 12, OR]], 30, 120, 24, 11, 5) + label(300, 100, '1 chục = 10', '1 ten = 10', 28), 170);
  var kpCheck = card(say(200, 72, '61 − 23 = 38', 38) + say(200, 136, '38 + 23 = 61', 38, GREEN), 170);

  var figNa = card(slate('38 + 25 = 53') + column(220, 140, 38, 25, '+', 53, { size: 30 }), 250);
  var figForgetHint = pic('<circle cx="90" cy="21" r="12" fill="#fee2e2" stroke="' + RED + '" stroke-width="2.5" stroke-dasharray="4 3"/>' +
    say(90, 28, 1, 22, RED) + column(104, 54, 38, 25, '+', '??', { size: 22, resFill: RED }));
  var fig3821 = card(mat(20, 14, 360, 150) + blocks([[3, 8, OR], [2, 1, SKY]], 40, 218, 22, C, 5) + say(200, 200, '38 + 21 = ?', 34), 220);
  /** where does the 5 of 38 + 5 go? answers drawn as columns */
  function alignPic(where) {
    var s = say(96, 42, 3, 30) + say(116, 42, 8, 30) + say(52, 78, '+', 30) + '<line x1="40" y1="88" x2="130" y2="88" stroke="' + INK + '" stroke-width="3"/>';
    if (where === 'ones') s += say(116, 78, 5, 30, BLUE);
    else if (where === 'tens') s += say(96, 78, 5, 30, BLUE);
    else s += say(106, 78, '?', 30, BLUE);
    return pic(s);
  }
  var fig385 = card(column(220, 70, 38, '', '+', '') + say(310, 110, '5', 44, BLUE) + arrow(290, 100, 250, 100, GREY, 4), 200);
  var fig7236 = card(mat(20, 14, 360, 160) + blocks([[7, 2, OR]], 30, 230, 22, C, 5) + say(200, 206, '72 − 36 = ?', 32), 225);
  var figBook = card('<path d="M50,26 h140 v144 h-140 z" fill="#fde68a" stroke="#92400e" stroke-width="3"/><path d="M190,26 h150 v144 h-150 z" fill="#fef3c7" stroke="#92400e" stroke-width="3"/>' +
    say(120, 112, 45, 42) + label(265, 68, 'đã đọc', 'read', 26) + say(265, 148, 28, 36, BLUE) + label(200, 206, 'còn mấy trang?', 'pages left?', 26), 248);
  var figNotebooks = card(label(100, 30, 'lớp 2A', 'class 2A', 26) + blocks([[3, 6, OR]], 28, 100, 82, 10, 3) + say(200, 136, '+', 40) +
    label(300, 30, 'lớp 2B', 'class 2B', 26) + blocks([[2, 7, SKY]], 236, 290, 82, 10, 3) + say(100, 222, 36, 30) + say(300, 222, 27, 30), 248);

  var lesson = {
    id: 'm2-add-sub-100',
    version: 4,
    minutes: 15,
    summary: q('38 + 24 bằng 52 hay 62? Đổi 10 khối lấy 1 thanh là biết.', 'Is 38 + 24 equal to 52 or 62? Swap 10 cubes for a rod and see.'),
    terms: [
      { vi: 'hàng chục', en: 'tens' },
      { vi: 'hàng đơn vị', en: 'ones' },
      { vi: 'đặt tính', en: 'write the sum in columns' },
      { vi: 'nhớ 1', en: 'carry 1' },
      { vi: 'đổi 1 chục lấy 10 đơn vị', en: 'break a ten into 10 ones' },
      { vi: 'thử lại', en: 'check' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Đặt tính thẳng cột cộng có nhớ trong phạm vi 100', en: 'Column addition with regrouping within 100' },
        url: 'https://www.youtube.com/watch?v=sQf1Fw1y2nQ' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Trừ có nhớ hai số có hai chữ số bằng đổi 1 chục', en: 'Subtracting two-digit numbers by regrouping a ten' },
        url: 'https://www.youtube.com/watch?v=4eTt1KsJrW8' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Trừ có nhớ số hai chữ số cho số một chữ số', en: 'Regrouping to subtract one-digit from two-digit' },
        url: 'https://www.youtube.com/watch?v=WoEpj1MYxBs' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Cộng, trừ có nhớ bằng khối chục (tiếng Anh)', 'Regrouping with base-ten blocks'), url: searchUrl('two digit addition subtraction regrouping base ten blocks grade 2') }
    ],
    steps: {
      hook: {
        scenario: q('Có 38 que tính, thêm 24 que nữa.', 'There are 38 sticks, and 24 more.'),
        figure: { svg: figHook, alt: q('3 bó mười que và 8 que rời, cộng 2 bó mười que và 4 que rời.', '3 bundles of ten and 8 sticks, plus 2 bundles of ten and 4 sticks.') },
        prompt: q('Có tất cả bao nhiêu que tính?', 'How many sticks are there altogether?'),
        options: [
          { text: q('52 que', '52 sticks'), svg: numCard(52), alt: q('Số 52.', 'The number 52.') },
          { text: q('62 que', '62 sticks'), svg: numCard(62), alt: q('Số 62.', 'The number 62.') }
        ],
        answer: 1,
        reveal: q('62 que. 8 và 4 là 12 que, bó 10 que thành 1 bó nữa. 38 + 24 = 62.', '62 sticks. 8 and 4 make 12; tie 10 into one more bundle. 38 + 24 = 62.')
      },
      explore: {
        intro: q('Con đổi 10 khối lấy 1 thanh khi cộng, đổi 1 thanh lấy 10 khối khi trừ.', 'Swap 10 cubes for a rod when adding; swap a rod for 10 cubes when taking away.'),
        widget: 'm2-add-sub-100/blocks',
        tasks: [
          { id: 'carry', text: q('Làm 38 + 24: đổi 10 khối lấy 1 thanh.', 'Do 38 + 24: swap 10 cubes for a rod.'), auto: true },
          { id: 'borrow', text: q('Bấm Trừ, làm 61 − 23: đổi 1 thanh lấy 10 khối.', 'Press Take away, do 61 − 23: swap a rod for 10 cubes.'), auto: true },
          { id: 'three', text: q('Làm xong ba phép tính.', 'Finish three sums.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Chục và đơn vị', 'Tens and ones'), items: [
            { text: q('46 là 4 chục và 6 đơn vị.', '46 is 4 tens and 6 ones.'), svg: chain46, alt: q('Bảng chục và đơn vị: 4 thanh chục và 6 khối đơn vị.', 'A tens and ones mat: 4 rods of ten and 6 single cubes.') },
            { text: q('Đặt tính: đơn vị thẳng cột đơn vị.', 'Line up ones under ones.'), svg: chainAlign, alt: q('Phép tính cột 46 + 7. Số 7 nằm thẳng dưới số 6, trong cột đơn vị.', 'The column sum 46 + 7. The 7 sits under the 6, in the ones column.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('Tính 46 + 7, đừng viết 7 dưới số 4. Viết 7 dưới số 6, thẳng cột đơn vị.', 'For 46 + 7, don\'t write 7 under the 4. Write it under the 6, in the ones column.') },
          { type: 'chain', title: q('Cộng có nhớ', 'Adding with a carry'), items: [
            { text: q('38 + 24: có 8 + 4 = 12 khối.', '38 + 24: 8 + 4 = 12 cubes.'), svg: chainCarry1, alt: q('5 thanh chục và 12 khối đơn vị, của hai số 38 và 24.', '5 rods and 12 cubes, from 38 and 24.') },
            { text: q('Đổi 10 khối lấy 1 thanh.', 'Swap 10 cubes for 1 rod.'), svg: chainCarry2, alt: q('10 khối mờ xếp hai hàng năm được khoanh lại, đổi thành một thanh chục mới màu xanh lá. Còn 2 khối.', '10 faded cubes in two rows of five are circled and swapped for a new green rod. 2 cubes are left.') },
            { text: q('Viết 2, nhớ 1. Được 62.', 'Write 2, carry 1. It makes 62.'), svg: chainCarry3, alt: q('Phép tính cột 38 + 24 = 62, có số nhớ 1 nhỏ trên hàng chục.', 'The column sum 38 + 24 = 62, with a small carried 1 over the tens.') }
          ] },
          { type: 'check', question: {
            id: 'w-carry', type: 'mcq', prompt: q('47 + 36 bằng bao nhiêu?', 'What is 47 + 36?'),
            figure: { svg: fig4736, alt: q('7 thanh chục và 13 khối đơn vị, của hai số 47 và 36.', '7 rods and 13 cubes, from 47 and 36.') },
            options: [
              { text: q('83', '83'), svg: numCard(83), alt: q('Số 83.', 'The number 83.'), correct: true, feedback: q('Đúng rồi. 7 + 6 = 13 viết 3 nhớ 1, 4 + 3 thêm 1 là 8.', 'Correct. 7 + 6 = 13: write 3, carry 1; 4 + 3 plus 1 is 8.') },
              { text: q('73', '73'), svg: numCard(73), alt: q('Số 73.', 'The number 73.'), feedback: q('Con đổi 10 khối đơn vị thành 1 thanh chục rồi đếm lại số thanh nhé.', 'Swap 10 cubes for 1 rod, then count the tens rods again.') },
              { text: q('713', '713'), svg: numCard(713), alt: q('Số 713.', 'The number 713.'), feedback: q('Ở hàng đơn vị chỉ viết một chữ số, phần chục mới nhớ sang hàng chục.', 'Write only one digit in the ones, and carry the ten to the tens.') }
            ],
            explain: q('Hàng đơn vị được từ 10 trở lên thì viết số đơn vị, nhớ 1 sang hàng chục.', 'When the ones reach 10 or more, write the ones and carry 1 to the tens.')
          } },
          { type: 'chain', title: q('Trừ có nhớ', 'Taking away with regrouping'), items: [
            { text: q('52 − 17: có 2 khối, không đủ bớt 7.', '52 − 17: 2 cubes are not enough to take 7.'), svg: chainBorrow1, alt: q('5 thanh chục và 2 khối đơn vị. Bên cạnh có 5 ô trống viền đỏ: thiếu khối để bớt 7.', '5 rods and 2 cubes. Beside them, 5 empty red outlines: not enough cubes to take 7.') },
            { text: q('Đổi 1 thanh lấy 10 khối.', 'Swap 1 rod for 10 cubes.'), svg: chainBorrow2, alt: q('Còn 4 thanh chục và 12 khối đơn vị.', 'Now 4 rods and 12 cubes.') },
            { text: q('Bớt 7 khối và 1 thanh, còn 35.', 'Take 7 cubes and 1 rod: 35 left.'), svg: chainBorrow3, alt: q('Gạch 7 khối và 1 thanh. Còn 3 thanh và 5 khối. 52 − 17 = 35.', '7 cubes and 1 rod crossed out. 3 rods and 5 cubes are left. 52 − 17 = 35.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('52 − 17 không bằng 45. Đừng lấy 7 − 2. Hãy đổi 1 chục lấy 10 đơn vị.', '52 − 17 is not 45. Don\'t do 7 − 2. Break 1 ten into 10 ones.') },
          { type: 'check', question: {
            id: 'w-borrow', type: 'mcq', prompt: q('64 − 27 bằng mấy?', 'What is 64 − 27?'),
            figure: { svg: fig6427, alt: q('6 thanh chục và 4 khối đơn vị. 64 − 27 = ?', '6 rods and 4 cubes. 64 − 27 = ?') },
            options: [
              { text: q('37', '37'), svg: numCard(37), alt: q('Số 37.', 'The number 37.'), correct: true, feedback: q('Đúng rồi. Đổi 1 chục: 14 − 7 = 7, còn 5 chục trừ 2 chục là 3 chục.', 'Correct. Break a ten: 14 − 7 = 7, and 5 tens minus 2 tens is 3 tens.') },
              { text: q('43', '43'), svg: numCard(43), alt: q('Số 43.', 'The number 43.'), feedback: q('4 khối có đủ bớt 7 không? Con đổi 1 thanh chục lấy 10 khối trước nhé.', 'Are 4 cubes enough to take 7? Swap 1 rod for 10 cubes first.') },
              { text: q('47', '47'), svg: numCard(47), alt: q('Số 47.', 'The number 47.'), feedback: q('Sau khi đổi 1 thanh chục lấy 10 khối, hàng chục còn mấy thanh?', 'After swapping 1 rod for 10 cubes, how many rods remain?') }
            ],
            explain: q('Đơn vị không đủ bớt thì đổi 1 chục lấy 10 đơn vị, và nhớ hàng chục bớt đi 1.', 'Not enough ones? Break a ten into 10 ones, and remember the tens are one fewer.')
          } }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn khung nhỏ: đặt tính thẳng cột 46 + 7; cộng có nhớ 38 + 24 = 62; đổi 1 chục khi trừ 61 − 23; thử lại 38 + 23 = 61.', 'Four small boxes: line up 46 + 7; carry 1 in 38 + 24 = 62; break a ten in 61 − 23; check 38 + 23 = 61.') },
        keyPoints: [
          { text: q('46 = 40 + 6.', '46 = 40 + 6.'), svg: kp46, alt: q('4 thanh chục và 6 khối: 46 = 40 + 6.', '4 rods and 6 cubes: 46 = 40 + 6.') },
          { text: q('Đặt tính thẳng cột.', 'Line up the columns.'), svg: kpAlign, alt: q('46 + 7 = 53, số 7 thẳng cột đơn vị.', '46 + 7 = 53, the 7 in the ones column.') },
          { text: q('Đủ 10 đơn vị: nhớ 1.', '10 ones or more: carry 1.'), svg: kpCarry, alt: q('38 + 24 = 62, nhớ 1.', '38 + 24 = 62, carry 1.') },
          { text: q('Thiếu đơn vị: đổi 1 chục.', 'Short of ones: break a ten.'), svg: kpBorrow, alt: q('4 thanh chục và 12 khối: 1 chục đổi thành 10 đơn vị.', '4 rods and 12 cubes: a ten broken into 10 ones.') },
          { text: q('Thử lại bằng phép cộng.', 'Check with an addition.'), svg: kpCheck, alt: q('61 − 23 = 38, thử lại 38 + 23 = 61.', '61 − 23 = 38; check 38 + 23 = 61.') }
        ],
        links: [{ lesson: 'm2-add-sub-20', note: q('Ở hàng đơn vị vẫn là cộng, trừ qua 10, như 8 + 4 = 12 hay 12 − 7 = 5.', 'In the ones column it is still adding and subtracting across 10, like 8 + 4 = 12 or 12 − 7 = 5.') }]
      },
      practice: {
        questions: [
          { id: 'p-forget', type: 'mcq', kind: 'find-error',
            prompt: q('Na tính 38 + 25 = 53. Na sai ở đâu?', 'Na worked out 38 + 25 = 53. Where is the mistake?'),
            figure: { svg: figNa, alt: q('Bảng con ghi 38 + 25 = 53. Dưới bảng là phép tính cột 38 + 25 = 53, không có số nhớ.', 'A slate says 38 + 25 = 53. Below, the column sum 38 + 25 = 53 with no carry.') },
            options: [
              { text: q('Quên nhớ 1', 'Forgot to carry 1'), svg: figForgetHint, alt: q('Phép tính cột khoanh tròn chỗ nhớ 1 trên hàng chục.', 'The column sum circling the carry 1 spot over the tens.'), correct: true, feedback: q('Đúng rồi. 8 + 5 = 13 viết 3 nhớ 1, hàng chục phải thêm 1.', 'Correct. 8 + 5 = 13: write 3 and carry 1 to the tens.') },
              { text: q('Đặt lệch cột', 'Columns not lined up'), svg: pic(say(100, 42, 3, 30) + say(120, 42, 8, 30) + say(80, 78, 2, 30, BLUE) + say(100, 78, 5, 30, BLUE) + say(50, 78, '+', 30) + '<line x1="40" y1="88" x2="134" y2="88" stroke="' + INK + '" stroke-width="3"/>'), alt: q('Phép tính cột 38 + 25 đặt lệch: số 25 lùi sang trái một cột.', 'The column sum 38 + 25 not lined up: 25 sits one column to the left.'), feedback: q('Con nhìn phép tính cột trên bảng: hai chữ số hàng đơn vị đã thẳng chưa?', 'Look at the column sum on the board: are the ones already lined up?') },
              { text: q('Na không sai', 'Na is right'), svg: numCard(53), alt: q('Số 53.', 'The number 53.'), feedback: q('Con cộng hàng đơn vị 8 + 5 xem có đủ 10 để nhớ 1 không?', 'Add the ones 8 + 5: do they reach 10 so you must carry 1?') }
            ],
            explain: q('Hàng đơn vị được 13 thì viết 3, nhớ 1 sang hàng chục.', 'Ones make 13: write 3, carry 1 to the tens.') },
          { id: 'p-no-carry', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu là 38 + 21 thì có phải nhớ không?', 'If it is 38 + 21, do you need to carry?'),
            figure: { svg: fig3821, alt: q('5 thanh chục và 9 khối đơn vị, của hai số 38 và 21.', '5 rods and 9 cubes, from 38 and 21.') },
            options: [
              { text: q('Không phải nhớ', 'No carry'), svg: numCard('59'), alt: q('Số 59.', 'The number 59.'), correct: true, feedback: q('Đúng rồi. 8 + 1 = 9, chưa đủ 10 khối nên không nhớ.', 'Correct. 8 + 1 = 9, fewer than 10 cubes, so no carry.') },
              { text: q('Có nhớ 1 chục', 'Carry 1 ten'), svg: numCard('69'), alt: q('Số 69.', 'The number 69.'), feedback: q('Con cộng hàng đơn vị 8 + 1 xem đã đủ 10 khối để đổi chưa?', 'Add the ones 8 + 1: are there 10 cubes to swap yet?') },
              { text: q('Luôn phải nhớ', 'Always carry'), svg: pic(say(96, 30, 1, 22, RED) + column(110, 58, 38, 21, '+', '', { size: 24 })), alt: q('Phép tính 38 + 21 có số 1 nhớ ở trên hàng chục.', 'The sum 38 + 21 with a carried 1 above the tens.'), feedback: q('Con chỉ nhớ khi hàng đơn vị đủ 10 trở lên. Đếm lại số khối nhé.', 'Carry only when the ones reach 10 or more. Count the cubes again.') }
            ],
            explain: q('Hàng đơn vị chưa đủ 10 thì không nhớ.', 'If the ones are fewer than 10, there is no carry.') },
          { id: 'p-align', type: 'mcq', kind: 'explain',
            prompt: q('Đặt tính 38 + 5, viết số 5 ở đâu?', 'Writing 38 + 5 in columns: where does the 5 go?'),
            figure: { svg: fig385, alt: q('Số 38 ở trên, dấu cộng, và số 5 đang chờ đặt vào.', '38 on top, a plus sign, and a 5 waiting to be placed.') },
            options: [
              { text: q('Dưới số 8', 'Under the 8'), svg: alignPic('ones'), alt: q('Số 5 dưới số 8.', 'The 5 under the 8.'), correct: true, feedback: q('Đúng rồi. 5 là 5 đơn vị nên đặt thẳng cột đơn vị, dưới số 8.', 'Correct. 5 is 5 ones, so it goes in the ones column under 8.') },
              { text: q('Dưới số 3', 'Under the 3'), svg: alignPic('tens'), alt: q('Số 5 dưới số 3.', 'The 5 under the 3.'), feedback: q('Số 3 ở hàng chục, còn số 5 ở hàng nào? Con xem lại nhé.', 'The 3 is in the tens. Which column does 5 belong to?') },
              { text: q('Ở đâu cũng được', 'Anywhere'), svg: alignPic('any'), alt: q('Số 5 chưa biết đặt đâu.', 'The 5 not placed yet.'), feedback: q('Đặt sai cột sẽ cộng nhầm hàng. 5 đơn vị cùng cột với số nào?', 'The wrong column adds the wrong place. Which digit is in the ones?') }
            ],
            explain: q('Đơn vị thẳng cột đơn vị, chục thẳng cột chục.', 'Ones under ones, tens under tens.') },
          { id: 'p-sub', type: 'mcq', kind: 'connect',
            prompt: q('72 − 36 bằng bao nhiêu?', 'What is 72 − 36?'),
            figure: { svg: fig7236, alt: q('7 thanh chục và 2 khối đơn vị. 72 − 36 = ?', '7 rods and 2 cubes. 72 − 36 = ?') },
            options: [
              { text: q('36', '36'), svg: numCard(36), alt: q('Số 36.', 'The number 36.'), correct: true, feedback: q('Đúng rồi. Đổi 1 chục: 12 − 6 = 6, còn 6 chục trừ 3 chục là 3 chục.', 'Correct. Break a ten: 12 − 6 = 6; 6 tens minus 3 tens is 3 tens.') },
              { text: q('44', '44'), svg: numCard(44), alt: q('Số 44.', 'The number 44.'), feedback: q('2 khối có đủ bớt 6 không? Con đổi 1 thanh chục trước nhé.', 'Are 2 cubes enough to take 6? Break 1 ten rod first.') },
              { text: q('46', '46'), svg: numCard(46), alt: q('Số 46.', 'The number 46.'), feedback: q('Đã đổi 1 thanh chục lấy 10 khối rồi thì hàng chục còn mấy thanh?', 'After breaking 1 ten rod into 10 cubes, how many rods remain?') }
            ],
            explain: q('Hàng đơn vị là trừ qua 10. Hàng chục nhớ bớt 1 chục đã đổi.', 'The ones are subtraction across 10. In the tens, remember the ten you broke.') }
        ]
      },
      apply: {
        intro: q('Cộng, trừ có nhớ quanh em.', 'Regrouping around us.'),
        questions: [
          { id: 'a-pages', type: 'mcq', kind: 'real-world',
            prompt: q('Quyển truyện có 45 trang. Bin đã đọc 28 trang. Còn bao nhiêu trang chưa đọc?', 'A storybook has 45 pages. Bin has read 28. How many pages are left?'),
            figure: { svg: figBook, alt: q('Quyển truyện ghi 45 trang, đã đọc 28 trang. Hỏi còn mấy trang.', 'A book of 45 pages, 28 already read. How many are left?') },
            options: [
              { text: q('17 trang', '17 pages'), svg: numCard(17), alt: q('Số 17.', 'The number 17.'), correct: true, feedback: q('Đúng rồi. Đổi 1 chục: 15 − 8 = 7, 3 − 2 = 1. Thử lại: 17 + 28 = 45.', 'Correct. Break a ten: 15 − 8 = 7, 3 − 2 = 1. Check: 17 + 28 = 45.') },
              { text: q('23 trang', '23 pages'), svg: numCard(23), alt: q('Số 23.', 'The number 23.'), feedback: q('5 có đủ bớt 8 không? Con đổi 1 chục lấy 10 đơn vị trước nhé.', 'Is 5 enough to take 8? Break 1 ten into 10 ones first.') },
              { text: q('27 trang', '27 pages'), svg: numCard(27), alt: q('Số 27.', 'The number 27.'), feedback: q('Sau khi đổi 1 chục từ 4 chục, hàng chục chỉ còn mấy chục?', 'After breaking 1 ten from 4 tens, how many tens are left?') }
            ],
            explain: q('Còn lại thì làm phép trừ. Thử lại bằng phép cộng.', 'What is left: subtract. Check with an addition.') },
          { id: 'a-notebooks', type: 'mcq', kind: 'real-world',
            prompt: q('Lớp 2A góp 36 quyển vở, lớp 2B góp 27 quyển. Tất cả bao nhiêu quyển?', 'Class 2A gives 36 notebooks and class 2B gives 27. How many altogether?'),
            figure: { svg: figNotebooks, alt: q('Lớp 2A: 3 thanh chục và 6 khối. Lớp 2B: 2 thanh chục và 7 khối.', 'Class 2A: 3 rods and 6 cubes. Class 2B: 2 rods and 7 cubes.') },
            options: [
              { text: q('63 quyển', '63 notebooks'), svg: numCard(63), alt: q('Số 63.', 'The number 63.'), correct: true, feedback: q('Đúng rồi. 6 + 7 = 13 viết 3 nhớ 1, 3 + 2 thêm 1 là 6.', 'Correct. 6 + 7 = 13: write 3, carry 1; 3 + 2 plus 1 is 6.') },
              { text: q('53 quyển', '53 notebooks'), svg: numCard(53), alt: q('Số 53.', 'The number 53.'), feedback: q('6 + 7 được 13 khối: con đã đổi 10 khối sang hàng chục chưa?', '6 + 7 makes 13 cubes: did you swap 10 cubes to the tens?') },
              { text: q('513 quyển', '513 notebooks'), svg: numCard(513), alt: q('Số 513.', 'The number 513.'), feedback: q('Hàng đơn vị chỉ viết một chữ số, phần chục mới nhớ sang hàng chục.', 'Write one digit in the ones, and carry the ten to the tens.') }
            ],
            explain: q('Gộp lại thì cộng. Hàng đơn vị đủ 10 thì nhớ 1.', 'Putting together: add. Ones reach 10: carry 1.') }
        ],
        mission: q('Con tìm hai số trang sách hay hai giá tiền, rồi đặt tính cộng.', 'Find two page numbers or two prices and add them in columns.')
      },
      review: {
        cards: [
          { id: 'c-ten', front: q('10 đơn vị đổi được mấy chục?', '10 ones make how many tens?'), back: q('1 chục.', '1 ten.'), figure: { svg: kp46, alt: q('Thanh chục và khối đơn vị.', 'Rods and cubes.') } },
          { id: 'c-carry', front: q('Khi nào đổi 10 khối đơn vị lấy 1 thanh chục?', 'When do you swap 10 cubes for 1 ten rod?'), back: q('Khi cộng hàng đơn vị đủ 10 khối trở lên.', 'When the ones add up to 10 cubes or more.') },
          { id: 'c-borrow', front: q('61 − 23: đơn vị không đủ bớt thì làm sao?', '61 − 23: not enough ones. What now?'), back: q('Đổi 1 chục lấy 10 đơn vị.', 'Break a ten into 10 ones.'), figure: { svg: kpBorrow, alt: q('1 chục đổi thành 10 đơn vị.', 'A ten broken into 10 ones.') } },
          { id: 'c-align', front: q('Đặt tính 46 + 7, viết số 7 ở đâu?', '46 + 7 in columns: where does the 7 go?'), back: q('Thẳng cột đơn vị, dưới số 6.', 'In the ones column, under the 6.') },
          { id: 'c-check', front: q('Thử lại 61 − 23 = 38 thế nào?', 'How do you check 61 − 23 = 38?'), back: q('Thử lại: 38 + 23 = 61.', 'Check: 38 + 23 = 61.') }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
