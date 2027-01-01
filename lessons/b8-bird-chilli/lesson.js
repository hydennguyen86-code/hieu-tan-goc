/* Lesson: b8-bird-chilli — Ớt cay xé lưỡi: sao chim ăn ngon lành? /
 * Burning-hot chillies: why do birds eat them happily?:
 * Cảnh thật: cây ớt hiểm sau hè nhà ngoại chín đỏ. Trưa nay con lỡ cắn nhằm một miếng ớt trong tô
 * bún, cay chảy nước mắt. Nhìn ra sân, con thấy mấy con chim nhỏ đậu trên cây ớt, mổ hết trái này
 * tới trái kia, nuốt luôn cả trái. Trái ớt không hề nóng; trong ớt có chất cay tên là capsaicin.
 * Trên dây thần kinh ở miệng người và chuột có bộ phận báo nóng; chất cay khớp vô bộ phận ấy như
 * chìa vô ổ khoá, làm não tưởng miệng bị phỏng. Chim cũng có bộ phận báo nóng, mà hình dạng hơi khác
 * nên chất cay hầu như không bật được nó. Chim không có răng, thường nuốt nguyên trái ớt hiểm nên
 * hạt đi qua bụng mà không bị nghiền. Số thật có nguồn: quay phim 146 giờ ở Arizona, ban ngày chỉ
 * thấy chim ăn ớt, riêng một loài chim mỏ cong lấy 72% số trái; ở Bolivia, hạt ớt dại qua bụng chim
 * bớt khoảng 31% lượng nấm bám. Bài mở rộng của phần Quần xã và hệ sinh thái (KHTN 8).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Tewksbury và Nabhan 2001, Nature, https://www.nature.com/articles/35086653 [trích]:
 *   quay phim 146 giờ, ban ngày chỉ có chim ăn ớt, một loài chim mỏ cong lấy 72% số trái; chuột bỏ
 *   ớt cay; hạt qua bụng chim nảy mầm như hạt thường, hạt qua bụng chuột không nảy mầm vì hiếm khi
 *   còn nguyên.
 * - Jordt và Julius 2002, Cell, https://www.cell.com/fulltext/S0092-8674(02)00637-2 [trích]:
 *   bộ phận báo nóng của gà vẫn phản ứng với nóng nhưng không phản ứng với capsaicin.
 * - Fricke và nhóm 2013, Ecology Letters, https://pmc.ncbi.nlm.nih.gov/articles/PMC3806274/ [trích]:
 *   hạt ớt dại Capsicum chacoense qua bụng chim bớt 31% lượng nấm so với hạt lấy từ cùng trái.
 * - Sách Không Nói, https://www.youtube.com/watch?v=iqwjP59KHik [đọc trọn lời thoại, tiếng Việt]:
 *   vì sao chim không thấy cay, thí nghiệm ở Arizona.
 * - Hoppie Lab, https://www.youtube.com/watch?v=snFCDWfUw7A [đọc trọn lời thoại, tiếng Anh]:
 *   hoạt hình kể đường đi của một hạt ớt.
 *
 * Lưu ý số liệu và phạm vi: chỉ dùng từ vựng lớp 8 (loài, quần thể, quần xã, hệ sinh thái, sinh vật
 * sản xuất, sinh vật tiêu thụ, quan hệ giữa các loài, hạt, nảy mầm, dây thần kinh, môi trường).
 * Không dùng thuật ngữ ngoài cấp học. Mọi tình huống, bảng và số liệu trong câu hỏi (cây ớt con dưới
 * gốc xoài, gieo 50 hạt dưới lồng và 50 hạt từ trái trong 3 tuần, cặp ong và hoa, bạn Minh nói chim
 * đậu tôn nóng, giống ớt không cay ở nơi nhiều chuột, 120 hạt × 3/4 : 2 = 45 hạt, năm chặng đường
 * đi của hạt, bảng bốn chỗ trồng ớt A/B/C/D, dải giấy bạc lấp lánh, 20 trái đỏ và 20 trái xanh
 * trong 6 ngày, em nhỏ đòi đút ớt cho chó) cùng các ca trò 1 đều là giả sử (ghi rõ). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-bird-chilli/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, ellipse = D.ellipse, poly = D.poly,
    smallBird = D.smallBird, chilliPod = D.chilliPod, chilliSeed = D.chilliSeed,
    greyMouse = D.greyMouse, chilliBush = D.chilliBush, spiceDots = D.spiceDots;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    SLATE = '#64748b', AMBER = '#d97706', SPICE = '#f97316', LEAF = '#22c55e',
    SOIL = '#a16207', MIST = '#e0f2fe', SURF = '#0284c7';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|%|°C|km|m|phút|giờ|ngày|tuần|tháng|năm|trái|hạt|cây|con|lần|câu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|%|°C|km|m|min|minutes?|h|hours?|days?|weeks?|months?|yr|years?|chillies|seeds?|plants?|birds?|times?|cases?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, anchor) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || INK, w || 5); }

  /* ---------- hook figure: bird pecking red chilli -> ? ---------- */
  var figHook = card(
    rect(16, 22, 162, 138, '#ffffff', SLATE, 2.2, 10) +
    smallBird(82, 92, 0.95) +
    chilliPod(142, 86, 0.8) +
    go(186, 91, 222, 91, INK, 5) +
    rect(232, 22, 152, 138, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(308, 104, '?', RED, 36) +
    lab(98, 198, 'chim ăn ớt đỏ', 'bird eats chilli', GREEN) +
    lab(300, 198, 'không cay?', 'no burn?', RED),
    240
  );

  /* ---------- learning chain 1 (BEFORE c1) ---------- */
  var figYard = card(
    chilliBush(100, 102, 1.0, 5) +
    smallBird(156, 62, 0.72, true) +
    go(188, 92, 228, 92, INK, 5) +
    chilliPod(284, 92, 1.05) +
    spiceDots(332, 92) +
    lab(104, 198, 'chim mổ ớt', 'birds peck pods', GREEN) +
    lab(304, 198, 'chứa chất cay', 'holds capsaicin', SPICE),
    240
  );

  var figLockFit = card(
    rect(22, 34, 156, 120, '#ffffff', SLATE, 2, 10) +
    spiceDots(72, 94) +
    rect(112, 72, 46, 44, '#fee2e2', RED, 2, 8) +
    path('M112,86 H126 V102 H112', RED, 2.4) +
    go(186, 94, 218, 94, INK, 5) +
    rect(226, 34, 152, 120, '#ffffff', SLATE, 2, 10) +
    greyMouse(298, 96, 0.95) +
    lab(100, 198, 'khớp ổ khoá', 'fits the lock', RED) +
    lab(300, 198, 'bị thấy rát', 'mammals burn', RED),
    240
  );

  var figLockBird = card(
    rect(22, 34, 156, 120, '#ffffff', SLATE, 2, 10) +
    spiceDots(66, 94) +
    rect(114, 72, 46, 44, '#dcfce7', GREEN, 2, 8) +
    path('M114,82 L128,94 L114,106', GREEN, 2.4) +
    go(186, 94, 218, 94, INK, 5) +
    rect(226, 34, 152, 120, '#ffffff', SLATE, 2, 10) +
    smallBird(298, 96, 0.95) +
    lab(100, 198, 'không khớp', 'does not fit', GREEN) +
    lab(300, 198, 'chim ăn ngon', 'birds eat fine', GREEN),
    240
  );

  var figWholeSeed = card(
    smallBird(92, 94, 0.95) +
    chilliPod(146, 86, 0.6) +
    go(180, 94, 224, 94, INK, 5) +
    rect(236, 34, 144, 120, '#ffffff', SLATE, 2, 10) +
    chilliSeed(284, 78, 12, 8) + chilliSeed(328, 96, 12, 8) + chilliSeed(292, 118, 12, 8) +
    lab(100, 198, 'không có răng', 'no teeth', INK) +
    lab(300, 198, 'hạt nguyên', 'seeds whole', AMBER),
    240
  );

  /* ---------- learning chain 2 (BEFORE c2): real numbers (exact layout!) + Bolivia ---------- */
  var figRealNum = card(
    lab(200, 26, 'Số thật có nguồn', 'Sourced real numbers', BLUE) +
    rect(14, 62, 372, 58, '#ffffff', SLATE, 2, 10) +
    lab(200, 86, '146 giờ: 1 loài lấy 72%', '146 h: 1 bird took 72%', GREEN) +
    rect(14, 132, 372, 58, '#ffffff', SLATE, 2, 10) +
    lab(200, 154, 'Qua chim: bớt ~31% nấm', 'Via birds: ~31% less fungus', BLUE),
    208
  );

  var figFungus = card(
    rect(22, 34, 152, 120, '#ffffff', SLATE, 2, 10) +
    chilliSeed(98, 94, 20, 13) +
    dot(84, 80, 4, SLATE) + dot(112, 82, 4, SLATE) + dot(102, 110, 4, SLATE) + dot(82, 104, 4, SLATE) +
    go(182, 94, 218, 94, INK, 5) +
    rect(226, 34, 152, 120, '#ffffff', SLATE, 2, 10) +
    chilliSeed(302, 94, 20, 13) +
    dot(316, 84, 3.5, SLATE) +
    lab(98, 198, 'hạt trên trái', 'pod seed', SLATE) +
    lab(302, 198, 'bớt nấm bám', 'less fungus', GREEN),
    240
  );

  /* ---------- learning chain 3 (AFTER c2): safety ---------- */
  var figWashHands = card(
    chilliPod(88, 90, 1.0) +
    go(148, 92, 202, 92, INK, 5) +
    rect(224, 46, 136, 92, '#e0f2fe', SURF, 2, 12) +
    dot(272, 86, 12, '#ffffff', SURF, 1.8) + dot(302, 98, 10, '#ffffff', SURF, 1.8) + dot(324, 80, 8, '#ffffff', SURF, 1.8) +
    lab(92, 198, 'cầm trái ớt', 'touch chilli', RED) +
    lab(292, 198, 'rửa xà phòng', 'wash with soap', BLUE),
    240
  );

  var figSafePet = card(
    rect(26, 34, 148, 120, '#ffffff', SLATE, 2, 10) +
    chilliPod(100, 94, 0.9) +
    path('M64,58 L136,130 M136,58 L64,130', RED, 4, ' stroke-linecap="round"') +
    rect(226, 34, 148, 120, '#ffffff', SLATE, 2, 10) +
    greyMouse(296, 98, 0.85) +
    lab(100, 198, 'không đút ớt', 'never feed', RED) +
    lab(300, 198, 'thú nuôi, mắt', 'pets or eyes', RED),
    240
  );

  /* ---------- summary diagram ---------- */
  var figSummary = card(
    chilliPod(52, 80, 0.72) +
    go(86, 80, 126, 80, INK, 4.5) +
    smallBird(192, 80, 0.85) +
    go(252, 80, 290, 80, INK, 4.5) +
    chilliSeed(332, 80, 14, 9) +
    path('M20,136 H380', '#cbd5e1', 2) +
    path('M200,144 V268', '#cbd5e1', 2) +
    lab(100, 174, 'ớt có vị cay', 'chilli spice', SPICE) +
    lab(300, 174, 'chim ít nhạy', 'birds: hardly', GREEN) +
    lab(100, 234, 'nuốt cả trái', 'swallows whole', AMBER) +
    lab(300, 234, 'rửa tay sạch', 'wash hands', BLUE),
    276
  );

  /* ---------- question figures (NO answers shown, neutral frames, single ?) ---------- */
  var figC1 = card(
    rect(14, 24, 114, 134, '#ffffff', SLATE, 2.2, 10) +
    chilliBush(71, 92, 0.75, 4) +
    rect(142, 24, 114, 134, '#ffffff', SLATE, 2.2, 10) +
    rect(156, 126, 86, 14, SOIL, '#78350f', 1.4, 3) +
    path('M199,126 V88', '#78350f', 3) + dot(199, 76, 18, LEAF, GREEN, 1.5) +
    chilliBush(199, 120, 0.35, 0) +
    rect(270, 24, 116, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(328, 104, '?', RED, 36) +
    lab(200, 198, 'sao cây con mọc cuối vườn?', 'why sprouts at far end?', INK),
    244
  );

  var figC2 = card(
    rect(12, 24, 118, 134, '#ffffff', SLATE, 2.2, 10) +
    chilliSeed(54, 76, 8, 5) + chilliSeed(86, 76, 8, 5) + chilliSeed(70, 102, 8, 5) +
    rect(140, 24, 118, 134, '#ffffff', SLATE, 2.2, 10) +
    chilliPod(199, 86, 0.7) + chilliSeed(182, 124, 7, 4.5) + chilliSeed(216, 124, 7, 4.5) +
    rect(268, 24, 120, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(328, 104, '?', RED, 36) +
    lab(200, 198, 'thử nảy mầm cách nào chắc?', 'which germination test?', BLUE),
    244
  );

  var figP1 = card(
    rect(18, 24, 160, 134, '#ffffff', SLATE, 2.2, 10) +
    chilliBush(70, 96, 0.72, 3) +
    smallBird(136, 74, 0.68, true) +
    go(188, 91, 226, 91, INK, 5) +
    rect(236, 24, 146, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(309, 104, '?', RED, 36) +
    lab(200, 198, 'cặp loài nào giống nhất?', 'which pair matches best?', BLUE),
    244
  );

  var figP2 = card(
    rect(18, 24, 160, 134, '#ffffff', SLATE, 2.2, 10) +
    smallBird(98, 72, 0.85) +
    rect(40, 114, 116, 18, '#cbd5e1', SLATE, 1.8, 3) +
    go(188, 91, 226, 91, INK, 5) +
    rect(236, 24, 146, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(309, 104, '?', RED, 36) +
    lab(200, 198, 'bạn Minh nhầm chỗ nào?', 'where is Minh wrong?', RED),
    244
  );

  var figP3 = card(
    rect(18, 24, 160, 134, '#ffffff', SLATE, 2.2, 10) +
    chilliBush(68, 96, 0.7, 3) +
    greyMouse(132, 110, 0.7) +
    go(188, 91, 226, 91, INK, 5) +
    rect(236, 24, 146, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(309, 104, '?', RED, 36) +
    lab(200, 198, 'ớt không cay: cây con sao?', 'mild pods: sprouts?', BLUE),
    244
  );

  var figP4 = card(
    rect(14, 18, 82, 124, '#f8fafc', SLATE, 2, 12) +
    chilliSeed(55, 58, 12, 8) + smallBird(55, 104, 0.58) +
    rect(106, 16, 280, 58, MIST, SURF, 2, 10) +
    lab(246, 40, '120 hạt, nuốt 3/4', '120 seeds, eat 3/4', INK) +
    rect(106, 84, 280, 58, '#f1f5f9', SLATE, 2, 10) +
    lab(246, 108, '1/2 số nuốt nảy mầm', '1/2 of eaten sprout', GREEN) +
    lab(200, 186, 'Nảy mầm ? hạt', 'Sprouts ? seeds', RED),
    232
  );

  var figP5 = card(
    rect(17, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(44, 108, '1', BLUE, 26) +
    go(74, 99, 92, 99, INK, 4) +
    rect(95, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(122, 108, '2', BLUE, 26) +
    go(152, 99, 170, 99, INK, 4) +
    rect(173, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(200, 108, '3', BLUE, 26) +
    go(230, 99, 248, 99, INK, 4) +
    rect(251, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(278, 108, '4', BLUE, 26) +
    go(308, 99, 326, 99, INK, 4) +
    rect(329, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(356, 108, '5', BLUE, 26),
    190
  );

  var figP6 = card(
    lab(200, 26, 'Bốn chỗ trồng ớt (giả sử)', 'Four garden spots (made up)', BLUE) +

    rect(10, 62, 76, 54, MIST, SLATE, 2, 6) + lab(48, 85, 'Chỗ', 'Spot', INK) +
    rect(92, 62, 148, 54, MIST, SLATE, 2, 6) + lab(166, 85, 'Giờ nắng', 'Sun h', INK) +
    rect(246, 62, 144, 54, MIST, SLATE, 2, 6) + lab(318, 85, 'Lần ngập', 'Floods', INK) +

    rect(10, 122, 76, 52, '#ffffff', SLATE, 2, 6, ' class="spot-row"') + same(48, 156, 'A', INK, 22) +
    rect(92, 122, 148, 52, '#ffffff', SLATE, 2, 6) + same(166, 156, '8', INK, 22) +
    rect(246, 122, 144, 52, '#ffffff', SLATE, 2, 6) + same(318, 156, '5', INK, 22) +

    rect(10, 180, 76, 52, '#ffffff', SLATE, 2, 6, ' class="spot-row"') + same(48, 214, 'B', INK, 22) +
    rect(92, 180, 148, 52, '#ffffff', SLATE, 2, 6) + same(166, 214, '3', INK, 22) +
    rect(246, 180, 144, 52, '#ffffff', SLATE, 2, 6) + same(318, 214, '0', INK, 22) +

    rect(10, 238, 76, 52, '#ffffff', SLATE, 2, 6, ' class="spot-row"') + same(48, 272, 'C', INK, 22) +
    rect(92, 238, 148, 52, '#ffffff', SLATE, 2, 6) + same(166, 272, '7', INK, 22) +
    rect(246, 238, 144, 52, '#ffffff', SLATE, 2, 6) + same(318, 272, '1', INK, 22) +

    rect(10, 296, 76, 52, '#ffffff', SLATE, 2, 6, ' class="spot-row"') + same(48, 330, 'D', INK, 22) +
    rect(92, 296, 148, 52, '#ffffff', SLATE, 2, 6) + same(166, 330, '5', INK, 22) +
    rect(246, 296, 144, 52, '#ffffff', SLATE, 2, 6) + same(318, 330, '3', INK, 22) +

    lab(200, 380, 'Chọn chỗ nào trồng ớt?', 'Which spot fits best?', RED),
    420
  );

  var figA1 = card(
    rect(12, 24, 118, 134, '#ffffff', SLATE, 2.2, 10) +
    chilliBush(71, 98, 0.72, 4) + smallBird(96, 58, 0.55, true) +
    rect(140, 24, 118, 134, '#ffffff', SLATE, 2.2, 10) +
    chilliBush(199, 98, 0.72, 4) + rect(194, 42, 10, 34, '#e2e8f0', SLATE, 1.6, 2) +
    rect(268, 24, 120, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(328, 104, '?', RED, 36) +
    lab(200, 198, 'nghi gì và kiểm sao?', 'suspect and test?', INK),
    244
  );

  var figA2 = card(
    rect(12, 24, 118, 134, '#ffffff', SLATE, 2.2, 10) +
    chilliPod(52, 90, 0.65) + chilliPod(90, 90, 0.65) +
    rect(140, 24, 118, 134, '#ffffff', SLATE, 2.2, 10) +
    chilliPod(180, 90, 0.65, LEAF) + chilliPod(218, 90, 0.65, LEAF) +
    rect(268, 24, 120, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(328, 104, '?', RED, 36) +
    lab(200, 198, 'so trái đỏ và xanh sao đều?', 'compare red vs green?', BLUE),
    244
  );

  /* Neutral figure for a3: red chilli -> ? (NO answer shown!) */
  var figA3 = card(
    rect(18, 24, 160, 134, '#ffffff', SLATE, 2.2, 10) +
    chilliPod(98, 90, 1.05) +
    go(188, 91, 226, 91, INK, 5) +
    rect(236, 24, 146, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(309, 104, '?', RED, 36) +
    lab(200, 198, 'đút ớt cho chó được không?', 'feed chilli to a dog?', RED),
    244
  );

  var altLockFit = q('Khung trái vẽ chấm cam chất cay khớp ổ khoá đỏ; mũi tên đen chỉ sang khung chuột xám cảm thấy rát.',
    'Left frame shows orange spice dots fitting a red lock; black arrow points to a grey mouse feeling burn.');
  var altLockBird = q('Khung trái vẽ chấm cam chất cay không khớp ổ khoá xanh lá; mũi tên đen chỉ sang khung chim nhỏ ăn ngon lành.',
    'Left frame shows orange spice dots not fitting a green lock; black arrow points to a small bird eating happily.');
  var altWholeSeed = q('Chim nhỏ nâu bụng kem mỏ ngắn không răng ăn trái ớt đỏ; mũi tên đen chỉ sang khung có ba hạt ớt vàng nhạt còn nguyên.',
    'A brown-and-cream toothless bird eats a red chilli; black arrow points to three intact pale-yellow chilli seeds.');
  var altRealNum = q('Hai khung số thật: quay 146 giờ một loài chim lấy 72% số trái; hạt qua bụng chim bớt khoảng 31% lượng nấm bám.',
    'Two sourced-number boxes: 146 hours of film show one bird taking 72% of pods; seeds via birds have about 31% less fungus.');
  var altWashHands = q('Trái ớt đỏ chỉ mũi tên đen sang khung bọt xà phòng xanh nhạt nhắc rửa tay sau khi cầm ớt.',
    'A red chilli points via a black arrow to a light-blue soap-bubble box reminding you to wash hands.');

  function mc(id, kind, prompt, options, explain, figure) {
    var o = {
      id: id, type: 'mcq', kind: kind, prompt: prompt,
      options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }),
      explain: explain
    };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b8-bird-chilli',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng sinh học lớp 8. Trái ớt cay chảy nước mắt, sao chim lại mổ ăn ngon lành?',
      'Grade 8 biology extension. Chillies burn our mouths to tears, so why do birds eat them happily?'),
    terms: [
      q('loài', 'species'),
      q('quần xã', 'community'),
      q('hệ sinh thái', 'ecosystem'),
      q('quan hệ giữa các loài', 'species interaction'),
      q('dây thần kinh', 'nerve')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Sách Không Nói', verified: '2027-01-01', title: q('Chim ăn ớt có thấy cay không?', 'Do birds feel the burn of chillies? (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=iqwjP59KHik' },
      { kind: 'video', lang: 'en', source: 'Hoppie Lab', verified: '2027-01-01', title: q('Chuyến đi của một hạt ớt (hoạt hình tiếng Anh)', 'Why can birds eat spicy peppers?'), url: 'https://www.youtube.com/watch?v=snFCDWfUw7A' }
    ],
    steps: {
      hook: {
        scenario: q('Cây ớt hiểm sau hè nhà ngoại chín đỏ. Trưa nay con lỡ cắn nhằm một miếng ớt trong tô bún, cay chảy nước mắt. Nhìn ra sân, con thấy mấy con chim nhỏ đậu trên cây ớt, mổ hết trái này tới trái kia, nuốt luôn cả trái. Con hỏi: nó không thấy cay hả ngoại?',
          'Grandma’s chilli bush behind the house is full of red pods. At lunch you accidentally bit a slice of chilli in your noodles and your eyes watered. Looking outside, you see small birds perching on the bush, pecking pod after pod and swallowing them whole. Don’t they feel the burn?'),
        prompt: q('Theo con, vì sao chim nhỏ mổ ăn hết trái ớt đỏ này tới trái khác mà vẫn tỉnh bơ?',
          'Why do you guess small birds eat red chilli after chilli without flinching?'),
        figure: { svg: figHook, alt: q('Khung trái vẽ chim nhỏ nâu bụng kem mổ trái ớt đỏ, chỉ mũi tên đen sang ô dấu hỏi sao chim không thấy cay.',
          'The left frame shows a small brown-and-cream bird pecking a red chilli, pointing to a question mark box.') },
        options: [
          { text: q('Chim ráng chịu giỏi hơn người nên dù miệng rất rát nó vẫn cắn răng nuốt', 'Birds endure pain better than people, so they bear the burn and swallow') },
          { text: q('Chất cay trong ớt hầu như không bật bộ phận báo nóng ở miệng chim', 'The spicy chemical hardly triggers heat sensors in a bird’s mouth') },
          { text: q('Trái ớt chín ngoài vườn chưa kịp nóng lên như ớt cắt trong tô bún', 'Chillies out in the yard have not warmed up like slices in noodle soup') }
        ],
        answer: 1,
        reveal: q('Trái ớt không hề nóng mà có chất cay **capsaicin**. Ở miệng người và chuột, chất cay bật bộ phận báo nóng làm não tưởng bị phỏng. Ở chim, bộ phận báo nóng có hình dạng khác nên chất cay hầu như không bật được nó. Chuyện đó liên hệ gì tới hạt ớt?',
          'Chillies are not hot; they hold **capsaicin**. In human and mouse mouths, capsaicin triggers heat sensors so the brain feels a burn. In birds, the sensor shape differs so capsaicin barely flips it. What does that mean for chilli seeds?')
      },
      explore: {
        intro: q('Mọi ca ở trò 1 đều là mô hình giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All cases in Game 1 are made-up models. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'b8-bird-chilli/lab',
        tasks: [
          { id: 'b8ch-t1', auto: true, text: q('Mở Chim ăn nhiều hơn hay ít hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Do birds eat more or fewer? Get 4 cases right on the first guess.') },
          { id: 'b8ch-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue tell you? Get 4 cases right on the first guess.') },
          { id: 'b8ch-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, những thay đổi nào làm chim ăn nhiều hơn, ít hơn hay gần như vẫn thế?', 'Answer for yourself, then tick: in Game 1, which changes made birds eat more, fewer, or about the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao người cay chảy nước mắt mà chim vẫn ăn ngon?', 'Why do people tear up while birds eat happily?'),
            items: [
              { svg: figYard, alt: q('Bụi ớt xanh lá có trái đỏ cùng chim nhỏ đậu trên cành; mũi tên chỉ sang trái ớt đỏ kèm chấm cam chất cay.', 'A green chilli bush with red pods and a small bird; arrow points to a red chilli with orange spice dots.'),
                text: q('Trái ớt không hề nóng; trong trái có chất cay tên là capsaicin.', 'Chillies are not actually hot; they contain a spicy chemical called capsaicin.') },
              { svg: figLockFit, alt: altLockFit,
                text: q('Trên dây thần kinh ở miệng người và chuột, chất cay khớp bộ phận báo nóng như chìa vô ổ khoá.', 'On nerves in human and mouse mouths, capsaicin fits the heat sensor like a key in a lock.') },
              { svg: figLockBird, alt: altLockBird,
                text: q('Chim cũng có bộ phận báo nóng, mà hình dạng hơi khác nên chất cay hầu như không bật được nó.', 'Birds also have heat sensors, yet a different shape stops capsaicin from turning them on.') },
              { svg: figWholeSeed, alt: altWholeSeed,
                text: q('Chim không có răng nên thường nuốt nguyên trái ớt hiểm, hạt đi qua bụng không bị nghiền.', 'Birds have no teeth, so they swallow small chillies whole and seeds pass uncrushed.') }
            ]
          },
          {
            type: 'check',
            question: mc('b8ch-c1', 'explain',
              q('Giả sử ngoại chỉ trồng một bụi ớt ở đầu vườn, không ai gieo thêm, mà cuối vườn dưới cây xoài chim hay đậu lại mọc mấy cây ớt con. Vì sao?',
                'Suppose Grandma planted only one chilli bush at the front, nobody sowed more, yet chilli saplings sprout under the mango tree where birds perch. Why?'),
              [
                [q('Rễ của bụi ớt ở đầu vườn bò dài khắp mặt đất tới tận gốc cây xoài rồi nảy chồi', 'Roots from the front chilli bush crept across the whole yard to sprout under the mango'),
                  q('Cây ớt nhỏ có thân rễ bò dài suốt cả khu vườn từ đầu vườn tới cuối vườn không?', 'Can a small chilli bush send roots all the way from the front yard to the far end?')],
                [q('Gió thổi nguyên cả những trái ớt nặng bay từ đầu vườn tới rơi đúng dưới cây xoài', 'Wind blew whole heavy chilli pods from the front yard straight under the mango tree'),
                  q('Nếu do gió thổi thì cây ớt con có chỉ mọc tập trung ngay dưới cây xoài chim hay đậu không?', 'If wind blew pods around, why would saplings cluster right under the mango tree where birds perch?')],
                [q('Chim ăn ớt, bay tới cây xoài đậu, hạt theo phân rơi xuống đất rồi nảy mầm', 'Birds ate pods, perched in the mango, and seeds dropped in droppings and sprouted'),
                  q('Chim nuốt nguyên trái ớt, mang hạt còn nguyên trong bụng bay sang cây xoài rồi thả hạt theo phân xuống đất.', 'Birds swallow whole pods, carry intact seeds to the mango tree, and drop them in droppings to sprout.'), true],
                [q('Nước mưa cuốn hạt ớt rụng từ đầu vườn xuống rồi dồn lại dưới gốc cây xoài', 'Rain washed fallen chilli seeds down the garden and left them under the mango'),
                  q('Nếu nước mưa cuốn hạt đi, cây ớt con có chỉ mọc ở đúng chỗ chim hay đậu không?', 'If rain carried the seeds, would saplings grow only where birds like to perch?')]
              ],
              q('Chim nuốt nguyên trái ớt nên hạt không bị nghiền. Khi chim bay tới cây xoài cuối vườn đậu nghỉ, hạt ớt theo phân rơi xuống đất ẩm và nảy mầm thành cây con.',
                'Birds swallow chillies whole so seeds stay intact. When they fly to perch in the mango tree, seeds drop in their droppings onto damp soil and sprout.'),
              { svg: figC1, alt: q('Ba khung trung tính: bụi ớt đầu vườn, cây xoài cuối vườn có cây ớt con dưới gốc và ô dấu hỏi vì sao.', 'Three neutral frames: front chilli bush, mango tree with saplings underneath, and a question mark box.') })
          },
          { type: 'callout', kind: 'myth', text: q('“Chim giỏi chịu cay nên cắn răng mà ăn?” Không. Chất cay hầu như không bật được bộ phận báo nóng của chim.', '“Do birds endure spice by gritting their beaks?” No. Capsaicin barely triggers a bird’s heat sensor.') },
          {
            type: 'chain',
            title: q('Quan sát ngoài thiên nhiên ở Arizona và Bolivia', 'Field findings from Arizona and Bolivia'),
            items: [
              { svg: figRealNum, alt: altRealNum,
                text: q('Quay phim cây ớt dại 146 giờ ở Arizona: ban ngày chỉ chim ăn trái, một loài lấy 72% số trái.', 'In 146 hours of filming wild chillies in Arizona, only birds ate them by day; one species took 72%.') },
              { svg: figFungus, alt: q('Hạt ớt vàng nhạt bên trái có nhiều chấm xám nấm bám, qua mũi tên sang hạt bên phải bớt hẳn nấm.', 'A pale-yellow seed on the left has grey fungus specks; arrow points to a cleaner seed on the right.'),
                text: q('Ở Bolivia, hạt ớt dại đi qua bụng chim bớt được khoảng 31% lượng nấm bám so với hạt trên trái.', 'In Bolivia, wild chilli seeds passing through birds carried about 31% less fungus than pod seeds.') }
            ]
          },
          {
            type: 'check',
            question: mc('b8ch-c2', 'real-world',
              q('Giả sử nhóm con muốn biết hạt ớt qua bụng chim có nảy mầm như hạt lấy từ trái không. Cách nào chắc nhất?',
                'Suppose your group wants to test if chilli seeds passed by birds sprout like pod seeds. Which test is most reliable?'),
              [
                [q('Người lớn đeo bao tay nhặt 50 hạt dưới lồng, 50 hạt từ trái, rửa, gieo cùng khay, đếm 3 tuần', 'Gloved adult: 50 cage and 50 pod seeds, wash, sow same tray, count after 3 weeks'),
                  q('Cùng giống, cỡ mẫu 50 hạt mỗi nhóm, rửa sạch và gieo tưới y hệt nhau trong cùng khay giúp so sánh công bằng.', 'Same plant, 50 seeds per group, washed and grown identically in one tray makes a fair test.'), true],
                [q('Người nuôi đeo bao tay nhặt 50 hạt dưới lồng đem gieo nhưng không gieo hạt lấy từ trái', 'Keeper wears gloves to sow 50 cage seeds without sowing any seeds from the pod'),
                  q('Nếu không gieo nhóm hạt lấy thẳng từ trái để đối chiếu thì con so sánh với cái gì?', 'Without sowing seeds straight from the pod for comparison, what can you compare against?')],
                [q('Gieo 50 hạt dưới lồng ở ngoài nắng gắt, còn 50 hạt lấy từ trái đặt trong góc râm mát', 'Sow 50 cage seeds in bright sun and place 50 pod seeds in a shady corner'),
                  q('Hai nhóm có ánh nắng khác nhau thì khi số cây con khác nhau, con biết do nắng hay do hạt?', 'With different sunlight for each group, could you tell whether sun or the bird caused any difference?')],
                [q('Chỉ gieo đúng 1 hạt dưới lồng và 1 hạt từ trái rồi coi hạt nào nảy mầm trước', 'Sow just 1 seed from the cage and 1 from the pod and see which sprouts first'),
                  q('Mỗi nhóm chỉ có đúng 1 hạt thì kết quả có dễ bị ăn may hoặc xui rủi làm lệch không?', 'With only 1 seed per group, could pure chance easily skew the result?')]
              ],
              q('Cần người lớn đeo bao tay lấy 50 hạt dưới lồng và 50 hạt từ trái trên cùng cây, rửa sạch như nhau, gieo cùng khay đất và tưới giống nhau rồi đếm số cây con sau 3 tuần.',
                'An adult wears gloves to collect 50 seeds below the cage and 50 from pods on the same bush, washes both, sows them in one tray with equal water, and counts sprouts after 3 weeks.'),
              { svg: figC2, alt: q('Ba khung trung tính: nhóm hạt vàng nhạt, trái ớt cùng hạt và ô dấu hỏi cách thử nảy mầm chắc nhất.', 'Three neutral frames: pale-yellow seeds, pod with seeds, and a question mark box asking for the best test.') })
          },
          {
            type: 'chain',
            title: q('Giữ an toàn khi gặp trái ớt cay', 'Staying safe around hot chillies'),
            items: [
              { svg: figWashHands, alt: altWashHands,
                text: q('Chất cay bám lâu trên ngón tay; cầm ớt xong cần rửa sạch bằng xà phòng và đừng dụi mắt.', 'Capsaicin lingers on fingers; wash well with soap after touching chillies and never rub your eyes.') },
              { svg: figSafePet, alt: q('Trái ớt đỏ có dấu gạch chéo đỏ đặt cạnh chuột xám nhắc không đút ớt cho thú nuôi.', 'A red chilli crossed out in red beside a grey mammal reminding you not to feed chillies to pets.'),
                text: q('Không đút ớt cho thú nuôi và không chạm vào phân chim ngoài sân vườn.', 'Never feed chillies to pets and never touch bird droppings in the yard.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Nguồn: Tewksbury & Nabhan (2001): 146 giờ quay, 1 loài chim lấy 72% số trái; Fricke (2013): bớt 31% nấm bám.', 'Sources: Tewksbury & Nabhan (2001): 146 h film, 1 bird took 72% of pods; Fricke (2013): 31% less fungus.') },
          { type: 'callout', kind: 'myth', text: q('“Trái ớt càng cay thì nhiệt độ càng cao?” Không. Trái ớt có nhiệt độ bằng không khí xung quanh.', '“Are hotter chillies at a higher temperature?” No. A chilli stays at the same temperature as the air around it.') },
          { type: 'callout', kind: 'model', text: q('Trừ số liệu quay phim 146 giờ, 72% và 31% có nguồn, mọi số trong câu hỏi và trò 1 đều là giả sử để luyện tập.', 'Except the sourced 146 h, 72% and 31% figures, all numbers in questions and Game 1 are made-up models.') },
          { type: 'callout', kind: 'warning', text: q('Cầm ớt xong rửa tay xà phòng, đừng dụi mắt; lỡ dính mắt: rửa nước sạch, báo người lớn; không đút ớt cho chó mèo; không chạm vô phân chim.', 'Wash hands with soap after touching chillies and do not rub eyes; if some gets in, rinse with clean water and tell an adult; never feed chillies to pets; never touch bird droppings.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ tóm tắt: trái ớt qua chim nhỏ ra hạt nguyên; bốn ý gồm chất cay, chim ít nhạy, nuốt nguyên hạt và rửa tay sạch.', 'Summary diagram: chilli through small bird yields intact seed; four points cover capsaicin, bird insensitivity, whole seeds, and handwashing.') },
        keyPoints: [
          { svg: figLockFit, alt: altLockFit, text: q('Ớt không nóng; chất cay bật bộ phận báo nóng ở người, chuột.', 'Chillies are not hot; capsaicin triggers heat sensors in mammals.') },
          { svg: figLockBird, alt: altLockBird, text: q('Bộ phận báo nóng của chim hơi khác nên chất cay ít bật được.', 'Bird heat sensors differ slightly so capsaicin barely flips them.') },
          { svg: figWholeSeed, alt: altWholeSeed, text: q('Chim không có răng nên nuốt nguyên trái, hạt không bị nghiền.', 'Toothless birds swallow pods whole so seeds pass uncrushed.') },
          { svg: figRealNum, alt: altRealNum, text: q('Quay 146 giờ: 1 loài lấy 72% trái; qua chim bớt 31% nấm.', '146 h film: 1 bird took 72%; bird-passed seeds had 31% less fungus.') },
          { svg: figWashHands, alt: altWashHands, text: q('Cầm ớt xong rửa xà phòng, đừng dụi mắt, không chạm phân chim.', 'Wash with soap after chillies, avoid eyes, never touch droppings.') }
        ],
        links: [
          { lesson: 'b8-populations-communities', note: q('Bài Quần thể và quần xã giúp xếp đúng kiểu quan hệ giữa chim ăn trái và cây ớt trong cùng quần xã.', 'Populations and communities helps classify the interaction between fruit-eating birds and chilli plants.') },
          { lesson: 'b8-ecosystem', note: q('Bài Hệ sinh thái cho thấy cây ớt là sinh vật sản xuất còn chim ăn trái là sinh vật tiêu thụ bậc 1.', 'Ecosystems shows chilli plants as producers and fruit-eating birds as first-order consumers.') }
        ]
      },
      practice: {
        questions: [
          mc('b8ch-p1', 'connect',
            q('Nối với bài Quần thể và quần xã. Chim ăn trái ớt và cây ớt có quan hệ mà hai bên cùng có lợi. Cặp loài nào sau đây giống vậy nhất?',
              'Link to Populations and communities. Birds and chilli plants share a mutually helpful interaction. Which pair below is most similar?'),
            [
              [q('Mèo rình bắt chuột quanh kho lúa nhà bác Tư vào buổi tối', 'A cat stalking and catching mice near Uncle Tu’s barn at night'),
                q('Trong cặp mèo và chuột, cả hai bên có cùng có lợi hay chỉ một bên có lợi còn bên kia bị ăn thịt?', 'Between a cat and a mouse, do both sides benefit or does one eat the other?')],
              [q('Ong hút mật hoa và hoa được ong mang hạt phấn đi thụ phấn', 'Bees sip flower nectar while flowers have pollen carried by bees'),
                q('Ong có mật làm thức ăn, còn hoa được ong chuyển phấn giúp kết hạt — cả hai loài đều có lợi.', 'Bees get nectar for food and flowers get pollinated to make seeds—both species gain.'), true],
              [q('Hai cây lúa mọc sát nhau trong ruộng giành ánh sáng và nước', 'Two rice plants growing side by side competing for light and water'),
                q('Hai cây lúa mọc sát nhau thì cùng có lợi hay đang cạnh tranh cùng nguồn ánh sáng và nước?', 'Do crowded rice plants help each other, or compete for the same light and water?')],
              [q('Ve chó bám trên da để hút máu của con chó nuôi trong nhà', 'A dog tick clinging to skin and sucking blood from a house dog'),
                q('Trong cặp ve chó và chó, con chó có nhận được lợi ích nào khi bị hút máu không?', 'Does the dog gain any benefit when a tick feeds on its blood?')]
            ],
            q('Chim có thức ăn từ trái ớt còn cây ớt được chim phát tán hạt đi xa, hai bên cùng có lợi. Cặp ong hút mật và hoa được thụ phấn cũng là quan hệ hai bên cùng có lợi giống vậy.',
              'Birds get food while chilli plants get seeds dispersed—both benefit. Bees taking nectar while pollinating flowers is the same kind of mutually helpful interaction.'),
            { svg: figP1, alt: q('Bụi ớt xanh lá có trái đỏ cùng chim nhỏ nâu bụng kem, chỉ mũi tên đen sang ô dấu hỏi cặp loài nào giống nhất.', 'A green chilli bush with red pods and a small brown bird points to a question mark box asking which pair matches best.') }),
          mc('b8ch-p2', 'find-error',
            q('Bạn Minh nói: “Chim ăn ớt không thấy cay, vậy chim không biết nóng, đậu lên miếng tôn nóng cũng không sao.” Bạn Minh nhầm ở đâu?',
              'Minh says: “Birds feel no burn from chillies, so they cannot sense heat and can perch on hot metal safely.” Where is Minh wrong?'),
            [
              [q('Chim không có dây thần kinh ở bàn chân nên chỉ cảm nhận nóng bằng mỏ', 'Birds lack nerves in their feet and can only sense heat with their beak'),
                q('Nếu bàn chân không có dây thần kinh thì chim có cảm nhận được mặt cành cây hay bị phỏng không?', 'If bird feet had no nerves, could they grip branches or avoid hot surfaces?')],
              [q('Chim ăn ớt nhiều nên bộ phận báo nóng quen dần rồi không báo nữa', 'After many chillies the heat sensor gets used to it and stops warning'),
                q('Theo bài, bộ phận báo nóng của chim khác ở hình dạng có sẵn hay khác do ăn ớt nhiều lần?', 'In the lesson, is the bird sensor different in its built-in shape or from eating many chillies?')],
              [q('Chim cũng thấy cay y như người, chỉ là nó nuốt nhanh quá nên không kịp thấy rát miệng', 'Birds feel the burn just as we do, but swallow too fast to notice it'),
                q('Chất cay có bật được bộ phận báo nóng ở miệng chim như ở miệng người không?', 'Does the hot substance switch on the heat sensor in a bird mouth as it does in ours?')],
              [q('Chim vẫn có bộ phận báo nóng và vẫn bị phỏng; chỉ chất cay không bật nó', 'Birds still feel real heat and get burned; capsaicin just misses'),
                q('Bộ phận báo nóng của chim vẫn báo nhiệt độ cao bình thường, chỉ riêng chất cay là không khớp để bật nó.', 'Bird heat sensors still detect real heat normally; only capsaicin fails to fit and trigger them.'), true]
            ],
            q('Chim vẫn có bộ phận báo nóng trên dây thần kinh và vẫn cảm thấy nóng, vẫn bị phỏng nếu chạm vật nóng. Chỉ riêng chất cay capsaicin có hình dạng không khớp nên hầu như không bật được bộ phận ấy.',
              'Birds still have heat sensors on their nerves and still get burned by hot surfaces. Only capsaicin fails to fit the sensor shape and trigger a false heat alarm.'),
            { svg: figP2, alt: q('Chim nhỏ nâu bụng kem đậu trên tấm tôn xám, chỉ mũi tên đen sang ô dấu hỏi bạn Minh nhầm chỗ nào.', 'A small brown bird perched on a grey metal sheet points with a black arrow to a question mark box asking where Minh is wrong.') }),
          mc('b8ch-p3', 'what-if',
            q('Giả sử một giống ớt dại tự nhiên không còn chất cay mọc ở nơi có rất nhiều chuột. Sau nhiều mùa, số cây ớt con dễ đổi sao và vì sao?',
              'Suppose a wild chilli variety loses its capsaicin in an area full of mice. After many seasons, how may sapling numbers change and why?'),
            [
              [q('Dễ ít đi, vì chuột nay ăn được trái và răng chuột nhai nát hạt', 'Likely fewer, because mice now eat the pods and chew up the seeds'),
                q('Không còn chất cay ngăn cản, chuột ăn nhiều trái ớt và răng chuột nghiền nát hạt làm hạt không nảy mầm được.', 'Without capsaicin, mice eat the pods and chew up the seeds so they cannot sprout.'), true],
              [q('Dễ nhiều lên mạnh, vì cả chim lẫn chuột đều giúp mang hạt nguyên đi gieo', 'Likely far more, since both birds and mice now carry intact seeds away'),
                q('Khác với mỏ chim không có răng, miệng chuột có răng sắc thì chuyện gì xảy ra với hạt ớt khi chuột ăn?', 'Unlike toothless birds, mice have sharp teeth—what happens to tiny seeds when mice chew them?')],
              [q('Vẫn y nguyên, vì chuột vốn không bao giờ ăn trái cây ngoài tự nhiên', 'Stay unchanged, because wild mice never eat any fruits in nature'),
                q('Bài học cho biết điều gì từng khiến chuột phải tránh trái ớt cay ngoài tự nhiên?', 'What did the lesson say kept mice away from hot chillies in the wild?')],
              [q('Dễ nhiều lên, vì không còn chất cay thì hạt ớt nảy mầm nhanh gấp đôi', 'Likely more, because without capsaicin the seeds sprout twice as fast'),
                q('Nếu phần lớn trái bị chuột ăn và nhai trước khi rụng thì có còn nhiều hạt nguyên để nảy mầm không?', 'If mice eat most pods and chew the seeds up first, how many intact seeds are left to sprout?')]
            ],
            q('Không còn chất cay, chuột sẽ ăn trái ớt dại rất nhiều. Khác với chim nuốt nguyên trái, chuột có răng nhai nát hạt; hạt bị nghiền nát không nảy mầm được nên số cây ớt con dễ giảm đi.',
              'Without capsaicin, mice readily eat the mild pods. Unlike toothless birds, mice chew and crush the seeds; crushed seeds cannot sprout, so sapling numbers are likely to fall.'),
            { svg: figP3, alt: q('Bụi ớt xanh lá có trái đỏ đặt cạnh chuột xám tai tròn, chỉ mũi tên đen sang ô dấu hỏi số cây con ra sao.', 'A green chilli bush with red pods beside a grey round-eared mouse points to a question mark box asking about saplings.') }),
          {
            id: 'b8ch-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử một cây ớt có 120 hạt chín; chim nuốt 3/4 số hạt; một nửa số hạt chim nuốt nảy mầm. Có bao nhiêu hạt chim nuốt nảy mầm?',
              'Suppose a chilli bush has 120 ripe seeds; birds swallow 3/4 of them; half of the swallowed seeds sprout. How many swallowed seeds sprout?'),
            figure: { svg: figP4, alt: q('Hạt ớt vàng nhạt và chim nhỏ cạnh hai khung ghi 120 hạt, chim nuốt 3/4 và 1/2 số nuốt nảy mầm; dưới hỏi nảy mầm bao nhiêu hạt.', 'A pale-yellow seed and small bird beside boxes reading 120 seeds, birds eat 3/4, and 1/2 of eaten sprout; below asks how many sprout.') },
            answer: 45, tolerance: 0, unit: q('hạt', 'seeds'),
            commonErrors: [
              { value: 90, feedback: q('90 hạt mới là tổng số hạt chim đã nuốt. Đề hỏi phần nào của số hạt chim nuốt đó?', '90 seeds is the total swallowed by birds. What fraction of those swallowed seeds does the question ask for?') },
              { value: 60, feedback: q('Con đang lấy một nửa của cả 120 hạt. Chim có nuốt hết cả 120 hạt trên cây không?', 'You took half of all 120 seeds. Did birds swallow all 120 seeds on the bush?') },
              { value: 15, feedback: q('Con đang lấy một nửa của phần hạt chim không nuốt. Con tính lại 3/4 của 120 hạt trước nhé?', 'You took half of the uneaten seeds. Can you recompute 3/4 of 120 seeds first?') }
            ],
            wrongFeedback: q('Con tìm số hạt chim nuốt trước bằng 3/4 của 120, rồi tiếp theo làm sao tìm một nửa số đó?', 'Find the swallowed seeds as 3/4 of 120 first, then how do you find half of that number?'),
            hint: q('Tính hai bước: bước 1 lấy 120 nhân 3/4 để ra số hạt chim nuốt; bước 2 chia đôi số vừa tìm.', 'Work in two steps: first take 3/4 of 120 for swallowed seeds, then take half of that result.'),
            explain: q('Số hạt chim nuốt là 120 × 3/4 = 90 hạt. Một nửa số hạt đó nảy mầm là 90 : 2 = 45 hạt.',
              'Birds swallow 120 × 3/4 = 90 seeds. Half of those sprout: 90 / 2 = 45 seeds.')
          },
          {
            id: 'b8ch-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm chặng đường đi của một hạt ớt từ trên cây tới lúc thành cây con theo đúng trình tự.',
              'Put these five stages of a chilli seed’s journey from the bush to a sapling in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên đen.', 'Five empty boxes numbered 1, 2, 3, 4, 5 joined by black arrows.') },
            items: [
              { text: q('Trái ớt chín đỏ trên cây', 'The chilli pod ripens red on the bush') },
              { text: q('Chim nuốt nguyên trái', 'A bird swallows the pod whole') },
              { text: q('Hạt đi qua bụng chim mà không bị nghiền', 'The seed passes through the bird uncrushed') },
              { text: q('Hạt rơi xuống chỗ đất ẩm khác', 'The seed drops onto another damp patch of soil') },
              { text: q('Hạt nảy mầm thành cây con', 'The seed sprouts into a young plant') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Với mỗi chặng, con tự hỏi: hạt ớt đang ở đâu trước khi bước sang chặng kế tiếp?', 'For each stage, ask where the seed must be right before the next event happens?'),
            explain: q('Trái ớt chín đỏ trên cây rồi chim mới nuốt nguyên trái. Hạt đi qua bụng chim không bị nghiền, rơi xuống chỗ đất ẩm khác rồi mới nảy mầm thành cây con.',
              'The pod ripens red before a bird swallows it whole. The seed passes uncrushed, drops onto damp soil elsewhere, and then sprouts into a young plant.')
          },
          mc('b8ch-p6', 'real-world',
            q('Bảng ghi bốn chỗ trồng ớt giả sử (nắng 3 tới 8 giờ, ngập 0 tới 5 lần mỗi tháng). Ngoại cần nắng ít nhất 6 giờ và ngập không quá 1 lần mỗi tháng. Chọn chỗ nào?',
              'The table shows four made-up spots (sun 3 to 8 hours, floods 0 to 5 monthly). Grandma needs at least 6 hours of sun and at most 1 flood monthly. Which spot?'),
            [
              [q('Chỗ A vì có 8 giờ nắng mỗi ngày, nhiều nắng nhất bảng', 'Spot A as 8 hours of sun is the highest in the table'),
                q('Chỗ A đủ nắng, nhưng ngập 5 lần mỗi tháng có đạt mức không quá 1 lần không?', 'Spot A has plenty of sun, yet do 5 floods monthly fit the limit of at most 1?')],
              [q('Chỗ B vì ngập 0 lần mỗi tháng, hoàn toàn không bị ngập', 'Spot B as 0 floods monthly means it never gets flooded'),
                q('Chỗ B không ngập, nhưng 3 giờ nắng mỗi ngày có đạt mức ít nhất 6 giờ nắng không?', 'Spot B stays dry, yet do 3 hours of sun reach the needed minimum of 6 hours?')],
              [q('Chỗ C vì có 7 giờ nắng mỗi ngày và ngập 1 lần mỗi tháng', 'Spot C as it gets 7 hours of sun and 1 flood monthly'),
                q('Chỗ C đạt cả hai điều kiện: 7 giờ vượt mức 6 giờ nắng và 1 lần ngập nằm trong mức cho phép.', 'Spot C meets both rules: 7 hours beats 6 hours of sun and 1 flood stays within the limit.'), true],
              [q('Chỗ D vì có 5 giờ nắng và 3 lần ngập, đều nằm khoảng giữa', 'Spot D as 5 hours of sun and 3 floods sit near the middle'),
                q('Con so từng số của chỗ D: 5 giờ đã đủ 6 giờ nắng chưa, và 3 lần ngập có nhỏ hơn hay bằng 1 không?', 'Check both numbers for Spot D: does 5 reach 6 hours, and is 3 at most 1 flood?')]
            ],
            q('Chỗ C là lựa chọn duy nhất đạt cả hai tiêu chí: 7 giờ nắng mỗi ngày (ít nhất 6 giờ) và 1 lần ngập mỗi tháng (không quá 1 lần). Chỗ A ngập quá nhiều (5 lần), chỗ B quá thiếu nắng (3 giờ), chỗ D trượt cả hai.',
              'Spot C is the only place meeting both rules: 7 hours of sun (at least 6) and 1 flood monthly (at most 1). A floods too often (5), B lacks sun (3 h), and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn chỗ trồng ớt giả sử gồm giờ nắng mỗi ngày và lần ngập mỗi tháng: A 8, 5; B 3, 0; C 7, 1; D 5, 3.', 'Table of four made-up spots with daily sun hours and monthly floods: A 8, 5; B 3, 0; C 7, 1; D 5, 3.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống thực tế về theo dõi chim ăn ớt, so sánh trái đỏ với trái xanh và giữ an toàn cho thú nuôi. Mọi tình huống đều là giả sử.',
          'Three real-world situations on watching birds feed, comparing red and green pods, and keeping pets safe. All scenarios are made up.'),
        questions: [
          mc('b8ch-a1', 'real-world',
            q('Giả sử hai cây ớt giống nhau đầy trái chín; cây trái ngày nào chim cũng ăn, cây phải từ hôm ngoại treo dải giấy bạc lấp lánh thì không con nào đáp. Nghi gì và kiểm sao?',
              'Suppose two identical bushes hold ripe pods; birds feed on the left daily, yet after Grandma hung a shiny foil strip on the right none land. Suspect and test?'),
            [
              [q('Nghi cây phải hết trái chín; hái bỏ hết trái ở cây trái rồi đứng đếm chim 1 tuần', 'Suspect no ripe pods on the right; pick all pods off the left bush and count for 1 week'),
                q('Đề đã cho cả hai cây đều đầy trái chín. Hái trái cây trái đi có kiểm tra được vai trò dải giấy bạc không?', 'Both bushes already have ripe pods. Does picking pods off the left test the shiny foil strip?')],
              [q('Nghi dải giấy bạc làm trái bớt cay; cắt đôi 10 trái cây phải ngửi mùi thử 1 tuần', 'Suspect foil made pods less spicy; slice 10 right-bush pods and smell them for 1 week'),
                q('Chim có tránh ớt vì bớt cay không, và cắt trái ngửi mùi có kiểm được việc chim ngại đáp xuống cây phải không?', 'Would birds avoid milder pods, and does smelling slices test why birds stopped landing?')],
              [q('Nghi cây phải mọc hướng khác; bứng cả cây phải sang góc khác rồi vẫn giữ nguyên dải giấy bạc', 'Suspect the spot; dig up the right bush and move it elsewhere while keeping the foil strip on'),
                q('Nếu vẫn giữ nguyên dải giấy bạc mà lại đổi luôn vị trí cây thì con tách riêng được nguyên nhân không?', 'If you keep the foil on and also move the bush, can you tell which change mattered?')],
              [q('Nghi dải giấy bạc làm chim sợ; gỡ ra 1 tuần rồi treo lại 1 tuần, giữ nguyên, đếm chim cùng giờ', 'Foil scares birds; remove 1 week then hang back 1 week, count same hour'),
                q('Thay đổi đúng một yếu tố là gỡ rồi treo lại dải giấy bạc, đếm lượt chim cùng giờ sẽ kiểm chứng rõ ràng.', 'Removing and re-hanging only the foil strip while counting visits at the same hour tests the cause cleanly.'), true]
            ],
            q('Nghi dải giấy bạc lấp lánh làm chim sợ không dám đáp xuống. Muốn kiểm chắc, gỡ dải giấy bạc ra trong 1 tuần rồi treo lại 1 tuần, giữ nguyên mọi thứ khác và đếm số lượt chim mỗi ngày vào cùng khung giờ.',
              'Suspect the shiny foil strip scares birds away. To test reliably, remove it for 1 week then hang it back for 1 week, keeping everything else unchanged and counting bird visits at the same hour daily.'),
            { svg: figA1, alt: q('Ba khung trung tính: cây ớt trái có chim đậu, cây ớt phải treo dải giấy bạc và ô dấu hỏi nghi gì, kiểm sao.', 'Three neutral frames: left chilli bush with a bird, right bush with a silver strip, and a question mark box.') }),
          mc('b8ch-a2', 'real-world',
            q('Giả sử nhóm con muốn biết chim ngoài vườn chọn trái ớt đỏ hay trái ớt xanh nhiều hơn. So sánh theo cách nào công bằng nhất?',
              'Suppose your group wants to test if yard birds choose red or green chillies more often. Which comparison is the fairest?'),
            [
              [q('Đặt 20 trái đỏ ngoài sân nắng còn 20 trái xanh để trong góc hiên râm mát rồi đếm sau 1 ngày', 'Place 20 red pods in the sunny yard and 20 green pods on the shady porch, count after 1 day'),
                q('Đặt hai chỗ khác nhau thì chim có thể chọn vì thích chỗ đậu hơn là vì màu trái ớt không?', 'Putting trays in different places means birds might pick the safer perch rather than the colour—is that fair?')],
              [q('Đặt 20 trái đỏ và 20 trái xanh cùng giống, cỡ trên hai dĩa cạnh nhau, đổi chỗ mỗi ngày, đếm 6 ngày', '20 red and 20 green pods of same kind/size on twin dishes, swapped daily, 6 days'),
                q('Cùng giống, cùng cỡ, hai dĩa giống nhau đặt cạnh nhau và đổi vị trí mỗi ngày suốt 6 ngày loại trừ lệch vị trí.', 'Same variety and size on identical side-by-side dishes swapped daily for 6 days removes location bias.'), true],
              [q('Đặt 20 trái đỏ loại ớt hiểm nhỏ và 20 trái xanh loại ớt sừng to trên cùng một cái dĩa lớn', 'Put 20 tiny red bird’s-eye pods and 20 large green horn pods on one big plate'),
                q('Hai loại ớt khác cỡ hẳn nhau thì chim bỏ trái xanh có thể do quá to không nuốt được chứ không phải do màu?', 'When sizes differ wildly, birds may skip green pods just because they are too big to swallow—is that fair?')],
              [q('Đặt đúng 1 trái đỏ và 1 trái xanh cạnh nhau, đứng sát bên quan sát trong 10 phút rồi chốt', 'Place just 1 red and 1 green pod side by side, stand right next to them for 10 min and decide'),
                q('Đứng sát bên dễ làm chim sợ, lại chỉ có 1 cặp trái trong 10 phút thì đã đủ chắc chắn chưa?', 'Standing right beside scares birds, and 1 pair for 10 minutes is far too small to be sure.')]
            ],
            q('Cần dùng 20 trái đỏ và 20 trái xanh cùng giống, cùng cỡ, đặt trên hai dĩa giống nhau cạnh nhau, mỗi ngày đổi chỗ hai dĩa để tránh thiên vị vị trí, rồi đếm số trái mất trong 6 ngày.',
              'Use 20 red and 20 green pods of the same kind and size on two identical side-by-side dishes, swap dish positions each day to prevent spot bias, and count missing pods over 6 days.'),
            { svg: figA2, alt: q('Ba khung trung tính: hai trái ớt đỏ, hai trái ớt xanh và ô dấu hỏi cách so sánh công bằng.', 'Three neutral frames: two red chillies, two green chillies, and a question mark box asking how to compare fairly.') }),
          {
            id: 'b8ch-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ nói: “Vậy em đút trái ớt cho con chó nhà mình ăn thử coi nó có thấy cay không!” Con trả lời em thế nào?',
              'Your younger sibling says: “Then I will feed a chilli to our dog to see if it feels the burn!” What do you say?'),
            figure: { svg: figA3, alt: q('Trái ớt đỏ chỉ mũi tên đen sang ô dấu hỏi xem có nên đút ớt cho chó ăn thử không.', 'A red chilli points via a black arrow to a question mark box asking whether to feed chilli to a dog.') },
            points: [
              q('Ngăn ngay: chó là thú có vú nên cũng bị đau rát như người, không thử trên con vật.', 'Stop them: dogs are mammals and feel painful burn like us; never test on animals.'),
              q('Muốn biết thì hỏi người lớn hoặc đọc sách khoa học thay vì làm đau thú nuôi.', 'Read science books or ask adults instead of hurting a pet.'),
              q('Cầm ớt xong phải rửa tay ngay bằng xà phòng và không dụi mắt.', 'Wash hands right away with soap after touching chillies and never rub eyes.')
            ],
            model: q('Đừng làm vậy em ơi! Chó là thú có vú giống người nên ăn ớt sẽ bị đau rát miệng và khó chịu lắm, mình không thử lên con vật đâu. Muốn biết loài nào ăn được thì hỏi người lớn hay coi sách. Cầm ớt xong em rửa tay xà phòng ngay, đừng dụi mắt nhé!',
              'Please do not! Dogs are mammals like us, so chillies cause painful burning; we never test on animals. Ask adults or check science books instead. Go wash your hands with soap right now and do not rub your eyes!'),
            explain: q('Câu trả lời tốt ngăn em ngay và nêu đủ ba ý: chó là thú có vú nên cũng bị đau rát và không thử nghiệm gây đau lên con vật; muốn biết thì hỏi người lớn hoặc xem sách; cầm ớt xong rửa tay xà phòng, không dụi mắt.',
              'A strong reply stops them at once and covers three points: dogs are mammals that feel pain so never test on animals, ask adults or check books instead, and wash hands with soap without rubbing eyes.')
          }
        ],
        mission: q('Chọn một cây có trái gần nhà (ớt, trứng cá, ổi hay cây khác); đứng xa quan sát 10 phút mỗi ngày trong 4 ngày, không ăn ớt và không đụng phân chim. Kẻ bảng ghi con gì tới ăn, nó nuốt nguyên trái hay mổ từng miếng, rồi viết 2 câu: con nào dễ mang hạt đi xa, và 4 ngày đã đủ nói chắc chưa.',
          'Pick a fruiting tree or bush near home (chilli, calabura, guava or another); watch from a distance 10 minutes daily for 4 days without eating chillies or touching droppings. Table which animals visit and whether they swallow whole or peck pieces, then write 2 sentences: which spreads seeds farthest, and whether 4 days is enough to be sure.')
      },
      review: {
        cards: [
          { id: 'b8ch-r1', front: q('Vì sao con cắn trái ớt thấy cay rát mà chim nhỏ ăn nguyên trái vẫn tỉnh bơ?', 'Why do chillies burn our mouths while small birds swallow them calmly?'),
            back: q('Chất cay capsaicin bật bộ phận báo nóng ở miệng người và chuột; bộ phận này ở chim có hình dạng khác nên chất cay hầu như không bật được.', 'Capsaicin triggers heat sensors in humans and mice; in birds the sensor shape differs so capsaicin barely triggers it.') },
          { id: 'b8ch-r2', front: q('Trái ớt cay có nhiệt độ cao hơn không khí xung quanh không?', 'Is a hot chilli warmer than the air around it?'),
            back: q('Không. Trái ớt có nhiệt độ bằng môi trường xung quanh; cảm giác nóng rát chỉ do chất cay bật bộ phận báo nóng trên dây thần kinh.', 'No. A chilli is at room temperature; the burning feeling happens only because capsaicin triggers heat sensors on nerves.') },
          { id: 'b8ch-r3', front: q('Hai con số có nguồn từ nghiên cứu ở Arizona và Bolivia cho biết điều gì?', 'What do the sourced field studies from Arizona and Bolivia show?'),
            back: q('Quay 146 giờ ở Arizona: ban ngày chỉ chim ăn ớt, 1 loài chim mỏ cong lấy 72% số trái; ở Bolivia, hạt qua bụng chim bớt 31% lượng nấm bám.', 'In 146 hours in Arizona, only birds ate pods by day with 1 species taking 72%; in Bolivia, bird-passed seeds had 31% less fungus.') },
          { id: 'b8ch-r4', front: q('Vì sao hạt ớt đi qua bụng chim vẫn còn nguyên còn chuột ăn lại hay làm hỏng hạt?', 'Why do chilli seeds survive passing through birds while mice ruin them?'),
            back: q('Chim không có răng nên nuốt nguyên trái ớt hiểm, hạt không bị nghiền; còn chuột có răng nhai nát hạt nên hạt khó nảy mầm.', 'Toothless birds swallow small pods whole so seeds stay intact, whereas mice chew and crush seeds so they cannot sprout.') },
          { id: 'b8ch-r5', front: q('Cần giữ quy tắc an toàn nào khi tiếp xúc trái ớt và quan sát chim ngoài vườn?', 'What safety rules apply when handling chillies and watching garden birds?'),
            back: q('Cầm ớt xong rửa tay xà phòng, đừng dụi mắt; lỡ dính mắt: rửa nước sạch, báo người lớn; không đút ớt cho chó mèo; không chạm vô phân chim.', 'Wash hands with soap after touching chillies and do not rub eyes; if some gets in, rinse with clean water and tell an adult; never feed chillies to pets; never touch bird droppings.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
