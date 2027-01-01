/* Lesson: c8-firefly — Đom đóm sáng cả đêm, sao bụng không nóng? /
 * Why does a firefly glow all night without getting hot?:
 * vì sao trong các đốt cuối bụng đom đóm có chất phát sáng (luciferin) phản ứng với oxygen nhờ
 * enzyme của con vật làm chất xúc tác, tạo chất mới và toả năng lượng; khác với đốt nến toả chủ
 * yếu là nhiệt hay bóng đèn sợi đốt dùng dòng điện nung nóng dây tóc mà không tạo chất mới, phản
 * ứng ở đom đóm chuyển phần đáng kể năng lượng thành ánh sáng và rất ít nhiệt (ánh sáng lạnh);
 * vì sao con số "gần 100%" cũ đã được đo lại khoảng 41 trên 100 phân tử phản ứng tạo ánh sáng;
 * vì sao que phát sáng cũng là phản ứng hoá học của hai dung dịch trộn nhau (chất khác đom đóm),
 * để lạnh phản ứng chậm nên sáng yếu mà lâu tắt, để ấm sáng mạnh mà mau tắt; vì sao đom đóm chớp
 * tắt bằng cách điều khiển lượng oxygen để tìm bạn cùng loài và cảnh báo kẻ săn; đọc bảng nguồn
 * sáng, tính phần năng lượng thành nhiệt, chọn cách bảo quản que, cách ngắm đom đóm và an toàn
 * quanh que phát sáng (bài mở rộng của phần Phản ứng hoá học, năng lượng trong phản ứng, KHTN 8).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-27; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Ando và cộng sự 2008, Nature Photonics,
 *   https://www.nature.com/articles/nphoton.2007.251 [trích]:
 *   đo lại hiệu suất khoảng 41%, thấp hơn hẳn con số 88% cũ.
 * - Schramm và Weiß 2024, ChemBioChem,
 *   https://chemistry-europe.onlinelibrary.wiley.com/doi/10.1002/cbic.202400106 [trích]:
 *   "ánh sáng lạnh"; không phản ứng nào đạt 100%; hiệu quả hơn đèn sợi đốt rất nhiều; chất phát
 *   sáng phản ứng với oxygen có enzyme xúc tác.
 * - Bảo tàng Lịch sử tự nhiên Cleveland 26/06/2026,
 *   https://www.cmnh.org/learn/science-blog/2026/06/26/why-do-fireflies-glow [trích]:
 *   luciferin, oxygen, enzyme ở bụng; hầu như không có nhiệt; chớp để tìm bạn cùng loài.
 * - Tsai và cộng sự 2014, Physical Review Letters,
 *   https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.113.258103 [trích]:
 *   chớp sáng nhờ chuyển oxygen sang cơ quan phát sáng.
 * - Trimmer và cộng sự 2001, Science,
 *   https://www.science.org/doi/10.1126/science.1059833 [trích]:
 *   không có oxygen thì đom đóm không sáng, có lại oxygen thì sáng.
 * - VnExpress 18/12/2014,
 *   https://vnexpress.net/ly-giai-kha-nang-phat-sang-trong-dem-cua-dom-dom-3122382.html [trích]:
 *   ống khí nhỏ dẫn oxygen tới tế bào sáng.
 * - VietnamPlus 26/05/2025,
 *   https://www.vietnamplus.vn/ngam-vu-dieu-anh-sang-dep-nhu-trong-co-tich-tai-vuon-quoc-gia-cuc-phuong-post1040651.vnp [trích]:
 *   Cúc Phương tháng 4–6, từ 19 đến 21 giờ; ưa nơi ẩm.
 * - Báo Pháp Luật 21/07/2024,
 *   https://baophapluat.vn/vuon-quoc-gia-cuc-phuong-noi-luu-giu-anh-sang-dieu-ky-cua-dom-dom-post519126.html [trích]:
 *   khách được nhắc hạn chế ánh sáng điện thoại.
 *
 * Lưu ý số liệu và phạm vi: phần que phát sáng (hai dung dịch trộn nhau, lạnh thì chạy chậm hơn)
 * là kiến thức chung. Chỉ dùng thuật ngữ lớp 8, nêu tên luciferin đúng một lần, không dạy ATP,
 * trạng thái kích thích hay hạt photon. Mọi con số đo nhiệt độ, phép tính năng lượng, bảng bốn
 * nguồn sáng và tình huống thử trong trò chơi 1, bài tập đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-firefly/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, ellipse = D.ellipse, rays = D.rays,
    tube = D.tube, firefly = D.firefly, glowStick = D.glowStick, bulb = D.bulb,
    candle = D.candle, thermo = D.thermo, o2Dot = D.o2Dot,
    checkMark = D.checkMark, crossMark = D.crossMark;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    LINE = '#334155', SURF = '#0284c7', MIST = '#e0f2fe', AMBER = '#d97706',
    ORANGE = '#ea580c', SLATE = '#64748b', GLOW = '#fde047', GLOW_SOFT = '#fef9c3',
    GLOW_LIME = '#bef264', NIGHT = '#1e293b', LEAF = '#166534';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (J|g|kg|L|mL|mm|cm|m|%|°C|giây|phút|giờ|ngày|tuần|tháng|năm)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (J|g|kg|L|mL|mm|cm|m|%|°C|seconds?|minutes?|hours?|days?|weeks?|months?|years?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, anchor) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || SURF, w || 5); }

  /* ---------- hook figure: firefly glowing on a night leaf -> thermometer with ? ---------- */
  var figHook = card(
    rect(22, 26, 162, 134, NIGHT, LINE, 2.2, 12) +
    ellipse(104, 128, 62, 18, LEAF, '#22c55e', 1.8) +
    firefly(94, 86, 15, true) +
    go(194, 94, 232, 94, AMBER, 5) +
    rect(244, 26, 134, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    thermo(278, 46, 82, 0.5, SLATE) +
    same(334, 102, '?', RED, 36) +
    lab(100, 198, 'đom đóm sáng', 'glowing bug', INK) +
    lab(300, 198, 'bụng nóng?', 'warm belly?', BLUE),
    240
  );

  /* ---------- learning chain 1: belly -> reaction -> cold vs heat -> filament bulb ---------- */
  var figBelly = card(
    firefly(84, 94, 17, true) +
    go(152, 94, 204, 94, AMBER, 5) +
    dot(288, 94, 58, '#fffbeb', AMBER) +
    dot(262, 76, 9, AMBER, INK) + dot(294, 68, 9, AMBER, INK) + dot(314, 96, 9, AMBER, INK) +
    dot(268, 114, 9, AMBER, INK) + dot(300, 120, 9, AMBER, INK) +
    dot(286, 94, 8, GREEN, INK) + dot(252, 98, 7, GREEN, INK) +
    lab(200, 198, 'chất phát sáng và enzyme', 'glow substance & enzyme', AMBER),
    240
  );

  var figReaction = card(
    rect(18, 36, 146, 120, '#fffbeb', AMBER, 2.2, 10) +
    dot(54, 72, 9, AMBER, INK) + dot(112, 74, 9, AMBER, INK) +
    dot(64, 120, 8, GREEN, INK) +
    o2Dot(114, 118) + o2Dot(84, 96) +
    go(174, 96, 224, 96, GREEN, 5) +
    rect(236, 36, 146, 120, GLOW_SOFT, GREEN, 2.2, 10) +
    rays(309, 96, 24, 42, 8, AMBER, 2.4) +
    dot(284, 82, 8, '#0d9488', INK) + dot(332, 82, 8, '#0d9488', INK) +
    dot(309, 116, 8, '#0d9488', INK) +
    lab(200, 198, 'gặp O₂ tạo chất mới, sáng', 'meets O₂: new matter, glow', GREEN),
    240
  );

  var figColdVsHeat = card(
    candle(68, 150, 26, 56, true) +
    path('M112,72 L176,72 M162,62 L176,72 L162,82', RED, 8, ' class="heat-candle" stroke-linecap="round" stroke-linejoin="round"') +
    path('M112,126 L146,126 M136,120 L146,126 L136,132', AMBER, 3, ' class="light-candle" stroke-linecap="round" stroke-linejoin="round"') +
    path('M200,18 V166', '#cbd5e1', 2) +
    firefly(250, 102, 14, true) +
    path('M306,72 L374,72 M360,62 L374,72 L360,82', GREEN, 8, ' class="light-firefly" stroke-linecap="round" stroke-linejoin="round"') +
    path('M306,126 L330,126 M320,120 L330,126 L320,132', RED, 3, ' class="heat-firefly" stroke-linecap="round" stroke-linejoin="round"') +
    lab(100, 198, 'nến: nóng', 'candle: hot', RED) +
    lab(300, 198, 'đom đóm: mát', 'firefly: cool', GREEN),
    240
  );

  var figBulb = card(
    rect(26, 72, 54, 48, '#e2e8f0', LINE, 2.2, 6) +
    rect(80, 86, 8, 20, LINE, null, 0, 2) +
    path('M44,96 H62 M53,87 V105', RED, 2.6, ' stroke-linecap="round"') +
    go(102, 96, 150, 96, ORANGE, 5) +
    bulb(212, 86, 30, true) +
    thermo(320, 42, 90, 0.9, RED) +
    lab(200, 198, 'nung dây tóc nóng đỏ', 'wire heated red-hot', RED),
    240
  );

  /* ---------- learning chain 2: glow stick mixing -> cooler runs slower ---------- */
  var figGlowStick = card(
    glowStick(24, 76, 128, 36, false, false) +
    go(166, 94, 218, 94, GREEN, 5) +
    glowStick(236, 76, 134, 36, true, true) +
    lab(200, 198, 'bẻ vỡ ống: hai chất trộn', 'snap tube: liquids mix', GREEN),
    240
  );

  var figRateGlow = card(
    rect(22, 34, 156, 122, MIST, SURF, 2.2, 10) +
    thermo(50, 52, 74, 0.25, BLUE) +
    glowStick(78, 80, 82, 28, false, true) +
    path('M200,18 V166', '#cbd5e1', 2) +
    rect(222, 34, 156, 122, '#ffedd5', ORANGE, 2.2, 10) +
    thermo(250, 52, 74, 0.78, RED) +
    glowStick(278, 80, 82, 28, true, true) +
    lab(100, 198, 'lạnh: chậm', 'cool: slow', BLUE) +
    lab(300, 198, 'ấm: nhanh', 'warm: fast', ORANGE),
    240
  );

  /* ---------- learning chain 3: O2 blinks -> purpose -> firefly & glow stick ---------- */
  var figBlinkO2 = card(
    o2Dot(46, 52) + o2Dot(76, 44) +
    go(64, 62, 92, 82, SURF, 4) +
    firefly(112, 108, 14, true) +
    path('M200,18 V166', '#cbd5e1', 2) +
    o2Dot(250, 50) +
    crossMark(276, 68, 7) +
    firefly(310, 108, 14, false) +
    lab(100, 198, 'đủ O₂: sáng', 'O₂ in: glow', GREEN) +
    lab(300, 198, 'bớt O₂: tối', 'less O₂: off', SLATE),
    240
  );

  var figPurpose = card(
    firefly(60, 72, 11, true) +
    firefly(132, 126, 11, true) +
    path('M92,88 L112,106', AMBER, 3, ' stroke-dasharray="5 4" stroke-linecap="round"') +
    path('M200,18 V166', '#cbd5e1', 2) +
    firefly(258, 104, 13, true) +
    ellipse(336, 98, 22, 14, '#cbd5e1', LINE, 2) +
    go(348, 76, 376, 50, RED, 4.5) +
    lab(100, 198, 'tìm bạn loài', 'find mates', GREEN) +
    lab(300, 198, 'doạ kẻ săn', 'warn foes', RED),
    240
  );

  var figBothCold = card(
    firefly(96, 94, 16, true) +
    path('M200,18 V166', '#cbd5e1', 2) +
    glowStick(234, 78, 132, 34, true, true) +
    lab(100, 198, 'đom đóm', 'firefly', GREEN) +
    lab(300, 198, 'que sáng', 'glow stick', BLUE),
    240
  );

  var figSafety = card(
    glowStick(34, 80, 118, 30, true, false) +
    crossMark(168, 56, 10) +
    '<polygon points="286,42 238,140 334,140" fill="#fef08a" stroke="' + RED + '" stroke-width="4" stroke-linejoin="round"/>' +
    path('M286,70 V104', RED, 5, ' stroke-linecap="round"') +
    dot(286, 120, 4.5, RED) +
    lab(200, 198, 'không cắt, cắn, đập que', 'do not cut or bite stick', RED),
    240
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    firefly(72, 74, 14, true) +
    go(132, 74, 166, 74, AMBER, 5) +
    glowStick(180, 58, 96, 30, true, true) +
    thermo(326, 34, 72, 0.25, BLUE) +
    path('M20,136 H380', '#cbd5e1', 2) +
    path('M200,144 V266', '#cbd5e1', 2) +
    lab(100, 174, 'sáng lạnh', 'cold light', GREEN) +
    lab(300, 174, 'O₂, xúc tác', 'O₂, catalyst', BLUE) +
    lab(100, 232, 'O₂ chớp tắt', 'O₂ blinks', AMBER) +
    lab(300, 232, 'không bẻ nát', 'never break', RED),
    274
  );

  /* ---------- question figures (NO answers shown, neutral frames!) ---------- */
  var figC1 = card(
    rect(14, 36, 112, 124, '#ffffff', SLATE, 2.2, 10) +
    firefly(52, 72, 9, true) +
    thermo(104, 48, 52, 0.25, BLUE) +
    same(70, 142, '26 °C', BLUE, 21) +
    rect(138, 36, 124, 124, '#ffffff', SLATE, 2.2, 10) +
    bulb(180, 70, 15, true) +
    thermo(238, 48, 52, 0.9, RED) +
    same(200, 142, '>100 °C', RED, 21) +
    rect(274, 36, 112, 124, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 110, '?', RED, 36) +
    lab(200, 198, '26 °C và trên 100 °C: sao?', '26 °C vs over 100 °C: why?', BLUE),
    244
  );

  var figC2 = card(
    glowStick(28, 76, 134, 34, true, true) +
    go(178, 94, 224, 94, SURF, 5) +
    rect(240, 40, 126, 108, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(303, 108, '?', RED, 36) +
    lab(200, 198, 'giữ sáng tới tối mai?', 'keep glowing tomorrow?', BLUE),
    240
  );

  var figP1 = card(
    rect(20, 38, 122, 114, '#ffffff', SLATE, 2.2, 10) +
    path('M56,126 L108,64', BLUE, 4, ' stroke-linecap="round"') +
    go(36, 68, 74, 92, AMBER, 3.5) +
    go(84, 96, 120, 124, AMBER, 3.5) +
    rect(152, 38, 116, 114, NIGHT, SLATE, 2.2, 10) +
    firefly(204, 95, 13, true) +
    rect(278, 38, 102, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(329, 108, '?', RED, 36) +
    lab(200, 198, 'phản ứng hay phản chiếu?', 'reaction or reflection?', BLUE),
    240
  );

  var figP2 = card(
    rect(18, 42, 108, 110, '#ffffff', SLATE, 2.2, 10) +
    candle(72, 136, 24, 46, true) +
    rect(144, 42, 108, 110, '#ffffff', SLATE, 2.2, 10) +
    firefly(194, 96, 13, true) +
    rect(270, 42, 112, 110, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(326, 108, '?', RED, 36) +
    lab(200, 198, 'bụng đang cháy: sai đâu?', 'smouldering: what error?', RED),
    244
  );

  var figP3 = card(
    rect(22, 36, 166, 118, '#f8fafc', LINE, 2.4, 10) +
    tube(44, 54, 40, 86, '#e2e8f0', 0) +
    same(140, 102, '0 O₂', RED, 22) +
    go(198, 95, 242, 95, SURF, 5) +
    o2Dot(220, 72) +
    rect(254, 40, 122, 110, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(315, 108, '?', RED, 36) +
    lab(200, 198, 'thêm không khí thì sao?', 'what when air enters?', RED),
    244
  );

  var figP4 = card(
    bulb(60, 50, 18, true) +
    rect(108, 22, 276, 56, '#ffedd5', ORANGE, 2, 10) +
    lab(246, 45, 'đèn sợi: 40 J, 5%', 'bulb: 40 J, 5%', ORANGE) +
    firefly(56, 120, 12, true) +
    rect(108, 92, 276, 56, '#e0f2fe', SURF, 2, 10) +
    lab(246, 115, 'nguồn lạnh: 40%', 'cold light: 40%', BLUE) +
    lab(200, 200, 'nguồn lạnh toả ? J nhiệt', 'cold light: ? J of heat', RED),
    248
  );

  var figP5 = card(
    firefly(44, 34, 9, false) +
    firefly(356, 34, 9, false) +
    rect(17, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(44, 108, '1', BLUE, 26) +
    go(74, 99, 92, 99, LINE, 4) +
    rect(95, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(122, 108, '2', BLUE, 26) +
    go(152, 99, 170, 99, LINE, 4) +
    rect(173, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(200, 108, '3', BLUE, 26) +
    go(230, 99, 248, 99, LINE, 4) +
    rect(251, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(278, 108, '4', BLUE, 26) +
    go(308, 99, 326, 99, LINE, 4) +
    rect(329, 70, 54, 58, '#dbeafe', BLUE, 3, 10) + same(356, 108, '5', BLUE, 26),
    190
  );

  var figP6 = card(
    rect(8, 10, 44, 56, '#e0f2fe', SURF, 2, 8) + same(30, 46, '#', BLUE, 22) +
    rect(56, 10, 74, 56, '#e0f2fe', SURF, 2, 8) + same(93, 46, '°C', BLUE, 22) +
    rect(134, 10, 128, 56, '#e0f2fe', SURF, 2, 8) + lab(198, 33, 'Chất mới', 'New', BLUE) +
    rect(266, 10, 126, 56, '#e0f2fe', SURF, 2, 8) + lab(329, 33, 'Dây điện', 'Wire', BLUE) +

    rect(8, 72, 44, 56, '#ffffff', SLATE, 2, 8, ' class="src-row"') + same(30, 108, 'A', INK, 22) +
    rect(56, 72, 74, 56, '#ffffff', SLATE, 2, 8) + same(93, 108, '27', INK, 22) +
    rect(134, 72, 128, 56, '#ffffff', SLATE, 2, 8) + lab(198, 95, 'Có', 'Yes', INK) +
    rect(266, 72, 126, 56, '#ffffff', SLATE, 2, 8) + lab(329, 95, 'Không', 'No', INK) +

    rect(8, 134, 44, 56, '#ffffff', SLATE, 2, 8, ' class="src-row"') + same(30, 170, 'B', INK, 22) +
    rect(56, 134, 74, 56, '#ffffff', SLATE, 2, 8) + same(93, 170, '300', INK, 22) +
    rect(134, 134, 128, 56, '#ffffff', SLATE, 2, 8) + lab(198, 157, 'Có', 'Yes', INK) +
    rect(266, 134, 126, 56, '#ffffff', SLATE, 2, 8) + lab(329, 157, 'Không', 'No', INK) +

    rect(8, 196, 44, 56, '#ffffff', SLATE, 2, 8, ' class="src-row"') + same(30, 232, 'C', INK, 22) +
    rect(56, 196, 74, 56, '#ffffff', SLATE, 2, 8) + same(93, 232, '34', INK, 22) +
    rect(134, 196, 128, 56, '#ffffff', SLATE, 2, 8) + lab(198, 219, 'Không', 'No', INK) +
    rect(266, 196, 126, 56, '#ffffff', SLATE, 2, 8) + lab(329, 219, 'Có', 'Yes', INK) +

    rect(8, 258, 44, 56, '#ffffff', SLATE, 2, 8, ' class="src-row"') + same(30, 294, 'D', INK, 22) +
    rect(56, 258, 74, 56, '#ffffff', SLATE, 2, 8) + same(93, 294, '28', INK, 22) +
    rect(134, 258, 128, 56, '#ffffff', SLATE, 2, 8) + lab(198, 281, 'Không', 'No', INK) +
    rect(266, 258, 126, 56, '#ffffff', SLATE, 2, 8) + lab(329, 281, 'Không', 'No', INK) +

    lab(200, 344, 'nguồn nào là que sáng?', 'which is a glow stick?', RED),
    384
  );

  var figA1 = card(
    rect(18, 42, 108, 110, '#ffffff', SLATE, 2.2, 10) +
    path('M32,54 L26,142', '#94a3b8', 3, ' stroke-linecap="round"') +
    candle(78, 138, 22, 46, true) +
    rect(144, 42, 108, 110, '#ffffff', SLATE, 2.2, 10) +
    path('M158,54 L152,142', '#94a3b8', 3, ' stroke-linecap="round"') +
    glowStick(170, 86, 70, 22, true, true) +
    rect(270, 42, 112, 110, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(326, 108, '?', RED, 36) +
    lab(100, 198, 'nến sát vải', 'candle near', INK) +
    lab(300, 198, 'que an toàn?', 'stick safer?', BLUE),
    244
  );

  var figA2 = card(
    rect(28, 38, 148, 114, NIGHT, SLATE, 2.2, 10) +
    '<polygon points="68,54 44,136 92,136" fill="' + LEAF + '"/>' +
    '<polygon points="128,62 102,136 154,136" fill="' + LEAF + '"/>' +
    dot(64, 86, 4.5, GLOW_LIME) + dot(102, 74, 4, GLOW) +
    dot(132, 98, 4.5, GLOW_LIME) + dot(88, 116, 4, GLOW) +
    go(190, 96, 236, 96, SURF, 5) +
    rect(252, 42, 118, 108, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(311, 108, '?', RED, 36) +
    lab(200, 198, 'ngắm đom đóm cách nào?', 'how to watch fireflies?', BLUE),
    244
  );

  var figA3 = card(
    rect(28, 36, 86, 110, MIST, SLATE, 2.2, 8) +
    path('M28,74 H114', SLATE, 2) +
    glowStick(42, 96, 58, 20, true, true) +
    go(128, 92, 168, 92, SURF, 5) +
    rect(180, 46, 84, 92, '#ffffff', SLATE, 2.2, 10) +
    glowStick(194, 82, 56, 20, true, true) +
    go(274, 92, 304, 92, LINE, 5) +
    rect(314, 46, 68, 92, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(348, 106, '?', RED, 34) +
    lab(200, 186, 'cái lạnh nạp thêm sáng?', 'cold recharges light?', BLUE),
    232
  );

  var altReaction = q('Bên trái là chất phát sáng, oxygen và enzyme; mũi tên sang bên phải tạo chất mới kèm ánh sáng.',
    'On the left are light-making substance, oxygen, and enzyme; an arrow leads to new matter and glow on the right.');
  var altColdVsHeat = q('Bên trái là ngọn nến với mũi tên nhiệt đỏ lớn và mũi tên sáng nhỏ. Bên phải là đom đóm với mũi tên sáng lớn và mũi tên nhiệt rất nhỏ.',
    'On the left, a candle has a large red heat arrow and small light arrow. On the right, a firefly has a large light arrow and tiny heat arrow.');
  var altBlinkO2 = q('Bên trái nhiều oxygen đi vào làm đom đóm sáng; bên phải bớt oxygen nên bụng đom đóm tối lại.',
    'On the left, more oxygen enters so the firefly glows; on the right, less oxygen turns its belly dark.');
  var altSafety = q('Que phát sáng có dấu gạch chéo đỏ đặt cạnh biển tam giác cảnh báo nhắc không cắt, cắn hay đập vỡ que.',
    'A glow stick beside a red cross and yellow warning triangle reminding never to cut, bite, or break it.');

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
    id: 'c8-firefly',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng hoá học lớp 8. Đom đóm sáng cả đêm, sao bụng không nóng bỏng như bóng đèn?',
      'Grade 8 chemistry extension. Why can a firefly glow all night without getting hot like a bulb?'),
    terms: [
      q('ánh sáng lạnh', 'cold light'),
      q('chất phát sáng', 'light-making substance'),
      q('enzyme xúc tác', 'enzyme catalyst'),
      q('phản ứng toả năng lượng', 'energy-releasing reaction'),
      q('que phát sáng', 'glow stick')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'TAVISA', verified: '2026-12-27', title: q('Tại sao đom đóm phát sáng?', 'Why do fireflies glow? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=ofVXXMjx37k' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Đom đóm tạo ánh sáng thế nào? (tiếng Anh)', 'How do fireflies create light?'), url: 'https://www.youtube.com/watch?v=XsFP8fpuQR4' }
    ],
    steps: {
      hook: {
        scenario: q('Đêm đầu hè, một con đom đóm bay vào sân nhà rồi đậu trên lá cây trước mặt con. Cuối bụng nó chớp sáng xanh vàng rõ rệt trong bóng tối.',
          'On an early summer night, a firefly flies into the yard and lands on a leaf right in front of you. The tip of its belly blinks bright yellow-green in the dark.'),
        prompt: q('Nếu đo nhiệt độ chỗ bụng đang sáng của đom đóm, con đoán kết quả thế nào?',
          'If you measured the temperature of the glowing belly, what would you expect to find?'),
        figure: { svg: figHook, alt: q('Con đom đóm đậu trên lá cây ban đêm với bụng phát sáng, mũi tên chỉ sang nhiệt kế kèm dấu hỏi.',
          'A firefly perches on a leaf at night with a glowing belly, pointing to a thermometer and a question mark.') },
        options: [
          { text: q('Nóng rát như đầu que diêm vừa quẹt hay dây tóc bóng đèn', 'Burning hot like a lit match head or a glowing bulb filament') },
          { text: q('Mát gần bằng không khí quanh đó, không hề nóng rát', 'Cool like the air around it, not hot at all') },
          { text: q('Ấm nóng như cục pin nhỏ đang chạy hết cỡ trong đèn pin', 'Very warm like a small battery running hard inside a torch') }
        ],
        answer: 1,
        reveal: q('Bụng đom đóm vẫn mát gần bằng không khí quanh đó, nên người ta gọi đó là **ánh sáng lạnh**. Chớp sáng cả đêm mà con vật không hề bị bỏng, khác hẳn bóng đèn sợi đốt nóng rát. Chuyện gì xảy ra bên trong bụng đom đóm để sáng mà không nóng?',
          'A firefly’s belly stays about as cool as the surrounding air, so people call this **cold light**. It blinks all night without burning itself, unlike a scalding filament bulb. What happens inside a firefly’s belly to make light without getting hot?')
      },
      explore: {
        intro: q('Mọi ống thử ở trò 1 đều là giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All test tubes in Game 1 are made up. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'c8-firefly/lab',
        tasks: [
          { id: 'c8ff-t1', auto: true, text: q('Mở Ống nghiệm sáng hơn hay yếu hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Brighter or dimmer tube? Get 4 cases right on the first guess.') },
          { id: 'c8ff-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue tell you? Get 4 cases right on the first guess.') },
          { id: 'c8ff-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: bóng đèn sợi đốt phát sáng khác gì với cách bụng đom đóm phát sáng?', 'Answer for yourself, then tick: how does a filament bulb making light differ from a firefly’s belly?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Ánh sáng trong bụng đom đóm từ đâu ra?', 'Where does a firefly’s glow come from?'),
            items: [
              { svg: figBelly, alt: q('Đom đóm có mũi tên phóng to phần cuối bụng chứa chất phát sáng màu vàng và enzyme màu xanh.', 'A firefly with an arrow magnifying its tail to show amber light-making substance and green enzyme dots.'),
                text: q('Cuối bụng đom đóm có chất phát sáng (tên khoa học luciferin) và enzyme do cơ thể tạo ra.', 'A firefly’s tail holds a light-making substance (called luciferin) and an enzyme made by its body.') },
              { svg: figReaction, alt: altReaction,
                text: q('Chất phát sáng phản ứng với oxygen, có enzyme làm chất xúc tác, tạo chất mới và toả năng lượng.', 'That substance reacts with oxygen, helped by an enzyme catalyst, making new matter and releasing energy.') },
              { svg: figColdVsHeat, alt: altColdVsHeat,
                text: q('Nến cháy toả chủ yếu là nhiệt; phản ứng ở đom đóm lại đưa phần đáng kể thẳng thành ánh sáng.', 'A burning candle releases mostly heat, whereas a firefly’s reaction turns a far larger share straight into light.') },
              { svg: figBulb, alt: q('Nguồn điện nối bóng đèn sợi đốt đang sáng rực kèm nhiệt kế lên rất cao.', 'A power source lights a filament bulb beside a thermometer reading very high.'),
                text: q('Bóng đèn sợi đốt không tạo chất mới: dòng điện nung dây tóc thật nóng đỏ lên rồi mới phát sáng.', 'A filament bulb makes no new substance: electric current heats the metal wire red-hot before it glows.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8ff-c1', 'explain',
              q('Giả sử đo được bụng đom đóm đang sáng 26 °C, bằng không khí; bóng đèn sợi đốt nhỏ đang sáng trên 100 °C. Vì sao khác nhau vậy?',
                'Suppose a glowing firefly belly reads 26 °C, matching the air, while a lit small filament bulb reads over 100 °C. Why are they so different?'),
              [
                [q('Đom đóm quá nhỏ bé nên lượng nhiệt toả ra tản hết trước khi nhiệt kế đo kịp', 'A firefly is so tiny that all its heat escapes before any thermometer can sense it'),
                  q('Thử nghĩ tới tàn hương hay tia lửa nhỏ xíu: kích thước nhỏ có làm chúng hết nóng không?', 'Think of a tiny glowing spark: does being small stop it from feeling scorching hot?')],
                [q('Phản ứng ở bụng đom đóm ít sinh nhiệt, còn đèn phải nung dây nóng mới sáng', 'The belly reaction releases little heat, while the bulb heats its wire to glow'),
                  q('Cách tạo sáng khác hẳn nhau nên nhiệt độ lúc đang sáng cũng chênh lệch rất lớn.', 'The two ways of making light work completely differently, causing that wide temperature gap.'), true],
                [q('Lớp vỏ bụng đom đóm dày cách nhiệt nên bên ngoài mát dù bên trong rất nóng', 'The firefly’s thick outer shell traps heat inside so its surface feels cool'),
                  q('Nếu bên trong bụng nóng hơn 100 °C, tế bào sống và enzyme của con vật có chịu nổi không?', 'If the inside of its belly passed 100 °C, could living cells and enzymes survive?')],
                [q('Đom đóm chỉ phản chiếu ánh trăng nên mát, còn bóng đèn mới tự phát sáng', 'Fireflies only reflect moonlight so they stay cool, while bulbs make light'),
                  q('Đêm không trăng trong rừng tối om, đom đóm vẫn tự chớp sáng được đấy.', 'Even on a moonless pitch-dark forest night, fireflies still blink on their own.')]
              ],
              q('Phản ứng ở bụng đom đóm chuyển phần đáng kể năng lượng thành ánh sáng và rất ít nhiệt nên gọi là ánh sáng lạnh. Bóng đèn sợi đốt lại phải nung dây tóc nóng rực mới sáng, nên nhiệt độ vượt 100 °C.',
                'A firefly’s reaction sends a large share of energy into light with very little heat, called cold light. A filament bulb must heat its wire red-hot to glow, pushing it past 100 °C.'),
              { svg: figC1, alt: q('Ba khung trung tính: đom đóm với nhiệt kế thấp 26 °C, bóng đèn sợi đốt với nhiệt kế cao trên 100 °C và khung dấu hỏi.', 'Three neutral frames: a firefly with a low 26 °C thermometer, a filament bulb above 100 °C, and a question mark box.') })
          },
          { type: 'callout', kind: 'myth', text: q('“Đom đóm đổi gần 100% năng lượng thành sáng”? Không. Đo mới cho thấy khoảng 41 trên 100 phân tử tạo sáng, vẫn hơn hẳn đèn sợi đốt.', '“Fireflies turn nearly 100% of energy into light”? No. Newer measurements find about 41 in 100 reacting molecules emit light—still far above filament bulbs.') },
          {
            type: 'chain',
            title: q('Que phát sáng và tốc độ phản ứng', 'Glow sticks and reaction speed'),
            items: [
              { svg: figGlowStick, alt: q('Bên trái là que phát sáng còn nguyên ống nhỏ bên trong; mũi tên sang bên phải là que sau khi bẻ sáng rực.', 'On the left, an unbroken glow stick with its inner tube intact; an arrow leads to a snapped glowing stick on the right.'),
                text: q('Que phát sáng có ống mỏng ngăn hai dung dịch. Bẻ vỡ ống, hai chất trộn nhau và phản ứng phát sáng.', 'A glow stick holds a thin tube separating two liquids. Bending breaks the tube so they mix and react to glow.') },
              { svg: figRateGlow, alt: q('Bên trái nhiệt kế thấp, que sáng yếu và chậm; bên phải nhiệt kế cao hơn, que sáng mạnh và nhanh hơn.', 'On the left with a low thermometer, the stick runs slowly; on the right with a higher thermometer, it glows brighter and faster.'),
                text: q('Khi nhiệt độ thấp, phản ứng chạy chậm lại nên chất trong que dùng hết chậm hơn; chỗ ấm thì ngược lại.', 'At lower temperatures, the reaction slows so the chemicals run out more slowly; warmer places do the opposite.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8ff-c2', 'real-world',
              q('Con vừa bẻ sáng một que phát sáng nhưng muốn tối mai que vẫn còn sáng tiếp. Con nên làm cách nào dưới đây?',
                'You just snapped a glow stick, yet you want it to keep glowing tomorrow night. Which of these should you do?'),
              [
                [q('Bọc túi kín rồi cất que vào ngăn lạnh tủ lạnh', 'Wrap it tightly and store it in the cold fridge'),
                  q('Chỗ lạnh làm phản ứng chậm lại, nhờ vậy chất trong que giữ được tới tối hôm sau.', 'Cold air slows the reaction down, helping the chemicals last until the next night.'), true],
                [q('Ngâm vào nước ấm để giữ ánh sáng mạnh', 'Soak it in warm water to stay bright'),
                  q('Ở nước ấm, phản ứng chạy nhanh hơn. Lúc đó chất trong que sẽ lâu hết hay mau hết?', 'Warm water speeds the reaction up. Will the chemicals inside last longer or run out sooner?')],
                [q('Lắc thật mạnh liên tục để hai chất hoà đều với nhau', 'Shake it hard nonstop so both liquids stay well mixed'),
                  q('Hai chất đã trộn ngay sau khi bẻ. Lắc mạnh thêm có làm phản ứng chậm lại không?', 'Both liquids already mixed when snapped. Does shaking harder slow the reaction down?')],
                [q('Phơi nắng thật lâu để que nạp thêm ánh sáng mới', 'Leave it in the sun to recharge fresh light'),
                  q('Que phát sáng nhờ phản ứng giữa hai dung dịch bên trong, đâu có tích ánh nắng đâu.', 'A glow stick glows from a reaction inside, not by storing sunlight like a sticker.')]
              ],
              q('Để lạnh làm phản ứng hoá học trong que chậm hẳn lại: que sáng yếu đi nhưng giữ được chất lâu hơn. Hôm sau lấy ra chỗ ấm phòng, que lại sáng rõ hơn. (Nhớ bọc túi kín để que không chạm đồ ăn.)',
                'Chilling slows the chemical reaction down: the stick glows dimmer yet saves its reactants longer. Warming back to room air makes it brighten again. (Wrap it tightly away from food.)'),
              { svg: figC2, alt: q('Que phát sáng vừa bẻ chỉ mũi tên sang ô dấu hỏi hỏi cách giữ sáng tới tối mai.', 'A freshly snapped glow stick points to a question mark box asking how to keep it glowing tomorrow.') })
          },
          {
            type: 'chain',
            title: q('Đom đóm chớp tắt thế nào và để làm gì?', 'How and why do fireflies blink?'),
            items: [
              { svg: figBlinkO2, alt: altBlinkO2,
                text: q('Các ống khí nhỏ dẫn oxygen tới tế bào phát sáng. Đom đóm điều khiển lượng oxygen này để chớp tắt.', 'Tiny air tubes carry oxygen to the light cells. A firefly controls this oxygen flow to switch flashes on and off.') },
              { svg: figPurpose, alt: q('Bên trái hai con đom đóm phát tín hiệu tìm bạn; bên phải con vật săn mồi quay đi trước ánh sáng cảnh báo.', 'On the left, two fireflies signal to find mates; on the right, a predator turns away from the warning glow.'),
                text: q('Đom đóm phát sáng để gọi bạn cùng loài theo nhịp riêng, đồng thời cảnh báo kẻ săn rằng nó khó ăn.', 'Fireflies glow in species-specific rhythms to attract mates and to warn predators that they taste bad.') },
              { svg: figBothCold, alt: q('Bên trái là con đom đóm đang sáng; bên phải là que phát sáng, cả hai đều là nguồn ánh sáng lạnh.', 'On the left is a glowing firefly; on the right is a glow stick, both producing cold light.'),
                text: q('Que phát sáng dùng chất khác đom đóm, nhưng cả hai đều là phản ứng tạo ánh sáng lạnh, không cần pin.', 'Glow sticks use different chemicals from fireflies, yet both rely on chemical reactions for cold light without batteries.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('“Đom đóm phơi nắng ban ngày để tối phát sáng”? Sai. Chúng tự tạo ánh sáng nhờ phản ứng hoá học bên trong cơ thể, không tích nắng.', '“Fireflies soak up sunlight by day to glow at night”? No. They make light through a chemical reaction inside their body, not stored sun.') },
          { type: 'callout', kind: 'real', text: q('Ở Vườn quốc gia Cúc Phương, đom đóm xuất hiện nhiều vào tháng 4–6, từ 19 đến 21 giờ, ở những khu rừng ẩm.', 'In Cuc Phuong National Park, fireflies appear in large numbers from April to June, between 19:00 and 21:00, in damp forest areas.') },
          { type: 'callout', kind: 'model', text: q('Các phép tính và bảng so nguồn sáng trong bài dùng số giả sử đã làm tròn. Hiệu suất thật còn tuỳ loài đom đóm và loại đèn.', 'Calculations and comparison tables here use rounded, made-up figures. Real efficiency varies with firefly species and lamp type.') },
          { type: 'callout', kind: 'warning', text: q('Không cắt, cắn hay đập vỡ que phát sáng vì có mảnh thuỷ tinh, dung dịch gây rát. Dính miệng, mắt: rửa nước (mắt 15 phút), báo người lớn.', 'Never cut, bite, or smash a glow stick: it holds glass shards and stinging liquid. If any gets in the eyes or mouth, rinse with water and tell an adult at once; rinse eyes for 15 minutes.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ tóm tắt: đom đóm và que phát sáng cùng nhiệt kế thấp; ánh sáng lạnh nhờ oxygen và xúc tác, chớp tắt nhờ oxygen, không bẻ nát vỏ que.', 'Summary diagram: firefly, glow stick, and low thermometer; cold light via oxygen and catalyst, oxygen controls blinking, never break casing.') },
        keyPoints: [
          { svg: figReaction, alt: altReaction, text: q('Đom đóm sáng nhờ chất phát sáng gặp oxygen, có enzyme xúc tác.', 'Fireflies glow as a substance reacts with oxygen using an enzyme.') },
          { svg: figColdVsHeat, alt: altColdVsHeat, text: q('Phản ứng tạo ánh sáng lạnh, ít nhiệt hơn hẳn đèn sợi đốt.', 'This reaction gives cold light with far less heat than filament bulbs.') },
          { svg: figBlinkO2, alt: altBlinkO2, text: q('Đom đóm điều khiển oxygen để chớp tìm bạn và doạ kẻ săn.', 'Fireflies control oxygen to blink for mates and warn predators.') },
          { svg: figSafety, alt: altSafety, text: q('Que phát sáng là phản ứng hoá học; không cắt, cắn, đập vỡ.', 'Glow sticks work by chemical reaction; never cut, bite, or break them.') }
        ],
        links: [
          { lesson: 'c8-reactions', note: q('Phản ứng hoá học tạo ra chất mới, khác hẳn khi chỉ nung nóng dây kim loại hay phản chiếu sáng.', 'Chemical reactions form new matter, unlike merely heating a wire or reflecting light.') },
          { lesson: 'c8-reaction-rate', note: q('Enzyme làm chất xúc tác đẩy nhanh phản ứng ở đom đóm, còn nhiệt độ làm đổi tốc độ phản ứng trong que phát sáng.', 'Enzymes act as catalysts in fireflies, while temperature changes how fast the glow-stick reaction runs.') }
        ]
      },
      practice: {
        questions: [
          mc('c8ff-p1', 'connect',
            q('Nối với bài Phản ứng hoá học. Dấu hiệu nào cho thấy đom đóm sáng nhờ phản ứng hoá học chứ không như chiếc gương phản chiếu ánh đèn?',
              'Link to Chemical Reactions. Which observation shows a firefly glows from a chemical reaction rather than reflecting light like a mirror?'),
            [
              [q('Ánh sáng phát ra từ bụng đom đóm có màu xanh vàng nổi bật giữa trời đêm', 'The glow coming from a firefly’s belly looks bright yellow-green in the dark'),
                q('Một mảnh gương màu xanh vàng hắt đèn lên cũng có màu ấy. Màu sắc đã đủ kết luận chưa?', 'A yellow-green tinted mirror reflecting a lamp looks the same colour. Is colour alone enough?')],
              [q('Đom đóm thường bay chậm hơn nhiều côn trùng khác vào buổi tối', 'Fireflies often fly more slowly than other insects at night'),
                q('Tốc độ bay cho biết cách di chuyển của con vật, chứ đâu nói gì về cách tạo ra ánh sáng.', 'Flight speed tells you how it moves, not whether a new substance is making the light.')],
              [q('Trong hộp tối om không đèn, nó vẫn tự phát sáng nhờ biến đổi chất', 'In a pitch-dark box with no lamp, it still glows by changing matter'),
                q('Gương không tự tạo sáng trong tối om; tự phát sáng kèm biến đổi chất mới là phản ứng hoá học.', 'A mirror goes dark with no outside light; making its own light by changing matter signals a reaction.'), true],
              [q('Bụng đom đóm rất trơn nhẵn nên dễ hắt ánh sáng xung quanh về mắt người', 'A firefly’s smooth belly easily bounces surrounding light toward our eyes'),
                q('Nếu bụng chỉ hắt lại ánh sáng ngoài thì trong phòng tối hoàn toàn, bụng nó sẽ ra sao?', 'If its belly only bounced outside light, what would happen in a completely dark room?')]
            ],
            q('Gương chỉ phản chiếu ánh sáng sẵn có (hiện tượng vật lí), vào tối om là tắt ngay. Đom đóm tự tạo ánh sáng ngay trong bóng tối hoàn toàn vì có phản ứng hoá học biến chất phát sáng và oxygen thành chất mới.',
              'A mirror only reflects existing light (physical), turning dark in a pitch-black room. A firefly makes its own light even in total darkness because a chemical reaction turns reactants into new substances.'),
            { svg: figP1, alt: q('Ba khung trung tính: gương phản chiếu tia sáng, đom đóm tự sáng trong hộp tối và ô dấu hỏi.', 'Three neutral frames: a mirror reflecting a beam, a firefly glowing in a dark box, and a question mark box.') }),
          mc('c8ff-p2', 'find-error',
            q('Bạn Khoa nói: “Cứ thấy ánh sáng là đang có cháy, nên bụng đom đóm thật ra đang cháy âm ỉ bên trong.” Bạn Khoa sai ở chỗ nào?',
              'Khoa says: “Wherever there is light there must be burning, so a firefly’s belly is actually smouldering inside.” Where is Khoa wrong?'),
            [
              [q('Bụng đom đóm hoàn toàn không cần tới oxygen mà chỉ chạy bằng một viên pin nhỏ', 'A firefly’s belly needs no oxygen at all and simply runs on a tiny built-in cell'),
                q('Đom đóm vẫn cần oxygen cho phản ứng phát sáng, chỉ là cách toả năng lượng khác với cháy.', 'Fireflies still need oxygen for their reaction; what differs from burning is how energy comes out.')],
              [q('Cháy chỉ toả ra nhiệt nóng chứ không phát ra ánh sáng', 'Burning only gives off heat and never emits visible light'),
                q('Con nhìn ngọn nến hay bếp củi: khi cháy chúng có phát sáng không?', 'Think of a candle or wood fire: do they give off light when they burn?')],
              [q('Ban đêm sương lạnh ẩm ướt nên không có phản ứng nào toả năng lượng nổi', 'Cool damp night air stops any reaction from releasing energy at all'),
                q('Sương đêm không ngăn phản ứng trong bụng đom đóm; ngay cả que phát sáng dưới nước mát vẫn sáng.', 'Night dew does not stop the belly reaction; even a glow stick still shines under cool water.')],
              [q('Không phải cứ phát sáng là đang cháy; phản ứng ở đom đóm tạo sáng lạnh', 'Giving off light does not mean burning; a firefly makes cold light'),
                q('Phản ứng của đom đóm chuyển phần đáng kể năng lượng thành ánh sáng, rất ít nhiệt nên không phải cháy.', 'A firefly’s reaction turns a large share of energy into light with little heat, so nothing is burning.'), true]
            ],
            q('Cháy toả rất nhiều nhiệt và làm vật nóng rực. Phản ứng ở bụng đom đóm cũng cần oxygen nhưng toả năng lượng thành ánh sáng lạnh với rất ít nhiệt, nên tế bào con vật vẫn mát và an toàn.',
              'Burning releases intense heat and makes things scorching hot. A firefly’s reaction also uses oxygen yet releases cold light with very little heat, keeping its cells cool and safe.'),
            { svg: figP2, alt: q('Ba khung trung tính: ngọn nến đang cháy, con đom đóm phát sáng và ô dấu hỏi hỏi Khoa sai ở đâu.', 'Three neutral frames: a burning candle, a glowing firefly, and a question mark box asking where Khoa is wrong.') }),
          mc('c8ff-p3', 'what-if',
            q('Giả sử một ống nghiệm kín có đủ chất phát sáng và enzyme nhưng hoàn toàn không có oxygen. Lúc đầu ống thế nào, và khi mở cho không khí vào thì sao?',
              'Suppose a sealed tube holds enough light-making substance and enzyme, yet zero oxygen. How does it look at first, and what happens when air enters?'),
            [
              [q('Lúc đầu đã sáng rực sẵn, còn lúc cho không khí vào thì ánh sáng tắt hẳn', 'It glows brightly at first, then goes completely dark once air enters'),
                q('Thiếu một chất tham gia phản ứng thì ánh sáng có sinh ra được lúc đầu không?', 'Without one of the reacting substances, can the light appear at the start?')],
              [q('Lúc đầu tối hẳn; khi mở cho không khí có oxygen vào thì bừng sáng', 'It stays dark at first, then glows once air with oxygen enters'),
                q('Có đủ cả ba yếu tố — chất phát sáng, enzyme và oxygen — thì phản ứng mới chạy để phát sáng.', 'Only when all three—the substance, enzyme, and oxygen—meet can the reaction run and glow.'), true],
              [q('Cả trước và sau khi mở đều tối vì enzyme chỉ hoạt động bên trong bụng', 'It stays dark both before and after since enzymes only work inside bugs'),
                q('Miễn còn nguyên tính chất và đủ điều kiện, enzyme vẫn xúc tác được cả trong ống nghiệm.', 'As long as it stays undamaged in the right conditions, an enzyme still works in a tube.')],
              [q('Lúc đầu sáng mờ, thêm không khí vào vẫn mờ như cũ', 'It glows faintly at first and stays just as faint after'),
                q('Nếu lúc đầu hoàn toàn không có oxygen thì liệu ống đã sáng mờ được chưa?', 'With zero oxygen at the start, could the tube even glow faintly yet?')]
            ],
            q('Phản ứng phát sáng cần đồng thời chất phát sáng, oxygen và enzyme xúc tác. Thiếu oxygen ống sẽ tối hoàn toàn; khi không khí đưa oxygen vào, phản ứng xảy ra ngay làm ống bừng sáng.',
              'The glow reaction needs the light-making substance, oxygen, and enzyme together. Without oxygen the tube stays dark; once air supplies oxygen, the reaction starts and it lights up.'),
            { svg: figP3, alt: q('Hộp kín chứa ống nghiệm ghi 0 O₂ có mũi tên dẫn không khí vào sang ô dấu hỏi.', 'A sealed box holding a test tube labelled 0 O₂ has an arrow adding air toward a question mark box.') }),
          {
            id: 'c8ff-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử đèn sợi đốt mỗi giây dùng 40 J, chỉ 5% thành ánh sáng. Một nguồn sáng lạnh sáng đúng bằng thế, nhưng biến được 40% năng lượng thành ánh sáng. Mỗi giây nó toả mấy J nhiệt?',
              'Suppose a filament bulb uses 40 J per second, turning only 5% into light. A cold-light source gives the same light while turning 40% into light. How many J of heat does it release each second?'),
            figure: { svg: figP4, alt: q('Bóng đèn sợi đốt lớn hơn ghi 40 J và 5%; nguồn sáng lạnh ghi 40%; bên dưới hỏi toả bao nhiêu J nhiệt.', 'A larger filament bulb labelled 40 J and 5%; a cold-light source labelled 40%; below asks how many J of heat it releases.') },
            answer: 3, tolerance: 0, unit: q('J', 'J'),
            commonErrors: [
              { value: 38, feedback: q('38 J là nhiệt của đèn sợi đốt (95% của 40 J). Đề đang hỏi phần nhiệt của nguồn sáng lạnh đấy.', '38 J is the filament bulb’s heat (95% of 40 J). The question asks for the cold-light source’s heat.') },
              { value: 5, feedback: q('5 J là tổng năng lượng nguồn sáng lạnh dùng mỗi giây, gồm cả sáng lẫn nhiệt. Con đã trừ phần ánh sáng chưa?', '5 J is the total energy used each second, including light and heat. Did you subtract the light share?') },
              { value: 24, feedback: q('Con lấy 60% của 40 J rồi. Nguồn sáng lạnh có cần dùng tới 40 J mỗi giây như đèn sợi đốt không?', 'You took 60% of 40 J. Does the cold-light source need 40 J per second like the filament bulb?') }
            ],
            wrongFeedback: q('Con đã tìm lượng ánh sáng đèn sợi đốt phát ra mỗi giây, rồi tính tổng năng lượng nguồn sáng lạnh cần dùng chưa?', 'Have you found the light emitted each second, then the total energy the cold-light source uses?'),
            hint: q('Sau khi tính được tổng năng lượng nguồn sáng lạnh dùng mỗi giây, phần không thành ánh sáng sẽ thành gì?', 'Once you find the cold-light source’s total energy per second, what does the non-light share become?'),
            explain: q('Mỗi giây đèn sợi đốt phát 40 · 0,05 = 2 J ánh sáng. Để phát 2 J ánh sáng với hiệu suất 40%, nguồn sáng lạnh chỉ cần 2 : 0,4 = 5 J. Phần thành nhiệt là 5 − 2 = 3 J.',
              'Each second the bulb emits 40 · 0.05 = 2 J of light. To emit 2 J at 40% efficiency, the cold-light source needs only 2 / 0.4 = 5 J. The heat released is 5 − 2 = 3 J.')
          },
          {
            id: 'c8ff-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm bước diễn ra trong một lần chớp sáng rồi tắt của đom đóm theo đúng thứ tự.',
              'Put these five steps of one firefly flash, from start to dark again, in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô đánh số 1, 2, 3, 4, 5 nối mũi tên, phía trên ô 1 và ô 5 đều là con đom đóm đang tắt sáng.', 'Five boxes numbered 1, 2, 3, 4, 5 joined by arrows, with a dark firefly above box 1 and box 5.') },
            items: [
              { text: q('Tín hiệu từ hệ thần kinh truyền tới cơ quan phát sáng', 'A nerve signal reaches the light-making organ') },
              { text: q('Nhiều khí oxygen đi vào các tế bào phát sáng', 'More oxygen gas flows into the light cells') },
              { text: q('Chất phát sáng phản ứng với oxygen nhờ enzyme xúc tác', 'The light-making substance reacts with oxygen via an enzyme') },
              { text: q('Năng lượng từ phản ứng toả ra dưới dạng ánh sáng lạnh', 'Energy from the reaction comes out as cold light') },
              { text: q('Lượng oxygen tới tế bào giảm xuống làm bụng tối lại', 'Oxygen supply to the cells drops so the belly goes dark') }
            ],
            wrongFeedback: q('Con kiểm từng cặp bước: bước đứng trước đã mở đường cho bước đứng sau xảy ra chưa?', 'Check each pair of steps: does the earlier step trigger what happens in the next one?'),
            hint: q('Muốn phản ứng xảy ra thì cái gì phải tới tế bào sáng trước, và khi nào ánh sáng mới tắt?', 'For the reaction to start, what must reach the light cells first, and what stops the glow?'),
            explain: q('Hệ thần kinh gửi tín hiệu mở đường cho nhiều oxygen vào tế bào sáng. Khi đủ oxygen, chất phát sáng phản ứng nhờ enzyme và toả ánh sáng; khi oxygen bớt đi, phản ứng ngừng và bụng tối lại.',
              'A nerve signal lets more oxygen enter the light cells. With oxygen present, the substance reacts with enzyme help to emit light; when oxygen drops, the reaction stops and the belly goes dark.')
          },
          mc('c8ff-p6', 'real-world',
            q('Bảng ghi đặc điểm bốn nguồn sáng giả sử khi đang bật: nhiệt độ, có tạo chất mới không và có cần dây điện không. Nguồn nào có thể là que phát sáng?',
              'The table lists four made-up lit sources: temperature, whether new matter forms, and whether wires are needed. Which one could be a glow stick?'),
            [
              [q('Nguồn A: mát 27 °C, có chất mới và không cần dây điện', 'Source A: cool 27 °C, new matter, and needs no wires'),
                q('Que phát sáng tạo ánh sáng lạnh từ phản ứng hoá học nên mát, có chất mới và không dùng dây điện.', 'A glow stick gives cold light via a chemical reaction: cool, forming new matter, with no wires.'), true],
              [q('Nguồn B: nóng 300 °C, có tạo chất mới và không cần dây điện', 'Source B: hot 300 °C, forms new matter, and needs no wires'),
                q('Nguồn B có chất mới và không cần dây điện, nhưng nhìn cột nhiệt độ 300 °C xem có giống ánh sáng lạnh không?', 'Source B makes new matter with no wires, yet check its 300 °C temperature: is that cold light?')],
              [q('Nguồn C: mát 34 °C, không có chất mới nhưng có dây điện', 'Source C: cool 34 °C, no new matter, and needs wires'),
                q('Nguồn C khá mát, nhưng que phát sáng có cần dây điện và có tạo chất mới không?', 'Source C stays fairly cool, yet does a glow stick plug into wires or form new matter?')],
              [q('Nguồn D: mát 28 °C, không chất mới, không dây điện', 'Source D: cool 28 °C, no new matter, no wires'),
                q('Nguồn D mát và không cần dây điện, nhưng nhìn cột chất mới xem có phải phản ứng hoá học không?', 'Source D is cool with no wires, yet check the new-matter column: is it a chemical reaction?')]
            ],
            q('Que phát sáng chạy bằng phản ứng hoá học tạo ánh sáng lạnh, không cần điện. Nguồn B nóng 300 °C như ngọn nến; nguồn C cần điện và không có chất mới; nguồn D không tạo chất mới như miếng dạ quang. Chỉ nguồn A khớp cả ba cột.',
              'A glow stick uses a cold-light chemical reaction with no wires. Source B at 300 °C is hot like a candle; C uses wires with no new matter; D forms no new matter like a glow sticker. Only Source A fits all three columns.'),
            { svg: figP6, alt: q('Bảng bốn nguồn sáng: A 27 °C, có chất mới, không dây điện; B 300 °C, có chất mới, không dây điện; C 34 °C, không chất mới, có dây điện; D 28 °C, không chất mới, không dây điện.', 'Table of four sources: A 27 °C, new matter, no wire; B 300 °C, new matter, no wire; C 34 °C, no new matter, wire; D 28 °C, no new matter, no wire.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống thực tế với que phát sáng và chuyến đi ngắm đom đóm. Các tình huống và tên người đều là giả sử.',
          'Three real-life situations with glow sticks and watching fireflies. All situations and names are made up.'),
        questions: [
          mc('c8ff-a1', 'real-world',
            q('Đi cắm trại ban đêm, nhóm bạn cần nguồn sáng nhỏ đặt sát vách lều vải mỏng. Vì sao chọn que phát sáng an toàn hơn cây nến?',
              'Camping at night, friends need a small light right beside a thin fabric tent wall. Why is a glow stick safer than a candle?'),
            [
              [q('Que phát sáng luôn chiếu sáng rộng khắp cả khu trại nên chẳng lo tối góc lều', 'A glow stick always lights up the entire campsite so no tent corner stays dark'),
                q('Que phát sáng thật ra chỉ sáng dịu gần quanh nó; điều làm nó an toàn bên vải lều đâu phải độ sáng xa.', 'A glow stick only glows softly nearby; reaching far is not what keeps tent fabric safe.')],
              [q('Que phát sáng dùng pin yếu nên không nóng', 'A glow stick uses a weak battery so it stays cool'),
                q('Que phát sáng có dùng pin không, hay tạo sáng bằng cách khác?', 'Does a glow stick use a battery, or does it make light another way?')],
              [q('Que tạo ánh sáng lạnh, không ngọn lửa và ít nhiệt nên khó làm cháy vải', 'It gives cold light with no flame and little heat, so fabric will not ignite'),
                q('Không có ngọn lửa trần và nhiệt toả ra rất thấp giúp tránh làm bén cháy vách lều mỏng.', 'Having no open flame and very little heat avoids setting thin tent fabric alight.'), true],
              [q('Cây nến không có phản ứng hoá học nhưng lại dễ tắt khi có gió thổi nhẹ', 'A candle has no chemical reaction yet easily blows out in a light breeze'),
                q('Nến cháy chính là phản ứng hoá học toả nhiều nhiệt, và nguy cơ lớn nhất cạnh vải mỏng đâu phải chuyện tắt gió.', 'A burning candle is a very hot chemical reaction, and blowing out is not the main danger beside fabric.')]
            ],
            q('Nến cháy có ngọn lửa trần và toả rất nhiều nhiệt, dễ làm bén cháy vải lều khi chạm hay nghiêng đổ. Que phát sáng tạo ánh sáng lạnh với rất ít nhiệt, an toàn hơn nhiều (nhớ không cắt hay đập vỡ vỏ que).',
              'A lit candle has an open flame and intense heat that can easily ignite tent fabric if tipped. A glow stick gives cold light with very little heat, making it far safer (still never cut or break the casing).'),
            { svg: figA1, alt: q('Ba khung trung tính: nến cháy sát vách lều vải, que phát sáng sát vách lều vải và ô dấu hỏi.', 'Three neutral frames: a lit candle near a tent wall, a glow stick near a tent wall, and a question mark box.') }),
          mc('c8ff-a2', 'real-world',
            q('Nhóm bạn cùng người lớn đi Vườn quốc gia Cúc Phương ngắm đom đóm buổi tối. Cách nào giúp quan sát rõ mà không làm hại chúng?',
              'A group visits Cuc Phuong National Park with adults at night to watch fireflies. Which choice lets them observe clearly without harming the insects?'),
            [
              [q('Bắt nhiều con nhốt vào lọ thuỷ tinh đậy nắp thật kín để mang ra chỗ sáng soi kĩ', 'Catch many fireflies in a tightly sealed glass jar to inspect closely under a lamp'),
                q('Lọ đậy kín vừa thiếu dần oxygen vừa làm đom đóm hoảng sợ, dễ chết khi bị bắt nhốt.', 'A tightly sealed jar cuts off oxygen and stresses the insects, easily killing them.')],
              [q('Rọi thẳng đèn pin thật mạnh vào từng bụi cây tối', 'Shine a powerful flashlight straight into dark bushes'),
                q('Ánh đèn pin gắt làm át ánh chớp yếu của đom đóm và xua chúng bay đi mất.', 'Harsh flashlight beams drown out faint firefly flashes and scare them away.')],
              [q('Xịt thuốc diệt côn trùng quanh bụi cây rồi lại sát xem cho khỏi bị muỗi đốt', 'Spray insect killer all around the bushes so mosquitoes stay away while watching'),
                q('Đom đóm cũng là côn trùng; thuốc diệt côn trùng quanh bụi cây sẽ gây hại cho chính chúng.', 'Fireflies are insects too; spraying insect killer around bushes harms the very bugs you came to see.')],
              [q('Đứng yên, tắt đèn pin, hạn chế màn hình sáng và quay phim không bật đèn', 'Stand still, turn off torches, dim screens, and film without camera lights'),
                q('Giữ tối và yên tĩnh giúp mắt quen bóng đêm, thấy rõ nhịp chớp mà không quấy rối con vật.', 'Staying dark and still lets your eyes adjust so flashes stand out without disturbing the insects.'), true]
            ],
            q('Ở Cúc Phương, khách xem đom đóm cần hạn chế ánh sáng đèn pin và điện thoại, không bắt nhốt lọ kín và không xịt thuốc côn trùng vào khu vực chúng sống. Đứng yên trong bóng tối giúp con thấy đom đóm rõ nhất và giữ an toàn cho rừng.',
              'At Cuc Phuong, visitors should limit torch and phone light, never trap fireflies in sealed jars, and avoid spraying insect killer where they live. Standing quietly in the dark gives the clearest view while protecting them.'),
            { svg: figA2, alt: q('Khu rừng tối có các chấm đom đóm phát sáng chỉ mũi tên sang ô dấu hỏi hỏi cách ngắm không gây hại.', 'A dark forest with glowing firefly dots points to a question mark box asking how to watch safely.') }),
          {
            id: 'c8ff-a3', type: 'open', kind: 'explain',
            prompt: q('Thấy que phát sáng cất tủ lạnh hôm sau vẫn sáng, bạn Nam nói: “Chắc cái lạnh trong tủ đã nạp thêm ánh sáng vào que.” Con trả lời bạn thế nào?',
              'Seeing a chilled glow stick still glowing the next day, Nam says: “The cold inside the fridge must have recharged extra light into it.” How do you answer Nam?'),
            figure: { svg: figA3, alt: q('Tủ lạnh chứa que phát sáng chỉ mũi tên sang que vẫn sáng hôm sau và ô dấu hỏi.', 'A fridge holding a glow stick points to a still-glowing stick and a question mark box.') },
            points: [
              q('Que phát sáng nhờ phản ứng hoá học của hai dung dịch sẵn bên trong, không nạp thêm sáng.', 'A glow stick shines from a chemical reaction inside, not from recharging extra light.'),
              q('Cái lạnh không tạo thêm chất mới hay ánh sáng mà chỉ làm chậm tốc độ phản ứng.', 'Cold adds neither chemicals nor light; it only slows down the reaction rate.'),
              q('Phản ứng chậm lại nên que sáng yếu hơn nhưng lượng chất dùng hết chậm, nhờ đó sáng lâu.', 'A slower reaction glows dimmer, so the chemicals run out later and it lasts longer.')
            ],
            model: q('Nam ơi, tủ lạnh không nạp thêm sáng vào que đâu. Que sáng là nhờ phản ứng hoá học giữa hai dung dịch sẵn bên trong. Để lạnh chỉ làm phản ứng chạy chậm lại, nên que sáng yếu đi nhưng chất dùng hết chậm hơn, nhờ vậy hôm sau vẫn còn sáng.',
              'Nam, the fridge does not recharge light into the stick. It glows because two liquids inside react chemically. Cold air only slows that reaction down, so it shines dimmer while using up its chemicals more slowly, leaving enough to glow the next day.'),
            explain: q('Câu trả lời tốt bác bỏ ý “tủ lạnh nạp thêm sáng” và nối đúng sang tốc độ phản ứng: lượng chất trong que không tăng lên, chỉ là nhiệt độ thấp làm phản ứng chạy chậm nên dùng hết chậm hơn.',
              'A strong answer rejects “recharging light” and connects to reaction speed: the chemicals do not increase, rather cold temperatures slow the reaction so they last longer.')
          }
        ],
        mission: q('Cùng người lớn chuẩn bị hai que phát sáng nhỏ cùng loại, bẻ sáng cùng lúc. Thả một que vào cốc nước mát, một que vào cốc nước ấm tay (không dùng nước nóng), 10 phút sau vào phòng tối so độ sáng hai que; nhớ không cắt hay bẻ gãy vỏ que. Nếu không có que, con quan sát từ xa và ghi ba nguồn sáng trong nhà, ghi xem nguồn nào nóng khi bật.',
          'With an adult, snap two identical small glow sticks at the same time. Put one in a cup of cool water and one in hand-warm water (never hot), then after 10 minutes compare their brightness in a dark room; never cut or break the casing. If you have no glow sticks, observe three home light sources from a safe distance and note which ones get hot.')
      },
      review: {
        cards: [
          { id: 'c8ff-r1', front: q('Vì sao ánh sáng của đom đóm được gọi là ánh sáng lạnh?', 'Why is a firefly’s glow called cold light?'),
            back: q('Chất phát sáng phản ứng với oxygen nhờ enzyme xúc tác, chuyển phần đáng kể năng lượng thẳng thành ánh sáng và toả rất ít nhiệt, khác hẳn đốt nến hay đèn sợi đốt.', 'Its light-making substance reacts with oxygen via an enzyme, sending a large share of energy straight into light with very little heat, unlike candles or filament bulbs.') },
          { id: 'c8ff-r2', front: q('Đom đóm có đổi gần 100% năng lượng thành ánh sáng không?', 'Do fireflies turn nearly 100% of reaction energy into light?'),
            back: q('Không. Phép đo mới cho thấy khoảng 41 trên 100 phân tử phản ứng cho ra ánh sáng. Con số này vẫn cao hơn hẳn đèn sợi đốt.', 'No. Newer measurements show about 41 in 100 reacting molecules emit light—still far higher than a filament bulb.') },
          { id: 'c8ff-r3', front: q('Đom đóm chớp tắt ánh sáng bằng cách nào, và chớp để làm gì?', 'How do fireflies blink on and off, and why do they blink?'),
            back: q('Đom đóm điều khiển lượng oxygen đi theo ống khí tới tế bào phát sáng để bật tắt ánh chớp. Chúng sáng để tìm bạn cùng loài theo nhịp riêng và cảnh báo kẻ săn.', 'Fireflies control oxygen flowing through tiny air tubes to light cells to turn flashes on and off. They blink in species patterns to find mates and warn predators.') },
          { id: 'c8ff-r4', front: q('Vì sao que phát sáng để chỗ lạnh lại sáng yếu hơn nhưng lâu tắt hơn?', 'Why does a chilled glow stick glow dimmer yet last longer?'),
            back: q('Que phát sáng chạy bằng phản ứng hoá học của hai dung dịch trộn nhau. Nhiệt độ thấp làm phản ứng chậm lại nên mỗi giây toả ít sáng hơn, nhờ đó chất dùng hết chậm hơn.', 'A glow stick glows from two mixed liquids reacting. Low temperature slows the reaction so it emits less light per second and uses up its chemicals more slowly.') },
          { id: 'c8ff-r5', front: q('Cần nhớ nguyên tắc an toàn nào khi dùng que phát sáng và khi đi ngắm đom đóm?', 'What safety and care rules matter with glow sticks and watching fireflies?'),
            back: q('Không cắt, cắn hay đập vỡ que phát sáng vì có mảnh thuỷ tinh và dung dịch gây rát; dính mắt thì rửa nước sạch 15 phút và báo người lớn ngay. Ngắm đom đóm thì giữ tối, đứng yên, không bắt nhốt.', 'Never cut, bite, or smash glow sticks because of glass shards and stinging liquid; if it gets in the eyes, rinse for 15 minutes and tell an adult. Watch fireflies quietly in the dark without catching them.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
