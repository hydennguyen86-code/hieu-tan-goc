/* [Opus] m2-add-sub-20 · Cộng, trừ qua 10 (grade 2, Toán). docs/LOP1-LOP2.md §3.4.
 * Based on the Toán 2 programme (GDPT 2018), topic "Phép cộng, phép trừ trong phạm vi 20". CHỜ ĐỐI CHIẾU SGK: lesson
 * name, lesson number and wording ("cộng qua 10", "trừ qua 10", "chục", "đơn vị", "tách cho đủ 10", "khung mười ô")
 * have not been checked against the Kết nối tri thức book (no Toán 2 PDF in Book Source on 06/12/2026).
 * Checking a subtraction with an addition is labelled "Thử lại:" as Vietnamese textbooks do.
 * Grade 2: every screen can be read aloud; answers are three picture buttons (two wrong ones = two real mistakes, so
 * the grade-2 "why was it wrong?" gate has two real reasons to choose from). Answer pictures never give the answer away.
 * Counting rule used by the tests: every counted thing in a figure carries class "obj-<kind>" (obj-dot, obj-cookie,
 * obj-egg, obj-sticker, obj-ten, obj-one); a crossed-out dot also carries "obj-gone".
 * All text and drawings are original.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', RED = '#ef4444', BLUE = '#2563eb', GREY = '#475569', GREEN = '#15803d';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) { return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>'; }
  /** numbers and sums read the same in both languages: one line only */
  function say(x, y, s, size, fill) { return T(x, y, String(s), String(s), { size: size || 34, weight: 800, fill: fill || INK }); }
  function label(x, y, vi, en, size) { return T(x, y, vi, en, { size: size || 26, weight: 800, fill: INK }); }

  /* ---------- drawing kit (strings) ---------- */
  /** a ten frame at (x, y), cell c. groups: [[count, colour, kind]] fill the cells in order; the last `gone` dots are crossed out. */
  function frame(x, y, c, groups, gone) {
    var s = '', i, total = 0, k = 0, r = Math.round(c * 0.34);
    groups = groups || [];
    groups.forEach(function (g) { total += g[0]; });
    for (i = 0; i < 10; i++) s += '<rect x="' + (x + (i % 5) * c) + '" y="' + (y + Math.floor(i / 5) * c) + '" width="' + c + '" height="' + c + '" fill="#fff" stroke="' + GREY + '" stroke-width="2.5"/>';
    groups.forEach(function (g) {
      for (var j = 0; j < g[0]; j++, k++) {
        var cx = x + (k % 5) * c + c / 2, cy = y + Math.floor(k / 5) * c + c / 2, cut = k >= total - (gone || 0);
        s += '<circle class="obj-dot obj-' + g[2] + (cut ? ' obj-gone' : '') + '" cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + g[1] + '"' + (cut ? ' opacity=".35"' : '') + '/>';
        if (cut) s += '<path d="M' + (cx - r) + ',' + (cy - r) + ' L' + (cx + r) + ',' + (cy + r) + ' M' + (cx + r) + ',' + (cy - r) + ' L' + (cx - r) + ',' + (cy + r) + '" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>';
      }
    });
    return s;
  }
  /** things drawn in the cells of a ten frame (cookies, eggs, stickers): n of them, cell c */
  function tray(x, y, c, n, draw) {
    var s = '';
    for (var i = 0; i < 10; i++) s += '<rect x="' + (x + (i % 5) * c) + '" y="' + (y + Math.floor(i / 5) * c) + '" width="' + c + '" height="' + c + '" fill="#fff" stroke="' + GREY + '" stroke-width="2.5"/>';
    for (var k = 0; k < n; k++) s += draw(x + (k % 5) * c + c / 2, y + Math.floor(k / 5) * c + c / 2);
    return s;
  }
  function cookie(x, y) {
    return '<g class="obj-cookie"><circle cx="' + x + '" cy="' + y + '" r="12" fill="#fcd34d" stroke="#b45309" stroke-width="2.5"/>' +
      '<circle cx="' + (x - 4) + '" cy="' + (y - 3) + '" r="2" fill="#78350f"/><circle cx="' + (x + 4) + '" cy="' + (y + 1) + '" r="2" fill="#78350f"/><circle cx="' + (x - 1) + '" cy="' + (y + 5) + '" r="2" fill="#78350f"/></g>';
  }
  function egg(x, y) { return '<ellipse class="obj-egg" cx="' + x + '" cy="' + y + '" rx="10" ry="13" fill="#fef3c7" stroke="#a16207" stroke-width="2.5"/>'; }
  function star(x, y, r) {
    var p = [];
    for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; p.push((x + rr * Math.cos(a)).toFixed(1) + ',' + (y + rr * Math.sin(a)).toFixed(1)); }
    return '<polygon class="obj-sticker" points="' + p.join(' ') + '" fill="#facc15" stroke="#a16207" stroke-width="2"/>';
  }
  /** a bundle of ten sticks (one ten) and single sticks (ones) */
  function bundle(x, y, h) {
    var s = '<g class="obj-ten">';
    for (var i = 0; i < 10; i++) s += '<rect x="' + (x + i * 6) + '" y="' + y + '" width="5" height="' + h + '" rx="2" fill="#f59e0b" stroke="#92400e" stroke-width="1"/>';
    return s + '<rect x="' + (x - 3) + '" y="' + (y + h / 2 - 6) + '" width="66" height="12" rx="4" fill="' + RED + '"/></g>';
  }
  function sticks(n, x, y, h, dx) {
    var s = '';
    for (var i = 0; i < n; i++) s += '<rect class="obj-one" x="' + (x + i * (dx || 14)) + '" y="' + y + '" width="6" height="' + h + '" rx="2" fill="#f59e0b" stroke="#92400e" stroke-width="1"/>';
    return s;
  }
  function slate(text, size) {
    return '<rect x="40" y="16" width="320" height="84" rx="12" fill="#14532d" stroke="#78350f" stroke-width="8"/>' +
      T(200, 72, text, text, { size: size || 36, weight: 800, fill: '#f8fafc' });
  }
  function bond(cx, y, whole, a, b, r, dy, dx) {
    var Lk = function (x2) { return '<line x1="' + cx + '" y1="' + (y + r) + '" x2="' + x2 + '" y2="' + (y + dy - r) + '" stroke="#64748b" stroke-width="4"/>'; };
    var C = function (x, yy, v, fill) { return '<circle cx="' + x + '" cy="' + yy + '" r="' + r + '" fill="' + fill + '" stroke="' + GREY + '" stroke-width="3"/>' + say(x, yy + Math.round(r * 0.42), v, Math.round(r * 1.2)); };
    return Lk(cx - dx) + Lk(cx + dx) + C(cx, y, whole, '#fde68a') + C(cx - dx, y + dy, a, '#fff') + C(cx + dx, y + dy, b, '#fff');
  }
  /** answer picture: one big number (the same look for every answer) */
  function numCard(n) { return pic(say(80, 82, n, String(n).length > 2 ? 48 : 56)); }
  /** answer picture: a number of dots (1 to 5) with the number above them */
  function dotCard(n) {
    var s = '';
    for (var i = 0; i < n; i++) s += '<circle class="obj-dot" cx="' + (80 - (n - 1) * 13 + i * 26) + '" cy="92" r="10" fill="' + BLUE + '"/>';
    return pic(say(80, 60, n, 44) + s);
  }

  /* ---------- figures ---------- */
  var figHook = card(tray(20, 46, 34, 8, cookie) + tray(210, 46, 34, 5, cookie) + say(105, 160, 8, 34) + say(295, 160, 5, 34), 200);

  var chainTeen = card(bundle(24, 30, 96) + sticks(9, 108, 30, 96, 11) + label(56, 160, '1 chục', '1 ten') + label(156, 160, '9', '9') +
    say(326, 98, '19', 62) + arrow(216, 78, 256, 78, GREY, 4), 210);
  var chainWrite = card('<rect x="60" y="16" width="140" height="72" fill="#fff" stroke="' + GREY + '" stroke-width="3"/><rect x="200" y="16" width="140" height="72" fill="#fff" stroke="' + GREY + '" stroke-width="3"/>' +
    label(130, 48, 'chục', 'tens', 26) + label(270, 48, 'đơn vị', 'ones', 26) +
    '<rect x="60" y="88" width="140" height="62" fill="#fef3c7" stroke="' + GREY + '" stroke-width="3"/><rect x="200" y="88" width="140" height="62" fill="#fef3c7" stroke="' + GREY + '" stroke-width="3"/>' +
    say(130, 135, 1, 44) + say(270, 135, 9, 44) + say(120, 200, '19', 40, GREEN) +
    say(280, 200, '109', 40, '#94a3b8') + '<path d="M240,172 L320,206" stroke="' + RED + '" stroke-width="6" stroke-linecap="round"/>', 220);
  var chainAdd1 = card(frame(18, 44, 34, [[7, RED, 'red']]) + frame(212, 44, 34, [[5, BLUE, 'blue']]) + say(103, 168, 7, 34) + say(297, 168, 5, 34), 200);
  var chainAdd2 = card(frame(18, 44, 34, [[7, RED, 'red'], [3, BLUE, 'blue']]) + frame(212, 44, 34, [[2, BLUE, 'blue']]) +
    '<path d="M246,40 Q210,6 172,40" fill="none" stroke="' + GREY + '" stroke-width="4"/><path d="M172,40 l2,-14 M172,40 l13,-4" stroke="' + GREY + '" stroke-width="4" stroke-linecap="round"/>' +
    say(103, 168, 10, 34) + say(297, 168, 2, 34), 200);
  var chainAdd3 = card(frame(18, 30, 34, [[7, RED, 'red'], [3, BLUE, 'blue']]) + frame(212, 30, 34, [[2, BLUE, 'blue']]) +
    say(200, 150, '7 + 3 + 2 = 12', 34) + say(200, 196, '7 + 5 = 12', 34, GREEN), 215);

  var figNine = card(frame(18, 40, 34, [[9, RED, 'red']]) + frame(212, 40, 34, [[4, BLUE, 'blue']]) + say(200, 170, '9 + 4 = ?', 36), 200);

  var chainSub1 = card(frame(18, 44, 34, [[10, RED, 'red']]) + frame(212, 44, 34, [[2, RED, 'red']]) + say(200, 170, '12 − 7 = ?', 36), 200);
  var chainSub2 = card(frame(18, 44, 34, [[10, RED, 'red']]) + frame(212, 44, 34, [[2, RED, 'red']], 2) + say(103, 170, 10, 34) + say(297, 170, 0, 34), 200);
  var chainSub3 = card(frame(18, 30, 34, [[10, RED, 'red']], 5) + frame(212, 30, 34, [[2, RED, 'red']], 2) +
    say(200, 150, '12 − 2 − 5 = 5', 34) + say(200, 196, '12 − 7 = 5', 34, GREEN), 215);

  var figTwelve = card(frame(18, 40, 34, [[10, RED, 'red']]) + frame(212, 40, 34, [[2, RED, 'red']]) + say(200, 170, '12 − 4 = ?', 36), 200);

  var figSummary = (function () {
    function box(x, y) { return '<rect x="' + x + '" y="' + y + '" width="180" height="170" rx="14" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>'; }
    var s = box(14, 14) + box(206, 14) + box(14, 196) + box(206, 196);
    s += bundle(28, 30, 74) + sticks(9, 102, 30, 74, 9) + say(104, 150, '19 = 10 + 9', 26);
    s += frame(216, 32, 16, [[7, RED, 'red'], [3, BLUE, 'blue']]) + frame(304, 32, 16, [[2, BLUE, 'blue']]) + say(296, 108, '7 + 3 + 2', 26) + label(296, 146, 'cộng', 'add', 26);
    s += frame(24, 214, 16, [[10, RED, 'red']], 5) + frame(112, 214, 16, [[2, RED, 'red']], 2) + say(104, 290, '12 − 2 − 5', 26) + label(104, 328, 'trừ', 'subtract', 26);
    s += say(296, 248, '12 − 7 = 5', 26) + say(296, 286, '5 + 7 = 12', 26, GREEN) + label(296, 328, 'thử lại', 'check', 26);
    return card(s, 380);
  })();

  /* key point cards */
  var kpTeen = card(bundle(24, 30, 100) + sticks(9, 104, 30, 100, 10) + say(304, 96, '19 = 10 + 9', 30), 170);
  var kpAdd = card(frame(18, 26, 30, [[7, RED, 'red'], [3, BLUE, 'blue']]) + frame(212, 26, 30, [[2, BLUE, 'blue']]) + say(200, 140, '7 + 3 + 2 = 12', 34), 170);
  var kpSub = card(frame(18, 26, 30, [[10, RED, 'red']], 5) + frame(212, 26, 30, [[2, RED, 'red']], 2) + say(200, 140, '12 − 2 − 5 = 5', 34), 170);
  var kpSplit = card(bond(110, 40, 5, 3, 2, 26, 84, 46) + say(290, 76, '7 + 3', 34) + say(290, 130, '= 10', 34), 170);
  var kpCheck = card(say(200, 72, '12 − 7 = 5', 40) + say(200, 136, '5 + 7 = 12', 40, GREEN), 170);

  /* practice / apply figures */
  var figBinSplit = card(slate('8 + 5 → 8 + 2 + 2', 32) + frame(18, 118, 18, [[8, RED, 'red']]) + frame(128, 118, 18, [[5, BLUE, 'blue']]) +
    bond(320, 128, 5, 2, 2, 18, 58, 34), 210);
  var figNineFive = card(frame(18, 40, 34, [[9, RED, 'red']]) + frame(212, 40, 34, [[5, BLUE, 'blue']]) + say(200, 170, '9 + 5', 36), 200);
  var figTeen14 = card(bundle(80, 30, 110) + sticks(4, 170, 30, 110, 16) + label(110, 180, '1 chục', '1 ten') + label(195, 180, '4', '4') + say(320, 100, '?', 64, BLUE), 220);
  var figFifteen = card(frame(18, 40, 34, [[10, RED, 'red']]) + frame(212, 40, 34, [[7, RED, 'red']]) + say(200, 170, '17 − 9 = ?', 36), 200);
  var figEggs = card(tray(20, 40, 34, 9, egg) + '<path d="M212,72 C216,190 384,190 388,72 Z" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/>' +
    egg(264, 94) + egg(300, 94) + egg(336, 94) + egg(264, 128) + egg(300, 128) + egg(336, 128) + say(105, 200, 9, 34) + say(300, 200, 6, 34), 220);
  var figStickers = card(tray(18, 36, 30, 10, function (x, y) { return star(x, y, 12); }) + star(200, 51, 12) + star(230, 51, 12) + star(260, 51, 12) +
    star(200, 81, 12) + star(230, 81, 12) + star(260, 81, 12) + label(200, 150, 'cho bạn 9', 'give 9 away', 26) + arrow(290, 66, 350, 66, GREY, 4) +
    '<g><circle cx="370" cy="48" r="12" fill="#fcd9b6" stroke="#9a3412" stroke-width="2"/><rect x="358" y="60" width="24" height="34" rx="8" fill="#60a5fa" stroke="#1e40af" stroke-width="2"/></g>', 200);

  var lesson = {
    id: 'm2-add-sub-20',
    version: 2,
    minutes: 15,
    summary: q('Lấp đủ 10 khi cộng, bớt về 10 khi trừ.', 'Make 10 to add, go back to 10 to subtract.'),
    terms: [
      { vi: 'chục', en: 'ten' },
      { vi: 'đơn vị', en: 'ones' },
      { vi: 'cộng qua 10', en: 'adding across 10' },
      { vi: 'trừ qua 10', en: 'subtracting across 10' },
      { vi: 'khung mười ô', en: 'ten frame' },
      { vi: 'thử lại', en: 'check' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VioEdu TV', verified: '2026-12-16',
        title: { vi: 'Hoạt hình vui học cộng qua 10 trong phạm vi 20', en: 'Fun animation on adding across 10 within 20' },
        url: 'https://www.youtube.com/watch?v=w9BkDJZSeLk' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Đếm bớt và tách số về 10 khi trừ trong phạm vi 20', en: 'Counting back and splitting to 10 when subtracting' },
        url: 'https://www.youtube.com/watch?v=iavi1o_j-hk' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Đếm thêm và tách số lấp đủ 10 khi cộng qua 10', en: 'Counting on and making 10 for addition within 20' },
        url: 'https://www.youtube.com/watch?v=NW_HU7Q0XQ0' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Cộng bằng cách làm cho đủ 10 (tiếng Anh)', 'Make ten to add within 20'), url: searchUrl('make ten strategy addition within 20 for kids') }
    ],
    steps: {
      hook: {
        scenario: q('Khay trái có 8 cái bánh, khay phải có 5 cái.', 'The left tray has 8 biscuits, the right tray has 5.'),
        figure: { svg: figHook, alt: q('Hai khay mười ô. Khay trái có 8 cái bánh, khay phải có 5 cái bánh.', 'Two ten-cell trays. The left one holds 8 biscuits, the right one 5.') },
        prompt: q('Hai khay có tất cả bao nhiêu cái bánh?', 'How many biscuits are there altogether?'),
        options: [
          { text: q('12 cái', '12 biscuits'), svg: numCard(12), alt: q('Số 12.', 'The number 12.') },
          { text: q('13 cái', '13 biscuits'), svg: numCard(13), alt: q('Số 13.', 'The number 13.') },
          { text: q('14 cái', '14 biscuits'), svg: numCard(14), alt: q('Số 14.', 'The number 14.') }
        ],
        answer: 1,
        reveal: q('13 cái. Chuyển 2 cái cho khay trái đủ 10, còn 3 cái nữa là 13.', '13 biscuits. Move 2 so the left tray holds 10, and 3 more make 13.')
      },
      explore: {
        intro: q('Con bấm Chuyển chấm cho khung trái đủ 10.', 'Press Move dot until the left frame holds 10.'),
        widget: 'm2-add-sub-20/ten-frames',
        tasks: [
          { id: 'make-ten', text: q('Làm 7 + 5: chuyển chấm cho đủ 10.', 'Do 7 + 5: move dots to make 10.'), auto: true },
          { id: 'two-sums', text: q('Đổi số, làm thêm một phép cộng qua 10.', 'Change the numbers and add across 10 once more.'), auto: true },
          { id: 'sub', text: q('Bấm Trừ, bớt từng chấm để làm 12 − 7.', 'Press Take away and remove dots one by one: 12 − 7.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Số 11 đến 19', 'Numbers 11 to 19'), items: [
            { text: q('19 là 1 chục và 9 đơn vị.', '19 is 1 ten and 9 ones.'), svg: chainTeen, alt: q('Một bó 10 que tính và 9 que rời. Mũi tên chỉ số 19.', 'A bundle of 10 sticks and 9 single sticks. An arrow points to 19.') },
            { text: q('Viết 19, không viết 109.', 'Write 19, not 109.'), svg: chainWrite, alt: q('Bảng chục và đơn vị: 1 ở cột chục, 9 ở cột đơn vị. Số 19 đúng, số 109 bị gạch.', 'A tens and ones table: 1 ten and 9 ones. 19 is right; 109 is crossed out.') }
          ] },
          { type: 'chain', title: q('Cộng qua 10: lấp đủ 10', 'Adding across 10: make 10 first'), items: [
            { text: q('7 chấm đỏ và 5 chấm xanh.', '7 red dots and 5 blue dots.'), svg: chainAdd1, alt: q('Khung trái có 7 chấm đỏ, khung phải có 5 chấm xanh.', 'The left frame has 7 red dots, the right frame 5 blue dots.') },
            { text: q('Chuyển 3 chấm, khung trái đủ 10.', 'Move 3 dots: the left frame holds 10.'), svg: chainAdd2, alt: q('Ba chấm xanh chuyển sang khung trái. Khung trái đủ 10, khung phải còn 2.', 'Three blue dots move to the left frame. It holds 10; 2 stay on the right.') },
            { text: q('Đủ 10, thêm 2 là 12.', '10, and 2 more, makes 12.'), svg: chainAdd3, alt: q('Khung trái đủ 10, khung phải 2 chấm. 7 + 3 + 2 = 12, vậy 7 + 5 = 12.', 'A full frame and 2 dots. 7 + 3 + 2 = 12, so 7 + 5 = 12.') }
          ] },
          { type: 'callout', kind: 'tip', text: q('7 cần 3 để đủ 10. Vì vậy tách 5 thành 3 và 2.', '7 needs 3 to make 10. So split 5 into 3 and 2.') },
          { type: 'callout', kind: 'tip', text: q('Khi đếm tiếp từ 7, con bắt đầu đếm từ 8, không đếm lại số 7.', 'When counting on from 7, start at 8 and do not count 7 again.') },
          { type: 'check', question: {
            id: 'w-nine', type: 'mcq', prompt: q('9 + 4 bằng mấy?', 'What is 9 + 4?'),
            figure: { svg: figNine, alt: q('Khung trái có 9 chấm đỏ, khung phải có 4 chấm xanh.', 'The left frame has 9 red dots, the right frame 4 blue dots.') },
            options: [
              { text: q('13', '13'), svg: numCard(13), alt: q('Số 13.', 'The number 13.'), correct: true, feedback: q('Đúng rồi. 9 thêm 1 là 10, thêm 3 là 13.', 'Correct. 9 and 1 make 10, and 3 more make 13.') },
              { text: q('12', '12'), svg: numCard(12), alt: q('Số 12.', 'The number 12.'), feedback: q('Con chuyển thêm chấm cho đủ 10 rồi đếm số chấm còn lại ở khung phải nhé.', 'Move dots to make 10, then count how many dots stay on the right.') },
              { text: q('14', '14'), svg: numCard(14), alt: q('Số 14.', 'The number 14.'), feedback: q('Con tách 4 thành 1 và mấy để lấp đủ khung trái?', 'Split 4 into 1 and what number to fill the left frame?') }
            ],
            explain: q('Lấp đủ khung 10 trước, rồi cộng phần còn lại.', 'Fill the frame of 10 first, then add the rest.')
          } },
          { type: 'chain', title: q('Trừ qua 10: bớt về 10 trước', 'Subtracting across 10: back to 10 first'), items: [
            { text: q('Có 12 chấm, cần bớt 7.', '12 dots; take away 7.'), svg: chainSub1, alt: q('Một khung đủ 10 chấm và 2 chấm lẻ. 12 − 7 = ?', 'A full frame of 10 and 2 loose dots. 12 − 7 = ?') },
            { text: q('Bớt 2 chấm lẻ, còn 10.', 'Take the 2 loose dots: 10 are left.'), svg: chainSub2, alt: q('2 chấm lẻ bị gạch. Còn khung đủ 10 chấm.', 'The 2 loose dots are crossed out. A full frame of 10 is left.') },
            { text: q('Bớt tiếp 5, còn 5.', 'Take 5 more: 5 are left.'), svg: chainSub3, alt: q('Gạch thêm 5 chấm trong khung. Còn 5 chấm. 12 − 2 − 5 = 5, vậy 12 − 7 = 5.', '5 more dots crossed out. 5 are left. 12 − 2 − 5 = 5, so 12 − 7 = 5.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('12 − 7 không bằng 15. Đừng lấy 7 − 2. Bớt 2 về 10 rồi bớt tiếp 5.', '12 − 7 is not 15. Don\'t do 7 − 2. Take 2 to reach 10, then 5 more.') },
          { type: 'check', question: {
            id: 'w-twelve', type: 'mcq', prompt: q('12 − 4 bằng mấy?', 'What is 12 − 4?'),
            figure: { svg: figTwelve, alt: q('Một khung đủ 10 chấm và 2 chấm lẻ. 12 − 4 = ?', 'A full frame of 10 and 2 loose dots. 12 − 4 = ?') },
            options: [
              { text: q('8', '8'), svg: numCard(8), alt: q('Số 8.', 'The number 8.'), correct: true, feedback: q('Đúng rồi. Bớt 2 còn 10, bớt 2 nữa còn 8. Thử lại: 8 + 4 = 12.', 'Correct. Take 2 to get 10, then 2 more: 8. Check: 8 + 4 = 12.') },
              { text: q('12', '12'), svg: numCard(12), alt: q('Số 12.', 'The number 12.'), feedback: q('Con bớt 2 chấm lẻ trước, rồi xem còn phải bớt mấy chấm trong khung?', 'Take the 2 loose dots first, then see how many more to take from the frame.') },
              { text: q('9', '9'), svg: numCard(9), alt: q('Số 9.', 'The number 9.'), feedback: q('Từ 10 chấm trong khung, con gạch thêm 2 chấm rồi đếm lại nhé.', 'From 10 dots in the frame, cross out 2 more and count again.') }
            ],
            explain: q('Bớt chấm lẻ cho về 10, rồi bớt tiếp phần còn lại.', 'Take the loose dots to get back to 10, then take the rest.')
          } }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn khung nhỏ: 19 = 10 + 9 với bó que; cộng 7 + 3 + 2; trừ 12 − 2 − 5; thử lại 12 − 7 = 5 và 5 + 7 = 12.', 'Four small boxes: 19 = 10 + 9 with sticks; add 7 + 3 + 2; subtract 12 − 2 − 5; check 12 − 7 = 5 and 5 + 7 = 12.') },
        keyPoints: [
          { text: q('19 = 10 + 9.', '19 = 10 + 9.'), svg: kpTeen, alt: q('Một bó 10 que và 9 que rời: 19 = 10 + 9.', 'A bundle of 10 sticks and 9 sticks: 19 = 10 + 9.') },
          { text: q('Cộng: lấp đủ 10 trước.', 'Add: make 10 first.'), svg: kpAdd, alt: q('7 chấm đỏ và 3 chấm xanh lấp đủ khung, còn 2. 7 + 3 + 2 = 12.', '7 red and 3 blue dots fill a frame, 2 left. 7 + 3 + 2 = 12.') },
          { text: q('Trừ: bớt về 10 trước.', 'Take away: back to 10 first.'), svg: kpSub, alt: q('Gạch 2 chấm lẻ rồi 5 chấm trong khung: 12 − 2 − 5 = 5.', 'Cross out 2 loose dots, then 5 in the frame: 12 − 2 − 5 = 5.') },
          { text: q('Tách đúng: 5 gồm 3, 2.', 'Split right: 5 is 3 and 2.'), svg: kpSplit, alt: q('Sơ đồ 5 gồm 3 và 2. 7 + 3 = 10.', 'A bond: 5 is 3 and 2. 7 + 3 = 10.') },
          { text: q('Thử lại bằng phép cộng.', 'Check with an addition.'), svg: kpCheck, alt: q('12 − 7 = 5, thử lại: 5 + 7 = 12.', '12 − 7 = 5; check: 5 + 7 = 12.') }
        ],
        links: []
      },
      practice: {
        questions: [
          { id: 'p-split', type: 'mcq', kind: 'find-error',
            prompt: q('Bin tính 8 + 5 → 8 + 2 + 2. Đúng không?', 'Bin wrote 8 + 5 → 8 + 2 + 2. Is that right?'),
            figure: { svg: figBinSplit, alt: q('Bảng con ghi 8 + 5 → 8 + 2 + 2. Dưới bảng: 8 chấm đỏ, 5 chấm xanh, và sơ đồ 5 gồm 2 và 2.', 'A slate says 8 + 5 → 8 + 2 + 2. Below: 8 red dots, 5 blue dots and a bond: 5 is 2 and 2.') },
            options: [
              { text: q('Sai, 5 gồm 2 và 3', 'No, 5 is 2 and 3'), svg: pic(bond(80, 30, 5, 2, 3, 20, 62, 40)), alt: q('Sơ đồ 5 gồm 2 và 3.', 'A bond: 5 is 2 and 3.'), correct: true, feedback: q('Đúng rồi. 8 cần 2 cho đủ 10, phần còn lại của 5 là 3.', 'Correct. 8 needs 2 to make 10, and the rest of 5 is 3.') },
              { text: q('Sai, 5 gồm 1 và 4', 'No, 5 is 1 and 4'), svg: pic(bond(80, 30, 5, 1, 4, 20, 62, 40)), alt: q('Sơ đồ 5 gồm 1 và 4.', 'A bond: 5 is 1 and 4.'), feedback: q('Con nhìn khung trái có 8 chấm đỏ: cần mấy chấm xanh để đủ 10?', 'Look at the 8 red dots on the left: how many blue dots fill 10?') },
              { text: q('Đúng, 5 gồm 2 và 2', 'Yes, 5 is 2 and 2'), svg: pic(bond(80, 30, 5, 2, 2, 20, 62, 40)), alt: q('Sơ đồ 5 gồm 2 và 2.', 'A bond: 5 is 2 and 2.'), feedback: q('Con đếm lại xem 2 và 2 gộp lại đã đủ 5 chấm xanh chưa?', 'Count again: do 2 and 2 make all 5 blue dots?') }
            ],
            explain: q('Tách số sau thành hai phần: một phần cho đủ 10, phần kia cộng thêm.', 'Split the second number: one part makes 10, the other is added on.') },
          { id: 'p-nine', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu là 9 + 5 thì chuyển mấy chấm cho đủ 10?', 'If it is 9 + 5, how many dots do you move to make 10?'),
            figure: { svg: figNineFive, alt: q('Khung trái có 9 chấm đỏ, khung phải có 5 chấm xanh.', 'The left frame has 9 red dots, the right frame 5 blue dots.') },
            options: [
              { text: q('1 chấm', '1 dot'), svg: dotCard(1), alt: q('Số 1 và một chấm.', 'The number 1 and one dot.'), correct: true, feedback: q('Đúng rồi. Khung trái có 9 chấm, thêm 1 chấm là đủ 10.', 'Correct. The left frame has 9 dots, so 1 more fills 10.') },
              { text: q('2 chấm', '2 dots'), svg: dotCard(2), alt: q('Số 2 và hai chấm.', 'The number 2 and two dots.'), feedback: q('Con đếm số ô trống ở khung trái có 9 chấm đỏ xem.', 'Count the empty squares in the left frame with 9 red dots.') },
              { text: q('5 chấm', '5 dots'), svg: dotCard(5), alt: q('Số 5 và năm chấm.', 'The number 5 and five dots.'), feedback: q('Nếu chuyển cả 5 chấm sang khung trái thì khung có đủ chỗ không?', 'If you move all 5 dots left, does the frame have room?') }
            ],
            explain: q('Số đầu càng gần 10 thì càng cần ít chấm.', 'The closer the first number is to 10, the fewer dots it needs.') },
          { id: 'p-teen', type: 'mcq', kind: 'explain',
            prompt: q('1 chục và 4 đơn vị là số nào?', 'Which number is 1 ten and 4 ones?'),
            figure: { svg: figTeen14, alt: q('Một bó 10 que tính và 4 que rời.', 'A bundle of 10 sticks and 4 single sticks.') },
            options: [
              { text: q('14', '14'), svg: numCard(14), alt: q('Số 14.', 'The number 14.'), correct: true, feedback: q('Đúng rồi. 1 chục là 10, thêm 4 đơn vị là 14.', 'Correct. 1 ten is 10, and 4 ones make 14.') },
              { text: q('104', '104'), svg: numCard(104), alt: q('Số 104.', 'The number 104.'), feedback: q('Con xem lại bảng chục và đơn vị: số này chỉ có hai chữ số nhé.', 'Check the tens and ones chart: this number has only two digits.') },
              { text: q('41', '41'), svg: numCard(41), alt: q('Số 41.', 'The number 41.'), feedback: q('Con nhìn hình xem có mấy bó chục và mấy que rời?', 'Look at the picture: how many bundles of ten and how many loose sticks?') }
            ],
            explain: q('Viết số chục trước, số đơn vị sau.', 'Write the tens first, then the ones.') },
          { id: 'p-sub', type: 'mcq', kind: 'compute',
            prompt: q('17 − 9 bằng mấy?', 'What is 17 − 9?'),
            figure: { svg: figFifteen, alt: q('Một khung đủ 10 chấm và 7 chấm lẻ. 17 − 9 = ?', 'A full frame of 10 and 7 loose dots. 17 − 9 = ?') },
            options: [
              { text: q('8', '8'), svg: numCard(8), alt: q('Số 8.', 'The number 8.'), correct: true, feedback: q('Đúng rồi. Bớt 7 còn 10, bớt 2 nữa còn 8. Thử lại: 8 + 9 = 17.', 'Correct. Take 7 to get 10, then 2 more: 8. Check: 8 + 9 = 17.') },
              { text: q('12', '12'), svg: numCard(12), alt: q('Số 12.', 'The number 12.'), feedback: q('Con bớt 7 chấm lẻ trước, rồi xem còn phải bớt mấy chấm trong khung?', 'Take the 7 loose dots first, then see how many more to take from the frame.') },
              { text: q('9', '9'), svg: numCard(9), alt: q('Số 9.', 'The number 9.'), feedback: q('Còn 10 chấm trong khung, con gạch tiếp 2 chấm rồi đếm lại nhé.', 'With 10 dots in the frame, cross out 2 more and count again.') }
            ],
            explain: q('Bớt hết chấm lẻ cho về 10, rồi bớt tiếp phần còn lại.', 'Take all the loose dots to get 10, then take the rest.') }
        ]
      },
      apply: {
        intro: q('Cộng, trừ qua 10 ở nhà nào.', 'Adding and subtracting across 10 at home.'),
        questions: [
          { id: 'a-eggs', type: 'mcq', kind: 'real-world',
            prompt: q('Mẹ có 9 quả trứng, mua thêm 6 quả. Có tất cả bao nhiêu quả?', 'Mum has 9 eggs and buys 6 more. How many eggs now?'),
            figure: { svg: figEggs, alt: q('Khay mười ô có 9 quả trứng. Cái bát bên cạnh có 6 quả trứng.', 'A ten-cell tray holds 9 eggs. A bowl beside it holds 6 eggs.') },
            options: [
              { text: q('15 quả', '15 eggs'), svg: numCard(15), alt: q('Số 15.', 'The number 15.'), correct: true, feedback: q('Đúng rồi. 9 thêm 1 là 10, thêm 5 quả nữa là 15.', 'Correct. 9 and 1 make 10, and 5 more eggs make 15.') },
              { text: q('14 quả', '14 eggs'), svg: numCard(14), alt: q('Số 14.', 'The number 14.'), feedback: q('Con chuyển 1 quả vào khay cho đủ 10, xem trong bát còn mấy quả?', 'Move 1 egg to fill the tray of 10: how many stay in the bowl?') },
              { text: q('16 quả', '16 eggs'), svg: numCard(16), alt: q('Số 16.', 'The number 16.'), feedback: q('Trong bát có 6 quả, lấy 1 quả lấp khay thì bát còn mấy quả?', 'There are 6 eggs in the bowl. Take 1 for the tray: how many are left?') }
            ],
            explain: q('Lấp đủ khay 10 quả trước, rồi cộng phần còn lại.', 'Fill the tray of 10 first, then add the rest.') },
          { id: 'a-stickers', type: 'mcq', kind: 'real-world',
            prompt: q('Bin có 16 nhãn vở, cho bạn 9 cái. Bin còn mấy cái?', 'Bin has 16 stickers and gives 9 to a friend. How many are left?'),
            figure: { svg: figStickers, alt: q('Một tờ 10 nhãn vở và 6 nhãn rời. Mũi tên chỉ sang bạn, ghi cho bạn 9.', 'A sheet of 10 stickers and 6 loose ones. An arrow points to a friend: give 9 away.') },
            options: [
              { text: q('7 cái', '7 stickers'), svg: numCard(7), alt: q('Số 7.', 'The number 7.'), correct: true, feedback: q('Đúng rồi. Bớt 6 còn 10, bớt 3 nữa còn 7. Thử lại: 7 + 9 = 16.', 'Correct. Take 6 to get 10, then 3 more: 7. Check: 7 + 9 = 16.') },
              { text: q('13 cái', '13 stickers'), svg: numCard(13), alt: q('Số 13.', 'The number 13.'), feedback: q('Con cho đi 6 nhãn lẻ trước, rồi xem còn phải bớt mấy nhãn ở tờ 10?', 'Give away the 6 loose stickers first, then see how many to take from 10.') },
              { text: q('8 cái', '8 stickers'), svg: numCard(8), alt: q('Số 8.', 'The number 8.'), feedback: q('Tờ 10 nhãn gạch đi 3 nhãn nữa, con đếm kỹ xem còn mấy nhãn?', 'Cross out 3 more from the sheet of 10, then count carefully.') }
            ],
            explain: q('Cho đi là bớt. Bớt về 10 trước, rồi bớt tiếp.', 'Giving away is taking away. Get back to 10 first, then take the rest.') }
        ],
        mission: q('Con lấy hai nhóm đồ chơi, xếp cho đủ 10 rồi đếm tiếp phần còn lại.', 'Take two groups of toys, make a 10, then count on the rest.')
      },
      review: {
        cards: [
          { id: 'c-teen', front: q('19 gồm mấy chục, mấy đơn vị?', 'How many tens and ones make 19?'), back: q('1 chục và 9 đơn vị.', '1 ten and 9 ones.'), figure: { svg: kpTeen, alt: q('19 = 10 + 9', '19 = 10 + 9') } },
          { id: 'c-make-ten', front: q('7 + 5: chuyển mấy chấm cho đủ 10?', '7 + 5: how many dots make 10?'), back: q('Chuyển 3 chấm. 7 + 3 + 2 = 12.', 'Move 3. 7 + 3 + 2 = 12.') },
          { id: 'c-sub', front: q('12 − 7 tính thế nào?', 'How do you work out 12 − 7?'), back: q('Bớt 2 còn 10, bớt tiếp 5 còn 5.', 'Take 2 to get 10, then 5 more: 5.'), figure: { svg: kpSub, alt: q('12 − 2 − 5 = 5', '12 − 2 − 5 = 5') } },
          { id: 'c-not-12', front: q('Gặp 12 − 7, vì sao không lấy 7 − 2?', 'For 12 − 7, why not do 7 − 2?'), back: q('Chỉ có 2 chấm lẻ, phải bớt về 10 rồi bớt tiếp vào chục.', 'There are only 2 loose dots, so go back to 10 then take from the ten.') },
          { id: 'c-check', front: q('Thử lại 12 − 7 = 5 thế nào?', 'How do you check 12 − 7 = 5?'), back: q('Thử lại: 5 + 7 = 12.', 'Check: 5 + 7 = 12.') }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
