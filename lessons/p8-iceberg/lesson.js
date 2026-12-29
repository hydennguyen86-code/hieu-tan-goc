/* Lesson: p8-iceberg — Băng nổi tan hết, nước có dâng lên không? / When floating ice melts, does the water rise?:
 * vì sao băng nổi tan trong nước ngọt không làm đổi mực nước (F_A = P), băng nằm trên đất liền tan chảy xuống làm nước dâng,
 * trường hợp sỏi kẹt trong băng nổi, tính thể tích nước chiếm chỗ và độ dâng mực nước trong khay, cách làm thí nghiệm công bằng,
 * điểm tinh tế khi băng nước ngọt nổi tan ngoài biển mặn và cách kiểm chứng một tin về băng tan (bài mở rộng của Bài 17 Lực đẩy Archimedes, KHTN 8).
 *
 * Nguồn tham khảo (ngày đọc 2026-12-27):
 * - [trích] NSIDC, "Does sea ice melt raise sea level?", 21/03/2025,
 *   https://nsidc.org/learn/ask-scientist/does-sea-ice-melt-raise-sea-level :
 *   vật nổi chiếm chỗ đúng trọng lượng của nó; đá tan trong cốc nước không làm mực nước dâng;
 *   băng biển lâu năm gần như toàn nước ngọt; nước do băng ngọt tan ra chiếm thể tích lớn hơn 2,6 % so với lượng nước mặn nặng bằng nó
 *   (Noerdlinger và Brower 2007); nước ấm nở ra và băng trên đất tan mới là phần lớn.
 * - [trích] NASA Sea Level Change Portal, "What's the difference between melting sea ice and melting land ice on sea levels?",
 *   https://sealevel.nasa.gov/faq/23/whats-the-difference-between-melting-sea-ice-and-melting-land-ice-on-sea-levels :
 *   băng trên đất tan thì nước chảy ra biển, thêm nước, biển dâng.
 * - [trích] NASA, "Melting Ocean Ice Affects Sea Level – Unlike Ice Cubes in a Glass", 02/05/2023,
 *   https://sealevel.nasa.gov/news/261/melting-ocean-ice-affects-sea-level-unlike-ice-cubes-in-a-glass :
 *   băng nổi tan có tác dụng khoảng 3 % so với băng trên đất; khoảng 1,1 mm từ 1994 tới 2017.
 *
 * Quy ước tính toán: mọi kích thước cốc, khay, số đo và tên người trong bài tập là giả sử (ghi rõ trên màn hình).
 * Khối lượng riêng dùng để tính: nước ngọt 1 000 kg/m³; nước đá lấy gần đúng 920 kg/m³ và nước biển lấy gần đúng 1 025 kg/m³. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-iceberg/lab'].model.draw;
  var path = D.path, rect = D.rect, poly = D.poly, dot = D.dot, cup = D.cup, water = D.water,
    ice = D.ice, markLine = D.markLine, checkMark = D.checkMark, crossMark = D.crossMark;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', WATER = '#bae6fd', SALT = '#7dd3fc', ICE = '#e0f2fe', ICE_EDGE = '#0369a1',
    ORANGE = '#ea580c', WOOD = '#b45309', ROCK = '#78716c', EARTH = '#d6b48c', SUN = '#f59e0b';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (kg\/m³|g\/cm³|N\/m³|N\/kg|m³|m²|cm³|cm²|cm|mm|m|kg|g|N|L|%)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (kg\/m³|g\/cm³|N\/m³|N\/kg|m³|m²|cm³|cm²|cm|mm|m|kg|g|N|L|%)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: Bowl A floating ice vs Bowl B ice on a brick above water ---------- */
  var figHook = card(
    water(32, 114, 136, 66) +
    ice(68, 102, 64, 48) +
    cup(30, 48, 140, 134) +
    markLine(22, 178, 114, RED) +
    water(232, 114, 136, 66) +
    rect(268, 86, 64, 94, '#b45309', LINE, 2, 3) +
    ice(268, 38, 64, 48) +
    cup(230, 48, 140, 134) +
    markLine(222, 378, 114, RED) +
    path('M200,14 V190', '#cbd5e1', 2) +
    lab(100, 218, 'A: băng nổi', 'A: floating ice', BLUE) +
    lab(300, 218, 'B: trên gạch', 'B: on a brick', ORANGE),
    252
  );

  /* ---------- learning part 1: floating ice, Archimedes F_A = P, meltwater fits pocket, steady level ---------- */
  var figIceFloat = card(
    water(82, 96, 236, 84) +
    ice(142, 82, 116, 84) +
    cup(80, 42, 240, 140) +
    path('M82,96 H318', SURF, 3) +
    lab(200, 218, 'phần lớn tảng băng chìm', 'most of the ice sits under', BLUE),
    252
  );

  var figArchimedes = card(
    water(38, 96, 204, 80) +
    ice(92, 82, 96, 74) +
    cup(36, 46, 208, 132) +
    go(296, 174, 296, 106, BLUE, 6) +
    go(350, 106, 350, 174, RED, 6) +
    same(296, 90, 'F_A', BLUE) +
    same(350, 90, 'P', RED) +
    same(200, 226, 'F_A = P', INK, 24),
    248
  );

  var figMeltFit = card(
    water(26, 106, 152, 74) +
    ice(66, 94, 72, 60) +
    rect(66, 106, 72, 48, 'none', ORANGE, 3, 2, ' stroke-dasharray="6 4"') +
    cup(24, 48, 156, 134) +
    go(186, 122, 214, 122, BLUE, 4) +
    water(222, 106, 152, 74) +
    rect(262, 106, 72, 48, SALT, ORANGE, 3, 2, ' stroke-dasharray="6 4"') +
    cup(220, 48, 156, 134) +
    markLine(216, 380, 106, RED) +
    lab(102, 218, 'chỗ bị chiếm', 'displaced', BLUE) +
    lab(298, 218, 'lấp vừa khít', 'exact fit', GREEN),
    252
  );

  var figSameLevel = card(
    water(30, 108, 144, 72) +
    ice(68, 96, 68, 56) +
    cup(28, 48, 148, 134) +
    markLine(20, 184, 108, RED) +
    water(226, 108, 144, 72) +
    cup(224, 48, 148, 134) +
    markLine(216, 380, 108, RED) +
    path('M200,14 V190', '#cbd5e1', 2) +
    lab(102, 218, 'đang nổi', 'floating', BLUE) +
    lab(298, 218, 'tan hết: bằng', 'melted: equal', GREEN),
    252
  );

  /* ---------- learning part 2: land ice, h = V / S, fair test ---------- */
  var figLandIce = card(
    water(136, 122, 244, 60) +
    poly('18,184 18,92 132,92 162,184', EARTH, LINE, 2) +
    ice(36, 44, 78, 48) +
    dot(128, 104, 4, SURF) + dot(142, 114, 4, SURF) +
    markLine(136, 380, 148, RED) +
    go(346, 148, 346, 118, GREEN, 5) +
    path('M18,184 H382', LINE, 2.5) +
    lab(200, 218, 'thêm nước mới → dâng lên', 'new water added → rises', GREEN),
    252
  );

  var figRiseFormula = card(
    water(78, 118, 244, 56) +
    rect(78, 86, 244, 32, SALT, null, 0, 2) +
    path('M78,86 H322', SURF, 3) +
    markLine(72, 328, 118, RED) +
    cup(76, 52, 248, 124) +
    path('M334,86 H346 M340,86 V118 M334,118 H346', GREEN, 3) +
    same(368, 108, 'h', GREEN, 22) +
    same(44, 108, 'V', BLUE, 22) +
    same(200, 226, 'h = V / S', INK, 24),
    248
  );

  var figFairTest = card(
    water(30, 114, 140, 66) +
    ice(72, 104, 56, 42) +
    cup(28, 52, 144, 130) +
    markLine(22, 178, 114, RED) +
    water(230, 114, 140, 66) +
    rect(224, 84, 152, 6, WOOD, LINE, 1.5, 2) +
    ice(272, 42, 56, 42) +
    cup(228, 52, 144, 130) +
    markLine(222, 378, 114, RED) +
    checkMark(200, 32) +
    lab(100, 218, 'đá nổi', 'floating', BLUE) +
    lab(300, 218, 'đá trên kệ', 'on a rack', ORANGE),
    252
  );

  /* ---------- learning part 3: real sea level, checking news, home safety ---------- */
  var figRealSea = card(
    water(190, 128, 184, 54) +
    poly('26,184 26,96 184,96 228,184', EARTH, LINE, 2) +
    ice(50, 38, 100, 58) +
    go(310, 160, 310, 108, GREEN, 5) +
    path('M26,184 H374', LINE, 2) +
    lab(200, 218, 'băng trên đất chảy xuống', 'land ice flows in', BLUE),
    252
  );

  var figWarmSea = card(
    dot(200, 44, 20, SUN, ORANGE) +
    water(60, 118, 280, 66) +
    path('M60,138 H340', RED, 3, '7 5') +
    go(200, 170, 200, 104, ORANGE, 5) +
    path('M60,184 H340', LINE, 2) +
    lab(200, 218, 'nước ấm nở ra', 'warm water expands', ORANGE),
    252
  );

  var figSafeHome = card(
    water(54, 122, 64, 48) + ice(72, 114, 28, 24) + cup(52, 92, 68, 80) +
    water(148, 122, 64, 48) + rect(144, 108, 72, 5, WOOD) + ice(166, 84, 28, 24) + cup(146, 92, 68, 80) +
    path('M22,174 H378', LINE, 3) +
    '<ellipse cx="298" cy="166" rx="46" ry="8" fill="' + WATER + '" stroke="' + SURF + '" stroke-width="2"/>' +
    rect(268, 136, 56, 24, '#fde047', LINE, 2, 6) +
    checkMark(344, 54) +
    lab(200, 218, 'lau ngay nước đổ', 'wipe spills right away', GREEN),
    252
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    water(34, 92, 124, 44) + ice(68, 82, 56, 36) + cup(32, 48, 128, 90) + markLine(24, 166, 92, RED) + checkMark(168, 34) +
    water(234, 92, 124, 44) + rect(228, 68, 136, 5, WOOD) + ice(268, 34, 56, 34) + cup(232, 48, 128, 90) +
    go(368, 116, 368, 84, GREEN, 5) +
    path('M200,14 V266', '#cbd5e1', 2) +
    lab(100, 176, 'băng nổi', 'floating ice', BLUE) + lab(300, 176, 'băng trên đất', 'land ice', GREEN) +
    lab(100, 228, 'mực giữ yên', 'stays level', BLUE) + lab(300, 228, 'mực dâng lên', 'water rises', GREEN),
    274
  );

  /* ---------- question figures (NO answers shown!) ---------- */
  var figC1 = card(
    water(32, 128, 136, 52) +
    cup(30, 96, 140, 86) +
    markLine(22, 178, 128, RED) +
    rect(72, 24, 56, 44, ICE, ICE_EDGE, 2, 5, ' class="c1cube"') +
    go(100, 72, 100, 92, BLUE, 4) +
    water(232, 128, 136, 52) +
    cup(230, 96, 140, 86) +
    markLine(222, 378, 128, RED) +
    rect(270, 22, 26, 22, ICE, ICE_EDGE, 2, 4, ' class="c1cube"') +
    rect(304, 22, 26, 22, ICE, ICE_EDGE, 2, 4, ' class="c1cube"') +
    rect(270, 48, 26, 22, ICE, ICE_EDGE, 2, 4, ' class="c1cube"') +
    rect(304, 48, 26, 22, ICE, ICE_EDGE, 2, 4, ' class="c1cube"') +
    go(300, 74, 300, 92, BLUE, 4) +
    path('M200,14 V190', '#cbd5e1', 2) +
    lab(100, 218, 'A: 1 viên to', 'A: 1 big cube', BLUE) +
    lab(300, 218, 'B: nhiều viên', 'B: small cubes', BLUE),
    252
  );

  var figC2 = card(
    water(38, 114, 124, 66) +
    rect(82, 104, 36, 30, ICE, ICE_EDGE, 2, 4, ' class="cube"') +
    cup(36, 68, 128, 114) +
    markLine(30, 170, 114, RED) +
    water(238, 114, 124, 66) +
    rect(232, 66, 136, 6, WOOD, LINE, 1.5, 2) +
    rect(246, 38, 30, 28, ICE, ICE_EDGE, 2, 4, ' class="cube"') +
    rect(285, 38, 30, 28, ICE, ICE_EDGE, 2, 4, ' class="cube"') +
    rect(324, 38, 30, 28, ICE, ICE_EDGE, 2, 4, ' class="cube"') +
    cup(236, 68, 128, 114) +
    markLine(230, 370, 114, RED) +
    path('M200,14 V190', '#cbd5e1', 2) +
    lab(100, 218, 'A: 1 viên nổi', 'A: 1 floating', BLUE) +
    lab(300, 218, 'B: 3 viên kệ', 'B: 3 on mesh', RED),
    252
  );

  var figP1 = card(
    water(66, 102, 196, 78) +
    ice(118, 88, 92, 74) +
    cup(64, 52, 200, 130) +
    same(336, 118, '?', RED, 36) +
    lab(104, 218, 'đá: 500 cm³', 'ice: 500 cm³', BLUE) +
    lab(296, 218, 'chìm: ? cm³', 'under: ? cm³', RED),
    252
  );

  var figP2 = card(
    water(34, 106, 136, 74) +
    ice(68, 92, 68, 58) +
    cup(32, 44, 140, 138) +
    markLine(24, 180, 106, RED) +
    go(186, 114, 222, 114, BLUE, 5) +
    rect(238, 134, 136, 46, WATER, null, 0, 2) +
    rect(246, 62, 120, 72, '#f8fafc', '#64748b', 2, 6, ' stroke-dasharray="6 4"') +
    cup(236, 44, 140, 138) +
    markLine(222, 236, 106, RED) +
    markLine(376, 390, 106, RED) +
    same(306, 108, '?', RED, 34),
    218
  );

  var figP3 = card(
    water(32, 106, 136, 74) +
    ice(64, 94, 72, 60) +
    dot(100, 126, 12, ROCK, INK, ' class="pebble"') +
    cup(30, 46, 140, 136) +
    markLine(22, 178, 106, RED) +
    go(182, 114, 214, 114, BLUE, 5) +
    rect(232, 134, 136, 46, WATER, null, 0, 2) +
    dot(300, 166, 12, ROCK, INK, ' class="pebble"') +
    rect(240, 62, 120, 72, '#f8fafc', '#64748b', 2, 6, ' stroke-dasharray="6 4"') +
    cup(230, 46, 140, 136) +
    markLine(218, 230, 106, RED) +
    markLine(370, 382, 106, RED) +
    same(300, 108, '?', RED, 34) +
    lab(100, 218, 'sỏi kẹt đá', 'stone in ice', BLUE) +
    lab(300, 218, 'sỏi chìm đáy', 'stone sinks', RED),
    252
  );

  var figP4 = card(
    water(46, 122, 246, 56) +
    rect(42, 68, 254, 6, WOOD, LINE, 1.5, 2) +
    ice(132, 26, 74, 42) +
    dot(160, 92, 4, SURF) + dot(178, 106, 4, SURF) +
    cup(44, 76, 250, 104) +
    markLine(38, 300, 122, RED) +
    same(346, 124, '?', RED, 36) +
    lab(102, 218, 'đáy 200 cm²', 'base 200 cm²', BLUE) +
    lab(298, 218, 'thêm 160 cm³', 'add 160 cm³', RED),
    252
  );

  var figP5 = card(
    rect(22, 62, 68, 68, '#dbeafe', BLUE, 3, 10) + same(56, 104, '1', BLUE, 28) +
    go(94, 96, 114, 96, LINE, 4) +
    rect(118, 62, 68, 68, '#dbeafe', BLUE, 3, 10) + same(152, 104, '2', BLUE, 28) +
    go(190, 96, 210, 96, LINE, 4) +
    rect(214, 62, 68, 68, '#dbeafe', BLUE, 3, 10) + same(248, 104, '3', BLUE, 28) +
    go(286, 96, 306, 96, LINE, 4) +
    rect(310, 62, 68, 68, '#dbeafe', BLUE, 3, 10) + same(344, 104, '4', BLUE, 28),
    190
  );

  var figP6 = card(
    lab(70, 24, '1: trước', '1: before', INK) +
    lab(200, 24, '2: nổi', '2: float', BLUE) +
    lab(330, 24, '3: tan', '3: melt', GREEN) +
    water(36, 114, 68, 56) + cup(34, 68, 72, 104) + markLine(28, 112, 114, RED) +
    water(166, 100, 68, 70) + ice(182, 92, 36, 30) + cup(164, 68, 72, 104) + markLine(158, 242, 100, RED) +
    water(296, 100, 68, 70) + cup(294, 68, 72, 104) + markLine(288, 372, 100, RED) +
    lab(200, 216, 'số đo (mm): 50 → 57 → 57', 'level (mm): 50 → 57 → 57', BLUE),
    250
  );

  var figA1 = card(
    rect(30, 110, 140, 70, SALT, null, 0, 2) + path('M30,110 H170', SURF, 3) +
    ice(66, 96, 68, 54) +
    cup(28, 52, 144, 130) +
    markLine(22, 178, 110, RED) +
    go(184, 116, 212, 116, BLUE, 5) +
    rect(230, 136, 140, 44, SALT, null, 0, 2) +
    rect(240, 66, 120, 70, '#f8fafc', '#64748b', 2, 6, ' stroke-dasharray="6 4"') +
    cup(228, 52, 144, 130) +
    markLine(216, 228, 110, RED) +
    markLine(372, 384, 110, RED) +
    same(300, 110, '?', RED, 34) +
    lab(100, 218, 'biển: 1 025', 'sea: 1,025', BLUE) +
    lab(300, 218, 'đá tan: 1 000', 'melt: 1,000', ORANGE),
    252
  );

  var figA2 = card(
    rect(34, 30, 196, 152, '#ffffff', LINE, 2.5, 10) +
    rect(52, 48, 160, 16, '#fecaca', null, 0, 4) +
    rect(52, 76, 144, 10, '#cbd5e1', null, 0, 4) +
    water(52, 116, 160, 48) +
    poly('84,116 112,86 154,94 176,116 164,148 96,148', ICE, ICE_EDGE, 2) +
    path('M52,116 H212', SURF, 3) +
    '<circle cx="312" cy="96" r="36" fill="#fef2f2" stroke="' + RED + '" stroke-width="4"/>' +
    path('M338,122 L368,154', RED, 7, ' stroke-linecap="round"') +
    same(312, 106, '?', RED, 30) +
    lab(200, 218, 'xét tin băng nổi tan', 'check the floating-ice post', RED),
    252
  );

  var figA3 = card(
    rect(26, 30, 146, 110, '#eff6ff', BLUE, 2.5, 14) +
    water(44, 92, 110, 34) +
    ice(74, 82, 50, 32) +
    go(182, 86, 218, 86, GREEN, 5) +
    rect(228, 30, 146, 110, '#f0fdf4', GREEN, 2.5, 14) +
    water(246, 98, 44, 30) + ice(256, 92, 24, 20) + cup(244, 72, 48, 58) +
    water(310, 98, 44, 30) + rect(308, 84, 48, 4, WOOD) + ice(320, 64, 24, 20) + cup(308, 72, 48, 58) +
    checkMark(200, 178),
    210
  );

  var altArchimedes = q('Khối băng nổi yên trong cốc nước. Mũi tên F_A hướng lên và mũi tên P hướng xuống dài bằng nhau, bên dưới ghi F_A = P.',
    'An ice block floating at rest in water. Upward arrow F_A and downward arrow P have equal length, with F_A = P below.');
  var altSameLevel = q('Bên trái là cốc nước ngọt có viên đá đang nổi ở vạch đỏ. Bên phải đá đã tan hết, mực nước vẫn nằm đúng vạch đỏ.',
    'On the left, a freshwater cup holds floating ice at the red mark. On the right, the ice has melted and water stays at the red mark.');
  var altLandIce = q('Khối băng nằm trên đất dốc bên trái đang tan chảy xuống phần nước bên phải, mực nước dâng cao hơn vạch đỏ ban đầu.',
    'An ice block on high ground on the left melts into water on the right, raising the water above the red starting mark.');
  var altSafeHome = q('Hai cốc nước thí nghiệm trên bàn phẳng và khăn vàng lau khô vũng nước đổ kèm dấu tích xanh.',
    'Two experiment cups on a flat table and a yellow cloth wiping spilled water, with a green check mark.');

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
    id: 'p8-iceberg',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng lực đẩy Archimedes: băng nổi tan có làm nước dâng?',
      'Archimedes’ force extension: does melting floating ice raise water?'),
    terms: [
      q('băng nổi', 'floating ice'),
      q('băng trên đất liền', 'land ice'),
      q('phần nước bị chiếm chỗ', 'displaced water'),
      q('thí nghiệm công bằng', 'fair test')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'CHẠM - Khoa học bằng hình', verified: '2026-12-27', title: q('Băng tan thì biển có dâng không?', 'Does melting ice raise the sea? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=aBlG_oYU0wI' },
      { kind: 'video', lang: 'en', source: 'NASA Video', verified: '2026-12-27', title: q('Băng trên biển và băng trên đất (tiếng Anh)', 'Sea Ice versus Land Ice'), url: 'https://www.youtube.com/watch?v=Kp5OqedXlGA' }
    ],
    steps: {
      hook: {
        scenario: q('Hai chậu nước ngọt giống nhau có mực nước ngang đúng vạch đỏ. Chậu A có khối băng lớn đang nổi yên. Chậu B có khối băng nặng bằng thế nhưng đặt trên viên gạch nhô cao hẳn trên mặt nước.',
          'Two identical bowls of fresh water sit at the exact same red mark. Bowl A holds a large floating ice block. Bowl B holds an equal-mass ice block resting on a brick well above the water.'),
        prompt: q('Để yên hai chậu cho băng tan hết. So với vạch đỏ lúc đầu, mực nước ở hai chậu sẽ ra sao?',
          'Leave both bowls until all the ice melts. Compared with the red starting marks, what happens to the water levels?'),
        figure: {
          svg: figHook,
          alt: q('Chậu A có khối băng nổi trong nước ngọt ở vạch đỏ. Chậu B có khối băng giống thế đặt trên viên gạch cao hơn mặt nước, mực nước cũng ở vạch đỏ.',
            'Bowl A has floating ice in fresh water at the red mark. Bowl B has an equal ice block on a brick above water, with water at the same red mark.')
        },
        options: [
          { text: q('Cả hai chậu đều dâng cao như nhau', 'Both bowls rise by the same amount') },
          { text: q('Chậu A giữ nguyên, chậu B dâng lên', 'Bowl A stays level; bowl B rises') },
          { text: q('Chậu A hạ xuống, chậu B giữ nguyên', 'Bowl A drops; bowl B stays level') }
        ],
        answer: 1,
        reveal: q('Chậu A giữ nguyên mực nước, còn chậu B dâng lên. Cùng một khối băng mà sao đặt ở hai chỗ lại cho hai kết quả trái ngược như vậy?',
          'Bowl A stays at the mark while bowl B rises. Why does the exact same ice block give two opposite results just from where it sits?')
      },
      explore: {
        intro: q('Mọi kích thước cốc, khay dưới đây đều là giả sử với nước ngọt. Con đoán trước rồi hình mới hiện kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All cup and tray sizes below are made up for fresh water. Guess first before the picture shows the result. Only your first guess of each case counts.'),
        widget: 'p8-iceberg/lab',
        tasks: [
          { id: 'p8ib-t1', auto: true, text: q('Mở Mực nước đi đâu? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where does the water go? Get 4 cases right on the first guess.') },
          { id: 'p8ib-t2', auto: true, text: q('Mở Thí nghiệm nào trả lời được? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which test answers it? Get 4 cases right on the first guess.') },
          { id: 'p8ib-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao một khối đá nổi trên nước ngọt và một khối đá đặt trên kệ khô lại cho kết quả mực nước khác nhau khi tan?', 'Answer for yourself, then tick: why do floating ice and ice on a dry rack affect a fresh water level differently when they melt?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao băng nổi tan trong nước ngọt không đổi mực nước?', 'Why does floating ice melting in fresh water keep the level steady?'),
            items: [
              {
                svg: figIceFloat,
                alt: q('Tảng băng nổi trong cốc nước ngọt, phần lớn thể tích chìm dưới mặt nước và chỉ một chỏm nhỏ nhô lên.',
                  'An ice block floating in fresh water, with most of its volume below the surface and only a small tip above.'),
                text: q('Nước đá (gần đúng 920 kg/m³) nhẹ hơn nước ngọt, nên phần lớn tảng băng chìm.',
                  'Ice (roughly 920 kg/m³) is lighter than fresh water, so most of the block sits underwater.')
              },
              {
                svg: figArchimedes,
                alt: altArchimedes,
                text: q('Khi băng nổi yên, F_A bằng trọng lượng băng, nên nước bị chiếm chỗ nặng đúng bằng băng.',
                  'When ice floats at rest, F_A equals its weight, so the displaced water weighs as much as the ice.')
              },
              {
                svg: figMeltFit,
                alt: q('Bên trái là băng nổi với khung nét đứt đánh dấu chỗ chìm. Bên phải băng tan ra lấp vừa khít đúng khung nét đứt đó.',
                  'On the left, floating ice with a dashed box around its submerged space. On the right, meltwater fills that exact dashed box.'),
                text: q('Băng tan thành nước không đổi khối lượng. Trong nước ngọt, nước mới lấp vừa đúng chỗ băng từng chìm.',
                  'Melting keeps the same mass of water. In fresh water, meltwater fills the exact submerged pocket.')
              },
              {
                svg: figSameLevel,
                alt: altSameLevel,
                text: q('Nước tan ra vừa khít chỗ bị chiếm trước đó, nên mực nước ngọt trong cốc giữ nguyên.',
                  'Because meltwater matches the displaced space, the fresh water level stays unchanged.')
              }
            ]
          },
          {
            type: 'callout', kind: 'model',
            text: q('Các phép tính trong bài dùng số giả sử: nước ngọt 1 000 kg/m³, nước đá lấy gần đúng 920 kg/m³.',
              'Sums in this lesson use made-up sizes with fresh water at 1,000 kg/m³ and ice taken as roughly 920 kg/m³.')
          },
          {
            type: 'check',
            question: mc('p8ib-c1', 'predict',
              q('Hai cốc nước ngọt như nhau. Cốc A thả một viên đá to, cốc B thả nhiều viên nhỏ cùng tổng khối lượng, đều nổi. Mực nước hai cốc lúc này thế nào?',
                'Two identical cups hold equal fresh water. Cup A floats one large ice cube; cup B floats several small cubes of equal total mass. How do their water levels compare now?'),
              [
                [q('Cốc A cao hơn vì viên to chìm sâu hơn', 'Cup A is higher as a big cube goes deeper'),
                  q('Viên to chìm sâu hơn, nhưng mực nước tuỳ độ sâu một viên hay tổng lượng nước bị chiếm chỗ?', 'The big cube reaches deeper, yet does the level depend on depth or total displaced water?')],
                [q('Cốc B cao hơn vì nhiều viên chiếm nhiều chỗ', 'Cup B is higher as more cubes take more space'),
                  q('Nhiều viên hơn nhưng mỗi viên lại nhỏ hơn nhiều. Con so tổng khối lượng đá ở hai cốc xem.', 'There are more cubes, yet each one is much smaller. Compare the total ice mass in both cups.')],
                [q('Bằng nhau vì đá hai bên nặng bằng nhau', 'Equal because both sides have equal weight'),
                  q('Hai bên cùng trọng lượng nên chiếm chỗ lượng nước ngọt bằng nhau.', 'Both sides have equal weight, so they displace equal amounts of fresh water.'), true]
              ],
              q('Khi nổi yên, phần nước bị chiếm chỗ nặng đúng bằng tổng khối lượng đá. Hai cốc có tổng khối lượng đá bằng nhau nên nước bị chiếm chỗ bằng nhau và mực nước ngang nhau.',
                'While floating, displaced water weighs as much as the total ice. Equal total ice mass means equal displaced water, so both cups reach the same level.'),
              {
                svg: figC1,
                alt: q('Hai cốc nước ngọt ngang vạch đỏ: phía trên cốc A có một viên đá to, phía trên cốc B có bốn viên đá nhỏ.',
                  'Two fresh water cups at the same red mark: one big ice cube above cup A and four small cubes above cup B.')
              })
          },
          {
            type: 'chain',
            title: q('Băng trên đất liền và cách làm thí nghiệm công bằng', 'Land ice and running a fair test'),
            items: [
              {
                svg: figLandIce,
                alt: altLandIce,
                text: q('Băng trên đất trước đó chưa chiếm chỗ nước. Khi tan chảy xuống, nó thêm nước mới làm mực dâng.',
                  'Ice on land displaces no water beforehand. Melting into water adds new volume and raises the level.')
              },
              {
                svg: figRiseFormula,
                alt: q('Khay hình hộp thành thẳng đứng có phần nước thêm thể tích V làm mực nước dâng một đoạn h trên đáy rộng S, bên dưới ghi h = V / S.',
                  'A straight-walled tray with added water volume V raising the surface by height h over base area S, with h = V / S below.'),
                text: q('Với khay thành thẳng đáy rộng S, thêm thể tích nước V thì mực nước dâng h = V/S.',
                  'In a straight-walled tray of base area S, adding water volume V raises the level by h = V/S.')
              },
              {
                svg: figFairTest,
                alt: q('Hai cốc giống nhau đựng nước ngang vạch đỏ, cùng cỡ viên đá: cốc trái đá nổi, cốc phải đá trên kệ, ở giữa có dấu tích xanh.',
                  'Two identical cups at the same red waterline with equal ice cubes: floating on the left, on a rack on the right, green check in the middle.'),
                text: q('Để so công bằng, chỉ đổi một thứ cần xét, giữ giống nhau cỡ cốc, mức nước và lượng đá.',
                  'For a fair test, change only one factor and keep cup size, water depth and ice mass equal.')
              }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Thấy đá trong cốc tan không đổi mực nên tưởng băng trên núi tan cũng vậy? Không đâu, băng trên đất chưa nằm trong nước từ trước.',
              'Cup ice melts without raising water, so mountain glaciers must do the same? Not so—land ice was not sitting in the water before.')
          },
          {
            type: 'check',
            question: mc('p8ib-c2', 'real-world',
              q('So băng nổi với băng trên đất, An dùng hai cốc nước giống nhau: cốc A một viên nổi, cốc B ba viên trên rây. Cách làm chưa công bằng ở đâu?',
                'To compare floating and land ice, An uses two equal cups of water: cup A floats one cube, cup B puts three cubes on a mesh. Why is this unfair?'),
              [
                [q('Lượng đá ở hai cốc khác nhau nên không so công bằng được', 'The two cups use different amounts of ice, making it unfair'),
                  q('An đổi cả vị trí lẫn số viên đá, nên muốn so công bằng phải dùng cùng lượng đá ở hai cốc.', 'An changed both position and ice count; a fair test must use the same amount of ice in both cups.'), true],
                [q('Cốc A cần nhiều nước hơn cốc B để viên đá nổi dễ hơn', 'Cup A needs more starting water than cup B so the ice floats'),
                  q('Viên đá đã nổi tự do trong cốc A rồi. Nếu đổi cả lượng nước đầu thì phép so sánh có công bằng hơn không?', 'The ice already floats freely in cup A. Would changing the starting water make the comparison fairer?')],
                [q('Phải đặt cốc A ngoài nắng còn cốc B trong mát mới thấy rõ', 'Cup A must sit in sunlight while cup B sits in the shade'),
                  q('Đặt một cốc nắng, một cốc mát chỉ làm thêm một điểm khác biệt giữa hai cốc nữa thôi.', 'Putting one cup in sun and one in shade only adds yet another uncontrolled difference.')]
              ],
              q('Để kiểm tra riêng ảnh hưởng của chỗ đặt băng (nổi hay trên đất), phải giữ giống nhau cỡ cốc, mức nước đầu và khối lượng đá. Dùng 1 viên ở cốc A và 3 viên ở cốc B làm thay đổi cùng lúc hai yếu tố.',
                'To test only ice placement (floating vs on land), cup size, starting water and ice mass must stay equal. Using 1 cube in cup A and 3 cubes in cup B changes two things at once.'),
              {
                svg: figC2,
                alt: q('Hai cốc giống nhau có nước ngang vạch đỏ: cốc A có 1 viên đá nổi, cốc B có 3 viên đá đặt trên kệ phía trên mặt nước.',
                  'Two identical cups at the same red waterline: cup A floats 1 ice cube, cup B has 3 ice cubes on a mesh above water.')
              })
          },
          {
            type: 'chain',
            title: q('Biển dâng ngoài đời', 'Real sea-level rise'),
            items: [
              {
                svg: figRealSea,
                alt: q('Băng trên đất liền chảy xuống biển, mũi tên cho thấy mực nước dâng.', 'Land ice flows into the sea; an arrow shows the level rising.'),
                text: q('Ngoài đời, biển dâng một phần lớn do băng trên đất chảy xuống.', 'In reality, land ice flowing into the sea causes much of its rise.')
              },
              {
                svg: figWarmSea,
                alt: q('Mặt Trời chiếu xuống biển, mực nước cao hơn vạch đỏ cũ.', 'The Sun shines on the sea; the level is above the old red line.'),
                text: q('Nước biển ấm lên cũng nở ra, nên mực biển dâng thêm nữa.', 'Seawater also expands as it warms, so the sea rises further.')
              }
            ]
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Khi làm thí nghiệm với cốc nước và đá ở nhà, đặt cốc xa đồ điện và lau khô ngay nước đổ trên sàn kẻo trượt ngã.',
              'When testing ice and cups at home, keep water away from electronics and wipe wet floors right away to prevent slips.')
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummary,
          alt: q('Bên trái là băng nổi giữ mực nước ngọt yên. Bên phải là băng trên đất làm mực nước dâng lên.',
            'On the left, floating ice keeps fresh water steady. On the right, land ice makes water rise.')
        },
        keyPoints: [
          { svg: figArchimedes, alt: altArchimedes, text: q('Băng nổi chiếm chỗ lượng nước nặng đúng bằng nó: F_A = P.', 'Floating ice displaces water of its own weight: F_A = P.') },
          { svg: figSameLevel, alt: altSameLevel, text: q('Trong nước ngọt, băng nổi tan hết thì mực nước giữ nguyên.', 'In fresh water, melting floating ice leaves the level unchanged.') },
          { svg: figLandIce, alt: altLandIce, text: q('Băng trên đất chảy xuống thêm nước mới, làm mực nước dâng.', 'Land ice melting into water adds volume and raises the level.') },
          { svg: figSafeHome, alt: altSafeHome, text: q('Thí nghiệm công bằng chỉ đổi một thứ; lau sàn ướt kẻo trượt.', 'Fair tests change one factor; wipe wet floors to prevent slips.') }
        ],
        links: [
          { lesson: 'p8-buoyancy', note: q('Bài này mở rộng bài Lực đẩy Archimedes: vật nổi đứng yên khi F_A = P.', 'This extends Archimedes’ buoyant force: a floating body rests at F_A = P.') },
          { lesson: 'p8-density', note: q('Ở bài Khối lượng riêng, con dùng D = m / V để so độ đặc của nước đá, nước ngọt và nước mặn.', 'In Density, you used D = m / V to compare how dense ice, fresh water and salt water are.') },
          { lesson: 'p8-thermal-expansion', note: q('Ở bài Sự nở vì nhiệt, con đã biết nước ấm lên nở ra và nước đá nhẹ hơn nước lỏng.', 'In Thermal expansion, you learned that warming water expands and ice is lighter than liquid water.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p8ib-p1', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử một khối đá nước ngọt có thể tích 500 cm³ (lấy gần đúng 0,92 g/cm³) nổi yên trong cốc nước ngọt (1 g/cm³). Phần nước bị khối đá chiếm chỗ có thể tích bao nhiêu cm³?',
              'Suppose a 500 cm³ freshwater ice block (roughly 0.92 g/cm³) floats at rest in fresh water (1 g/cm³). What volume of water does the ice displace, in cm³?'),
            figure: {
              svg: figP1,
              alt: q('Khối đá 500 cm³ đang nổi yên trong cốc nước ngọt, bên phải có dấu hỏi thể tích phần chìm.',
                'A 500 cm³ ice block floating at rest in fresh water, with a question mark for the submerged volume.')
            },
            answer: 460, tolerance: 0, unit: q('cm³', 'cm³'),
            commonErrors: [
              { value: 500, feedback: q('500 cm³ là thể tích cả khối đá, tính luôn phần nhô lên khỏi mặt nước. Con đã tìm khối lượng khối đá chưa?', '500 cm³ is the whole ice block, including the tip above water. Have you found the ice’s mass first?') },
              { value: 40, feedback: q('40 cm³ là phần đá nhô trên mặt nước. Đề hỏi thể tích phần nước bị chiếm chỗ ở dưới mặt nước.', '40 cm³ is the part sticking above water. The question asks for the water displaced below the surface.') },
              { value: 46, feedback: q('Con kiểm lại dấu phẩy khi nhân 500 với 0,92 nhé.', 'Check the decimal place when multiplying 500 by 0.92.') }
            ],
            wrongFeedback: q('Khi đá nổi yên, phần nước bị chiếm chỗ và cả khối đá có cùng khối lượng hay cùng thể tích?', 'When ice floats at rest, do the displaced water and the ice block share the same mass or the same volume?'),
            hint: q('Con đã so khối lượng cả khối đá với khối lượng phần nước bị chiếm chỗ chưa?', 'Have you compared the whole ice block’s mass with the mass of the displaced water?'),
            explain: q('Khối lượng khối đá là 500 · 0,92 = 460 g. Vì đá nổi yên, phần nước ngọt bị chiếm chỗ cũng nặng 460 g. Mỗi 1 cm³ nước ngọt nặng 1 g nên thể tích nước bị chiếm chỗ là 460 cm³.',
              'The ice mass is 500 · 0.92 = 460 g. Because it floats at rest, the displaced fresh water also has mass 460 g. At 1 g per cm³, the displaced water volume is 460 cm³.')
          },
          mc('p8ib-p2', 'find-error',
            q('Huy bảo: “Nước đá nở to hơn nước lỏng, nên khi viên đá nổi trong cốc nước ngọt tan hết, thể tích nhỏ lại làm mực nước tụt xuống.” Huy nhầm ở chỗ nào?',
              'Huy says: “Ice takes up more space than liquid water, so when floating ice in fresh water melts, it shrinks and makes the water level drop.” Where is Huy wrong?'),
            [
              [q('Nước đá tan ra lại nở to thêm chứ không co nhỏ lại', 'Ice actually expands further when melting instead of shrinking'),
                q('Con thử nhớ lại chai nước bỏ ngăn đá bị phồng lên: đá đặc hay nước lỏng chiếm nhiều chỗ hơn?', 'Think of a bottle swelling in the freezer: does solid ice or liquid water take up more room?')],
              [q('Phần đá nhô trên mặt nước chính là phần nở thêm đã bù sẵn', 'The tip above water is the extra volume that disappears'),
                q('Chính phần đá nhô khỏi mặt nước là phần thể tích thừa ra của đá, còn phần chìm vừa đúng lượng nước tan thành.', 'The protruding tip accounts for ice’s extra volume, while the submerged part already equals the meltwater.'), true],
              [q('Viên đá nổi luôn chìm hết dưới nước nên mực nước giữ nguyên', 'Floating ice stays fully underwater so the water level holds'),
                q('Khi thả viên đá vào cốc nước lọc, con có thấy một phần đá nhô lên trên mặt nước không?', 'When you drop an ice cube into a glass of water, can you see a tip sticking out above the surface?')],
              [q('Nước đá tan hút thêm không khí vào nước nên giữ mực cũ', 'Melting ice pulls air into the water to hold the level'),
                q('Nước đá tan chỉ chuyển từ thể rắn sang thể lỏng chứ không hút thêm không khí bù thể tích.', 'Melting simply changes ice from solid to liquid without sucking air in to make up volume.')]
            ],
            q('Đúng là nước đá chiếm nhiều thể tích hơn nước lỏng cùng khối lượng. Nhưng khi nổi, phần thể tích dư đó nhô hẳn lên trên mặt nước. Phần ngập dưới nước đã bằng đúng thể tích nước sau khi tan nên mực nước không tụt.',
              'Ice truly takes more volume than equal-mass liquid water. Yet while floating, that extra volume sticks out above the surface. The submerged portion already matches the meltwater volume, so the level does not drop.'),
            {
              svg: figP2,
              alt: q('Bên trái là cốc nước ngọt có viên đá đang nổi ở vạch đỏ. Bên phải là cốc sau khi đá tan, có vạch đỏ và dấu hỏi.',
                'On the left, a freshwater cup with floating ice at the red mark. On the right, the cup after melting with the red mark and a question mark.')
            }),
          mc('p8ib-p3', 'what-if',
            q('Một viên đá nước ngọt kẹp bên trong một hòn sỏi nhỏ vẫn đang nổi yên trong cốc nước ngọt. Khi đá tan hết, hòn sỏi rơi xuống đáy cốc. Mực nước trong cốc đổi thế nào?',
              'A freshwater ice cube with a small pebble frozen inside floats at rest in fresh water. When the ice melts completely, the pebble drops to the bottom. How does the water level change?'),
            [
              [q('Dâng lên, vì hòn sỏi nặng rơi xuống đáy sẽ đẩy nước lên cao', 'It rises, as the heavy pebble falls down and pushes water up'),
                q('Lúc đầu khi còn kẹt trong đá nổi, hòn sỏi có làm cả viên đá chìm sâu hơn để đẩy thêm nước không?', 'Earlier while trapped in the floating ice, did the pebble make the cube sink deeper and push water up?')],
              [q('Giữ nguyên, vì cả đá lẫn sỏi ngay từ đầu đã ở trong cốc', 'It stays level, as both ice and pebble started in the cup'),
                q('Con thử tưởng tượng một chiếc thuyền chở hòn đá đang nổi, rồi ném đá xuống hồ: mực nước hồ có giữ nguyên không?', 'Picture a floating boat carrying a stone, then tossing it into the pond: does the pond level stay unchanged?')],
              [q('Dâng lên trước rồi giữ nguyên vì đá tan bù cho sỏi chìm', 'It rises first, then stays level as meltwater offsets it'),
                q('Sỏi rơi xuống đáy thì không còn được băng nâng đỡ nữa. Khi đó sỏi đẩy mực nước lên nhiều hơn hay ít hơn trước?', 'Once on the bottom, the stone is no longer held up by ice. Does it push the water up more or less than before?')],
              [q('Hạ xuống, vì lúc chìm sỏi chiếm ít nước hơn khi băng đỡ', 'It drops, as a sunk pebble displaces less than when held'),
                q('Sỏi đặc hơn nước nên khi chìm chỉ chiếm chỗ bằng thể tích riêng của sỏi, nhỏ hơn lượng nước từng đỡ nặng bằng nó.', 'Stone is denser than water, so sinking displaces only its own volume, less than the water that held its weight.'), true]
            ],
            q('Lúc nổi, cả cục đá kéo theo sỏi nên chiếm lượng nước nặng bằng cả hai. Khi tan, đá lấp vừa chỗ của đá, còn sỏi chìm chỉ chiếm đúng thể tích sỏi. Vì sỏi đặc hơn nước, thể tích sỏi nhỏ hơn nước nặng bằng nó nên mực nước hạ xuống.',
              'While floating, the ice held up the stone, displacing water equal to both masses. After melting, meltwater fills the ice’s share, while the sunk stone displaces only its own volume. Since stone is denser than water, that volume is smaller, so the level drops.'),
            {
              svg: figP3,
              alt: q('Bên trái là viên đá kẹp hòn sỏi đang nổi ở vạch đỏ. Bên phải đá tan hết, hòn sỏi nằm dưới đáy cốc, phía trên có dấu hỏi.',
                'On the left, floating ice with a pebble frozen inside at the red mark. On the right, ice has melted and the pebble sits on the bottom, with a question mark.')
            }),
          {
            id: 'p8ib-p4', type: 'numeric', kind: 'real-world',
            prompt: q('Giả sử một khay hình hộp có diện tích đáy 200 cm² đựng nước ngọt. Khối đá đặt trên rây phía trên tan chảy hết xuống khay, thêm đúng 160 cm³ nước. Mực nước trong khay dâng thêm bao nhiêu mi-li-mét?',
              'Suppose a rectangular tray of fresh water has a 200 cm² flat base. Ice on a rack above it melts into the tray, adding 160 cm³ of water. By how many millimetres does the water level rise?'),
            figure: {
              svg: figP4,
              alt: q('Khay đáy 200 cm² có khối đá đặt trên rây phía trên đang tan chảy thêm 160 cm³ nước, bên phải có dấu hỏi.',
                'A tray with 200 cm² base and ice on a rack above adding 160 cm³ of water, with a question mark on the right.')
            },
            answer: 8, tolerance: 0, unit: q('mm', 'mm'),
            commonErrors: [
              { value: 0.8, feedback: q('0,8 cm là độ dâng tính theo xăng-ti-mét. Đề hỏi theo mi-li-mét, con đổi 1 cm = 10 mm nhé.', '0.8 cm is the rise in centimetres. The question asks for millimetres, and 1 cm = 10 mm.') },
              { value: 80, feedback: q('Con đã nhân với 100 rồi. 1 cm chỉ bằng 10 mm thôi.', 'You multiplied by 100. Remember 1 cm equals 10 mm.') },
              { value: 1.25, feedback: q('Con lấy diện tích đáy chia cho thể tích rồi. Công thức là h = V / S.', 'You divided base area by volume. Use h = V / S.') }
            ],
            wrongFeedback: q('Nước thêm trải đều khắp đáy khay như một lớp hộp mỏng. Con đã đổi kết quả sang mi-li-mét chưa?', 'The added water spreads across the tray base like a thin slab. Did you convert the height to millimetres?'),
            hint: q('Biết diện tích mặt đáy và thể tích lớp nước thêm, làm sao tìm bề dày lớp nước ấy?', 'Knowing the base area and the added water volume, how can you find that water layer’s thickness?'),
            explain: q('Áp dụng h = V / S = 160 : 200 = 0,8 cm. Đổi ra mi-li-mét: 0,8 · 10 = 8 mm.',
              'Using h = V / S gives 160 / 200 = 0.8 cm. Converting to millimetres: 0.8 · 10 = 8 mm.')
          },
          {
            id: 'p8ib-p5', type: 'order', kind: 'explain',
            prompt: q('Con muốn đo độ dâng mực nước khi khối băng đặt trên hòn đá cao hơn mặt nước tan chảy xuống khay. Xếp bốn bước sau theo đúng thứ tự làm.',
              'You want to measure how much water rises when ice on a rock above the waterline melts into a tray. Put these four steps in the right order.'),
            figure: {
              svg: figP5,
              alt: q('Bốn ô đánh số 1, 2, 3, 4 nối với nhau bằng mũi tên theo hàng ngang.',
                'Four boxes numbered 1, 2, 3, 4 joined by arrows in a row.')
            },
            items: [
              { text: q('Đặt hòn đá cao hơn mặt nước vào khay phẳng rồi rót nước ngọt vào tới một mức cố định', 'Set a rock taller than the water in a flat tray and pour fresh water to a fixed level') },
              { text: q('Đánh dấu vạch mực nước lúc đầu trên thành khay khi chưa đặt khối băng lên hòn đá', 'Mark the starting waterline on the tray wall before placing the ice block on the rock') },
              { text: q('Đặt khối băng lên đỉnh hòn đá cao hơn mặt nước và chờ băng tan chảy hết xuống khay', 'Place the ice block on top of the dry rock above water and wait until it melts completely') },
              { text: q('Đo khoảng cách từ vạch đầu tới mực nước mới để biết nước đã dâng thêm bao nhiêu', 'Measure the distance from the start mark to the new level to find how much water rose') }
            ],
            wrongFeedback: q('Con nghĩ xem bước nào phải xong trước thì mới vạch đúng mực đầu và mới đo được phần dâng thêm.', 'Think about what must happen before you can mark the starting level and measure the rise.'),
            hint: q('Nếu đặt hòn đá vào sau khi đã vạch mực nước thì hòn đá có làm mực nước dâng sẵn lên không?', 'If you put the rock in after marking the level, wouldn’t the rock itself raise the water first?'),
            explain: q('Phải đặt hòn đá và rót nước trước để có mực nước ổn định, rồi mới vạch dấu mức đầu. Tiếp theo mới đặt băng lên đỉnh hòn đá chờ tan hết, cuối cùng mới đo khoảng dâng so với vạch đầu.',
              'Set the rock and pour water first so the starting level settles, then mark it. Next place the ice on the dry rock top until it melts completely, and finally measure the rise above the start mark.')
          },
          mc('p8ib-p6', 'real-world',
            q('Giả sử bảng đo cốc nước ngọt có đá nổi ghi: chưa thả đá 50 mm; đá đang nổi yên 57 mm; đá tan hết 57 mm. Dựa vào ba số đo này, kết luận nào đúng?',
              'Suppose readings for a freshwater cup show: before ice 50 mm; with ice floating 57 mm; after ice melts 57 mm. Based on these three readings, which conclusion is right?'),
            [
              [q('Đá tan đã làm nước dâng thêm 7 mm', 'Melting ice raised the water by 7 mm'),
                q('Con xem lại giữa lúc đá đang nổi (57 mm) và lúc đá tan hết (57 mm), mực nước đổi bao nhiêu?', 'Look between floating ice (57 mm) and melted ice (57 mm): how much did the level change?')],
              [q('Thí nghiệm lỗi vì nước không về 50 mm', 'The test failed by not returning to 50 mm'),
                q('Viên đá tan ra thành nước vẫn ở lại trong cốc, nên tổng lượng nước lúc cuối nhiều hơn lúc chưa thả đá chứ.', 'The melted ice stays inside the cup as water, so there is more water at the end than before adding ice.')],
              [q('Nước dâng lúc thả đá, không phải lúc tan', 'Water rose on adding ice, not on melting'),
                q('Từ 50 mm lên 57 mm là do thả đá vào chiếm chỗ, còn từ lúc nổi đến lúc tan mực giữ nguyên 57 mm.', 'Going from 50 mm to 57 mm came from dropping ice in; from floating to melted, the level held at 57 mm.'), true],
              [q('Nước không đổi từ lúc đầu đến lúc tan', 'Water stayed unchanged from start to end'),
                q('So số đo đầu (50 mm) với hai số đo sau (57 mm): nước đã dâng lên ở ngay bước nào?', 'Compare the first reading (50 mm) with the next two (57 mm): at which step did the water rise?')]
            ],
            q('Mực nước tăng 7 mm ngay khi thả viên đá vào (50 mm lên 57 mm) vì phần chìm của đá chiếm chỗ nước. Sau đó, từ khi đá đang nổi đến khi tan hết, mực nước giữ nguyên 57 mm.',
              'The water rose 7 mm right when the cube was dropped in (50 mm to 57 mm) because the submerged ice displaced water. From floating until fully melted, the level stayed at 57 mm.'),
            {
              svg: figP6,
              alt: q('Ba cốc đo mực nước theo thứ tự: trước khi thả đá 50 mm, khi đá đang nổi 57 mm, và sau khi đá tan hết vẫn 57 mm.',
                'Three cups showing water readings in order: 50 mm before ice, 57 mm while floating, and 57 mm after melting.')
            })
        ]
      },
      apply: {
        intro: q('Ba tình huống ngoài biển thật và khi đọc tin về băng tan. Các số đo giả sử được ghi rõ.',
          'Three situations about real oceans and checking news on melting ice. Any made-up numbers are noted.'),
        questions: [
          mc('p8ib-a1', 'connect',
            q('Nối với bài Khối lượng riêng: nước biển (gần đúng 1 025 kg/m³) đặc hơn nước ngọt (1 000 kg/m³). Băng nổi lâu năm gần như là nước ngọt. Khi băng này tan hết ngoài biển, mực biển thế nào?',
              'Link to Density: salty seawater (roughly 1,025 kg/m³) is denser than fresh water (1,000 kg/m³). Old floating sea ice is mostly fresh water. When it melts in the sea, what happens to sea level?'),
            [
              [q('Giữ nguyên bằng không, y hệt khi đá tan trong nước ngọt', 'Stays at zero change, just like ice melting in fresh water'),
                q('Cùng một khối lượng, nước ngọt tan ra và nước biển mặn có cùng thể tích không?', 'For the exact same mass, do fresh meltwater and salty seawater take up the same volume?')],
              [q('Dâng thêm một chút xíu, vì nước ngọt tan ra chiếm chỗ lớn hơn', 'Rises a tiny bit, as fresh meltwater takes slightly more room'),
                q('Nước ngọt nhẹ hơn nước mặn cùng thể tích nên lượng nước tan ra hơi lớn hơn phần nước mặn từng bị chiếm chỗ.', 'Fresh water is less dense than seawater, so the meltwater volume is slightly larger than the displaced seawater.'), true],
              [q('Hạ xuống một chút, vì nước biển mặn ép nước ngọt co nhỏ lại', 'Drops slightly, as salty seawater squeezes fresh water down'),
                q('Thử so hai lượng cùng khối lượng của một chất nhẹ hơn và một chất đặc hơn: bên nào chiếm nhiều chỗ hơn?', 'Compare equal masses of a lighter liquid and a denser liquid: which one takes up more space?')],
              [q('Dâng mạnh ngang băng trên đất liền cùng khối lượng chảy xuống', 'Rises just as sharply as equal-mass land ice flowing into sea'),
                q('Băng nổi đã chiếm sẵn gần hết chỗ nước từ trước rồi, chỉ chênh nhau độ đặc giữa nước ngọt và nước mặn thôi.', 'Floating ice already displaced nearly all of its volume beforehand; only the small density difference remains.')]
            ],
            q('Khi nổi, băng chiếm chỗ lượng nước mặn nặng bằng nó. Cùng khối lượng, nước ngọt tan ra nhẹ hơn nước mặn nên chiếm thể tích lớn hơn khoảng 2,6 %. Vì vậy mực biển dâng thêm một chút xíu.',
              'While floating, ice displaces seawater of equal mass. For the same mass, fresh meltwater is less dense than seawater, so it takes about 2.6% more volume. Sea level therefore rises a tiny bit.'),
            {
              svg: figA1,
              alt: q('Bên trái là băng nước ngọt nổi trong nước biển 1 025 kg/m³ ở vạch đỏ. Bên phải là sau khi băng tan thành nước ngọt 1 000 kg/m³ kèm dấu hỏi.',
                'On the left, freshwater ice floating in 1,025 kg/m³ seawater at the red mark. On the right, after melting into 1,000 kg/m³ fresh water with a question mark.')
            }),
          mc('p8ib-a2', 'real-world',
            q('Một bài đăng trên mạng viết: “Băng đang nổi trên biển Bắc Cực mà tan hết thì mực nước biển toàn cầu sẽ dâng thêm mấy mét ngay lập tức.” Con nhận xét thế nào về câu này?',
              'An online post claims: “If all the ice floating on the Arctic Ocean melts, global sea level will immediately rise by several metres.” How do you judge this claim?'),
            [
              [q('Chưa đúng, băng nổi tan chỉ làm biển dâng rất ít', 'Not right, melting sea ice raises seas very little'),
                q('Băng nổi trên biển đã chiếm chỗ nước sẵn nên tan ra chỉ góp rất ít; biển dâng rõ chủ yếu do băng trên đất và nước ấm nở ra.', 'Floating sea ice already displaces water so melting adds very little; major rise comes from land ice and warming oceans.'), true],
              [q('Đúng, băng nổi ở Bắc Cực quá lớn nên biển dâng mấy mét', 'Right, Arctic ice is huge so seas rise by metres'),
                q('Ở Bắc Cực có tảng băng rất lớn thật, nhưng nó đang nổi trên biển hay đang nằm trên đất liền?', 'Arctic ice sheets are huge indeed, yet is sea ice already floating in the ocean or sitting on land?')],
              [q('Sai, băng nổi tan làm nước biển tụt thấp hơn', 'Wrong, melting floating ice makes sea level drop'),
                q('Nước ngọt có đặc hơn nước biển mặn không, mà băng tan lại làm biển tụt xuống được?', 'Is fresh water denser than seawater, so that melting ice could pull sea level down?')],
              [q('Đúng với tảng băng khổng lồ, còn viên đá nhỏ thì không', 'Right for giant icebergs, though not for small cubes'),
                q('Quy luật vật nổi có đổi khi tảng băng to lên hàng triệu lần không?', 'Does the floating rule change just because an iceberg is millions of times bigger?')]
            ],
            q('Băng đang nổi trên biển Bắc Cực đã chiếm chỗ nước sẵn nên khi tan chỉ làm biển dâng rất ít, không thể dâng mấy mét. Biển dâng đáng kể chủ yếu do băng nằm trên đất liền (như ở Greenland, Nam Cực) tan chảy xuống biển và do nước biển ấm lên nở ra.',
              'Ice floating on the Arctic Ocean already displaces seawater, so melting raises seas very little, not by metres. Major sea-level rise comes mainly from land ice (such as Greenland and Antarctica) flowing into the sea and warming ocean water expanding.'),
            {
              svg: figA2,
              alt: q('Bài đăng trên màn hình có hình tảng băng nổi trên biển, bên cạnh là kính lúp đỏ kèm dấu hỏi.',
                'An online post showing a floating iceberg on the sea, with a red magnifying glass and question mark beside it.')
            }),
          {
            id: 'p8ib-a3', type: 'open', kind: 'explain',
            prompt: q('Em con xem một đoạn video nói “băng nổi ở biển Bắc Cực tan hết là thành phố ngập ngay mấy mét” nên lo. Con giải thích cho em thế nào và rủ em làm thử gì ở nhà?',
              'Your sibling feels worried after watching a clip saying “floating Arctic sea ice melting will flood cities by metres.” How do you gently explain the science and suggest a home test together?'),
            figure: {
              svg: figA3,
              alt: q('Khung lời nói bên trái vẽ băng nổi, mũi tên xanh nối sang khung bên phải vẽ thí nghiệm hai cốc nước có dấu tích xanh.',
                'A speech box on the left with floating ice, a green arrow to a right box showing the two-cup experiment and a green check mark.')
            },
            points: [
              q('Băng nổi đã chiếm chỗ nước sẵn nên tan ra chỉ làm mực biển đổi rất ít.', 'Floating ice already displaces water, so melting changes sea level very little.'),
              q('Biển dâng nhiều chủ yếu do băng trên đất tan chảy xuống và nước biển ấm nở ra.', 'Larger sea-level rise comes mainly from land ice melting and warm ocean water expanding.'),
              q('Thử hai cốc cùng lượng đá: một cốc đá nổi, một cốc đá trên rây, nhớ lau sàn ướt.', 'Test two cups with equal ice: one floating, one on a mesh; wipe up wet spills.')
            ],
            model: q('Đừng lo em ơi, clip đó nhầm băng nổi với băng trên đất rồi. Băng nổi tan chỉ làm biển nhích lên chút xíu thôi, còn băng trên đất tan với nước biển ấm nở ra mới làm biển dâng rõ. Ra bếp lấy hai cốc nước thử ngay đi, anh với em vạch mực xem tận mắt.',
              'Don’t worry, that clip mixed up floating ice with land ice. Melting floating ice barely nudges sea level; land ice and warming water cause the big rise. Grab two cups in the kitchen and let’s mark the waterlines to see for ourselves.'),
            explain: q('Giải thích nhẹ nhàng giúp em bớt lo và biết phân biệt băng nổi với băng trên đất. Làm thử thí nghiệm hai cốc nước ở nhà giúp em tự nhìn thấy kết quả ngay trước mắt.',
              'A calm explanation eases worry and separates floating ice from land ice. Running the two-cup test at home lets your sibling see the difference firsthand.')
          }
        ],
        mission: q('Đặt hai cốc nước ngọt giống nhau trên bàn phẳng, tránh xa đồ điện. Cốc một thả viên đá nổi tự do rồi vạch bút mực nước; cốc hai đặt viên đá bằng thế lên chiếc rây hay hòn đá cao hơn mặt nước và vạch mực đầu. Chờ đá tan hết, vạch mực mới để so sánh và lau khô ngay nước đổ trên sàn kẻo trượt.',
          'Place two identical cups of fresh water on a flat table away from electronics. Float one ice cube in cup one and mark the waterline; place an equal cube on a mesh or tall stone above water in cup two and mark its starting level. Wait for both to melt, mark the new levels to compare, and wipe up any spilled water so nobody slips.')
      },
      review: {
        cards: [
          {
            id: 'p8ib-r1',
            front: q('Vì sao viên đá nước ngọt đang nổi tan hết không làm đổi mực nước ngọt trong cốc?', 'Why does melting floating freshwater ice leave a fresh water level unchanged?'),
            back: q('Lúc nổi, đá chiếm chỗ lượng nước nặng đúng bằng nó (F_A = P). Khi tan, nước sinh ra có đúng khối lượng ấy nên lấp vừa khít phần chìm.', 'While floating, ice displaces its own weight of water (F_A = P). Melting gives that exact mass of water, fitting the submerged space.')
          },
          {
            id: 'p8ib-r2',
            front: q('Vì sao băng nằm trên đất liền tan chảy xuống biển lại làm mực nước dâng?', 'Why does ice on land raise sea level when it melts and flows in?'),
            back: q('Trước khi tan, băng trên đất chưa chiếm chỗ nước biển. Khi chảy xuống, nó cộng thêm lượng nước mới vào biển.', 'Before melting, land ice displaced no seawater. Flowing into the sea adds new water volume.')
          },
          {
            id: 'p8ib-r3',
            front: q('Trong khay thành thẳng đứng đáy rộng S, thêm thể tích nước V thì mực nước dâng thêm bao nhiêu?', 'In a straight-walled tray of base area S, how high does water rise when volume V is added?'),
            back: q('Mực nước dâng thêm h = V / S (đổi V và S về cùng đơn vị, như cm³ và cm² để ra cm).', 'Water rises by h = V / S (use matching units, such as cm³ and cm² to get cm).')
          },
          {
            id: 'p8ib-r4',
            front: q('Vì sao băng nổi lâu năm tan ngoài biển mặn vẫn làm mực biển dâng một chút xíu?', 'Why does floating sea ice melting in salty seawater still raise sea level a tiny bit?'),
            back: q('Băng lâu năm gần như nước ngọt, nhẹ hơn nước mặn cùng thể tích, nên lượng nước ngọt tan ra chiếm thể tích lớn hơn một chút (khoảng 2,6 %) so với nước mặn nó từng chiếm chỗ.', 'Old sea ice is mostly fresh water, less dense than seawater, so its meltwater takes slightly more volume (about 2.6%) than the seawater it displaced.')
          },
          {
            id: 'p8ib-r5',
            front: q('Làm thí nghiệm so hai trường hợp băng tan sao cho công bằng và an toàn ở nhà?', 'How do you keep a home ice-melting comparison both fair and safe?'),
            back: q('Chỉ thay đổi một yếu tố cần so, giữ giống nhau cỡ cốc, mức nước và lượng đá; đặt xa đồ điện và lau khô ngay nước đổ trên sàn kẻo trượt.', 'Change only the tested factor while keeping cup size, water depth and ice mass equal; keep water off electronics and wipe wet floors promptly.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
