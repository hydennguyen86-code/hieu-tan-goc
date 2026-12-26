/* Lesson: b8-swiftlet — Nhà không người ở, sao chim yến về làm tổ? / Nobody lives here, so why do swiftlets move in?:
 * vì sao nhà yến tối, ẩm, ấm, yên giống hang đá thu hút chim yến tự về ở; định hướng bằng tiếng dội; làm tổ bằng nước bọt,
 * bám vách không đậu cành; không nuôi nhốt hay cho ăn được; ảnh hưởng của côn trùng ngoài trời và kẻ thù (chuột, cú);
 * lấy tổ đúng lúc sau khi chim non bay đi, vào nhà ban ngày 8–16 giờ; quy định loa gọi chim và an toàn quanh nhà yến
 * (bài mở rộng của phần môi trường và các nhân tố sinh thái, KHTN 8).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-27; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Bộ Nông nghiệp và PTNT (2023), "Sổ tay hướng dẫn kỹ thuật nuôi chim yến",
 *   https://faolex.fao.org/docs/pdf/vie223792.pdf [trích]:
 *   chim đi kiếm ăn khoảng 5 giờ, về khoảng 18 giờ, mùa sinh sản về nhiều lần trong ngày; nơi làm tổ 24–31 °C,
 *   ẩm 75–95 %, tối mờ 0,01–0,2 lux; ăn ong, kiến, mối, ruồi muỗi, bọ rầy; một chu kì sinh sản khoảng 3–4 tháng
 *   (làm tổ 30–35 ngày, 8–10 ngày sau đẻ trứng đầu, ấp 22–25 ngày, nuôi con 45–50 ngày tới khi rời tổ);
 *   lấy tổ lúc 8–16 giờ khi hầu hết chim lớn đã đi ăn, không vào ban đêm; chỉ lấy tổ mà chim non đã bay đi,
 *   không lấy tổ mới làm, tổ có trứng hay có chim non.
 * - Nghị định 13/2020/NĐ-CP, Điều 25,
 *   https://thuvienphapluat.vn/van-ban/Linh-vuc-khac/Nghi-dinh-13-2020-ND-CP-huong-dan-Luat-Chan-nuoi-433295.aspx [trích]:
 *   loa không quá 70 dBA đo tại miệng loa; mở 5–11 giờ 30 và 13 giờ 30–19 giờ;
 *   nhà yến trong khu dân cư hoặc cách dưới 300 m không được dùng loa phóng; không săn bắt chim yến.
 * - Raffles Bulletin of Zoology (2013), Suppl. 29: 225–235,
 *   https://lkcnhm.nus.edu.sg/wp-content/uploads/sites/11/app/uploads/2017/06/s29rbz225-235.pdf [trích]:
 *   chim yến định hướng trong tối hoàn toàn nhờ tiếng dội, làm tổ bằng nước bọt, bắt côn trùng khi bay.
 * - Yeo và cs. (2021), https://pmc.ncbi.nlm.nih.gov/articles/PMC8021867/ [trích]:
 *   nhà yến mô phỏng hang; không nuôi nhốt được vì không có thức ăn thay thế; chim không đậu cành;
 *   bị quấy rầy hay thiếu ăn thì có thể không về nữa.
 *
 * Quy ước số liệu: mọi con số đo trong từng tình huống, số ngày cụ thể và tên người trong trò chơi và bài tập là giả sử
 * (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-swiftlet/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, bird = D.bird, house = D.house,
    nest = D.nest, insect = D.insect, skyIcon = D.skyIcon, speaker = D.speaker,
    waves = D.waves, checkMark = D.checkMark, crossMark = D.crossMark;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', AMBER = '#d97706', SLATE = '#64748b', DARK = '#1e293b';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|%|lux|dBA|ngày|tháng|năm|giờ|phút|cm|m)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|%|lux|dBA|days?|months?|years?|hours?|minutes?|cm|m)(?![a-z²³])/g, '$1\u00a0$2');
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
  function rainCloud(cx, cy, drops) {
    var s = dot(cx - 16, cy, 12, '#94a3b8') + dot(cx, cy - 5, 15, '#94a3b8') + dot(cx + 16, cy, 12, '#94a3b8') +
      rect(cx - 16, cy, 32, 12, '#94a3b8');
    for (var i = 0; i < (drops || 4); i++) {
      var dx = cx - 16 + i * (32 / Math.max(1, (drops || 4) - 1));
      s += path('M' + Math.round(dx) + ',' + (cy + 16) + ' L' + Math.round(dx - 3) + ',' + (cy + 27), SURF, 2.5, ' stroke-linecap="round"');
    }
    return s;
  }
  function ratIcon(x, y) {
    return '<ellipse cx="' + x + '" cy="' + y + '" rx="14" ry="8" fill="#64748b" stroke="' + LINE + '" stroke-width="1.5"/>' +
      dot(x - 10, y - 6, 4, '#94a3b8', LINE) + dot(x - 10, y - 1, 1.5, INK) +
      path('M' + (x + 14) + ',' + y + ' Q' + (x + 24) + ',' + (y - 6) + ' ' + (x + 28) + ',' + (y + 2), LINE, 2, ' stroke-linecap="round"');
  }
  function owlIcon(x, y) {
    return '<ellipse cx="' + x + '" cy="' + (y + 4) + '" rx="11" ry="13" fill="#92400e" stroke="' + LINE + '" stroke-width="1.5"/>' +
      dot(x - 4, y - 1, 3.2, '#fef08a', LINE) + dot(x + 4, y - 1, 3.2, '#fef08a', LINE) +
      dot(x - 4, y - 1, 1.2, INK) + dot(x + 4, y - 1, 1.2, INK) +
      '<polygon points="' + (x - 2) + ',' + (y + 2) + ' ' + (x + 2) + ',' + (y + 2) + ' ' + x + ',' + (y + 6) + '" fill="#f59e0b"/>';
  }

  /* ---------- hook figure: closed windowless house with dusk swiftlets -> ? ---------- */
  var figHook = card(
    rect(16, 26, 168, 144, '#dbeafe', SLATE, 2, 10) +
    house(54, 58, 92, 108) +
    bird(40, 48, 0.8) + bird(156, 44, 0.8) + bird(100, 38, 0.7) +
    go(190, 98, 224, 98, SURF, 5) +
    rect(232, 32, 150, 132, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(307, 114, '?', RED, 40) +
    lab(100, 200, 'nhà kín', 'closed house', INK) +
    lab(307, 200, 'ăn bằng gì?', 'how to eat?', BLUE),
    236
  );

  /* ---------- learning part 1: cave-like house, echoes, wall clinging, foraging, factors ---------- */
  var figCaveHouse = card(
    rect(16, 26, 166, 146, '#e2e8f0', LINE, 2, 10) +
    '<path d="M24,170 L38,62 Q100,24 162,62 L174,170 Z" fill="#94a3b8" stroke="' + LINE + '" stroke-width="2"/>' +
    '<path d="M56,170 L64,96 Q100,66 136,96 L144,170 Z" fill="' + DARK + '"/>' +
    bird(98, 106, 0.85, '#f8fafc') + bird(118, 132, 0.7, '#cbd5e1') +
    go(186, 100, 214, 100, SURF, 5) +
    rect(218, 26, 166, 146, '#e0f2fe', LINE, 2, 10) +
    house(252, 48, 98, 120) +
    bird(242, 46, 0.75) + bird(356, 46, 0.75) +
    lab(100, 214, 'hang đá', 'rock cave', INK) +
    lab(300, 214, 'nhà yến', 'swiftlet house', BLUE),
    252
  );

  var figEcho = card(
    rect(20, 26, 360, 148, DARK, LINE, 2, 12) +
    bird(86, 100, 1.3, '#f8fafc') +
    waves(118, 100, 3, '#38bdf8') +
    rect(332, 34, 38, 132, '#94a3b8', LINE, 2, 4) +
    path('M318,76 Q304,100 318,124', '#fbbf24', 3, ' stroke-linecap="round"') +
    path('M298,66 Q278,100 298,134', '#fbbf24', 3, ' stroke-linecap="round"') +
    path('M278,56 Q252,100 278,144', '#fbbf24', 3, ' stroke-linecap="round"') +
    lab(200, 214, 'nghe tiếng dội trong tối', 'navigates by echoes', BLUE),
    252
  );

  var figWallCling = card(
    rect(16, 26, 168, 146, '#fef2f2', RED, 2, 10) +
    path('M34,116 Q100,92 166,104', '#78350f', 6, ' stroke-linecap="round"') +
    path('M112,98 L138,74', '#78350f', 4, ' stroke-linecap="round"') +
    bird(92, 82, 0.9, INK) +
    crossMark(100, 100, 24) +
    path('M200,16 V178', '#cbd5e1', 2) +
    rect(216, 26, 168, 146, '#dcfce7', GREEN, 2, 10) +
    rect(236, 36, 22, 126, '#b45309', LINE, 2, 3) +
    nest(274, 72, 'new', 1.0) + nest(274, 124, 'eggs', 1.0) +
    bird(334, 96, 1.0, INK) +
    lab(100, 214, 'không đậu', 'no perching', RED) +
    lab(300, 214, 'bám vách gỗ', 'clings to wall', GREEN),
    252
  );

  var figForage = card(
    rect(16, 26, 168, 146, '#e0f2fe', SURF, 2, 10) +
    dot(50, 54, 14, '#f59e0b', AMBER) +
    insect(120, 68, 1.0) + insect(152, 98, 1.0) + insect(108, 122, 1.0) +
    bird(72, 106, 0.9, INK) + bird(140, 140, 0.85, INK) +
    path('M200,16 V178', '#cbd5e1', 2) +
    rect(216, 26, 168, 146, '#cbd5e1', LINE, 2, 10) +
    house(256, 52, 88, 114) +
    bird(242, 54, 0.8, INK) + bird(356, 56, 0.8, INK) +
    lab(100, 214, '5 giờ: đi ăn', '5:00: forage', AMBER) +
    lab(300, 214, '18 giờ: về', '18:00: home', BLUE),
    252
  );

  var figFactors = card(
    rect(16, 16, 174, 102, '#ffedd5', AMBER, 2, 10) +
    same(103, 52, '24–31 °C', AMBER, 22) + lab(103, 82, 'ấm áp', 'warm', INK) +
    rect(210, 16, 174, 102, '#e0f2fe', SURF, 2, 10) +
    same(297, 52, '75–95 %', BLUE, 22) + lab(297, 82, 'đủ ẩm', 'humid', INK) +
    rect(16, 136, 174, 102, '#e2e8f0', DARK, 2, 10) +
    lab(103, 178, 'tối và yên', 'dim & quiet', INK) +
    rect(210, 136, 174, 102, '#fef2f2', RED, 2, 10) +
    lab(297, 178, 'ít kẻ thù', 'no predators', RED),
    254
  );

  /* ---------- learning part 2: breeding cycle, harvest, visiting hours, loudspeaker law ---------- */
  var figCycle = card(
    nest(54, 98, 'new', 1.1) +
    go(80, 98, 106, 98, SURF, 4.5) +
    nest(146, 98, 'eggs', 1.1) +
    go(172, 98, 198, 98, SURF, 4.5) +
    nest(238, 98, 'chicks', 1.1) +
    go(264, 98, 290, 98, SURF, 4.5) +
    nest(336, 98, 'fledged', 1.1) +
    lab(200, 208, 'một lứa: 3–4 tháng', 'one cycle: 3–4 months', BLUE),
    248
  );

  var figHarvest = card(
    rect(16, 26, 168, 146, '#fef2f2', RED, 2, 10) +
    nest(68, 86, 'eggs', 1.1) + nest(134, 86, 'chicks', 1.1) +
    crossMark(101, 142, 12) +
    path('M200,16 V178', '#cbd5e1', 2) +
    rect(216, 26, 168, 146, '#dcfce7', GREEN, 2, 10) +
    nest(300, 86, 'fledged', 1.25) +
    checkMark(300, 142) +
    lab(100, 214, 'giữ nguyên', 'leave intact', RED) +
    lab(300, 214, 'tổ đã trống', 'empty nest', GREEN),
    252
  );

  var figVisitHour = card(
    rect(16, 26, 168, 146, '#e0f2fe', SURF, 2, 10) +
    skyIcon(100, 74, 'out') + checkMark(100, 138) +
    path('M200,16 V178', '#cbd5e1', 2) +
    rect(216, 26, 168, 146, '#cbd5e1', LINE, 2, 10) +
    skyIcon(300, 74, 'sleep') + crossMark(300, 138, 12) +
    lab(100, 214, '8–16 giờ', '8:00–16:00', GREEN) +
    lab(300, 214, 'tránh đêm', 'no night', RED),
    252
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    rect(16, 20, 152, 108, '#e0f2fe', SURF, 2, 10) +
    house(54, 30, 76, 90) + bird(40, 44, 0.7) + bird(144, 44, 0.7) +
    go(174, 56, 226, 56, GREEN, 5) +
    go(226, 96, 174, 96, SURF, 5) +
    rect(232, 20, 152, 108, '#dcfce7', GREEN, 2, 10) +
    insect(268, 54, 0.9) + insect(344, 54, 0.9) + nest(308, 92, 'fledged', 1.0) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(100, 168, 'tối, ẩm, ấm', 'dark, humid', BLUE) +
    lab(300, 168, 'tự bắt mồi', 'hunts insects', GREEN) +
    lab(100, 228, 'đợi con bay', 'wait to fledge', AMBER) +
    lab(300, 228, 'loa đúng luật', 'follow rules', BLUE),
    274
  );

  /* ---------- question figures (NO answers shown!) ---------- */
  var figC1 = card(
    rect(20, 28, 224, 138, '#fef9c3', AMBER, 2, 10) +
    rect(34, 46, 56, 56, '#bae6fd', LINE, 2, 4) +
    dot(62, 68, 12, '#f59e0b', AMBER) +
    path('M102,118 H226', '#78350f', 6, ' stroke-linecap="round"') +
    path('M182,118 L204,96', '#78350f', 4, ' stroke-linecap="round"') +
    rect(264, 44, 114, 108, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(321, 112, '?', RED, 38) +
    lab(200, 204, 'mở cửa sáng và gắn cành', 'bright room & branches', RED),
    242
  );

  var figC2 = card(
    rainCloud(74, 34, 4) +
    house(38, 76, 114, 92) +
    bird(74, 126, 0.7, INK) + bird(116, 126, 0.7, INK) + bird(95, 148, 0.7, INK) +
    same(178, 56, '10:30', BLUE, 22) +
    rect(242, 46, 138, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(311, 116, '?', RED, 38) +
    lab(200, 208, 'mưa to, chim ở trong nhà', 'heavy rain, birds inside', BLUE),
    248
  );

  var figP1 = card(
    rect(16, 28, 154, 138, '#dcfce7', GREEN, 2, 10) +
    house(48, 44, 88, 110) + checkMark(148, 50) +
    path('M188,18 V174', '#cbd5e1', 2) +
    rect(204, 28, 180, 138, '#e2e8f0', LINE, 2, 10) +
    rect(206, 132, 176, 32, '#94a3b8', null, 0, 4) +
    insect(252, 76, 1.0) + crossMark(252, 76, 11) +
    insect(300, 106, 1.0) + crossMark(300, 106, 11) +
    bird(250, 116, 0.85, INK) + same(350, 74, '?', RED, 34) +
    lab(96, 204, 'nhà rất tốt', 'good house', GREEN) +
    lab(294, 204, 'ít côn trùng', 'few insects', RED),
    244
  );

  var figP2 = card(
    rect(20, 26, 184, 142, '#fef9c3', AMBER, 2, 10) +
    speaker(42, 62, 1.0) + waves(60, 62, 3, SURF) +
    dot(154, 72, 14, '#f59e0b', AMBER) +
    bird(116, 126, 0.9, INK) +
    rect(228, 42, 148, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(302, 112, '?', RED, 38) +
    lab(200, 202, 'mở loa, phòng sáng khô?', 'speaker, bright dry room?', RED),
    240
  );

  var figP3 = card(
    house(42, 38, 130, 128) +
    owlIcon(156, 42) + ratIcon(176, 152) +
    rect(236, 46, 140, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(306, 116, '?', RED, 38) +
    lab(200, 202, 'chuột và cú xuất hiện', 'rats and owls arrive', RED),
    240
  );

  var figP4 = card(
    lab(200, 26, '? ngày', '? days', RED) +
    path('M24,72 H376 M24,66 V78 M376,66 V78', LINE, 2.5) +
    rect(24, 86, 102, 48, '#fef9c3', AMBER, 2.5, 6, ' class="seg-d"') + same(75, 118, '32', AMBER, 22) +
    rect(126, 86, 34, 48, '#e0f2fe', SURF, 2.5, 6, ' class="seg-d"') + same(143, 118, '9', BLUE, 22) +
    rect(160, 86, 74, 48, '#ffedd5', '#c2410c', 2.5, 6, ' class="seg-d"') + same(197, 118, '23', '#c2410c', 22) +
    rect(234, 86, 142, 48, '#dcfce7', GREEN, 2.5, 6, ' class="seg-d"') + same(305, 118, '47', GREEN, 22) +
    go(75, 162, 75, 138, AMBER, 3.5) +
    go(197, 162, 197, 138, BLUE, 3.5) +
    go(305, 162, 305, 138, GREEN, 3.5) +
    lab(75, 188, 'xây', 'build', AMBER) +
    lab(197, 188, 'đẻ, ấp', 'eggs', BLUE) +
    lab(305, 188, 'nuôi con', 'raise', GREEN),
    236
  );

  var figP5 = card(
    nest(56, 36, 'new', 0.9) + bird(344, 34, 0.95, GREEN) +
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
    rect(16, 20, 168, 66, '#f1f5f9', SLATE, 2, 10) + same(100, 61, '33 °C', INK, 22) +
    rect(214, 20, 170, 66, '#f1f5f9', SLATE, 2, 10) + same(299, 61, '62 %', INK, 22) +
    rect(16, 100, 168, 66, '#f1f5f9', SLATE, 2, 10) + lab(100, 126, '0,08 lux', '0.08 lux', INK) +
    rect(214, 100, 170, 66, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') + same(299, 146, '?', RED, 36) +
    lab(200, 208, 'số đo mùa khô', 'dry-season readings', BLUE),
    248
  );

  var figA1 = card(
    path('M24,114 H376', LINE, 3) +
    path('M46,106 V122 M152,106 V122 M248,106 V122 M354,106 V122', LINE, 3) +
    bird(46, 70, 0.9, AMBER) + go(46, 98, 46, 82, AMBER, 3.5) +
    go(152, 74, 152, 98, BLUE, 4) + go(248, 74, 248, 98, BLUE, 4) +
    same(200, 74, '?', RED, 34) +
    bird(354, 70, 0.9, INK) + go(354, 82, 354, 98, INK, 3.5) +
    same(46, 154, '5:00', INK, 22) + same(152, 154, '11:00', BLUE, 22) +
    same(248, 154, '15:00', BLUE, 22) + same(354, 154, '18:00', INK, 22) +
    lab(200, 206, 'chim về giữa ngày?', 'midday returns?', BLUE),
    244
  );

  var figA2 = card(
    rect(16, 20, 168, 66, '#f1f5f9', SLATE, 2, 10) + same(100, 61, '450 m', INK, 22) +
    rect(214, 20, 170, 66, '#f1f5f9', SLATE, 2, 10) + same(299, 61, '68 dBA', INK, 22) +
    rect(16, 100, 168, 66, '#f1f5f9', SLATE, 2, 10) + same(100, 141, '4:30–21:00', INK, 22) +
    rect(214, 100, 170, 66, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') + same(299, 146, '?', RED, 36) +
    lab(200, 208, 'cách chỉnh giờ mở loa', 'how to fix schedule', BLUE),
    248
  );

  var figA3 = card(
    '<polygon points="74,40 36,110 112,110" fill="#fef08a" stroke="' + RED + '" stroke-width="4" stroke-linejoin="round"/>' +
    path('M74,62 V86', RED, 5, ' stroke-linecap="round"') + dot(74, 98, 3.8, RED) +
    house(44, 124, 60, 74) + crossMark(74, 162, 16) +
    '<circle cx="200" cy="110" r="52" fill="#e0f2fe" stroke="' + SURF + '" stroke-width="4"/>' +
    bird(184, 126, 0.9, INK) + go(196, 102, 222, 86, BLUE, 4) +
    dot(228, 76, 8, BLUE) + rect(220, 86, 16, 26, BLUE, null, 0, 5) +
    rect(282, 34, 96, 70, '#dcfce7', GREEN, 2, 10) + nest(330, 70, 'fledged', 1.0) +
    rect(282, 122, 96, 70, '#e0f2fe', SURF, 2, 10) + checkMark(330, 158),
    222
  );

  var altCave = q('Bên trái là hang đá tối có chim yến bay. Mũi tên chỉ sang nhà yến xây kín bên phải.',
    'On the left is a dark rock cave with swiftlets. An arrow points to a closed concrete swiftlet house on the right.');
  var altEcho = q('Trong căn phòng tối, con chim yến phát sóng âm màu xanh tới vách tường bên phải, sóng màu vàng dội ngược lại.',
    'Inside a dark room, a swiftlet sends blue sound waves to a wall on the right, and amber echoes bounce back.');
  var altWall = q('Bên trái cành cây bị gạch chéo đỏ. Bên phải là vách gỗ dựng đứng có tổ yến và chim bám vào.',
    'On the left, a tree branch is crossed out in red. On the right, a vertical wooden board holds nests and a clinging swiftlet.');
  var altHarvest = q('Bên trái là tổ có trứng và tổ có chim non kèm dấu gạch chéo đỏ. Bên phải là tổ đã trống khi chim non bay đi kèm dấu tích xanh.',
    'On the left, nests with eggs and chicks have a red cross. On the right, an empty fledged nest has a green tick.');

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
    id: 'b8-swiftlet',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng nhân tố sinh thái. Nhà không người ở, sao chim yến về?',
      'Ecological factors extension. Nobody lives in the house, so why do swiftlets move in?'),
    terms: [
      q('nhà yến', 'swiftlet house'),
      q('định hướng bằng tiếng dội', 'echolocation'),
      q('tổ bằng nước bọt', 'saliva nest'),
      q('nhân tố sinh thái', 'ecological factor'),
      q('loa gọi chim', 'swiftlet-calling loudspeaker')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VTV24', verified: '2026-12-27', title: q('Gian nan nghề khai thác yến', 'The hard work of collecting swiftlet nests (Vietnamese)'), url: 'https://www.youtube.com/watch?v=wwgCoBP6Rr0' },
      { kind: 'video', lang: 'en', source: 'Nat Geo Animals', verified: '2026-12-27', title: q('Chim yến làm tổ bằng nước bọt (tiếng Anh)', 'Salivating for a New Nest'), url: 'https://www.youtube.com/watch?v=ngPs3kINUXE' }
    ],
    steps: {
      hook: {
        scenario: q('Ở nhiều vùng ven biển, có những căn nhà xây kín không cửa sổ, quanh năm không ai ở. Vậy mà chiều tối, từng đàn chim yến vẫn tự bay qua lỗ nhỏ trên mái vào trong, sáng sớm lại bay đi.',
          'In many coastal towns stand windowless concrete houses where nobody lives all year. Yet every dusk, flocks of swiftlets fly in through a small roof opening and leave again at dawn.'),
        prompt: q('Theo con, người chủ nhà yến cho đàn chim này ăn bằng cách nào?',
          'How does the owner feed this flock of swiftlets?'),
        figure: { svg: figHook, alt: q('Bên trái là căn nhà yến đóng kín có chim bay vào lỗ mái lúc chiều. Mũi tên chỉ sang khung dấu hỏi.',
          'On the left is a closed swiftlet house with birds flying into the roof opening at dusk. An arrow points to a question mark box.') },
        options: [
          { text: q('Đặt khay thóc và cám trong phòng tối để chim tự ăn', 'Leave trays of grain and feed inside the dark room') },
          { text: q('Không cho ăn, chim tự bay ra trời bắt côn trùng', 'Nobody feeds them; they catch insects in mid-air') },
          { text: q('Nhốt chim trong nhà rồi thả sâu bọ vào mỗi buổi sáng', 'Keep birds shut inside and release bugs each morning') }
        ],
        answer: 1,
        reveal: q('Không ai cho chim yến ăn được. Chim yến tự bay ra ngoài từ sáng sớm để bắt côn trùng đang bay trên trời, chiều tối mới về nhà yến ngủ và làm tổ. Nhưng nhà đóng kín tối om như vậy, vì sao chim không đâm vào tường và sao chúng lại chịu ở lại?',
          'Nobody can feed swiftlets. They fly out at dawn to catch flying insects in the sky, then return at dusk to sleep and nest. Yet inside such a dark closed house, how do they avoid crashing into walls, and why do they choose to stay?')
      },
      explore: {
        intro: q('Các con số, nhà yến và tình huống dưới đây đều là giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All readings, swiftlet houses and cases below are made up. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'b8-swiftlet/lab',
        tasks: [
          { id: 'b8sw-t1', auto: true, text: q('Mở Chim ở lại hay bỏ đi? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Stay or leave? Get 4 cases right on the first guess.') },
          { id: 'b8sw-t2', auto: true, text: q('Mở Tổ nào lấy được? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which nest can be taken? Get 4 cases right on the first guess.') },
          { id: 'b8sw-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao một nhà yến đúng nhiệt độ nhưng vẫn có thể bị đàn chim bỏ đi?', 'Answer for yourself, then tick: why might swiftlets still leave a house that has the right temperature?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao chim yến chịu ở trong nhà tối?', 'Why do swiftlets move into a dark house?'),
            items: [
              { svg: figCaveHouse, alt: altCave,
                text: q('Ngoài tự nhiên, chim yến sống trong hang đá tối, ấm, ẩm, yên tĩnh. Nhà yến làm giống hang đá ấy.', 'In nature, swiftlets live in dark, warm, humid, quiet rock caves. A swiftlet house is built like that cave.') },
              { svg: figEcho, alt: altEcho,
                text: q('Trong tối hoàn toàn, chim phát tiếng kêu ngắn rồi nghe âm dội lại từ vách để tránh va chạm.', 'In total darkness, swiftlets emit short clicks and listen for echoes off walls to avoid collisions.') },
              { svg: figWallCling, alt: altWall,
                text: q('Chim yến không đậu cành. Chân chim bám thẳng vào vách đứng, rồi dùng nước bọt xây tổ dính lên đó.', 'Swiftlets do not perch on branches. Their feet cling to vertical walls, where they build nests from saliva.') },
              { svg: figForage, alt: q('Bên trái ban ngày có nắng, chim yến bay bắt côn trùng trên trời. Bên phải lúc chiều tối chim bay về nhà yến.', 'On the left, swiftlets hunt flying insects in daytime sky. On the right, birds fly back to the house at dusk.'),
                text: q('Khoảng 5 giờ sáng chim bay ra trời bắt mối, kiến, ruồi muỗi, bọ rầy; khoảng 18 giờ chiều mới về.', 'Around 5:00 they fly out to catch flying insects like termites, ants, flies and planthoppers, returning near 18:00.') },
              { svg: figFactors, alt: q('Bốn ô điều kiện nhà yến: 24 đến 31 độ C ấm áp, 75 đến 95 phần trăm đủ ẩm, tối và yên, ít kẻ thù.', 'Four swiftlet house conditions: 24–31 °C warm, 75–95 % humid, dim and quiet, and free of predators.'),
                text: q('Nơi làm tổ cần 24–31 °C, ẩm 75–95 %, tối mờ 0,01–0,2 lux, yên tĩnh và tránh kẻ thù như chuột, cú.', 'Nesting rooms need 24–31 °C, 75–95 % humidity, 0.01–0.2 lux dimness, quiet, and protection from rats and owls.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Chim yến chỉ ăn côn trùng tự bắt khi đang bay và không có thức ăn thay thế, nên người không thể nuôi nhốt chim trong lồng.', 'Swiftlets eat only insects caught in mid-air with no substitute feed, so people cannot farm them in cages.') },
          { type: 'callout', kind: 'myth', text: q('Nhà yến tối om nên chim bay mò bằng mắt? Không. Trong tối hoàn toàn, chim định hướng nhờ tiếng kêu dội lại từ vách.', 'Do swiftlets fly blind by sight in dark rooms? No. In total darkness, they navigate by listening to echoes of their calls.') },
          {
            type: 'check',
            question: mc('b8sw-c1', 'explain',
              q('Thấy phòng tối quá, một chủ nhà yến mở cửa sổ đón nắng và gắn cành cây ngang cho chim đậu nghỉ. Vì sao đàn chim khó chịu ở lại?',
                'Thinking the room is too dark, an owner opens sunny windows and mounts horizontal branches for birds to perch on. Why will swiftlets avoid staying?'),
              [
                [q('Cửa sổ mở làm đàn côn trùng bay hết ra khỏi phòng ngủ', 'Open windows make all the insects fly out of the sleeping room'),
                  q('Chim yến tìm côn trùng trong phòng kín hay tự bay ra ngoài trời kiếm ăn?', 'Do swiftlets hunt insects inside the dark room, or fly out into the open sky?')],
                [q('Đặt thêm cành cây làm không khí phòng lạnh dưới 24 °C', 'Adding branches makes the indoor air cool down below 24 °C'),
                  q('Vài cành cây đặt trong phòng có tự làm không khí lạnh đi nhiều được không?', 'Can a few wooden branches placed in a room make the air drop below 24 °C?')],
                [q('Phòng quá sáng, còn chim bám vách chứ không đậu cành', 'It is too bright, and swiftlets cling to walls, not branches'),
                  q('Nhà yến cần tối mờ như hang đá và cần vách đứng để chim bám nghỉ, xây tổ.', 'The room must stay cave-dim and offer vertical walls for clinging and nesting.'), true]
              ],
              q('Chim yến thích nơi tối mờ 0,01–0,2 lux nên nắng lọt qua cửa sổ khiến chim né tránh. Ngoài ra chân chim bám vách dựng đứng chứ không đậu cành như nhiều loài chim khác.',
                'Swiftlets prefer 0.01–0.2 lux dimness, so bright windows drive them away. Moreover, their feet cling to vertical surfaces instead of perching on branches.'),
              { svg: figC1, alt: q('Phòng nhà yến có cửa sổ mở đón nắng vàng chói và cành cây gắn ngang, bên phải có khung dấu hỏi.', 'A swiftlet room with a bright sunlit window and a horizontal branch inside, with a question mark box on the right.') })
          },
          {
            type: 'chain',
            title: q('Lấy tổ đúng lúc và giữ yên cho hàng xóm', 'Right timing for nests and neighbours'),
            items: [
              { svg: figCycle, alt: q('Bốn giai đoạn nối mũi tên từ trái sang phải: tổ mới xây, tổ có trứng, tổ có chim non và tổ trống sau khi chim bay đi.', 'Four stages linked by arrows: newly built nest, eggs, chicks, and empty nest after fledging.'),
                text: q('Một lứa sinh sản dài khoảng 3–4 tháng: xây tổ, đẻ trứng, ấp rồi nuôi con tới khi chim non tự bay đi.', 'One breeding cycle lasts about 3–4 months: building, laying, incubating, then raising chicks until they fledge.') },
              { svg: figHarvest, alt: altHarvest,
                text: q('Chỉ lấy tổ khi chim non đã bay đi; giữ nguyên tổ mới xây, tổ có trứng hay tổ còn chim non.', 'Collect a nest only after chicks have flown away; leave new nests, eggs and chicks untouched.') },
              { svg: figVisitHour, alt: q('Bên trái mặt trời ban ngày từ 8 đến 16 giờ có dấu tích xanh. Bên phải mặt trăng ban đêm có dấu gạch chéo đỏ.', 'On the left, daytime sun 8:00–16:00 has a green tick. On the right, night moon has a red cross.'),
                text: q('Chỉ vào nhà lúc 8–16 giờ khi phần lớn chim lớn đi ăn; không vào ban đêm làm đàn chim hoảng.', 'Enter only between 8:00 and 16:00 while most adults forage; never enter at night and panic the flock.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Theo Nghị định 13 năm 2020, loa không quá 70 dBA, mở 5–11 giờ 30 và 13 giờ 30–19 giờ; cách khu dân cư dưới 300 m không dùng loa phóng.', 'Under Decree 13 of 2020, speakers stay up to 70 dBA, run 5:00–11:30 and 13:30–19:00, and horn speakers are banned within 300 m of homes.') },
          { type: 'callout', kind: 'myth', text: q('Tổ mới xây chưa có trứng rất sạch nên lấy ngay thì tốt? Không. Lấy lúc đó làm chim bố mẹ mất chỗ đẻ và dễ bỏ đi.', 'Is it better to take a clean new nest before eggs are laid? No. That deprives parents of a nesting spot and drives them away.') },
          {
            type: 'check',
            question: mc('b8sw-c2', 'real-world',
              q('Giả sử 10 giờ 30 sáng trời mưa to, phần lớn chim vẫn ở trong nhà dù có vài tổ trống. Đang trong khung 8–16 giờ, người nuôi nên làm gì?',
                'Suppose at 10:30 it rains heavily, so most adult birds stay inside though some nests are empty. Since it is 8:00–16:00, what should the keeper do?'),
              [
                [q('Chờ hôm khác trời tạnh, lúc phần lớn chim đã đi kiếm ăn', 'Wait for another dry day when most birds are out hunting'),
                  q('Khung 8–16 giờ chỉ là lúc thường ngày chim đi ăn; điều cần là vào khi chim vắng nhà.', '8:00–16:00 is just when birds normally forage; what matters is entering when birds are away.'), true],
                [q('Vào lấy tổ ngay vì 10 giờ 30 đã nằm trong khung 8–16 giờ', 'Enter now because 10:30 already sits inside 8:00–16:00'),
                  q('Vì sao bình thường người nuôi chọn khung 8–16 giờ? Hôm nay đàn chim có đang đi ăn không?', 'Why do keepers normally pick 8:00–16:00? Are the birds actually out foraging today?')],
                [q('Vào lấy ngay nhưng bật đèn thật sáng để khỏi vướng chim', 'Enter now but switch on bright lights to avoid hitting birds'),
                  q('Phòng nhà yến vốn tối mờ. Bật đèn sáng lúc chim còn trong nhà sẽ khiến đàn chim ra sao?', 'The room is normally dim. What happens to the flock if bright lights suddenly turn on inside?')],
                [q('Xua đàn chim bay ra ngoài mưa trước rồi ở lại lấy tổ trống', 'Chase the flock out into the heavy rain first, then take nests'),
                  q('Bị xua đuổi giữa trời mưa to, đàn chim có còn thấy căn nhà này yên ổn để quay về không?', 'If chased out into heavy rain, will the flock still see this house as a safe place to return to?')]
              ],
              q('Khung 8–16 giờ chỉ là lúc thường ngày chim lớn vắng nhà. Điều quan trọng là vào khi chim không có ở đó, nên hôm mưa chim còn trú thì cần chờ hôm khác.',
                'The 8:00–16:00 window is only when adults are usually away. What truly matters is entering when birds are absent, so on a rainy day keepers should wait.'),
              { svg: figC2, alt: q('Đám mây mưa lớn trên nhà yến lúc 10 giờ 30, bên trong vẫn có ba con chim trú mưa, bên phải là khung dấu hỏi.', 'A heavy rain cloud over a swiftlet house at 10:30 with three birds sheltering inside, and a question mark box on the right.') })
          },
          { type: 'callout', kind: 'warning', text: q('Con không tự vào nhà yến, không chạm phân chim hay tổ rơi vì dễ bẩn và làm chim hoảng. Gặp chim yến rơi xuống đất thì báo ngay người lớn.', 'Never enter a swiftlet house, touch droppings or handle fallen nests; it is unhygienic and scares birds. Tell an adult if a bird falls.') },
          { type: 'callout', kind: 'warning', text: q('Không trèo mái nhà, không săn bắt hay ném đá vào chim yến. Nghị định 13 năm 2020 cũng không cho săn bắt chim yến.', 'Never climb roofs, throw stones at or catch swiftlets. Decree 13 of 2020 also does not allow hunting or catching swiftlets.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ nối nhà yến tối ẩm ấm với nguồn côn trùng ngoài trời, đợi chim non bay đi mới lấy tổ và mở loa đúng luật.', 'Diagram linking a dark, humid, warm swiftlet house with outdoor insects, waiting until chicks fledge and following speaker rules.') },
        keyPoints: [
          { svg: figCaveHouse, alt: altCave, text: q('Nhà yến giống hang đá tối, ấm, ẩm, yên và ít kẻ thù.', 'A swiftlet house mimics a dark, warm, humid, quiet, safe cave.') },
          { svg: figEcho, alt: altEcho, text: q('Chim định hướng bằng tiếng dội, bám vách làm tổ bằng nước bọt.', 'Swiftlets navigate by echoes and build saliva nests on walls.') },
          { svg: figWallCling, alt: altWall, text: q('Chim tự bắt côn trùng bay, không nuôi nhốt hay cho ăn được.', 'Swiftlets hunt flying insects and cannot be caged or hand-fed.') },
          { svg: figHarvest, alt: altHarvest, text: q('Chỉ lấy tổ trống lúc 8–16 giờ và mở loa đúng luật.', 'Take empty nests at 8:00–16:00 and follow loudspeaker rules.') }
        ],
        links: [
          { lesson: 'b8-ecological-factors', note: q('Bài này mở rộng bài Môi trường và các nhân tố sinh thái: ánh sáng, nhiệt độ, độ ẩm, côn trùng và kẻ thù đều quyết định chim ở hay đi.', 'This lesson extends Habitats and ecological factors: light, temperature, humidity, insects and predators decide whether swiftlets stay.') },
          { lesson: 'b8-populations-communities', note: q('Đàn chim yến là một quần thể gắn chặt với quần xã côn trùng, thực vật và thiên địch quanh nhà yến.', 'A swiftlet flock is a population tied closely to the community of insects, plants and predators around the house.') }
        ]
      },
      practice: {
        questions: [
          mc('b8sw-p1', 'connect',
            q('Nối với bài Môi trường và các nhân tố sinh thái. Một nhà yến vẫn đủ ấm, ẩm, tối và yên, nhưng quanh vùng bị lấp ao và chặt cây khiến côn trùng rất ít. Vì sao đàn chim vẫn giảm mạnh?',
              'Link to Ecological factors. A swiftlet house stays warm, humid, dim and quiet, yet nearby ponds and trees are cleared so flying insects grow scarce. Why does the flock still shrink?'),
            [
              [q('Vì mất cây xanh ngoài đồng nên chim không còn cành để đậu nghỉ', 'Without trees outside, swiftlets have no branches to perch on'),
                q('Chim yến nghỉ trên cành cây hay bám thẳng vào vách dựng đứng?', 'Do swiftlets rest on tree branches, or cling to vertical walls?')],
              [q('Vì côn trùng là nhân tố hữu sinh cấp thức ăn chính cho chim', 'Insects are the biotic factor supplying the flock’s main food'),
                q('Nhà yến ấm, ẩm, tối và yên nhưng thiếu thức ăn ngoài trời thì đàn chim khó trụ lại.', 'Good indoor conditions are not enough if outdoor food disappears.'), true],
              [q('Vì nhà yến đẹp vẫn phải có người mang cám vào cho chim ăn', 'Even a good house needs owners to bring grain inside daily'),
                q('Chim yến có ăn thóc hay cám đặt sẵn trong phòng kín không?', 'Do swiftlets eat grain or feed left in trays inside a closed room?')],
              [q('Vì hết ao hồ nên tiếng kêu dội lại của chim không vang nữa', 'Without ponds outside, swiftlets’ echoes stop bouncing indoors'),
                q('Tiếng kêu của chim yến dội lại từ mặt ao bên ngoài hay từ các vách bên trong nhà?', 'Do swiftlets’ calls bounce off outdoor ponds or off indoor walls?')]
            ],
            q('Độ ấm, độ ẩm và độ tối trong nhà là nhân tố vô sinh. Côn trùng bay ngoài trời mới là nguồn thức ăn nuôi sống cả đàn. Ngoài đồng bớt côn trùng thì nhà yến đẹp mấy cũng ít chim.',
              'Indoor warmth, humidity and dimness are abiotic factors. Flying insects outdoors are the food supply keeping the flock alive. When fields lose insects, even a great house holds few birds.'),
            { svg: figP1, alt: q('Bên trái là nhà yến đạt chuẩn có dấu tích xanh. Bên phải là đất trống không cây, côn trùng bị gạch chéo đỏ, chim bay đi kèm dấu hỏi.', 'On the left, a good swiftlet house with a green tick. On the right, bare ground with crossed-out insects, departing bird and a question mark.') }),
          mc('b8sw-p2', 'find-error',
            q('Minh nói: “Mở loa gọi chim là đủ. Chim nghe tiếng mà vào thì sẽ ở luôn, phòng sáng hay khô cũng được.” Minh nhầm ở đâu?',
              'Minh says: “Playing a calling speaker is enough. Once birds hear it and enter, they will stay even if the room is bright or dry.” Where is Minh wrong?'),
            [
              [q('Phải mở loa to hơn nữa mới giữ được đàn chim ở lại trong nhà', 'The speaker just needs to be louder to keep the flock indoors'),
                q('Loa mở to hơn có làm căn phòng đang sáng chói và khô ráo trở nên dễ chịu hơn không?', 'Does a louder speaker make a bright, dry room feel any more comfortable to live in?')],
              [q('Chim yến không nghe được tiếng loa vì chim chỉ nghe tiếng dội lại', 'Swiftlets cannot hear speakers because they only hear echoes'),
                q('Tiếng loa và tiếng dội đều là âm thanh. Nếu chim không nghe được loa thì người ta lắp loa làm gì?', 'Both speaker calls and echoes are sounds. If swiftlets could not hear speakers, why install them?')],
              [q('Phải mở loa suốt cả ban đêm thì chim mới chịu ở lại làm tổ', 'Speakers must play all night so the birds stay and nest'),
                q('Ban đêm chim cần yên tĩnh để ngủ, và loa cũng không được mở đêm. Loa có thay được chỗ ở hợp không?', 'Birds need quiet to sleep at night, and night speakers are banned. Can sound replace a good home?')],
              [q('Loa chỉ mời chim ghé, ở lại hay không tuỳ phòng có giống hang', 'Speakers only invite birds; staying needs a cave-like room'),
                q('Tiếng loa có thể gọi chim vào xem, nhưng phòng quá sáng hay quá khô thì chim sẽ bay đi.', 'Calling sounds may draw birds in to look, yet a bright or dry room soon makes them leave.'), true]
            ],
            q('Loa chỉ giúp thu hút chim yến bay tới thăm nhà. Muốn chim ở lại làm tổ, bên trong phòng phải tối mờ, ẩm, ấm, yên và an toàn giống hang đá.',
              'A speaker only attracts swiftlets to visit the house. To make them stay and nest, the room must be dim, humid, warm, quiet and safe like a cave.'),
            { svg: figP2, alt: q('Phòng nhà yến sáng nắng và khô ráo có loa đang phát sóng âm cùng một con chim, bên phải là khung dấu hỏi.', 'A bright, dry swiftlet room with a playing loudspeaker and a bird, plus a question mark box on the right.') }),
          mc('b8sw-p3', 'what-if',
            q('Giả sử một nhà yến đang có nhiệt độ và độ ẩm hợp lí, nhưng chuột chui qua ống thoát nước vào phòng và cú đậu sát lỗ bay mỗi chiều. Điều gì dễ xảy ra nhất?',
              'Suppose a swiftlet house has suitable warmth and humidity, yet rats slip in through a drain pipe and owls perch by the entrance each dusk. What is most likely?'),
            [
              [q('Đàn chim bị quấy rầy, mất an toàn nên thưa dần hoặc bỏ đi', 'Disturbed and threatened, the flock shrinks or leaves the house'),
                q('Chuột và cú là kẻ thù tự nhiên; bị quấy rầy nhiều thì chim có thể không về nữa.', 'Rats and owls are predators; constant disturbance can stop swiftlets returning.'), true],
              [q('Đàn chim vẫn ở yên vì nhiệt độ và độ ẩm đều đạt chuẩn', 'The birds stay calmly because warmth and humidity remain ideal'),
                q('Nếu phòng ngủ của con ấm áp nhưng có thú dữ rình ngay cửa, con có yên tâm ở lại không?', 'If your bedroom is cosy yet predators lurk at the door, would you feel safe staying?')],
              [q('Chim yến sẽ đuổi chuột đi vì đàn chim đông hơn chuột nhiều', 'Swiftlets chase the rats away because the flock is much larger'),
                q('Chim yến nhỏ bé, chỉ chuyên bắt côn trùng bay chứ có vũ khí đuổi chuột hay cú không?', 'Tiny swiftlets specialise in catching flying insects—can they fight off rats or owls?')],
              [q('Chim sẽ đổi giờ đi ăn sang ban đêm để tránh gặp chuột và cú', 'Swiftlets switch to hunting at night to avoid rats and owls'),
                q('Chuột và cú thường hoạt động kiếm mồi mạnh hơn vào ban ngày hay ban đêm?', 'Are rats and owls more active hunters during the day or at night?')]
            ],
            q('Chuột và cú là kẻ thù đe doạ chim yến. Dù phòng ấm và ẩm, bị quấy rầy mãi thì chim không thấy an toàn. Đàn chim vì thế sẽ thưa dần hoặc bỏ đi.',
              'Rats and owls threaten swiftlets. Even in a warm, humid room, constant disturbance makes the birds feel unsafe. The flock then shrinks or abandons the house.'),
            { svg: figP3, alt: q('Nhà yến có con cú đậu sát lỗ bay trên mái và con chuột bò gần đáy tường, bên phải có khung dấu hỏi.', 'A swiftlet house with an owl perched by the roof entrance and a rat near the base wall, plus a question mark box.') }),
          {
            id: 'b8sw-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử một đôi chim yến xây tổ mất 32 ngày, 9 ngày sau đẻ trứng, ấp 23 ngày rồi nuôi con 47 ngày mới bay đi. Từ lúc bắt đầu xây tổ, cần ít nhất bao nhiêu ngày mới lấy được tổ đó?',
              'Suppose a swiftlet pair spends 32 days building a nest, lays eggs 9 days later, incubates 23 days and raises chicks 47 days until they fledge. At least how many days from start until the nest can be taken?'),
            figure: { svg: figP4, alt: q('Thanh thời gian tổng ghi dấu hỏi ngày, chia thành bốn đoạn 32 xây tổ, 9 chờ đẻ, 23 ấp trứng và 47 nuôi con.', 'A timeline labelled question mark days, split into four bars of 32 build, 9 wait, 23 incubate and 47 raise chicks.') },
            answer: 111, tolerance: 0, unit: q('ngày', 'days'),
            commonErrors: [
              { value: 64, feedback: q('64 ngày mới hết lúc ấp trứng. Chim non nở ra còn cần thời gian nuôi lớn tới khi tự bay đi.', '64 days only reaches hatching. Newly hatched chicks still need time to grow and fledge.') },
              { value: 102, feedback: q('Con quên cộng thêm 9 ngày từ lúc xây xong tổ tới khi chim đẻ trứng đầu.', 'You missed adding the 9 days between finishing the nest and laying the first egg.') },
              { value: 79, feedback: q('Con mới cộng từ lúc đẻ trứng, chưa tính 32 ngày chim xây tổ ban đầu.', 'You started counting from egg laying and left out the 32 days spent building the nest.') }
            ],
            wrongFeedback: q('Từ lúc chim bắt đầu xây tổ tới khi chim non bay đi, còn giai đoạn nào con chưa tính vào không?', 'From the day building starts until the chicks fly away, did you leave out any stage?'),
            hint: q('Một chiếc tổ phải trải qua mấy giai đoạn trước khi chim non rời tổ?', 'How many stages must finish before the young birds leave the nest?'),
            explain: q('Chỉ lấy tổ sau khi chim non đã bay đi nên phải chờ hết cả bốn giai đoạn. Tổng số ngày là 32 + 9 + 23 + 47 = 111 ngày.',
              'A nest can only be taken after chicks fledge, so all four stages must finish. The total is 32 + 9 + 23 + 47 = 111 days.')
          },
          {
            id: 'b8sw-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp bốn mốc sau theo đúng thứ tự thời gian để lấy một chiếc tổ yến an toàn cho đàn chim.',
              'Put these four milestones in the right time order so a swiftlet nest is taken safely for the flock.'),
            figure: { svg: figP5, alt: q('Bốn ô đánh số 1, 2, 3, 4 nối mũi tên, phía trên ô 1 có hình tổ mới xây và phía trên ô 4 có chim non bay lên.', 'Four boxes numbered 1, 2, 3, 4 linked by arrows, with a new nest above box 1 and a flying young bird above box 4.') },
            items: [
              { text: q('Chim bố mẹ dùng nước bọt xây xong chiếc tổ bám trên vách', 'Parent swiftlets finish building a saliva nest on the wall') },
              { text: q('Chim đẻ trứng vào tổ mới xây rồi thay nhau ấp cho tới khi nở', 'Parents lay eggs in the new nest and incubate them until hatching') },
              { text: q('Chim non nở ra được bố mẹ chăm lớn trong tổ cho tới khi tự bay đi', 'Chicks hatch and grow inside the nest until they can fly out on their own') },
              { text: q('Người nuôi vào nhà lúc giữa ngày, kiểm tra tổ đã trống rồi mới lấy', 'Keepers enter at midday, confirm the nest is empty, then take it') }
            ],
            wrongFeedback: q('Con xem bước nào phải hoàn thành trước thì bước sau mới diễn ra được mà không hại lứa chim.', 'Check which stage must finish first so the next one happens without harming the brood.'),
            hint: q('Phải đợi chim non bay đi trước hay vào lấy tổ trước?', 'Must chicks fledge before the nest is taken, or the other way around?'),
            explain: q('Đàn chim luôn xây tổ trước, rồi mới đẻ và ấp trứng, sau đó nuôi chim non tới lúc tự bay đi. Chỉ sau mốc cuối đó, người nuôi mới vào ban ngày lấy chiếc tổ đã trống.',
              'Parents build the nest first, then lay and incubate eggs, then feed chicks until they fledge. Only after that do keepers enter during daytime to take the empty nest.')
          },
          mc('b8sw-p6', 'real-world',
            q('Giả sử mùa khô, đồng hồ trong nhà yến báo 33 °C, độ ẩm 62 %, ánh sáng 0,08 lux và phòng yên tĩnh. Người nuôi cần làm gì để phòng giống hang tự nhiên hơn?',
              'Suppose in the dry season a swiftlet house reads 33 °C, 62 % humidity, 0.08 lux and stays quiet. What should the keeper do to match a natural cave?'),
            [
              [q('Chỉ làm mát cho phòng dịu xuống, giữ nguyên độ ẩm', 'Just cool the room down and leave the humidity as it is'),
                q('Nhiệt độ hạ xuống rồi, nhưng độ ẩm 62 % đã nằm trong mức 75–95 % mà chim ưa chưa?', 'Cooling fixes the heat, yet is 62 % humidity inside the 75–95 % range swiftlets prefer?')],
              [q('Chỉ cần phun sương tăng độ ẩm lên, giữ nguyên nhiệt độ', 'Just mist water to raise humidity and keep the heat'),
                q('Phòng đủ ẩm hơn rồi, nhưng mức 33 °C đang cao hơn hay nằm trong khoảng 24–31 °C?', 'Humidity improves, yet is 33 °C inside or above the 24–31 °C range?')],
              [q('Làm mát hạ nhiệt độ xuống và phun tăng ẩm trong phòng', 'Cool the room down and add moisture to raise humidity'),
                q('Cả nhiệt độ lẫn độ ẩm đều lệch khỏi mức hợp với chim nên cần sửa cả hai.', 'Both temperature and humidity are out of range, so both need fixing.'), true],
              [q('Mở rộng cửa sổ đón gió ngoài trời vào phòng cho thật mát', 'Open windows to let cool outdoor air blow through the room'),
                q('Mở cửa sổ thì nắng lọt vào có còn giữ được độ tối mờ không, còn độ ẩm 62 % thì sao?', 'Does opening windows keep the room dim, and what happens to the 62 % humidity?')]
            ],
            q('Ánh sáng 0,08 lux đã đủ tối và phòng đã yên. Chỉ có nhiệt độ (33 °C) hơi nóng và độ ẩm (62 %) hơi khô nên cần làm mát và tăng ẩm.',
              'Light at 0.08 lux is dim enough and the room is quiet. Only temperature (33 °C) is too warm and humidity (62 %) is too dry, so both need fixing.'),
            { svg: figP6, alt: q('Bốn ô số đo mùa khô trong nhà yến: 33 độ C, 62 phần trăm, 0,08 lux và ô dấu hỏi.', 'Four dry-season readings in a swiftlet house: 33 °C, 62 %, 0.08 lux, and a question mark box.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống thực tế quanh nhà yến. Các con số, giờ giấc và tên người đều là giả sử.', 'Three real-world swiftlet situations. All numbers, times and names are made up.'),
        questions: [
          mc('b8sw-a1', 'real-world',
            q('Thường ngày chim yến đi ăn khoảng 5 giờ, về khoảng 18 giờ. Tháng này (giả sử), nhiều chim lớn lại bay về nhà yến vào lúc 11 giờ và 15 giờ rồi bay đi tiếp. Vì sao?',
              'Usually swiftlets leave around 5:00 and return around 18:00. This month (suppose), many adults fly back into the house at 11:00 and 15:00, then head out again. Why?'),
            [
              [q('Ngoài trời hết sạch côn trùng nên chim về chờ người cho ăn', 'Outdoor insects ran out, so birds return for human feed'),
                q('Chim yến có ăn thức ăn do người đặt sẵn không? Con để ý thêm chi tiết chim lại bay đi tiếp.', 'Do swiftlets eat food left by people? Also notice the birds fly right back out again.')],
              [q('Trời buổi trưa quá sáng nên chim bị lạc đường không săn được', 'Midday sun is too bright, so the birds lose their way hunting'),
                q('Chim yến vẫn bay săn mồi suốt ban ngày. Nếu bị lạc thì chim có về đúng nhà rồi bay ra tiếp không?', 'Swiftlets hunt all day long. If lost, would they return straight home and fly back out?')],
              [q('Chim bay về kiểm tra xem loa gọi chim đã bật đủ to chưa', 'Birds return to check whether the calling speaker is loud enough'),
                q('Chim đã làm tổ sống ổn định trong nhà thì có cần bay về giữa trưa chỉ để nghe loa không?', 'Once settled inside a house, would adults fly home at midday just to listen to a speaker?')],
              [q('Đang mùa nuôi con nên chim bố mẹ về mớm côn trùng cho con', 'It is nesting season, so parents return to feed their chicks'),
                q('Chim non trong tổ chưa tự đi săn được nên chim bố mẹ phải về mớm mồi nhiều lần trong ngày.', 'Nestlings cannot fly out yet, so parents return several times a day to feed them.'), true]
            ],
            q('Ngày thường chim yến bay đi kiếm ăn khoảng 5 giờ và về khoảng 18 giờ. Vào mùa sinh sản, chim non trong tổ chưa tự bay được. Chim bố mẹ phải về nhiều lần trong ngày để mớm côn trùng cho con.',
              'Normally swiftlets leave around 5:00 and return near 18:00. During breeding season, chicks in the nest cannot fly out yet. Parents therefore return several times a day to feed them insects.'),
            { svg: figA1, alt: q('Trục thời gian ban ngày đánh dấu 5 giờ chim bay đi, 11 giờ và 15 giờ có mũi tên quay về kèm dấu hỏi, 18 giờ chim bay về.', 'A daytime timeline marking 5:00 departure, 11:00 and 15:00 return arrows with a question mark, and 18:00 return.') }),
          mc('b8sw-a2', 'real-world',
            q('Giả sử một nhà yến cách khu dân cư 450 m, mở loa 68 dBA liên tục từ 4 giờ 30 đến 21 giờ khiến hàng xóm khó ngủ. Theo Nghị định 13 năm 2020, chủ nhà cần chỉnh lại thế nào?',
              'Suppose a swiftlet house is 450 m from homes and runs a 68 dBA speaker nonstop from 4:30 to 21:00, keeping neighbours awake. Under Decree 13 of 2020, how must the owner change it?'),
            [
              [q('Giữ nguyên giờ mở nhưng hạ độ to loa xuống còn 60 dBA cho êm', 'Keep the same hours but lower the speaker volume down to 60 dBA'),
                q('68 dBA vốn đã trong mức cho phép. Giữ giờ 4 giờ 30 đến 21 giờ thì hàng xóm có được nghỉ trưa và ngủ đêm không?', '68 dBA is already within the limit. If it plays from 4:30 to 21:00, do neighbours get noon and night quiet?')],
              [q('Đổi sang mở lúc 6 giờ đến 11 giờ và 14 giờ đến 18 giờ hằng ngày', 'Switch to 6:00–11:00 and 14:00–18:00, keeping noon and night quiet'),
                q('Khoảng cách 450 m và 68 dBA đều đạt; hai khung giờ này nằm gọn trong mức cho phép.', '450 m and 68 dBA both comply; both time windows sit cleanly inside the legal hours.'), true],
              [q('Chỉ tắt loa từ 21 giờ đến 4 giờ 30, ban ngày vẫn mở thông trưa', 'Turn it off only from 21:00 to 4:30 and play straight through noon'),
                q('Con xem lại hộp luật về loa ở trên nhé. Buổi trưa có phải nghỉ không, và tối sau mấy giờ phải tắt?', 'Check the speaker rule box above. Must it pause at midday, and when must it stop in the evening?')],
              [q('Phải tháo bỏ hoàn toàn loa phóng vì nhà chỉ cách khu dân cư 450 m', 'Remove the outdoor speaker completely because it is 450 m from homes'),
                q('Con xem lại hộp luật về loa ở trên nhé. Nhà cách khu dân cư bao nhiêu mét thì mới không được dùng loa phóng?', 'Check the speaker rule box above. How close to homes must a house be before outdoor horns are banned?')]
            ],
            q('Nhà cách khu dân cư 450 m (lớn hơn 300 m) và loa 68 dBA (không quá 70 dBA) đều đạt. Theo Nghị định 13 năm 2020, loa chỉ được mở 5–11 giờ 30 và 13 giờ 30–19 giờ, nên mở 6–11 giờ và 14–18 giờ là đúng quy định và giữ yên giờ nghỉ.',
              'At 450 m (> 300 m) and 68 dBA (≤ 70 dBA), distance and volume comply. Decree 13 of 2020 permits 5:00–11:30 and 13:30–19:00, so 6:00–11:00 and 14:00–18:00 obeys the law and protects rest hours.'),
            { svg: figA2, alt: q('Bốn ô thông số loa: 450 mét, 68 dBA, giờ mở 4:30 đến 21:00 và ô dấu hỏi.', 'Four speaker boxes: 450 m, 68 dBA, 4:30–21:00 schedule, and a question mark box.') }),
          {
            id: 'b8sw-a3', type: 'open', kind: 'explain',
            prompt: q('Đi ngang một nhà yến lúc chiều, em họ rủ: “Lẻn vào xem chim ngủ, nhặt phân chim và bắt thử một con rơi dưới đất nhé!” Con dặn em thế nào và kể ngắn cách người nuôi giữ đàn chim ở lại?',
              'Passing a swiftlet house at dusk, your cousin says: “Let’s sneak inside to watch them sleep, pick up droppings and catch that fallen bird!” What do you tell your cousin, and how do keepers encourage birds to stay?'),
            figure: { svg: figA3, alt: q('Biển cảnh báo và hình cấm tự vào nhà yến, vòng tròn báo người lớn khi thấy chim rơi, cùng hình tổ trống an toàn.', 'A warning sign with a crossed-out house, an icon for telling an adult about a fallen bird, and a safe empty nest.') },
            points: [
              q('Nhắc em không lẻn vào nhà yến, không chạm phân chim hay bắt chim vì bẩn và hại chim.', 'Tell the cousin not to enter the house, touch droppings or catch birds.'),
              q('Thấy chim yến rơi xuống đất thì đứng xa và báo ngay người lớn xử lí.', 'If a swiftlet has fallen on the ground, step back and tell an adult right away.'),
              q('Nêu người nuôi giữ nhà tối, ẩm, ấm, yên và đợi chim non bay đi mới lấy tổ.', 'Explain that keepers keep the house dark, humid, warm and quiet, taking only fledged nests.')
            ],
            model: q('Em ơi, không lẻn vào nhà yến, cũng đừng chạm phân chim hay bắt chim nhé, vừa bẩn vừa làm chim hoảng. Thấy chim rơi thì báo người lớn ngay. Người nuôi không nhốt hay cho chim ăn, chỉ giữ nhà tối, ẩm, ấm, yên và đợi chim non bay đi mới lấy tổ.',
              'Hey, don’t sneak into the swiftlet house, touch droppings or catch birds—it’s unhygienic and scares them. Tell an adult about the fallen bird right away. Keepers don’t cage or feed them; they keep the house dark, humid, warm and quiet, and only take nests after chicks leave.'),
            explain: q('Không tự vào nhà yến, không chạm phân chim hay bắt chim giúp bảo vệ sức khoẻ của con và không làm đàn chim hoảng sợ. Thấy chim rơi cần báo người lớn. Giữ đúng điều kiện sống và lấy tổ đúng lúc giúp đàn chim ở lại lâu dài.',
              'Staying out of swiftlet houses and avoiding droppings or handling birds protects your health and keeps the flock calm. Tell an adult about fallen birds; good habitat care and taking nests at the right time keep swiftlets returning.')
          }
        ],
        mission: q('Buổi chiều, con đứng ở sân hoặc ban công an toàn cùng người lớn, chọn một khoảng trời thoáng và đếm số chim hay dơi bay qua trong 5 phút. Ghi lại giờ quan sát, trời còn sáng hay đã sẫm tối, rồi kể cho người lớn nghe chúng có thể đang bay đi đâu.',
          'In the late afternoon, stand in a safe yard or balcony with an adult, pick an open patch of sky and count how many birds or bats fly past in 5 minutes. Note the time and whether the sky is still bright or getting dark, then talk with your adult about where they might be heading.')
      },
      review: {
        cards: [
          { id: 'b8sw-r1', front: q('Vì sao chim yến chịu bay vào sống trong nhà yến không có người ở?', 'Why do swiftlets move into an uninhabited swiftlet house?'),
            back: q('Vì nhà yến làm giống hang đá tự nhiên: tối mờ (0,01–0,2 lux), ấm (24–31 °C), ẩm (75–95 %), yên tĩnh và ít kẻ thù.', 'Because it is built like a natural rock cave: dim (0.01–0.2 lux), warm (24–31 °C), humid (75–95 %), quiet and free of predators.') },
          { id: 'b8sw-r2', front: q('Chim yến định hướng trong tối, kiếm ăn và làm tổ bằng cách nào?', 'How do swiftlets navigate in the dark, feed and build nests?'),
            back: q('Chim định hướng nhờ tiếng kêu dội lại, bám vào vách dựng đứng làm tổ bằng nước bọt và tự bay ra trời bắt côn trùng đang bay.', 'They navigate using echoes of their calls, cling to vertical walls to build saliva nests and catch flying insects outdoors.') },
          { id: 'b8sw-r3', front: q('Vì sao người nuôi không nhốt hay cho chim yến ăn được, và thiên nhiên quanh nhà quan trọng thế nào?', 'Why can keepers neither cage nor feed swiftlets, and why do surrounding habitats matter?'),
            back: q('Chim yến không có thức ăn thay thế và chỉ bắt côn trùng khi đang bay; nếu quanh vùng ít côn trùng, nhà yến đẹp mấy cũng ít chim.', 'Swiftlets have no substitute feed and only catch flying insects; if surrounding areas lack insects, even a great house has few birds.') },
          { id: 'b8sw-r4', front: q('Khi nào mới được lấy tổ yến và nên vào nhà yến vào khung giờ nào?', 'When can a swiftlet nest be collected, and at what hours should keepers enter?'),
            back: q('Chỉ lấy tổ mà chim non đã bay đi (giữ tổ mới xây, tổ có trứng và chim non); vào nhà lúc 8–16 giờ khi hầu hết chim lớn đi ăn, không vào ban đêm.', 'Collect only empty nests after chicks have fledged (leave new nests, eggs and chicks); enter 8:00–16:00 while most adults forage, never at night.') },
          { id: 'b8sw-r5', front: q('Nghị định 13 năm 2020 quy định gì về loa gọi chim và cần nhớ điều an toàn nào?', 'What does Decree 13 of 2020 say about calling speakers, and what safety rules apply?'),
            back: q('Loa không quá 70 dBA, mở 5–11 giờ 30 và 13 giờ 30–19 giờ, cấm loa phóng trong hoặc cách khu dân cư dưới 300 m; không vào nhà yến, không chạm phân hay bắt chim, thấy chim rơi báo người lớn.', 'Speakers stay ≤ 70 dBA, run 5:00–11:30 and 13:30–19:00, and outdoor horns are banned within 300 m of homes; never enter a swiftlet house, touch droppings or catch birds, and tell an adult if a bird falls.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
