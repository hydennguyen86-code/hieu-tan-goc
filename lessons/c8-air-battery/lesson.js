/* Lesson: c8-air-battery — Pin máy trợ thính: sao phải bóc miếng dán rồi chờ mới chạy? /
 * Hearing-aid batteries: why peel the sticker and wait?:
 * Máy trợ thính của bà ngoại kêu tít tít báo hết pin; viên pin kẽm và không khí bé như nút áo, lưng có
 * miếng dán màu cam che mấy lỗ nhỏ trên vỏ. Nhà máy chỉ bỏ sẵn bột kẽm và một ít dung dịch trong thân pin,
 * còn chất tham gia thứ hai là oxygen thì lấy thẳng từ không khí. Khi còn miếng dán, oxygen không vô nên
 * phản ứng gần như đứng yên (để một năm chỗ mát vẫn còn chừng 95% sức). Bóc miếng dán ra, không khí chui
 * qua lỗ, oxygen thấm dần vô trong để kẽm phản ứng thành zinc oxide: 2Zn + O₂ → 2ZnO, cho ra điện để máy
 * chạy. Phải chờ một chút (tuỳ hãng ghi trên vỉ: 15 giây, 30 giây hay 1–2 phút) vì oxygen cần thời gian
 * thấm vô. Nhờ không phải chứa sẵn chất thứ hai, viên pin nhỏ mà chứa được nhiều bột kẽm nên chạy lâu.
 * An toàn: cất pin cúc xa em nhỏ; nghi em nuốt pin thì gọi 115 hoặc 113 hay đi cấp cứu ngay, đừng cho ăn
 * uống, đừng làm em ói (bài mở rộng của phần Phản ứng hoá học, KHTN 8).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Energizer, sổ tay kĩ thuật pin kẽm và không khí,
 *   data.energizer.com/pdfs/zincair_appman.pdf [trích]:
 *   lỗ trên vỏ cho oxygen vô; 2Zn + O₂ → 2ZnO; còn miếng dán sau 1 năm còn 95% sức; bóc ra chờ 30 giây;
 *   đã bóc mà để không sau 3 tới 12 tuần chỉ còn chừng một nửa (dùng để giải câu p3).
 * - Duracell, tài liệu kĩ thuật,
 *   web.archive.org/web/20110710160138/http:/www1.duracell.com/oem/primary/Zinc/zinc_air_tech.asp [trích]:
 *   miếng dán giữ không cho oxygen vô; bóc ra là pin bắt đầu chạy; dán lại có khi giúp, có khi không.
 * - Rayovac, www.rayovac.com/wp-content/uploads/2023/06/rov_premium_size_312.pdf [trích]:
 *   bóc miếng dán che lỗ, chờ 15 giây.
 * - An toàn: NHS, www.nhs.uk/baby/first-aid-and-safety/first-aid/what-to-do-if-your-child-has-an-accident/ [trích];
 *   Bệnh viện Leeds, www.leedsth.nhs.uk/patients/resources/hearing-aid-battery-safety-information/ [trích];
 *   Quyết định 1166/QĐ-TTg (gọi 115 hoặc 113, đang chuyển tiếp).
 * - Kiến Thức Máy Trợ Thính, https://www.youtube.com/watch?v=3CIEXPDlCxo [đọc trọn lời thoại, tiếng Việt]:
 *   bóc miếng dán, để ngoài 2–3 phút rồi lắp vô máy đeo sau tai (không giải thích phản ứng).
 * - Let There Be Ears, https://www.youtube.com/watch?v=3E6GCfR8sTc [đọc trọn lời thoại, tiếng Anh]:
 *   năm mẹo giữ pin chạy lâu; kẽm gặp oxygen thì pin chạy, chỉ bóc khi cần.
 *
 * Lưu ý: không dùng thuật ngữ ngoài lớp 8. Mọi tình huống, bảng và số liệu trong câu hỏi (hũ khí nitrogen,
 * xưởng thử 4 mức số lỗ, bạn Duy, bóc cả 6 viên, mẻ thử 195 g kẽm, bảng bốn loại pin A/B/C/D, miếng hình
 * bông hoa trên nắp ngăn pin, thử chờ 5 phút với lắp liền, em nhỏ lượm pin cũ) cùng các ca trò 1 đều là
 * giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-air-battery/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, poly = D.poly,
    o2Pair = D.o2Pair, buttonBattery = D.buttonBattery, batteryCut = D.batteryCut,
    hearingAid = D.hearingAid, jar = D.jar, checkMark = D.checkMark, crossMark = D.crossMark;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    LINE = '#334155', SURF = '#0284c7', MIST = '#e0f2fe', WATER = '#bae6fd',
    SLATE = '#64748b', AMBER = '#d97706', ORANGE = '#f97316', SILVER = '#cbd5e1';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|%|°C|cm|giây|phút|giờ|ngày|tuần|năm|câu|lỗ|viên|lát)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|%|°C|cm|seconds?|s|minutes?|min|hours?|h|days?|weeks?|years?|yr|cases?|holes?|slices?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: button battery with orange sticker peeling + hearing aid -> ? ---------- */
  var figHook = card(
    rect(16, 22, 162, 140, '#ffffff', SLATE, 2.2, 10) +
    hearingAid(66, 94, 0.95, { beep: true }) +
    buttonBattery(134, 104, 24, { holes: 2, sticker: 'peeling' }) +
    go(188, 92, 226, 92, AMBER, 5) +
    rect(236, 22, 148, 140, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(310, 106, '?', RED, 36) +
    lab(100, 198, 'bóc rồi chờ', 'peel and wait', ORANGE) +
    lab(300, 198, 'chờ cái gì?', 'waiting for?', RED),
    240
  );

  /* ---------- learning chain 1 (BEFORE c1): sealed vs peeled -> equation -> wait -> small battery holds more zinc ---------- */
  var figSealed = card(
    batteryCut(100, 146, 112, 76, { sealed: true, znoCount: 0 }) +
    o2Pair(70, 36, 4.5) + o2Pair(130, 36, 4.5) +
    crossMark(100, 50, 7) +
    path('M200,18 V166', '#cbd5e1', 2) +
    batteryCut(300, 146, 112, 76, { sealed: false, o2In: true, znoCount: 3 }) +
    lab(100, 198, 'còn dán: kín', 'sticker: shut', ORANGE) +
    lab(300, 198, 'bóc ra: O₂ vô', 'peeled: O₂ in', RED),
    240
  );

  var figEq = card(
    batteryCut(84, 134, 88, 66, { znoCount: 0 }) +
    same(154, 108, '+', SLATE, 26) +
    o2Pair(188, 100, 6) +
    go(216, 100, 256, 100, BLUE, 5) +
    batteryCut(316, 134, 88, 66, { znoCount: 7 }) +
    same(200, 180, '2Zn + O₂ → 2ZnO', BLUE, 22) +
    lab(200, 212, 'kẽm + oxygen → zinc oxide', 'zinc + oxygen → zinc oxide', INK),
    248
  );

  var figWait = card(
    buttonBattery(94, 96, 36, { holes: 2, sticker: 'peeling' }) +
    o2Pair(64, 42, 4.5) + o2Pair(124, 42, 4.5) +
    go(150, 96, 210, 96, SURF, 5) +
    /* Clock dial */
    dot(294, 96, 44, '#ffffff', LINE) +
    '<circle cx="294" cy="96" r="44" fill="none" stroke="' + LINE + '" stroke-width="2.4"/>' +
    path('M294,96 V66 M294,96 L316,108', BLUE, 3.5, ' stroke-linecap="round"') +
    dot(294, 96, 4, INK) +
    lab(100, 198, 'O₂ thấm dần', 'O₂ seeps in', RED) +
    lab(300, 198, 'chờ một chút', 'wait briefly', BLUE),
    240
  );

  var figMoreZn = card(
    /* Ordinary full battery with two halves inside */
    rect(46, 56, 108, 86, SILVER, LINE, 2.2, 8) +
    rect(50, 60, 50, 78, '#94a3b8', SLATE, 1.4, 4) +
    rect(100, 60, 50, 78, '#fde68a', AMBER, 1.4, 4) +
    path('M200,18 V166', '#cbd5e1', 2) +
    /* Zinc-air battery: full of grey Zn grains, O2 outside */
    batteryCut(300, 142, 108, 86, { znoCount: 0, o2In: true }) +
    lab(100, 198, 'pin 2 chất', 'holds both', SLATE) +
    lab(300, 198, 'nhiều bột kẽm', 'more zinc', GREEN),
    240
  );

  /* ---------- figRealNum (REQUIRED exact y=62/h=58/text y=86, y=132/h=58/text y=154, card height 208) ---------- */
  var figRealNum = card(
    lab(200, 32, 'Hai con số thật có nguồn', 'Two sourced real numbers', BLUE) +
    rect(24, 62, 352, 58, MIST, SURF, 2, 10) +
    lab(200, 86, 'Còn dán 1 năm: 95% sức', 'Sealed 1 yr: 95% left', INK) +
    rect(24, 132, 352, 58, '#fff7ed', ORANGE, 2, 10) +
    lab(200, 154, 'Hãng khuyên chờ 30 giây', 'Maker advises 30 s wait', INK),
    208
  );

  /* ---------- learning chain 2 (AFTER c1, BEFORE c2): reactant & product + fair test variables ---------- */
  var figReactProd = card(
    rect(26, 46, 148, 96, '#f8fafc', SLATE, 2, 10) +
    dot(68, 94, 12, '#64748b', LINE) +
    same(100, 100, '+', SLATE, 24) +
    o2Pair(136, 94, 7) +
    go(182, 94, 218, 94, BLUE, 5) +
    rect(226, 46, 148, 96, '#f8fafc', SLATE, 2, 10) +
    dot(280, 94, 13, '#ffffff', SLATE) +
    dot(320, 94, 13, '#ffffff', SLATE) +
    lab(100, 198, 'chất tham gia', 'reactants', BLUE) +
    lab(300, 198, 'sản phẩm ZnO', 'product ZnO', GREEN),
    240
  );

  var figFairTest = card(
    buttonBattery(70, 92, 26, { holes: 2 }) +
    buttonBattery(130, 92, 26, { holes: 4 }) +
    path('M200,18 V166', '#cbd5e1', 2) +
    rect(236, 44, 128, 100, '#ffffff', SLATE, 2, 10) +
    dot(266, 78, 8, '#64748b', LINE) + dot(300, 78, 8, '#64748b', LINE) + dot(334, 78, 8, '#64748b', LINE) +
    rect(254, 106, 92, 22, MIST, SURF, 1.6, 4) +
    lab(100, 198, 'đổi 1 yếu tố', 'change 1', ORANGE) +
    lab(300, 198, 'giữ phần khác', 'keep rest', GREEN),
    240
  );

  /* ---------- summary diagram ---------- */
  var figSummary = card(
    buttonBattery(54, 84, 28, { holes: 2, sticker: 'peeling' }) +
    go(94, 84, 126, 84, ORANGE, 4.5) +
    o2Pair(156, 84, 6) +
    go(182, 84, 214, 84, RED, 4.5) +
    batteryCut(262, 114, 68, 56, { znoCount: 4 }) +
    go(306, 84, 332, 84, GREEN, 4.5) +
    hearingAid(362, 84, 0.72) +
    path('M20,136 H380', '#cbd5e1', 2) +
    path('M200,146 V266', '#cbd5e1', 2) +
    lab(100, 176, 'bóc miếng dán', 'peel sticker', ORANGE) +
    lab(300, 176, 'O₂ vô qua lỗ', 'O₂ enters holes', RED) +
    lab(100, 232, 'ra zinc oxide', 'makes ZnO', BLUE) +
    lab(300, 232, 'cất xa em nhỏ', 'keep from kids', RED),
    276
  );

  /* ---------- question figures (neutral frames, single ? at end of label, NO leaked answers) ---------- */
  var figC1 = card(
    rect(16, 22, 158, 140, '#ffffff', SLATE, 2.2, 10) +
    jar(95, 146, 98, 104, '#f1f5f9') +
    buttonBattery(95, 122, 22, { holes: 2 }) +
    same(95, 76, 'N₂', SLATE, 22) +
    rect(226, 22, 158, 140, '#ffffff', SLATE, 2.2, 10) +
    buttonBattery(305, 116, 24, { holes: 2 }) +
    o2Pair(278, 66, 4.5) + o2Pair(332, 66, 4.5) +
    same(200, 96, '?', RED, 34) +
    lab(200, 198, 'sao đèn trong hũ tắt?', 'why did jar bulb dim?', BLUE),
    244
  );

  var figC2 = card(
    rect(18, 28, 160, 130, '#ffffff', SLATE, 2.2, 10) +
    buttonBattery(68, 92, 24, { holes: 2 }) +
    buttonBattery(128, 92, 24, { holes: 4 }) +
    go(188, 92, 228, 92, AMBER, 5) +
    rect(238, 28, 144, 130, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(310, 106, '?', RED, 36) +
    lab(200, 198, 'thử số lỗ sao cho chắc?', 'how to test hole count?', BLUE),
    244
  );

  var figP1 = card(
    rect(16, 24, 158, 134, '#ffffff', SLATE, 2.2, 10) +
    buttonBattery(95, 104, 28, { holes: 2 }) +
    o2Pair(66, 54, 4.5) + o2Pair(124, 54, 4.5) +
    go(186, 92, 226, 92, SURF, 5) +
    rect(238, 24, 146, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(311, 104, '?', RED, 36) +
    lab(200, 198, 'chuyện nào cũng cần O₂?', 'which also needs O₂?', BLUE),
    244
  );

  var figP2 = card(
    rect(16, 24, 158, 134, '#ffffff', SLATE, 2.2, 10) +
    batteryCut(95, 134, 92, 68, { znoCount: 0 }) +
    go(186, 92, 226, 92, RED, 5) +
    rect(238, 24, 146, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(311, 104, '?', RED, 36) +
    lab(200, 198, 'bạn Duy nhầm ở đâu?', 'where is Duy wrong?', RED),
    244
  );

  var figP3 = card(
    rect(16, 24, 162, 134, '#ffffff', SLATE, 2.2, 10) +
    buttonBattery(56, 68, 18, { holes: 2 }) + buttonBattery(97, 68, 18, { holes: 2 }) + buttonBattery(138, 68, 18, { holes: 2 }) +
    buttonBattery(56, 120, 18, { holes: 2 }) + buttonBattery(97, 120, 18, { holes: 2 }) + buttonBattery(138, 120, 18, { holes: 2 }) +
    go(188, 92, 228, 92, ORANGE, 5) +
    rect(238, 24, 146, 134, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(311, 104, '?', RED, 36) +
    lab(200, 198, 'bóc sẵn cả 6 viên?', 'peel all 6 at once?', ORANGE),
    244
  );

  /* p4 figure MUST NOT contain 243, 48, 227, or 162 */
  var figP4 = card(
    rect(14, 24, 84, 118, '#f8fafc', SLATE, 2, 12) +
    batteryCut(56, 120, 62, 54, { znoCount: 3 }) +
    rect(108, 18, 278, 56, MIST, SURF, 2, 10) +
    same(247, 54, '130 g Zn + 32 g O₂', BLUE, 22) +
    rect(108, 86, 278, 56, '#f1f5f9', SLATE, 2, 10) +
    same(247, 122, '195 g Zn → ? g ZnO', INK, 22) +
    lab(200, 188, 'Sinh ra mấy gam ZnO?', 'How many grams of ZnO?', RED),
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
    lab(200, 26, 'Loại nào hợp cả hai mức?', 'Which fits both limits?', BLUE) +

    rect(12, 60, 80, 54, MIST, SLATE, 2, 6) + lab(52, 84, 'Loại', 'Type', INK) +
    rect(96, 60, 140, 54, MIST, SLATE, 2, 6) + lab(166, 84, 'Giờ chạy', 'Hours', INK) +
    rect(240, 60, 148, 54, MIST, SLATE, 2, 6) + lab(314, 84, 'Nghìn đ', 'k VND', INK) +

    rect(12, 120, 80, 54, '#ffffff', SLATE, 2, 6, ' class="batt-row"') + same(52, 154, 'A', INK, 22) +
    rect(96, 120, 140, 54, '#ffffff', SLATE, 2, 6) + same(166, 154, '290', INK, 22) +
    rect(240, 120, 148, 54, '#ffffff', SLATE, 2, 6) + same(314, 154, '46', INK, 22) +

    rect(12, 180, 80, 54, '#ffffff', SLATE, 2, 6, ' class="batt-row"') + same(52, 214, 'B', INK, 22) +
    rect(96, 180, 140, 54, '#ffffff', SLATE, 2, 6) + same(166, 214, '75', INK, 22) +
    rect(240, 180, 148, 54, '#ffffff', SLATE, 2, 6) + same(314, 214, '9', INK, 22) +

    rect(12, 240, 80, 54, '#ffffff', SLATE, 2, 6, ' class="batt-row"') + same(52, 274, 'C', INK, 22) +
    rect(96, 240, 140, 54, '#ffffff', SLATE, 2, 6) + same(166, 274, '215', INK, 22) +
    rect(240, 240, 148, 54, '#ffffff', SLATE, 2, 6) + same(314, 274, '17', INK, 22) +

    rect(12, 300, 80, 54, '#ffffff', SLATE, 2, 6, ' class="batt-row"') + same(52, 334, 'D', INK, 22) +
    rect(96, 300, 140, 54, '#ffffff', SLATE, 2, 6) + same(166, 334, '120', INK, 22) +
    rect(240, 300, 148, 54, '#ffffff', SLATE, 2, 6) + same(314, 334, '33', INK, 22) +

    lab(200, 384, 'Chọn loại pin nào?', 'Which battery fits?', RED),
    424
  );

  var figA1 = card(
    rect(18, 28, 160, 130, '#ffffff', SLATE, 2.2, 10) +
    hearingAid(102, 92, 1.15, { flower: true, beep: true }) +
    go(188, 92, 228, 92, BLUE, 5) +
    rect(238, 28, 144, 130, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(310, 106, '?', RED, 36) +
    lab(200, 198, 'sao máy bà mau yếu?', 'why did it dim fast?', BLUE),
    244
  );

  var figA2 = card(
    rect(18, 28, 160, 130, '#ffffff', SLATE, 2.2, 10) +
    buttonBattery(66, 92, 22, { holes: 2 }) +
    dot(132, 92, 24, '#ffffff', LINE) +
    '<circle cx="132" cy="92" r="24" fill="none" stroke="' + LINE + '" stroke-width="2"/>' +
    path('M132,92 V76 M132,92 L144,98', BLUE, 3, ' stroke-linecap="round"') +
    go(188, 92, 228, 92, AMBER, 5) +
    rect(238, 28, 144, 130, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(310, 106, '?', RED, 36) +
    lab(200, 198, 'so sao cho công bằng?', 'how to compare fairly?', AMBER),
    244
  );

  /* Neutral figure for a3: silver button battery on table -> ? (NO baby, NO mouth, NO answer!) */
  var figA3 = card(
    rect(18, 28, 160, 130, '#ffffff', SLATE, 2.2, 10) +
    rect(34, 122, 128, 14, '#d6b89c', '#92400e', 1.8, 3) +
    buttonBattery(98, 96, 22, { holes: 2 }) +
    go(188, 92, 228, 92, RED, 5) +
    rect(238, 28, 144, 130, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(310, 106, '?', RED, 36) +
    lab(200, 198, 'con nói và làm gì ngay?', 'what do you do first?', RED),
    244
  );

  var altSealed = q('Bên trái là mặt cắt viên pin còn miếng dán cam che kín hai lỗ nên các cặp chấm đỏ oxygen không vô được; bên phải đã bóc miếng dán nên oxygen đi vô gặp hạt kẽm xám tạo hạt zinc oxide trắng viền xám.',
    'Left: cross-section of a battery with its orange sticker sealing both holes so red oxygen pairs stay out; right: peeled battery letting oxygen enter to meet grey zinc grains and form white grey-rimmed zinc oxide.');
  var altEq = q('Mặt cắt viên pin chứa hạt kẽm xám cộng cặp chấm đỏ oxygen qua mũi tên thành các hạt zinc oxide trắng viền xám, kèm phương trình 2Zn + O₂ → 2ZnO.',
    'Cross-section of grey zinc grains plus red oxygen pair across an arrow to white grey-rimmed zinc oxide grains, with equation 2Zn + O₂ → 2ZnO.');
  var altWait = q('Viên pin bạc vừa bóc miếng dán cam có các cặp chấm đỏ oxygen bên ngoài chỉ mũi tên sang chiếc đồng hồ, minh hoạ việc chờ một chút cho oxygen thấm vô.',
    'A silver button battery peeling its orange sticker with red oxygen pairs outside points to a clock, showing the brief wait for oxygen to seep in.');
  var altMoreZn = q('Bên trái là pin thường chia đôi khoang cho hai chất; bên phải là pin kẽm và không khí chứa đầy hạt kẽm xám vì oxygen lấy từ không khí bên ngoài.',
    'Left: an ordinary battery splitting space between two substances; right: a zinc-air battery packed with grey zinc grains because oxygen comes from outside air.');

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
    id: 'c8-air-battery',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng hoá học lớp 8. Viên pin bé như nút áo chờ điều gì sau khi bóc miếng dán?',
      'Grade 8 chemistry extension. What is a tiny button battery waiting for right after you peel its sticker?'),
    terms: [
      q('phản ứng hoá học', 'chemical reaction'),
      q('chất tham gia', 'reactant'),
      q('sản phẩm', 'product'),
      q('phương trình hoá học', 'chemical equation'),
      q('oxide', 'oxide')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Kiến Thức Máy Trợ Thính', verified: '2027-01-02', title: q('Cách lắp pin cho máy trợ thính đeo sau tai', 'How to fit the battery in a behind-the-ear hearing aid (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=3CIEXPDlCxo' },
      { kind: 'video', lang: 'en', source: 'Let There Be Ears', verified: '2027-01-02', title: q('Năm mẹo giữ pin máy trợ thính chạy lâu (tiếng Anh)', 'Five tips to make hearing aid batteries last longer'), url: 'https://www.youtube.com/watch?v=3E6GCfR8sTc' }
    ],
    steps: {
      hook: {
        scenario: q('Máy trợ thính của bà ngoại kêu tít tít báo hết pin. Con lấy vỉ pin mới ra: viên nào cũng bé như cái nút áo, trên lưng dán một miếng màu cam. Chú ở tiệm dặn bóc miếng dán ra, để viên pin nằm ngoài hai ba phút rồi hãy lắp.',
          'Grandma’s hearing aid beeps for a fresh battery. You pull out a pack of button-sized cells, each with an orange sticker on its back. The shopkeeper says: peel the sticker and let the battery sit out for two or three minutes before putting it in.'),
        prompt: q('Pin đồ chơi đâu cần chờ gì. Con đoán viên pin máy trợ thính đang chờ điều gì sau khi bóc miếng dán?',
          'Toy batteries need no wait. What do you guess this hearing-aid battery is waiting for after you peel the sticker?'),
        figure: { svg: figHook, alt: q('Máy trợ thính màu be đang báo hết pin cạnh viên pin bạc bóc miếng dán cam, chỉ mũi tên sang ô dấu hỏi xem viên pin đang chờ gì.',
          'A beige hearing aid beeping beside a silver battery peeling its orange sticker points to a question mark box asking what it is waiting for.') },
        options: [
          { text: q('Chờ lớp keo dính trên lưng viên pin khô hẳn và bay hết mùi rồi mới lắp', 'Wait for the glue on the back of the cell to dry and lose its smell completely') },
          { text: q('Chờ không khí chui qua lỗ nhỏ vô trong để phản ứng bắt đầu', 'Wait for air to enter tiny holes so the reaction starts') },
          { text: q('Chờ vỏ pin bằng kim loại ấm dần lên ngang nhiệt độ phòng', 'Wait for the metal battery shell to warm up to room temperature') }
        ],
        answer: 1,
        reveal: q('Viên pin này chờ **oxygen trong không khí** chui qua mấy lỗ nhỏ trên vỏ để gặp bột kẽm bên trong. Chỉ loại pin kẽm và không khí (hay gặp trong máy trợ thính) mới chạy kiểu này. Miếng dán cam bịt lỗ để pin giữ sức khi nằm trong tủ.',
          'It waits for **oxygen from air** to pass through tiny shell holes and meet the zinc powder inside. Only zinc-air button batteries (common in hearing aids) work this way. The orange sticker seals the holes so the cell keeps its charge in storage.')
      },
      explore: {
        intro: q('Mọi ca ở trò 1 đều là mô hình giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All cases in Game 1 are made-up models. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'c8-air-battery/lab',
        tasks: [
          { id: 'c8cy-t1', auto: true, text: q('Mở Oxygen vô viên pin ít hơn hay nhiều hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Less or more oxygen into the battery? Get 4 cases right on the first guess.') },
          { id: 'c8cy-t2', auto: true, text: q('Mở Chuyện này thuộc loại nào? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which group does this belong to? Get 4 cases right on the first guess.') },
          { id: 'c8cy-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, những thay đổi nào làm oxygen vô viên pin ít hơn, nhiều hơn, hay vẫn thế?', 'Answer for yourself, then tick: in Game 1, which changes let less oxygen enter, more, or nearly the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Bên trong viên pin kẽm và không khí có gì?', 'What is inside a zinc-air battery?'),
            items: [
              { svg: figSealed, alt: altSealed,
                text: q('Nhà máy bỏ sẵn bột kẽm và ít dung dịch; chất tham gia thứ hai là oxygen lấy thẳng từ không khí.', 'Makers pack zinc powder and a little liquid inside; the second reactant, oxygen, comes straight from air.') },
              { svg: figEq, alt: altEq,
                text: q('Bóc miếng dán, oxygen qua lỗ gặp kẽm tạo zinc oxide: 2Zn + O₂ → 2ZnO, phản ứng này cho ra điện.', 'Peel the sticker and oxygen enters through holes to form zinc oxide: 2Zn + O₂ → 2ZnO, giving electricity.') },
              { svg: figWait, alt: altWait,
                text: q('Cần chờ một chút (15 giây tới 1–2 phút tuỳ hãng) vì oxygen cần thời gian thấm vô bột kẽm.', 'You wait briefly (15 seconds to 1–2 minutes by brand) because oxygen needs time to seep into the zinc.') },
              { svg: figMoreZn, alt: altMoreZn,
                text: q('Không phải chứa sẵn chất thứ hai nên viên pin bé vẫn chứa nhiều kẽm và chạy được lâu.', 'Without storing the second reactant inside, the tiny cell fits more zinc powder and runs longer.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8cy-c1', 'explain',
              q('Giả sử hai viên pin cùng vỉ nối hai đèn nhỏ giống nhau. Viên A đặt trong hũ chỉ có nitrogen; viên B ngoài không khí. Đèn viên A tắt sớm. Vì sao?',
                'Suppose two peeled cells from one pack power identical tiny bulbs. Cell A sits in nitrogen only; cell B sits in air. Bulb A dims early. Why?'),
              [
                [q('Khí nitrogen trong hũ lạnh hơn không khí, làm bột kẽm trong pin đông cứng lại', 'Nitrogen in the jar is colder than air and freezes the zinc powder in the cell'),
                  q('Hũ để cùng phòng thì trong hũ có lạnh hơn ngoài không?', 'If the jar sits in the same room, is it colder inside?')],
                [q('Thành hũ thuỷ tinh chặn không cho dòng điện chạy ra dây nối', 'The glass jar wall blocks electricity from leaving the wire'),
                  q('Hai đèn nối dây giống nhau. Hũ có cắt đứt dây không?', 'Both bulbs are wired the same way. Does the jar cut the wire?')],
                [q('Hũ không có oxygen nên kẽm hết chất phản ứng; nitrogen không thay được', 'The jar lacks oxygen so zinc cannot react; nitrogen cannot replace it'),
                  q('Phản ứng 2Zn + O₂ → 2ZnO cần riêng oxygen; trong hũ chỉ có nitrogen nên phản ứng nhanh chóng dừng.', 'The reaction 2Zn + O₂ → 2ZnO needs oxygen itself; with only nitrogen inside, the reaction soon stops.'), true],
                [q('Khí nitrogen chui qua lỗ rồi phản ứng ăn hết toàn bộ kẽm trước', 'Nitrogen enters the holes and uses up all the zinc first'),
                  q('Nếu nitrogen phản ứng được với kẽm như oxygen thì đèn phải sáng hay tắt?', 'If nitrogen reacted with zinc the way oxygen does, would the bulb be lit or out?')]
              ],
              q('Viên pin kẽm và không khí cần đúng khí oxygen làm chất tham gia thứ hai. Hũ chỉ có nitrogen không cung cấp oxygen nên phản ứng dừng lại và đèn tắt sớm.',
                'A zinc-air battery needs oxygen itself as its second reactant. A jar holding only nitrogen supplies no oxygen, so the reaction stops and the bulb goes out early.'),
              { svg: figC1, alt: q('Bên trái là viên pin trong hũ ghi N₂; bên phải là viên pin ngoài không khí có các cặp chấm đỏ oxygen; ở giữa có dấu hỏi vì sao đèn trong hũ tắt.', 'Left: a battery inside a jar marked N₂; right: a battery in air with red oxygen pairs; a question mark asks why the jar bulb dims.') })
          },
          { type: 'callout', kind: 'myth', text: q('“Miếng dán chỉ để giữ vỏ pin khỏi trầy?” Không: nó bịt kín mấy lỗ nhỏ trên vỏ để oxygen không vô sớm khi pin chưa dùng.', '“Is the sticker just to prevent scratches?” No: it seals tiny holes on the shell so oxygen stays out while the battery is stored.') },
          {
            type: 'chain',
            title: q('Chất tham gia, sản phẩm và cách thử nghiệm công bằng', 'Reactants, products, and fair testing'),
            items: [
              { svg: figReactProd, alt: q('Khung trái là hạt kẽm xám cộng cặp chấm đỏ oxygen (chất tham gia); mũi tên chỉ sang khung phải là các hạt zinc oxide trắng viền xám (sản phẩm).', 'Left box: grey zinc grain plus red oxygen pair (reactants); arrow points to right box with white grey-rimmed zinc oxide grains (product).'),
                text: q('Trong 2Zn + O₂ → 2ZnO, kẽm và oxygen là chất tham gia, còn zinc oxide là sản phẩm thuộc loại oxide.', 'In 2Zn + O₂ → 2ZnO, zinc and oxygen are reactants, while zinc oxide is the oxide product.') },
              { svg: figFairTest, alt: q('Bên trái là hai viên pin khác số lỗ (2 lỗ và 4 lỗ); bên phải là ba viên pin giống cỡ cùng điều kiện đo để thử công bằng.', 'Left: two batteries differing in hole count (2 vs 4 holes); right: three equal-size cells under matched test settings for a fair test.'),
                text: q('Muốn thử riêng một yếu tố trên pin, chỉ đổi đúng yếu tố đó và giữ y mọi thứ còn lại.', 'To test one battery factor alone, change only that factor and keep every other condition matched.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8cy-c2', 'real-world',
              q('Giả sử xưởng pin muốn biết riêng số lỗ trên vỏ có làm đèn sáng hơn không. Cách thử nào chắc chắn nhất?',
                'Suppose a battery plant wants to know whether the shell hole count alone makes a bulb brighter. Which test is the most reliable?'),
              [
                [q('Thử 4 mức số lỗ, mỗi mức 3 viên cùng cỡ, cùng lượng kẽm, đèn và phòng; đo máy', 'Test 4 hole counts, 3 same-size cells each, same zinc, bulb and room; use a meter'),
                  q('Chỉ đổi đúng số lỗ, lặp lại mỗi mức 3 viên, giữ y cỡ pin, lượng kẽm, đèn, phòng và đo bằng máy nên kết quả chắc chắn.', 'Only hole count varies, with 3 repeats per level, matched size, zinc, bulb and room, plus a meter reading.'), true],
                [q('Thử 4 mức số lỗ nhưng mỗi mức chọn một cỡ pin khác nhau cho dễ nhớ', 'Test 4 hole counts using a different battery size for each level'),
                  q('Nếu vừa đổi số lỗ vừa đổi cỡ pin, lúc đèn sáng hơn con biết là do số lỗ hay do viên pin to hơn?', 'If both hole count and cell size change, how could you tell which one made the bulb brighter?')],
                [q('Lấy 1 viên pin duy nhất, mỗi ngày bịt bớt một lỗ rồi nhìn bằng mắt thường', 'Use 1 single cell, cover one more hole each day and judge by eye'),
                  q('Viên pin xài mấy ngày rồi thì kẽm còn nhiều như hôm đầu không?', 'After several days of use, does the cell hold as much zinc as on day one?')],
                [q('Thử 4 mức số lỗ nhưng đặt một nhóm trong phòng lạnh, nhóm kia ngoài nắng', 'Test 4 hole counts with one group in a cold room and another in bright sun'),
                  q('Khi nhiệt độ hai nơi khác nhau, kết quả đo độ sáng còn phản ánh riêng số lỗ nữa không?', 'When room temperatures differ between groups, does brightness still reflect hole count alone?')]
              ],
              q('Thử nghiệm công bằng chỉ đổi đúng số lỗ, lặp lại mỗi mức 3 viên để giảm sai lệch, giữ nguyên cỡ pin, lượng kẽm, loại đèn, điều kiện phòng và đo bằng máy thay vì nhìn mắt thường.',
                'A fair test changes only the hole count, repeats 3 cells per level, keeps size, zinc amount, bulb and room matched, and uses a light meter instead of judging by eye.'),
              { svg: figC2, alt: q('Hai viên pin 2 lỗ và 4 lỗ chỉ mũi tên sang ô dấu hỏi về cách thử số lỗ công bằng nhất.', 'Two batteries with 2 holes and 4 holes point to a question mark box asking how to test hole count fairly.') })
          },
          { type: 'callout', kind: 'real', text: q('Tài liệu hãng ghi: còn nguyên miếng dán để 1 năm chỗ mát vẫn còn chừng 95% sức; hãng khuyên bóc ra chờ 30 giây trước khi lắp.', 'Maker specs note: with the sticker on for 1 year in a cool spot, about 95% charge remains; one maker advises waiting 30 seconds after peeling.') },
          {
            type: 'chain',
            title: q('Hai con số thật từ tài liệu hãng pin', 'Two real numbers from battery makers'),
            items: [
              { svg: figRealNum, alt: q('Hai khung số thật: còn dán 1 năm giữ 95% sức; hãng khuyên bóc miếng dán chờ 30 giây.', 'Two real-number boxes: sealed 1 year keeps 95% charge; maker advises a 30-second wait after peeling.'),
                text: q('Còn miếng dán, phản ứng gần như đứng yên; bóc ra xong, chờ đúng thời gian ghi trên vỉ rồi mới lắp.', 'With the sticker on, the reaction nearly pauses; once peeled, wait the time printed on the pack before fitting.') },
              { svg: figWait, alt: altWait,
                text: q('Trên vỉ mỗi hãng ghi thời gian chờ khác nhau: 15 giây, 30 giây hoặc 1–2 phút.', 'Wait times vary by brand on the pack: some list 15 seconds, others 30 seconds, or 1–2 minutes.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('“Pin nào cũng chứa đủ hết mọi chất bên trong?” Không: pin kẽm và không khí chỉ chứa sẵn kẽm, còn oxygen lấy từ không khí.', '“Does every battery store all reactants inside?” No: zinc-air cells store zinc inside and take oxygen from air.') },
          { type: 'callout', kind: 'model', text: q('Không phải mọi pin cúc đều dùng không khí; dán lại miếng dán có khi giúp, có khi không. Các số trong câu hỏi và trò 1 đều giả sử.', 'Not every button cell uses air; re-sticking the tab may or may not help. Question scenarios and Game 1 cases are made up.') },
          { type: 'callout', kind: 'warning', text: q('Cất pin cúc xa em nhỏ. Nghi em nuốt pin: gọi 115 hoặc 113 hay đi cấp cứu ngay, đừng cho ăn uống, đừng làm em ói.', 'Keep button batteries away from young children. If swallowed or suspected: call 115 or 113 or go to emergency care now; no food, drink, or vomiting.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ tóm tắt: bóc miếng dán cam cho oxygen vô qua lỗ, kẽm thành zinc oxide theo 2Zn + O₂ → 2ZnO chạy máy trợ thính, và cất pin xa em nhỏ.', 'Summary diagram: peel orange sticker so oxygen enters holes, zinc turns to zinc oxide via 2Zn + O₂ → 2ZnO to run a hearing aid, and keep cells away from young children.') },
        keyPoints: [
          { svg: figSealed, alt: altSealed, text: q('Miếng dán bịt lỗ giữ oxygen ngoài vỏ để pin bền sức.', 'The sticker seals holes, keeping oxygen out so stored charge lasts.') },
          { svg: figEq, alt: altEq, text: q('Bóc dán, oxygen vô gặp kẽm: 2Zn + O₂ → 2ZnO, sinh điện.', 'Peel it and oxygen meets zinc: 2Zn + O₂ → 2ZnO, giving power.') },
          { svg: figWait, alt: altWait, text: q('Chờ vài chục giây tới vài phút để oxygen kịp thấm vô.', 'Wait seconds to minutes so oxygen has time to seep inside.') },
          { svg: figMoreZn, alt: altMoreZn, text: q('Không chứa sẵn oxygen nên pin nhỏ vẫn đựng nhiều bột kẽm.', 'Storing no oxygen inside lets the tiny cell hold more zinc.') }
        ],
        links: [
          { lesson: 'c8-reactions', note: q('Bài Phản ứng hoá học phân biệt chất tham gia (kẽm, oxygen) với sản phẩm mới (zinc oxide) và cách nhận ra biến đổi hoá học.', 'Chemical reactions distinguishes reactants (zinc, oxygen) from a new product (zinc oxide) and spots chemical changes.') },
          { lesson: 'c8-stoichiometry', note: q('Bài Tính theo phương trình hoá học giúp dùng tỉ lệ khối lượng giữa kẽm, oxygen và zinc oxide để tính lượng sản phẩm.', 'Stoichiometry applies mass ratios among zinc, oxygen and zinc oxide to calculate product amounts.') }
        ]
      },
      practice: {
        questions: [
          mc('c8cy-p1', 'connect',
            q('Nối với bài Phản ứng hoá học. Chuyện nào dưới đây cũng cần oxygen của không khí đi vô thì mới xảy ra giống như trong viên pin?',
              'Link to Chemical reactions. Which event below also needs oxygen from air to enter before it happens, just like in this battery?'),
            [
              [q('Cục đường trắng tan hết khi khuấy trong li nước lọc', 'A white sugar cube dissolving completely when stirred into a glass of water'),
                q('Nếm nước đó có còn ngọt không? Vậy có chất mới chưa?', 'Does the water still taste sweet? So is there a new substance?')],
              [q('Cây đinh sắt để lâu ngoài sân ẩm bị phủ lớp gỉ nâu đỏ', 'An iron nail left outside in damp air turning brown with rust'),
                q('Sắt gỉ cần oxygen từ không khí (cùng hơi ẩm) phản ứng với kim loại tạo chất mới giống kẽm trong pin.', 'Iron rusting needs oxygen from air (with moisture) reacting with metal into a new substance, like zinc in the cell.'), true],
              [q('Miếng sáp nến chảy lỏng ra khi để gần ấm nước đang nóng', 'A piece of candle wax melting soft near a hot kettle'),
                q('Để nguội lại thì nó có còn là sáp không?', 'Once it cools, is it still wax?')],
              [q('Vũng nước mưa trên sân xi măng cạn dần dưới trời nắng', 'A rainwater puddle on a concrete yard drying up in sunlight'),
                q('Nước bay hơi lên có còn là nước không?', 'Is water vapour still water?')]
            ],
            q('Sắt gỉ là phản ứng hoá học cần oxygen của không khí (cùng ẩm) gặp kim loại để tạo chất mới, tương tự kẽm gặp oxygen trong pin. Đường tan, sáp chảy và nước cạn chỉ là biến đổi vật lí.',
              'Rusting is a chemical reaction where oxygen from air (with moisture) meets metal to form a new substance, like zinc meeting oxygen in the battery. Dissolving, melting and drying are physical changes.'),
            { svg: figP1, alt: q('Viên pin bạc có các cặp chấm đỏ oxygen bên ngoài chỉ mũi tên sang ô dấu hỏi xem chuyện nào khác cũng cần oxygen.', 'A silver battery with red oxygen pairs outside points to a question mark box asking which other event also needs oxygen.') }),
          mc('c8cy-p2', 'find-error',
            q('Bạn Duy nói: “Pin máy trợ thính xài xong thì nhẹ hơn lúc mới bóc, vì bột kẽm đã biến thành điện chảy đi hết.” Bạn Duy sai ở chỗ nào?',
              'Duy says: “A used hearing-aid battery is lighter than when peeled, because its zinc turned into electricity and flowed away.” Where is Duy wrong?'),
            [
              [q('Pin vẫn nặng như cũ: bột kẽm còn y nguyên là kẽm, chỉ có điện là hết', 'The cell weighs the same: the zinc is still zinc, only the electricity ran out'),
                q('Bột kẽm gặp oxygen thì có còn là kẽm không?', 'When zinc meets oxygen, is it still zinc?')],
              [q('Viên pin nhẹ đi là do dung dịch bên trong bay hơi hết qua lỗ', 'The used battery gets lighter because all liquid inside evaporates through the holes'),
                q('Câu này đã nói bột kẽm đi đâu chưa?', 'Does this answer say where the zinc went?')],
              [q('Kẽm biến thành khí bay qua hai lỗ nhỏ ra ngoài không khí', 'Zinc turns into gas and escapes outside through the two small holes'),
                q('Zinc oxide là chất rắn hay chất khí?', 'Is zinc oxide a solid or a gas?')],
              [q('Kẽm gắn với oxygen thành zinc oxide; riêng phản ứng làm pin nặng thêm', 'Zinc joins oxygen into zinc oxide; this reaction adds mass to the cell'),
                q('Kẽm không biến thành điện; nó kết hợp với oxygen đi vô tạo chất rắn ZnO nên phần chất phản ứng nặng thêm đúng bằng khối lượng oxygen.', 'Zinc never becomes electricity; it combines with entering oxygen into solid ZnO, adding the exact mass of oxygen.'), true]
            ],
            q('Kẽm không biến mất hay hoá thành điện. Kẽm kết hợp với oxygen đi từ ngoài vô tạo chất rắn zinc oxide nằm lại trong pin; tính riêng phản ứng này thì khối lượng trong pin tăng đúng bằng khối lượng oxygen đã vào.',
              'Zinc neither vanishes nor turns into electricity. It joins oxygen entering from outside to form solid zinc oxide inside the cell; from this reaction alone, the contents gain the exact mass of oxygen that entered.'),
            { svg: figP2, alt: q('Mặt cắt viên pin chứa hạt kẽm xám chỉ mũi tên sang ô dấu hỏi xem lời bạn Duy nói pin nhẹ đi sai ở chỗ nào.', 'A cross-section of a battery holding grey zinc grains points to a question mark box asking where Duy’s claim is wrong.') }),
          mc('c8cy-p3', 'what-if',
            q('Giả sử con siêng quá, bóc miếng dán của cả 6 viên trong vỉ một lượt rồi cất hộp, mỗi lần hết pin mới lấy một viên. Chuyện gì dễ xảy ra nhất?',
              'Suppose you peel the stickers off all 6 batteries in a pack at once and store them in a box, taking one only when needed. What is most likely to happen?'),
            [
              [q('Mấy viên để sau đã yếu đi nhiều vì không khí vô từ ngày bóc', 'Later cells grow weak because air entered from the day they were peeled'),
                q('Bóc miếng dán là mở lỗ cho oxygen thấm vô ngay, nên mấy viên cất lâu sẽ hao dần sức dù chưa lắp vào máy.', 'Peeling opens the holes for oxygen right away, so stored cells slowly lose charge even before fitting.'), true],
              [q('Mấy viên để sau chạy lâu hơn hẳn vì đã được chờ rất nhiều ngày', 'Later cells run much longer because they waited for many days'),
                q('Để mở nhiều ngày thì oxygen có ngưng đi vô không?', 'If left open for days, does oxygen stop getting in?')],
              [q('Sáu viên giữ nguyên sức như lúc mới mua vì chưa lắp vô máy', 'All six keep full charge as when bought because none are fitted'),
                q('Oxygen đi vô từ lúc lắp vô máy hay từ lúc mở lỗ?', 'Does oxygen enter from when it is fitted or from when the holes open?')],
              [q('Mấy viên để sau chỉ yếu khi trời nóng, trời mát thì còn nguyên', 'Later cells weaken only in hot weather and stay full when it is cool'),
                q('Trời mát thì trong hộp có còn oxygen không?', 'In cool weather, is there still oxygen in the box?')]
            ],
            q('Ngay khi bóc miếng dán, không khí đã đi qua lỗ vào trong pin nên viên pin bắt đầu hao sức dần dù chưa lắp vào máy (tài liệu hãng ghi để không 3 tới 12 tuần có thể chỉ còn chừng một nửa). Chỉ nên bóc khi sắp dùng.',
              'As soon as you peel the sticker, air enters through the holes and the battery slowly loses charge even unused (maker specs note 3 to 12 weeks open can leave roughly half). Peel only when ready to use.'),
            { svg: figP3, alt: q('Sáu viên pin bạc đã bóc miếng dán xếp trong khung chỉ mũi tên sang ô dấu hỏi xem chuyện gì xảy ra với các viên để sau.', 'Six peeled silver batteries in a box point to a question mark box asking what happens to the ones used later.') }),
          {
            id: 'c8cy-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử trong một mẻ thử ở xưởng, 195 g kẽm phản ứng hết với oxygen. Biết cứ 130 g kẽm cần 32 g oxygen. Khối lượng zinc oxide sinh ra là bao nhiêu gam?',
              'Suppose in a plant test batch, 195 g of zinc reacts completely with oxygen. Every 130 g of zinc needs 32 g of oxygen. How many grams of zinc oxide form?'),
            figure: { svg: figP4, alt: q('Mặt cắt viên pin cạnh hai khung ghi 130 g Zn + 32 g O₂ và 195 g Zn → ? g ZnO; bên dưới hỏi sinh ra mấy gam ZnO.', 'A battery cross-section beside boxes showing 130 g Zn + 32 g O₂ and 195 g Zn → ? g ZnO; below asks how many grams of ZnO form.') },
            answer: 243, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 48, feedback: q('Số con tính là khối lượng của oxygen hay của zinc oxide?', 'Is your number the mass of oxygen or of zinc oxide?') },
              { value: 227, feedback: q('Đề nói 32 g oxygen đi với bao nhiêu gam kẽm?', 'How much zinc does the question pair with 32 g of oxygen?') },
              { value: 162, feedback: q('Con đang tính cho bao nhiêu gam kẽm? Mẻ này có bao nhiêu?', 'How much zinc did you work with? How much is in this batch?') }
            ],
            wrongFeedback: q('Mẻ này cần bao nhiêu oxygen? Kẽm và oxygen gộp lại thành chất gì?', 'How much oxygen does this batch need? What do zinc and oxygen become together?'),
            hint: q('Mẻ này nhiều kẽm hơn mức đề cho. Vậy 32 g oxygen có còn đủ không?', 'This batch has more zinc than the given amount. Is 32 g of oxygen still enough?'),
            explain: q('Lượng kẽm gấp 195 : 130 = 1,5 lần mức 130 g, nên lượng oxygen cần là 1,5 · 32 = 48 g. Khối lượng zinc oxide sinh ra bằng tổng khối lượng kẽm và oxygen: 195 + 48 = 243 g.',
              'The zinc mass is 195 / 130 = 1.5 times 130 g, so it needs 1.5 · 32 = 48 g of oxygen. The zinc oxide formed equals the sum of both reactants: 195 + 48 = 243 g.')
          },
          {
            id: 'c8cy-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm chặng từ lúc lấy viên pin máy trợ thính mới tới khi pin yếu theo đúng thứ tự xảy ra.',
              'Put these five stages from opening a fresh hearing-aid battery until it runs low in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty boxes numbered 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Bóc miếng dán trên lưng viên pin ra', 'Peel the sticker off the back of the battery') },
              { text: q('Không khí chui qua mấy lỗ nhỏ trên vỏ', 'Air enters through the tiny holes on the shell') },
              { text: q('Oxygen thấm dần tới chỗ có bột kẽm', 'Oxygen slowly seeps in to reach the zinc powder') },
              { text: q('Kẽm thành zinc oxide và pin cho ra điện', 'Zinc turns into zinc oxide and the battery gives power') },
              { text: q('Bột kẽm gần cạn, máy kêu báo pin yếu', 'Zinc powder runs low and the aid beeps for a change') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Với mỗi chặng, con tự hỏi: phải có chuyện gì xảy ra ngay trước đó thì chặng này mới diễn ra được?', 'For each stage, ask: what must happen right before it so this stage can take place?'),
            explain: q('Phải bóc miếng dán trước thì không khí mới chui qua mấy lỗ nhỏ. Sau đó oxygen thấm tới bột kẽm, kẽm phản ứng thành zinc oxide cho ra điện, và khi kẽm gần cạn thì máy kêu báo pin yếu.',
              'Peeling the sticker first lets air pass through the tiny holes. Next, oxygen seeps to the zinc powder, zinc reacts into zinc oxide to supply power, and as zinc runs low the aid beeps.')
          },
          mc('c8cy-p6', 'real-world',
            q('Bảng ghi bốn loại pin giả sử: chạy 75 tới 290 giờ; giá 9 tới 46 nghìn đồng mỗi viên. Bà cần pin chạy ít nhất 180 giờ và giá nhiều nhất 25 nghìn đồng. Chọn loại nào?',
              'The table lists four made-up hearing-aid batteries, running 75 to 290 hours; price 9 to 46 thousand VND each. Grandma needs at least 180 hours and at most 25 thousand VND. Which fits?'),
            [
              [q('Loại A vì chạy tới 290 giờ, lâu nhất cả bảng', 'Type A because it runs 290 hours, longest in the table'),
                q('Loại A chạy lâu nhất, còn cột giá thì sao?', 'Type A runs the longest, but what does the price column say?')],
              [q('Loại B vì giá chỉ 9 nghìn đồng, rẻ nhất cả bảng', 'Type B because it costs only 9 thousand VND, cheapest overall'),
                q('Loại B rẻ nhất, còn cột giờ chạy thì sao?', 'Type B is the cheapest, but what does the hours column say?')],
              [q('Loại C vì chạy 215 giờ và giá 17 nghìn đồng, đạt cả hai mức', 'Type C because it runs 215 hours at 17 thousand VND, meeting both'),
                q('215 giờ cao hơn mức 180 giờ và 17 nghìn đồng thấp hơn mức 25 nghìn đồng, nên loại C hợp cả hai điều kiện.', '215 hours exceeds the 180-hour minimum and 17 thousand VND stays under 25 thousand VND, so Type C fits both.'), true],
              [q('Loại D vì chạy 120 giờ và giá 33 nghìn đồng, số nào cũng ở giữa bảng', 'Type D because 120 hours and 33 thousand VND both sit near the middle'),
                q('Con đặt từng số của loại D cạnh mức bà cần, số nào đạt?', 'Put each number for Type D beside what Grandma needs. Which one passes?')]
            ],
            q('Loại C chạy 215 giờ (ít nhất 180 giờ) và giá 17 nghìn đồng (nhiều nhất 25 nghìn đồng), là loại duy nhất đạt cả hai mức. Loại A quá giá, loại B thiếu giờ, loại D không đạt mức nào.',
              'Type C runs 215 hours (at least 180 hours) and costs 17 thousand VND (at most 25 thousand VND), the only one meeting both limits. A is over price, B is short on hours, and D misses both.'),
            { svg: figP6, alt: q('Bảng bốn loại pin giả sử hỏi loại nào hợp cả hai mức: A 290 giờ, 46 nghìn đồng; B 75 giờ, 9 nghìn đồng; C 215 giờ, 17 nghìn đồng; D 120 giờ, 33 nghìn đồng.', 'Table of four made-up batteries asking which fits both limits: A 290 h, 46 k VND; B 75 h, 9 k VND; C 215 h, 17 k VND; D 120 h, 33 k VND.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống đời thường quanh máy trợ thính của bà, cách thử công bằng và an toàn với em nhỏ. Các tình huống đều là giả sử.',
          'Three everyday situations around Grandma’s hearing aid, fair testing, and child safety. All scenarios are made up.'),
        questions: [
          mc('c8cy-a1', 'real-world',
            q('Giả sử máy bà mau yếu dù mới thay pin. Pin cùng vỉ lắp máy ông vẫn tốt; thời tiết, giờ đeo như cũ. Chủ nhật bà dán hình bông hoa kín nắp pin. Nghi gì, kiểm sao?',
              'Suppose Grandma’s aid dims fast with fresh cells, while the same pack runs fine for Grandpa in the same weather and hours. On Sunday she stuck a flower over the battery door. What to suspect and check?'),
            [
              [q('Nghi cả vỉ pin kém: lắp vô máy ông 2 viên vỉ này, 2 viên vỉ khác, ghi số giờ chạy', 'Suspect a weak pack: run 2 cells from it and 2 from another pack in Grandpa’s aid, log hours'),
                q('Đề nói pin cùng vỉ ở máy ông chạy ra sao?', 'What does the question say about the same pack in Grandpa’s aid?')],
              [q('Nghi hình dán bịt khe không khí; nhờ người lớn ghi giờ chạy 3 lần có dán, 3 lần gỡ', 'Suspect the picture blocks the air gap; ask an adult to log 3 runs with it on and 3 with it off'),
                q('So 3 lần có dán và 3 lần gỡ hình cùng vỉ pin giúp kiểm tra rõ có phải khe không khí bị bịt hay không.', 'Logging 3 runs with and 3 without the sticker using the same pack cleanly tests whether airflow was blocked.'), true],
              [q('Nghi trời ẩm hơn: ghi độ ẩm mỗi ngày bên cạnh số giờ pin chạy, trong 2 tuần', 'Suspect damper weather: note daily humidity beside battery hours for 2 weeks'),
                q('Đề nói thời tiết tuần này có gì khác không?', 'Does the question say the weather changed?')],
              [q('Nghi bà đeo máy nhiều giờ hơn: ghi giờ bà đeo mỗi ngày, trong 2 tuần, rồi so với lúc trước', 'Suspect longer wearing: note Grandma’s wearing hours daily for 2 weeks and compare with before'),
                q('Đề nói giờ đeo của bà ra sao? Chủ nhật có gì mới?', 'What does the question say about her hours? What was new on Sunday?')]
            ],
            q('Mọi thứ khác đều giữ nguyên và pin cùng vỉ chạy tốt ở máy của ông, nên nghi ngờ hợp lí nhất là miếng hình bông hoa bịt khe không khí vô ngăn pin. Nhờ người lớn gỡ ra, dùng pin cùng vỉ ghi số giờ chạy 3 lần khi có dán và 3 lần khi không dán để kiểm chứng.',
              'Everything else stayed unchanged and the same pack runs fine in Grandpa’s aid, so the flower sticker likely blocks airflow into the battery door. Ask an adult to remove it and log hours for 3 runs with and 3 without it using the same pack.'),
            { svg: figA1, alt: q('Máy trợ thính màu be có bông hoa nhỏ trên nắp ngăn pin đang kêu báo yếu, chỉ mũi tên sang ô dấu hỏi vì sao máy mau yếu.', 'A beige hearing aid with a small flower on its battery door beeps low, pointing to a question mark box asking why it dims fast.') }),
          mc('c8cy-a2', 'real-world',
            q('Giả sử muốn biết chờ 5 phút rồi mới lắp có giúp pin chạy lâu hơn lắp liền không. Nên so sánh thế nào cho công bằng?',
              'Suppose you want to test whether waiting 5 minutes before fitting makes a battery last longer than fitting right away. How should you compare fairly?'),
            [
              [q('Lấy 2 viên khác hãng, một viên chờ 5 phút rồi lắp vô máy mới, viên kia lắp vô máy cũ hơn', 'Use 2 different brands: wait 5 minutes for a newer aid and fit the other straight into an old aid'),
                q('Hãng pin khác, máy cũng khác: lệch nhau là do cái nào?', 'Different brands and different aids: which one caused the gap?')],
              [q('Thử đúng 1 viên chờ 5 phút và 1 viên lắp liền, rồi nghe thử xem viên nào phát tiếng to hơn', 'Test just 1 cell waiting 5 minutes and 1 immediate cell, then listen closely for which is louder'),
                q('Đề hỏi pin chạy bao lâu hay kêu to cỡ nào?', 'Does the question ask how long it runs or how loud it is?')],
              [q('Lấy 6 viên cùng vỉ, chia 2 nhóm ở hai phòng nóng lạnh khác nhau rồi đếm số ngày dùng được', 'Take 6 cells from one pack, split into 2 groups in hot and cold rooms, and count days used'),
                q('Phòng nóng phòng lạnh thì biết lệch do chờ hay do nhiệt độ?', 'With a hot and a cold room, is the gap from waiting or temperature?')],
              [q('Lấy 6 viên cùng vỉ: 3 chờ 5 phút, 3 lắp liền, cùng kiểu máy và mức tiếng, ghi giờ báo yếu', '6 cells from one pack: 3 wait 5 minutes, 3 fit now, same aid and volume, log low-beep hours'),
                q('Cùng vỉ pin, lặp lại 3 viên mỗi nhóm, giữ y kiểu máy và mức tiếng, chỉ đổi thời gian chờ và ghi số giờ tới lúc báo yếu.', 'Same pack, 3 cells per group, matched aid model and volume, changing only wait time while logging hours to the low beep.'), true]
            ],
            q('Phép so công bằng dùng 6 viên cùng một vỉ (3 viên chờ 5 phút, 3 viên lắp liền), cùng kiểu máy, cùng mức tiếng và ghi rõ số giờ chạy tới lúc máy kêu báo yếu.',
              'A fair comparison uses 6 cells from one pack (3 waiting 5 minutes, 3 fitted right away) in the same aid model at the same volume, logging hours until the low-battery beep.'),
            { svg: figA2, alt: q('Viên pin bạc đặt cạnh đồng hồ chỉ mũi tên sang ô dấu hỏi về cách so sánh chờ 5 phút với lắp liền cho công bằng.', 'A silver battery beside a clock points to a question mark box asking how to compare a 5-minute wait with immediate fitting fairly.') }),
          {
            id: 'c8cy-a3', type: 'open', kind: 'explain',
            prompt: q('Giả sử con đang thay pin cho bà thì em nhỏ 4 tuổi lượm viên pin cũ rớt trên bàn, nói “kẹo bạc nè” rồi đưa lên miệng. Con nói gì và làm gì ngay?',
              'Suppose while you change Grandma’s battery, a 4-year-old picks up a dropped old cell from the table, says “silver candy!” and lifts it to their mouth. What do you say and do right away?'),
            figure: { svg: figA3, alt: q('Viên pin bạc nằm trên mặt bàn gỗ chỉ mũi tên sang ô dấu hỏi xem con cần nói và làm gì ngay.', 'A silver battery resting on a wooden table points to a question mark box asking what you say and do right away.') },
            points: [
              q('Kêu em đưa pin cho mình ngay, bình tĩnh ngăn em cho vào miệng.', 'Ask the child calmly to hand over the battery at once before it reaches their mouth.'),
              q('Cất hết cả pin mới lẫn pin cũ vô hộp có nắp để trên cao và gọi người lớn.', 'Store both new and used batteries in a lidded box up high and call an adult.'),
              q('Nghi đã nuốt: gọi 115 hoặc 113 hay đi cấp cứu ngay, đừng cho ăn uống, đừng làm em ói.', 'If swallowed: call 115 or 113 or go to emergency care now; no food, drink or vomiting.')
            ],
            model: q('Mình nói nhẹ mà dứt khoát: “Không phải kẹo đâu, đưa cho mình ngay!” Lấy pin xong, mình cất hết pin mới, pin cũ vô hộp có nắp để trên cao và kêu người lớn. Nghi em lỡ nuốt thì gọi 115 hoặc 113 hay đi cấp cứu ngay, không cho ăn uống, không làm em ói.', 'I say gently but firmly: “That is not candy, give it to me now!” Then I put all new and old cells in a lidded box up high and call an adult. If they may have swallowed one: call 115 or 113 or go to emergency care now; no food, drink or vomiting.'),
            explain: q('Cả pin cũ lẫn pin mới đều rất nguy hiểm nếu trẻ nuốt phải. Cần lấy pin lại ngay, cất hết pin trong hộp có nắp để trên cao và báo người lớn; nếu nghi đã nuốt thì đi cấp cứu hoặc gọi 115 hoặc 113 liền, không chờ, không cho ăn uống hay làm em ói.',
              'Both used and fresh button batteries are very dangerous if swallowed. Retrieve the cell immediately, lock all batteries in a high lidded box and tell an adult; if swallowing is suspected, seek emergency care or call 115/113 at once—no waiting, food, drink, or vomiting.')
          }
        ],
        mission: q('Ở nhà (không đụng tới pin): nhờ người lớn cắt hai lát táo bằng nhau. Lát 1 gói ni lông bọc đồ ăn sát kín, giả làm miếng dán còn nguyên. Lát 2 để trần. Cứ 10 phút nhìn một lần trong 40 phút, chấm độ nâu từ 0 tới 3 rồi kẻ bảng. Xong thì bỏ, đừng ăn. Viết 2 câu: lát nào nâu mau hơn, và lớp ni lông giống bộ phận nào của viên pin.',
          'At home (never touch batteries): ask an adult to cut two equal apple slices. Wrap slice 1 tightly in food cling film to stand for an intact sticker. Leave slice 2 bare. Check every 10 minutes for 40 minutes, score browning from 0 to 3 in a table, then discard without eating. Write 2 sentences: which browned faster, and which battery part the film stands for.')
      },
      review: {
        cards: [
          { id: 'c8cy-r1', front: q('Vì sao pin máy trợ thính có miếng dán cam trên lưng và phải chờ sau khi bóc?', 'Why does a hearing-aid battery have an orange sticker and need a wait after peeling?'),
            back: q('Miếng dán bịt kín mấy lỗ nhỏ để oxygen không vô khi cất. Bóc ra phải chờ 15 giây tới vài phút (tuỳ hãng) để oxygen thấm vô gặp bột kẽm.', 'The sticker seals tiny holes so oxygen stays out in storage. After peeling, wait 15 seconds to a few minutes (by brand) so oxygen seeps in to meet zinc.') },
          { id: 'c8cy-r2', front: q('Phương trình hoá học trong pin kẽm và không khí là gì; đâu là chất tham gia và sản phẩm?', 'What is the chemical equation in a zinc-air battery, and what are the reactants and product?'),
            back: q('2Zn + O₂ → 2ZnO. Chất tham gia là kẽm (Zn) và oxygen (O₂); sản phẩm là zinc oxide (ZnO), một oxide. Phản ứng này cho ra điện.', '2Zn + O₂ → 2ZnO. Reactants are zinc (Zn) and oxygen (O₂); the product is zinc oxide (ZnO), an oxide. This reaction produces electricity.') },
          { id: 'c8cy-r3', front: q('Vì sao viên pin máy trợ thính bé như nút áo mà vẫn chạy được lâu?', 'Why can a button-sized hearing-aid battery still run for a long time?'),
            back: q('Vì chất tham gia thứ hai là oxygen lấy thẳng từ không khí, không phải chứa sẵn trong vỏ, nên viên pin có chỗ đựng nhiều bột kẽm hơn.', 'Because the second reactant, oxygen, comes straight from air instead of taking up space inside, leaving room for more zinc powder.') },
          { id: 'c8cy-r4', front: q('Nếu bóc miếng dán mà không dùng ngay, viên pin có giữ nguyên sức không?', 'If you peel the sticker and do not use the battery right away, does it keep full charge?'),
            back: q('Không. Bóc miếng dán là mở lỗ cho không khí vô nên pin hao dần sức dù chưa lắp vào máy; chỉ nên bóc khi sắp dùng.', 'No. Peeling opens the holes to air so the cell slowly loses charge even before fitting; peel only when ready to use.') },
          { id: 'c8cy-r5', front: q('Cần giữ an toàn với pin cúc thế nào, và xử lí ra sao nếu nghi em nhỏ nuốt pin?', 'How do you keep button batteries safe, and what if a young child may have swallowed one?'),
            back: q('Cất pin cúc xa em nhỏ. Nghi em nuốt pin: gọi 115 hoặc 113 hay đi cấp cứu ngay, đừng cho ăn uống, đừng làm em ói.', 'Keep button batteries away from young children. If swallowed or suspected: call 115 or 113 or go to emergency care now; no food, drink, or vomiting.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
