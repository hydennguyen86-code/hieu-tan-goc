/* [Gemini] m1-word-problems · Bài toán có lời văn: thêm vào hay bớt đi? (grade 1, Toán 1).
 * CHỜ ĐỐI CHIẾU SGK: viết theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT), mạch Số và Phép tính lớp 1.
 * Tên bài, số bài và cách trình bày lời giải chưa đối chiếu với sách giáo khoa Toán 1 (Kết nối tri thức với cuộc sống).
 * Học sinh 6–7 tuổi chưa đọc trôi: máy đọc to mọi màn hình, mỗi câu có đúng 2 thẻ đáp án có hình.
 * Hình chỉ vẽ phần ĐÃ CHO (nhóm có sẵn và nhóm thêm vào / rời đi bằng mũi tên), KHÔNG vẽ sẵn kết quả hay ghi tổng.
 * Tối đa 2 câu hỏi kết quả số (p-compute-10, a-stickers-20) và 2 câu trong phạm vi 20 không qua 10 (a-books-20, a-stickers-20).
 * Toàn bộ lời văn, câu hỏi, mô phỏng và hình vẽ SVG đều tự soạn mới hoàn toàn.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var A = KL.widgets['m1-word-problems/story'].art;
  var INK = '#1e293b', GREY = '#475569', BLUE = '#2563eb', RED = '#dc2626', GREEN = '#15803d', AMBER = '#d97706';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) { return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>'; }
  function num(x, y, s, size, fill) { return T(x, y, String(s), String(s), { size: size || 38, weight: 800, fill: fill || INK }); }

  /* ---------- Small object drawing helpers ---------- */
  function apple(x, y, fill, stroke) {
    return '<g class="obj-apple"><circle cx="' + x + '" cy="' + y + '" r="13" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.2"/>' +
      '<path d="M' + x + ',' + (y - 12) + ' q2,-6 5,-7" stroke="#78350f" stroke-width="2.2" fill="none" stroke-linecap="round"/></g>';
  }
  function pencil(x, y, fill, stroke) {
    return '<g class="obj-pencil"><rect x="' + (x - 5) + '" y="' + y + '" width="10" height="36" rx="2" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.8"/>' +
      '<polygon points="' + (x - 5) + ',' + y + ' ' + x + ',' + (y - 11) + ' ' + (x + 5) + ',' + y + '" fill="#fde68a" stroke="#92400e" stroke-width="1.5"/></g>';
  }
  function cake(x, y) {
    return '<g class="obj-cake"><rect x="' + (x - 13) + '" y="' + (y - 12) + '" width="26" height="18" rx="4" fill="#fdba74" stroke="#9a3412" stroke-width="2.2"/>' +
      '<rect x="' + (x - 13) + '" y="' + (y - 17) + '" width="26" height="7" rx="3" fill="#fbcfe8" stroke="#9d174d" stroke-width="1.6"/></g>';
  }
  function orange(x, y) {
    return '<g class="obj-orange"><circle cx="' + x + '" cy="' + y + '" r="13" fill="#fb923c" stroke="#9a3412" stroke-width="2.2"/>' +
      '<ellipse cx="' + (x + 4) + '" cy="' + (y - 13) + '" rx="5" ry="2.6" fill="#22c55e"/></g>';
  }
  function notebook(x, y, dashed) {
    if (dashed) {
      return '<g class="obj-slot"><rect x="' + x + '" y="' + y + '" width="28" height="36" rx="4" fill="#f8fafc" stroke="#94a3b8" stroke-width="2.2" stroke-dasharray="5 3"/></g>';
    }
    return '<g class="obj-notebook"><rect x="' + x + '" y="' + y + '" width="28" height="36" rx="4" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2.2"/>' +
      '<line x1="' + (x + 6) + '" y1="' + (y + 12) + '" x2="' + (x + 22) + '" y2="' + (y + 12) + '" stroke="#1e40af" stroke-width="2"/></g>';
  }
  function flower(x, y, col, stroke) {
    var s = '<g class="obj-flower"><line x1="' + x + '" y1="' + (y + 6) + '" x2="' + x + '" y2="' + (y + 24) + '" stroke="#15803d" stroke-width="3"/>';
    s += '<circle cx="' + (x - 7) + '" cy="' + (y - 3) + '" r="6" fill="' + col + '" stroke="' + stroke + '" stroke-width="1.2"/>';
    s += '<circle cx="' + (x + 7) + '" cy="' + (y - 3) + '" r="6" fill="' + col + '" stroke="' + stroke + '" stroke-width="1.2"/>';
    s += '<circle cx="' + x + '" cy="' + (y - 9) + '" r="6" fill="' + col + '" stroke="' + stroke + '" stroke-width="1.2"/>';
    s += '<circle cx="' + x + '" cy="' + (y + 3) + '" r="6" fill="' + col + '" stroke="' + stroke + '" stroke-width="1.2"/>';
    return s + '<circle cx="' + x + '" cy="' + (y - 2) + '" r="4.5" fill="#fb923c"/></g>';
  }
  function ball(x, y, col) {
    return '<g class="obj-ball"><circle cx="' + x + '" cy="' + y + '" r="13" fill="' + col + '" stroke="#1e293b" stroke-width="2"/></g>';
  }
  function bookStack10(x, y) {
    return '<g class="obj-stack"><rect x="' + x + '" y="' + y + '" width="52" height="44" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>' +
      '<text x="' + (x + 26) + '" y="' + (y + 30) + '" text-anchor="middle" font-size="24" font-weight="800" fill="#1e3a8a">10</text></g>';
  }
  function bookOne(x, y, fill) {
    return '<g class="obj-book"><rect x="' + x + '" y="' + y + '" width="14" height="42" rx="2" fill="' + (fill || '#93c5fd') + '" stroke="#1d4ed8" stroke-width="2"/></g>';
  }
  function stickerSheet10(x, y) {
    return '<g class="obj-sheet"><rect x="' + x + '" y="' + y + '" width="56" height="46" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>' +
      '<text x="' + (x + 28) + '" y="' + (y + 31) + '" text-anchor="middle" font-size="24" font-weight="800" fill="#92400e">10</text></g>';
  }
  function stickerOne(x, y) {
    return '<g class="obj-sticker"><rect x="' + x + '" y="' + y + '" width="22" height="16" rx="4" fill="#fde68a" stroke="#b45309" stroke-width="2"/></g>';
  }

  /* ---------- Neutral Option Cards (160 x 120) ---------- */
  function badge(s, size) {
    return pic('<rect x="14" y="20" width="132" height="80" rx="14" fill="#ffffff" stroke="#64748b" stroke-width="3"/>' +
      num(80, 74, s, size || 38, INK));
  }
  function markPic(isTick) {
    var icon = isTick
      ? '<path d="M58,64 l14,16 l30,-38" fill="none" stroke="' + GREY + '" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>'
      : '<path d="M58,40 L102,80 M102,40 L58,80" stroke="' + GREY + '" stroke-width="8" stroke-linecap="round"/>';
    return pic('<rect x="20" y="18" width="120" height="84" rx="14" fill="#ffffff" stroke="#64748b" stroke-width="3"/>' + icon);
  }
  var optPlus = badge('+', 54);
  var optMinus = badge('−', 54);
  var optRedPen = pic(pencil(62, 46, '#ef4444', '#991b1b') + pencil(98, 46, '#ef4444', '#991b1b'));
  var optAllPen = pic(pencil(48, 46, '#ef4444', '#991b1b') + pencil(80, 46, '#ef4444', '#991b1b') + pencil(112, 46, '#3b82f6', '#1e3a8a'));
  var optBall7 = pic(num(46, 76, '7', 48, INK) + ball(108, 60, '#60a5fa'));
  var optGive7 = pic(num(38, 76, '7', 48, INK) + ball(82, 60, '#60a5fa') + arrow(100, 60, 140, 60, GREY, 4));

  /* ---------- Main Figures (400 x H) ---------- */
  // Hook: 8 birds total — 6 on branch, 2 flying away with arrow (no answer written!)
  var figHook = card(
    '<line x1="20" y1="146" x2="256" y2="146" stroke="#78350f" stroke-width="8" stroke-linecap="round"/>' +
    '<path d="M18,150 V84 M18,100 H176" fill="none" stroke="#78350f" stroke-width="7" stroke-linecap="round"/>' +
    A.bird(46, 128, false) + A.bird(92, 128, false) + A.bird(138, 128, false) +
    A.bird(184, 128, false) + A.bird(228, 128, false) + A.bird(110, 84, false) +
    arrow(252, 92, 290, 62, RED, 4.5) +
    A.bird(314, 52, false) + A.bird(354, 82, false) +
    T(200, 182, '8 con chim, 2 bay đi', '8 birds, 2 fly away', { size: 26, weight: 800, fill: INK }), 224);

  // Why chain 1: read given & question using (3, 2, +)
  var chainGiven = card(
    '<rect x="20" y="24" width="164" height="106" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>' +
    apple(60, 76, '#ef4444', '#991b1b') + apple(102, 76, '#ef4444', '#991b1b') + apple(144, 76, '#ef4444', '#991b1b') +
    '<rect x="216" y="24" width="164" height="106" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>' +
    apple(274, 76, '#22c55e', '#15803d') + apple(322, 76, '#22c55e', '#15803d') +
    T(200, 170, 'Đã cho: 3 táo đỏ, 2 xanh', 'Given: 3 red, 2 green', { size: 26, weight: 800, fill: INK }), 206);

  var chainAsk = card(
    '<rect x="34" y="24" width="332" height="96" rx="14" fill="#eff6ff" stroke="#93c5fd" stroke-width="3"/>' +
    T(200, 78, 'Hỏi: có mấy quả táo?', 'Ask: how many in all?', { size: 26, weight: 800, fill: BLUE }) +
    T(200, 166, 'Gộp lại: dùng phép cộng', 'Put together: add', { size: 26, weight: 800, fill: GREEN }), 204);

  var chainAnsAdd = card(
    '<rect x="44" y="24" width="312" height="96" rx="14" fill="#f0fdf4" stroke="#86efac" stroke-width="3"/>' +
    num(200, 86, '3 + 2 = 5', 44, GREEN) +
    T(200, 166, 'Trả lời: 5 quả táo', 'Answer: 5 apples', { size: 26, weight: 800, fill: INK }), 204);

  // Check 1 (w-what-asked): 4 red pencils, 3 blue pencils (separate boxes, no total)
  var figPencils = card(
    '<rect x="20" y="22" width="176" height="110" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>' +
    pencil(52, 62, '#ef4444', '#991b1b') + pencil(88, 62, '#ef4444', '#991b1b') + pencil(124, 62, '#ef4444', '#991b1b') + pencil(160, 62, '#ef4444', '#991b1b') +
    '<rect x="212" y="22" width="168" height="110" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>' +
    pencil(254, 62, '#3b82f6', '#1e3a8a') + pencil(296, 62, '#3b82f6', '#1e3a8a') + pencil(338, 62, '#3b82f6', '#1e3a8a') +
    T(200, 174, '4 bút đỏ, 3 bút xanh', '4 red, 3 blue pencils', { size: 26, weight: 800, fill: INK }), 210);

  // Why chain 2: take away (6, 1, -)
  var chainSubGive = card(
    '<rect x="20" y="22" width="224" height="110" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>' +
    A.bird(56, 64, false) + A.bird(110, 64, false) + A.bird(164, 64, false) +
    A.bird(82, 108, false) + A.bird(142, 108, false) +
    arrow(250, 76, 288, 56, RED, 4.5) +
    A.bird(330, 56, false) +
    T(200, 172, '6 chim, 1 con bay đi', '6 birds, 1 flies away', { size: 26, weight: 800, fill: INK }), 208);

  var chainSubCalc = card(
    '<rect x="44" y="24" width="312" height="96" rx="14" fill="#fef2f2" stroke="#fca5a5" stroke-width="3"/>' +
    num(200, 86, '6 − 1 = 5', 44, RED) +
    T(200, 166, 'Bớt đi: dùng phép trừ', 'Take away: subtract', { size: 26, weight: 800, fill: RED }), 204);

  var chainUnit = card(
    '<rect x="34" y="24" width="332" height="96" rx="14" fill="#f0fdf4" stroke="#86efac" stroke-width="3"/>' +
    T(200, 78, 'Còn 5 con chim', '5 birds left', { size: 30, weight: 800, fill: GREEN }) +
    T(200, 166, 'Nói rõ: con chim', 'Say it: birds', { size: 26, weight: 800, fill: INK }), 204);

  // Check 2 (w-pick-op): box with 5 cakes + 4 cakes arriving with arrow (no total!)
  var figCakes = card(
    '<rect x="18" y="22" width="194" height="116" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>' +
    cake(56, 64) + cake(108, 64) + cake(160, 64) + cake(82, 112) + cake(134, 112) +
    arrow(266, 80, 222, 80, GREEN, 4.5) +
    cake(300, 64) + cake(350, 64) + cake(300, 112) + cake(350, 112) +
    T(200, 174, '5 bánh, thêm 4 bánh', '5 cakes, 4 more', { size: 26, weight: 800, fill: INK }), 210);

  // Summary (4 boxes) & 4 keyPoints
  var figSummary = (function () {
    var b = function (x, y) { return '<rect x="' + x + '" y="' + y + '" width="180" height="174" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>'; };
    var s = b(14, 14) + num(104, 84, '?', 52, BLUE) + T(104, 138, 'Tìm câu hỏi', 'Find question', { size: 24, weight: 800, fill: INK });
    s += b(206, 14) + num(296, 84, '+', 56, GREEN) + T(296, 138, 'Thêm, gộp lại', 'Add, join', { size: 24, weight: 800, fill: INK });
    s += b(14, 202) + num(104, 274, '−', 56, RED) + T(104, 328, 'Bớt, bay đi', 'Take away', { size: 24, weight: 800, fill: INK });
    s += b(206, 202) + apple(296, 260, '#ef4444', '#991b1b') + T(296, 328, 'Nói tên vật', 'Name object', { size: 24, weight: 800, fill: INK });
    return card(s, 392);
  })();

  var kpRead = card(num(200, 82, '?', 54, BLUE) + T(200, 140, 'Xem đã cho và hỏi gì', 'Check given and asked', { size: 26, weight: 800, fill: INK }), 180);
  var kpAdd = card(num(200, 82, '3 + 2 = 5', 42, GREEN) + T(200, 140, 'Thêm, gộp: phép cộng', 'More or join: add', { size: 26, weight: 800, fill: GREEN }), 180);
  var kpSub = card(num(200, 82, '6 − 1 = 5', 42, RED) + T(200, 140, 'Bớt, cho đi: phép trừ', 'Take or give: subtract', { size: 26, weight: 800, fill: RED }), 180);
  var kpUnit = card(apple(150, 62, '#ef4444', '#991b1b') + num(226, 76, '5', 44, INK) + T(200, 140, 'Trả lời có tên đồ vật', 'Include object name', { size: 26, weight: 800, fill: INK }), 180);

  // Practice 1 (find-error): 8 oranges, 3 eaten -> Na answers "8 quả" (neutral slate)
  var figOrangeErr = card(
    '<rect x="18" y="20" width="212" height="106" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>' +
    orange(56, 56) + orange(104, 56) + orange(152, 56) + orange(80, 98) + orange(130, 98) +
    arrow(234, 74, 264, 74, RED, 4.5) +
    orange(294, 54) + orange(340, 54) + orange(316, 98) +
    '<rect x="96" y="134" width="208" height="72" rx="10" fill="#14532d" stroke="#78350f" stroke-width="5"/>' +
    T(200, 166, 'Na: còn 8 quả', 'Na: 8 left', { size: 26, weight: 800, fill: '#f8fafc' }), 218);

  // Practice 2 (what-if / keyword trap): Need 8 notebooks, already have 5 -> buy how many more?
  var figTrapNotebooks = card(
    notebook(28, 36, false) + notebook(72, 36, false) + notebook(116, 36, false) + notebook(160, 36, false) + notebook(204, 36, false) +
    notebook(254, 36, true) + notebook(298, 36, true) + notebook(342, 36, true) +
    T(200, 126, 'Cần 8 vở, đã có 5 vở', 'Need 8, already have 5', { size: 26, weight: 800, fill: INK }) +
    T(200, 190, 'Mua thêm mấy quyển?', 'Buy how many more?', { size: 26, weight: 800, fill: BLUE }), 226);

  // Practice 3 (compute, numeric #1): 3 pink roses + 6 yellow daisies (separate, no total!)
  var figFlowers = card(
    '<rect x="18" y="22" width="144" height="114" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>' +
    flower(52, 76, '#f472b6', '#9d174d') + flower(90, 76, '#f472b6', '#9d174d') + flower(128, 76, '#f472b6', '#9d174d') +
    '<rect x="180" y="22" width="202" height="114" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>' +
    flower(216, 56, '#facc15', '#a16207') + flower(258, 56, '#facc15', '#a16207') + flower(300, 56, '#facc15', '#a16207') +
    flower(238, 102, '#facc15', '#a16207') + flower(280, 102, '#facc15', '#a16207') + flower(322, 102, '#facc15', '#a16207') +
    T(200, 174, '3 hoa hồng và 6 hoa cúc', '3 roses and 6 daisies', { size: 26, weight: 800, fill: INK }), 210);

  // Practice 4 (connect): 10 balls, give 3 to friend (7 left + 3 arrow leaving, no result written!)
  var figBalls = card(
    '<rect x="18" y="22" width="212" height="114" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>' +
    ball(52, 58, '#60a5fa') + ball(96, 58, '#60a5fa') + ball(140, 58, '#60a5fa') + ball(184, 58, '#60a5fa') +
    ball(74, 104, '#60a5fa') + ball(118, 104, '#60a5fa') + ball(162, 104, '#60a5fa') +
    arrow(236, 78, 268, 78, RED, 4.5) +
    ball(300, 58, '#f87171') + ball(346, 58, '#f87171') + ball(322, 104, '#f87171') +
    T(200, 174, '10 bóng, cho bạn 3 quả', '10 balls, give 3 away', { size: 26, weight: 800, fill: INK }), 210);

  // Apply 1 (real-world, <=20 no-regrouping #1): 12 books (10-stack + 2) + 4 arriving with arrow
  var figBooks12 = card(
    '<rect x="70" y="14" width="260" height="124" rx="8" fill="#ffffff" stroke="#78350f" stroke-width="5"/>' +
    '<line x1="70" y1="76" x2="330" y2="76" stroke="#78350f" stroke-width="5"/>' +
    bookStack10(92, 28) + bookOne(162, 31) + bookOne(188, 31) +
    bookOne(98, 93, '#4ade80') + bookOne(124, 93, '#4ade80') + bookOne(150, 93, '#4ade80') + bookOne(176, 93, '#4ade80') +
    T(200, 172, 'Kệ trên 12, kệ dưới 4', '12 on top, 4 below', { size: 26, weight: 800, fill: INK }), 208);

  // Apply 2 (real-world, <=20 no-regrouping #2, numeric #2): 18 stickers (10-sheet + 4 kept) + 4 leaving with arrow
  var figStickers18 = card(
    '<rect x="18" y="22" width="212" height="110" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>' +
    stickerSheet10(32, 52) +
    stickerOne(104, 48) + stickerOne(136, 48) + stickerOne(104, 84) + stickerOne(136, 84) +
    arrow(236, 76, 268, 76, RED, 4.5) +
    stickerOne(282, 48) + stickerOne(318, 48) + stickerOne(282, 84) + stickerOne(318, 84) +
    T(200, 172, '18 nhãn vở, tặng 4 nhãn', '18 stickers, give 4 away', { size: 26, weight: 800, fill: INK }), 208);

  var lesson = {
    id: 'm1-word-problems',
    version: 1,
    minutes: 15,
    summary: q('Đọc bài toán có lời văn, chọn phép cộng hay trừ rồi trả lời.', 'Read word problems, pick add or subtract, and answer.'),
    terms: [
      { vi: 'bài toán có lời văn', en: 'word problem', note: q('Chuyện toán có phần đã cho và một câu hỏi.', 'A maths story with what is given and a question.') },
      { vi: 'đã cho', en: 'given', note: q('Những số và đồ vật có sẵn trong bài toán.', 'The numbers and objects told in the story.') },
      { vi: 'câu trả lời', en: 'answer sentence', note: q('Nêu kết quả kèm đúng tên đồ vật được hỏi.', 'States the result with the right object name.') }
    ],
    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Giải bài toán có lời văn Toán lớp 1', 'Word problems Grade 1 (Vietnamese)'), url: searchUrl('toán lớp 1 giải bài toán có lời văn thêm bớt') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Bài toán có lời văn cộng trừ (tiếng Anh)', 'Addition and subtraction word problems for kids'), url: searchUrl('addition subtraction word problems grade 1 kids') }
    ],
    steps: {
      hook: {
        scenario: q('Trên cành có 8 con chim, 2 con bay đi.', '8 birds sit on a branch, and 2 fly away.'),
        figure: { svg: figHook, alt: q('Sáu con chim đậu trên cành và hai con chim có mũi tên bay đi.', 'Six birds on a branch and two birds flying away with an arrow.') },
        prompt: q('Tìm số chim còn lại, con dùng phép tính nào?', 'To find the birds left, which operation do you use?'),
        options: [
          { text: q('Phép trừ', 'Subtract'), svg: optMinus, alt: q('Thẻ dấu trừ.', 'Minus card.') },
          { text: q('Phép cộng', 'Addition'), svg: optPlus, alt: q('Thẻ dấu cộng.', 'Plus card.') }
        ],
        answer: 0,
        reveal: q('Bay đi là bớt đi nên dùng phép trừ để tìm số chim còn lại.', 'Flying away means taking away, so we subtract to find what is left.')
      },
      explore: {
        intro: q('Con xem chuyện, chọn phép tính rồi đoán chuyện chim bay tới nhé.', 'Watch each story, pick the operation, then predict the bird story.'),
        widget: 'm1-word-problems/story',
        tasks: [
          { id: 'solve-one', text: q('Chọn đúng phép tính và đáp án cho 1 chuyện.', 'Pick the right operation and answer for 1 story.'), auto: true },
          { id: 'solve-all', text: q('Hoàn thành cả 4 chuyện trong trò chơi.', 'Finish all 4 stories in the game.'), auto: true },
          { id: 'predict-birds', text: q('Mục Đoán trước: đoán rồi bấm Xem chuyện.', 'Predict tab: guess, then tap Watch story.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Tìm đã cho và hỏi gì', 'Find given and asked'), items: [
            { text: q('Bước 1: xem bài đã cho những gì.', 'Step 1: check what is given.'), svg: chainGiven, alt: q('Ba quả táo đỏ bên trái và hai quả táo xanh bên phải.', 'Three red apples on the left and two green ones on the right.') },
            { text: q('Bước 2: nghe xem bài hỏi điều gì.', 'Step 2: listen to the question.'), svg: chainAsk, alt: q('Khung hỏi có mấy quả táo, gộp lại dùng phép cộng.', 'Box asking how many apples in all: put together means add.') },
            { text: q('Bước 3: tính rồi nói tên vật.', 'Step 3: calculate and name the object.'), svg: chainAnsAdd, alt: q('Ba cộng hai bằng năm, đáp năm quả táo.', '3 plus 2 equals 5, answer 5 apples.') }
          ] },
          { type: 'check', question: {
            id: 'w-what-asked', type: 'mcq',
            prompt: q('4 bút đỏ, 3 bút xanh. Có mấy bút? Bài hỏi gì?', '4 red and 3 blue pencils. How many pencils? What is asked?'),
            figure: { svg: figPencils, alt: q('Bốn bút chì đỏ bên trái, ba bút chì xanh bên phải.', 'Four red pencils on the left, three blue on the right.') },
            options: [
              { text: q('Số bút màu đỏ', 'Red pencils'), svg: optRedPen, alt: q('Hai bút chì màu đỏ.', 'Two red pencils.'), feedback: q('Số bút đỏ bài đã cho sẵn rồi. Con nghe lại câu hỏi cuối bài nhé.', 'Red pencils were already given. Listen to the question at the end.') },
              { text: q('Tổng số bút màu', 'All pencils'), svg: optAllPen, alt: q('Cả bút chì đỏ và bút chì xanh.', 'Both red and blue pencils.'), correct: true, feedback: q('Đúng rồi. Bài hỏi tất cả mấy bút màu nên cần gộp cả hai nhóm.', 'Right. The question asks for all the pencils together.') }
            ],
            explain: q('Câu hỏi cuối bài hỏi có tất cả mấy bút màu.', 'The question asks how many pencils there are altogether.')
          } },
          { type: 'callout', kind: 'myth', text: q('Thấy hai số trong bài đừng cộng ngay. Con nghĩ xem chuyện đang thêm vào hay bớt đi trước nhé.', 'Do not add two numbers right away. Think whether things are added or taken away first.') },
          { type: 'chain', title: q('Bớt đi thì dùng phép trừ', 'Taking away uses subtraction'), items: [
            { text: q('Bay đi, cho đi là bớt đi.', 'Flying or giving away takes away.'), svg: chainSubGive, alt: q('Năm con chim trong khung và một con có mũi tên bay đi.', 'Five birds in a box and one flying away with an arrow.') },
            { text: q('Bớt đi thì con làm phép trừ.', 'When taking away, use subtraction.'), svg: chainSubCalc, alt: q('Sáu trừ một bằng năm.', '6 minus 1 equals 5.') },
            { text: q('Trả lời rõ: còn mấy con gì.', 'Say how many, and of what.'), svg: chainUnit, alt: q('Câu trả lời ghi: Còn 5 con chim.', 'The answer reads: 5 birds left.') }
          ] },
          { type: 'check', question: {
            id: 'w-pick-op', type: 'mcq',
            prompt: q('Hộp có 5 bánh, mẹ thêm 4 cái. Phép tính nào?', 'A box has 5 cakes. Mum adds 4. Which sum?'),
            figure: { svg: figCakes, alt: q('Năm cái bánh trong hộp và bốn cái bánh có mũi tên đưa vào hộp.', 'Five cakes in a box and four cakes moving in with an arrow.') },
            options: [
              { text: q('5 cộng 4', '5 plus 4'), svg: optPlus, alt: q('Thẻ dấu cộng.', 'Plus card.'), correct: true, feedback: q('Đúng rồi. Mẹ cho thêm bánh vào hộp nên con làm phép cộng.', 'Right. Mum puts more cakes in the box, so you add.') },
              { text: q('5 trừ 4', '5 minus 4'), svg: optMinus, alt: q('Thẻ dấu trừ.', 'Minus card.'), feedback: q('Con nhìn mũi tên trên hình xem bánh đang vào thêm hay lấy bớt ra nhé.', 'Check the arrow in the picture: are cakes going in or leaving?') }
            ],
            explain: q('Cho thêm bánh vào hộp làm số bánh nhiều lên nên dùng phép cộng.', 'Adding more cakes increases the number, so use addition.')
          } }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn ô: tìm câu hỏi, thêm gộp dùng dấu cộng, bớt bay đi dùng dấu trừ, nhớ nói tên vật.', 'Four boxes: find the question, add for more, subtract for less, name the object.') },
        keyPoints: [
          { text: q('Tìm đã cho, hỏi gì.', 'Find given and asked.'), svg: kpRead, alt: q('Dấu hỏi tìm điều bài toán hỏi.', 'Question mark for what is asked.') },
          { text: q('Thêm, gộp: làm phép cộng.', 'More or join: add.'), svg: kpAdd, alt: q('3 cộng 2 bằng 5.', '3 plus 2 equals 5.') },
          { text: q('Bớt, cho đi: phép trừ.', 'Take or give: subtract.'), svg: kpSub, alt: q('6 trừ 1 bằng 5.', '6 minus 1 equals 5.') },
          { text: q('Trả lời có tên vật.', 'Name the object too.'), svg: kpUnit, alt: q('Quả táo và số 5.', 'An apple and the number 5.') }
        ],
        links: [
          { lesson: 'm1-add-sub-10', note: q('Dùng cách cộng trừ trong phạm vi 10 để tính nhanh kết quả bài toán.', 'Use adding and subtracting within 10 to find the answer.') },
          { lesson: 'm1-part-whole', note: q('Tách và gộp hai phần giúp nhận ra ngay khi nào cần cộng hay trừ.', 'Splitting and joining parts helps you spot whether to add or subtract.') }
        ]
      },
      practice: {
        questions: [
          { id: 'p-error-answer', type: 'mcq', kind: 'find-error',
            prompt: q('8 quả cam, ăn 3 quả. Na đáp còn 8. Đúng không?', '8 oranges, 3 eaten. Na says 8 are left. Is Na right?'),
            figure: { svg: figOrangeErr, alt: q('Năm quả cam trong khung, ba quả có mũi tên lấy ra; bảng ghi Na đáp 8 quả.', 'Five oranges in box, three leaving with arrow; slate says Na answered 8 oranges.') },
            options: [
              { text: q('Đúng rồi', 'Yes, true'), svg: markPic(true), alt: q('Thẻ dấu tích xám.', 'Grey tick card.'), feedback: q('8 là số cam lúc đầu. Ăn đi 3 quả rồi thì có còn nguyên 8 quả không?', '8 was the starting number. After eating 3, can 8 still be left?') },
              { text: q('Sai rồi', 'Not right'), svg: markPic(false), alt: q('Thẻ dấu gạch chéo xám.', 'Grey cross card.'), correct: true, feedback: q('Đúng rồi. Na nhắc lại số lúc đầu mà chưa bớt đi 3 quả đã ăn.', 'Right. Na repeated the starting number without taking away the 3 eaten.') }
            ],
            explain: q('8 là số đã cho lúc đầu; ăn 3 quả thì phải trừ đi để tìm phần còn lại.', '8 is what you started with; subtract the 3 eaten to find what is left.') },
          { id: 'p-trap-word', type: 'mcq', kind: 'what-if',
            prompt: q('Cần 8 vở, đã có 5. Mua thêm mấy? Phép tính nào?', 'You need 8 books and have 5. How many more? Which sum?'),
            figure: { svg: figTrapNotebooks, alt: q('Năm quyển vở đã có và ba khung nét đứt còn thiếu cho đủ tám quyển.', 'Five notebooks present and three dashed empty spaces to reach eight.') },
            options: [
              { text: q('8 trừ 5', '8 minus 5'), svg: optMinus, alt: q('Thẻ dấu trừ.', 'Minus card.'), correct: true, feedback: q('Đúng rồi. Tuy có chữ thêm nhưng tìm phần còn thiếu cho đủ 8 thì phải trừ.', 'Right. Even with the word more, finding the missing part uses subtraction.') },
              { text: q('8 cộng 5', '8 plus 5'), svg: optPlus, alt: q('Thẻ dấu cộng.', 'Plus card.'), feedback: q('Nếu cộng 8 và 5 thì nhiều hơn 8 rồi. Con cần tìm phần còn thiếu nhé.', 'Adding 8 and 5 gives more than 8. You need the missing part.') }
            ],
            explain: q('Tìm phần còn thiếu từ 5 cho đủ 8 quyển nên dùng phép trừ 8 trừ 5.', 'To find what is missing from 5 to make 8, subtract 5 from 8.') },
          { id: 'p-compute-10', type: 'mcq', kind: 'compute',
            prompt: q('Vườn có 3 hoa hồng, 6 hoa cúc. Có mấy bông hoa?', '3 roses and 6 daisies in a garden. How many flowers?'),
            figure: { svg: figFlowers, alt: q('Ba bông hoa hồng bên trái và sáu bông hoa cúc vàng bên phải.', 'Three pink roses on the left and six yellow daisies on the right.') },
            options: [
              { text: q('8 bông hoa', '8 flowers'), svg: badge('8', 48), alt: q('Thẻ số 8.', 'Card 8.'), feedback: q('Con gộp hai nhóm rồi đếm tiếp từ 6 thêm từng bông hồng nhé.', 'Put both groups together and count on from 6 for each rose.') },
              { text: q('9 bông hoa', '9 flowers'), svg: badge('9', 48), alt: q('Thẻ số 9.', 'Card 9.'), correct: true, feedback: q('Đúng rồi. Gộp 3 bông hồng và 6 bông cúc được tất cả 9 bông hoa.', 'Right. Joining 3 roses and 6 daisies makes 9 flowers in all.') }
            ],
            explain: q('Gộp hai nhóm hoa lại: 3 cộng 6 bằng 9 bông hoa.', 'Joining both groups of flowers gives 3 plus 6, or 9 flowers.') },
          { id: 'p-connect-bond', type: 'mcq', kind: 'connect',
            prompt: q('Có 10 bóng, cho bạn 3. Còn mấy? Trả lời nào đúng?', '10 balls, 3 given to a friend. How many are left? Which answer is right?'),
            figure: { svg: figBalls, alt: q('Bảy quả bóng xanh trong khung và ba quả bóng đỏ có mũi tên cho bạn.', 'Seven blue balls in the box and three red balls moving away with an arrow.') },
            options: [
              { text: q('Còn 7 quả bóng', '7 balls left'), svg: optBall7, alt: q('Số 7 và quả bóng.', 'Number 7 and a ball.'), correct: true, feedback: q('Đúng rồi. 10 bớt 3 còn 7. Bài hỏi còn mấy quả, câu này trả lời đúng điều đó.', 'Right. 10 take away 3 leaves 7. The question asks how many are left, and this answers it.') },
              { text: q('Cho 7 quả bóng', '7 balls given'), svg: optGive7, alt: q('Số 7, quả bóng và mũi tên đi ra.', 'Number 7, a ball and an arrow going out.'), feedback: q('Con nghe lại câu hỏi: bài hỏi số bóng cho đi hay số bóng còn lại?', 'Listen again: does it ask about the balls given away or the balls left?') }
            ],
            explain: q('Bài hỏi còn mấy quả, nên câu trả lời phải nói số bóng còn lại.', 'The question asks how many are left, so the answer must say how many are left.') }
        ]
      },
      apply: {
        intro: q('Giải bài toán có lời văn về sách và nhãn vở quanh con.', 'Solve word problems about books and stickers around you.'),
        questions: [
          { id: 'a-books-20', type: 'mcq', kind: 'real-world',
            prompt: q('Kệ trên 12 truyện, kệ dưới 4. Cả hai kệ: phép nào?', '12 storybooks on the top shelf, 4 below. Which sum gives both shelves?'),
            figure: { svg: figBooks12, alt: q('Kệ trên có chồng mười quyển và hai quyển lẻ, kệ dưới có bốn quyển.', 'The top shelf has a stack of ten and two more books; the lower shelf has four.') },
            options: [
              { text: q('12 trừ 4', '12 minus 4'), svg: optMinus, alt: q('Thẻ dấu trừ.', 'Minus card.'), feedback: q('Có quyển nào bị lấy đi không? Con xem lại hai kệ nhé.', 'Is any book taken away? Look at the two shelves again.') },
              { text: q('12 cộng 4', '12 plus 4'), svg: optPlus, alt: q('Thẻ dấu cộng.', 'Plus card.'), correct: true, feedback: q('Đúng rồi. Gộp truyện ở hai kệ thì làm phép cộng.', 'Right. Putting both shelves together means adding.') }
            ],
            explain: q('Tính cả hai kệ là gộp hai nhóm lại, nên dùng phép cộng.', 'Counting both shelves joins two groups, so add.') },
          { id: 'a-stickers-20', type: 'mcq', kind: 'real-world',
            prompt: q('An có 18 nhãn vở, tặng em 4 nhãn. Còn mấy nhãn?', 'An has 18 stickers and gives 4 away. How many left?'),
            figure: { svg: figStickers18, alt: q('Một tờ mười nhãn và bốn nhãn lẻ trong khung, bốn nhãn có mũi tên tặng em.', 'A sheet of ten and four loose stickers inside, with four stickers leaving by arrow.') },
            options: [
              { text: q('14 nhãn vở', '14 stickers'), svg: badge('14', 44), alt: q('Thẻ số 14.', 'Card 14.'), correct: true, feedback: q('Đúng rồi. 18 bớt 4 còn 14 nhãn vở.', 'Right. 18 take away 4 leaves 14 stickers.') },
              { text: q('15 nhãn vở', '15 stickers'), svg: badge('15', 44), alt: q('Thẻ số 15.', 'Card 15.'), feedback: q('Con giữ tờ 10 nhãn rồi đếm số nhãn lẻ còn lại trong khung nhé.', 'Keep the sheet of 10 and count the loose stickers left inside.') }
            ],
            explain: q('Tặng em là bớt đi: 18 trừ 4 còn 14 nhãn vở.', 'Giving away takes away: 18 minus 4 leaves 14 stickers.') }
        ],
        mission: q('Con tự nghĩ một chuyện thêm vào hoặc bớt đi với đồ chơi rồi đố bố mẹ nhé.', 'Make up an add or take-away story with your toys and ask your parents.')
      },
      review: {
        cards: [
          { id: 'c-steps', front: q('Đọc bài toán có lời văn cần tìm gì trước?', 'What do you find first in a word problem?'), back: q('Tìm xem bài đã cho gì và hỏi điều gì.', 'Find what is given and what is asked.'), figure: { svg: kpRead, alt: q('Dấu hỏi tìm điều bài toán hỏi.', 'Question mark.') } },
          { id: 'c-add', front: q('Khi nào con dùng phép cộng?', 'When do you use addition?'), back: q('Khi có thêm vào hoặc gộp hai nhóm lại.', 'When adding more or joining two groups.'), figure: { svg: kpAdd, alt: q('3 cộng 2 bằng 5.', '3 plus 2 equals 5.') } },
          { id: 'c-sub', front: q('Khi nào con dùng phép trừ?', 'When do you use subtraction?'), back: q('Khi bớt đi, cho đi, bay đi hay tìm phần thiếu.', 'When taking away, giving away, or finding a missing part.'), figure: { svg: kpSub, alt: q('6 trừ 1 bằng 5.', '6 minus 1 equals 5.') } },
          { id: 'c-unit', front: q('Câu trả lời bài toán cần có gì?', 'What must a word problem answer include?'), back: q('Cần có số kết quả và đúng tên đồ vật được hỏi.', 'Both the number and the right object name.'), figure: { svg: kpUnit, alt: q('Quả táo và số 5.', 'Apple and 5.') } },
          { id: 'c-trap', front: q('Thấy chữ thêm có phải lúc nào cũng cộng không?', 'Does the word more always mean add?'), back: q('Không, phải nghĩ xem chuyện đang thêm vào hay tìm phần thiếu.', 'No, check whether things are added or a missing part is needed.') }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
