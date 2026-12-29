/* Lesson: c8-tofu — Đậu phụ: sao vài ca nước chua làm cả nồi sữa đậu đông lại? /
 * Tofu: how can a little sour water set a whole pot of soy milk?:
 * vì sao hạt đậu tương giàu protein khi xay lọc thành sữa đậu vẫn lỏng nhờ các hạt protein
 * mang điện tích âm đẩy nhau; đun nóng làm chuỗi protein bung ra; thêm nước chua (acid) kéo pH
 * về khoảng 4,5–5,5 làm giảm điện tích âm, hoặc dùng muối calcium/magnesium cho thực phẩm
 * (CaSO₄, MgCl₂) có ion Ca²⁺, Mg²⁺ nối các hạt protein thành mạng lưới giữ nước và chất béo
 * tạo óc đậu; vừa đủ nước chua thì đậu mịn, thiếu thì nước đục đậu nhão, thừa thì mạng co chặt
 * đậu cứng; ép nặng thêm làm nước chảy bớt nên bìa đậu chắc hơn, nhẹ hơn, lượng protein gần như cũ;
 * chuyện nghề đậu Mơ (Mai Động) và đậu làng Chài (Võng La), Hà Nội; an toàn khi đun sữa đậu sôi kĩ
 * sau khi bọt xẹp và không dùng thạch cao xây dựng
 * (bài mở rộng của phần Acid, base và thang pH, KHTN 8).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-27; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Wang và cộng sự 2023, From Soybeans to Tofu: The Underlying Chemistry,
 *   https://doi.org/10.1021/acs.jchemed.3c00096 [trích]:
 *   acid đưa pH về 4,5–5,5; trung hoà điện tích âm; protein thôi đẩy nhau và dính lại.
 * - Guan và cộng sự 2021, Changes of Soybean Protein during Tofu Processing,
 *   https://www.mdpi.com/2304-8158/10/7/1594 [trích]:
 *   đun làm protein bung ra; muối calcium, magnesium; nước tách ra lên men làm chất đông;
 *   nhiều chất đông hơn thì gel chắc hơn, giữ ít nước hơn; cơ chế với muối còn được bàn.
 * - Shi và cộng sự 2020,
 *   https://academic.oup.com/ijfst/article/55/3/1218/7805698 [trích]:
 *   đậu làm bằng nước chua lên men có pH 5,2; mạng giữ nước và giọt béo.
 * - VOV2 14/01/2021,
 *   https://vov.vn/van-hoa/thao-thom-bia-dau-lang-mo-830516.vov [trích]:
 *   ngâm 3–4 giờ; nước chua từ mẻ trước; nhiều quá thì cứng, ít quá thì non.
 * - Ngôi Sao 09/06/2015,
 *   https://ngoisao.vnexpress.net/dau-phu-co-truyen-lang-mo-3103189.html [trích]:
 *   mùa đông ngâm 5–6 giờ; ép khoảng 10 phút.
 * - Sở Văn hoá và Thể thao Hà Nội 22/08/2020,
 *   https://sovhtt.hanoi.gov.vn/dau-phu-lang-chai-vong-la/ [trích]:
 *   đậu làng Chài (Võng La).
 * - Thanh Niên 29/05/2005,
 *   https://thanhnien.vn/che-bien-dau-hu-bang-cong-nghe-kinh-hoang-185196039.htm [trích]:
 *   mẫu thạch cao xây dựng có chì, asen; không kể tên người hay cơ sở.
 * - Trung tâm CDC tỉnh Quảng Đông 19/06/2019,
 *   https://wsjkw.gd.gov.cn/qmjk/content/mpost_2517534.html [trích]:
 *   bọt nổi lúc 80–90 °C chưa phải đã sôi; phải đun tiếp vài phút; sữa chưa chín gây buồn nôn, đau bụng.
 *
 * Lưu ý số liệu và phạm vi: giải thích điện tích âm đẩy nhau và acid làm mất bớt điện tích âm ở mức
 * lớp 8, không gọi hiện tượng đông tụ protein là phản ứng trung hoà acid với base. Mọi số liệu trong
 * câu hỏi (10 kg, 36%, 75%, 9%, bốn cốc pH, bảng bốn mẻ thử) và các ca ở trò 1 đều là giả sử
 * (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-tofu/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, ellipse = D.ellipse,
    soyBean = D.soyBean, pot = D.pot, cup = D.cup, ladle = D.ladle,
    curdHeap = D.curdHeap, tofuBlock = D.tofuBlock, pressMould = D.pressMould,
    lemon = D.lemon, proteinDot = D.proteinDot;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    LINE = '#334155', SURF = '#0284c7', MIST = '#e0f2fe', SLATE = '#64748b',
    AMBER = '#d97706', GOLD = '#f59e0b', CREAM = '#fef9c3', MILK = '#fefce8',
    WHEY = '#fde68a', CURD = '#fffbeb', BEAN_DARK = '#a16207';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|mm|cm|m|%|°C|giây|phút|giờ|ngày|ca|mẻ|lần|cốc|thìa)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (g|kg|mm|cm|m|%|°C|seconds?|minutes?|hours?|days?|ladles?|batches?|times?|cups?|teaspoons?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: hot pot of soy milk -> cooled pot + ? ---------- */
  var figHook = card(
    pot(44, 62, 108, 76, MILK, true) +
    go(174, 98, 224, 98, AMBER, 5) +
    rect(236, 34, 138, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    pot(246, 72, 66, 58, MILK, false) +
    same(350, 108, '?', RED, 36) +
    lab(100, 198, 'sữa đậu nóng', 'hot soy milk', INK) +
    lab(300, 198, 'để nguội sao?', 'when cooled?', BLUE),
    240
  );

  /* ---------- learning chain 1: beans -> negative repel -> heating -> acid network -> salts ---------- */
  var figBeans = card(
    soyBean(58, 64, 9) + soyBean(92, 56, 9) + soyBean(122, 70, 9) +
    soyBean(68, 102, 9) + soyBean(102, 96, 9) + soyBean(84, 128, 9) +
    go(152, 92, 206, 92, AMBER, 5) +
    cup(230, 40, 106, 110, MILK, 0.76) +
    dot(256, 92, 3.5, AMBER) + dot(282, 108, 3.5, AMBER) + dot(308, 94, 3.5, AMBER) +
    dot(268, 126, 3.5, AMBER) + dot(298, 124, 3.5, AMBER) +
    lab(200, 198, 'xay đậu, lọc bã được sữa', 'grind beans, strain pulp', AMBER),
    240
  );

  var figRepel = card(
    rect(34, 26, 332, 134, MILK, LINE, 2, 12) +
    proteinDot(104, 68, 14, true) + proteinDot(214, 64, 14, true) +
    proteinDot(302, 74, 14, true) + proteinDot(144, 124, 14, true) +
    proteinDot(264, 126, 14, true) +
    go(148, 66, 124, 66, RED, 3.5) + go(170, 66, 194, 66, RED, 3.5) +
    go(192, 125, 164, 125, RED, 3.5) + go(214, 125, 244, 125, RED, 3.5) +
    lab(200, 198, 'điện tích âm đẩy nhau', 'negative charges repel', RED),
    240
  );

  var figHeat = card(
    rect(24, 32, 138, 124, MILK, SLATE, 2, 10) +
    dot(64, 72, 14, CREAM, AMBER) + dot(116, 110, 14, CREAM, AMBER) +
    path('M56,72 Q64,60 72,72 Q64,84 56,72 M108,110 Q116,98 124,110 Q116,122 108,110', AMBER, 2.4) +
    path('M186,62 Q196,42 206,62 Q196,54 186,62 Z', RED, 2) +
    go(172, 94, 226, 94, RED, 5) +
    rect(238, 32, 138, 124, CREAM, AMBER, 2, 10) +
    path('M254,66 Q274,52 294,66 Q314,80 334,66 Q348,58 360,66', AMBER, 3.2, ' stroke-linecap="round"') +
    path('M254,118 Q274,104 294,118 Q314,132 334,118 Q348,110 360,118', AMBER, 3.2, ' stroke-linecap="round"') +
    dot(306, 92, 3, RED) + dot(280, 92, 3, RED) + dot(332, 92, 3, RED) +
    lab(100, 198, 'cuộn tròn', 'folded up', INK) +
    lab(300, 198, 'bung ra, lỏng', 'unfolded, liquid', RED),
    240
  );

  var figAcidNet = card(
    rect(22, 28, 140, 122, MILK, SLATE, 2, 10) +
    proteinDot(60, 62, 11, true) + proteinDot(124, 60, 11, true) +
    proteinDot(88, 114, 11, true) + proteinDot(134, 118, 11, true) +
    dot(198, 48, 5, GOLD, AMBER) + dot(198, 66, 4.5, GOLD, AMBER) +
    go(172, 92, 224, 92, AMBER, 5) +
    rect(234, 28, 144, 122, WHEY, AMBER, 2.2, 10) +
    path('M264,62 L308,56 L346,72 M264,62 L278,108 L326,102 L346,72 M278,108 L314,130 L326,102 M308,56 L326,102', AMBER, 3.6, ' stroke-linecap="round"') +
    proteinDot(264, 62, 9, false) + proteinDot(308, 56, 9, false) + proteinDot(346, 72, 9, false) +
    proteinDot(278, 108, 9, false) + proteinDot(326, 102, 9, false) + proteinDot(314, 130, 8, false) +
    dot(292, 82, 4.5, SURF) + dot(336, 124, 4.5, SURF) + dot(254, 126, 4.5, GOLD) +
    lab(200, 198, 'pH 4,5–5,5: kết mạng', 'pH 4.5–5.5: curd mesh', GREEN),
    244
  );

  var figSalts = card(
    rect(26, 26, 348, 118, MILK, SURF, 2, 12) +
    path('M90,84 H158 M242,84 H310', SURF, 3.2) +
    proteinDot(90, 84, 16, true) + proteinDot(158, 84, 16, true) +
    dot(124, 84, 11, '#dbeafe', BLUE) +
    path('M119,84 H129 M124,79 V89', BLUE, 2.4, ' stroke-linecap="round"') +
    proteinDot(242, 84, 16, true) + proteinDot(310, 84, 16, true) +
    dot(276, 84, 11, '#dbeafe', BLUE) +
    path('M271,84 H281 M276,79 V89', BLUE, 2.4, ' stroke-linecap="round"') +
    same(200, 174, 'CaSO₄ · MgCl₂', BLUE, 22) +
    lab(200, 210, 'ion dương nối protein', 'positive ions bridge', BLUE),
    248
  );

  /* ---------- learning chain 2 (BEFORE c2: does NOT show pouring slowly or stopping!) ---------- */
  var figTooLittle = card(
    cup(126, 30, 148, 126, MILK, 0.8) +
    dot(154, 72, 3.5, AMBER) + dot(188, 82, 3.5, AMBER) + dot(224, 74, 3.5, AMBER) +
    dot(248, 96, 3.5, AMBER) + dot(166, 108, 3.5, AMBER) + dot(236, 124, 3.5, AMBER) +
    dot(194, 134, 9, CURD, AMBER) + dot(212, 138, 8, CURD, AMBER) +
    lab(200, 198, 'thiếu: nước đục, đậu nhão', 'too little: milky, soft', AMBER),
    240
  );

  var figTooMuch = card(
    tofuBlock(136, 44, 128, 84, true) +
    path('M152,60 L248,112 M248,60 L152,112', AMBER, 2.2) +
    dot(96, 76, 5, SURF) + dot(108, 112, 5, SURF) + dot(304, 74, 5, SURF) + dot(292, 114, 5, SURF) +
    dot(176, 146, 5, SURF) + dot(224, 146, 5, SURF) +
    lab(200, 198, 'thừa: mạng co, đậu cứng', 'too much: tight, hard', RED),
    240
  );

  /* ---------- learning chain 3: pressing -> whey fermentation -> Hanoi villages ---------- */
  var figPress = card(
    pressMould(136, 30, 128, 92, 22) +
    dot(176, 158, 4.5, SURF) + dot(200, 164, 4.5, SURF) + dot(224, 158, 4.5, SURF) +
    lab(200, 198, 'ép khuôn khoảng 10 phút', 'press about 10 minutes', BLUE),
    240
  );

  var figWheyPress = card(
    pressMould(38, 32, 108, 84, 32) +
    dot(76, 154, 4, GOLD) + dot(108, 154, 4, GOLD) +
    go(162, 100, 214, 100, GOLD, 5) +
    cup(236, 46, 98, 104, WHEY, 0.72) +
    dot(268, 118, 3.5, AMBER) + dot(296, 102, 3.5, AMBER) + dot(284, 84, 3.5, AMBER) +
    lab(100, 198, 'ép nặng chắc', 'heavier, firm', BLUE) +
    lab(300, 198, 'lên men chua', 'ferments sour', AMBER),
    240
  );

  var figVillages = card(
    cup(42, 46, 112, 100, MIST, 0.74) +
    soyBean(72, 110, 7) + soyBean(98, 106, 7) + soyBean(124, 112, 7) +
    soyBean(84, 128, 7) + soyBean(112, 128, 7) +
    path('M200,18 V166', '#cbd5e1', 2) +
    rect(238, 54, 86, 36, '#cbd5e1', LINE, 2, 6) +
    rect(232, 90, 98, 42, '#94a3b8', LINE, 2, 6) +
    rect(334, 72, 30, 44, '#64748b', LINE, 2, 4) +
    path('M232,108 L216,124', MILK, 4, ' stroke-linecap="round"') +
    lab(100, 198, 'ngâm 3–6 giờ', 'soak 3–6 h', BLUE) +
    lab(300, 198, 'Mơ & Chài', 'Mo & Chai', AMBER),
    240
  );

  /* ---------- summary diagram ---------- */
  var figSummary = card(
    pot(24, 48, 72, 62, MILK, false) +
    go(106, 79, 142, 79, AMBER, 5) +
    ladle(156, 56, 34, 28, WHEY, LINE) +
    dot(173, 96, 4.5, GOLD) + dot(173, 112, 4.5, GOLD) +
    go(238, 79, 274, 79, GREEN, 5) +
    tofuBlock(286, 48, 86, 62, true) +
    path('M20,136 H380', '#cbd5e1', 2) +
    path('M200,144 V266', '#cbd5e1', 2) +
    lab(100, 174, 'điện âm đẩy', 'neg. repel', RED) +
    lab(300, 174, 'acid, muối', 'acid or salt', BLUE) +
    lab(100, 232, 'vừa nước chua', 'right amount', GREEN) +
    lab(300, 232, 'đun sôi kĩ', 'boil well', AMBER),
    274
  );

  /* ---------- question figures (NO answers shown, neutral frames!) ---------- */
  var figC1 = card(
    rect(14, 30, 112, 128, '#ffffff', SLATE, 2.2, 10) +
    same(70, 56, 'A', INK, 22) +
    pot(38, 86, 64, 52, MILK, true) +
    rect(144, 30, 112, 128, '#ffffff', SLATE, 2.2, 10) +
    same(200, 56, 'B', INK, 22) +
    pot(168, 88, 64, 50, WHEY, false) +
    dot(192, 98, 5, CURD, AMBER) + dot(208, 98, 5, CURD, AMBER) +
    dot(200, 74, 4, GOLD) +
    rect(274, 30, 112, 128, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 108, '?', RED, 36) +
    lab(200, 198, 'sao chỉ nồi B có óc đậu?', 'why only pot B curds?', BLUE),
    244
  );

  var figC2 = card(
    rect(22, 40, 156, 114, '#ffffff', SLATE, 2.2, 10) +
    pot(50, 74, 100, 66, MILK, false) +
    dot(84, 86, 5, CURD, AMBER) + dot(114, 84, 4.5, CURD, AMBER) +
    go(190, 97, 234, 97, SURF, 5) +
    rect(246, 40, 130, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(311, 108, '?', RED, 36) +
    lab(200, 198, 'nước còn đục: làm gì?', 'still milky: next step?', BLUE),
    240
  );

  var figP1 = card(
    rect(12, 12, 182, 118, '#ffffff', SLATE, 2, 10, ' class="cup-card"') +
    lab(103, 44, 'A · Vôi', 'A · Lime', SLATE) +
    same(103, 110, 'pH 12', INK, 24) +

    rect(206, 12, 182, 118, '#ffffff', SLATE, 2, 10, ' class="cup-card"') +
    lab(297, 44, 'B · Chanh', 'B · Lemon', SLATE) +
    lab(297, 92, 'pH 2,5', 'pH 2.5', INK) +

    rect(12, 138, 182, 118, '#ffffff', SLATE, 2, 10, ' class="cup-card"') +
    lab(103, 170, 'C · Nước', 'C · Water', SLATE) +
    same(103, 236, 'pH 7', INK, 24) +

    rect(206, 138, 182, 118, '#ffffff', SLATE, 2, 10, ' class="cup-card"') +
    lab(297, 170, 'D · Rửa bát', 'D · Soap', SLATE) +
    same(297, 236, 'pH 9', INK, 24) +

    lab(200, 286, 'cốc nào kéo pH xuống?', 'which cup lowers pH?', BLUE),
    324
  );

  var figP2 = card(
    rect(18, 40, 108, 112, '#ffffff', SLATE, 2.2, 10) +
    pot(38, 72, 68, 62, MILK, true) +
    rect(144, 40, 108, 112, '#ffffff', SLATE, 2.2, 10) +
    curdHeap(198, 130, 'mid') +
    rect(270, 40, 112, 112, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(326, 108, '?', RED, 36) +
    lab(200, 198, 'nước bay hết: sai đâu?', 'boiled dry: what error?', RED),
    244
  );

  var figP3 = card(
    rect(14, 30, 112, 128, '#ffffff', SLATE, 2.2, 10) +
    same(70, 52, 'A', INK, 22) +
    pressMould(38, 78, 64, 52, 14) +
    rect(144, 30, 112, 128, '#ffffff', SLATE, 2.2, 10) +
    same(200, 52, 'B', INK, 22) +
    pressMould(168, 64, 64, 52, 28) +
    rect(274, 30, 112, 128, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 108, '?', RED, 36) +
    lab(200, 198, 'ép nặng gấp đôi: sao?', 'double weight: result?', BLUE),
    244
  );

  var figP4 = card(
    rect(18, 46, 76, 86, '#fef3c7', BEAN_DARK, 2, 14) +
    soyBean(44, 74, 7) + soyBean(68, 74, 7) + soyBean(56, 94, 7) + soyBean(44, 112, 7) + soyBean(68, 112, 7) +
    rect(108, 18, 276, 56, MIST, SURF, 2, 10) +
    lab(246, 41, '10 kg · 36% đạm', '10 kg · 36% prot.', BLUE) +
    rect(108, 86, 276, 56, '#f1f5f9', SLATE, 2, 10) +
    lab(246, 109, 'vào 75% · đậu 9%', '75% in · 9% tofu', INK) +
    lab(200, 194, 'được ? kg đậu phụ', 'how many kg tofu?', RED),
    236
  );

  var figP5 = card(
    soyBean(38, 40, 8) + soyBean(56, 36, 8) +
    tofuBlock(332, 22, 48, 34, true) +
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
    rect(12, 10, 88, 56, MIST, SURF, 2, 8) + lab(56, 33, 'Mẻ', 'Batch', BLUE) +
    rect(108, 10, 136, 56, MIST, SURF, 2, 8) + lab(176, 33, 'Độ đục', 'Cloudy', BLUE) +
    rect(252, 10, 136, 56, MIST, SURF, 2, 8) + lab(320, 33, 'Độ cứng', 'Firmness', BLUE) +

    rect(12, 72, 88, 56, '#ffffff', SLATE, 2, 8, ' class="batch-row"') + same(56, 108, 'A', INK, 22) +
    rect(108, 72, 136, 56, '#ffffff', SLATE, 2, 8) + same(176, 108, '40%', INK, 22) +
    rect(252, 72, 136, 56, '#ffffff', SLATE, 2, 8) + same(320, 108, '1', INK, 22) +

    rect(12, 134, 88, 56, '#ffffff', SLATE, 2, 8, ' class="batch-row"') + same(56, 170, 'B', INK, 22) +
    rect(108, 134, 136, 56, '#ffffff', SLATE, 2, 8) + same(176, 170, '3%', INK, 22) +
    rect(252, 134, 136, 56, '#ffffff', SLATE, 2, 8) + same(320, 170, '5', INK, 22) +

    rect(12, 196, 88, 56, '#ffffff', SLATE, 2, 8, ' class="batch-row"') + same(56, 232, 'C', INK, 22) +
    rect(108, 196, 136, 56, '#ffffff', SLATE, 2, 8) + same(176, 232, '2%', INK, 22) +
    rect(252, 196, 136, 56, '#ffffff', SLATE, 2, 8) + same(320, 232, '9', INK, 22) +

    rect(12, 258, 88, 56, '#ffffff', SLATE, 2, 8, ' class="batch-row"') + same(56, 294, 'D', INK, 22) +
    rect(108, 258, 136, 56, '#ffffff', SLATE, 2, 8) + same(176, 294, '14%', INK, 22) +
    rect(252, 258, 136, 56, '#ffffff', SLATE, 2, 8) + same(320, 294, '4', INK, 22) +

    lab(200, 344, 'đục ≤ 5% và cứng 4–6?', '≤ 5% & firm 4–6?', RED),
    384
  );

  var figA1 = card(
    rect(18, 40, 108, 112, '#ffffff', SLATE, 2.2, 10) +
    lemon(72, 58, 10) + dot(72, 74, 3, GOLD) +
    cup(42, 82, 60, 58, MILK, 0.72) +
    rect(144, 40, 108, 112, '#ffffff', SLATE, 2.2, 10) +
    cup(168, 72, 60, 68, WHEY, 0.74) +
    dot(186, 106, 5, CURD, AMBER) + dot(204, 114, 5.5, CURD, AMBER) + dot(196, 126, 5, CURD, AMBER) +
    rect(270, 40, 112, 112, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(326, 108, '?', RED, 36) +
    lab(200, 198, 'vắt chanh bị vón: sao?', 'lemon curdles it: why?', BLUE),
    244
  );

  var figA2 = card(
    rect(24, 38, 156, 116, '#ffffff', SLATE, 2.2, 10) +
    rect(38, 62, 54, 72, '#cbd5e1', LINE, 2, 8) +
    path('M48,86 H82 M48,104 H82', SLATE, 2.5) +
    pot(108, 78, 58, 56, MILK, false) +
    go(190, 96, 238, 96, SURF, 5) +
    rect(250, 38, 126, 116, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(313, 108, '?', RED, 36) +
    lab(200, 198, 'thạch cao xây: làm sao?', 'builder gypsum: decide?', RED),
    244
  );

  var figA3 = card(
    rect(18, 40, 108, 110, '#ffffff', SLATE, 2.2, 10) +
    cup(42, 62, 60, 72, WHEY, 0.74) +
    rect(144, 40, 108, 110, '#ffffff', SLATE, 2.2, 10) +
    tofuBlock(162, 72, 72, 52, true) +
    rect(270, 40, 112, 110, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(326, 108, '?', RED, 36) +
    lab(200, 198, 'pha nước chua: đáp sao?', 'sour whey toxic: reply?', RED),
    240
  );

  var altRepel = q('Năm hạt protein có dấu trừ đứng tách xa nhau trong sữa đậu kèm các mũi tên đẩy nhau ra hai phía.',
    'Five negatively charged protein particles spaced apart in soy milk with arrows pushing each other away.');
  var altAcidNet = q('Bên trái là các hạt protein mang điện âm tách rời; qua giọt nước chua sang phải, chúng nối thành mạng lưới giữ nước và chất béo.',
    'On the left, separated negative protein particles; after sour whey on the right, they link into a mesh holding water and fat.');
  var altPress = q('Khuôn ép đậu lót vải có vật nặng đặt phía trên và các giọt nước chảy xuống đáy.',
    'A cloth-lined tofu mould pressed by a weight on top with water droplets draining below.');
  var altBeans = q('Các hạt đậu tương vàng chỉ mũi tên sang cốc sữa đậu trắng mịn có nhiều hạt protein nhỏ lơ lửng.',
    'Yellow soybeans point to a glass of smooth white soy milk with tiny floating protein particles.');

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
    id: 'c8-tofu',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng hoá học lớp 8. Vài ca nước chua làm gì mà cả nồi sữa đậu đông lại?',
      'Grade 8 chemistry extension. How can a little sour water set a whole pot of soy milk?'),
    terms: [
      q('sữa đậu tương', 'soy milk'),
      q('protein', 'protein'),
      q('óc đậu', 'tofu curds'),
      q('nước chua', 'sour whey'),
      q('khuôn đậu', 'tofu mould')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'HTV - Đài Hà Nội', verified: '2026-12-27', title: q('Đậu phụ làng Mơ', 'Tofu of Mo village (Vietnamese)'), url: 'https://www.youtube.com/watch?v=ZT9IDtZWL8E' },
      { kind: 'video', lang: 'en', source: 'Food Unwrapped', verified: '2026-12-27', title: q('Nigari dùng để làm gì? (tiếng Anh)', 'What is nigari and how is it used?'), url: 'https://www.youtube.com/watch?v=m9MX24LXChU' }
    ],
    steps: {
      hook: {
        scenario: q('Ở làng Mơ (Mai Động, Hà Nội), thợ làm đậu xay đậu tương với nước, lọc bã rồi đun sôi kĩ một nồi sữa đậu trắng mịn. Bây giờ thợ muốn nồi sữa đông thành óc đậu để ép thành bìa.',
          'In Mo village (Mai Dong, Hanoi), tofu makers grind soybeans with water, strain out the pulp, and boil a pot of smooth white soy milk. Next they want it to set into curds for pressing.'),
        prompt: q('Nếu cứ để yên nồi sữa đậu nóng ấy nguội đi ngoài trời, con đoán nồi sữa sẽ thế nào?',
          'If that pot of hot soy milk is simply left alone to cool down, what do you guess happens?'),
        figure: { svg: figHook, alt: q('Nồi sữa đậu nóng bốc hơi chỉ mũi tên sang nồi sữa để nguội kèm dấu hỏi.',
          'A steaming pot of hot soy milk points to a cooled pot and a question mark.') },
        options: [
          { text: q('Đông đặc thành khối mềm giống hệt nồi thạch rau câu', 'Sets into a soft block just like a pot of jelly') },
          { text: q('Vẫn là sữa lỏng, chỉ nổi lớp váng mỏng trên mặt', 'Stays liquid milk with a thin skin on top') },
          { text: q('Tự lắng hết bã trắng đặc xuống tận đáy nồi', 'Settles into thick paste at the bottom') }
        ],
        answer: 1,
        reveal: q('Để nguội, nồi sữa đậu **vẫn là sữa lỏng**, chỉ có lớp váng mỏng chứ không đông như thạch. Muốn có óc đậu, thợ làng Mơ rót thêm vài ca nước chua để dành từ mẻ trước. Lạ thật, vài ca nước trong ấy làm gì mà cả nồi sữa đông lại?',
          'Left to cool, soy milk **stays liquid**, forming only a thin skin rather than setting like jelly. To get curds, Mo village makers pour in a few ladles of sour whey saved from an earlier batch. How can a little clear sour water set a whole pot?')
      },
      explore: {
        intro: q('Mọi ca ở trò 1 đều là mô hình giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All cases in Game 1 are made-up models. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'c8-tofu/lab',
        tasks: [
          { id: 'c8tf-t1', auto: true, text: q('Mở Óc đậu nhiều hơn hay ít hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open More curds or fewer curds? Get 4 cases right on the first guess.') },
          { id: 'c8tf-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue tell you? Get 4 cases right on the first guess.') },
          { id: 'c8tf-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, những thay đổi nào làm tăng hoặc giảm lượng óc đậu, và thay đổi nào không làm khác đi?', 'Answer for yourself, then tick: in Game 1, which changes gave more or fewer curds, and which ones made no difference?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao sữa đậu lỏng và nước chua làm sữa đông?', 'Why is soy milk liquid and how does sour whey set it?'),
            items: [
              { svg: figBeans, alt: altBeans,
                text: q('Hạt đậu tương giàu protein (chất đạm). Xay với nước, lọc bỏ bã thì được sữa đậu trắng mịn.', 'Soybeans are rich in protein. Grinding with water and straining the pulp gives smooth white soy milk.') },
              { svg: figRepel, alt: altRepel,
                text: q('Trong sữa đậu, vô số hạt protein mang điện tích âm nên đẩy nhau, lơ lửng chứ không dính lại.', 'Inside soy milk, tiny protein particles carry negative charges so they repel each other and stay floating.') },
              { svg: figHeat, alt: q('Bên trái là các chuỗi protein cuộn tròn; qua sức nóng sang phải, chuỗi bung mở ra nhưng vẫn tách rời.', 'On the left, folded protein chains; after heating on the right, the chains uncurl yet stay apart.'),
                text: q('Đun nóng làm các chuỗi protein đang cuộn tròn bung mở ra, nhưng vẫn còn đẩy nhau nên sữa vẫn lỏng.', 'Heating uncurls the folded protein chains, yet they still repel one another so the milk stays liquid.') },
              { svg: figAcidNet, alt: altAcidNet,
                text: q('Acid kéo pH xuống 4,5–5,5, làm giảm điện tích âm để protein dính thành mạng giữ nước và chất béo.', 'Acid lowers pH to 4.5–5.5, cutting negative charge so particles join into a mesh holding water and fat.') },
              { svg: figSalts, alt: q('Hai cặp hạt protein mang dấu trừ được nối với nhau nhờ các hạt ion dương xanh dương, bên dưới ghi CaSO₄ và MgCl₂.', 'Two pairs of negative protein particles bridged by blue positive ions, labelled CaSO₄ and MgCl₂ below.'),
                text: q('Ngoài nước chua, thợ còn dùng muối calcium hay magnesium cho thực phẩm (CaSO₄, MgCl₂); ion dương nối hạt protein.', 'Makers also use food-grade calcium or magnesium salts (CaSO₄, MgCl₂); positive ions bridge the protein particles.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8tf-c1', 'explain',
              q('Giả sử có hai nồi sữa đậu nóng như nhau, chỉ nồi B được rót vài ca nước chua. Mười phút sau, chỉ nồi B có óc đậu. Vì sao?',
                'Suppose two pots hold the same hot soy milk, and only pot B gets a few ladles of sour whey. Ten minutes later, only pot B forms curds. Why?'),
              [
                [q('Nồi B nguội nhanh hơn nên sữa đậu tự đông đặc lại như thạch', 'Pot B cooled down faster, making the soy milk set like jelly'),
                  q('Sữa đậu đun chín để nguội hẳn ở ngoài có tự đông thành khối giống thạch rau câu không?', 'Does boiled soy milk left to cool completely set solid on its own like jelly?')],
                [q('Nước chua ăn mòn phần nước trong nồi B nên chỉ còn lại cái', 'Sour whey absorbed all the liquid inside pot B, leaving pulp'),
                  q('Sau khi có óc đậu, trong nồi B vẫn đầy nước trong hơi vàng; nước có biến mất đi đâu không?', 'After curds form, pot B is still full of clear yellowish whey; did the water vanish?')],
                [q('Acid làm bớt lực đẩy điện âm để hạt đạm kết thành óc đậu', 'Acid eases particle repulsion so proteins cluster together'),
                  q('Acid trong nước chua hạ pH, giảm điện tích âm để các hạt protein thôi đẩy nhau và dính thành óc đậu.', 'Acid in sour whey lowers pH and negative charge so proteins stop repelling and form curds.'), true],
                [q('Nước chua có sẵn mảnh óc đậu đổ thẳng vào nồi B', 'Sour whey already had solid curds poured straight in'),
                  q('Nước chua lấy từ mẻ trước vốn là chất lỏng trong veo, đâu có chứa sẵn từng mảng óc đậu.', 'Sour whey saved from an earlier batch is a clear liquid, not full of solid curds.')]
              ],
              q('Ở cả hai nồi, sữa đậu nóng đã làm chuỗi protein bung ra. Nồi A không có acid nên các hạt vẫn mang điện tích âm đẩy nhau; ở nồi B, acid trong nước chua hạ pH và làm bớt điện tích âm giúp protein kết thành óc đậu.',
                'In both pots, heating uncurled the protein chains. Without acid, pot A’s negative particles keep repelling; in pot B, acid lowers pH and negative charge so proteins link into curds.'),
              { svg: figC1, alt: q('Ba khung trung tính: nồi A sữa đậu nóng, nồi B thêm giọt nước chua có óc đậu và khung dấu hỏi.', 'Three neutral frames: pot A hot soy milk, pot B with sour whey and curds, and a question mark box.') })
          },
          { type: 'callout', kind: 'myth', text: q('“Sữa đậu đông vì để nguội như thạch, hay nước chua ăn mất đậu?” Không. Chính acid làm bớt điện tích âm để protein kết mạng.', '“Does soy milk set by cooling like jelly, or does whey eat it away?” No. Acid reduces negative charge so proteins link up.') },
          {
            type: 'chain',
            title: q('Vừa đủ nước chua mới thành bìa đậu ngon', 'The right amount of sour whey makes good tofu'),
            items: [
              { svg: figTooLittle, alt: q('Cốc sữa đậu còn trắng đục nhiều chấm protein nổi, dưới đáy chỉ có hai mảng óc đậu nhỏ.', 'A cup of still-milky liquid full of floating protein dots with only two small curds at the bottom.'),
                text: q('Vừa đủ nước chua mới ngon: thiếu thì protein còn lơ lửng, nước đục và đậu nhão không thành bánh.', 'The right amount matters: too little sour whey leaves protein floating, whey milky, and curds too soft to shape.') },
              { svg: figTooMuch, alt: q('Khối đậu co chặt với nhiều đường đan sát và nhiều giọt nước xanh bị đẩy tràn ra xung quanh.', 'A tightly shrunken curd block with dense cross-lines and many blue water drops pushed out around it.'),
                text: q('Quá nhiều nước chua làm mạng protein co chặt, nhả nhiều nước ra ngoài nên bìa đậu bị cứng.', 'Too much sour whey makes the protein network shrink tightly and squeeze out extra water, turning the tofu hard.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8tf-c2', 'real-world',
              q('Thợ đang rót nước chua vào nồi sữa đậu nóng thì óc đậu mới lác đác, nước quanh đó còn đục như sữa. Thợ nên làm gì tiếp?',
                'While pouring sour whey into hot soy milk, only a few curds appear and the liquid still looks milky. What should the maker do next?'),
              [
                [q('Rót thêm từng ít nước chua, quấy nhẹ, dừng khi nước trong', 'Add small splashes, stir gently, stop when whey clears'),
                  q('Rót từ từ giúp protein còn lại kết hết mà không bị quá tay làm mạng co cứng.', 'Adding small splashes lets remaining protein set without overshooting into hard tofu.'), true],
                [q('Đổ hết luôn cả phần nước chua còn lại vào nồi cho thật nhanh', 'Dump all the remaining sour whey straight in to save time'),
                  q('Nếu đổ quá tay nước chua một lúc, mạng lưới protein sẽ co chặt và bìa đậu thành ra thế nào?', 'If you dump far too much sour whey at once, how will the tightened protein mesh affect the tofu?')],
                [q('Múc ngay phần óc đậu lác đác vào khuôn rồi ép thật nặng tay', 'Scoop the sparse curds into the mould and press very hard'),
                  q('Nước vẫn đục nghĩa là nhiều protein còn nằm trong nước. Múc vội lúc này có bị mất nhiều đậu và nhão không?', 'Milky liquid means lots of protein is still floating. Scooping now leaves soft curds and loses protein.')],
                [q('Đổ thêm nước lã vào nồi cho phần nước nhanh trong', 'Pour plain water in so the liquid looks clearer'),
                  q('Nước lã trung tính có kéo được pH xuống để các hạt protein còn lại kết thành óc đậu không?', 'Can neutral plain water lower the pH so the remaining proteins link into curds?')]
              ],
              q('Nước còn đục như sữa báo hiệu vẫn thiếu nước chua. Thợ cần rót thêm từng ít một, vừa rót vừa quấy nhẹ đều tay, tới khi óc đậu tách gọn khỏi lớp nước trong hơi vàng thì dừng ngay để đậu không bị cứng.',
                'Milky liquid shows more sour whey is needed. Makers add small splashes while stirring gently and stop as soon as curds separate cleanly from clear yellowish whey so the tofu stays tender.'),
              { svg: figC2, alt: q('Nồi sữa đậu còn trắng đục chỉ có vài mảng óc đậu nhỏ chỉ mũi tên sang ô dấu hỏi.', 'A pot of still-milky soy milk with only a few small curds points to a question mark box.') })
          },
          {
            type: 'chain',
            title: q('Ép khuôn và chuyện làng đậu Hà Nội', 'Pressing curds and Hanoi tofu villages'),
            items: [
              { svg: figPress, alt: altPress,
                text: q('Múc óc đậu vào khuôn vải rồi ép khoảng 10 phút; nước chảy ra ngoài, protein ở lại thành bìa.', 'Curds are ladled into a cloth-lined mould and pressed about 10 minutes; water drains out while protein stays.') },
              { svg: figWheyPress, alt: q('Khuôn ép nặng bên trái cho nước vàng chảy ra, mũi tên chỉ sang bình nước chua lên men bên phải.', 'A heavily pressed mould on the left drains yellow whey into a fermenting jar of sour whey on the right.'),
                text: q('Ép càng nặng, nước thoát càng nhiều nên đậu chắc hơn; nước trong giữ lại lên men làm nước chua.', 'Heavier pressing drains more water for firmer tofu; the clear leftover whey ferments into sour whey for later.') },
              { svg: figVillages, alt: q('Bên trái là cốc ngâm hạt đậu tương; bên phải là cối đá gắn mô tơ đang xay ra dòng sữa đậu.', 'On the left, a cup of soaking soybeans; on the right, a motor-driven stone mill grinding soy milk.'),
                text: q('Làng Mơ (Mai Động) và làng Chài (Võng La), Hà Nội ngâm đậu 3–4 giờ mùa hè, 5–6 giờ mùa đông.', 'In Hanoi’s Mo (Mai Dong) and Chai (Vong La) villages, beans soak 3–4 hours in summer and 5–6 hours in winter.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Thợ làng Mơ dùng cối đá gắn mô tơ xay đậu, lọc bã rồi đun sôi kĩ sữa đậu trước khi rót nước chua.', 'Mo village makers grind soaked beans with a motor-driven stone mill, strain the pulp, and boil the soy milk well.') },
          { type: 'callout', kind: 'myth', text: q('“Càng nhiều nước chua càng được nhiều đậu?” Không. Protein có hạn; quá tay chỉ làm mạng co chặt, nhả nước khiến đậu cứng.', '“More sour whey always makes more tofu?” No. Protein is limited; too much acid tightens the mesh and makes tofu hard.') },
          { type: 'callout', kind: 'model', text: q('Cơ chế đông bằng muối calcium vẫn được nghiên cứu sâu thêm. Mọi số liệu bảng thử và bài tính trong bài đều là giả sử.', 'How calcium salts bridge proteins is still studied in detail. All test-table values and calculation numbers here are made up.') },
          { type: 'callout', kind: 'warning', text: q('Sữa đậu trào bọt ở 80–90 °C chưa chín, dễ đau bụng, buồn nôn; người lớn đun sôi thêm vài phút kẻo bỏng; dị ứng đậu nành không nếm.', 'Soy milk foams at 80–90 °C before cooking through, risking stomach ache or nausea; adults must boil it several minutes more to avoid scalds; skip tasting if soy-allergic.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ tóm tắt: nồi sữa đậu thêm nước chua thành bìa đậu; nhớ điện âm đẩy, acid hoặc muối, vừa nước chua và đun sôi kĩ.', 'Summary diagram: soy milk pot plus sour whey becomes tofu; remember negative repel, acid or salt, right amount, boil well.') },
        keyPoints: [
          { svg: figRepel, alt: altRepel, text: q('Hạt protein trong sữa đậu mang điện âm nên đẩy nhau, lơ lửng.', 'Protein particles in soy milk carry negative charges, repelling and floating.') },
          { svg: figAcidNet, alt: altAcidNet, text: q('Acid (pH 4,5–5,5) hoặc muối calcium, magnesium làm protein kết thành óc đậu.', 'Acid (pH 4.5–5.5) or calcium/magnesium salts link proteins into tofu curds.') },
          { svg: figPress, alt: altPress, text: q('Vừa nước chua thì đậu mịn; ép nặng thì đậu chắc hơn.', 'The right sour whey gives smooth curds; heavier pressing gives firmer tofu.') },
          { svg: figHeat, alt: q('Chuỗi protein cuộn tròn gặp nóng thì bung mở ra, sữa đậu vẫn lỏng.', 'Folded protein chains open up when heated, and the soy milk stays liquid.'), text: q('Người lớn đun sữa đậu sôi kĩ vài phút sau khi xẹp bọt.', 'Adults boil soy milk several minutes after the foam drops for safety.') }
        ],
        links: [
          { lesson: 'c8-acids-bases', note: q('Nước chua là dung dịch có tính acid (pH nhỏ hơn 7), nối trực tiếp với bài Acid, base và thang pH.', 'Sour whey is an acidic solution (pH below 7), linking directly to the Acids, Bases and pH Scale lesson.') },
          { lesson: 'c8-salts', note: q('Calcium sulfate (CaSO₄) và magnesium chloride (MgCl₂) là các muối có ion dương giúp nối hạt protein trong sữa đậu.', 'Calcium sulfate (CaSO₄) and magnesium chloride (MgCl₂) are salts whose positive ions bridge soy milk proteins.') }
        ]
      },
      practice: {
        questions: [
          mc('c8tf-p1', 'connect',
            q('Nối với bài Thang pH. Bốn cốc giả sử trong hình có pH: A 12, B 2,5, C 7, D 9. Cốc nào kéo được pH sữa đậu xuống vùng protein kết lại?',
              'Link to the pH Scale. Four made-up cups in the figure have pH: A 12, B 2.5, C 7, D 9. Which cup can lower soy milk’s pH so proteins link up?'),
            [
              [q('Cốc A (nước vôi trong pH 12) vì số pH lớn nhất trong bốn cốc', 'Cup A (limewater pH 12) because its pH number is highest'),
                q('pH lớn hơn 7 là dung dịch base hay acid? Thêm dung dịch pH 12 sẽ kéo pH sữa đậu lên hay xuống?', 'Is pH above 7 a base or an acid? Does adding pH 12 raise or lower soy milk’s pH?')],
              [q('Cốc B (nước chanh pH 2,5) vì có tính acid, kéo pH xuống', 'Cup B (lemon juice pH 2.5) because acid lowers the pH'),
                q('Nước chanh có pH 2,5 nhỏ hơn 7, mang tính acid nên hạ được pH sữa đậu xuống khoảng 4,5–5,5.', 'Lemon juice has pH 2.5 below 7, so its acid lowers soy milk’s pH toward 4.5–5.5.'), true],
              [q('Cốc C (nước lọc pH 7) vì trung tính nên trộn vào rất an toàn', 'Cup C (plain water pH 7) because neutral water is safest'),
                q('Nước lọc pH 7 là trung tính; đổ thêm nước lọc có hạ được pH xuống khoảng 4,5–5,5 không?', 'Plain water at pH 7 is neutral; can adding neutral water drop pH down to 4.5–5.5?')],
              [q('Cốc D (nước rửa bát pH 9) vì dễ tạo bọt tách óc đậu', 'Cup D (dish soap pH 9) as soap foam splits curds'),
                q('pH 9 là môi trường base, lại là chất tẩy rửa không dùng cho thức ăn.', 'pH 9 is basic, and dish soap is a cleaner that must never go into food.')]
            ],
            q('Để protein đậu kết lại, cần hạ pH về khoảng 4,5–5,5 bằng dung dịch có tính acid (pH < 7) dùng được cho thực phẩm. Cốc A (pH 12) và D (pH 9) là base và không dùng ăn uống; cốc C trung tính. Chỉ cốc B (nước chanh pH 2,5) đạt.',
              'To link soy proteins, pH must drop to 4.5–5.5 using a food-safe acid (pH < 7). Cups A (pH 12) and D (pH 9) are basic and non-food, while cup C is neutral. Only cup B (lemon juice pH 2.5) works.'),
            { svg: figP1, alt: q('Bốn khung trung tính ghi bốn cốc: A Vôi pH 12, B Chanh pH 2,5, C Nước pH 7, D Rửa bát pH 9.', 'Four neutral cards showing four cups: A Lime pH 12, B Lemon pH 2.5, C Water pH 7, D Soap pH 9.') }),
          mc('c8tf-p2', 'find-error',
            q('Thấy nồi sữa đậu bốc hơi nóng nghi ngút rồi tạo óc đậu, bạn Minh nói: “Sữa đậu đông lại vì đun lâu nước bay hơi hết, chỉ còn phần cái.” Minh sai ở chỗ nào?',
              'Seeing steam rise from a pot before curds form, Minh says: “Soy milk sets because boiling evaporates all the water, leaving only solids.” Where is Minh wrong?'),
            [
              [q('Sữa đậu không có nước nên đun sôi chẳng bay hơi', 'Soy milk has no water, so boiling makes no steam'),
                q('Khi làm sữa đậu, thợ xay hạt đậu tương cùng rất nhiều nước; hơi trắng bốc lên từ nồi chính là hơi nước.', 'Makers grind soybeans with plenty of water; the steam rising from the pot is water vapour.')],
              [q('Đun nóng làm các hạt protein bay hơi hết theo làn khói trắng', 'Heating makes all the soy proteins evaporate into white steam'),
                q('Nếu protein bay hơi hết theo làn hơi nóng thì còn gì ở lại trong nồi để kết thành óc đậu?', 'If all the proteins evaporated away with the steam, what would remain in the pot to form curds?')],
              [q('Sữa đậu chỉ đông khi được cho vào tủ lạnh thật sâu qua đêm', 'Soy milk only sets when chilled deep inside a freezer overnight'),
                q('Trong nghề làm đậu, thợ rót nước chua ngay khi nồi sữa còn nóng chứ không hề chờ đông đá.', 'Tofu makers pour sour whey while the soy milk is still hot rather than freezing it.')],
              [q('Nước vẫn còn nhiều; protein kết mạng giữ nước tạo óc đậu', 'Plenty of water remains; proteins link up and trap water'),
                q('Óc đậu mềm mọng nổi giữa cả nồi nước trong, chứng tỏ nước không hề bay hơi hết.', 'Soft, moist curds float in plenty of clear whey, showing the water did not boil away.'), true]
            ],
            q('Sữa đậu không đông vì cạn nước. Sau khi thêm nước chua hay muối thích hợp, các hạt protein nối thành mạng lưới giữ nước và chất béo tạo óc đậu mềm, nằm tách biệt trong cả nồi nước trong hơi vàng.',
              'Soy milk does not set by boiling dry. After adding sour whey or a suitable salt, proteins link into a mesh holding water and fat as soft curds floating in clear yellowish whey.'),
            { svg: figP2, alt: q('Ba khung trung tính: nồi sữa đậu đang bốc hơi, khối óc đậu mềm và ô dấu hỏi hỏi Minh sai ở đâu.', 'Three neutral frames: a steaming pot of soy milk, soft curds, and a question mark box asking where Minh is wrong.') }),
          mc('c8tf-p3', 'what-if',
            q('Giả sử múc cùng một lượng óc đậu vào hai khuôn vải giống nhau, nhưng khuôn B được đặt vật nặng gấp đôi khuôn A để ép. Bìa đậu khuôn B ra sao so với khuôn A?',
              'Suppose equal amounts of curds fill two identical cloth moulds, but mould B is pressed with twice the weight of mould A. How does tofu B compare with tofu A?'),
            [
              [q('Chắc hơn, nhẹ hơn vì mất thêm nước, lượng đạm gần như cũ', 'Firmer and lighter from lost water, with protein nearly equal'),
                q('Ép nặng đẩy thêm nước qua lớp vải nên bìa đậu chắc và nhẹ hơn, còn mạng protein ở lại trong khuôn.', 'Heavier pressing pushes more water through the cloth for firmer, lighter tofu while protein stays inside.'), true],
              [q('Nặng hơn nhiều vì vật ép nặng nén thêm nhiều chất đạm vào khuôn', 'Much heavier because heavier pressing packs extra protein inside'),
                q('Vật đặt trên nắp khuôn chỉ ép từ bên ngoài, có đổ thêm chút protein nào vào trong khuôn không?', 'The weight on top only presses from outside; can it add any extra protein into the mould?')],
              [q('Mềm nhão hơn vì bị ép mạnh làm các hạt protein tan trở lại nước', 'Softer and mushier as heavy weight dissolves the proteins again'),
                q('Vắt mạnh một miếng bọt biển ướt thì miếng bọt biển sẽ ướt nhão thêm hay khô chắc lại?', 'Squeeze a wet sponge harder: does it become wetter and softer, or drier and firmer?')],
              [q('Nhẹ hơn vì phần lớn protein đã chảy theo nước ra ngoài', 'Lighter as most protein drained out with the water'),
                q('Các hạt protein đã kết thành mạng óc đậu to nằm trong lớp vải lọc; thứ chảy qua khe vải chủ yếu là gì?', 'The proteins are already linked into a curd mesh inside the cloth; what mainly passes through the fabric?')]
            ],
            q('Đặt vật nặng gấp đôi ép thêm nhiều nước thoát qua lớp vải lọc ra ngoài nên bìa đậu B chắc hơn và nhẹ hơn bìa đậu A. Mạng protein đã kết thành óc đậu bị vải giữ lại nên lượng protein gần như không đổi.',
              'Doubling the weight squeezes more water through the cloth, making tofu B firmer and lighter than tofu A. Since the cloth traps the curd mesh, the protein mass stays nearly the same.'),
            { svg: figP3, alt: q('Ba khung trung tính: khuôn A đặt vật ép nhỏ, khuôn B đặt vật ép cao gấp đôi và khung dấu hỏi.', 'Three neutral frames: mould A with a small weight, mould B with a double-height weight, and a question mark box.') }),
          {
            id: 'c8tf-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử 10 kg đậu tương có 36% khối lượng là protein. Chỉ 75% lượng protein ấy vào được đậu phụ, và đậu phụ chứa 9% protein theo khối lượng. Thu được bao nhiêu kg đậu phụ?',
              'Suppose 10 kg of soybeans are 36% protein by mass. Only 75% of that protein ends up in tofu, and the tofu is 9% protein by mass. How many kg of tofu are made?'),
            figure: { svg: figP4, alt: q('Bao hạt đậu tương bên cạnh hai khung ghi 10 kg, 36% đạm và vào 75%, đậu 9%; bên dưới hỏi được bao nhiêu kg đậu phụ.', 'A sack of soybeans beside two boxes reading 10 kg, 36% protein and 75% in, 9% tofu; below asks how many kg of tofu.') },
            answer: 30, tolerance: 0.1, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 40, feedback: q('40 kg là khi toàn bộ protein trong đậu tương đều vào đậu phụ. Đề cho chỉ 75% lượng ấy vào được đậu phụ, vậy kết quả ít hơn hay bằng 40 kg?', '40 kg assumes every bit of soybean protein enters the tofu. Since only 75% makes it into tofu, is the answer less than or equal to 40 kg?') },
              { value: 2.7, feedback: q('2,7 kg mới là khối lượng phần protein nằm trong đậu phụ. Vì protein chỉ chiếm 9% khối lượng bìa đậu, cả mẻ đậu phụ nặng hơn hay bằng 2,7 kg?', '2.7 kg is only the protein mass inside the tofu. Since protein is just 9% of the tofu’s mass, is the whole batch heavier than or equal to 2.7 kg?') },
              { value: 3.6, feedback: q('3,6 kg mới là lượng protein có trong 10 kg đậu tương ban đầu. Con kiểm xem bao nhiêu phần vào đậu phụ và phần đó ứng với mấy phần trăm bìa đậu?', '3.6 kg is only the protein in the starting 10 kg of soybeans. Check how much enters the tofu and what percent of tofu mass it represents?') }
            ],
            wrongFeedback: q('Con đã tìm lượng protein từ đậu tương vào được đậu phụ, rồi xem lượng đó chiếm bao nhiêu phần trăm khối lượng đậu phụ chưa?', 'Did you find how much soybean protein enters the tofu, then check what percentage of the tofu mass that represents?'),
            hint: q('Trong 10 kg đậu tương có mấy kg protein, bao nhiêu phần vào đậu phụ, và vì đậu phụ gồm cả nước nên nặng hơn hay nhẹ hơn riêng phần protein?', 'How many kg of protein are in 10 kg of soybeans, how much enters the tofu, and since tofu holds water, is it heavier or lighter than its protein alone?'),
            explain: q('Lượng protein trong 10 kg đậu tương là 10 · 0,36 = 3,6 kg. Phần vào được đậu phụ là 3,6 · 0,75 = 2,7 kg. Vì protein chiếm 9% khối lượng đậu phụ nên khối lượng đậu phụ là 2,7 : 0,09 = 30 kg.',
              'Protein in 10 kg of soybeans is 10 · 0.36 = 3.6 kg. The part entering tofu is 3.6 · 0.75 = 2.7 kg. Since protein makes up 9% of the tofu, the tofu mass is 2.7 / 0.09 = 30 kg.')
          },
          {
            id: 'c8tf-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm việc làm đậu phụ truyền thống theo đúng thứ tự từ hạt đậu khô tới bìa đậu hoàn chỉnh.',
              'Put these five stages of traditional tofu making in order, from dry soybeans to a finished block of tofu.'),
            figure: { svg: figP5, alt: q('Năm ô đánh số 1, 2, 3, 4, 5 nối mũi tên, phía trên ô 1 là hạt đậu tương và trên ô 5 là bìa đậu phụ.', 'Five boxes numbered 1, 2, 3, 4, 5 joined by arrows, with soybeans above box 1 and a tofu block above box 5.') },
            items: [
              { text: q('Ngâm hạt đậu tương khô trong nước cho hạt nở mềm', 'Soak dry soybeans in water until the beans turn soft') },
              { text: q('Xay hạt đậu mềm với nước rồi lọc bỏ phần bã', 'Grind the soft beans with water and strain out the pulp') },
              { text: q('Đun nồi sữa đậu vừa lọc cho sôi kĩ vài phút', 'Boil the strained soy milk thoroughly for several minutes') },
              { text: q('Rót nước chua vào sữa đậu nóng và quấy đều cho kết óc', 'Pour sour whey into the hot milk and stir to form curds') },
              { text: q('Múc óc đậu vào khuôn lót vải rồi ép cho ráo thành bìa', 'Ladle curds into a cloth-lined mould and press into a block') }
            ],
            wrongFeedback: q('Con kiểm từng cặp việc: việc đứng trước đã tạo ra thứ mà việc ngay sau cần dùng chưa?', 'Check each pair of steps: does the earlier step produce what the next step needs?'),
            hint: q('Chưa xay và lọc bã thì đã có sữa đậu để đun chưa, và chưa tạo óc đậu thì đã múc vào khuôn ép được chưa?', 'Can you boil soy milk before grinding and straining, or press curds before sour whey forms them?'),
            explain: q('Phải ngâm hạt đậu cho mềm rồi mới xay với nước và lọc bỏ bã để lấy sữa đậu. Đun sữa đậu sôi kĩ xong mới rót nước chua và quấy tạo óc đậu, rồi múc óc đậu vào khuôn vải ép thành bìa.',
              'First soak the beans soft, then grind with water and strain out pulp to get soy milk. Boil the milk well before pouring sour whey and stirring to form curds, then press the curds in a cloth mould.')
          },
          mc('c8tf-p6', 'real-world',
            q('Bảng ghi bốn mẻ đậu thử (giả sử) theo độ đục của nước tách ra (%) và độ cứng (điểm 1–10). Cần nước đục không quá 5% và độ cứng từ 4 đến 6. Nên chọn mẻ nào?',
              'The table lists four made-up tofu batches by whey cloudiness (%) and firmness (score 1–10). A batch needs cloudiness at most 5% and firmness from 4 to 6. Which batch fits?'),
            [
              [q('Mẻ A vì mềm nhất trong bốn mẻ nên ăn sẽ ngon miệng nhất', 'Batch A because the softest tofu in the table tastes best'),
                q('Mẻ A mềm tới điểm 1 (nhão) và nước đục tới 40%, có đạt cả hai tiêu chuẩn đặt ra không?', 'Batch A scores 1 (mushy) and 40% cloudiness—does it meet either of the two limits?')],
              [q('Mẻ B vì nước đủ trong và độ cứng đúng khoảng chọn', 'Batch B because both cloudiness and firmness fit well'),
                q('Mẻ B có nước đục 3% (≤ 5%) và độ cứng 5 (trong khoảng 4–6), đạt cả hai yêu cầu.', 'Batch B has 3% cloudiness (≤ 5%) and firmness 5 (within 4–6), meeting both goals.'), true],
              [q('Mẻ C vì phần nước tách ra trong nhất trong bốn mẻ thử', 'Batch C because its drained whey is the clearest of all'),
                q('Mẻ C đúng là nước trong nhất (2%), nhưng con nhìn cột độ cứng xem: điểm 9 có nằm trong 4–6 không?', 'Batch C has the clearest whey (2%), yet check firmness: is score 9 inside the 4–6 range?')],
              [q('Mẻ D vì độ cứng đã vừa phải là đủ cho cả mẻ', 'Batch D because medium firmness is good enough'),
                q('Mẻ D có độ cứng 4 đạt khoảng chọn, nhưng nước tách ra đục 14% là vượt mức 5% mất nhiều protein.', 'Batch D’s firmness of 4 fits, yet 14% cloudiness exceeds 5% and leaves lots of protein behind.')]
            ],
            q('Mẻ A (40%, điểm 1) quá đục và nhão; mẻ C (2%, điểm 9) quá cứng; mẻ D (14%, điểm 4) nước đục vượt 5%. Chỉ mẻ B (độ đục 3% ≤ 5% và độ cứng 5 trong khoảng 4–6) đạt đồng thời cả hai yêu cầu.',
              'Batch A (40%, score 1) is too milky and soft; batch C (2%, score 9) is too hard; batch D (14%, score 4) exceeds 5% cloudiness. Only batch B (3% ≤ 5% and firmness 5 in 4–6) meets both limits.'),
            { svg: figP6, alt: q('Bảng bốn mẻ thử: A 40% và 1; B 3% và 5; C 2% và 9; D 14% và 4.', 'Table of four batches: A 40% and 1; B 3% and 5; C 2% and 9; D 14% and 4.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống thực tế quanh sữa đậu nành và cách làm đậu phụ an toàn. Các tình huống và tên người đều là giả sử.',
          'Three real-world situations around soy milk and safe tofu making. All situations and names are made up.'),
        questions: [
          mc('c8tf-a1', 'explain',
            q('Giả sử bạn vắt nửa quả chanh vào cốc sữa đậu nành nóng cho dễ uống. Khuấy vài vòng, sữa liền vón lợn cợn chứ không mịn như lúc đầu. Vì sao?',
              'Suppose a friend squeezes half a lemon into a mug of hot soy milk for flavour. After a quick stir, the milk turns lumpy instead of smooth. Why?'),
            [
              [q('Nước chanh làm sữa nguội nhanh đột ngột nên đông thành đá vụn', 'Lemon juice chilled the hot milk fast into icy little bits'),
                q('Vài giọt nước chanh ở nhiệt độ phòng có làm cốc sữa nóng lạnh tới mức đóng thành đá được không?', 'Can a splash of room-temperature lemon juice chill hot soy milk down to freezing?')],
              [q('Tép chanh không tan nên nổi lợn cợn khắp cả cốc sữa đậu nóng', 'Undissolved lemon pulp floated around the whole hot mug'),
                q('Ngay cả khi lọc sạch tép, chỉ nhỏ nước cốt chanh trong veo vào sữa đậu nóng thì sữa vẫn vón trắng đấy.', 'Even when strained completely clear, pure lemon juice still makes hot soy milk turn white and lumpy.')],
              [q('Acid trong chanh hạ pH làm các hạt protein kết thành mảng', 'Lemon acid lowered pH so soy proteins linked into clumps'),
                q('Nước chanh chứa acid kéo pH xuống, làm giảm điện tích âm nên các hạt protein kết vón như óc đậu.', 'Acid in lemon juice lowers pH and negative charge so soy proteins clump together like tofu curds.'), true],
              [q('Chanh hút hết nước trong cốc sữa, chỉ chừa lại bột khô', 'Lemon soaked up all the water, leaving dry powder'),
                q('Vắt thêm nước chanh là thêm chất lỏng vào cốc, sao lại làm hết nước trong cốc sữa được?', 'Squeezing lemon adds liquid to the mug—how could that remove all the water?')]
            ],
            q('Nước chanh có tính acid giống nước chua làm đậu. Khi vắt vào sữa đậu nành nóng, acid kéo pH xuống và làm giảm điện tích âm, khiến các hạt protein thôi đẩy nhau rồi kết thành từng mảng lợn cợn.',
              'Lemon juice is acidic just like sour whey. Squeezed into hot soy milk, its acid lowers pH and negative charge, so protein particles stop repelling and clump into curds.'),
            { svg: figA1, alt: q('Ba khung trung tính: nửa quả chanh nhỏ vào cốc sữa đậu nóng, cốc sữa vón lợn cợn và khung dấu hỏi.', 'Three neutral frames: lemon dripping into hot soy milk, a lumpy mug of soy milk, and a question mark box.') }),
          mc('c8tf-a2', 'real-world',
            q('Giả sử gia đình muốn tự làm đậu phụ mà không có nước chua. Hàng xóm đưa bao thạch cao xây dựng bảo “cũng là calcium sulfate”. Gia đình nên làm gì?',
              'Suppose a family wants to make tofu at home without sour whey. A neighbour offers construction gypsum saying “it is calcium sulfate too.” What should they do?'),
            [
              [q('Dùng thật ít thạch cao xây dựng thôi thì sẽ không ảnh hưởng gì', 'Use just a tiny pinch of construction gypsum so it stays harmless'),
                q('Thạch cao xây dựng không sản xuất cho ăn uống và có thể lẫn tạp chất độc như chì, asen. Có nên ăn dù chỉ một ít không?', 'Construction gypsum is not made for food and may hold toxic impurities like lead or arsenic. Should anyone eat even a pinch?')],
              [q('Đổ ngay cả chai giấm vào sữa sống, khỏi cần đun sôi cho đỡ trào', 'Pour a whole bottle of vinegar into raw milk and skip boiling'),
                q('Sữa đậu chưa đun sôi kĩ uống dễ đau bụng, buồn nôn; đổ cả chai giấm lại quá nhiều acid làm đậu cứng.', 'Uncooked soy milk can cause stomach ache and nausea, and a whole bottle of vinegar is far too much acid.')],
              [q('Lọc thạch cao xây dựng qua vải sạch rồi dùng ngay', 'Strain the construction gypsum through cloth and use it'),
                q('Lọc qua tấm vải thường có loại bỏ hết được các tạp chất độc hại tan hay siêu mịn lẫn trong vật liệu xây dựng không?', 'Can a plain cloth remove dissolved or microscopic toxic impurities mixed into a building material?')],
              [q('Người lớn đun sôi kĩ rồi dùng chanh hay chất đông thực phẩm', 'Adults boil milk well, then use lemon or food-grade coagulant'),
                q('Đun sôi kĩ sữa đậu và chỉ dùng nước chanh hay chất đông ghi rõ dùng cho thực phẩm mới an toàn.', 'Boiling the milk thoroughly and using only lemon juice or a labelled food-grade coagulant keeps it safe.'), true]
            ],
            q('Muối calcium sulfate dùng cho thực phẩm đã được tinh chế an toàn, nhưng thạch cao xây dựng không làm để ăn và có thể lẫn tạp chất độc như chì, asen nên không được dùng. Cần người lớn đun sữa đậu sôi kĩ rồi dùng nước chanh hoặc chất đông ghi rõ dùng cho thực phẩm.',
              'Food-grade calcium sulfate is refined for eating, whereas construction gypsum is not food-safe and may contain toxic lead or arsenic, so never use it. Have adults boil soy milk well and use lemon juice or a labelled food-grade coagulant.'),
            { svg: figA2, alt: q('Bao thạch cao xây dựng cạnh nồi sữa đậu chỉ mũi tên sang khung dấu hỏi.', 'A sack of construction gypsum beside a pot of soy milk points to a question mark box.') }),
          {
            id: 'c8tf-a3', type: 'open', kind: 'explain',
            prompt: q('Thấy thợ rót nước chua vào nồi sữa đậu, bạn Nam nói: “Đậu phụ có pha nước chua là có hoá chất, ăn vào độc lắm.” Con trả lời Nam thế nào?',
              'Seeing a maker pour sour whey into soy milk, Nam says: “Tofu with sour whey has chemicals in it, so it must be toxic.” How do you reply to Nam?'),
            figure: { svg: figA3, alt: q('Ba khung trung tính: cốc nước chua vàng nhạt, bìa đậu phụ và ô dấu hỏi hỏi trả lời Nam thế nào.', 'Three neutral frames: a cup of pale yellow sour whey, a block of tofu, and a question mark box asking how to reply to Nam.') },
            points: [
              q('Mọi thức ăn và nước uống quanh ta đều gồm các chất hoá học.', 'All food and drinks around us are made of chemical substances.'),
              q('Nước chua là nước đậu lên men tự nhiên, chứa acid như nước chanh.', 'Sour whey is naturally fermented tofu whey with acid like lemon juice.'),
              q('An toàn tuỳ ở đúng loại cho thực phẩm, đúng lượng và làm sạch sẽ.', 'Safety depends on food-grade ingredients, the right amount, and hygiene.')
            ],
            model: q('Nam ơi, nước uống hay hạt đậu đều là chất hoá học cả đấy. Nước chua làm đậu chỉ là nước trong của mẻ đậu trước để lên men tự nhiên nên có acid, giống vị chua của nước chanh thôi. Quan trọng là dùng đúng chất cho thực phẩm, đúng lượng và giữ sạch sẽ thì ăn yên tâm.',
              'Nam, even drinking water and soybeans are made of chemicals. Sour whey is just leftover whey from an earlier batch fermented naturally, so it holds acid like lemon juice. What matters is using food-grade ingredients in the right amount and keeping everything clean.'),
            explain: q('Câu trả lời tốt làm rõ mọi vật quanh ta đều là chất hoá học, nước chua là nước đậu lên men chứa acid như nước chanh, còn an toàn phụ thuộc đúng loại thực phẩm, đúng lượng và vệ sinh.',
              'A strong reply explains that everything around us is chemical, sour whey is fermented whey with acid like lemon juice, and safety depends on food-grade ingredients, proper amounts, and cleanliness.')
          }
        ],
        mission: q('Ở nhà, con xin người lớn hâm nóng nửa cốc sữa đậu nành không đường đã nấu chín và chia giúp ra hai cốc nhỏ. Một cốc giữ nguyên để so, cốc kia thêm từng thìa cà phê nước chanh rồi khuấy nhẹ. Đợi 5 phút, quan sát hai cốc khác nhau thế nào và viết một câu giải thích vì sao. Không uống cốc thử; bạn nào dị ứng đậu nành thì không làm.',
          'At home, ask an adult to warm half a cup of already-cooked unsweetened soy milk and pour it into two small cups. Leave one cup plain to compare, and add lemon juice one teaspoon at a time to the other with a gentle stir. Wait 5 minutes, compare both cups, and write one sentence explaining why. Do not drink the test cup; skip this if you are allergic to soy.')
      },
      review: {
        cards: [
          { id: 'c8tf-r1', front: q('Vì sao sữa đậu tương đun chín để yên vẫn lỏng và trắng đục đều?', 'Why does cooked soy milk stay smooth, milky, and liquid at rest?'),
            back: q('Sữa đậu chứa vô số hạt protein rất nhỏ đều mang điện tích âm nên đẩy nhau, lơ lửng trong nước mà không dính lại.', 'Soy milk holds countless tiny protein particles carrying negative charges that repel one another, keeping them suspended.') },
          { id: 'c8tf-r2', front: q('Nước chua và muối calcium hay magnesium dùng cho thực phẩm làm sữa đậu đông bằng cách nào?', 'How do sour whey and food-grade calcium or magnesium salts set soy milk?'),
            back: q('Đun nóng làm chuỗi protein bung ra. Acid kéo pH về 4,5–5,5 làm giảm điện tích âm; ion Ca²⁺ hay Mg²⁺ mang điện dương nối các hạt protein thành mạng giữ nước và béo.', 'Heating uncurls protein chains. Acid lowers pH to 4.5–5.5 to reduce negative charge; positive Ca²⁺ or Mg²⁺ ions bridge the particles into a mesh holding water and fat.') },
          { id: 'c8tf-r3', front: q('Rót quá ít hay quá nhiều nước chua làm mẻ đậu khác nhau thế nào?', 'How do too little and too much sour whey affect tofu?'),
            back: q('Quá ít thì nhiều protein còn lơ lửng, nước đục, đậu nhão; quá nhiều thì mạng protein co chặt, nhả nhiều nước làm đậu cứng. Rót từ từ, dừng khi nước tách ra trong hơi vàng.', 'Too little leaves protein floating, whey milky, and curds soft; too much tightens the mesh and squeezes out water, making tofu hard. Pour slowly and stop when whey turns clear yellow.') },
          { id: 'c8tf-r4', front: q('Khi ép óc đậu nặng hơn trong khuôn vải, bìa đậu thay đổi thế nào?', 'How does pressing curds with a heavier weight change the tofu block?'),
            back: q('Nhiều nước thoát qua lớp vải hơn nên bìa đậu chắc hơn và nhẹ hơn, còn lượng protein trong khuôn gần như không đổi.', 'More water drains through the cloth, making the block firmer and lighter, while the protein inside stays nearly unchanged.') },
          { id: 'c8tf-r5', front: q('Cần nhớ nguyên tắc an toàn nào khi đun sữa đậu và chọn chất làm đông?', 'What safety rules matter when boiling soy milk and choosing a coagulant?'),
            back: q('Sữa đậu nổi bọt ở 80–90 °C chưa chín, người lớn cần đun sôi thêm vài phút kẻo trào bỏng và đau bụng; chỉ dùng chất đông cho thực phẩm, không dùng thạch cao xây dựng; dị ứng đậu nành không nếm.', 'Soy milk foams at 80–90 °C before cooking through, so adults must boil it several minutes more to avoid scalds and stomach upset; use only food-grade coagulants, never construction gypsum; skip tasting if soy-allergic.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
