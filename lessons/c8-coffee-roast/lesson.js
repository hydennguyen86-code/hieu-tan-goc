/* Lesson: c8-coffee-roast — Rang cà phê: hạt xanh gần như không thơm, sao rang lên lại nâu, thơm và nhẹ đi? /
 * Roasting coffee: how do plain green beans turn brown, fragrant and lighter?:
 * Tây Nguyên trồng nhiều cà phê; hạt đã phơi khô, bóc vỏ gọi là cà phê nhân, màu xanh xám, cứng,
 * mùi cỏ rất nhẹ; rang xong hạt nâu, thơm, giòn, phồng to thêm khoảng một nửa mà nhẹ đi khoảng
 * 15–20%; đoạn 1 hạt xanh có khoảng 10–12% nước, nóng lên nước bay hơi làm hạt ngả vàng (biến đổi
 * vật lí); đoạn 2 từ khoảng 180 °C trở lên, đường và chất đạm trong hạt phản ứng với nhau và bị
 * phân huỷ (các phản ứng làm hạt hoá nâu), tạo chất màu nâu, hàng trăm chất thơm, khí carbon
 * dioxide và thêm hơi nước mới (biến đổi hoá học, để nguội không xanh lại); hơi nước và khí bị
 * nhốt ép mạnh làm thành hạt nứt, kêu lách tách, bên trong xốp nhiều lỗ (bản thân nứt và phồng là
 * biến đổi vật lí, nhưng khí làm hạt phồng một phần do phản ứng hoá học sinh ra); hạt nhẹ đi vì
 * nước có sẵn, khí carbon dioxide, hơi nước mới và chất thơm bay vào không khí, còn tổng khối
 * lượng không đổi (định luật bảo toàn khối lượng, tính cả oxygen của không khí nếu có phản ứng);
 * rang quá lửa hạt đen thành than, khét, đắng, không quay lại nâu vừa được, nên đạt màu mong muốn
 * phải đổ ngay ra mẹt quạt nguội; sau khi rang hạt còn nhả dần carbon dioxide nhiều ngày, nên túi
 * cà phê có van một chiều cho khí ra mà chặn không khí vào (đóng kín không van thì túi phồng);
 * an toàn: chảo và hạt rất nóng, có khói, hạt nổ có thể bắn ra, chỉ người lớn rang ở chỗ thoáng,
 * không đóng kín hạt nóng vào túi hay hũ; đây là bài về việc rang, không phải lời mời uống
 * (bài mở rộng của phần Biến đổi vật lí và hoá học, KHTN 8).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-27; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Geiger và cộng sự 2005, Journal of Food Science, https://doi.org/10.1111/j.1365-2621.2005.tb07084.x [trích]:
 *   từ khoảng 180 °C phản ứng hoá học mới sinh nhiều carbon dioxide và nước; hạt còn nhả khí nhiều
 *   ngày sau khi rang; cộng các phần thì khớp với khối lượng mất đi.
 * - Jokanović và cộng sự 2012, https://doi.org/10.2298/apt1243021j [trích]:
 *   hạt xanh ẩm khoảng 10%; rang xong nhẹ đi 14–17%, thể tích tăng khoảng 48–50%.
 * - Münchow và cộng sự 2020, https://doi.org/10.3390/beverages6020029 [trích]:
 *   hạt xanh khoảng 12% nước; rang quanh 200 °C; nhẹ đi 15–22%; hơi nước ép làm hạt nứt, kêu;
 *   mùi thơm chủ yếu sinh ra lúc rang.
 * - Rodrigues và cộng sự 2003, https://cigrjournal.org/index.php/Ejounral/article/download/419/413/413 [trích]:
 *   ba giai đoạn sấy khô, rang, làm nguội; hạt từ xanh sang vàng rồi nâu; phải làm nguội để khỏi cháy.
 * - Nguyễn Diễm 2024, Trường Đại học Cần Thơ, https://doi.org/10.71254/s2qzbr57 [trích]:
 *   rang cà phê Robusta Buôn Ma Thuột ở 230 và 240 °C trong 15–21 phút; sau rang độ ẩm còn khoảng 1,55%.
 * - Trường Đại học Công nghiệp TP.HCM 2007, giáo trình thực hành,
 *   https://doan.edu.vn/do-an/giao-trinh-thuc-hanh-cong-nghe-che-bien-che-ca-phe-va-ca-cao-42964/ [trích]:
 *   rang thủ công phải đảo đều; hạt tăng thể tích, giảm khối lượng, đổi màu; đổ ra mẹt tre, làm nguội dưới quạt.
 *
 * Lưu ý số liệu và phạm vi: túi có van một chiều, túi kín không van thì phồng, hạt rang nổi trên
 * nước, khí làm đục nước vôi trong, hạt ẩm lâu nâu hơn là kiến thức chung. Không dùng các thuật
 * ngữ ngoài lớp 8. Mọi tình huống, bảng và số liệu trong câu hỏi (chú Y Bin 60 °C và 210 °C,
 * bình kín trên cân, bạn Hà, hạt khoan lỗ, 2 000 g chứa 12% còn 1 640 g, bảng bốn mẻ 14 phút
 * A/B/C/D, cô Lan, nhóm bạn thử nghiệm) cùng các ca trò 1 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-coffee-roast/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, crossMark = D.crossMark,
    coffeeBean = D.coffeeBean, roastPan = D.roastPan, bambooTray = D.bambooTray,
    coffeeBag = D.coffeeBag, glassCup = D.glassCup, sealedScale = D.sealedScale;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    LINE = '#334155', SURF = '#0284c7', MIST = '#e0f2fe', WATER = '#bae6fd',
    SLATE = '#64748b', AMBER = '#d97706', ORANGE = '#ea580c', BROWN = '#7c4a21',
    BEAN_GREEN = '#84a973', BEAN_GREEN_DARK = '#4d7c3f',
    BEAN_BROWN = '#7c4a21', BEAN_BROWN_DARK = '#451a03';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|%|°C|phút|ngày|câu|lát)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|%|°C|minutes?|min|days?|cases?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: small green beans -> ? (what size after roasting?) ---------- */
  var figHook = card(
    rect(18, 24, 158, 140, '#ffffff', SLATE, 2.2, 10) +
    coffeeBean(72, 82, 12, 17, { state: 'green' }) +
    coffeeBean(114, 78, 12, 17, { state: 'green' }) +
    coffeeBean(94, 118, 12, 17, { state: 'green' }) +
    go(186, 94, 224, 94, AMBER, 5) +
    rect(236, 24, 146, 140, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(309, 108, '?', RED, 36) +
    lab(100, 198, 'hạt xanh nhỏ', 'small green', GREEN) +
    lab(300, 198, 'rang: cỡ nào?', 'after roast?', RED),
    240
  );

  /* ---------- learning chain 1 (BEFORE c1): green bean -> drying (physical) -> 180 C browning (chemical) -> signs ---------- */
  var figGreenBean = card(
    coffeeBean(76, 86, 14, 20, { state: 'green' }) +
    coffeeBean(120, 106, 14, 20, { state: 'green' }) +
    path('M200,20 V166', '#cbd5e1', 2) +
    rect(246, 42, 108, 108, '#f8fafc', LINE, 2, 12) +
    coffeeBean(300, 96, 20, 28, { state: 'green' }) +
    dot(266, 62, 4.5, WATER, SURF) +
    dot(334, 68, 4.5, WATER, SURF) +
    dot(332, 128, 4.5, WATER, SURF) +
    lab(100, 198, 'cà phê nhân', 'green beans', GREEN) +
    lab(300, 198, 'xanh, cứng', 'green, hard', SLATE),
    240
  );

  var figDryStage = card(
    roastPan(98, 158, 124, 86, { fire: 'low', beanState: 'green', steam: true }) +
    go(174, 102, 214, 102, AMBER, 5) +
    roastPan(302, 158, 124, 86, { fire: 'low', beanState: 'yellow', steam: true }) +
    lab(100, 198, '10–12% nước', '10–12% water', BLUE) +
    lab(300, 198, 'bay hơi: vàng', 'dries: yellow', AMBER),
    240
  );

  var figBrownStage = card(
    coffeeBean(72, 100, 14, 20, { state: 'yellow' }) +
    same(150, 72, '180 °C', RED, 21) +
    go(114, 108, 186, 108, RED, 5) +
    coffeeBean(232, 100, 20, 28, { state: 'brown' }) +
    path('M278,86 Q288,74 282,60 M296,92 Q306,80 300,66 M314,88 Q324,76 318,62', AMBER, 2.6, ' stroke-linecap="round"') +
    dot(344, 72, 5, MIST, SURF) +
    dot(358, 92, 4.5, MIST, SURF) +
    dot(336, 110, 4, MIST, SURF) +
    lab(100, 198, 'đường + đạm', 'sugar + protein', AMBER) +
    lab(300, 198, 'nâu, thơm mới', 'brown & aroma', BROWN),
    240
  );

  var figChemSigns = card(
    coffeeBean(98, 96, 15, 22, { state: 'green' }) +
    go(152, 82, 232, 82, RED, 5) +
    go(232, 116, 152, 116, '#94a3b8', 4) +
    crossMark(192, 116, 9) +
    coffeeBean(300, 96, 22, 31, { state: 'brown' }) +
    lab(100, 198, 'hạt xanh nhỏ', 'green bean', GREEN) +
    lab(300, 198, 'giữ màu nâu', 'stays brown', RED),
    240
  );

  /* ---------- learning chain 2 (BEFORE c2): crack & puff -> physical crack + chemical gas -> 15-20% lighter -> over-roast ---------- */
  var figCrackPuff = card(
    coffeeBean(86, 100, 15, 21, { state: 'green' }) +
    go(130, 100, 182, 100, ORANGE, 5) +
    coffeeBean(288, 96, 24, 34, { state: 'brown', pores: true, crack: true }) +
    lab(100, 198, 'hạt xanh nhỏ', 'green bean', GREEN) +
    lab(300, 198, 'nứt, phồng to', 'cracks, swells', ORANGE),
    240
  );

  var figCrackMix = card(
    coffeeBean(98, 96, 22, 31, { state: 'brown' }) +
    go(70, 96, 44, 96, RED, 4) +
    go(126, 96, 152, 96, RED, 4) +
    go(98, 60, 98, 36, RED, 4) +
    go(98, 132, 98, 156, RED, 4) +
    path('M200,20 V166', '#cbd5e1', 2) +
    coffeeBean(300, 96, 24, 33, { state: 'brown', pores: true }) +
    lab(100, 198, 'khí mới ép vỏ', 'new gas pushes', RED) +
    lab(300, 198, 'nứt: vật lí', 'crack: physical', BLUE),
    240
  );

  var figWeightLoss = card(
    rect(58, 62, 82, 96, BEAN_GREEN, BEAN_GREEN_DARK, 2.2, 6) +
    coffeeBean(99, 110, 13, 18, { state: 'green' }) +
    go(162, 110, 226, 110, AMBER, 5) +
    rect(256, 84, 82, 74, BEAN_BROWN, BEAN_BROWN_DARK, 2.2, 6) +
    coffeeBean(297, 121, 15, 21, { state: 'brown' }) +
    rect(256, 62, 82, 18, '#f8fafc', RED, 2, 4, ' stroke-dasharray="4 3"') +
    go(278, 58, 278, 32, RED, 3.5) +
    go(316, 58, 316, 32, RED, 3.5) +
    lab(100, 198, 'hạt xanh đầu', 'green beans', GREEN) +
    lab(300, 198, 'nhẹ đi 15–20%', '15–20% lighter', RED),
    240
  );

  var figOverRoast = card(
    roastPan(98, 158, 124, 86, { fire: 'mid', beanState: 'brown', steam: true }) +
    path('M200,20 V166', '#cbd5e1', 2) +
    roastPan(302, 158, 124, 86, { fire: 'high', beanState: 'char', smoke: true }) +
    lab(100, 198, 'nâu vừa, thơm', 'medium brown', AMBER) +
    lab(300, 198, 'quá lửa: than', 'too hot: char', RED),
    240
  );

  /* ---------- learning chain 3 (AFTER c2): cool on tray -> conservation of mass -> one-way valve bag ---------- */
  var figCoolTray = card(
    roastPan(84, 156, 110, 78, { fire: 'none', beanState: 'brown', steam: true }) +
    go(154, 102, 196, 102, BLUE, 5) +
    bambooTray(298, 124, 68, 34, { beanState: 'brown', fan: true }) +
    lab(100, 198, 'đạt màu vừa', 'right brown', AMBER) +
    lab(300, 198, 'đổ mẹt, quạt', 'tray & fan', BLUE),
    240
  );

  var figConserveMass = card(
    coffeeBean(76, 98, 15, 21, { state: 'green' }) +
    coffeeBean(114, 98, 15, 21, { state: 'green' }) +
    same(174, 106, '=', INK, 30) +
    coffeeBean(238, 100, 20, 28, { state: 'brown' }) +
    same(286, 106, '+', SLATE, 26) +
    dot(328, 72, 6, MIST, SURF) +
    dot(352, 86, 5.5, '#e2e8f0', SLATE) +
    dot(336, 106, 5, WATER, SURF) +
    dot(358, 116, 4.5, MIST, SURF) +
    lab(100, 198, 'trước rang', 'before roast', GREEN) +
    lab(300, 198, 'hạt + khí bay', 'beans + gases', BLUE),
    240
  );

  var figValveBag = card(
    coffeeBag(92, 158, 74, 104, { valve: true, gasOut: true }) +
    path('M200,20 V166', '#cbd5e1', 2) +
    path('M284,38 V152', LINE, 3) +
    dot(284, 94, 10, '#ffffff', LINE) +
    dot(284, 94, 3, LINE) +
    go(236, 78, 352, 78, BLUE, 4) +
    go(352, 120, 300, 120, '#94a3b8', 4) +
    crossMark(326, 120, 8) +
    lab(100, 198, 'túi có van', 'valved bag', BLUE) +
    lab(300, 198, 'chỉ thoát khí', 'gas out only', GREEN),
    240
  );

  /* ---------- summary diagram ---------- */
  var figSummary = card(
    coffeeBean(54, 82, 13, 18, { state: 'green' }) +
    go(84, 82, 116, 82, AMBER, 5) +
    roastPan(196, 120, 108, 70, { fire: 'mid', beanState: 'brown', steam: true }) +
    go(264, 82, 296, 82, BLUE, 5) +
    coffeeBag(338, 122, 54, 76, { valve: true, gasOut: true }) +
    path('M20,138 H380', '#cbd5e1', 2) +
    path('M200,146 V268', '#cbd5e1', 2) +
    lab(100, 176, 'khô: vật lí', 'dry: physical', BLUE) +
    lab(300, 176, 'nâu: hoá học', 'brown: chem.', AMBER) +
    lab(100, 234, 'khối lượng đủ', 'mass conserved', GREEN) +
    lab(300, 234, 'làm nguội mau', 'cool quickly', RED),
    276
  );

  /* ---------- question figures (NO answers shown, neutral frames!) ---------- */
  var figC1 = card(
    rect(14, 24, 112, 134, '#ffffff', SLATE, 2.2, 10) +
    same(70, 52, '60 °C', BLUE, 22) +
    coffeeBean(54, 112, 12, 17, { state: 'green' }) +
    coffeeBean(86, 112, 12, 17, { state: 'green' }) +
    rect(144, 24, 112, 134, '#ffffff', SLATE, 2.2, 10) +
    same(200, 52, '210 °C', RED, 22) +
    coffeeBean(182, 112, 16, 22, { state: 'brown' }) +
    coffeeBean(218, 112, 16, 22, { state: 'brown' }) +
    rect(274, 24, 112, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 104, '?', RED, 36) +
    lab(200, 198, 'khác nhau cốt lõi?', 'key difference?', BLUE),
    244
  );

  var figC2 = card(
    rect(22, 34, 156, 122, '#ffffff', SLATE, 2.2, 10) +
    roastPan(100, 146, 110, 76, { fire: 'mid', beanState: 'brown', steam: true }) +
    go(190, 95, 234, 95, AMBER, 5) +
    rect(246, 34, 132, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(312, 108, '?', RED, 36) +
    lab(200, 198, 'vừa màu nâu: làm gì?', 'right brown: next?', BLUE),
    244
  );

  var figP1 = card(
    rect(14, 24, 112, 134, '#ffffff', SLATE, 2.2, 10) +
    sealedScale(70, 146, 84, 102, { beanState: 'green' }) +
    rect(144, 24, 112, 134, '#ffffff', SLATE, 2.2, 10) +
    sealedScale(200, 146, 84, 102, { beanState: 'brown', gasInside: true }) +
    rect(274, 24, 112, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 104, '?', RED, 36) +
    lab(200, 198, 'bình kín: số cân sao?', 'sealed jar: scale?', BLUE),
    244
  );

  var figP2 = card(
    rect(14, 24, 112, 134, '#ffffff', SLATE, 2.2, 10) +
    coffeeBean(70, 92, 22, 31, { state: 'brown' }) +
    rect(144, 24, 112, 134, '#ffffff', SLATE, 2.2, 10) +
    glassCup(200, 142, 66, 84, {}) +
    rect(274, 24, 112, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 104, '?', RED, 36) +
    lab(200, 198, 'bạn Hà nhầm ở đâu?', 'where is Ha wrong?', RED),
    244
  );

  var figP3 = card(
    rect(22, 34, 156, 122, '#ffffff', SLATE, 2.2, 10) +
    coffeeBean(100, 95, 22, 31, { state: 'green', holes: true }) +
    go(190, 95, 234, 95, ORANGE, 5) +
    rect(246, 34, 132, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(312, 108, '?', RED, 36) +
    lab(200, 198, 'khoan lỗ rồi rang?', 'drilled then roasted?', ORANGE),
    244
  );

  var figP4 = card(
    rect(14, 24, 82, 118, '#f8fafc', SLATE, 2, 12) +
    roastPan(55, 118, 62, 50, { fire: 'mid', beanState: 'brown', steam: true }) +
    rect(106, 18, 280, 56, MIST, SURF, 2, 10) +
    lab(246, 41, '2 000 g · 12% nước', '2,000 g · 12% water', BLUE) +
    rect(106, 86, 280, 56, '#f1f5f9', SLATE, 2, 10) +
    lab(246, 109, 'rang xong · 1 640 g', 'roasted · 1,640 g', INK) +
    lab(200, 188, 'Mất ngoài nước: ? g', 'Non-water loss: ? g', RED),
    232
  );

  var figP5 = card(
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
    lab(200, 26, 'Bốn mẻ 14 phút (giả sử)', 'Four 14-min batches', BLUE) +

    rect(10, 62, 68, 54, MIST, SLATE, 2, 6) + lab(44, 85, 'Mẻ', 'ID', INK) +
    rect(82, 62, 136, 54, MIST, SLATE, 2, 6) + lab(150, 85, 'Cuối mẻ', 'End temp', INK) +
    rect(222, 62, 168, 54, MIST, SLATE, 2, 6) + lab(306, 85, 'Lúc xong', 'Finish', INK) +

    rect(10, 122, 68, 56, '#ffffff', SLATE, 2, 6, ' class="batch-row"') + same(44, 158, 'A', INK, 22) +
    rect(82, 122, 136, 56, '#ffffff', SLATE, 2, 6) + same(150, 158, '130 °C', INK, 22) +
    rect(222, 122, 168, 56, '#ffffff', SLATE, 2, 6) + lab(306, 145, 'quạt ngay', 'fan now', INK) +

    rect(10, 182, 68, 56, '#ffffff', SLATE, 2, 6, ' class="batch-row"') + same(44, 218, 'B', INK, 22) +
    rect(82, 182, 136, 56, '#ffffff', SLATE, 2, 6) + same(150, 218, '215 °C', INK, 22) +
    rect(222, 182, 168, 56, '#ffffff', SLATE, 2, 6) + lab(306, 205, 'để chảo', 'in pan', INK) +

    rect(10, 242, 68, 56, '#ffffff', SLATE, 2, 6, ' class="batch-row"') + same(44, 278, 'C', INK, 22) +
    rect(82, 242, 136, 56, '#ffffff', SLATE, 2, 6) + same(150, 278, '215 °C', INK, 22) +
    rect(222, 242, 168, 56, '#ffffff', SLATE, 2, 6) + lab(306, 265, 'quạt ngay', 'fan now', INK) +

    rect(10, 302, 68, 56, '#ffffff', SLATE, 2, 6, ' class="batch-row"') + same(44, 338, 'D', INK, 22) +
    rect(82, 302, 136, 56, '#ffffff', SLATE, 2, 6) + same(150, 338, '280 °C', INK, 22) +
    rect(222, 302, 168, 56, '#ffffff', SLATE, 2, 6) + lab(306, 325, 'quạt ngay', 'fan now', INK) +

    lab(200, 386, 'Mẻ nào nâu vừa, ít khét?', 'Best medium roast?', RED),
    428
  );

  var figA1 = card(
    rect(22, 34, 156, 122, '#ffffff', SLATE, 2.2, 10) +
    coffeeBag(100, 146, 74, 96, { puffed: true, valve: false }) +
    go(190, 95, 234, 95, BLUE, 5) +
    rect(246, 34, 132, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(312, 108, '?', RED, 36) +
    lab(200, 198, 'túi không van bị phồng?', 'valveless bag puffed?', BLUE),
    244
  );

  var figA2 = card(
    rect(14, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    coffeeBean(54, 95, 12, 17, { state: 'green' }) +
    coffeeBean(86, 95, 12, 17, { state: 'green' }) +
    rect(144, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    coffeeBean(182, 95, 16, 22, { state: 'brown' }) +
    coffeeBean(218, 95, 16, 22, { state: 'brown' }) +
    rect(274, 34, 112, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 108, '?', RED, 36) +
    lab(200, 198, 'cách thử tạo chất mới?', 'test for new matter?', AMBER),
    244
  );

  /* Neutral figure for a3: green beans, roasted brown beans, and neutral ? (NO answer shown!) */
  var figA3 = card(
    rect(14, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    coffeeBean(54, 84, 11, 15, { state: 'green' }) +
    coffeeBean(86, 84, 11, 15, { state: 'green' }) +
    coffeeBean(70, 114, 11, 15, { state: 'green' }) +
    rect(144, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    coffeeBean(182, 84, 14, 19, { state: 'brown' }) +
    coffeeBean(218, 84, 14, 19, { state: 'brown' }) +
    coffeeBean(200, 116, 14, 19, { state: 'brown' }) +
    rect(274, 34, 112, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 108, '?', RED, 36) +
    lab(200, 198, 'nhẹ đi: định luật sai?', 'lighter: law wrong?', RED),
    244
  );

  var altDryStage = q('Bên trái là chảo hạt cà phê xanh đặt trên bếp lửa nhỏ đang bốc hơi nước; qua mũi tên sang phải, hạt mất bớt nước và ngả sang màu vàng.',
    'On the left, a pan of green coffee beans over low heat gives off steam; across an arrow on the right, the beans lose water and turn yellow.');
  var altBrownStage = q('Hạt màu vàng qua mũi tên 180 °C biến thành hạt nâu to hơn, toả các làn mùi thơm và chấm khí carbon dioxide cùng hơi nước mới.',
    'A yellow bean passes an arrow at 180 °C to become a larger brown bean giving off aroma waves, carbon dioxide and new steam.');
  var altConserveMass = q('Hai hạt cà phê xanh trước khi rang nằm bên trái dấu bằng; bên phải là hạt nâu sau rang cộng thêm các hạt hơi nước và khí bay ra.',
    'Two green beans before roasting sit left of an equals sign; on the right sit a roasted brown bean plus escaping steam and gas particles.');
  var altCoolTray = q('Chảo hạt vừa đạt màu nâu đổ qua mũi tên sang chiếc mẹt tre rộng có luồng gió quạt thổi qua để làm nguội nhanh.',
    'A pan of medium-brown beans pours across an arrow onto a wide bamboo tray with fan airflow cooling them quickly.');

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
    id: 'c8-coffee-roast',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng hoá học lớp 8. Chuyện gì xảy ra bên trong hạt cà phê nhân khi gặp chảo rang nóng?',
      'Grade 8 chemistry extension. What happens inside a green coffee bean when it meets a hot roasting pan?'),
    terms: [
      q('cà phê nhân', 'green coffee bean'),
      q('biến đổi vật lí', 'physical change'),
      q('biến đổi hoá học', 'chemical change'),
      q('định luật bảo toàn khối lượng', 'law of conservation of mass'),
      q('van một chiều', 'one-way valve')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Phía Sau Cỗ Máy', verified: '2026-12-30', title: q('Hạt cà phê sống không thơm. Lò rang đã làm gì?', 'Raw coffee beans have no aroma: what does the roaster do? (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=33tRag71Hk8' },
      { kind: 'video', lang: 'en', source: 'Paper Plane Coffee co', verified: '2026-12-30', title: q('Khoa học của việc rang cà phê (tiếng Anh)', 'Unlocking Coffee’s Secrets: The Science of Roasting'), url: 'https://www.youtube.com/watch?v=VlaSYLegQh8' }
    ],
    steps: {
      hook: {
        scenario: q('Tây Nguyên trồng rất nhiều cà phê. Hạt đã phơi khô, bóc vỏ gọi là cà phê nhân, màu xanh xám, cứng và gần như không có mùi cà phê. Khi rang nóng, hạt hoá nâu, thơm, giòn và nhẹ đi.',
          'The Central Highlands grow lots of coffee. Dried, hulled seeds are green beans: grey-green, hard, with almost no coffee smell. Roasted in a hot pan, they turn brown, fragrant, crisp and lighter.'),
        prompt: q('Nghe hạt rang khô và nhẹ đi hẳn, con đoán kích thước hạt cà phê sau khi rang thay đổi thế nào so với hạt xanh?',
          'Knowing roasted beans get drier and lighter, how do you guess their size compares with green beans?'),
        figure: { svg: figHook, alt: q('Khung trái vẽ ba hạt cà phê nhân xanh nhỏ, chỉ mũi tên sang ô dấu hỏi về kích thước hạt sau khi rang.',
          'The left frame shows three small green coffee beans pointing to a question mark box asking their size after roasting.') },
        options: [
          { text: q('Hầu như giữ nguyên cỡ cũ, chỉ đổi sang màu nâu sẫm', 'Stays nearly the same size, only turning brown') },
          { text: q('Phồng to thêm khoảng một nửa, ruột xốp hơn', 'Swells by about half, with an airy centre') },
          { text: q('Teo nhỏ lại rõ rệt vì hạt vừa mất nước vừa nhẹ đi', 'Shrinks much smaller as it dries and gets lighter') }
        ],
        answer: 1,
        reveal: q('Hạt **phồng to thêm khoảng một nửa**, ruột xốp nhiều lỗ, dù cả mẻ nhẹ đi 15–20%. Nhiều quả khô thường teo lại, còn cà phê vừa nhẹ vừa nở to và có mùi thơm mới. Đây là bài về việc rang, không phải lời mời uống. Điều gì diễn ra trong chảo nóng?',
          'The beans **swell by about half** with an airy porous centre, even though the batch loses 15–20% of its mass. Dried fruit usually shrinks, yet roasted coffee gets lighter, bigger and fragrant. This lesson is about roasting, not an invitation to drink coffee. What happens inside the hot pan?')
      },
      explore: {
        intro: q('Mọi ca ở trò 1 đều là mô hình giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All cases in Game 1 are made-up models. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'c8-coffee-roast/lab',
        tasks: [
          { id: 'c8cf-t1', auto: true, text: q('Mở Hạt nâu nhanh hay chậm? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Beans brown faster or slower? Get 4 cases right on the first guess.') },
          { id: 'c8cf-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue tell you? Get 4 cases right on the first guess.') },
          { id: 'c8cf-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm hạt nâu nhanh hơn, chậm hơn, hay gần như không đổi?', 'Answer for yourself, then tick: in Game 1, which changes made beans brown faster, slower, or stay nearly unchanged?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ hạt xanh đến hạt nâu: biến đổi vật lí hay hoá học?', 'From green bean to brown bean: physical or chemical change?'),
            items: [
              { svg: figGreenBean, alt: q('Bên trái là hai hạt cà phê nhân xanh bầu dục có rãnh giữa; bên phải phóng to hạt xanh cứng có sẵn nước bên trong.', 'On the left, two oval green coffee beans with centre creases; on the right, a zoomed hard green bean holding water inside.'),
                text: q('Tây Nguyên có nhiều cà phê nhân: hạt phơi khô, bóc vỏ, xanh xám, cứng, thoảng mùi cỏ.', 'The Central Highlands grow green coffee beans: dried, hulled, grey-green, hard, with a faint grassy smell.') },
              { svg: figDryStage, alt: altDryStage,
                text: q('Hạt xanh giữ khoảng 10–12% nước; lúc đầu nóng lên, nước bay hơi làm hạt ngả vàng: biến đổi vật lí.', 'Green beans hold about 10–12% water; first, heat evaporates water so beans turn yellow: a physical change.') },
              { svg: figBrownStage, alt: altBrownStage,
                text: q('Từ khoảng 180 °C, đường và chất đạm phản ứng tạo chất nâu, mùi thơm, khí CO₂ và hơi nước mới.', 'From around 180 °C, sugars and proteins react to make brown matter, aroma, CO₂ gas and new water vapour.') },
              { svg: figChemSigns, alt: q('Hạt xanh nhỏ bên trái qua mũi tên đỏ thành hạt nâu to bên phải, có mũi tên quay ngược bị gạch chéo.', 'A small green bean on the left turns via a red arrow into a bigger brown bean on the right, with a crossed-out reverse arrow.'),
                text: q('Các phản ứng làm hạt hoá nâu là biến đổi hoá học: đổi màu, có mùi mới, nguội không xanh lại.', 'These browning reactions are chemical changes: new colour and aroma form, and cooling never turns beans green.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8cf-c1', 'explain',
              q('Giả sử chú Y Bin sấy hạt xanh ở 60 °C thấy khô, vẫn xanh, không thơm; rang tới 210 °C lại nâu, thơm. Khác nhau cốt lõi là gì?',
                'Suppose Uncle Y Bin dries green beans at 60 °C and they stay green and plain, while roasting to 210 °C turns them brown and fragrant. What is the key difference?'),
              [
                [q('Cả hai mẻ đều chỉ mất nước, nhưng mẻ rang khô kiệt hơn hẳn', 'Both batches only lost water, yet the roasted one dried far more'),
                  q('Nếu mẻ rang chỉ mất thêm nước thì vì sao xuất hiện màu nâu và mùi thơm mà mẻ sấy không có?', 'If roasting only removed more water, why did brown colour and aroma appear while dried beans stayed plain?')],
                [q('Sấy 60 °C chưa đủ nóng để mùi thơm sẵn bay ra', '60 °C was too cool for stored aroma to escape'),
                  q('Hạt xanh vốn chỉ có mùi cỏ rất nhẹ. Hàng trăm chất thơm nằm sẵn trong hạt hay mới sinh ra khi rang?', 'Green beans hold only a faint grassy smell. Were hundreds of fragrant substances stored inside or formed during roasting?')],
                [q('Mẻ đầu chỉ mất nước (vật lí); mẻ sau tạo chất mới (hoá học)', 'First only lost water (physical); second made new substances'),
                  q('Ở 60 °C chỉ có nước bay hơi, còn tới 210 °C phản ứng tạo ra chất màu nâu và chất thơm mới.', 'At 60 °C only water evaporated, whereas by 210 °C reactions created new brown and fragrant substances.'), true],
                [q('Mẻ 210 °C chỉ làm hạt chín mềm hơn chứ chất bên trong vẫn như cũ', 'Roasting at 210 °C merely cooked the beans softer with no new matter'),
                  q('Hạt rang xong giòn xốp, đổi hẳn màu nâu, có mùi mới và nguội không xanh lại. Chất bên trong có còn như cũ không?', 'Roasted beans turn crisp, brown and fragrant, and stay brown when cool. Could the substances inside stay unchanged?')]
              ],
              q('Sấy ở 60 °C chỉ làm nước có sẵn bay hơi nên là biến đổi vật lí, hạt vẫn xanh và không thơm. Rang tới 210 °C vượt mức 180 °C, đường và chất đạm phản ứng tạo chất nâu và mùi thơm mới (biến đổi hoá học).',
                'Drying at 60 °C only evaporates existing water (physical change), leaving beans green and plain. Roasting to 210 °C passes 180 °C, so sugars and proteins react into new brown and fragrant substances (chemical change).'),
              { svg: figC1, alt: q('Ba khung trung tính: mẻ 60 °C với hạt xanh nhỏ, mẻ 210 °C với hạt nâu to hơn và ô dấu hỏi về khác nhau cốt lõi.', 'Three neutral frames: 60 °C batch with small green beans, 210 °C batch with bigger brown beans, and a question mark box asking the key difference.') })
          },
          { type: 'callout', kind: 'myth', text: q('“Mùi thơm cà phê nằm sẵn trong hạt xanh, nóng lên mới bay ra?” Không. Phần lớn chất thơm chỉ mới sinh ra nhờ các phản ứng lúc rang.', '“Is coffee aroma already inside green beans waiting for heat?” No. Most fragrant substances form only during roasting reactions.') },
          {
            type: 'chain',
            title: q('Vì sao hạt nổ lách tách, nhẹ đi và dễ cháy quá lửa?', 'Why do beans crack, get lighter, and easily over-roast?'),
            items: [
              { svg: figCrackPuff, alt: q('Hạt xanh nhỏ bên trái qua mũi tên cam thành hạt nâu phồng to gấp rưỡi, có dấu nứt và nhiều lỗ nhỏ li ti.', 'A small green bean on the left turns across an orange arrow into a half-again bigger brown bean with crack lines and tiny pores.'),
                text: q('Hơi nước và khí bị nhốt bên trong ép mạnh làm hạt nứt, kêu lách tách; hạt phồng thêm khoảng một nửa.', 'Trapped steam and gas push outward until the bean wall cracks aloud, swelling the bean by about half.') },
              { svg: figCrackMix, alt: q('Bên trái là hạt cà phê có bốn mũi tên đỏ chỉ khí mới ép căng ra ngoài; bên phải là hạt nâu rỗng nhiều lỗ nhỏ.', 'On the left, a coffee bean with four red arrows shows new gas pushing outward; on the right, a brown bean shows tiny internal pores.'),
                text: q('Hạt nứt, phồng là biến đổi vật lí, nhưng khí đẩy hạt một phần do phản ứng hoá học sinh ra.', 'Cracking and swelling are physical changes, yet much of the gas pushing outward comes from chemical reactions.') },
              { svg: figWeightLoss, alt: q('Cột khối lượng hạt xanh bên trái cao hơn cột hạt rang bên phải; phần chênh lệch phía trên có mũi tên đỏ bay lên.', 'A green-bean mass bar on the left stands taller than the roasted-bean bar on the right; red arrows rise out of the missing top slice.'),
                text: q('Hạt nhẹ đi khoảng 15–20% vì nước cũ, CO₂, hơi nước mới và chất thơm bay khỏi hạt vào không khí.', 'Beans lose about 15–20% mass as old water, CO₂, new steam and aroma leave the beans into the air.') },
              { svg: figOverRoast, alt: q('Bên trái là chảo rang lửa vừa cho hạt nâu thơm; bên phải là chảo lửa quá to có hạt đen thành than và khói dày.', 'On the left, a medium-flame pan roasts medium-brown beans; on the right, a fierce flame chars beans black with thick smoke.'),
                text: q('Rang quá lửa, hạt đen thành than, khét và đắng; hễ hạt còn nóng thì các phản ứng vẫn chạy tiếp.', 'Over-roasting turns beans black into burnt, bitter char; as long as beans stay hot, those reactions keep running.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8cf-c2', 'real-world',
              q('Giả sử mẻ cà phê vừa đạt màu nâu mong muốn. Người rang nên làm gì ngay lúc đó để hạt không bị cháy khét?',
                'Suppose a coffee batch has just reached the desired brown colour. What should the roaster do right away to stop it from burning?'),
              [
                [q('Đổ ngay hạt ra mẹt rộng rồi quạt cho nguội nhanh', 'Pour beans onto a wide tray and fan them cool fast'),
                  q('Đổ trải mỏng ra mẹt và quạt làm hạt hạ nhiệt nhanh để các phản ứng hoá nâu dừng lại kịp lúc.', 'Spreading beans on a tray and fanning drops temperature fast so browning reactions stop in time.'), true],
                [q('Tắt bếp, để nguyên hạt nằm trong chảo nóng', 'Turn off the heat and leave them in the pan'),
                  q('Chảo vừa tắt bếp vẫn còn rất nóng, truyền nhiệt tiếp vào hạt. Khi hạt vẫn nóng thì phản ứng đã dừng chưa?', 'A pan just off the stove stays very hot and keeps heating the beans. Have reactions stopped while beans stay hot?')],
                [q('Đậy nắp thật kín miệng chảo lại để mẻ hạt nghỉ từ từ', 'Put a tight lid on the pan so the beans rest slowly'),
                  q('Đậy kín nắp giữ hơi nóng om bên trong chảo lâu hơn. Giữ nhiệt lâu như vậy khiến hạt nguội mau hay cháy thêm?', 'A tight lid traps heat inside the pan even longer. Does trapping heat cool beans fast or darken them further?')],
                [q('Đổ thẳng hạt đang nóng vào túi rồi buộc miệng thật chặt', 'Pour the hot beans straight into a bag and tie it tight'),
                  q('Hạt nóng dồn chặt trong túi kín giữ nhiệt rất lâu, làm hạt cháy thêm và dễ làm hỏng túi, gây nguy hiểm.', 'Hot beans packed tightly in a closed bag trap heat, keep charring, and can unsafely melt or puff the bag.')]
              ],
              q('Hạt còn nóng thì các phản ứng hoá nâu vẫn chạy tiếp và làm hạt cháy thành than. Đổ hạt trải mỏng ra mẹt rồi quạt nguội nhanh là cách hạ nhiệt kịp thời để giữ đúng độ rang.',
                'While beans stay hot, browning reactions keep running and can char them black. Pouring them thin onto a tray and fanning fast drops the heat in time to keep the right roast.'),
              { svg: figC2, alt: q('Chảo hạt vừa đạt màu nâu trên bếp chỉ mũi tên sang ô dấu hỏi xem cần làm gì ngay lúc đó.', 'A pan of freshly browned beans on a stove points to a question mark box asking what to do right away.') })
          },
          {
            type: 'chain',
            title: q('Làm nguội, bảo toàn khối lượng và chiếc van trên túi cà phê', 'Cooling, conservation of mass, and the bag valve'),
            items: [
              { svg: figCoolTray, alt: altCoolTray,
                text: q('Đạt màu mong muốn phải đổ hạt ra mẹt, quạt nguội ngay; hạt cháy thành than không cứu lại được.', 'At the right brown, pour beans onto a tray and fan cool at once; charred beans cannot be restored.') },
              { svg: figConserveMass, alt: altConserveMass,
                text: q('Chất rời hạt không biến mất; tính cả hạt, khói, khí (và oxygen nếu có) thì tổng khối lượng giữ nguyên.', 'Escaping substances never vanish; counting beans, smoke, gases (and any oxygen reacted), total mass stays unchanged.') },
              { svg: figValveBag, alt: q('Bên trái là túi cà phê có chấm tròn van nhỏ gần miệng túi và mũi tên khí đi ra; bên phải phóng to van một chiều chỉ cho khí ra, chặn khí vào.', 'On the left, a coffee bag has a small round valve near the top with an outward gas arrow; on the right, a zoom shows the one-way valve letting gas out while blocking air in.'),
                text: q('Hạt mới rang còn nhả CO₂ nhiều ngày; van một chiều trên túi cho khí ra và ngăn không khí vào.', 'Freshly roasted beans emit CO₂ for days; a one-way bag valve lets gas exit while blocking outside air.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Tài liệu ghi hạt Robusta Buôn Ma Thuột rang ở 230–240 °C khoảng 15–21 phút; xong mẻ, hạt đổ ra mẹt tre quạt nguội.', 'Sources report Buon Ma Thuot Robusta roasted at 230–240 °C for 15–21 minutes, then spread on bamboo trays under fans.') },
          { type: 'callout', kind: 'myth', text: q('“Hạt nhẹ đi 15–20% nghĩa là khối lượng biến mất?” Sai. Nước, CO₂ và chất thơm chỉ rời hạt vào không khí, tổng khối lượng không đổi.', '“Does losing 15–20% mass mean matter vanished?” No. Water, CO₂ and aroma only left into the air; total mass stays equal.') },
          { type: 'callout', kind: 'model', text: q('Mức 10–12% nước, 180 °C, nhẹ đi 15–20% lấy từ tài liệu; các mẻ, bảng, số liệu câu hỏi và trò 1 đều là giả sử.', 'Figures 10–12% water, 180 °C and 15–20% loss come from sources; all exercise batches, tables, numbers and Game 1 cases are made up.') },
          { type: 'callout', kind: 'warning', text: q('Chảo và hạt rất nóng, có khói, hạt nổ dễ bắn; chỉ người lớn rang nơi thoáng, không đóng kín hạt nóng vào túi hay hũ.', 'Pan and beans get very hot, smoke, and popping beans can fly; only adults roast in airy spaces, never sealing hot beans in bags or jars.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ tóm tắt: hạt xanh rang trong chảo rồi cất túi có van; bốn ý gồm khô là vật lí, nâu là hoá học, khối lượng đủ và làm nguội mau.', 'Summary diagram: green beans roast in a pan then go into a valved bag; four points cover physical drying, chemical browning, conserved mass, and quick cooling.') },
        keyPoints: [
          { svg: figDryStage, alt: altDryStage, text: q('Đầu mẻ, nước có sẵn bay hơi: biến đổi vật lí.', 'First, existing water evaporates: a physical change.') },
          { svg: figBrownStage, alt: altBrownStage, text: q('Từ khoảng 180 °C, phản ứng tạo chất nâu, mùi thơm, khí.', 'From around 180 °C, reactions form brown matter, aroma and gas.') },
          { svg: figConserveMass, alt: altConserveMass, text: q('Hạt nhẹ đi vì chất bay ra; tổng khối lượng giữ nguyên.', 'Beans get lighter as gases leave; total mass stays unchanged.') },
          { svg: figCoolTray, alt: altCoolTray, text: q('Rang tới màu cần quạt nguội ngay; cất túi có van.', 'Fan beans cool at the right brown; store in valved bags.') }
        ],
        links: [
          { lesson: 'c8-reactions', note: q('Bài Phản ứng hoá học giúp tách rõ nước bay hơi (vật lí) với các phản ứng làm hạt hoá nâu tạo chất mới (hoá học).', 'Chemical Reactions separates evaporating water (physical) from browning reactions that form new substances (chemical).') },
          { lesson: 'c8-conservation', note: q('Bài Định luật bảo toàn khối lượng giải thích vì sao hạt rang nhẹ đi mà tổng khối lượng cả hạt và khí vẫn không đổi.', 'Conservation of Mass explains why roasted beans get lighter while total mass of beans and gases stays unchanged.') }
        ]
      },
      practice: {
        questions: [
          mc('c8cf-p1', 'connect',
            q('Nối với bài Bảo toàn khối lượng. Giả sử rang hạt cà phê trong bình chịu nhiệt thật kín, cân cả bình trước và sau khi nguội mà không mở nắp. Số cân ra sao?',
              'Link to Conservation of Mass. Suppose coffee beans are roasted in a sealed heat-proof jar, weighed before and after cooling without opening the lid. How does the reading change?'),
            [
              [q('Giảm đi vì nước và khí sinh ra đã tự tiêu biến hết khi nóng', 'Drops because water and new gases vanish completely when heated'),
                q('Trong biến đổi vật lí hay hoá học, các nguyên tử có tự biến mất khi bị đun nóng không?', 'In a physical or chemical change, do atoms ever vanish when heated?')],
              [q('Giữ nguyên vì hơi nước và khí bay khỏi hạt vẫn nằm trong bình', 'Stays the same because vapour and gases stay inside the jar'),
                q('Bình đóng thật kín giữ lại cả hạt, hơi nước và khí sinh ra nên tổng khối lượng trên cân không đổi.', 'The sealed jar keeps the beans, steam and new gases inside, so total mass on the scale stays equal.'), true],
              [q('Tăng thêm rõ rệt vì hạt phồng to thêm khoảng một nửa thể tích', 'Increases clearly because the beans swell bigger in volume'),
                q('Một vật nở to lên nhưng không thêm chất nào từ ngoài vào có làm cân chỉ nặng hơn không?', 'If an object swells in size with no extra matter entering, does a scale read heavier?')],
              [q('Giảm xuống vì hơi nước và khí không còn khối lượng nữa', 'Drops down because steam and gases have no mass at all'),
                q('Bơm đầy không khí vào quả bóng xẹp thì quả bóng nặng thêm chút ít; vậy chất khí có khối lượng không?', 'Pumping air into a flat ball makes it slightly heavier; do gases really have zero mass?')]
            ],
            q('Bình kín giữ nguyên mọi chất bên trong, gồm cả hạt rang, hơi nước và khí CO₂ vừa thoát khỏi hạt. Theo định luật bảo toàn khối lượng, số cân không đổi. Rang trong bình kín dễ gây áp suất lớn, chỉ làm bằng dụng cụ phòng thí nghiệm chuyên dụng.',
              'The sealed jar keeps every substance inside, including roasted beans, vapour and CO₂ released from them. By conservation of mass, the reading stays unchanged. Heating a sealed jar builds pressure and needs proper lab equipment.'),
            { svg: figP1, alt: q('Ba khung trung tính: bình kín chứa hạt xanh trên cân, bình kín chứa hạt nâu và hơi khí trên cân, cùng ô dấu hỏi về số cân.', 'Three neutral frames: sealed jar of green beans on a scale, sealed jar of brown beans and gas on a scale, and a question mark box asking the reading.') }),
          mc('c8cf-p2', 'find-error',
            q('Bạn Hà nói: “Hạt cà phê rang có màu nâu chỉ là do khói bếp bám ngoài vỏ, đem rửa sạch đi thì hạt sẽ xanh trở lại.” Bạn Hà nhầm ở đâu?',
              'Ha says: “Roasted coffee beans look brown only because stove smoke coats the outside; washing them clean turns them green again.” Where is Ha wrong?'),
            [
              [q('Khói bếp bám quá chặt nên phải chà xà phòng hạt mới xanh lại', 'Smoke sticks too tightly, so beans need soap to turn green'),
                q('Nếu bẻ đôi hạt cà phê đã rang, phần ruột bên trong có còn màu xanh như hạt sống không?', 'If you snap a roasted bean in half, is its inside still green like a raw bean?')],
              [q('Màu nâu vốn đã nằm sẵn dưới lớp vỏ xanh, chỉ chờ nóng là lộ ra', 'The brown colour already sat under the green skin waiting for heat'),
                q('Nếu cắt đôi một hạt cà phê nhân trước khi rang, bên trong hạt có màu nâu như hạt rang không?', 'If you slice a green coffee bean open before roasting, is the inside already brown like a roasted bean?')],
              [q('Nước rửa làm phai màu xanh sẵn có nên hạt mới không xanh lại', 'Washing water fades the old green colour so it stays away'),
                q('Khi rửa hạt cà phê xanh bằng nước sạch trước khi rang, hạt có tự hoá nâu thành cà phê rang không?', 'When you rinse green beans in plain water before roasting, do they turn brown like roasted beans?')],
              [q('Màu nâu do chất mới tạo ra tận ruột hạt, rửa không xanh lại', 'Brown comes from new matter right inside; washing cannot undo it'),
                q('Phản ứng hoá học lúc rang tạo ra chất màu nâu mới cả trong ruột hạt nên không thể rửa sạch để trở về hạt xanh.', 'Chemical reactions during roasting form new brown substances all through the bean, so washing cannot restore green beans.'), true]
            ],
            q('Bẻ đôi hạt rang thấy cả bên trong lẫn ngoài đều nâu, và rang bằng máy điện, không có khói bếp, hạt vẫn nâu. Màu nâu là chất mới từ biến đổi hoá học nên rửa nước không làm hạt xanh lại.',
              'Breaking a roasted bean shows brown right through, and beans still turn brown in an electric roaster with no stove smoke. The brown colour is a new substance from chemical changes, so washing never turns it green.'),
            { svg: figP2, alt: q('Ba khung trung tính: hạt cà phê nâu, cốc nước trong và ô dấu hỏi về chỗ nhầm của bạn Hà.', 'Three neutral frames: brown coffee bean, glass of water, and a question mark box asking where Ha is wrong.') }),
          mc('c8cf-p3', 'what-if',
            q('Giả sử trước khi rang, người ta khoan nhiều lỗ nhỏ xíu xuyên vào mỗi hạt cà phê xanh rồi rang bình thường. Tiếng nổ lách tách và độ phồng sẽ thay đổi thế nào?',
              'Suppose many tiny holes are drilled into each green coffee bean before normal roasting. How will the cracking sound and swelling change?'),
            [
              [q('Nổ nhỏ hoặc gần như không nổ, hạt cũng phồng ít hơn bình thường', 'Cracking is quieter or absent, and the beans swell much less'),
                q('Lỗ nhỏ cho hơi nước và khí thoát ra sớm, ít bị dồn ép nên hạt nứt nhẹ hơn và phồng ít hơn.', 'Tiny holes let steam and gas escape early instead of building pressure, so cracking and swelling drop.'), true],
              [q('Nổ to và nhiều lần hơn vì không khí nóng tràn thêm vào các lỗ', 'Cracking gets much louder as hot air rushes into every hole'),
                q('Tiếng nổ xảy ra khi hơi và khí bị nhốt chặt trong hạt ép vỡ vỏ. Có sẵn lỗ hở thì khí còn bị nhốt chặt không?', 'Cracking happens when trapped steam and gas push hard enough to split the bean wall. Can open holes trap gas tightly?')],
              [q('Tiếng nổ và độ phồng vẫn y hệt vì các lỗ nhỏ không liên quan', 'Cracking and swelling stay identical since tiny holes change nothing'),
                q('Quả bóng bay bị châm nhiều lỗ kim khi thổi vào có căng phồng và nổ bốp như quả bóng lành không?', 'If a balloon has pinholes poked in it, does it swell tight and pop like an intact balloon?')],
              [q('Hạt không thể hoá nâu được nữa vì nhiệt thoát hết qua các lỗ nhỏ', 'Beans can no longer turn brown because all heat leaks out'),
                q('Đặt hạt có lỗ trên chảo rất nóng thì hạt vẫn nóng lên bình thường. Phản ứng hoá nâu có cần hạt phải kín hơi không?', 'In a very hot pan, perforated beans still get hot. Do browning reactions require the bean to be airtight?')]
            ],
            q('Bình thường, hơi nước và khí bị nhốt trong hạt, ép càng lúc càng mạnh tới khi hạt nứt ra, kêu lách tách. Khoan sẵn lỗ nhỏ giúp khí thoát ra dễ dàng nên ít bị ép, hạt nổ nhỏ hơn và phồng ít hơn.',
              'Normally, trapped steam and gas build pressure until the bean wall splits with a crack. Pre-drilled holes let gases escape easily, reducing pressure so beans crack softer and swell less.'),
            { svg: figP3, alt: q('Hạt cà phê xanh có nhiều lỗ khoan nhỏ chỉ mũi tên sang ô dấu hỏi về tiếng nổ và độ phồng khi rang.', 'A green coffee bean with tiny drilled holes points to a question mark box asking about cracking and swelling during roasting.') }),
          {
            id: 'c8cf-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử rang 2 000 g hạt xanh chứa 12% nước, xong cân còn 1 640 g (coi như nước có sẵn bay hết). Phần khối lượng mất đi không phải nước có sẵn là mấy gam?',
              'Suppose 2,000 g of green beans with 12% water roast down to 1,640 g (assuming all starting water leaves). How many grams of mass lost are not the starting water?'),
            figure: { svg: figP4, alt: q('Chảo rang cạnh hai khung ghi 2 000 g chứa 12% nước và rang xong còn 1 640 g; bên dưới hỏi phần mất đi ngoài nước là bao nhiêu gam.', 'A roasting pan beside boxes showing 2,000 g with 12% water and 1,640 g after roasting; below asks how many grams of non-water mass were lost.') },
            answer: 120, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 360, feedback: q('360 g là tổng khối lượng cả mẻ bị mất đi, vẫn gồm phần nước có sẵn. Con đã trừ lượng nước ban đầu chưa?', '360 g is the total mass lost, still including starting water. Have you subtracted the starting water yet?') },
              { value: 240, feedback: q('240 g mới là khối lượng nước có sẵn trong 2 000 g hạt xanh. Đề hỏi phần mất đi còn lại không phải nước có sẵn.', '240 g is only the starting water in 2,000 g of green beans. The question asks for the remaining non-water loss.') },
              { value: 600, feedback: q('Con vừa cộng hai phần 360 g và 240 g lại. Nước có sẵn nằm trong phần bị mất đi nên phải trừ chứ không cộng.', 'You added 360 g and 240 g together. Starting water is inside the total loss, so subtract rather than add.') }
            ],
            wrongFeedback: q('Cả mẻ nhẹ đi bao nhiêu gam, và trong 2 000 g hạt xanh có bao nhiêu gam nước lúc đầu?', 'How many grams did the whole batch lose, and how many grams of starting water were in 2,000 g of green beans?'),
            hint: q('Tìm tổng khối lượng bị mất và lượng nước có sẵn trong hạt xanh trước; hai số ấy cộng lại hay trừ cho nhau?', 'Find the total mass lost and the starting water in the green beans first; should you add or subtract them?'),
            explain: q('Tổng khối lượng mất đi là 2 000 − 1 640 = 360 g. Nước có sẵn trong hạt xanh là 2 000 · 12% = 240 g. Phần mất đi không phải nước có sẵn (khí CO₂, hơi nước mới, chất thơm) là 360 − 240 = 120 g.',
              'Total mass lost is 2,000 − 1,640 = 360 g. Starting water in green beans is 2,000 · 12% = 240 g. Non-water loss (CO₂, new steam, aroma) is 360 − 240 = 120 g.')
          },
          {
            id: 'c8cf-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm việc xảy ra với một mẻ cà phê từ lúc bắt đầu rang tới khi cất giữ theo đúng thứ tự.',
              'Put these five events for a batch of coffee in the right order, from the start of roasting to storage.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty boxes numbered 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Hạt xanh mất dần nước có sẵn và ngả sang màu vàng', 'Green beans lose their starting water and turn yellow') },
              { text: q('Đường và chất đạm phản ứng làm hạt bắt đầu hoá nâu', 'Sugars and proteins react so the beans begin to brown') },
              { text: q('Khí bên trong ép mạnh làm hạt nứt, kêu lách tách', 'Trapped gas presses hard until beans crack aloud') },
              { text: q('Người rang đổ hạt ra mẹt rộng rồi quạt cho nguội', 'The roaster pours beans onto a tray and fans them cool') },
              { text: q('Hạt đã nguội hẳn được cất vào túi có van một chiều', 'Fully cooled beans are stored in a bag with a one-way valve') }
            ],
            wrongFeedback: q('Con kiểm từng cặp việc cạnh nhau: trạng thái của hạt ở bước trước đã mở đường cho bước ngay sau chưa?', 'Check each pair of steps side by side: does the bean state in the earlier step set up the next one?'),
            hint: q('Việc nào chỉ xảy ra được khi hạt đang rất nóng, việc nào phải chờ hạt nguội?', 'Which events can happen only while the beans are very hot, and which must wait until they cool?'),
            explain: q('Lúc đầu hạt mất nước có sẵn và ngả vàng, rồi đường và chất đạm phản ứng làm hạt hoá nâu. Hơi và khí ép mạnh làm hạt nứt kêu lách tách; đạt màu thì đổ ra mẹt quạt nguội, cuối cùng cất vào túi có van.',
              'First beans lose starting water and yellow, then sugars and proteins react to brown them. Trapped gas cracks them aloud; at the right colour they are fanned cool on a tray, then packed in a valved bag.')
          },
          mc('c8cf-p6', 'real-world',
            q('Bảng ghi bốn mẻ cà phê giả sử cùng loại hạt, cùng rang 14 phút, gồm nhiệt độ hạt cuối mẻ và cách làm lúc xong. Mẻ nào nâu vừa, thơm và ít khét nhất?',
              'The table shows four made-up batches of the same beans roasted 14 minutes, with end bean temperature and finish step. Which batch is medium brown, fragrant and least burnt?'),
            [
              [q('Mẻ A vì dừng ở 130 °C và quạt nguội ngay nên chắc chắn không khét', 'Batch A as 130 °C fanned cool right away can never burn'),
                q('130 °C còn dưới mức 180 °C để các phản ứng hoá nâu chạy mạnh. Mẻ A đã kịp hoá nâu và thơm chưa?', '130 °C is still below 180 °C where browning reactions run strongly. Has batch A browned and grown fragrant yet?')],
              [q('Mẻ B vì đạt 215 °C rồi để yên trong chảo nóng cho hạt thơm thêm', 'Batch B as 215 °C left in the hot pan grows more aroma'),
                q('Mẻ B đã đạt 215 °C mà vẫn nằm trong chảo nóng. Khi hạt còn rất nóng thì phản ứng hoá nâu có tự dừng không?', 'Batch B reached 215 °C yet stayed in the hot pan. Do browning reactions stop while beans stay very hot?')],
              [q('Mẻ C vì đạt 215 °C tạo màu thơm rồi quạt nguội ngay để dừng cháy', 'Batch C as 215 °C builds aroma and fanning stops burning'),
                q('215 °C đủ để phản ứng hoá nâu tạo mùi thơm, và đổ ra quạt nguội ngay giúp phản ứng dừng kịp lúc.', '215 °C lets browning reactions build aroma, and fanning cool at once stops them before charring.'), true],
              [q('Mẻ D vì lên tới 280 °C nên phản ứng chạy mạnh và thơm nhất', 'Batch D as 280 °C runs reactions strongest for most aroma'),
                q('280 °C đã vượt xa mức rang vừa. Ở nhiệt độ quá cao ấy, hạt còn nâu vừa hay đã cháy đen thành than?', '280 °C is far past a medium roast. At such high heat, do beans stay medium brown or char black?')]
            ],
            q('Mẻ C đạt 215 °C nên các phản ứng hoá nâu tạo đủ màu và mùi thơm, rồi quạt nguội ngay nên không bị cháy thêm. Mẻ A ở 130 °C chưa đủ nóng; mẻ B để trong chảo nóng nên cháy tiếp; mẻ D ở 280 °C bị rang quá thành khét.',
              'Batch C reaches 215 °C for colour and aroma, then cools right away under a fan to stop charring. Batch A at 130 °C is too cool; batch B stays hot in the pan; batch D at 280 °C over-roasts and burns.'),
            { svg: figP6, alt: q('Bảng bốn mẻ rang 14 phút: A 130 °C quạt ngay; B 215 °C để chảo; C 215 °C quạt ngay; D 280 °C quạt ngay.', 'Table of four 14-min batches: A 130 °C fan now; B 215 °C in pan; C 215 °C fan now; D 280 °C fan now.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống thực tế quanh việc bảo quản, kiểm chứng và giải thích chuyện rang cà phê. Các tình huống và tên người đều là giả sử.',
          'Three real-world situations around storing, testing and explaining coffee roasting. All scenarios and names are made up.'),
        questions: [
          mc('c8cf-a1', 'explain',
            q('Giả sử cô Lan mở tủ thấy túi cà phê mới rang tuần trước, không có van, đã phồng căng; hạt bên trong vẫn khô, thơm, không mốc. Giải thích nào hợp lí nhất?',
              'Suppose Aunt Lan opens a cupboard and finds a valveless bag of beans roasted last week puffed tight, though the beans stay dry, fragrant and mould-free. Which explanation fits best?'),
            [
              [q('Hạt rang bị ẩm mốc sinh khí độc nên túi đã hỏng, phải bỏ ngay', 'The beans went mouldy and made foul gas, so the bag spoiled'),
                q('Đề bài nói rõ hạt bên trong vẫn khô, thơm và không hề mốc. Vậy khí làm căng túi có phải do mốc không?', 'The prompt says the beans are still dry, fragrant and mould-free. Could mould explain the puffed bag?')],
              [q('Hạt rang còn giữ khí CO₂, thoát dần làm căng túi kín không van', 'Roasted beans hold CO₂ that slowly leaks and puffs the sealed bag'),
                q('Hạt mới rang tiếp tục nhả dần khí carbon dioxide nhiều ngày; không có van một chiều nên khí dồn làm căng túi.', 'Freshly roasted beans slowly release carbon dioxide for days; with no one-way valve, trapped gas puffs the bag.'), true],
              [q('Không khí ngoài tủ tự thấm qua vỏ túi kín để tràn vào bên trong', 'Outside air soaked right through the sealed bag wall inside'),
                q('Nếu túi đã hàn kín, không khí bên ngoài có tự chui vào đẩy căng túi lên cao hơn áp suất ngoài không?', 'If the bag is sealed shut, could outside air push itself in to make pressure inside higher than outside?')],
              [q('Hạt cà phê rang tiếp tục phồng to gấp đôi trong tủ nên đẩy căng túi', 'The roasted beans kept swelling to double size inside the cupboard'),
                q('Hạt đã nguội hẳn trong tủ một tuần rồi thì có còn nóng để tự phồng to thêm gấp đôi nữa không?', 'After sitting cool in the cupboard for a week, could roasted beans still swell to double their size?')]
            ],
            q('Sau khi rang, hạt cà phê vẫn còn giữ khí CO₂ và nhả dần nhiều ngày. Đóng vào túi kín không có van một chiều khiến khí thoát ra bị giữ lại và làm phồng căng túi, chứ không phải cà phê bị hỏng.',
              'After roasting, coffee beans still hold CO₂ and release it slowly over days. Sealed in a bag without a one-way valve, the escaping gas builds up and puffs the bag without meaning the beans spoiled.'),
            { svg: figA1, alt: q('Túi cà phê không có van bị phồng căng chỉ mũi tên sang ô dấu hỏi xem vì sao túi phồng.', 'A puffed valveless coffee bag points to a question mark box asking why it puffed up.') }),
          mc('c8cf-a2', 'real-world',
            q('Giả sử nhóm bạn muốn chứng minh rang cà phê tạo ra chất mới chứ không chỉ làm hạt mất nước, nhờ thầy cô làm giúp. Cách thử nào thuyết phục nhất?',
              'Suppose a group wants to show that roasting makes new substances rather than only drying beans, with a teacher helping. Which test is most convincing?'),
            [
              [q('Cân một mẻ hạt xanh trước và sau khi rang để thấy mẻ hạt nhẹ đi rõ rệt', 'Weigh one batch of green beans before and after roasting to see mass drop'),
                q('Phơi hay sấy cho bay hết nước cũng làm hạt nhẹ đi. Chỉ thấy nhẹ đi đã đủ chứng tỏ có chất mới chưa?', 'Simply drying off water also makes beans lighter. Does losing mass alone prove a new substance formed?')],
              [q('Nghiền nhỏ hạt xanh và hạt rang ra bột để xem loại nào mịn và tơi hơn', 'Grind green and roasted beans to powder to see which turns finer and drier'),
                q('Độ giòn giúp hạt dễ nghiền hơn, nhưng hạt sấy thật khô cũng giòn hơn hạt ướt. Điều đó đã chứng tỏ có chất mới chưa?', 'Brittleness makes grinding easier, yet dried beans get crisper too. Does fineness prove new substances formed?')],
              [q('Rang hai mẻ trong hai chảo khác nhau rồi so độ phồng', 'Roast two batches in two pans and compare swelling'),
                q('Cách này chỉ so kích thước giữa hai mẻ đều đã rang, chứ chưa đối chiếu với mẻ chỉ làm mất nước.', 'That only compares two roasted batches without testing against a batch that merely lost water.')],
              [q('Sấy 60 °C và rang nâu hai mẻ, ngâm nước cả hai rồi so màu, mùi', 'Dry one at 60 °C, roast one brown, soak both, compare colour, smell'),
                q('Trả nước lại cho cả hai mẻ giúp tách riêng việc mất nước: mẻ sấy vẫn xanh nhạt mùi, mẻ rang giữ nâu và thơm vì đã có chất mới.', 'Soaking both isolates water loss: dried beans stay green and plain, while roasted ones keep brown colour and aroma from new substances.'), true]
            ],
            q('Muốn chứng minh rang tạo chất mới, cần so với mẻ chỉ bị mất nước ở 60 °C tới khi không nhẹ thêm rồi ngâm nước lại cả hai. Mẻ sấy vẫn xanh và không thơm; mẻ rang vẫn giữ màu nâu và mùi thơm, chứng tỏ đã có chất mới.',
              'To prove roasting forms new substances, compare it with beans dried at 60 °C until mass stops dropping, then soak both again. The dried beans stay green and plain, while roasted beans stay brown and fragrant, proving new substances formed.'),
            { svg: figA2, alt: q('Ba khung trung tính: hai hạt xanh, hai hạt nâu và ô dấu hỏi về cách thử chứng minh có chất mới.', 'Three neutral frames: two green beans, two brown beans, and a question mark box asking how to prove new substances formed.') }),
          {
            id: 'c8cf-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con hỏi: “Rang xong mẻ cà phê nhẹ mất gần một phần năm khối lượng, vậy định luật bảo toàn khối lượng sai à?” Con trả lời bạn thế nào?',
              'Your friend asks: “After roasting, coffee beans lose nearly a fifth of their mass, so is the law of conservation of mass wrong?” How do you reply?'),
            figure: { svg: figA3, alt: q('Ba khung trung tính: ba hạt xanh nhỏ, ba hạt nâu to hơn và ô dấu hỏi xem hạt nhẹ đi có làm sai định luật không.', 'Three neutral frames: three small green beans, three larger brown beans, and a question mark box asking if getting lighter breaks the law.') },
            points: [
              q('Khẳng định định luật bảo toàn khối lượng vẫn đúng, khối lượng không tự biến mất.', 'States clearly that conservation of mass still holds and mass did not vanish.'),
              q('Hạt nhẹ đi vì nước cũ, khí CO₂, hơi nước mới và chất thơm đã bay vào không khí.', 'Beans get lighter as old water, CO₂, new steam and aroma escaped into the air.'),
              q('Tính cả hạt rang, khói, khí (và oxygen nếu phản ứng) thì tổng khối lượng giữ nguyên.', 'Counting beans, smoke, gases (and any reacted oxygen), total mass stays unchanged.')
            ],
            model: q('Định luật không sai đâu. Hạt nhẹ đi vì nước có sẵn cùng khí CO₂, hơi nước mới và chất thơm đã bay khỏi chảo vào không khí. Chúng không biến mất; nếu cân được cả hạt, khói, khí (tính cả oxygen nếu phản ứng) thì tổng khối lượng vẫn không đổi.',
              'The law is not wrong. The beans get lighter because their starting water plus CO₂, new steam and aroma left the pan into the air. None of that matter vanished; weighing the beans, smoke and gases together (plus any reacted oxygen) gives the same total mass.'),
            explain: q('Câu trả lời tốt khẳng định định luật bảo toàn khối lượng vẫn đúng, nêu rõ phần khối lượng hụt đã bay vào không khí (nước có sẵn, khí CO₂, hơi nước mới, chất thơm) và tổng khối lượng không đổi khi tính đủ mọi chất.',
              'A strong reply confirms conservation of mass still holds, notes the missing mass escaped into the air (starting water, CO₂, new steam, aroma), and explains total mass stays equal when all substances are counted.')
          }
        ],
        mission: q('Ở nhà (nhờ người lớn nướng): người lớn nướng một lát bánh mì tới vàng nâu; con đứng xa lò, nhìn màu và ngửi mùi trước, sau khi nướng. Đợi bánh nguội hẳn, con thử phun ít nước lên xem lát bánh có trắng lại không, rồi vẽ hai lát và viết 2 câu nói dấu hiệu nào cho thấy có chất mới.',
          'At home (with an adult toasting): have an adult toast a slice of bread until golden brown; stand back from the toaster, note colour and smell before and after. Once fully cool, mist a little water on it to see if it turns white again, draw both slices, and write 2 sentences on what signs show new substances formed.')
      },
      review: {
        cards: [
          { id: 'c8cf-r1', front: q('Khi rang cà phê, đoạn nào là biến đổi vật lí và đoạn nào là biến đổi hoá học?', 'During coffee roasting, which stage is a physical change and which is a chemical change?'),
            back: q('Đầu mẻ, 10–12% nước có sẵn bay hơi làm hạt ngả vàng: biến đổi vật lí. Từ khoảng 180 °C, đường và chất đạm phản ứng tạo chất nâu, mùi thơm, CO₂ và hơi nước mới: biến đổi hoá học.', 'First, 10–12% starting water evaporates and beans yellow: physical. From around 180 °C, sugars and proteins react into brown matter, aroma, CO₂ and new steam: chemical.') },
          { id: 'c8cf-r2', front: q('Vì sao hạt cà phê kêu lách tách và phồng to lên khi rang?', 'Why do coffee beans crack aloud and swell up during roasting?'),
            back: q('Hơi nước và khí sinh ra bị nhốt trong hạt, nóng lên ép càng mạnh tới lúc hạt nứt ra và kêu. Hạt phồng thêm khoảng một nửa, ruột xốp nhiều lỗ.', 'Trapped steam and gas push harder as heat rises until the bean wall splits with a crack. Beans swell by about half with an airy porous centre.') },
          { id: 'c8cf-r3', front: q('Hạt rang nhẹ đi khoảng 15–20% có trái định luật bảo toàn khối lượng không? Vì sao?', 'Does losing 15–20% mass during roasting break conservation of mass? Why?'),
            back: q('Không. Phần hụt là nước có sẵn, CO₂, hơi nước mới và chất thơm bay vào không khí. Tính đủ cả hạt, khói, khí (và oxygen nếu phản ứng) thì tổng khối lượng không đổi.', 'No. The lost mass left into the air as starting water, CO₂, new steam and aroma. Counting beans, smoke, gases (and any reacted oxygen), total mass stays equal.') },
          { id: 'c8cf-r4', front: q('Vì sao rang vừa màu phải đổ ra quạt nguội ngay, và túi cà phê hay có van một chiều?', 'Why fan beans cool right at the target colour, and why do coffee bags have a one-way valve?'),
            back: q('Hạt còn nóng thì phản ứng vẫn chạy tiếp, dễ cháy thành than không cứu lại được. Sau rang hạt còn nhả CO₂ nhiều ngày, nên van một chiều cho khí ra mà chặn không khí vào.', 'While hot, reactions keep running and can char beans irreversibly. After roasting, beans emit CO₂ for days, so a one-way valve lets gas out while blocking outside air.') },
          { id: 'c8cf-r5', front: q('Cần nhớ nguyên tắc an toàn nào khi người lớn rang cà phê?', 'What safety rules matter when an adult roasts coffee?'),
            back: q('Chảo rang và hạt rất nóng, có khói, hạt nổ có thể bắn ra. Chỉ người lớn rang ở chỗ thoáng, không cho hạt nóng vào túi hay hũ rồi đậy kín.', 'The pan and beans get very hot, smoke, and popping beans can fly. Only adults roast in an airy spot, never sealing hot beans in a bag or jar.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
