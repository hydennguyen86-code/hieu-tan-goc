/* [Opus] m2-more-less · Bài toán nhiều hơn, ít hơn (grade 2, Toán). docs/LOP1-LOP2.md §3.4.
 * Based on the Toán 2 programme (GDPT 2018): word problems about "nhiều hơn / ít hơn một số đơn vị". CHỜ ĐỐI CHIẾU SGK:
 * lesson name, lesson number, where it sits in the book and the wording ("thanh", "sơ đồ", "nhiều hơn bao nhiêu")
 * have not been checked against the Kết nối tri thức book (no Toán 2 PDF in Book Source on 06/12/2026).
 * Main idea: draw the two bars first, then choose + or −. The trap "An nhiều hơn Bin 3, Bin có mấy?" needs a
 * subtraction although it says "nhiều hơn".
 * Grade 2: answers are three picture buttons (two wrong ones = two real mistakes, for the read-aloud gate). Pictures in a
 * question never show the unknown bar, so they do not give the answer away.
 * Counting rule used by the tests: every counted thing carries class "obj-<kind>" (obj-marble, obj-candy, obj-block,
 * obj-orange, obj-book, obj-hen, obj-flower, obj-kid); a block of the top bar is also "obj-top", of the bottom bar "obj-bottom".
 * All text and drawings are original.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', RED = '#dc2626', GREY = '#475569', GREEN = '#15803d', BLUE = '#2563eb';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) { return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>'; }
  function say(x, y, s, size, fill) { return T(x, y, String(s), String(s), { size: size || 34, weight: 800, fill: fill || INK }); }
  function name(x, y, s, size) { return T(x, y, s, s, { size: size || 26, weight: 800, fill: INK, anchor: 'start' }); }
  function label(x, y, vi, en, size, fill) { return T(x, y, vi, en, { size: size || 26, weight: 800, fill: fill || INK }); }
  function row(n, x0, dx, y, draw) { var s = ''; for (var i = 0; i < n; i++) s += draw(x0 + i * dx, y, i); return s; }

  /* ---------- drawing kit ---------- */
  function marble(x, y, cls) { return '<circle class="obj-marble' + (cls ? ' obj-' + cls : '') + '" cx="' + x + '" cy="' + y + '" r="9" fill="#38bdf8" stroke="#0369a1" stroke-width="2.2"/>'; }
  function candy(x, y, cls) {
    return '<g class="obj-candy' + (cls ? ' obj-' + cls : '') + '"><polygon points="' + (x - 5) + ',' + y + ' ' + (x - 10) + ',' + (y - 5) + ' ' + (x - 10) + ',' + (y + 5) + '" fill="#f9a8d4" stroke="#9d174d" stroke-width="1.4"/>' +
      '<polygon points="' + (x + 5) + ',' + y + ' ' + (x + 10) + ',' + (y - 5) + ' ' + (x + 10) + ',' + (y + 5) + '" fill="#f9a8d4" stroke="#9d174d" stroke-width="1.4"/>' +
      '<ellipse cx="' + x + '" cy="' + y + '" rx="6.5" ry="5.5" fill="#ec4899" stroke="#9d174d" stroke-width="1.8"/></g>';
  }
  function orange(x, y) { return '<g class="obj-orange"><circle cx="' + x + '" cy="' + y + '" r="10" fill="#fb923c" stroke="#9a3412" stroke-width="2"/><path d="M' + x + ',' + (y - 10) + ' l3,-5" stroke="' + GREEN + '" stroke-width="3"/></g>'; }
  function flower(x, y) {
    return '<g class="obj-flower"><circle cx="' + x + '" cy="' + (y - 5) + '" r="4" fill="#f472b6"/><circle cx="' + (x + 5) + '" cy="' + y + '" r="4" fill="#f472b6"/><circle cx="' + x + '" cy="' + (y + 5) + '" r="4" fill="#f472b6"/>' +
      '<circle cx="' + (x - 5) + '" cy="' + y + '" r="4" fill="#f472b6"/><circle cx="' + x + '" cy="' + y + '" r="3.5" fill="#facc15"/></g>';
  }
  function book(x, y) { return '<rect class="obj-book" x="' + (x - 6) + '" y="' + (y - 22) + '" width="12" height="44" rx="2" fill="#60a5fa" stroke="#1e3a8a" stroke-width="2"/>'; }
  function hen(x, y) {
    return '<g class="obj-hen">' +
      '<path d="M' + (x - 4) + ',' + (y + 10) + ' v8 m-3,0 h6 M' + (x + 4) + ',' + (y + 10) + ' v8 m-3,0 h6" stroke="#d97706" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M' + (x - 11) + ',' + (y - 2) + ' q-8,-10 -5,2 q-5,-2 -2,6 z" fill="#fed7aa" stroke="#9a3412" stroke-width="1.8" stroke-linejoin="round"/>' +
      '<ellipse cx="' + x + '" cy="' + (y + 2) + '" rx="12" ry="9" fill="#fff7ed" stroke="#9a3412" stroke-width="2"/>' +
      '<path d="M' + (x - 4) + ',' + (y + 1) + ' q6,-4 10,2 q-5,5 -10,-2 z" fill="#fed7aa" stroke="#9a3412" stroke-width="1.4"/>' +
      '<circle cx="' + (x + 9) + '" cy="' + (y - 9) + '" r="6" fill="#fff7ed" stroke="#9a3412" stroke-width="2"/>' +
      '<path d="M' + (x + 5) + ',' + (y - 14) + ' q2,-6 4,-1 q2,-6 4,-1 q2,-4 3,2 z" fill="' + RED + '"/>' +
      '<polygon points="' + (x + 15) + ',' + (y - 11) + ' ' + (x + 21) + ',' + (y - 9) + ' ' + (x + 15) + ',' + (y - 7) + '" fill="#f59e0b" stroke="#b45309" stroke-width="1"/>' +
      '<circle cx="' + (x + 11) + '" cy="' + (y - 10) + '" r="1.4" fill="' + INK + '"/></g>';
  }
  function kid(x, y, color) {
    return '<g class="kid"><circle cx="' + x + '" cy="' + (y - 18) + '" r="11" fill="#fcd9b6" stroke="#9a3412" stroke-width="2"/><rect x="' + (x - 11) + '" y="' + (y - 6) + '" width="22" height="30" rx="8" fill="' + color + '" stroke="#334155" stroke-width="2"/></g>';
  }
  /** a bar of n blocks from x0 (cell c, height hh); `cls` says which bar (top/bottom); `extra` blocks at the end are highlighted */
  function bar(n, x0, y, c, hh, fill, cls, extra, extraFill) {
    var s = '';
    for (var i = 0; i < n; i++) s += '<rect class="obj-block obj-' + cls + '" x="' + (x0 + i * c) + '" y="' + y + '" width="' + c + '" height="' + hh + '" fill="' + (i >= n - (extra || 0) ? extraFill : fill) + '" stroke="' + INK + '" stroke-width="1.5"/>';
    return s;
  }
  /** empty dashed blocks: what the shorter bar does not have */
  function gap(from, k, x0, y, c, hh) {
    var s = '';
    for (var i = 0; i < k; i++) s += '<rect x="' + (x0 + (from + i) * c) + '" y="' + y + '" width="' + c + '" height="' + hh + '" fill="none" stroke="' + GREY + '" stroke-width="1.5" stroke-dasharray="4 3"/>';
    return s;
  }
  /** a bracket over (up) or under blocks i..j of a bar, with a label */
  function brace(x0, c, i, j, y, up, text, fill) {
    var x1 = x0 + i * c, x2 = x0 + j * c, d = up ? -10 : 10;
    return '<path d="M' + x1 + ',' + y + ' v' + d + ' H' + x2 + ' v' + (-d) + '" fill="none" stroke="' + (fill || RED) + '" stroke-width="3.5"/>' + say((x1 + x2) / 2, up ? y - 16 : y + 36, text, 28, fill || RED);
  }
  function slate(text, size) {
    return '<rect x="50" y="14" width="300" height="76" rx="12" fill="#14532d" stroke="#78350f" stroke-width="8"/>' + T(200, 66, text, text, { size: size || 34, weight: 800, fill: '#f8fafc' });
  }
  function numCard(n) { return pic(say(80, 82, n, 56)); }
  /** answer picture: two bars, Na on top (7 blocks), Mai below (k blocks) */
  function barsPic(k) { return pic(name(6, 42, 'Na', 20) + bar(7, 46, 22, 10.5, 26, '#fca5a5', 'top') + name(6, 96, 'Mai', 20) + bar(k, 46, 76, 10.5, 26, '#93c5fd', 'bottom')); }

  /* ---------- figures ---------- */
  var figHook = card(kid(50, 70, '#f87171') + name(30, 128, 'An') +
    row(6, 110, 36, 42, function (x, y) { return marble(x, y); }) + row(6, 110, 36, 72, function (x, y) { return marble(x, y); }) +
    label(230, 116, 'An hơn Bin 5', 'An has 5 more', 26, RED) +
    kid(50, 192, '#60a5fa') + name(26, 250, 'Bin') + '<path d="M110,162 q30,-14 60,0 l8,42 q-38,16 -76,0 z" fill="#d6d3d1" stroke="#78716c" stroke-width="3"/>' + say(140, 202, '?', 40, BLUE), 266);

  var C = 28, X0 = 76;
  var chainMore1 = card(name(10, 74, 'Na') + row(6, X0 + 14, C, 64, function (x, y) { return candy(x, y, 'na'); }) + bar(6, X0, 110, C, 30, '#fca5a5', 'top'), 170);
  var chainMore2 = card(name(10, 56, 'Na') + bar(6, X0, 34, C, 30, '#fca5a5', 'top') + name(10, 140, 'Mai') + bar(10, X0, 118, C, 30, '#93c5fd', 'bottom', 4, '#2563eb') +
    brace(X0, C, 6, 10, 156, false, 4), 215);
  var chainMore3 = card(name(10, 56, 'Na') + bar(6, X0, 34, C, 30, '#fca5a5', 'top') + name(10, 120, 'Mai') + bar(10, X0, 98, C, 30, '#93c5fd', 'bottom', 4, '#2563eb') +
    say(200, 188, '6 + 4 = 10', 40, GREEN), 210);
  var chainLess1 = card(name(10, 56, 'Na') + bar(9, X0, 34, C, 30, '#fca5a5', 'top') + name(10, 140, 'Mai') + bar(7, X0, 118, C, 30, '#93c5fd', 'bottom') + gap(7, 2, X0, 118, C, 30) +
    brace(X0, C, 7, 9, 156, false, 2), 215);
  var chainLess2 = card(name(10, 56, 'Na') + bar(9, X0, 34, C, 30, '#fca5a5', 'top') + name(10, 120, 'Mai') + bar(7, X0, 98, C, 30, '#93c5fd', 'bottom') + gap(7, 2, X0, 98, C, 30) +
    say(200, 188, '9 − 2 = 7', 40, GREEN), 210);

  var C1 = 26;
  var figTrap = card(name(10, 62, 'An') + row(9, X0 + 12, C1, 52, function (x, y) { return marble(x, y); }) + label(200, 112, 'An hơn Bin 3 viên', 'An has 3 more than Bin', 26, RED) +
    name(10, 186, 'Bin') + say(110, 188, '?', 40, BLUE), 210);

  var C2 = 26;
  var chainDiff1 = card(name(10, 62, 'An') + row(10, X0 + 13, C2, 52, function (x, y) { return marble(x, y, 'top'); }) + name(10, 132, 'Bin') + row(8, X0 + 13, C2, 122, function (x, y) { return marble(x, y, 'bottom'); }), 170);
  var chainDiff2 = card(name(10, 78, 'An') + bar(10, X0, 56, C2, 30, '#fca5a5', 'top', 2, RED) + name(10, 146, 'Bin') + bar(8, X0, 124, C2, 30, '#93c5fd', 'bottom') +
    brace(X0, C2, 8, 10, 50, true, 2) + say(200, 206, '10 − 8 = 2', 36, GREEN), 225);

  var figFlowers = card(name(10, 62, 'Lan') + row(12, 82, 24, 52, function (x, y) { return flower(x, y); }) + name(10, 132, 'Hoa') + row(8, 82, 24, 122, function (x, y) { return flower(x, y); }) +
    say(200, 194, '?', 40, BLUE), 210);

  var figSummary = (function () {
    var box = function (x, y) { return '<rect x="' + x + '" y="' + y + '" width="180" height="176" rx="14" fill="#fff" stroke="#cbd5e1" stroke-width="2.5"/>'; };
    var s = box(14, 16) + bar(6, 28, 32, 15, 22, '#fca5a5', 'top') + bar(10, 28, 60, 15, 22, '#93c5fd', 'bottom', 4, BLUE) + say(104, 120, '6 + 4', 28) + label(104, 154, 'nhiều hơn', 'more', 26);
    s += box(206, 16) + bar(9, 220, 32, 15, 22, '#fca5a5', 'top') + bar(7, 220, 60, 15, 22, '#93c5fd', 'bottom') + gap(7, 2, 220, 60, 15, 22) + say(296, 120, '9 − 2', 28) + label(296, 154, 'ít hơn', 'fewer', 26);
    s += box(14, 208) + bar(10, 28, 224, 15, 22, '#fca5a5', 'top', 2, RED) + bar(8, 28, 252, 15, 22, '#93c5fd', 'bottom') + say(104, 312, '10 − 8', 28) + label(104, 346, 'phần thừa', 'extra part', 26);
    s += box(206, 208) + label(296, 246, 'An hơn Bin 5', 'An: 5 more', 26, RED) + say(296, 312, 'Bin: 12 − 5', 28, GREEN) + label(296, 346, 'xem ai hơn', 'who has more?', 26);
    return card(s, 404);
  })();

  var kpBars = card(name(10, 56, 'Na') + bar(7, X0, 34, C, 30, '#fca5a5', 'top') + name(10, 120, 'Mai') + bar(5, X0, 98, C, 30, '#93c5fd', 'bottom') + gap(5, 2, X0, 98, C, 30), 160);
  var kpMore = card(bar(6, 24, 30, 24, 30, '#fca5a5', 'top') + bar(10, 24, 80, 24, 30, '#93c5fd', 'bottom', 4, BLUE) + say(332, 90, '+ 4', 40, GREEN), 160);
  var kpLess = card(bar(9, 24, 30, 24, 30, '#fca5a5', 'top') + bar(7, 24, 80, 24, 30, '#93c5fd', 'bottom') + gap(7, 2, 24, 80, 24, 30) + say(332, 90, '− 2', 40, GREEN), 160);
  var kpDiff = card(bar(10, 20, 50, 24, 30, '#fca5a5', 'top', 2, RED) + bar(8, 20, 100, 24, 30, '#93c5fd', 'bottom') + brace(20, 24, 8, 10, 44, true, '?') + say(332, 128, '10 − 8', 30, GREEN), 160);
  var kpWho = card(name(16, 62, 'An 12') + label(250, 62, 'hơn Bin 5', 'has 5 more', 26, RED) + name(16, 128, 'Bin') + say(250, 128, '12 − 5 = 7', 34, GREEN), 165);

  var figOranges = card(slate('Thu: 15 + 6 = 21', 32) + name(10, 140, 'Nam') + row(10, 100, 26, 126, orange) + row(5, 100, 26, 156, orange) + label(200, 200, 'Nam hơn Thu 6 quả', 'Nam has 6 more than Thu', 26, RED), 240);
  var figNaMai = card(name(10, 56, 'Na') + bar(7, X0, 34, C, 30, '#fca5a5', 'top') + name(10, 140, 'Mai') + say(110, 142, '?', 40, BLUE) + label(250, 142, 'ít hơn Na 3', '3 fewer than Na', 26, RED), 200);
  var figTeams = card(name(10, 56, 'Tổ Một', 24) + row(14, 106, 20, 50, function (x, y) { return '<circle class="obj-kid obj-top" cx="' + x + '" cy="' + y + '" r="7.5" fill="#f87171"/>'; }) +
    name(10, 126, 'Tổ Hai', 24) + row(9, 106, 20, 120, function (x, y) { return '<circle class="obj-kid obj-bottom" cx="' + x + '" cy="' + y + '" r="7.5" fill="#60a5fa"/>'; }) + say(200, 188, '?', 40, BLUE), 205);
  var figTrees = card('<rect x="60" y="160" width="16" height="50" fill="#92400e"/><circle cx="68" cy="122" r="52" fill="#86efac" stroke="' + GREEN + '" stroke-width="3"/>' +
    orange(44, 102) + orange(68, 98) + orange(92, 102) + orange(40, 126) + orange(64, 124) + orange(88, 126) + orange(56, 150) + orange(80, 150) +
    say(110, 236, 8, 34) + '<rect x="262" y="160" width="16" height="50" fill="#92400e"/><circle cx="270" cy="122" r="52" fill="#bbf7d0" stroke="' + GREEN + '" stroke-width="3"/>' +
    say(270, 138, '?', 44, BLUE) + label(200, 36, 'bưởi hơn cam 5 quả', '5 more pomelos', 26, RED), 255);
  var figShelf = card('<rect x="60" y="20" width="280" height="8" fill="#92400e"/><rect x="60" y="80" width="280" height="8" fill="#92400e"/>' + row(12, 84, 20, 52, book) +
    '<rect x="60" y="150" width="280" height="8" fill="#92400e"/>' + say(200, 128, '?', 40, BLUE) + label(200, 196, 'ít hơn 4 quyển', '4 fewer books', 26, RED), 235);
  var figFarm = card(name(10, 68, 'gà') + row(6, 94, 46, 58, hen) + name(10, 152, 'vịt') + say(106, 154, '?', 40, BLUE) + label(258, 154, 'nhiều hơn gà 8', '8 more than hens', 26, RED), 205);

  var lesson = {
    id: 'm2-more-less',
    version: 2,
    minutes: 15,
    summary: q('An nhiều hơn Bin 5 viên bi. Bin có ít hơn hay nhiều hơn?', 'An has 5 more marbles than Bin. Does Bin have more or fewer?'),
    terms: [
      { vi: 'nhiều hơn', en: 'more than' },
      { vi: 'ít hơn', en: 'fewer than' },
      { vi: 'nhiều hơn bao nhiêu', en: 'how many more' },
      { vi: 'phép cộng', en: 'addition' },
      { vi: 'phép trừ', en: 'subtraction' },
      { vi: 'sơ đồ hai thanh', en: 'bar diagram' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VioEdu TV', verified: '2026-12-16',
        title: { vi: 'Hoạt hình giải bài toán nhiều hơn bằng phép cộng', en: 'Animated guide to solving \'more than\' word problems' },
        url: 'https://www.youtube.com/watch?v=CTBmx61GEU8' },
      { kind: 'video', lang: 'vi', source: 'VioEdu TV', verified: '2026-12-16',
        title: { vi: 'Hoạt hình giải bài toán ít hơn bằng phép trừ', en: 'Animated guide to solving \'fewer than\' problems' },
        url: 'https://www.youtube.com/watch?v=RYq1h2uFcKc' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Cách tóm tắt và trình bày bài toán nhiều hơn, ít hơn', en: 'Modelling and writing solutions for more/fewer tasks' },
        url: 'https://www.youtube.com/watch?v=baXf5URvhL4' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Bài toán so sánh bằng sơ đồ thanh (tiếng Anh)', 'Comparison word problems with bar models'), url: searchUrl('comparison word problems bar model grade 2') }
    ],
    steps: {
      hook: {
        scenario: q('An có 12 viên bi. An nhiều hơn Bin 5 viên.', 'An has 12 marbles. An has 5 more than Bin.'),
        figure: { svg: figHook, alt: q('An có 12 viên bi. Chữ ghi An hơn Bin 5. Bin cầm một cái túi có dấu hỏi.', 'An has 12 marbles. A note says An has 5 more. Bin holds a bag with a question mark.') },
        prompt: q('Bin có mấy viên bi?', 'How many marbles does Bin have?'),
        options: [
          { text: q('17 viên', '17 marbles'), svg: numCard(17), alt: q('Số 17.', 'The number 17.') },
          { text: q('7 viên', '7 marbles'), svg: numCard(7), alt: q('Số 7.', 'The number 7.') }
        ],
        answer: 1,
        reveal: q('7 viên. An nhiều hơn, nên Bin ít hơn An 5 viên. 12 − 5 = 7.', '7 marbles. An has more, so Bin has 5 fewer than An. 12 − 5 = 7.')
      },
      explore: {
        intro: q('Con nghe đề, dựng thanh của Bin, rồi chọn cộng hay trừ.', 'Listen, build Bin\'s bar, then choose add or subtract.'),
        widget: 'm2-more-less/bars',
        tasks: [
          { id: 'more', text: q('Giải đề 1: Bin nhiều hơn An 3 viên.', 'Problem 1: Bin has 3 more than An.'), auto: true },
          { id: 'trap', text: q('Giải đề 2: An nhiều hơn Bin 3 viên.', 'Problem 2: An has 3 more than Bin.'), auto: true },
          { id: 'less', text: q('Giải đề 3: Bin ít hơn An 2 viên.', 'Problem 3: Bin has 2 fewer than An.'), auto: true },
          { id: 'compare', text: q('Giải đề 4: An nhiều hơn Bin mấy viên?', 'Problem 4: how many more does An have?'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Nhiều hơn thì thêm vào', 'More than: add on'), items: [
            { text: q('Na có 6 cái kẹo.', 'Na has 6 sweets.'), svg: chainMore1, alt: q('Na có 6 cái kẹo xếp rời. Dưới là thanh 6 ô.', 'Na has 6 separate sweets. Below them, a bar of 6 blocks.') },
            { text: q('Mai nhiều hơn Na 4 cái.', 'Mai has 4 more than Na.'), svg: chainMore2, alt: q('Thanh của Na 6 ô. Thanh của Mai dài hơn 4 ô, có ngoặc ghi 4.', 'Na\'s bar has 6 blocks. Mai\'s bar is 4 blocks longer, with a bracket marked 4.') },
            { text: q('Mai có 6 + 4 = 10 cái.', 'Mai has 6 + 4 = 10.'), svg: chainMore3, alt: q('Hai thanh 6 ô và 10 ô. 6 + 4 = 10.', 'Bars of 6 and 10 blocks. 6 + 4 = 10.') }
          ] },
          { type: 'chain', title: q('Ít hơn thì bớt đi', 'Fewer than: take away'), items: [
            { text: q('Na có 9 cái. Mai ít hơn Na 2 cái.', 'Na has 9. Mai has 2 fewer.'), svg: chainLess1, alt: q('Thanh của Na 9 ô. Thanh của Mai ngắn hơn 2 ô, hai ô trống có ngoặc ghi 2.', 'Na\'s bar has 9 blocks. Mai\'s bar is 2 blocks shorter; the 2 empty places have a bracket marked 2.') },
            { text: q('Mai có 9 − 2 = 7 cái.', 'Mai has 9 − 2 = 7.'), svg: chainLess2, alt: q('Hai thanh 9 ô và 7 ô. 9 − 2 = 7.', 'Bars of 9 and 7 blocks. 9 − 2 = 7.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('Thấy chữ nhiều hơn chưa chắc là cộng. Vẽ hai thanh, xem ai nhiều hơn.', 'Seeing the word more does not always mean add. Draw two bars and see who has more.') },
          { type: 'check', question: {
            id: 'w-trap', type: 'mcq', prompt: q('An có 9 viên bi, nhiều hơn Bin 3 viên. Bin có mấy viên?', 'An has 9 marbles, 3 more than Bin. How many does Bin have?'),
            figure: { svg: figTrap, alt: q('An có 9 viên bi. Chữ ghi An hơn Bin 3 viên. Bên Bin có dấu hỏi.', 'An has 9 marbles. A note says An has 3 more than Bin. Bin has a question mark.') },
            options: [
              { text: q('6 viên', '6 marbles'), svg: numCard(6), alt: q('Số 6.', 'The number 6.'), correct: true, feedback: q('Đúng rồi. An nhiều hơn nên Bin ít hơn 3 viên, còn 6 viên.', 'Right. An has more, so Bin has 3 fewer: 6 marbles.') },
              { text: q('12 viên', '12 marbles'), svg: numCard(12), alt: q('Số 12.', 'The number 12.'), feedback: q('Con thấy chữ nhiều hơn nên cộng rồi. Nhìn hình xem An hay Bin có ít bi hơn?', 'You saw more and added. Look again: does An or Bin have fewer marbles?') },
              { text: q('3 viên', '3 marbles'), svg: numCard(3), alt: q('Số 3.', 'The number 3.'), feedback: q('3 chỉ là phần An hơn Bin thôi. Con đếm bớt 3 viên từ 9 viên của An nhé.', '3 is only how many more An has. Count 3 down from An\'s 9 marbles.') }
            ],
            explain: q('Ai nhiều hơn thì thanh dài hơn. Tìm thanh ngắn thì làm phép trừ.', 'Whoever has more has the longer bar. To find the shorter bar, subtract.')
          } },
          { type: 'chain', title: q('Nhiều hơn bao nhiêu?', 'How many more?'), items: [
            { text: q('An có 10 viên, Bin có 8 viên.', 'An has 10 marbles, Bin has 8.'), svg: chainDiff1, alt: q('Hàng trên 10 viên bi của An, hàng dưới 8 viên bi của Bin, xếp thẳng cột.', 'Top row: An\'s 10 marbles. Bottom row: Bin\'s 8, lined up.') },
            { text: q('Phần thừa ra: 10 − 8 = 2 viên.', 'The extra part: 10 − 8 = 2.'), svg: chainDiff2, alt: q('Thanh 10 ô và thanh 8 ô. Hai ô thừa ra có ngoặc ghi 2. 10 − 8 = 2.', 'Bars of 10 and 8 blocks. The 2 extra blocks have a bracket marked 2. 10 − 8 = 2.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('Hỏi nhiều hơn bao nhiêu thì đừng cộng. Vẽ hai thanh, tìm phần thừa ra.', 'How many more? Don\'t add. Draw two bars and find the extra part.') },
          { type: 'check', question: {
            id: 'w-diff', type: 'mcq', prompt: q('Lan có 12 bông hoa, Hoa có 8 bông. Lan nhiều hơn Hoa mấy bông?', 'Lan has 12 flowers, Hoa has 8. How many more does Lan have?'),
            figure: { svg: figFlowers, alt: q('Hàng trên 12 bông hoa của Lan, hàng dưới 8 bông của Hoa, xếp thẳng cột.', 'Top row: Lan\'s 12 flowers. Bottom row: Hoa\'s 8, lined up.') },
            options: [
              { text: q('4 bông', '4 flowers'), svg: numCard(4), alt: q('Số 4.', 'The number 4.'), correct: true, feedback: q('Đúng rồi. Ghép thẳng hai hàng, Lan thừa ra 4 bông hoa.', 'Right. Line up both rows and Lan has 4 extra flowers.') },
              { text: q('20 bông', '20 flowers'), svg: numCard(20), alt: q('Số 20.', 'The number 20.'), feedback: q('Đề không hỏi cả hai bạn. Con ghép từng cặp hoa rồi đếm phần thừa ra nhé.', 'It does not ask for both together. Pair the flowers and count the extra ones.') },
              { text: q('5 bông', '5 flowers'), svg: numCard(5), alt: q('Số 5.', 'The number 5.'), feedback: q('Con ghép mỗi bông của Hoa với một bông của Lan rồi đếm lại phần thừa nhé.', 'Pair each of Hoa\'s flowers with one of Lan\'s and recount the extra ones.') }
            ],
            explain: q('Xếp thẳng cột, đếm phần thừa ra, hoặc lấy số lớn trừ số bé.', 'Line them up and count the extra part, or take the smaller number from the bigger one.')
          } }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn khung: nhiều hơn thì 6 + 4; ít hơn thì 9 − 2; tìm phần thừa thì 10 − 8; An hơn Bin 5 thì Bin có 12 − 5.', 'Four boxes: more, 6 + 4; fewer, 9 − 2; extra part, 10 − 8; An has 5 more than Bin, so Bin has 12 − 5.') },
        keyPoints: [
          { text: q('Vẽ hai thanh trước.', 'Draw two bars first.'), svg: kpBars, alt: q('Thanh của Na 7 ô, thanh của Mai 5 ô.', 'Na\'s bar has 7 blocks, Mai\'s has 5.') },
          { text: q('Nhiều hơn 4 thì thêm 4.', '4 more: add 4.'), svg: kpMore, alt: q('Thanh dưới dài hơn 4 ô: cộng 4.', 'The lower bar is 4 blocks longer: add 4.') },
          { text: q('Ít hơn 2 thì bớt 2.', '2 fewer: take away 2.'), svg: kpLess, alt: q('Thanh dưới ngắn hơn 2 ô: trừ 2.', 'The lower bar is 2 blocks shorter: subtract 2.') },
          { text: q('Tìm phần thừa ra.', 'Find the extra part.'), svg: kpDiff, alt: q('Thanh 10 ô và 8 ô, ngoặc trên phần thừa: 10 − 8.', 'Bars of 10 and 8, a bracket over the extra part: 10 − 8.') },
          { text: q('Xem ai nhiều hơn.', 'See who has more.'), svg: kpWho, alt: q('An 12, hơn Bin 5. Bin có 12 − 5 = 7.', 'An has 12, 5 more than Bin. Bin has 12 − 5 = 7.') }
        ],
        links: [{ lesson: 'm2-add-sub-20', note: q('Nhiều đề cần cộng, trừ qua 10, như 12 − 5 hay 7 + 4.', 'Many problems need adding or subtracting across 10, like 12 − 5 or 7 + 4.') }]
      },
      practice: {
        questions: [
          { id: 'p-oranges', type: 'mcq', kind: 'find-error',
            prompt: q('Nam có 15 quả cam, hơn Thu 6 quả. Na làm thế này, đúng không?', 'Nam has 15 oranges, 6 more than Thu. Na did this. Is it right?'),
            figure: { svg: figOranges, alt: q('Bảng con ghi Thu: 15 + 6 = 21. Dưới bảng là 15 quả cam của Nam. Chữ ghi Nam hơn Thu 6 quả.', 'A slate says Thu: 15 + 6 = 21. Below it, Nam\'s 15 oranges. A note says Nam has 6 more than Thu.') },
            options: [
              { text: q('Sai, Thu có 9 quả', 'No, Thu has 9'), svg: numCard(9), alt: q('Số 9.', 'The number 9.'), correct: true, feedback: q('Đúng rồi. Nam hơn Thu nên Thu ít hơn 6 quả, còn 9 quả.', 'Right. Nam has more, so Thu has 6 fewer: 9 oranges.') },
              { text: q('Đúng, Thu có 21 quả', 'Yes, Thu has 21'), svg: numCard(21), alt: q('Số 21.', 'The number 21.'), feedback: q('Nam mới là người nhiều hơn. Con nghĩ xem Thu có nhiều hay ít hơn 15 quả?', 'Nam is the one with more. Does Thu have more or fewer than 15 oranges?') },
              { text: q('Sai, Thu có 6 quả', 'No, Thu has 6'), svg: numCard(6), alt: q('Số 6.', 'The number 6.'), feedback: q('6 chỉ là phần Nam hơn Thu thôi. Con lấy 15 quả của Nam bớt đi 6 quả nhé.', '6 is only how many more Nam has. Take 6 away from Nam\'s 15 oranges.') }
            ],
            explain: q('Đọc kĩ ai nhiều hơn ai. Người ít hơn thì làm phép trừ.', 'Read carefully who has more. For the one with fewer, subtract.') },
          { id: 'p-shorter', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu Mai ít hơn Na 3 cái kẹo, thanh của Mai thế nào?', 'If Mai has 3 fewer sweets than Na, what is Mai\'s bar like?'),
            figure: { svg: figNaMai, alt: q('Thanh của Na 7 ô. Bên Mai có dấu hỏi. Chữ ghi ít hơn Na 3.', 'Na\'s bar has 7 blocks. Mai has a question mark. A note says 3 fewer than Na.') },
            options: [
              { text: q('Ngắn hơn 3 ô', '3 blocks shorter'), svg: barsPic(4), alt: q('Thanh của Na 7 ô, thanh của Mai 4 ô.', 'Na\'s bar 7 blocks, Mai\'s 4.'), correct: true, feedback: q('Đúng rồi. Ít hơn 3 cái thì thanh của Mai ngắn hơn 3 ô.', 'Right. 3 fewer sweets means Mai\'s bar is 3 blocks shorter.') },
              { text: q('Dài hơn 3 ô', '3 blocks longer'), svg: barsPic(10), alt: q('Thanh của Na 7 ô, thanh của Mai 10 ô.', 'Na\'s bar 7 blocks, Mai\'s 10.'), feedback: q('Thanh dài hơn là nhiều hơn. Đề nói Mai ít hơn Na, con chọn lại nhé.', 'A longer bar means more. Mai has fewer than Na, so try again.') },
              { text: q('Dài bằng thanh của Na', 'As long as Na\'s'), svg: barsPic(7), alt: q('Thanh của Na 7 ô, thanh của Mai 7 ô.', 'Na\'s bar 7 blocks, Mai\'s 7.'), feedback: q('Hai thanh bằng nhau là không ai hơn ai. Mai ít hơn Na thì thanh của Mai thế nào?', 'Equal bars mean nobody has more. If Mai has fewer, what is her bar like?') }
            ],
            explain: q('Nhiều hơn thì thanh dài hơn, ít hơn thì thanh ngắn hơn.', 'More means a longer bar; fewer means a shorter bar.') },
          { id: 'p-teams', type: 'mcq', kind: 'connect',
            prompt: q('Tổ Một có 14 bạn, tổ Hai có 9 bạn. Tổ Một hơn mấy bạn?', 'Team One has 14 children, Team Two has 9. How many more are in Team One?'),
            figure: { svg: figTeams, alt: q('Hàng trên 14 chấm đỏ của tổ Một, hàng dưới 9 chấm xanh của tổ Hai.', 'Top row: 14 red dots for Team One. Bottom row: 9 blue dots for Team Two.') },
            options: [
              { text: q('5 bạn', '5 children'), svg: numCard(5), alt: q('Số 5.', 'The number 5.'), correct: true, feedback: q('Đúng rồi. Bớt 4 còn 10, bớt tiếp 5 còn 5 bạn.', 'Right. Take 4 to reach 10, then 5 more: 5 children.') },
              { text: q('23 bạn', '23 children'), svg: numCard(23), alt: q('Số 23.', 'The number 23.'), feedback: q('Hỏi tổ Một hơn mấy bạn là so sánh hai hàng. Con đếm phần thừa ở hàng trên nhé.', 'How many more means comparing two rows. Count the extra dots in the top row.') },
              { text: q('15 bạn', '15 children'), svg: numCard(15), alt: q('Số 15.', 'The number 15.'), feedback: q('Con ghép thẳng hai hàng chấm rồi đếm lại số chấm thừa ra ở hàng trên nhé.', 'Line up both rows of dots and recount the extra dots on top.') }
            ],
            explain: q('So sánh thì làm phép trừ. Trừ qua 10 thì bớt về 10 trước.', 'Comparing means subtracting. Across 10, get back to 10 first.') },
          { id: 'p-pomelo', type: 'mcq', kind: 'compute',
            prompt: q('Cây cam có 8 quả, cây bưởi nhiều hơn 5 quả. Bưởi có mấy quả?', 'The orange tree has 8 fruit. The pomelo tree has 5 more. How many does it have?'),
            figure: { svg: figTrees, alt: q('Cây cam có 8 quả. Cây bưởi có dấu hỏi. Chữ ghi bưởi hơn cam 5 quả.', 'The orange tree has 8 oranges. The pomelo tree has a question mark. A note says 5 more pomelos.') },
            options: [
              { text: q('13 quả', '13'), svg: numCard(13), alt: q('Số 13.', 'The number 13.'), correct: true, feedback: q('Đúng rồi. 8 thêm 2 là 10, thêm 3 nữa là 13 quả.', 'Right. 8 and 2 make 10, and 3 more make 13.') },
              { text: q('3 quả', '3'), svg: numCard(3), alt: q('Số 3.', 'The number 3.'), feedback: q('Cây bưởi nhiều hơn cây cam mà. Con thêm vào chứ không bớt đi nhé.', 'The pomelo tree has more than the orange tree. Add on instead of taking away.') },
              { text: q('12 quả', '12'), svg: numCard(12), alt: q('Số 12.', 'The number 12.'), feedback: q('Con tách 5 thành 2 và 3 để cộng với 8 cho tròn 10 rồi đếm lại nhé.', 'Split 5 into 2 and 3 to make 10 with 8, then count again.') }
            ],
            explain: q('Nhiều hơn thì làm phép cộng. Cộng qua 10 thì lấp đủ 10 trước.', 'More means add. Across 10, make 10 first.') }
        ]
      },
      apply: {
        intro: q('Nhiều hơn, ít hơn quanh em.', 'More and fewer around us.'),
        questions: [
          { id: 'a-books', type: 'mcq', kind: 'real-world',
            prompt: q('Giá trên có 12 quyển, giá dưới ít hơn 4. Giá dưới có mấy quyển?', 'The top shelf has 12 books; the bottom shelf has 4 fewer. How many are on the bottom shelf?'),
            figure: { svg: figShelf, alt: q('Giá trên có 12 quyển sách. Giá dưới có dấu hỏi. Chữ ghi ít hơn 4 quyển.', 'The top shelf has 12 books. The bottom shelf has a question mark. A note says 4 fewer books.') },
            options: [
              { text: q('8 quyển', '8 books'), svg: numCard(8), alt: q('Số 8.', 'The number 8.'), correct: true, feedback: q('Đúng rồi. Ít hơn 4 quyển thì bớt 4, còn 8 quyển.', 'Right. 4 fewer books means taking away 4, leaving 8.') },
              { text: q('16 quyển', '16 books'), svg: numCard(16), alt: q('Số 16.', 'The number 16.'), feedback: q('Giá dưới ít hơn giá trên mà. Con bớt đi chứ không thêm vào nhé.', 'The bottom shelf has fewer books. Take away instead of adding.') },
              { text: q('9 quyển', '9 books'), svg: numCard(9), alt: q('Số 9.', 'The number 9.'), feedback: q('Con bớt 2 từ 12 để về 10, rồi bớt tiếp 2 nữa xem còn mấy quyển?', 'Take 2 from 12 to reach 10, then take 2 more. How many are left?') }
            ],
            explain: q('Ít hơn thì làm phép trừ.', 'Fewer means subtract.') },
          { id: 'a-ducks', type: 'mcq', kind: 'real-world',
            prompt: q('Có 6 con gà. Vịt nhiều hơn gà 8 con. Có mấy con vịt?', 'There are 6 hens. There are 8 more ducks than hens. How many ducks?'),
            figure: { svg: figFarm, alt: q('Hàng trên 6 con gà. Hàng vịt có dấu hỏi. Chữ ghi nhiều hơn gà 8.', '6 hens on top. The duck row has a question mark. A note says 8 more than hens.') },
            options: [
              { text: q('14 con', '14 ducks'), svg: numCard(14), alt: q('Số 14.', 'The number 14.'), correct: true, feedback: q('Đúng rồi. Vịt nhiều hơn gà 8 con, 6 + 8 = 14 con.', 'Right. 8 more ducks than hens: 6 + 8 = 14 ducks.') },
              { text: q('2 con', '2 ducks'), svg: numCard(2), alt: q('Số 2.', 'The number 2.'), feedback: q('Vịt nhiều hơn gà mà. Con thêm số vịt vào chứ không bớt đi nhé.', 'There are more ducks than hens. Add on instead of subtracting.') },
              { text: q('15 con', '15 ducks'), svg: numCard(15), alt: q('Số 15.', 'The number 15.'), feedback: q('Con tách 8 thành 4 và 4 để cộng với 6 cho tròn 10 rồi đếm lại nhé.', 'Split 8 into 4 and 4 to make 10 with 6, then count again.') }
            ],
            explain: q('Nhiều hơn thì làm phép cộng.', 'More means add.') }
        ],
        mission: q('Con đếm số bát và số đũa trong nhà, xem thứ nào nhiều hơn, nhiều hơn mấy cái.', 'Count the bowls and the chopsticks at home. Which is more, and by how many?')
      },
      review: {
        cards: [
          { id: 'c-more', front: q('Mai nhiều hơn Na 4 cái. Tìm số kẹo của Mai thì làm phép gì?', 'Mai has 4 more than Na. Which operation finds Mai\'s number?'), back: q('Phép cộng, thêm 4.', 'Addition: add 4.'), figure: { svg: kpMore, alt: q('Thanh dài hơn 4 ô.', 'A bar 4 blocks longer.') } },
          { id: 'c-less', front: q('Na ít hơn Mai 2 cái. Tìm số kẹo của Na thì làm phép gì?', 'Na has 2 fewer than Mai. Which operation finds Na\'s number?'), back: q('Phép trừ, bớt 2.', 'Subtraction: take away 2.') },
          { id: 'c-diff', front: q('Hỏi nhiều hơn bao nhiêu thì làm sao?', 'How many more: what do you do?'), back: q('Vẽ hai thanh, tìm phần thừa ra.', 'Draw two bars and find the extra part.') },
          { id: 'c-trap', front: q('An có 12, nhiều hơn Bin 5. Bin có mấy?', 'An has 12, 5 more than Bin. How many has Bin?'), back: q('Bin ít hơn An. 12 − 5 = 7.', 'Bin has fewer. 12 − 5 = 7.'), figure: { svg: kpWho, alt: q('An 12, hơn Bin 5. Bin có 12 − 5 = 7.', 'An 12, 5 more than Bin. Bin has 12 − 5 = 7.') } },
          { id: 'c-bars', front: q('Trước khi chọn phép tính, con làm gì?', 'What do you do before choosing + or −?'), back: q('Vẽ hai thanh, xem ai nhiều hơn.', 'Draw two bars and see who has more.') }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
