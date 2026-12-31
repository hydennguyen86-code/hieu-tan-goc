/* Lesson: c8-plaster — Thạch cao: sao bột trắng trộn nước lại hoá thành khối cứng? /
 * Plaster: why does white powder mixed with water turn into a solid block?:
 * tượng tô màu, tấm trần nhà, khuôn đúc gốm đều làm từ thạch cao; đá thạch cao tự nhiên là
 * CaSO₄·2H₂O có sẵn nước trong tinh thể; nung ở khoảng 110–130 °C đá mất bớt nước thành bột
 * thạch cao nung CaSO₄·½H₂O (cứ hai phần CaSO₄ kèm một phân tử nước); trộn với nước xảy ra phản
 * ứng 2CaSO₄·½H₂O + 3H₂O → 2CaSO₄·2H₂O, tinh thể hình kim mọc đan nhau làm khối cứng lại và toả
 * nhiệt; cứng không phải vì khô (vừa gỡ khuôn còn ẩm, đậy kín hay chìm trong nước vẫn đông); nước
 * trộn thường dư và bay hơi dần trong vài ngày để lại lỗ li ti, càng nhiều nước dư khối càng xốp,
 * yếu; khối đã đông nghiền thành bột không đông lại được vì tinh thể đã đủ nước, phải nung lại;
 * khối lượng 290 g bột giữ thêm đúng 54 g nước thành 344 g thạch cao; so sánh một câu với vữa vôi
 * (vữa vôi cần không khí, thạch cao cần nước); an toàn không nhúng hay bọc tay chân vào hồ thạch
 * cao, không hít bụi bột, không đổ hồ xuống ống nước, người lớn pha (bài mở rộng của phần Phản
 * ứng hoá học và Định luật bảo toàn khối lượng, KHTN 8).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-27; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Hội Hoá học Hoàng gia Anh, Plaster of Paris,
 *   https://edu.rsc.org/resources/plaster-of-paris/2021.article [trích]:
 *   nung nhẹ thạch cao mất nước thành bột; thêm nước thì nước vào lại tinh thể, hỗn hợp nóng lên;
 *   cấm đúc khuôn bàn tay hay bộ phận cơ thể vì đã có ca bỏng nặng.
 * - Viện Tiêu chuẩn Hoa Kì (NBS) 1973, Setting and hardening of gypsum plaster,
 *   https://nvlpubs.nist.gov/nistpubs/Legacy/TN/nbstechnicalnote755.pdf [trích]:
 *   tinh thể thạch cao đan vào nhau làm khối cứng; nước ấm dần tới khoảng 40 °C thì đông sớm hơn;
 *   đo sự đông bằng độ tăng nhiệt độ.
 * - Bài tổng quan Plaster of Paris 2013,
 *   https://pmc.ncbi.nlm.nih.gov/articles/PMC3880430/ [trích]:
 *   phương trình; bắt đầu đông khoảng 10 phút, xong khoảng 45 phút, nhưng 72 giờ mới khô hẳn.
 * - NSEAD (Anh), https://www.nsead.org/resources/health-safety/h-s-materials/hs-plaster-of-paris/ [trích]:
 *   hơi ẩm cũng làm bột đông; khối có thể nóng tới 60 °C; không nhúng tay.
 * - Luận án Đại học Hoàng gia London 1987,
 *   https://spiral.imperial.ac.uk/server/api/core/bitstreams/12e40a08-4731-4b7d-b4b7-aefedee14b75/content [trích]:
 *   nung 110–130 °C; tinh thể hình kim đan nhau.
 *
 * Lưu ý số liệu và phạm vi: tấm thạch cao chắn lửa, bột nghiền từ khối đã đông làm mầm, chất làm
 * chậm đông, hồ làm tắc ống nước và tượng mòn vì mưa là kiến thức chung. Không dùng chữ
 * "hemihydrate", "quá bão hoà", không dạy cách bó bột chữa gãy xương. Mọi số liệu trong câu hỏi
 * (80 g bột và 50 g nước, 58 g bột, bảng bốn mẻ 100/65/20/3/110/30, quy tắc 60–70 g nước và 5 phút)
 * cùng các ca ở trò 1 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-plaster/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, poly = D.poly,
    cup = D.cup, bowl = D.bowl, rock = D.rock, kiln = D.kiln, crystals = D.crystals,
    mould = D.mould, statue = D.statue, thermometer = D.thermometer, clockIcon = D.clockIcon,
    checkMark = D.checkMark, crossMark = D.crossMark;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    LINE = '#334155', SURF = '#0284c7', MIST = '#e0f2fe', SLATE = '#64748b',
    AMBER = '#d97706', ORANGE = '#ea580c', YELLOW = '#fde047',
    PLASTER = '#f8fafc', PLASTER_HARD = '#e2e8f0', CLAY = '#b45309',
    WATER = '#bae6fd', MOULD_RED = '#fca5a5';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mg|g|kg|mL|lít|L|mm|cm|m|%|°C|giây|phút|giờ|ngày|tuần|tháng|năm|lần|mẻ|cốc|thìa)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mg|g|kg|mL|litres?|L|mm|cm|m|%|°C|seconds?|minutes?|hours?|days?|weeks?|months?|years?|times?|batches?|cups?|spoons?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: freshly unmoulded hard statue -> ? ---------- */
  var figHook = card(
    rect(24, 34, 152, 122, '#ffffff', SLATE, 2.2, 10) +
    mould(34, 66, 54, 76, { shape: 'cat', fill: MOULD_RED, stroke: RED }) +
    statue(134, 142, 74, {}) +
    go(186, 95, 224, 95, AMBER, 5) +
    rect(236, 34, 140, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(306, 108, '?', RED, 36) +
    lab(100, 198, 'vừa gỡ khuôn', 'just unmoulded', BLUE) +
    lab(300, 198, 'khô hay ẩm?', 'dry or damp?', RED),
    240
  );

  /* ---------- learning chain 1: gypsum rock -> roast -> half-water -> needle crystals ---------- */
  var figGypsumRock = card(
    rock(96, 96, 44, PLASTER_HARD, LINE) +
    dot(82, 86, 6, WATER, SURF) + dot(112, 92, 6, WATER, SURF) + dot(96, 114, 6, WATER, SURF) +
    rect(188, 66, 188, 56, '#ffffff', BLUE, 2, 10) +
    same(282, 102, 'CaSO₄·2H₂O', BLUE, 22) +
    lab(200, 198, 'đá thạch cao có sẵn nước', 'gypsum rock holds water', BLUE),
    240
  );

  var figRoast = card(
    same(200, 32, '110–130 °C', RED, 22) +
    rock(58, 106, 30, PLASTER_HARD, LINE) +
    go(96, 106, 136, 106, ORANGE, 5) +
    kiln(146, 52, 86, 104) +
    go(242, 106, 282, 106, RED, 5) +
    poly('294,146 336,92 378,146', '#ffffff', SLATE, 2) +
    lab(200, 198, 'nung mất bớt nước → bột', 'heat drives off water', ORANGE),
    244
  );

  var figHalfWater = card(
    rect(36, 38, 118, 48, PLASTER_HARD, LINE, 2, 8) +
    same(95, 70, 'CaSO₄', INK, 22) +
    rect(164, 38, 72, 48, WATER, SURF, 2, 24) +
    same(200, 70, 'H₂O', BLUE, 21) +
    rect(246, 38, 118, 48, PLASTER_HARD, LINE, 2, 8) +
    same(305, 70, 'CaSO₄', INK, 22) +
    same(200, 134, 'CaSO₄·½H₂O', BLUE, 22) +
    lab(200, 198, 'hai CaSO₄ kèm một nước', 'two CaSO₄ per one water', INK),
    240
  );

  var figNeedles = card(
    bowl(22, 62, 84, 48, '#ffffff') +
    dot(64, 36, 7, WATER, SURF) +
    go(118, 76, 166, 76, BLUE, 5) +
    crystals(180, 22, 118, 92) +
    path('M316,84 Q310,68 318,54 M332,82 Q326,66 334,52', RED, 2.4, ' stroke-linecap="round"') +
    thermometer(364, 28, 86, 0.82, RED) +
    same(200, 148, '2CaSO₄·½H₂O + 3H₂O', BLUE, 21) +
    same(200, 178, '→ 2CaSO₄·2H₂O', GREEN, 21) +
    lab(200, 216, 'tinh thể hình kim đan, ấm', 'needle crystals lock, warm', RED),
    260
  );

  /* ---------- learning chain 2 (BEFORE c2: sealed/underwater sets + excess water, NO cleanup advice!) ---------- */
  var figUnderwater = card(
    cup(56, 62, 84, 86, { fill: PLASTER_HARD, lid: true, solid: true }) +
    path('M200,20 V162', '#cbd5e1', 2) +
    rect(236, 46, 128, 104, WATER, SURF, 2, 8) +
    rect(266, 98, 68, 44, PLASTER_HARD, LINE, 2, 5) +
    lab(100, 198, 'đậy kín: đông', 'sealed: sets', BLUE) +
    lab(300, 198, 'chìm vẫn đông', 'submerged: sets', GREEN),
    240
  );

  var figExcessWater = card(
    statue(96, 152, 92, { damp: true }) +
    go(164, 102, 224, 102, SURF, 5) +
    path('M180,76 Q174,60 182,46 M198,72 Q192,56 200,42 M214,76 Q208,60 216,46', SURF, 2.4, ' stroke-linecap="round"') +
    statue(300, 152, 92, { pores: true }) +
    lab(100, 198, 'vừa đông: ẩm', 'just set: damp', SURF) +
    lab(300, 198, 'vài ngày: khô', 'days later: dry', SLATE),
    240
  );

  var figPorous = card(
    rect(44, 52, 112, 98, PLASTER_HARD, LINE, 2, 8) +
    path('M58,72 L138,128 M62,132 L140,68 M56,102 L144,96', BLUE, 2.6, ' stroke-linecap="round"') +
    dot(82, 84, 2.5, '#ffffff', SLATE) + dot(118, 118, 2.5, '#ffffff', SLATE) +
    path('M200,20 V162', '#cbd5e1', 2) +
    rect(244, 52, 112, 98, '#f1f5f9', LINE, 2, 8) +
    dot(266, 74, 6, '#ffffff', SLATE) + dot(296, 68, 5.5, '#ffffff', SLATE) + dot(330, 78, 6.5, '#ffffff', SLATE) +
    dot(276, 104, 6.5, '#ffffff', SLATE) + dot(312, 102, 5.5, '#ffffff', SLATE) + dot(338, 112, 6, '#ffffff', SLATE) +
    dot(264, 130, 5.5, '#ffffff', SLATE) + dot(298, 132, 6, '#ffffff', SLATE) + dot(332, 134, 5, '#ffffff', SLATE) +
    lab(100, 198, 'vừa nước: bền', 'right water', GREEN) +
    lab(300, 198, 'dư nhiều: xốp', 'excess: porous', RED),
    240
  );

  /* ---------- learning chain 3 (AFTER c2): mass 290+54=344 -> grind vs reheat -> vs lime mortar ---------- */
  var figMassBalance = card(
    rect(26, 20, 144, 54, '#ffffff', BLUE, 2, 10) +
    same(98, 55, '290 g', BLUE, 22) +
    same(200, 55, '+', INK, 24) +
    rect(230, 20, 144, 54, MIST, SURF, 2, 10) +
    same(302, 55, '54 g', SURF, 22) +
    go(200, 80, 200, 108, GREEN, 5) +
    rect(100, 114, 200, 52, '#dcfce7', GREEN, 2, 10) +
    same(200, 148, '344 g', GREEN, 22) +
    lab(200, 198, 'bột + nước → thạch cao', 'powder + water → gypsum', INK),
    244
  );

  var figGrindReheat = card(
    rock(64, 116, 24, PLASTER_HARD, LINE) +
    dot(124, 112, 9, WATER, SURF) +
    crossMark(100, 52, 10) +
    path('M200,20 V162', '#cbd5e1', 2) +
    kiln(246, 52, 86, 98) +
    checkMark(356, 54) +
    lab(100, 198, 'đã đủ nước', 'already full', RED) +
    lab(300, 198, 'nung lại: bột', 'reheat: powder', GREEN),
    240
  );

  var figVsLime = card(
    rect(42, 56, 86, 86, '#fef3c7', AMBER, 2, 6) +
    dot(154, 78, 7, '#e2e8f0', SLATE) + dot(158, 112, 7, '#e2e8f0', SLATE) +
    path('M200,20 V162', '#cbd5e1', 2) +
    rect(244, 56, 86, 86, PLASTER_HARD, LINE, 2, 6) +
    dot(354, 78, 9, WATER, SURF) + dot(354, 114, 9, WATER, SURF) +
    lab(100, 198, 'vữa: cần khí', 'lime: air CO₂', AMBER) +
    lab(300, 198, 'bột: cần nước', 'plaster: water', BLUE),
    240
  );

  /* ---------- summary diagram ---------- */
  var figSummary = card(
    rock(56, 76, 26, PLASTER_HARD, LINE) +
    go(92, 76, 128, 76, ORANGE, 5) +
    bowl(140, 56, 84, 48, PLASTER) +
    dot(182, 34, 6, WATER, SURF) +
    go(236, 76, 272, 76, BLUE, 5) +
    statue(330, 122, 86, {}) +
    path('M20,138 H380', '#cbd5e1', 2) +
    path('M200,146 V268', '#cbd5e1', 2) +
    lab(100, 176, 'nhận nước', 'binds water', BLUE) +
    lab(300, 176, 'hình kim đan', 'needle mesh', GREEN) +
    lab(100, 234, 'toả nhiệt', 'gives heat', RED) +
    lab(300, 234, 'dư nước: xốp', 'excess: weak', AMBER),
    276
  );

  /* ---------- question figures (NO answers shown, neutral frames!) ---------- */
  var figC1 = card(
    rect(14, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    same(70, 58, 'A', INK, 22) +
    cup(40, 86, 60, 60, { fill: PLASTER_HARD, lid: true, solid: true }) +
    rect(144, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    same(200, 58, 'B', INK, 22) +
    cup(170, 86, 60, 60, { fill: CLAY, lid: true }) +
    rect(274, 34, 112, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 108, '?', RED, 36) +
    lab(200, 198, 'sao A cứng ấm, B nhão?', 'why A hard, B muddy?', BLUE),
    244
  );

  var figC2 = card(
    rect(22, 36, 156, 118, '#ffffff', SLATE, 2.2, 10) +
    bowl(48, 86, 104, 52, PLASTER) +
    path('M116,86 L140,48', SLATE, 4, ' stroke-linecap="round"') +
    go(190, 95, 234, 95, SURF, 5) +
    rect(246, 36, 132, 118, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(312, 108, '?', RED, 36) +
    lab(200, 198, 'còn thừa hồ: dọn sao?', 'leftover paste: clean?', BLUE),
    240
  );

  var figP1 = card(
    rect(14, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    rect(34, 68, 72, 62, '#ffffff', LINE, 2, 5) +
    rect(36, 98, 68, 30, PLASTER, null, 0, 2) +
    rect(36, 76, 68, 22, WATER, null, 0, 2) +
    rect(28, 60, 84, 9, '#94a3b8', LINE, 2, 3) +
    rect(24, 134, 92, 12, SLATE, LINE, 1.8, 3) +
    rect(144, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    rect(164, 68, 72, 62, '#ffffff', LINE, 2, 5) +
    rect(166, 80, 68, 48, PLASTER_HARD, null, 0, 2) +
    rect(158, 60, 84, 9, '#94a3b8', LINE, 2, 3) +
    rect(154, 134, 92, 12, SLATE, LINE, 1.8, 3) +
    rect(274, 34, 112, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 108, '?', RED, 36) +
    lab(200, 198, '80 g + 50 g: cân đổi sao?', '80 g + 50 g: mass change?', BLUE),
    244
  );

  var figP2 = card(
    rect(18, 38, 108, 114, '#ffffff', SLATE, 2.2, 10) +
    poly('38,132 54,84 82,94 68,136', PLASTER_HARD, LINE, 1.8) +
    poly('76,136 90,104 112,126 98,140', PLASTER_HARD, LINE, 1.8) +
    rect(144, 38, 108, 114, '#ffffff', SLATE, 2.2, 10) +
    poly('162,136 198,94 234,136', '#ffffff', SLATE, 2) +
    dot(198, 64, 7, WATER, SURF) +
    rect(270, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(326, 108, '?', RED, 36) +
    lab(200, 198, 'Bình nhầm ở chỗ nào?', 'where is Binh wrong?', RED),
    244
  );

  var figP3 = card(
    rect(18, 38, 108, 114, '#ffffff', SLATE, 2.2, 10) +
    bowl(36, 94, 72, 44, PLASTER_HARD) +
    path('M76,94 L94,56', LINE, 3.8, ' stroke-linecap="round"') +
    path('M48,68 Q72,56 96,68', BLUE, 2.2, ' stroke-linecap="round"') +
    rect(144, 38, 108, 114, '#ffffff', SLATE, 2.2, 10) +
    bowl(162, 96, 72, 42, PLASTER) +
    dot(186, 66, 6, WATER, SURF) + dot(210, 56, 6, WATER, SURF) +
    rect(270, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(326, 108, '?', RED, 36) +
    lab(200, 198, 'đặc rồi khuấy thêm nước?', 'stir & add water late?', BLUE),
    244
  );

  var figP4 = card(
    rect(14, 24, 82, 118, '#f8fafc', SLATE, 2, 12) +
    poly('26,120 55,64 84,120', '#ffffff', SLATE, 2) +
    rect(106, 18, 280, 56, MIST, SURF, 2, 10) +
    lab(246, 41, '58 g bột nung', '58 g plaster powder', BLUE) +
    rect(106, 86, 280, 56, '#f1f5f9', SLATE, 2, 10) +
    same(246, 122, '290 g → 54 g H₂O', INK, 22) +
    lab(200, 188, 'Giữ được ? g nước', 'How many g of water?', RED),
    232
  );

  var figP5 = card(
    rock(44, 34, 18, PLASTER_HARD, LINE) +
    statue(356, 62, 46, {}) +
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
    rect(56, 10, 112, 56, MIST, SURF, 2, 8) + lab(112, 33, 'Bột', 'Powder', BLUE) +
    rect(172, 10, 108, 56, MIST, SURF, 2, 8) + lab(226, 33, 'Nước', 'Water', BLUE) +
    rect(284, 10, 110, 56, MIST, SURF, 2, 8) + lab(339, 33, 'Rót', 'Pour', BLUE) +

    rect(6, 72, 46, 56, '#ffffff', SLATE, 2, 8, ' class="batch-row"') + same(29, 108, 'A', INK, 22) +
    rect(56, 72, 112, 56, '#ffffff', SLATE, 2, 8) + same(112, 108, '100', INK, 22) +
    rect(172, 72, 108, 56, '#ffffff', SLATE, 2, 8) + same(226, 108, '65', INK, 22) +
    rect(284, 72, 110, 56, '#ffffff', SLATE, 2, 8) + same(339, 108, '20', INK, 22) +

    rect(6, 134, 46, 56, '#ffffff', SLATE, 2, 8, ' class="batch-row"') + same(29, 170, 'B', INK, 22) +
    rect(56, 134, 112, 56, '#ffffff', SLATE, 2, 8) + same(112, 170, '100', INK, 22) +
    rect(172, 134, 108, 56, '#ffffff', SLATE, 2, 8) + same(226, 170, '65', INK, 22) +
    rect(284, 134, 110, 56, '#ffffff', SLATE, 2, 8) + same(339, 170, '3', INK, 22) +

    rect(6, 196, 46, 56, '#ffffff', SLATE, 2, 8, ' class="batch-row"') + same(29, 232, 'C', INK, 22) +
    rect(56, 196, 112, 56, '#ffffff', SLATE, 2, 8) + same(112, 232, '100', INK, 22) +
    rect(172, 196, 108, 56, '#ffffff', SLATE, 2, 8) + same(226, 232, '110', INK, 22) +
    rect(284, 196, 110, 56, '#ffffff', SLATE, 2, 8) + same(339, 232, '3', INK, 22) +

    rect(6, 258, 46, 56, '#ffffff', SLATE, 2, 8, ' class="batch-row"') + same(29, 294, 'D', INK, 22) +
    rect(56, 258, 112, 56, '#ffffff', SLATE, 2, 8) + same(112, 294, '100', INK, 22) +
    rect(172, 258, 108, 56, '#ffffff', SLATE, 2, 8) + same(226, 294, '30', INK, 22) +
    rect(284, 258, 110, 56, '#ffffff', SLATE, 2, 8) + same(339, 294, '3', INK, 22) +

    lab(200, 346, 'Đơn vị g và phút: mẻ nào?', 'In g and min: which batch?', RED),
    386
  );

  var figA1 = card(
    rect(18, 38, 108, 114, '#ffffff', SLATE, 2.2, 10) +
    poly('32,126 48,74 64,126', ORANGE, RED, 1.8) +
    poly('46,126 60,88 74,126', YELLOW, ORANGE, 1.6) +
    rect(82, 52, 24, 86, PLASTER_HARD, LINE, 2, 3) +
    rect(144, 38, 108, 114, '#ffffff', SLATE, 2.2, 10) +
    rect(162, 52, 24, 86, PLASTER_HARD, LINE, 2, 3) +
    thermometer(218, 56, 80, 0.45, BLUE) +
    rect(270, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(326, 108, '?', RED, 36) +
    lab(200, 198, 'sao tấm chắn lửa lâu?', 'why slow the fire heat?', BLUE),
    244
  );

  var figA2 = card(
    rect(22, 36, 156, 118, '#ffffff', SLATE, 2.2, 10) +
    cup(58, 92, 84, 52, { fill: PLASTER }) +
    rect(82, 62, 36, 24, '#fed7aa', LINE, 1.8, 6) +
    path('M86,62 V48 M94,62 V44 M102,62 V44 M110,62 V48 M116,74 H124', LINE, 2.4, ' stroke-linecap="round"') +
    go(190, 95, 234, 95, SURF, 5) +
    rect(246, 36, 132, 118, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(312, 108, '?', RED, 36) +
    lab(200, 198, 'muốn đúc tay: làm sao?', 'hand cast: what to do?', RED),
    244
  );

  /* Neutral figure for a3: statue under sun, clock, then neutral ? (NO answer shown!) */
  var figA3 = card(
    rect(18, 38, 108, 114, '#ffffff', SLATE, 2.2, 10) +
    dot(48, 62, 12, YELLOW, ORANGE) +
    statue(84, 140, 62, {}) +
    rect(144, 38, 108, 114, '#ffffff', SLATE, 2.2, 10) +
    clockIcon(198, 95, 28) +
    rect(270, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(326, 108, '?', RED, 36) +
    lab(200, 198, 'phơi nắng mau cứng?', 'sun hardens faster?', RED),
    244
  );

  var altRoast = q('Đá thạch cao đi qua lò nung 110 đến 130 độ C, mất bớt nước tạo thành đống bột trắng.',
    'Gypsum rock passes through a 110 to 130 °C oven, losing part of its water to become white powder.');
  var altNeedles = q('Bát bột trộn nước chỉ mũi tên sang khung tinh thể hình kim đan nhau cùng nhiệt kế tăng cao và phương trình 2CaSO₄·½H₂O + 3H₂O → 2CaSO₄·2H₂O.',
    'A bowl of powder and water points to interlocking needle crystals with a rising thermometer and 2CaSO₄·½H₂O + 3H₂O → 2CaSO₄·2H₂O.');
  var altPorous = q('Bên trái là khối thạch cao vừa nước có mạng tinh thể chặt; bên phải là khối pha quá nhiều nước dư có nhiều lỗ rỗng.',
    'On the left, a plaster block with the right water has a tight mesh; on the right, excess water leaves many pores.');
  var altGrindReheat = q('Bên trái là khối thạch cao đã đông đủ nước bị gạch chéo; bên phải là lò nung lại thành bột có dấu tích xanh.',
    'On the left, hardened gypsum already full of water is crossed out; on the right, reheating in an oven to powder has a green check.');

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
    id: 'c8-plaster',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng hoá học lớp 8. Bột thạch cao trộn nước biến thành tượng cứng bằng cách nào?',
      'Grade 8 chemistry extension. How does plaster powder mixed with water turn into a hard statue?'),
    terms: [
      q('đá thạch cao (CaSO₄·2H₂O)', 'gypsum rock (CaSO₄·2H₂O)'),
      q('bột thạch cao nung (CaSO₄·½H₂O)', 'plaster powder (CaSO₄·½H₂O)'),
      q('hồ thạch cao', 'plaster mix'),
      q('tinh thể hình kim', 'needle crystals'),
      q('nước dư', 'excess water')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Pham Van Huy ', verified: '2026-12-29', title: q('Cách đúc tượng thạch cao cho người mới bắt đầu', 'Casting a plaster statue for beginners (Vietnamese)'), url: 'https://www.youtube.com/watch?v=1eybMNxR_IY' },
      { kind: 'video', lang: 'en', source: 'Chemistry World', verified: '2026-12-29', title: q('Thạch cao, chuyện kể về một hợp chất (tiếng Anh)', 'Gypsum: Chemistry in its Element'), url: 'https://www.youtube.com/watch?v=xJq0WHnuCXc' }
    ],
    steps: {
      hook: {
        scenario: q('Tượng tô màu, tấm trần nhà và khuôn đúc gốm đều đúc từ bột thạch cao nung trộn với nước. Chưa đầy một giờ trong khuôn, khối hồ lỏng đã hoá cứng cầm lên được.',
          'Paintable statues, ceiling boards, and pottery moulds are all cast from plaster powder mixed with water. Within an hour in the mould, the runny paste turns solid enough to pick up.'),
        prompt: q('Theo con, ngay lúc tượng vừa cứng lên và mới gỡ khỏi khuôn, bên trong tượng thế nào?',
          'Right when the statue has just hardened and left the mould, what is it like inside?'),
        figure: { svg: figHook, alt: q('Khuôn đúc và pho tượng vừa gỡ ra chỉ mũi tên sang ô dấu hỏi xem bên trong khô hay ẩm.',
          'A mould and freshly unmoulded statue point to a question mark box asking whether it is dry or damp.') },
        options: [
          { text: q('Đã khô cong tận lõi nhờ toàn bộ nước bay hết', 'Bone-dry to the core as all the water vanished') },
          { text: q('Vẫn còn ẩm tay, chưa khô hẳn vào bên trong', 'Still damp to the touch and not yet fully dry') },
          { text: q('Bên trong vẫn mềm nhão như lúc mới khuấy xong', 'Still runny paste inside just like when mixed') }
        ],
        answer: 1,
        reveal: q('Tượng vừa cứng **vẫn còn ẩm tay**, thậm chí vài ngày sau mới khô hẳn. Hoá ra thạch cao cứng lên không phải nhờ khô đi như bùn phơi nắng. Vậy điều gì xảy ra khi bột trắng gặp nước để biến thành khối cứng như đá?',
          'The newly hardened statue is **still damp to the touch** and takes days to dry fully. Plaster does not harden by drying out like mud in the sun. So what happens when the white powder meets water to turn into a hard block?')
      },
      explore: {
        intro: q('Mọi ca ở trò 1 đều là mô hình giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All cases in Game 1 are made-up models. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'c8-plaster/lab',
        tasks: [
          { id: 'c8pl-t1', auto: true, text: q('Mở Đông sớm hơn hay muộn hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Sets sooner or later? Get 4 cases right on the first guess.') },
          { id: 'c8pl-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue tell you? Get 4 cases right on the first guess.') },
          { id: 'c8pl-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm thạch cao đông sớm hay muộn hơn, và thay đổi nào giữ nguyên?', 'Answer for yourself, then tick: in Game 1, which changes made plaster set sooner or later, and which made no difference?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ đá thạch cao tới khối cứng', 'From gypsum rock to a solid block'),
            items: [
              { svg: figGypsumRock, alt: q('Mẩu đá thạch cao có các chấm nước bên trong, cạnh khung ghi công thức CaSO₄·2H₂O.', 'A chunk of gypsum rock holding water dots beside a box reading CaSO₄·2H₂O.'),
                text: q('Đá thạch cao tự nhiên là CaSO₄·2H₂O: ngay trong tinh thể đã có sẵn nước.', 'Natural gypsum rock is CaSO₄·2H₂O: water is already held inside its crystals.') },
              { svg: figRoast, alt: altRoast,
                text: q('Nung đá ở khoảng 110–130 °C, đá mất bớt nước, thành bột thạch cao nung CaSO₄·½H₂O.', 'Heated around 110–130 °C, the rock loses part of its water, giving plaster powder CaSO₄·½H₂O.') },
              { svg: figHalfWater, alt: q('Hai khối CaSO₄ kẹp một phần nước ở giữa, bên dưới ghi kí hiệu CaSO₄·½H₂O.', 'Two CaSO₄ units flanking one water molecule, labelled CaSO₄·½H₂O below.'),
                text: q('Kí hiệu CaSO₄·½H₂O nghĩa là cứ hai phần CaSO₄ kèm một phân tử nước.', 'The formula CaSO₄·½H₂O means every two CaSO₄ units share one water molecule.') },
              { svg: figNeedles, alt: altNeedles,
                text: q('Trộn nước: 2CaSO₄·½H₂O + 3H₂O → 2CaSO₄·2H₂O. Tinh thể hình kim mọc đan nhau thành khối cứng, toả nhiệt.', 'With water: 2CaSO₄·½H₂O + 3H₂O → 2CaSO₄·2H₂O. Needle crystals interlock into a hard block and release heat.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8pl-c1', 'explain',
              q('Giả sử cốc A trộn bột thạch cao nung với nước, cốc B trộn đất sét với nước, đều đậy kín. Một giờ sau A cứng và ấm, B vẫn nhão. Vì sao?',
                'Suppose cup A mixes plaster powder with water and cup B mixes clay with water, both sealed shut. An hour later, A is rock-hard and warm while B stays muddy. Why?'),
              [
                [q('Cốc A mất hết nước qua khe nắp nên tự khô cứng trước', 'Cup A lost all its water past the lid and dried hard'),
                  q('Hai cốc đều đậy kín nắp như nhau. Nước trong cốc A bay đi đâu được?', 'Both cups were sealed shut the same way. Where could water in cup A go?')],
                [q('Bột trắng hút nước phồng to ép chặt vào thành cốc A', 'White powder soaked up water and swelled tight in A'),
                  q('Hạt bột phồng lên có tự làm cốc A ấm hẳn lên mà không có lửa không?', 'Could swelling grains warm cup A up on their own without any fire?')],
                [q('Ở cốc A xảy ra phản ứng gắn nước vào tinh thể, toả nhiệt', 'Cup A reacts chemically, binding water and giving heat'),
                  q('Nước đi vào tinh thể thạch cao mới tạo khối cứng và giải phóng nhiệt, còn đất sét chỉ ướt chứ không phản ứng.', 'Water enters new gypsum crystals to build a hard block and release heat, while wet clay does not react.'), true],
                [q('Đất sét giữ lạnh nên nước trong cốc B không chịu đông lại', 'Clay stays cold so the water inside cup B refuses to set'),
                  q('Hai cốc đặt cùng một phòng ở nhiệt độ như nhau. Đất sét có tự làm lạnh được cốc B không?', 'Both cups sit in the same room at the same temperature. Can clay chill cup B by itself?')]
              ],
              q('Cả hai cốc đều đậy kín nên nước không bay đi. Cốc A cứng và ấm lên nhờ bột thạch cao nung phản ứng với nước tạo tinh thể mới đan vào nhau và toả nhiệt, còn đất sét không có phản ứng đó.',
                'Both cups are sealed so no water escapes. Cup A hardens and warms as plaster powder reacts with water into interlocking crystals and releases heat, while clay has no such reaction.'),
              { svg: figC1, alt: q('Ba khung trung tính: cốc A đậy nắp chứa khối thạch cao, cốc B đậy nắp chứa đất sét nhão và ô dấu hỏi.', 'Three neutral frames: sealed cup A with solid plaster, sealed cup B with wet clay, and a question mark box.') })
          },
          { type: 'callout', kind: 'myth', text: q('“Thạch cao cứng giống đất sét phơi khô?” Không. Đất sét cứng vì mất nước; thạch cao cứng nhờ phản ứng giữ nước vào tinh thể.', '“Does plaster harden like sun-dried clay?” No. Clay hardens by losing water; plaster hardens by reacting to bind water in crystals.') },
          {
            type: 'chain',
            title: q('Đông trong nước và chuyện nước dư', 'Setting under water and excess water'),
            items: [
              { svg: figUnderwater, alt: q('Bên trái là cốc đậy kín có khối thạch cao đông cứng; bên phải là khối thạch cao chìm trong bể nước vẫn đông cứng.', 'On the left, plaster sets inside a sealed cup; on the right, plaster sets solid even submerged in a water tank.'),
                text: q('Vì cứng nhờ phản ứng với nước, hồ thạch cao đậy kín hay chìm hẳn dưới nước vẫn đông cứng.', 'Because hardening is a reaction with water, plaster paste still sets rock-hard even sealed shut or fully under water.') },
              { svg: figExcessWater, alt: q('Bên trái là pho tượng vừa đông còn giọt ẩm; qua mũi tên bốc hơi sang phải là pho tượng khô vài ngày sau.', 'On the left, a freshly set statue with damp drops; across evaporation arrows on the right is the dried statue days later.'),
                text: q('Nước trộn vào thường nhiều hơn mức phản ứng cần; phần nước dư bay hơi dần trong vài ngày sau đó.', 'More water is usually mixed in than the reaction needs; that excess water evaporates slowly over the next few days.') },
              { svg: figPorous, alt: altPorous,
                text: q('Nước dư bay đi để lại nhiều lỗ li ti; càng nhiều nước dư, khối càng xốp và yếu.', 'Leaving excess water leaves tiny pores behind; the more extra water used, the more porous and weak the block.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8pl-c2', 'real-world',
              q('Giả sử giờ mĩ thuật xong, trong bát nhựa mềm còn ít hồ thạch cao chưa đông. Con nên dọn thế nào cho sạch và không hại đường ống?',
                'Suppose art class ends with a little unset plaster mix left in a soft plastic bowl. How should you clean it up without harming the pipes?'),
              [
                [q('Để đông hẳn trong bát, bóp nhẹ cho rời ra rồi bỏ thùng rác', 'Let it set hard in the bowl, flex it out into trash'),
                  q('Chờ hồ đông cứng trong bát mềm giúp tách sạch thành khối rắn, tránh rơi hồ xuống đường ống nước.', 'Waiting for it to harden in the soft bowl lets you pop out a solid piece without sending paste down pipes.'), true],
                [q('Đổ hết hồ xuống bồn rửa rồi mở vòi xả thật nhiều nước trôi đi', 'Pour all the paste down the sink and flush with lots of water'),
                  q('Hồ thạch cao chìm hẳn trong nước có ngừng đông không? Nếu hồ đọng ở đoạn ống cong thì sao?', 'Does plaster stop setting under water? What happens if paste settles inside a curved drain pipe?')],
                [q('Đổ thẳng hồ thạch cao ra chậu cây ngoài sân cho đất thấm hết', 'Pour the wet plaster mix into a flower pot for soil to absorb'),
                  q('Hồ thạch cao có tan biến vào đất hay sẽ đông thành mảng cứng bịt kín mặt đất và rễ cây?', 'Does plaster soak away into soil, or harden into a solid crust blocking water and roots?')],
                [q('Đổ thêm nhiều nước vào bát để giữ hồ lỏng tới tận tuần sau', 'Add lots of water to keep it liquid all week'),
                  q('Thêm nước có ngăn bột thạch cao nung phản ứng không, hay bột chìm dưới đáy vẫn kết cứng lại?', 'Does extra water stop plaster powder from reacting, or will the powder at the bottom still set hard?')]
              ],
              q('Hồ thạch cao chìm trong nước vẫn đông thành đá nên đổ xuống bồn sẽ dễ tắc ống nước. Cách gọn và sạch là để hồ đông hẳn trong bát nhựa mềm, bóp nhẹ cho khối rắn bong ra rồi bỏ vào thùng rác.',
                'Plaster still sets rock-hard under water, so pouring it down a sink can clog the drain. Letting it harden in a soft plastic bowl lets you pop the solid lump straight into the bin.'),
              { svg: figC2, alt: q('Bát nhựa mềm còn ít hồ thạch cao chưa đông chỉ mũi tên sang ô dấu hỏi hỏi cách dọn sạch.', 'A soft plastic bowl with leftover wet plaster points to a question mark box asking how to clean it up.') })
          },
          {
            type: 'chain',
            title: q('Khối lượng, tái dùng và so với vữa vôi', 'Mass, reuse, and lime mortar'),
            items: [
              { svg: figMassBalance, alt: q('Sơ đồ khối lượng: 290 g bột cộng 54 g nước tạo thành 344 g thạch cao.', 'Mass diagram: 290 g powder plus 54 g water forms 344 g gypsum.'),
                text: q('Cứ 290 g bột thạch cao nung giữ thêm đúng 54 g nước thành 344 g thạch cao.', 'Every 290 g of plaster powder binds 54 g of water to form 344 g of gypsum.') },
              { svg: figGrindReheat, alt: altGrindReheat,
                text: q('Khối đã đông đã đủ nước (CaSO₄·2H₂O); chỉ nung lại cho mất bớt nước mới thành bột ban đầu.', 'A hardened block already holds full crystal water (CaSO₄·2H₂O); only reheating drives water off back to powder.') },
              { svg: figVsLime, alt: q('Bên trái là vữa vôi cần khí CO₂ trong không khí; bên phải là bột thạch cao cần nước để đông cứng.', 'On the left, lime mortar needs air CO₂; on the right, plaster powder needs water to harden.'),
                text: q('Khác với vữa vôi cần khí CO₂ trong không khí, thạch cao cứng nhờ phản ứng trực tiếp với nước.', 'Unlike lime mortar, which needs CO₂ from the air, plaster hardens by reacting directly with water.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Hồ thạch cao thường bắt đầu đông sau khoảng 10 phút, đông xong khoảng 45 phút, nhưng khoảng 72 giờ mới khô hẳn nước dư.', 'Plaster mix starts setting in about 10 minutes and finishes around 45 minutes, yet excess water takes about 72 hours to dry.') },
          { type: 'callout', kind: 'myth', text: q('“Pha thật nhiều nước thì hồ mịn đẹp và tượng càng bền?” Ngược lại. Nước dư bay đi để lại lỗ li ti khiến tượng xốp, yếu.', '“Does lots of extra water make a stronger statue?” The opposite. Excess water evaporates and leaves tiny pores, making it weak.') },
          { type: 'callout', kind: 'model', text: q('Thời gian đông thay đổi theo nhiệt độ nước và loại bột. Mọi số liệu bảng mẻ trộn và phép tính trong câu hỏi là giả sử.', 'Setting time varies with water temperature and plaster grade. All batch tables and numbers in the questions are made up.') },
          { type: 'callout', kind: 'warning', text: q('Không nhúng hay bọc tay chân vào hồ thạch cao vì nóng và kẹt cứng, dễ bỏng nặng. Không hít bụi, không đổ xuống ống nước; người lớn pha.', 'Never dip or wrap hands or feet in plaster: it heats up and traps skin, causing severe burns. Avoid powder dust, keep paste out of drains; adults mix it.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ tóm tắt: đá thạch cao nung thành bột, trộn nước đúc tượng cứng; nhớ nhận nước, tinh thể hình kim đan, toả nhiệt và dư nước thì xốp.', 'Summary diagram: gypsum rock turns to powder, mixes with water into a statue; remember binds water, needle mesh, gives heat, and excess water makes it weak.') },
        keyPoints: [
          { svg: figRoast, alt: altRoast, text: q('Nung đá thạch cao ở 110–130 °C tạo bột thạch cao nung.', 'Heating gypsum at 110–130 °C makes plaster powder.') },
          { svg: figNeedles, alt: altNeedles, text: q('Bột lấy lại nước tạo tinh thể hình kim đan cứng, toả nhiệt.', 'Powder binds water into interlocking needle crystals and gives out heat.') },
          { svg: figPorous, alt: altPorous, text: q('Cứng không vì khô; càng nhiều nước dư, khối càng xốp yếu.', 'Hardening is not drying; more excess water makes a weaker block.') },
          { svg: figGrindReheat, alt: altGrindReheat, text: q('Khối đã đông đủ nước rồi, phải nung lại mới dùng lại được.', 'Hardened plaster holds full water and must be reheated for reuse.') }
        ],
        links: [
          { lesson: 'c8-reactions', note: q('Bột thạch cao nung gặp nước tạo chất mới và toả nhiệt, là phản ứng hoá học chứ không phải chỉ khô nước.', 'Plaster powder reacting with water forms a new substance and releases heat—a chemical reaction, not mere drying.') },
          { lesson: 'c8-conservation', note: q('Bột thạch cao nung nhận thêm nước theo đúng tỉ lệ khối lượng (290 g + 54 g = 344 g), nối thẳng với bài Định luật bảo toàn khối lượng.', 'Plaster powder binds water in an exact mass ratio (290 g + 54 g = 344 g), linking directly to Conservation of Mass.') }
        ]
      },
      practice: {
        questions: [
          mc('c8pl-p1', 'connect',
            q('Nối với bài Bảo toàn khối lượng: giả sử hộp đậy kín chứa 80 g bột thạch cao nung và 50 g nước. Đông xong không còn nước lỏng. Số cân cả hộp trước và sau thế nào?',
              'Link to Conservation of Mass: suppose a sealed box holds 80 g of plaster powder and 50 g of water. Once set, no liquid water remains. How does the closed box’s mass compare before and after?'),
            [
              [q('Nhẹ đi đúng 50 g vì toàn bộ nước lỏng đã biến mất hẳn', '50 g lighter because all the liquid water has vanished'),
                q('Hộp đậy kín nắp thì nước lỏng đi ra ngoài bằng đường nào?', 'With the box sealed shut, what path could liquid water take to escape?')],
              [q('Bằng nhau, vì phần nước đã vào tinh thể nằm trong khối', 'Equal, because the water enters crystals inside the block'),
                q('Hộp kín giữ đủ mọi nguyên tử; nước chỉ chuyển từ thể lỏng vào tinh thể thạch cao nên cân không đổi.', 'The sealed box keeps every atom; water merely moved from liquid into gypsum crystals, so mass stays equal.'), true],
              [q('Nặng hơn vì khối rắn như đá luôn nặng hơn bột và nước', 'Heavier because a rock-hard block outweighs wet paste'),
                q('Hộp đậy kín không cho thêm chất nào vào; đổi từ hồ mềm sang khối rắn có tự sinh thêm nguyên tử không?', 'The sealed box lets nothing enter; does turning from paste into a solid create any new atoms?')],
              [q('Nhẹ hơn một chút vì phản ứng toả nhiệt làm hao bớt chất', 'Slightly lighter because releasing heat uses up solid matter'),
                q('Phản ứng toả nhiệt giải phóng năng lượng, nhưng tổng số nguyên tử bên trong hộp kín có giảm đi không?', 'An exothermic reaction releases energy, yet does the count of atoms inside the sealed box decrease?')]
            ],
            q('Theo định luật bảo toàn khối lượng, trong hộp kín không chất nào vào hay ra. Phần nước lỏng đã gắn vào tinh thể thạch cao (và phần nước dư còn ẩm trong khối), nên tổng khối lượng trước và sau bằng nhau.',
              'By conservation of mass, nothing enters or leaves a sealed box. The water became part of the gypsum crystals (with any excess still inside), so total mass before and after is equal.'),
            { svg: figP1, alt: q('Ba khung trung tính: hộp kín chứa bột và nước trên cân, hộp kín chứa khối rắn trên cân và ô dấu hỏi hỏi số cân đổi thế nào.', 'Three neutral frames: sealed box with powder and water on a scale, sealed box with solid block on a scale, and a question mark box.') }),
          mc('c8pl-p2', 'find-error',
            q('Bạn Bình nói: “Tượng thạch cao bị vỡ thì cứ đập nhỏ, nghiền thành bột mịn rồi trộn nước là đổ được pho tượng mới.” Bạn Bình nhầm ở chỗ nào?',
              'Binh says: “If a plaster statue breaks, just crush it into fine powder and mix with water to cast a new one.” Where is Binh wrong?'),
            [
              [q('Đập nhỏ làm tinh thể thạch cao biến thành đất sét thường', 'Crushing turns the gypsum crystals into ordinary clay'),
                q('Đập và nghiền là biến đổi vật lí hay hoá học? Thành phần chất bên trong có đổi thành đất sét không?', 'Is crushing a physical or chemical change? Does the substance itself turn into clay?')],
              [q('Bột nghiền từ tượng vỡ không thấm được nước khi khuấy đều', 'Powder crushed from broken statues cannot mix with water'),
                q('Đổ nước vào bột nghiền thì bột vẫn ướt thành sệt, nhưng liệu nó có tự đông cứng lại được không?', 'Adding water still wets the crushed powder into paste, yet can it set hard again?')],
              [q('Bột tái dùng vẫn đông như cũ, chỉ là cần pha thêm nhiều nước', 'Reused powder still sets well; it only needs lots of water'),
                q('Nếu tinh thể trong bột nghiền đã đầy nước rồi, thêm nhiều nước nữa có làm xảy ra phản ứng gắn nước không?', 'If crystals in the crushed powder already hold full water, can adding more water make them bind water again?')],
              [q('Tinh thể nghiền ra đã đủ nước nên không đông lại; phải nung', 'Crushed crystals still hold full water and need reheating'),
                q('Nghiền chỉ làm vụn cơ học chứ không tách nước khỏi CaSO₄·2H₂O; cần nung lại ở 110–130 °C mới tạo bột đông được.', 'Crushing only breaks pieces mechanically without removing water from CaSO₄·2H₂O; reheating at 110–130 °C is needed.'), true]
            ],
            q('Nghiền tượng vỡ là biến đổi vật lí nên tinh thể vẫn là CaSO₄·2H₂O đã đủ nước, trộn thêm nước sẽ không phản ứng đông lại. Phải nung lại ở 110–130 °C cho mất bớt nước mới dùng lại được.',
              'Crushing a statue is a physical change, so the crystals remain fully hydrated CaSO₄·2H₂O and will not set again. It must be reheated at 110–130 °C to drive off water first.'),
            { svg: figP2, alt: q('Ba khung trung tính: mảnh tượng thạch cao vỡ, đống bột nghiền thêm giọt nước và ô dấu hỏi hỏi bạn Bình nhầm ở đâu.', 'Three neutral frames: broken statue pieces, crushed powder with a water drop, and a question mark box asking where Binh is wrong.') }),
          mc('c8pl-p3', 'what-if',
            q('Giả sử mẻ hồ thạch cao đã bắt đầu đặc sệt mà người pha vẫn cố khuấy mạnh và đổ thêm nước cho lỏng lại để rót khuôn. Khối đông xong sẽ thế nào?',
              'Suppose a plaster mix has already started thickening, yet someone stirs it hard and adds more water to make it runny again for pouring. How will the set block turn out?'),
            [
              [q('Cứng chắc hơn bình thường nhờ khuấy kĩ cho bột thật đều', 'Stronger than normal because extra stirring blends it well'),
                q('Khi hồ đã bắt đầu đặc, mạng tinh thể hình kim đang mọc nối vào nhau. Khuấy mạnh lúc ấy làm gì với mạng đó?', 'Once the mix thickens, needle crystals are already linking up. What does hard stirring do to that network?')],
              [q('Đông lại đúng như mẻ mới pha vì thêm nước là làm lại từ đầu', 'Sets just like a fresh mix since water resets the start'),
                q('Phần bột đã kịp phản ứng tạo tinh thể có quay ngược về bột thạch cao nung ban đầu khi đổ thêm nước không?', 'Can crystals that already formed turn back into fresh plaster powder when you pour in more water?')],
              [q('Tinh thể đang đan bị gãy và lại dư nước nên khối yếu, dễ mủn', 'Linking crystals break and extra water makes a weak block'),
                q('Khuấy mạnh lúc hồ đã đặc phá vỡ các tinh thể hình kim đang đan nhau, cộng thêm nước dư tạo nhiều lỗ nên khối rất yếu, dễ mủn.', 'Hard stirring breaks the growing needle crystals apart, and extra water adds more pores, leaving a weak, crumbly block.'), true],
              [q('Mãi mãi giữ dạng hồ lỏng, không bao giờ có thể đông cứng được', 'Stays permanently runny like limewater and never hardens again'),
                q('Hồ thêm nước vẫn còn phản ứng tiếp nên vẫn đông cứng lại được, nhưng độ bền của khối rắn có còn tốt không?', 'The watered-down mix can still finish setting and dry, yet will the resulting solid stay strong?')]
            ],
            q('Khi hồ bắt đầu đặc là lúc tinh thể hình kim đang mọc đan vào nhau. Khuấy mạnh làm gãy mạng tinh thể ấy, còn nước đổ thêm trở thành nước dư để lại nhiều lỗ li ti khiến khối thạch cao yếu và dễ mủn.',
              'Thickening means needle crystals are already interlocking. Hard stirring snaps those growing crystals, and the extra water leaves tiny pores behind, making the hardened plaster weak and crumbly.'),
            { svg: figP3, alt: q('Ba khung trung tính: bát hồ đặc bị khuấy mạnh, thêm giọt nước vào bát và ô dấu hỏi hỏi khối đông sẽ thế nào.', 'Three neutral frames: thickening paste stirred hard, water added to the bowl, and a question mark box asking how it sets.') }),
          {
            id: 'c8pl-p4', type: 'numeric', kind: 'compute',
            prompt: q('Cứ 290 g bột thạch cao nung giữ thêm 54 g nước vào tinh thể. Giả sử dùng 58 g bột và phản ứng hết. Có bao nhiêu gam nước được giữ vào tinh thể?',
              'Every 290 g of plaster powder binds 54 g of water into crystals. Suppose 58 g of powder reacts completely. How many grams of water are bound into the crystals?'),
            figure: { svg: figP4, alt: q('Đống bột trắng cạnh hai khung ghi 58 g bột nung và 290 g giữ 54 g nước; bên dưới hỏi giữ được bao nhiêu gam nước.', 'A white powder pile beside two boxes reading 58 g plaster powder and 290 g binds 54 g H₂O; below asks how many grams of water.') },
            answer: 10.8, tolerance: 0.05, unit: q('g', 'g'),
            commonErrors: [
              { value: 0.2, feedback: q('0,2 mới là số phần so với 290 g. Con đã nhân số phần này với lượng nước ứng với 290 g chưa?', '0.2 is only the fraction of 290 g. Have you multiplied that fraction by the water mass for 290 g?') },
              { value: 68.8, feedback: q('68,8 g là tổng khối lượng thạch cao thu được sau khi cộng cả 58 g bột. Đề chỉ hỏi riêng phần nước giữ vào tinh thể nhé.', '68.8 g is the total gypsum mass including the 58 g of powder. The question asks only for the water bound into the crystals.') },
              { value: 270, feedback: q('Con lấy 54 chia cho 0,2 nên kết quả lớn hơn cả 54 g. Dùng ít bột hơn 290 g thì lượng nước giữ vào phải ít hơn hay nhiều hơn?', 'You divided 54 by 0.2, giving more than 54 g. With less than 290 g of powder, should bound water be less or more?') }
            ],
            wrongFeedback: q('Con đã xem 58 g bằng mấy phần của 290 g rồi mới nhân với 54 g nước chưa?', 'Have you found what fraction 58 g is of 290 g before multiplying by 54 g of water?'),
            hint: q('Bước đầu tiên để so 58 g bột với mốc 290 g, con thực hiện phép tính gì?', 'To compare 58 g of powder against the 290 g benchmark first, what calculation do you do?'),
            explain: q('So 58 g với 290 g được 58 : 290 = 0,2 phần. Lượng nước giữ vào tinh thể là 0,2 · 54 = 10,8 g (khối lượng thạch cao tạo thành là 58 + 10,8 = 68,8 g).',
              'Comparing 58 g to 290 g gives 58 / 290 = 0.2 of that amount. Bound water is 0.2 · 54 = 10.8 g (total gypsum formed is 58 + 10.8 = 68.8 g).')
          },
          {
            id: 'c8pl-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm bước từ đá thạch cao tự nhiên tới khi có pho tượng đã khô hẳn theo đúng thứ tự.',
              'Put these five steps in the right order, from natural gypsum rock to a fully dried statue.'),
            figure: { svg: figP5, alt: q('Năm ô đánh số 1, 2, 3, 4, 5 nối mũi tên, phía trên ô 1 là đá thạch cao và trên ô 5 là pho tượng đã hoàn chỉnh.', 'Five boxes numbered 1, 2, 3, 4, 5 joined by arrows, with gypsum rock above box 1 and a finished statue above box 5.') },
            items: [
              { text: q('Nung đá thạch cao cho mất bớt nước rồi nghiền thành bột', 'Heat gypsum rock to drive off part of its water and grind to powder') },
              { text: q('Rắc bột thạch cao nung vào nước và khuấy đều thành hồ', 'Sprinkle plaster powder into water and stir into a smooth paste') },
              { text: q('Rót hồ thạch cao còn lỏng vào bên trong chiếc khuôn', 'Pour the runny plaster mix cleanly into the mould') },
              { text: q('Tinh thể hình kim mọc đan vào nhau và khối ấm lên', 'Needle crystals grow and interlock while the block warms up') },
              { text: q('Gỡ tượng khỏi khuôn rồi để phần nước dư bay hơi dần', 'Remove the statue from the mould and let excess water evaporate') }
            ],
            wrongFeedback: q('Con xem từng cặp việc: việc đứng trước đã tạo ra trạng thái mà việc ngay sau cần chưa?', 'Check each pair of steps: does the earlier step create what the next step needs?'),
            hint: q('Chưa có hồ lỏng thì đã rót khuôn được chưa, và chưa đông cứng thì đã gỡ khuôn được chưa?', 'Can you pour paste before mixing it, or unmould the statue before it sets solid?'),
            explain: q('Phải nung đá và nghiền thành bột trước, rồi trộn với nước thành hồ và rót ngay vào khuôn. Trong khuôn, tinh thể hình kim đan nhau làm khối cứng và ấm lên; sau đó mới gỡ khuôn để nước dư bay hơi dần.',
              'First roast and grind gypsum into powder, mix it with water, and pour into the mould. Inside, interlocking needle crystals harden and warm the block before unmoulding and letting excess water dry.')
          },
          mc('c8pl-p6', 'real-world',
            q('Bảng ghi bốn mẻ thạch cao (giả sử). Theo quy tắc giả sử, 100 g bột cần 60–70 g nước và phải rót trong 5 phút đầu. Mẻ nào cho tượng chắc và đủ nét?',
              'This table shows four made-up plaster batches. By a made-up rule, 100 g of powder needs 60–70 g of water and pouring within 5 minutes. Which batch makes a strong, crisp statue?'),
            [
              [q('Mẻ A vì đợi lâu cho hồ đặc hẳn rồi mới rót sẽ chắc hơn', 'Batch A as waiting until it thickens makes it stronger'),
                q('Mẻ A đợi tới 20 phút mới rót, quá xa mốc 5 phút đầu. Hồ đã bắt đầu đông trong bát thì có chảy vào hết nét khuôn không?', 'Batch A waited 20 minutes, far past the 5-minute limit. Once it starts setting in the bowl, can it fill fine mould details?')],
              [q('Mẻ B vì lượng nước đúng khoảng và rót kịp trong 5 phút', 'Batch B as water is in range and poured within 5 minutes'),
                q('Mẻ B dùng 65 g nước (trong khoảng 60–70 g) và rót sau 3 phút (≤ 5 phút), đạt đủ cả hai yêu cầu.', 'Batch B uses 65 g water (within 60–70 g) and pours at 3 minutes (≤ 5 minutes), meeting both rules.'), true],
              [q('Mẻ C vì thật nhiều nước nên hồ loãng chảy hết vào từng nét', 'Batch C as lots of water flows smoothly into every detail'),
                q('Mẻ C dùng tới 110 g nước, vượt xa mức 70 g. Khi lượng nước dư lớn ấy bay hơi hết thì pho tượng sẽ ra sao?', 'Batch C uses 110 g of water, far above 70 g. Once all that excess water evaporates, how strong is the statue?')],
              [q('Mẻ D vì ít nước nên tượng mau khô và cứng chắc nhất', 'Batch D as little water dries fastest and sets hardest'),
                q('Mẻ D chỉ có 30 g nước, dưới mức 60 g nên hồ quá khô đặc, khó khuấy đều và khó lấp đầy các nét khuôn.', 'Batch D has only 30 g of water, below 60 g, making a stiff dry paste that cannot fill mould details.')]
            ],
            q('Với 100 g bột cần 60–70 g nước và rót trong 5 phút đầu. Mẻ A đợi quá lâu (20 phút); mẻ C dư quá nhiều nước (110 g) nên xốp yếu; mẻ D thiếu nước (30 g) khó rót đủ nét. Chỉ mẻ B (65 g nước, 3 phút) đạt cả hai điều kiện.',
              '100 g of powder needs 60–70 g water and pouring within 5 minutes. Batch A waited too long (20 minutes); C has too much water (110 g) and turns weak; D lacks water (30 g). Only B (65 g, 3 minutes) meets both.'),
            { svg: figP6, alt: q('Bảng bốn mẻ trộn: A 100 g bột, 65 g nước, rót sau 20 phút; B 100 g, 65 g, 3 phút; C 100 g, 110 g, 3 phút; D 100 g, 30 g, 3 phút.', 'Table of four batches: A 100 g powder, 65 g water, 20 min; B 100 g, 65 g, 3 min; C 100 g, 110 g, 3 min; D 100 g, 30 g, 3 min.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống thực tế quanh thạch cao trong nhà và lúc đúc tượng. Các tình huống và tên người đều là giả sử.',
          'Three real-world situations around plaster in homes and casting. All situations and names are made up.'),
        questions: [
          mc('c8pl-a1', 'explain',
            q('Giả sử tấm thạch cao ốp trần chắn lửa được khá lâu: một mặt bị lửa đốt nóng rực, mặt kia vẫn chỉ quanh mức nước sôi. Vì sao tấm thạch cao làm được vậy?',
              'Suppose a ceiling plasterboard holds back fire for a long time: one side faces intense flames while the far side stays near boiling-water temperature. Why can plasterboard do that?'),
            [
              [q('Nước nằm trong tinh thể tách ra và hoá hơi, lấy bớt năng lượng', 'Water held in its crystals splits off and steams, taking heat'),
                q('Tấm thạch cao (CaSO₄·2H₂O) chứa sẵn nước trong tinh thể; lửa phải tốn năng lượng tách nước ấy hoá hơi trước khi làm nóng mạnh mặt kia.', 'Gypsum board (CaSO₄·2H₂O) holds crystal water; fire spends energy releasing and steaming that water before overheating the far side.'), true],
              [q('Bên trong tấm thạch cao luôn có sẵn lớp nước lỏng chảy tuần hoàn', 'Plasterboard always contains liquid water flowing through pipes'),
                q('Tấm thạch cao trên trần nhà là tấm rắn khô cứng, đâu có ống nước lỏng chảy bên trong.', 'A ceiling plasterboard is a dry solid sheet; there is no liquid water flowing inside it.')],
              [q('Thạch cao phản ứng với ngọn lửa tạo ra khí lạnh thổi ngược lại', 'Plaster reacts with the flames to blow cold air back at fire'),
                q('Tấm thạch cao không tự thổi ra khí lạnh; con nhớ xem ngay trong tinh thể CaSO₄·2H₂O có sẵn thành phần gì?', 'Plasterboard does not blow cold air; remember what substance is already held inside CaSO₄·2H₂O crystals?')],
              [q('Mặt thạch cao màu trắng nên đẩy hết toàn bộ sức nóng của lửa đi', 'The white surface bounces away all the heat from the flames'),
                q('Nếu dùng một tấm sắt sơn trắng mỏng hơ trên lửa thì mặt bên kia có giữ mát được lâu như tấm thạch cao không?', 'If you hold a thin white-painted iron sheet over fire, does its far side stay cool as long as plasterboard?')]
            ],
            q('Tấm thạch cao đã đông là CaSO₄·2H₂O nên chứa nhiều nước gắn trong tinh thể. Khi gặp lửa, nước đó phải tách khỏi tinh thể và hoá hơi nên lấy đi nhiều năng lượng, khiến mặt bên kia chậm nóng lên hẳn.',
              'Hardened plasterboard is CaSO₄·2H₂O, holding water inside its crystals. In a fire, heat is spent separating that crystal water and turning it into steam, keeping the far side near boiling point for a while.'),
            { svg: figA1, alt: q('Ba khung trung tính: ngọn lửa đốt một mặt tấm thạch cao, mặt kia có nhiệt kế và ô dấu hỏi hỏi vì sao chắn lửa lâu.', 'Three neutral frames: flames against one side of plasterboard, a thermometer on the far side, and a question mark box.') }),
          mc('c8pl-a2', 'real-world',
            q('Giả sử bạn muốn đúc tượng bàn tay nên định nhúng cả bàn tay vào xô hồ thạch cao rồi đợi đông cứng. Con khuyên bạn chọn cách nào?',
              'Suppose a friend wants a plaster hand statue and plans to dip their whole hand into a bucket of plaster mix until it hardens. Which choice do you advise?'),
            [
              [q('Thoa thật nhiều dầu ăn lên tay trước khi nhúng cho dễ rút ra', 'Coat the hand thickly with oil before dipping to slide out'),
                q('Dầu ăn có ngăn được khối thạch cao kẹt cứng quanh các ngón tay và toả nhiệt gây bỏng nặng không?', 'Can cooking oil stop hardening plaster from locking around fingers and heating up enough to burn badly?')],
              [q('Nhúng tay nhanh vài phút, vừa thấy ấm lên là lập tức rút ra', 'Dip the hand briefly and pull it out once it feels warm'),
                q('Hồ thạch cao đông nhanh hơn con tưởng, khi thấy ấm là khối đã bắt đầu cứng và rất khó rút tay kịp.', 'Plaster sets faster than expected; by the time it feels warm, it is already locking hard around the skin.')],
              [q('Đeo thêm một chiếc găng tay mỏng rồi mới nhúng vào xô hồ', 'Wear a thin glove before dipping the hand into the bucket'),
                q('Găng tay mỏng không chặn được sức nóng tới hàng chục độ C và bàn tay vẫn bị kẹt cứng bên trong khối rắn.', 'A thin glove neither blocks intense heat nor prevents the hand from getting trapped inside the hard block.')],
              [q('Không nhúng; in bàn tay vào đất nặn, nhờ người lớn rót hồ', 'Do not dip; press into clay and let an adult pour plaster'),
                q('In dấu tay vào đất nặn mềm để làm khuôn giữ bàn tay ở ngoài hoàn toàn, tránh bỏng và kẹt tay.', 'Pressing into soft clay leaves the hand completely outside the setting plaster, preventing burns and entrapment.'), true]
            ],
            q('Không bao giờ nhúng hay bọc tay chân vào hồ thạch cao: lúc đông khối kẹt cứng và có thể nóng tới 60 °C gây bỏng nặng, đã có ca tai nạn thật. Cách an toàn là in bàn tay vào đất nặn mềm rồi nhờ người lớn pha và rót hồ vào vết in.',
              'Never dip or wrap hands or feet in plaster: while setting it locks solid and can reach 60 °C, causing severe burns in real accidents. Press the hand into soft clay instead, then let an adult mix and pour plaster.'),
            { svg: figA2, alt: q('Bàn tay giơ phía trên xô hồ thạch cao chỉ mũi tên sang ô dấu hỏi hỏi nên làm cách nào an toàn.', 'A hand held above a bucket of plaster mix points to a question mark box asking for the safe method.') }),
          {
            id: 'c8pl-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn Lan nói: “Thạch cao cứng lại là vì nước bay hơi hết, cứ đem tượng mới đổ ra phơi nắng to là cứng nhanh nhất.” Con trả lời bạn Lan thế nào?',
              'Lan says: “Plaster hardens because all the water evaporates, so setting a freshly poured statue in fierce sun makes it harden fastest.” How do you reply to Lan?'),
            figure: { svg: figA3, alt: q('Ba khung trung tính: pho tượng dưới mặt trời, chiếc đồng hồ và ô dấu hỏi hỏi phơi nắng có giúp cứng nhanh hơn không.', 'Three neutral frames: a statue under the sun, a clock, and a question mark box asking whether sunlight speeds hardening.') },
            points: [
              q('Thạch cao cứng nhờ bột phản ứng giữ nước vào tinh thể hình kim, không phải vì khô.', 'Plaster hardens by reacting to bind water into needle crystals, not by drying.'),
              q('Bằng chứng: đậy kín nắp hay chìm trong nước vẫn đông, gỡ khuôn xong tượng còn ẩm.', 'Proof: it still sets sealed shut or under water, and feels damp when unmoulded.'),
              q('Phơi nắng chỉ làm phần nước dư bay hơi sau khi khối đã đông xong.', 'Sunshine only evaporates leftover excess water after the block has already set.')
            ],
            model: q('Lan ơi, thạch cao không cứng vì khô nước đâu. Bột thạch cao nung phản ứng lấy nước vào tinh thể hình kim đan chặt vào nhau nên cứng lại và ấm lên. Đậy kín hay chìm dưới nước nó vẫn đông, gỡ khuôn xong vẫn còn ẩm. Phơi nắng chỉ làm phần nước dư bay đi sau thôi.',
              'Lan, plaster does not harden by drying. Plaster powder reacts to bind water into interlocking needle crystals, turning hard and warm. It still sets sealed or under water, and stays damp right after unmoulding. Sun only dries the excess water later.'),
            explain: q('Câu trả lời tốt nêu rõ thạch cao cứng nhờ phản ứng giữ nước vào tinh thể hình kim đan nhau chứ không phải nhờ khô đi, đưa bằng chứng như đậy kín vẫn đông hoặc vừa gỡ khuôn còn ẩm, và phân biệt với lúc nước dư bay hơi sau đó.',
              'A strong reply explains that plaster hardens by binding water into interlocking needle crystals rather than drying, gives evidence such as setting sealed or feeling damp at unmoulding, and separates that from excess water drying later.')
          }
        ],
        mission: q('Ở nhà (không dùng bột thạch cao), con lấy một mẩu đất nặn hay đất sét đã phơi khô và một mẩu tượng thạch cao vỡ nhẵn cạnh (hoặc mẩu phấn viết bảng). Thả mỗi mẩu vào một cốc nước riêng trong một giờ, không uống hay nếm. Ghi lại mẩu nào nhão ra, mẩu nào vẫn cứng, rồi viết một câu giải thích vì sao và rửa tay sạch.',
          'At home (do not use plaster powder), take a dried lump of clay and a smooth-edged piece of broken plaster statue (or a stick of chalk). Drop each into its own cup of water for one hour without tasting or drinking. Record which piece turns mushy and which stays hard, write one sentence explaining why, and wash your hands.')
      },
      review: {
        cards: [
          { id: 'c8pl-r1', front: q('Đá thạch cao và bột thạch cao nung khác nhau ở điểm gì?', 'How do gypsum rock and plaster powder differ?'),
            back: q('Đá thạch cao là CaSO₄·2H₂O có sẵn nước trong tinh thể. Nung ở 110–130 °C, đá mất bớt nước thành bột thạch cao nung CaSO₄·½H₂O (cứ hai phần CaSO₄ kèm một phân tử nước).', 'Gypsum rock is CaSO₄·2H₂O with water inside its crystals. Heated at 110–130 °C, it loses part of that water to become plaster powder CaSO₄·½H₂O (two CaSO₄ units per water molecule).') },
          { id: 'c8pl-r2', front: q('Vì sao bột thạch cao nung trộn nước lại hoá thành khối cứng và ấm lên?', 'Why does plaster powder mixed with water turn into a warm, hard block?'),
            back: q('Bột lấy lại nước vào tinh thể: 2CaSO₄·½H₂O + 3H₂O → 2CaSO₄·2H₂O. Tinh thể mới hình kim mọc đan chặt vào nhau làm khối cứng lại, đồng thời phản ứng toả nhiệt nên khối ấm lên.', 'The powder binds water back into crystals: 2CaSO₄·½H₂O + 3H₂O → 2CaSO₄·2H₂O. Interlocking needle crystals make the block hard, and the exothermic reaction warms it up.') },
          { id: 'c8pl-r3', front: q('Thạch cao cứng nhờ khô đi hay nhờ phản ứng với nước? Nước dư gây ảnh hưởng gì?', 'Does plaster harden by drying or by reacting with water? What does excess water do?'),
            back: q('Thạch cao cứng nhờ phản ứng với nước (đậy kín hay chìm trong nước vẫn đông, vừa gỡ khuôn còn ẩm). Phần nước dư bay hơi dần trong vài ngày để lại lỗ li ti; càng nhiều nước dư khối càng xốp, yếu.', 'Plaster hardens by reacting with water (it still sets sealed or under water and feels damp when unmoulded). Excess water evaporates over days, leaving tiny pores; more excess water makes a weaker block.') },
          { id: 'c8pl-r4', front: q('Nghiền tượng thạch cao vỡ thành bột rồi trộn nước có đông lại được không? Khối lượng trước và sau đông thế nào?', 'If a broken statue is ground to powder and mixed with water, will it set again? What about mass before and after setting?'),
            back: q('Không đông lại được vì tinh thể CaSO₄·2H₂O đã đủ nước; phải nung lại mới dùng được. Theo bảo toàn khối lượng, 290 g bột giữ thêm 54 g nước thành 344 g thạch cao.', 'No, because CaSO₄·2H₂O crystals already hold full water; it must be reheated first. By conservation of mass, 290 g of powder binds 54 g of water to form 344 g of gypsum.') },
          { id: 'c8pl-r5', front: q('Cần nhớ nguyên tắc an toàn nào khi pha và dọn hồ thạch cao?', 'What safety rules matter when mixing and cleaning up plaster?'),
            back: q('Không nhúng hay bọc tay chân vào hồ thạch cao vì lúc đông kẹt cứng và nóng gây bỏng nặng. Không hít bụi bột, không đổ hồ xuống ống nước (để đông trong bát mềm rồi bỏ thùng rác); người lớn pha.', 'Never dip or wrap hands or feet in plaster: setting locks skin and heats up enough to burn badly. Avoid dust, keep paste out of drains (let it set in a soft bowl then bin it); adults mix it.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
