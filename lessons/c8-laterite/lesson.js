/* Lesson: c8-laterite — Đá ong: sao đất mềm đào lên lại hoá đá cứng? /
 * Laterite: why does soft dug earth turn into hard stone?:
 * vì sao đá ong là đất giàu oxide sắt và oxide nhôm, lẫn đất sét và cát, xốp lỗ chỗ như tổ ong,
 * nằm sâu trong đất luôn ẩm thì mềm nhưng đưa lên mặt đất qua nhiều đợt khô rồi ướt lặp lại thì
 * các hợp chất sắt mất bớt nước (2FeO(OH) → Fe₂O₃ + H₂O) và tinh thể oxide sắt lớn lên nối nhau
 * thành khung cứng xuyên qua đất, ngâm nước không mềm lại; chuyện nghề đào đá ong ở Bình Yên,
 * Thạch Thất, làng cổ Đường Lâm (đình Mông Phụ, chùa Mía, giếng cổ) và lõi tường Angkor;
 * mất rừng làm đất mặt trôi, lộ tầng giàu sắt đóng vỏ cứng khó trồng cây; tính lượng nước thoát ra,
 * đọc bảng thử sức chịu nén và độ hút nước, chọn cách xếp phơi và giữ đất đồi
 * (bài mở rộng của phần Oxide, KHTN 8).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-27; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Alexander và Cady 1962, Genesis and Hardening of Laterite, Bộ Nông nghiệp Mỹ,
 *   https://ageconsearch.umn.edu/record/171021/files/tb1282.pdf [trích]:
 *   khô ướt lặp lại tạo vỏ cứng; hai lớp cùng thành phần, khác cỡ tinh thể và lượng nước;
 *   số liệu 15 năm (vỏ cứng 1–2 cm ngoài trời, vách nhà luôn khô dưới mái hiên vẫn cào được); vai trò mất rừng.
 * - FAO, Lecture notes on the major soils of the world,
 *   https://www.fao.org/4/y1899e/y1899e08a.htm [trích]:
 *   lớp đất này xắn được bằng thuổng, cứng lại không thuận nghịch khi khô ướt lặp lại;
 *   FeO(OH) mất nước thành Fe2O3; mất rừng làm lớp ấy lộ ra.
 * - Shadfan và cộng sự 1985,
 *   https://doi.org/10.1097/00010694-198511000-00001 [trích]:
 *   tinh thể oxide sắt lớn nối nhau thành khung cứng.
 * - Stoops 2017, Laterite as Construction Material,
 *   https://doi.org/10.1002/9781118941065.ch11 [trích]:
 *   dùng ở Angkor và Đông Nam Á.
 * - Nhân Dân 29/05/2021,
 *   https://nhandan.vn/ky-dieu-da-ong-post648268.html [trích]:
 *   Bình Yên; cây thó; khoảng 30 viên một ngày; dưới đất mềm, để lâu càng cứng.
 * - Sức khoẻ và Đời sống 24/12/2013,
 *   https://suckhoedoisong.vn/nhoc-nhan-nghe-dao-da-ong-16921871.htm [trích]:
 *   xếp so le phơi nắng gió; gạt lớp đất mặt 1,5–2 m.
 * - Kiến Thức 07/08/2021,
 *   https://kienthuc.net.vn/giai-ma-vat-lieu-sieu-viet-dung-de-xay-lang-co-duong-lam-post749951.html [trích]:
 *   Đường Lâm; mạch đất trộn trấu.
 *
 * Lưu ý số liệu và phạm vi: báo phổ thông hay viết "gặp không khí thì cứng" hay "phơi nắng một lần
 * là đủ", nhưng bài theo nguồn khoa học rằng đá cứng dần nhờ mất nước và khô ướt lặp lại, không nêu
 * một con số ngày cụ thể. Mọi số liệu trong đề bài (200 viên, 20 kg, 44,5%, bảng 4 mẫu thử MPa và %)
 * và các ca ở trò chơi 1 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-laterite/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, ellipse = D.ellipse,
    block = D.block, sun = D.sun, rain = D.rain, wind = D.wind, spade = D.spade,
    tree = D.tree, wall = D.wall, waterTank = D.waterTank,
    checkMark = D.checkMark, crossMark = D.crossMark;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    LINE = '#334155', SURF = '#0284c7', MIST = '#e0f2fe', SLATE = '#64748b',
    LAT_SOFT = '#d97706', LAT_MID = '#b45309', LAT_HARD = '#9a3412',
    SOIL = '#78350f', PORE = '#451a03', SAND = '#fde68a', SUN = '#f59e0b',
    CLAY = '#92400e';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (MPa|g|kg|mm|cm|m|%|°C|giây|phút|giờ|ngày|tuần|tháng|năm|viên|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (MPa|g|kg|mm|cm|m|%|°C|seconds?|minutes?|hours?|days?|weeks?|months?|years?|blocks?|times?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: underground laterite layer -> finished wall + ? ---------- */
  var figHook = card(
    rect(18, 42, 166, 26, SOIL, LINE, 2, 4) +
    rect(18, 68, 166, 86, '#fde68a', LINE, 2, 4) +
    block(46, 84, 90, 56, false) +
    spade(156, 24, 94) +
    go(194, 98, 232, 98, LAT_MID, 5) +
    rect(244, 34, 138, 122, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    wall(254, 62, 2, 3, 28, 18) +
    same(352, 108, '?', RED, 36) +
    lab(100, 198, 'dưới lòng đất', 'underground', INK) +
    lab(300, 198, 'mềm hay cứng?', 'soft or hard?', BLUE),
    240
  );

  /* ---------- learning chain 1: composition -> reaction -> names -> crystal frame -> Guinea ---------- */
  var figComposition = card(
    block(78, 32, 244, 128, false) +
    dot(118, 66, 9, PORE) + dot(188, 114, 10, PORE) + dot(268, 72, 8.5, PORE) +
    dot(154, 78, 5, SAND, LAT_MID) + dot(228, 92, 5, SAND, LAT_MID) + dot(288, 122, 5, SAND, LAT_MID) +
    dot(132, 124, 6.5, LAT_HARD) + dot(214, 58, 7, LAT_HARD) + dot(252, 132, 6, LAT_HARD) +
    lab(200, 198, 'giàu sắt, xốp như tổ ong', 'iron-rich, full of pores', LAT_HARD),
    240
  );

  var figReaction = card(
    block(34, 42, 98, 70, false) +
    go(146, 77, 194, 77, LAT_MID, 5) +
    block(208, 42, 98, 70, true) +
    dot(334, 52, 5.5, SURF, BLUE) + dot(356, 76, 5.5, SURF, BLUE) + dot(338, 100, 5.5, SURF, BLUE) +
    path('M320,64 L330,54 M320,80 L348,76 M320,96 L332,100', SURF, 2.2, ' stroke-linecap="round"') +
    same(200, 168, '2FeO(OH)', LAT_MID, 22) +
    same(200, 204, '→ Fe₂O₃ + H₂O', LAT_HARD, 22),
    236
  );

  var figIronNames = card(
    block(44, 30, 112, 68, false) +
    same(100, 140, 'FeO(OH)', LAT_MID, 22) +
    path('M200,18 V166', '#cbd5e1', 2) +
    block(244, 30, 112, 68, true) +
    same(300, 140, 'Fe₂O₃', LAT_HARD, 22) +
    lab(100, 198, 'màu vàng nâu', 'yellow-brown', LAT_MID) +
    lab(300, 198, 'màu đỏ nâu', 'reddish-brown', LAT_HARD),
    244
  );

  var figFramework = card(
    rect(22, 32, 142, 126, '#fef3c7', SLATE, 2.2, 10) +
    dot(54, 64, 7, LAT_SOFT, CLAY) + dot(112, 58, 6, LAT_SOFT, CLAY) +
    dot(82, 98, 7, LAT_SOFT, CLAY) + dot(134, 112, 6, LAT_SOFT, CLAY) +
    dot(52, 128, 6, LAT_SOFT, CLAY) + dot(102, 134, 7, LAT_SOFT, CLAY) +
    sun(186, 46, 8) + rain(202, 56, 2) +
    go(174, 104, 224, 104, LAT_HARD, 5) +
    rect(234, 32, 142, 126, '#fed7aa', LAT_HARD, 2.4, 10) +
    path('M264,62 L308,58 L346,74 M264,62 L278,104 L326,98 L346,74 M278,104 L262,134 L318,132 L326,98 M308,58 L326,98', LAT_HARD, 4.5, ' stroke-linecap="round" stroke-linejoin="round"') +
    dot(264, 62, 9, LAT_HARD, PORE) + dot(308, 58, 9, LAT_HARD, PORE) + dot(346, 74, 9, LAT_HARD, PORE) +
    dot(278, 104, 9, LAT_HARD, PORE) + dot(326, 98, 9, LAT_HARD, PORE) +
    dot(262, 134, 8, LAT_HARD, PORE) + dot(318, 132, 8, LAT_HARD, PORE) +
    lab(200, 198, 'tinh thể nối khung cứng', 'crystals link into a frame', LAT_HARD),
    240
  );

  var figGuinea = card(
    sun(48, 38, 10) + rain(112, 30, 3) +
    rect(34, 76, 132, 76, LAT_HARD, PORE, 3, 8) +
    rect(50, 92, 100, 44, LAT_SOFT, null, 0, 4) +
    path('M200,18 V166', '#cbd5e1', 2) +
    '<polygon points="222,68 300,32 378,68" fill="#64748b" stroke="' + LINE + '" stroke-width="2" stroke-linejoin="round"/>' +
    block(244, 78, 112, 74, false) +
    path('M286,104 L310,124 M294,102 L318,122', '#fef3c7', 2.6, ' stroke-linecap="round"') +
    lab(100, 198, 'mưa nắng', 'rain & sun', LAT_HARD) +
    lab(300, 198, 'luôn khô', 'always dry', BLUE),
    244
  );

  /* ---------- learning chain 2: digging -> drying all sides -> heritage ---------- */
  var figDigging = card(
    rect(24, 34, 150, 32, SOIL, LINE, 2, 4) +
    rect(24, 66, 352, 88, LAT_SOFT, CLAY, 2, 6) +
    path('M174,66 V154 M236,66 V154 M298,66 V154 M174,110 H356', '#78350f', 2.4, ' stroke-dasharray="5 3"') +
    spade(266, 18, 86) +
    lab(200, 198, 'gạt đất mặt, dùng cây thó', 'strip topsoil, cut blocks', SOIL),
    240
  );

  var figAllSides = card(
    block(138, 60, 124, 70, false) +
    go(200, 52, 200, 22, SURF, 4.5) +
    go(200, 138, 200, 166, SURF, 4.5) +
    go(130, 95, 86, 95, SURF, 4.5) +
    go(270, 95, 314, 95, SURF, 4.5) +
    lab(200, 198, 'ẩm thoát đều quanh viên', 'water leaves all sides', BLUE),
    240
  );

  var figHeritage = card(
    wall(24, 72, 4, 4, 36, 18) +
    rect(78, 96, 44, 60, '#f8fafc', LINE, 2, 18) +
    path('M200,20 V164', '#cbd5e1', 2) +
    rect(236, 124, 128, 32, LAT_HARD, PORE, 2, 3) +
    rect(256, 92, 88, 32, LAT_HARD, PORE, 2, 3) +
    rect(276, 60, 48, 32, LAT_HARD, PORE, 2, 3) +
    '<polygon points="282,60 300,32 318,60" fill="' + LAT_HARD + '" stroke="' + PORE + '" stroke-width="2" stroke-linejoin="round"/>' +
    lab(100, 198, 'Đường Lâm', 'Duong Lam', LAT_HARD) +
    lab(300, 198, 'Đền Angkor', 'Angkor core', LAT_MID),
    240
  );

  /* ---------- learning chain 3: forest cover -> erosion ---------- */
  var figForest = card(
    '<path d="M24,116 Q200,82 376,116 L376,158 L24,158 Z" fill="' + LAT_SOFT + '" stroke="' + CLAY + '" stroke-width="2"/>' +
    '<path d="M24,96 Q200,62 376,96 L376,116 Q200,82 24,116 Z" fill="' + SOIL + '" stroke="' + LINE + '" stroke-width="1.8"/>' +
    tree(96, 86, 0.9) + tree(200, 74, 1.05) + tree(304, 86, 0.9) +
    lab(200, 198, 'tán cây che giữ đất ẩm', 'trees shade damp soil', GREEN),
    240
  );

  var figErosion = card(
    rain(64, 24, 5) + rain(226, 24, 5) +
    '<path d="M24,104 Q200,72 376,104 L376,158 L24,158 Z" fill="' + LAT_HARD + '" stroke="' + PORE + '" stroke-width="2"/>' +
    rect(92, 76, 12, 16, SOIL, LINE, 1.6, 2) + rect(288, 76, 12, 16, SOIL, LINE, 1.6, 2) +
    go(152, 86, 108, 106, SURF, 4) + go(248, 86, 292, 106, SURF, 4) +
    lab(200, 198, 'mất cây, tầng sắt lộ trần', 'bare slope exposes earth', RED),
    240
  );

  /* ---------- summary diagram ---------- */
  var figSummary = card(
    block(24, 44, 74, 62, false) +
    go(106, 75, 142, 75, LAT_MID, 5) +
    sun(176, 52, 11) + rain(196, 68, 3) +
    go(244, 75, 280, 75, LAT_HARD, 5) +
    block(292, 44, 82, 62, true) +
    path('M20,136 H380', '#cbd5e1', 2) +
    path('M200,144 V266', '#cbd5e1', 2) +
    lab(100, 174, 'giàu sắt', 'iron-rich', LAT_MID) +
    lab(300, 174, 'khô ướt lặp', 'dry-wet cycles', BLUE) +
    lab(100, 232, 'khung bền', 'rigid frame', LAT_HARD) +
    lab(300, 232, 'giữ đất rừng', 'keep forests', GREEN),
    274
  );

  /* ---------- question figures (NO answers shown, neutral frames!) ---------- */
  var figC1 = card(
    rect(14, 30, 112, 128, '#ffffff', SLATE, 2.2, 10) +
    same(70, 56, 'A', INK, 22) +
    rect(30, 72, 80, 72, MIST, SURF, 2, 6) +
    block(40, 86, 60, 44, false) +
    rect(144, 30, 112, 128, '#ffffff', SLATE, 2.2, 10) +
    same(200, 56, 'B', INK, 22) +
    sun(172, 80, 7) + rain(202, 74, 2) +
    block(166, 100, 68, 46, true) +
    rect(274, 30, 112, 128, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(330, 108, '?', RED, 36) +
    lab(200, 198, 'sao chỉ nửa B cứng chắc?', 'why did only half B set?', BLUE),
    244
  );

  var figC2 = card(
    rect(22, 40, 156, 114, '#ffffff', SLATE, 2.2, 10) +
    block(34, 62, 40, 30, false) + block(80, 62, 40, 30, false) + block(126, 62, 40, 30, false) +
    block(34, 104, 40, 30, false) + block(80, 104, 40, 30, false) + block(126, 104, 40, 30, false) +
    go(190, 97, 234, 97, SURF, 5) +
    rect(246, 40, 130, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(311, 108, '?', RED, 36) +
    lab(200, 198, 'xếp sao cho cứng đều?', 'how to stack evenly?', BLUE),
    240
  );

  var figP1 = card(
    rect(12, 12, 182, 110, '#ffffff', SLATE, 2, 10, ' class="card-box"') +
    same(103, 52, 'A', SLATE, 22) +
    same(103, 96, 'FeCl₃', INK, 24) +

    rect(206, 12, 182, 110, '#ffffff', SLATE, 2, 10, ' class="card-box"') +
    same(297, 52, 'B', SLATE, 22) +
    same(297, 96, 'Fe₂O₃', INK, 24) +

    rect(12, 134, 182, 110, '#ffffff', SLATE, 2, 10, ' class="card-box"') +
    same(103, 174, 'C', SLATE, 22) +
    same(103, 218, 'FeO(OH)', INK, 24) +

    rect(206, 134, 182, 110, '#ffffff', SLATE, 2, 10, ' class="card-box"') +
    same(297, 174, 'D', SLATE, 22) +
    same(297, 218, 'Fe', INK, 24) +

    lab(200, 274, 'thẻ nào là oxide sắt?', 'which is an iron oxide?', BLUE),
    312
  );

  var figP2 = card(
    rect(18, 40, 108, 112, '#ffffff', SLATE, 2.2, 10) +
    block(34, 68, 76, 56, true) +
    rect(144, 40, 108, 112, '#ffffff', SLATE, 2.2, 10) +
    rect(162, 88, 60, 14, '#94a3b8', LINE, 2, 3) +
    '<polygon points="222,88 238,95 222,102" fill="#94a3b8" stroke="' + LINE + '" stroke-width="1.8"/>' +
    dot(186, 95, 7, LAT_MID) + dot(204, 93, 6, LAT_HARD) +
    rect(270, 40, 112, 112, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(326, 108, '?', RED, 36) +
    lab(200, 198, 'sắt kim loại gỉ: sai đâu?', 'iron rusts: what error?', RED),
    244
  );

  var figP3 = card(
    rect(20, 36, 160, 120, '#ffffff', SLATE, 2.2, 10) +
    waterTank(42, 48, 116, 96) +
    block(66, 86, 68, 46, true) +
    go(190, 96, 238, 96, SURF, 5) +
    rect(250, 36, 130, 120, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(315, 108, '?', RED, 36) +
    lab(200, 198, 'ngâm 1 tháng thì sao?', 'soaked 1 month: result?', BLUE),
    244
  );

  var figP4 = card(
    block(20, 50, 76, 66, false) +
    rect(108, 22, 276, 56, MIST, SURF, 2, 10) +
    lab(246, 45, 'đá 20 kg · 44,5%', '20 kg · 44.5%', BLUE) +
    rect(108, 92, 276, 56, '#f1f5f9', SLATE, 2, 10) +
    lab(246, 115, '178 g → 18 g nước', '178 g → 18 g water', INK) +
    lab(200, 200, 'thoát ra ? kg nước', '? kg water escapes', RED),
    248
  );

  var figP5 = card(
    block(24, 24, 40, 32, false) +
    wall(328, 18, 2, 2, 24, 16) +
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
    rect(12, 10, 88, 56, MIST, SURF, 2, 8) + lab(56, 33, 'Mẫu', 'ID', BLUE) +
    rect(108, 10, 136, 56, MIST, SURF, 2, 8) + lab(176, 33, 'Chịu nén', 'Strength', BLUE) +
    rect(252, 10, 136, 56, MIST, SURF, 2, 8) + lab(320, 33, 'Hút nước', 'Absorb', BLUE) +

    rect(12, 72, 88, 56, '#ffffff', SLATE, 2, 8, ' class="sample-row"') + same(56, 108, 'A', INK, 22) +
    rect(108, 72, 136, 56, '#ffffff', SLATE, 2, 8) + lab(176, 95, '6,2 MPa', '6.2 MPa', INK) +
    rect(252, 72, 136, 56, '#ffffff', SLATE, 2, 8) + same(320, 108, '15%', INK, 22) +

    rect(12, 134, 88, 56, '#ffffff', SLATE, 2, 8, ' class="sample-row"') + same(56, 170, 'B', INK, 22) +
    rect(108, 134, 136, 56, '#ffffff', SLATE, 2, 8) + lab(176, 157, '3,1 MPa', '3.1 MPa', INK) +
    rect(252, 134, 136, 56, '#ffffff', SLATE, 2, 8) + same(320, 170, '8%', INK, 22) +

    rect(12, 196, 88, 56, '#ffffff', SLATE, 2, 8, ' class="sample-row"') + same(56, 232, 'C', INK, 22) +
    rect(108, 196, 136, 56, '#ffffff', SLATE, 2, 8) + lab(176, 219, '4,0 MPa', '4.0 MPa', INK) +
    rect(252, 196, 136, 56, '#ffffff', SLATE, 2, 8) + same(320, 232, '10%', INK, 22) +

    rect(12, 258, 88, 56, '#ffffff', SLATE, 2, 8, ' class="sample-row"') + same(56, 294, 'D', INK, 22) +
    rect(108, 258, 136, 56, '#ffffff', SLATE, 2, 8) + lab(176, 281, '5,5 MPa', '5.5 MPa', INK) +
    rect(252, 258, 136, 56, '#ffffff', SLATE, 2, 8) + same(320, 294, '14%', INK, 22) +

    lab(200, 344, '≥ 3,5 MPa và ≤ 12%?', '≥ 3.5 MPa & ≤ 12%?', RED),
    384
  );

  var figA1 = card(
    rect(18, 40, 108, 112, '#ffffff', SLATE, 2.2, 10) +
    sun(48, 62, 8) + rain(80, 56, 2) +
    '<path d="M28,118 Q72,96 116,118 L116,142 L28,142 Z" fill="' + LAT_SOFT + '" stroke="' + CLAY + '" stroke-width="1.8"/>' +
    rect(66, 98, 10, 12, SOIL, LINE, 1.5, 2) +
    rect(144, 40, 108, 112, '#ffffff', SLATE, 2.2, 10) +
    rect(156, 106, 84, 34, LAT_HARD, PORE, 2.4, 4) +
    path('M198,62 L188,100 M176,94 L204,102', LINE, 3.6, ' stroke-linecap="round"') +
    rect(270, 40, 112, 112, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(326, 108, '?', RED, 36) +
    lab(200, 198, 'mất rừng, sao đóng vỏ?', 'no forest, why a crust?', BLUE),
    244
  );

  var figA2 = card(
    rect(24, 38, 156, 116, '#ffffff', SLATE, 2.2, 10) +
    '<path d="M34,122 Q102,94 170,122 L170,144 L34,144 Z" fill="' + LAT_SOFT + '" stroke="' + CLAY + '" stroke-width="1.8"/>' +
    '<path d="M34,108 Q102,80 170,108 L170,122 Q102,94 34,122 Z" fill="' + SOIL + '" stroke="' + LINE + '" stroke-width="1.6"/>' +
    tree(74, 98, 0.72) + tree(132, 98, 0.72) +
    go(190, 96, 238, 96, SURF, 5) +
    rect(250, 38, 126, 116, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(313, 108, '?', RED, 36) +
    lab(200, 198, 'trồng thêm sao giữ đất?', 'how to farm & keep soil?', BLUE),
    244
  );

  var figA3 = card(
    rect(18, 40, 108, 110, '#ffffff', SLATE, 2.2, 10) +
    sun(72, 64, 9) +
    block(40, 94, 64, 42, true) +
    rect(144, 40, 108, 110, '#ffffff', SLATE, 2.2, 10) +
    '<path d="M164,136 L172,72 L224,72 L232,136 Z" fill="#cbd5e1" stroke="' + LINE + '" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="M186,136 Q198,98 210,136 Z" fill="' + SUN + '" stroke="' + RED + '" stroke-width="2"/>' +
    rect(270, 40, 112, 110, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
    same(326, 108, '?', RED, 36) +
    lab(200, 198, 'nắng nung như lò: đáp sao?', 'sun like a kiln: reply?', RED),
    240
  );

  var altComposition = q('Mặt cắt viên đá ong có nhiều lỗ hổng đen như tổ ong, xen hạt cát vàng và đốm oxide sắt đỏ nâu.',
    'A cross-section of laterite with dark honeycomb pores, pale sand grains, and reddish iron-oxide spots.');
  var altFramework = q('Bên trái là các hạt tinh thể sắt rời rạc; qua mũi tên nắng mưa sang phải, các tinh thể lớn lên nối liền thành khung cứng màu đỏ nâu.',
    'On the left, small scattered iron crystals; after sun and rain on the right, larger crystals link into a solid reddish-brown frame.');
  var altReaction = q('Khối đá màu vàng nâu chuyển qua mũi tên thành khối đỏ nâu và ba giọt nước thoát ra, dưới ghi 2FeO(OH) → Fe₂O₃ + H₂O.',
    'A yellow-brown block turns into a reddish-brown block with three water drops leaving, labelled 2FeO(OH) → Fe₂O₃ + H₂O.');
  var altForest = q('Quả đồi có ba cây xanh che bóng trên lớp đất mặt nâu đậm, bên dưới là tầng đất giàu sắt còn ẩm.',
    'A hillside with three green trees shading dark topsoil above a damp iron-rich layer.');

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
    id: 'c8-laterite',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng hoá học lớp 8. Vì sao đất mềm đào lên lại hoá thành viên đá ong cứng?',
      'Grade 8 chemistry extension. Why does soft dug earth turn into hard laterite stone?'),
    terms: [
      q('đá ong', 'laterite'),
      q('oxide sắt', 'iron oxide'),
      q('tinh thể', 'crystal'),
      q('đất mặt', 'topsoil'),
      q('vỉa đá ong', 'laterite layer')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VTV4', verified: '2026-12-27', title: q('Đá ong xứ Đoài', 'Laterite of the Doai region (Vietnamese)'), url: 'https://www.youtube.com/watch?v=LIAEhaop7EU' },
      { kind: 'video', lang: 'en', source: 'Village Real Life by Manu', verified: '2026-12-27', title: q('Làm gạch đá ong (tiếng Anh)', 'Laterite stone making'), url: 'https://www.youtube.com/watch?v=fehbg_Ek20A' }
    ],
    steps: {
      hook: {
        scenario: q('Ở Thạch Thất hay làng cổ Đường Lâm (Hà Nội), nhiều bức tường đình, tường nhà và thành giếng cổ xây bằng đá ong màu nâu đỏ, lỗ chỗ như tổ ong, bền suốt hàng trăm năm.',
          'In Thach That and ancient Duong Lam village (Hanoi), many communal-house walls, houses, and old wells are built of reddish-brown honeycomb-like laterite that lasts for centuries.'),
        prompt: q('Trước khi thành viên đá cứng trên tường, khối đá ong nằm sâu dưới lòng đất trông và sờ thấy thế nào?',
          'Before turning into hard stone on a wall, how does laterite feel while still deep underground?'),
        figure: { svg: figHook, alt: q('Lớp đất đá ong dưới lòng đất cạnh cây thuổng chỉ mũi tên sang bức tường đá ong kèm dấu hỏi.',
          'An underground laterite layer beside a digging bar points toward a laterite wall and a question mark.') },
        options: [
          { text: q('Cứng sẵn như đá tảng, phải khoan đục hay cưa máy mới lấy ra được', 'Already rock-hard underground, needing drills or power saws to cut') },
          { text: q('Mềm như khối đất ẩm, thợ dùng thuổng hay cây sắt xắn thành viên', 'Soft like damp earth, sliced into blocks with a spade or iron bar') },
          { text: q('Lỏng sệt như bùn nhão dưới ao, phải múc đổ vào khuôn như đúc gạch', 'Runny like pond mud that must be ladled into moulds like bricks') }
        ],
        answer: 1,
        reveal: q('Lạ thật, nằm sâu dưới đất ẩm, đá ong **mềm như khối đất**, thợ dùng thuổng hay cây thó xắn thành từng viên được. Vậy mà đưa lên mặt đất, viên đất mềm ấy lại cứng dần thành đá bền chắc. Chuyện gì xảy ra bên trong viên đất để nó hoá đá như vậy?',
          'Surprisingly, deep in damp ground, laterite is **soft like earth**, so diggers slice it into blocks with a spade or digging bar. Yet once brought above ground, each soft block gradually hardens into sturdy stone. What happens inside the earth to turn it into stone?')
      },
      explore: {
        intro: q('Mọi ca ở trò 1 đều là mô hình giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All cases in Game 1 are made-up models. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'c8-laterite/lab',
        tasks: [
          { id: 'c8lt-t1', auto: true, text: q('Mở Viên đá cứng nhanh hay chậm? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does the block harden faster or slower? Get 4 cases right on the first guess.') },
          { id: 'c8lt-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue tell you? Get 4 cases right on the first guess.') },
          { id: 'c8lt-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, những thay đổi nào làm viên đá cứng nhanh hơn, và những thay đổi nào không hề ảnh hưởng?', 'Answer for yourself, then tick: in Game 1, which changes made the block harden faster, and which ones made no difference?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Đá ong gồm những gì và vì sao hoá cứng?', 'What is in laterite and why does it harden?'),
            items: [
              { svg: figComposition, alt: altComposition,
                text: q('Đá ong là đất giàu oxide sắt, oxide nhôm, lẫn đất sét và cát, xốp lỗ chỗ như tổ ong.', 'Laterite is earth rich in iron and aluminium oxides, mixed with clay and sand, full of pores like honeycomb.') },
              { svg: figReaction, alt: altReaction,
                text: q('Màu vàng, nâu, đỏ đến từ hợp chất sắt. Khi mất nước: 2FeO(OH) → Fe₂O₃ + H₂O.', 'Yellow, brown, and red shades come from iron compounds. Losing water: 2FeO(OH) → Fe₂O₃ + H₂O.') },
              { svg: figIronNames, alt: q('Bên trái là khối màu vàng nâu ghi FeO(OH); bên phải là khối màu đỏ nâu ghi Fe₂O₃.', 'On the left a yellow-brown block labelled FeO(OH); on the right a reddish-brown block labelled Fe₂O₃.'),
                text: q('FeO(OH) là sắt(III) oxide hydroxide, màu vàng nâu; Fe₂O₃ là sắt(III) oxide, màu đỏ nâu.', 'FeO(OH) is iron(III) oxide hydroxide, yellow-brown; Fe₂O₃ is iron(III) oxide, reddish-brown.') },
              { svg: figFramework, alt: altFramework,
                text: q('Khô rồi ướt lặp lại giúp tinh thể oxide sắt lớn lên, nối thành khung cứng xuyên qua đất.', 'Repeated drying and wetting grow iron-oxide crystals that link into a rigid frame right through the earth.') },
              { svg: figGuinea, alt: q('Bên trái khối đá dưới nắng mưa có vỏ dày màu đỏ nâu; bên phải vách đất dưới mái hiên luôn khô có vết cào.', 'On the left a block in rain and sun grows a thick reddish crust; on the right a dry sheltered wall shows scratch marks.'),
                text: q('Ở Guinea, khối để ngoài mưa nắng 15 năm cứng vỏ 1–2 cm; vách nhà luôn khô vẫn cào được.', 'In Guinea, blocks exposed 15 years to rain and sun formed a 1–2 cm crust; dry indoor walls stayed soft.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8lt-c1', 'explain',
              q('Giả sử cắt đôi tảng đá mới đào: nửa A đậy kín giữ ẩm, nửa B để ngoài trời qua nhiều đợt nắng mưa. Lâu sau chỉ nửa B cứng chắc. Vì sao?',
                'Suppose a fresh laterite block is cut in half: half A stays sealed damp, half B sits outside through sun and rain. Later, only half B turns hard. Why?'),
              [
                [q('Không khí bên ngoài biến đất sét thành cát thạch anh thật cứng', 'Outside air turns the soft clay into hard quartz sand grains'),
                  q('Đất sét thường để ngoài trời lâu ngày có tự biến thành hạt cát thạch anh không?', 'Does ordinary clay left outdoors turn into quartz sand grains over time?')],
                [q('Nắng trưa làm chảy các hạt cát rồi dán chặt toàn bộ nửa B lại', 'Midday sun melts the sand grains and glues all of half B shut'),
                  q('Cát chỉ chảy ở nhiệt độ cao hơn cả lò nung gạch. Nắng ngoài trời có làm chảy cát được không?', 'Sand melts only at temperatures higher than a kiln. Can outdoor sunlight melt sand?')],
                [q('Nửa B mất bớt nước theo chu kì, tinh thể sắt lớn và nối khung', 'Half B loses water in cycles, growing iron crystals into a frame'),
                  q('Khô rồi ướt lặp lại giúp hợp chất sắt mất nước và tinh thể oxide sắt kết thành khung cứng.', 'Repeated dry-wet cycles dehydrate iron compounds and link iron-oxide crystals into a rigid frame.'), true],
                [q('Mưa rửa trôi hết đất sét mềm, chỉ chừa lại lõi đá sẵn trong nửa B', 'Rain washes out soft clay, leaving a rock core already inside B'),
                  q('Lúc mới cắt đôi, cả nửa A và nửa B đều mềm như nhau. Lõi đá cứng ấy ở đâu ra sẵn?', 'When first cut in half, both halves were equally soft. Where could a hidden hard core come from?')]
              ],
              q('Hai nửa có cùng thành phần đất, nhưng nửa A luôn giữ ẩm nên vẫn mềm. Nửa B trải qua nhiều đợt khô ướt lặp lại, các hợp chất sắt mất bớt nước và tinh thể oxide sắt lớn lên nối thành khung cứng.',
                'Both halves share the same soil, yet half A stays damp and soft. Half B goes through repeated dry-wet cycles, so iron compounds lose water and iron-oxide crystals grow into a rigid frame.'),
              { svg: figC1, alt: q('Ba khung trung tính: nửa A đậy kín giữ ẩm, nửa B phơi ngoài nắng mưa và khung dấu hỏi.', 'Three neutral frames: half A sealed damp, half B out in sun and rain, and a question mark box.') })
          },
          { type: 'callout', kind: 'myth', text: q('“Đá ong cứng ngay khi vừa gặp không khí”? Không. Khối đất cần nhiều đợt khô ướt lặp lại để cứng dần từ ngoài vào trong.', '“Laterite turns hard the moment it meets air”? No. The earth needs repeated dry-wet cycles to harden gradually from outside in.') },
          {
            type: 'chain',
            title: q('Đào, phơi đá ong và chuyện làng nghề', 'Digging, drying laterite, and village craft'),
            items: [
              { svg: figDigging, alt: q('Lớp đất mặt màu nâu đậm được gạt sang một bên, lộ lớp đá ong mềm có đường rãnh và cây thó sắt.', 'Dark topsoil is stripped aside to expose the soft laterite layer with cut grooves and an iron digging bar.'),
                text: q('Ở Bình Yên, Thạch Thất, thợ gạt bỏ lớp đất mặt dày 1,5–2 m rồi dùng cây thó tách viên.', 'In Binh Yen, Thach That, diggers strip 1.5–2 m of topsoil, then slice blocks with an iron digging bar.') },
              { svg: figAllSides, alt: q('Một viên đá ong có bốn mũi tên xanh chỉ hơi ẩm thoát ra đều cả bốn phía.', 'A laterite block with four blue arrows showing moisture leaving evenly from all sides.'),
                text: q('Nước thoát ra từ mọi mặt viên đá thì cả viên cứng đều hơn, để lâu ngoài trời càng già cứng.', 'When water leaves from every face of a block, it hardens evenly and grows tougher over time outdoors.') },
              { svg: figHeritage, alt: q('Bên trái là bức tường và cổng đá ong ở Đường Lâm; bên phải là dáng tháp cổ Angkor có lõi xây bằng đá ong.', 'On the left a laterite wall and gate in Duong Lam; on the right an Angkor temple tower built with a laterite core.'),
                text: q('Làng cổ Đường Lâm xây đình Mông Phụ, chùa Mía bằng đá ong trét đất trộn trấu; lõi Angkor cũng dùng.', 'Duong Lam’s Mong Phu communal house and Mia pagoda use laterite with clay-husk mortar; Angkor’s core walls use it too.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8lt-c2', 'real-world',
              q('Giả sử xưởng vừa đào 200 viên đá ong còn mềm và muốn chúng cứng đều mọi mặt. Thợ nên xếp các viên thế nào?',
                'Suppose a yard just dug 200 soft laterite blocks and wants them to harden evenly on all sides. How should workers stack them?'),
              [
                [q('Xếp so le, chừa khe hở để nắng gió lùa quanh từng viên đá', 'Stack them staggered with gaps so sun and wind reach every side'),
                  q('Chừa khe hở giúp nắng gió lùa quanh mọi mặt nên cả viên đá thoát ẩm và cứng đều.', 'Gaps let sun and wind reach every face so moisture leaves and each block hardens evenly.'), true],
                [q('Chất thật khít thành một khối đặc cho đỡ tốn chỗ ngoài bãi', 'Pack them tightly into one solid block to save space in the yard'),
                  q('Xếp khít kín mít thì những viên nằm sâu giữa đống có đón được nắng gió không?', 'When blocks are packed tight, can the inner faces get sun and wind to dry?')],
                [q('Phủ kín bạt vải dày lên cả đống đá cho đỡ bám bụi bẩn', 'Cover the whole pile with thick canvas to keep dust off'),
                  q('Phủ kín bạt sẽ giữ hơi ẩm lại quanh đống đá hay giúp nước thoát nhanh hơn?', 'Does covering the pile tightly trap moisture around the blocks or let water escape faster?')],
                [q('Thả hết các viên xuống ao ngâm dài ngày cho chắc phần ruột', 'Drop all the soft blocks into a pond so the cores grow firmer'),
                  q('Ngâm ngập nước thì viên đá còn mềm có trải qua đợt khô nào để kết cứng không?', 'Under pond water, can the still-soft blocks ever dry out to begin hardening?')]
              ],
              q('Để cả viên cứng đều, hơi ẩm cần thoát ra từ mọi mặt. Thợ đá ong xếp các viên so le, chừa khe hở ngoài bãi thoáng cho nắng gió lùa đều quanh từng viên.',
                'For every block to harden evenly, moisture must leave all faces. Laterite workers stack blocks staggered with open gaps so sun and wind reach every side.'),
              { svg: figC2, alt: q('Khung bên trái có sáu viên đá ong mới đào màu vàng nâu chỉ mũi tên sang khung dấu hỏi.', 'A left frame with six freshly cut soft blocks points to a question mark box.') })
          },
          {
            type: 'chain',
            title: q('Lớp đất giàu sắt và rừng nhiệt đới', 'Iron-rich earth and tropical forests'),
            items: [
              { svg: figForest, alt: altForest,
                text: q('Nhiều vùng nhiệt đới có tầng đất giàu sắt nằm dưới lớp đất mặt ẩm nhờ tán cây che phủ.', 'Many tropical regions hold an iron-rich layer kept damp beneath topsoil shaded by tree canopies.') },
              { svg: figErosion, alt: q('Sườn đồi trơ gốc cây dưới mưa, đất mặt trôi đi làm lộ tầng đất giàu sắt bên dưới.', 'A bare slope with tree stumps under rain; topsoil washes away, exposing the iron-rich layer below.'),
                text: q('Mất rừng làm mưa cuốn trôi đất mặt; tầng giàu sắt lộ trần, lâu dần khó mọc lại cây xanh.', 'When forest clears, rain washes away topsoil; the exposed iron-rich layer turns barren and resists new plants.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Ở Bình Yên (Thạch Thất, Hà Nội), một người thợ khoẻ mỗi ngày đào được khoảng 30 viên đá ong.', 'In Binh Yen (Thach That, Hanoi), one strong digger cuts roughly 30 laterite blocks per day.') },
          { type: 'callout', kind: 'myth', text: q('“Đá ong là do ong làm tổ hoặc là nham thạch núi lửa”? Không. Đá ong là đất giàu sắt có lỗ xốp tự nhiên.', '“Laterite is built by bees or cooled volcanic lava”? No. It is iron-rich soil with natural pores.') },
          { type: 'callout', kind: 'model', text: q('Ngoài đời, tốc độ hoá cứng tuỳ đất và thời tiết. Mọi số liệu bảng thử, khối lượng và tỉ lệ phần trăm trong bài đều là giả sử.', 'Real hardening speed varies with soil and weather. All test-table numbers, masses, and percentages in this lesson are made up.') },
          { type: 'callout', kind: 'warning', text: q('Không chơi gần hố đào đất, đá vì bờ đất dễ sạt lở. Viên đá ong nặng dễ dập tay chân; con không tự đào, tự đẽo.', 'Keep away from soil and stone pits because banks can collapse. Heavy blocks crush hands and feet; never dig or chisel stone yourself.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ tóm tắt: viên đá mềm qua nắng mưa thành viên đá cứng; nhớ giàu sắt, khô ướt lặp, khung bền và giữ đất rừng.', 'Summary diagram: soft block under sun and rain becomes hard stone; remember iron-rich, dry-wet cycles, rigid frame, keep forests.') },
        keyPoints: [
          { svg: figComposition, alt: altComposition, text: q('Đá ong giàu oxide sắt; nằm ẩm thì mềm, lên bãi cứng dần.', 'Iron-rich laterite is soft when damp underground and hardens outdoors.') },
          { svg: figFramework, alt: altFramework, text: q('Khô ướt lặp lại giúp tinh thể oxide sắt nối thành khung cứng.', 'Dry-wet cycles grow iron-oxide crystals into a rigid frame.') },
          { svg: figReaction, alt: altReaction, text: q('Một phần là biến đổi hoá học: 2FeO(OH) → Fe₂O₃ + H₂O.', 'Part is chemical change: 2FeO(OH) → Fe₂O₃ + H₂O.') },
          { svg: figForest, alt: altForest, text: q('Giữ tán cây và đất mặt để tầng giàu sắt không lộ trần.', 'Keep tree cover and topsoil so iron-rich earth stays shaded.') }
        ],
        links: [
          { lesson: 'c8-oxides', note: q('Oxide là hợp chất của oxygen với đúng một nguyên tố khác; đá ong giàu oxide sắt và oxide nhôm.', 'An oxide combines oxygen with one other element; laterite is rich in iron and aluminium oxides.') },
          { lesson: 'c8-reactions', note: q('Biến đổi 2FeO(OH) → Fe₂O₃ + H₂O tạo chất mới là sắt(III) oxide và nước, thuộc biến đổi hoá học.', 'The change 2FeO(OH) → Fe₂O₃ + H₂O produces new substances—iron(III) oxide and water—making it a chemical reaction.') }
        ]
      },
      practice: {
        questions: [
          mc('c8lt-p1', 'connect',
            q('Nối với bài Oxide: oxide là hợp chất gồm oxygen và đúng một nguyên tố khác. Bốn thẻ công thức sau đều liên quan tới sắt. Thẻ nào là oxide của sắt?',
              'Link to Oxides: an oxide contains oxygen and exactly one other element. These four formula cards all involve iron. Which card shows an iron oxide?'),
            [
              [q('Thẻ A (FeCl₃) vì gồm đúng hai nguyên tố có mặt sắt', 'Card A (FeCl₃) as it has two elements including iron'),
                q('Thẻ A đúng là có hai nguyên tố sắt và chlorine, nhưng có nguyên tố oxygen không?', 'Card A has two elements, iron and chlorine, but does it contain oxygen?')],
              [q('Thẻ B (Fe₂O₃) vì chỉ gồm hai nguyên tố sắt và oxygen', 'Card B (Fe₂O₃) as it has only iron and oxygen'),
                q('Fe₂O₃ gồm đúng hai nguyên tố là sắt (Fe) và oxygen (O), nên là một oxide của sắt.', 'Fe₂O₃ contains only two elements, iron (Fe) and oxygen (O), so it is an iron oxide.'), true],
              [q('Thẻ C (FeO(OH)) vì có mặt cả hai nguyên tố sắt và oxygen', 'Card C (FeO(OH)) as it contains both iron and oxygen'),
                q('Con đếm đủ số nguyên tố trong FeO(OH) xem: ngoài Fe và O còn có nguyên tố nào nữa?', 'Count every element in FeO(OH): besides Fe and O, what third element is inside?')],
              [q('Thẻ D (Fe) vì đó là nguyên tố sắt tạo nên màu đá ong', 'Card D (Fe) as it is the iron element colouring laterite'),
                q('Fe chỉ gồm một nguyên tố duy nhất, chưa phải hợp chất với oxygen.', 'Fe is a single element alone, not yet a compound with oxygen.')]
            ],
            q('Oxide chỉ gồm đúng hai nguyên tố, trong đó có oxygen. FeCl₃ không có O, FeO(OH) có tới ba nguyên tố (Fe, O, H), còn Fe là đơn chất. Chỉ thẻ B (Fe₂O₃) là oxide của sắt.',
              'An oxide has exactly two elements, one being oxygen. FeCl₃ lacks O, FeO(OH) has three elements (Fe, O, H), and Fe is a single element. Only Card B (Fe₂O₃) is an iron oxide.'),
            { svg: figP1, alt: q('Bốn khung trung tính ghi bốn thẻ công thức: A FeCl₃, B Fe₂O₃, C FeO(OH), D Fe.', 'Four neutral cards showing formulas: A FeCl₃, B Fe₂O₃, C FeO(OH), D Fe.') }),
          mc('c8lt-p2', 'find-error',
            q('Nhìn tường đá ong đỏ nâu, bạn Khoa nói: “Đá ong đỏ là vì mẩu sắt kim loại bên trong bị gỉ sau khi đào lên.” Bạn Khoa nhầm ở chỗ nào?',
              'Seeing a reddish-brown laterite wall, Khoa says: “Laterite is red because pieces of metallic iron inside rust after digging.” Where is Khoa wrong?'),
            [
              [q('Đá ong vốn không hề chứa nguyên tố sắt mà chỉ có đất sét đỏ', 'Laterite contains no iron at all, only natural red clay earth'),
                q('Đá ong rất giàu sắt đấy, chỉ là sắt trong đó nằm ở dạng chất nào thôi?', 'Laterite is actually rich in iron; the question is what chemical form that iron takes.')],
              [q('Mẩu sắt kim loại chỉ bị gỉ khi nằm sâu trong đất, lên bãi lại thôi', 'Metallic iron only rusts deep underground and stops once dug up'),
                q('Kim loại sắt để ngoài mưa nắng có ngừng gỉ không, và trong đất đá ong có sắt kim loại không?', 'Does metallic iron stop rusting in rain and sun, and is metallic iron even in laterite?')],
              [q('Màu đỏ là do đất trộn trấu ở mạch vữa chảy loang khắp mặt viên đá', 'The red shade comes from clay-husk mortar bleeding across every stone'),
                q('Mạch vữa chỉ nằm ở kẽ tường; viên đá mới đào trước khi xây đã có đốm vàng nâu, đỏ nâu rồi.', 'Mortar sits only in the joints; freshly dug blocks already show yellow-brown and reddish spots.')],
              [q('Sắt trong đá ong vốn đã là hợp chất với oxygen từ trước khi đào', 'Iron in laterite was already combined with oxygen before digging'),
                q('Trong đá ong không có sắt kim loại; sắt vốn đã ở dạng hợp chất với oxygen tạo màu vàng, nâu, đỏ.', 'Laterite holds no metallic iron; its iron is already in oxygen compounds giving yellow, brown, and red shades.'), true]
            ],
            q('Trong đá ong không có những mẩu sắt kim loại chờ bị gỉ. Sắt trong đất đá ong vốn đã tồn tại ở dạng hợp chất với oxygen như FeO(OH) màu vàng nâu và Fe₂O₃ màu đỏ nâu ngay từ trong lòng đất.',
              'Laterite does not hold pieces of metallic iron waiting to rust. Its iron is already combined with oxygen—such as yellow-brown FeO(OH) and reddish-brown Fe₂O₃—while still underground.'),
            { svg: figP2, alt: q('Ba khung trung tính: viên đá ong đỏ nâu, chiếc đinh sắt bị gỉ và ô dấu hỏi hỏi Khoa sai ở đâu.', 'Three neutral frames: a reddish-brown laterite block, a rusted iron nail, and a question mark box asking where Khoa is wrong.') }),
          mc('c8lt-p3', 'what-if',
            q('Giả sử thả một viên đá ong đã cứng chắc vào bể nước ngâm liền một tháng. Khi vớt lên, viên đá ấy sẽ thế nào?',
              'Suppose you drop a fully hardened laterite block into a water tank to soak for one whole month. When lifted out, how will it be?'),
            [
              [q('Vẫn cứng chắc, vì khung oxide sắt đã nối liền và không tan', 'Still hard, as its linked iron-oxide frame does not dissolve'),
                q('Khung tinh thể oxide sắt đã kết liền và không tan trong nước nên viên đá không mềm lại.', 'The linked iron-oxide crystal frame does not dissolve in water, so the stone stays hard.'), true],
              [q('Mềm rã thành bùn nhão trở lại giống hệt viên đất sét phơi', 'Turns back into soft mud just like a sun-dried lump of clay'),
                q('Thành giếng đá ong ngâm trong nước hàng trăm năm có rã ra thành bùn không?', 'Do centuries-old laterite well walls sitting in water crumble back into mud?')],
              [q('Tan mất hết màu đỏ nâu vào nước, chỉ còn khung cát trắng', 'Loses all its reddish-brown colour, leaving only white sand'),
                q('Các oxide sắt như Fe₂O₃ có tan được trong nước thường không?', 'Do iron oxides such as Fe₂O₃ dissolve in plain water?')],
              [q('Nở phồng to gấp đôi vì hút nước rồi tự nứt vỡ thành nhiều mảnh', 'Swells to twice its original size and splits into loose pieces'),
                q('Nước có thể thấm vào lỗ xốp, nhưng có phá vỡ được bộ khung oxide sắt cứng bên trong không?', 'Water can fill the tiny pores, yet can it break apart the rigid iron-oxide frame inside?')]
            ],
            q('Đất sét phơi khô gặp nước lại mềm, còn đá ong đã cứng thì không. Khung tinh thể oxide sắt đã nối liền xuyên qua viên đá và không tan trong nước, nên ngâm một tháng hay cả trăm năm ở giếng cổ viên đá vẫn cứng.',
              'Sun-dried clay softens again in water, but hardened laterite does not. Its linked iron-oxide crystal frame does not dissolve in water, so the stone stays hard after a month—or centuries in an old well.'),
            { svg: figP3, alt: q('Viên đá ong cứng ngâm ngập trong bể nước chỉ mũi tên sang khung dấu hỏi về kết quả sau một tháng.', 'A hardened laterite block submerged in a water tank points to a question mark box asking the result after one month.') }),
          {
            id: 'c8lt-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử viên đá ong 20 kg có 44,5% khối lượng là FeO(OH) và toàn bộ chuyển theo 2FeO(OH) → Fe₂O₃ + H₂O. Biết 178 g FeO(OH) sinh 18 g nước. Có bao nhiêu kg nước thoát ra?',
              'Suppose a 20 kg laterite block is 44.5% FeO(OH) by mass and all reacts by 2FeO(OH) → Fe₂O₃ + H₂O. Given 178 g FeO(OH) yields 18 g water, how many kg of water escape?'),
            figure: { svg: figP4, alt: q('Viên đá ong cạnh hai khung ghi đá 20 kg, 44,5% và 178 g sinh 18 g nước; bên dưới hỏi bao nhiêu kg nước thoát ra.', 'A laterite block beside two boxes labelled 20 kg, 44.5% and 178 g to 18 g water; below asks how many kg of water escape.') },
            answer: 0.9, tolerance: 0.01, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 1.8, feedback: q('1,8 kg là khi con dùng 89 g ứng với 18 g nước. Con nhìn lại hệ số 2 trước FeO(OH) xem: đề cho bao nhiêu gam tạo 18 g nước?', '1.8 kg uses 89 g for 18 g of water. Check the 2 in front of FeO(OH): how many grams yield 18 g of water?') },
              { value: 8, feedback: q('8 kg là khối lượng sắt(III) oxide Fe₂O₃ còn lại sau phản ứng. Đề đang hỏi khối lượng chất nào thoát ra?', '8 kg is the iron(III) oxide Fe₂O₃ left behind. Which substance escaping does the question ask for?') },
              { value: 8.9, feedback: q('8,9 kg mới là khối lượng FeO(OH) trong viên đá. Từ lượng đó, chỉ một phần nhỏ tách thành nước thoát ra thôi, đúng không?', '8.9 kg is only the FeO(OH) mass inside the block. Does all of it turn into water, or just a fraction?') }
            ],
            wrongFeedback: q('Con đã tìm khối lượng FeO(OH) trong 20 kg đá trước, rồi tính theo tỉ lệ 178 g sinh 18 g nước chưa?', 'Did you find the mass of FeO(OH) in 20 kg first, then scale by 178 g yielding 18 g of water?'),
            hint: q('44,5% của 20 kg là bao nhiêu, và cứ 178 phần khối lượng chất đó thì sinh mấy phần nước?', 'What is 44.5% of 20 kg, and for every 178 mass parts of it, how many parts of water form?'),
            explain: q('Khối lượng FeO(OH) là 20 · 0,445 = 8,9 kg. Vì 178 g FeO(OH) sinh 18 g nước, lượng nước thoát ra là 8,9 · 18 : 178 = 0,9 kg.',
              'Mass of FeO(OH) is 20 · 0.445 = 8.9 kg. Since 178 g of FeO(OH) yields 18 g of water, the water released is 8.9 · 18 / 178 = 0.9 kg.')
          },
          {
            id: 'c8lt-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm công đoạn làm tường đá ong cổ theo đúng thứ tự từ lúc tìm vỉa đá dưới đất tới khi xây lên tường.',
              'Put these five stages of building an old laterite wall in order, from uncovering the underground layer to laying blocks on the wall.'),
            figure: { svg: figP5, alt: q('Năm ô đánh số 1, 2, 3, 4, 5 nối mũi tên, phía trên ô 1 là viên đá mềm và trên ô 5 là bức tường đá ong.', 'Five boxes numbered 1, 2, 3, 4, 5 joined by arrows, with a soft block above box 1 and a stone wall above box 5.') },
            items: [
              { text: q('Gạt bỏ lớp đất mặt cho lộ vỉa đá ong bên dưới', 'Clear away the topsoil to expose the laterite layer below') },
              { text: q('Đánh rãnh bao quanh viên đá khi đất còn mềm', 'Cut grooves around each block while the earth is soft') },
              { text: q('Bẩy viên đá rời khỏi vỉa đất ẩm bên dưới', 'Pry the soft block loose from the damp layer') },
              { text: q('Xếp các viên ra bãi hở cho đón nắng gió', 'Set the blocks in an open yard for sun and wind') },
              { text: q('Đặt viên đã cứng lên tường, trét mạch đất trộn trấu', 'Lay hardened blocks on the wall with clay-and-husk mortar') }
            ],
            wrongFeedback: q('Con kiểm từng cặp bước: việc đứng trước đã tạo điều kiện cho việc ngay sau chưa?', 'Check each pair of stages: does the earlier step make the next step possible?'),
            hint: q('Chưa gạt lớp đất mặt thì có đánh rãnh được không, và khi viên đá còn mềm đã đặt lên tường được chưa?', 'Can you cut grooves before clearing topsoil, or lay blocks on a wall before they harden?'),
            explain: q('Phải gạt lớp đất mặt cho lộ vỉa rồi mới đánh rãnh quanh viên còn mềm và bẩy rời ra. Sau đó đem xếp ra bãi hở cho cứng dần, cuối cùng mới đặt lên tường và trét mạch đất trộn trấu.',
              'First strip topsoil to expose the layer, cut grooves while soft, and pry blocks loose. Then cure them in an open yard before laying hardened blocks with clay-and-husk mortar.')
          },
          mc('c8lt-p6', 'real-world',
            q('Bảng ghi bốn mẫu đá ong thử (giả sử) theo sức chịu nén và độ hút nước. Tường cần chịu nén ít nhất 3,5 MPa và hút nước không quá 12%. Nên chọn mẫu nào?',
              'The table lists four made-up laterite samples by compressive strength and water absorption. A wall needs at least 3.5 MPa strength and at most 12% absorption. Which sample fits?'),
            [
              [q('Mẫu A vì có sức chịu nén cao nhất trong bốn mẫu', 'Sample A because it has the highest strength of all'),
                q('Mẫu A chịu nén cao nhất, nhưng con nhìn cột hút nước xem: 15% có vượt mức 12% không?', 'Sample A is strongest, yet look at absorption: does 15% exceed the 12% limit?')],
              [q('Mẫu B vì độ hút nước thấp nhất nên ít ngấm mưa nhất', 'Sample B because its absorption is lowest in rain'),
                q('Mẫu B hút nước ít nhất, nhưng sức chịu nén 3,1 MPa có đạt mức tối thiểu 3,5 MPa không?', 'Sample B absorbs least water, yet does 3.1 MPa meet the 3.5 MPa minimum?')],
              [q('Mẫu C vì đạt cả yêu cầu chịu nén lẫn giới hạn hút nước', 'Sample C because it passes both strength and absorption'),
                q('Mẫu C chịu nén 4,0 MPa (≥ 3,5 MPa) và hút nước 10% (≤ 12%), đạt cả hai yêu cầu.', 'Sample C reaches 4.0 MPa (≥ 3.5 MPa) and 10% absorption (≤ 12%), meeting both limits.'), true],
              [q('Mẫu D vì chịu nén vượt hẳn mức 3,5 MPa là đủ xây tường', 'Sample D because its strength beats 3.5 MPa for the wall'),
                q('Mẫu D đúng là vượt 3,5 MPa, nhưng con kiểm tra thêm cột hút nước 14% xem có đạt không?', 'Sample D beats 3.5 MPa, yet check its 14% water absorption: does it meet the limit?')]
            ],
            q('Mẫu A (15%) và mẫu D (14%) đều hút nước vượt mức 12%; mẫu B (3,1 MPa) chịu nén chưa tới 3,5 MPa. Chỉ mẫu C (4,0 MPa và 10%) đạt đồng thời cả hai yêu cầu.',
              'Samples A (15%) and D (14%) exceed the 12% absorption cap, while sample B (3.1 MPa) falls below 3.5 MPa. Only sample C (4.0 MPa and 10%) meets both requirements.'),
            { svg: figP6, alt: q('Bảng bốn mẫu thử: A 6,2 MPa và 15%; B 3,1 MPa và 8%; C 4,0 MPa và 10%; D 5,5 MPa và 14%.', 'Table of four samples: A 6.2 MPa and 15%; B 3.1 MPa and 8%; C 4.0 MPa and 10%; D 5.5 MPa and 14%.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống thực tế về đồi đất giàu sắt và cách hiểu đúng về đá ong. Các tình huống đều là giả sử.',
          'Three real-world situations about iron-rich hills and laterite. All situations are made up.'),
        questions: [
          mc('c8lt-a1', 'real-world',
            q('Giả sử một quả đồi đất giàu sắt bị chặt sạch rừng. Vài mùa mưa nắng sau, mặt đồi đóng lớp vỏ cứng rắn, cuốc không vào. Vì sao?',
              'Suppose an iron-rich hill loses all its forest. After a few rainy and dry seasons, its surface forms a hard crust that hoes cannot break. Why?'),
            [
              [q('Không còn rễ cây giữ đất nên gió thổi hết hạt cát, chỉ còn đá ngầm', 'Without roots, wind blows away all sand, leaving deep bedrock'),
                q('Lớp vỏ cứng hình thành ngay từ chính lớp đất giàu sắt vốn mềm. Gió có thổi ra được lớp đá mới không?', 'The crust forms from the once-soft iron-rich earth itself. Can wind blow a new rock layer into place?')],
              [q('Đất mặt trôi đi, tầng giàu sắt lộ ra chịu nắng mưa lặp lại rồi đóng vỏ', 'Topsoil washes off, exposing iron-rich earth to dry-wet cycles that crust'),
                q('Mất tán cây làm đất mặt bị rửa trôi; tầng giàu sắt lộ ra gặp khô ướt lặp lại nên kết cứng thành vỏ.', 'Losing trees lets rain wash away topsoil; exposed iron-rich earth goes through dry-wet cycles and hardens into a crust.'), true],
              [q('Gốc cây mục nát bên dưới làm mặt đất nén chặt lại thành đá cứng', 'Rotting tree stumps below press the surface earth into hard rock'),
                q('Gốc cây mục lại làm đất tơi xốp hơn; điều gì xảy ra với đất mặt khi mất tán cây che mưa?', 'Rotting roots actually loosen soil; what happens to topsoil when rain hits bare ground?')],
              [q('Nước mưa ngấm xuống làm lớp đất mặt tự đông đặc lại như xi măng khô', 'Rainwater soaks in and makes ordinary topsoil set hard like dry cement'),
                q('Đất mặt ở rừng ẩm quanh năm vẫn tơi xốp; điều gì đã thay đổi khi cây rừng không còn?', 'Forest topsoil stays loose in year-round rain; what changed once the trees were cleared?')]
            ],
            q('Khi mất rừng che phủ, nước mưa cuốn trôi lớp đất mặt. Tầng đất giàu sắt bên dưới lộ ra, trải qua nhiều mùa mưa nắng khô ướt lặp lại rồi kết thành lớp vỏ cứng khó trồng cây.',
              'Without forest cover, rain washes away topsoil. The exposed iron-rich layer below goes through repeated rainy and dry cycles, hardening into a crust that resists planting.'),
            { svg: figA1, alt: q('Ba khung trung tính: sườn đồi trơ gốc dưới nắng mưa, lớp vỏ cứng làm lưỡi cuốc bật ra và khung dấu hỏi.', 'Three neutral frames: a bare hillside with stumps in sun and rain, a hard crust stopping a hoe, and a question mark box.') }),
          mc('c8lt-a2', 'real-world',
            q('Giả sử gia đình có vạt đồi đất giàu sắt còn cây cối, muốn trồng thêm cây mà không để đất đóng vỏ cứng. Nên chọn cách nào?',
              'Suppose a family owns a wooded hillside with iron-rich soil and wants to plant more crops without forming a hard crust. Which approach is best?'),
            [
              [q('Cạo trọc hết cây cỏ cho thoáng sườn đồi để dễ cày cuốc và chăm bón', 'Clear all trees and grass bare so tilling and tending the slope is easy'),
                q('Cạo trọc cây cỏ sẽ làm lớp đất mặt màu mỡ ra sao khi mùa mưa dốc xuống?', 'What happens to fertile topsoil during heavy rain once all trees and grass are stripped?')],
              [q('San gạt lấy lớp đất mặt đem bán rồi trồng cây ngay lên tầng dưới', 'Scrape off the topsoil to sell and plant straight into the lower layer'),
                q('Bỏ lớp đất mặt sẽ làm lộ ngay tầng đất giàu sắt. Gặp nắng mưa lặp lại, tầng đó biến đổi thế nào?', 'Removing topsoil exposes the iron-rich layer at once. What happens to it under sun and rain?')],
              [q('Phát quang sạch rồi để đồi trống suốt mùa khô cho đất được nghỉ ngơi', 'Clear the slope and leave the soil bare all dry season to let it rest'),
                q('Đất trống phơi nắng gắt suốt mùa khô rồi gặp mưa đầu mùa thì dễ xói mòn và đóng vỏ hơn đấy.', 'Bare earth baked through the dry season then hit by early rain erodes and crusts much faster.')],
              [q('Giữ cây che bóng, phủ cỏ lá trên mặt, trồng theo băng ngang sườn dốc', 'Keep shade trees, mulch with grass and leaves, plant across the slope'),
                q('Che phủ mặt đất và trồng theo băng ngang dốc giữ ẩm, giảm trôi đất mặt nên ngăn đóng vỏ cứng.', 'Cover and contour strips keep moisture in and hold topsoil in place, preventing a hard crust.'), true]
            ],
            q('Muốn giữ đất đồi giàu sắt không đóng vỏ cứng, cần giữ lớp đất mặt và độ ẩm bằng cách giữ cây che bóng, phủ cỏ lá lên mặt đất và trồng xen theo băng ngang sườn dốc để cản nước chảy trôi.',
              'To stop iron-rich slopes from crusting, protect topsoil and moisture by keeping shade trees, mulching the ground with grass and leaves, and planting in strips across the slope to slow runoff.'),
            { svg: figA2, alt: q('Sườn đồi còn cây xanh phủ trên lớp đất mặt và tầng đất giàu sắt, chỉ mũi tên sang khung dấu hỏi.', 'A wooded hillside with topsoil over iron-rich soil points to a question mark box.') }),
          {
            id: 'c8lt-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn Lan nói: “Đá ong đào lên để ngoài sân mà cứng được chắc là do nắng nung chín như gạch trong lò.” Con trả lời Lan thế nào?',
              'Lan says: “Fresh laterite hardens outdoors probably because sunlight bakes it like bricks in a kiln.” How do you reply to Lan?'),
            figure: { svg: figA3, alt: q('Ba khung trung tính: viên đá ong dưới mặt trời, lò gạch có ngọn lửa nóng và ô dấu hỏi hỏi trả lời Lan thế nào.', 'Three neutral frames: a laterite block under the sun, a fiery brick kiln, and a question mark box asking how to reply to Lan.') },
            points: [
              q('Nắng ngoài trời không đủ nóng để nung đất như lò gạch.', 'Outdoor sunlight is nowhere near hot enough to fire earth like a brick kiln.'),
              q('Đá ong cứng dần nhờ khô ướt lặp lại, các hợp chất sắt mất bớt nước.', 'Laterite hardens through dry-wet cycles as iron compounds lose water.'),
              q('Tinh thể oxide sắt lớn lên, nối thành khung cứng (2FeO(OH) → Fe₂O₃ + H₂O).', 'Iron-oxide crystals grow into a rigid frame (2FeO(OH) → Fe₂O₃ + H₂O).')
            ],
            model: q('Lan ơi, nắng ngoài sân đâu nóng như lò gạch. Đá ong cứng dần nhờ nhiều đợt khô ướt lặp lại: hợp chất sắt mất bớt nước (2FeO(OH) → Fe₂O₃ + H₂O), tinh thể lớn lên nối thành khung cứng. Cùng loại đất ấy để luôn khô dưới mái hiên vẫn cào được đấy.',
              'Lan, outdoor sunlight is nowhere near brick-kiln heat. Laterite hardens over repeated dry-wet cycles: iron compounds lose water (2FeO(OH) → Fe₂O₃ + H₂O) and crystals grow into a rigid frame. The same earth kept always dry under a roof stays soft enough to scratch.'),
            explain: q('Câu trả lời tốt nói rõ nắng không nung như lò gạch, đá ong cứng dần nhờ khô ướt lặp lại làm hợp chất sắt mất nước và kết thành khung tinh thể cứng.',
              'A good reply explains that sun does not bake like a kiln; repeated dry-wet cycles dehydrate iron compounds and link crystals into a hard frame.')
          }
        ],
        mission: q('Ở nhà, con nặn một viên đất vườn hay đất sét cỡ quả nhãn rồi phơi khô vài ngày. Sau đó thả viên đất khô và một mẩu gạch vụn (đã mòn cạnh) vào cốc nước 30 phút. Quan sát bên nào rã, bên nào còn nguyên, rồi viết một câu: đá ong đã cứng giống bên nào và vì sao? Làm xong rửa tay sạch bằng xà phòng.',
          'At home, shape a small ball of garden earth or clay about the size of a longan and let it dry for a few days. Drop it and a blunt brick chip into a cup of water for 30 minutes. Watch which crumbles and which stays whole, then write one sentence: which one is hardened laterite like, and why? Wash your hands with soap afterwards.')
      },
      review: {
        cards: [
          { id: 'c8lt-r1', front: q('Đá ong gồm những chất chính nào và vì sao có màu vàng, nâu, đỏ?', 'What makes up laterite, and why is it yellow, brown, or red?'),
            back: q('Đá ong là đất giàu oxide sắt và oxide nhôm, lẫn đất sét và cát, xốp như tổ ong. Màu vàng, nâu, đỏ là màu của các hợp chất sắt như FeO(OH) và Fe₂O₃.', 'Laterite is earth rich in iron and aluminium oxides mixed with clay and sand, full of pores. Its yellow, brown, and red shades come from iron compounds such as FeO(OH) and Fe₂O₃.') },
          { id: 'c8lt-r2', front: q('Vì sao đá ong nằm trong đất thì mềm, đưa lên ngoài trời lại cứng dần?', 'Why is laterite soft underground yet gradually hardens outdoors?'),
            back: q('Trong đất luôn ẩm nên khối đất mềm. Ra ngoài trời khô rồi ướt lặp lại, hợp chất sắt mất bớt nước (2FeO(OH) → Fe₂O₃ + H₂O) và tinh thể lớn lên nối thành khung cứng.', 'Constant moisture keeps it soft underground. Repeated outdoor drying and wetting dehydrate iron compounds (2FeO(OH) → Fe₂O₃ + H₂O) and grow crystals into a rigid frame.') },
          { id: 'c8lt-r3', front: q('Vì sao chỉ giữ thật khô dưới mái hiên lại không làm đất đá ong cứng mạnh như ngoài trời?', 'Why does keeping laterite earth always dry indoors fail to harden it as much as outdoors?'),
            back: q('Khô rồi ướt lặp lại giúp các tinh thể oxide sắt lớn dần và nối kết thành khung xuyên qua khối đất; chỉ khô một lần không tạo được lớp vỏ cứng dày như vậy.', 'Repeated drying and wetting help iron-oxide crystals grow and link into a frame through the earth; staying dry once does not build the same thick hard crust.') },
          { id: 'c8lt-r4', front: q('Vì sao đá ong đã cứng ngâm nước không mềm rã lại như viên đất sét phơi?', 'Why does hardened laterite not crumble in water like sun-dried clay?'),
            back: q('Trong đá ong đã cứng, bộ khung tinh thể oxide sắt đã nối liền xuyên qua khối đất và không tan trong nước, nên ngâm lâu vẫn giữ nguyên độ cứng.', 'In hardened laterite, a linked iron-oxide crystal frame runs through the earth and does not dissolve in water, so prolonged soaking leaves it hard.') },
          { id: 'c8lt-r5', front: q('Vì sao phá rừng trên đồi đất giàu sắt dễ làm đất đóng vỏ cứng, và cần giữ đất ra sao?', 'Why does clearing forest on iron-rich hills cause a hard crust, and how do we prevent it?'),
            back: q('Mất rừng làm mưa cuốn trôi đất mặt, lộ tầng giàu sắt chịu khô ướt lặp lại nên đóng vỏ cứng khó trồng cây. Cần giữ tán cây, phủ cỏ lá và trồng theo băng ngang dốc.', 'Clearing trees lets rain erode topsoil, exposing iron-rich earth to dry-wet cycles that form a barren crust. Keep trees, mulch the surface, and plant in contour strips.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
