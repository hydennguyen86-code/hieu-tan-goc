/* Lesson: c8-rock-sugar — Đường phèn: sao nước đường để yên bảy ngày lại mọc tinh thể to? /
 * Rock sugar: why does still syrup grow big crystals in seven days?:
 * vì sao độ tan của đường tăng nhanh theo nhiệt độ (100 g nước hoà tan khoảng 200 g đường ở 20 °C,
 * khoảng 487 g ở 100 °C); nước đường nóng đặc khi nguội thành dung dịch quá bão hoà nên phần đường
 * thừa tách dần thành tinh thể bám lên sợi chỉ (chỗ bắt đầu); để yên và nguội chậm tạo ít chỗ bắt đầu
 * nên tinh thể to, còn khuấy, lắc hay làm lạnh gấp tạo nhiều hạt vụn; khi đường thừa đã bám hết thì
 * nước còn lại là mật bão hoà vẫn lỏng và rất ngọt; nghề nấu đường phèn ở vùng Ba La – Vạn Tượng,
 * xã Nghĩa Dõng (Quảng Ngãi); đường phèn và đường cát cùng là sucrose (C₁₂H₂₂O₁₁), kết tinh là biến
 * đổi vật lí; khác ruộng muối (nhờ nguội đi thay vì bay hơi hết nước); an toàn với nước đường sôi và
 * nước vôi trong (bài mở rộng của phần Dung dịch và nồng độ, KHTN 8).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-27; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - VOV 25/01/2025,
 *   https://vov.vn/xa-hoi/lo-nau-duong-phen-truyen-thong-quang-ngai-do-lua-dip-tet-post1148632.vov [trích]:
 *   7 ngày mùa mưa, 9 ngày mùa hè; 150 kg đường cát được khoảng 105 kg; trứng và nước vôi trong gom
 *   chất bẩn; màu do đường nguyên liệu.
 * - Dân trí 25/02/2024,
 *   https://dantri.com.vn/lao-dong-viec-lam/nghe-lam-loai-dac-san-ngot-ngao-ma-ong-anh-nhu-thach-anh-20240223093154847.htm [trích]:
 *   thử bằng nước lạnh; vỉ chỉ; thùng đặt chỗ phẳng, không rung; chờ đủ 10–12 ngày thì đẹp hơn.
 * - Tuổi Trẻ 19/01/2023,
 *   https://tuoitre.vn/la-lam-duong-phen-ket-tinh-it-nguoi-biet-20230119162643712.htm [trích]:
 *   sợi chỉ là phần cần của cách làm.
 * - Đại học Quốc gia Úc, How to make rock candy,
 *   https://science.anu.edu.au/engagement/science-lab-experiments-home-school/how-make-rock-candy [trích]:
 *   nguội thì nước không giữ được chừng ấy đường; quá bão hoà; hạt đường bám sẵn là chỗ bắt đầu.
 * - Cục Địa chất Indiana, Growing Crystals,
 *   https://igws.iu.edu/outreach/lesson_plans/growing.html [trích]:
 *   dễ sinh nhiều tinh thể nhỏ hơn là vài tinh thể lớn; nước đường nóng rất nguy hiểm, cần người lớn.
 * - MEL Science,
 *   https://melscience.com/US-en/articles/how-make-rock-candy/ [trích]:
 *   khoảng 200 g ở nhiệt độ phòng, khoảng 487 g ở 100 °C trong 100 mL nước.
 * - Đại học Richmond, Sugar is sweet,
 *   https://blog.richmond.edu/chemistryofcooking/files/2021/04/Activity_32_Sugar.pdf [trích]:
 *   để yên thì tinh thể lớn; khuấy làm tinh thể nhỏ.
 *
 * Lưu ý số liệu và phạm vi: hai nguồn ghi độ tan đường ở 20 °C hơi khác nhau (179 g/100 mL và khoảng
 * 200 g/100 mL); bài dùng khoảng 200 g trong 100 g nước (trùng mốc bài Dung dịch). Không dùng thuật
 * ngữ liên kết hydrogen hay mầm tinh thể (gọi là chỗ bắt đầu). Không nêu công dụng y học hay khen chê
 * đường phèn so với đường cát. Mọi số liệu trong câu hỏi (80 °C, 360 g, 300 g, 500 g, 1 800 g, bảng
 * bốn mẻ) và các ca ở trò 1 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-rock-sugar/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, ellipse = D.ellipse, poly = D.poly,
    crystal = D.crystal, sugarHeap = D.sugarHeap, sugarTub = D.sugarTub,
    beaker = D.beaker, thermo = D.thermo;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    LINE = '#334155', SURF = '#0284c7', MIST = '#e0f2fe', SLATE = '#64748b',
    AMBER = '#d97706', ORANGE = '#ea580c', YELLOW = '#fde047',
    SYRUP = '#fef3c7', SYRUP_DARK = '#fde68a', SYRUP_LINE = '#b45309',
    CRYSTAL = '#e0f2fe', CRYSTAL_EDGE = '#0284c7', WOOD = '#b45309';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mg|g|kg|mL|L|mm|cm|m|%|°C|giây|phút|giờ|ngày|mẻ|lần|cốc|lọ|thùng|thìa)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (mg|g|kg|mL|L|mm|cm|m|%|°C|seconds?|minutes?|hours?|days?|batches?|times?|cups?|jars?|tubs?|spoons?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: 150 kg granulated sugar -> sealed tub + ? ---------- */
  var figHook = card(
    sugarHeap(92, 146, 108, 62, '#ffffff', AMBER) +
    dot(76, 128, 2.2, AMBER) + dot(96, 114, 2.2, AMBER) + dot(114, 130, 2.2, AMBER) +
    go(164, 98, 212, 98, AMBER, 5) +
    rect(224, 34, 152, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    sugarTub(236, 48, 82, 96, { level: 'none' }) +
    same(348, 108, '?', RED, 36) +
    lab(100, 198, '150 kg đường', '150 kg sugar', INK) +
    lab(300, 198, 'thu ? kg phèn', '? kg rock sugar', RED),
    240
  );

  /* ---------- learning chain 1: solubility -> 20 C vs 100 C -> supersaturated -> physical -> sucrose ---------- */
  var figSolubility = card(
    beaker(44, 46, 104, 106, MIST, 0.72) +
    dot(76, 114, 2.6, SURF) + dot(102, 102, 2.6, SURF) + dot(122, 124, 2.6, SURF) +
    path('M200,20 V162', '#cbd5e1', 2) +
    beaker(248, 46, 104, 106, SYRUP, 0.72) +
    crystal(278, 140, 7, CRYSTAL, CRYSTAL_EDGE) +
    crystal(302, 140, 7, CRYSTAL, CRYSTAL_EDGE) +
    crystal(324, 140, 7, CRYSTAL, CRYSTAL_EDGE) +
    lab(100, 198, 'chưa bão hoà', 'unsaturated', SURF) +
    lab(300, 198, 'đã bão hoà', 'saturated', AMBER),
    240
  );

  var figTempCurve = card(
    same(52, 68, '20 °C', INK, 22) +
    rect(104, 44, 82, 32, MIST, SURF, 2, 6, ' class="bar-20"') +
    same(234, 68, '200 g', SURF, 22) +
    same(52, 130, '100 °C', RED, 22) +
    rect(104, 106, 200, 32, '#fed7aa', RED, 2, 6, ' class="bar-100"') +
    same(350, 130, '487 g', RED, 22) +
    lab(200, 198, 'nóng tan nhiều hơn hẳn', 'hot water holds far more', RED),
    240
  );

  var figSupersat = card(
    beaker(38, 48, 84, 98, SYRUP_DARK, 0.72) +
    thermo(144, 52, 88, 'hot') +
    go(174, 98, 226, 98, BLUE, 5) +
    beaker(240, 48, 84, 98, SYRUP_DARK, 0.72) +
    dot(262, 104, 3, AMBER) + dot(282, 92, 3, AMBER) + dot(302, 114, 3, AMBER) + dot(276, 126, 3, AMBER) +
    thermo(346, 52, 88, 'cool') +
    lab(100, 198, 'nóng, đặc', 'hot & thick', ORANGE) +
    lab(300, 198, 'quá bão hoà', 'supersaturated', BLUE),
    240
  );

  var figPhysical = card(
    rect(28, 48, 114, 102, '#ffffff', SLATE, 2, 10) +
    sugarHeap(85, 132, 76, 48, '#ffffff', AMBER) +
    go(156, 98, 244, 98, SURF, 5) +
    rect(258, 48, 114, 102, '#ffffff', GREEN, 2, 10) +
    crystal(296, 104, 20, CRYSTAL, CRYSTAL_EDGE) +
    crystal(334, 86, 15, CRYSTAL, CRYSTAL_EDGE) +
    crystal(334, 122, 14, CRYSTAL, CRYSTAL_EDGE) +
    lab(200, 198, 'kết tinh: biến đổi vật lí', 'crystallising: physical', GREEN),
    240
  );

  var figSucrose = card(
    sugarHeap(78, 124, 72, 44, '#ffffff', AMBER) +
    crystal(200, 94, 28, CRYSTAL, CRYSTAL_EDGE) +
    beaker(286, 48, 72, 78, SYRUP_DARK, 0.65) +
    same(200, 168, 'C₁₂H₂₂O₁₁', BLUE, 22) +
    lab(200, 210, 'cùng sucrose · mật bão hoà', 'same sucrose · saturated', INK),
    248
  );

  /* ---------- learning chain 2 (BEFORE c2: NO stillness, stirring, or slow cooling shown!) ---------- */
  var figStartSpot = card(
    path('M200,26 V158', AMBER, 3.2, ' stroke-linecap="round"') +
    crystal(200, 68, 12, CRYSTAL, CRYSTAL_EDGE) +
    crystal(200, 114, 15, CRYSTAL, CRYSTAL_EDGE) +
    dot(90, 68, 4, AMBER) + dot(104, 52, 3.5, AMBER) +
    go(118, 68, 174, 68, SURF, 4) +
    dot(310, 114, 4, AMBER) + dot(296, 98, 3.5, AMBER) +
    go(282, 114, 226, 114, SURF, 4) +
    lab(200, 198, 'hạt bám vào chỗ bắt đầu', 'grains cling to start spots', BLUE),
    240
  );

  var figManyVsFew = card(
    crystal(48, 52, 6, CRYSTAL, CRYSTAL_EDGE) + crystal(94, 46, 6, CRYSTAL, CRYSTAL_EDGE) +
    crystal(146, 56, 6, CRYSTAL, CRYSTAL_EDGE) + crystal(68, 92, 6, CRYSTAL, CRYSTAL_EDGE) +
    crystal(118, 88, 6, CRYSTAL, CRYSTAL_EDGE) + crystal(162, 98, 6, CRYSTAL, CRYSTAL_EDGE) +
    crystal(44, 132, 6, CRYSTAL, CRYSTAL_EDGE) + crystal(92, 136, 6, CRYSTAL, CRYSTAL_EDGE) +
    crystal(142, 134, 6, CRYSTAL, CRYSTAL_EDGE) +
    path('M200,20 V162', '#cbd5e1', 2) +
    crystal(266, 92, 24, CRYSTAL, CRYSTAL_EDGE) +
    crystal(336, 98, 24, CRYSTAL, CRYSTAL_EDGE) +
    lab(100, 198, 'nhiều: nhỏ', 'many: small', RED) +
    lab(300, 198, 'ít chỗ: to', 'few: large', GREEN),
    240
  );

  var figGrowBig = card(
    path('M76,34 V152', AMBER, 2.5) + crystal(76, 94, 10, CRYSTAL, CRYSTAL_EDGE) +
    go(106, 94, 146, 94, SURF, 4) +
    path('M200,34 V152', AMBER, 2.5) + crystal(200, 94, 18, CRYSTAL, CRYSTAL_EDGE) +
    go(238, 94, 278, 94, SURF, 4) +
    path('M326,34 V152', AMBER, 2.5) + crystal(326, 94, 28, CRYSTAL, CRYSTAL_EDGE) +
    lab(200, 198, 'hạt sau bám tiếp nên to dần', 'layers build so it grows', GREEN),
    240
  );

  /* ---------- learning chain 3 (AFTER c2): craft -> drop test -> still vs stir -> vs salt field ---------- */
  var figCleanBoil = card(
    poly('34,88 168,88 152,144 50,144', SLATE, LINE, 2.2) +
    rect(46, 92, 110, 12, SYRUP_DARK, null, 0, 3) +
    dot(68, 86, 8, '#e2e8f0', SLATE) + dot(96, 82, 9, '#e2e8f0', SLATE) + dot(126, 86, 8, '#e2e8f0', SLATE) +
    poly('76,162 84,146 92,162', ORANGE, RED, 1.5) + poly('108,162 116,146 124,162', ORANGE, RED, 1.5) +
    go(182, 102, 228, 102, ORANGE, 5) +
    poly('254,48 346,48 312,78 288,78', '#f8fafc', LINE, 2) +
    beaker(262, 82, 76, 68, SYRUP, 0.7) +
    lab(200, 198, 'vớt bọt bẩn và lọc trong', 'skim foam and strain clear', AMBER),
    240
  );

  var figDropTest = card(
    ellipse(94, 128, 56, 18, MIST, SURF, 2) +
    dot(94, 126, 9, AMBER, SYRUP_LINE) +
    go(94, 52, 94, 104, AMBER, 4) +
    go(166, 102, 214, 102, GREEN, 5) +
    sugarTub(234, 48, 116, 104, { level: 'high' }) +
    lab(200, 198, 'giọt dính lại → đổ thùng', 'drop holds → pour in tub', GREEN),
    240
  );

  var figStillVsStir = card(
    sugarTub(46, 46, 108, 104, { level: 'high' }) +
    path('M200,20 V162', '#cbd5e1', 2) +
    sugarTub(246, 46, 108, 104, { level: 'low', lid: false }) +
    path('M300,22 L322,126', WOOD, 4, ' stroke-linecap="round"') +
    lab(100, 198, 'để yên: to', 'still: big', GREEN) +
    lab(300, 198, 'khuấy: vụn', 'stir: fine', RED),
    240
  );

  var figVsSalt = card(
    dot(54, 44, 15, YELLOW, ORANGE) +
    rect(26, 116, 146, 30, '#ffffff', SLATE, 2, 4) +
    rect(30, 132, 138, 12, '#e2e8f0', null, 0, 2) +
    path('M64,104 Q70,90 64,76 M100,104 Q106,90 100,76 M136,104 Q142,90 136,76', SURF, 2.5, ' stroke-linecap="round"') +
    path('M200,20 V162', '#cbd5e1', 2) +
    sugarTub(236, 48, 98, 100, { level: 'mid' }) +
    thermo(358, 52, 88, 'cool') +
    lab(100, 198, 'muối: phơi', 'salt: dries', AMBER) +
    lab(300, 198, 'phèn: nguội', 'sugar: cools', BLUE),
    240
  );

  /* ---------- summary diagram ---------- */
  var figSummary = card(
    sugarHeap(62, 104, 62, 40, '#ffffff', AMBER) +
    go(104, 80, 142, 80, ORANGE, 5) +
    sugarTub(154, 34, 86, 86, { level: 'mid' }) +
    go(252, 80, 290, 80, GREEN, 5) +
    crystal(332, 76, 26, CRYSTAL, CRYSTAL_EDGE) +
    path('M20,136 H380', '#cbd5e1', 2) +
    path('M200,144 V266', '#cbd5e1', 2) +
    lab(100, 174, 'độ tan tăng', 'heat dissolves', RED) +
    lab(300, 174, 'quá bão hoà', 'supersaturated', BLUE) +
    lab(100, 232, 'để yên: to', 'still: big', GREEN) +
    lab(300, 232, 'cùng sucrose', 'same sucrose', AMBER),
    274
  );

  /* ---------- question figures (NO answers shown, neutral frames!) ---------- */
  var figC1 = card(
    rect(14, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    sugarTub(30, 50, 80, 92, { level: 'none' }) +
    rect(144, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    sugarTub(160, 50, 80, 92, { level: 'high' }) +
    rect(274, 34, 112, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 108, '?', RED, 36) +
    lab(200, 198, 'đường ấy từ đâu ra?', 'where did crystals come?', BLUE),
    244
  );

  var figC2 = card(
    rect(22, 38, 156, 116, '#ffffff', SLATE, 2.2, 10) +
    sugarTub(50, 48, 100, 96, { level: 'none', syrupColor: SYRUP_DARK }) +
    go(190, 96, 234, 96, SURF, 5) +
    rect(246, 38, 130, 116, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(311, 108, '?', RED, 36) +
    lab(200, 198, '7 ngày tới làm gì?', 'what to do for 7 days?', BLUE),
    240
  );

  var figP1 = card(
    rect(10, 16, 172, 174, '#ffffff', SLATE, 2, 10, ' class="stage-card"') +
    beaker(56, 36, 80, 72, SYRUP_DARK, 0.72) +
    same(96, 142, '80 °C', RED, 22) +
    same(96, 174, '300 / 360 g', BLUE, 22) +
    go(186, 102, 214, 102, SURF, 4) +
    rect(218, 16, 172, 174, '#ffffff', SLATE, 2, 10, ' class="stage-card" stroke-dasharray="6 4"') +
    beaker(236, 36, 74, 72, SYRUP, 0.72) +
    same(348, 86, '?', RED, 34) +
    same(304, 142, '20 °C', BLUE, 22) +
    same(304, 174, '300 / 200 g', RED, 22) +
    lab(200, 220, 'Nóng và nguội khác sao?', 'Hot vs cool: which fits?', INK),
    260
  );

  var figP2 = card(
    rect(18, 40, 108, 112, '#ffffff', SLATE, 2.2, 10) +
    dot(46, 66, 12, YELLOW, ORANGE) +
    rect(32, 114, 80, 22, '#ffffff', SLATE, 1.8, 4) +
    path('M58,106 Q62,94 58,84 M86,106 Q90,94 86,84', SURF, 2.2) +
    rect(144, 40, 108, 112, '#ffffff', SLATE, 2.2, 10) +
    sugarTub(160, 56, 76, 82, { level: 'mid' }) +
    rect(270, 40, 112, 112, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(326, 108, '?', RED, 36) +
    lab(200, 198, 'Tú nhầm ở chỗ nào?', 'where is Tu wrong?', RED),
    244
  );

  var figP3 = card(
    rect(18, 40, 108, 112, '#ffffff', SLATE, 2.2, 10) +
    beaker(38, 60, 68, 76, MIST, 0.65) +
    rect(144, 40, 108, 112, '#ffffff', SLATE, 2.2, 10) +
    sugarTub(160, 56, 76, 82, { level: 'none', syrupColor: MIST }) +
    rect(270, 40, 112, 112, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(326, 108, '?', RED, 36) +
    lab(200, 198, 'nước loãng: 7 ngày sao?', 'thin syrup: after 7 days?', BLUE),
    244
  );

  var figP4 = card(
    rect(14, 34, 80, 106, '#f8fafc', SLATE, 2, 12) +
    sugarTub(24, 52, 60, 74, { level: 'none', syrupColor: SYRUP_DARK }) +
    rect(104, 18, 282, 56, MIST, SURF, 2, 10) +
    lab(245, 41, '1 800 g trong 500 g', '1,800 g in 500 g', BLUE) +
    rect(104, 86, 282, 56, '#f1f5f9', SLATE, 2, 10) +
    same(245, 122, '20 °C: 200 / 100 g', INK, 22) +
    lab(200, 188, 'Nhiều nhất ? g tinh thể', 'At most ? g crystals', RED),
    230
  );

  var figP5 = card(
    sugarHeap(44, 54, 48, 28, '#ffffff', AMBER) +
    crystal(356, 36, 18, CRYSTAL, CRYSTAL_EDGE) +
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
    rect(8, 10, 56, 56, MIST, SURF, 2, 8) + lab(36, 33, 'Mẻ', 'Tub', BLUE) +
    rect(70, 10, 100, 56, MIST, SURF, 2, 8) + lab(120, 33, 'Đường', 'Sugar', BLUE) +
    rect(176, 10, 94, 56, MIST, SURF, 2, 8) + lab(223, 33, 'Chỉ', 'Thread', BLUE) +
    rect(276, 10, 116, 56, MIST, SURF, 2, 8) + lab(334, 33, 'Xê dịch', 'Moves', BLUE) +

    rect(8, 72, 56, 56, '#ffffff', SLATE, 2, 8, ' class="batch-row"') + same(36, 108, 'A', INK, 22) +
    rect(70, 72, 100, 56, '#ffffff', SLATE, 2, 8) + same(120, 108, '180 g', INK, 22) +
    rect(176, 72, 94, 56, '#ffffff', SLATE, 2, 8) + lab(223, 95, 'Có', 'Yes', INK) +
    rect(276, 72, 116, 56, '#ffffff', SLATE, 2, 8) + same(334, 108, '0', INK, 22) +

    rect(8, 134, 56, 56, '#ffffff', SLATE, 2, 8, ' class="batch-row"') + same(36, 170, 'B', INK, 22) +
    rect(70, 134, 100, 56, '#ffffff', SLATE, 2, 8) + same(120, 170, '320 g', INK, 22) +
    rect(176, 134, 94, 56, '#ffffff', SLATE, 2, 8) + lab(223, 157, 'Có', 'Yes', INK) +
    rect(276, 134, 116, 56, '#ffffff', SLATE, 2, 8) + same(334, 170, '0', INK, 22) +

    rect(8, 196, 56, 56, '#ffffff', SLATE, 2, 8, ' class="batch-row"') + same(36, 232, 'C', INK, 22) +
    rect(70, 196, 100, 56, '#ffffff', SLATE, 2, 8) + same(120, 232, '320 g', INK, 22) +
    rect(176, 196, 94, 56, '#ffffff', SLATE, 2, 8) + lab(223, 219, 'Có', 'Yes', INK) +
    rect(276, 196, 116, 56, '#ffffff', SLATE, 2, 8) + same(334, 232, '6', INK, 22) +

    rect(8, 258, 56, 56, '#ffffff', SLATE, 2, 8, ' class="batch-row"') + same(36, 294, 'D', INK, 22) +
    rect(70, 258, 100, 56, '#ffffff', SLATE, 2, 8) + same(120, 294, '320 g', INK, 22) +
    rect(176, 258, 94, 56, '#ffffff', SLATE, 2, 8) + lab(223, 281, 'Không', 'No', INK) +
    rect(276, 258, 116, 56, '#ffffff', SLATE, 2, 8) + same(334, 294, '0', INK, 22) +

    lab(200, 344, 'Mẻ nào có tinh thể to?', 'Which grows big crystals?', RED),
    384
  );

  var figA1 = card(
    rect(18, 40, 108, 112, '#ffffff', SLATE, 2.2, 10) +
    rect(48, 58, 48, 10, SLATE, LINE, 1.8, 3) +
    rect(44, 68, 56, 68, SYRUP_DARK, LINE, 2, 8) +
    crystal(60, 124, 5, CRYSTAL, CRYSTAL_EDGE) + crystal(74, 124, 5, CRYSTAL, CRYSTAL_EDGE) + crystal(86, 124, 5, CRYSTAL, CRYSTAL_EDGE) +
    rect(144, 40, 108, 112, '#ffffff', SLATE, 2.2, 10) +
    rect(166, 54, 64, 84, MIST, SURF, 2, 6) +
    path('M166,86 H230 M176,66 V76 M176,98 V116', SURF, 2.4, ' stroke-linecap="round"') +
    rect(270, 40, 112, 112, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(326, 108, '?', RED, 36) +
    lab(200, 198, 'vì sao đáy lọ có hạt?', 'why grains at bottom?', BLUE),
    244
  );

  var figA2 = card(
    rect(24, 38, 156, 116, '#ffffff', SLATE, 2.2, 10) +
    rect(78, 54, 48, 10, SLATE, LINE, 1.8, 3) +
    rect(72, 64, 60, 74, SYRUP_DARK, LINE, 2, 8) +
    crystal(88, 124, 6, CRYSTAL, CRYSTAL_EDGE) + crystal(104, 126, 6, CRYSTAL, CRYSTAL_EDGE) + crystal(118, 124, 6, CRYSTAL, CRYSTAL_EDGE) +
    go(190, 96, 238, 96, SURF, 5) +
    rect(250, 38, 126, 116, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(313, 108, '?', RED, 36) +
    lab(200, 198, 'làm mịn cách nào an toàn?', 'safe way to make smooth?', RED),
    244
  );

  var figA3 = card(
    rect(18, 40, 108, 110, '#ffffff', SLATE, 2.2, 10) +
    sugarHeap(72, 126, 70, 44, '#ffffff', AMBER) +
    rect(144, 40, 108, 110, '#ffffff', SLATE, 2.2, 10) +
    crystal(198, 96, 26, CRYSTAL, CRYSTAL_EDGE) +
    rect(270, 40, 112, 110, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(326, 108, '?', RED, 36) +
    lab(200, 198, 'ăn bao nhiêu cũng được?', 'eat as much as you want?', RED),
    240
  );

  var altTempCurve = q('Hai thanh độ tan trong 100 g nước: ở 20 °C dài 200 g, ở 100 °C dài gấp hơn hai lần tới 487 g.',
    'Two solubility bars per 100 g water: 200 g at 20 °C and more than double at 487 g at 100 °C.');
  var altSupersat = q('Cốc nước đường nóng đặc cạnh nhiệt kế cao chỉ mũi tên sang cốc nguội chứa quá nhiều đường cạnh nhiệt kế thấp.',
    'A beaker of hot thick syrup by a high thermometer points to a cooled supersaturated beaker by a low thermometer.');
  var altStillVsStir = q('Bên trái là thùng để yên có tinh thể to bám trên chỉ; bên phải là thùng có que khuấy chỉ mọc hạt nhỏ.',
    'On the left, a still tub grows big crystals on threads; on the right, a stirred tub grows tiny grains.');
  var altSucrose = q('Đống đường cát trắng, tinh thể đường phèn và cốc mật đặc cùng mang công thức C₁₂H₂₂O₁₁.',
    'A heap of white granulated sugar, a rock sugar crystal, and a beaker of syrup all share the formula C₁₂H₂₂O₁₁.');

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
    id: 'c8-rock-sugar',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng hoá học lớp 8. Sao nước đường để yên bảy ngày lại mọc tinh thể to?',
      'Grade 8 chemistry extension. Why does still syrup grow big crystals in seven days?'),
    terms: [
      q('độ tan', 'solubility'),
      q('bão hoà', 'saturated'),
      q('quá bão hoà', 'supersaturated'),
      q('kết tinh', 'crystallisation'),
      q('sucrose (C₁₂H₂₂O₁₁)', 'sucrose (C₁₂H₂₂O₁₁)')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Báo Điện tử VOV', verified: '2026-12-27', title: q('Lò nấu đường phèn Quảng Ngãi', 'A rock sugar workshop in Quang Ngai (Vietnamese)'), url: 'https://www.youtube.com/watch?v=OR8bQsY2ZZk' },
      { kind: 'video', lang: 'en', source: 'SciShow Kids', verified: '2026-12-30', title: q('Tự làm kẹo tinh thể đường, có người lớn đun giúp (tiếng Anh)', 'Make your own rock candy (with a grown-up)'), url: 'https://www.youtube.com/watch?v=jyYrHQvvqy8' }
    ],
    steps: {
      hook: {
        scenario: q('Ở vùng Ba La – Vạn Tượng (xã Nghĩa Dõng, Quảng Ngãi), thợ hoà 150 kg đường cát vào nước nóng, đổ vào thùng đã đặt vỉ căng sợi chỉ rồi để yên 7 đến 12 ngày tuỳ mùa.',
          'In Ba La – Van Tuong (Nghia Dong commune, Quang Ngai), makers dissolve 150 kg of granulated sugar in hot water, pour it into a tub with stretched threads, and leave it still for 7 to 12 days by season.'),
        prompt: q('Khi mở thùng, con đoán họ lấy ra được khoảng bao nhiêu đường phèn?',
          'When opening the tub, about how much rock sugar do you guess they harvest?'),
        figure: { svg: figHook, alt: q('Đống 150 kg đường cát chỉ mũi tên sang thùng nước đường có sợi chỉ và dấu hỏi chưa biết thu bao nhiêu đường phèn.',
          'A 150 kg heap of granulated sugar points to a threaded syrup tub with a question mark asking how much rock sugar forms.') },
        options: [
          { text: q('Đủ cả 150 kg, toàn bộ nước đường đều đóng cục lại hết', 'All 150 kg, as all of the syrup turns into solid sugar') },
          { text: q('Khoảng 105 kg, phần đường còn lại ở trong mật lỏng', 'About 105 kg, while the rest stays in liquid syrup') },
          { text: q('Chỉ chừng 15 kg, phần lớn đường bay hơi hết', 'Only about 15 kg, as most sugar boils away') }
        ],
        answer: 1,
        reveal: q('Một cơ sở ở Nghĩa Dõng kể 150 kg đường cát cho khoảng **105 kg** đường phèn; phần còn lại ở trong mật lỏng. Vì sao nước đường nóng đặc để yên bảy ngày lại tách ra tinh thể to, mà không đóng cục hết cả thùng?',
          'A workshop in Nghia Dong reports 150 kg of granulated sugar yields about **105 kg** of rock sugar, while the rest stays in liquid syrup. Why does still hot syrup grow big crystals over seven days instead of turning the whole tub solid?')
      },
      explore: {
        intro: q('Mọi ca ở trò 1 đều là mô hình giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All cases in Game 1 are made-up models. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'c8-rock-sugar/lab',
        tasks: [
          { id: 'c8rs-t1', auto: true, text: q('Mở Tinh thể nhiều hơn hay ít hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open More crystals or fewer crystals? Get 4 cases right on the first guess.') },
          { id: 'c8rs-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue tell you? Get 4 cases right on the first guess.') },
          { id: 'c8rs-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, những thay đổi nào làm lượng tinh thể tăng hay giảm, và thay đổi nào giữ nguyên?', 'Answer for yourself, then tick: in Game 1, which changes gave more or fewer crystals, and which ones kept the amount the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Độ tan, quá bão hoà và kết tinh', 'Solubility, supersaturation, and crystallisation'),
            items: [
              { svg: figSolubility, alt: q('Hai cốc nước đường: bên trái chưa bão hoà, bên phải đã bão hoà nên có hạt đường nhỏ lắng đáy.', 'Two beakers of syrup: unsaturated on the left, saturated on the right with tiny crystals resting at the bottom.'),
                text: q('Độ tan là mức tan tối đa trong 100 g nước; đạt mức này là dung dịch bão hoà.', 'Solubility is the most that dissolves in 100 g of water; reaching that limit makes a saturated solution.') },
              { svg: figTempCurve, alt: altTempCurve,
                text: q('Ở 20 °C, 100 g nước tan khoảng 200 g đường; ở 100 °C tăng tới khoảng 487 g.', 'In 100 g of water, about 200 g of sugar dissolves at 20 °C, rising to about 487 g at 100 °C.') },
              { svg: figSupersat, alt: altSupersat,
                text: q('Nước đường nóng đặc khi nguội chứa nhiều đường hơn mức bão hoà; đó là dung dịch quá bão hoà.', 'Hot thick syrup cooled down holds more sugar than the saturated limit; this is a supersaturated solution.') },
              { svg: figPhysical, alt: q('Đống đường cát trắng chỉ mũi tên sang cụm tinh thể đường phèn, ghi kết tinh là biến đổi vật lí.', 'A heap of granulated sugar points to rock sugar crystals, labelled as a physical change.'),
                text: q('Phần đường thừa không giữ lâu được nên tách dần ra thành tinh thể. Đó là biến đổi vật lí.', 'The extra sugar cannot stay dissolved for long and separates into crystals. This is a physical change.') },
              { svg: figSucrose, alt: altSucrose,
                text: q('Cả đường cát lẫn đường phèn đều là sucrose (C₁₂H₂₂O₁₁). Khi đường thừa tách xong, nước còn lại là mật bão hoà.', 'Both granulated and rock sugar are sucrose (C₁₂H₂₂O₁₁). Once excess sugar separates, the liquid left is saturated syrup.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8rs-c1', 'explain',
              q('Giả sử một thùng nước đường nóng đặc đậy kín để yên 7 ngày; mở ra thấy tinh thể to bám dọc sợi chỉ, mực nước gần như cũ. Đường ấy từ đâu ra?',
                'Suppose a sealed tub of hot thick syrup sits still for 7 days; big crystals coat the threads while the liquid level stays nearly the same. Where did that sugar come from?'),
              [
                [q('Nước bay hơi gần hết nên để lại tinh thể đường', 'Nearly all the water evaporated and left sugar behind'),
                  q('Đề nói thùng đậy kín và mực nước gần như cũ. Nếu nước bay hơi gần hết thì mực nước trong thùng thế nào?', 'The tub was sealed and the level barely dropped. If most water evaporated, what would happen to the level?')],
                [q('Sợi chỉ trong thùng tự biến đổi thành cục đường', 'The cotton threads slowly turned into solid sugar'),
                  q('Nếu sợi chỉ biến thành đường thì sao bẻ cục đường phèn ra ta vẫn thấy sợi chỉ nằm nguyên ở giữa?', 'If the thread turned into sugar, why is the intact thread still sitting right inside the crystal lump?')],
                [q('Phần đường nước nguội không giữ nổi tách bám chỉ', 'Excess sugar cooled water could not hold grew there'),
                  q('Nước đường nguội đi nên độ tan giảm, phần đường thừa tách dần ra và bám lên sợi chỉ.', 'Cooling lowered solubility, so the excess sugar separated out and grew along the threads.'), true],
                [q('Nước trong thùng phản ứng với không khí tạo đường', 'Water reacted with air inside to create new sugar'),
                  q('Trong thùng chỉ có nước và sucrose đã hoà tan sẵn; đường phèn không phải chất mới sinh ra từ nước.', 'The tub held only water and dissolved sucrose; rock sugar is not a new substance made from water.')]
              ],
              q('Khi nước đường nóng đặc nguội xuống, độ tan của đường giảm mạnh thành dung dịch quá bão hoà. Phần đường mà nước nguội không giữ được tách dần ra và bám lên các sợi chỉ, còn mực nước gần như giữ nguyên.',
                'As hot thick syrup cools, sugar solubility drops sharply and the syrup turns supersaturated. The excess sugar that cool water can no longer hold separates onto the threads while the liquid level stays nearly unchanged.'),
              { svg: figC1, alt: q('Ba khung trung tính: thùng nước đường lúc mới đổ, thùng sau 7 ngày có tinh thể bám chỉ với mực nước gần như cũ, và ô dấu hỏi.', 'Three neutral frames: freshly poured tub, tub after 7 days with crystals on threads at nearly the same liquid level, and a question mark box.') })
          },
          { type: 'callout', kind: 'myth', text: q('“Sợi chỉ trong cục đường phèn là đồ bẩn rơi vào?” Không. Thợ cố ý căng vỉ chỉ để đường có chỗ bám và lớn lên thành từng cục.', '“Is the thread inside rock sugar accidental dirt?” No. Makers stretch threads on purpose so sugar has a surface to cling to and grow.') },
          {
            type: 'chain',
            title: q('Chỗ bắt đầu và cỡ tinh thể', 'Starting spots and crystal size'),
            items: [
              { svg: figStartSpot, alt: q('Các hạt đường từ hai bên tiến về bám vào sợi chỉ nhám có sẵn hạt đường nhỏ làm chỗ bắt đầu.', 'Sugar particles move from both sides to attach to a rough thread with tiny starter grains.'),
                text: q('Hạt đường cần chỗ bắt đầu để bám, như sợi chỉ nhám hay hạt đường nhỏ dính sẵn trên chỉ.', 'Sugar needs a starting spot to attach to, such as a rough thread or tiny sugar grains stuck on it.') },
              { svg: figManyVsFew, alt: q('Bên trái là chín tinh thể nhỏ li ti chia nhau đường; bên phải là hai tinh thể lớn hẳn.', 'On the left, nine tiny crystals share the sugar; on the right, two much larger crystals grow.'),
                text: q('Cùng lượng đường thừa, nhiều chỗ bắt đầu cùng lúc thì mỗi tinh thể được chia ít đường, thành hạt nhỏ.', 'With the same excess sugar, many starting spots at once leave less sugar for each crystal, making small grains.') },
              { svg: figGrowBig, alt: q('Một tinh thể trên sợi chỉ lớn dần qua ba hình từ nhỏ sang vừa rồi sang to.', 'One crystal on a thread grows step by step across three stages from small to medium to large.'),
                text: q('Ngược lại, khi ít chỗ bắt đầu, các hạt sau bám tiếp vào tinh thể sẵn có nên cục đường to dần.', 'With fewer starting spots, later sugar particles build onto existing crystals so each lump grows larger.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8rs-c2', 'real-world',
              q('Thợ đã đổ nước đường nóng đặc vào thùng có vỉ chỉ và muốn thu cục đường phèn to, trong. Trong 7 ngày tới, thợ nên làm gì?',
                'Makers poured hot thick syrup into a tub with stretched threads and want big, clear rock sugar lumps. What should they do for the next 7 days?'),
              [
                [q('Đặt thùng chỗ bằng phẳng, để yên cho nguội chậm', 'Set the tub on a flat spot, still to cool slowly'),
                  q('Để yên và nguội chậm tạo ít chỗ bắt đầu, giúp đường bám dần thành những tinh thể to và trong.', 'Staying still and cooling slowly creates few starting spots, letting big clear crystals grow.'), true],
                [q('Ngày nào cũng quấy đều thùng để đường bám nhanh', 'Stir the whole tub each day so sugar sticks faster'),
                  q('Quấy cả thùng sẽ tạo ra hàng loạt chỗ bắt đầu mới cùng lúc; khi đó cỡ từng tinh thể ra sao?', 'Stirring agitates the syrup and sparks countless new starting spots at once; what happens to crystal size?')],
                [q('Ngâm ngay thùng vào chậu nước đá cho kết tinh gấp', 'Chill the tub in ice water right away for speed'),
                  q('Làm lạnh đột ngột khiến rất nhiều hạt đường tách ra ồ ạt cùng lúc, nên mỗi tinh thể chỉ nhận được ít đường.', 'Sudden chilling forces sugar out all at once in countless spots, so each crystal gets very little sugar.')],
                [q('Mỗi sáng gõ mạnh thành thùng cho đường rơi xuống', 'Tap the tub walls hard each morning to drop sugar'),
                  q('Gõ rung thành thùng làm hạt đường tách vụn ở nhiều chỗ cùng lúc thay vì bám nối tiếp vào tinh thể lớn.', 'Tapping shakes the syrup and starts many tiny grains instead of building steadily on big crystals.')]
              ],
              q('Đặt thùng ở chỗ bằng phẳng, không rung lắc và để nguội chậm giúp sinh ra ít chỗ bắt đầu. Nhờ đó các hạt đường bám nối tiếp vào tinh thể có sẵn nên cục đường lớn và trong.',
                'Keeping the tub flat, still, and cooling slowly forms few starting spots. Sugar then builds onto existing crystals so the lumps grow large and clear.'),
              { svg: figC2, alt: q('Thùng nước đường nóng đặc có vỉ chỉ mũi tên sang ô dấu hỏi hỏi bảy ngày tới làm gì.', 'A tub of hot thick syrup with stretched threads points to a question mark box asking what to do for 7 days.') })
          },
          {
            type: 'chain',
            title: q('Nghề nấu đường phèn ở Quảng Ngãi', 'Rock sugar making in Quang Ngai'),
            items: [
              { svg: figCleanBoil, alt: q('Chảo nước đường sôi có lớp bọt xám trên mặt chỉ mũi tên sang phễu lọc xuống cốc nước đường trong.', 'A boiling syrup pan with grey foam on top points to a strainer pouring clear syrup into a beaker.'),
                text: q('Ở Quảng Ngãi, thợ đun nước đường, cho trứng và ít nước vôi trong để gom bọt bẩn rồi lọc trong.', 'In Quang Ngai, makers boil syrup, add egg and a little limewater to trap dirt in foam, then strain it.') },
              { svg: figDropTest, alt: q('Giọt nước đường nhỏ vào đĩa nước lạnh dính lại thành viên, mũi tên chỉ sang thùng có tinh thể bám chỉ.', 'A syrup drop in cold water holds together as a bead, pointing to a threaded tub growing crystals.'),
                text: q('Nhỏ thử vào đĩa nước lạnh: giọt dính lại là tới, đổ vào thùng có vỉ chỉ, để yên 7–12 ngày.', 'Drop syrup in cold water: if it holds together, it is ready; pour into a threaded tub for 7–12 still days.') },
              { svg: figStillVsStir, alt: altStillVsStir,
                text: q('Để yên, nguội chậm cho tinh thể to; khuấy hay lạnh gấp sinh hạt vụn. Xong thì đổ mật, lấy đường phơi.', 'Still slow cooling grows big crystals; stirring or rapid cooling makes fine grains. Finally pour off syrup and dry lumps.') },
              { svg: figVsSalt, alt: q('Bên trái là ruộng muối phơi nắng cho nước bay hơi; bên phải là thùng đường phèn đậy kín tách hạt khi nguội.', 'On the left, a sunny salt pan evaporates water; on the right, a sealed rock-sugar tub grows crystals as it cools.'),
                text: q('Khác ruộng muối phơi cạn, đường phèn kết tinh chủ yếu nhờ nguội dần; nước vẫn còn trong mật lỏng.', 'Unlike sun-dried salt fields, rock sugar crystallises mainly by cooling; the water stays behind in liquid syrup.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Vùng Ba La – Vạn Tượng (Nghĩa Dõng, Quảng Ngãi) để thùng yên 7–12 ngày tuỳ mùa; 150 kg đường cát được khoảng 105 kg đường phèn.', 'In Ba La – Van Tuong (Nghia Dong, Quang Ngai), tubs rest 7–12 days by season; 150 kg of sugar yields about 105 kg of rock sugar.') },
          { type: 'callout', kind: 'myth', text: q('“Cứ để thật lâu thì toàn bộ mật sẽ thành đường phèn?” Không. Khi đường dư đã bám hết, mật còn lại bão hoà và vẫn lỏng.', '“Wait long enough and all the syrup turns solid?” No. Once excess sugar attaches, the leftover syrup is saturated and stays liquid.') },
          { type: 'callout', kind: 'model', text: q('Các nguồn ghi độ tan đường ở 20 °C từ khoảng 179 đến 200 g trong 100 g nước; bài lấy khoảng 200 g. Số trong bài tập đều giả sử.', 'Sources list sugar solubility at 20 °C from about 179 to 200 g per 100 g of water; this lesson uses about 200 g. Exercise numbers are made up.') },
          { type: 'callout', kind: 'warning', text: q('Nước đường sôi nóng hơn nước sôi và dính da, gây bỏng rất nặng. Chỉ người lớn nấu, rót; không tự làm một mình; không nếm nước vôi.', 'Boiling syrup is hotter than boiling water and sticks to skin, causing severe burns. Only adults cook and pour; never try alone; never taste limewater.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ tóm tắt: đường cát qua thùng nguội chậm thành tinh thể đường phèn; nhớ độ tan tăng khi nóng, quá bão hoà, để yên và cùng sucrose.', 'Summary diagram: granulated sugar cools in a tub into rock sugar; remember heat raises solubility, supersaturation, stillness, and same sucrose.') },
        keyPoints: [
          { svg: figTempCurve, alt: altTempCurve, text: q('Độ tan của đường tăng nhanh khi nóng, giảm khi nguội.', 'Sugar solubility rises sharply when hot and drops when cool.') },
          { svg: figSupersat, alt: altSupersat, text: q('Nước đường quá bão hoà khi nguội tách đường thành tinh thể.', 'Cooled supersaturated syrup separates excess sugar into crystals.') },
          { svg: figStillVsStir, alt: altStillVsStir, text: q('Để yên, nguội chậm tạo tinh thể to; khuấy tạo hạt vụn.', 'Still slow cooling grows big crystals; stirring makes fine grains.') },
          { svg: figSucrose, alt: altSucrose, text: q('Đường phèn và đường cát cùng là sucrose (C₁₂H₂₂O₁₁).', 'Rock sugar and granulated sugar are both sucrose (C₁₂H₂₂O₁₁).') }
        ],
        links: [
          { lesson: 'c8-solutions', note: q('Bài này mở rộng bài Dung dịch và nồng độ: độ tan của đường thay đổi mạnh theo nhiệt độ nên nguội đi thì đường thừa kết tinh.', 'This extends Solutions and Concentration: sugar solubility drops strongly on cooling, so excess sugar crystallises out.') },
          { lesson: 'c8-reactions', note: q('Đường cát tan rồi kết tinh thành đường phèn không tạo chất mới; cả hai đều là sucrose nên đây là biến đổi vật lí.', 'Dissolving granulated sugar and crystallising rock sugar forms no new substance; both are sucrose, so it is a physical change.') }
        ]
      },
      practice: {
        questions: [
          mc('c8rs-p1', 'connect',
            q('Giả sử 100 g nước tan tối đa 360 g đường ở 80 °C và 200 g ở 20 °C (bài Dung dịch). Hoà 300 g đường vào phần nước nóng ấy rồi để nguội. Mô tả nào đúng?',
              'Suppose 100 g of water dissolves at most 360 g of sugar at 80 °C and 200 g at 20 °C (Solutions). Dissolve 300 g of sugar in that hot water, then cool it. Which fits?'),
            [
              [q('Lúc nóng đã quá bão hoà, lúc nguội lại vừa đủ tan hết', 'Supersaturated when hot, and just dissolved when cool'),
                q('Ở 80 °C nước giữ được tới 360 g; cho 300 g đã vượt mức tối đa chưa?', 'At 80 °C the water holds up to 360 g; does 300 g exceed that limit?')],
              [q('Lúc nóng chưa bão hoà, lúc nguội thừa đường dễ kết tinh', 'Unsaturated when hot, holding excess sugar when cool'),
                q('300 g nhỏ hơn 360 g nên lúc nóng chưa bão hoà, nhưng lớn hơn 200 g nên khi nguội bị thừa đường.', '300 g is under 360 g when hot (unsaturated), yet over 200 g when cool, leaving excess sugar.'), true],
              [q('Lúc nóng và lúc nguội đều chưa bão hoà vì đường tan hết', 'Unsaturated both hot and cool as all sugar dissolved'),
                q('Khi hạ xuống 20 °C, nước chỉ giữ tối đa 200 g đường. So 300 g với 200 g xem sao?', 'At 20 °C the water holds at most 200 g. How does 300 g compare with 200 g?')],
              [q('Lúc nóng bão hoà vừa đủ, lúc nguội vẫn hoà tan thêm được', 'Just saturated when hot, able to dissolve more when cool'),
                q('Nước nguội đi thì độ tan của đường tăng lên hay giảm đi so với lúc 80 °C?', 'Does cooling make sugar solubility rise or fall compared with 80 °C?')]
            ],
            q('Ở 80 °C, 300 g nhỏ hơn mức tối đa 360 g nên dung dịch chưa bão hoà. Khi nguội tới 20 °C, mức giữ được chỉ còn 200 g nên dung dịch thừa đường và dễ tách thành tinh thể.',
              'At 80 °C, 300 g is below the 360 g limit, so the solution is unsaturated. Cooled to 20 °C, water holds only 200 g, leaving excess sugar ready to crystallise.'),
            { svg: figP1, alt: q('Hai khung trung tính: bên trái ở 80 °C có 300 trên 360 g; bên phải nguội tới 20 °C có 300 trên 200 g kèm dấu hỏi.', 'Two neutral frames: 300 out of 360 g at 80 °C on the left; cooled to 20 °C with 300 out of 200 g and a question mark on the right.') }),
          mc('c8rs-p2', 'find-error',
            q('Bạn Tú nói: “Đường phèn giống muối ở ruộng muối, phải phơi cho nước bay hơi hết mới có tinh thể.” Bạn Tú nhầm ở chỗ nào?',
              'Tu says: “Rock sugar works like a salt field—all the water must evaporate away before crystals can form.” Where is Tu wrong?'),
            [
              [q('Đường không kết tinh được trong nước mà phải nấu khô trên chảo', 'Sugar cannot crystallise in water and must be cooked dry'),
                q('Ở lò đường phèn, tinh thể vẫn mọc ngay trong thùng nước đường chứ đâu cần nấu khô trên chảo.', 'In rock sugar tubs, crystals grow right inside liquid syrup rather than in a dry pan.')],
              [q('Nước đường chỉ tạo tinh thể khi đun sôi sùng sục trên lửa lớn', 'Syrup only grows crystals while boiling hard over high heat'),
                q('Lúc đang sôi, nước đường rất nóng nên độ tan của đường rất lớn; khi đó đường dễ tan thêm hay dễ kết tinh?', 'Boiling syrup is very hot, so sugar solubility is very high; does sugar then tend to dissolve or crystallise?')],
              [q('Ruộng muối cũng không cần bay hơi nước mà chỉ chờ nước biển nguội', 'Salt fields do not need evaporation either, only cool sea water'),
                q('Trên ruộng muối, người ta phơi nước biển dưới nắng gió để nước bay hơi dần. Vậy Tú nhầm ở bên nào?', 'Salt fields dry seawater in sun and wind to evaporate water. Which side did Tu get wrong?')],
              [q('Đường phèn tách hạt chủ yếu khi nguội dần, không cần cạn nước', 'Rock sugar mainly crystallises on cooling without drying out'),
                q('Nước đường đặc nguội đi thì độ tan giảm mạnh, phần đường thừa kết tinh còn nước vẫn ở trong mật.', 'Cooling thick syrup drops solubility sharply, so excess sugar crystallises while water stays in syrup.'), true]
            ],
            q('Ở ruộng muối, nước biển bay hơi dưới nắng mới làm muối tách ra. Với đường phèn, tinh thể tách ra chủ yếu do nước đường đặc nguội dần làm giảm độ tan, trong khi nước vẫn còn lại trong mật lỏng.',
              'Salt fields rely on sun evaporation to separate salt. Rock sugar crystallises mainly because cooling lowers sugar solubility sharply, while the water remains behind in liquid syrup.'),
            { svg: figP2, alt: q('Ba khung trung tính: ruộng muối bốc hơi dưới nắng, thùng đường phèn đậy kín và ô dấu hỏi hỏi Tú nhầm ở đâu.', 'Three neutral frames: an evaporating salt pan, a sealed rock-sugar tub, and a question mark box asking where Tu is wrong.') }),
          mc('c8rs-p3', 'what-if',
            q('Giả sử thợ nấu chưa tới nên nước đường còn loãng, lúc nguội vẫn chưa bão hoà. Đổ vào thùng có vỉ chỉ, đậy kín và để yên 7 ngày thì sao?',
              'Suppose the syrup was undercooked and stayed thin, still unsaturated even after cooling. Poured into a sealed threaded tub and left still for 7 days, what happens?'),
            [
              [q('Vẫn mọc cục đường phèn to nhưng có màu vàng sẫm hơn', 'Big rock sugar lumps still grow, only darker yellow'),
                q('Dung dịch chưa bão hoà nghĩa là nước nguội vẫn giữ gọn toàn bộ đường đang tan; có đường thừa để tách ra không?', 'Unsaturated means cool water easily holds all dissolved sugar; is there any excess sugar left to separate?')],
              [q('Tạo ra rất nhiều hạt đường vụn lắng kín dưới đáy thùng', 'Countless tiny sugar grains settle across the tub floor'),
                q('Tinh thể vụn chỉ tách ra khi nước đường quá bão hoà. Lúc này dung dịch đã vượt mức bão hoà chưa?', 'Fine crystals form only when syrup is supersaturated. Has this thin syrup passed saturation yet?')],
              [q('Không có tinh thể bám lên chỉ vì chưa có đường thừa', 'No crystals grow on the threads with no excess sugar'),
                q('Khi nguội mà nước vẫn chưa bão hoà thì mọi hạt đường vẫn tan yên trong nước, không tách ra bám chỉ.', 'Because the cool syrup stays unsaturated, all sugar stays dissolved and nothing crystallises on the threads.'), true],
              [q('Sợi chỉ hút hết nước khiến phần đường đóng thành mảng', 'The threads soak up the water so sugar forms a slab'),
                q('Vài sợi chỉ mảnh trong cả thùng nước đường có thấm hết được hàng chục lít nước không?', 'Can a few thin threads soak up an entire tub of liquid syrup?')]
            ],
            q('Muốn đường tách ra bám lên chỉ, nước đường khi nguội phải vượt mức bão hoà. Nếu nấu chưa tới và thùng đậy kín nên nước không bay hơi, dung dịch nguội vẫn chưa bão hoà nên không có tinh thể bám chỉ.',
              'For crystals to grow on threads, cooled syrup must exceed saturation. Undercooked syrup in a sealed tub stays unsaturated when cool, so no crystals form on the threads.'),
            { svg: figP3, alt: q('Ba khung trung tính: cốc nước đường loãng, thùng đậy kín có sợi chỉ và ô dấu hỏi hỏi sau 7 ngày ra sao.', 'Three neutral frames: a beaker of thin syrup, a sealed threaded tub, and a question mark box asking what happens after 7 days.') }),
          {
            id: 'c8rs-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử 500 g nước nóng hoà tan 1 800 g đường rồi nguội tới 20 °C, không bay hơi; ở đó 100 g nước giữ 200 g đường. Thu được nhiều nhất bao nhiêu gam tinh thể?',
              'Suppose 500 g of hot water dissolves 1,800 g of sugar and cools to 20 °C without evaporating, where 100 g of water holds 200 g of sugar. At most how many grams of crystals form?'),
            figure: { svg: figP4, alt: q('Thùng nước đường bên cạnh hai khung ghi 1 800 g trong 500 g và 20 °C: 200 trên 100 g; bên dưới hỏi nhiều nhất bao nhiêu gam tinh thể.', 'A syrup tub beside two boxes reading 1,800 g in 500 g and 20 °C: 200 per 100 g; below asks at most how many grams of crystals form.') },
            answer: 800, tolerance: 0.5, unit: q('g', 'g'),
            commonErrors: [
              { value: 1600, feedback: q('Con chỉ trừ 200 g cho 100 g nước thôi. Thùng này có tới 500 g nước, vậy phần nước ấy giữ được bao nhiêu gam đường?', 'You only subtracted 200 g for 100 g of water. With 500 g of water in the tub, how much sugar stays dissolved?') },
              { value: 1000, feedback: q('1 000 g là lượng đường vẫn còn tan trong 500 g nước ở 20 °C. Vậy phần đường thừa tách ra thành tinh thể là bao nhiêu?', '1,000 g is the sugar still dissolved in 500 g of water at 20 °C. How much excess separates as crystals?') },
              { value: 1300, feedback: q('Con lấy khối lượng đường trừ thẳng khối lượng nước rồi. Con cần tìm lượng đường còn tan trong 500 g nước ở 20 °C trước nhé.', 'You subtracted the water mass directly from the sugar mass. First find how much sugar stays dissolved in 500 g of water at 20 °C.') }
            ],
            wrongFeedback: q('Con đã tính xem 500 g nước ở 20 °C còn giữ được bao nhiêu gam đường tan trước khi trừ khỏi lượng ban đầu chưa?', 'Have you found how many grams of sugar 500 g of water still holds at 20 °C before subtracting from the starting sugar?'),
            hint: q('500 g nước gấp mấy lần 100 g nước, nên ở 20 °C lượng nước ấy còn giữ lại bao nhiêu gam đường?', 'How many times 100 g is 500 g of water, so how much sugar stays dissolved at 20 °C?'),
            explain: q('Ở 20 °C, 500 g nước còn giữ được 500 : 100 · 200 = 1 000 g đường tan. Phần đường thừa tách ra nhiều nhất là 1 800 − 1 000 = 800 g.',
              'At 20 °C, 500 g of water still holds 500 / 100 · 200 = 1,000 g of dissolved sugar. At most 1,800 − 1,000 = 800 g crystallises out.')
          },
          {
            id: 'c8rs-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm bước nấu một mẻ đường phèn thủ công theo đúng thứ tự từ lúc bắt đầu tới khi thu tinh thể.',
              'Put these five traditional rock-sugar steps in the right order, from start to harvesting the crystals.'),
            figure: { svg: figP5, alt: q('Năm ô đánh số 1, 2, 3, 4, 5 nối mũi tên, phía trên ô 1 là đống đường cát và trên ô 5 là tinh thể đường phèn.', 'Five boxes numbered 1, 2, 3, 4, 5 joined by arrows, with granulated sugar above box 1 and a rock sugar crystal above box 5.') },
            items: [
              { text: q('Hoà đường cát vào nước trong chảo rồi đun sôi', 'Dissolve granulated sugar in water and bring to a boil') },
              { text: q('Cho trứng, ít nước vôi trong rồi vớt bọt bẩn và lọc', 'Add egg and a little limewater, skim dirty foam, and strain') },
              { text: q('Nhỏ thử thấy giọt dính lại, đổ vào thùng có vỉ chỉ', 'Drop-test until syrup holds, then pour into a threaded tub') },
              { text: q('Đặt thùng chỗ bằng phẳng và để yên suốt nhiều ngày', 'Keep the tub on a level spot, completely still for days') },
              { text: q('Nghiêng thùng đổ phần mật lỏng rồi lấy tinh thể phơi', 'Tilt the tub to pour off syrup and dry the crystals') }
            ],
            wrongFeedback: q('Con thử xem từng cặp việc: việc trước đã làm xong điều kiện mà việc ngay sau cần chưa?', 'Check each pair of steps: does the earlier step finish what the next step needs?'),
            hint: q('Chưa lọc sạch bọt và nhỏ thử độ đặc thì đã đổ vào thùng có vỉ chỉ để yên được chưa?', 'Would you pour syrup into the threaded tub before skimming, straining, and drop-testing it?'),
            explain: q('Phải hoà đường đun sôi rồi mới cho trứng, ít nước vôi trong để vớt bọt bẩn và lọc. Nhỏ thử đạt độ đặc mới đổ vào thùng có vỉ chỉ, để yên nhiều ngày cho kết tinh, rồi nghiêng đổ mật lấy tinh thể phơi.',
              'First dissolve and boil the sugar, then clarify with egg and a little limewater, skim foam, and strain. Once drop-tested ready, pour into a threaded tub, leave still for days, then pour off syrup and dry the crystals.')
          },
          mc('c8rs-p6', 'real-world',
            q('Bảng ghi 4 mẻ giả sử đổ vào thùng, khi ở nhiệt độ phòng 100 g nước giữ 200 g đường. Mẻ nào dễ cho tinh thể to bám trên chỉ nhất?',
              'The table shows 4 made-up batches poured into tubs, where 100 g of water holds 200 g of sugar at room temperature. Which batch most easily grows big crystals on threads?'),
            [
              [q('Mẻ A vì nước đường loãng hơn nên tinh thể sẽ trong hơn', 'Batch A because thinner syrup grows clearer crystals'),
                q('Ở nhiệt độ phòng nước giữ được tới 200 g đường. Mẻ A chỉ có 180 g thì có dư đường để kết tinh không?', 'At room temperature water holds 200 g of sugar. With only 180 g, does Batch A have any excess sugar?')],
              [q('Mẻ B vì thừa đường, có vỉ chỉ bám và không bị xê dịch', 'Batch B for excess sugar, threads, and zero shaking'),
                q('320 g vượt xa mức 200 g, có sợi chỉ làm chỗ bắt đầu và 0 lần xê dịch giúp tinh thể lớn đều trên chỉ.', '320 g exceeds 200 g, threads give starting spots, and zero moves let big crystals grow steadily on them.'), true],
              [q('Mẻ C vì xê dịch 6 lần giúp hạt đường bám lên chỉ nhanh', 'Batch C because 6 moves make sugar stick faster'),
                q('Xê dịch thùng tới 6 lần sẽ tạo thêm rất nhiều chỗ bắt đầu mới. Khi đó tinh thể to lên hay nhỏ vụn?', 'Moving the tub 6 times sparks many extra starting spots. Do the crystals grow large or tiny?')],
              [q('Mẻ D vì không vướng sợi chỉ nên cục đường sạch và to', 'Batch D because no threads means cleaner big lumps'),
                q('Không đặt sợi chỉ thì đường có bám thành cụm trên chỉ được như đề hỏi không?', 'Without threads in the tub, can crystals grow along threads as the question asks?')]
            ],
            q('Mẻ A (180 g) chưa vượt mức 200 g nên không kết tinh; mẻ C bị xê dịch 6 lần dễ sinh hạt vụn; mẻ D không có sợi chỉ. Chỉ mẻ B đủ đường thừa (320 g), có chỉ và để yên hoàn toàn.',
              'Batch A (180 g) stays below 200 g so nothing crystallises; Batch C moved 6 times makes fine grains; Batch D lacks threads. Only Batch B has excess sugar (320 g), threads, and zero movement.'),
            { svg: figP6, alt: q('Bảng bốn mẻ: A 180 g, có chỉ, 0 lần xê dịch; B 320 g, có chỉ, 0 lần; C 320 g, có chỉ, 6 lần; D 320 g, không chỉ, 0 lần.', 'Table of four batches: A 180 g, thread yes, 0 moves; B 320 g, thread yes, 0 moves; C 320 g, thread yes, 6 moves; D 320 g, thread no, 0 moves.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống thực tế quanh nước đường ở bếp và cách nhìn đúng về đường phèn. Các tình huống và tên người đều là giả sử.',
          'Three everyday situations around kitchen syrup and rock sugar. All situations and names are made up.'),
        questions: [
          mc('c8rs-a1', 'explain',
            q('Giả sử nhà con nấu một lọ nước đường thật đặc, đậy nắp rồi cất tủ lạnh. Hôm sau thấy đáy lọ có nhiều hạt trong, cứng. Vì sao có các hạt đó?',
              'Suppose your family cooks a jar of very thick syrup, closes the lid, and chills it in the fridge. Next day, clear hard grains sit at the bottom. Why did they form?'),
            [
              [q('Lạnh đi, nước giữ được ít đường nên phần dư tách hạt', 'Cold water holds less sugar, so excess turns to grains'),
                q('Độ tan của đường giảm khi lạnh đi, khiến phần đường vượt mức bão hoà tách ra thành tinh thể dưới đáy.', 'Sugar solubility drops in the cold, so the excess beyond saturation crystallises at the bottom.'), true],
              [q('Nước trong lọ đóng băng thành hạt đá nhỏ lắng xuống đáy', 'Water in the jar froze into small ice chips at the bottom'),
                q('Ngăn mát tủ lạnh có làm nước đóng băng không, và nước đá thì nổi lên trên hay chìm xuống đáy lọ?', 'Does the fridge chill compartment freeze water, and would ice float at the top or sink to the bottom?')],
              [q('Nước bay hơi hết qua nắp kín để lại lớp đường cứng', 'Water escaped through the closed lid leaving sugar'),
                q('Lọ đã đậy kín nắp và để trong tủ lạnh mát, nên lượng nước bay hơi gần như không đáng kể.', 'The jar was closed inside a cool fridge, so almost no water evaporated away.')],
              [q('Đường để qua đêm biến thành chất rắn khác không tan', 'Overnight the sugar turned into a new solid inside'),
                q('Nếu làm ấm lại nước đường, các hạt trong ấy có tan trở lại thành nước ngọt không?', 'If you gently warm that syrup again, do those clear grains dissolve back into sweet liquid?')]
            ],
            q('Khi cho lọ nước đường đặc vào tủ lạnh, nhiệt độ giảm khiến độ tan của đường giảm theo. Phần đường thừa mà nước lạnh không giữ được tách ra thành các tinh thể cứng dưới đáy lọ.',
              'Chilling thick syrup in the fridge lowers sugar solubility. The excess sugar that cold water can no longer hold separates into hard crystals at the bottom of the jar.'),
            { svg: figA1, alt: q('Ba khung trung tính: lọ nước đường có hạt cứng dưới đáy, chiếc tủ lạnh và ô dấu hỏi hỏi vì sao có hạt.', 'Three neutral frames: a syrup jar with grains at the bottom, a fridge, and a question mark box asking why the grains formed.') }),
          mc('c8rs-a2', 'real-world',
            q('Giả sử lọ nước đường để tủ lạnh đã lợn cợn hạt đường dưới đáy và nhà con muốn dùng lại cho mịn. Cách nào đúng và an toàn nhất?',
              'Suppose a chilled jar of syrup has grainy sugar crystals at the bottom and your family wants it smooth again. Which way is right and safest?'),
            [
              [q('Đổ thêm một thìa đường cát vào lọ rồi lắc mạnh tay', 'Pour in another spoon of sugar and shake it hard'),
                q('Nước đường đang thừa đường rồi; cho thêm đường có làm các hạt dưới đáy tan bớt được không?', 'The syrup already has excess sugar; can adding even more sugar help the grains dissolve?')],
              [q('Vặn nắp lọ thật chặt rồi đặt thẳng lên bếp đun sôi', 'Tighten the lid firmly and boil it straight on a stove'),
                q('Đun nóng lọ kín dễ tăng áp suất làm nổ nắp, còn đun thẳng lọ thuỷ tinh trên lửa dễ nứt vỡ, gây bỏng.', 'Heating a sealed jar builds dangerous pressure, and direct stove heat can crack glass and cause burns.')],
              [q('Chuyển lọ lên ngăn đá vài giờ cho các hạt tự nhỏ lại', 'Move the jar into the freezer so the grains shrink'),
                q('Lạnh hơn nữa thì độ tan của đường giảm thêm hay tăng lên?', 'Does making the syrup even colder lower or raise sugar solubility?')],
              [q('Nhờ người lớn đặt lọ mở nắp vào nước ấm, khuấy tan', 'Ask an adult to open it in warm water and stir well'),
                q('Nước ấm làm tăng độ tan giúp hạt đường tan mịn trở lại; mở nắp và nhờ người lớn giúp giữ an toàn.', 'Warm water raises solubility so the grains dissolve smoothly; an open lid and adult help keep it safe.'), true]
            ],
            q('Làm ấm lọ nước đường giúp tăng độ tan để các hạt đường tan hết và mịn trở lại. Mở nắp và đặt vào nước ấm nhờ người lớn làm tránh nứt lọ, tránh tăng áp suất và tránh bỏng.',
              'Warming the jar raises solubility so the crystals dissolve smoothly again. Opening the lid and letting an adult place the jar in warm water prevents pressure buildup, cracked glass, and burns.'),
            { svg: figA2, alt: q('Lọ nước đường có hạt lợn cợn dưới đáy chỉ mũi tên sang ô dấu hỏi hỏi cách làm mịn an toàn.', 'A syrup jar with grainy crystals at the bottom points to a question mark box asking the safe way to make it smooth.') }),
          {
            id: 'c8rs-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn Minh nói: “Đường phèn là chất khác hẳn đường cát nên ăn bao nhiêu cũng được.” Con trả lời bạn Minh thế nào?',
              'Minh says: “Rock sugar is a totally different substance from granulated sugar, so you can eat as much as you like.” How do you reply to Minh?'),
            figure: { svg: figA3, alt: q('Ba khung trung tính: đống đường cát trắng, cục tinh thể đường phèn và ô dấu hỏi hỏi trả lời Minh thế nào.', 'Three neutral frames: granulated sugar, a rock sugar crystal, and a question mark box asking how to reply to Minh.') },
            points: [
              q('Đường phèn và đường cát gần như cùng một chất là sucrose (C₁₂H₂₂O₁₁).', 'Rock sugar and granulated sugar are nearly the same substance: sucrose (C₁₂H₂₂O₁₁).'),
              q('Hai loại chỉ khác cỡ tinh thể do kết tinh chậm; không có chất mới tạo thành.', 'They mainly differ in crystal size from slow crystallisation, with no new substance.'),
              q('Vì vẫn là đường nên con cần ăn vừa phải, không ăn quá nhiều.', 'Since it is still sugar, you should eat it in moderation, not as much as you like.')
            ],
            model: q('Minh ơi, đường phèn được nấu rồi kết tinh từ chính đường cát, cả hai gần như cùng một chất là sucrose (C₁₂H₂₂O₁₁). Quá trình kết tinh chỉ là biến đổi vật lí làm cục đường to hơn thôi. Vì vẫn là đường nên mình chỉ nên ăn vừa phải, đừng ăn quá nhiều nhé.',
              'Minh, rock sugar is cooked and crystallised straight from granulated sugar—both are almost the same substance, sucrose (C₁₂H₂₂O₁₁). Crystallisation is just a physical change that grows larger crystals. Since it is still sugar, we should eat it in moderation.'),
            explain: q('Câu trả lời tốt nêu được đường phèn và đường cát cùng là sucrose (kết tinh là biến đổi vật lí, chỉ khác cỡ tinh thể) và vì vẫn là đường nên cần ăn vừa phải.',
              'A strong reply notes that rock sugar and granulated sugar are both sucrose (crystallisation is a physical change differing in crystal size) and should be eaten in moderation.')
          }
        ],
        mission: q('Ở nhà (không đun nấu), con xin người lớn một cục đường phèn nhỏ và một thìa đường cát, quan sát bằng mắt thường hay kính lúp rồi vẽ lại hình các mặt. Sau đó lấy hai phần nặng gần bằng nhau, thả vào hai cốc nước nguội như nhau, khuấy cùng nhịp; ghi bên nào tan xong trước và viết một câu giải thích vì sao (gợi ý: so phần mặt chạm nước).',
          'At home (no cooking), ask an adult for a small rock sugar lump and a spoon of granulated sugar, look closely with your eyes or a magnifier, and sketch their faces. Then put two nearly equal masses into two identical cups of cool water, stir at the same pace, record which finishes dissolving first, and write one sentence why (hint: compare surface touching water).')
      },
      review: {
        cards: [
          { id: 'c8rs-r1', front: q('Vì sao nước đường nóng đặc khi để nguội lại tách ra tinh thể đường phèn?', 'Why does hot thick syrup separate out rock sugar crystals as it cools?'),
            back: q('Độ tan của đường tăng nhanh khi nóng (khoảng 487 g/100 g nước ở 100 °C) và giảm mạnh khi nguội (khoảng 200 g ở 20 °C). Nước nguội thành quá bão hoà nên phần đường thừa tách ra thành tinh thể.', 'Sugar solubility is high when hot (~487 g per 100 g water at 100 °C) and much lower when cool (~200 g at 20 °C). Cooling makes syrup supersaturated, so excess sugar crystallises out.') },
          { id: 'c8rs-r2', front: q('Vì sao thợ căng vỉ sợi chỉ trong thùng và để yên 7–12 ngày cho nguội chậm?', 'Why do makers stretch threads inside the tub and leave it still for 7–12 days to cool slowly?'),
            back: q('Sợi chỉ nhám và hạt đường nhỏ dính sẵn là chỗ bắt đầu để đường bám vào. Để yên, nguội chậm tạo ít chỗ bắt đầu nên mỗi tinh thể nhận nhiều đường và lớn to; khuấy hay lạnh gấp sinh nhiều hạt vụn.', 'Rough threads with tiny sugar grains give starting spots. Still, slow cooling creates few starting spots so each crystal grows large; stirring or rapid cooling makes many tiny grains.') },
          { id: 'c8rs-r3', front: q('Vì sao sau khi kết tinh vẫn còn mật lỏng rất ngọt, và cách này khác ruộng muối thế nào?', 'Why is sweet liquid syrup still left after crystallisation, and how does this differ from a salt field?'),
            back: q('Khi đường thừa đã bám hết, nước vẫn còn lại và giữ lượng đường ở mức bão hoà tạo thành mật lỏng. Khác ruộng muối phơi bay hơi gần hết nước, làm đường phèn tách tinh thể chủ yếu nhờ nguội đi.', 'Once excess sugar attaches, the water stays and holds sugar at saturation as liquid syrup. Unlike salt fields where water evaporates away, rock sugar crystallises mainly by cooling.') },
          { id: 'c8rs-r4', front: q('Đường phèn có phải chất khác đường cát không, và vì sao có đường phèn vàng?', 'Is rock sugar a different substance from granulated sugar, and why can rock sugar be yellow?'),
            back: q('Không. Cả hai gần như cùng một chất là sucrose (C₁₂H₂₂O₁₁); kết tinh là biến đổi vật lí, chỉ khác cỡ tinh thể. Đường phèn vàng là do nấu từ đường cát vàng.', 'No. Both are nearly the same substance, sucrose (C₁₂H₂₂O₁₁); crystallisation is a physical change differing in crystal size. Yellow rock sugar comes from cooking yellow granulated sugar.') },
          { id: 'c8rs-r5', front: q('Cần nhớ nguyên tắc an toàn nào quanh nước đường sôi và nước vôi trong?', 'What safety rules matter around boiling syrup and limewater?'),
            back: q('Nước đường sôi nóng hơn nước sôi và dính vào da nên gây bỏng rất nặng. Chỉ người lớn nấu và rót; không tự làm ở nhà một mình; không nếm nước vôi.', 'Boiling syrup is hotter than boiling water and sticks to skin, causing severe burns. Only adults cook and pour; never try alone at home; never taste limewater.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
