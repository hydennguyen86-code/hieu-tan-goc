/* Lesson: p8-chimney — Không có quạt, sao ống khói hút được khói? / With no fan, how does a chimney pull smoke up?:
 * khí nóng trong ống nhẹ hơn không khí mát ngoài trời, độ chênh áp suất (d ngoài − d trong)·h, chiều cao và độ nóng ống,
 * vị trí đầu ống trên mái, giới hạn chiều cao do ma sát và nguội dần, bếp Hoàng Cầm và an toàn khi dùng bếp than, củi
 * (bài mở rộng của phần Áp suất và Sự truyền nhiệt, KHTN 8).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-27):
 * - [trích] MU Extension (ĐH Missouri), Chimneys for Wood Stoves, https://extension.missouri.edu/publications/g1732 :
 *   ống càng cao hút càng mạnh; ống ấm hút tốt hơn ống lạnh nên bếp chạy tốt hơn khi đã đốt đủ lâu; ống nằm trong nhà
 *   hút tốt hơn ống nằm hẳn bên ngoài; gió xoáy quanh mái có thể thổi ngược xuống; đầu ống cao hơn mái bằng ít nhất
 *   3 feet (khoảng 0,9 m) và cao hơn nóc mái hay phần nhô trong vòng 10 feet (khoảng 3 m) ít nhất 2 feet (khoảng 0,6 m).
 * - [trích] WoodHeat.org, How Chimneys Work, https://www.woodheat.org/how-chimneys-work.html :
 *   khí nóng loãng hơn không khí ngoài tạo độ chênh áp suất; hai yếu tố là độ nóng và chiều cao;
 *   nếu ống đã đủ cao thì nối thêm có thể không giúp mấy, đa số trục trặc do khí trong ống không đủ nóng.
 * - [trích] NRC Canada, Domestic chimneys and gas vents,
 *   https://nrc-publications.canada.ca/fra/voir/td/?id=72dd73cf-9460-460d-9849-8a995fbc4685 :
 *   lúc mới đốt, khí trong ống còn nguội nên sức hút yếu, khói có thể tràn ra; ngoài trời ấm hơn thì sức hút yếu hơn;
 *   một phần sức hút mất cho ma sát trong ống.
 * - [trích] NORA, Draft & Venting, https://learning.noraweb.org/wp-content/uploads/2022/09/Chapter-6.pdf :
 *   khí nóng trong ống nhẹ hơn nên áp suất ở chân ống nhỏ hơn; không khí trong phòng tràn tới thế chỗ; ống phải kín, sạch.
 * - [trích] Dân trí (16/08/2025),
 *   https://dantri.com.vn/khoa-hoc/thiet-ke-dac-biet-cua-bep-hoang-cam-de-triet-khoi-che-mat-quan-thu-20250814144359648.htm :
 *   bếp Hoàng Cầm có hầm khói, đường dẫn khói và các tia tản khói dài 4–7 m, hơi dốc lên, phủ cành lá tươi và đất;
 *   khói thoát ra thành làn mỏng là là mặt đất.
 * - [trích] Sở VHTTDL Điện Biên,
 *   https://svhttdl.dienbien.gov.vn/ditich/pages/2014/BEP-HOANG-CAM-TRONG-CHIEN-DICH-DIEN-BIEN-PHU-8126.aspx :
 *   khói gặp lớp đất ẩm, bị lọc và cản lại, lan là là trên mặt đất như sương sớm.
 *
 * Quy ước tính toán: số trọng lượng riêng, chiều cao, áp suất và tên người trong đề là giả sử (ghi rõ trên màn hình),
 * gần đúng với không khí thường (khoảng 12 N/m³). Các phép tính coi như khí trong ống nóng đều và bỏ qua ma sát. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-chimney/lab'].model.draw;
  var path = D.path, rect = D.rect, poly = D.poly, dot = D.dot, flame = D.flame,
    stove = D.stove, chimney = D.chimney, smokePuff = D.smokePuff, snowflake = D.snowflake, checkMark = D.checkMark;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    PIPE = '#94a3b8', PIPE_BG = '#e2e8f0', HOT = '#fed7aa', COOL = '#bae6fd',
    ORANGE = '#ea580c', SMOKE = '#64748b', EARTH = '#a16207', LEAF = '#4d7c0f', ROOF = '#b91c1c', WALL = '#fef3c7';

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
  function crossMark(x, y) {
    return path('M' + (x - 9) + ',' + (y - 9) + ' L' + (x + 9) + ',' + (y + 9) +
      ' M' + (x + 9) + ',' + (y - 9) + ' L' + (x - 9) + ',' + (y + 9), RED, 5, ' stroke-linecap="round"');
  }

  /* ---------- hook figure: calm-air stove and straight empty chimney, ? at top BEFORE result ---------- */
  var figHook = card(
    rect(82, 108, 176, 84, WALL, LINE, 2, 2) +
    rect(72, 98, 196, 12, ROOF, INK, 2, 2) +
    stove(170, 192, 62, 42, true) +
    chimney(170, 150, 36, 26, PIPE, PIPE_BG) +
    /* calm hanging flag showing no wind */
    path('M324,192 V94', LINE, 3) +
    poly('324,96 340,104 338,136 324,132', '#60a5fa', LINE, 1.5) +
    path('M18,192 H382', LINE, 2.5) +
    same(236, 68, '?', RED, 38),
    220
  );

  /* ---------- learning chain 1: hot gas expands, lighter column, outside air pushes in, formula ---------- */
  var figHotAir = card(
    rect(26, 28, 154, 154, '#e0f2fe', BLUE, 2, 10) +
    dot(54, 54, 6, BLUE) + dot(88, 50, 6, BLUE) + dot(122, 56, 6, BLUE) + dot(154, 52, 6, BLUE) +
    dot(48, 86, 6, BLUE) + dot(82, 84, 6, BLUE) + dot(116, 88, 6, BLUE) + dot(150, 84, 6, BLUE) +
    dot(56, 120, 6, BLUE) + dot(92, 118, 6, BLUE) + dot(126, 122, 6, BLUE) + dot(156, 118, 6, BLUE) +
    dot(52, 154, 6, BLUE) + dot(88, 152, 6, BLUE) + dot(124, 156, 6, BLUE) + dot(154, 152, 6, BLUE) +
    rect(220, 28, 154, 154, '#fff7ed', ORANGE, 2, 10) +
    dot(256, 60, 6, ORANGE) + dot(326, 56, 6, ORANGE) +
    dot(292, 98, 6, ORANGE) + dot(346, 114, 6, ORANGE) +
    dot(252, 144, 6, ORANGE) + dot(314, 152, 6, ORANGE) +
    path('M200,16 V190', '#cbd5e1', 2) +
    lab(100, 218, 'khí mát', 'cool air', BLUE) +
    lab(300, 218, 'khí nóng', 'hot gas', ORANGE),
    252
  );

  var figColumns = card(
    rect(68, 36, 68, 120, COOL, BLUE, 2, 6) +
    go(102, 110, 102, 184, BLUE, 6) +
    rect(264, 36, 68, 120, HOT, ORANGE, 2, 6) +
    go(298, 134, 298, 174, ORANGE, 4) +
    path('M170,36 H182 M176,36 V156 M170,156 H182', LINE, 2.5) +
    same(204, 104, 'h', INK, 24) +
    path('M20,188 H380', LINE, 2) +
    lab(102, 218, 'đè mạnh hơn', 'presses harder', BLUE) +
    lab(298, 218, 'đè nhẹ hơn', 'presses less', ORANGE),
    252
  );

  var figPushIn = card(
    stove(212, 184, 64, 42, true) +
    chimney(212, 142, 46, 28, PIPE, HOT) +
    smokePuff(212, 46, 1.05) +
    go(46, 170, 166, 170, BLUE, 5) +
    go(212, 132, 212, 58, ORANGE, 5) +
    path('M18,184 H382', LINE, 2.5) +
    lab(200, 218, 'khí ngoài đẩy khói lên', 'outside air pushes smoke up', BLUE),
    252
  );

  var figFormula = card(
    stove(188, 182, 58, 38, true) +
    chimney(188, 144, 34, 28, PIPE, HOT) +
    path('M138,34 H150 M144,34 V144 M138,144 H150', BLUE, 2.5) +
    same(114, 96, 'h', BLUE, 24) +
    path('M18,182 H382', LINE, 2.5) +
    lab(314, 68, 'd ngoài', 'd out', BLUE) +
    lab(314, 132, 'd trong', 'd in', ORANGE) +
    lab(200, 218, '(d ngoài − d trong) · h', '(d out − d in) · h', INK),
    256
  );

  /* ---------- learning chain 2: height + heat, too tall adds drag & cooling, vertical h ---------- */
  var figTwoFactors = card(
    stove(86, 184, 52, 36, true) +
    chimney(86, 148, 94, 24, PIPE, '#fef3c7') +
    go(150, 134, 150, 108, ORANGE, 4) +
    path('M14,184 H190', LINE, 2.5) +
    stove(282, 184, 52, 36, true) +
    chimney(282, 148, 40, 24, PIPE, '#fdba74') +
    smokePuff(282, 40, 1.1) +
    go(348, 142, 348, 72, GREEN, 6) +
    path('M210,184 H386', LINE, 2.5) +
    path('M200,14 V190', '#cbd5e1', 2) +
    lab(100, 218, 'thấp, nguội', 'low, cool', ORANGE) +
    lab(300, 218, 'cao, nóng', 'tall, hot', GREEN),
    252
  );

  var figTooTall = card(
    stove(200, 186, 56, 36, true) +
    rect(186, 22, 28, 128, PIPE, INK, 2, 2) +
    rect(190, 108, 20, 42, '#fb923c', null, 0, 0) +
    rect(190, 66, 20, 42, '#fed7aa', null, 0, 0) +
    rect(190, 24, 20, 42, '#cbd5e1', null, 0, 0) +
    /* wall friction indicators */
    go(164, 52, 164, 86, RED, 4) + go(236, 52, 236, 86, RED, 4) +
    path('M22,186 H378', LINE, 2.5) +
    lab(200, 218, 'quá dài dễ cản và nguội', 'too long adds drag, cools', RED),
    252
  );

  var figVerticalH = card(
    stove(94, 184, 50, 34, true) +
    chimney(94, 150, 44, 24, PIPE, HOT) +
    path('M138,44 H148 M143,44 V150 M138,150 H148', BLUE, 2.5) +
    same(168, 104, 'h', BLUE, 24) +
    path('M14,184 H190', LINE, 2.5) +
    stove(254, 184, 50, 34, true) +
    path('M254,150 V132 H372', PIPE, 18, ' stroke-linejoin="miter"') +
    path('M254,150 V132 H372', '#cbd5e1', 10, ' stroke-linejoin="miter"') +
    path('M210,184 H386', LINE, 2.5) +
    path('M200,14 V190', '#cbd5e1', 2) +
    lab(100, 218, 'ống đứng', 'vertical', GREEN) +
    lab(300, 218, 'ống ngang', 'horizontal', RED),
    252
  );

  /* ---------- learning chain 3: above roof ridge, Hoang Cam stove, airy room ---------- */
  var figRoofClear = card(
    rect(96, 122, 208, 62, WALL, LINE, 2, 2) +
    poly('82,122 200,76 318,122', ROOF, INK, 2) +
    chimney(240, 122, 38, 24, PIPE, HOT) +
    smokePuff(240, 38, 0.95) +
    go(32, 48, 122, 48, BLUE, 4) + go(284, 48, 368, 48, BLUE, 4) +
    path('M18,184 H382', LINE, 2.5) +
    lab(200, 218, 'đầu ống vượt trên nóc mái', 'outlet above the roof ridge', GREEN),
    252
  );

  var figHoangCam = card(
    /* underground soil cross-section */
    poly('18,116 330,94 382,94 382,184 18,184', '#d6b48c', EARTH, 2) +
    /* firepit + smoke chamber + gently sloping trench */
    rect(46, 126, 44, 42, '#475569', INK, 2, 4) +
    flame(68, 162, 0.9) +
    rect(108, 122, 40, 40, '#64748b', INK, 2, 4) +
    path('M90,144 H108', '#475569', 10) +
    path('M148,136 L332,110', '#475569', 14, ' stroke-linecap="round"') +
    path('M148,136 L332,110', '#cbd5e1', 7, ' stroke-linecap="round"') +
    /* leaves & damp earth cover on top */
    path('M148,104 Q194,94 240,98 Q286,90 328,94', LEAF, 6, ' stroke-linecap="round"') +
    /* thin low mist exiting */
    dot(346, 98, 5, '#e2e8f0', SMOKE) + dot(362, 96, 5, '#f1f5f9', SMOKE) + dot(374, 98, 4, '#f1f5f9', SMOKE) +
    lab(200, 218, 'rãnh dài phủ lá, đất ẩm', 'long covered trench', EARTH),
    252
  );

  var figAirRoom = card(
    rect(46, 52, 274, 132, '#f8fafc', LINE, 2, 4) +
    /* open window on left */
    rect(44, 94, 8, 50, '#bae6fd', BLUE, 2, 0) +
    go(16, 120, 92, 120, BLUE, 5) +
    stove(234, 184, 58, 38, true) +
    chimney(234, 146, 22, 24, PIPE, HOT) +
    checkMark(358, 56) +
    path('M18,184 H382', LINE, 2.5) +
    lab(200, 218, 'phòng thoáng, có lối gió', 'airy room with open flow', GREEN),
    252
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    rect(24, 94, 136, 44, WALL, LINE, 2, 2) +
    poly('16,94 92,62 168,94', ROOF, INK, 2) +
    chimney(114, 94, 28, 20, PIPE, HOT) +
    checkMark(168, 34) +
    rect(224, 52, 126, 86, '#f8fafc', LINE, 2, 3) +
    rect(222, 82, 8, 34, '#bae6fd', BLUE, 2, 0) +
    go(208, 98, 260, 98, BLUE, 4) +
    stove(308, 138, 44, 28, true) +
    chimney(308, 110, 26, 18, PIPE, HOT) +
    checkMark(368, 34) +
    path('M14,138 H186 M214,138 H386', LINE, 2) +
    path('M200,14 V266', '#cbd5e1', 2) +
    lab(100, 176, 'cột khí nhẹ', 'light column', ORANGE) +
    lab(300, 176, 'phòng thoáng', 'open airflow', BLUE) +
    lab(100, 228, 'vượt nóc mái', 'above ridge', GREEN) +
    lab(300, 228, 'báo người lớn', 'alert adults', GREEN),
    274
  );

  /* ---------- question figures (NO answers revealed!) ---------- */
  /* figC1: both pipes drawn neutral grey so colour never gives away the warming-up cause */
  var figC1 = card(
    stove(94, 184, 52, 36, true) +
    chimney(94, 148, 56, 24, PIPE, '#cbd5e1') +
    dot(54, 158, 6, '#cbd5e1', SMOKE) + dot(40, 150, 7, '#e2e8f0', SMOKE) + dot(30, 140, 6, '#f1f5f9', SMOKE) +
    path('M14,184 H190', LINE, 2.5) +
    stove(282, 184, 52, 36, true) +
    chimney(282, 148, 56, 24, PIPE, '#cbd5e1') +
    smokePuff(282, 56, 1.0) +
    same(354, 98, '?', RED, 36) +
    path('M210,184 H386', LINE, 2.5) +
    path('M200,14 V190', '#cbd5e1', 2) +
    lab(100, 218, 'vừa nhóm', 'just lit', INK) +
    lab(300, 218, 'vài phút sau', 'minutes later', INK),
    252
  );

  /* figC2: 4 neutral chimney outlets A, B, C, D around a sloped-roof house */
  var figC2 = card(
    /* taller neighbour wall on left */
    rect(18, 30, 56, 154, '#cbd5e1', LINE, 2, 2) +
    /* main house + sloped roof with eaves on right */
    rect(92, 126, 184, 58, WALL, LINE, 2, 2) +
    poly('82,126 184,82 300,126', ROOF, INK, 2) +
    /* A: low beside tall neighbour wall */
    chimney(108, 126, 94, 18, PIPE, PIPE_BG) +
    same(108, 74, 'A', INK, 22) +
    /* B: exiting low right beneath right eaves */
    path('M276,142 H296', PIPE, 12) +
    same(326, 146, 'B', INK, 22) +
    /* C: straight up above roof ridge */
    chimney(196, 126, 40, 18, PIPE, PIPE_BG) +
    same(224, 52, 'C', INK, 22) +
    /* D: long horizontal pipe out to garden */
    path('M276,170 H352', PIPE, 12) +
    same(374, 174, 'D', INK, 22) +
    path('M14,184 H386', LINE, 2.5) +
    lab(200, 218, 'chọn vị trí đầu ống', 'choose the pipe outlet', INK),
    252
  );

  /* figP1 (connect): two equal 5 m columns X (12 N/m³) and Y (9 N/m³) */
  var figP1 = card(
    rect(56, 38, 68, 134, COOL, BLUE, 2, 6, ' class="col" data-h="134"') +
    same(90, 114, 'X', BLUE, 26) +
    rect(276, 38, 68, 134, HOT, ORANGE, 2, 6, ' class="col" data-h="134"') +
    same(310, 114, 'Y', ORANGE, 26) +
    path('M156,38 H168 M162,38 V172 M156,172 H168', LINE, 2.5) +
    same(210, 114, '5 m', INK, 22) +
    path('M20,176 H380', LINE, 2) +
    same(90, 220, '12 N/m³', BLUE, 22) +
    same(310, 220, '9 N/m³', ORANGE, 22),
    248
  );

  /* figP2 (find-error): short, very wide chimney + ? */
  var figP2 = card(
    stove(174, 188, 96, 42, true) +
    chimney(174, 146, 92, 82, PIPE, HOT) +
    path('M18,188 H382', LINE, 2.5) +
    same(324, 96, '?', RED, 38),
    220
  );

  /* figP3 (what-if): winter morning vs hot summer noon */
  var figP3 = card(
    rect(14, 14, 176, 170, '#e0f2fe', null, 0, 8) +
    snowflake(42, 42, 8) + snowflake(152, 46, 8) +
    stove(94, 184, 52, 36, true) +
    chimney(94, 148, 66, 24, PIPE, HOT) +
    go(156, 138, 156, 82, BLUE, 5) +
    path('M14,184 H190', LINE, 2.5) +
    rect(210, 14, 176, 170, '#fef9c3', null, 0, 8) +
    dot(242, 44, 14, '#facc15', ORANGE) +
    stove(286, 184, 52, 36, true) +
    chimney(286, 148, 66, 24, PIPE, HOT) +
    same(356, 108, '?', RED, 36) +
    path('M210,184 H386', LINE, 2.5) +
    path('M200,14 V190', '#cbd5e1', 2) +
    lab(100, 218, 'hôm rét đậm', 'very cold day', BLUE) +
    lab(300, 218, 'hôm rất nóng', 'very hot day', ORANGE),
    252
  );

  /* figP4 (numeric): d_out = 12 N/m³, d_in = 8 N/m³, need 18 Pa, h = ? */
  var figP4 = card(
    stove(188, 184, 58, 38, true) +
    chimney(188, 146, 36, 28, PIPE, HOT) +
    path('M136,36 H148 M142,36 V146 M136,146 H148', RED, 2.5) +
    same(78, 100, 'h = ?', RED, 24) +
    same(312, 68, '12 N/m³', BLUE, 22) +
    same(312, 114, '8 N/m³', ORANGE, 22) +
    same(312, 160, '18 Pa', GREEN, 22) +
    path('M18,184 H382', LINE, 2.5) +
    lab(200, 218, 'tìm chiều cao h', 'find height h', INK),
    252
  );

  /* figP5 (order): 4 numbered boxes */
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

  /* figP6 (4-chimney comparison table; all solid cell rects drawn before text) */
  var figP6 = (function () {
    var rows = [
      ['A', '8 m', '10 N/m³'],
      ['B', '6 m', '8 N/m³'],
      ['C', '4 m', '7 N/m³'],
      ['D', '5 m', '10 N/m³']
    ];
    var bg = rect(12, 14, 104, 54, '#e2e8f0', LINE, 2, 6) +
      rect(120, 14, 112, 54, '#e2e8f0', LINE, 2, 6) +
      rect(236, 14, 152, 54, '#e2e8f0', LINE, 2, 6);
    var tx = lab(64, 35, 'Ống', 'Pipe', INK) +
      same(176, 48, 'h (m)', BLUE, 22) +
      lab(312, 35, 'd trong', 'd in', ORANGE);
    rows.forEach(function (r, i) {
      var y = 72 + i * 48, fill = i % 2 ? '#ffffff' : '#f1f5f9';
      bg += rect(12, y, 104, 44, fill, '#94a3b8', 1.5, 6) +
        rect(120, y, 112, 44, fill, '#94a3b8', 1.5, 6) +
        rect(236, y, 152, 44, fill, '#94a3b8', 1.5, 6);
      tx += same(64, y + 30, r[0], INK, 22) +
        same(176, y + 30, r[1], BLUE, 22) +
        same(312, y + 30, r[2], ORANGE, 22);
    });
    return card(bg + tx, 274);
  })();

  /* figA1 (Hoang Cam stove): covered trench + low mist + ? */
  var figA1 = card(
    poly('18,122 310,98 382,98 382,184 18,184', '#d6b48c', EARTH, 2) +
    rect(44, 130, 42, 40, '#475569', INK, 2, 4) +
    flame(65, 164, 0.85) +
    rect(104, 126, 38, 38, '#64748b', INK, 2, 4) +
    path('M86,146 H104', '#475569', 10) +
    path('M142,140 L312,114', '#475569', 14, ' stroke-linecap="round"') +
    path('M142,140 L312,114', '#cbd5e1', 7, ' stroke-linecap="round"') +
    path('M142,108 Q186,98 228,102 Q272,94 310,98', LEAF, 6, ' stroke-linecap="round"') +
    dot(334, 102, 5, '#e2e8f0', SMOKE) + dot(352, 100, 5, '#f1f5f9', SMOKE) + dot(370, 102, 4, '#f1f5f9', SMOKE) +
    same(354, 66, '?', RED, 36) +
    lab(200, 218, 'khói lan sát đất', 'smoke drifts low', INK),
    252
  );

  /* figA2 (range hood + closed room -> smoke backing in) */
  var figA2 = card(
    rect(24, 34, 352, 150, '#f8fafc', LINE, 2.5, 4) +
    /* shut door on left */
    rect(38, 106, 36, 78, '#cbd5e1', LINE, 2, 2) +
    crossMark(56, 144) +
    /* range hood blowing air out */
    poly('104,76 122,52 162,52 180,76', '#475569', INK, 2) +
    go(142, 50, 142, 12, BLUE, 5) +
    /* wood stove + backdraft arrow down chimney */
    stove(260, 184, 58, 38, true) +
    chimney(260, 146, 20, 24, PIPE, '#cbd5e1') +
    go(260, 56, 260, 124, RED, 5) +
    dot(216, 158, 6, '#cbd5e1', SMOKE) + dot(200, 150, 7, '#e2e8f0', SMOKE) +
    same(342, 94, '?', RED, 36) +
    lab(200, 218, 'phòng kín, quạt hút mạnh', 'shut room, strong fan', RED),
    252
  );

  /* figA3 (uncle plans to cut chimney short below roof ridge) */
  var figA3 = card(
    rect(68, 126, 214, 66, WALL, LINE, 2, 2) +
    poly('56,126 175,78 294,126', ROOF, INK, 2) +
    chimney(206, 126, 30, 24, PIPE, HOT) +
    /* dashed cut line below ridge y = 78 */
    path('M178,94 H254', RED, 3.5, ' stroke-dasharray="6 5" class="cutline"') +
    same(344, 88, '?', RED, 38) +
    path('M18,192 H382', LINE, 2.5),
    220
  );

  var altColumns = q('Hai cột khí cùng chiều cao h. Cột khí mát bên trái có mũi tên đè xuống dài hơn cột khí nóng bên phải.',
    'Two air columns of equal height h. The cool air column on the left has a longer downward arrow than the hot gas column on the right.');
  var altFormula = q('Ống khói thẳng đứng cao h, bên ngoài ghi d ngoài, bên trong ghi d trong, bên dưới ghi công thức (d ngoài trừ d trong) nhân h.',
    'A vertical chimney of height h, labelled d out outside and d in inside, with (d out − d in) · h below.');
  var altTwoFactors = q('Bên trái là ống thấp, khí ít nóng có mũi tên đẩy lên ngắn. Bên phải là ống cao, khí nóng có mũi tên đẩy lên dài.',
    'On the left, a short cool chimney has a short upward arrow. On the right, a tall hot chimney has a long upward arrow.');
  var altAirRoom = q('Gian bếp có cửa sổ mở cho mũi tên khí mát đi vào, bếp củi thoát khói lên ống và có dấu tích xanh.',
    'A kitchen with an open window letting blue cool air enter, a wood stove exhausting up the chimney and a green check mark.');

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
    id: 'p8-chimney',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng áp suất và truyền nhiệt. Không có quạt, sao ống khói đưa được khói lên cao?',
      'An extension of pressure and heat transfer. With no fan inside, how does a chimney carry smoke up?'),
    terms: [
      q('ống khói', 'chimney (flue)'),
      q('cột khí', 'air column'),
      q('độ chênh áp suất', 'pressure difference'),
      q('sức hút ống khói', 'chimney draft'),
      q('bếp Hoàng Cầm', 'Hoang Cam stove')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Tí Tìm Tòi', verified: '2026-12-27', title: q('Bếp Hoàng Cầm giấu khói bằng cách nào?', 'How did the Hoang Cam stove hide its smoke? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=xACf_SRakAY' },
      { kind: 'video', lang: 'en', source: 'How the World Really Works', verified: '2026-12-27', title: q('Vì sao khói đi lên ống khói? (tiếng Anh)', 'Why Does Smoke Go Up a Chimney?'), url: 'https://www.youtube.com/watch?v=s35jq3bs0uQ' }
    ],
    steps: {
      hook: {
        scenario: q('Bác Hai vừa xây xong một bếp củi có ống khói cao thẳng đứng, bên trong rỗng hoàn toàn và không lắp quạt điện nào. Lúc bếp đã cháy đều, ngoài trời lặng gió, lá cờ cạnh nhà rủ thẳng đứng.',
          'Uncle Hai just built a wood stove with a tall straight chimney, completely empty inside with no electric fan. When the fire burns steadily, the air outside is dead calm and a flag hangs straight down.'),
        prompt: q('Trời lặng gió như vậy, khói trong bếp sẽ đi thế nào?',
          'With no wind blowing outside, how will the smoke move?'),
        figure: {
          svg: figHook,
          alt: q('Ngôi nhà có bếp củi đang cháy với ống khói thẳng đứng trên mái, lá cờ cạnh nhà rủ yên vì lặng gió và dấu hỏi ở đầu ống.',
            'A house with a lit wood stove and straight chimney above the roof, a still flag showing calm air and a question mark at the top.')
        },
        options: [
          { text: q('Đứng yên trong bếp vì không có gió trên mái hút lên', 'Stays inside because no roof wind is sucking it up') },
          { text: q('Vẫn bay thẳng lên cao thoát ra đầu ống khói', 'Still rises straight up and exits the chimney top') },
          { text: q('Bị không khí trên mái đè ngược hết xuống nền bếp', 'Gets pushed all the way down onto the kitchen floor') }
        ],
        answer: 1,
        reveal: q('Khói vẫn bay thẳng lên và thoát ra đầu ống, dù trời lặng gió. Lửa làm khí trong ống nóng lên, nở ra và nhẹ hơn không khí mát bên ngoài. Nhờ vậy dòng khí tự đẩy khói lên suốt chiều cao ống mà không cần quạt hay gió.',
          'Smoke still rises straight up and out the top even in dead calm. The fire heats and expands gas inside the pipe, making it lighter than cool outside air. Airflow pushes smoke up the pipe without any fan or wind.')
      },
      explore: {
        intro: q('Hai trò nhỏ giúp con thử đổi từng yếu tố của ống khói. Các tình huống đều là giả sử. Con đoán trước rồi hình mới đổi, mỗi câu chỉ tính lần đoán đầu.',
          'Two short games let you change one chimney factor at a time. The situations are made up. Guess first before the picture updates; only your first guess of each case counts.'),
        widget: 'p8-chimney/lab',
        tasks: [
          { id: 'p8ch-t1', auto: true, text: q('Mở Khói đi thế nào? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How does smoke move? Get 4 cases right on the first guess.') },
          { id: 'p8ch-t2', auto: true, text: q('Mở Chọn cách sửa nào? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which fix works? Get 4 cases right on the first guess.') },
          { id: 'p8ch-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao một khe hở ở thân ống khói lại làm sức hút giảm đi?', 'Answer for yourself, then tick: why does a gap in the chimney wall weaken the draft?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Không có quạt, điều gì đẩy khói đi lên?', 'With no fan, what pushes smoke upward?'),
            items: [
              {
                svg: figHotAir,
                alt: q('Bên trái là khung khí mát có các chấm xanh dày đặc. Bên phải là khung khí nóng có các chấm cam thưa hơn.',
                  'On the left, a cool-air box holds tightly packed blue dots. On the right, a hot-gas box holds spread-out orange dots.'),
                text: q('Lửa làm khí trong ống nóng lên và nở ra. Trọng lượng riêng của nó nhỏ hơn không khí mát ngoài trời.',
                  'The fire heats and expands gas inside the pipe. Its specific weight becomes smaller than cool outside air.')
              },
              {
                svg: figColumns,
                alt: altColumns,
                text: q('Cột khí nóng cao h đè xuống chân ống nhẹ hơn cột không khí mát cùng chiều cao bên ngoài.',
                  'A hot gas column of height h presses less at the base than an equal cool air column outside.')
              },
              {
                svg: figPushIn,
                alt: q('Mũi tên xanh của không khí mát tràn vào cửa dưới bếp củi, đẩy dòng khí nóng và khói đi thẳng lên đầu ống.',
                  'A blue cool-air arrow enters the stove bottom and drives hot gas and smoke straight up the chimney.'),
                text: q('Áp suất ở chân ống nhỏ hơn bên ngoài, nên không khí mát tràn qua cửa bếp đẩy khói lên.',
                  'Base pressure is lower than outside, so cool air pushes in through the stove opening and drives smoke up.')
              },
              {
                svg: figFormula,
                alt: altFormula,
                text: q('Coi khí nóng đều và bỏ qua ma sát, độ chênh áp suất bằng (d ngoài − d trong) · h.',
                  'Assuming uniform gas heat and no drag, the pressure difference equals (d out − d in) · h.')
              }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Ống khói tự “hút” khói lên một mình? Không hẳn. Thật ra không khí mát ngoài trời nặng hơn mới đẩy vào cửa bếp và đẩy khói lên.',
              'Does a chimney suck smoke up on its own? Not really. Heavier cool outside air pushes in through the stove and drives smoke upward.')
          },
          {
            type: 'callout', kind: 'model',
            text: q('Số trọng lượng riêng trong bài là giả sử, gần với không khí thường khoảng 12 N/m³. Phép tính coi khí nóng đều và bỏ qua ma sát.',
              'Specific weights here are made up, near normal air at about 12 N/m³. Sums assume uniform gas temperature and ignore friction.')
          },
          {
            type: 'check',
            question: mc('p8ch-c1', 'predict',
              q('Sáng sớm vừa nhóm bếp củi, khói tràn ra ngoài cửa bếp. Vài phút sau, củi và trời lặng gió vẫn y như cũ, khói lại hút gọn lên ống. Vì sao?',
                'Just after lighting a wood stove at dawn, smoke spills out the opening. Minutes later, with the same fire and calm air, smoke clears cleanly up the pipe. Why?'),
              [
                [q('Luồng gió nhẹ trên mái vừa nổi lên nên kéo mạnh cột khói ra khỏi ống', 'A light breeze across the roof just started pulling smoke out the top'),
                  q('Đề đã nêu trời lặng gió vẫn y như cũ. Thứ gì bên trong ống vừa đổi sau vài phút đốt lửa?', 'The air stayed calm as before. What inside the chimney changed after a few minutes of fire?')],
                [q('Mới nhóm, khí trong ống còn nguội; lát sau nóng lên mới hút mạnh', 'At first gas in the pipe was cool; once warm, the draft grew strong'),
                  q('Lúc mới đốt ống còn lạnh nên chênh áp suất nhỏ; khi khí nóng lên, sức hút mới mạnh.', 'A cold pipe gives little pressure difference; once the column warms up, draft grows strong.'), true],
                [q('Lúc đầu khói chứa nhiều nước nặng nên chưa tự bay lên nổi', 'At first smoke held heavy water drops and could not rise yet'),
                  q('Củi cháy vẫn y như cũ, sao chỉ vài phút sau khói lại bay gọn lên ống?', 'The wood fire stayed the same, so why did smoke suddenly rise cleanly minutes later?')]
              ],
              q('Khi vừa châm lửa, cả thân ống lẫn không khí bên trong có nhiệt độ gần bằng ngoài trời nên cột khí chưa đủ nhẹ để đẩy khói lên. Đợi một lát cho lòng ống ấm đều, khói mới thoát gọn lên trên.',
                'Right at ignition, the pipe walls and air inside match outside temperature, so the column is not yet light enough to push smoke up. Once the flue warms evenly, smoke clears cleanly.'),
              {
                svg: figC1,
                alt: q('Bên trái là bếp vừa nhóm có khói tràn ra cửa bếp. Bên phải là vài phút sau có khói bay thẳng lên đầu ống kèm dấu hỏi.',
                  'On the left, a newly lit stove spills smoke from its door. On the right, minutes later, smoke rises cleanly out the top with a question mark.')
              })
          },
          {
            type: 'chain',
            title: q('Chiều cao, độ nóng và giới hạn của ống khói', 'Height, heat, and chimney limits'),
            items: [
              {
                svg: figTwoFactors,
                alt: altTwoFactors,
                text: q('Ống càng cao, khí trong càng nóng so với ngoài trời thì hút càng mạnh.',
                  'A taller pipe and hotter gas compared with outside air produce a stronger draft.')
              },
              {
                svg: figTooTall,
                alt: q('Ống khói rất cao có khí đổi dần từ cam đậm ở dưới sang xám nguội ở đỉnh, kèm hai mũi tên đỏ chỉ lực cản.',
                  'A very tall chimney whose gas cools from bright orange at the base to grey at the top, with red drag arrows along the walls.'),
                text: q('Nhưng ống không phải cứ cao mãi là tốt. Ống quá dài cản dòng khí nhiều hơn và làm khí nguội.',
                  'Yet taller is not always better. A very long pipe adds more friction and lets the gas cool down.')
              }
            ]
          },
          {
            type: 'check',
            question: mc('p8ch-c2', 'real-world',
              q('Gia đình định thuê thợ lắp ống khói bếp củi cho nhà mái dốc. Trong bốn cách đặt đầu ống A, B, C, D ở hình, cách nào giúp khói thoát đều nhất?',
                'A family hires a worker to fit a wood-stove chimney on a sloped-roof house. Among outlets A, B, C and D shown, which one lets smoke clear most steadily?'),
              [
                [q('A: thấp dưới nóc, áp sát tường cao nhà bên', 'A: below the ridge, right against a taller neighbour wall'),
                  q('Gió thổi qua bức tường cao nhà bên có thể xoáy quẩn và thổi ngược xuống miệng ống thấp.', 'Wind hitting the taller wall next door can swirl down and blow back into a low outlet.')],
                [q('B: chui ra thấp ngay dưới mép mái hiên', 'B: exiting low right beneath the overhanging roof eaves'),
                  q('Đầu ống vừa thấp nên cột khí ngắn, lại bị mái hiên chắn ngay phía trên.', 'The outlet is both too low for a tall column and blocked right above by the eaves.')],
                [q('C: vươn thẳng đứng, nhô cao hơn nóc mái', 'C: rising straight up, clearly higher than the roof ridge'),
                  q('Ống thẳng đủ cao để tạo độ chênh áp suất tốt, lại tránh gió xoáy quẩn quanh mái.', 'A straight pipe above the ridge gives strong height h and stays clear of roof wind eddies.'), true],
                [q('D: kéo ống nằm ngang dài ra ngoài vườn', 'D: running horizontally all the way out to the back garden'),
                  q('Đoạn ống nằm ngang không tăng chiều cao thẳng đứng h mà chỉ tăng cản và làm khí nguội.', 'A horizontal run adds no vertical height h; it only adds drag and cools the gas.')]
              ],
              q('Khuyến nghị xây dựng thường đặt đầu ống cao hơn mái bằng ít nhất 0,9 m và cao hơn nóc mái hay vật chắn trong vòng 3 m ít nhất 0,6 m. Nhờ đó cột khí đủ dài và gió trên mái không quẩn ngược xuống ống.',
                'Building guides place the outlet at least 0.9 m above a flat roof and at least 0.6 m above the ridge or any obstacle within 3 m. That keeps the hot column tall and clear of downward roof eddies.'),
              {
                svg: figC2,
                alt: q('Nhà mái dốc có tường nhà bên cao hơn ở phía trái. Bốn vị trí đầu ống: A thấp sát tường cao, B dưới mái hiên, C thẳng đứng vượt nóc mái, D nằm ngang ra vườn.',
                  'A sloped-roof house with a taller neighbour wall on the left. Four outlets: A low by the tall wall, B under eaves, C straight above the ridge, D horizontal to the garden.')
              })
          },
          {
            type: 'chain',
            title: q('Đầu ống trên mái, bếp Hoàng Cầm và gian bếp thoáng', 'Roof outlets, Hoang Cam stove and airy kitchens'),
            items: [
              {
                svg: figRoofClear,
                alt: q('Đầu ống khói vươn thẳng vượt trên nóc mái dốc, mũi tên gió thổi êm ngang phía trên không tạt vào ống.',
                  'A chimney outlet rising above a sloped roof ridge, with wind arrows flowing smoothly overhead without dipping in.'),
                text: q('Đầu ống khói đặt cao hơn nóc mái giúp tránh gió xoáy thổi ngược khói vào bếp.',
                  'Placing the outlet above the roof ridge keeps swirling wind eddies from pushing smoke back down.')
              },
              {
                svg: figVerticalH,
                alt: q('Bên trái là ống đứng cao h. Bên phải là ống kéo nằm ngang dài mà độ cao thẳng đứng rất nhỏ.',
                  'On the left, a vertical chimney with height h. On the right, a long horizontal pipe with very little vertical rise.'),
                text: q('Chiều cao h đo thẳng đứng. Ống nằm ngang không tăng h, chỉ thêm ma sát và làm khí mau nguội.',
                  'Height h is vertical. A horizontal run adds no h; it only adds friction and cools the gas.')
              },
              {
                svg: figHoangCam,
                alt: q('Mặt cắt bếp Hoàng Cầm: lò lửa nối hầm khói rồi đi theo rãnh dài phủ cành lá, đất ẩm ra làn khói mỏng.',
                  'Cross-section of a Hoang Cam stove: firepit and smoke chamber feeding a long covered trench with thin mist exiting.'),
                text: q('Người nuôi quân xưa nghĩ ra bếp Hoàng Cầm, dẫn khói qua hầm và rãnh dài phủ cành lá, đất ẩm.',
                  'Army cooks invented the Hoang Cam stove, guiding smoke through a chamber and long covered soil trenches.')
              },
              {
                svg: figAirRoom,
                alt: altAirRoom,
                text: q('Khi đun bếp, không khí ngoài phải vào được trong phòng thì khói mới lên đều.',
                  'While a stove burns, outside air must be able to enter the room for smoke to rise steadily.')
              }
            ]
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Không đốt than, củi trong phòng kín vì sinh khí độc không màu, không mùi. Khói vào phòng thì mở cửa, ra ngoài, gọi người lớn.',
              'Never burn charcoal or wood in a closed room because it releases colourless, odourless toxic gas. If smoke enters, open doors, step outside and call an adult.')
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummary,
          alt: q('Bên trái là ống khói thẳng đứng vượt nóc mái với cột khí nhẹ. Bên phải là gian bếp thoáng gió và nhắc báo người lớn.',
            'On the left, a vertical chimney above the ridge with a light column. On the right, an airy room and alerting adults.')
        },
        keyPoints: [
          { svg: figColumns, alt: altColumns, text: q('Cột khí nóng nhẹ hơn đè xuống chân ống ít hơn cột khí mát.', 'A lighter hot column presses less at the base than cool air.') },
          { svg: figFormula, alt: altFormula, text: q('Độ chênh áp suất bằng (d ngoài − d trong) · h.', 'The pressure difference equals (d out − d in) · h.') },
          { svg: figTwoFactors, alt: altTwoFactors, text: q('Ống đủ cao và khí trong đủ nóng thì khói lên đều.', 'Enough chimney height and gas heat keep smoke rising steadily.') },
          { svg: figAirRoom, alt: altAirRoom, text: q('Phòng đun bếp phải thoáng gió, không đốt than củi phòng kín.', 'Keep stove rooms airy; never burn charcoal or wood indoors.') }
        ],
        links: [
          { lesson: 'p8-heat-transfer', note: q('Bài này mở rộng bài Sự truyền nhiệt. Khí nóng bay lên trong ống khói là một dòng đối lưu rõ rệt.', 'This extends Heat transfer. Rising hot gas in a lit chimney is convection in action.') },
          { lesson: 'p8-pressure', note: q('Từ bài Áp suất, cột khí mát ngoài trời đè xuống chân ống mạnh hơn cột khí nóng, tạo độ chênh đẩy khói lên.', 'From Pressure, cool outside air presses harder at the base than hot gas, creating a difference that drives smoke up.') },
          { lesson: 'p8-buoyancy', note: q('Giống bài Lực đẩy Archimedes, khí nóng nở ra có trọng lượng riêng nhỏ hơn không khí mát xung quanh nên bị đẩy lên.', 'Like Archimedes’ buoyant force, hot gas expands to lower specific weight than surrounding cool air and is pushed upward.') }
        ]
      },
      practice: {
        questions: [
          mc('p8ch-p1', 'connect',
            q('Nhớ lại bài Áp suất. Giả sử hai cột khí cùng cao 5 m: X có d = 12 N/m³, Y trong ống có d = 9 N/m³. So với X, áp suất ở đáy cột Y thế nào?',
              'Recall Pressure. Suppose two air columns are both 5 m tall: X has d = 12 N/m³, Y in the pipe has d = 9 N/m³. Compared with X, what is the pressure under Y?'),
            [
              [q('Kém X 15 Pa, vì cột Y nhẹ hơn', '15 Pa less than X, as column Y is lighter'),
                q('Đáy cột X chịu 60 Pa, đáy cột Y chịu 45 Pa, nên đáy Y kém X 15 Pa.', 'Column X presses with 60 Pa and Y with 45 Pa, so Y is 15 Pa less than X.'), true],
              [q('Hơn X 15 Pa, vì khí nóng nở ra đẩy mạnh', '15 Pa more than X, as expanding hot gas pushes hard'),
                q('Cùng chiều cao 5 m, khí nóng nở ra loãng hơn nên cột Y đè xuống đáy nặng hơn hay nhẹ hơn X?', 'At the same 5 m height, expanded hot gas is less dense, so does column Y press harder or lighter than X?')],
              [q('Kém X 3 Pa, vì chỉ cần lấy 12 − 9', '3 Pa less than X, just from 12 − 9'),
                q('3 N/m³ mới là chênh lệch cho mỗi 1 m chiều cao. Hai cột khí này cao mấy mét?', '3 N/m³ is only the difference per 1 m of height. How tall are both columns here?')],
              [q('Bằng X, vì hai cột cùng cao 5 m', 'Equal to X, as both columns are 5 m tall'),
                q('Cùng chiều cao 5 m, nhưng một cột nước và một cột dầu có đè xuống đáy mạnh bằng nhau không?', 'At the same 5 m height, do a water column and an oil column press equally hard at the bottom?')]
            ],
            q('Theo p = d · h, đáy cột X chịu 12 · 5 = 60 Pa còn đáy cột Y chịu 9 · 5 = 45 Pa. Vậy đáy cột Y kém đáy cột X 60 − 45 = 15 Pa.',
              'By p = d · h, column X exerts 12 · 5 = 60 Pa at the base while Y exerts 9 · 5 = 45 Pa. So column Y is 60 − 45 = 15 Pa less than X.'),
            {
              svg: figP1,
              alt: q('Hai cột khí cùng cao 5 m: cột X bên trái màu xanh có d = 12 N/m³, cột Y bên phải màu cam có d = 9 N/m³.',
                'Two 5 m air columns: blue column X on the left with d = 12 N/m³, orange column Y on the right with d = 9 N/m³.')
            }),
          mc('p8ch-p2', 'find-error',
            q('Tuấn nói: “Muốn ống khói hút mạnh hơn thì chỉ cần làm ống thật to, rộng miệng cho chứa nhiều khói, không cần xây cao.” Tuấn nhầm ở đâu?',
              'Tuan says: “To pull smoke harder, just make the chimney very wide so it holds more smoke, with no need for height.” Where is Tuan wrong?'),
            [
              [q('Ống rộng miệng thì khói không còn bay lên được nữa', 'A wider chimney stops smoke from rising at all'),
                q('Khí nóng trong ống rộng vẫn nhẹ hơn không khí ngoài. Nó có ngừng bay lên hẳn không?', 'Hot gas in a wide pipe is still lighter than cool air. Does it stop rising altogether?')],
              [q('Ống càng hẹp nhỏ thì độ chênh áp suất dưới chân ống càng lớn', 'A much narrower pipe always makes base pressure difference bigger'),
                q('Trong công thức (d ngoài − d trong) · h có bề rộng ống không, hay ống quá hẹp còn tăng ma sát?', 'Does pipe width appear in (d out − d in) · h, or does a very narrow pipe add friction?')],
              [q('Làm ống to lên sẽ khiến khí bên trong tự nặng hơn', 'Making a pipe wider makes the hot gas heavier on its own'),
                q('Cùng một nhiệt độ, khí nóng trong ống rộng và ống hẹp có khác trọng lượng riêng không?', 'At the same temperature, does hot gas have a different specific weight in a wider pipe?')],
              [q('Độ chênh áp suất tuỳ chiều cao cột khí, không tuỳ độ rộng', 'Pressure difference depends on column height, not width'),
                q('Ống thấp dù rộng miệng vẫn chỉ cho cột khí ngắn nên độ chênh áp suất nhỏ.', 'A short wide pipe still holds a short column, keeping the pressure difference small.'), true]
            ],
            q('Độ chênh áp suất bằng (d ngoài − d trong) · h, chỉ phụ thuộc chiều cao thẳng đứng h và chênh lệch trọng lượng riêng. Bề rộng miệng ống không nằm trong công thức này.',
              'Pressure difference equals (d out − d in) · h, depending only on vertical height h and specific-weight difference. Chimney width does not appear in this formula.'),
            {
              svg: figP2,
              alt: q('Bếp củi đang cháy có ống khói rất rộng miệng nhưng ngắn, bên phải có dấu hỏi.',
                'A lit wood stove fitted with a very wide but short chimney, with a question mark on the right.')
            }),
          mc('p8ch-p3', 'what-if',
            q('Cùng một bếp củi và ống khói, đốt cùng lượng lửa như nhau. So với hôm trời rét đậm, vào hôm ngoài trời rất nóng thì ống khói hút thế nào?',
              'The same wood stove and chimney burn with the same fire. Compared with a very cold day, how does the chimney draft on a very hot day?'),
            [
              [q('Hút mạnh hơn vì ngoài trời nóng giúp ống khói ấm sẵn hơn', 'Pulls stronger because very hot air keeps the chimney pre-warmed'),
                q('Ngoài trời nóng làm không khí ngoài nở ra và nhẹ bớt đi. Cột khí ngoài có còn đè nặng bằng hôm rét không?', 'Hot weather expands outside air and makes it lighter. Does it still press as hard as on a cold day?')],
              [q('Hút y như cũ vì chiều cao ống và ngọn lửa không đổi', 'Just the same because chimney height and fire stay unchanged'),
                q('Sức hút chỉ phụ thuộc riêng khí trong ống hay phụ thuộc hiệu giữa ngoài trời và trong ống?', 'Does draft depend on inside gas alone, or on the gap between outside and inside air?')],
              [q('Hút yếu hơn vì không khí ngoài nhẹ hơn, giảm độ chênh', 'Weaker because warmer outside air is lighter, cutting the gap'),
                q('Trời nóng làm d ngoài giảm gần với d trong hơn nên độ chênh áp suất nhỏ đi.', 'Hot outside air lowers d out closer to d in, shrinking the pressure difference.'), true]
            ],
            q('Vào hôm rất nóng, không khí ngoài trời giãn nở mạnh hơn nên cột khí ngoài đè xuống chân ống nhẹ hơn hôm rét đậm. Vì thế lực đẩy vào cửa bếp yếu đi và khói lên chậm hơn.',
              'On a very hot day, outside air expands more, so the outer column presses less at the base than on a cold day. The push into the stove weakens and smoke rises slower.'),
            {
              svg: figP3,
              alt: q('Bên trái là hôm rét đậm có bông tuyết và mũi tên khói lên mạnh. Bên phải là hôm rất nóng có Mặt Trời và dấu hỏi cạnh ống khói.',
                'On the left, a very cold day with snowflakes and a strong upward arrow. On the right, a very hot day with the sun and a question mark by the chimney.')
            }),
          {
            id: 'p8ch-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử không khí ngoài có d = 12 N/m³, khí nóng đều trong ống có d = 8 N/m³ (bỏ qua ma sát). Bếp cần độ chênh áp suất ít nhất 18 Pa. Ống phải cao ít nhất mấy mét?',
              'Suppose outside air has d = 12 N/m³ and uniform hot gas inside has d = 8 N/m³ (ignore drag). The stove needs at least 18 Pa of pressure difference. At least how many metres tall must the chimney be?'),
            figure: {
              svg: figP4,
              alt: q('Ống khói đang đốt có chiều cao h ghi dấu hỏi, bên phải ghi 12 N/m³, 8 N/m³ và 18 Pa.',
                'A lit chimney with height marked h = ?, and 12 N/m³, 8 N/m³ and 18 Pa listed on the right.')
            },
            answer: 4.5, tolerance: 0, unit: q('m', 'm'),
            commonErrors: [
              { value: 1.5, feedback: q('Con lấy 18 chia cho 12 N/m³ rồi. Khí trong ống cũng đè xuống chân ống, nên con cần hiệu hai trọng lượng riêng.', 'You divided 18 by 12 N/m³. Gas inside also presses down, so use the difference of the two specific weights.') },
              { value: 2.25, feedback: q('Con lấy 18 chia cho 8 N/m³ rồi. Sức hút đến từ phần chênh lệch giữa ngoài trời và trong ống, không phải từ riêng khí nóng.', 'You divided 18 by 8 N/m³. Draft comes from the difference between outside and inside air, not hot gas alone.') },
              { value: 0.9, feedback: q('Con cộng 12 với 8 rồi mới chia. Hai cột khí đè cạnh tranh nhau ở chân ống thì con cộng hay trừ?', 'You added 12 and 8 before dividing. Two columns press against each other at the base: add or subtract?') }
            ],
            wrongFeedback: q('Con tìm hiệu trọng lượng riêng giữa ngoài và trong ống trước, rồi lấy độ chênh áp suất cần có chia cho hiệu đó.', 'Find the specific-weight difference between outside and inside air first, then divide the required pressure difference by it.'),
            hint: q('Mỗi 1 m chiều cao ống tạo ra độ chênh áp suất bao nhiêu pascal?', 'How many pascals of pressure difference does each 1 m of chimney height create?'),
            explain: q('Hiệu trọng lượng riêng là 12 − 8 = 4 N/m³, nên mỗi mét chiều cao tạo độ chênh 4 Pa. Để đạt ít nhất 18 Pa, ống cần cao ít nhất 18 : 4 = 4,5 m.',
              'The specific-weight gap is 12 − 8 = 4 N/m³, giving 4 Pa per metre. To reach at least 18 Pa, the chimney must be at least 18 / 4 = 4.5 m tall.')
          },
          {
            id: 'p8ch-p5', type: 'order', kind: 'explain',
            prompt: q('Bếp củi mới được người lớn nhóm lửa, cửa lấy gió đang mở. Xếp bốn diễn biến sau theo đúng trình tự từ lúc lửa cháy tới khi khói thoát đều lên mái.',
              'An adult lights a wood stove with its air intake open. Put these four events in the right order from lighting the fire until smoke clears steadily.'),
            figure: {
              svg: figP5,
              alt: q('Bốn ô đánh số 1, 2, 3, 4 nối với nhau bằng mũi tên theo hàng ngang.',
                'Four boxes numbered 1, 2, 3, 4 joined by arrows in a row.')
            },
            items: [
              { text: q('Lửa làm khí trong ống nóng lên và nở ra', 'The fire heats the gas inside the chimney and makes it expand') },
              { text: q('Áp suất ở chân ống trở nên nhỏ hơn bên ngoài', 'Pressure at the chimney base drops below outside air pressure') },
              { text: q('Không khí mát tràn vào qua cửa bếp', 'Cool outside air pushes in through the stove opening') },
              { text: q('Khói thoát đều ra đầu ống trên mái', 'Smoke rises steadily out the top of the roof chimney') }
            ],
            wrongFeedback: q('Con lần theo nguyên nhân và kết quả: lửa làm đổi điều gì trước, điều đó đổi áp suất ở chân ống ra sao rồi mới đẩy được dòng khí?', 'Trace cause and effect: what does the fire change first, how does that alter base pressure, and what finally pushes smoke up?'),
            hint: q('Chưa có độ chênh áp suất ở chân ống thì không khí mát ngoài trời có tràn vào cửa bếp chưa?', 'Before a pressure difference forms at the base, can cool outside air push into the stove?'),
            explain: q('Lửa làm khí trong ống nóng nở ra, nhẹ hơn nên áp suất ở chân ống nhỏ hơn bên ngoài. Không khí mát ngoài trời tràn vào cửa bếp và đẩy khói thoát đều lên mái.',
              'The fire heats and expands gas inside so base pressure drops below outside air. Cool outside air pushes in through the stove opening and drives smoke steadily up out the roof top.')
          },
          mc('p8ch-p6', 'real-world',
            q('Bảng ghi chiều cao h và trọng lượng riêng khí nóng d trong của bốn ống khói (số giả sử, không khí ngoài d = 12 N/m³, bỏ qua ma sát). Ống nào tạo độ chênh áp suất lớn nhất?',
              'The table lists height h and hot-gas specific weight d in for four chimneys (made-up numbers, outside air d = 12 N/m³, ignore drag). Which chimney creates the largest pressure difference?'),
            [
              [q('Ống A, vì có chiều cao lớn nhất trong bốn ống', 'Chimney A, because it is the tallest of the four'),
                q('Ống A cao 8 m nhưng khí trong chỉ nhẹ hơn ngoài trời 2 N/m³. Con thử nhân hai yếu tố lại xem.', 'Chimney A is 8 m tall, yet inside gas is only 2 N/m³ lighter than outside. Multiply both factors.')],
              [q('Ống B, vì tích chênh lệch d và chiều cao lớn nhất', 'Chimney B, because its d gap times height is largest'),
                q('Ống B tạo độ chênh (12 − 8) · 6 = 24 Pa, lớn nhất cả bốn ống.', 'Chimney B creates (12 − 8) · 6 = 24 Pa, the largest of all four.'), true],
              [q('Ống C, vì khí nóng trong ống có d nhỏ nhất', 'Chimney C, because its hot gas has the lowest d'),
                q('Khí trong ống C nóng nhất, nhưng ống C chỉ cao 4 m. Con tính cả tích (d ngoài − d trong) · h xem.', 'Chimney C has the hottest gas, yet it is only 4 m tall. Compute (d out − d in) · h too.')],
              [q('Ống D, vì cả chiều cao lẫn nhiệt độ đều ở mức trung bình', 'Chimney D, because both height and gas heat are mid-range'),
                q('Ống D cao 5 m và chênh 2 N/m³, chỉ tạo 10 Pa, nhỏ nhất bảng đấy.', 'Chimney D is 5 m tall with a 2 N/m³ gap, giving only 10 Pa, the smallest in the table.')]
            ],
            q('Tính (12 − d trong) · h cho từng ống: A được 2 · 8 = 16 Pa; B được 4 · 6 = 24 Pa; C được 5 · 4 = 20 Pa; D được 2 · 5 = 10 Pa. Vậy ống B hút mạnh nhất dù không cao nhất cũng không nóng nhất.',
              'Compute (12 − d in) · h for each: A gives 2 · 8 = 16 Pa; B gives 4 · 6 = 24 Pa; C gives 5 · 4 = 20 Pa; D gives 2 · 5 = 10 Pa. Chimney B draws strongest though it is neither tallest nor hottest.'),
            {
              svg: figP6,
              alt: q('Bảng bốn ống khói: A cao 8 m và d trong 10 N/m³; B cao 6 m và 8 N/m³; C cao 4 m và 7 N/m³; D cao 5 m và 10 N/m³.',
                'Table of four chimneys: A is 8 m and 10 N/m³; B is 6 m and 8 N/m³; C is 4 m and 7 N/m³; D is 5 m and 10 N/m³.')
            })
        ]
      },
      apply: {
        intro: q('Ba tình huống ngoài đời liên quan tới dòng khói và an toàn gian bếp. Các tình huống và tên người đều là giả sử.',
          'Three real-life situations on smoke flow and kitchen safety. The situations and names are made up.'),
        questions: [
          mc('p8ch-a1', 'real-world',
            q('Ở bếp Hoàng Cầm, khói đi qua hầm và các rãnh dài phủ cành lá tươi, đất ẩm. Vì sao khói thoát ra cuối rãnh lại lan là là sát đất thay vì bốc thẳng thành cột cao?',
              'In a Hoang Cam stove, smoke travels through a chamber and long trenches covered with fresh leaves and damp soil. Why does smoke exiting the trenches drift low along the ground instead of rising in a tall column?'),
            [
              [q('Khói nguội và bị cản dọc rãnh nên nặng gần bằng không khí ngoài', 'Smoke cools and slows in the trench, nearly matching outside air'),
                q('Khi đã nguội và chậm lại, khói không còn chênh áp suất lớn để bị đẩy bốc thẳng lên cao.', 'Once cooled and slowed down, smoke lacks the weight gap needed to be pushed straight up.'), true],
              [q('Đất ẩm làm khói nặng hơn cả nước nên rơi xuống sát mặt đất', 'Damp soil makes smoke heavier than water so it drops down'),
                q('Khói vẫn là chất khí bay lơ lửng thành làn mỏng như sương sớm chứ không nặng như nước.', 'Smoke is still a gas drifting like thin morning mist, nowhere near as heavy as water.')],
              [q('Rãnh dài giữ chặt toàn bộ khói lại dưới đất, không cho bay ra ngoài', 'The long trench traps all the smoke underground so none escapes out'),
                q('Khói vẫn thoát ra ở cuối các tia tản khói thành làn mỏng chứ không bị giữ chết dưới đất.', 'Smoke still escapes from the trench ends as a thin mist instead of staying trapped underground.')],
              [q('Gió mặt đất luôn thổi mạnh ép cột khói nằm rạp xuống', 'Ground wind always blows hard enough to flatten the smoke'),
                q('Ngay cả hôm trời lặng gió, khói bếp Hoàng Cầm vẫn lan thấp sát đất. Điều gì đã xảy ra với khói trong rãnh?', 'Even on calm days, Hoang Cam stove smoke drifts low. What happened to the smoke inside the trench?')]
            ],
            q('Các rãnh dẫn và tản khói dài 4–7 m phủ cành lá tươi, đất ẩm giúp lọc bớt muội, cản chậm dòng khí và hạ nhiệt độ khói gần bằng ngoài trời. Không còn nhẹ hơn nhiều so với không khí quanh đó, khói chỉ lan mỏng như sương sớm.',
              'The 4–7 m trenches covered with fresh leaves and damp soil filter soot, slow the flow and cool smoke near outside temperature. No longer much lighter than surrounding air, it drifts low like thin mist.'),
            {
              svg: figA1,
              alt: q('Mặt cắt bếp Hoàng Cầm với rãnh dài phủ lá, đất ẩm và làn khói mỏng lan thấp sát đất kèm dấu hỏi.',
                'Cross-section of a Hoang Cam stove with a long covered trench and thin smoke drifting low along the ground with a question mark.')
            }),
          mc('p8ch-a2', 'real-world',
            q('Trong gian bếp đóng kín cửa, quạt hút mùi đang chạy hết cỡ kéo không khí ra ngoài, làm khói từ bếp củi bên cạnh quay ngược vào phòng. Việc cần làm ngay là gì?',
              'In a tightly shut kitchen, a strong range hood fan pulls air outdoors, causing smoke from a wood stove nearby to back into the room. What should be done right away?'),
            [
              [q('Bật quạt hút mùi mạnh thêm để kéo hết khói ra ngoài', 'Turn the hood fan even higher to pull all smoke out'),
                q('Quạt hút càng mạnh trong phòng kín thì áp suất trong phòng càng tụt thấp, kéo khói ngược từ ống khói vào nhiều hơn.', 'A stronger fan in a shut room drops room pressure even lower, pulling more smoke back down the chimney.')],
              [q('Chất thêm nhiều củi khô vào bếp cho lửa bốc thật to', 'Pile more dry wood onto the fire to make bigger flames'),
                q('Thêm củi chỉ sinh thêm khói trong khi phòng vẫn thiếu lối không khí đi vào và khói đang tràn vào nhà.', 'Adding wood makes even more smoke while the shut room still lacks incoming air and smoke is entering.')],
              [q('Đóng thật chặt khe cửa để ngăn gió ngoài làm tắt bếp', 'Seal every door gap tightly to keep outside drafts out'),
                q('Đóng kín hơn khiến không khí ngoài càng không vào bù chỗ được, làm khói càng quay ngược vào bếp.', 'Sealing tighter blocks outside air from replacing what leaves, worsening smoke backdraft.')],
              [q('Tắt quạt hút mùi, mở cửa cho thoáng, ra ngoài báo người lớn', 'Switch off the hood fan, open doors, step out and tell an adult'),
                q('Tắt quạt và mở cửa giúp cân bằng áp suất ngay, đồng thời rời chỗ khói và gọi người lớn xử lí.', 'Stopping the fan and opening doors restores room pressure while getting clear of smoke and alerting an adult.'), true]
            ],
            q('Quạt hút mùi chạy mạnh trong phòng đóng kín hút bớt không khí ra ngoài, làm áp suất trong phòng tụt thấp hơn ngoài trời. Không khí từ trên mái bị đẩy ngược xuống qua ống khói và mang theo khói vào gian bếp.',
              'A strong hood fan in a shut room exhausts air out, dropping indoor pressure below outside air. Air from the roof is then pushed backward down the chimney, carrying smoke into the kitchen.'),
            {
              svg: figA2,
              alt: q('Gian bếp có cửa đóng kín gạch chéo đỏ, quạt hút mùi thổi khí lên trên, còn khói từ ống bếp củi đi ngược xuống phòng kèm dấu hỏi.',
                'A kitchen with a crossed-out shut door, a hood fan exhausting upward, and smoke backing down the stove chimney into the room with a question mark.')
            }),
          {
            id: 'p8ch-a3', type: 'open', kind: 'explain',
            prompt: q('Bác Tư thấy ống khói bếp củi nhô cao quá nóc mái hơi vướng mắt nên định cắt ngắn hẳn xuống thấp hơn nóc cho gọn. Con giải thích với bác thế nào?',
              'Uncle Tu thinks his wood-stove chimney looks awkward rising above the roof ridge and plans to cut it much shorter below the ridge. How do you explain this to him?'),
            figure: {
              svg: figA3,
              alt: q('Nhà mái dốc có ống khói vươn cao trên nóc mái, kèm vạch đứt màu đỏ cắt ngang ống ở thấp hơn nóc và dấu hỏi.',
                'A sloped-roof house with a chimney rising above the ridge, a red dashed cut line below the ridge and a question mark.')
            },
            points: [
              q('Cắt ngắn làm giảm chiều cao h của cột khí nóng, độ chênh áp suất nhỏ đi nên hút yếu.', 'Cutting it short lowers hot-column height h, shrinking pressure difference and draft.'),
              q('Đầu ống thấp hơn nóc mái dễ gặp gió xoáy thổi ngược, đẩy khói quay lại bếp.', 'An outlet below the roof ridge catches wind eddies that can blow smoke back inside.'),
              q('Khuyên bác giữ ống cao hơn nóc và nhờ thợ kiểm tra, không tự trèo lên mái.', 'Advise keeping the pipe above the ridge and calling a worker instead of climbing up.')
            ],
            model: q('Bác ơi, bác đừng cắt ngắn ống khói nhé. Ống ngắn lại thì cột khí nóng thấp đi, độ chênh áp suất giảm nên khói dễ tràn ngược vào bếp lắm. Đầu ống mà thấp hơn nóc mái còn hay bị gió xoáy thổi ngược xuống. Nếu thấy vướng, bác nhờ thợ xem giúp chứ đừng tự trèo mái ạ.',
              'Uncle Tu, please don’t cut the chimney short. A shorter pipe means a shorter hot-gas column and smaller pressure difference, so smoke may spill back inside. An outlet below the ridge also catches wind eddies blowing downward. Let a worker check it instead of climbing the roof.'),
            explain: q('Chiều cao thẳng đứng h tạo độ chênh áp suất đẩy khói lên, còn đầu ống vượt nóc mái giúp tránh gió xoáy thổi ngược. Cắt ngắn ống dễ làm bếp bị khói.',
              'Vertical height h creates the pressure difference that pushes smoke up, while clearing the ridge avoids downward wind eddies. Cutting the pipe short invites smoke indoors.')
          }
        ],
        mission: q('Làm cùng người lớn, không dùng lửa: cắt một dải giấy mỏng dài khoảng một gang tay. Hé nhẹ cửa tủ lạnh vài giây, giữ dải giấy ở khe dưới rồi khe trên xem giấy bị đẩy ra hay hút vào, rồi đóng cửa tủ lại ngay. Con giải thích bằng cột khí lạnh nặng hơn không khí trong phòng.',
          'Do this with an adult, using no fire: cut a thin paper strip about a hand-span long. Crack the fridge door open for a few seconds, hold the strip at the bottom gap and then the top gap to see whether it blows out or pulls in, and close the door right away. Explain it with the heavier cold air column inside.')
      },
      review: {
        cards: [
          {
            id: 'p8ch-r1',
            front: q('Không có quạt, điều gì thật sự đẩy khói đi lên trong ống khói?', 'With no fan, what actually pushes smoke up a chimney?'),
            back: q('Khí nóng trong ống nở ra nên nhẹ hơn, đè xuống chân ống yếu hơn cột không khí mát ngoài trời. Không khí mát đẩy vào cửa bếp và đẩy khói lên.', 'Hot gas expands and presses less at the base than cool outside air. Cool air pushes in through the stove and drives smoke up.')
          },
          {
            id: 'p8ch-r2',
            front: q('Độ chênh áp suất ở chân ống khói tính thế nào (coi khí nóng đều, bỏ qua ma sát)?', 'How is chimney base pressure difference calculated (assuming uniform heat, no drag)?'),
            back: q('Bằng (d ngoài − d trong) · h, tăng khi ống cao hơn hoặc khi khí trong ống nóng hơn nhiều so với ngoài trời.', 'It equals (d out − d in) · h, growing with chimney height h and with a larger specific-weight difference.')
          },
          {
            id: 'p8ch-r3',
            front: q('Vì sao lúc mới nhóm lửa bếp dễ bị khói, và vì sao không phải ống cứ cao mãi là tốt?', 'Why can a stove smoke right after lighting, and why is an ever-taller pipe not always better?'),
            back: q('Mới nhóm, ống còn nguội nên chênh áp suất nhỏ. Ống quá dài lại làm tăng ma sát cản dòng khí và khiến khí nguội dần.', 'At lighting, the pipe is cool so pressure difference is tiny. An overly long pipe adds friction and lets gas cool down.')
          },
          {
            id: 'p8ch-r4',
            front: q('Đầu ống khói trên mái nên đặt ở đâu, và vì sao bếp Hoàng Cầm giấu được cột khói?', 'Where should a chimney exit on a roof, and why did the Hoang Cam stove hide its plume?'),
            back: q('Đầu ống đặt thẳng đứng cao hơn nóc mái để đủ chiều cao h và tránh gió xoáy. Bếp Hoàng Cầm dẫn khói qua rãnh dài phủ đất ẩm để khói nguội, bị cản và lan sát đất.', 'Place the outlet straight above the ridge for height h and clear of eddies. Hoang Cam trenches cool and slow smoke so it drifts low.')
          },
          {
            id: 'p8ch-r5',
            front: q('Cần nhớ nguyên tắc an toàn nào khi nhà có bếp than, củi hoặc thấy khói quay ngược vào phòng?', 'What safety rules matter with charcoal or wood stoves, or when smoke backs indoors?'),
            back: q('Không đốt than, củi trong phòng kín vì có khí độc carbon monoxide không màu, không mùi. Khói lùa vào thì mở cửa, ra ngoài, gọi người lớn; đừng trèo mái hay nghịch lửa.', 'Never burn charcoal or wood indoors due to invisible toxic carbon monoxide. If smoke backs in, open doors, step outside, tell an adult; stay off roofs and away from fire.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
