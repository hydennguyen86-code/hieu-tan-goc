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
    say(200, 120, '+', 40) + bundle(232, 30, 90) + bundle(282, 30, 90) + sticks(5, 252, 136, 50) + say(300, 222, 25, 34), 240);

  var C = 13;
  var chain38 = card(mat(20, 14, 360, 158) + blocks([[3, 8, OR]], 50, 230, 22, C, 4) + label(110, 204, '3 chục', '3 tens', 28) + label(290, 204, '8 đơn vị', '8 ones', 28), 235);
  var chainAlign = card('<rect x="183" y="14" width="40" height="160" fill="#fef3c7"/><rect x="223" y="14" width="40" height="160" fill="#dbeafe"/>' +
    column(243, 66, 38, 5, '+', '', { size: 56 }) + label(110, 206, 'chục', 'tens', 26) + label(320, 206, 'đơn vị', 'ones', 26, BLUE) +
    arrow(140, 196, 196, 170, GREY, 3) + arrow(286, 196, 252, 170, BLUE, 3), 235);
  var chainCarry1 = card(mat(20, 14, 360, 160) + blocks([[3, 8, OR], [2, 5, SKY]], 40, 214, 22, C, 6) + say(200, 206, '8 + 5 = 13', 30), 225);
  var chainCarry2 = card(mat(20, 14, 360, 160) + blocks([[3, 0, OR], [2, 0, SKY]], 40, 214, 22, C, 6) + rod(40 + 5 * 18, 22, C, '#86efac') +
    blocks([[0, 3, SKY]], 0, 300, 60, C, 6) + (function () { var t = ''; for (var i = 0; i < 10; i++) t += '<rect class="obj-cube obj-moved" x="' + (232 + (i % 2) * 20) + '" y="' + (34 + Math.floor(i / 2) * 24) + '" width="' + C + '" height="' + C + '" fill="' + (i < 8 ? OR : SKY) + '" stroke="' + INK + '" stroke-width="1.5" opacity=".4"/>'; return t; })() +
    '<rect x="210" y="22" width="80" height="140" rx="8" fill="none" stroke="' + GREEN + '" stroke-width="3" stroke-dasharray="6 4"/>' +
    arrow(212, 92, 150, 92, GREEN, 4) + label(200, 206, '10 khối = 1 thanh', '10 cubes = 1 rod', 26), 235);
  var chainCarry3 = card(column(230, 70, 38, 25, '+', 63, { carry: 1, resFill: GREEN }) + label(80, 110, 'nhớ 1', 'carry 1', 28, RED) + arrow(124, 98, 186, 50, RED, 3), 215);

  var fig4736 = card(mat(20, 14, 360, 160) + blocks([[4, 7, OR], [3, 6, SKY]], 34, 214, 22, C, 6) + say(200, 208, '47 + 36 = ?', 34), 225);

  var chainBorrow1 = card(mat(20, 14, 360, 160) + blocks([[5, 2, OR]], 50, 230, 22, C, 6) + [2, 3, 4, 5, 6].map(function (k) { return '<rect class="missing" x="' + (230 + (k % 6) * 17) + '" y="' + (22 + Math.floor(k / 6) * 17) + '" width="' + C + '" height="' + C + '" fill="none" stroke="' + RED + '" stroke-width="2.5" stroke-dasharray="4 3"/>'; }).join('') +
    say(200, 206, '52 − 17 = ?', 32), 225);
  var chainBorrow2 = card(mat(20, 14, 360, 160) + blocks([[4, 12, OR]], 50, 222, 22, C, 6) + '<rect x="214" y="16" width="' + (6 * 17 + 12) + '" height="' + (2 * 17 + 14) + '" fill="none" stroke="' + GREEN + '" stroke-width="3" stroke-dasharray="6 4"/>' +
    label(200, 204, '1 thanh = 10 khối', '1 rod = 10 cubes', 26), 240);
  var chainBorrow3 = card(mat(20, 14, 360, 160) + blocks([[4, 12, OR]], 50, 222, 22, C, 6, { rods: 1, cubes: 7 }) + say(200, 206, '52 − 17 = 35', 32, GREEN), 225);

  var fig6427 = card(mat(20, 14, 360, 160) + blocks([[6, 4, OR]], 40, 230, 22, C, 6) + say(200, 206, '64 − 27 = ?', 32), 225);

  var figSummary = (function () {
    var s = '<ellipse cx="200" cy="228" rx="132" ry="36" fill="#fde68a" stroke="' + GREY + '" stroke-width="3"/>' + label(200, 226, '10 đơn vị = 1 chục', '10 ones = 1 ten', 24);
    s += column(110, 56, 38, 5, '+', '', { size: 28 }) + label(100, 160, 'thẳng cột', 'line up', 24);
    s += column(320, 56, 38, 25, '+', 63, { size: 28, carry: 1 }) + label(300, 160, 'nhớ 1', 'carry 1', 24, RED);
    s += blocks([[4, 12, OR]], 30, 104, 270, 9, 6, { rods: 1, cubes: 7 }) + label(100, 392, 'đổi 1 chục', 'break a ten', 24);
    s += say(300, 300, '52 − 17 = 35', 26) + say(300, 340, '35 + 17 = 52', 26, GREEN) + label(300, 392, 'thử lại', 'check', 24);
    return card(s, 420);
  })();

  var kp38 = card(blocks([[3, 8, OR]], 40, 120, 24, 12, 4) + say(300, 100, '38 = 30 + 8', 34), 170);
  var kpAlign = card('<rect x="156" y="20" width="28" height="134" fill="#dbeafe"/>' + column(170, 60, 38, 5, '+', 43), 175);
  var kpCarry = card(column(160, 60, 38, 25, '+', 63, { carry: 1 }) + label(300, 100, 'nhớ 1', 'carry 1', 30, RED), 175);
  var kpBorrow = card(blocks([[4, 12, OR]], 30, 120, 24, 11, 6) + label(300, 100, '1 chục = 10', '1 ten = 10', 28), 170);
  var kpCheck = card(say(200, 72, '52 − 17 = 35', 40) + say(200, 136, '35 + 17 = 52', 40, GREEN), 170);

  var figNa = card(slate('38 + 25 = 53') + column(220, 140, 38, 25, '+', 53, { size: 30 }), 250);
  var fig3821 = card(mat(20, 14, 360, 150) + blocks([[3, 8, OR], [2, 1, SKY]], 40, 214, 22, C, 6) + say(200, 200, '38 + 21 = ?', 34), 220);
  /** where does the 5 of 38 + 5 go? answers drawn as columns */
  function alignPic(where) {
    var s = say(96, 42, 3, 30) + say(116, 42, 8, 30) + say(52, 78, '+', 30) + '<line x1="40" y1="88" x2="130" y2="88" stroke="' + INK + '" stroke-width="3"/>';
    if (where === 'ones') s += say(116, 78, 5, 30, BLUE);
    else if (where === 'tens') s += say(96, 78, 5, 30, BLUE);
    else s += say(106, 78, '?', 30, BLUE);
    return pic(s);
  }
  var fig385 = card(column(220, 70, 38, '', '+', '') + say(310, 110, '5', 44, BLUE) + arrow(290, 100, 250, 100, GREY, 4), 200);
  var fig7236 = card(mat(20, 14, 360, 160) + blocks([[7, 2, OR]], 30, 230, 22, C, 6) + say(200, 206, '72 − 36 = ?', 32), 225);
  var figBook = card('<path d="M60,40 h120 v130 h-120 z" fill="#fde68a" stroke="#92400e" stroke-width="3"/><path d="M180,40 h120 v130 h-120 z" fill="#fef3c7" stroke="#92400e" stroke-width="3"/>' +
    say(120, 118, 45, 40) + label(240, 100, 'đã đọc', 'read', 26) + say(240, 140, 28, 34, BLUE) + label(200, 204, 'còn mấy trang?', 'pages left?', 26), 225);
  var figNotebooks = card(label(100, 40, 'lớp 2A', 'class 2A', 26) + blocks([[3, 6, OR]], 30, 100, 64, 10, 3) + say(200, 120, '+', 40) +
    label(300, 40, 'lớp 2B', 'class 2B', 26) + blocks([[2, 7, SKY]], 236, 290, 64, 10, 3) + say(100, 206, 36, 30) + say(300, 206, 27, 30), 225);

  var lesson = {
    id: 'm2-add-sub-100',
    version: 3,
    minutes: 15,
    summary: q('38 + 25 bằng 53 hay 63? Đổi 10 khối lấy 1 thanh là biết.', 'Is 38 + 25 equal to 53 or 63? Swap 10 cubes for a rod and see.'),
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
        scenario: q('Có 38 que tính, thêm 25 que nữa.', 'There are 38 sticks, and 25 more.'),
        figure: { svg: figHook, alt: q('3 bó mười que và 8 que rời, cộng 2 bó mười que và 5 que rời.', '3 bundles of ten and 8 sticks, plus 2 bundles of ten and 5 sticks.') },
        prompt: q('Có tất cả mấy que tính?', 'How many sticks are there altogether?'),
        options: [
          { text: q('53 que', '53 sticks'), svg: numCard(53), alt: q('Số 53.', 'The number 53.') },
          { text: q('63 que', '63 sticks'), svg: numCard(63), alt: q('Số 63.', 'The number 63.') }
        ],
        answer: 1,
        reveal: q('63 que. 8 que và 5 que là 13 que, bó 10 que thành 1 bó nữa. 38 + 25 = 63.', '63 sticks. 8 and 5 sticks make 13; tie 10 of them into one more bundle. 38 + 25 = 63.')
      },
      explore: {
        intro: q('Con đổi 10 khối lấy 1 thanh khi cộng, đổi 1 thanh lấy 10 khối khi trừ.', 'Swap 10 cubes for a rod when adding; swap a rod for 10 cubes when taking away.'),
        widget: 'm2-add-sub-100/blocks',
        tasks: [
          { id: 'carry', text: q('Làm 38 + 25: đổi 10 khối lấy 1 thanh.', 'Do 38 + 25: swap 10 cubes for a rod.'), auto: true },
          { id: 'borrow', text: q('Bấm Trừ, làm 52 − 17: đổi 1 thanh lấy 10 khối.', 'Press Take away, do 52 − 17: swap a rod for 10 cubes.'), auto: true },
          { id: 'three', text: q('Làm xong ba phép tính.', 'Finish three sums.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Chục và đơn vị', 'Tens and ones'), items: [
            { text: q('38 là 3 chục và 8 đơn vị.', '38 is 3 tens and 8 ones.'), svg: chain38, alt: q('Bảng chục và đơn vị: 3 thanh chục và 8 khối đơn vị.', 'A tens and ones mat: 3 rods of ten and 8 single cubes.') },
            { text: q('Đặt tính: đơn vị thẳng cột đơn vị.', 'Line up ones under ones.'), svg: chainAlign, alt: q('Phép tính cột 38 + 5. Số 5 nằm thẳng dưới số 8, trong cột đơn vị.', 'The column sum 38 + 5. The 5 sits under the 8, in the ones column.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('Tính 38 + 5 thì viết 5 dưới số 8, không viết dưới số 3.', 'For 38 + 5, write the 5 under the 8, not under the 3.') },
          { type: 'chain', title: q('Cộng có nhớ', 'Adding with a carry'), items: [
            { text: q('38 + 25: có 8 + 5 = 13 khối.', '38 + 25: 8 + 5 = 13 cubes.'), svg: chainCarry1, alt: q('5 thanh chục và 13 khối đơn vị, của hai số 38 và 25.', '5 rods and 13 cubes, from 38 and 25.') },
            { text: q('Đổi 10 khối lấy 1 thanh.', 'Swap 10 cubes for 1 rod.'), svg: chainCarry2, alt: q('10 khối mờ được khoanh lại, đổi thành một thanh chục mới màu xanh lá. Còn 3 khối.', '10 faded cubes are circled and swapped for a new green rod. 3 cubes are left.') },
            { text: q('Viết 3, nhớ 1. Được 63.', 'Write 3, carry 1. It makes 63.'), svg: chainCarry3, alt: q('Phép tính cột 38 + 25 = 63, có số nhớ 1 nhỏ trên hàng chục.', 'The column sum 38 + 25 = 63, with a small carried 1 over the tens.') }
          ] },
          { type: 'check', question: {
            id: 'w-carry', type: 'mcq', prompt: q('47 + 36 bằng mấy?', 'What is 47 + 36?'),
            figure: { svg: fig4736, alt: q('7 thanh chục và 13 khối đơn vị, của hai số 47 và 36.', '7 rods and 13 cubes, from 47 and 36.') },
            options: [
              { text: q('83', '83'), svg: numCard(83), alt: q('Số 83.', 'The number 83.'), correct: true, feedback: q('Đúng. 7 + 6 = 13, viết 3 nhớ 1. 4 + 3 = 7, thêm 1 là 8. Được 83.', 'Yes. 7 + 6 = 13: write 3, carry 1. 4 + 3 = 7, plus 1 is 8. 83.') },
              { text: q('73', '73'), svg: numCard(73), alt: q('Số 73.', 'The number 73.'), feedback: q('Con quên nhớ 1 rồi. 13 khối đổi được 1 thanh, nên hàng chục là 8.', 'You forgot to carry 1. 13 cubes give one more rod, so the tens are 8.') },
              { text: q('713', '713'), svg: numCard(713), alt: q('Số 713.', 'The number 713.'), feedback: q('7 + 6 = 13 thì chỉ viết 3 ở hàng đơn vị, nhớ 1 sang hàng chục. Được 83.', '7 + 6 = 13: write only 3 in the ones and carry 1 to the tens. 83.') }
            ],
            explain: q('Hàng đơn vị được từ 10 trở lên thì viết số đơn vị, nhớ 1 sang hàng chục.', 'When the ones reach 10 or more, write the ones and carry 1 to the tens.')
          } },
          { type: 'chain', title: q('Trừ có nhớ', 'Taking away with regrouping'), items: [
            { text: q('52 − 17: có 2 khối, không đủ bớt 7.', '52 − 17: 2 cubes are not enough to take 7.'), svg: chainBorrow1, alt: q('5 thanh chục và 2 khối đơn vị. Bên cạnh có 5 ô trống viền đỏ: thiếu khối để bớt 7.', '5 rods and 2 cubes. Beside them, 5 empty red outlines: not enough cubes to take 7.') },
            { text: q('Đổi 1 thanh lấy 10 khối.', 'Swap 1 rod for 10 cubes.'), svg: chainBorrow2, alt: q('Còn 4 thanh chục và 12 khối đơn vị.', 'Now 4 rods and 12 cubes.') },
            { text: q('Bớt 7 khối và 1 thanh, còn 35.', 'Take 7 cubes and 1 rod: 35 left.'), svg: chainBorrow3, alt: q('Gạch 7 khối và 1 thanh. Còn 3 thanh và 5 khối. 52 − 17 = 35.', '7 cubes and 1 rod crossed out. 3 rods and 5 cubes are left. 52 − 17 = 35.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('52 − 17 không bằng 45. Không lấy 7 − 2. Thiếu đơn vị thì đổi 1 chục.', '52 − 17 is not 45. Do not do 7 − 2. Short of ones? Break a ten.') },
          { type: 'check', question: {
            id: 'w-borrow', type: 'mcq', prompt: q('64 − 27 bằng mấy?', 'What is 64 − 27?'),
            figure: { svg: fig6427, alt: q('6 thanh chục và 4 khối đơn vị. 64 − 27 = ?', '6 rods and 4 cubes. 64 − 27 = ?') },
            options: [
              { text: q('37', '37'), svg: numCard(37), alt: q('Số 37.', 'The number 37.'), correct: true, feedback: q('Đúng. Đổi 1 chục: 14 − 7 = 7. Còn 5 chục, bớt 2 chục là 3 chục. Được 37.', 'Yes. Break a ten: 14 − 7 = 7. 5 tens take away 2 tens is 3 tens. 37.') },
              { text: q('43', '43'), svg: numCard(43), alt: q('Số 43.', 'The number 43.'), feedback: q('Con lấy 7 − 4 rồi. Phải đổi 1 chục: 14 − 7 = 7, rồi 5 − 2 = 3. Được 37.', 'You did 7 − 4. Break a ten: 14 − 7 = 7, then 5 − 2 = 3. 37.') },
              { text: q('47', '47'), svg: numCard(47), alt: q('Số 47.', 'The number 47.'), feedback: q('Đã đổi 1 chục thì chỉ còn 5 chục, không phải 6. 5 − 2 = 3, được 37.', 'After breaking a ten, 5 tens are left, not 6. 5 − 2 = 3: 37.') }
            ],
            explain: q('Đơn vị không đủ bớt thì đổi 1 chục lấy 10 đơn vị, và nhớ hàng chục bớt đi 1.', 'Not enough ones? Break a ten into 10 ones, and remember the tens are one fewer.')
          } }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Ở giữa: 10 đơn vị = 1 chục. Xung quanh: đặt tính thẳng cột; cộng có nhớ 38 + 25 = 63; đổi 1 chục lấy 10 khối; thử lại 35 + 17 = 52.', 'In the middle: 10 ones = 1 ten. Around it: line up the columns; add with a carry, 38 + 25 = 63; break a ten into 10 cubes; check 35 + 17 = 52.') },
        keyPoints: [
          { text: q('38 = 30 + 8.', '38 = 30 + 8.'), svg: kp38, alt: q('3 thanh chục và 8 khối: 38 = 30 + 8.', '3 rods and 8 cubes: 38 = 30 + 8.') },
          { text: q('Đặt tính thẳng cột.', 'Line up the columns.'), svg: kpAlign, alt: q('38 + 5 = 43, số 5 thẳng cột đơn vị.', '38 + 5 = 43, the 5 in the ones column.') },
          { text: q('Đủ 10 đơn vị: nhớ 1.', '10 ones or more: carry 1.'), svg: kpCarry, alt: q('38 + 25 = 63, nhớ 1.', '38 + 25 = 63, carry 1.') },
          { text: q('Thiếu đơn vị: đổi 1 chục.', 'Short of ones: break a ten.'), svg: kpBorrow, alt: q('4 thanh chục và 12 khối: 1 chục đổi thành 10 đơn vị.', '4 rods and 12 cubes: a ten broken into 10 ones.') },
          { text: q('Thử lại bằng phép cộng.', 'Check with an addition.'), svg: kpCheck, alt: q('52 − 17 = 35, thử lại 35 + 17 = 52.', '52 − 17 = 35; check 35 + 17 = 52.') }
        ],
        links: [{ lesson: 'm2-add-sub-20', note: q('Ở hàng đơn vị vẫn là cộng, trừ qua 10, như 8 + 5 = 13 hay 12 − 7 = 5.', 'In the ones column it is still adding and subtracting across 10, like 8 + 5 = 13 or 12 − 7 = 5.') }]
      },
      practice: {
        questions: [
          { id: 'p-forget', type: 'mcq', kind: 'find-error',
            prompt: q('Na tính 38 + 25 = 53. Na sai ở đâu?', 'Na worked out 38 + 25 = 53. Where is the mistake?'),
            figure: { svg: figNa, alt: q('Bảng con ghi 38 + 25 = 53. Dưới bảng là phép tính cột 38 + 25 = 53, không có số nhớ.', 'A slate says 38 + 25 = 53. Below, the column sum 38 + 25 = 53 with no carry.') },
            options: [
              { text: q('Quên nhớ 1', 'Forgot to carry 1'), svg: pic(column(104, 40, 38, 25, '+', 63, { size: 26, carry: 1, resFill: GREEN })), alt: q('Phép tính cột có nhớ 1, được 63.', 'The column sum with a carried 1: 63.'), correct: true, feedback: q('Đúng. 8 + 5 = 13, viết 3 nhớ 1. 3 + 2 = 5, thêm 1 là 6. Phải là 63.', 'Yes. 8 + 5 = 13: write 3, carry 1. 3 + 2 = 5, plus 1 is 6. It is 63.') },
              { text: q('Đặt lệch cột', 'Columns not lined up'), svg: pic(say(100, 42, 3, 30) + say(120, 42, 8, 30) + say(80, 78, 2, 30, BLUE) + say(100, 78, 5, 30, BLUE) + say(50, 78, '+', 30) + '<line x1="40" y1="88" x2="134" y2="88" stroke="' + INK + '" stroke-width="3"/>'), alt: q('Phép tính cột 38 + 25 đặt lệch: số 25 lùi sang trái một cột.', 'The column sum 38 + 25 not lined up: 25 sits one column to the left.'), feedback: q('Hai số đã thẳng cột rồi. Chỗ sai là quên nhớ 1, nên ra 53 chứ không phải 63.', 'The columns are lined up. The mistake is the missing carry: 53 instead of 63.') },
              { text: q('Na không sai', 'Na is right'), svg: numCard(53), alt: q('Số 53.', 'The number 53.'), feedback: q('8 + 5 = 13, phải nhớ 1 sang hàng chục. Đúng là 63, không phải 53.', '8 + 5 = 13, so carry 1 to the tens. It is 63, not 53.') }
            ],
            explain: q('Hàng đơn vị được 13 thì viết 3, nhớ 1 sang hàng chục.', 'Ones make 13: write 3, carry 1 to the tens.') },
          { id: 'p-no-carry', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu là 38 + 21 thì có phải nhớ không?', 'If it is 38 + 21, do you need to carry?'),
            figure: { svg: fig3821, alt: q('5 thanh chục và 9 khối đơn vị, của hai số 38 và 21.', '5 rods and 9 cubes, from 38 and 21.') },
            options: [
              { text: q('Không phải nhớ', 'No carry'), svg: numCard('59'), alt: q('Số 59.', 'The number 59.'), correct: true, feedback: q('Đúng. 8 + 1 = 9, chưa đủ 10 khối nên không nhớ. 38 + 21 = 59.', 'Yes. 8 + 1 = 9, fewer than 10 cubes, so no carry. 38 + 21 = 59.') },
              { text: q('Có, nhớ 1', 'Yes, carry 1'), svg: numCard('69'), alt: q('Số 69.', 'The number 69.'), feedback: q('Chỉ nhớ khi hàng đơn vị được từ 10 trở lên. 8 + 1 = 9 nên không nhớ.', 'Carry only when the ones make 10 or more. 8 + 1 = 9: no carry.') },
              { text: q('Có, nhớ 2', 'Yes, carry 2'), svg: numCard('79'), alt: q('Số 79.', 'The number 79.'), feedback: q('8 + 1 = 9, chưa đủ 10. Không nhớ gì cả, 38 + 21 = 59.', '8 + 1 = 9, not 10 yet. Nothing to carry: 38 + 21 = 59.') }
            ],
            explain: q('Hàng đơn vị chưa đủ 10 thì không nhớ.', 'If the ones are fewer than 10, there is no carry.') },
          { id: 'p-align', type: 'mcq', kind: 'explain',
            prompt: q('Đặt tính 38 + 5, viết số 5 ở đâu?', 'Writing 38 + 5 in columns: where does the 5 go?'),
            figure: { svg: fig385, alt: q('Số 38 ở trên, dấu cộng, và số 5 đang chờ đặt vào.', '38 on top, a plus sign, and a 5 waiting to be placed.') },
            options: [
              { text: q('Dưới số 8', 'Under the 8'), svg: alignPic('ones'), alt: q('Số 5 dưới số 8.', 'The 5 under the 8.'), correct: true, feedback: q('Đúng. 5 là 5 đơn vị, nên đặt thẳng cột đơn vị, dưới số 8. 38 + 5 = 43.', 'Yes. 5 is 5 ones: it goes in the ones column, under the 8. 38 + 5 = 43.') },
              { text: q('Dưới số 3', 'Under the 3'), svg: alignPic('tens'), alt: q('Số 5 dưới số 3.', 'The 5 under the 3.'), feedback: q('Số 3 là 3 chục. Viết 5 dưới số 3 là cộng 5 chục, sẽ ra 88, sai.', 'The 3 means 3 tens. A 5 under it adds 5 tens and gives 88: wrong.') },
              { text: q('Ở đâu cũng được', 'Anywhere'), svg: alignPic('any'), alt: q('Số 5 chưa biết đặt đâu.', 'The 5 not placed yet.'), feedback: q('Đặt sai cột là tính sai. 5 đơn vị phải thẳng cột với 8 đơn vị.', 'The wrong column gives a wrong answer. 5 ones go under the 8 ones.') }
            ],
            explain: q('Đơn vị thẳng cột đơn vị, chục thẳng cột chục.', 'Ones under ones, tens under tens.') },
          { id: 'p-sub', type: 'mcq', kind: 'connect',
            prompt: q('72 − 36 bằng mấy?', 'What is 72 − 36?'),
            figure: { svg: fig7236, alt: q('7 thanh chục và 2 khối đơn vị. 72 − 36 = ?', '7 rods and 2 cubes. 72 − 36 = ?') },
            options: [
              { text: q('36', '36'), svg: numCard(36), alt: q('Số 36.', 'The number 36.'), correct: true, feedback: q('Đúng. Đổi 1 chục: 12 − 6 = 6, như trừ qua 10 ở bài trước. Còn 6 chục bớt 3 chục là 3 chục.', 'Yes. Break a ten: 12 − 6 = 6, like last lesson. 6 tens take away 3 tens is 3 tens.') },
              { text: q('44', '44'), svg: numCard(44), alt: q('Số 44.', 'The number 44.'), feedback: q('Con lấy 6 − 2 rồi. 2 không đủ bớt 6, phải đổi 1 chục: 12 − 6 = 6. Được 36.', 'You did 6 − 2. 2 is not enough to take 6: break a ten, 12 − 6 = 6. 36.') },
              { text: q('46', '46'), svg: numCard(46), alt: q('Số 46.', 'The number 46.'), feedback: q('Đã đổi 1 chục thì còn 6 chục, không phải 7. 6 − 3 = 3, được 36.', 'After breaking a ten, 6 tens are left, not 7. 6 − 3 = 3: 36.') }
            ],
            explain: q('Hàng đơn vị là trừ qua 10. Hàng chục nhớ bớt 1 chục đã đổi.', 'The ones are subtraction across 10. In the tens, remember the ten you broke.') }
        ]
      },
      apply: {
        intro: q('Cộng, trừ có nhớ quanh em.', 'Regrouping around us.'),
        questions: [
          { id: 'a-pages', type: 'mcq', kind: 'real-world',
            prompt: q('Quyển truyện có 45 trang. Bin đã đọc 28 trang. Còn mấy trang chưa đọc?', 'A storybook has 45 pages. Bin has read 28. How many pages are left?'),
            figure: { svg: figBook, alt: q('Quyển truyện ghi 45 trang, đã đọc 28 trang. Hỏi còn mấy trang.', 'A book of 45 pages, 28 already read. How many are left?') },
            options: [
              { text: q('17 trang', '17 pages'), svg: numCard(17), alt: q('Số 17.', 'The number 17.'), correct: true, feedback: q('Đúng. Đổi 1 chục: 15 − 8 = 7, còn 3 chục bớt 2 chục là 1 chục. Thử lại: 17 + 28 = 45.', 'Yes. Break a ten: 15 − 8 = 7; 3 tens take away 2 tens is 1 ten. Check: 17 + 28 = 45.') },
              { text: q('23 trang', '23 pages'), svg: numCard(23), alt: q('Số 23.', 'The number 23.'), feedback: q('Con lấy 8 − 5 rồi. 5 không đủ bớt 8, phải đổi 1 chục: 15 − 8 = 7. Được 17.', 'You did 8 − 5. 5 is not enough to take 8: break a ten, 15 − 8 = 7. 17.') },
              { text: q('27 trang', '27 pages'), svg: numCard(27), alt: q('Số 27.', 'The number 27.'), feedback: q('Đã đổi 1 chục thì còn 3 chục, không phải 4. 3 − 2 = 1, được 17.', 'After breaking a ten, 3 tens are left, not 4. 3 − 2 = 1: 17.') }
            ],
            explain: q('Còn lại thì làm phép trừ. Thử lại bằng phép cộng.', 'What is left: subtract. Check with an addition.') },
          { id: 'a-notebooks', type: 'mcq', kind: 'real-world',
            prompt: q('Lớp 2A góp 36 quyển vở, lớp 2B góp 27 quyển. Tất cả mấy quyển?', 'Class 2A gives 36 notebooks and class 2B gives 27. How many altogether?'),
            figure: { svg: figNotebooks, alt: q('Lớp 2A: 3 thanh chục và 6 khối. Lớp 2B: 2 thanh chục và 7 khối.', 'Class 2A: 3 rods and 6 cubes. Class 2B: 2 rods and 7 cubes.') },
            options: [
              { text: q('63 quyển', '63 notebooks'), svg: numCard(63), alt: q('Số 63.', 'The number 63.'), correct: true, feedback: q('Đúng. 6 + 7 = 13, viết 3 nhớ 1. 3 + 2 = 5, thêm 1 là 6. Được 63.', 'Yes. 6 + 7 = 13: write 3, carry 1. 3 + 2 = 5, plus 1 is 6. 63.') },
              { text: q('53 quyển', '53 notebooks'), svg: numCard(53), alt: q('Số 53.', 'The number 53.'), feedback: q('Con quên nhớ 1 rồi. 13 đơn vị đổi được 1 chục, nên hàng chục là 6.', 'You forgot to carry 1. 13 ones give one more ten, so the tens are 6.') },
              { text: q('513 quyển', '513 notebooks'), svg: numCard(513), alt: q('Số 513.', 'The number 513.'), feedback: q('6 + 7 = 13 thì chỉ viết 3, nhớ 1 sang hàng chục. Được 63.', '6 + 7 = 13: write only 3 and carry 1 to the tens. 63.') }
            ],
            explain: q('Gộp lại thì cộng. Hàng đơn vị đủ 10 thì nhớ 1.', 'Putting together: add. Ones reach 10: carry 1.') }
        ],
        mission: q('Con tìm hai số trang sách hay hai giá tiền, rồi đặt tính cộng.', 'Find two page numbers or two prices and add them in columns.')
      },
      review: {
        cards: [
          { id: 'c-ten', front: q('10 đơn vị đổi được mấy chục?', '10 ones make how many tens?'), back: q('1 chục.', '1 ten.'), figure: { svg: kp38, alt: q('Thanh chục và khối đơn vị.', 'Rods and cubes.') } },
          { id: 'c-carry', front: q('Khi nào phải nhớ 1?', 'When do you carry 1?'), back: q('Khi hàng đơn vị cộng được từ 10 trở lên.', 'When the ones add up to 10 or more.') },
          { id: 'c-borrow', front: q('52 − 17: đơn vị không đủ bớt thì làm sao?', '52 − 17: not enough ones. What now?'), back: q('Đổi 1 chục lấy 10 đơn vị.', 'Break a ten into 10 ones.'), figure: { svg: kpBorrow, alt: q('1 chục đổi thành 10 đơn vị.', 'A ten broken into 10 ones.') } },
          { id: 'c-align', front: q('Đặt tính 38 + 5, viết số 5 ở đâu?', '38 + 5 in columns: where does the 5 go?'), back: q('Thẳng cột đơn vị, dưới số 8.', 'In the ones column, under the 8.') },
          { id: 'c-check', front: q('Thử lại 52 − 17 = 35 thế nào?', 'How do you check 52 − 17 = 35?'), back: q('Thử lại: 35 + 17 = 52.', 'Check: 35 + 17 = 52.') }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
