/* Lesson: c8-lime-mortar — Vữa vôi: sao để ngoài không khí lâu lại cứng như đá? /
 * Lime mortar: why does open air slowly turn it into stone?:
 * nhà cổ, đình chùa, kinh thành xưa xây bằng vữa vôi khi chưa có xi măng; vòng biến đổi từ đá vôi
 * hay vỏ hàu, vỏ sò (CaCO₃) nung ở khoảng 900 °C thành vôi sống (CaO) và khí CO₂; tôi vôi sống với
 * nước thành vôi tôi Ca(OH)₂ toả nhiều nhiệt; trộn cát và nước (xưa có nơi thêm mật mía, giấy bản)
 * thành vữa vôi; vữa mới trát chỉ se mặt vì bớt nước, cứng bền nhờ phản ứng Ca(OH)₂ + CO₂ → CaCO₃ + H₂O
 * quay về đúng chất của đá vôi; khí CO₂ ít và ngấm từ ngoài vào trong nên mặt ngoài cứng trước, lõi
 * cứng sau, càng sâu càng chậm (thợ ước mỗi tháng khoảng 1 mm; đo thật 5 mm sau 4 tuần, 8 mm sau 2 tháng;
 * tường dày có thể mất nhiều năm); cần chút nước và khí thoáng (khô kiệt thì bở thành bột, ngâm nước thì
 * không cứng); cát làm bộ khung giảm co nứt; xi măng cứng theo cách khác nhờ phản ứng với nước; an toàn
 * với vôi sống và vôi ướt (bài mở rộng của phần Acid, base, muối, KHTN 8).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-27; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Cơ quan Môi trường Lịch sử Scotland, Lime Mortars in Traditional Buildings, 2014,
 *   https://app-hes-pubs-prod-neu-01.azurewebsites.net/api/file/fd5154cc-7f81-451c-911a-a67b00f5d5d5 [trích]:
 *   nung trên 850 °C; tôi vôi toả nhiều nhiệt; vữa vôi cứng nhờ CO₂ và khô bớt; cần chút ẩm;
 *   không cứng khi ướt đẫm; nhiều chất kết dính quá thì co và nứt.
 * - RILEM TC 277-LHS 2021, https://link.springer.com/article/10.1617/s11527-021-01648-3 [trích]:
 *   phương trình Ca(OH)₂ + CO₂ → CaCO₃ + H₂O; vữa khô bớt rồi CO₂ mới vào được; cấu kiện dày có thể mất nhiều chục năm.
 * - RILEM TC 277-LHS 2022, https://link.springer.com/article/10.1617/s11527-022-02052-1 [trích]:
 *   đo được 8 mm sau 2 tháng, 5 mm sau 4 tuần; càng sâu càng chậm; trát lớp mỏng.
 * - Mike Wye, https://mikewye.co.uk/knowledge/how-to-guides/lime-pointing/ [trích]:
 *   ước chừng mỗi tháng cứng vào khoảng 1 mm.
 * - Ty-Mawr, https://www.lime.org.uk/knowledge-base/guidance-for-protecting-lime-work-all-year-round/ [trích]:
 *   giữ ẩm ít nhất 7 ngày, nếu không vữa khô rồi bở.
 * - Maurenbrecher 2004, https://doi.org/10.1061/(asce)1084-0680(2004)9:2(62) [trích]:
 *   vôi chưa phản ứng có thể bịt vết nứt nhỏ.
 * - Tạp chí Kiến trúc 28/10/2023,
 *   https://www.tapchikientruc.com.vn/chuyen-muc/vua-dap-hoa-van-trang-tri-theo-phuong-phap-truyen-thong-trong-di-tich-kien-truc-vung-dong-bang-bac-bo.html [trích]:
 *   nung 900–1 000 °C; vôi, giấy bản, mật mía.
 * - Báo Đà Nẵng 16/11/2025, https://baodanang.vn/nghe-nung-voi-xua-o-hoi-an-3310175.html [trích]:
 *   Hội An nung vôi từ vỏ hàu, sò, san hô.
 * - Tuổi Trẻ 03/04/2007,
 *   https://tuoitre.vn/trung-tu-di-tich-hue-bang-cong-nghe-vua-voi-truyen-thong-194563.htm [trích]:
 *   Huế dùng lại vữa vôi truyền thống để trùng tu.
 *
 * Lưu ý số liệu và phạm vi: vôi chưa tôi hết nở ra làm rộp tường và màng trắng trên nước vôi trong là
 * kiến thức hoá học phổ thông. Bài chỉ nói vữa vôi thường (vôi, cát, nước); mật mía chỉ nhắc là cách làm
 * xưa, không giải thích cơ chế. Mọi số liệu trong câu hỏi (14,8 kg, bảng bốn mảng tường 24/6/8 mm, quy tắc
 * giả sử 1 mm mỗi tháng) và các ca ở trò 1 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-lime-mortar/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, ellipse = D.ellipse, poly = D.poly,
    wallSection = D.wallSection, rock = D.rock, kiln = D.kiln, vat = D.vat, gasDot = D.gasDot;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    LINE = '#334155', SURF = '#0284c7', MIST = '#e0f2fe', SLATE = '#64748b',
    AMBER = '#d97706', ORANGE = '#ea580c', YELLOW = '#fde047',
    STONE = '#cbd5e1', STONE_LIGHT = '#e2e8f0', MORTAR_SOFT = '#fef3c7',
    MORTAR_HARD = '#94a3b8', BRICK = '#c2410c', BRICK_LIGHT = '#fed7aa',
    SAND = '#f59e0b', WATER = '#bae6fd';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mg|g|kg|mL|L|mm|cm|m|%|°C|giây|phút|giờ|ngày|tuần|tháng|năm|lần|viên|mảng|lớp)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (mg|g|kg|mL|L|mm|cm|m|%|°C|seconds?|minutes?|hours?|days?|weeks?|months?|years?|times?|blocks?|walls?|coats?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: old brick-and-lime wall + fresh trowel coat + ? ---------- */
  var figHook = card(
    rect(24, 34, 152, 122, '#ffffff', SLATE, 2.2, 10) +
    wallSection(46, 48, 106, 94, { hardFrac: 0.14 }) +
    go(186, 95, 224, 95, AMBER, 5) +
    rect(236, 34, 140, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(306, 108, '?', RED, 36) +
    lab(100, 198, 'vữa mới trát', 'fresh mortar', AMBER) +
    lab(300, 198, 'cứng tận lõi?', 'hard to core?', RED),
    240
  );

  /* ---------- learning chain 1: burn limestone -> slake & mix -> CO2 reaction -> full cycle ---------- */
  var figBurn = card(
    rock(64, 100, 34, STONE_LIGHT, LINE) +
    go(106, 100, 148, 100, ORANGE, 5) +
    kiln(156, 44, 88, 108) +
    go(252, 100, 294, 100, RED, 5) +
    rock(336, 104, 30, '#ffffff', SLATE) +
    same(200, 32, '900 °C', RED, 22) +
    lab(200, 198, 'nung đá vôi → CaO + CO₂', 'kiln heat → CaO + CO₂', ORANGE),
    240
  );

  var figSlakeMix = card(
    vat(32, 54, 114, 98, MIST, '#f8fafc') +
    rock(88, 122, 20, '#ffffff', LINE) +
    path('M68,46 Q62,32 70,22 M96,44 Q90,30 98,20 M116,48 Q112,34 120,24', RED, 2.8, ' stroke-linecap="round"') +
    go(162, 102, 214, 102, SURF, 5) +
    vat(230, 54, 132, 98, MORTAR_SOFT, '#f8fafc') +
    dot(266, 104, 3, SAND) + dot(292, 118, 3, SAND) + dot(322, 102, 3, SAND) + dot(280, 132, 3, SAND) + dot(314, 130, 3, SAND) +
    lab(100, 198, 'tôi vôi nóng', 'hot slaking', RED) +
    lab(300, 198, 'trộn với cát', 'mix with sand', AMBER),
    240
  );

  var figHardening = card(
    wallSection(36, 36, 124, 108, { hardFrac: 0.42 }) +
    gasDot(210, 62, 7) + gasDot(234, 88, 7) + gasDot(212, 116, 7) +
    go(204, 90, 168, 90, BLUE, 5) +
    rock(322, 92, 36, MORTAR_HARD, LINE) +
    go(254, 90, 280, 90, GREEN, 5) +
    same(200, 174, 'Ca(OH)₂ + CO₂ → CaCO₃ + H₂O', BLUE, 21) +
    lab(200, 216, 'vữa cứng dần nhờ khí CO₂', 'CO₂ turns mortar hard', GREEN),
    254
  );

  var figLimeCycle = card(
    rect(128, 16, 144, 42, STONE_LIGHT, LINE, 2, 10) +
    same(200, 44, 'CaCO₃', INK, 22) +
    go(122, 44, 72, 102, ORANGE, 4) +
    rect(16, 110, 116, 42, '#ffffff', RED, 2, 10) +
    same(74, 138, 'CaO', RED, 22) +
    go(140, 131, 232, 131, SURF, 4) +
    rect(240, 110, 144, 42, MORTAR_SOFT, BLUE, 2, 10) +
    same(312, 138, 'Ca(OH)₂', BLUE, 22) +
    go(326, 102, 278, 44, GREEN, 4) +
    lab(200, 198, 'một vòng đi rồi về đá vôi', 'a full circle back to stone', GREEN),
    240
  );

  /* ---------- learning chain 2 (BEFORE c2: ONLY moisture + open air, NO curing advice!) ---------- */
  var figOutsideIn = card(
    wallSection(40, 38, 142, 112, { hardFrac: 0.34 }) +
    gasDot(224, 62, 6) + gasDot(252, 92, 6) + gasDot(228, 122, 6) +
    go(216, 94, 188, 94, BLUE, 5) +
    wallSection(280, 38, 92, 112, { hardFrac: 0.68 }) +
    lab(100, 198, 'ngoài cứng', 'crust first', BLUE) +
    lab(300, 198, 'lõi chậm sau', 'core later', SLATE),
    240
  );

  var figNeedMoistureAir = card(
    rect(34, 38, 132, 112, MIST, SURF, 2, 12) +
    dot(82, 92, 16, WATER, SURF) + dot(118, 106, 12, WATER, SURF) +
    same(200, 102, '+', INK, 30) +
    rect(234, 38, 132, 112, '#f8fafc', BLUE, 2, 12) +
    gasDot(274, 78, 8) + gasDot(312, 108, 8) + gasDot(332, 74, 7) +
    lab(100, 198, 'cần chút ẩm', 'slight water', SURF) +
    lab(300, 198, 'cần khí CO₂', 'needs air CO₂', BLUE),
    240
  );

  var figTooDryWet = card(
    dot(54, 44, 15, YELLOW, ORANGE) +
    rect(36, 96, 128, 52, MORTAR_SOFT, AMBER, 2, 6) +
    dot(64, 136, 4, AMBER) + dot(86, 132, 4, SAND) + dot(108, 138, 4, AMBER) + dot(132, 130, 4, SAND) +
    path('M200,20 V162', '#cbd5e1', 2) +
    rect(224, 52, 152, 98, WATER, SURF, 2, 8) +
    wallSection(256, 66, 86, 76, { hardFrac: 0 }) +
    lab(100, 198, 'khô kiệt: bở', 'dry: crumbles', RED) +
    lab(300, 198, 'ngâm: mềm', 'wet: stays soft', BLUE),
    240
  );

  /* ---------- learning chain 3 (AFTER c2): depth rate -> thin coats & sand -> vs cement ---------- */
  var figDepthRate = card(
    lab(58, 48, '4 tuần', '4 wks', INK) +
    rect(116, 42, 80, 30, MORTAR_HARD, LINE, 2, 6, ' class="bar-4w"') +
    lab(264, 48, 'sâu 5 mm', '5 mm deep', BLUE) +
    lab(58, 120, '2 tháng', '2 mos', INK) +
    rect(116, 114, 128, 30, MORTAR_HARD, LINE, 2, 6, ' class="bar-2m"') +
    lab(314, 120, 'sâu 8 mm', '8 mm deep', GREEN) +
    lab(200, 198, 'vào sâu càng chậm dần', 'hardening slows deeper in', INK),
    240
  );

  var figSandThin = card(
    wallSection(34, 42, 68, 108, { hardFrac: 0.72 }) +
    wallSection(112, 42, 68, 108, { hardFrac: 0.72 }) +
    path('M200,20 V162', '#cbd5e1', 2) +
    rect(224, 42, 148, 108, MORTAR_SOFT, LINE, 2, 8) +
    dot(252, 68, 6, SAND, AMBER) + dot(296, 62, 7, SAND, AMBER) + dot(342, 72, 6, SAND, AMBER) +
    dot(266, 104, 7, SAND, AMBER) + dot(314, 102, 6, SAND, AMBER) + dot(348, 126, 6, SAND, AMBER) +
    dot(248, 132, 6, SAND, AMBER) + dot(292, 134, 7, SAND, AMBER) +
    lab(100, 198, 'trát lớp mỏng', 'thin coats', GREEN) +
    lab(300, 198, 'cát làm khung', 'sand frame', AMBER),
    240
  );

  var figVsCement = card(
    wallSection(36, 44, 108, 104, { hardFrac: 0.45 }) +
    gasDot(164, 76, 7) + gasDot(168, 112, 7) +
    path('M200,20 V162', '#cbd5e1', 2) +
    rect(236, 44, 100, 104, STONE, LINE, 2, 6) +
    dot(358, 78, 10, WATER, SURF) + dot(358, 114, 10, WATER, SURF) +
    lab(100, 198, 'vôi: cần CO₂', 'lime: CO₂', BLUE) +
    lab(300, 198, 'xi măng: nước', 'cement: water', SLATE),
    240
  );

  /* ---------- summary diagram ---------- */
  var figSummary = card(
    rock(58, 76, 26, STONE_LIGHT, LINE) +
    go(94, 76, 132, 76, ORANGE, 5) +
    wallSection(146, 30, 96, 92, { hardFrac: 0.42 }) +
    go(254, 76, 292, 76, GREEN, 5) +
    rock(336, 76, 28, MORTAR_HARD, LINE) +
    path('M20,138 H380', '#cbd5e1', 2) +
    path('M200,146 V268', '#cbd5e1', 2) +
    lab(100, 176, 'về lại CaCO₃', 'back to CaCO₃', GREEN) +
    lab(300, 176, 'vỏ → lõi sau', 'crust → core', BLUE) +
    lab(100, 234, 'cần ẩm, khí', 'damp & airy', SURF) +
    lab(300, 234, 'cát giảm nứt', 'less shrinkage', AMBER),
    276
  );

  /* ---------- question figures (NO answers shown, neutral frames!) ---------- */
  var figC1 = card(
    rect(14, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    rect(40, 74, 60, 56, MORTAR_HARD, LINE, 2, 6) +
    same(70, 58, 'A', INK, 22) +
    rect(144, 34, 112, 122, '#ffffff', SLATE, 2.2, 10) +
    rect(160, 72, 80, 66, '#f8fafc', LINE, 2, 4) +
    rect(176, 88, 48, 40, MORTAR_SOFT, LINE, 1.8, 4) +
    same(200, 58, 'B', INK, 22) +
    rect(274, 34, 112, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 108, '?', RED, 36) +
    lab(200, 198, 'sao chỉ viên A cứng?', 'why did only A harden?', BLUE),
    244
  );

  var figC2 = card(
    rect(22, 36, 156, 118, '#ffffff', SLATE, 2.2, 10) +
    dot(54, 62, 13, YELLOW, ORANGE) +
    wallSection(86, 56, 76, 86, { hardFrac: 0.05 }) +
    go(190, 96, 234, 96, SURF, 5) +
    rect(246, 36, 130, 118, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(311, 108, '?', RED, 36) +
    lab(200, 198, 'nắng gió mạnh: làm gì?', 'hot sun and wind: do what?', BLUE),
    240
  );

  var figP1 = card(
    rect(18, 36, 154, 118, '#ffffff', SLATE, 2.2, 10) +
    rock(94, 112, 30, MORTAR_HARD, LINE) +
    path('M94,48 V72', SURF, 3, ' stroke-linecap="round"') +
    dot(82, 82, 4, MIST, BLUE) + dot(104, 78, 5, MIST, BLUE) + dot(94, 68, 3.5, MIST, BLUE) +
    go(186, 95, 230, 95, SURF, 5) +
    rect(244, 36, 136, 118, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(312, 108, '?', RED, 36) +
    lab(200, 198, 'sủi bọt khí nói lên gì?', 'what do the bubbles show?', BLUE),
    244
  );

  var figP2 = card(
    rect(18, 38, 108, 114, '#ffffff', SLATE, 2.2, 10) +
    dot(46, 62, 11, YELLOW, ORANGE) +
    rock(74, 116, 22, '#a16207', LINE) +
    rect(144, 38, 108, 114, '#ffffff', SLATE, 2.2, 10) +
    wallSection(162, 56, 72, 82, { hardFrac: 0.3 }) +
    rect(270, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(326, 108, '?', RED, 36) +
    lab(200, 198, 'Phong nhầm ở chỗ nào?', 'where is Phong wrong?', RED),
    244
  );

  var figP3 = card(
    rect(18, 38, 108, 114, '#ffffff', SLATE, 2.2, 10) +
    rect(50, 54, 24, 84, BRICK_LIGHT, BRICK, 2, 2) +
    rect(74, 54, 18, 84, MORTAR_SOFT, LINE, 2, 2) +
    rect(144, 38, 108, 114, '#ffffff', SLATE, 2.2, 10) +
    rect(152, 54, 24, 84, BRICK_LIGHT, BRICK, 2, 2) +
    rect(176, 54, 72, 84, MORTAR_SOFT, LINE, 2, 2) +
    rect(270, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(326, 108, '?', RED, 36) +
    lab(200, 198, 'lớp dày gấp bốn thì sao?', 'four times thick: what next?', BLUE),
    244
  );

  var figP4 = card(
    rect(14, 24, 82, 118, '#f8fafc', SLATE, 2, 12) +
    wallSection(26, 40, 58, 86, { hardFrac: 0.25 }) +
    rect(106, 18, 280, 56, MIST, SURF, 2, 10) +
    lab(246, 41, '14,8 kg Ca(OH)₂', '14.8 kg Ca(OH)₂', BLUE) +
    rect(106, 86, 280, 56, '#f1f5f9', SLATE, 2, 10) +
    same(246, 122, '74 + 44 → 18 + ?', INK, 22) +
    lab(200, 188, 'Thu được ? kg CaCO₃', 'How many kg CaCO₃?', RED),
    230
  );

  var figP5 = card(
    rock(44, 36, 18, STONE_LIGHT, LINE) +
    wallSection(330, 16, 52, 42, { hardFrac: 0.65 }) +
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
    rect(6, 10, 44, 56, MIST, SURF, 2, 8) + lab(28, 33, 'Ô', 'ID', BLUE) +
    rect(54, 10, 72, 56, MIST, SURF, 2, 8) + lab(90, 33, 'Dày', 'Depth', BLUE) +
    rect(130, 10, 88, 56, MIST, SURF, 2, 8) + lab(174, 33, 'Tháng', 'Months', BLUE) +
    rect(222, 10, 172, 56, MIST, SURF, 2, 8) + lab(308, 33, 'Cách giữ', 'Curing', BLUE) +

    rect(6, 72, 44, 56, '#ffffff', SLATE, 2, 8, ' class="wall-row"') + same(28, 108, 'A', INK, 22) +
    rect(54, 72, 72, 56, '#ffffff', SLATE, 2, 8) + same(90, 108, '24', INK, 22) +
    rect(130, 72, 88, 56, '#ffffff', SLATE, 2, 8) + same(174, 108, '8', INK, 22) +
    rect(222, 72, 172, 56, '#ffffff', SLATE, 2, 8) + lab(308, 95, 'Che, sương', 'Shade, mist', INK) +

    rect(6, 134, 44, 56, '#ffffff', SLATE, 2, 8, ' class="wall-row"') + same(28, 170, 'B', INK, 22) +
    rect(54, 134, 72, 56, '#ffffff', SLATE, 2, 8) + same(90, 170, '6', INK, 22) +
    rect(130, 134, 88, 56, '#ffffff', SLATE, 2, 8) + same(174, 170, '8', INK, 22) +
    rect(222, 134, 172, 56, '#ffffff', SLATE, 2, 8) + lab(308, 157, 'Che, sương', 'Shade, mist', INK) +

    rect(6, 196, 44, 56, '#ffffff', SLATE, 2, 8, ' class="wall-row"') + same(28, 232, 'C', INK, 22) +
    rect(54, 196, 72, 56, '#ffffff', SLATE, 2, 8) + same(90, 232, '6', INK, 22) +
    rect(130, 196, 88, 56, '#ffffff', SLATE, 2, 8) + same(174, 232, '8', INK, 22) +
    rect(222, 196, 172, 56, '#ffffff', SLATE, 2, 8) + lab(308, 219, 'Phơi khô', 'Sun-baked', INK) +

    rect(6, 258, 44, 56, '#ffffff', SLATE, 2, 8, ' class="wall-row"') + same(28, 294, 'D', INK, 22) +
    rect(54, 258, 72, 56, '#ffffff', SLATE, 2, 8) + same(90, 294, '6', INK, 22) +
    rect(130, 258, 88, 56, '#ffffff', SLATE, 2, 8) + same(174, 294, '8', INK, 22) +
    rect(222, 258, 172, 56, '#ffffff', SLATE, 2, 8) + lab(308, 281, 'Bọc ni lông', 'Plastic wrap', INK) +

    lab(200, 346, 'Dày tính mm: mảng nào?', 'Depth in mm: which wall?', RED),
    386
  );

  var figA1 = card(
    rect(18, 38, 108, 114, '#ffffff', SLATE, 2.2, 10) +
    rect(34, 54, 76, 82, STONE_LIGHT, LINE, 2, 4) +
    path('M72,54 L66,86 L78,108 L70,136', RED, 2.4) +
    rect(144, 38, 108, 114, '#ffffff', SLATE, 2.2, 10) +
    rect(160, 54, 76, 82, STONE_LIGHT, LINE, 2, 4) +
    path('M198,54 L192,86 L204,108 L196,136', '#ffffff', 4.2, ' stroke-linecap="round"') +
    rect(270, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(326, 108, '?', RED, 36) +
    lab(200, 198, 'sao khe nứt tự liền?', 'why did the crack heal?', BLUE),
    244
  );

  var figA2 = card(
    rect(22, 36, 156, 118, '#ffffff', SLATE, 2.2, 10) +
    rect(46, 48, 108, 66, STONE_LIGHT, LINE, 2, 4) +
    rect(68, 86, 48, 28, BRICK_LIGHT, BRICK, 1.8, 2) +
    rect(30, 114, 140, 30, WATER, SURF, 1.8, 4) +
    go(190, 95, 234, 95, SURF, 5) +
    rect(246, 36, 132, 118, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(312, 108, '?', RED, 36) +
    lab(200, 198, 'sau ngập: trát lại sao?', 'after flood: how to patch?', RED),
    244
  );

  /* Neutral figure for a3: limestone -> kiln, then neutral ? (NO return arrow, NO answer shown!) */
  var figA3 = card(
    rect(18, 38, 108, 114, '#ffffff', SLATE, 2.2, 10) +
    rock(72, 96, 30, STONE_LIGHT, LINE) +
    rect(144, 38, 108, 114, '#ffffff', SLATE, 2.2, 10) +
    kiln(166, 52, 64, 84) +
    rect(270, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(326, 108, '?', RED, 36) +
    lab(200, 198, 'vôi có thành đá lại?', 'can lime turn to stone?', RED),
    244
  );

  var altLimeCycle = q('Sơ đồ vòng vôi: CaCO₃ qua lò nung thành CaO, gặp nước thành Ca(OH)₂ rồi gặp khí CO₂ quay lại CaCO₃.',
    'Lime cycle diagram: CaCO₃ burns to CaO, slakes with water to Ca(OH)₂, and returns with CO₂ to CaCO₃.');
  var altHardening = q('Mặt cắt tường vữa vôi có khí CO₂ đi từ ngoài vào làm mặt ngoài hoá cứng, kèm phương trình Ca(OH)₂ + CO₂ → CaCO₃ + H₂O.',
    'A mortar wall cross-section with CO₂ entering from outside to harden the outer layer, with Ca(OH)₂ + CO₂ → CaCO₃ + H₂O.');
  var altNeedMoistureAir = q('Hai khung nối dấu cộng: bên trái có giọt nước cần chút ẩm, bên phải có chấm khí CO₂ cần khí thoáng.',
    'Two frames joined by a plus sign: water drops on the left for slight moisture, CO₂ dots on the right for open air.');
  var altSandThin = q('Bên trái là hai lớp vữa mỏng đều đã cứng sâu; bên phải là khối vữa có nhiều hạt cát làm bộ khung.',
    'On the left, thin mortar coats hardened deep; on the right, a mortar block with sand grains forming a rigid frame.');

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
    id: 'c8-lime-mortar',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng hoá học lớp 8. Không xi măng, vữa vôi nhà cổ bền trăm năm nhờ điều gì?',
      'Grade 8 chemistry extension. With no cement, what keeps old lime-mortar walls standing for centuries?'),
    terms: [
      q('đá vôi (CaCO₃)', 'limestone (CaCO₃)'),
      q('vôi sống (CaO)', 'quicklime (CaO)'),
      q('vôi tôi (Ca(OH)₂)', 'slaked lime (Ca(OH)₂)'),
      q('vữa vôi', 'lime mortar'),
      q('lớp trát', 'plaster coat')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'KÊNH VTC14', verified: '2026-12-29', title: q('Nghề nung vôi', 'Burning limestone to make lime (Vietnamese)'), url: 'https://www.youtube.com/watch?v=fIDOWEzG4oU' },
      { kind: 'video', lang: 'en', source: 'Historic Environment Scotland', verified: '2026-12-29', title: q('Vữa vôi là gì? (tiếng Anh)', 'What is lime mortar?'), url: 'https://www.youtube.com/watch?v=zQSMELxba70' }
    ],
    steps: {
      hook: {
        scenario: q('Đình chùa, nhà cổ và kinh thành Huế xưa được xây, trát bằng vữa vôi trộn cát khi chưa có xi măng. Vữa mới trát chỉ se mặt sau vài hôm, rồi bền suốt hàng trăm năm.',
          'Old communal houses, ancient homes, and the Hue citadel were built with lime-and-sand mortar long before cement. Fresh mortar firms on the surface in days, then lasts for centuries.'),
        prompt: q('Theo con, một bức tường vữa vôi dày cỡ hai gang tay mất bao lâu để cứng hẳn vào tận lõi?',
          'How long do you guess a thick lime-mortar wall takes to harden all the way to its core?'),
        figure: { svg: figHook, alt: q('Mặt cắt tường mới trát vữa vôi chỉ mũi tên sang ô dấu hỏi hỏi mất bao lâu mới cứng tận lõi.',
          'A freshly plastered lime-mortar wall section points to a question mark box asking how long hardening to the core takes.') },
        options: [
          { text: q('Chỉ vài giờ nắng gắt cho tới khi mặt tường khô hẳn', 'Just a few sunny hours until the surface feels dry') },
          { text: q('Có thể mất nhiều năm, mặt ngoài cứng trước lõi sau', 'Possibly several years, setting from outside inward') },
          { text: q('Đúng một tuần, cả ngoài lẫn trong đều cứng cùng lúc', 'Exactly one week for outside and core to set together') }
        ],
        answer: 1,
        reveal: q('Tường vữa vôi dày có thể mất **nhiều năm** mới cứng tận lõi, vì mặt ngoài cứng trước, lõi cứng sau. Vữa mới trát chỉ mới se bề mặt khi bớt nước chứ chưa hoá đá ngay. Điều gì từ bên ngoài biến vữa vôi mềm thành lớp đá bền hàng trăm năm?',
          'A thick lime-mortar wall can take **several years** to harden to its core, setting from the outside in. Fresh mortar only firms up as surface water leaves, not turning to stone at once. What from outside turns soft lime mortar into centuries-old stone?')
      },
      explore: {
        intro: q('Mọi ca ở trò 1 đều là mô hình giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All cases in Game 1 are made-up models. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'c8-lime-mortar/lab',
        tasks: [
          { id: 'c8vv-t1', auto: true, text: q('Mở Cứng sâu hơn hay nông hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Hardens deeper or shallower? Get 4 cases right on the first guess.') },
          { id: 'c8vv-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue tell you? Get 4 cases right on the first guess.') },
          { id: 'c8vv-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, những thay đổi nào làm vữa cứng sâu hơn hay nông hơn, và thay đổi nào giữ nguyên?', 'Answer for yourself, then tick: in Game 1, which changes made mortar harden deeper or shallower, and which made no difference?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ đá vôi thành vữa, rồi trở về đá', 'From limestone to mortar, and back to stone'),
            items: [
              { svg: figBurn, alt: q('Đá vôi đưa qua lò nung 900 độ C tạo thành vôi sống CaO và khí CO₂.', 'Limestone passes through a 900 °C kiln to form quicklime CaO and CO₂ gas.'),
                text: q('Nung đá vôi hay vỏ hàu, sò ở khoảng 900 °C thì CaCO₃ tách thành vôi sống CaO và khí CO₂.', 'Heating limestone or oyster shells near 900 °C splits CaCO₃ into quicklime CaO and CO₂ gas.') },
              { svg: figSlakeMix, alt: q('Thùng vôi sống gặp nước bốc hơi nóng, mũi tên sang thùng trộn vôi tôi với cát và nước thành vữa.', 'A vat of quicklime steaming in water points to a vat mixing slaked lime with sand and water into mortar.'),
                text: q('Cho vôi sống vào nước thành vôi tôi Ca(OH)₂, toả rất nhiều nhiệt; trộn cát và nước thành vữa.', 'Quicklime in water forms slaked lime Ca(OH)₂ with intense heat; mixing in sand and water makes mortar.') },
              { svg: figHardening, alt: altHardening,
                text: q('Vữa mới trát chỉ se khi bớt nước; vữa cứng thật nhờ phản ứng Ca(OH)₂ + CO₂ → CaCO₃ + H₂O.', 'Fresh mortar only firms as water leaves; true hardening comes from Ca(OH)₂ + CO₂ → CaCO₃ + H₂O.') },
              { svg: figLimeCycle, alt: altLimeCycle,
                text: q('Chất tạo thành là calcium carbonate, đúng chất của đá vôi ban đầu, thành một vòng đi rồi về.', 'The product is calcium carbonate, the very substance of starting limestone, completing a full circle.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8vv-c1', 'explain',
              q('Giả sử hai viên vữa vôi ẩm như nhau. Viên A để chỗ thoáng, viên B trong hộp kín không có khí CO₂. Nhiều tháng sau chỉ viên A cứng. Vì sao?',
                'Suppose two equally damp lime-mortar blocks sit for months. Block A stays in open air, while B sits in a sealed CO₂-free box. Only A turns hard. Why?'),
              [
                [q('Chỉ viên A mất nước nhanh hơn nên tự hoá thành đá', 'Only block A dries out faster and turns into stone'),
                  q('Đề nói hai viên giữ ẩm như nhau. Vậy độ khô có giải thích được vì sao chỉ viên A cứng không?', 'Both blocks stay equally damp. So can dryness explain why only A turned hard?')],
                [q('Nắng gió ngoài trời làm hạt cát trong A chảy dính lại', 'Outdoor air melts the sand grains in A together'),
                  q('Hạt cát chỉ chảy ở lò rất nóng, gió mát ngoài trời có làm hạt cát chảy dính nhau được không?', 'Sand melts only in a fierce furnace; can cool outdoor air fuse sand grains together?')],
                [q('Vôi tôi ở viên A gặp CO₂ trong không khí tạo CaCO₃', 'Slaked lime in A meets air CO₂ to form solid CaCO₃'),
                  q('Viên A đón được khí CO₂ từ không khí nên vôi tôi chuyển dần thành calcium carbonate rắn chắc.', 'Block A meets CO₂ from open air, turning slaked lime into solid calcium carbonate.'), true],
                [q('Không khí mang bụi đá vôi từ xa tới phủ cứng viên A', 'Open air blows limestone dust onto block A to harden it'),
                  q('Bụi bay ngoài trời chỉ bám mỏng bên ngoài chứ có biến cả khối vữa bên trong thành đá được không?', 'Stray dust only settles lightly outside; could it turn the whole block inside into hard stone?')]
              ],
              q('Hai viên vữa có cùng thành phần và độ ẩm, chỉ khác việc tiếp xúc khí CO₂. Ở viên A, vôi tôi phản ứng với CO₂ ngoài trời tạo CaCO₃ rắn chắc, còn viên B thiếu CO₂ nên không cứng.',
                'Both blocks share the same mix and moisture, differing only in CO₂ access. In A, slaked lime reacts with open-air CO₂ into hard CaCO₃, while B lacks CO₂ and stays soft.'),
              { svg: figC1, alt: q('Ba khung trung tính: viên A để chỗ thoáng, viên B nằm trong hộp kín và ô dấu hỏi hỏi vì sao chỉ A cứng.', 'Three neutral frames: block A in open air, block B inside a sealed box, and a question mark box asking why only A hardened.') })
          },
          { type: 'callout', kind: 'myth', text: q('“Vôi tôi và đá vôi là hai thứ chẳng dính dáng nhau?” Sai. Nung đá vôi được vôi sống, tôi thành vôi tôi, gặp khí trời lại về CaCO₃.', '“Are slaked lime and limestone totally unrelated?” No. Burning limestone gives quicklime, slaking makes lime paste, and air turns it back to CaCO₃.') },
          {
            type: 'chain',
            title: q('Cần chút ẩm, cần khí thoáng và cứng từ ngoài vào', 'Slight moisture, open air, and outside-in hardening'),
            items: [
              { svg: figOutsideIn, alt: q('Mặt cắt tường vữa vôi có khí CO₂ chạm từ bên phải: lớp ngoài hoá cứng trước, phần lõi cứng chậm hơn.', 'A mortar wall cross-section with CO₂ arriving from the right: the outer face hardens first and the core lags behind.'),
                text: q('Khí CO₂ trong không khí ít và phải ngấm từ ngoài vào, nên mặt ngoài cứng trước, lõi cứng sau.', 'Air holds little CO₂ and it must seep inward, so the outer face sets before the core.') },
              { svg: figNeedMoistureAir, alt: altNeedMoistureAir,
                text: q('Phản ứng cần một ít nước để khí CO₂ tan vào, đồng thời cần khí thoáng đi tới mặt vữa.', 'The reaction needs a little water for CO₂ to dissolve, plus open air reaching the mortar face.') },
              { svg: figTooDryWet, alt: q('Bên trái là mảng vữa dưới nắng gắt khô kiệt bị bở thành bột; bên phải là mảng vữa ngâm ngập nước vẫn mềm.', 'On the left, mortar under harsh sun dries out into crumbly powder; on the right, submerged mortar stays soft.'),
                text: q('Mất hết nước quá sớm thì vữa bở thành bột; ngâm ngập nước thì khí khó ngấm nên không cứng.', 'Losing all water too soon leaves crumbly powder; under water, gas cannot seep in, so it stays soft.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8vv-c2', 'real-world',
              q('Giả sử thợ vừa trát xong một bức tường vữa vôi thì mấy ngày tới nắng gắt, gió mạnh. Thợ nên làm gì để vữa cứng chắc?',
                'Suppose masons just plastered a lime-mortar wall and the next few days bring fierce sun and strong wind. What should they do so it sets hard?'),
              [
                [q('Che nắng gió và phun sương giữ ẩm nhẹ vài ngày đầu', 'Shade it from sun and wind, misting gently for days'),
                  q('Che nắng gió và phun sương giữ lại ít nước cần thiết mà mặt tường vẫn đón được khí CO₂.', 'Shading and misting keep the slight moisture needed while open air still brings CO₂ to the wall.'), true],
                [q('Bật quạt lớn thổi mạnh suốt ngày cho mặt vữa khô hẳn', 'Blast large fans all day so the mortar dries right out'),
                  q('Quạt gió mạnh dưới nắng gắt làm vữa mất sạch nước rất nhanh. Không còn chút nước thì khí CO₂ tan vào đâu?', 'Strong fans in hot sun strip out all the water fast. Without slight moisture, where can CO₂ dissolve?')],
                [q('Dán kín màng ni lông sát mặt tường suốt mấy tháng', 'Seal plastic sheets tight on the wall for months'),
                  q('Bọc kín ni lông giữ được nước, nhưng khí CO₂ từ không khí bên ngoài có chạm tới vữa được nữa không?', 'Tight plastic traps water, yet can CO₂ from outside air still reach the mortar surface?')],
                [q('Trát chồng ngay thêm một lớp vữa thật dày cho kín', 'Plaster a very thick extra coat right away on top'),
                  q('Lớp mới ngoài cùng vẫn phơi nắng gió như cũ, còn lớp trong bị bịt sâu hơn và càng khó đón khí.', 'The new outer coat still faces the fierce sun and wind, while the inner layer is buried even deeper.')]
              ],
              q('Để vữa vôi phản ứng tạo CaCO₃, tường cần vừa còn chút ẩm vừa thoáng khí. Thợ che nắng gió và phun sương nhẹ vài ngày đầu để vữa không bị khô kiệt thành bột.',
                'To form CaCO₃, lime mortar needs both slight moisture and open air. Masons shade the wall from sun and wind and mist it gently for the first days so it does not dry into powder.'),
              { svg: figC2, alt: q('Bức tường vữa vôi mới trát dưới mặt trời chỉ mũi tên sang ô dấu hỏi hỏi thợ nên làm gì.', 'A freshly plastered lime-mortar wall under the sun points to a question mark box asking what masons should do.') })
          },
          {
            type: 'chain',
            title: q('Tốc độ cứng, vai trò của cát và khác với xi măng', 'Hardening pace, sand’s role, and cement'),
            items: [
              { svg: figDepthRate, alt: q('Hai thanh độ sâu hoá cứng đo thật: 5 mm sau 4 tuần và 8 mm sau 2 tháng, càng vào sâu càng chậm.', 'Two measured hardening-depth bars: 5 mm after 4 weeks and 8 mm after 2 months, slowing deeper in.'),
                text: q('Đo thật có nơi cứng 5 mm sau 4 tuần, 8 mm sau 2 tháng; càng vào sâu càng chậm.', 'Tests measured 5 mm after 4 weeks and 8 mm after 2 months; deeper in, hardening slows down.') },
              { svg: figSandThin, alt: altSandThin,
                text: q('Thợ trát từng lớp mỏng và giữ ẩm vài ngày; cát làm bộ khung giúp vữa ít co, ít nứt.', 'Masons lay thin coats and keep them damp for days; sand acts as a frame to limit shrinkage cracks.') },
              { svg: figVsCement, alt: q('Bên trái là vữa vôi cứng nhờ khí CO₂; bên phải là vữa xi măng cứng nhờ phản ứng với nước.', 'On the left, lime mortar hardens with CO₂; on the right, cement hardens by reacting with water.'),
                text: q('Xi măng cứng theo cách khác, nhờ phản ứng với nước, còn vữa vôi cần khí CO₂ từ không khí.', 'Cement hardens differently, by reacting with water, whereas lime mortar needs CO₂ gas from the air.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Huế dùng lại vữa vôi truyền thống để trùng tu di tích; xưa Hội An nung vỏ hàu, sò làm vôi, nhiều nơi còn trộn thêm mật mía, giấy bản.', 'Hue uses traditional lime mortar to restore heritage walls; Hoi An burned oyster and clam shells, and some builders added molasses and paper.') },
          { type: 'callout', kind: 'myth', text: q('“Vữa vôi và vữa xi măng cứng theo cùng một cách?” Không. Xi măng cứng nhờ phản ứng với nước, còn vữa vôi cứng nhờ gặp khí CO₂.', '“Do lime mortar and cement harden the same way?” No. Cement hardens by reacting with water, while lime mortar hardens with CO₂.') },
          { type: 'callout', kind: 'model', text: q('Tốc độ cứng ngoài đời thay đổi theo độ ẩm và gió; thợ ước mỗi tháng 1 mm chỉ là mức gần đúng. Mọi số trong câu hỏi đều là giả sử.', 'Real hardening speed varies with humidity and wind; 1 mm per month is only a rough guide. All numbers in the questions are made up.') },
          { type: 'callout', kind: 'warning', text: q('Vôi sống gặp nước nóng rực, vôi ướt ăn da, hại mắt: chỉ người lớn có bảo hộ mới làm. Dính vào xối thật nhiều nước sạch ngay, gọi người lớn.', 'Quicklime gets scalding hot in water, and wet lime burns skin and eyes: only protected adults handle it. If splashed, flush with lots of clean water at once and call an adult.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ tóm tắt: đá vôi thành vữa rồi cứng về lại CaCO₃; nhớ cứng từ ngoài vào trong, cần ẩm và khí, cát giảm co nứt.', 'Summary diagram: limestone becomes mortar and hardens back into CaCO₃; remember outside-in hardening, damp and airy curing, and sand reducing cracks.') },
        keyPoints: [
          { svg: figLimeCycle, alt: altLimeCycle, text: q('Đá vôi nung thành vôi sống, tôi với nước thành vôi tôi.', 'Limestone burns to quicklime, then slakes with water into slaked lime.') },
          { svg: figHardening, alt: altHardening, text: q('Vữa vôi cứng dần nhờ vôi tôi gặp CO₂ tạo lại CaCO₃.', 'Lime mortar hardens as slaked lime reacts with CO₂ back into CaCO₃.') },
          { svg: figNeedMoistureAir, alt: altNeedMoistureAir, text: q('Phản ứng cần chút ẩm và khí thoáng, cứng từ ngoài vào trong.', 'Hardening needs slight moisture and open air, working from outside in.') },
          { svg: figSandThin, alt: altSandThin, text: q('Cát giúp vữa ít co nứt; thợ trát lớp mỏng và giữ ẩm.', 'Sand limits shrinkage cracks; masons lay thin coats and keep them damp.') }
        ],
        links: [
          { lesson: 'c8-acids-bases', note: q('Vôi tôi Ca(OH)₂ là một base quen thuộc, ăn da và hại mắt nên chỉ người lớn có đồ bảo hộ mới dùng.', 'Slaked lime Ca(OH)₂ is a familiar base that harms skin and eyes, so only protected adults handle it.') },
          { lesson: 'c8-salts', note: q('Vữa vôi cứng lại thành calcium carbonate (CaCO₃), một muối không tan quen thuộc đã gặp ở bài Muối.', 'Hardened lime mortar turns back into calcium carbonate (CaCO₃), an insoluble salt seen in the Salts lesson.') }
        ]
      },
      practice: {
        questions: [
          mc('c8vv-p1', 'connect',
            q('Nối với bài Muối: giả sử thợ nhỏ vài giọt acid loãng lên mẩu vữa vôi trăm năm và thấy sủi bọt khí giống khi nhỏ lên đá vôi. Bọt khí ấy cho biết điều gì?',
              'Link to Salts: suppose a mason drops dilute acid onto a chip of century-old lime mortar and it fizzes like limestone. What do those bubbles tell you?'),
            [
              [q('Trong vữa còn nhiều vôi sống gặp nước đang sôi bọt', 'Quicklime left inside is boiling as it meets water'),
                q('Vữa đã trát cả trăm năm, vôi sống có tồn tại nổi tới tận bây giờ mà không tôi hết không?', 'That mortar is a century old; could quicklime survive all that time without slaking?')],
              [q('Vữa đã có muối carbonate CaCO₃, gặp acid sinh CO₂', 'Mortar holds carbonate CaCO₃, giving CO₂ with acid'),
                q('Muối carbonate như CaCO₃ phản ứng với acid tạo bọt khí CO₂, giống hệt phép thử trên đá vôi.', 'A carbonate salt like CaCO₃ reacts with acid to release CO₂ bubbles, just like limestone.'), true],
              [q('Hạt cát trong vữa tan nhanh trong acid và nhả khí', 'Sand grains in the mortar dissolve and release gas'),
                q('Hạt cát sạch nhỏ giọt acid loãng lên có sủi bọt khí mạnh như đá vôi không?', 'Does clean sand fizz with gas when you put a drop of dilute acid on it?')],
              [q('Không khí kẹt trong lỗ vữa bị nước đẩy trào ra ngoài', 'Air trapped in mortar pores gets pushed out by drops'),
                q('Nếu chỉ là không khí bị đẩy ra thì nhỏ nước lã lên mẩu vữa cũng phải sủi bọt mạnh y hệt chứ?', 'If it were only trapped air escaping, plain water drops would fizz just as strongly, wouldn’t they?')]
            ],
            q('Vữa vôi để lâu ngoài không khí đã tạo thành muối carbonate là CaCO₃. Khi gặp acid loãng, CaCO₃ phản ứng sinh bọt khí CO₂ giống như đá vôi. Chỉ người lớn có bảo hộ mới dùng acid.',
              'Aged lime mortar has turned into the carbonate salt CaCO₃. With dilute acid, CaCO₃ reacts to give off CO₂ bubbles just like limestone. Only protected adults handle acid.'),
            { svg: figP1, alt: q('Mẩu vữa vôi cổ có giọt acid loãng nhỏ lên và bọt khí bay ra, chỉ mũi tên sang ô dấu hỏi.', 'A chip of old lime mortar with dilute acid drops and rising bubbles points to a question mark box.') }),
          mc('c8vv-p2', 'find-error',
            q('Bạn Phong nói: “Vữa vôi cứng lại chỉ vì nước trong vữa bay hơi hết, giống hệt cục bùn đem phơi nắng.” Bạn Phong nhầm ở chỗ nào?',
              'Phong says: “Lime mortar hardens only because its water evaporates away, just like mud drying in the sun.” Where is Phong wrong?'),
            [
              [q('Bùn phơi nắng cũng sinh ra chất mới giống hệt như vữa vôi', 'Sun-dried mud also makes a new substance just like mortar'),
                q('Cục bùn phơi khô thả vào nước có rã lại thành bùn mềm không?', 'If you drop sun-dried mud back into water, does it crumble into soft mud again?')],
              [q('Nước trong vữa vôi không bao giờ bay hơi mà ở lại mãi bên trong', 'Water in lime mortar never evaporates and stays inside forever'),
                q('Vữa mới trát ướt mềm, vài hôm sau se mặt lại là vì một phần nước đã thoát bớt ra ngoài đấy.', 'Fresh mortar is wet and soft; it firms up in days partly because some water leaves it.')],
              [q('Vữa vôi phải phơi nắng thật gắt cho khô kiệt mới không bị bở', 'Lime mortar must bake bone-dry in hot sun so it will not crumble'),
                q('Con nhớ lại điều gì xảy ra khi vữa vôi mất sạch nước ngay từ ngày đầu dưới nắng gắt.', 'Recall what happens when lime mortar loses all its water on day one in fierce sun.')],
              [q('Vữa vôi cứng nhờ biến đổi hoá học với CO₂, không chỉ khô nước', 'Lime mortar sets by reacting with CO₂, not from drying alone'),
                q('Bớt nước chỉ giúp vữa se mặt; độ cứng bền như đá đến từ phản ứng giữa vôi tôi và khí CO₂ tạo CaCO₃.', 'Losing water only firms the surface; stone-like strength comes from slaked lime reacting with CO₂ to form CaCO₃.'), true]
            ],
            q('Bùn phơi nắng chỉ mất nước, gặp mưa lại rã mềm. Vữa vôi mới trát bớt nước để se mặt, nhưng muốn cứng bền thì vôi tôi phải phản ứng với khí CO₂ tạo chất mới CaCO₃.',
              'Sun-dried mud only loses water and softens in rain. Lime mortar loses some water to firm up, yet lasting hardness comes from slaked lime reacting with CO₂ to form new CaCO₃.'),
            { svg: figP2, alt: q('Ba khung trung tính: cục bùn phơi nắng, mảng tường vữa vôi và ô dấu hỏi hỏi bạn Phong nhầm ở đâu.', 'Three neutral frames: mud drying in the sun, a lime-mortar wall, and a question mark box asking where Phong is wrong.') }),
          mc('c8vv-p3', 'what-if',
            q('Giả sử thợ trát một lớp vữa vôi dày gấp bốn lần trong một lần duy nhất thay vì trát nhiều lớp mỏng. Sau ba tháng, lớp vữa ấy dễ ra sao?',
              'Suppose masons lay one lime-mortar coat four times thicker at once instead of several thin coats. After three months, what is likely inside?'),
            [
              [q('Cứng nhanh gấp bốn lần vì có nhiều vôi hơn ở cùng một chỗ', 'Hardens four times faster with more lime in one place'),
                q('Khí CO₂ phải đi từ mặt ngoài vào trong. Lớp càng dày thì khí vào tới lõi càng nhanh hay càng chậm?', 'CO₂ must seep in from outside. Does a thicker layer let gas reach the core faster or slower?')],
              [q('Lõi trong cứng trước, còn mặt ngoài giáp không khí lại mềm', 'The inner core hardens first while the outer face stays soft'),
                q('Chỗ nào tiếp xúc trực tiếp với khí CO₂ trong không khí trước: mặt ngoài hay phần lõi sâu?', 'Which part meets CO₂ in the air first: the outer face or the deep core?')],
              [q('Mặt ngoài đã cứng vỏ, nhưng lớp lõi bên trong vẫn còn mềm', 'The outer surface turns hard, yet the deep core stays soft'),
                q('Lớp ngoài gặp CO₂ trước nên cứng thành vỏ, làm khí ngấm vào lõi càng chậm và lõi còn mềm lâu.', 'The outer layer meets CO₂ first and forms a crust, slowing gas inward so the core stays soft.'), true],
              [q('Cả lớp dày lẫn lõi đều cứng hết ngay trong vài ngày đầu', 'Both outer face and core turn solid within the first days'),
                q('Mỗi tháng vữa chỉ cứng thêm vài milimét; một lớp quá dày có cứng xuyên suốt trong vài ngày được không?', 'Hardening moves inward only millimetres a month; could a very thick coat turn solid in days?')]
            ],
            q('Khí CO₂ phải ngấm từ mặt ngoài qua lớp vỏ đã cứng để vào trong. Trát một lớp quá dày khiến mặt ngoài cứng trước, bịt lối khí, nên sau ba tháng phần lõi bên trong vẫn còn mềm và dễ co nứt.',
              'CO₂ must diffuse inward through the hardened outer skin. Laying one overly thick coat lets the surface crust over first, blocking gas so after three months the core stays soft and prone to cracking.'),
            { svg: figP3, alt: q('Ba khung trung tính: lớp vữa mỏng, lớp vữa dày gấp bốn và ô dấu hỏi hỏi sau ba tháng ra sao.', 'Three neutral frames: a thin mortar coat, a coat four times thicker, and a question mark box asking what happens after three months.') }),
          {
            id: 'c8vv-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử mảng tường có 14,8 kg Ca(OH)₂ chuyển hết thành CaCO₃. Biết 74 g Ca(OH)₂ gặp 44 g CO₂ sinh 18 g nước, còn lại là CaCO₃. Thu được bao nhiêu kilôgam CaCO₃?',
              'Suppose a wall has 14.8 kg Ca(OH)₂ turning fully into CaCO₃. Given 74 g Ca(OH)₂ with 44 g CO₂ makes 18 g water and the rest CaCO₃, how many kilograms of CaCO₃ form?'),
            figure: { svg: figP4, alt: q('Mặt cắt mảng tường cạnh hai khung ghi 14,8 kg Ca(OH)₂ và tỉ lệ 74 cộng 44 tạo 18 và dấu hỏi; bên dưới hỏi thu được bao nhiêu kilôgam CaCO₃.', 'A wall section beside two boxes reading 14.8 kg Ca(OH)₂ and 74 plus 44 gives 18 plus a question mark; below asks how many kg of CaCO₃ form.') },
            answer: 20, tolerance: 0.1, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 14.8, feedback: q('14,8 kg là khối lượng Ca(OH)₂ ban đầu. Phản ứng nhận thêm khí CO₂ và nhả ra nước, nên khối lượng chất rắn tạo thành có giữ nguyên không?', '14.8 kg is the starting Ca(OH)₂ mass. The reaction takes in CO₂ and releases water, so does the solid mass stay unchanged?') },
              { value: 23.6, feedback: q('Con đã cộng thêm khí CO₂ nhưng quên trừ phần nước thoát ra. Cứ 74 g Ca(OH)₂ phản ứng thì còn lại bao nhiêu gam CaCO₃?', 'You added the CO₂ gas but forgot to subtract the water released. How many grams of CaCO₃ stay from 74 g of Ca(OH)₂?') },
              { value: 8.8, feedback: q('8,8 kg mới là khối lượng khí CO₂ tham gia phản ứng. Đề đang hỏi khối lượng CaCO₃ tạo thành cơ mà?', '8.8 kg is only the mass of CO₂ gas that reacted. Which product’s mass does the question ask for?') }
            ],
            wrongFeedback: q('Con đã tìm xem cứ 74 g Ca(OH)₂ phản ứng thì tạo ra bao nhiêu gam CaCO₃ trước khi nhân theo 14,8 kg chưa?', 'Have you found how many grams of CaCO₃ form from 74 g of Ca(OH)₂ before scaling to 14.8 kg?'),
            hint: q('Theo bảo toàn khối lượng, 74 g Ca(OH)₂ cộng 44 g CO₂ rồi trừ 18 g nước thì ra bao nhiêu gam CaCO₃?', 'By mass conservation, what mass of CaCO₃ comes from 74 g Ca(OH)₂ plus 44 g CO₂ minus 18 g water?'),
            explain: q('Theo bảo toàn khối lượng, cứ 74 g Ca(OH)₂ tạo ra 74 + 44 − 18 = 100 g CaCO₃. Với 14,8 kg Ca(OH)₂, thu được 14,8 : 74 · 100 = 20 kg CaCO₃.',
              'By mass conservation, 74 g of Ca(OH)₂ yields 74 + 44 − 18 = 100 g of CaCO₃. From 14.8 kg of Ca(OH)₂, we get 14.8 / 74 · 100 = 20 kg of CaCO₃.')
          },
          {
            id: 'c8vv-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm công đoạn làm và trát vữa vôi theo đúng thứ tự từ đá vôi ban đầu tới khi mặt tường cứng dần.',
              'Put these five lime-mortar steps in the right order, from raw limestone to the wall slowly hardening.'),
            figure: { svg: figP5, alt: q('Năm ô đánh số 1, 2, 3, 4, 5 nối mũi tên, phía trên ô 1 là cục đá vôi và trên ô 5 là mảng tường đã cứng.', 'Five boxes numbered 1, 2, 3, 4, 5 joined by arrows, with a limestone lump above box 1 and a hardened wall above box 5.') },
            items: [
              { text: q('Nung đá vôi trong lò nóng tạo thành vôi sống', 'Burn limestone in a hot kiln to make quicklime') },
              { text: q('Cho vôi sống vào nước để tôi thành vôi tôi', 'Add quicklime to water to slake it into lime paste') },
              { text: q('Trộn đều vôi tôi với cát và nước thành vữa', 'Mix slaked lime with sand and water into mortar') },
              { text: q('Trát từng lớp vữa mỏng lên bề mặt bức tường', 'Spread thin coats of mortar onto the wall surface') },
              { text: q('Vữa trên tường gặp khí CO₂ và cứng dần thành đá', 'Mortar on the wall meets CO₂ and hardens like stone') }
            ],
            wrongFeedback: q('Con xem từng cặp việc: việc đứng trước đã tạo ra thứ mà việc ngay sau cần chưa?', 'Check each pair of steps: does the earlier step produce what the next step needs?'),
            hint: q('Chưa có vôi sống thì đã tôi vôi được chưa, và chưa trộn thành vữa thì đã trát lên tường được chưa?', 'Can you slake lime before making quicklime, or spread mortar before mixing it?'),
            explain: q('Phải nung đá vôi thành vôi sống rồi mới tôi với nước thành vôi tôi. Có vôi tôi mới trộn với cát và nước thành vữa, trát lên tường, rồi vữa gặp khí CO₂ cứng dần thành đá.',
              'First burn limestone into quicklime, then slake it with water into slaked lime. Next mix with sand and water into mortar, spread it on the wall, and let CO₂ slowly harden it.')
          },
          mc('c8vv-p6', 'real-world',
            q('Bảng ghi bốn mảng tường vữa vôi thử (giả sử). Theo quy tắc giả sử, mỗi tháng vữa cứng vào thêm 1 mm nếu còn ẩm và gặp không khí. Mảng nào đã cứng hết cả lớp?',
              'The table lists four made-up lime-mortar walls. By a made-up rule, mortar hardens 1 mm inward per month if kept damp in open air. Which wall has hardened all the way through?'),
            [
              [q('Mảng A vì lớp vữa dày nhất nên chắc chắn nhất', 'Wall A because the thickest coat is the strongest'),
                q('Sau 8 tháng vữa mới cứng vào khoảng 8 mm. So 8 mm với lớp vữa dày 24 mm của mảng A xem đã tới lõi chưa?', 'After 8 months hardening reaches about 8 mm. Compare 8 mm with Wall A’s 24 mm coat—has it reached the core?')],
              [q('Mảng B vì đủ mỏng, còn ẩm và đón được không khí', 'Wall B as it is thin enough, damp, and open to air'),
                q('Mảng B giữ ẩm và thoáng khí trong 8 tháng nên đủ cứng xuyên qua lớp vữa mỏng 6 mm.', 'Wall B stayed damp and open to air for 8 months, enough to harden right through its 6 mm coat.'), true],
              [q('Mảng C vì phơi nắng gió khô kiệt nên cứng nhanh nhất', 'Wall C because baking bone-dry hardens it fastest'),
                q('Mảng C bị khô kiệt ngay từ ngày đầu. Không còn chút nước thì phản ứng hoá cứng có xảy ra được không?', 'Wall C dried out on day one. Without slight moisture, can the hardening reaction happen?')],
              [q('Mảng D vì dán kín ni lông nên giữ nước tốt nhất', 'Wall D because sealed plastic holds water the best'),
                q('Dán kín ni lông giữ nước thật, nhưng khí CO₂ từ không khí bên ngoài có đi qua ni lông vào vữa không?', 'Sealed plastic traps water, yet can CO₂ from outside air pass through plastic into the mortar?')]
            ],
            q('Với mức 1 mm mỗi tháng trong 8 tháng, vữa cứng sâu tối đa 8 mm. Mảng A (24 mm) quá dày nên lõi còn mềm; mảng C khô kiệt bị bở; mảng D kín khí. Chỉ mảng B (6 mm) đủ ẩm, thoáng khí và cứng hết.',
              'At 1 mm per month for 8 months, hardening reaches up to 8 mm. Wall A (24 mm) is too thick; Wall C dried out; Wall D was sealed from air. Only Wall B (6 mm) stayed damp, airy, and hardened through.'),
            { svg: figP6, alt: q('Bảng bốn mảng tường: A dày 24 mm, 8 tháng, che sương; B dày 6 mm, 8 tháng, che sương; C dày 6 mm, 8 tháng, phơi khô; D dày 6 mm, 8 tháng, bọc ni lông.', 'Table of four walls: A 24 mm, 8 months, shade and mist; B 6 mm, 8 months, shade and mist; C 6 mm, 8 months, sun-baked; D 6 mm, 8 months, plastic wrap.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống thực tế quanh tường vữa vôi cổ và vòng biến đổi đá vôi. Các tình huống và tên người đều là giả sử.',
          'Three real-world situations around ancient lime-mortar walls and the lime cycle. All situations and names are made up.'),
        questions: [
          mc('c8vv-a1', 'explain',
            q('Giả sử tường vữa vôi cổ xuất hiện một vết nứt nhỏ như sợi tóc; vài năm sau, khe nứt ấy tự liền lại bằng chất trắng cứng. Vì sao?',
              'Suppose an ancient lime-mortar wall develops a hairline crack; a few years later, the crack seals itself with hard white matter. Why?'),
            [
              [q('Nước mưa hoà ít vôi chưa phản ứng, ra khe gặp CO₂ tạo CaCO₃', 'Rainwater dissolves leftover lime, forming CaCO₃ with CO₂'),
                q('Chút vôi tôi còn sót theo nước mưa ra khe nứt, gặp CO₂ tạo CaCO₃ bịt kín vết nứt nhỏ.', 'Trace unreacted lime washes into the crack with rain and reacts with CO₂ to form CaCO₃ sealing it.'), true],
              [q('Nước mưa làm hạt cát trong tường nở to lên rồi ép kín khe nứt', 'Rain makes sand grains swell up and press the crack shut'),
                q('Hạt cát gặp nước mưa có nở phồng lên thành chất trắng cứng để bịt khe nứt được không?', 'Do sand grains swell in rainwater into hard white rock to seal a crack?')],
              [q('Bụi đất bám lâu ngày trong khe tự hoá thành đá vôi trắng', 'Dust sitting in the crack for years turns into white stone'),
                q('Bụi đất ngoài trời có chứa vôi tôi để tự biến thành chất trắng cứng như đá vôi không?', 'Does ordinary outdoor dust contain lime to turn itself into hard white limestone?')],
              [q('Ánh nắng làm tường vữa giãn nở mãi mãi cho tới khi khép kín khe', 'Sunlight makes the mortar expand permanently until it shuts'),
                q('Khi trời mát lại thì tường co về như cũ, và giãn nở đâu tự sinh thêm lớp chất trắng mới.', 'When the wall cools, it shrinks back—and expansion does not create new white rock inside the gap.')]
            ],
            q('Trong tường vữa vôi cổ thường còn chút vôi tôi chưa phản ứng hết. Nước mưa hoà tan một ít vôi này đưa ra khe nứt nhỏ, gặp khí CO₂ trong không khí tạo CaCO₃ bịt kín vết nứt.',
              'Old lime mortar often still holds tiny traces of unreacted slaked lime. Rainwater dissolves a little of it into the hairline crack, where CO₂ in air turns it into CaCO₃ sealing the gap.'),
            { svg: figA1, alt: q('Ba khung trung tính: tường cổ có vết nứt đỏ mảnh, tường sau vài năm có đường trắng liền khe và ô dấu hỏi.', 'Three neutral frames: an old wall with a thin crack, the wall years later with a white healed seam, and a question mark box.') }),
          mc('c8vv-a2', 'real-world',
            q('Giả sử chân tường nhà cổ vừa qua đợt ngập lụt, một mảng vữa vôi bị bong rơi cần trát lại bằng vữa vôi. Thợ nên làm cách nào?',
              'Suppose a flood just passed an old house and knocked off a patch of lime mortar at the wall base. How should masons replaster it with lime mortar?'),
            [
              [q('Trát ngay lúc chân tường còn đang ngâm ngập nước lụt', 'Plaster right away while the wall base sits in floodwater'),
                q('Khi vữa ngập trong nước thì khí CO₂ từ không khí có ngấm vào để vữa cứng được không?', 'When mortar sits submerged in water, can CO₂ from air seep in so it hardens?')],
              [q('Đốt lửa sát tường sấy cho lớp vữa khô kiệt rồi để vậy', 'Build a fire beside the wall to bake the mortar bone-dry'),
                q('Sấy khô kiệt mất sạch nước ngay lập tức làm lớp vữa vôi mới trát trở nên thế nào?', 'Baking all the moisture out right away leaves fresh lime mortar in what state?')],
              [q('Đắp luôn một lớp vữa thật dày trong một lần cho nhanh xong', 'Slap on one very thick mortar layer at once to finish fast'),
                q('Một lớp vữa quá dày khiến khí CO₂ khó vào lõi và vữa dễ co nứt khi se lại đấy.', 'One overly thick coat blocks CO₂ from the core and shrinks into cracks as it firms up.')],
              [q('Đợi nước rút, tường ráo bớt rồi trát từng lớp vữa mỏng', 'Wait for water to recede and drain, then apply thin coats'),
                q('Tường ráo bớt và trát từng lớp mỏng giúp giữ ẩm vừa phải để khí CO₂ ngấm đều qua cả lớp vữa.', 'Letting the wall drain and laying thin coats keeps gentle moisture while CO₂ reaches right through.'), true]
            ],
            q('Cần đợi nước rút và tường ráo bớt để khí CO₂ ngấm được vào vữa, rồi trát từng lớp mỏng và giữ ẩm nhẹ để mỗi lớp cứng đều, không bị bở hay rộp.',
              'Wait for floodwater to recede and the wall to drain so CO₂ can enter, then apply thin coats and keep gentle moisture so each coat hardens evenly.'),
            { svg: figA2, alt: q('Chân tường cổ bị bong vữa sát mực nước ngập chỉ mũi tên sang ô dấu hỏi hỏi cách trát lại.', 'An old wall base with missing mortar beside floodwater points to a question mark box asking how to patch it.') }),
          {
            id: 'c8vv-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn Nam nói: “Nung đá vôi trong lò xong là mất luôn đá rồi, vôi không bao giờ biến thành đá lại được.” Con trả lời bạn Nam thế nào?',
              'Nam says: “Once limestone is burned in a kiln, the stone is gone forever—lime can never turn back into stone.” How do you reply to Nam?'),
            figure: { svg: figA3, alt: q('Ba khung trung tính: cục đá vôi, lò nung và ô dấu hỏi hỏi vôi có biến thành đá lại được không.', 'Three neutral frames: a lump of limestone, a kiln, and a question mark box asking whether lime can turn back into stone.') },
            points: [
              q('Nung đá vôi tạo vôi sống (CaO), tôi với nước thành vôi tôi Ca(OH)₂.', 'Burning limestone makes quicklime (CaO); water turns it into slaked lime Ca(OH)₂.'),
              q('Để ngoài không khí có ẩm, vôi tôi gặp CO₂ tạo lại CaCO₃ như đá vôi.', 'In damp open air, slaked lime reacts with CO₂ back into CaCO₃ like limestone.'),
              q('Đây là vòng khép kín, nhưng cứng chậm từ ngoài vào trong, cần nhiều thời gian.', 'It is a full cycle, though hardening is slow from outside in and takes time.')
            ],
            model: q('Nam ơi, nung đá vôi không làm mất luôn đá đâu. Đá vôi CaCO₃ nung thành vôi sống CaO, gặp nước thành vôi tôi Ca(OH)₂. Khi trộn làm vữa để ngoài không khí có chút ẩm, vôi tôi gặp CO₂ lại tạo thành CaCO₃, đúng chất của đá vôi cũ, chỉ là cứng chậm từ ngoài vào trong thôi.',
              'Nam, burning limestone does not lose the stone forever. Limestone CaCO₃ burns to quicklime CaO, then water makes slaked lime Ca(OH)₂. In damp open air, lime mortar meets CO₂ and turns right back into CaCO₃, the very substance of limestone, just slowly, from outside in.'),
            explain: q('Câu trả lời tốt nêu được cả vòng biến đổi từ đá vôi sang vôi sống, vôi tôi rồi gặp khí CO₂ trở lại thành CaCO₃ cứng như đá vôi, và nhắc thêm vữa cứng chậm từ ngoài vào trong.',
              'A strong reply traces the cycle from limestone to quicklime and slaked lime, then with CO₂ back into stone-like CaCO₃, noting it hardens slowly from outside in.')
          }
        ],
        mission: q('Ở nhà (không đụng vôi), con nặn hai viên đất sét hoặc bột mì trộn muối như nhau: một viên dày khoảng 1 cm, một viên dày khoảng 4 cm, đặt cạnh nhau ở chỗ thoáng. Mỗi ngày ấn nhẹ mặt hai viên và ghi lại. Sau 3 ngày, nhờ người lớn cắt đôi xem lõi, rồi viết một câu: giống vữa vôi ở chỗ nào (ngoài trước, trong sau) và khác ở chỗ nào (đất chỉ mất nước, vữa vôi có phản ứng tạo chất mới). Xong việc rửa tay sạch.',
          'At home (never touch lime), shape two balls of clay or salt dough: one about 1 cm thick and one about 4 cm thick, placed together in an airy spot. Each day press both surfaces lightly and record what you feel. After 3 days, ask an adult to cut both in half to check the cores, then write one sentence: how is this like lime mortar (outside first, core later) and how does it differ (clay only loses water, while lime mortar forms a new substance)? Wash your hands afterwards.')
      },
      review: {
        cards: [
          { id: 'c8vv-r1', front: q('Từ đá vôi làm sao tạo thành vữa vôi để xây, trát?', 'How is lime mortar made from limestone?'),
            back: q('Nung đá vôi (hay vỏ hàu, sò) ở khoảng 900 °C được vôi sống CaO; cho vôi sống vào nước thành vôi tôi Ca(OH)₂ toả nhiều nhiệt; trộn vôi tôi với cát và nước thành vữa vôi.', 'Limestone (or oyster and clam shells) is burned near 900 °C into quicklime CaO; quicklime reacts with water into slaked lime Ca(OH)₂ with intense heat; mixing with sand and water gives mortar.') },
          { id: 'c8vv-r2', front: q('Vì sao vữa vôi để ngoài không khí lâu lại cứng như đá?', 'Why does lime mortar left in open air slowly harden like stone?'),
            back: q('Vôi tôi phản ứng với khí CO₂ trong không khí: Ca(OH)₂ + CO₂ → CaCO₃ + H₂O. Chất tạo thành là calcium carbonate, đúng chất của đá vôi ban đầu.', 'Slaked lime reacts with CO₂ in the air: Ca(OH)₂ + CO₂ → CaCO₃ + H₂O. The product is calcium carbonate, the very same substance as the starting limestone.') },
          { id: 'c8vv-r3', front: q('Vì sao vữa vôi cứng chậm và mặt ngoài cứng trước, lõi cứng sau?', 'Why does lime mortar harden slowly from the outside inward?'),
            back: q('Khí CO₂ trong không khí ít và phải ngấm từ ngoài vào trong; càng vào sâu khí càng khó qua lớp vỏ đã cứng nên tường dày có thể mất nhiều năm.', 'Air contains little CO₂ and it must diffuse inward; deeper inside, the hardened crust slows gas further, so thick walls can take many years.') },
          { id: 'c8vv-r4', front: q('Vì sao thợ phải trát từng lớp mỏng, che nắng gió, giữ ẩm và trộn cát?', 'Why do masons lay thin coats, shade and mist them, and mix in sand?'),
            back: q('Phản ứng cần chút nước và khí CO₂: khô kiệt quá sớm thì vữa bở thành bột, ngâm nước thì khí khó ngấm. Trát mỏng giúp khí vào đều; cát làm khung giảm co nứt.', 'The reaction needs slight water and CO₂: drying out too soon makes crumbly powder, while soaking blocks gas. Thin coats let gas penetrate; sand forms a frame that limits shrinkage cracks.') },
          { id: 'c8vv-r5', front: q('Cần nhớ nguyên tắc an toàn nào khi ở gần vôi sống và vôi ướt?', 'What safety rules matter around quicklime and wet lime?'),
            back: q('Vôi sống gặp nước nóng rực, vôi ướt ăn da và làm hỏng mắt; chỉ người lớn có đồ bảo hộ mới làm. Nếu dính vào thì xối thật nhiều nước sạch ngay và gọi người lớn.', 'Quicklime gets scalding hot in water, and wet lime burns skin and eyes; only protected adults handle it. If splashed, flush with plenty of clean water at once and call an adult.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
