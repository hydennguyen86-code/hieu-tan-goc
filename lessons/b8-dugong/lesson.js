/* Lesson: b8-dugong — Nước biển đục đi, sao bò biển lại đói? / The sea turns cloudy, so why do dugongs go hungry?:
 * bò biển là thú thở bằng phổi ăn chủ yếu cỏ biển; cỏ biển là thực vật có rễ, thân ngầm, hoa và cần ánh sáng để quang hợp;
 * bùn đất và tảo làm nước đục khiến cỏ chỗ sâu chết trước, kéo theo bò biển thiếu ăn, tôm cá con mất chỗ trú và vòng lặp
 * mất rễ làm bùn bị khuấy đục thêm; rãnh ăn trên đáy mềm và cách cắt lá trên đáy cứng; cách đọc dấu vết, số đo độ sâu–độ trong
 * và giữ thảm cỏ biển, an toàn khi gặp bò biển mắc cạn (bài mở rộng của phần Hệ sinh thái, KHTN 8).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-27; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Danh lục Đỏ Việt Nam 2023, bò biển, http://vnredlist.vast.vn/dsfsd/ [trích]:
 *   hạng CR (cực kì nguy cấp); ở Việt Nam chỉ còn ghi nhận ở vùng biển Côn Đảo và Phú Quốc, ước tính dưới 50 con trưởng thành;
 *   sống ở vùng nước nông nhiều cỏ biển; hay mắc lưới.
 * - Vườn quốc gia Côn Đảo (22/08/2025),
 *   https://www.condaopark.com.vn/vn/gia-phap-bao-ton-quan-the-dugong-tai-vung-bien-con-dao.html [trích]:
 *   điều tra năm 2024 ước khoảng 12 con ở Côn Đảo; cỏ biển từng có ở 12 khu vực, tổng 329,2 ha, năm 2022 chỉ còn ở 2 khu vực
 *   (vịnh Côn Sơn và hòn Bảy Cạnh); cần kiểm soát ô nhiễm, tàu thuyền, lưới, trồng phục hồi cỏ.
 * - AIMS (Viện Khoa học Biển Úc), Seagrasses, https://www.aims.gov.au/docs/projectnet/seagrasses.html [trích]:
 *   cỏ biển cần ánh sáng để quang hợp; rễ và thân ngầm giữ đáy, lá làm nước chảy chậm nên bùn lắng xuống, đáy sáng hơn;
 *   là chỗ ở và nơi lớn lên của nhiều con vật; chất dinh dưỡng dư làm tảo che nắng, bùn lơ lửng, chân vịt, lưới kéo, nạo vét
 *   đều hại cỏ; một bò biển trưởng thành ăn khoảng 28 kg một ngày.
 * - Công viên biển Great Sandy, Queensland,
 *   https://parks.qld.gov.au/parks/great-sandy-marine/about/culture/dugongs [trích]:
 *   có thể ăn 30 kg cỏ biển một ngày, để lại rãnh ăn dễ nhận ra.
 * - CMS Dugong MOU, A Global Assessment of Dugong Status,
 *   https://dugong.cms.int/sites/default/files/publication/A%20Global%20Assessment%20of%20Dugong%20final%20for%20printing%20%281%29.pdf [trích]:
 *   ăn sát đáy; ủi cả thân ngầm và để lại rãnh, cỏ còn lại giữa các rãnh giúp mọc lan lại; khi đáy cứng hoặc thân ngầm dai thì
 *   chỉ cắt lá nên không có rãnh; không thấy rãnh không có nghĩa là không có bò biển.
 * - CMS, Ecology and Conservation of the Dugong,
 *   https://dugong.cms.int/sites/default/files/document/Annex_7_EcologyConservation_of_the_Dugong_0.pdf [trích]:
 *   phần lớn cỏ biển mất do thiếu ánh sáng vì bùn đất và tảo bám; sau một trận lũ và bão, vịnh Hervey (Úc) mất gần hết khoảng
 *   1 000 km² cỏ biển, nhiều con đói, có con đi xa tới 900 km.
 * - Báo cáo đa dạng sinh học quốc gia 2022,
 *   https://nbca.gov.vn/wp-content/uploads/2023/10/Bao-cao-da-dang-sinh-hoc-2022-Final.pdf [trích]:
 *   nước ta có 14 loài cỏ biển; thảm cỏ là nơi ở của tôm, cua, cá con và nguồn ăn của bò biển, rùa xanh.
 *
 * Quy ước số liệu: mọi con số đo trong từng vịnh, diện tích thảm cỏ trong bài tính, bản đồ và tên người ở trò chơi và bài tập
 * là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-dugong/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, dugong = D.dugong, smallFish = D.smallFish,
    shrimp = D.shrimp, grassClump = D.grassClump, sunIcon = D.sunIcon, boat = D.boat,
    anchorIcon = D.anchorIcon, siltDots = D.siltDots, checkMark = D.checkMark, crossMark = D.crossMark;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', WATER = '#bae6fd', MURKY = '#cbd5c0', DEEP = '#1e3a8a',
    SAND = '#fde68a', MUD = '#a8a29e', BROWN = '#92400e', AMBER = '#d97706', SLATE = '#64748b';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (km²|km|ha|kg|m|cm|ngày|tháng|năm|giờ|phút|con)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (km²|km|ha|kg|m|cm|days?|months?|years?|hours?|minutes?|dugongs?)(?![a-z²³])/g, '$1\u00a0$2');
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
  function rainCloud(cx, cy) {
    return dot(cx - 12, cy, 9, '#94a3b8') + dot(cx, cy - 4, 11, '#94a3b8') + dot(cx + 12, cy, 9, '#94a3b8') +
      rect(cx - 12, cy, 24, 9, '#94a3b8') +
      path('M' + (cx - 9) + ',' + (cy + 12) + ' L' + (cx - 11) + ',' + (cy + 20) +
        ' M' + cx + ',' + (cy + 12) + ' L' + (cx - 2) + ',' + (cy + 20) +
        ' M' + (cx + 9) + ',' + (cy + 12) + ' L' + (cx + 7) + ',' + (cy + 20), SURF, 2.2, ' stroke-linecap="round"');
  }

  /* ---------- hook figure: muddy floodwater in bay -> ? why hungry ---------- */
  var figHook = card(
    rect(16, 22, 168, 144, MURKY, SLATE, 2, 10) +
    rect(18, 138, 164, 26, MUD, null, 0, 6) +
    siltDots(24, 30, 152, 92, 24, '#78716c') +
    grassClump(56, 140, 16, 2, false, '#65a30d') + grassClump(102, 140, 14, 2, false, '#65a30d') +
    dugong(116, 86, 0.9, false) +
    go(190, 94, 224, 94, SURF, 5) +
    rect(232, 28, 150, 132, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(307, 110, '?', RED, 40) +
    lab(100, 200, 'biển đục bùn', 'cloudy sea', INK) +
    lab(307, 200, 'sao bị đói?', 'why hungry?', BLUE),
    236
  );

  /* ---------- learning part 1: mammal, seagrass vs seaweed, turbidity, roots & shelter ---------- */
  var figMammal = card(
    rect(16, 22, 368, 148, WATER, LINE, 2, 10) +
    rect(18, 24, 364, 36, '#e0f2fe', null, 0, 6) +
    path('M18,60 H382', SURF, 2.5) +
    dugong(114, 68, 1.1, false) +
    dot(146, 46, 3.2, '#ffffff', SURF) + dot(152, 36, 4.2, '#ffffff', SURF) +
    rect(18, 144, 364, 24, SAND, null, 0, 6) +
    grassClump(246, 146, 34, 3, true) + grassClump(292, 146, 38, 4, true) + grassClump(338, 146, 34, 3, true) +
    dugong(254, 106, 0.95, false) +
    lab(200, 212, 'thở phổi, ăn cỏ biển', 'breathes air, eats grass', BLUE),
    252
  );

  var figSeagrass = card(
    rect(16, 22, 168, 148, '#fef2f2', RED, 2, 10) +
    '<ellipse cx="96" cy="144" rx="42" ry="14" fill="#64748b" stroke="' + LINE + '" stroke-width="1.6"/>' +
    path('M76,136 Q62,102 80,68 M96,134 Q108,96 92,58 M114,136 Q126,104 114,72', '#854d0e', 5, ' stroke-linecap="round"') +
    crossMark(162, 44, 10) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, '#dcfce7', GREEN, 2, 10) +
    sunIcon(354, 46, 9) +
    rect(218, 134, 164, 34, SAND, null, 0, 6) +
    grassClump(264, 136, 46, 3, true) + grassClump(308, 136, 52, 4, true) + grassClump(348, 136, 44, 3, true) +
    dot(294, 78, 4, '#f43f5e') + dot(322, 82, 4, '#f43f5e') +
    lab(100, 212, 'rong bám đá', 'rock seaweed', RED) +
    lab(300, 212, 'cỏ có rễ, hoa', 'roots & flowers', GREEN),
    252
  );

  var figTurbidity = card(
    rect(16, 22, 168, 148, WATER, SURF, 2, 10) +
    sunIcon(52, 46, 9) +
    path('M64,58 L96,118 M74,52 L134,116', '#f59e0b', 2.5, ' stroke-dasharray="5 4"') +
    rect(18, 140, 164, 28, SAND, null, 0, 6) +
    grassClump(60, 142, 40, 3, true) + grassClump(102, 142, 44, 4, true) + grassClump(144, 142, 38, 3, true) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, MURKY, LINE, 2, 10) +
    sunIcon(252, 46, 9) +
    path('M264,58 L278,80 M274,52 L292,76', '#f59e0b', 2.5, ' stroke-dasharray="4 4"') +
    siltDots(224, 58, 152, 74, 24, '#78716c') +
    rect(218, 140, 164, 28, MUD, null, 0, 6) +
    grassClump(272, 142, 14, 2, false, '#65a30d') + grassClump(332, 142, 12, 2, false, '#65a30d') +
    lab(100, 212, 'nước trong', 'clear water', GREEN) +
    lab(300, 212, 'nước đục', 'cloudy water', RED),
    252
  );

  var figLoop = card(
    rect(16, 22, 368, 148, WATER, LINE, 2, 10) +
    rect(18, 134, 364, 34, SAND, null, 0, 6) +
    grassClump(76, 136, 48, 4, true) + grassClump(134, 136, 52, 4, true) +
    grassClump(192, 136, 50, 4, true) + grassClump(250, 136, 52, 4, true) + grassClump(308, 136, 48, 4, true) +
    go(30, 56, 86, 56, SURF, 3.8) + go(108, 56, 142, 56, SURF, 2.4) +
    smallFish(166, 94, 0.95) + smallFish(278, 102, 0.9, '#3b82f6') +
    shrimp(112, 118, 0.9) + shrimp(226, 120, 0.9) +
    lab(200, 212, 'rễ giữ bùn, che tôm cá', 'roots hold mud, shelter', GREEN),
    252
  );

  /* ---------- learning part 2: eating amount, trails vs hard bed, Con Dao drop ---------- */
  var figEat = card(
    rect(16, 22, 368, 148, WATER, LINE, 2, 10) +
    rect(18, 134, 364, 34, SAND, null, 0, 6) +
    path('M42,138 H134', BROWN, 4, ' stroke-linecap="round"') +
    dugong(162, 102, 1.35, false) +
    grassClump(238, 136, 42, 4, true) + grassClump(282, 136, 44, 4, true) + grassClump(328, 136, 40, 4, true) +
    lab(200, 212, 'ăn 28–30 kg cỏ mỗi ngày', 'eats 28–30 kg a day', BLUE),
    252
  );

  var figTrails = card(
    rect(16, 22, 168, 148, '#bbf7d0', GREEN, 2, 10) +
    path('M34,64 Q98,42 166,70', SAND, 14, ' stroke-linecap="round"') +
    path('M32,126 Q104,148 166,118', SAND, 14, ' stroke-linecap="round"') +
    grassClump(74, 104, 16, 2, false) + grassClump(122, 104, 16, 2, false) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, '#e0f2fe', LINE, 2, 10) +
    rect(218, 138, 164, 30, '#94a3b8', null, 0, 6) +
    grassClump(256, 140, 18, 3, false) + grassClump(300, 140, 18, 3, false) + grassClump(344, 140, 18, 3, false) +
    path('M236,118 H364', SLATE, 2, ' stroke-dasharray="5 4"') +
    dugong(300, 74, 0.9, false) +
    lab(100, 212, 'rãnh chừa cỏ', 'trails & grass', GREEN) +
    lab(300, 212, 'chỉ cắt lá', 'crops leaves', BLUE),
    252
  );

  var figProtect = (function () {
    var s = rect(16, 22, 164, 148, '#dcfce7', GREEN, 2, 10);
    for (var i = 0; i < 12; i++) {
      var px = 44 + (i % 4) * 36, py = 54 + Math.floor(i / 4) * 42;
      s += '<ellipse cx="' + px + '" cy="' + py + '" rx="12" ry="8" fill="#16a34a" stroke="' + GREEN + '" stroke-width="1.4"/>';
    }
    s += go(186, 96, 214, 96, RED, 5) + rect(220, 22, 164, 148, '#fef2f2', RED, 2, 10);
    for (var j = 0; j < 12; j++) {
      var qx = 248 + (j % 4) * 36, qy = 54 + Math.floor(j / 4) * 42;
      if (j === 5 || j === 10) {
        s += '<ellipse cx="' + qx + '" cy="' + qy + '" rx="12" ry="8" fill="#16a34a" stroke="' + GREEN + '" stroke-width="1.4"/>';
      } else {
        s += '<ellipse cx="' + qx + '" cy="' + qy + '" rx="12" ry="8" fill="none" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="3 3"/>';
      }
    }
    return card(s + lab(100, 212, 'từng 12 vùng', 'was 12 areas', GREEN) + lab(300, 212, '2022: 2 vùng', '2022: 2 areas', RED), 252);
  })();

  /* ---------- summary map ---------- */
  var figSummary = card(
    rect(16, 18, 152, 108, WATER, SURF, 2, 10) +
    sunIcon(48, 42, 8) + rect(18, 102, 148, 22, SAND, null, 0, 6) +
    grassClump(66, 104, 34, 3, true) + grassClump(116, 104, 36, 3, true) + smallFish(92, 68, 0.8) +
    go(174, 72, 226, 72, GREEN, 5) +
    rect(232, 18, 152, 108, '#dcfce7', GREEN, 2, 10) +
    rect(234, 102, 148, 22, SAND, null, 0, 6) +
    dugong(308, 62, 0.95, false) + grassClump(278, 104, 24, 3, false) + shrimp(342, 92, 0.85) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(100, 168, 'nước trong', 'clear water', BLUE) +
    lab(300, 168, 'cỏ quang hợp', 'grass grows', GREEN) +
    lab(100, 228, 'rễ giữ bùn', 'roots hold', AMBER) +
    lab(300, 228, 'bò biển đủ ăn', 'dugongs fed', BLUE),
    274
  );

  /* ---------- question figures (NO answers shown!) ---------- */
  var figC1 = card(
    '<polygon points="18,62 72,62 54,32 18,32" fill="#a8a29e" stroke="' + LINE + '" stroke-width="1.8"/>' +
    same(124, 42, '1 km', BROWN, 22) +
    path('M78,54 H168', BROWN, 2.5, ' stroke-dasharray="4 3"') +
    rect(322, 12, 54, 44, '#f8fafc', SLATE, 2, 8, ' stroke-dasharray="5 3"') +
    same(349, 43, '?', RED, 28) +
    rect(16, 62, 368, 108, MURKY, LINE, 2, 8) +
    siltDots(74, 68, 296, 52, 26, '#78716c') +
    '<polygon points="18,168 18,118 210,118 260,156 382,156 382,168" fill="' + SAND + '" stroke="' + LINE + '" stroke-width="1.6"/>' +
    grassClump(118, 118, 26, 3, false) + grassClump(164, 118, 26, 3, false) +
    grassClump(286, 156, 22, 3, false) + grassClump(330, 156, 22, 3, false) +
    lab(118, 208, 'cỏ chỗ nông', 'shallow grass', GREEN) +
    lab(294, 208, 'cỏ chỗ sâu?', 'deep grass?', RED),
    248
  );

  var figC2 = card(
    rect(16, 20, 368, 152, WATER, LINE, 2, 10) +
    rect(18, 22, 364, 28, '#fef3c7', null, 0, 6) +
    '<polygon points="24,50 86,50 68,26 34,26" fill="#a8a29e" stroke="' + LINE + '" stroke-width="1.8"/>' +
    siltDots(42, 54, 140, 38, 22, '#78716c') +
    go(88, 70, 174, 102, BROWN, 4) +
    rect(188, 92, 178, 68, '#bbf7d0', GREEN, 2, 14) +
    grassClump(224, 148, 28, 3, false) + grassClump(276, 148, 30, 3, false) + grassClump(328, 148, 28, 3, false) +
    rect(36, 98, 86, 62, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(79, 141, '?', RED, 36) +
    lab(200, 208, 'chỉ đủ tiền cho một việc', 'budget for one action', BLUE),
    248
  );

  var figP1 = card(
    rect(16, 20, 368, 150, WATER, LINE, 2, 10) +
    sunIcon(68, 46, 10) +
    path('M82,56 L112,96 M68,62 L68,94', '#f59e0b', 2.4, ' stroke-dasharray="5 4"') +
    rect(18, 114, 172, 54, SAND, null, 0, 6) +
    grassClump(56, 116, 30, 3, true) + grassClump(102, 116, 34, 3, true) + grassClump(148, 116, 30, 3, true) +
    rect(198, 76, 184, 92, DEEP, null, 0, 6) +
    rect(198, 152, 184, 16, '#334155', null, 0, 4) +
    rect(256, 88, 76, 54, '#f8fafc', SLATE, 2, 8, ' stroke-dasharray="5 3"') +
    same(294, 126, '?', RED, 34) +
    lab(104, 208, 'đáy nông sáng', 'sunlit shallow', GREEN) +
    lab(296, 208, 'đáy sâu tối', 'deep & dark', BLUE),
    248
  );

  var figP2 = card(
    rect(18, 22, 204, 144, '#bbf7d0', GREEN, 2, 10) +
    path('M36,68 Q112,42 204,76', SAND, 14, ' stroke-linecap="round"') +
    path('M36,130 Q116,150 202,118', SAND, 14, ' stroke-linecap="round"') +
    grassClump(88, 106, 16, 2, false) + grassClump(144, 104, 16, 2, false) +
    dugong(168, 66, 0.72, true) +
    rect(242, 38, 138, 112, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(311, 108, '?', RED, 38) +
    lab(200, 204, 'rãnh ăn có phá cỏ không?', 'do trails ruin grass?', RED),
    244
  );

  var figP3 = card(
    rect(18, 22, 204, 144, MURKY, LINE, 2, 10) +
    rect(20, 136, 200, 28, MUD, null, 0, 6) +
    go(34, 58, 106, 58, SURF, 3.8) + go(108, 86, 186, 86, SURF, 3.8) +
    siltDots(34, 70, 170, 62, 24, '#78716c') +
    rect(242, 38, 138, 112, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(311, 108, '?', RED, 38) +
    lab(200, 204, 'mất hết cỏ, nước ra sao?', 'no grass: what happens?', BLUE),
    244
  );

  var figP4 = card(
    rect(14, 16, 176, 68, '#dcfce7', GREEN, 2, 10, ' class="p4-tile"') +
    lab(102, 46, 'có 50 ha', '50 ha total', GREEN) +
    rect(210, 16, 176, 68, '#fee2e2', RED, 2, 10, ' class="p4-tile"') +
    lab(298, 46, 'chết 15 ha', '15 ha lost', RED) +
    rect(14, 100, 176, 68, '#e0f2fe', SURF, 2, 10, ' class="p4-tile"') +
    lab(102, 130, '4 kg/ha', '4 kg per ha', BLUE) +
    rect(210, 100, 176, 68, '#ffedd5', AMBER, 2, 10, ' class="p4-tile"') +
    lab(298, 130, '30 kg/con', '30 kg/dugong', AMBER) +
    lab(200, 206, 'nuôi tối đa ? con', 'max ? dugongs', RED),
    246
  );

  var figP5 = card(
    rainCloud(56, 28) + dugong(340, 36, 0.8, false) +
    rect(22, 70, 68, 68, '#dbeafe', BLUE, 3, 10) + same(56, 112, '1', BLUE, 28) +
    go(94, 104, 114, 104, LINE, 4) +
    rect(118, 70, 68, 68, '#dbeafe', BLUE, 3, 10) + same(152, 112, '2', BLUE, 28) +
    go(190, 104, 210, 104, LINE, 4) +
    rect(214, 70, 68, 68, '#dbeafe', BLUE, 3, 10) + same(248, 112, '3', BLUE, 28) +
    go(286, 104, 306, 104, LINE, 4) +
    rect(310, 70, 68, 68, '#dbeafe', BLUE, 3, 10) + same(344, 112, '4', BLUE, 28),
    196
  );

  var figP6 = card(
    lab(42, 32, 'Chỗ', 'Spot', INK) +
    lab(156, 32, 'Sâu đáy', 'Bed depth', BLUE) +
    lab(310, 32, 'Đủ sáng', 'Light depth', AMBER) +
    path('M14,66 H386', SLATE, 2) +
    rect(14, 72, 372, 42, '#f1f5f9', null, 0, 6) +
    same(42, 101, 'A', INK) + same(156, 101, '5 m', BLUE) + same(310, 101, '2 m', AMBER) +
    same(42, 143, 'B', INK) + same(156, 143, '4 m', BLUE) + same(310, 143, '3 m', AMBER) +
    rect(14, 156, 372, 42, '#f1f5f9', null, 0, 6) +
    same(42, 185, 'C', INK) + same(156, 185, '2 m', BLUE) + same(310, 185, '3 m', AMBER) +
    same(42, 227, 'D', INK) + same(156, 227, '6 m', BLUE) + same(310, 227, '4 m', AMBER) +
    lab(200, 256, 'chỗ nào trồng cỏ sống?', 'where can grass live?', RED),
    290
  );

  var figA1 = card(
    rect(18, 22, 204, 144, '#bbf7d0', GREEN, 2, 10) +
    rect(82, 36, 72, 28, '#e0f2fe', LINE, 2, 10) +
    dot(102, 50, 8, '#38bdf8', LINE) + dot(134, 50, 8, '#38bdf8', LINE) +
    path('M36,104 Q112,84 202,110', SAND, 14, ' stroke-linecap="round"') +
    path('M42,142 Q120,126 198,146', SAND, 12, ' stroke-linecap="round"') +
    rect(242, 38, 138, 112, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(311, 108, '?', RED, 38) +
    lab(200, 204, 'không thấy con, có rãnh', 'no dugong, fresh trails', BLUE),
    244
  );

  var figA2 = card(
    rect(16, 22, 368, 144, WATER, LINE, 2, 10) +
    rect(18, 128, 194, 36, SAND, null, 0, 6) +
    grassClump(54, 130, 28, 3, false) + grassClump(102, 130, 30, 3, false) + grassClump(150, 130, 28, 3, false) +
    rect(212, 114, 170, 50, DEEP, null, 0, 6) +
    boat(126, 70, 0.95) + anchorIcon(180, 82, 0.8) +
    dugong(78, 92, 0.65, false) +
    rect(294, 32, 78, 62, '#f8fafc', SLATE, 2, 8, ' stroke-dasharray="5 3"') +
    same(333, 76, '?', RED, 34) +
    lab(200, 204, 'ca nô qua vùng cỏ nông', 'boat near shallow grass', BLUE),
    244
  );

  var figA3 = card(
    '<polygon points="72,38 36,106 108,106" fill="#fef08a" stroke="' + RED + '" stroke-width="4" stroke-linejoin="round"/>' +
    path('M72,58 V82', RED, 5, ' stroke-linecap="round"') + dot(72, 94, 3.8, RED) +
    rect(46, 124, 52, 68, '#fef2f2', RED, 2, 8) + grassClump(72, 178, 30, 3, false) + crossMark(72, 158, 16) +
    '<circle cx="200" cy="110" r="54" fill="#e0f2fe" stroke="' + SURF + '" stroke-width="4"/>' +
    dugong(184, 124, 0.72, false) + go(194, 102, 220, 84, BLUE, 4) +
    dot(228, 74, 8, BLUE) + rect(220, 84, 16, 26, BLUE, null, 0, 5) +
    rect(282, 34, 96, 70, '#dcfce7', GREEN, 2, 10) + grassClump(312, 92, 32, 3, true) + grassClump(348, 92, 32, 3, true) +
    rect(282, 122, 96, 70, '#e0f2fe', SURF, 2, 10) + checkMark(330, 158),
    222
  );

  var altMammal = q('Bò biển ngoi lên mặt nước thở bằng phổi, bên cạnh một con khác lặn ăn cỏ biển ở đáy nông.',
    'A dugong surfaces to breathe air with lungs while another dives to graze seagrass on the shallow seabed.');
  var altSeagrass = q('Bên trái là rong bám đá có dấu gạch chéo đỏ. Bên phải là cỏ biển có rễ, thân ngầm, lá xanh và hoa nhỏ dưới nắng.',
    'On the left, rock seaweed has a red cross. On the right, seagrass grows with roots, rhizomes, green blades and tiny flowers under sunlight.');
  var altTurbidity = q('Bên trái nước trong, ánh nắng chiếu tới thảm cỏ xanh dày. Bên phải nước đục bùn, nắng bị chặn và cỏ dưới đáy thưa héo.',
    'On the left, clear water lets sun reach lush seagrass. On the right, muddy water blocks sunlight and seabed grass thins out.');
  var altLoop = q('Thảm cỏ biển có rễ bám chặt bùn đáy, dòng nước chảy chậm lại, tôm và cá con trú ẩn giữa các lá cỏ.',
    'Rooted seagrass binds bottom mud, slows the current, and shelters shrimp and young fish among its blades.');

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
    id: 'b8-dugong',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng hệ sinh thái. Nước biển đục đi, sao bò biển lại đói?',
      'Ecosystem extension. The sea turns cloudy, so why do dugongs go hungry?'),
    terms: [
      q('bò biển (dugong)', 'dugong'),
      q('cỏ biển', 'seagrass'),
      q('độ trong của nước', 'water clarity'),
      q('thân ngầm', 'rhizome'),
      q('rãnh ăn', 'feeding trail')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Báo Tuổi Trẻ', verified: '2026-12-27', title: q('Bò biển bơi ven bờ Côn Đảo', 'A dugong swimming off Con Dao (Vietnamese)'), url: 'https://www.youtube.com/watch?v=mbhdYxjJ6sM' },
      { kind: 'video', lang: 'en', source: 'Nat Geo Animals', verified: '2026-12-27', title: q('Bò biển, máy hút bụi của đại dương (tiếng Anh)', "The Dugong: the Ocean's Vacuum Cleaner"), url: 'https://www.youtube.com/watch?v=9aBNLa--uR4' }
    ],
    steps: {
      hook: {
        scenario: q('Sau một trận bão lũ lớn ở vịnh Hervey (Úc), nước sông mang theo bùn đất đổ ra vịnh làm nước biển đục ngầu. Cơn bão qua rồi, vậy mà sau đó nhiều con bò biển trong vịnh lại bị đói, có con phải bơi đi rất xa.',
          'After a huge storm and flood in Hervey Bay (Australia), muddy river water clouded the bay. Once the storm passed, many dugongs there went hungry and some swam very far away.'),
        prompt: q('Theo con, vì sao nước biển đục đi lại khiến bò biển thiếu ăn?',
          'Why does cloudy seawater leave dugongs short of food?'),
        figure: { svg: figHook, alt: q('Bên trái là vịnh biển đục bùn có con bò biển bơi qua đám cỏ thưa. Mũi tên chỉ sang khung dấu hỏi.',
          'On the left is a muddy bay with a dugong swimming over sparse grass. An arrow points to a question mark box.') },
        options: [
          { text: q('Nước đục che khuất cá nhỏ nên bò biển khó săn mồi', 'Cloudy water hides small fish dugongs try to hunt') },
          { text: q('Nước đục chặn nắng nên cỏ biển dưới đáy chết dần đi', 'Cloudy water blocks light so bottom seagrass dies out') },
          { text: q('Bùn đất chui vào mang làm bò biển không thở được dưới nước', 'Mud clogs their gills so dugongs cannot breathe under water') }
        ],
        answer: 1,
        reveal: q('Bò biển là thú thở bằng phổi, ăn chủ yếu cỏ biển. Nước đục chặn nắng làm cỏ chết dần. Sau trận lũ ở vịnh Hervey, gần 1 000 km² cỏ biển biến mất, có con đi xa 900 km tìm ăn. Cỏ biển sống thế nào và mất cỏ gây ra chuyện gì?',
          'Dugongs are lung-breathing mammals that eat mainly seagrass. Cloudy water blocks sunlight so seagrass dies back. After floods in Hervey Bay, nearly 1,000 km² of seagrass vanished, and some dugongs travelled 900 km for food. How does seagrass grow, and what follows when it disappears?')
      },
      explore: {
        intro: q('Mọi vùng vịnh, mẫu quan sát và tình huống dưới đây đều là giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All bays, samples and cases below are made up. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'b8-dugong/lab',
        tasks: [
          { id: 'b8dg-t1', auto: true, text: q('Mở Cỏ ở đây ra sao? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How does the seagrass fare? Get 4 cases right on the first guess.') },
          { id: 'b8dg-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'b8dg-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao một thay đổi trên đất liền cách xa bãi cỏ vẫn có thể làm cỏ biển thưa đi?', 'Answer for yourself, then tick: why can a change on land far from the meadow still make seagrass thin out?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao nước biển đục lại hại bò biển?', 'Why does cloudy seawater hurt dugongs?'),
            items: [
              { svg: figMammal, alt: altMammal,
                text: q('Bò biển là thú biển, ngoi lên thở bằng phổi và ăn chủ yếu cỏ biển ở vùng nước nông.', 'Dugongs are marine mammals that surface to breathe with lungs and eat mainly seagrass in shallow water.') },
              { svg: figSeagrass, alt: altSeagrass,
                text: q('Cỏ biển là cây có rễ, thân ngầm và hoa, cần ánh sáng chiếu tới đáy để quang hợp.', 'Seagrass is a flowering plant with roots and rhizomes that needs sunlight on the seabed to photosynthesise.') },
              { svg: figTurbidity, alt: altTurbidity,
                text: q('Khi bùn đất hay tảo dày làm nước đục, ánh sáng tới đáy giảm mạnh nên thảm cỏ yếu và chết dần.', 'When silt or thick algae clouds the water, light reaching the bed drops and the seagrass dies back.') },
              { svg: figLoop, alt: altLoop,
                text: q('Rễ cỏ giữ bùn đáy, lá cỏ làm nước chậm để bùn lắng và che chở tôm, cua, cá con.', 'Seagrass roots hold seabed mud, while leaves slow currents so silt settles and shelter shrimp, crabs and young fish.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Việt Nam có 14 loài cỏ biển. Bò biển ở mức cực kì nguy cấp, ước dưới 50 con trưởng thành ở vùng biển Côn Đảo và Phú Quốc.', 'Vietnam has 14 seagrass species. Dugongs are critically endangered here, with under 50 adults estimated off Con Dao and Phu Quoc.') },
          { type: 'callout', kind: 'myth', text: q('Cỏ biển cũng là rong biển? Không. Rong không có rễ thật hay hoa, còn cỏ biển là cây có rễ, thân ngầm và hoa mọc trên đáy cát, bùn.', 'Is seagrass just seaweed? No. Seaweed has no true roots or flowers, while seagrass is a flowering plant rooted in sand or mud.') },
          {
            type: 'check',
            question: mc('b8dg-c1', 'explain',
              q('Giả sử một công trình đổ đất ở cửa sông, cách thảm cỏ biển 1 km. Không ai chạm vào cỏ, vậy mà cỏ chỗ sâu chết trước cỏ chỗ nông. Vì sao?',
                'Suppose a project dumps soil at a river mouth 1 km from a seagrass meadow. Nobody touches the grass, yet deeper grass dies before shallower grass. Why?'),
              [
                [q('Nước sâu lạnh hơn nên bùn làm cỏ biển héo ngay', 'Deeper water is colder so mud wilts seagrass fast'),
                  q('Vùng biển nông ven bờ nhiệt đới có lạnh tới mức làm héo cỏ không? Con nghĩ tới ánh sáng chiếu xuống đáy.', 'Does tropical coastal water get cold enough to wilt grass? Think about sunlight reaching the seabed.')],
                [q('Bùn chỉ chìm ở đáy sâu nên nước chỗ nông vẫn trong hoàn toàn', 'Silt sinks only over deep beds, leaving shallow water totally clear'),
                  q('Dòng nước cuốn bùn lan khắp vịnh. Nếu cả hai chỗ đều đục, chỗ nào ánh nắng đi qua lớp nước dày hơn?', 'Currents spread silt across the bay. If both spots are cloudy, where does light pass through thicker water?')],
                [q('Bùn trôi làm đục vịnh, chỗ sâu thiếu nắng trước chỗ nông', 'Drifting silt clouds the bay; deeper grass loses light first'),
                  q('Ánh sáng qua lớp nước đục càng dày càng yếu nên cỏ sâu hụt sáng trước.', 'Sunlight weakens through thicker cloudy water, so deeper grass runs short first.'), true]
              ],
              q('Dòng nước cuốn bùn đất từ cửa sông lan xa hàng cây số khắp vịnh. Đáy càng sâu thì cột nước đục bên trên càng dày, nên cỏ chỗ sâu chết trước cỏ chỗ nông.',
                'Currents spread silt kilometres from the river mouth across the bay. A thicker column of cloudy water sits over deeper beds, so deeper grass dies before shallow grass.'),
              { svg: figC1, alt: q('Bờ trái đổ đất cách thảm cỏ 1 km, bùn lan khắp vịnh đục che phía trên cỏ chỗ nông và cỏ chỗ sâu, góc trên có dấu hỏi.', 'Soil dumped on the left 1 km away spreads silt over both shallow grass and deeper grass, with a question mark at top right.') })
          },
          {
            type: 'chain',
            title: q('Dấu vết trên đáy và cách giữ thảm cỏ biển', 'Seabed clues and protecting seagrass meadows'),
            items: [
              { svg: figEat, alt: q('Bò biển lớn ăn sát đáy thảm cỏ biển, tạo một rãnh dài trên cát.', 'A large dugong grazes near the seabed, leaving a trail across the sand.'),
                text: q('Một con bò biển trưởng thành ăn khoảng 28–30 kg cỏ biển mỗi ngày, thường ủi cả thân ngầm tạo rãnh hẹp.', 'An adult dugong eats about 28–30 kg of seagrass a day, often digging up rhizomes to leave narrow trails.') },
              { svg: figTrails, alt: q('Bên trái nhìn từ trên xuống có rãnh ăn xen giữa cỏ xanh. Bên phải ở đáy cứng cỏ dai, bò biển chỉ cắt gọn đầu lá.', 'On the left, a top view shows grazing trails with green grass between them. On the right, on a hard seabed a dugong only crops leaf tips.'),
                text: q('Trên đáy mềm, rãnh ăn thường còn cỏ xen giữa. Gặp đáy cứng hay cỏ dai, bò biển chỉ cắt lá.', 'On soft beds, grazing trails usually leave grass between them. On hard beds or tough grass, dugongs only crop the leaves.') },
              { svg: figProtect, alt: q('Bên trái là 12 vùng cỏ biển xanh ngày trước ở Côn Đảo. Mũi tên đỏ chỉ sang bên phải chỉ còn 2 vùng xanh vào năm 2022.', 'On the left, 12 green seagrass areas off Con Dao in the past. A red arrow points right to only 2 remaining areas in 2022.'),
                text: q('Ở Côn Đảo, cỏ biển từng rộng 329,2 ha ở 12 khu vực, năm 2022 chỉ còn 2 khu vực.', 'Off Con Dao, seagrass once covered 329.2 ha across 12 areas, yet by 2022 remained in only 2 areas.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Điều tra năm 2024 ở Côn Đảo ước còn khoảng 12 con bò biển. Giữ nước trong, giảm ô nhiễm và trồng phục hồi cỏ là cách giữ đàn lâu dài.', 'A 2024 survey estimated about 12 dugongs off Con Dao. Keeping water clear, cutting pollution and restoring seagrass help them last.') },
          { type: 'callout', kind: 'myth', text: q('Không thấy rãnh ăn trên đáy là chắc chắn không có bò biển? Chưa chắc, vì trên đáy cứng hoặc cỏ dai nó chỉ cắt lá nên không để lại rãnh.', 'No feeding trails on the seabed means no dugongs? Not necessarily: on hard beds or tough grass they only crop leaves, leaving no trail.') },
          {
            type: 'check',
            question: mc('b8dg-c2', 'real-world',
              q('Giả sử công trình đổ đất ở cửa sông gần thảm cỏ biển vẫn phải làm tiếp. Chỉ đủ tiền cho một việc để giữ thảm cỏ, việc nào có ích nhất?',
                'Suppose a soil-dumping project at a river mouth near seagrass must continue. With money for only one action to protect the seagrass meadow, which helps most?'),
              [
                [q('Quây màn chắn bùn quanh chỗ đổ đất để bùn lắng tại chỗ', 'Put silt curtains around the dump site so mud settles'),
                  q('Giữ bùn tại chỗ đổ đất giúp nước quanh thảm cỏ đỡ đục và đủ nắng.', 'Holding silt at the dump site keeps water over the meadow clearer and brighter.'), true],
                [q('Trồng thêm cỏ con ngay trong vùng nước đang đục bùn', 'Plant young seagrass right inside the muddy water'),
                  q('Nước đang đục chặn mất ánh sáng thì cỏ mới trồng có quang hợp để sống được không?', 'While cloudy water blocks sunlight, can newly planted seagrass photosynthesise and survive?')],
                [q('Thả thêm rong tươi xuống vịnh mỗi tuần cho bò biển ăn', 'Drop fresh seaweed into the bay every week for dugongs'),
                  q('Thả rong có giữ được thảm cỏ đang thiếu nắng, và đủ thay 28–30 kg cỏ mỗi ngày không?', 'Does dropping seaweed save the shaded seagrass, or replace 28–30 kg of seagrass a day?')],
                [q('Chuyển việc đổ đất sang ban đêm để tránh giờ mặt trời chiếu', 'Dump the soil only at night to avoid sunny daytime hours'),
                  q('Bùn đổ xuống ban đêm có lắng sạch ngay trước sáng hôm sau không, hay vẫn trôi ra làm đục vịnh?', 'Does mud dumped at night clear completely before dawn, or does it still drift out and cloud the bay?')]
              ],
              q('Chặn bùn lan ra ngay từ nguồn giúp bảo vệ ánh sáng cho cả thảm cỏ biển. Trồng cỏ trong nước đục thì cây vẫn chết, còn đổ đất ban đêm bùn vẫn trôi sang ngày hôm sau.',
                'Blocking silt at its source protects sunlight across the whole meadow. Grass planted in muddy water still dies, and soil dumped at night still drifts out the next day.'),
              { svg: figC2, alt: q('Bản đồ vịnh có bờ cát và chỗ đổ đất bên trái, vệt bùn trôi về phía thảm cỏ biển xanh bên phải, kèm khung dấu hỏi.', 'A bay map with a sandy shore and soil dump on the left, a mud plume drifting toward green seagrass on the right, and a question mark box.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không xả rác, không giẫm hay nhổ cỏ biển. Thấy bò biển mắc cạn thì đứng xa, không tự kéo, báo người lớn gọi cơ quan bảo tồn.', 'Do not litter, step on or pull seagrass. If a dugong is stranded, stay back, never pull it, and ask an adult to call conservation officers.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ nối nước trong, ánh nắng và cỏ biển quang hợp với rễ giữ bùn, cá con trú ẩn và bò biển đủ ăn.', 'Diagram linking clear water, sunlight and growing seagrass with mud-holding roots, sheltering fish and fed dugongs.') },
        keyPoints: [
          { svg: figMammal, alt: altMammal, text: q('Bò biển là thú thở phổi, ăn chủ yếu cỏ biển.', 'Dugongs are lung-breathing mammals that eat mainly seagrass.') },
          { svg: figTurbidity, alt: altTurbidity, text: q('Cỏ biển cần ánh sáng quang hợp nên nước đục làm cỏ chết.', 'Seagrass needs sunlight to photosynthesise, so cloudy water kills it.') },
          { svg: figLoop, alt: altLoop, text: q('Rễ cỏ giữ bùn đáy, lá cỏ che chở tôm, cua, cá con.', 'Seagrass roots hold mud; leaves shelter shrimp, crabs and young fish.') },
          { svg: figProtect, alt: q('Côn Đảo mất phần lớn vùng cỏ biển nên cần giữ nước trong và bảo vệ cỏ.', 'Con Dao lost most seagrass areas, so clear water and meadow care are vital.'), text: q('Giữ nước trong, bảo vệ thảm cỏ và tránh làm hại bò biển.', 'Keep water clear, protect seagrass meadows and avoid harming dugongs.') }
        ],
        links: [
          { lesson: 'b8-ecosystem', note: q('Bài này mở rộng bài Hệ sinh thái: cỏ biển là sinh vật sản xuất mở đầu chuỗi thức ăn nuôi bò biển và làm nơi trú cho nhiều loài.', 'This lesson extends Ecosystems: seagrass is the producer feeding dugongs and sheltering many coastal species.') },
          { lesson: 'b8-ecological-factors', note: q('Ánh sáng và độ trong của nước là nhân tố vô sinh quyết định thảm cỏ biển sống hay chết ở từng độ sâu.', 'Light and water clarity are abiotic factors deciding whether seagrass survives at each depth.') },
          { lesson: 'b7-photosynthesis', note: q('Ôn lại bài Quang hợp lớp 7 để thấy vì sao cây xanh trên cạn lẫn dưới biển đều cần ánh sáng.', 'Review grade 7 Photosynthesis to see why plants on land and under the sea both rely on sunlight.') }
        ]
      },
      practice: {
        questions: [
          mc('b8dg-p1', 'connect',
            q('Nối với bài Quang hợp ở lớp 7. Thảm cỏ biển thường mọc ở vùng nước nông ven bờ và hầu như không mọc ở đáy biển sâu tối. Vì sao?',
              'Link to Photosynthesis from grade 7. Seagrass grows in shallow coastal water and almost never on the deep dark seabed. Why?'),
            [
              [q('Đáy biển sâu thiếu khí carbon dioxide hoà tan cho cây', 'Deep water lacks dissolved carbon dioxide for grass'),
                q('Nước biển sâu vẫn có khí carbon dioxide hoà tan. Ở đáy sâu tối, điều kiện nào gần như không tới được?', 'Deep seawater still holds dissolved carbon dioxide. On a dark seabed, what essential input is missing?')],
              [q('Thiếu ánh sáng nên cỏ không quang hợp tạo thức ăn được', 'Too little light stops seagrass from photosynthesising'),
                q('Cỏ biển là thực vật xanh nên cần đủ ánh sáng mặt trời để quang hợp và sống.', 'Seagrass is a green plant that needs enough sunlight to photosynthesise and grow.'), true],
              [q('Đáy biển sâu không có nước mặn để rễ cỏ biển hút vào thân', 'Deep seabed water lacks salt for seagrass roots to absorb'),
                q('Nước ở đáy biển sâu vẫn là nước mặn. Điểm khác biệt lớn nhất giữa đáy nông sáng và đáy sâu tối là gì?', 'Deep ocean water is still salty. What is the biggest difference between sunlit shallows and a dark deep bed?')],
              [q('Đáy sâu không có bò biển ủi rãnh nên hạt cỏ không nảy mầm', 'No dugongs dig trails down there so seeds cannot sprout'),
                q('Cỏ biển đâu cần bò biển ủi rãnh mới mọc được. Cây xanh cần nguồn năng lượng nào để tự tạo chất hữu cơ?', 'Seagrass does not need dugongs to grow. What energy source does a green plant need to make organic food?')]
            ],
            q('Giống cây xanh trên cạn ở bài Quang hợp, cỏ biển dùng năng lượng ánh sáng để tự tạo chất hữu cơ. Dưới đáy biển sâu tối, ánh sáng không tới đủ nên thảm cỏ không mọc được.',
              'Like land plants in Photosynthesis, seagrass uses light energy to make organic food. Too little light reaches the deep dark seabed for meadows to grow there.'),
            { svg: figP1, alt: q('Bên trái là đáy nông có nắng chiếu xuống cỏ biển xanh. Bên phải là đáy sâu tối màu xanh đậm không có cỏ kèm dấu hỏi.', 'On the left, sunlight reaches green seagrass on a shallow shelf. On the right, a dark deep seabed has no grass and a question mark.') }),
          mc('b8dg-p2', 'find-error',
            q('Thấy nhiều đường rãnh ngoằn ngoèo trên thảm cỏ biển, Nam nói: “Bò biển ủi rãnh thế này là đang phá thảm cỏ, phải đuổi nó đi.” Nam nhầm ở đâu?',
              'Seeing winding trails across a seagrass meadow, Nam says: “Dugongs digging trails like this are ruining the meadow; we should chase them away.” Where is Nam wrong?'),
            [
              [q('Bò biển chỉ bơi sát đáy chứ không hề ăn cỏ biển ở chỗ đó', 'Dugongs only swim low and never eat seagrass there'),
                q('Đường rãnh ngoằn ngoèo ấy chính là vết bò biển gặm cỏ đấy. Con nhìn xem giữa các rãnh còn lại gì.', 'Those winding trails are dugong grazing tracks. Look instead at what remains between the trails.')],
              [q('Đường rãnh ấy do chân vịt tàu cào đáy, bò biển không ủi rãnh', 'Those trails are boat propeller scars, not dugong trails'),
                q('Khi ăn cỏ mềm trên đáy mềm, bò biển có ủi cả thân ngầm tạo rãnh hẹp không?', 'When grazing soft seagrass on a soft bed, do dugongs dig up rhizomes and leave narrow trails?')],
              [q('Rãnh ấy do sóng tạo ra, không liên quan tới bò biển', 'Waves carved those trails, with nothing to do with dugongs'),
                q('Sóng đánh đều cả vùng nước nông. Dáng rãnh hẹp và ngoằn ngoèo thế kia giống dấu của cái gì hơn?', 'Waves wash evenly across shallow beds. What is more likely to leave narrow, winding trails like those?')],
              [q('Bò biển chừa dải cỏ giữa rãnh nên thảm cỏ mọc lan lại được', 'Dugongs leave grass strips between trails so it regrows'),
                q('Những dải cỏ còn lại giữa các rãnh tiếp tục mọc lan ra che kín đáy.', 'The seagrass strips left between trails grow back to cover the bed.'), true]
            ],
            q('Khi ăn trên đáy mềm, bò biển ủi rãnh hẹp nhưng thường chừa cỏ xung quanh nên thảm cỏ phục hồi được. Rãnh ăn là cách kiếm ăn tự nhiên, không phải phá huỷ thảm cỏ.',
              'On soft beds, dugongs dig narrow trails yet usually leave surrounding grass so the meadow recovers. Feeding trails are natural grazing, not destruction.'),
            { svg: figP2, alt: q('Nhìn từ trên xuống thảm cỏ xanh có hai rãnh cát hẹp ngoằn ngoèo và cỏ xanh xen giữa, bên phải có khung dấu hỏi.', 'A top view of green seagrass with two narrow sandy winding trails and green grass between them, plus a question mark box.') }),
          mc('b8dg-p3', 'what-if',
            q('Giả sử nước đục kéo dài làm một thảm cỏ biển chết sạch. Sau đó, khi có sóng và dòng chảy, nước ở vùng vịnh đó dễ trong lại nhanh hay càng đục thêm?',
              'Suppose lasting cloudy water kills off a whole seagrass meadow. Afterwards, when waves and currents pass, will bay water clear quickly or turn even cloudier?'),
            [
              [q('Đục thêm, vì mất rễ giữ bùn và mất lá làm nước chảy chậm', 'Cloudier, with no roots to hold mud or leaves to slow flow'),
                q('Không còn rễ và tán lá cỏ, sóng dễ khuấy bùn đáy lên khiến nước càng đục.', 'Without roots and leaves, waves easily stir bottom mud up and keep water cloudy.'), true],
              [q('Trong lại ngay, vì lá cỏ không còn khuấy bùn nữa', 'Clearer at once, as leaves stop stirring bottom mud'),
                q('Lá cỏ biển khuấy bùn lên hay làm dòng nước chảy chậm lại để bùn lắng xuống?', 'Do seagrass leaves stir mud up, or slow water down so silt settles?')],
              [q('Giữ nguyên như cũ, vì bùn nằm dưới đáy không liên quan tới cỏ', 'Unchanged, since bottom mud has nothing to do with seagrass'),
                q('Trên cạn, đồi trọc mất rễ cây có dễ bị mưa rửa trôi đất hơn đồi nhiều cây không? Dưới đáy biển cũng vậy.', 'On land, does a bare hill without tree roots erode faster than a wooded hill? The seabed works similarly.')],
              [q('Trong hẳn lên, vì không còn bò biển tới ủi bùn dưới đáy nữa', 'Much clearer, since dugongs no longer come to stir the mud'),
                q('Sóng và dòng chảy đi qua cả đáy vịnh trống rộng lớn mỗi ngày. Lớp bùn không rễ cỏ có nằm yên được không?', 'Waves and currents sweep across the wide bare seabed daily. Can rootless mud stay put?')]
            ],
            q('Rễ cỏ biển giữ bùn cát nằm yên, còn lá cỏ làm dòng chảy chậm lại để bùn lắng xuống. Khi mất hết cỏ, nước đục thêm khiến cỏ mới càng khó mọc lại thành một vòng lặp.',
              'Seagrass roots anchor seabed mud while leaves slow currents so silt settles. Once grass disappears, cloudier water blocks new growth in a downward loop.'),
            { svg: figP3, alt: q('Đáy bùn trống không còn cỏ biển, các mũi tên dòng chảy khuấy nhiều hạt bùn bay lên nước đục, bên phải có dấu hỏi.', 'A bare muddy seabed with no seagrass, current arrows stirring silt clouds upward, and a question mark box on the right.') }),
          {
            id: 'b8dg-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử thảm cỏ 50 ha, mỗi ha mọc thêm 4 kg cỏ mỗi ngày mà không thưa đi. Nước đục làm chết 15 ha. Mỗi bò biển ăn 30 kg một ngày. Thảm cỏ còn lại nuôi tối đa mấy con?',
              'Suppose a 50 ha meadow grows 4 kg of extra seagrass per ha daily without thinning. Cloudy water kills 15 ha. Each dugong eats 30 kg a day. At most how many dugongs can the remaining meadow support?'),
            figure: { svg: figP4, alt: q('Bốn ô số liệu giả sử: có 50 ha, chết 15 ha, 4 kg mỗi ha, 30 kg mỗi con và dòng hỏi nuôi tối đa mấy con.', 'Four supposed figures: 50 ha total, 15 ha lost, 4 kg per ha, 30 kg per dugong, asking max dugongs.') },
            answer: 4, tolerance: 0, unit: q('con', 'dugongs'),
            commonErrors: [
              { value: 6, feedback: q('6 con cần tới 180 kg mỗi ngày. Con đã trừ 15 ha cỏ bị chết vì nước đục chưa?', '6 dugongs need 180 kg a day. Did you subtract the 15 ha killed by cloudy water?') },
              { value: 5, feedback: q('Con thử nhân lại xem 5 con ăn hết bao nhiêu kg một ngày, rồi so với lượng cỏ mọc thêm.', 'Multiply how many kg 5 dugongs eat per day, then compare that with the daily grass growth.') },
              { value: 140, feedback: q('140 kg là lượng cỏ mọc thêm mỗi ngày. Đề hỏi nuôi được tối đa mấy con bò biển.', '140 kg is the seagrass grown each day. The question asks for the most dugongs it can feed.') }
            ],
            wrongFeedback: q('Con đã trừ phần cỏ chết trước khi tính lượng cỏ mọc mỗi ngày chưa, và phần dư có nuôi trọn thêm một con không?', 'Did you subtract the dead seagrass before finding daily growth, and can leftover grass feed a whole extra dugong?'),
            hint: q('Thảm cỏ còn bao nhiêu ha, mỗi ngày mọc thêm bao nhiêu kg, và số đó đủ cho trọn vẹn mấy con?', 'How many ha remain, how many kg grow each day, and how many full dugongs can that feed?'),
            explain: q('Thảm cỏ còn lại 50 − 15 = 35 ha, mỗi ngày mọc thêm 35 · 4 = 140 kg. Lấy 140 : 30 ≈ 4,67, không đủ cho 5 con (cần 150 kg) nên nuôi được nhiều nhất 4 con.',
              'The remaining meadow is 50 − 15 = 35 ha, growing 35 · 4 = 140 kg daily. Since 140 / 30 ≈ 4.67 is short of 5 dugongs (150 kg), it supports at most 4 dugongs.')
          },
          {
            id: 'b8dg-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp bốn sự việc sau theo đúng thứ tự từ lúc mưa lớn trên đồi trọc ven biển cho tới khi bò biển rời đi nơi khác.',
              'Put these four events in the right order, from heavy rain on bare coastal hills until dugongs move elsewhere.'),
            figure: { svg: figP5, alt: q('Bốn ô đánh số 1, 2, 3, 4 nối mũi tên, phía trên ô 1 có đám mây mưa và phía trên ô 4 có con bò biển bơi đi.', 'Four boxes numbered 1, 2, 3, 4 linked by arrows, with a rain cloud above box 1 and a swimming dugong above box 4.') },
            items: [
              { text: q('Mưa lớn rửa trôi đất từ sườn đồi trọc chảy theo sông ra vịnh nông', 'Heavy rain washes soil off bare hills down the river into the shallow bay') },
              { text: q('Bùn đất lơ lửng làm nước biển đục và chặn bớt ánh sáng tới đáy', 'Suspended silt clouds the bay water and blocks sunlight from reaching the seabed') },
              { text: q('Thảm cỏ biển dưới đáy thiếu nắng lâu ngày nên tàn lụi dần', 'Seagrass on the seabed goes short of sunlight and dies back') },
              { text: q('Bò biển thiếu nguồn cỏ để ăn nên phải bơi đi tìm vùng vịnh khác', 'Dugongs run short of seagrass to eat and swim away to another bay') }
            ],
            wrongFeedback: q('Với từng sự việc, con tự hỏi chuyện gì phải xảy ra ngay trước đó thì mới kéo theo được nó.', 'For each event, ask what must happen right before it to cause it.'),
            hint: q('Chuyện bắt đầu từ trên đất liền trước hay ở dưới đáy vịnh trước?', 'Does the chain begin on land first or on the bay floor first?'),
            explain: q('Mưa cuốn đất đồi trọc ra vịnh làm nước đục và giảm ánh sáng xuống đáy. Thiếu sáng lâu ngày làm thảm cỏ biển chết dần, khiến bò biển hết thức ăn phải bỏ đi tìm nơi khác.',
              'Rain washes hill soil into the bay, clouding water and cutting light to the bottom. Lasting low light kills the seagrass, leaving dugongs short of food so they leave.')
          },
          mc('b8dg-p6', 'real-world',
            q('Nhìn bảng đo bốn chỗ trong vịnh (giả sử) gồm độ sâu đáy và độ sâu ánh sáng còn đủ cho cỏ sống. Chỗ nào trồng lại cỏ biển có cơ hội sống cao nhất?',
              'Look at the table of four bay spots (suppose) with seabed depth and how deep enough light reaches for seagrass. Where does replanted seagrass have the best chance to survive?'),
            [
              [q('Chỗ A, vì đáy sâu 5 m nên đỡ bị sóng mặt đánh bật', 'Spot A, as the 5 m depth shields grass from waves'),
                q('Ánh sáng đủ sống ở chỗ A chỉ xuống tới 2 m. Cỏ trồng ở đáy 5 m có nhận đủ nắng không?', 'Usable light at Spot A reaches only 2 m down. Can grass on a 5 m bed get enough light?')],
              [q('Chỗ B, vì đáy 4 m chỉ sâu hơn mức đủ sáng 3 m một chút', 'Spot B, as 4 m is only a little deeper than 3 m light'),
                q('Đáy 4 m vẫn sâu hơn mức 3 m mà ánh sáng đủ sống tới được. Cỏ ở đó có đủ nắng không?', 'A 4 m bed still sits below the 3 m light limit. Will seagrass there get enough light?')],
              [q('Chỗ C, vì đáy 2 m nằm gọn trong tầng đủ sáng tới 3 m', 'Spot C, as the 2 m bed sits inside the 3 m light zone'),
                q('Ánh sáng đủ cho cỏ xuống tới 3 m, nên đáy sâu 2 m vẫn nhận đủ sáng để quang hợp.', 'Usable light reaches 3 m down, so a 2 m bed receives enough light to photosynthesise.'), true],
              [q('Chỗ D, vì ánh sáng đủ sống xuống sâu nhất, tới tận 4 m', 'Spot D, as usable light reaches deepest there, down to 4 m'),
                q('Nước chỗ D trong hơn, ánh sáng xuống tới 4 m, nhưng đáy chỗ D sâu tới mấy mét?', 'Water at Spot D is clearer down to 4 m, yet how deep is the seabed there?')]
            ],
            q('Muốn cỏ sống được, độ sâu đáy phải nhỏ hơn hoặc bằng độ sâu còn đủ sáng. Chỉ chỗ C có đáy 2 m nông hơn mức đủ sáng 3 m. Chỗ D nước trong nhất nhưng đáy 6 m vẫn tối hơn mức 4 m.',
              'For seagrass to survive, seabed depth must be no greater than the usable light depth. Only Spot C has a 2 m bed shallower than its 3 m light limit. Spot D is clearest, yet its 6 m floor still sits below 4 m.'),
            { svg: figP6, alt: q('Bảng bốn chỗ giả sử: A sâu đáy 5 m, đủ sáng 2 m; B sâu 4 m, đủ sáng 3 m; C sâu 2 m, đủ sáng 3 m; D sâu 6 m, đủ sáng 4 m.', 'Table of four supposed spots: A bed 5 m, light 2 m; B bed 4 m, light 3 m; C bed 2 m, light 3 m; D bed 6 m, light 4 m.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống thực tế ở vùng biển có cỏ biển và bò biển. Các số liệu, vịnh và tên người đều là giả sử.', 'Three real-world situations around seagrass and dugongs. All bay details and names are made up.'),
        questions: [
          mc('b8dg-a1', 'real-world',
            q('Đội khảo sát bơi qua một thảm cỏ biển (giả sử), không gặp con bò biển nào nhưng thấy nhiều rãnh ăn còn rất mới. Kết luận nào có căn cứ nhất?',
              'A survey team swims over a seagrass meadow (suppose), sees no dugongs, yet finds many very fresh feeding trails. Which conclusion is best supported?'),
            [
              [q('Vùng này hết bò biển vì cả đội không gặp con nào', 'No dugongs remain here since the team saw none'),
                q('Bò biển di chuyển rộng trong vịnh nên không phải lúc nào cũng gặp ngay. Những rãnh mới kia từ đâu ra?', 'Dugongs move around the bay so swimmers often miss them. Where did those fresh trails come from?')],
              [q('Có bao nhiêu rãnh thì vừa có đúng bấy nhiêu con tới ăn', 'There are just as many dugongs as feeding trails found'),
                q('Một con bò biển ăn suốt cả buổi có thể để lại mấy rãnh trên đáy?', 'How many trails can a single dugong leave while grazing over one session?')],
              [q('Thảm cỏ này sắp chết sạch vì bị bò biển cày rách hết đáy', 'This meadow will soon die after dugongs tore it apart'),
                q('Con nhớ lại cách bò biển ăn trên đáy mềm: nó ăn sạch trơ cả thảm cỏ hay chừa cỏ giữa các rãnh?', 'Remember how dugongs graze on soft beds: do they strip everything bare or leave grass between trails?')],
              [q('Bò biển mới tới ăn ở đây dù đội chưa gặp trực tiếp', 'Dugongs recently fed here though none were seen'),
                q('Rãnh ăn mới là dấu vết đáng tin cho thấy bò biển vừa ghé kiếm ăn ở thảm cỏ đó.', 'Fresh feeding trails are reliable evidence that dugongs grazed on that meadow recently.'), true]
            ],
            q('Bò biển ít con và hay di chuyển nên đội khảo sát thường khó gặp trực tiếp. Rãnh mới giúp biết chúng vừa tới ăn, nhưng chưa đủ để đếm chính xác bao nhiêu con.',
              'Dugongs are scarce and mobile, so survey teams often miss seeing them directly. Fresh trails confirm recent grazing, though they cannot tell the exact number of animals.'),
            { svg: figA1, alt: q('Kính lặn khảo sát nhìn xuống thảm cỏ biển xanh có hai rãnh ăn mới mà không thấy bò biển, bên phải là khung dấu hỏi.', 'Survey goggles looking down at green seagrass with two fresh feeding trails and no dugong, plus a question mark box.') }),
          mc('b8dg-a2', 'real-world',
            q('Chú lái ca nô chở khách tham quan gần vùng nước nông có thảm cỏ biển và thỉnh thoảng có bò biển ghé ăn. Chú nên chạy tàu thế nào cho an toàn với cỏ và bò biển?',
              'A boat driver takes visitors near shallow seagrass where dugongs sometimes feed. How should the driver run the boat to keep seagrass and dugongs safe?'),
            [
              [q('Chạy thật nhanh qua thảm cỏ để rút ngắn thời gian làm ồn', 'Speed fast across the meadow to shorten the noise time'),
                q('Ca nô chạy nhanh trên nước nông dễ làm chân vịt chém cỏ, khuấy bùn và khó tránh bò biển ngoi lên thở.', 'Speeding over shallows lets propellers slice grass, stir mud and leaves little time to avoid surfacing dugongs.')],
              [q('Đi luồng sâu, chạy chậm qua chỗ nông và không thả neo lên cỏ', 'Use deep channels, slow over shallows, never anchor on grass'),
                q('Cách này tránh cào rễ cỏ, tránh khuấy bùn đục và giúp kịp né nếu bò biển ngoi lên.', 'This avoids tearing seagrass or stirring mud and gives time to steer clear if a dugong surfaces.'), true],
              [q('Thả neo ngay giữa thảm cỏ để khách đứng yên ngắm nước nông', 'Drop anchor right inside the meadow so guests can look down'),
                q('Mỏ neo nặng và dây xích kéo rê dưới đáy sẽ làm gì với rễ cỏ biển và lớp bùn xung quanh?', 'What do a heavy anchor and dragging chain do to seagrass roots and surrounding mud?')],
              [q('Chạy vòng sát thảm cỏ rồi ném rau xuống dụ bò biển lại gần xem', 'Circle close to the meadow and toss greens to lure dugongs near'),
                q('Chạy vòng sát chỗ nông dễ khuấy bùn và làm thú hoang sợ; có nên dụ thú hoang tới sát chân vịt không?', 'Circling shallow beds stirs mud and scares wildlife—and should boats lure wild animals near propellers?')]
            ],
            q('Đi luồng sâu và giảm tốc ở vùng nông giúp chân vịt không chém cỏ và tránh đụng bò biển khi nó lên thở. Không thả neo lên thảm cỏ giúp giữ nguyên lớp rễ bám đáy.',
              'Deep channels and slow speeds keep propellers off grass and avoid hitting surfacing dugongs. Anchoring off the meadow keeps bottom roots intact.'),
            { svg: figA2, alt: q('Ca nô cùng mỏ neo đang gần vùng cỏ biển nông có bò biển bơi bên trái, bên phải là luồng nước sâu và khung dấu hỏi.', 'A motorboat with an anchor near shallow seagrass and a dugong on the left, with a deep channel and question mark box on the right.') }),
          {
            id: 'b8dg-a3', type: 'open', kind: 'explain',
            prompt: q('Một bạn nói: “Cứ cấm săn bắt bò biển là cứu được nó rồi, cần gì lo chuyện nước đục hay cỏ biển.” Con giải thích thêm cho bạn hiểu, và nêu một việc học sinh làm được.',
              'A friend says: “Just banning dugong hunting is enough to save them—why worry about cloudy water or seagrass?” Explain more to your friend, and name one thing students can do.'),
            figure: { svg: figA3, alt: q('Biển cảnh báo cấm nhổ cỏ biển bên trái, vòng tròn đứng xa báo người lớn khi thấy bò biển mắc cạn ở giữa, và thảm cỏ sạch bên phải.', 'A warning icon against pulling seagrass on the left, keeping back and telling an adult about a stranded dugong in the middle, and healthy seagrass on the right.') },
            points: [
              q('Cấm bắt chưa đủ vì bò biển ăn chủ yếu cỏ biển; mất cỏ là chúng đói.', 'A hunting ban is not enough because dugongs rely on seagrass; losing grass starves them.'),
              q('Nước đục do bùn, tảo chặn nắng làm cỏ biển chết, kéo theo tôm cá con mất chỗ ở.', 'Mud or algae blocks sunlight and kills seagrass, also removing shelter for shrimp and young fish.'),
              q('Việc làm được: không xả rác, không giẫm nhổ cỏ biển; thấy mắc cạn thì báo người lớn.', 'Students can avoid littering or pulling seagrass, and keep back and tell an adult if one strands.')
            ],
            model: q('Cậu ơi, cấm bắt cần nhưng chưa đủ đâu. Bò biển ăn chủ yếu cỏ biển, mà cỏ cần nắng để sống. Nước đục vì bùn, tảo làm cỏ chết khiến bò biển đói và tôm cá con mất chỗ trốn. Mình đừng xả rác hay giẫm nhổ cỏ biển; thấy bò biển mắc cạn thì đứng xa báo người lớn.',
              'Banning hunting helps, yet it is not enough. Dugongs eat mainly seagrass, which needs sunlight to grow. Mud or algae clouds water and kills seagrass, starving dugongs and young fish. We can avoid littering or pulling grass, and stand back to tell an adult if one strands.'),
            explain: q('Bảo vệ bò biển phải đi đôi với giữ nước trong và bảo vệ thảm cỏ biển. Học sinh có thể giữ sạch bờ biển, không giẫm hay nhổ cỏ biển, và đứng xa báo người lớn nếu thấy bò biển mắc cạn.',
              'Saving dugongs requires clear water and healthy seagrass meadows as well as stopping hunting. Students can keep coasts litter-free, leave seagrass untouched, and stand back to tell an adult about stranded dugongs.')
          }
        ],
        mission: q('Cùng người lớn đặt hai cốc thuỷ tinh trong suốt lên một tờ giấy có chữ lớn: một cốc rót nước trong, một cốc rót nước pha chút đất mịn khuấy nhẹ. Nhìn thẳng từ trên xuống xem cốc nào còn đọc rõ chữ, rồi liên hệ với ánh sáng chiếu xuống đáy biển. Làm xong nhớ đổ bỏ nước đục, rửa cốc và lau khô sàn.',
          'With an adult, place two clear glasses over a sheet of paper with large letters: fill one with clear water and the other with water stirred gently with a little fine soil. Look straight down to see through which glass you can still read the letters, and link that to sunlight reaching the seabed. Afterwards, empty the muddy water, wash the glasses and wipe the floor dry.')
      },
      review: {
        cards: [
          { id: 'b8dg-r1', front: q('Bò biển là loài gì, thở bằng gì và ăn chủ yếu thứ gì?', 'What kind of animal is a dugong, how does it breathe and what does it mostly eat?'),
            back: q('Bò biển là thú biển, ngoi lên thở bằng phổi và ăn chủ yếu cỏ biển ở vùng nước nông (khoảng 28–30 kg mỗi ngày).', 'Dugongs are marine mammals that surface to breathe with lungs and eat mainly shallow-water seagrass (about 28–30 kg a day).') },
          { id: 'b8dg-r2', front: q('Cỏ biển khác rong biển thế nào, và vì sao nước đục làm cỏ biển chết?', 'How does seagrass differ from seaweed, and why does cloudy water kill seagrass?'),
            back: q('Cỏ biển là cây có rễ, thân ngầm và hoa. Bùn hay tảo làm nước đục, chặn ánh sáng nên cỏ không quang hợp được, chỗ sâu chết trước.', 'Seagrass is a flowering plant with roots and rhizomes. Silt or algae clouds water and blocks light for photosynthesis, killing deeper beds first.') },
          { id: 'b8dg-r3', front: q('Vì sao mất thảm cỏ biển lại dễ làm nước biển càng đục thêm?', 'Why can losing a seagrass meadow make coastal water even cloudier?'),
            back: q('Rễ cỏ giữ bùn đáy và lá cỏ làm nước chảy chậm để bùn lắng xuống. Mất cỏ, sóng khuấy bùn lên làm nước càng đục và khó phục hồi.', 'Roots bind seabed mud and leaves slow water so silt settles. Without seagrass, waves stir mud up, keeping water cloudy and slowing recovery.') },
          { id: 'b8dg-r4', front: q('Rãnh ăn của bò biển cho biết điều gì, và không thấy rãnh có nghĩa là không có bò biển không?', 'What do dugong feeding trails show, and does seeing no trails mean no dugongs are present?'),
            back: q('Rãnh mới cho thấy bò biển vừa tới ăn, cỏ còn giữa rãnh sẽ mọc lan lại. Không thấy rãnh chưa chắc không có, vì gặp đáy cứng hay cỏ dai nó chỉ cắt lá.', 'Fresh trails show dugongs recently grazed, and grass left between trails regrows. No trails does not rule out dugongs, as they only crop leaves on hard beds or tough grass.') },
          { id: 'b8dg-r5', front: q('Để bảo vệ bò biển cần làm gì, và học sinh làm được việc gì?', 'What is needed to protect dugongs, and what can students do?'),
            back: q('Cần giữ nước trong, bảo vệ thảm cỏ, tránh neo tàu và lưới cào lên cỏ. Học sinh không xả rác, không giẫm nhổ cỏ biển; thấy mắc cạn thì đứng xa báo người lớn gọi cơ quan bảo tồn.', 'Keep water clear, protect seagrass and keep anchors and trawl nets off beds. Students avoid littering or pulling seagrass, and stand back to tell an adult if a dugong strands.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
