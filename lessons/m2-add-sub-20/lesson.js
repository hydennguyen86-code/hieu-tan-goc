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

  var chainTeen = card(bundle(40, 30, 96) + sticks(3, 130, 30, 96) + label(70, 160, '1 chục', '1 ten') + label(145, 160, '3', '3') +
    say(300, 98, '13', 64) + arrow(190, 78, 236, 78, GREY, 4), 210);
  var chainWrite = card('<rect x="60" y="16" width="140" height="72" fill="#fff" stroke="' + GREY + '" stroke-width="3"/><rect x="200" y="16" width="140" height="72" fill="#fff" stroke="' + GREY + '" stroke-width="3"/>' +
    label(130, 48, 'chục', 'tens', 26) + label(270, 48, 'đơn vị', 'ones', 26) +
    '<rect x="60" y="88" width="140" height="62" fill="#fef3c7" stroke="' + GREY + '" stroke-width="3"/><rect x="200" y="88" width="140" height="62" fill="#fef3c7" stroke="' + GREY + '" stroke-width="3"/>' +
    say(130, 135, 1, 44) + say(270, 135, 3, 44) + say(120, 200, '13', 40, GREEN) +
    say(280, 200, '103', 40, '#94a3b8') + '<path d="M240,172 L320,206" stroke="' + RED + '" stroke-width="6" stroke-linecap="round"/>', 220);
  var chainAdd1 = card(frame(18, 44, 34, [[8, RED, 'red']]) + frame(212, 44, 34, [[5, BLUE, 'blue']]) + say(103, 168, 8, 34) + say(297, 168, 5, 34), 200);
  var chainAdd2 = card(frame(18, 44, 34, [[8, RED, 'red'], [2, BLUE, 'blue']]) + frame(212, 44, 34, [[3, BLUE, 'blue']]) +
    '<path d="M246,40 Q210,6 172,40" fill="none" stroke="' + GREY + '" stroke-width="4"/><path d="M172,40 l2,-14 M172,40 l13,-4" stroke="' + GREY + '" stroke-width="4" stroke-linecap="round"/>' +
    say(103, 168, 10, 34) + say(297, 168, 3, 34), 200);
  var chainAdd3 = card(frame(18, 30, 34, [[8, RED, 'red'], [2, BLUE, 'blue']]) + frame(212, 30, 34, [[3, BLUE, 'blue']]) +
    say(200, 150, '8 + 2 + 3 = 13', 34) + say(200, 196, '8 + 5 = 13', 34, GREEN), 215);

  var figNine = card(frame(18, 40, 34, [[9, RED, 'red']]) + frame(212, 40, 34, [[4, BLUE, 'blue']]) + say(200, 170, '9 + 4 = ?', 36), 200);

  var chainSub1 = card(frame(18, 44, 34, [[10, RED, 'red']]) + frame(212, 44, 34, [[3, RED, 'red']]) + say(200, 170, '13 − 5 = ?', 36), 200);
  var chainSub2 = card(frame(18, 44, 34, [[10, RED, 'red']]) + frame(212, 44, 34, [[3, RED, 'red']], 3) + say(103, 170, 10, 34) + say(297, 170, 0, 34), 200);
  var chainSub3 = card(frame(18, 30, 34, [[10, RED, 'red']], 2) + frame(212, 30, 34, [[3, RED, 'red']], 3) +
    say(200, 150, '13 − 3 − 2 = 8', 34) + say(200, 196, '13 − 5 = 8', 34, GREEN), 215);

  var figTwelve = card(frame(18, 40, 34, [[10, RED, 'red']]) + frame(212, 40, 34, [[2, RED, 'red']]) + say(200, 170, '12 − 4 = ?', 36), 200);

  var figSummary = (function () {
    var s = '<ellipse cx="200" cy="214" rx="74" ry="40" fill="#fde68a" stroke="' + GREY + '" stroke-width="3"/>' + label(200, 214, 'đủ 10', 'make 10', 28);
    s += bundle(28, 28, 80) + sticks(3, 112, 28, 80) + say(98, 152, '13 = 10 + 3', 26);
    s += frame(212, 30, 15, [[8, RED, 'red'], [2, BLUE, 'blue']]) + frame(310, 30, 15, [[3, BLUE, 'blue']]) + say(300, 104, '8 + 2 + 3', 26) + label(300, 138, 'cộng', 'add', 26);
    s += frame(20, 272, 15, [[10, RED, 'red']], 2) + frame(108, 272, 15, [[3, RED, 'red']], 3) + say(100, 345, '13 − 3 − 2', 26) + label(100, 380, 'trừ', 'take away', 26);
    s += say(300, 290, '13 − 5 = 8', 26) + say(300, 330, '8 + 5 = 13', 26, GREEN) + label(300, 370, 'thử lại', 'check', 26);
    return card(s, 415);
  })();

  /* key point cards */
  var kpTeen = card(bundle(40, 30, 100) + sticks(3, 128, 30, 100) + say(290, 96, '13 = 10 + 3', 34), 170);
  var kpAdd = card(frame(18, 26, 30, [[8, RED, 'red'], [2, BLUE, 'blue']]) + frame(212, 26, 30, [[3, BLUE, 'blue']]) + say(200, 140, '8 + 2 + 3 = 13', 34), 170);
  var kpSub = card(frame(18, 26, 30, [[10, RED, 'red']], 2) + frame(212, 26, 30, [[3, RED, 'red']], 3) + say(200, 140, '13 − 3 − 2 = 8', 34), 170);
  var kpSplit = card(bond(110, 40, 5, 2, 3, 26, 84, 46) + say(290, 76, '8 + 2', 34) + say(290, 130, '= 10', 34), 170);
  var kpCheck = card(say(200, 72, '13 − 5 = 8', 40) + say(200, 136, '8 + 5 = 13', 40, GREEN), 170);

  /* practice / apply figures */
  var figBinSplit = card(slate('8 + 5 = 8 + 2 + 2', 32) + frame(18, 118, 18, [[8, RED, 'red']]) + frame(128, 118, 18, [[5, BLUE, 'blue']]) +
    bond(320, 128, 5, 2, 2, 18, 58, 34), 210);
  var figNineFive = card(frame(18, 40, 34, [[9, RED, 'red']]) + frame(212, 40, 34, [[5, BLUE, 'blue']]) + say(200, 170, '9 + 5', 36), 200);
  var figTeen14 = card(bundle(80, 30, 110) + sticks(4, 170, 30, 110, 16) + label(110, 180, '1 chục', '1 ten') + label(195, 180, '4', '4') + say(320, 100, '?', 64, BLUE), 220);
  var figFifteen = card(frame(18, 40, 34, [[10, RED, 'red']]) + frame(212, 40, 34, [[5, RED, 'red']]) + say(200, 170, '15 − 7 = ?', 36), 200);
  var figEggs = card(tray(20, 40, 34, 9, egg) + '<path d="M220,88 Q300,190 380,88 Z" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/>' +
    egg(252, 102) + egg(276, 104) + egg(300, 104) + egg(324, 104) + egg(348, 102) + egg(300, 124) + say(105, 175, 9, 34) + say(300, 175, 6, 34), 200);
  var figStickers = card(tray(18, 36, 30, 10, function (x, y) { return star(x, y, 12); }) + star(200, 51, 12) + star(230, 51, 12) + star(260, 51, 12) +
    star(200, 81, 12) + star(230, 81, 12) + star(260, 81, 12) + label(200, 150, 'cho bạn 9', 'give 9 away', 26) + arrow(290, 66, 350, 66, GREY, 4) +
    '<g><circle cx="370" cy="48" r="12" fill="#fcd9b6" stroke="#9a3412" stroke-width="2"/><rect x="358" y="60" width="24" height="34" rx="8" fill="#60a5fa" stroke="#1e40af" stroke-width="2"/></g>', 200);

  var lesson = {
    id: 'm2-add-sub-20',
    version: 1,
    minutes: 15,
    summary: q('8 + 5 bằng mấy? Lấp đủ 10 rồi tính.', 'What is 8 + 5? Make 10 first, then add.'),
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
        scenario: q('Khay trái có 8 cái bánh, khay phải có 5 cái.', 'The left tray has 8 cookies, the right tray has 5.'),
        figure: { svg: figHook, alt: q('Hai khay mười ô. Khay trái có 8 cái bánh, khay phải có 5 cái bánh.', 'Two ten-cell trays. The left one holds 8 cookies, the right one 5.') },
        prompt: q('Hai khay có tất cả mấy cái bánh?', 'How many cookies are there altogether?'),
        options: [
          { text: q('12 cái', '12 cookies'), svg: numCard(12), alt: q('Số 12.', 'The number 12.') },
          { text: q('13 cái', '13 cookies'), svg: numCard(13), alt: q('Số 13.', 'The number 13.') },
          { text: q('14 cái', '14 cookies'), svg: numCard(14), alt: q('Số 14.', 'The number 14.') }
        ],
        answer: 1,
        reveal: q('13 cái. Chuyển 2 cái sang cho khay trái đủ 10, còn 3. 10 và 3 là 13.', '13 cookies. Move 2 so the left tray holds 10, and 3 are left. 10 and 3 make 13.')
      },
      explore: {
        intro: q('Con bấm Chuyển 1 chấm cho khung trái đủ 10.', 'Press Move 1 dot until the left frame holds 10.'),
        widget: 'm2-add-sub-20/ten-frames',
        tasks: [
          { id: 'make-ten', text: q('Làm 8 + 5: chuyển chấm cho đủ 10.', 'Do 8 + 5: move dots to make 10.'), auto: true },
          { id: 'two-sums', text: q('Đổi số, làm thêm một phép cộng qua 10.', 'Change the numbers and add across 10 once more.'), auto: true },
          { id: 'sub', text: q('Bấm Trừ, bớt từng chấm để làm 13 − 5.', 'Press Take away and remove dots one by one: 13 − 5.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Số 11 đến 19', 'Numbers 11 to 19'), items: [
            { text: q('13 là 1 chục và 3 đơn vị.', '13 is 1 ten and 3 ones.'), svg: chainTeen, alt: q('Một bó 10 que tính và 3 que rời. Mũi tên chỉ số 13.', 'A bundle of 10 sticks and 3 single sticks. An arrow points to 13.') },
            { text: q('Viết 13, không viết 103.', 'Write 13, not 103.'), svg: chainWrite, alt: q('Bảng chục và đơn vị: 1 ở cột chục, 3 ở cột đơn vị. Số 13 đúng, số 103 bị gạch.', 'A tens and ones table: 1 ten and 3 ones. 13 is right; 103 is crossed out.') }
          ] },
          { type: 'chain', title: q('Cộng qua 10: lấp đủ 10', 'Adding across 10: make 10 first'), items: [
            { text: q('8 chấm đỏ và 5 chấm xanh.', '8 red dots and 5 blue dots.'), svg: chainAdd1, alt: q('Khung trái có 8 chấm đỏ, khung phải có 5 chấm xanh.', 'The left frame has 8 red dots, the right frame 5 blue dots.') },
            { text: q('Chuyển 2 chấm, khung trái đủ 10.', 'Move 2 dots: the left frame holds 10.'), svg: chainAdd2, alt: q('Hai chấm xanh chuyển sang khung trái. Khung trái đủ 10, khung phải còn 3.', 'Two blue dots move to the left frame. It holds 10; 3 stay on the right.') },
            { text: q('Đủ 10, thêm 3 là 13.', '10, and 3 more, makes 13.'), svg: chainAdd3, alt: q('Khung trái đủ 10, khung phải 3 chấm. 8 + 2 + 3 = 13, vậy 8 + 5 = 13.', 'A full frame and 3 dots. 8 + 2 + 3 = 13, so 8 + 5 = 13.') }
          ] },
          { type: 'callout', kind: 'tip', text: q('8 cần 2 để đủ 10. Vì vậy tách 5 thành 2 và 3.', '8 needs 2 to make 10. So split 5 into 2 and 3.') },
          { type: 'callout', kind: 'myth', text: q('8 + 5 không bằng 12. Đếm tiếp từ 8 là 9, 10, 11, 12, 13. Đừng đếm lại số 8.', '8 + 5 is not 12. Counting on from 8 goes 9, 10, 11, 12, 13. Do not count the 8 again.') },
          { type: 'check', question: {
            id: 'w-nine', type: 'mcq', prompt: q('9 + 4 bằng mấy?', 'What is 9 + 4?'),
            figure: { svg: figNine, alt: q('Khung trái có 9 chấm đỏ, khung phải có 4 chấm xanh.', 'The left frame has 9 red dots, the right frame 4 blue dots.') },
            options: [
              { text: q('13', '13'), svg: numCard(13), alt: q('Số 13.', 'The number 13.'), correct: true, feedback: q('Đúng. 9 thêm 1 là đủ 10, còn 3. 10 và 3 là 13.', 'Yes. 9 and 1 make 10, with 3 left. 10 and 3 make 13.') },
              { text: q('12', '12'), svg: numCard(12), alt: q('Số 12.', 'The number 12.'), feedback: q('Con đếm cả số 9 rồi. 9 thêm 1 là 10, còn 3 chấm nữa là 13.', 'You counted the 9 too. 9 and 1 make 10; 3 more make 13.') },
              { text: q('14', '14'), svg: numCard(14), alt: q('Số 14.', 'The number 14.'), feedback: q('4 gồm 1 và 3. 9 thêm 1 là 10, thêm 3 là 13, không phải 14.', '4 is 1 and 3. 9 and 1 make 10; 3 more make 13, not 14.') }
            ],
            explain: q('Chuyển 1 chấm cho đủ 10, rồi cộng phần còn lại.', 'Move 1 dot to make 10, then add the rest.')
          } },
          { type: 'chain', title: q('Trừ qua 10: bớt về 10 trước', 'Subtracting across 10: back to 10 first'), items: [
            { text: q('Có 13 chấm, cần bớt 5.', '13 dots; take away 5.'), svg: chainSub1, alt: q('Một khung đủ 10 chấm và 3 chấm lẻ. 13 − 5 = ?', 'A full frame of 10 and 3 loose dots. 13 − 5 = ?') },
            { text: q('Bớt 3 chấm lẻ, còn 10.', 'Take the 3 loose dots: 10 are left.'), svg: chainSub2, alt: q('3 chấm lẻ bị gạch. Còn khung đủ 10 chấm.', 'The 3 loose dots are crossed out. A full frame of 10 is left.') },
            { text: q('Bớt tiếp 2, còn 8.', 'Take 2 more: 8 are left.'), svg: chainSub3, alt: q('Gạch thêm 2 chấm trong khung. Còn 8 chấm. 13 − 3 − 2 = 8, vậy 13 − 5 = 8.', '2 more dots crossed out. 8 are left. 13 − 3 − 2 = 8, so 13 − 5 = 8.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('13 − 5 không bằng 12. Không lấy 5 − 3. Chỉ có 3 chấm lẻ, phải bớt cả vào chục.', '13 − 5 is not 12. Do not work out 5 − 3. There are only 3 loose dots, so take some from the ten.') },
          { type: 'check', question: {
            id: 'w-twelve', type: 'mcq', prompt: q('12 − 4 bằng mấy?', 'What is 12 − 4?'),
            figure: { svg: figTwelve, alt: q('Một khung đủ 10 chấm và 2 chấm lẻ. 12 − 4 = ?', 'A full frame of 10 and 2 loose dots. 12 − 4 = ?') },
            options: [
              { text: q('8', '8'), svg: numCard(8), alt: q('Số 8.', 'The number 8.'), correct: true, feedback: q('Đúng. Bớt 2 còn 10, bớt tiếp 2 còn 8. Thử lại: 8 + 4 = 12.', 'Yes. Take 2 to get 10, then 2 more: 8. Check: 8 + 4 = 12.') },
              { text: q('12', '12'), svg: numCard(12), alt: q('Số 12.', 'The number 12.'), feedback: q('Con lấy 4 − 2 rồi. Phải bớt đủ 4 chấm: bớt 2 còn 10, bớt 2 nữa còn 8.', 'You did 4 − 2. Take away all 4 dots: 2 gets 10, 2 more gets 8.') },
              { text: q('9', '9'), svg: numCard(9), alt: q('Số 9.', 'The number 9.'), feedback: q('4 gồm 2 và 2. Bớt 2 còn 10, bớt tiếp 2 còn 8, không phải 9.', '4 is 2 and 2. Take 2 to get 10, then 2 more: 8, not 9.') }
            ],
            explain: q('Bớt chấm lẻ cho về 10, rồi bớt tiếp phần còn lại.', 'Take the loose dots to get back to 10, then take the rest.')
          } }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Ở giữa: đủ 10. Xung quanh: 13 = 10 + 3 với bó que; cộng 8 + 2 + 3; trừ 13 − 3 − 2; thử lại 13 − 5 = 8 và 8 + 5 = 13.', 'In the middle: make 10. Around it: 13 = 10 + 3 with a bundle of sticks; add 8 + 2 + 3; take away 13 − 3 − 2; check 13 − 5 = 8 and 8 + 5 = 13.') },
        keyPoints: [
          { text: q('13 = 10 + 3.', '13 = 10 + 3.'), svg: kpTeen, alt: q('Một bó 10 que và 3 que rời: 13 = 10 + 3.', 'A bundle of 10 sticks and 3 sticks: 13 = 10 + 3.') },
          { text: q('Cộng: lấp đủ 10 trước.', 'Add: make 10 first.'), svg: kpAdd, alt: q('8 chấm đỏ và 2 chấm xanh lấp đủ khung, còn 3. 8 + 2 + 3 = 13.', '8 red and 2 blue dots fill a frame, 3 left. 8 + 2 + 3 = 13.') },
          { text: q('Trừ: bớt về 10 trước.', 'Take away: back to 10 first.'), svg: kpSub, alt: q('Gạch 3 chấm lẻ rồi 2 chấm trong khung: 13 − 3 − 2 = 8.', 'Cross out 3 loose dots, then 2 in the frame: 13 − 3 − 2 = 8.') },
          { text: q('Tách đúng: 5 gồm 2, 3.', 'Split right: 5 is 2 and 3.'), svg: kpSplit, alt: q('Sơ đồ 5 gồm 2 và 3. 8 + 2 = 10.', 'A bond: 5 is 2 and 3. 8 + 2 = 10.') },
          { text: q('Thử lại bằng phép cộng.', 'Check with an addition.'), svg: kpCheck, alt: q('13 − 5 = 8, thử lại: 8 + 5 = 13.', '13 − 5 = 8; check: 8 + 5 = 13.') }
        ],
        links: []
      },
      practice: {
        questions: [
          { id: 'p-split', type: 'mcq', kind: 'find-error',
            prompt: q('Bin tính 8 + 5 = 8 + 2 + 2. Đúng không?', 'Bin wrote 8 + 5 = 8 + 2 + 2. Is that right?'),
            figure: { svg: figBinSplit, alt: q('Bảng con ghi 8 + 5 = 8 + 2 + 2. Dưới bảng: 8 chấm đỏ, 5 chấm xanh, và sơ đồ 5 gồm 2 và 2.', 'A slate says 8 + 5 = 8 + 2 + 2. Below: 8 red dots, 5 blue dots and a bond: 5 is 2 and 2.') },
            options: [
              { text: q('Sai, 5 gồm 2 và 3', 'No: 5 is 2 and 3'), svg: pic(bond(80, 30, 5, 2, 3, 20, 62, 40)), alt: q('Sơ đồ 5 gồm 2 và 3.', 'A bond: 5 is 2 and 3.'), correct: true, feedback: q('Đúng. 8 cần 2 cho đủ 10, còn lại 3. 8 + 2 + 3 = 13.', 'Yes. 8 needs 2 to make 10, and 3 are left. 8 + 2 + 3 = 13.') },
              { text: q('Sai, 5 gồm 1 và 4', 'No: 5 is 1 and 4'), svg: pic(bond(80, 30, 5, 1, 4, 20, 62, 40)), alt: q('Sơ đồ 5 gồm 1 và 4.', 'A bond: 5 is 1 and 4.'), feedback: q('5 gồm 1 và 4 cũng đúng, nhưng 8 cần 2 mới đủ 10. Phải tách thành 2 và 3.', '5 is 1 and 4 too, but 8 needs 2 to make 10. Split it into 2 and 3.') },
              { text: q('Đúng rồi', 'Yes, it is right'), svg: pic(bond(80, 30, 5, 2, 2, 20, 62, 40)), alt: q('Sơ đồ 5 gồm 2 và 2.', 'A bond: 5 is 2 and 2.'), feedback: q('2 và 2 chỉ là 4, chưa đủ 5. Bin tách sai nên ra 12.', '2 and 2 make only 4, not 5. Bin split it wrongly and got 12.') }
            ],
            explain: q('Tách số sau thành hai phần: một phần cho đủ 10, phần kia cộng thêm.', 'Split the second number: one part makes 10, the other is added on.') },
          { id: 'p-nine', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu là 9 + 5 thì chuyển mấy chấm cho đủ 10?', 'If it is 9 + 5, how many dots do you move to make 10?'),
            figure: { svg: figNineFive, alt: q('Khung trái có 9 chấm đỏ, khung phải có 5 chấm xanh.', 'The left frame has 9 red dots, the right frame 5 blue dots.') },
            options: [
              { text: q('1 chấm', '1 dot'), svg: dotCard(1), alt: q('Số 1 và một chấm.', 'The number 1 and one dot.'), correct: true, feedback: q('Đúng. 9 thêm 1 là đủ 10, còn 4. 9 + 5 = 14.', 'Yes. 9 and 1 make 10, with 4 left. 9 + 5 = 14.') },
              { text: q('2 chấm', '2 dots'), svg: dotCard(2), alt: q('Số 2 và hai chấm.', 'The number 2 and two dots.'), feedback: q('8 mới cần 2. Còn 9 chỉ cần thêm 1 chấm là đủ 10.', 'It is 8 that needs 2. 9 needs only 1 more dot to make 10.') },
              { text: q('5 chấm', '5 dots'), svg: dotCard(5), alt: q('Số 5 và năm chấm.', 'The number 5 and five dots.'), feedback: q('Chuyển cả 5 chấm thì khung tràn. 9 chỉ cần 1 chấm nữa là đủ 10.', 'Moving all 5 overfills the frame. 9 needs just 1 more to make 10.') }
            ],
            explain: q('Số đầu càng gần 10 thì càng cần ít chấm.', 'The closer the first number is to 10, the fewer dots it needs.') },
          { id: 'p-teen', type: 'mcq', kind: 'explain',
            prompt: q('1 chục và 4 đơn vị là số nào?', 'Which number is 1 ten and 4 ones?'),
            figure: { svg: figTeen14, alt: q('Một bó 10 que tính và 4 que rời.', 'A bundle of 10 sticks and 4 single sticks.') },
            options: [
              { text: q('14', '14'), svg: numCard(14), alt: q('Số 14.', 'The number 14.'), correct: true, feedback: q('Đúng. 1 chục là 10, thêm 4 là 14.', 'Yes. 1 ten is 10; 4 more make 14.') },
              { text: q('104', '104'), svg: numCard(104), alt: q('Số 104.', 'The number 104.'), feedback: q('1 chục và 4 đơn vị viết là 14. Viết 104 là thừa chữ số 0.', '1 ten and 4 ones is written 14. 104 has an extra 0.') },
              { text: q('41', '41'), svg: numCard(41), alt: q('Số 41.', 'The number 41.'), feedback: q('41 là 4 chục và 1 đơn vị. Ở đây có 1 chục và 4 đơn vị.', '41 is 4 tens and 1 one. Here there is 1 ten and 4 ones.') }
            ],
            explain: q('Viết số chục trước, số đơn vị sau.', 'Write the tens first, then the ones.') },
          { id: 'p-sub', type: 'mcq', kind: 'compute',
            prompt: q('15 − 7 bằng mấy?', 'What is 15 − 7?'),
            figure: { svg: figFifteen, alt: q('Một khung đủ 10 chấm và 5 chấm lẻ. 15 − 7 = ?', 'A full frame of 10 and 5 loose dots. 15 − 7 = ?') },
            options: [
              { text: q('8', '8'), svg: numCard(8), alt: q('Số 8.', 'The number 8.'), correct: true, feedback: q('Đúng. Bớt 5 còn 10, bớt tiếp 2 còn 8. Thử lại: 8 + 7 = 15.', 'Yes. Take 5 to get 10, then 2 more: 8. Check: 8 + 7 = 15.') },
              { text: q('12', '12'), svg: numCard(12), alt: q('Số 12.', 'The number 12.'), feedback: q('Con lấy 7 − 5 rồi. Phải bớt đủ 7: bớt 5 còn 10, bớt 2 còn 8.', 'You did 7 − 5. Take away all 7: 5 gets 10, 2 more gets 8.') },
              { text: q('9', '9'), svg: numCard(9), alt: q('Số 9.', 'The number 9.'), feedback: q('7 gồm 5 và 2. Bớt 5 còn 10, bớt 2 còn 8, không phải 9.', '7 is 5 and 2. Take 5 to get 10, then 2: 8, not 9.') }
            ],
            explain: q('Bớt hết chấm lẻ cho về 10, rồi bớt tiếp phần còn lại.', 'Take all the loose dots to get 10, then take the rest.') }
        ]
      },
      apply: {
        intro: q('Cộng, trừ qua 10 ở nhà nào.', 'Adding and subtracting across 10 at home.'),
        questions: [
          { id: 'a-eggs', type: 'mcq', kind: 'real-world',
            prompt: q('Mẹ có 9 quả trứng, mua thêm 6 quả. Có tất cả mấy quả?', 'Mum has 9 eggs and buys 6 more. How many eggs now?'),
            figure: { svg: figEggs, alt: q('Khay mười ô có 9 quả trứng. Cái bát bên cạnh có 6 quả trứng.', 'A ten-cell tray holds 9 eggs. A bowl beside it holds 6 eggs.') },
            options: [
              { text: q('15 quả', '15 eggs'), svg: numCard(15), alt: q('Số 15.', 'The number 15.'), correct: true, feedback: q('Đúng. 9 thêm 1 là 10, còn 5. 10 và 5 là 15.', 'Yes. 9 and 1 make 10, with 5 left. 10 and 5 make 15.') },
              { text: q('14 quả', '14 eggs'), svg: numCard(14), alt: q('Số 14.', 'The number 14.'), feedback: q('Con đếm cả quả thứ 9 rồi. 9 thêm 1 là 10, thêm 5 nữa là 15.', 'You counted the ninth egg again. 9 and 1 make 10; 5 more make 15.') },
              { text: q('16 quả', '16 eggs'), svg: numCard(16), alt: q('Số 16.', 'The number 16.'), feedback: q('6 gồm 1 và 5. Lấp đủ khay còn 5 quả. 10 và 5 là 15, không phải 16.', '6 is 1 and 5. Fill the tray, 5 are left. 10 and 5 make 15, not 16.') }
            ],
            explain: q('Lấp đủ khay 10 quả trước, rồi cộng phần còn lại.', 'Fill the tray of 10 first, then add the rest.') },
          { id: 'a-stickers', type: 'mcq', kind: 'real-world',
            prompt: q('Bin có 16 nhãn vở, cho bạn 9 cái. Bin còn mấy cái?', 'Bin has 16 stickers and gives 9 to a friend. How many are left?'),
            figure: { svg: figStickers, alt: q('Một tờ 10 nhãn vở và 6 nhãn rời. Mũi tên chỉ sang bạn, ghi cho bạn 9.', 'A sheet of 10 stickers and 6 loose ones. An arrow points to a friend: give 9 away.') },
            options: [
              { text: q('7 cái', '7 stickers'), svg: numCard(7), alt: q('Số 7.', 'The number 7.'), correct: true, feedback: q('Đúng. Bớt 6 còn 10, bớt tiếp 3 còn 7. Thử lại: 7 + 9 = 16.', 'Yes. Take 6 to get 10, then 3 more: 7. Check: 7 + 9 = 16.') },
              { text: q('13 cái', '13 stickers'), svg: numCard(13), alt: q('Số 13.', 'The number 13.'), feedback: q('Con lấy 9 − 6 rồi. Phải bớt đủ 9: bớt 6 còn 10, bớt 3 còn 7.', 'You did 9 − 6. Take away all 9: 6 gets 10, 3 more gets 7.') },
              { text: q('8 cái', '8 stickers'), svg: numCard(8), alt: q('Số 8.', 'The number 8.'), feedback: q('9 gồm 6 và 3. Bớt 6 còn 10, bớt 3 nữa còn 7, không phải 8.', '9 is 6 and 3. Take 6 to get 10, then 3 more: 7, not 8.') }
            ],
            explain: q('Cho đi là bớt. Bớt về 10 trước, rồi bớt tiếp.', 'Giving away is taking away. Get back to 10 first, then take the rest.') }
        ],
        mission: q('Con lấy hai nhóm đồ chơi, xếp cho đủ 10 rồi đếm tiếp phần còn lại.', 'Take two groups of toys, make a 10, then count on the rest.')
      },
      review: {
        cards: [
          { id: 'c-teen', front: q('13 gồm mấy chục, mấy đơn vị?', 'How many tens and ones make 13?'), back: q('1 chục và 3 đơn vị.', '1 ten and 3 ones.'), figure: { svg: kpTeen, alt: q('13 = 10 + 3', '13 = 10 + 3') } },
          { id: 'c-make-ten', front: q('8 + 5: chuyển mấy chấm cho đủ 10?', '8 + 5: how many dots make 10?'), back: q('Chuyển 2 chấm. 8 + 2 + 3 = 13.', 'Move 2. 8 + 2 + 3 = 13.') },
          { id: 'c-sub', front: q('13 − 5 tính thế nào?', 'How do you work out 13 − 5?'), back: q('Bớt 3 còn 10, bớt tiếp 2 còn 8.', 'Take 3 to get 10, then 2 more: 8.'), figure: { svg: kpSub, alt: q('13 − 3 − 2 = 8', '13 − 3 − 2 = 8') } },
          { id: 'c-not-12', front: q('Vì sao 13 − 5 không bằng 12?', 'Why is 13 − 5 not 12?'), back: q('Không lấy 5 − 3. Phải bớt đủ 5 chấm.', 'Do not do 5 − 3. Take away all 5 dots.') },
          { id: 'c-check', front: q('Thử lại 13 − 5 = 8 thế nào?', 'How do you check 13 − 5 = 8?'), back: q('Thử lại: 8 + 5 = 13.', 'Check: 8 + 5 = 13.') }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
