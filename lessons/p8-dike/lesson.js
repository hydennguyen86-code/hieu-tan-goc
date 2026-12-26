/* Lesson: p8-dike — Mùa nước lớn: vì sao chân đê phải thật rộng? / High-water season: why must a dike be so wide at the base?:
 * nước càng sâu ép chân đê càng mạnh, đường thấm qua thân đê đất, dấu hiệu mạch đùn mạch sủi, giếng lọc bao tải,
 * những yếu tố làm yếu thân đê và an toàn mùa lũ (bài mở rộng phần áp suất chất lỏng, KHTN 8).
 *
 * Nguồn tham khảo (đọc qua đoạn trích ngày 2026-12-27):
 * - Luật Đê điều (Điều 7, khoản 6 và khoản 10), vanban.chinhphu.vn (docid 29595, đọc 2026-12-27):
 *   cấm xe cơ giới vượt quá tải trọng cho phép đi trên đê; cấm đào ao, giếng trong phạm vi bảo vệ đê điều.
 * - TCVN 9902:2023 mục 15.6, https://phongchongthientai.mard.gov.vn/PublishingImages/GtkWfQjxM0eCj6tITCVN%209902_2023%20TCTK_Desong.pdf (đọc đoạn trích 2026-12-27):
 *   xử lí mạch đùn, mạch sủi bằng giếng lọc quây cao hơn chỗ sủi để giảm chênh lệch mực nước, lót lớp lọc cát, sỏi, đá dăm giữ hạt đất và bắc máng dẫn nước ra xa.
 * - [trích] U.S. Army Corps of Engineers (USACE) / ERDC Levee Safety (army.mil, erdcinnovation.org):
 *   không bịt kín mạch sủi vì áp lực nước ngầm có thể khoét bục chỗ yếu bên cạnh; phân biệt nước thấm trong với nước đục mang cát (xói ngầm);
 *   gió bão làm bật gốc cây lớn gây khuyết mái đê, rễ chết mục và hang động vật tạo đường rỗng trong thân đê.
 * - Sạt mái đê phía sông khi lũ rút nhanh (rapid drawdown): STOWA Delta Facts,
 *   https://www.stowa.nl/deltafacts/waterveiligheid/delta-facts-english-versions/impact-rapid-decrease-water-level ;
 *   Tạp chí Vật liệu và Xây dựng (2026), https://doi.org/10.54772/jomc.02.2026.1223 .
 *
 * Quy ước tính toán: mọi độ sâu, bề rộng chân đê, diện tích và tên người trong bài là giả sử (ghi rõ trên màn hình).
 * Lấy trọng lượng riêng nước ngọt đứng yên d = 10 000 N/m³. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-dike/dike-lab'].model.draw;
  var path = D.path, rect = D.rect, poly = D.poly, dot = D.dot, dike = D.dike, riverWater = D.riverWater, slopeX = D.slopeX;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', WATER = '#bae6fd', EARTH = '#d6b48c', EARTH_DARK = '#78350f',
    GRASS = '#86efac', ORANGE = '#ea580c', SAND = '#fde68a', BAG = '#e2e8f0';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m³|m²|cm³|cm|m|kg|N\/m³|N\/kg|N|Pa|L)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (m³|m²|cm³|cm|m|kg|N\/m³|N\/kg|N|Pa|L)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, anchor) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 5); }
  function checkMark(x, y) {
    return path('M' + (x - 10) + ',' + y + ' L' + (x - 2) + ',' + (y + 9) + ' L' + (x + 12) + ',' + (y - 9),
      GREEN, 5, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y) {
    return path('M' + (x - 9) + ',' + (y - 9) + ' L' + (x + 9) + ',' + (y + 9) + ' M' + (x + 9) + ',' + (y - 9) + ' L' + (x - 9) + ',' + (y + 9),
      RED, 5, ' stroke-linecap="round"');
  }
  function sandBag(x, y, w, h) {
    return rect(x, y, w, h, BAG, LINE, 2, 6);
  }
  function boilPlume(cx, baseY, color) {
    return poly((cx - 18) + ',' + baseY + ' ' + (cx - 7) + ',' + (baseY - 12) + ' ' + (cx + 7) + ',' + (baseY - 12) + ' ' + (cx + 18) + ',' + baseY,
      '#d97706', EARTH_DARK, 1.5) +
      path('M' + cx + ',' + (baseY - 10) + ' Q' + (cx - 10) + ',' + (baseY - 30) + ' ' + (cx - 18) + ',' + (baseY - 22) +
        ' M' + cx + ',' + (baseY - 10) + ' Q' + (cx + 10) + ',' + (baseY - 32) + ' ' + (cx + 18) + ',' + (baseY - 22) +
        ' M' + cx + ',' + (baseY - 10) + ' V' + (baseY - 34), color || ORANGE, 3, ' stroke-linecap="round"') +
      dot(cx - 8, baseY - 36, 3, '#b45309') + dot(cx + 9, baseY - 34, 3, '#b45309') + dot(cx, baseY - 42, 3, '#d97706');
  }

  /* ---------- hook figure: high river, earth dike, sand boil bubbling at landside toe + ? ---------- */
  var figHook = card(
    rect(12, 178, 376, 22, SAND, null, 0, 4) +
    riverWater(12, 116, 166, 54, 178, 72) +
    rect(274, 178, 114, 10, GRASS, null, 0, 2) +
    dike(116, 166, 204, 276, 54, 178) +
    path('M12,178 H388', LINE, 2.5) +
    path('M126,162 Q212,188 310,174', BLUE, 3, ' stroke-dasharray="6 5"') +
    boilPlume(314, 178, ORANGE) +
    same(354, 108, '?', RED, 38),
    220
  );

  /* ---------- learning part 1: deeper water presses harder, p = d * h, wide base lengthens seepage ---------- */
  var figDepth = card(
    riverWater(12, 150, 206, 48, 186, 64) +
    rect(354, 186, 34, 8, GRASS, null, 0, 2) +
    dike(150, 206, 250, 358, 48, 186) +
    path('M12,186 H388', LINE, 2.5) +
    go(152, 84, 182, 84, BLUE, 4) +
    go(106, 126, 166, 126, BLUE, 5) +
    go(58, 168, 148, 168, RED, 6) +
    lab(200, 218, 'càng sâu, nước ép càng mạnh', 'deeper water presses harder', BLUE),
    252
  );

  var figFormula = card(
    riverWater(12, 142, 198, 48, 176, 66) +
    rect(340, 176, 48, 8, GRASS, null, 0, 2) +
    dike(142, 198, 240, 344, 48, 176) +
    path('M12,176 H388', LINE, 2.5) +
    path('M86,66 H98 M92,66 V176 M86,176 H98', BLUE, 3) +
    same(62, 128, 'h', BLUE, 24) +
    same(200, 224, 'p = d · h', INK, 24),
    248
  );

  var figWideSeep = card(
    riverWater(12, 82, 102, 66, 180, 92) +
    dike(82, 102, 122, 142, 66, 180) +
    path('M12,180 H192', LINE, 2) +
    path('M88,154 Q112,158 144,174', BLUE, 3, ' stroke-dasharray="5 4"') +
    go(148, 172, 184, 172, RED, 4) +
    riverWater(208, 258, 288, 66, 180, 92) +
    dike(258, 288, 312, 376, 66, 180) +
    path('M208,180 H388', LINE, 2) +
    path('M266,154 Q320,164 378,176', BLUE, 3, ' stroke-dasharray="5 4"') +
    path('M200,14 V194', '#cbd5e1', 2) +
    lab(102, 218, 'chân hẹp', 'narrow base', RED) +
    lab(298, 218, 'chân rộng', 'wide base', GREEN),
    252
  );

  var figSlowExit = card(
    rect(24, 24, 352, 156, '#fef3c7', EARTH_DARK, 2, 12) +
    dot(74, 58, 12, EARTH, EARTH_DARK) + dot(126, 48, 11, EARTH, EARTH_DARK) + dot(182, 62, 13, EARTH, EARTH_DARK) +
    dot(242, 50, 12, EARTH, EARTH_DARK) + dot(300, 62, 11, EARTH, EARTH_DARK) +
    dot(64, 106, 13, EARTH, EARTH_DARK) + dot(120, 104, 12, EARTH, EARTH_DARK) + dot(176, 114, 11, EARTH, EARTH_DARK) +
    dot(236, 102, 13, EARTH, EARTH_DARK) + dot(292, 112, 12, EARTH, EARTH_DARK) + dot(342, 92, 11, EARTH, EARTH_DARK) +
    dot(92, 150, 12, EARTH, EARTH_DARK) + dot(154, 154, 12, EARTH, EARTH_DARK) + dot(218, 150, 11, EARTH, EARTH_DARK) +
    dot(276, 154, 12, EARTH, EARTH_DARK) + dot(336, 146, 12, EARTH, EARTH_DARK) +
    path('M32,82 Q96,80 148,78 Q206,88 264,78 Q314,82 368,122', SURF, 4, ' stroke-dasharray="7 5" stroke-linecap="round"') +
    path('M32,132 Q96,128 148,132 Q204,132 262,132 Q314,134 368,128', BLUE, 4, ' stroke-dasharray="7 5" stroke-linecap="round"') +
    lab(200, 218, 'nước len qua khe đất', 'water winds through pores', BLUE),
    252
  );

  /* ---------- learning part 2: sand boil, internal erosion, filter ring ---------- */
  var figBoil = card(
    rect(12, 176, 376, 18, SAND, null, 0, 4) +
    riverWater(12, 114, 164, 50, 176, 68) +
    rect(274, 176, 114, 8, GRASS, null, 0, 2) +
    dike(114, 164, 204, 276, 50, 176) +
    path('M12,176 H388', LINE, 2.5) +
    path('M98,176 Q210,192 326,176', BLUE, 3, ' stroke-dasharray="6 5"') +
    boilPlume(326, 176, ORANGE) +
    lab(200, 218, 'mạch sủi ở chân đê', 'sand boil at the toe', RED),
    252
  );

  var figPiping = card(
    rect(12, 180, 376, 12, SAND, null, 0, 4) +
    riverWater(12, 106, 162, 54, 180, 74) +
    dike(106, 162, 204, 286, 54, 180) +
    path('M12,180 H388', LINE, 2.5) +
    path('M188,168 Q236,162 288,174', '#451a03', 14, ' stroke-linecap="round"') +
    path('M192,168 Q236,162 288,174', '#93c5fd', 5, ' stroke-linecap="round"') +
    go(294, 172, 354, 172, RED, 5) +
    dot(316, 158, 4, '#d97706') + dot(336, 152, 4, '#b45309') + dot(358, 162, 4, '#d97706') +
    lab(200, 218, 'cát trôi làm rỗng chân đê', 'sand loss hollows the base', RED),
    252
  );

  var figRing = card(
    rect(12, 178, 376, 14, SAND, null, 0, 4) +
    rect(148, 114, 104, 42, WATER, null, 0) +
    path('M148,114 H252', SURF, 3) +
    rect(148, 156, 104, 22, '#fde68a', EARTH_DARK, 1.5) +
    dot(166, 168, 3, '#78350f') + dot(184, 165, 3, '#78350f') + dot(202, 170, 3, '#78350f') +
    dot(220, 165, 3, '#78350f') + dot(236, 169, 3, '#78350f') +
    sandBag(102, 158, 46, 20) + sandBag(104, 138, 44, 20) + sandBag(106, 118, 42, 20) + sandBag(108, 98, 40, 20) +
    sandBag(252, 158, 46, 20) + sandBag(252, 138, 44, 20) + sandBag(252, 118, 42, 20) + sandBag(252, 98, 40, 20) +
    path('M292,114 L344,122', SURF, 4, ' stroke-linecap="round"') +
    dot(354, 130, 3.5, SURF) + dot(364, 140, 3.5, SURF) +
    go(200, 194, 200, 162, BLUE, 4) +
    go(176, 120, 176, 148, GREEN, 4) + go(224, 120, 224, 148, GREEN, 4) +
    path('M12,178 H388', LINE, 2.5) +
    lab(200, 218, 'giếng lọc bằng bao tải', 'sandbag filter ring', GREEN),
    252
  );

  /* ---------- learning part 3: burrows, forbidden acts, staying safe ---------- */
  var figBurrow = card(
    riverWater(12, 76, 152, 56, 184, 82) +
    dike(76, 152, 216, 324, 56, 184) +
    path('M12,184 H388', LINE, 2.5) +
    path('M152,138 Q194,126 232,146 Q256,154 282,140', '#451a03', 11, ' stroke-linecap="round"') +
    dot(226, 142, 12, '#451a03') +
    path('M112,138 H164', BLUE, 3, ' stroke-dasharray="5 4"') +
    lab(200, 218, 'hang rỗng trong thân đê', 'hollow burrows inside', RED),
    252
  );

  var figProtect = card(
    /* 1: pond/well by toe */
    dike(18, 48, 76, 114, 86, 166) + rect(120, 166, 56, 22, WATER, SURF, 2, 4) + path('M14,166 H120', LINE, 2) + crossMark(168, 42) +
    /* 2: overloaded truck on crest */
    dike(216, 250, 336, 384, 112, 166) + path('M214,166 H386', LINE, 2) +
    rect(254, 72, 46, 30, '#f59e0b', LINE, 2, 2) + rect(300, 82, 24, 20, '#ef4444', LINE, 2, 2) +
    dot(268, 108, 7, INK) + dot(312, 108, 7, INK) + crossMark(368, 42) +
    path('M200,16 V190', '#cbd5e1', 2) +
    lab(100, 218, 'đào ao, giếng', 'ponds, wells', RED) +
    lab(300, 218, 'xe quá tải', 'heavy trucks', RED),
    252
  );

  var figSafe = card(
    riverWater(12, 76, 116, 70, 184, 86) +
    dike(76, 116, 144, 198, 70, 184) +
    path('M12,184 H388', LINE, 2.5) +
    poly('156,34 128,88 184,88', '#fef08a', RED, 3.5) +
    path('M156,52 V70', RED, 4.5, ' stroke-linecap="round"') + dot(156, 79, 3, RED) +
    go(216, 144, 294, 144, GREEN, 6) +
    rect(314, 126, 56, 58, '#fef3c7', LINE, 2, 2) +
    poly('306,126 342,96 378,126', RED, LINE, 2) +
    rect(334, 152, 16, 32, '#92400e', LINE, 1.5) +
    checkMark(342, 54) +
    lab(200, 218, 'đứng xa và báo người lớn', 'stay back and alert adults', GREEN),
    252
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    riverWater(14, 58, 92, 66, 138, 80) + dike(58, 92, 122, 182, 66, 138) + path('M14,138 H186', LINE, 2) + checkMark(168, 34) +
    rect(254, 96, 84, 30, WATER, null, 0) + sandBag(224, 118, 30, 18) + sandBag(224, 98, 30, 18) +
    sandBag(338, 118, 30, 18) + sandBag(338, 98, 30, 18) + path('M214,138 H386', LINE, 2) + checkMark(368, 34) +
    path('M200,14 V266', '#cbd5e1', 2) +
    lab(100, 176, 'chịu ép sâu', 'deep push', BLUE) + lab(300, 176, 'giếng lọc', 'filter ring', GREEN) +
    lab(100, 228, 'thấm chậm', 'slow seepage', BLUE) + lab(300, 228, 'báo người lớn', 'alert adults', GREEN),
    274
  );

  /* ---------- question figures (NO answers shown!) ---------- */
  /* figC1: M at 2.4 m below crest (y = 114), N at 4.8 m below crest (y = 186); water 1.2 m below crest (y = 78). */
  var figC1 = card(
    riverWater(12, 152, 224, 42, 186, 78) +
    dike(152, 224, 276, 368, 42, 186) +
    path('M12,186 H388', LINE, 2.5) +
    path('M28,42 H224', '#64748b', 1.5, ' stroke-dasharray="4 4"') +
    path('M28,114 H182', BLUE, 1.5, ' stroke-dasharray="4 4"') +
    dot(188, 114, 7, RED, '#ffffff', ' class="pt" data-y="114"') +
    dot(152, 186, 7, RED, '#ffffff', ' class="pt" data-y="186"') +
    same(226, 120, 'M', RED, 22) +
    same(200, 166, 'N', RED, 22) +
    same(352, 94, '?', RED, 36) +
    lab(200, 218, 'so áp suất tại N và M', 'compare pressure at N and M', INK),
    252
  );

  var figC2 = card(
    dike(14, 34, 62, 102, 76, 178) + path('M12,178 H190', LINE, 2) +
    rect(112, 168, 66, 10, WATER, SURF, 2, 5) + dot(134, 154, 4, SURF) + dot(154, 150, 4, SURF) +
    dike(210, 230, 258, 298, 76, 178) + path('M208,178 H388', LINE, 2) +
    boilPlume(338, 178, ORANGE) +
    path('M200,14 V190', '#cbd5e1', 2) +
    lab(100, 218, 'A: nước trong', 'A: clear water', BLUE) +
    lab(300, 218, 'B: đục có cát', 'B: muddy sand', RED),
    252
  );

  var figP1 = card(
    riverWater(12, 114, 144, 54, 180, 136) + dike(114, 144, 166, 192, 54, 180) + path('M12,180 H192', LINE, 2) +
    riverWater(208, 310, 340, 54, 180, 66) + dike(310, 340, 362, 388, 54, 180) + path('M208,180 H388', LINE, 2) +
    go(252, 136, 252, 72, RED, 5) +
    path('M200,14 V190', '#cbd5e1', 2) +
    lab(100, 218, 'sâu 2,2 m', 'depth 2.2 m', BLUE) +
    lab(300, 218, 'sâu 5,7 m', 'depth 5.7 m', RED),
    252
  );

  var figP2 = card(
    riverWater(12, 104, 166, 58, 184, 82) +
    dike(104, 166, 214, 304, 58, 184) +
    path('M12,184 H388', LINE, 2.5) +
    '<circle cx="192" cy="134" r="30" fill="#fef3c7" stroke="' + BLUE + '" stroke-width="3"/>' +
    dot(180, 124, 5, EARTH_DARK) + dot(198, 122, 5, EARTH_DARK) + dot(188, 142, 5, EARTH_DARK) + dot(206, 140, 5, EARTH_DARK) +
    same(348, 108, '?', RED, 38),
    220
  );

  var figP3 = card(
    rect(12, 62, 376, 116, WATER, null, 0, 6) +
    path('M12,62 H388', SURF, 3) +
    path('M12,178 H388', LINE, 2.5) +
    rect(132, 170, 136, 10, '#f59e0b', EARTH_DARK, 2, 2) +
    path('M64,62 H76 M70,62 V170 M64,170 H76', BLUE, 2.5) +
    go(160, 124, 160, 162, RED, 4) + go(200, 124, 200, 162, RED, 4) + go(240, 124, 240, 162, RED, 4) +
    lab(104, 218, 'sâu 3,2 m', 'depth 3.2 m', BLUE) +
    lab(296, 218, 'rộng 0,5 m²', 'area 0.5 m²', RED),
    252
  );

  var figP4 = card(
    riverWater(12, 84, 152, 56, 184, 78) +
    poly('84,184 152,56 206,56 244,104 226,126 254,148 282,140 316,184', EARTH, EARTH_DARK, 2) +
    path('M12,184 H388', LINE, 2.5) +
    path('M262,134 L344,154', EARTH_DARK, 8, ' stroke-linecap="round"') +
    '<circle cx="354" cy="154" r="20" fill="' + GREEN + '" stroke="' + LINE + '" stroke-width="2"/>' +
    path('M262,134 L246,122 M262,134 L244,136 M262,134 L250,148', EARTH_DARK, 3, ' stroke-linecap="round"') +
    same(348, 66, '?', RED, 36),
    218
  );

  var figP5 = card(
    dike(36, 108, 292, 364, 92, 182) +
    path('M12,182 H388', LINE, 2.5) +
    rect(136, 36, 86, 42, '#f59e0b', LINE, 2, 3) +
    rect(222, 48, 42, 30, '#ef4444', LINE, 2, 3) +
    dot(162, 82, 11, INK, '#ffffff') + dot(244, 82, 11, INK, '#ffffff') +
    go(162, 98, 162, 134, RED, 5) + go(244, 98, 244, 134, RED, 5) +
    path('M152,142 L162,158 L170,146 M234,142 L244,158 L252,146', EARTH_DARK, 2.5) +
    same(200, 224, 'p = F / S', RED, 24),
    248
  );

  var figP6 = card(
    rect(22, 62, 68, 68, '#dbeafe', BLUE, 3, 10) + same(56, 104, '1', BLUE, 28) +
    go(94, 96, 114, 96, LINE, 4) +
    rect(118, 62, 68, 68, '#dbeafe', BLUE, 3, 10) + same(152, 104, '2', BLUE, 28) +
    go(190, 96, 210, 96, LINE, 4) +
    rect(214, 62, 68, 68, '#dbeafe', BLUE, 3, 10) + same(248, 104, '3', BLUE, 28) +
    go(286, 96, 306, 96, LINE, 4) +
    rect(310, 62, 68, 68, '#dbeafe', BLUE, 3, 10) + same(344, 104, '4', BLUE, 28),
    190
  );

  /* figA1: left = peak flood with intact river slope; right = fast drop overnight, river-side slab sliding down + ? */
  var figA1 = card(
    riverWater(12, 98, 134, 56, 178, 74) +
    dike(98, 134, 160, 192, 56, 178) +
    path('M12,178 H192', LINE, 2) +
    riverWater(208, 294, 330, 56, 178, 152) +
    poly('294,178 308,136 322,120 330,56 356,56 388,178', EARTH, EARTH_DARK, 2) +
    poly('274,158 294,124 308,136 290,168', '#b45309', EARTH_DARK, 2) +
    go(236, 78, 236, 142, BLUE, 5) +
    path('M208,178 H388', LINE, 2) +
    same(280, 66, '?', RED, 34) +
    path('M200,14 V190', '#cbd5e1', 2) +
    lab(102, 218, 'lũ đỉnh', 'peak flood', BLUE) +
    lab(298, 218, 'rút nhanh', 'fast drop', RED),
    252
  );

  /* figA2: sandbag filter ring 2 hours later with clear water flowing out the chute + ? */
  var figA2 = card(
    rect(12, 178, 376, 12, SAND, null, 0, 4) +
    rect(136, 114, 88, 42, WATER, null, 0) +
    path('M136,114 H224', SURF, 3) +
    rect(136, 156, 88, 22, '#fde68a', EARTH_DARK, 1.5) +
    dot(154, 168, 3, '#78350f') + dot(176, 165, 3, '#78350f') + dot(198, 169, 3, '#78350f') + dot(212, 166, 3, '#78350f') +
    sandBag(92, 158, 44, 20) + sandBag(94, 138, 42, 20) + sandBag(96, 118, 40, 20) + sandBag(98, 98, 38, 20) +
    sandBag(224, 158, 44, 20) + sandBag(224, 138, 42, 20) + sandBag(224, 118, 40, 20) + sandBag(224, 98, 38, 20) +
    path('M262,116 L318,126', SURF, 4, ' stroke-linecap="round"') +
    dot(328, 134, 3.5, SURF) + dot(338, 144, 3.5, SURF) +
    path('M12,178 H388', LINE, 2.5) +
    same(354, 78, '?', RED, 38) +
    lab(200, 218, 'sau 2 giờ: nước trong', 'after 2 h: clear water', BLUE),
    252
  );

  var figA3 = card(
    riverWater(12, 64, 106, 68, 188, 84) +
    dike(64, 106, 134, 186, 68, 188) +
    path('M12,188 H388', LINE, 2.5) +
    boilPlume(206, 188, ORANGE) +
    poly('260,36 230,96 290,96', '#fef08a', RED, 4) +
    path('M260,56 V76', RED, 5, ' stroke-linecap="round"') + dot(260, 86, 3.5, RED) +
    poly('316,66 352,48 352,86 316,68', '#f97316', LINE, 2) +
    path('M362,56 Q372,67 362,78 M370,48 Q384,67 370,86', BLUE, 3, ' stroke-linecap="round"') +
    go(244, 156, 354, 156, GREEN, 6),
    216
  );

  var altFormula = q('Đê đất chắn nước sông đứng yên. Mũi tên thẳng đứng đo độ sâu h từ mặt nước xuống chân đê, bên dưới ghi p = d · h.',
    'An earth dike holding still river water. A vertical bracket marks depth h from the water surface to the base, with p = d · h below.');
  var altWideSeep = q('Bên trái là đê chân hẹp có đường thấm ngắn và mũi tên thoát nhanh. Bên phải là đê chân rộng có đường thấm dài.',
    'On the left, a narrow-base dike has a short seepage path and fast exit arrow. On the right, a wide-base dike has a long seepage path.');
  var altRing = q('Giếng lọc xếp bằng bao tải quây quanh miệng sủi, bên dưới lót lớp cát sỏi lọc, vũng nước giữ áp lực và máng dẫn nước trong chảy ra.',
    'A sandbag filter ring around a boil with sand and gravel filter layers below, a water pool inside and a chute draining clear water out.');
  var altSafe = q('Đê nước lớn bên trái có biển cảnh báo tam giác vàng, mũi tên xanh chỉ xa đê về phía ngôi nhà an toàn có dấu tích xanh.',
    'A high-water dike on the left with a yellow warning sign, and a green arrow leading away to a safe house with a green check mark.');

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
    id: 'p8-dike',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng áp suất chất lỏng. Vì sao chân đê rộng mà nước lũ vẫn thấm qua được?',
      'An extension of liquid pressure. Why is a dike base wide, yet floodwater still seeps through?'),
    terms: [
      q('đê đất', 'earth dike (levee)'),
      q('chân đê', 'dike base (toe)'),
      q('đường thấm', 'seepage path'),
      q('mạch đùn, mạch sủi', 'sand boil'),
      q('giếng lọc', 'filter ring (ring dike)')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VTV24', verified: '2026-12-27', title: q('Bộ đội, dân quân xử lí mạch sủi đê sông Mã', 'Soldiers deal with sand boils on the Ma river dike (Vietnamese)'), url: 'https://www.youtube.com/watch?v=uU52maT0vZg' },
      { kind: 'video', lang: 'en', source: 'Practical Engineering', verified: '2026-12-27', title: q('Vì sao đê ở New Orleans vỡ (tiếng Anh)', 'The Mind-Blowing Flaw That Flooded New Orleans'), url: 'https://www.youtube.com/watch?v=Ku_ockR2t44' }
    ],
    steps: {
      hook: {
        scenario: q('Mùa lũ, nước sông dâng sát mặt đê đất. Phía đồng thấp hơn mặt sông nên nước bị ép thấm ngầm qua nền đê. Đột nhiên ở chân đê phía đồng xuất hiện một lỗ nước sủi lên.',
          'In flood season, river water rises near the top of an earth dike. The fields are lower, so water is forced to seep under the dike. Suddenly a bubbling spot of water appears at the landside toe.'),
        prompt: q('Để giảm nguy cơ vỡ đê lúc ấy, đội hộ đê thường làm cách nào?',
          'To lower the risk of a breach right then, what do flood-fighting crews usually do?'),
        figure: {
          svg: figHook,
          alt: q('Mặt cắt đê đất chắn nước sông dâng cao. Đường thấm đi ngầm sang chân đê phía đồng tạo lỗ nước sủi kèm dấu hỏi.',
            'Cross-section of an earth dike holding high river water. Seepage passes under to a bubbling water spot at the landside toe with a question mark.')
        },
        options: [
          { text: q('Lấy đất sét nhồi bịt thật kín miệng lỗ sủi', 'Pack clay tightly to seal the boil shut') },
          { text: q('Quây bao tải quanh lỗ sủi cho nước dâng chậm lại', 'Ring the boil with sandbags so water slows down') },
          { text: q('Đào một rãnh sâu ngay sát lỗ cho nước chảy nhanh hơn', 'Dig a deep trench right by it to drain faster') }
        ],
        answer: 1,
        reveal: q('Họ quây vòng bao tải quanh lỗ sủi chứ không bịt kín. Bịt kín một chỗ thì nước ngầm bị ép mạnh có thể khoét bục chỗ đất yếu bên cạnh. Vòng bao tải giữ một vũng nước cao hơn lỗ sủi, làm dòng trào chậm dần lại.',
          'They build a sandbag ring around the boil instead of plugging it. Plugging one spot may leave pressurized water to blow out weak soil nearby. A sandbag ring holds a small pool above the boil, slowing the rising flow down.')
      },
      explore: {
        intro: q('Tất cả độ sâu và bề rộng chân đê dưới đây đều là giả sử, lấy nước ngọt đứng yên d = 10 000 N/m³. Con đoán trước rồi hình mới đổi. Mỗi câu chỉ tính lần đoán đầu.',
          'All depths and base widths below are made up, using still fresh water d = 10,000 N/m³. Guess first before the picture updates. Only your first guess of each case counts.'),
        widget: 'p8-dike/dike-lab',
        tasks: [
          { id: 'p8dk-t1', auto: true, text: q('Mở Nước ép mạnh bao nhiêu? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How hard does water press? Get 4 cases right on the first guess.') },
          { id: 'p8dk-t2', auto: true, text: q('Mở Đoạn đê nào thấm chậm nhất? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which dike seeps slowest? Get 4 cases right on the first guess.') },
          { id: 'p8dk-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: giữ nguyên độ sâu nước sông, muốn giảm tốc độ nước thấm qua đê thì chân đê cần rộng hơn hay hẹp hơn?', 'Answer for yourself, then tick: for the same river depth, should a dike base be wider or narrower to slow seepage?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Nước sâu ép chân đê và thấm qua đất ra sao?', 'How deep water pushes and seeps through a dike'),
            items: [
              {
                svg: figDepth,
                alt: q('Đê đất chắn nước sông. Ba mũi tên ngang ép vào mái đê dài dần từ mặt nước xuống tới chân đê.',
                  'An earth dike holding river water. Three horizontal arrows against the slope grow longer from the surface down to the base.'),
                text: q('Nước càng xuống sâu càng đỡ nhiều lớp nước phía trên, nên ép vào mái đê mạnh nhất ở sát chân đê.',
                  'Water deeper down holds up more water above it, so it pushes hardest against the dike right near its base.')
              },
              {
                svg: figFormula,
                alt: altFormula,
                text: q('Khi nước đứng yên, p = d · h, với h đo thẳng đứng từ mặt nước xuống điểm đang xét.',
                  'In still water, p = d · h, with h measured straight down from the water surface to that point.')
              },
              {
                svg: figWideSeep,
                alt: altWideSeep,
                text: q('Đê đất có khe li ti giữa các hạt đất nên nước thấm qua được. Chân đê rộng làm đường thấm dài hơn.',
                  'Earth dikes have tiny gaps between soil grains, so water seeps through. A wide base makes the seepage path longer.')
              },
              {
                svg: figSlowExit,
                alt: q('Ảnh phóng to các hạt đất đê màu nâu với các tia nước xanh len lỏi uốn lượn qua khe hở giữa hạt đất.',
                  'Close-up of brown dike soil grains with blue water streams winding slowly through the tiny gaps between them.'),
                text: q('Đường thấm càng dài, nước cọ xát qua đất càng nhiều, thoát ra phía đồng càng chậm và khó cuốn đất cát.',
                  'A longer path makes water rub past more soil grains, so it exits slower on the field side without washing sand out.')
              }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Sông càng rộng thì nước ép chân đê càng mạnh? Không. Trong nước ngọt đứng yên, áp suất tuỳ độ sâu h chứ không tuỳ bề rộng sông.',
              'Does a wider river press harder on a dike? No. In still fresh water, pressure depends on depth h, not river width.')
          },
          {
            type: 'callout', kind: 'model',
            text: q('Các phép tính trong bài dùng số giả sử với nước đứng yên d = 10 000 N/m³. Lũ thật còn có dòng chảy xiết và sóng vỗ vào mái đê.',
              'Sums here use made-up numbers for still water d = 10,000 N/m³. Real floods also bring fast currents and waves on the slope.')
          },
          {
            type: 'check',
            question: mc('p8dk-c1', 'predict',
              q('Trên mái đê, M dưới đỉnh 2,4 m, N dưới đỉnh 4,8 m. Giả sử mặt nước đứng yên dưới đỉnh 1,2 m. Áp suất nước tại N so với M thế nào?',
                'On a dike slope, M is 2.4 m below the crest and N is 4.8 m below. Suppose still water sits 1.2 m below the crest. How does pressure at N compare with M?'),
              [
                [q('Gấp 2 lần so với tại điểm M', '2 times as strong as at point M'),
                  q('Con đang lấy khoảng cách đo từ đỉnh đê rồi. Độ sâu h trong công thức đo từ đâu xuống?', 'You measured down from the dike crest. Where does depth h start in the pressure formula?')],
                [q('Bằng nhau tại cả hai điểm', 'Equal at both points M and N'),
                  q('Điểm M nằm cao hơn điểm N trên mái đê. Lớp nước đè trên hai điểm có dày bằng nhau không?', 'Point M sits higher on the slope than N. Is the water layer above both points equally thick?')],
                [q('Gấp 3 lần so với tại điểm M', '3 times as strong as at point M'),
                  q('M sâu 1,2 m còn N sâu 3,6 m dưới mặt nước nên áp suất tại N gấp ba.', 'M is 1.2 m below the surface and N is 3.6 m below, so pressure at N is three times larger.'), true]
              ],
              q('Độ sâu h đo từ mặt nước xuống. M sâu 2,4 − 1,2 = 1,2 m, còn N sâu 4,8 − 1,2 = 3,6 m. Vì 3,6 : 1,2 = 3 nên áp suất nước tại N gấp 3 lần tại M.',
                'Depth h starts at the water surface. M is 2.4 − 1.2 = 1.2 m deep and N is 4.8 − 1.2 = 3.6 m deep. Since 3.6 / 1.2 = 3, water pressure at N is 3 times that at M.'),
              {
                svg: figC1,
                alt: q('Mái đê phía sông có nước dâng gần đỉnh đê. Điểm M nằm lưng chừng dưới mặt nước, điểm N ở chân đê, bên phải có dấu hỏi.',
                  'A dike river slope with high water. Point M sits partway down under water and point N sits at the base, with a question mark on the right.')
              })
          },
          {
            type: 'chain',
            title: q('Mạch đùn, mạch sủi và giếng lọc bao tải', 'Sand boils and sandbag filter rings'),
            items: [
              {
                svg: figBoil,
                alt: q('Nước sông dâng cao thấm ngầm dưới chân đê và đùn lên thành mạch sủi ở phía đồng.',
                  'High river water seeping underneath a dike and bubbling up as a sand boil on the field side.'),
                text: q('Khi sông cao hơn đồng, dòng thấm có thể đùn lên ở chân đê phía đồng, gọi là mạch đùn, mạch sủi.',
                  'When the river stands above the fields, seepage can bubble up at the landside toe as a sand boil.')
              },
              {
                svg: figRing,
                alt: altRing,
                text: q('Đội hộ đê quây giếng cao hơn chỗ sủi để giảm chênh lệch nước, lót cát sỏi và bắc máng thoát nước.',
                  'Flood crews ring the boil higher to reduce the head difference, add sand-gravel filter layers and channel water away.')
              }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Nhồi đất sét bịt kín lỗ sủi là hết lo? Chưa chắc. Nước ngầm còn áp suất lớn có thể khoét bục chỗ đất yếu bên cạnh.',
              'Packing clay to seal a boil ends the danger? Not safe. Pressurized water underneath can blow out weak soil nearby.')
          },
          {
            type: 'check',
            question: mc('p8dk-c2', 'real-world',
              q('Chân đê phía đồng có hai chỗ thấm lúc lũ cao: điểm A rỉ nước trong, điểm B sủi nước đục kéo theo cát. Điểm nào đáng lo hơn?',
                'At high water, two seeps appear at the landside toe: spot A oozes clear water, spot B bubbles muddy water with sand. Which spot is more alarming?'),
              [
                [q('Điểm B, vì dòng nước đang cuốn cát nền đê', 'Spot B, as water is carrying sand away'),
                  q('Nước kéo theo cát là dấu hiệu đất nền đê đang bị khoét rỗng dần bên trong.', 'Water carrying sand shows soil is being washed out and hollowing the dike base.'), true],
                [q('Điểm A, vì nước trong chảy qua khe đất nhanh', 'Spot A, as clear water moves much faster'),
                  q('Nước chảy rất nhanh qua cát thì có mang theo hạt cát làm nước đục lên không?', 'If water rushes fast through sand, would it stay clear or pick up sand grains?')],
                [q('Hai điểm lo như nhau vì đều rỉ nước sông', 'Both are equal as water seeps at both'),
                  q('Nước rỉ trong vẫn cần theo dõi, nhưng ở chỗ nào đất cấu tạo thân đê đang mất dần đi?', 'Clear seepage still needs watching, yet at which spot is the dike actually losing its soil?')]
              ],
              q('Nước rỉ trong vẫn cần người canh, nhưng nước đục có cát đáng lo hơn nhiều. Nó báo hiệu đất nền đê đang bị cuốn ra ngoài. Để lâu, chân đê sẽ rỗng dần từ bên trong.',
                'Clear seepage still needs watching, yet muddy water with sand is far more alarming. It shows soil from the dike base is washing out. Left unchecked, the base hollows out from inside.'),
              {
                svg: figC2,
                alt: q('Bên trái là điểm A ở chân đê có vũng nước trong. Bên phải là điểm B có nước sủi đục kèm các hạt cát bay lên.',
                  'On the left, spot A at the dike toe has clear water. On the right, spot B bubbles muddy water carrying sand.')
              })
          },
          {
            type: 'chain',
            title: q('Bảo vệ thân đê và giữ an toàn mùa lũ', 'Protecting dikes and staying safe in floods'),
            items: [
              {
                svg: figPiping,
                alt: q('Bên trong chân đê hình thành đường rỗng kéo dài khi dòng nước chảy mạnh cuốn theo các hạt cát ra ngoài.',
                  'A growing hollow tunnel inside the dike base as fast escaping flow washes sand grains outward.'),
                text: q('Khi nước trào lên cuốn theo hạt cát, nền đê bị khoét rỗng dần từ bên trong.',
                  'When escaping water carries sand grains out, it gradually hollows out the dike base from inside.')
              },
              {
                svg: figBurrow,
                alt: q('Mặt cắt đê đất có đường hang rỗng của chuột và tổ mối ẩn bên trong thân đê, nước sông hướng về phía hang.',
                  'Cross-section of an earth dike showing a hidden burrow and termite cavity inside, with river water approaching it.'),
                text: q('Hang chuột, tổ mối tạo lối rỗng trong thân đê. Khi lũ lên, nước chảy nhanh qua đó và khoét rộng đê.',
                  'Mouse burrows and termite nests leave hidden tunnels inside a dike. High water rushes through and widens them.')
              },
              {
                svg: figProtect,
                alt: q('Hai ô gạch chéo đỏ: đào ao, giếng sát đê và xe quá tải chạy trên mặt đê.',
                  'Two crossed-out hazards: digging ponds or wells near a dike, and overloaded trucks on the crest.'),
                text: q('Luật Đê điều cấm đào ao, giếng sát đê và cấm xe cơ giới quá tải trọng chạy trên mặt đê.',
                  'Dike law forbids digging ponds or wells near a dike and driving overloaded trucks on the crest.')
              },
              {
                svg: figSafe,
                alt: altSafe,
                text: q('Hộ đê là việc của người lớn được hướng dẫn. Thấy dấu hiệu lạ, con đứng xa và báo người lớn ngay.',
                  'Flood-fighting is for trained adults. If you spot strange signs on a dike, stay clear and tell an adult at once.')
              }
            ]
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Con không ra đê lúc nước lớn, không đứng gần mạch sủi hay chỗ đất ướt vì bờ có thể sạt lún bất ngờ.',
              'Stay off dikes during high water and keep clear of sand boils or soggy soil where the ground can collapse suddenly.')
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Thấy vết nứt, hang hay mạch sủi thì báo người lớn, chính quyền xã hay lực lượng quản lí đê. Có lệnh sơ tán thì đi ngay.',
              'Report cracks, burrows or sand boils to adults, local officials or dike staff. When ordered to evacuate, leave at once.')
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummary,
          alt: q('Bên trái là đê chân rộng giúp chịu ép sâu và thấm chậm. Bên phải là giếng lọc bao tải và nhắc báo người lớn.',
            'On the left, a wide-base dike resists deep push and slows seepage. On the right, a sandbag filter ring and alerting adults.')
        },
        keyPoints: [
          { svg: figFormula, alt: altFormula, text: q('Càng sâu nước ép càng mạnh: p = d · h.', 'Deeper water presses harder: p = d · h.') },
          { svg: figWideSeep, alt: altWideSeep, text: q('Chân đê rộng làm đường thấm dài, nước ra chậm hơn.', 'A wide base lengthens seepage so water exits slower.') },
          { svg: figRing, alt: altRing, text: q('Quây giếng lọc quanh mạch sủi để giữ cát, không bịt kín.', 'Ring a sand boil to hold sand; never plug it shut.') },
          { svg: figSafe, alt: altSafe, text: q('Không ra đê lúc lũ, báo người lớn và theo lệnh sơ tán.', 'Stay off dikes in floods, alert adults, follow evacuation orders.') }
        ],
        links: [
          { lesson: 'p8-fluid-pressure', note: q('Bài này mở rộng bài Áp suất chất lỏng. Chân đê chịu ép mạnh nhất vì nằm ở chỗ sâu nhất.', 'This extends Liquid pressure. The dike base feels the largest push because it lies deepest.') },
          { lesson: 'p8-pressure', note: q('Công thức p = F/S cho biết cùng lực ép lớn mà dồn lên diện tích nhỏ thì mặt đất chịu áp suất rất mạnh.', 'The formula p = F/S shows that a large force on a small area puts heavy pressure on the ground.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p8dk-p1', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử nước sông đứng yên (d = 10 000 N/m³) dâng từ độ sâu 2,2 m lên 5,7 m tính ở chân đê. Áp suất nước tại chân đê tăng thêm bao nhiêu pascal?',
              'Suppose still river water (d = 10,000 N/m³) rises from 2.2 m to 5.7 m deep at the dike base. By how many pascals does the water pressure at the base increase?'),
            figure: {
              svg: figP1,
              alt: q('Bên trái mực nước sâu 2,2 m. Bên phải mực nước dâng lên sâu 5,7 m kèm mũi tên đỏ chỉ chiều dâng.',
                'On the left, water is 2.2 m deep. On the right, water has risen to 5.7 m deep with a red upward arrow.')
            },
            answer: 35000, tolerance: 0, unit: q('Pa', 'Pa'),
            commonErrors: [
              { value: 22000, feedback: q('22 000 Pa là áp suất lúc đầu khi nước sâu 2,2 m. Đề hỏi phần tăng thêm khi nước dâng lên.', '22,000 Pa is the starting pressure at 2.2 m. The question asks for the increase when water rises.') },
              { value: 57000, feedback: q('57 000 Pa là áp suất lúc sau ở độ sâu 5,7 m. Con đã trừ đi áp suất lúc đầu chưa?', '57,000 Pa is the final pressure at 5.7 m. Did you subtract the starting pressure?') },
              { value: 3500, feedback: q('Con đếm lại số chữ số 0 khi nhân với 10 000 N/m³ nhé.', 'Count the zeros again when multiplying by 10,000 N/m³.') },
              { value: 3.5, feedback: q('3,5 m mới là phần nước dâng thêm. Con nhân với trọng lượng riêng d để đổi ra pascal.', '3.5 m is just the extra depth. Multiply by specific weight d to get pascals.') }
            ],
            wrongFeedback: q('Con nghĩ xem mực nước thay đổi bao nhiêu rồi mới tính phần áp suất tăng thêm.', 'Think about how much the water level changed before finding the added pressure.'),
            hint: q('So với lúc đầu, áp suất tăng thêm chỉ phụ thuộc phần nước nào?', 'Compared with the start, which part of the water causes the extra pressure?'),
            explain: q('Mực nước dâng thêm 5,7 − 2,2 = 3,5 m. Mỗi mét nước đứng yên ép thêm 10 000 Pa. Vậy áp suất ở chân đê tăng thêm 10 000 · 3,5 = 35 000 Pa.',
              'Water rises by 5.7 − 2.2 = 3.5 m. Each metre of still water adds 10,000 Pa. So base pressure rises by 10,000 · 3.5 = 35,000 Pa.')
          },
          mc('p8dk-p2', 'find-error',
            q('Lan nhìn con đê đất rồi nói: “Đất đắp chặt thì nước không lọt qua được. Chân đê làm rộng chỉ để khối đất nặng hơn khỏi bị nước xô đổ.” Lan nhầm ở đâu?',
              'Lan looks at an earth dike and says: “Packed soil blocks all water from passing through. The base is wide only to make the dike heavier against water push.” Where is Lan wrong?'),
            [
              [q('Giữa các hạt đất vẫn có khe nhỏ để nước thấm qua', 'Soil grains still leave tiny pores for seepage'),
                q('Đất đắp chặt vẫn có khe nhỏ nên chân đê rộng còn giúp kéo dài đường thấm.', 'Packed soil still has tiny pores, so a wide base also lengthens the seepage path.'), true],
              [q('Chân đê rộng không làm khối đất nặng thêm', 'A wider base adds no weight to the dike'),
                q('Đắp thêm nhiều đất ở chân đê thì tổng khối đất có nặng hơn không?', 'Piling more soil onto the base makes the whole dike heavier, doesn’t it?')],
              [q('Nước sông chỉ ép xuống đáy chứ không ép vào mái đê', 'River water pushes only on the bed, not on the slope'),
                q('Con nhớ lại lỗ đục ở thành chai nước. Nước có ép ngang vào thành không?', 'Think back to holes in the side of a water bottle. Does water push sideways on walls?')],
              [q('Chân đê rộng làm nước lũ dễ tràn qua mặt đê hơn', 'A wide base lets floodwater spill over sooner'),
                q('Đỉnh đê giữ nguyên độ cao, mở rộng chân đê có làm mặt đê thấp xuống không?', 'With the crest at the same height, does widening the base lower the top?')]
            ],
            q('Đất đắp chặt vẫn còn khe hở nhỏ giữa các hạt nên nước thấm qua được. Chân đê rộng vừa đỡ áp suất lớn ở đáy, vừa làm đường thấm dài hơn. Nhờ vậy nước ra chậm và ít cuốn đất.',
              'Compacted soil still has tiny pores between grains, so water seeps through. A wide base resists high bottom pressure and lengthens the seepage path. That slows outflow and keeps soil in place.'),
            {
              svg: figP2,
              alt: q('Mặt cắt đê đất chắn nước sông, có vòng tròn phóng to các hạt đất bên trong thân đê và dấu hỏi bên phải.',
                'Cross-section of an earth dike holding river water, with a zoomed circle on soil grains inside and a question mark on the right.')
            }),
          {
            id: 'p8dk-p3', type: 'numeric', kind: 'real-world',
            prompt: q('Giả sử một tấm cửa cống nằm ngang rộng 0,5 m², ở sâu 3,2 m dưới mặt nước sông đứng yên (d = 10 000 N/m³). Áp lực nước ép lên tấm cửa bằng bao nhiêu niutơn?',
              'Suppose a horizontal 0.5 m² sluice plate lies 3.2 m below still river water (d = 10,000 N/m³). What pressing force does water exert on it, in newtons?'),
            figure: {
              svg: figP3,
              alt: q('Tấm cửa cống nằm ngang rộng 0,5 m² ở đáy nước sâu 3,2 m, có ba mũi tên đỏ chỉ lực nước ép xuống.',
                'A horizontal 0.5 m² sluice plate at the bottom of 3.2 m deep water, with three red downward force arrows.')
            },
            answer: 16000, tolerance: 0, unit: q('N', 'N'),
            commonErrors: [
              { value: 32000, feedback: q('32 000 Pa là áp suất nước trên mỗi 1 m². Tấm cửa này chỉ rộng 0,5 m² thôi.', '32,000 Pa is the pressure on each 1 m². This plate is only 0.5 m² wide.') },
              { value: 64000, feedback: q('Con lấy áp suất chia cho 0,5 rồi. Từ p = F / S, muốn tìm lực F thì nhân hay chia?', 'You divided pressure by 0.5. From p = F / S, do you multiply or divide to find force F?') },
              { value: 1600, feedback: q('Con kiểm lại số chữ số 0 khi nhân 10 000 với 3,2 nhé.', 'Check the number of zeros when multiplying 10,000 by 3.2.') }
            ],
            wrongFeedback: q('Con tính áp suất p = d · h ở độ sâu 3,2 m trước, rồi dùng F = p · S để tìm áp lực lên tấm cửa.', 'Find pressure p = d · h at 3.2 m depth first, then use F = p · S for the force on the plate.'),
            hint: q('Mỗi 1 m² ở độ sâu 3,2 m chịu bao nhiêu niutơn? Vậy nửa mét vuông chịu bao nhiêu?', 'How many newtons press on each 1 m² at 3.2 m depth? What about half a square metre?'),
            explain: q('Áp suất ở sâu 3,2 m là p = 10 000 · 3,2 = 32 000 Pa. Tấm cửa nằm ngang rộng 0,5 m². Vậy áp lực nước ép lên nó là F = 32 000 · 0,5 = 16 000 N.',
              'Pressure at 3.2 m depth is p = 10,000 · 3.2 = 32,000 Pa. The horizontal plate has area 0.5 m². So water pushes with F = 32,000 · 0.5 = 16,000 N.')
          },
          mc('p8dk-p4', 'what-if',
            q('Cây lớn trên mái đê đất bị gió bão giật bật gốc, kéo theo mảng đất lớn. Nếu nước lũ dâng cao mà chưa kịp đắp lại hố, chuyện gì dễ xảy ra ở đó?',
              'Storm winds uproot a large tree on an earth dike slope, ripping out a big chunk of soil. If floodwater rises before the hole is repaired, what is likely to happen?'),
            [
              [q('Cây đổ bớt nặng nên thân đê đỡ bị đè lún hơn', 'Losing the heavy tree takes load off the dike'),
                q('Cây nhẹ đi thật, nhưng mảng đất lớn bật theo gốc đã để lại gì trên thân đê?', 'The tree’s weight is gone, yet what did its torn root ball leave in the dike body?')],
              [q('Đất đê xung quanh còn dày nên sức chắn lũ không đổi', 'Surrounding soil stays thick so flood safety holds'),
                q('Một chỗ hõm sâu trên mái đê làm nước qua chỗ đó gần hơn hay xa hơn phần đê lành?', 'At a deep crater on the slope, is the path across shorter or longer than on intact ground?')],
              [q('Mạng rễ còn sót lại trong đất sẽ giữ cát khỏi trôi', 'Leftover roots inside the soil will hold sand tight'),
                q('Rễ cây đã đứt và chết sẽ mục rỗng theo thời gian. Lỗ rỗng đó chặn nước hay dẫn nước?', 'Dead torn roots decay over time. Do hollow channels block water or let water through?')],
              [q('Thân đê mỏng đi, nước thấm nhanh và dễ xói khoét', 'The dike gets thinner, letting water erode inside'),
                q('Mảng đất bị bật gốc làm thân đê khuyết mỏng đi và tạo lối cho nước thấm xói nhanh.', 'Uprooting leaves a thin weak spot where water seeps faster and erodes the soil.'), true]
            ],
            q('Cây bật gốc kéo theo mảng đất làm thân đê mỏng đi. Đường thấm ở chỗ hố ngắn lại nên nước dễ xói khoét vào trong. Rễ chết mục sau này cũng để lại khe rỗng.',
              'An uprooted tree rips away soil and thins the dike. The seepage path shortens there so floodwater erodes inward fast. Decaying roots later leave hollow channels too.'),
            {
              svg: figP4,
              alt: q('Mái đê có một cây lớn đổ bật gốc để lại hố khuyết sâu trên thân đê, phía trên có dấu hỏi.',
                'A large uprooted tree on a dike slope leaving a deep crater in the soil, with a question mark above.')
            }),
          mc('p8dk-p5', 'connect',
            q('Nối với bài Áp suất trên một bề mặt. Mùa mưa lũ, đê đất ẩm mềm, nhưng có xe tải quá tải trọng chạy lên mặt đê. Vì sao Luật Đê điều cấm xe quá tải đi trên đê?',
              'Link to Pressure on a surface. In flood season the earth dike is damp and soft, yet an overloaded truck drives on the crest. Why does dike law forbid overloaded trucks on dikes?'),
            [
              [q('Xe nặng đè chặt giúp mặt đê phẳng và chắc hơn', 'Heavy trucks press the soft crest firmer'),
                q('Đất đê mùa lũ đang ẩm mềm. Xe quá nặng ép lên đất nhão sẽ làm phẳng hay lún thành rãnh?', 'Dike soil in flood season is damp and soft. Does an overloaded truck smooth wet soil or rut it?')],
              [q('Lốp xe to trải đều sức nặng nên áp suất rất nhỏ', 'Wide truck tires spread the load so pressure stays low'),
                q('So với trọng lượng hàng chục tấn của chiếc xe quá tải, mấy vết bánh chạm đất có đủ rộng không?', 'Compared with tens of tonnes on an overloaded truck, are those few tire patches really wide enough?')],
              [q('Áp lực lớn dồn lên vết bánh nhỏ làm lún nứt mặt đê', 'Heavy force on small tires cracks the soft dike top'),
                q('p = F / S lớn làm mặt đê ẩm bị lún nứt, nước mưa dễ ngấm sâu làm yếu đê.', 'High p = F / S ruts and cracks wet soil, letting rainwater soak in and weaken the dike.'), true],
              [q('Xe tải chỉ làm hỏng mặt đường chứ không hại thân đê', 'Trucks only wear the road surface, not the dike body'),
                q('Khi mặt đê xuất hiện ổ gà và vết nứt, nước mưa đọng vào đó sẽ đi đâu?', 'Once ruts and cracks form on the crest, where does pooling rainwater go?')]
            ],
            q('Theo p = F / S, xe quá tải ép lực rất lớn lên diện tích bánh nhỏ. Mặt đê ẩm bị lún nứt, tạo rãnh sâu. Nước mưa đọng lại ngấm xuống làm thân đê nhão và yếu đi.',
              'By p = F / S, an overloaded truck puts huge weight onto small tire patches. The damp crest ruts and cracks deeply. Pooling rainwater soaks down and weakens the earth dike.'),
            {
              svg: figP5,
              alt: q('Xe tải nặng chạy trên mặt đê đất, hai mũi tên đỏ chỉ xuống dưới bánh xe kèm vết nứt và công thức p = F / S.',
                'A heavy truck on an earth dike crest, two red downward arrows under the tires with cracks and p = F / S below.')
            }),
          {
            id: 'p8dk-p6', type: 'order', kind: 'explain',
            prompt: q('Mùa lũ, đứng từ xa phía đồng thấy chân đê có một lỗ sủi nước đục kéo theo cát. Xếp bốn bước sau theo đúng thứ tự xử lí an toàn.',
              'In flood season, standing far back on the field side, you spot a bubbling muddy sand boil at the toe. Put these four steps in the right safe order.'),
            figure: {
              svg: figP6,
              alt: q('Bốn ô đánh số 1, 2, 3, 4 nối với nhau bằng mũi tên theo hàng ngang.',
                'Four boxes numbered 1, 2, 3, 4 joined by arrows in a row.')
            },
            items: [
              { text: q('Lùi ra xa chỗ đất ướt sủi nước và báo ngay cho người lớn hoặc uỷ ban xã', 'Move back from the wet bubbling spot and alert adults or local officials at once') },
              { text: q('Lực lượng hộ đê có mặt, kiểm tra vết sủi và chuẩn bị bao tải, cát, sỏi', 'Trained flood crews arrive, inspect the boil and gather sandbags, sand and gravel') },
              { text: q('Quây giếng lọc bằng bao tải và cát sỏi quanh lỗ sủi cho nước chảy chậm lại', 'Build a sandbag and gravel filter ring around the boil so the escaping water slows down') },
              { text: q('Bắc máng dẫn nước đã lắng trong chảy ra xa và tiếp tục canh gác theo dõi', 'Channel the cleared water safely away and keep watching the spot') }
            ],
            wrongFeedback: q('Con nghĩ xem bước nào phải xong trước thì người lớn mới biết mà mang bao tải, cát sỏi tới làm tiếp.', 'Think about what must happen first so trained adults know and bring sandbags and gravel for the next step.'),
            hint: q('Chưa báo cho đội hộ đê và chưa có bao tải, cát sỏi thì đã xếp được giếng lọc chưa?', 'Before crews are called and sandbags arrive, can a filter ring be built yet?'),
            explain: q('Con phải lùi xa giữ an toàn và báo ngay cho người lớn hoặc xã. Sau đó đội hộ đê tới xem chỗ sủi, mang bao tải, cát sỏi đến quây giếng lọc. Cuối cùng họ mới bắc máng thoát nước trong và canh tiếp.',
              'Step back and alert adults or local officials first. Trained crews then arrive with sandbags and gravel to build the filter ring. Finally they channel cleared water away and keep watching.')
          }
        ]
      },
      apply: {
        intro: q('Ba tình huống bảo vệ đê và giữ an toàn mùa lũ. Các tình huống và tên người đều là giả sử.',
          'Three situations about protecting dikes and staying safe in floods. The situations and names are made up.'),
        questions: [
          mc('p8dk-a1', 'real-world',
            q('Sau nhiều ngày ngâm lũ, mực nước sông rút rất nhanh chỉ trong một đêm. Sáng ra, mái đê phía sông lại sạt một mảng đất lớn, dù lúc nước cao nhất vẫn nguyên vẹn. Vì sao vậy?',
              'After days of high floodwater, the river level drops very fast overnight. By morning, a large slab of the river-side slope slides down, even though it stayed intact at peak flood. Why?'),
            [
              [q('Nước rút làm mặt đất khô nhanh rồi co nứt thành mảng', 'Dropping water lets air dry and crack the soil overnight'),
                q('Đất đê đã ngâm nhiều ngày thì chỉ một đêm có khô ráo ngay được không?', 'After soaking for days, could a whole earth dike dry out in one single night?')],
              [q('Đất đê ngậm nước nặng, còn nước sông không đỡ phía ngoài', 'Soaked soil stays heavy while river water no longer props it'),
                q('Lúc nước cao, nước sông ép đỡ mái đê; khi rút nhanh, đất còn no nước nặng nên dễ trượt xuống.', 'High river water propped up the slope; when it drops fast, heavy wet soil easily slides.'), true],
              [q('Dòng nước rút yếu đi nên cuốn đất mái đê mạnh hơn lúc lũ', 'Slower receding water scours the slope harder than peak flood'),
                q('Dòng chảy yếu hơn thì lực kéo trôi đất bề mặt mạnh lên hay yếu đi?', 'When a river slows down, does it scour soil more strongly or more weakly?')],
              [q('Nước rút hết thì đê hết áp suất nên phần sạt chắc từ trước', 'Once water drops the danger ends, so it must have slid earlier'),
                q('Đề đã nêu lúc nước đỉnh mái đê vẫn nguyên. Bên trong khối đất đê sáng hôm sau còn chứa gì?', 'The slope was intact at peak flood. What is still trapped inside the dike soil the next morning?')]
            ],
            q('Lúc lũ cao, nước sông ép vào mái đê nên giúp đỡ giữ khối đất. Khi sông rút quá nhanh, nước trong đất đê chưa thoát kịp. Khối đất ngậm nước nặng trĩu lại mất lực đỡ phía ngoài nên dễ sạt xuống lòng sông.',
              'At peak flood, river water pushes on the slope and helps prop up the soil. When the river drops too fast, water inside the dike cannot drain in time. Heavy soaked soil loses its outside support and slides toward the river.'),
            {
              svg: figA1,
              alt: q('Bên trái là lũ đỉnh, mái đê phía sông còn nguyên. Bên phải nước rút nhanh xuống thấp, một mảng đất mái đê phía sông sạt xuống kèm dấu hỏi.',
                'On the left, at peak flood, the river slope stays intact. On the right, water drops fast and a slab of the river slope slides down, with a question mark.')
            }),
          mc('p8dk-a2', 'real-world',
            q('Đội hộ đê đã quây xong giếng lọc quanh một mạch sủi. Hai giờ sau, nước trong giếng chuyển từ đục sang trong và vẫn chảy đều ra máng. Đội hộ đê nên làm gì tiếp?',
              'Flood crews finished building a filter ring around a sand boil. Two hours later, water in the ring turns from muddy to clear and flows steadily down the chute. What should they do next?'),
            [
              [q('Nhồi đất sét bịt kín giếng lại vì nước đã hết đục', 'Pack clay to plug the ring shut now that water is clear'),
                q('Nước sông ngoài kia vẫn cao. Bịt kín đường thoát thì áp suất nước ngầm có giảm đi không?', 'The river outside is still high. Does plugging the exit lower the water pressure underneath?')],
              [q('Để nước trong chảy qua máng và cử người canh tiếp', 'Let clear water drain out and keep watching it'),
                q('Nước trong là cát đã dừng trôi, nhưng mực lũ còn cao nên vẫn cần thoát nước và theo dõi.', 'Clear water means sand stopped washing out, yet high water still needs drainage and watch.'), true],
              [q('Cho cả đội về nghỉ ngay vì đoạn đê đã an toàn hẳn', 'Send the crew home because the dike is completely safe'),
                q('Nước sông còn có thể dâng thêm hoặc đổi hướng thấm. Nếu nửa đêm nước đục lại thì ai thấy kịp?', 'The river can still rise or shift seepage. If the water turns muddy at night, who would spot it?')],
              [q('Dỡ vòng bao tải đi để nước thoát ra ngoài nhanh hơn', 'Remove the ring so water can run out faster'),
                q('Không còn vòng bao tải giữ vũng nước cao hơn lỗ sủi, dòng nước sẽ chảy mạnh lên hay yếu đi?', 'Without the sandbag ring holding a pool above the boil, will the flow speed up or slow down?')]
            ],
            q('Nước chuyển sang trong cho thấy giếng lọc đang giữ cát tốt. Nước sông vẫn cao nên phải để nước chảy êm qua máng cho áp suất thoát bớt. Người canh trực cần ở lại xem mực nước và độ trong.',
              'Clear water shows the filter ring is holding the sand back well. While the river stays high, water must keep draining gently to relieve pressure. Watchers stay on duty to check flow and clarity.'),
            {
              svg: figA2,
              alt: q('Giếng lọc bằng bao tải sau 2 giờ có nước trong chảy đều ra máng thoát ở bên phải, phía trên có dấu hỏi.',
                'A sandbag filter ring after 2 hours with clear water flowing evenly out a chute on the right, and a question mark above.')
            }),
          {
            id: 'p8dk-a3', type: 'open', kind: 'explain',
            prompt: q('Nước sông đang lên nhanh, loa xã vừa thông báo chuẩn bị sơ tán. Bạn rủ con chạy lên mặt đê quay phim nước lũ và đứng sát chân đê xem chỗ mạch sủi. Con trả lời bạn thế nào?',
              'The river is rising fast and the village speaker just announced an evacuation alert. A friend invites you onto the dike to film the flood and stand beside a sand boil. What do you say?'),
            figure: {
              svg: figA3,
              alt: q('Đê nước lớn có mạch sủi bên trái, biển cảnh báo vàng, loa phát thanh và mũi tên xanh chỉ lối đi sơ tán.',
                'A high-water dike with a sand boil on the left, a yellow warning sign, a speaker and a green evacuation arrow.')
            },
            points: [
              q('Không ra đê lúc nước lớn và không đứng gần mạch sủi vì đất dễ sạt lún.', 'Stay off the dike in high water and away from sand boils where soil can collapse.'),
              q('Thấy dấu hiệu lạ thì báo người lớn, xã hay lực lượng quản lí đê, không tự xử lí.', 'Report strange signs to adults, local officials or dike staff; never handle them yourself.'),
              q('Nghe lệnh sơ tán thì đi ngay cùng gia đình tới nơi an toàn.', 'When an evacuation order comes, leave right away with family to safe ground.')
            ],
            model: q('Cậu đừng ra đê nhé, nước đang lớn mà đứng gần mạch sủi dễ bị sạt lún lắm. Hộ đê là việc của người lớn được hướng dẫn, thấy dấu hiệu lạ mình chỉ báo bố mẹ hoặc xã thôi. Loa đã báo sơ tán rồi, hai đứa về nhà chuẩn bị đi ngay với gia đình đi.',
              'Don’t go onto the dike! With high water, standing near a sand boil risks sudden collapse. Flood-fighting is for trained adults; if we see strange signs we just tell parents or local staff. The evacuation alert is out, so let’s go home and leave with our families.'),
            explain: q('Khi nước lớn, mặt đê và chân đê dễ trơn trượt hoặc sạt lún bất ngờ. Con không ra đê xem lũ hay đứng gần mạch sủi. Thấy dấu hiệu lạ thì báo người lớn và đi sơ tán ngay khi có lệnh.',
              'During high water, dike crests and toes can suddenly slip or collapse. Stay off dikes and away from sand boils. Report strange signs to adults and evacuate right away when ordered.')
          }
        ],
        mission: q('Cùng người lớn đắp hai con đê cát ẩm cao bằng nhau trong hai chiếc khay nông, một con chân hẹp và một con chân rộng. Rót nhẹ cùng một lượng nước vào một phía rồi nhìn xem bên nào nước thấm sang phía kia nhanh hơn và kéo theo cát nhiều hơn. Chỉ làm trong khay ở nhà, không ra bờ sông.',
          'With an adult, build two damp sand dikes of equal height in two shallow trays, one with a narrow base and one with a wide base. Gently pour the same water on one side and watch which one lets water seep across faster and wash sand out. Do this only in trays at home, never by a river.')
      },
      review: {
        cards: [
          {
            id: 'p8dk-r1',
            front: q('Vì sao chân đê đất phải đắp rộng hơn nhiều so với đỉnh đê?', 'Why must an earth dike be built much wider at the base than at the crest?'),
            back: q('Nước càng sâu ép càng mạnh nên phần dưới chịu ép lớn nhất; chân đê rộng còn kéo dài đường thấm để nước thoát chậm và khó cuốn đất cát.', 'Deeper water presses harder on the bottom; a wide base also lengthens the seepage path so water exits slowly without washing soil out.')
          },
          {
            id: 'p8dk-r2',
            front: q('Áp suất nước sông đứng yên ép lên chân đê phụ thuộc đại lượng nào?', 'What does still river water pressure at a dike base depend on?'),
            back: q('Phụ thuộc trọng lượng riêng d của nước và độ sâu h đo thẳng đứng từ mặt nước tới điểm xét (p = d · h), không phụ thuộc bề rộng sông.', 'It depends on water specific weight d and vertical depth h from the water surface to that point (p = d · h), not on river width.')
          },
          {
            id: 'p8dk-r3',
            front: q('Ở chân đê phía đồng, vì sao mạch sủi nước đục kéo theo cát đáng lo hơn nước rỉ trong?', 'At the landside toe, why is a muddy boil carrying sand more alarming than clear seepage?'),
            back: q('Nước đục kéo theo cát cho thấy dòng thấm đang cuốn đất làm rỗng dần chân đê từ bên trong.', 'Muddy water carrying sand shows seepage is eroding soil and hollowing out the dike base from inside.')
          },
          {
            id: 'p8dk-r4',
            front: q('Vì sao đội hộ đê đắp giếng lọc quanh mạch sủi mà không bịt kín miệng sủi?', 'Why do flood crews build a filter ring around a sand boil instead of plugging it shut?'),
            back: q('Bịt kín làm nước áp suất cao có thể bục sang chỗ đất yếu bên cạnh; giếng lọc giữ vũng nước giảm chênh lệch mực nước, giữ cát và dẫn nước ra xa.', 'Plugging may force pressurized water to blow out weak soil nearby; a filter ring holds a pool to cut the head difference, hold sand and drain water away.')
          },
          {
            id: 'p8dk-r5',
            front: q('Cần nhớ nguyên tắc an toàn nào khi sống gần đê vào mùa nước lớn?', 'What safety rules must you follow near dikes during high-water season?'),
            back: q('Không ra đê lúc nước lớn, không đứng gần mạch sủi; thấy dấu hiệu lạ thì báo người lớn, xã hay lực lượng quản lí đê; có lệnh sơ tán thì đi ngay.', 'Stay off dikes in high water and away from sand boils; report strange signs to adults, local officials or dike staff; follow evacuation orders at once.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
