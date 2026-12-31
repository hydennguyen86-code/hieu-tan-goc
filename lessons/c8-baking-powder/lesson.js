/* Lesson: c8-baking-powder — Bột nở: sao bánh phồng lên trong lò rồi không xẹp lại? /
 * Baking powder: why does a cake puff up in the oven and stay up?:
 * bánh bông lan, bánh bò nướng, bánh rán xốp vì có rất nhiều lỗ khí nhỏ từ khí carbon dioxide do
 * bột nở sinh ra (cộng không khí đánh vào bột); baking soda là muối NaHCO₃ gặp acid sinh khí
 * NaHCO₃ + acid → muối mới + H₂O + CO₂; bột nở là hỗn hợp khô sẵn gồm NaHCO₃, một acid dạng bột khô
 * và tinh bột giữ khô; khô thì nằm yên, có nước thì hoà tan và phản ứng; nóng lên phản ứng nhanh hơn
 * (khoảng 15% khí ra lúc nguội, 85% ra trong lò); bánh không xẹp vì ở khoảng 60–75 °C tinh bột ngậm
 * nước đặc lại, trứng đông thành bộ khung giữ nguyên lỗ khí khi khí bay đi và không khí vào thay;
 * trộn ướt để quá lâu, mở lò quá sớm hay cho quá nhiều bột nở đều làm bánh xẹp; chỉ dùng baking soda
 * không có acid thì 2NaHCO₃ → Na₂CO₃ + H₂O + CO₂, ít khí hơn, dư Na₂CO₃ có tính base làm bánh vàng
 * sậm và có vị xà phòng; bột nở để hở chỗ ẩm bị yếu đi; phân biệt bột nở với men nở (sinh vật sống)
 * và baking soda; an toàn với lò nóng, nước nóng và chai kín (bài mở rộng của phần Muối, KHTN 8).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-27; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Hội Hoá học Hoàng gia Anh, The chemistry of baking powder,
 *   https://edu.rsc.org/download?ac=12358 [trích]:
 *   NaHCO₃ sinh CO₂ theo hai cách (đun nóng, gặp acid); hỗn hợp khô chỉ phản ứng khi có nước;
 *   loại tác dụng hai lần; Na₂CO₃ có vị khó chịu.
 * - Viện Hoá học New Zealand, The Chemistry of Baking,
 *   https://www.nzic.org.nz/unsecure_files/book/6D.pdf [trích]:
 *   chỉ dùng baking soda thì được nửa lượng khí, còn Na₂CO₃ vị xà phòng, màu vàng;
 *   100 phần baking soda cần khoảng 200 phần một loại acid khô.
 * - LibreTexts, Baking Powder,
 *   https://chem.libretexts.org/Bookshelves/Biological_Chemistry/Chemistry_of_Cooking_(Rodriguez-Velazquez)/05%3A_Leavening_Agents/5.05%3A_Baking_Powder [trích]:
 *   khoảng 15% khí ra lúc nguội, 85% trong lò; tinh bột đặc lại từ khoảng 60 °C, gần xong ở 75 °C;
 *   hơi quá tay thì bánh xẹp.
 * - Viện Khoa học và Công nghệ Thực phẩm (Anh),
 *   https://www.ifst.org/lovefoodlovescience/resources/raising-agents-chemical [trích]:
 *   nóng thì phản ứng nhanh hơn; gặp nước là bắt đầu; nhiều quá có vị xà phòng.
 *
 * Lưu ý số liệu và phạm vi: cách thử bột nở còn mạnh bằng nước nóng và việc bánh lõm khi mở lò quá
 * sớm là kiến thức chung. Không dùng tên acid phức tạp, chỉ gọi là "acid dạng bột khô". Mọi số liệu
 * trong câu hỏi (20 phút, 4,2 g baking soda, bảng bốn mẻ bột 3/6/60/5/0/1, quy tắc 1 g cần 2 g acid
 * và giới hạn 10 phút) cùng các ca ở trò 1 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-baking-powder/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, ellipse = D.ellipse, poly = D.poly,
    cakePan = D.cakePan, bowl = D.bowl, jar = D.jar, oven = D.oven, bubble = D.bubble,
    clockIcon = D.clockIcon;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    LINE = '#334155', SURF = '#0284c7', MIST = '#e0f2fe', SLATE = '#64748b',
    AMBER = '#d97706', ORANGE = '#ea580c', YELLOW = '#fde047',
    CAKE = '#fde68a', CAKE_DARK = '#d97706', BATTER = '#fef3c7',
    POWDER = '#ffffff', WATER = '#bae6fd';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mg|g|kg|mL|lít|L|mm|cm|m|%|°C|bar|giây|phút|giờ|ngày|tuần|tháng|năm|lần|mẻ|cốc|thìa)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mg|g|kg|mL|litres?|L|mm|cm|m|%|°C|bar|seconds?|minutes?|hours?|days?|weeks?|months?|years?|times?|batches?|cups?|spoons?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: baked cake cooling as gas leaves -> ? ---------- */
  var figHook = card(
    rect(24, 34, 152, 122, '#ffffff', SLATE, 2.2, 10) +
    cakePan(50, 144, 100, 48, 22, { pores: 6 }) +
    path('M76,72 Q70,56 78,44 M100,66 Q94,50 102,40 M124,72 Q118,56 126,44', BLUE, 2.4, ' stroke-linecap="round"') +
    go(186, 95, 224, 95, AMBER, 5) +
    rect(236, 34, 140, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(306, 108, '?', RED, 36) +
    lab(100, 198, 'khí thoát hết', 'gas all leaves', BLUE) +
    lab(300, 198, 'bánh có xẹp?', 'does it sink?', RED),
    240
  );

  /* ---------- learning chain 1: 3-part mix -> dry vs wet -> reaction -> oven heat ---------- */
  var figPowderMix = card(
    rect(16, 14, 188, 46, '#ffffff', BLUE, 2, 10) +
    same(110, 45, 'NaHCO₃', BLUE, 22) +
    rect(16, 68, 188, 54, '#ffffff', ORANGE, 2, 10) +
    lab(110, 91, 'Acid bột khô', 'Dry acid', ORANGE) +
    rect(16, 130, 188, 54, '#ffffff', AMBER, 2, 10) +
    lab(110, 153, 'Tinh bột khô', 'Dry starch', AMBER) +
    go(212, 37, 266, 78, BLUE, 4) +
    go(212, 95, 266, 95, ORANGE, 4) +
    go(212, 157, 266, 114, AMBER, 4) +
    jar(280, 42, 86, 114, false) +
    lab(200, 214, 'hỗn hợp khô sẵn: bột nở', 'dry ready mix: baking powder', INK),
    252
  );

  var figDryWet = card(
    bowl(44, 94, 112, 54, POWDER) +
    dot(80, 94, 4, BLUE) + dot(102, 92, 4, ORANGE) + dot(120, 95, 4, BLUE) +
    path('M200,20 V162', '#cbd5e1', 2) +
    bowl(244, 94, 112, 54, WATER) +
    path('M300,28 V52', SURF, 3, ' stroke-linecap="round"') +
    dot(300, 58, 5, WATER, SURF) +
    bubble(274, 76, 5) + bubble(324, 72, 6) + bubble(288, 54, 4.5) + bubble(332, 48, 4) +
    lab(100, 198, 'khô: nằm yên', 'dry: stays still', SLATE) +
    lab(300, 198, 'có nước: sủi', 'wet: fizzes', BLUE),
    240
  );

  var figReaction = card(
    bowl(42, 74, 104, 52, WATER) +
    bubble(74, 54, 6) + bubble(98, 38, 7) + bubble(120, 56, 5) +
    go(162, 92, 216, 92, GREEN, 5) +
    cakePan(236, 126, 116, 48, 26, { pores: 7 }) +
    lab(200, 158, 'Muối NaHCO₃ + acid → CO₂', 'NaHCO₃ + dry acid → CO₂', BLUE) +
    lab(200, 214, 'sinh khí CO₂ làm bánh nở', 'CO₂ gas lifts the cake', GREEN),
    256
  );

  var figOvenHeat = card(
    lab(60, 48, 'Nguội', 'Cool', BLUE) +
    rect(124, 42, 30, 30, WATER, BLUE, 2, 6, ' class="bar-cold"') +
    same(198, 65, '~15%', BLUE, 22) +
    lab(60, 120, 'Lò nóng', 'Hot oven', RED) +
    rect(124, 114, 170, 30, '#fed7aa', RED, 2, 6, ' class="bar-hot"') +
    same(344, 137, '~85%', RED, 22) +
    lab(200, 198, 'nóng lên phản ứng nhanh hơn', 'heat speeds up gas release', RED),
    244
  );

  /* ---------- learning chain 2 (BEFORE c2: ONLY water starts gas + setting frame, NO mixing advice!) ---------- */
  var figBubbleRise = card(
    bowl(106, 92, 188, 66, BATTER) +
    bubble(154, 126, 4.5) + bubble(194, 116, 5.5) + bubble(238, 124, 4.5) +
    bubble(174, 82, 6) + bubble(218, 76, 6.5) +
    path('M174,64 L166,54 M174,64 L182,54 M218,58 L210,48 M218,58 L226,48', BLUE, 2.4, ' stroke-linecap="round"') +
    lab(200, 198, 'bột lỏng: bọt nổi lên vỡ', 'runny batter: bubbles pop', BLUE),
    240
  );

  var figSetFrame = card(
    same(200, 34, '60–75 °C', RED, 21) +
    cakePan(34, 150, 114, 52, 16, { cakeFill: BATTER, pores: 4 }) +
    go(162, 108, 220, 108, ORANGE, 5) +
    cakePan(236, 150, 126, 52, 26, { cakeFill: CAKE, pores: 8 }) +
    lab(200, 198, 'tinh bột, trứng đông cứng', 'starch & egg set firm', GREEN),
    240
  );

  var figAirIn = card(
    same(62, 52, 'CO₂', BLUE, 22) +
    go(128, 92, 78, 70, BLUE, 4) +
    cakePan(124, 150, 152, 54, 24, { pores: 8 }) +
    lab(326, 48, 'không khí', 'fresh air', GREEN) +
    go(324, 104, 282, 104, GREEN, 4) +
    lab(200, 198, 'khí ra, khung vẫn đứng vững', 'gas leaves, frame stays up', GREEN),
    240
  );

  /* ---------- learning chain 3 (AFTER c2): too long / too much -> early cool -> soda only -> soapy base ---------- */
  var figTooMuchLate = card(
    bowl(24, 98, 74, 44, BATTER) +
    clockIcon(142, 92, 24) +
    path('M200,20 V162', '#cbd5e1', 2) +
    cakePan(244, 146, 114, 52, 24, { dipped: true }) +
    path('M286,74 L276,60 M302,68 L302,52 M318,74 L328,60', RED, 2.4, ' stroke-linecap="round"') +
    lab(100, 198, 'để quá lâu', 'waited long', RED) +
    lab(300, 198, 'quá nhiều bột', 'too much', RED),
    240
  );

  var figEarlyOpen = card(
    oven(34, 38, 120, 114) +
    cakePan(58, 134, 72, 34, 16, { cakeFill: BATTER, pores: 3 }) +
    go(168, 96, 214, 96, BLUE, 5) +
    cakePan(232, 146, 132, 52, 22, { dipped: true, cakeFill: BATTER }) +
    lab(200, 198, 'nguội sớm: khí co, bánh lõm', 'cooled early: gas shrinks', RED),
    240
  );

  var figSodaOnly = card(
    jar(44, 34, 62, 86, false) +
    poly('136,118 150,86 164,118', ORANGE, RED, 1.8) +
    go(178, 86, 228, 86, ORANGE, 5) +
    cakePan(244, 124, 116, 44, 10, { cakeFill: '#fbbf24', pores: 2 }) +
    same(200, 166, '2NaHCO₃ → Na₂CO₃ + H₂O + CO₂', ORANGE, 21) +
    lab(200, 212, 'không acid: ít khí hơn', 'no acid: less gas forms', ORANGE),
    254
  );

  var figSoapyBase = card(
    cakePan(44, 146, 112, 52, 12, { cakeFill: '#eab308', pores: 2 }) +
    go(172, 102, 222, 102, AMBER, 5) +
    rect(236, 48, 134, 86, '#fef9c3', AMBER, 2, 12) +
    same(303, 99, 'Na₂CO₃', AMBER, 24) +
    lab(200, 198, 'Na₂CO₃ dư: vị xà phòng', 'extra Na₂CO₃: soapy taste', AMBER),
    240
  );

  /* ---------- summary diagram ---------- */
  var figSummary = card(
    jar(30, 32, 54, 76, false) +
    go(94, 74, 130, 74, BLUE, 5) +
    bowl(140, 56, 86, 48, BATTER) +
    bubble(168, 42, 4.5) + bubble(194, 36, 5) +
    go(236, 74, 272, 74, ORANGE, 5) +
    cakePan(284, 118, 88, 44, 24, { pores: 6 }) +
    path('M20,138 H380', '#cbd5e1', 2) +
    path('M200,146 V268', '#cbd5e1', 2) +
    lab(100, 176, 'nước + nóng', 'water & heat', BLUE) +
    lab(300, 176, 'sinh khí CO₂', 'makes CO₂', GREEN) +
    lab(100, 234, 'đông giữ lỗ', 'sets pores', ORANGE) +
    lab(300, 234, 'nướng kịp lúc', 'bake in time', AMBER),
    276
  );

  /* ---------- question figures (NO answers shown, neutral frames!) ---------- */
  var figC1 = card(
    rect(14, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    cakePan(30, 144, 80, 40, 24, { pores: 6 }) +
    same(70, 58, 'A', INK, 22) +
    rect(144, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    cakePan(160, 144, 80, 40, 4, { pores: 0 }) +
    same(200, 58, 'B', INK, 22) +
    rect(274, 34, 112, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 108, '?', RED, 36) +
    lab(200, 198, 'sao bánh A cao hơn B?', 'why is cake A taller?', BLUE),
    244
  );

  var figC2 = card(
    rect(18, 36, 162, 118, '#ffffff', SLATE, 2.2, 10) +
    bowl(30, 96, 62, 36, POWDER) +
    bowl(104, 96, 62, 36, WATER) +
    clockIcon(100, 62, 18) +
    go(192, 95, 234, 95, SURF, 5) +
    rect(246, 36, 134, 118, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(313, 108, '?', RED, 36) +
    lab(200, 198, 'lò 20 phút mới nóng: sao?', 'oven takes 20 min: when?', BLUE),
    240
  );

  var figP1 = card(
    rect(14, 36, 112, 118, '#ffffff', SLATE, 2.2, 10) +
    bowl(32, 98, 76, 40, WATER) +
    path('M70,54 V78', SURF, 3, ' stroke-linecap="round"') +
    dot(70, 84, 4.5, WATER, SURF) +
    rect(144, 36, 112, 118, '#ffffff', SLATE, 2.2, 10) +
    bowl(162, 98, 76, 40, WATER) +
    dot(200, 48, 4.5, WATER, SURF) +
    bubble(184, 80, 4.5) + bubble(200, 66, 5.5) + bubble(218, 78, 4.5) +
    rect(274, 36, 112, 118, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 108, '?', RED, 36) +
    lab(200, 198, 'sao chỉ một chén sủi bọt?', 'why does only one fizz?', BLUE),
    244
  );

  var figP2 = card(
    rect(18, 38, 108, 114, '#ffffff', SLATE, 2.2, 10) +
    jar(36, 52, 42, 56, true) +
    poly('56,140 84,108 112,140', '#e2e8f0', LINE, 1.8) +
    rect(144, 38, 108, 114, '#ffffff', SLATE, 2.2, 10) +
    cakePan(162, 140, 72, 38, 22, { pores: 5 }) +
    rect(270, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(326, 108, '?', RED, 36) +
    lab(200, 198, 'Tùng nhầm ở chỗ nào?', 'where is Tung wrong?', RED),
    244
  );

  var figP3 = card(
    rect(18, 38, 108, 114, '#ffffff', SLATE, 2.2, 10) +
    oven(32, 50, 80, 90) +
    rect(144, 38, 108, 114, '#ffffff', SLATE, 2.2, 10) +
    cakePan(162, 138, 72, 38, 16, { cakeFill: BATTER, pores: 2 }) +
    rect(270, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(326, 108, '?', RED, 36) +
    lab(200, 198, 'lấy ra sớm thì sao?', 'pulled out early: next?', BLUE),
    244
  );

  var figP4 = card(
    rect(14, 24, 82, 118, '#f8fafc', SLATE, 2, 12) +
    jar(30, 48, 50, 70, false) +
    rect(106, 18, 280, 56, MIST, SURF, 2, 10) +
    lab(246, 41, '4,2 g NaHCO₃', '4.2 g NaHCO₃', BLUE) +
    rect(106, 86, 280, 56, '#f1f5f9', SLATE, 2, 10) +
    lab(246, 109, '84 g → 24,8 lít', '84 g → 24.8 L', INK) +
    lab(200, 188, 'Thu được ? lít CO₂', 'How many litres CO₂?', RED),
    232
  );

  var figP5 = card(
    bowl(20, 24, 48, 28, POWDER) +
    cakePan(326, 56, 58, 28, 14, { pores: 4 }) +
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
    rect(6, 10, 46, 56, MIST, SURF, 2, 8) + lab(29, 33, 'Mẻ', 'ID', BLUE) +
    rect(56, 10, 112, 56, MIST, SURF, 2, 8) + same(112, 46, 'NaHCO₃', BLUE, 22) +
    rect(172, 10, 108, 56, MIST, SURF, 2, 8) + lab(226, 33, 'Acid', 'Dry acid', BLUE) +
    rect(284, 10, 110, 56, MIST, SURF, 2, 8) + lab(339, 33, 'Đợi', 'Wait', BLUE) +

    rect(6, 72, 46, 56, '#ffffff', SLATE, 2, 8, ' class="batch-row"') + same(29, 108, 'A', INK, 22) +
    rect(56, 72, 112, 56, '#ffffff', SLATE, 2, 8) + same(112, 108, '3', INK, 22) +
    rect(172, 72, 108, 56, '#ffffff', SLATE, 2, 8) + same(226, 108, '6', INK, 22) +
    rect(284, 72, 110, 56, '#ffffff', SLATE, 2, 8) + same(339, 108, '60', INK, 22) +

    rect(6, 134, 46, 56, '#ffffff', SLATE, 2, 8, ' class="batch-row"') + same(29, 170, 'B', INK, 22) +
    rect(56, 134, 112, 56, '#ffffff', SLATE, 2, 8) + same(112, 170, '3', INK, 22) +
    rect(172, 134, 108, 56, '#ffffff', SLATE, 2, 8) + same(226, 170, '6', INK, 22) +
    rect(284, 134, 110, 56, '#ffffff', SLATE, 2, 8) + same(339, 170, '5', INK, 22) +

    rect(6, 196, 46, 56, '#ffffff', SLATE, 2, 8, ' class="batch-row"') + same(29, 232, 'C', INK, 22) +
    rect(56, 196, 112, 56, '#ffffff', SLATE, 2, 8) + same(112, 232, '3', INK, 22) +
    rect(172, 196, 108, 56, '#ffffff', SLATE, 2, 8) + same(226, 232, '0', INK, 22) +
    rect(284, 196, 110, 56, '#ffffff', SLATE, 2, 8) + same(339, 232, '5', INK, 22) +

    rect(6, 258, 46, 56, '#ffffff', SLATE, 2, 8, ' class="batch-row"') + same(29, 294, 'D', INK, 22) +
    rect(56, 258, 112, 56, '#ffffff', SLATE, 2, 8) + same(112, 294, '3', INK, 22) +
    rect(172, 258, 108, 56, '#ffffff', SLATE, 2, 8) + same(226, 294, '1', INK, 22) +
    rect(284, 258, 110, 56, '#ffffff', SLATE, 2, 8) + same(339, 294, '5', INK, 22) +

    lab(200, 346, 'Đơn vị g và phút: mẻ nào?', 'In g and min: which batch?', RED),
    386
  );

  var figA1 = card(
    rect(18, 38, 108, 114, '#ffffff', SLATE, 2.2, 10) +
    jar(44, 56, 56, 78, false) +
    rect(144, 38, 108, 114, '#ffffff', SLATE, 2.2, 10) +
    cakePan(162, 138, 72, 38, 10, { cakeFill: '#eab308', pores: 1 }) +
    rect(270, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(326, 108, '?', RED, 36) +
    lab(200, 198, 'sao bánh vàng, vị xà phòng?', 'why dark and soapy?', BLUE),
    244
  );

  var figA2 = card(
    rect(22, 36, 156, 118, '#ffffff', SLATE, 2.2, 10) +
    jar(66, 56, 62, 82, true) +
    dot(44, 62, 5.5, WATER, SURF) + dot(150, 66, 5.5, WATER, SURF) +
    dot(154, 108, 5, WATER, SURF) +
    go(190, 95, 234, 95, SURF, 5) +
    rect(246, 36, 132, 118, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(312, 108, '?', RED, 36) +
    lab(200, 198, 'thử bột nở còn tốt sao?', 'how to test old powder?', RED),
    244
  );

  /* Neutral figure for a3: sponge with water drops, cake in oven, then neutral ? (NO gas/answer shown!) */
  var figA3 = card(
    rect(18, 38, 108, 114, '#ffffff', SLATE, 2.2, 10) +
    rect(40, 74, 64, 52, YELLOW, AMBER, 2, 8) +
    dot(56, 94, 4, '#fef9c3', AMBER) + dot(74, 108, 3.5, '#fef9c3', AMBER) + dot(88, 90, 4, '#fef9c3', AMBER) +
    dot(64, 58, 5, WATER, SURF) + dot(84, 54, 4.5, WATER, SURF) +
    rect(144, 38, 108, 114, '#ffffff', SLATE, 2.2, 10) +
    oven(158, 50, 80, 90) +
    rect(270, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(326, 108, '?', RED, 36) +
    lab(200, 198, 'hạt nở như bọt biển?', 'grains swell like sponge?', RED),
    244
  );

  var altPowderMix = q('Sơ đồ ba thành phần khô tạo nên bột nở: NaHCO₃, acid dạng bột khô và tinh bột giữ khô gộp vào cùng hộp.',
    'Diagram of three dry ingredients making baking powder: NaHCO₃, dry powdered acid, and dry starch inside one jar.');
  var altReaction = q('Bát bột ướt nổi nhiều bọt khí chỉ mũi tên sang ổ bánh phồng cao có lỗ xốp, kèm dòng NaHCO₃ cộng acid sinh khí CO₂.',
    'A bowl of fizzing wet batter points to a tall porous cake, labelled NaHCO₃ plus dry acid releases CO₂ gas.');
  var altSetFrame = q('Bột dẻo còn bọt khí ở bên trái đi qua nhiệt độ 60 đến 75 độ C thành ổ bánh vàng đã đông cứng giữ lỗ khí ở bên phải.',
    'Soft bubbly batter on the left passes through 60 to 75 °C to become a firm golden cake keeping its pores on the right.');
  var altSodaOnly = q('Hộp baking soda gặp lửa tạo ổ bánh thấp ngả vàng đậm, kèm phương trình 2NaHCO₃ tạo Na₂CO₃, H₂O và CO₂.',
    'A baking soda jar with heat gives a low dark-yellow cake, with 2NaHCO₃ → Na₂CO₃ + H₂O + CO₂.');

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
    id: 'c8-baking-powder',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng hoá học lớp 8. Một thìa bột nhỏ làm ổ bánh xốp nhẹ rồi giữ dáng bằng cách nào?',
      'Grade 8 chemistry extension. How does a small spoon of powder make a cake light, airy, and keep its shape?'),
    terms: [
      q('bột nở', 'baking powder'),
      q('baking soda (NaHCO₃)', 'baking soda (NaHCO₃)'),
      q('khí carbon dioxide (CO₂)', 'carbon dioxide gas (CO₂)'),
      q('bọt khí', 'gas bubbles'),
      q('lỗ khí', 'crumb pores')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học Làm Bánh Út Thiện', verified: '2026-12-30', title: q('Phân biệt muối nở và bột nở khi làm bánh', 'Baking soda and baking powder compared (Vietnamese)'), url: 'https://www.youtube.com/watch?v=hwtp4BNyruo' },
      { kind: 'video', lang: 'en', source: 'SciShow', verified: '2026-12-30', title: q('Vì sao bột nở và muối nở không giống nhau? (tiếng Anh)', 'Why Baking Powder and Baking Soda are NOT the Same'), url: 'https://www.youtube.com/watch?v=GXRouroc_ZY' }
    ],
    steps: {
      hook: {
        scenario: q('Bánh bông lan, bánh bò nướng hay bánh rán khi bẻ ra có rất nhiều lỗ nhỏ nên rất mềm xốp. Khi bánh chín và nguội hẳn, khí sinh ra lúc nướng đã thoát đi để không khí vào thay.',
          'Sponge cakes, honeycomb cakes, and fried cakes are light and airy because they hold countless tiny pores. Once baked and fully cool, the baking gas has left and room air takes its place.'),
        prompt: q('Theo con, khi khí sinh ra lúc nướng đã thoát đi hết, ổ bánh chín sẽ thế nào?',
          'Once all the gas made during baking has escaped, what happens to the baked cake?'),
        figure: { svg: figHook, alt: q('Ổ bánh vừa nướng có khí thoát ra phía trên chỉ mũi tên sang ô dấu hỏi xem bánh có xẹp không.',
          'A freshly baked cake with gas leaving above points to a question mark box asking whether it sinks.') },
        options: [
          { text: q('Xẹp bẹp ngay lại giống như một chiếc bóng bay bị xì hết hơi', 'Flattens right down just like a party balloon losing all its air') },
          { text: q('Vẫn giữ nguyên dáng phồng xốp với nhiều lỗ nhỏ', 'Keeps its puffed, airy shape with many tiny holes') },
          { text: q('Càng để nguội lâu thì ổ bánh lại càng phồng to thêm mãi', 'Keeps puffing up bigger and bigger the longer it cools down') }
        ],
        answer: 1,
        reveal: q('Ổ bánh **vẫn giữ nguyên dáng phồng xốp** chứ không xẹp như bóng bay. Khi nướng chín, phần bột quanh các lỗ khí đã cứng thành bộ khung vững chắc nên khí bay đi rồi các lỗ vẫn còn nguyên. Vậy thứ gì đã tạo ra hàng nghìn bọt khí ấy ngay từ đầu?',
          'The cake **keeps its puffed, airy shape** instead of flattening like a balloon. While baking, the batter around the bubbles firms into a solid frame, so the pores stay open even after the gas leaves. So what created thousands of tiny bubbles in the first place?')
      },
      explore: {
        intro: q('Mọi ca ở trò 1 đều là mô hình giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All cases in Game 1 are made-up models. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'c8-baking-powder/lab',
        tasks: [
          { id: 'c8bp-t1', auto: true, text: q('Mở Phồng cao hơn hay thấp hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Rises higher or lower? Get 4 cases right on the first guess.') },
          { id: 'c8bp-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue tell you? Get 4 cases right on the first guess.') },
          { id: 'c8bp-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm bánh cao hơn hay thấp hơn, và thay đổi nào giữ nguyên?', 'Answer for yourself, then tick: in Game 1, which changes made the cake taller or shorter, and which made no difference?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Trong bột nở có gì, và khí sinh ra từ đâu?', 'What is inside baking powder, and where does the gas come from?'),
            items: [
              { svg: figPowderMix, alt: altPowderMix,
                text: q('Bột nở là hỗn hợp khô sẵn gồm baking soda (NaHCO₃), một acid dạng bột khô và tinh bột giữ khô.', 'Baking powder is a dry ready mix of baking soda (NaHCO₃), a dry powdered acid, and starch to keep it dry.') },
              { svg: figDryWet, alt: q('Bên trái là bát bột khô các hạt nằm yên; bên phải là bát có nước và các bọt khí sủi lên.', 'On the left, dry powder particles stay still in a bowl; on the right, water makes bubbles fizz up.'),
                text: q('Khi còn khô, hai chất nằm yên; gặp nước chúng mới hoà tan, chạm nhau và bắt đầu phản ứng.', 'While dry, both powders stay still; once water enters, they dissolve, meet, and start reacting.') },
              { svg: figReaction, alt: altReaction,
                text: q('Muối NaHCO₃ gặp acid tạo khí: NaHCO₃ + acid → muối mới + H₂O + CO₂.', 'NaHCO₃ reacts with acid to make gas: NaHCO₃ + acid → new salt + H₂O + CO₂.') },
              { svg: figOvenHeat, alt: q('Hai thanh tỉ lệ lượng khí thoát ra: lúc nguội khoảng 15%, trong lò nóng khoảng 85%.', 'Two proportional bars of gas released: about 15% while cool and about 85% in the hot oven.'),
                text: q('Nóng lên thì phản ứng nhanh hơn: khoảng 15% khí ra lúc nguội, khoảng 85% ra trong lò.', 'Heat speeds up the reaction: about 15% of the gas forms while cool and about 85% in the oven.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8bp-c1', 'explain',
              q('Giả sử hai khuôn bột như nhau nướng cùng lò, khuôn A có bột nở còn khuôn B quên cho. Bánh A cao và nhiều lỗ, bánh B thấp và đặc. Vì sao?',
                'Suppose two identical pans of batter bake together: pan A has baking powder, pan B forgot it. Cake A is tall and airy, while B is flat and dense. Why?'),
              [
                [q('Hạt bột nở hút sữa rồi tự to ra như bọt biển', 'The powder soaks up milk and swells like a sponge'),
                  q('Nếu hạt bột nở chỉ tự phồng to thì bên trong ruột bánh có còn nhiều lỗ rỗng không?', 'If powder grains only swelled up, would the baked crumb still hold empty air pores?')],
                [q('Bột nở làm khuôn A nóng hơn hẳn nên bánh dâng cao', 'Baking powder heats pan A much more so it rises'),
                  q('Hai khuôn đặt trong cùng một lò nóng như nhau. Một thìa bột có làm khuôn A nóng hơn lò không?', 'Both pans sit in the very same hot oven. Could a spoon of powder heat pan A hotter than the oven?')],
                [q('Bột nở ở khuôn A sinh khí CO₂ đẩy khối bột cao lên', 'Baking powder in A makes CO₂ gas that lifts batter'),
                  q('Khí carbon dioxide do bột nở sinh ra tạo nhiều bọt nhỏ nâng khối bột dẻo dâng cao và xốp.', 'Carbon dioxide from baking powder forms tiny bubbles that lift the soft batter high and airy.'), true],
                [q('Thiếu bột nở làm phần sữa trứng ở khuôn B nặng gấp đôi', 'Missing powder makes the milk and egg in B twice as heavy'),
                  q('Quên cho một thìa bột nhẹ có làm bát sữa trứng nặng thêm gấp đôi được không?', 'Could leaving out one light spoon of powder double the weight of milk and egg?')]
              ],
              q('Hai khuôn có nguyên liệu và nhiệt độ lò như nhau, chỉ khác ở bột nở. Ở khuôn A, bột nở gặp nước và nóng sinh khí CO₂ tạo vô số bọt đẩy bánh cao và nhiều lỗ, còn khuôn B thiếu khí nên thấp, đặc.',
                'Both pans share the same batter and oven heat, differing only in baking powder. In A, baking powder reacts with water and heat to release CO₂ bubbles that lift the cake; B lacks that gas and stays flat.'),
              { svg: figC1, alt: q('Ba khung trung tính: khuôn A có bánh cao nhiều lỗ, khuôn B có bánh thấp đặc và ô dấu hỏi hỏi vì sao A cao hơn B.', 'Three neutral frames: pan A with a tall airy cake, pan B with a flat dense cake, and a question mark box asking why A is taller.') })
          },
          { type: 'callout', kind: 'myth', text: q('“Bột nở và men nở là cùng một thứ?” Sai. Men làm bánh mì là sinh vật sống, còn bột nở là hỗn hợp muối và acid khô.', '“Are baking powder and yeast the same?” No. Bread yeast is a living organism, while baking powder is a dry salt-and-acid mix.') },
          {
            type: 'chain',
            title: q('Từ bọt khí mềm tới khung bánh vững', 'From soft bubbles to a firm cake frame'),
            items: [
              { svg: figBubbleRise, alt: q('Bát bột lỏng có các bọt khí nổi dần lên mặt và vỡ ra khi chưa kịp nướng.', 'A bowl of runny batter with gas bubbles floating up to the surface and popping before baking.'),
                text: q('Có nước là bột nở bắt đầu sinh khí; khi bột còn lỏng, bọt khí nổi dần lên mặt rồi vỡ.', 'As soon as water is added, gas starts forming; in runny batter, bubbles rise to the top and pop.') },
              { svg: figSetFrame, alt: altSetFrame,
                text: q('Nướng tới khoảng 60–75 °C, tinh bột ngậm nước đặc lại và trứng đông thành khung giữ lỗ khí.', 'Around 60–75 °C, starch absorbs water and thickens while egg sets into a frame around the bubbles.') },
              { svg: figAirIn, alt: q('Ổ bánh chín có mũi tên xanh khí CO₂ bay ra bên trái và mũi tên xanh lá không khí đi vào bên phải, dáng bánh giữ nguyên.', 'A baked cake with CO₂ leaving on the left and fresh air entering on the right, keeping its puffed shape.'),
                text: q('Bánh nguội, khí CO₂ bay đi và không khí vào thay, nhưng bộ khung đã cứng nên lỗ vẫn còn.', 'As the cake cools, CO₂ leaves and room air fills in, yet the firm frame keeps the pores open.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8bp-c2', 'real-world',
              q('Giả sử con giúp mẹ làm bánh, bột khô đã trộn bột nở, bát sữa trứng để riêng, còn lò cần 20 phút nữa mới đủ nóng. Khi nào nên trộn hai phần?',
                'Suppose you help Mum bake: dry flour already holds baking powder, milk and egg sit apart, and the oven needs 20 minutes to heat up. When should you mix them?'),
              [
                [q('Chờ lò gần nóng mới trộn ướt rồi đưa vào lò nướng', 'Wait until the oven is nearly hot, then mix and bake'),
                  q('Giữ khô riêng giúp bột nở chưa phản ứng sớm; trộn sát giờ nướng để khí nở đúng lúc trong lò.', 'Keeping dry ingredients separate delays gas release so most bubbles expand right inside the oven.'), true],
                [q('Trộn ngay bây giờ rồi để yên cho bột kịp nở hết trước', 'Mix right away and leave it out so it rises beforehand'),
                  q('Có nước là bột nở bắt đầu sinh khí ngay. Để yên suốt 20 phút trong bột lỏng thì bọt khí đi đâu?', 'Water starts gas release at once. After 20 minutes in runny batter, where do those bubbles go?')],
                [q('Trộn ngay rồi khuấy liên tục suốt 20 phút chờ lò', 'Mix right away and keep stirring for all 20 minutes'),
                  q('Vừa gặp nước sớm vừa khuấy liên tục sẽ làm bọt khí vỡ và thoát ra càng nhanh hơn đấy.', 'Mixing early and stirring non-stop breaks bubbles and lets the gas escape even faster.')],
                [q('Thêm lượng bột nở gấp ba rồi trộn luôn cho khỏi hụt', 'Triple the baking powder and mix now so none is lost'),
                  q('Cho lượng bột nở quá tay sẽ thổi ra bọt quá to; vách bột mỏng có giữ nổi không?', 'Adding way too much powder blows oversized bubbles; can thin soft batter walls hold them?')]
              ],
              q('Bột khô trộn sẵn bột nở để riêng thì vẫn nằm yên. Chỉ nên trộn phần sữa trứng khi lò gần đủ nóng rồi đưa vào nướng ngay, để khí CO₂ kịp phồng lên lúc ruột bánh sắp đông.',
                'Dry flour and baking powder sit quietly while separate. Mix in milk and egg only when the oven is nearly hot and bake right away, so CO₂ lifts the batter just before it sets.'),
              { svg: figC2, alt: q('Bát bột khô, bát chất lỏng cùng đồng hồ chờ lò nóng chỉ mũi tên sang ô dấu hỏi hỏi lúc nào nên trộn.', 'A dry bowl, a liquid bowl, and a clock waiting for the oven point to a question mark box asking when to mix.') })
          },
          {
            type: 'chain',
            title: q('Khi nào bánh xẹp, khi nào đổi vị?', 'When does a cake sink or taste off?'),
            items: [
              { svg: figTooMuchLate, alt: q('Bên trái là bát bột cùng đồng hồ để quá lâu; bên phải là ổ bánh lõm với bọt nổ vỡ vì quá nhiều bột nở.', 'On the left, a batter bowl beside a clock waited too long; on the right, a collapsed cake from bursting bubbles.'),
                text: q('Trộn ướt để quá lâu thì khí thoát gần hết; quá nhiều bột nở làm bọt quá to, vách mỏng vỡ.', 'Waiting too long after mixing loses gas; too much baking powder blows oversized bubbles that burst thin walls.') },
              { svg: figEarlyOpen, alt: q('Lò nóng có bánh đang phồng chỉ mũi tên sang khuôn bánh đưa ra ngoài sớm bị lõm mặt.', 'A hot oven with a rising cake points to a pan pulled out early whose centre sinks.'),
                text: q('Trong lò nóng, bọt khí căng lớn; nếu nguội trước khi ruột kịp đông cứng thì khối bánh sụp xuống.', 'In a hot oven, gas pockets stay stretched; cooling before the crumb firms up makes the cake collapse.') },
              { svg: figSodaOnly, alt: altSodaOnly,
                text: q('Chỉ đun nóng baking soda: 2NaHCO₃ → Na₂CO₃ + H₂O + CO₂, chỉ được nửa lượng khí so với đủ acid.', 'Heating baking soda alone gives 2NaHCO₃ → Na₂CO₃ + H₂O + CO₂: only half the gas compared with acid.') },
              { svg: figSoapyBase, alt: q('Ổ bánh ngả vàng đậm chỉ mũi tên sang khung ghi Na₂CO₃ nhắc muối dư tạo vị xà phòng.', 'A dark yellow cake points to a Na₂CO₃ box noting the leftover salt gives a soapy taste.'),
                text: q('Muối Na₂CO₃ tạo ra có tính base; nếu dư sẽ làm bánh vàng sậm và hơi có vị xà phòng.', 'The leftover Na₂CO₃ salt is basic; excess of it turns a cake dark yellow with a soapy off-taste.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('“Baking soda và bột nở là cùng một thứ?” Không. Baking soda chỉ có NaHCO₃; bột nở có sẵn thêm acid dạng bột khô và tinh bột.', '“Are baking soda and baking powder the same?” No. Baking soda is just NaHCO₃; baking powder also holds dry acid and starch.') },
          { type: 'callout', kind: 'real', text: q('Hộp bột nở để hở ở chỗ ẩm sẽ hút hơi nước, hai chất phản ứng dần ngay trong hộp nên về sau bột nở yếu hẳn đi.', 'An open jar of baking powder in a damp spot absorbs moisture; the two powders slowly react inside and lose strength.') },
          { type: 'callout', kind: 'model', text: q('Tỉ lệ khoảng 15% khí lúc nguội, 85% trong lò thay đổi theo loại bột nở. Mọi số cân nặng và bảng mẻ bột trong câu hỏi đều là giả sử.', 'The 15% cool and 85% oven gas split varies by powder type. All masses and batch tables in the questions are made up.') },
          { type: 'callout', kind: 'warning', text: q('Lò nướng và nước nóng chỉ người lớn dùng. Không trộn baking soda với giấm rồi đậy kín chai, vì khí sinh ra làm tăng áp suất và nổ chai.', 'Only adults handle hot ovens and hot water. Never mix baking soda and vinegar in a closed bottle, as trapped gas can burst it.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ tóm tắt: hộp bột nở vào bột ướt thành ổ bánh phồng xốp; nhớ nước và nóng, sinh khí CO₂, đông giữ lỗ, nướng kịp lúc.', 'Summary diagram: baking powder enters wet batter and bakes into an airy cake; remember water and heat, CO₂ gas, setting pores, and baking in time.') },
        keyPoints: [
          { svg: figPowderMix, alt: altPowderMix, text: q('Bột nở gồm NaHCO₃, acid dạng bột khô và tinh bột giữ khô.', 'Baking powder holds NaHCO₃, dry powdered acid, and starch.') },
          { svg: figReaction, alt: altReaction, text: q('Có nước là sinh khí CO₂; nóng lên phản ứng chạy nhanh hơn.', 'Water starts CO₂ gas release; oven heat makes it run faster.') },
          { svg: figSetFrame, alt: altSetFrame, text: q('Ở 60–75 °C, tinh bột đặc và trứng đông giữ nguyên lỗ khí.', 'At 60–75 °C, starch thickens and egg sets around the pores.') },
          { svg: figSodaOnly, alt: altSodaOnly, text: q('Trộn quá sớm, quá tay hoặc thiếu acid làm bánh hỏng dáng, vị.', 'Mixing too early, using too much, or lacking acid spoils the cake.') }
        ],
        links: [
          { lesson: 'c8-salts', note: q('Baking soda (NaHCO₃) là muối có gốc hydrogencarbonate; giống bài Muối, gặp acid liền sinh khí CO₂.', 'Baking soda (NaHCO₃) is a carbonate-family salt; as in Salts, it reacts with acids to release CO₂ gas.') },
          { lesson: 'c8-reaction-rate', note: q('Trong lò nóng, các hạt chuyển động nhanh hơn nên phản ứng của bột nở chạy mạnh hơn nhiều so với lúc bột nguội.', 'Inside a hot oven, particles move faster, so the baking powder reaction runs much faster than in cool batter.') }
        ]
      },
      practice: {
        questions: [
          mc('c8bp-p1', 'connect',
            q('Nối với bài Muối: giả sử nhỏ nước nguội vào hai chén bột giống nhau, chén baking soda nằm yên còn chén bột nở sủi bọt mạnh. Vì sao hai chén khác nhau?',
              'Link to Salts: suppose cool water is added to two bowls: baking soda stays still, while baking powder fizzes strongly. Why do the two bowls act differently?'),
            [
              [q('Baking soda không tan được chút nào trong nước nguội', 'Baking soda cannot dissolve at all in cool water'),
                q('Nếu con khuấy ít baking soda vào cốc nước lọc, các hạt bột có tan dần vào nước không?', 'If you stir a little baking soda into plain water, do the grains slowly dissolve?')],
              [q('Bột nở có sẵn acid dạng bột khô, gặp nước liền phản ứng', 'Baking powder already holds dry acid that reacts in water'),
                q('Có nước, muối NaHCO₃ và acid dạng bột khô trong bột nở hoà tan rồi gặp nhau sinh khí CO₂.', 'Water dissolves both NaHCO₃ and the dry acid inside baking powder so they meet and release CO₂.'), true],
              [q('Tinh bột trong bột nở tự phân huỷ sinh ra bọt khí ngay', 'Starch inside baking powder breaks down into gas bubbles'),
                q('Bột năng hay bột bắp ở nhà cũng là tinh bột; khuấy vào nước nguội có sủi bọt khí không?', 'Cornstarch or tapioca starch is starch too; does stirring it into cool water make it fizz?')],
              [q('Chén bột nở chỉ nhả không khí cũ vốn kẹt giữa các hạt bột', 'Baking powder merely lets out trapped air between its grains'),
                q('Hai thứ bột đều mịn như nhau; nếu chỉ do kẹt không khí thì chén baking soda cũng phải sủi giống hệt chứ?', 'Both powders are equally fine; if trapped air caused it, wouldn’t baking soda fizz the same way?')]
            ],
            q('Baking soda chỉ chứa muối NaHCO₃ nên gặp nước lọc nguội thì chỉ tan chứ không có acid để phản ứng. Bột nở có sẵn acid dạng bột khô đi kèm, nên vừa có nước là hai chất gặp nhau sinh khí CO₂.',
              'Baking soda contains only NaHCO₃, so in cool plain water it just dissolves with no acid to react. Baking powder already carries dry powdered acid, so water lets both react and release CO₂.'),
            { svg: figP1, alt: q('Ba khung trung tính: một chén nhỏ nước nằm yên, một chén nhỏ nước sủi bọt khí và ô dấu hỏi hỏi vì sao khác nhau.', 'Three neutral frames: one bowl still with water, one bowl fizzing with water, and a question mark box asking why they differ.') }),
          mc('c8bp-p2', 'find-error',
            q('Bạn Tùng nói: “Bột nở sinh khí làm bánh phồng, nên cho càng nhiều bột nở thì ổ bánh càng cao và càng xốp.” Bạn Tùng nhầm ở chỗ nào?',
              'Tung says: “Baking powder makes gas that lifts a cake, so adding more and more powder always makes a taller, airier cake.” Where is Tung wrong?'),
            [
              [q('Bột nở không sinh ra khí mà chỉ làm bột nặng thêm', 'Baking powder makes no gas and only weighs batter down'),
                q('Con nhớ lại thí nghiệm nhỏ nước vào bột nở: thứ gì đã nổi lên thành bọt trong bột?', 'Remember adding water to baking powder: what formed the bubbles inside the batter?')],
              [q('Cho thêm bột nở làm phản ứng trong lò ngừng hẳn lại', 'Adding extra powder stops the oven reaction completely'),
                q('Có thêm chất phản ứng thì lượng khí sinh ra tăng lên chứ đâu tự dừng lại.', 'More reactant produces even more gas rather than stopping the reaction.')],
              [q('Bánh chỉ phồng nhờ không khí đánh vào, bột nở không giúp gì', 'Cakes rise only from whipped air, and powder plays no part at all'),
                q('Nếu bột nở không giúp gì thì sao hai khuôn giống nhau, khuôn quên bột nở lại thấp và đặc?', 'If baking powder added nothing, why did the pan without it bake flat and dense?')],
              [q('Bọt phồng quá to làm vách bột mỏng vỡ ra, bánh dễ xẹp', 'Oversized bubbles burst thin batter walls, making it sink'),
                q('Quá nhiều khí thổi bọt quá cỡ khiến màng bột dẻo bị rách, khí thoát mất nên bánh xẹp.', 'Excess gas blows bubbles too big, tearing the thin soft walls so gas escapes and the cake sinks.'), true]
            ],
            q('Bột nở sinh khí thật, nhưng khối bột dẻo chỉ giữ được bọt tới một cỡ nhất định. Cho quá nhiều bột nở làm các bọt phồng quá to rồi vỡ rách vách bột, khí thoát ra ngoài nên bánh lại xẹp xuống.',
              'Baking powder does release gas, yet soft batter can only hold bubbles up to a point. Too much powder blows oversized bubbles that tear the thin walls; gas escapes and the cake collapses.'),
            { svg: figP2, alt: q('Ba khung trung tính: đổ nhiều bột nở, chiếc bánh phồng và ô dấu hỏi hỏi bạn Tùng nhầm ở chỗ nào.', 'Three neutral frames: pouring lots of baking powder, a puffed cake, and a question mark box asking where Tung is wrong.') }),
          mc('c8bp-p3', 'what-if',
            q('Giả sử giữa lúc nướng, bánh đã phồng cao nhưng ruột bên trong còn lỏng, có người mở cửa lò lấy khuôn ra sớm. Ổ bánh sẽ biến đổi thế nào?',
              'Suppose midway through baking, the cake has puffed up high yet its centre is still liquid, and someone opens the oven and pulls the pan out early. What happens next?'),
            [
              [q('Bánh giữ nguyên chiều cao vì các lỗ khí đã tạo hình xong', 'The cake stays tall since its bubbles already formed'),
                q('Ruột bánh lúc này vẫn còn lỏng; liệu vách quanh các bọt khí đã cứng thành khung chưa?', 'The centre is still liquid; have the walls around those bubbles hardened into a frame yet?')],
              [q('Bánh phồng cao thêm nữa do không khí lạnh bên ngoài tràn vào', 'The cake puffs even higher as cooler room air rushes inside'),
                q('Không khí lạnh làm các túi khí đang nóng bên trong bánh nở ra hay co lại?', 'Does cooler air make hot gas pockets inside the batter expand or shrink?')],
              [q('Khí nguội co lại, vách bột chưa đông nên mặt bánh lõm xuống', 'Cooling gas shrinks while unset walls give way and sink'),
                q('Ruột còn lỏng chưa giữ được dáng; gặp lạnh, bọt khí co nhỏ lại kéo phần giữa bánh sụp xuống.', 'The unset liquid crumb cannot hold up; as gas cools and shrinks, the centre drops inward.'), true],
              [q('Vỏ bánh nứt vỡ thành bột khô vì mất hết hơi nước ngay lập tức', 'The crust shatters into dry powder by losing all water at once'),
                q('Lấy khuôn ra khỏi lò nóng thì bột đang lỏng nguội đi chứ có bị sấy khô kiệt ngay không?', 'Pulling a pan out of a hot oven cools the liquid batter rather than baking it bone-dry at once.')]
            ],
            q('Khi ruột bánh còn lỏng, tinh bột và trứng chưa đông thành bộ khung giữ dáng. Đưa ra chỗ mát làm khí bên trong nguội và co lại nên phần giữa bánh bị lõm xuống.',
              'While the centre is still liquid, starch and egg have not set into a rigid frame. Cooler air shrinks the warm gas pockets inside, pulling the middle of the cake down.'),
            { svg: figP3, alt: q('Ba khung trung tính: lò đang nướng, khuôn bánh còn lỏng đưa ra ngoài và ô dấu hỏi hỏi bánh sẽ thế nào.', 'Three neutral frames: a baking oven, a still-soft pan pulled out early, and a question mark box asking what happens next.') }),
          {
            id: 'c8bp-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử 4,2 g baking soda phản ứng hết với đủ acid. Biết cứ 84 g baking soda sinh 24,8 lít khí CO₂ (ở 25 °C, 1 bar). Thu được bao nhiêu lít khí CO₂?',
              'Suppose 4.2 g of baking soda reacts fully with enough acid. Every 84 g of baking soda yields 24.8 litres of CO₂ gas (at 25 °C, 1 bar). How many litres of CO₂ form?'),
            figure: { svg: figP4, alt: q('Hộp baking soda cạnh hai khung ghi 4,2 g NaHCO₃ và 84 g tạo 24,8 lít; bên dưới hỏi thu được bao nhiêu lít khí CO₂.', 'A baking soda jar beside two boxes reading 4.2 g NaHCO₃ and 84 g gives 24.8 L; below asks how many litres of CO₂ form.') },
            answer: 1.24, tolerance: 0.01, unit: q('lít', 'litres'),
            commonErrors: [
              { value: 104.16, feedback: q('Con nhân thẳng 4,2 với 24,8 mà quên chia cho 84 rồi. 4,2 g chỉ bằng một phần nhỏ của 84 g thôi nhé.', 'You multiplied 4.2 straight by 24.8 and forgot to divide by 84. Remember 4.2 g is only a small fraction of 84 g.') },
              { value: 0.05, feedback: q('0,05 mới là tỉ số phần so với 84 g. Con đã nhân số phần này với thể tích khí sinh ra từ 84 g chưa?', '0.05 is only the fraction of 84 g. Have you multiplied that fraction by the gas volume from 84 g?') },
              { value: 0.62, feedback: q('Con đã chia đôi giống trường hợp đun nóng không có acid. Đề bài nói phản ứng với đủ acid cơ mà?', 'You halved the gas as if heating without acid. Check the prompt: does the baking soda react with enough acid?') }
            ],
            wrongFeedback: q('Con đã xem 4,2 g bằng mấy phần của 84 g rồi mới nhân với 24,8 lít chưa?', 'Have you found what fraction 4.2 g is of 84 g before multiplying by 24.8 litres?'),
            hint: q('Muốn biết 4,2 g sinh bao nhiêu khí, bước đầu tiên ta đem 4,2 g chia cho mấy gam?', 'To find how much gas 4.2 g yields, what mass do you divide 4.2 g by first?'),
            explain: q('Ta so 4,2 g với 84 g được 4,2 : 84 = 0,05 phần. Với đủ acid, thể tích khí CO₂ thu được là 0,05 · 24,8 = 1,24 lít.',
              'Comparing 4.2 g to 84 g gives 4.2 / 84 = 0.05 of that amount. With enough acid, the CO₂ volume is 0.05 · 24.8 = 1.24 litres.')
          },
          {
            id: 'c8bp-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm bước từ lúc chuẩn bị bột tới khi ổ bánh chín giữ được dáng xốp theo đúng thứ tự.',
              'Put these five steps in the right order, from preparing dry ingredients to the baked cake keeping its airy shape.'),
            figure: { svg: figP5, alt: q('Năm ô đánh số 1, 2, 3, 4, 5 nối mũi tên, phía trên ô 1 là bát bột khô và trên ô 5 là ổ bánh phồng xốp.', 'Five boxes numbered 1, 2, 3, 4, 5 joined by arrows, with a dry flour bowl above box 1 and an airy cake above box 5.') },
            items: [
              { text: q('Trộn đều các thứ bột khô với bột nở trong bát', 'Mix the dry flour and baking powder evenly in a bowl') },
              { text: q('Đổ phần sữa và trứng vào bát bột khô để tạo bột ướt', 'Pour milk and egg into the dry bowl to make wet batter') },
              { text: q('Đặt khuôn bột vừa trộn vào lò nướng đang nóng', 'Place the pan of freshly mixed batter into the hot oven') },
              { text: q('Bọt khí CO₂ nở to dần trong khối bột còn dẻo', 'CO₂ gas bubbles expand inside the still-soft batter') },
              { text: q('Tinh bột đặc lại và trứng đông cứng quanh các lỗ khí', 'Starch thickens and egg sets firmly around the air pores') }
            ],
            wrongFeedback: q('Con xem từng cặp việc: việc đứng trước đã chuẩn bị sẵn điều kiện cho việc ngay sau chưa?', 'Check each pair of steps: does the earlier step set up what the next step needs?'),
            hint: q('Chưa có nước từ sữa trứng thì phản ứng đã chạy mạnh chưa, và ruột bánh đông trước hay bọt khí nở trước?', 'Does the wet batter exist before milk and egg go in, and do bubbles expand before or after the crumb sets?'),
            explain: q('Phải trộn đều bột khô với bột nở trước, rồi đổ sữa trứng thành bột ướt và đưa ngay vào lò nóng. Trong lò, bọt khí nở to khi bột còn dẻo, rồi tinh bột đặc và trứng đông giữ nguyên các lỗ khí.',
              'Mix dry flour and baking powder first, add milk and egg for wet batter, and place it in the hot oven. Inside, CO₂ bubbles expand in soft batter before starch and egg set firmly around the pores.')
          },
          mc('c8bp-p6', 'real-world',
            q('Bảng ghi bốn mẻ bột (giả sử). Theo quy tắc giả sử, 1 g baking soda cần đúng 2 g acid khô; đợi quá 10 phút khí thoát gần hết. Mẻ nào phồng tốt, không dư baking soda?',
              'This table shows four made-up batches. By a made-up rule, 1 g baking soda needs 2 g dry acid; waiting over 10 minutes loses nearly all gas. Which batch rises well without leftover baking soda?'),
            [
              [q('Mẻ A vì đợi lâu cho bột kịp nở sẵn trước', 'Batch A as waiting long lets it rise first'),
                q('Mẻ A đợi tới 60 phút, vượt xa mức 10 phút. Lúc đưa vào lò thì phần lớn khí còn giữ lại không?', 'Batch A waited 60 minutes, far past the 10-minute limit. How much gas is still left for the oven?')],
              [q('Mẻ B vì đủ tỉ lệ acid và nướng sớm kịp lúc', 'Batch B as the acid matches and wait is short'),
                q('3 g baking soda cần đúng 6 g acid, và đợi 5 phút dưới mức 10 phút nên khí còn giữ lại để đẩy bánh.', '3 g of baking soda matches 6 g of acid, and a 5-minute wait stays under 10 minutes to keep the gas.'), true],
              [q('Mẻ C vì bỏ hẳn acid để bánh khỏi vị chua', 'Batch C with no acid so cake is not sour'),
                q('Không có chút acid nào thì cả 3 g baking soda có phản ứng hết được để sinh đủ khí không?', 'With no acid at all, can all 3 g of baking soda react to release enough gas?')],
              [q('Mẻ D vì dùng ít acid cho vị bánh thật êm dịu', 'Batch D using little acid for a much milder taste'),
                q('3 g baking soda cần đúng 6 g acid. Mẻ D chỉ có 1 g acid thì lượng baking soda dư còn nhiều lắm.', '3 g of baking soda needs 6 g of acid. With only 1 g of acid in D, most baking soda is left unreacted.')]
            ],
            q('Với 3 g baking soda cần đúng 3 · 2 = 6 g acid khô, và thời gian đợi phải từ 10 phút trở xuống. Mẻ A đợi 60 phút nên mất khí; mẻ C và D thiếu acid nên dư baking soda. Chỉ mẻ B đạt cả hai điều kiện.',
              'For 3 g of baking soda, 3 · 2 = 6 g of dry acid is needed, and the wait must stay at 10 minutes or less. Batch A waited 60 minutes and lost gas; C and D lack acid and leave leftover soda. Only B meets both.'),
            { svg: figP6, alt: q('Bảng bốn mẻ bột: A 3 g soda, 6 g acid, đợi 60 phút; B 3 g soda, 6 g acid, đợi 5 phút; C 3 g soda, 0 g acid, đợi 5 phút; D 3 g soda, 1 g acid, đợi 5 phút.', 'Table of four batches: A 3 g soda, 6 g acid, 60 min; B 3 g soda, 6 g acid, 5 min; C 3 g soda, 0 g acid, 5 min; D 3 g soda, 1 g acid, 5 min.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống trong căn bếp quanh bột nở và baking soda. Các tình huống và tên người đều là giả sử.',
          'Three kitchen situations about baking powder and baking soda. All situations and names are made up.'),
        questions: [
          mc('c8bp-a1', 'explain',
            q('Giả sử mẻ bánh rán chỉ dùng baking soda, trong bột không có nguyên liệu nào có vị chua. Bánh chín ngả màu vàng sậm và có vị hơi giống xà phòng. Vì sao?',
              'Suppose a batch of fried cakes uses only baking soda, with no sour ingredient in the batter. The cooked cakes turn dark yellow with a slightly soapy taste. Why?'),
            [
              [q('Thiếu acid nên khi nóng tạo ra muối Na₂CO₃ có tính base', 'Lacking acid, heat leaves basic Na₂CO₃ salt in the cake'),
                q('Không có acid, baking soda phân huỷ nhiệt tạo Na₂CO₃ có tính base làm bánh vàng sậm và có vị xà phòng.', 'Without acid, heating baking soda leaves basic Na₂CO₃, giving the dark yellow colour and soapy taste.'), true],
              [q('Bột mì bị thiếu tinh bột nên tự biến thành chất xà phòng', 'The flour lacked starch and turned directly into soap'),
                q('Bột mì vốn giàu tinh bột; nướng bánh bằng bột mì thông thường có tạo vị xà phòng không?', 'Wheat flour is rich in starch; does cooking plain flour ever produce a soapy taste?')],
              [q('Khí CO₂ sinh ra quá nhiều rồi kẹt lại làm bánh ngả màu', 'Too much CO₂ gas stayed trapped and darkened the cake'),
                q('Chỉ dùng baking soda không có acid thì lượng khí CO₂ sinh ra nhiều hơn hay ít hơn bình thường?', 'Using only baking soda with no acid releases more CO₂ gas or less than usual?')],
              [q('Trứng gà gặp nhiệt cao luôn có màu vàng sậm và vị xà phòng', 'Eggs cooked at high heat always turn dark yellow and soapy'),
                q('Trứng ốp la hay bánh bông lan bình thường có trứng chín lên có bị vị xà phòng không?', 'Do ordinary fried eggs or normal sponge cakes with eggs taste like soap?')]
            ],
            q('Khi không có acid đi kèm, baking soda bị đun nóng phân huỷ theo phương trình 2NaHCO₃ → Na₂CO₃ + H₂O + CO₂. Muối Na₂CO₃ còn lại có tính base nên tạo màu vàng sậm và vị xà phòng.',
              'Without an acid, heated baking soda breaks down as 2NaHCO₃ → Na₂CO₃ + H₂O + CO₂. The remaining Na₂CO₃ salt is basic, which causes the dark yellow colour and soapy off-taste.'),
            { svg: figA1, alt: q('Ba khung trung tính: hộp baking soda, chiếc bánh ngả màu vàng đậm và ô dấu hỏi hỏi vì sao có màu và vị xà phòng.', 'Three neutral frames: a baking soda jar, a dark yellow cake, and a question mark box asking why it is dark and soapy.') }),
          mc('c8bp-a2', 'real-world',
            q('Giả sử hộp bột nở mở nắp để cạnh bếp ẩm đã nhiều tháng. Trước khi trộn vào mẻ bột bánh mới, muốn biết bột nở còn dùng được không, con nên làm gì?',
              'Suppose an opened jar of baking powder has sat near a steamy stove for months. Before adding it to fresh cake batter, how can you check whether it still works?'),
            [
              [q('Nhìn xem bột còn màu trắng mịn là chắc chắn còn mạnh', 'If the powder still looks white and fine, it is strong'),
                q('Bột nở đã phản ứng mất một phần vẫn có màu trắng; chỉ nhìn màu có biết nó còn sinh khí mạnh không?', 'Spent baking powder still looks white; can colour alone tell if it still releases strong gas?')],
              [q('Ngửi thử không thấy mùi lạ hay mùi chua là dùng tốt', 'If it has no strange or sour smell, it still works fine'),
                q('Bột nở còn mạnh hay đã yếu đều gần như không có mùi. Ngửi có phân biệt được hai loại không?', 'Both fresh and weak baking powder are nearly odourless. Can sniffing tell them apart?')],
              [q('Cứ múc gấp đôi lượng bột nở vào khuôn rồi đem nướng luôn', 'Just scoop in double the baking powder and bake right away'),
                q('Nếu bột đã yếu thì bánh vẫn xẹp; còn nếu bột vẫn mạnh, cho gấp đôi làm bọt vỡ và hỏng mẻ bánh.', 'If weak, the cake still stays flat; if still strong, doubling makes bubbles burst and spoils the batch.')],
              [q('Nhờ người lớn thả một thìa nhỏ vào nước nóng xem có sủi', 'Ask an adult to drop a small spoon in hot water to check'),
                q('Nước nóng giúp bột nở còn tốt phản ứng sủi bọt mạnh ngay; nếu nằm yên thì bột đã mất tác dụng.', 'Hot water makes active baking powder fizz strongly at once; if it stays still, it has lost strength.'), true]
            ],
            q('Bột nở để hở ở nơi ẩm dễ phản ứng dần trong hộp mà bề ngoài vẫn trắng. Nhờ người lớn thả một thìa nhỏ vào cốc nước nóng là kiểm tra được ngay xem bột còn sinh khí CO₂ mạnh hay không.',
              'Open baking powder in a damp spot reacts slowly inside the jar while still looking white. Asking an adult to drop a small spoon into hot water tests directly whether it still fizzes strongly with CO₂.'),
            { svg: figA2, alt: q('Hộp bột nở mở nắp có các giọt ẩm xung quanh chỉ mũi tên sang ô dấu hỏi hỏi cách thử xem bột còn tốt không.', 'An opened baking powder jar surrounded by moisture drops points to a question mark box asking how to test it.') }),
          {
            id: 'c8bp-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn Minh nói: “Bánh phồng to trong lò là vì hạt bột nở hút nước rồi tự nở phồng ra, giống hệt miếng bọt biển ngậm nước.” Con trả lời bạn Minh thế nào?',
              'Minh says: “A cake puffs up in the oven because baking powder grains soak up water and swell up, just like a wet sponge.” How do you reply to Minh?'),
            figure: { svg: figA3, alt: q('Ba khung trung tính: miếng bọt biển có giọt nước, lò nướng bánh và ô dấu hỏi hỏi hạt bột nở có phồng như bọt biển không.', 'Three neutral frames: a sponge with water drops, an oven, and a question mark box asking whether powder grains swell like a sponge.') },
            points: [
              q('Bột nở không tự phồng; gặp nước và nóng thì NaHCO₃ phản ứng với acid sinh khí CO₂.', 'Powder does not swell itself; with water and heat, NaHCO₃ and acid make CO₂ gas.'),
              q('Các bọt khí nở to đẩy khối bột dẻo dâng cao và tạo rất nhiều lỗ khí nhỏ.', 'Expanding gas bubbles lift the soft batter and form many tiny air pockets.'),
              q('Tới 60–75 °C tinh bột đặc, trứng đông cứng thành khung giữ nguyên lỗ khi nguội.', 'At 60–75 °C starch thickens and egg sets into a frame keeping pores when cool.')
            ],
            model: q('Minh ơi, hạt bột nở không tự phồng như bọt biển đâu. Khi có nước rồi gặp nóng trong lò, NaHCO₃ và acid khô trong bột nở phản ứng sinh khí CO₂. Bọt khí đẩy bột dâng cao, rồi tới 60–75 °C tinh bột đặc lại và trứng đông cứng thành khung nên ruột bánh đầy lỗ xốp đấy.',
              'Minh, baking powder grains do not swell like a sponge. With water and oven heat, NaHCO₃ and dry acid inside it react to release CO₂ gas. Expanding bubbles lift the batter, and at 60–75 °C starch thickens and egg sets into a firm frame around the pores.'),
            explain: q('Câu trả lời tốt bác bỏ ý hạt bột nở tự phồng như bọt biển, nêu đúng phản ứng giữa NaHCO₃ và acid khô sinh khí CO₂ khi gặp nước và nhiệt, đồng thời giải thích tinh bột, trứng đông giữ nguyên lỗ khí.',
              'A strong reply corrects the sponge misconception, explains how water and heat make NaHCO₃ and dry acid release CO₂, and notes how setting starch and egg hold the pores open.')
          }
        ],
        mission: q('Ở nhà (cùng người lớn khi cắt chanh), con lấy hai cốc trong, để hở miệng: một cốc cho một thìa cà phê baking soda, cốc kia một thìa cà phê bột nở. Rót vào mỗi cốc ba thìa nước nguội, ghi cốc nào sủi bọt và sủi bao lâu. Sau đó nhỏ vài giọt nước chanh vào cốc còn nằm yên, quan sát rồi viết một câu giải thích. Không nếm, không đậy kín cốc; xong việc đổ đi và rửa tay sạch.',
          'At home (with an adult when cutting lemon), take two clear open cups: put one teaspoon of baking soda in one and one teaspoon of baking powder in the other. Pour three spoons of cool water into each, and record which cup fizzes and for how long. Next add a few drops of lemon juice to the still cup, watch what happens, and write one sentence explaining why. Never taste or seal the cups; pour away and wash your hands afterwards.')
      },
      review: {
        cards: [
          { id: 'c8bp-r1', front: q('Bột nở gồm những thành phần nào, và khác baking soda ở điểm gì?', 'What is inside baking powder, and how does it differ from baking soda?'),
            back: q('Baking soda chỉ có muối NaHCO₃. Bột nở là hỗn hợp khô sẵn gồm NaHCO₃, một acid dạng bột khô và tinh bột giữ khô; còn men nở lại là sinh vật sống.', 'Baking soda is only the salt NaHCO₃. Baking powder is a dry mix of NaHCO₃, a dry powdered acid, and starch to keep it dry; yeast is a living organism.') },
          { id: 'c8bp-r2', front: q('Vì sao bột nở khô nằm yên trong hộp, gặp nước và nhiệt độ cao lại sinh nhiều khí?', 'Why does dry baking powder stay still in the jar yet release much gas with water and heat?'),
            back: q('Khi còn khô các chất không gặp nhau; có nước thì NaHCO₃ và acid hoà tan, phản ứng sinh khí CO₂. Nóng lên phản ứng nhanh hơn: khoảng 15% khí ra lúc nguội, 85% ra trong lò.', 'Dry powders cannot meet; water dissolves NaHCO₃ and acid so they react to make CO₂. Heat speeds the reaction: about 15% of gas forms while cool and 85% in the oven.') },
          { id: 'c8bp-r3', front: q('Vì sao khi bánh nguội và khí CO₂ thoát đi hết, ổ bánh vẫn xốp mà không xẹp?', 'Why does a cooled cake stay airy instead of collapsing after CO₂ escapes?'),
            back: q('Khi nướng tới khoảng 60–75 °C, tinh bột ngậm nước đặc lại và trứng đông cứng thành bộ khung quanh các lỗ khí. Khí CO₂ bay đi, không khí vào thay nhưng lỗ vẫn giữ nguyên.', 'Around 60–75 °C, starch absorbs water and thickens while egg sets into a firm frame around the bubbles. CO₂ leaves and room air enters, yet the pores stay open.') },
          { id: 'c8bp-r4', front: q('Khi nào ổ bánh dễ bị xẹp, hoặc ngả vàng sậm và có vị xà phòng?', 'When does a cake collapse, or turn dark yellow with a soapy taste?'),
            back: q('Trộn ướt để quá lâu, mở lò khi ruột còn lỏng hay cho quá nhiều bột nở đều dễ làm bánh xẹp. Chỉ dùng baking soda không có acid tạo Na₂CO₃ có tính base, gây màu vàng sậm và vị xà phòng.', 'Waiting too long after mixing, opening the oven while the centre is runny, or using too much powder causes collapse. Baking soda without acid leaves basic Na₂CO₃, giving dark yellow colour and soapy taste.') },
          { id: 'c8bp-r5', front: q('Cần nhớ nguyên tắc an toàn nào khi nướng bánh hoặc làm thí nghiệm với baking soda?', 'What safety rules matter when baking or testing baking soda?'),
            back: q('Lò nướng và nước nóng chỉ người lớn dùng. Không trộn baking soda với giấm rồi đậy kín chai, vì khí CO₂ sinh ra làm tăng áp suất và có thể làm nổ chai.', 'Only adults handle hot ovens and hot water. Never mix baking soda and vinegar inside a closed bottle, because CO₂ gas builds pressure and can burst the bottle.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
