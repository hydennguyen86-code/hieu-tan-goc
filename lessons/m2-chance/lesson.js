/* [Gemini] m2-chance · Chắc chắn, có thể, không thể (grade 2, Toán 2).
 * CHỜ ĐỐI CHIẾU SGK: viết theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT), mạch Một số yếu tố Thống kê và Xác suất lớp 2.
 * Tên bài, số bài và thuật ngữ chi tiết chưa đối chiếu với sách giáo khoa Toán 2 (Kết nối tri thức với cuộc sống).
 * Học sinh 7–8 tuổi mới đọc trôi: máy đọc to mọi màn hình, mỗi câu có đúng 3 thẻ đáp án có hình.
 * Toàn bộ lời văn, câu hỏi, mô phỏng và hình vẽ SVG đều tự soạn mới hoàn toàn.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', BLUE = '#1d4ed8', GREEN = '#15803d', AMBER = '#b45309', RED = '#b91c1c', PURPLE = '#7e22ce';

  function q(vi, en, sayVi) { return sayVi ? { vi: vi, en: en, say: { vi: sayVi } } : { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) {
    return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>';
  }

  /* ---------- Uniform 3 chance option cards (same style, same size) ---------- */
  var svgSure = pic(
    '<rect x="14" y="18" width="132" height="84" rx="14" fill="#ffffff" stroke="' + GREEN + '" stroke-width="3"/>' +
    '<circle cx="80" cy="60" r="24" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3"/>' +
    '<path d="M68,60 L77,69 L93,51" fill="none" stroke="' + GREEN + '" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>');
  var svgMaybe = pic(
    '<rect x="14" y="18" width="132" height="84" rx="14" fill="#ffffff" stroke="' + AMBER + '" stroke-width="3"/>' +
    '<circle cx="80" cy="60" r="24" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="3"/>' +
    '<text x="80" y="70" text-anchor="middle" font-size="30" font-weight="800" fill="' + AMBER + '">?</text>');
  var svgNever = pic(
    '<rect x="14" y="18" width="132" height="84" rx="14" fill="#ffffff" stroke="' + RED + '" stroke-width="3"/>' +
    '<circle cx="80" cy="60" r="24" fill="#fee2e2" stroke="' + RED + '" stroke-width="3"/>' +
    '<line x1="70" y1="50" x2="90" y2="70" stroke="' + RED + '" stroke-width="4.5" stroke-linecap="round"/>' +
    '<line x1="90" y1="50" x2="70" y2="70" stroke="' + RED + '" stroke-width="4.5" stroke-linecap="round"/>');

  function chanceOpts(correctIdx, fb0, fb1, fb2) {
    var base = [
      { text: q('Chắc chắn', 'Certain'), svg: svgSure, alt: q('Thẻ dấu tích chắc chắn.', 'Certain tick card.'), feedback: fb0 },
      { text: q('Có thể', 'Possible'), svg: svgMaybe, alt: q('Thẻ dấu hỏi có thể.', 'Possible question card.'), feedback: fb1 },
      { text: q('Không thể', 'Impossible'), svg: svgNever, alt: q('Thẻ dấu chéo không thể.', 'Impossible cross card.'), feedback: fb2 }
    ];
    if (correctIdx >= 0 && correctIdx <= 2) base[correctIdx].correct = true;
    return base;
  }

  /* ---------- Drawing helpers (every countable object in <g class="obj-...">) ---------- */
  function ball(cx, cy, fill, stroke, shine) {
    return '<g class="obj-ball">' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="18" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>' +
      '<circle cx="' + (cx - 6) + '" cy="' + (cy - 6) + '" r="5" fill="' + shine + '"/>' +
      '</g>';
  }
  function clearBox(ballsHtml, x, y, w, h) {
    var bx = x || 70, by = y || 26, bw = w || 260, bh = h || 156;
    return '<rect x="' + bx + '" y="' + by + '" width="' + bw + '" height="' + bh + '" rx="16" fill="#ffffff" stroke="#64748b" stroke-width="3"/>' +
      '<line x1="' + bx + '" y1="' + (by + 28) + '" x2="' + (bx + bw) + '" y2="' + (by + 28) + '" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="6 4"/>' +
      ballsHtml;
  }
  function spinner4(c1, c2, c3, c4) {
    var cx = 200, cy = 104, r = 74;
    var s = '<g class="obj-sector"><path d="M' + cx + ',' + cy + ' L' + cx + ',' + (cy - r) + ' A' + r + ',' + r + ' 0 0,1 ' + (cx + r) + ',' + cy + ' Z" fill="' + c1 + '" stroke="' + INK + '" stroke-width="2.5"/></g>';
    s += '<g class="obj-sector"><path d="M' + cx + ',' + cy + ' L' + (cx + r) + ',' + cy + ' A' + r + ',' + r + ' 0 0,1 ' + cx + ',' + (cy + r) + ' Z" fill="' + c2 + '" stroke="' + INK + '" stroke-width="2.5"/></g>';
    s += '<g class="obj-sector"><path d="M' + cx + ',' + cy + ' L' + cx + ',' + (cy + r) + ' A' + r + ',' + r + ' 0 0,1 ' + (cx - r) + ',' + cy + ' Z" fill="' + c3 + '" stroke="' + INK + '" stroke-width="2.5"/></g>';
    s += '<g class="obj-sector"><path d="M' + cx + ',' + cy + ' L' + (cx - r) + ',' + cy + ' A' + r + ',' + r + ' 0 0,1 ' + cx + ',' + (cy - r) + ' Z" fill="' + c4 + '" stroke="' + INK + '" stroke-width="2.5"/></g>';
    // Neutral pointer at centre pointing slightly between sectors
    s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + 38) + '" y2="' + (cy - 34) + '" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="8" fill="#ffffff" stroke="' + INK + '" stroke-width="3"/>';
    return s;
  }
  function numCard(x, y, num) {
    return '<g class="obj-card">' +
      '<rect x="' + x + '" y="' + y + '" width="68" height="92" rx="12" fill="#ffffff" stroke="' + BLUE + '" stroke-width="3"/>' +
      '<text x="' + (x + 34) + '" y="' + (y + 60) + '" text-anchor="middle" font-size="38" font-weight="800" fill="' + INK + '">' + num + '</text>' +
      '</g>';
  }
  function crayon(x, y, fill, stroke) {
    return '<g class="obj-crayon">' +
      '<rect x="' + x + '" y="' + y + '" width="22" height="72" rx="4" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.2"/>' +
      '<polygon points="' + x + ',' + y + ' ' + (x + 11) + ',' + (y - 18) + ' ' + (x + 22) + ',' + y + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.2"/>' +
      '</g>';
  }
  function sweet(cx, cy, fill, stroke) {
    return '<g class="obj-sweet">' +
      '<polygon points="' + (cx - 20) + ',' + (cy - 8) + ' ' + (cx - 10) + ',' + cy + ' ' + (cx - 20) + ',' + (cy + 8) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.8"/>' +
      '<polygon points="' + (cx + 20) + ',' + (cy - 8) + ' ' + (cx + 10) + ',' + cy + ' ' + (cx + 20) + ',' + (cy + 8) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.8"/>' +
      '<ellipse cx="' + cx + '" cy="' + cy + '" rx="13" ry="11" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.2"/>' +
      '</g>';
  }

  /* ---------- Main Figures (viewBox width 400, VI text >= 22 / 26, numbers >= 34) ---------- */
  // Hook: clear box with 5 orange + 1 green balls (6 balls total)
  var figHook = card(
    '<rect width="400" height="206" fill="#f8fafc"/>' +
    clearBox(
      ball(126, 94, '#fb923c', '#9a3412', '#fed7aa') +
      ball(200, 94, '#fb923c', '#9a3412', '#fed7aa') +
      ball(274, 94, '#fb923c', '#9a3412', '#fed7aa') +
      ball(126, 146, '#fb923c', '#9a3412', '#fed7aa') +
      ball(200, 146, '#fb923c', '#9a3412', '#fed7aa') +
      ball(274, 146, '#22c55e', '#166534', '#bbf7d0'), 70, 22, 260, 160), 206);

  // Chain 1: Certain, Possible, Impossible (using purple & cyan balls — distinct from questions)
  var figChainSure = card(
    '<rect width="400" height="214" fill="#f8fafc"/>' +
    clearBox(
      ball(122, 108, '#a855f7', '#6b21a8', '#e9d5ff') +
      ball(174, 108, '#a855f7', '#6b21a8', '#e9d5ff') +
      ball(226, 108, '#a855f7', '#6b21a8', '#e9d5ff') +
      ball(278, 108, '#a855f7', '#6b21a8', '#e9d5ff'), 70, 20, 260, 126) +
    T(200, 178, 'Bóng tím: Chắc chắn', 'Purple ball: Certain', { size: 24, weight: 800, fill: GREEN }), 214);

  var figChainMaybe = card(
    '<rect width="400" height="214" fill="#f8fafc"/>' +
    clearBox(
      ball(122, 108, '#a855f7', '#6b21a8', '#e9d5ff') +
      ball(174, 108, '#a855f7', '#6b21a8', '#e9d5ff') +
      ball(226, 108, '#06b6d4', '#155e75', '#cffafe') +
      ball(278, 108, '#06b6d4', '#155e75', '#cffafe'), 70, 20, 260, 126) +
    T(200, 178, 'Bóng tím: Có thể', 'Purple ball: Possible', { size: 24, weight: 800, fill: AMBER }), 214);

  var figChainNever = card(
    '<rect width="400" height="214" fill="#f8fafc"/>' +
    clearBox(
      ball(122, 108, '#06b6d4', '#155e75', '#cffafe') +
      ball(174, 108, '#06b6d4', '#155e75', '#cffafe') +
      ball(226, 108, '#06b6d4', '#155e75', '#cffafe') +
      ball(278, 108, '#06b6d4', '#155e75', '#cffafe'), 70, 20, 260, 126) +
    T(200, 178, 'Bóng tím: Không thể', 'Purple ball: Impossible', { size: 24, weight: 800, fill: RED }), 214);

  // Check 1 (w-all-yellow): 4 yellow balls in clear box
  var figAllYellow = card(
    '<rect width="400" height="200" fill="#f8fafc"/>' +
    clearBox(
      ball(122, 112, '#facc15', '#a16207', '#fef9c3') +
      ball(174, 112, '#facc15', '#a16207', '#fef9c3') +
      ball(226, 112, '#facc15', '#a16207', '#fef9c3') +
      ball(278, 112, '#facc15', '#a16207', '#fef9c3'), 70, 24, 260, 148), 200);

  // Chain 2: spinner, cards, changing box
  var figChainSpin = card(
    '<rect width="400" height="208" fill="#f8fafc"/>' +
    spinner4('#4ade80', '#fbbf24', '#4ade80', '#fbbf24'), 208);

  var figChainCards = card(
    '<rect width="400" height="196" fill="#f8fafc"/>' +
    numCard(70, 50, '2') + numCard(166, 50, '4') + numCard(262, 50, '6'), 196);

  var figChainChange = card(
    '<rect width="400" height="206" fill="#f8fafc"/>' +
    clearBox(
      ball(76, 112, '#4ade80', '#166534', '#bbf7d0') +
      ball(124, 112, '#4ade80', '#166534', '#bbf7d0'), 28, 34, 144, 134) +
    '<path d="M184,104 H216" stroke="' + BLUE + '" stroke-width="4" stroke-linecap="round"/>' +
    '<polygon points="224,104 210,96 210,112" fill="' + BLUE + '"/>' +
    clearBox(
      ball(266, 112, '#4ade80', '#166534', '#bbf7d0') +
      ball(310, 112, '#4ade80', '#166534', '#bbf7d0') +
      ball(352, 112, '#f87171', '#991b1b', '#fecaca'), 232, 34, 146, 134), 206);

  // Check 2 (w-no-red): 4-sector spinner with 2 green + 2 blue (no red)
  var figSpinNoRed = card(
    '<rect width="400" height="208" fill="#f8fafc"/>' +
    spinner4('#4ade80', '#60a5fa', '#4ade80', '#60a5fa'), 208);

  // Summary (4 boxes) & 4 keyPoints
  var figSummary = (function () {
    var b = function (x, y) { return '<rect x="' + x + '" y="' + y + '" width="180" height="148" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>'; };
    var s = b(14, 14) + T(104, 66, 'Chắc chắn', 'Certain', { size: 24, weight: 800, fill: GREEN }) + T(104, 118, 'Chỉ một loại', 'Only that', { size: 22, weight: 700, fill: INK });
    s += b(206, 14) + T(296, 66, 'Có thể', 'Possible', { size: 24, weight: 800, fill: AMBER }) + T(296, 118, 'Có nhiều loại', 'Mixed', { size: 22, weight: 700, fill: INK });
    s += b(14, 174) + T(104, 226, 'Không thể', 'Impossible', { size: 24, weight: 800, fill: RED }) + T(104, 278, 'Không có loại', 'None inside', { size: 22, weight: 700, fill: INK });
    s += b(206, 174) + T(296, 226, 'Nhìn đủ hộp', 'Check box', { size: 24, weight: 800, fill: BLUE }) + T(296, 278, 'Rồi mới nói', 'Then decide', { size: 22, weight: 700, fill: INK });
    return card(s, 336);
  })();

  var kpSure = card(clearBox(ball(146, 94, '#a855f7', '#6b21a8', '#e9d5ff') + ball(200, 94, '#a855f7', '#6b21a8', '#e9d5ff') + ball(254, 94, '#a855f7', '#6b21a8', '#e9d5ff'), 96, 20, 208, 120), 160);
  var kpMaybe = card(clearBox(ball(146, 94, '#a855f7', '#6b21a8', '#e9d5ff') + ball(200, 94, '#a855f7', '#6b21a8', '#e9d5ff') + ball(254, 94, '#06b6d4', '#155e75', '#cffafe'), 96, 20, 208, 120), 160);
  var kpNever = card(clearBox(ball(146, 94, '#06b6d4', '#155e75', '#cffafe') + ball(200, 94, '#06b6d4', '#155e75', '#cffafe') + ball(254, 94, '#06b6d4', '#155e75', '#cffafe'), 96, 20, 208, 120), 160);
  var kpCheck = card(T(200, 86, 'Nhìn đủ mọi vật', 'Check every item', { size: 28, weight: 800, fill: BLUE }), 160);

  // Practice 1 (find-error): 2 green + 2 pink balls, put back after draw
  var figPutBack = card(
    '<rect width="400" height="214" fill="#f8fafc"/>' +
    clearBox(
      ball(122, 104, '#22c55e', '#166534', '#bbf7d0') +
      ball(174, 104, '#22c55e', '#166534', '#bbf7d0') +
      ball(226, 104, '#f472b6', '#9d174d', '#fbcfe8') +
      ball(278, 104, '#f472b6', '#9d174d', '#fbcfe8'), 70, 18, 260, 128) +
    T(200, 178, 'Đã trả bóng lại hộp', 'Ball returned to box', { size: 22, weight: 800, fill: BLUE }), 214);

  // Practice 2 (what-if): 3 green + 1 brown ball with dashed arrow taking brown out
  var figRemoveBrown = card(
    '<rect width="400" height="206" fill="#f8fafc"/>' +
    clearBox(
      ball(112, 118, '#22c55e', '#166534', '#bbf7d0') +
      ball(164, 118, '#22c55e', '#166534', '#bbf7d0') +
      ball(216, 118, '#22c55e', '#166534', '#bbf7d0') +
      ball(268, 118, '#92400e', '#451a03', '#fde68a'), 64, 34, 248, 144) +
    '<path d="M276,94 Q310,48 346,56" fill="none" stroke="' + RED + '" stroke-width="3.5" stroke-dasharray="6 4"/>' +
    '<polygon points="354,58 340,49 342,65" fill="' + RED + '"/>', 206);

  // Practice 3 (connect): 4 number cards [1, 3, 5, 7]
  var figOddCards = card(
    '<rect width="400" height="196" fill="#f8fafc"/>' +
    numCard(34, 52, '1') + numCard(122, 52, '3') + numCard(210, 52, '5') + numCard(298, 52, '7'), 196);

  // Practice 4 (connect): 4-sector all-orange spinner
  var figSpinOrange = card(
    '<rect width="400" height="208" fill="#f8fafc"/>' +
    spinner4('#fb923c', '#fb923c', '#fb923c', '#fb923c'), 208);

  // Apply 1 (real-world): clear pouch with 3 red + 2 blue crayons (no yellow)
  var figPouch = card(
    '<rect width="400" height="206" fill="#f8fafc"/>' +
    '<rect x="52" y="34" width="296" height="148" rx="16" fill="#ffffff" stroke="#64748b" stroke-width="3"/>' +
    crayon(82, 86, '#ef4444', '#991b1b') +
    crayon(136, 86, '#ef4444', '#991b1b') +
    crayon(190, 86, '#ef4444', '#991b1b') +
    crayon(244, 86, '#3b82f6', '#1e40af') +
    crayon(298, 86, '#3b82f6', '#1e40af'), 206);

  // Apply 2 (real-world): clear jar with 1 strawberry (pink-red) + 4 lemon (yellow) sweets
  var figJar = card(
    '<rect width="400" height="214" fill="#f8fafc"/>' +
    '<rect x="132" y="18" width="136" height="22" rx="6" fill="#94a3b8" stroke="#475569" stroke-width="2.5"/>' +
    '<rect x="78" y="40" width="244" height="154" rx="20" fill="#ffffff" stroke="#64748b" stroke-width="3"/>' +
    sweet(134, 96, '#fb7185', '#9f1239') +
    sweet(200, 96, '#fde047', '#a16207') +
    sweet(266, 96, '#fde047', '#a16207') +
    sweet(166, 150, '#fde047', '#a16207') +
    sweet(234, 150, '#fde047', '#a16207'), 214);

  var lesson = {
    id: 'm2-chance',
    version: 1,
    minutes: 15,
    summary: q('Nhận biết sự kiện chắc chắn, có thể hay không thể xảy ra khi nhìn đủ đồ vật.', 'Tell whether an event is certain, possible or impossible by checking every item.'),
    terms: [
      { vi: 'chắc chắn', en: 'certain', note: q('Việc nhất định xảy ra, vì mọi vật trong hộp đều là loại đó.', 'Will definitely happen, because every item inside is that type.') },
      { vi: 'có thể', en: 'possible', note: q('Việc có cơ hội xảy ra nhưng không phải lần nào cũng ra.', 'Might happen, but will not happen every single time.') },
      { vi: 'không thể', en: 'impossible', note: q('Việc không bao giờ xảy ra, vì trong hộp không có loại đó.', 'Can never happen, because that type is not inside at all.') }
    ],
    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Chắc chắn có thể không thể toán lớp 2', 'Certain possible impossible Grade 2 (Vietnamese)'), url: searchUrl('toán lớp 2 chắc chắn có thể không thể') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Chắc chắn, có thể, không thể cho học sinh (tiếng Anh)', 'Certain possible impossible for kids Year 2'), url: searchUrl('certain possible impossible year 2 kids') }
    ],
    steps: {
      hook: {
        scenario: q('Trong hộp trong suốt có 5 bóng cam và 1 bóng xanh lá.', 'A clear box holds 5 orange balls and 1 green ball.'),
        figure: { svg: figHook, alt: q('Hộp trong suốt chứa 5 quả bóng cam và 1 quả bóng xanh lá nhìn thấy rõ.', 'Clear box showing 5 orange balls and 1 green ball.') },
        prompt: q('Lấy 1 quả, không nhìn. Có ra bóng cam không?', 'Draw 1 ball without looking. Will it be orange?'),
        options: [
          { text: q('Chắc chắn', 'Certain'), svg: svgSure, alt: q('Thẻ chắc chắn.', 'Certain card.') },
          { text: q('Có thể', 'Possible'), svg: svgMaybe, alt: q('Thẻ có thể.', 'Possible card.') },
          { text: q('Không thể', 'Impossible'), svg: svgNever, alt: q('Thẻ không thể.', 'Impossible card.') }
        ],
        answer: 1,
        reveal: q('Bóng cam nhiều hơn nhưng trong hộp vẫn còn 1 bóng xanh lá, nên chỉ là có thể lấy được bóng cam.', 'There are more orange balls, yet 1 green ball is still inside, so getting orange is only possible.')
      },
      explore: {
        intro: q('Con thêm bớt bóng trong hộp trong suốt để đổi khả năng, rồi đoán trước khi lấy thử nhiều lần.', 'Add or remove balls in the clear box to change the chance, then predict before drawing several times.'),
        widget: 'm2-chance/box',
        tasks: [
          { id: 'make-blue-sure', text: q('Mục Xếp bóng: chỉnh hộp để lấy bóng xanh là Chắc chắn rồi bấm Lấy thử.', 'Build box tab: make getting blue Certain, then tap Draw.'), auto: true },
          { id: 'make-blue-never', text: q('Mục Xếp bóng: chỉnh hộp còn bóng để lấy bóng xanh là Không thể rồi Lấy thử.', 'Build box tab: keep balls inside, make getting blue Impossible, then Draw.'), auto: true },
          { id: 'predict-mixed', text: q('Mục Đoán trước: chọn thẻ dự đoán rồi bấm Lấy thử ít nhất 2 lần.', 'Predict tab: pick a card, then tap Draw at least twice.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Ba từ nói về khả năng', 'Three words for chance'), items: [
            { text: q('Mọi quả đều màu tím: chắc chắn ra bóng tím.', 'Every ball is purple: certain to get purple.'), svg: figChainSure, alt: q('Hộp chỉ có 4 bóng tím, ghi bóng tím chắc chắn.', 'Box with 4 purple balls only, labelled certain.') },
            { text: q('Có tím và màu khác: có thể ra bóng tím.', 'Purple and another colour: possible to get purple.'), svg: figChainMaybe, alt: q('Hộp có 2 bóng tím và 2 bóng xanh, ghi bóng tím có thể.', 'Box with 2 purple and 2 cyan balls, labelled possible.') },
            { text: q('Không có quả tím nào: không thể ra bóng tím.', 'No purple ball inside: impossible to get purple.'), svg: figChainNever, alt: q('Hộp chỉ có 4 bóng xanh, ghi bóng tím không thể.', 'Box with 4 cyan balls only, labelled purple impossible.') }
          ] },
          { type: 'check', question: {
            id: 'w-all-yellow', type: 'mcq',
            prompt: q('Lấy 1 quả, không nhìn. Có ra bóng vàng không?', 'Draw 1 ball without looking. Will it be yellow?'),
            figure: { svg: figAllYellow, alt: q('Hộp trong suốt chứa đúng 4 quả bóng vàng, không có màu nào khác.', 'Clear box holding 4 yellow balls and no other colour.') },
            options: chanceOpts(0,
              q('Đúng rồi. Mọi quả bóng trong hộp đều màu vàng nên chắc chắn lấy được bóng vàng.', 'Right. Every ball in the box is yellow, so getting yellow is certain.'),
              q('Con nhìn kĩ hộp xem còn màu bóng nào khác ngoài màu vàng không nhé.', 'Look closely inside the box. Is there any colour besides yellow?'),
              q('Trong hộp có những quả bóng màu gì? Con đếm thử nhé.', 'What colours are the balls in the box? Try counting them.')),
            explain: q('Cả 4 quả trong hộp đều màu vàng nên lấy 1 quả chắc chắn ra bóng vàng.', 'All 4 balls in the box are yellow, so drawing 1 is certain to give yellow.')
          } },
          { type: 'callout', kind: 'myth', text: q('Nhiều bóng cam hơn vẫn chưa phải chắc chắn, vì còn màu khác. Con nhìn đủ mọi vật trong hộp rồi mới nói.', 'More orange balls is still not certain if another colour is inside. Always check every item in the box.') },
          { type: 'chain', title: q('Vòng quay, thẻ số và đổi đồ trong hộp', 'Spinners, number cards and changing the box'), items: [
            { text: q('Nhìn đủ các ô màu trên vòng quay trước.', 'Check every colour on the wheel first.'), svg: figChainSpin, alt: q('Vòng quay chia 4 phần bằng nhau gồm 2 ô xanh lá và 2 ô vàng.', 'Equal 4-part spinner with 2 green and 2 amber sections.') },
            { text: q('Rút thẻ số: xem đủ các số đang có.', 'Check every number in the card set first.'), svg: figChainCards, alt: q('Ba thẻ số ghi 2, 4 và 6 xếp cạnh nhau.', 'Three number cards showing 2, 4 and 6.') },
            { text: q('Thêm hay bớt bóng thì khả năng đổi theo.', 'Adding or removing balls changes the chance.'), svg: figChainChange, alt: q('Hộp 2 bóng xanh thêm 1 bóng đỏ thành hộp hai màu.', 'Box of 2 green balls with 1 red ball added.') }
          ] },
          { type: 'check', question: {
            id: 'w-no-red', type: 'mcq',
            prompt: q('Quay kim 1 lần. Kim có dừng ở ô đỏ không?', 'Spin the arrow once. Will it stop on red?'),
            figure: { svg: figSpinNoRed, alt: q('Vòng quay 4 phần bằng nhau chỉ gồm 2 ô xanh lá và 2 ô xanh dương, không có ô đỏ.', 'Four-part spinner with 2 green and 2 blue sections, and no red.') },
            options: chanceOpts(2,
              q('Vòng quay có những màu nào? Con đọc tên cả 4 ô nhé.', 'Which colours are on the wheel? Name all 4 sections.'),
              q('Con chỉ tay vào từng ô trên vòng. Có ô nào màu đỏ không?', 'Point to each section of the wheel. Is any of them red?'),
              q('Đúng rồi. Vòng quay chỉ có xanh lá và xanh dương, nên không thể chỉ vào ô đỏ.', 'Right. The wheel only has green and blue, so landing on red is impossible.')),
            explain: q('Vòng quay không có ô màu đỏ nào nên kim không thể chỉ vào ô đỏ.', 'There is no red section on the wheel, so landing on red is impossible.')
          } }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn ô tóm tắt: chắc chắn khi đủ một loại, có thể khi có nhiều loại, không thể khi không có loại đó, luôn nhìn đủ hộp trước.', 'Four summary boxes: certain when all same, possible when mixed, impossible when absent, check the box first.') },
        keyPoints: [
          { text: q('Chỉ có loại đó: chắc chắn.', 'All the same: certain.'), svg: kpSure, alt: q('Hộp toàn bóng tím.', 'Box with only purple balls.') },
          { text: q('Có lẫn loại khác: có thể.', 'Mixed types inside: possible.'), svg: kpMaybe, alt: q('Hộp có cả bóng tím và xanh.', 'Box with purple and cyan balls.') },
          { text: q('Không có loại đó: không thể.', 'None inside: impossible.'), svg: kpNever, alt: q('Hộp không có bóng tím.', 'Box with no purple balls.') },
          { text: q('Luôn nhìn đủ mọi thứ trước.', 'Check every item first.'), svg: kpCheck, alt: q('Khung chữ nhắc nhìn đủ mọi vật.', 'Box reminding to check every item.') }
        ],
        links: [
          { lesson: 'm2-more-less', note: q('Đếm đủ số vật từng loại trong hộp trước khi nói chắc chắn, có thể hay không thể.', 'Count each type of item inside the box before choosing certain, possible or impossible.') }
        ]
      },
      practice: {
        questions: [
          { id: 'p-streak-err', type: 'mcq', kind: 'find-error',
            prompt: q('Trả bóng xanh vào hộp. Na nói lần sau chắc chắn ra hồng. Đúng không?', 'The green ball goes back. Na says pink is certain next time. Right?'),
            figure: { svg: figPutBack, alt: q('Hộp trong suốt có đủ 2 bóng xanh lá và 2 bóng hồng sau khi đã trả bóng vừa rút vào lại.', 'Clear box with 2 green and 2 pink balls after returning the drawn ball.') },
            options: chanceOpts(1,
              q('Bóng xanh đã trả vào hộp. Bây giờ trong hộp có những màu nào?', 'The green ball went back in. Which colours are in the box now?'),
              q('Đúng rồi. Hộp vẫn có cả xanh và hồng, nên lần sau chỉ là có thể ra hồng.', 'Right. Once returned, both colours are inside, so getting pink is possible.'),
              q('Con đếm thử: trong hộp có mấy bóng hồng?', 'Count them: how many pink balls are in the box?')).map(function (o, i) {   // xét lời Na: đúng, hay sai ở chỗ nào
              o.text = [q('Đúng, chắc chắn', 'Yes, certain'), q('Sai, chỉ có thể', 'No, only possible'), q('Sai, không thể', 'No, impossible')][i];
              return o;
            }),
            explain: q('Bỏ bóng lại hộp thì hộp vẫn có 2 xanh và 2 hồng, nên việc lấy được bóng hồng là có thể.', 'With the ball back, the box still holds 2 green and 2 pink, so getting pink is possible.') },
          { id: 'p-remove-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Bỏ bóng nâu ra rồi lấy 1 quả. Có ra bóng xanh lá không?', 'Take the brown ball out, then draw 1 ball. Will it be green?'),
            figure: { svg: figRemoveBrown, alt: q('Hộp có 3 bóng xanh lá và 1 bóng nâu, có mũi tên nét đứt lấy quả bóng nâu ra ngoài.', 'Box with 3 green balls and 1 brown ball, with a dashed arrow removing the brown ball.') },
            options: chanceOpts(0,
              q('Đúng rồi. Bỏ bóng nâu ra thì hộp chỉ còn 3 bóng xanh lá, nên chắc chắn lấy được bóng xanh lá.', 'Right. Without the brown ball, only 3 green balls remain, so getting green is certain.'),
              q('Sau khi bỏ quả bóng nâu ra ngoài, trong hộp còn màu nào khác ngoài xanh lá không?', 'After taking the brown ball out, is any colour other than green left?'),
              q('Bỏ bóng nâu ra rồi, trong hộp còn những quả nào?', 'With the brown ball out, which balls are still in the box?')),
            explain: q('Lấy quả bóng nâu ra ngoài thì cả 3 quả còn lại đều màu xanh lá, nên chắc chắn ra xanh lá.', 'Removing the brown ball leaves only 3 green balls, so getting green is certain.') },
          { id: 'p-cards-odd', type: 'mcq', kind: 'connect',
            prompt: q('Rút 1 thẻ, không nhìn. Có rút được số 4 không?', 'Draw 1 card without looking. Will it be number 4?'),
            figure: { svg: figOddCards, alt: q('Bốn thẻ số xếp ngang ghi các số 1, 3, 5 và 7.', 'Four number cards showing 1, 3, 5 and 7.') },
            options: chanceOpts(2,
              q('Con đọc từng số trên 4 thẻ xem có thẻ nào ghi số 4 không nhé.', 'Read every number on the 4 cards to see if 4 is there.'),
              q('Muốn rút được số 4 thì phải có thẻ số 4. Con tìm thử xem.', 'To draw a 4, there must be a card with 4. Can you find one?'),
              q('Đúng rồi. Bốn thẻ chỉ có 1, 3, 5, 7, không có số 4 nên không thể rút được số 4.', 'Right. The cards are 1, 3, 5 and 7, so drawing 4 is impossible.')),
            explain: q('Nhóm thẻ chỉ gồm các số 1, 3, 5, 7, không có số 4 nên không thể rút được thẻ số 4.', 'The set only has 1, 3, 5 and 7, so drawing number 4 is impossible.') },
          { id: 'p-spinner-all', type: 'mcq', kind: 'connect',
            prompt: q('Quay kim 1 lần. Kim có dừng ở ô cam không?', 'Spin the arrow once. Will it stop on orange?'),
            figure: { svg: figSpinOrange, alt: q('Vòng quay chia 4 phần bằng nhau, cả 4 ô đều tô màu cam.', 'Four-part equal spinner with all 4 sections coloured orange.') },
            options: chanceOpts(0,
              q('Đúng rồi. Cả 4 ô trên vòng quay đều màu cam nên kim chắc chắn chỉ vào ô cam.', 'Right. All 4 sections are orange, so the arrow is certain to land on orange.'),
              q('Con nhìn quanh vòng quay xem có ô màu nào khác màu cam không nhé.', 'Look around the whole wheel. Is there any colour other than orange?'),
              q('Kim dừng lại thì sẽ nằm ở ô màu gì? Con thử chỉ một ô xem.', 'When the arrow stops, what colour is under it? Point to a section.')),
            explain: q('Cả 4 phần của vòng quay đều màu cam nên kim chắc chắn chỉ vào ô màu cam.', 'All 4 equal parts are orange, so landing on orange is certain.') }
        ]
      },
      apply: {
        intro: q('Dùng ba từ chắc chắn, có thể, không thể cho túi bút và lọ kẹo quanh con.', 'Use certain, possible and impossible for a crayon pouch and a sweet jar.'),
        questions: [
          { id: 'a-pencil-case', type: 'mcq', kind: 'real-world',
            prompt: q('Lấy 1 bút, không nhìn. Có lấy được bút vàng không?', 'Pick 1 crayon without looking. Will it be yellow?'),
            figure: { svg: figPouch, alt: q('Túi trong suốt đựng 3 bút sáp đỏ và 2 bút sáp xanh dương, không có bút vàng.', 'Clear pouch holding 3 red crayons and 2 blue crayons, with no yellow crayon.') },
            options: chanceOpts(2,
              q('Con đếm từng cây bút trong túi xem có cây nào màu vàng không nhé.', 'Check every crayon in the pouch to see if any is yellow.'),
              q('Trong túi có những màu bút nào? Con đọc tên từng màu nhé.', 'Which crayon colours are in the pouch? Name each one.'),
              q('Đúng rồi. Trong túi không có bút sáp vàng nên không thể lấy được bút vàng.', 'Right. There is no yellow crayon in the pouch, so getting yellow is impossible.')),
            explain: q('Túi chỉ có 3 bút đỏ và 2 bút xanh dương, không có bút vàng nên là không thể.', 'The pouch only has red and blue crayons, so picking yellow is impossible.') },
          { id: 'a-fruit-basket', type: 'mcq', kind: 'real-world',
            prompt: q('Lấy 1 viên, không nhìn. Có lấy được kẹo dâu không?', 'Pick 1 sweet without looking. Will it be strawberry?'),
            figure: { svg: figJar, alt: q('Lọ thủy tinh trong suốt chứa 1 viên kẹo dâu hồng và 4 viên kẹo chanh vàng.', 'Clear glass jar holding 1 pink strawberry sweet and 4 yellow lemon sweets.') },
            options: chanceOpts(1,
              q('Ngoài kẹo dâu, trong lọ còn loại kẹo nào khác không?', 'Is there any other kind of sweet in the jar besides strawberry?'),
              q('Đúng rồi. Dù chỉ có 1 viên kẹo dâu nhưng vẫn có trong lọ nên là có thể lấy được.', 'Right. Even with just 1 strawberry sweet inside, it is still possible to pick it.'),
              q('Con tìm viên màu hồng trong lọ. Tay mình có chạm được nó không?', 'Find the pink sweet in the jar. Could your hand touch it?')),
            explain: q('Lọ có 1 viên kẹo dâu và 4 viên kẹo chanh, nên việc lấy được kẹo dâu là có thể.', 'The jar holds 1 strawberry and 4 lemon sweets, so getting strawberry is possible.') }
        ],
        mission: q('Con bỏ 3 chiếc bút cùng màu vào túi vải rồi đố người thân: lấy 1 chiếc màu đó là chắc chắn hay có thể?', 'Put 3 same-colour pencils in a bag and ask your family if picking that colour is certain or possible.')
      },
      review: {
        cards: [
          { id: 'c-sure', front: q('Khi nào một việc là chắc chắn xảy ra?', 'When is an event certain to happen?'), back: q('Khi mọi vật trong hộp hay mọi ô trên vòng quay đều đúng loại đó.', 'When every item in the box or every part on the wheel is that type.'), figure: { svg: kpSure, alt: q('Hộp toàn bóng tím.', 'Box with only purple balls.') } },
          { id: 'c-maybe', front: q('Khi nào một việc là có thể xảy ra?', 'When is an event possible?'), back: q('Khi trong hộp có loại đó và vẫn còn ít nhất một loại khác.', 'When that type is inside along with at least one other type.'), figure: { svg: kpMaybe, alt: q('Hộp có hai màu bóng.', 'Box with two colours.') } },
          { id: 'c-never', front: q('Khi nào một việc là không thể xảy ra?', 'When is an event impossible?'), back: q('Khi trong hộp hay trên vòng quay hoàn toàn không có loại đó.', 'When that type is not in the box or on the wheel at all.'), figure: { svg: kpNever, alt: q('Hộp không có bóng tím.', 'Box with no purple balls.') } },
          { id: 'c-few', front: q('Hộp có 1 bóng xanh và nhiều bóng cam. Lấy được bóng xanh không?', 'The box has 1 green ball and many orange ones. Can you get green?'), back: q('Có thể. Dù chỉ có 1 quả, bóng xanh vẫn ở trong hộp.', 'It is possible. Even just 1 green ball is still in the box.') },
          { id: 'c-change', front: q('Nếu bỏ hết bóng màu khác ra khỏi hộp thì khả năng đổi ra sao?', 'What happens if you take all other colours out of the box?'), back: q('Hộp chỉ còn một màu nên việc lấy được màu đó trở thành chắc chắn.', 'Only one colour remains, so getting that colour becomes certain.') }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
