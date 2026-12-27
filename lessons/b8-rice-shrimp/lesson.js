/* Lesson: b8-rice-shrimp — Một mảnh ruộng, mùa nuôi tôm, mùa trồng lúa / One field, a shrimp season and a rice season:
 * vì sao mùa khô nuôi tôm nước lợ, mùa mưa rửa mặn trồng lúa trên cùng một ruộng, vòng tuần hoàn chất qua vi sinh vật,
 * cắt vòng đời mầm bệnh, rủi ro mưa muộn, mưa lớn bất ngờ, thuốc trừ sâu và an toàn quanh ruộng tôm – lúa
 * (bài mở rộng của phần hệ sinh thái, KHTN 8).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-27; các mục ghi [trích] chỉ đọc đoạn trích từ tìm kiếm hoặc trích dẫn kiểm chứng):
 * - Trung tâm Khuyến nông An Giang (26/09/2023), "Hướng dẫn cách rửa mặn tôm – lúa mang lại hiệu quả cao",
 *   https://khuyennongangiang.com.vn/huong-dan-cach-rua-man-tom-lua-mang-lai-hieu-qua-cao/ :
 *   ngâm nước ngọt 2–3 đêm rồi xả, lặp 3–5 lần tới khi nước về 0‰ mới gieo; cần đo cả nước rịn từ đất, đất còn 2–3‰ thì rửa tiếp.
 * - Trung tâm Khuyến nông Quốc gia (2013), tài liệu kĩ thuật tôm – lúa,
 *   https://khuyennongvn.gov.vn/portals/0/tailieu/2014/12/host/ts40_tomlua_2013.pdf :
 *   lúc gieo nước phải gần như ngọt; chất hữu cơ còn lại sau vụ tôm khoáng hoá nuôi lúa rất tốt, nhất là khoảng 20 ngày đầu;
 *   lịch vụ thường nuôi tôm khoảng tháng 2 tới tháng 9, trồng lúa từ tháng 9 tới tháng 1.
 * - Cổng Nông thôn mới Hà Tĩnh (06/09/2012), "Chăm sóc tôm nuôi trong mùa mưa",
 *   https://nongthonmoi.hatinh.gov.vn/Khoa-hoc-cong-nghe/Cham-soc-tom-nuoi-trong-mua-mua-6589.html :
 *   khi mưa lớn cần xả bớt nước mặt, chạy quạt nước để nước khỏi tách lớp và giảm thức ăn.
 * - Khoa Thuỷ sản, Học viện Nông nghiệp Việt Nam (25/05/2026), "Biến động môi trường và quản lí ao nuôi tôm khi mưa đầu mùa",
 *   https://khoathuysan.vnua.edu.vn/bien-dong-moi-truong-va-quan-ly-ao-nuoi-tom-khi-mua-dau-mua.html :
 *   mưa lớn làm giảm độ mặn đột ngột, cần xả nước mặt và quạt nước trộn đều ao.
 * - [trích] ACIAR Technical Reports No. 52e, Nigel Preston & Helena Clayton (eds.),
 *   "Rice-shrimp farming in the Mekong Delta: biophysical and socioeconomic issues",
 *   https://www.aciar.gov.au/publication/rice-shrimp-farming-mekong-delta-biophysical-and-socioeconomic-issues :
 *   ruộng gồm trảng giữa trồng lúa và mương bao nuôi tôm; luân canh giúp giảm tích tụ muối và mầm bệnh, nhưng tôm giống mang sẵn mầm bệnh vẫn gây bệnh.
 *
 * Quy ước số liệu: mọi con số độ mặn, số ngày thời vụ, tình huống và tên người trong các trò chơi và bài tập là giả sử
 * (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-rice-shrimp/field-lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, shrimp = D.shrimp, rice = D.rice,
    stubble = D.stubble, rainCloud = D.rainCloud, fieldBox = D.fieldBox, speckles = D.speckles;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', WATER = '#bae6fd', BRACK = '#7dd3fc', SOIL = '#d6b38c', MUD = '#854d0e',
    LEAF = '#22c55e', SHRIMP = '#ea580c', STRAW = '#ca8a04';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (ngày|tháng|năm|ha|m³|m²|cm|m|kg|g|L)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (days?|months?|years?|ha|m³|m²|cm|m|kg|g|L)(?![a-z²³])/g, '$1\u00a0$2');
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
  function crossMark(x, y, r) {
    var d = r || 9;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 4.5, ' stroke-linecap="round"');
  }
  function bottle(x, y) {
    return rect(x - 16, y - 16, 32, 46, '#fecaca', RED, 2.5, 6) +
      rect(x - 8, y - 28, 16, 12, '#fca5a5', RED, 2, 2) +
      rect(x - 10, y - 34, 20, 7, LINE, LINE, 1, 2) +
      crossMark(x, y + 7, 7);
  }

  /* ---------- hook figure: dark mud with shrimp waste after harvest -> ? before rice ---------- */
  var figHook = card(
    fieldBox(16, 30, 152, 134, null, 170) +
    speckles(92, 114, 6, MUD) + speckles(92, 148, 6, '#713f12') +
    go(174, 98, 208, 98, SURF, 5) +
    rect(218, 30, 164, 134, '#f8fafc', '#64748b', 2, 12, ' stroke-dasharray="6 4"') +
    same(300, 112, '?', RED, 40) +
    lab(100, 200, 'bùn vụ tôm', 'shrimp mud', MUD) +
    lab(300, 200, 'trước vụ lúa', 'before rice', GREEN),
    236
  );

  /* ---------- learning part 1: one field, two seasons, matter & disease cycle ---------- */
  var figLayout = card(
    lab(200, 26, 'trảng ruộng ở giữa', 'raised platform', GREEN) +
    fieldBox(30, 64, 340, 120, BRACK, 126) +
    rice(152, 126, 38) + rice(200, 126, 42) + rice(248, 126, 38) +
    shrimp(68, 154, 0.65) + shrimp(330, 154, 0.65) +
    lab(200, 214, 'mương bao quanh ruộng', 'perimeter ditch', BLUE),
    250
  );

  var figSeasons = card(
    dot(162, 28, 12, '#f59e0b') +
    fieldBox(16, 48, 168, 120, BRACK, 98) +
    shrimp(72, 128, 0.7) + shrimp(126, 134, 0.7) +
    path('M200,14 V182', '#cbd5e1', 2) +
    rainCloud(300, 28, 4) +
    fieldBox(216, 66, 168, 102, WATER, 118) +
    rice(276, 118, 36) + rice(322, 118, 36) +
    lab(100, 214, 'mùa khô: tôm', 'dry: shrimp', SHRIMP) +
    lab(300, 214, 'mùa mưa: lúa', 'rain: rice', GREEN),
    252
  );

  var figShrimpToRice = card(
    rect(16, 44, 102, 120, '#ffedd5', SHRIMP, 2, 10) +
    shrimp(66, 86, 0.78) + speckles(66, 136, 6, MUD) +
    go(122, 104, 146, 104, SURF, 5) +
    rect(150, 52, 100, 104, '#fef9c3', '#ca8a04', 2, 12) +
    speckles(200, 104, 7, '#a16207') +
    go(254, 104, 278, 104, GREEN, 5) +
    rect(282, 44, 102, 120, '#dcfce7', GREEN, 2, 10) +
    rice(314, 142, 44) + rice(352, 142, 44) +
    lab(68, 212, 'phân tôm', 'waste', SHRIMP) +
    lab(200, 212, 'vi sinh', 'microbes', '#a16207') +
    lab(332, 212, 'nuôi lúa', 'for rice', GREEN),
    252
  );

  var figRiceToShrimp = card(
    rect(16, 44, 102, 120, '#fef9c3', '#ca8a04', 2, 10) +
    rect(22, 132, 90, 26, SOIL, null, 0, 4) + stubble(50, 132) + stubble(86, 132) +
    go(122, 104, 146, 104, GREEN, 5) +
    rect(150, 52, 100, 104, '#dcfce7', GREEN, 2, 12) +
    speckles(200, 104, 7, LEAF) +
    go(254, 104, 278, 104, SURF, 5) +
    rect(282, 44, 102, 120, '#e0f2fe', SURF, 2, 10) +
    shrimp(326, 94, 0.72) + shrimp(338, 132, 0.72) +
    lab(68, 212, 'gốc rạ', 'stubble', '#a16207') +
    lab(200, 212, 'tảo, mùn', 'natural food', GREEN) +
    lab(334, 212, 'vụ tôm', 'shrimp', SHRIMP),
    252
  );

  var figBreakCycle = card(
    rect(16, 36, 168, 132, BRACK, SURF, 2, 10) +
    dot(74, 86, 11, '#fde047', LINE) + dot(126, 122, 11, '#fde047', LINE) +
    crossMark(74, 86, 12) + crossMark(126, 122, 12) +
    path('M200,14 V180', '#cbd5e1', 2) +
    rect(216, 36, 168, 132, '#dcfce7', GREEN, 2, 10) +
    dot(274, 86, 11, '#fca5a5', RED) + dot(326, 122, 11, '#fca5a5', RED) +
    crossMark(274, 86, 12) + crossMark(326, 122, 12) +
    lab(100, 214, 'bớt sâu lúa', 'fewer pests', BLUE) +
    lab(300, 214, 'bớt bệnh tôm', 'less disease', GREEN),
    252
  );

  /* ---------- learning part 2: flush to 0 ppt, late rain, rain shock, pesticides ---------- */
  var figSalinity = card(
    fieldBox(16, 44, 168, 122, BRACK, 94) +
    shrimp(74, 128, 0.7) + shrimp(124, 134, 0.7) +
    path('M200,14 V178', '#cbd5e1', 2) +
    rainCloud(282, 28, 4) +
    same(356, 46, '0‰', GREEN, 22) +
    fieldBox(216, 64, 168, 102, WATER, 116) +
    rice(278, 114, 38) + rice(322, 114, 38) +
    lab(100, 212, 'tôm: nước lợ', 'shrimp: salty', SHRIMP) +
    lab(300, 212, 'gieo lúa: 0‰', 'sow rice: 0‰', GREEN),
    248
  );

  var figFlush = card(
    fieldBox(16, 44, 168, 122, BRACK, 110) +
    speckles(100, 118, 6, '#ffffff') + rice(82, 108, 30, STRAW) + rice(118, 108, 28, STRAW) +
    path('M200,14 V180', '#cbd5e1', 2) +
    rainCloud(300, 28, 4) +
    fieldBox(216, 62, 168, 104, WATER, 116) +
    rice(278, 114, 38) + rice(322, 114, 38) +
    lab(100, 214, 'đất còn mặn', 'still salty', RED) +
    lab(300, 214, 'đã rửa mặn', 'salt flushed', GREEN),
    252
  );

  var figRainShock = card(
    rainCloud(200, 30, 6) +
    rect(32, 78, 336, 98, BRACK, LINE, 2, 10) +
    rect(34, 80, 332, 26, '#e0f2fe', null, 0, 6) +
    path('M34,106 H366', SURF, 2, ' stroke-dasharray="6 4"') +
    shrimp(136, 144, 0.8) + shrimp(248, 148, 0.8) +
    go(336, 92, 336, 162, RED, 5) +
    lab(200, 214, 'mưa lớn → mặn tụt nhanh', 'heavy rain → sharp drop', RED),
    252
  );

  var figPesticide = card(
    lab(200, 24, 'thuốc phun trên lúa', 'spray on rice', RED) +
    fieldBox(30, 64, 340, 116, BRACK, 124) +
    rice(164, 122, 36) + rice(236, 122, 36) +
    speckles(200, 84, 6, RED) +
    go(130, 114, 84, 138, RED, 4) + go(270, 114, 316, 138, RED, 4) +
    shrimp(68, 154, 0.65) + shrimp(330, 154, 0.65) +
    lab(200, 214, 'trôi xuống hại tôm', 'washes into shrimp', RED),
    252
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    rect(16, 20, 148, 106, '#ffedd5', SHRIMP, 2, 10) +
    shrimp(90, 74, 0.95) +
    go(170, 50, 230, 50, GREEN, 5) +
    go(230, 96, 170, 96, SURF, 5) +
    rect(236, 20, 148, 106, '#dcfce7', GREEN, 2, 10) +
    rice(290, 106, 48) + rice(332, 106, 48) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(100, 168, 'mùa khô: tôm', 'dry: shrimp', SHRIMP) +
    lab(300, 168, 'mùa mưa: lúa', 'rain: rice', GREEN) +
    lab(100, 228, 'tạo khoáng', 'adds minerals', BLUE) +
    lab(300, 228, 'tạo thức ăn', 'adds food', GREEN),
    274
  );

  /* ---------- question figures (NO answers shown!) ---------- */
  var figC1 = card(
    fieldBox(16, 58, 168, 104, WATER, 114) +
    rice(76, 112, 38) + rice(124, 112, 38) +
    speckles(100, 154, 6, '#713f12') +
    path('M200,14 V174', '#cbd5e1', 2) +
    same(300, 42, '?', RED, 34) +
    fieldBox(216, 58, 168, 104, WATER, 114) +
    rice(276, 112, 34, STRAW) + rice(324, 112, 34, STRAW) +
    lab(100, 200, '3 tuần đầu', 'first 3 weeks', GREEN) +
    lab(300, 200, 'về sau', 'later', STRAW),
    236
  );

  var figC2 = card(
    rainCloud(140, 30, 6) +
    rect(20, 76, 240, 90, BRACK, LINE, 2, 10) +
    rect(22, 78, 236, 22, '#e0f2fe', null, 0, 4) +
    shrimp(128, 140, 0.78) +
    rect(282, 68, 98, 98, '#f8fafc', '#64748b', 2, 12, ' stroke-dasharray="6 4"') +
    same(331, 130, '?', RED, 38) +
    lab(200, 202, 'mưa lớn trên ao 17‰', 'heavy rain on 17‰ pond', BLUE),
    238
  );

  var figP1 = card(
    lab(200, 26, 'thiếu vi khuẩn bùn', 'no mud bacteria', RED) +
    rect(20, 68, 108, 104, '#ffedd5', SHRIMP, 2, 10) +
    shrimp(74, 108, 0.75) + speckles(74, 148, 5, MUD) +
    '<circle cx="200" cy="120" r="34" fill="#fef2f2" stroke="' + RED + '" stroke-width="3"/>' +
    speckles(200, 120, 5, '#a16207') + crossMark(200, 120, 18) +
    rect(272, 68, 108, 104, '#dcfce7', GREEN, 2, 10) +
    rice(312, 146, 40) + rice(346, 146, 40) +
    go(132, 92, 162, 104, SURF, 4) + go(238, 104, 268, 92, GREEN, 4) +
    go(268, 148, 238, 136, STRAW, 4) + go(162, 136, 132, 148, SHRIMP, 4) +
    lab(74, 212, 'vụ tôm', 'shrimp', SHRIMP) +
    same(200, 224, '?', RED, 32) +
    lab(326, 212, 'vụ lúa', 'rice', GREEN),
    252
  );

  var figP2 = card(
    fieldBox(16, 54, 152, 110, WATER, 110) + rice(74, 110, 32) + rice(110, 110, 32) +
    go(174, 108, 208, 108, SURF, 5) +
    fieldBox(216, 54, 166, 110, BRACK, 98) +
    rect(266, 14, 48, 34, '#e0f2fe', SURF, 2, 8) + dot(282, 30, 3.5, RED) + dot(298, 34, 3.5, RED) +
    go(290, 50, 290, 82, RED, 4) +
    same(354, 42, '?', RED, 34) +
    lab(94, 202, 'sau vụ lúa', 'after rice', GREEN) +
    lab(298, 202, 'giống mới', 'new stock', RED),
    240
  );

  var figP3 = card(
    fieldBox(20, 34, 240, 132, BRACK, 74) +
    rect(82, 88, 116, 18, '#eab308', '#854d0e', 2, 5) +
    dot(118, 66, 4, '#ffffff', SURF) + dot(154, 58, 5, '#ffffff', SURF) +
    shrimp(50, 132, 0.65) +
    rect(282, 52, 98, 98, '#f8fafc', '#64748b', 2, 12, ' stroke-dasharray="6 4"') +
    same(331, 114, '?', RED, 38) +
    lab(200, 202, 'rơm tươi ngập nước', 'flooded raw straw', RED),
    240
  );

  var figP4 = card(
    lab(200, 24, '145 ngày', '145 days', INK) +
    path('M24,62 H376 M24,56 V68 M376,56 V68', LINE, 2.5) +
    rect(24, 76, 48, 48, '#fef2f2', RED, 2.5, 6, ' stroke-dasharray="5 3"') +
    same(48, 108, '?', RED, 26) +
    rect(72, 76, 60, 48, '#dbeafe', SURF, 2.5, 6) +
    same(102, 108, '22', BLUE, 22) +
    rect(132, 76, 244, 48, '#dcfce7', GREEN, 2.5, 6) +
    same(254, 108, '105', GREEN, 22) +
    go(48, 152, 48, 128, RED, 3.5) +
    go(102, 152, 102, 128, SURF, 3.5) +
    go(254, 152, 254, 128, GREEN, 3.5) +
    lab(64, 184, 'chờ mưa', 'wait', RED) +
    lab(180, 184, 'rửa mặn', 'flush', BLUE) +
    lab(314, 184, 'trồng lúa', 'grow rice', GREEN),
    230
  );

  var figP5 = card(
    shrimp(56, 32, 0.72) + rice(344, 52, 34) +
    rect(22, 66, 68, 68, '#dbeafe', BLUE, 3, 10) + same(56, 108, '1', BLUE, 28) +
    go(94, 100, 114, 100, LINE, 4) +
    rect(118, 66, 68, 68, '#dbeafe', BLUE, 3, 10) + same(152, 108, '2', BLUE, 28) +
    go(190, 100, 210, 100, LINE, 4) +
    rect(214, 66, 68, 68, '#dbeafe', BLUE, 3, 10) + same(248, 108, '3', BLUE, 28) +
    go(286, 100, 306, 100, LINE, 4) +
    rect(310, 66, 68, 68, '#dbeafe', BLUE, 3, 10) + same(344, 108, '4', BLUE, 28),
    190
  );

  var figP6 = card(
    fieldBox(20, 38, 240, 126, WATER, 116) +
    rice(112, 104, 38) + rice(166, 104, 38) +
    dot(118, 86, 5, '#eab308', LINE) + dot(160, 90, 5, '#eab308', LINE) +
    shrimp(48, 140, 0.65) + shrimp(230, 140, 0.65) +
    rect(282, 52, 98, 98, '#f8fafc', '#64748b', 2, 12, ' stroke-dasharray="6 4"') +
    same(331, 114, '?', RED, 38) +
    lab(200, 204, 'trảng có sâu, mương có tôm', 'pests above, shrimp below', INK),
    242
  );

  var figA1 = card(
    same(40, 68, 'X', GREEN, 24) +
    rect(80, 46, 46, 28, '#38bdf8', LINE, 2, 5, ' class="seg-s"') +
    rect(132, 46, 46, 28, '#4ade80', LINE, 2, 5, ' class="seg-r"') +
    rect(184, 46, 46, 28, '#38bdf8', LINE, 2, 5, ' class="seg-s"') +
    rect(236, 46, 46, 28, '#4ade80', LINE, 2, 5, ' class="seg-r"') +
    rect(288, 46, 46, 28, '#38bdf8', LINE, 2, 5, ' class="seg-s"') +
    same(40, 140, 'Y', RED, 24) +
    rect(80, 118, 46, 28, '#38bdf8', LINE, 2, 5, ' class="seg-s"') +
    rect(132, 118, 46, 28, '#38bdf8', LINE, 2, 5, ' class="seg-s"') +
    rect(184, 118, 46, 28, '#38bdf8', LINE, 2, 5, ' class="seg-s"') +
    rect(236, 118, 46, 28, '#38bdf8', LINE, 2, 5, ' class="seg-s"') +
    rect(288, 118, 46, 28, '#38bdf8', LINE, 2, 5, ' class="seg-s"') +
    same(368, 140, '?', RED, 34) +
    rect(24, 192, 22, 22, '#38bdf8', LINE, 1.5, 4) + lab(114, 210, 'vụ tôm', 'shrimp', BLUE) +
    rect(210, 192, 22, 22, '#4ade80', LINE, 1.5, 4) + lab(300, 210, 'vụ lúa', 'rice', GREEN),
    252
  );

  var figA2 = card(
    rect(16, 22, 168, 66, '#dcfce7', GREEN, 2, 10) + lab(100, 48, 'mặt: 0‰', 'top: 0‰', GREEN) +
    rect(16, 102, 168, 66, '#fef2f2', RED, 2, 10) + lab(100, 128, 'đất: 2,5‰', 'soil: 2.5‰', RED) +
    rect(214, 22, 170, 66, '#ffedd5', SHRIMP, 2, 10) + lab(299, 48, 'kênh: 6,5‰', 'canal: 6.5‰', SHRIMP) +
    rect(214, 102, 170, 66, '#f8fafc', '#64748b', 2, 10, ' stroke-dasharray="6 4"') + same(299, 148, '?', RED, 36) +
    lab(200, 214, 'đo trước khi gieo lúa', 'readings before sowing', BLUE),
    252
  );

  var figA3 = card(
    '<polygon points="74,42 36,112 112,112" fill="#fef08a" stroke="' + RED + '" stroke-width="4" stroke-linejoin="round"/>' +
    path('M74,64 V88', RED, 5, ' stroke-linecap="round"') + dot(74, 100, 3.8, RED) +
    rect(26, 134, 96, 52, BRACK, SURF, 2, 8) + crossMark(74, 160, 12) +
    '<circle cx="200" cy="112" r="54" fill="#fef2f2" stroke="' + RED + '" stroke-width="5"/>' +
    bottle(200, 112) + path('M162,74 L238,150', RED, 5, ' stroke-linecap="round"') +
    rect(282, 38, 94, 62, '#ffedd5', SHRIMP, 2, 10) + shrimp(328, 70, 0.8) +
    rect(282, 126, 94, 62, '#dcfce7', GREEN, 2, 10) + rice(316, 174, 34) + rice(346, 174, 34) +
    go(308, 104, 308, 122, GREEN, 4) + go(350, 122, 350, 104, SURF, 4),
    222
  );

  var altSeasons = q('Bên trái là mùa khô có nắng, ruộng nước lợ nuôi tôm. Bên phải là mùa mưa có mây mưa, ruộng nước ngọt trồng lúa.',
    'On the left, dry sunny season with brackish water and shrimp. On the right, rainy season with fresh water and rice.');
  var altS2R = q('Sơ đồ từ trái sang phải: phân tôm trong bùn qua vi sinh vật phân giải tạo khoáng nuôi cây lúa.',
    'Diagram left to right: shrimp waste in mud broken down by microbes into minerals that feed rice.');
  var altR2S = q('Sơ đồ từ trái sang phải: gốc rạ mục tạo tảo và mùn hữu cơ làm thức ăn tự nhiên cho vụ tôm.',
    'Diagram left to right: rotted rice stubble feeds algae and organic detritus for the shrimp crop.');
  var altBreak = q('Bên trái là nước mặn có dấu gạch chéo đỏ lên sâu lúa. Bên phải là vụ lúa nước ngọt có dấu gạch chéo đỏ lên mầm bệnh tôm.',
    'On the left, salty water crosses out rice pests. On the right, freshwater rice crosses out shrimp pathogens.');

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
    id: 'b8-rice-shrimp',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng hệ sinh thái. Vì sao một mảnh ruộng ven biển lại luân phiên mùa tôm, mùa lúa?',
      'An ecosystems extension. Why does one coastal field alternate between a shrimp season and a rice season?'),
    terms: [
      q('luân canh tôm – lúa', 'rice-shrimp rotation'),
      q('mương bao và trảng ruộng', 'perimeter ditch and raised platform'),
      q('rửa mặn', 'salt flushing'),
      q('thức ăn tự nhiên', 'natural food'),
      q('vòng đời mầm bệnh', 'pathogen life cycle')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VTV5 - Tiếng dân tộc thiểu số', verified: '2026-12-27', title: q('Mô hình tôm – lúa thuận thiên', 'Rice and shrimp, working with nature (Vietnamese)'), url: 'https://www.youtube.com/watch?v=PoOavqqch3w' },
      { kind: 'video', lang: 'en', source: 'ABC News (Australia)', verified: '2026-12-27', title: q('Nông dân trồng lúa nuôi tôm khi nước mặn vào (tiếng Anh)', 'Vietnam rice farmers find shrimp solution to salination problem'), url: 'https://www.youtube.com/watch?v=NBXUdpJBMJc' }
    ],
    steps: {
      hook: {
        scenario: q('Vụ tôm mùa khô nhà bác Năm vừa thu hoạch xong. Đáy ruộng còn một lớp bùn mềm lẫn phân tôm và thức ăn thừa. Sắp tới bác sẽ chuyển sang trồng lúa mùa mưa ngay trên ruộng ấy.',
          'Uncle Nam has just finished harvesting his dry-season shrimp. A soft layer of mud mixed with shrimp waste and leftover feed remains on the bed. Next he will plant rainy-season rice on that same field.'),
        prompt: q('Theo con, bác Năm nên làm gì với lớp bùn đáy này?',
          'What should Uncle Nam do with that bottom layer of mud?'),
        figure: { svg: figHook, alt: q('Bên trái là ruộng còn lớp bùn sau vụ tôm. Mũi tên chỉ sang khung trước vụ lúa có dấu hỏi.',
          'On the left is a field with mud left after shrimp. An arrow points to a before-rice box with a question mark.') },
        options: [
          { text: q('Xúc bỏ hết lớp bùn ra ngoài cho ruộng thật sạch', 'Scoop all the mud out so the field stays clean') },
          { text: q('Giữ lại lớp bùn ấy trên ruộng cho vụ lúa tới', 'Keep that mud in the field for the rice crop') },
          { text: q('Rải thêm thật nhiều muối lên bùn cho hết mùi', 'Spread lots of extra salt to stop the smell') }
        ],
        answer: 1,
        reveal: q('Nên giữ lại lớp bùn ấy trên ruộng. Phân tôm và thức ăn thừa sẽ nuôi lúa mùa mưa xanh tốt, đỡ tốn phân bón. Nhưng rễ lúa không hút thẳng được phân tôm. Vậy nhờ ai mà bùn đáy biến thành thức ăn cho lúa?',
          'Keep that mud in the field. Shrimp waste and leftover feed help the wet-season rice grow green with less fertiliser. Yet rice roots cannot take in shrimp waste directly. So who turns pond mud into food for rice?')
      },
      explore: {
        intro: q('Các con số và mảnh ruộng dưới đây đều là giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All numbers and fields below are made up. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'b8-rice-shrimp/field-lab',
        tasks: [
          { id: 'b8rs-t1', auto: true, text: q('Mở Chất nào đi tiếp? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where does it go next? Get 4 cases right on the first guess.') },
          { id: 'b8rs-t2', auto: true, text: q('Mở Ruộng nào sẵn sàng? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which field is ready? Get 4 cases right on the first guess.') },
          { id: 'b8rs-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: trước khi thả tôm vụ mới, vì sao bà con không chỉ xem mỗi con số độ mặn?', 'Answer for yourself, then tick: before stocking new shrimp, why do farmers look beyond salinity alone?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Một mảnh ruộng, hai mùa nước', 'One field, two water seasons'),
            items: [
              { svg: figLayout, alt: q('Mặt cắt ruộng tôm – lúa: trảng ruộng cao ở giữa trồng lúa, mương bao sâu hai bên có tôm bơi.', 'Cross-section of a rice-shrimp field: a raised central rice platform and deep perimeter ditches with shrimp.'),
                text: q('Ruộng tôm – lúa có **trảng ruộng** cao ở giữa trồng lúa và **mương bao** sâu xung quanh giữ nước nuôi tôm.', 'A rice-shrimp field has a raised **platform** in the middle for rice and a deep **perimeter ditch** for shrimp.') },
              { svg: figSeasons, alt: altSeasons,
                text: q('Mùa khô nước lợ vào kênh, nông dân lấy vào nuôi tôm. Mùa mưa nước ngọt về thì rửa mặn trồng lúa.', 'In the dry season brackish canal water fills the field for shrimp. When rains bring fresh water, farmers flush salt and grow rice.') },
              { svg: figShrimpToRice, alt: altS2R,
                text: q('Phân tôm và thức ăn thừa lắng xuống bùn. Vi sinh vật phân giải thành chất khoáng nuôi lúa, giúp bớt phân bón.', 'Shrimp waste and leftover feed settle in mud. Microbes break them into minerals for rice, cutting fertiliser use.') },
              { svg: figRiceToShrimp, alt: altR2S,
                text: q('Gặt xong, gốc rạ mục dần trong bùn, nuôi tảo và động vật nhỏ làm **thức ăn tự nhiên** cho tôm.', 'After harvest, stubble rots in the mud, feeding algae and tiny animals that become **natural food** for shrimp.') },
              { svg: figBreakCycle, alt: altBreak,
                text: q('Đổi mặn sang ngọt làm nhiều mầm bệnh của tôm khó trụ. Mùa ngập mặn lại cắt vòng đời nhiều sâu hại lúa.', 'Switching from salty to fresh water weakens many shrimp pathogens. Saltwater flooding in turn breaks many rice pest cycles.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Ở vùng ven biển Cà Mau, An Giang (gồm Kiên Giang cũ) và Bạc Liêu cũ, nhiều bà con làm ruộng tôm – lúa để vừa có thu nhập, vừa giữ đất.', 'In coastal Ca Mau, An Giang (including former Kien Giang) and former Bac Lieu, many farmers rotate shrimp and rice to earn steadily and protect soil.') },
          { type: 'callout', kind: 'myth', text: q('Cây lúa hút thẳng phân tôm dưới bùn? Không. Phải nhờ vi sinh vật phân giải chất thải thành chất khoáng thì rễ lúa mới hút được.', 'Do rice roots absorb shrimp waste directly? No. Microbes must first break that waste into minerals before roots can take it up.') },
          {
            type: 'check',
            question: mc('b8rs-c1', 'explain',
              q('Trên ruộng vừa nuôi tôm xong, bác Tư trồng lúa và bón rất ít phân. Ba tuần đầu lúa xanh tốt, nhưng về sau lá lúa bắt đầu vàng dần. Vì sao?',
                'On a field right after shrimp, Uncle Tu grows rice with very little fertiliser. For three weeks the rice stays lush green, then leaves slowly turn yellow. Why?'),
              [
                [q('Nước mưa ngọt làm cây lúa mất hết màu xanh', 'Fresh rainwater washes green colour out of rice'),
                  q('Lúa vốn là cây nước ngọt. Nước mưa ngọt có làm lá lúa bị vàng đi không?', 'Rice is a freshwater plant. Does fresh rain make rice leaves turn yellow?')],
                [q('Bùn đáy vụ tôm làm rễ lúa ngừng hút nước', 'Leftover shrimp mud stops roots taking in water'),
                  q('Nếu rễ ngừng hút nước ngay từ đầu thì ba tuần đầu lúa có xanh tốt được không?', 'If roots stopped taking water right away, could the rice stay green for three weeks?')],
                [q('Khoáng từ bùn vơi dần khi lúa lớn cần thêm', 'Mud minerals run low as growing rice needs more'),
                  q('Chất dinh dưỡng từ bùn đủ nuôi lúa non lúc đầu, về sau cây lớn hơn nên cần bổ sung thêm.', 'Mud nutrients feed young rice at first, then larger plants need more added.'), true]
              ],
              q('Theo Khuyến nông Quốc gia, chất hữu cơ sau vụ tôm khoáng hoá nuôi lúa rất tốt trong khoảng 20 ngày đầu. Khi lúa lớn mạnh hơn, nguồn khoáng sẵn có vơi dần nên bà con cần theo dõi để bón thêm vừa đủ.',
                'Vietnam’s National Agricultural Extension Centre notes that organic matter after shrimp feeds rice well for roughly the first 20 days. As plants grow larger, mud minerals run low and farmers add just enough fertiliser.'),
              { svg: figC1, alt: q('Bên trái là ruộng lúa 3 tuần đầu xanh tốt trên nền bùn. Bên phải là lúa về sau ngả vàng kèm dấu hỏi.', 'On the left, lush green rice on mud during the first 3 weeks. On the right, yellowing rice later with a question mark.') })
          },
          {
            type: 'chain',
            title: q('Chọn đúng lúc và giữ ruộng bền', 'Right timing and lasting fields'),
            items: [
              { svg: figSalinity, alt: q('Bên trái là mùa khô nuôi tôm nước lợ. Bên phải là mùa mưa rửa mặn về 0 phần nghìn để gieo lúa.', 'On the left, dry-season brackish shrimp. On the right, rainy-season flushing down to 0‰ to sow rice.'),
                text: q('Tôm nuôi bằng nước lợ mùa khô. Muốn gieo lúa, bà con ngâm nước ngọt, xả nhiều lượt tới khi đo còn 0‰.', 'Shrimp grow in dry-season brackish water. Before sowing rice, farmers soak and drain with fresh water until it reads 0‰.') },
              { svg: figFlush, alt: q('Bên trái đất còn nhiều hạt muối trắng, khóm lúa vàng rũ. Bên phải có mưa rửa mặn, khóm lúa mọc xanh tươi.', 'On the left, salty soil leaves rice yellow and drooping. On the right, rain flushes salt and rice grows green.'),
                text: q('Mưa đến muộn thì không đủ nước ngọt rửa mặn. Gieo vội khi đất còn mặn, lúa non dễ vàng lá và chết.', 'When rains arrive late, fresh water is scarce for flushing. Sowing early on salty soil leaves seedlings yellow or dead.') },
              { svg: figRainShock, alt: q('Mây mưa lớn trút xuống ao nước lợ tạo lớp nước nhạt trên mặt, mũi tên đỏ đi xuống bên cạnh hai con tôm.', 'A heavy rain cloud pours onto a brackish pond, forming a fresh top layer with a red downward arrow beside two shrimp.'),
                text: q('Mưa lớn bất ngờ đổ xuống ao tôm làm lớp nước mặt nhạt hẳn. Độ mặn tụt nhanh khiến tôm bị sốc.', 'Sudden heavy rain on a shrimp pond makes the surface much fresher. A sharp drop in salinity shocks the shrimp.') },
              { svg: figPesticide, alt: q('Ruộng tôm – lúa: các chấm thuốc đỏ phun trên lúa chảy theo mũi tên đỏ xuống mương bao nơi tôm đang bơi.', 'A rice-shrimp field: red spray droplets on rice follow red arrows down into the perimeter ditch where shrimp swim.'),
                text: q('Tôm rất nhạy với thuốc trừ sâu. Thuốc phun cho lúa dễ trôi xuống mương hoặc đọng bùn, làm tôm yếu, chết.', 'Shrimp are very sensitive to insecticides. Spray on rice easily washes into ditches or lingers in mud, weakening or killing shrimp.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Phun thuốc trừ sâu lúc chưa thả tôm thì vụ tôm sau chắc chắn an toàn? Chưa chắc. Một số chất thuốc còn đọng lại lâu trong bùn đáy.', 'Spraying before shrimp are stocked means the next shrimp crop is surely safe? Not always. Some chemical residues linger in the pond mud.') },
          { type: 'callout', kind: 'real', text: q('Theo Khuyến nông Quốc gia, bà con thường nuôi tôm khoảng tháng 2 tới tháng 9, rồi rửa mặn trồng lúa từ tháng 9 tới tháng 1.', 'Vietnam’s National Agricultural Extension Centre notes farmers usually raise shrimp roughly February to September, then rice from September to January.') },
          {
            type: 'check',
            question: mc('b8rs-c2', 'real-world',
              q('Giữa mùa khô (giả sử), mương nhà cô Ba đang nuôi tôm ở 17‰ thì mưa lớn đổ xuống suốt đêm. Cô Ba nên làm gì trước?',
                'Mid dry season (suppose), Aunt Ba’s ditch holds shrimp at 17‰ when heavy rain pours all night. What should Aunt Ba do first?'),
              [
                [q('Xả bớt nước mưa trên mặt và chạy quạt nước', 'Drain top rainwater and run the paddlewheel'),
                  q('Nước mưa nhẹ nổi ở mặt nên xả bớt rồi chạy quạt nước giúp độ mặn đỡ tụt đột ngột.', 'Lighter rainwater floats on top; draining it and running the paddlewheel stops salinity plunging.'), true],
                [q('Rải thêm thật nhiều thức ăn cho đàn tôm mau khoẻ', 'Spread plenty of extra feed to keep shrimp strong'),
                  q('Lúc tôm bị sốc thường bỏ ăn. Thức ăn thừa rơi xuống đáy ao sẽ gây chuyện gì?', 'Stressed shrimp often stop eating. What will uneaten feed do to the pond bottom?')],
                [q('Rút cạn sạch lớp nước dưới đáy mương ngay lập tức', 'Pump out all the water at the bottom of the ditch'),
                  q('Sau cơn mưa, lớp nước lợ hợp với tôm đang nằm ở tầng trên hay tầng dưới?', 'After rain, is the brackish water shrimp need sitting at the top or near the bottom?')],
                [q('Đóng kín cống, để yên lớp nước mưa trên mặt', 'Keep gates shut and leave rainwater on top'),
                  q('Để nguyên lớp nước ngọt dày phủ trên mặt thì nước tầng trên và tầng dưới có trộn vào nhau không?', 'If a thick fresh layer stays on top, will the upper and lower water mix?')]
              ],
              q('Nước mưa ngọt nhẹ hơn nước lợ nên nổi thành lớp riêng ở mặt. Xả bớt nước mặt, chạy quạt nước trộn đều và giảm cữ ăn giúp tôm đỡ sốc.',
                'Fresh rainwater is lighter than brackish water and floats as a separate top layer. Draining the surface, running the paddlewheel to mix it and cutting feed reduces shrimp shock.'),
              { svg: figC2, alt: q('Mưa rào đổ xuống ao nước lợ 17 phần nghìn tạo lớp nước nhạt ở mặt, bên phải có khung dấu hỏi.', 'Heavy rain pours onto a 17‰ brackish pond creating a fresh top layer, with a question mark box on the right.') })
          },
          { type: 'callout', kind: 'warning', text: q('Con không tự lội xuống mương hay ao sâu, không chạm chai thuốc trừ sâu, vôi bột hay hoá chất xử lí nước ao.', 'Never wade into deep ditches or ponds, and never touch pesticide bottles, lime powder or pond chemicals.') },
          { type: 'callout', kind: 'warning', text: q('Không ăn tôm sống, không vớt tôm chết nổi mang về nấu. Ra ruộng hay bờ kênh phải đi cùng người lớn và rửa tay sạch khi về.', 'Never eat raw shrimp or collect dead floating shrimp to cook. Visit fields or canals only with an adult and wash hands afterwards.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Vòng nối giữa mùa khô nuôi tôm tạo khoáng và mùa mưa trồng lúa tạo thức ăn tự nhiên.', 'Loop linking the dry shrimp crop that adds minerals and the wet rice crop that adds natural food.') },
        keyPoints: [
          { svg: figSeasons, alt: altSeasons, text: q('Mùa khô nuôi tôm nước lợ; mùa mưa rửa mặn về 0‰ trồng lúa.', 'Dry season: brackish shrimp; rains: flush to 0‰ and grow rice.') },
          { svg: figShrimpToRice, alt: altS2R, text: q('Vi sinh vật biến chất thải tôm thành khoáng nuôi lúa.', 'Microbes turn shrimp waste into minerals for rice.') },
          { svg: figRiceToShrimp, alt: altR2S, text: q('Gốc rạ mục tạo thức ăn tự nhiên cho vụ tôm sau.', 'Rotted stubble builds natural food for the next shrimp crop.') },
          { svg: figBreakCycle, alt: altBreak, text: q('Đổi mặn – ngọt giúp cắt mầm bệnh, cần tránh thuốc hại tôm.', 'Switching water breaks disease; avoid sprays that harm shrimp.') }
        ],
        links: [
          { lesson: 'b8-ecosystem', note: q('Bài này mở rộng phần hệ sinh thái. Tôm, lúa và vi sinh vật tạo vòng tuần hoàn chất ngay trên một thửa ruộng.', 'This lesson extends ecosystems. Shrimp, rice and microbes form a nutrient loop on one field.') },
          { lesson: 'b8-populations-communities', note: q('Nhiều loài như lúa, tôm, tảo và vi sinh vật cùng sống và gắn bó trên một mảnh ruộng tạo thành quần xã.', 'Rice, shrimp, algae and microbes living and interacting on one field form a biological community.') }
        ]
      },
      practice: {
        questions: [
          mc('b8rs-p1', 'connect',
            q('Nối với bài Hệ sinh thái. Lúa tạo chất hữu cơ, tôm ăn sinh vật nhỏ, vi khuẩn bùn phân giải phân tôm và gốc rạ. Thiếu hẳn vi khuẩn bùn thì vòng hai vụ tắc ở đâu?',
              'Link to Ecosystems. Rice makes organic matter, shrimp eat tiny prey, and mud bacteria break down shrimp waste and stubble. Without mud bacteria, where does the two-crop loop stall?'),
            [
              [q('Chỉ tắc chiều từ tôm sang lúa, gốc rạ vẫn tự nuôi tôm', 'Only shrimp-to-rice stalls; raw stubble still feeds shrimp'),
                q('Tôm non có nhai thẳng cọng rơm cứng không, hay cần vi sinh vật làm mục ra trước?', 'Do young shrimp chew tough raw stalks, or must microbes break them down first?')],
              [q('Tắc cả hai chiều vì chất hữu cơ đều chưa phân giải', 'Both sides stall since neither waste breaks down'),
                q('Vi sinh vật phân giải mở nút cho cả phân tôm thành khoáng lẫn gốc rạ thành mùn.', 'Decomposers unlock both shrimp waste into minerals and stubble into detritus.'), true],
              [q('Chỉ tắc chiều từ lúa sang tôm, rễ lúa vẫn hút phân tôm', 'Only rice-to-shrimp stalls; roots absorb shrimp waste'),
                q('Rễ lúa chỉ hút được nước và chất khoáng hoà tan, chứ có hút trực tiếp hạt phân không?', 'Rice roots take in water and dissolved minerals—can they pull in solid waste directly?')],
              [q('Không tắc chiều nào, nước mặn tự tạo ra khoáng', 'Neither stalls; salt water makes minerals alone'),
                q('Muối tan trong nước chỉ là muối ăn, có tự biến xác cây và chất thải thành khoáng nuôi lúa được không?', 'Dissolved salt is just salt—can it digest plant remains and waste into crop minerals?')]
            ],
            q('Trong hệ sinh thái ruộng tôm – lúa, vi sinh vật phân giải là cầu nối hai chiều. Chúng biến phân tôm thành khoáng cho lúa và biến gốc rạ thành mùn nuôi thức ăn tự nhiên cho tôm.',
              'In the rice-shrimp ecosystem, decomposers bridge both halves. They turn shrimp waste into minerals for rice and turn stubble into detritus that feeds natural shrimp food.'),
            { svg: figP1, alt: q('Vòng nối giữa vụ tôm và vụ lúa có vòng tròn vi khuẩn bùn ở giữa bị gạch chéo đỏ, bên dưới ghi dấu hỏi.', 'Loop between shrimp and rice seasons with mud bacteria in the middle crossed out in red and a question mark below.') }),
          mc('b8rs-p2', 'find-error',
            q('Sau vụ lúa, chú Bảy thả tôm giống mới mà không kiểm tra bệnh. Chú bảo: “Ruộng vừa đổi ngọt sang mặn nên mầm bệnh chết sạch rồi, thả gì cũng khoẻ.” Chú nhầm ở đâu?',
              'After rice, Uncle Bay stocks new shrimp without checking for disease. He says: “The field switched from fresh to salty, so all germs died; any stock will thrive.” Where is he wrong?'),
            [
              [q('Đổi mùa chưa bao giờ làm giảm được mầm bệnh nào trong đất', 'Changing seasons never cuts any pathogens in the soil'),
                q('Nghĩ lại vụ lúa mùa mưa ở phần trên: đổi môi trường có giúp giảm mầm bệnh cũ không?', 'Think back to the wet rice crop: does changing the environment help reduce old germs?')],
              [q('Sâu bệnh của lúa sẽ chuyển sang hại đàn tôm', 'Rice pests will jump straight onto shrimp'),
                q('Sâu ăn lá lúa trên cạn và bệnh trên tôm dưới nước có giống nhau không?', 'Are pests on dry-land rice leaves the same as diseases on shrimp under water?')],
              [q('Nước mặn làm mọi vi sinh vật có ích trong ao chết sạch', 'Salty water kills every helpful microbe in the pond'),
                q('Trong nước lợ vẫn có nhiều vi sinh vật sống khoẻ. Chú Bảy đã bỏ qua bước nào trước khi thả?', 'Many microbes live well in brackish water. Which step did Uncle Bay skip before stocking?')],
              [q('Đổi vụ giảm mầm cũ, không chặn mầm từ giống mới', 'Rotation cuts old germs, not germs on new stock'),
                q('Mầm bệnh mang sẵn trên tôm giống chưa kiểm tra vẫn có thể bùng phát trong ao mới.', 'Pathogens carried in by unchecked seedstock can still break out in a clean pond.'), true]
            ],
            q('Luân canh mặn – ngọt giúp cắt vòng đời mầm bệnh còn lại từ vụ trước. Tuy vậy, nó không ngăn được mầm bệnh đi theo tôm giống chưa kiểm tra hay nước kênh bẩn.',
              'Salty-fresh rotation breaks the cycle of leftover pond pathogens. Even so, it cannot stop disease brought in on unchecked seedstock or dirty canal water.'),
            { svg: figP2, alt: q('Ruộng vừa xong vụ lúa chuyển sang ao tôm, có túi tôm giống kèm chấm đỏ đang đổ vào ao và dấu hỏi.', 'A post-rice field changing to a shrimp pond, with a seedstock bag carrying red dots pouring in and a question mark.') }),
          mc('b8rs-p3', 'what-if',
            q('Vừa gặt xong, trên trảng còn rất nhiều rơm tươi chất dày. Giả sử người nuôi bơm nước lợ ngập kín rồi thả tôm giống ngay tuần đó. Điều gì dễ xảy ra nhất?',
              'Right after harvest, thick raw straw covers the platform. Suppose the farmer floods it with brackish water and stocks young shrimp that same week. What is most likely?'),
            [
              [q('Rơm tươi phân huỷ nhanh làm tụt oxygen, hại tôm non', 'Raw straw rots fast, draining oxygen and harming shrimp'),
                q('Ngâm quá nhiều rơm tươi cùng lúc làm vi sinh vật hút mạnh oxygen và dễ sinh khí độc.', 'Flooding lots of fresh straw at once causes rapid decay that drains oxygen and makes toxic gas.'), true],
              [q('Tôm non ăn hết đống rơm tươi rồi lớn nhanh gấp đôi', 'Young shrimp eat all the raw straw and grow twice as fast'),
                q('Tôm non có gặm trực tiếp cọng rơm tươi cứng không, hay ăn mùn và sinh vật nhỏ sau khi rơm mục?', 'Do tiny shrimp bite tough raw stalks, or eat detritus and small organisms after it rots?')],
              [q('Rơm tươi hút sạch muối biển khiến ao thành nước ngọt', 'Raw straw soaks up all salt and turns the pond fresh'),
                q('Ngâm nắm rơm vào bát nước muối, nước trong bát có mất hết vị mặn không?', 'Soak a handful of straw in salty water—does the salt disappear from the water?')],
              [q('Rơm tươi giữ nước ao trong vắt và giàu oxygen hơn nữa', 'Raw straw keeps pond water clear and full of oxygen'),
                q('Bó rơm hay lá tươi ngâm ngập trong vũng nước tù mấy hôm thường làm nước trong lên hay đục sẫm và có mùi?', 'Does a bundle of fresh straw soaked in standing water stay clear, or turn dark and smelly?')]
            ],
            q('Rơm rạ chỉ có ích cho tôm khi lượng vừa phải và đã được xử lí cho mục đều trước khi thả giống. Ngâm ngập rơm tươi quá dày làm tụt oxygen và sinh khí độc gây chết tôm non.',
              'Straw helps shrimp only in moderate amounts once decomposed before stocking. Flooding thick fresh straw rapidly drains dissolved oxygen and produces toxic gases that harm young shrimp.'),
            { svg: figP3, alt: q('Đống rơm vàng dày bị ngâm chìm dưới nước ao có bong bóng nổi lên, bên dưới có tôm nhỏ và khung dấu hỏi.', 'Thick yellow straw submerged under pond water with bubbles rising, a small shrimp below and a question mark box.') }),
          {
            id: 'b8rs-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử giống lúa cần 105 ngày từ gieo tới gặt, rửa mặn và làm đất tốn 22 ngày. Dự báo 145 ngày nữa nước mặn quay lại kênh. Còn tối đa mấy ngày chờ mưa để vẫn kịp gặt?',
              'Suppose a rice crop needs 105 days to harvest, and salt flushing takes 22 days. Salt water returns in 145 days. At most how many days can farmers wait for rain and still harvest in time?'),
            figure: { svg: figP4, alt: q('Thanh thời gian tổng 145 ngày gồm đoạn dấu hỏi chờ mưa, đoạn 22 ngày rửa mặn và đoạn 105 ngày trồng lúa.', 'A 145-day timeline split into a question-mark wait for rain, 22 days to flush salt and 105 days to grow rice.') },
            answer: 18, tolerance: 0, unit: q('ngày', 'days'),
            commonErrors: [
              { value: 40, feedback: q('Con mới trừ 105 ngày trồng lúa. Trước khi gieo, ruộng còn cần làm việc gì tốn 22 ngày?', 'You only subtracted the 105 growing days. What 22-day job must finish before sowing?') },
              { value: 127, feedback: q('127 ngày là tổng thời gian rửa mặn và trồng lúa. Đề hỏi còn tối đa mấy ngày chờ mưa.', '127 days is the total for flushing and growing. The question asks for the maximum waiting days.') },
              { value: 123, feedback: q('Con mới trừ 22 ngày rửa mặn, chưa trừ 105 ngày để cây lúa lớn tới lúc gặt.', 'You only took off the 22 flushing days, not the 105 days the rice needs to grow.') }
            ],
            wrongFeedback: q('Con cộng tổng số ngày cần cho rửa mặn và trồng lúa, rồi so với 145 ngày trước khi mặn quay lại.', 'Add the days needed for flushing and growing rice, then compare with the 145-day window.'),
            hint: q('Từ lúc có mưa tới khi gặt xong cần tất cả bao nhiêu ngày?', 'How many days in total pass from when rain arrives until harvest?'),
            explain: q('Rửa mặn và trồng lúa cần 22 + 105 = 127 ngày. Khoảng thời gian trước khi mặn về là 145 ngày, nên còn tối đa 145 − 127 = 18 ngày chờ mưa. Vì vậy mưa đến muộn rất dễ làm lỡ vụ lúa.',
              'Flushing and growing need 22 + 105 = 127 days. With 145 days before salt returns, at most 145 − 127 = 18 days remain to wait for rain. Late rains can easily threaten the rice crop.')
          },
          {
            id: 'b8rs-p5', type: 'order', kind: 'explain',
            prompt: q('Cuối mùa khô, vụ tôm đã xong và mưa đầu mùa bắt đầu rơi. Con xếp bốn việc sau theo đúng thứ tự để chuyển ruộng sang trồng lúa.',
              'At the end of the dry season, the shrimp crop finishes and early rains begin. Put these four steps in the right order to switch the field to rice.'),
            figure: { svg: figP5, alt: q('Bốn ô đánh số 1, 2, 3, 4 nối mũi tên, phía trên ô 1 có hình tôm và phía trên ô 4 có khóm lúa.', 'Four boxes numbered 1, 2, 3, 4 joined by arrows, with a shrimp above box 1 and rice above box 4.') },
            items: [
              { text: q('Thu hoạch hết tôm vụ khô rồi tháo bớt nước mặn cũ khỏi trảng ruộng', 'Harvest dry-season shrimp and drain old salty water off the platform') },
              { text: q('Hứng nước mưa hoặc lấy nước ngọt vào rửa trảng, rồi xả nước lợ ra ngoài', 'Catch rain or bring in fresh water to flush the platform, then drain it') },
              { text: q('Đo độ mặn trên trảng, xác nhận nước đã về 0‰', 'Measure platform water to confirm it has reached 0‰') },
              { text: q('Gieo giống lúa chịu mặn phù hợp lên trảng ruộng đã rửa sạch', 'Sow a suitable salt-tolerant rice variety on the flushed platform') }
            ],
            wrongFeedback: q('Con xem việc nào phải làm xong trước thì bước kế tiếp mới an toàn cho cả tôm lẫn lúa.', 'Check which job must finish first so the next step is safe for both shrimp and rice.'),
            hint: q('Phải rửa trảng trước hay đo xác nhận nước về 0‰ trước?', 'Do you flush the platform first, or measure to confirm 0‰ first?'),
            explain: q('Phải thu hoạch tôm và tháo nước mặn cũ trước, rồi mới đưa nước ngọt rửa trảng và xả đi. Sau khi rửa phải đo lại thấy nước về 0‰ thì mới gieo lúa.',
              'Harvest the shrimp and drain old salty water first, then flush with fresh water and drain. Only after measuring that water reaches 0‰ should you sow.')
          },
          mc('b8rs-p6', 'real-world',
            q('Giữa vụ lúa trên ruộng tôm – lúa, bác Sáu thấy ít sâu ăn lá trên trảng. Dưới mương bao quanh ruộng vẫn giữ nước nuôi thêm tôm càng xanh. Bác nên chọn cách nào?',
              'Mid-rice season on a rice-shrimp field, Uncle Sau spots a few leaf-eating caterpillars on the platform while freshwater prawns live in the perimeter ditch. What should he choose?'),
            [
              [q('Phun thuốc hoá học mạnh khắp trảng ruộng ngay', 'Spray strong insecticide across the whole bed'),
                q('Nước mưa và sương trên trảng sẽ chảy xuống đâu, và đàn tôm dưới mương sẽ ra sao?', 'Where will rain and dew from the platform run, and what happens to shrimp in the ditch?')],
              [q('Xả nước mặn từ kênh lên trảng để diệt sâu', 'Flood the rice bed with salty canal water'),
                q('Cây lúa đang giữa vụ có chịu được nước mặn ngập lên trảng không?', 'Can growing rice survive being flooded with salty canal water?')],
              [q('Theo dõi sâu trên ruộng và hỏi khuyến nông', 'Watch the pests first and ask a farm officer'),
                q('Ít sâu chưa cần phun thuốc. Tránh hoá chất giúp giữ an toàn cho tôm dưới mương.', 'A few pests do not call for spray. Avoiding chemicals keeps ditch shrimp safe.'), true],
              [q('Tháo cạn mương bao rồi phun thuốc thật đậm', 'Drain the ditch dry, then spray heavily'),
                q('Tháo cạn mương thì đàn tôm đang nuôi sống ở đâu, còn thuốc đọng trong bùn thì sao?', 'Where would the prawns live if the ditch is drained, and what about spray left in the mud?')]
            ],
            q('Trên ruộng tôm – lúa, trảng và mương thông nhau nên thuốc trừ sâu hoá học rất dễ gây độc cho tôm. Khi sâu còn ít, bà con theo dõi thêm, giữ thiên địch và hỏi cán bộ khuyến nông.',
              'Because platform and ditch connect, chemical sprays easily poison shrimp. When pests are few, farmers keep watching, spare natural enemies and consult farm officers.'),
            { svg: figP6, alt: q('Trảng lúa có hai con sâu nhỏ, dưới mương bao có hai con tôm đang bơi, bên phải là khung dấu hỏi.', 'Two small caterpillars on the rice platform, two shrimp in the perimeter ditch below, and a question mark box on the right.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống ở vùng ruộng tôm – lúa ven biển. Các con số và tên người đều là giả sử.', 'Three coastal rice-shrimp situations. All numbers and names are made up.'),
        questions: [
          mc('b8rs-a1', 'real-world',
            q('Hai ruộng ven biển giống nhau ban đầu (giả sử). Năm năm qua, ruộng X luân canh tôm và lúa; ruộng Y chỉ nuôi tôm nước mặn liên tục. Nay đất ruộng Y mặn hơn và tôm hay bệnh hơn. Vì sao?',
              'Two coastal fields started alike (suppose). For five years, field X rotated shrimp and rice; field Y raised saltwater shrimp non-stop. Now field Y has saltier soil and sicker shrimp. Why?'),
            [
              [q('Ruộng Y ít nắng hơn nên nước chậm bốc hơi', 'Field Y got less sun, so less water dried'),
                q('Hai mảnh ruộng nằm ngay cạnh nhau. Nắng gắt làm nước bốc hơi thì muối có giảm đi không?', 'The two fields lie side by side. When hot sun dries water off, does the salt decrease?')],
              [q('Cây lúa ruộng X hút sạch muối biển vào hạt gạo', 'Rice in field X pulled all sea salt into grains'),
                q('Hạt gạo con ăn hằng ngày có vị mặn như nước biển không?', 'Does the rice you eat every day taste salty like sea water?')],
              [q('Ruộng X có nhiều bệnh lúa lấn át bệnh của tôm', 'Many rice diseases in X crowded out shrimp germs'),
                q('Lúa mọc khoẻ ở ruộng X có phải nhờ ruộng X bị nhiều bệnh lúa không?', 'Does healthy rice in field X come from having lots of rice disease?')],
              [q('Ruộng Y không có mùa nước ngọt nào xen vào', 'Field Y never had a freshwater season'),
                q('Thiếu vụ lúa nước ngọt làm muối và mầm bệnh tích tụ dần qua từng năm.', 'Without wet-season rice, salt and pathogens build up year after year.'), true]
            ],
            q('Vụ lúa mùa mưa vừa giúp nước ngọt rửa bớt muối tích tụ, vừa cắt vòng đời nhiều mầm bệnh của tôm.',
              'The wet-season rice crop uses fresh water to flush built-up salt and interrupts many shrimp pathogen cycles.'),
            { svg: figA1, alt: q('Biểu đồ năm vụ: ruộng X xen kẽ ô xanh dương vụ tôm và xanh lá vụ lúa; ruộng Y toàn bộ ô xanh dương kèm dấu hỏi.', 'Five-season chart: field X alternates blue shrimp and green rice bars; field Y has only blue shrimp bars and a question mark.') }),
          mc('b8rs-a2', 'real-world',
            q('Mưa về, bác Tám rửa mặn vài lượt (giả sử). Nước mặt trên trảng đã đo được 0‰, nhưng nước rịn từ hố nhỏ đào giữa ruộng còn 2,5‰. Nước kênh ngoài đang 6,5‰. Bác nên làm gì?',
              'After several fresh flushes (suppose), Uncle Tam’s surface water reads 0‰, yet water seeping into a small test pit in the soil still reads 2.5‰. The canal outside is 6.5‰. What should he do?'),
            [
              [q('Gieo lúa luôn vì nước mặt trên trảng đã ngọt 0‰', 'Sow rice right away since surface water reads 0‰'),
                q('Rễ cây lúa mọc lơ lửng trong nước mặt hay cắm xuống lớp đất bên dưới?', 'Do rice roots float in surface water, or grow down into the soil below?')],
              [q('Ngâm nước ngọt, xả đi rồi đo lại nước trong đất', 'Soak with fresh water, drain, then re-test soil water'),
                q('Đất bên dưới còn mặn 2,5‰ nên cần rửa thêm rồi mới gieo.', 'The soil below is still at 2.5‰, so it needs more flushing before sowing.'), true],
              [q('Lấy thêm nước kênh 6,5‰ vào ruộng cho nhanh đầy', 'Pump in 6.5‰ canal water to fill the field faster'),
                q('So 6,5‰ với 2,5‰ xem bên nào mặn hơn. Đưa nước kênh vào thì đất sẽ ra sao?', 'Compare 6.5‰ with 2.5‰: if canal water enters, will the soil get fresher or saltier?')],
              [q('Phơi nắng trảng ruộng cả tuần để muối bay hơi hết', 'Sun-dry the platform for a week so salt evaporates'),
                q('Khi nắng làm khô mặt ruộng, nước thành hơi bay lên, còn muối nằm lại ở đâu?', 'When the sun dries a field, water turns to vapour—where does the salt stay?')]
            ],
            q('Rễ lúa bám vào lớp đất mặt nên phải rửa cho muối trong đất thoát ra hết. Theo hướng dẫn khuyến nông, khi nước rịn từ đất còn 2–3‰ thì cần ngâm nước ngọt rồi xả tiếp tới khi đạt 0‰ mới gieo.',
              'Rice roots grow into the topsoil, so trapped salt must be leached out. Extension guidance says if soil seepage still reads 2–3‰, keep soaking and draining with fresh water until it reaches 0‰.'),
            { svg: figA2, alt: q('Bốn ô: nước mặt 0 phần nghìn, nước trong đất 2,5 phần nghìn, kênh ngoài 6,5 phần nghìn và ô dấu hỏi.', 'Four boxes: surface 0‰, soil water 2.5‰, canal 6.5‰, and a question mark box.') }),
          {
            id: 'b8rs-a3', type: 'open', kind: 'explain',
            prompt: q('Thăm ruộng của ông, em họ bảo: “Chiều em tự lội mương ăn tôm sống, rồi giúp ông pha hoá chất ao!” Con dặn em thế nào và kể ngắn vì sao ông làm một vụ tôm, một vụ lúa?',
              'Visiting Grandpa’s field, your cousin says: “I’ll wade in the ditch to try raw shrimp, then help Grandpa mix pond chemicals!” What do you tell your cousin, and how do you briefly explain why Grandpa rotates shrimp and rice?'),
            figure: { svg: figA3, alt: q('Biển cảnh báo bờ mương sâu, hình cấm chạm chai hoá chất và vòng nối giữa vụ tôm với vụ lúa.', 'A deep-ditch warning sign, a no-touch chemical bottle icon, and a loop linking shrimp and rice.') },
            points: [
              q('Nhắc em không tự lội mương sâu và không ăn tôm sống, phải nấu chín kĩ.', 'Tell the cousin not to wade in deep ditches or eat raw shrimp; cook well.'),
              q('Nhắc em không chạm hay pha hoá chất xử lí ao, việc đó chỉ người lớn làm.', 'Say not to touch or mix pond chemicals; only adults handle them.'),
              q('Giải thích hai vụ giúp nhau: thải tôm nuôi lúa, gốc rạ nuôi tôm, đỡ bệnh.', 'Explain how the crops help each other: waste feeds rice, stubble feeds shrimp, less disease.')
            ],
            model: q('Em ơi, đừng tự lội mương vì bờ trơn và sâu lắm, cũng không ăn tôm sống nhé. Chai hoá chất chỉ ông dùng, tụi mình không chạm vào. Ông luân canh tôm và lúa để chất thải tôm nuôi lúa, gốc rạ mục nuôi tôm, lại giúp rửa mặn và bớt mầm bệnh.',
              'Hey, don’t wade into the ditch—the bank is slippery and deep—and never eat raw shrimp. Only Grandpa uses pond chemicals, so we don’t touch them. He rotates shrimp and rice so shrimp waste feeds rice, rotted stubble feeds shrimp, and the field flushes salt with less disease.'),
            explain: q('Lời nhắc rõ ràng giúp em tránh ba nguy hiểm quanh ao: nước sâu, hoá chất và thực phẩm sống. Giải thích gọn vòng hai vụ giúp em hiểu vì sao ông chăm ruộng theo mùa.',
              'Clear reminders keep the cousin safe from deep water, chemicals and raw food, while a brief explanation shows why Grandpa follows the two-season cycle.')
          }
        ],
        mission: q('Con vẽ một vòng tròn 12 tháng trên giấy làm lịch hai vụ tôm – lúa: tô màu mùa khô nuôi tôm, lúc mưa về rửa mặn và mùa mưa trồng lúa, rồi kể cho bố mẹ hoặc ông bà nghe hai vụ giúp nhau thế nào. Nếu quen người làm ruộng, con hỏi thêm xem mưa nắng gần đây có làm đổi lịch vụ không.',
          'Draw a 12-month circle on paper as a rice-shrimp calendar: colour the dry shrimp season, the salt-flushing rains and the wet rice season, then explain to your parents or grandparents how the two crops help each other. If you know a farmer, ask whether recent weather has shifted their schedule.')
      },
      review: {
        cards: [
          { id: 'b8rs-r1', front: q('Trên ruộng tôm – lúa, mùa khô và mùa mưa nông dân làm gì?', 'On a rice-shrimp field, what do farmers do in the dry and rainy seasons?'),
            back: q('Mùa khô lấy nước lợ vào nuôi tôm; mùa mưa ngâm nước ngọt xả nhiều lượt tới khi đo về 0‰ rồi trồng lúa.', 'In the dry season they bring in brackish water to raise shrimp; in the rains they soak and drain fresh water until readings hit 0‰, then grow rice.') },
          { id: 'b8rs-r2', front: q('Vụ tôm và vụ lúa cung cấp chất dinh dưỡng cho nhau bằng cách nào?', 'How do the shrimp crop and rice crop supply nutrients to each other?'),
            back: q('Vi sinh vật phân giải phân tôm, thức ăn thừa thành chất khoáng cho lúa; gốc rạ mục lại nuôi sinh vật nhỏ làm thức ăn tự nhiên cho tôm.', 'Microbes turn shrimp waste and leftover feed into minerals for rice; rotted stubble feeds tiny organisms as natural food for shrimp.') },
          { id: 'b8rs-r3', front: q('Vì sao luân canh tôm – lúa giúp giảm mầm bệnh và giữ đất đỡ mặn hoá?', 'Why does rice-shrimp rotation cut disease and keep soil from turning permanently salty?'),
            back: q('Đổi môi trường mặn – ngọt làm đứt vòng đời nhiều mầm bệnh, còn nước ngọt mùa mưa rửa bớt muối tích tụ trong đất.', 'Switching between salty and fresh water breaks many pathogen life cycles, while rainy-season fresh water flushes accumulated salt out of the soil.') },
          { id: 'b8rs-r4', front: q('Vì sao cần hạn chế thuốc trừ sâu trên ruộng tôm – lúa và xử lí rơm rạ trước khi thả tôm?', 'Why limit insecticides on rice-shrimp fields and decompose straw before stocking shrimp?'),
            back: q('Thuốc trừ sâu dễ trôi xuống mương hoặc đọng trong bùn gây độc cho tôm; rơm tươi ngập dày dễ thối nước làm tụt oxygen hại tôm non.', 'Insecticides wash into ditches or linger in mud and poison shrimp; thick flooded raw straw rots fast and drains oxygen, harming young shrimp.') },
          { id: 'b8rs-r5', front: q('Cần nhớ những điều an toàn nào khi đi thăm ruộng tôm – lúa?', 'What safety rules apply when visiting a rice-shrimp field?'),
            back: q('Đi cùng người lớn, không tự lội xuống ao hay mương sâu, không chạm chai thuốc hay hoá chất xử lí ao, và chỉ ăn tôm tươi đã nấu chín kĩ.', 'Go with an adult, never wade into deep ditches or ponds, never touch pesticide bottles or pond chemicals, and eat only fresh shrimp cooked thoroughly.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
