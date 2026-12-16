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
  function marble(x, y, cls) { return '<circle class="obj-marble' + (cls ? ' obj-' + cls : '') + '" cx="' + x + '" cy="' + y + '" r="10" fill="#38bdf8" stroke="#0369a1" stroke-width="2.5"/>'; }
  function candy(x, y, cls) {
    return '<g class="obj-candy' + (cls ? ' obj-' + cls : '') + '"><polygon points="' + (x - 7) + ',' + y + ' ' + (x - 14) + ',' + (y - 6) + ' ' + (x - 14) + ',' + (y + 6) + '" fill="#f9a8d4" stroke="#9d174d" stroke-width="1.5"/>' +
      '<polygon points="' + (x + 7) + ',' + y + ' ' + (x + 14) + ',' + (y - 6) + ' ' + (x + 14) + ',' + (y + 6) + '" fill="#f9a8d4" stroke="#9d174d" stroke-width="1.5"/>' +
      '<ellipse cx="' + x + '" cy="' + y + '" rx="9" ry="7" fill="#ec4899" stroke="#9d174d" stroke-width="2"/></g>';
  }
  function orange(x, y) { return '<g class="obj-orange"><circle cx="' + x + '" cy="' + y + '" r="10" fill="#fb923c" stroke="#9a3412" stroke-width="2"/><path d="M' + x + ',' + (y - 10) + ' l3,-5" stroke="' + GREEN + '" stroke-width="3"/></g>'; }
  function flower(x, y) {
    return '<g class="obj-flower"><circle cx="' + x + '" cy="' + (y - 7) + '" r="6" fill="#f472b6"/><circle cx="' + (x + 7) + '" cy="' + y + '" r="6" fill="#f472b6"/><circle cx="' + x + '" cy="' + (y + 7) + '" r="6" fill="#f472b6"/>' +
      '<circle cx="' + (x - 7) + '" cy="' + y + '" r="6" fill="#f472b6"/><circle cx="' + x + '" cy="' + y + '" r="5" fill="#facc15"/></g>';
  }
  function book(x, y) { return '<rect class="obj-book" x="' + (x - 6) + '" y="' + (y - 22) + '" width="12" height="44" rx="2" fill="#60a5fa" stroke="#1e3a8a" stroke-width="2"/>'; }
  function hen(x, y) {
    return '<g class="obj-hen"><ellipse cx="' + x + '" cy="' + y + '" rx="13" ry="10" fill="#fff7ed" stroke="#9a3412" stroke-width="2"/><circle cx="' + (x + 10) + '" cy="' + (y - 10) + '" r="6" fill="#fff7ed" stroke="#9a3412" stroke-width="2"/>' +
      '<path d="M' + (x + 9) + ',' + (y - 17) + ' l3,-4 l3,4" fill="' + RED + '"/><path d="M' + (x + 16) + ',' + (y - 10) + ' l5,2 l-5,2 z" fill="#f59e0b"/></g>';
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
    return '<path d="M' + x1 + ',' + y + ' v' + d + ' H' + x2 + ' v' + (-d) + '" fill="none" stroke="' + (fill || RED) + '" stroke-width="3.5"/>' + say((x1 + x2) / 2, up ? y - 18 : y + 38, text, 28, fill || RED);
  }
  function slate(text, size) {
    return '<rect x="50" y="14" width="300" height="76" rx="12" fill="#14532d" stroke="#78350f" stroke-width="8"/>' + T(200, 66, text, text, { size: size || 34, weight: 800, fill: '#f8fafc' });
  }
  function numCard(n) { return pic(say(80, 82, n, 56)); }
  /** answer picture: two bars, Na on top (7 blocks), Mai below (k blocks) */
  function barsPic(k) { return pic(name(8, 42, 'Na', 22) + bar(7, 50, 22, 10, 26, '#fca5a5', 'top') + name(8, 96, 'Mai', 22) + bar(k, 50, 76, 10, 26, '#93c5fd', 'bottom')); }

  /* ---------- figures ---------- */
  var figHook = card(kid(50, 70, '#f87171') + name(30, 130, 'An') + row(9, 100, 28, 56, function (x, y) { return marble(x, y); }) + label(240, 102, 'An hơn Bin 3', 'An has 3 more', 26, RED) +
    kid(50, 180, '#60a5fa') + name(26, 238, 'Bin') + '<path d="M110,150 q30,-14 60,0 l8,42 q-38,16 -76,0 z" fill="#d6d3d1" stroke="#78716c" stroke-width="3"/>' + say(140, 190, '?', 40, BLUE), 250);

  var C = 24, X0 = 70;
  var chainMore1 = card(name(10, 74, 'Na') + row(6, X0 + 12, C, 64, function (x, y) { return candy(x, y, 'na'); }) + bar(6, X0, 110, C, 30, '#fca5a5', 'top'), 170);
  var chainMore2 = card(name(10, 56, 'Na') + bar(6, X0, 34, C, 30, '#fca5a5', 'top') + name(10, 140, 'Mai') + bar(9, X0, 118, C, 30, '#93c5fd', 'bottom', 3, '#2563eb') +
    brace(X0, C, 6, 9, 156, false, 3), 215);
  var chainMore3 = card(name(10, 56, 'Na') + bar(6, X0, 34, C, 30, '#fca5a5', 'top') + name(10, 120, 'Mai') + bar(9, X0, 98, C, 30, '#93c5fd', 'bottom', 3, '#2563eb') +
    say(200, 188, '6 + 3 = 9', 40, GREEN), 210);
  var chainLess1 = card(name(10, 56, 'Na') + bar(8, X0, 34, C, 30, '#fca5a5', 'top') + name(10, 140, 'Mai') + bar(6, X0, 118, C, 30, '#93c5fd', 'bottom') + gap(6, 2, X0, 118, C, 30) +
    brace(X0, C, 6, 8, 156, false, 2), 215);
  var chainLess2 = card(name(10, 56, 'Na') + bar(8, X0, 34, C, 30, '#fca5a5', 'top') + name(10, 120, 'Mai') + bar(6, X0, 98, C, 30, '#93c5fd', 'bottom') + gap(6, 2, X0, 98, C, 30) +
    say(200, 188, '8 − 2 = 6', 40, GREEN), 210);

  var figTrap = card(name(10, 62, 'An') + row(9, X0 + 12, C, 52, function (x, y) { return marble(x, y); }) + label(200, 112, 'An hơn Bin 3 viên', 'An has 3 more than Bin', 26, RED) +
    name(10, 186, 'Bin') + say(110, 188, '?', 40, BLUE), 210);

  var C2 = 22;
  var chainDiff1 = card(name(10, 62, 'An') + row(11, X0 + 11, C2, 52, function (x, y) { return marble(x, y, 'top'); }) + name(10, 132, 'Bin') + row(7, X0 + 11, C2, 122, function (x, y) { return marble(x, y, 'bottom'); }), 170);
  var chainDiff2 = card(name(10, 78, 'An') + bar(11, X0, 56, C2, 30, '#fca5a5', 'top', 4, RED) + name(10, 146, 'Bin') + bar(7, X0, 124, C2, 30, '#93c5fd', 'bottom') +
    brace(X0, C2, 7, 11, 50, true, 4) + say(200, 206, '11 − 7 = 4', 36, GREEN), 225);

  var figFlowers = card(name(10, 62, 'Lan') + row(12, X0 + 11, C2, 52, function (x, y) { return flower(x, y); }) + name(10, 132, 'Hoa') + row(8, X0 + 11, C2, 122, function (x, y) { return flower(x, y); }) +
    say(200, 194, '?', 40, BLUE), 210);

  var figSummary = (function () {
    var s = '<ellipse cx="200" cy="218" rx="104" ry="44" fill="#fde68a" stroke="' + GREY + '" stroke-width="3"/>' + label(200, 212, 'vẽ hai thanh', 'draw two bars', 28);
    s += bar(6, 20, 26, 14, 20, '#fca5a5', 'top') + bar(9, 20, 52, 14, 20, '#93c5fd', 'bottom', 3, BLUE) + say(100, 112, '6 + 3', 26) + label(100, 148, 'nhiều hơn', 'more', 26);
    s += bar(8, 220, 26, 14, 20, '#fca5a5', 'top') + bar(6, 220, 52, 14, 20, '#93c5fd', 'bottom') + gap(6, 2, 220, 52, 14, 20) + say(300, 112, '8 − 2', 26) + label(300, 148, 'ít hơn', 'fewer', 26);
    s += bar(11, 18, 270, 14, 20, '#fca5a5', 'top', 4, RED) + bar(7, 18, 296, 14, 20, '#93c5fd', 'bottom') + say(100, 348, '11 − 7', 26) + label(100, 388, 'hơn mấy?', 'how many more?', 26);
    s += label(300, 288, 'An hơn Bin 3', 'An has 3 more', 24, RED) + say(300, 348, 'Bin: 9 − 3', 26, GREEN) + label(300, 388, 'xem ai hơn', 'who has more?', 26);
    return card(s, 430);
  })();

  var kpBars = card(name(10, 56, 'Na') + bar(8, X0, 34, C, 30, '#fca5a5', 'top') + name(10, 120, 'Mai') + bar(5, X0, 98, C, 30, '#93c5fd', 'bottom') + gap(5, 3, X0, 98, C, 30), 160);
  var kpMore = card(bar(6, 30, 30, C, 30, '#fca5a5', 'top') + bar(9, 30, 80, C, 30, '#93c5fd', 'bottom', 3, BLUE) + say(330, 90, '+ 3', 40, GREEN), 160);
  var kpLess = card(bar(8, 30, 30, C, 30, '#fca5a5', 'top') + bar(6, 30, 80, C, 30, '#93c5fd', 'bottom') + gap(6, 2, 30, 80, C, 30) + say(330, 90, '− 2', 40, GREEN), 160);
  var kpDiff = card(bar(11, 20, 50, C2, 30, '#fca5a5', 'top', 4, RED) + bar(7, 20, 100, C2, 30, '#93c5fd', 'bottom') + brace(20, C2, 7, 11, 44, true, '?') + say(330, 128, '11 − 7', 30, GREEN), 160);
  var kpWho = card(name(16, 62, 'An 9') + label(250, 62, 'hơn Bin 3', 'has 3 more', 26, RED) + name(16, 128, 'Bin') + say(250, 128, '9 − 3 = 6', 34, GREEN), 165);

  var figOranges = card(slate('Thu: 15 + 6 = 21', 32) + name(10, 140, 'Nam') + row(10, 100, 26, 126, orange) + row(5, 100, 26, 156, orange) + label(200, 200, 'Nam hơn Thu 6 quả', 'Nam has 6 more than Thu', 24, RED), 235);
  var figNaMai = card(name(10, 56, 'Na') + bar(7, X0, 34, C, 30, '#fca5a5', 'top') + name(10, 140, 'Mai') + say(110, 142, '?', 40, BLUE) + label(250, 142, 'ít hơn Na 3', '3 fewer than Na', 26, RED), 200);
  var figTeams = card(name(10, 56, 'Tổ Một', 24) + row(14, 104, 20, 50, function (x, y) { return '<circle class="obj-kid obj-top" cx="' + x + '" cy="' + y + '" r="8" fill="#f87171"/>'; }) +
    name(10, 126, 'Tổ Hai', 24) + row(9, 104, 20, 120, function (x, y) { return '<circle class="obj-kid obj-bottom" cx="' + x + '" cy="' + y + '" r="8" fill="#60a5fa"/>'; }) + say(200, 188, '?', 40, BLUE), 205);
  var figTrees = card('<rect x="60" y="160" width="16" height="50" fill="#92400e"/><circle cx="68" cy="122" r="52" fill="#86efac" stroke="' + GREEN + '" stroke-width="3"/>' +
    orange(44, 102) + orange(68, 98) + orange(92, 102) + orange(40, 126) + orange(64, 124) + orange(88, 126) + orange(56, 150) + orange(80, 150) +
    say(110, 236, 8, 34) + '<rect x="262" y="160" width="16" height="50" fill="#92400e"/><circle cx="270" cy="122" r="52" fill="#bbf7d0" stroke="' + GREEN + '" stroke-width="3"/>' +
    say(270, 138, '?', 44, BLUE) + label(200, 34, 'bưởi hơn cam 5 quả', '5 more pomelos', 24, RED), 250);
  var figShelf = card('<rect x="60" y="20" width="280" height="8" fill="#92400e"/><rect x="60" y="80" width="280" height="8" fill="#92400e"/>' + row(12, 84, 20, 52, book) +
    '<rect x="60" y="150" width="280" height="8" fill="#92400e"/>' + say(200, 128, '?', 40, BLUE) + label(200, 196, 'ít hơn 4 quyển', '4 fewer books', 26, RED), 230);
  var figFarm = card(name(10, 66, 'gà') + row(7, 90, 34, 56, hen) + name(10, 150, 'vịt') + say(110, 152, '?', 40, BLUE) + label(260, 152, 'nhiều hơn gà 6', '6 more than hens', 24, RED), 200);

  var lesson = {
    id: 'm2-more-less',
    version: 1,
    minutes: 15,
    summary: q('An nhiều hơn Bin 3 viên bi. Bin có ít hơn hay nhiều hơn?', 'An has 3 more marbles than Bin. Does Bin have more or fewer?'),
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
        title: { vi: 'Cách tóm tắt và trình bày bài toán nhiều hơn, ít hơn', en: 'Modeling and writing solutions for more/fewer tasks' },
        url: 'https://www.youtube.com/watch?v=baXf5URvhL4' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Bài toán so sánh bằng sơ đồ thanh (tiếng Anh)', 'Comparison word problems with bar models'), url: searchUrl('comparison word problems bar model grade 2') }
    ],
    steps: {
      hook: {
        scenario: q('An có 9 viên bi. An nhiều hơn Bin 3 viên.', 'An has 9 marbles. An has 3 more than Bin.'),
        figure: { svg: figHook, alt: q('An có 9 viên bi. Chữ ghi An hơn Bin 3. Bin cầm một cái túi có dấu hỏi.', 'An has 9 marbles. A note says An has 3 more. Bin holds a bag with a question mark.') },
        prompt: q('Bin có mấy viên bi?', 'How many marbles does Bin have?'),
        options: [
          { text: q('12 viên', '12 marbles'), svg: numCard(12), alt: q('Số 12.', 'The number 12.') },
          { text: q('6 viên', '6 marbles'), svg: numCard(6), alt: q('Số 6.', 'The number 6.') }
        ],
        answer: 1,
        reveal: q('6 viên. An nhiều hơn, nên Bin ít hơn An 3 viên. 9 − 3 = 6.', '6 marbles. An has more, so Bin has 3 fewer than An. 9 − 3 = 6.')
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
            { text: q('Na có 6 cái kẹo.', 'Na has 6 sweets.'), svg: chainMore1, alt: q('Na có 6 cái kẹo. Dưới là thanh 6 ô.', 'Na has 6 sweets. Below them, a bar of 6 blocks.') },
            { text: q('Mai nhiều hơn Na 3 cái.', 'Mai has 3 more than Na.'), svg: chainMore2, alt: q('Thanh của Na 6 ô. Thanh của Mai dài hơn 3 ô, có ngoặc ghi 3.', 'Na\'s bar has 6 blocks. Mai\'s bar is 3 blocks longer, with a bracket marked 3.') },
            { text: q('Mai có 6 + 3 = 9 cái.', 'Mai has 6 + 3 = 9.'), svg: chainMore3, alt: q('Hai thanh 6 ô và 9 ô. 6 + 3 = 9.', 'Bars of 6 and 9 blocks. 6 + 3 = 9.') }
          ] },
          { type: 'chain', title: q('Ít hơn thì bớt đi', 'Fewer than: take away'), items: [
            { text: q('Na có 8 cái. Mai ít hơn Na 2 cái.', 'Na has 8. Mai has 2 fewer.'), svg: chainLess1, alt: q('Thanh của Na 8 ô. Thanh của Mai ngắn hơn 2 ô, hai ô trống có ngoặc ghi 2.', 'Na\'s bar has 8 blocks. Mai\'s bar is 2 blocks shorter; the 2 empty places have a bracket marked 2.') },
            { text: q('Mai có 8 − 2 = 6 cái.', 'Mai has 8 − 2 = 6.'), svg: chainLess2, alt: q('Hai thanh 8 ô và 6 ô. 8 − 2 = 6.', 'Bars of 8 and 6 blocks. 8 − 2 = 6.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('Thấy chữ nhiều hơn chưa chắc là cộng. Vẽ hai thanh, xem ai nhiều hơn.', 'Seeing the word more does not always mean add. Draw two bars and see who has more.') },
          { type: 'check', question: {
            id: 'w-trap', type: 'mcq', prompt: q('An có 9 viên bi, nhiều hơn Bin 3 viên. Bin có mấy viên?', 'An has 9 marbles, 3 more than Bin. How many does Bin have?'),
            figure: { svg: figTrap, alt: q('An có 9 viên bi. Chữ ghi An hơn Bin 3 viên. Bên Bin có dấu hỏi.', 'An has 9 marbles. A note says An has 3 more than Bin. Bin has a question mark.') },
            options: [
              { text: q('6 viên', '6 marbles'), svg: numCard(6), alt: q('Số 6.', 'The number 6.'), correct: true, feedback: q('Đúng. An nhiều hơn, nên Bin ít hơn An 3 viên. 9 − 3 = 6.', 'Yes. An has more, so Bin has 3 fewer. 9 − 3 = 6.') },
              { text: q('12 viên', '12 marbles'), svg: numCard(12), alt: q('Số 12.', 'The number 12.'), feedback: q('Con thấy chữ nhiều hơn rồi cộng. Nhưng An mới là người nhiều hơn, Bin ít hơn. 9 − 3 = 6.', 'You saw the word more and added. But An is the one with more; Bin has fewer. 9 − 3 = 6.') },
              { text: q('3 viên', '3 marbles'), svg: numCard(3), alt: q('Số 3.', 'The number 3.'), feedback: q('3 là số bi An hơn Bin. Đề hỏi Bin có mấy viên, nên tính 9 − 3 = 6.', '3 is how many more An has. The question asks what Bin has: 9 − 3 = 6.') }
            ],
            explain: q('Ai nhiều hơn thì thanh dài hơn. Tìm thanh ngắn thì làm phép trừ.', 'Whoever has more has the longer bar. To find the shorter bar, subtract.')
          } },
          { type: 'chain', title: q('Nhiều hơn bao nhiêu?', 'How many more?'), items: [
            { text: q('An có 11 viên, Bin có 7 viên.', 'An has 11 marbles, Bin has 7.'), svg: chainDiff1, alt: q('Hoang trên 11 viên bi của An, hàng dưới 7 viên bi của Bin, xếp thẳng cột.', 'Top row: An\'s 11 marbles. Bottom row: Bin\'s 7, lined up.') },
            { text: q('Phần thừa ra: 11 − 7 = 4 viên.', 'The extra part: 11 − 7 = 4.'), svg: chainDiff2, alt: q('Thanh 11 ô và thanh 7 ô. Bốn ô thừa ra có ngoặc ghi 4. 11 − 7 = 4.', 'Bars of 11 and 7 blocks. The 4 extra blocks have a bracket marked 4. 11 − 7 = 4.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('Hỏi nhiều hơn bao nhiêu là so sánh hai số. Làm phép trừ, không làm phép cộng.', 'How many more means comparing two numbers. Subtract; do not add.') },
          { type: 'check', question: {
            id: 'w-diff', type: 'mcq', prompt: q('Lan có 12 bông hoa, Hoa có 8 bông. Lan nhiều hơn Hoa mấy bông?', 'Lan has 12 flowers, Hoa has 8. How many more does Lan have?'),
            figure: { svg: figFlowers, alt: q('Hoang trên 12 bông hoa của Lan, hàng dưới 8 bông của Hoa, xếp thẳng cột.', 'Top row: Lan\'s 12 flowers. Bottom row: Hoa\'s 8, lined up.') },
            options: [
              { text: q('4 bông', '4 flowers'), svg: numCard(4), alt: q('Số 4.', 'The number 4.'), correct: true, feedback: q('Đúng. Phần thừa ra là 12 − 8 = 4 bông.', 'Yes. The extra part is 12 − 8 = 4 flowers.') },
              { text: q('20 bông', '20 flowers'), svg: numCard(20), alt: q('Số 20.', 'The number 20.'), feedback: q('Hỏi nhiều hơn mấy bông là so sánh, phải làm phép trừ. 12 − 8 = 4.', 'How many more means comparing: subtract. 12 − 8 = 4.') },
              { text: q('5 bông', '5 flowers'), svg: numCard(5), alt: q('Số 5.', 'The number 5.'), feedback: q('Ghép mỗi bông của Hoa với một bông của Lan. Lan thừa ra 4 bông, không phải 5.', 'Pair each of Hoa\'s flowers with one of Lan\'s. Lan has 4 left over, not 5.') }
            ],
            explain: q('Xếp thẳng cột, đếm phần thừa ra, hoặc lấy số lớn trừ số bé.', 'Line them up and count the extra part, or take the smaller number from the bigger one.')
          } }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Ở giữa: vẽ hai thanh. Xung quanh: nhiều hơn thì 6 + 3; ít hơn thì 8 − 2; hơn mấy thì 11 − 7; An hơn Bin 3 thì Bin có 9 − 3.', 'In the middle: draw two bars. Around it: more, 6 + 3; fewer, 8 − 2; how many more, 11 − 7; An has 3 more than Bin, so Bin has 9 − 3.') },
        keyPoints: [
          { text: q('Vẽ hai thanh trước.', 'Draw two bars first.'), svg: kpBars, alt: q('Thanh của Na 8 ô, thanh của Mai 5 ô.', 'Na\'s bar has 8 blocks, Mai\'s has 5.') },
          { text: q('Nhiều hơn 3 thì thêm 3.', '3 more: add 3.'), svg: kpMore, alt: q('Thanh dưới dài hơn 3 ô: cộng 3.', 'The lower bar is 3 blocks longer: add 3.') },
          { text: q('Ít hơn 2 thì bớt 2.', '2 fewer: take away 2.'), svg: kpLess, alt: q('Thanh dưới ngắn hơn 2 ô: trừ 2.', 'The lower bar is 2 blocks shorter: subtract 2.') },
          { text: q('Hơn mấy thì làm trừ.', 'How many more: subtract.'), svg: kpDiff, alt: q('Thanh 11 ô và 7 ô, ngoặc trên phần thừa: 11 − 7.', 'Bars of 11 and 7, a bracket over the extra part: 11 − 7.') },
          { text: q('Xem ai nhiều hơn.', 'See who has more.'), svg: kpWho, alt: q('An 9, hơn Bin 3. Bin có 9 − 3 = 6.', 'An has 9, 3 more than Bin. Bin has 9 − 3 = 6.') }
        ],
        links: [{ lesson: 'm2-add-sub-20', note: q('Nhiều đề cần cộng, trừ qua 10, như 15 − 6 hay 7 + 6.', 'Many problems need adding or subtracting across 10, like 15 − 6 or 7 + 6.') }]
      },
      practice: {
        questions: [
          { id: 'p-oranges', type: 'mcq', kind: 'find-error',
            prompt: q('Nam có 15 quả cam, hơn Thu 6 quả. Na làm thế này, đúng không?', 'Nam has 15 oranges, 6 more than Thu. Na did this. Is it right?'),
            figure: { svg: figOranges, alt: q('Bảng con ghi Thu: 15 + 6 = 21. Dưới bảng là 15 quả cam của Nam. Chữ ghi Nam hơn Thu 6 quả.', 'A slate says Thu: 15 + 6 = 21. Below it, Nam\'s 15 oranges. A note says Nam has 6 more than Thu.') },
            options: [
              { text: q('Sai, Thu có 9 quả', 'No, Thu has 9'), svg: numCard(9), alt: q('Số 9.', 'The number 9.'), correct: true, feedback: q('Đúng. Nam hơn Thu, nên Thu ít hơn Nam 6 quả. 15 − 6 = 9.', 'Yes. Nam has more, so Thu has 6 fewer. 15 − 6 = 9.') },
              { text: q('Đúng, Thu có 21 quả', 'Yes, Thu has 21'), svg: numCard(21), alt: q('Số 21.', 'The number 21.'), feedback: q('Nam mới là người nhiều hơn. Thu ít hơn nên phải trừ. 15 − 6 = 9.', 'Nam is the one with more. Thu has fewer, so subtract. 15 − 6 = 9.') },
              { text: q('Sai, Thu có 6 quả', 'No, Thu has 6'), svg: numCard(6), alt: q('Số 6.', 'The number 6.'), feedback: q('6 là số quả Nam hơn Thu. Thu có 15 − 6 = 9 quả.', '6 is how many more Nam has. Thu has 15 − 6 = 9.') }
            ],
            explain: q('Đọc kĩ ai nhiều hơn ai. Người ít hơn thì làm phép trừ.', 'Read carefully who has more. For the one with fewer, subtract.') },
          { id: 'p-shorter', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu Mai ít hơn Na 3 cái kẹo, thanh của Mai thế nào?', 'If Mai has 3 fewer sweets than Na, what is Mai\'s bar like?'),
            figure: { svg: figNaMai, alt: q('Thanh của Na 7 ô. Bên Mai có dấu hỏi. Chữ ghi ít hơn Na 3.', 'Na\'s bar has 7 blocks. Mai has a question mark. A note says 3 fewer than Na.') },
            options: [
              { text: q('Ngắn hơn 3 ô', '3 blocks shorter'), svg: barsPic(4), alt: q('Thanh của Na 7 ô, thanh của Mai 4 ô.', 'Na\'s bar 7 blocks, Mai\'s 4.'), correct: true, feedback: q('Đúng. Ít hơn 3 thì thanh ngắn hơn 3 ô. Mai có 7 − 3 = 4 cái.', 'Yes. 3 fewer means a bar 3 blocks shorter. Mai has 7 − 3 = 4.') },
              { text: q('Dài hơn 3 ô', '3 blocks longer'), svg: barsPic(10), alt: q('Thanh của Na 7 ô, thanh của Mai 10 ô.', 'Na\'s bar 7 blocks, Mai\'s 10.'), feedback: q('Dài hơn là nhiều hơn. Mai ít hơn nên thanh ngắn hơn 3 ô.', 'Longer means more. Mai has fewer, so her bar is 3 blocks shorter.') },
              { text: q('Dài bằng thanh của Na', 'As long as Na\'s'), svg: barsPic(7), alt: q('Thanh của Na 7 ô, thanh của Mai 7 ô.', 'Na\'s bar 7 blocks, Mai\'s 7.'), feedback: q('Dài bằng nhau thì không ai hơn ai. Mai ít hơn 3 nên thanh ngắn hơn.', 'Equal bars mean nobody has more. Mai has 3 fewer, so her bar is shorter.') }
            ],
            explain: q('Nhiều hơn thì thanh dài hơn, ít hơn thì thanh ngắn hơn.', 'More means a longer bar; fewer means a shorter bar.') },
          { id: 'p-teams', type: 'mcq', kind: 'connect',
            prompt: q('Tổ Một có 14 bạn, tổ Hai có 9 bạn. Tổ Một hơn mấy bạn?', 'Team One has 14 children, Team Two has 9. How many more are in Team One?'),
            figure: { svg: figTeams, alt: q('Hoang trên 14 chấm đỏ của tổ Một, hàng dưới 9 chấm xanh của tổ Hai.', 'Top row: 14 red dots for Team One. Bottom row: 9 blue dots for Team Two.') },
            options: [
              { text: q('5 bạn', '5 children'), svg: numCard(5), alt: q('Số 5.', 'The number 5.'), correct: true, feedback: q('Đúng. 14 − 9: bớt 4 còn 10, bớt tiếp 5 còn 5.', 'Yes. 14 − 9: take 4 to get 10, then 5 more: 5.') },
              { text: q('23 bạn', '23 children'), svg: numCard(23), alt: q('Số 23.', 'The number 23.'), feedback: q('Hỏi hơn mấy bạn là so sánh, phải làm phép trừ. 14 − 9 = 5.', 'How many more means comparing: subtract. 14 − 9 = 5.') },
              { text: q('15 bạn', '15 children'), svg: numCard(15), alt: q('Số 15.', 'The number 15.'), feedback: q('Con lấy 9 − 4 rồi. Bớt 4 còn 10, bớt tiếp 5 còn 5. 14 − 9 = 5.', 'You did 9 − 4. Take 4 to get 10, then 5 more: 5. 14 − 9 = 5.') }
            ],
            explain: q('So sánh thì làm phép trừ. Trừ qua 10 thì bớt về 10 trước.', 'Comparing means subtracting. Across 10, get back to 10 first.') },
          { id: 'p-pomelo', type: 'mcq', kind: 'compute',
            prompt: q('Cây cam có 8 quả, cây bưởi nhiều hơn 5 quả. Bưởi có mấy quả?', 'The orange tree has 8 fruit. The pomelo tree has 5 more. How many does it have?'),
            figure: { svg: figTrees, alt: q('Cây cam có 8 quả. Cây bưởi có dấu hỏi. Chữ ghi bưởi hơn cam 5 quả.', 'The orange tree has 8 oranges. The pomelo tree has a question mark. A note says 5 more pomelos.') },
            options: [
              { text: q('13 quả', '13'), svg: numCard(13), alt: q('Số 13.', 'The number 13.'), correct: true, feedback: q('Đúng. Nhiều hơn 5 thì thêm 5. 8 + 5 = 13.', 'Yes. 5 more means add 5. 8 + 5 = 13.') },
              { text: q('3 quả', '3'), svg: numCard(3), alt: q('Số 3.', 'The number 3.'), feedback: q('Bưởi nhiều hơn thì phải thêm, không bớt. 8 + 5 = 13.', 'The pomelo tree has more, so add, do not take away. 8 + 5 = 13.') },
              { text: q('12 quả', '12'), svg: numCard(12), alt: q('Số 12.', 'The number 12.'), feedback: q('8 thêm 2 là 10, còn 3. 10 và 3 là 13, không phải 12.', '8 and 2 make 10, with 3 left. 10 and 3 make 13, not 12.') }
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
              { text: q('8 quyển', '8 books'), svg: numCard(8), alt: q('Số 8.', 'The number 8.'), correct: true, feedback: q('Đúng. Ít hơn 4 thì bớt 4. 12 − 4 = 8.', 'Yes. 4 fewer means take away 4. 12 − 4 = 8.') },
              { text: q('16 quyển', '16 books'), svg: numCard(16), alt: q('Số 16.', 'The number 16.'), feedback: q('Ít hơn thì phải bớt đi, không thêm vào. 12 − 4 = 8.', 'Fewer means take away, not add. 12 − 4 = 8.') },
              { text: q('9 quyển', '9 books'), svg: numCard(9), alt: q('Số 9.', 'The number 9.'), feedback: q('4 gồm 2 và 2. Bớt 2 còn 10, bớt tiếp 2 còn 8, không phải 9.', '4 is 2 and 2. Take 2 to get 10, then 2 more: 8, not 9.') }
            ],
            explain: q('Ít hơn thì làm phép trừ.', 'Fewer means subtract.') },
          { id: 'a-ducks', type: 'mcq', kind: 'real-world',
            prompt: q('Có 7 con gà. Vịt nhiều hơn gà 6 con. Có mấy con vịt?', 'There are 7 hens. There are 6 more ducks than hens. How many ducks?'),
            figure: { svg: figFarm, alt: q('Hoang trên 7 con gà. Hoang vịt có dấu hỏi. Chữ ghi nhiều hơn gà 6.', '7 hens on top. The duck row has a question mark. A note says 6 more than hens.') },
            options: [
              { text: q('13 con', '13 ducks'), svg: numCard(13), alt: q('Số 13.', 'The number 13.'), correct: true, feedback: q('Đúng. Vịt nhiều hơn thì thêm 6. 7 + 6 = 13.', 'Yes. More ducks means add 6. 7 + 6 = 13.') },
              { text: q('1 con', '1 duck'), svg: numCard(1), alt: q('Số 1.', 'The number 1.'), feedback: q('Vịt nhiều hơn gà, nên phải cộng, không trừ. 7 + 6 = 13.', 'There are more ducks than hens, so add, not subtract. 7 + 6 = 13.') },
              { text: q('12 con', '12 ducks'), svg: numCard(12), alt: q('Số 12.', 'The number 12.'), feedback: q('7 thêm 3 là 10, còn 3. 10 và 3 là 13, không phải 12.', '7 and 3 make 10, with 3 left. 10 and 3 make 13, not 12.') }
            ],
            explain: q('Nhiều hơn thì làm phép cộng.', 'More means add.') }
        ],
        mission: q('Con đếm số bát và số đũa trong nhà, xem thứ nào nhiều hơn, nhiều hơn mấy cái.', 'Count the bowls and the chopsticks at home. Which is more, and by how many?')
      },
      review: {
        cards: [
          { id: 'c-more', front: q('Nhiều hơn 3 thì làm phép gì?', '3 more: which operation?'), back: q('Phép cộng, thêm 3.', 'Addition: add 3.'), figure: { svg: kpMore, alt: q('Thanh dài hơn 3 ô.', 'A bar 3 blocks longer.') } },
          { id: 'c-less', front: q('Ít hơn 2 thì làm phép gì?', '2 fewer: which operation?'), back: q('Phép trừ, bớt 2.', 'Subtraction: take away 2.') },
          { id: 'c-diff', front: q('Hỏi nhiều hơn bao nhiêu thì làm phép gì?', 'How many more: which operation?'), back: q('Phép trừ, số lớn trừ số bé.', 'Subtraction: bigger minus smaller.') },
          { id: 'c-trap', front: q('An có 9, nhiều hơn Bin 3. Bin có mấy?', 'An has 9, 3 more than Bin. How many has Bin?'), back: q('Bin ít hơn An. 9 − 3 = 6.', 'Bin has fewer. 9 − 3 = 6.'), figure: { svg: kpWho, alt: q('An 9, hơn Bin 3. Bin có 9 − 3 = 6.', 'An 9, 3 more than Bin. Bin has 9 − 3 = 6.') } },
          { id: 'c-bars', front: q('Trước khi chọn phép tính, con làm gì?', 'What do you do before choosing + or −?'), back: q('Vẽ hai thanh, xem ai nhiều hơn.', 'Draw two bars and see who has more.') }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
