/* Lesson: c8-straw-burning — Đốt đồng sau gặt: cả tấn rơm biến đi đâu, tro có đủ bón ruộng không? /
 * Burning fields after harvest: where does a tonne of straw go, and is the ash enough?:
 * gặt xong, ruộng bên châm lửa đốt rơm, khói trắng che đường làng, sáng hôm sau chỉ còn lớp tro
 * mỏng; rơm chủ yếu là cellulose chứa carbon, hydrogen, oxygen cùng ít nitrogen, potassium,
 * phosphorus và silica; đốt làm carbon và hydrogen kết hợp oxygen thành carbon dioxide và hơi
 * nước bay đi, tổng khối lượng rơm và oxygen bằng tro, khí và khói; rơm dày hoặc ẩm thiếu oxygen
 * sinh carbon monoxide độc và bụi mịn; nitrogen phần lớn bay đi theo khói (khoảng 80%), potassium
 * và phosphorus phần lớn ở lại tro nhưng tro dễ bị gió thổi, mưa rửa trôi và mất chất hữu cơ làm
 * đất tơi xốp; các cách khác (cuộn rơm, trồng nấm, phủ gốc, ủ vi sinh đủ ngày) đều có mặt được và
 * mặt tốn công, thời gian; an toàn: không lại gần chỗ đốt đồng, gặp khói dày đi vòng, đóng cửa,
 * báo người lớn, trẻ không châm lửa (bài mở rộng phần Bảo toàn khối lượng và Phân bón, KHTN 8).
 *
 * Kĩ năng đo:
 * - c8-dr-why: c8dr-c1 c8dr-p1 c8dr-p2 c8dr-p3 c8dr-a1
 * - c8-dr-act: c8dr-c2 c8dr-p4 c8dr-p5 c8dr-p6 c8dr-a2 c8dr-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Phan Như Thúc, Cù Đinh Trí 2024, Đại học Đà Nẵng,
 *   https://jst-ud.vn/jst-ud/article/download/9568/6356/24326 [trích]:
 *   đốt 1 kg rơm sinh khoảng 1 161 g carbon dioxide (~1 160 kg mỗi tấn), 73,6 g carbon monoxide
 *   (~74 kg mỗi tấn), 10 g bụi mịn (~10 kg mỗi tấn); carbon monoxide nhiều vì cháy không hết;
 *   cách 5 m vượt mức cho phép, cách 200 m về mức nền.
 * - Nguyễn Văn Hùng và cộng sự 2016, https://doi.org/10.1016/j.fcr.2016.08.024 [trích]:
 *   rơm khoảng 4,7 tấn mỗi hecta ở Đồng bằng sông Cửu Long; đốt mất khoảng 80% nitrogen,
 *   25% phosphorus, 21% potassium.
 * - Nguyễn Thị Kim Oanh 2021, https://vietnamscience.vjst.vn/index.php/vjste/article/download/87/74 [trích]:
 *   rơm chất đống sinh bụi mịn hơn gấp đôi rơm trải mỏng (khoảng 18,3 so với 8,3 g mỗi kg).
 * - VTV24, https://www.youtube.com/watch?v=I-pznGB2xU4 [xem]:
 *   ngoại thành Hà Nội đốt rơm sau gặt; người dân cay mắt vì khói; nông dân kể vì sao vẫn đốt; đất kiệt dần.
 * - DW Planet A, https://www.youtube.com/watch?v=zFX1mOsg36w [xem]:
 *   rơm có oxygen cháy thành tro, carbon bay lên trời; nung không có oxygen giữ lại than; nêu ý kiến trái chiều.
 * - Thông Tin Nông Nghiệp, GS Nguyễn Bảo Vệ, https://www.youtube.com/watch?v=eegAOeFq0IY
 *   [xem, KHÔNG đưa vào bài vì cuối phim có giới thiệu sản phẩm]:
 *   đốt mất đạm và chất hữu cơ; vùi rơm tươi vào ruộng ngập thì lúa non dễ ngộ độc.
 * - Kiến thức chung: tro bị mưa rửa trôi; lá lúa vàng nhạt là dấu hiệu hay gặp khi thiếu đạm.
 *
 * Quy ước số liệu: bình thép kín đốt 1 kg rơm ở c8dr-c1, ruộng đốt rơm nhiều năm ở c8dr-c2,
 * nhà A/B ở c8dr-p1, rơm ướt sũng ở c8dr-p3, 7 kg nitrogen/tấn × 5 tấn mất 80% và 14 kg/bao ở
 * c8dr-p4, bảng bốn cách xử lí A–D ở c8dr-p6, hai thửa dốc/trũng ở c8dr-a1, thí nghiệm rau ở
 * c8dr-a2 và các ca trò 1 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-straw-burning/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, poly = D.poly,
    fieldBg = D.fieldBg, strawPile = D.strawPile, flame = D.flame,
    smokePlume = D.smokePlume, ashLayer = D.ashLayer, fertBag = D.fertBag;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', SKY = '#e0f2fe', SOIL = '#a16207', STRAW = '#eab308', STRAW_DK = '#ca8a04',
    SMOKE_DK = '#64748b', ASH = '#475569', NITRO = '#15803d', POTAS = '#7e22ce', CARB = '#64748b',
    WATER = '#38bdf8', AMBER = '#d97706';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (kg|g|m|tấn|ngày|bao|hạt|câu|lần|chặng|cốc)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (kg|g|m|tonnes?|days?|bags?|beans?|cases?|tries|stages?|cups?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, anchor) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || SLATE, w || 4.5); }

  /* ---------- Hook figure ---------- */
  var figHook = card(
    fieldBg(12, 16, 174, 154) +
    strawPile(74, 120, 74, 38, false) + flame(74, 116, 1.0) + smokePlume(78, 86, 0.95, false) +
    go(190, 92, 212, 92, SLATE, 4.5) +
    fieldBg(216, 16, 172, 154) +
    ashLayer(302, 122, 96) +
    same(302, 74, '?', RED, 38) +
    lab(99, 206, '1 tấn rơm', '1 tonne straw', INK) +
    lab(302, 206, 'chút tro mỏng', 'thin ash', ASH),
    244
  );

  /* ---------- Chain 1 figures (4 items) ---------- */
  var figStrawComp = card(
    fieldBg(16, 18, 192, 152) +
    strawPile(112, 124, 100, 46, false) +
    dot(232, 42, 8, CARB) + lab(312, 34, 'chất C', 'carbon', CARB) +
    dot(232, 92, 8, NITRO) + lab(316, 84, 'chất N', 'nitrogen', NITRO) +
    dot(232, 142, 8, POTAS) + lab(320, 134, 'chất K', 'potassium', POTAS) +
    lab(200, 210, 'rơm chứa C, H, O, N, K', 'straw holds C, H, O, N, K', INK),
    248
  );

  var figReact = card(
    rect(16, 18, 164, 148, '#ffffff', LINE, 1.8, 10) +
    strawPile(76, 136, 82, 38, false) +
    dot(114, 62, 7, WATER, BLUE) +
    same(146, 68, 'O₂', BLUE, 22) +
    go(186, 92, 214, 92, LINE, 4.5) +
    rect(220, 18, 164, 148, '#ffffff', LINE, 1.8, 10) +
    ashLayer(302, 142, 76) +
    go(272, 118, 272, 52, SMOKE_DK, 3.8) +
    go(332, 118, 332, 52, WATER, 3.8) +
    dot(272, 40, 9, CARB) + dot(332, 40, 9, WATER, BLUE) +
    lab(98, 206, 'rơm + oxygen', 'straw + O₂', BLUE) +
    lab(302, 206, 'khí + tro', 'gas + ash', INK),
    244
  );

  var figMass = card(
    rect(16, 18, 368, 148, '#ffffff', LINE, 1.8, 10) +
    /* Simple balance beam level */
    path('M76,116 H324', LINE, 3.5) +
    poly('186,152 200,118 214,152', SLATE, LINE, 1.6) +
    rect(56, 88, 68, 24, '#fef3c7', SOIL, 1.6, 5) +
    rect(276, 88, 68, 24, '#e2e8f0', LINE, 1.6, 5) +
    lab(90, 42, 'rơm + O₂', 'straw + O₂', SOIL) +
    lab(310, 42, 'khí + tro', 'gas + ash', LINE) +
    lab(200, 206, 'tổng khối lượng bằng nhau', 'total mass stays equal', GREEN),
    244
  );

  var figSmokeData = card(
    fieldBg(16, 18, 174, 150) +
    strawPile(84, 122, 74, 38, true) + flame(84, 118, 0.85) + smokePlume(90, 86, 0.85, true) +
    lab(296, 58, 'CO: 74 kg', '74 kg CO', RED) +
    lab(296, 116, 'bụi: 10 kg', '10 kg dust', SMOKE_DK) +
    lab(200, 208, 'đốt 1 tấn rơm (Đà Nẵng)', 'burning 1 t straw (Da Nang)', BLUE),
    246
  );

  /* ---------- Chain 2 figures (4 items) ---------- */
  var figSplit = card(
    rect(16, 16, 368, 156, '#ffffff', LINE, 1.8, 10) +
    strawPile(84, 146, 84, 40, false) +
    dot(66, 128, 6, NITRO) + dot(84, 122, 6, NITRO) + dot(102, 132, 6, POTAS) +
    go(164, 104, 164, 38, SMOKE_DK, 4) +
    dot(196, 52, 7, NITRO) + dot(216, 52, 7, NITRO) + dot(236, 52, 7, CARB) +
    lab(314, 58, 'khói (N)', 'smoke (N)', NITRO) +
    go(164, 114, 164, 156, ASH, 4) +
    ashLayer(224, 154, 80) +
    dot(204, 142, 7, POTAS) + dot(224, 142, 7, POTAS) + dot(244, 142, 7, POTAS) +
    lab(326, 134, 'tro (K)', 'ash (K)', POTAS) +
    lab(200, 208, 'N bay 80%; K ở lại tro', '80% N lost; K stays', INK),
    246
  );

  var figAshWash = card(
    fieldBg(16, 18, 368, 150) +
    ashLayer(136, 122, 92) +
    dot(110, 52, 4, WATER, BLUE) + dot(140, 44, 4, WATER, BLUE) + dot(172, 54, 4, WATER, BLUE) +
    go(188, 122, 296, 122, WATER, 4.2) +
    lab(200, 208, 'tro nhẹ, nhiều chất dễ tan', 'light ash, partly soluble', BLUE),
    246
  );

  var figLowO2 = card(
    fieldBg(16, 18, 168, 150) +
    strawPile(100, 122, 118, 20, false) +
    dot(100, 82, 9, '#cbd5e1') +
    fieldBg(216, 18, 168, 150) +
    strawPile(300, 122, 86, 48, true) +
    smokePlume(280, 74, 0.85, true) +
    lab(100, 208, 'trải mỏng', 'spread thin', GREEN) +
    lab(300, 208, 'đống dày', 'thick pile', RED),
    246
  );

  var figAlts = card(
    rect(16, 18, 168, 148, '#ffffff', LINE, 1.8, 10) +
    dot(100, 92, 34, STRAW, SOIL) + dot(100, 92, 15, STRAW_DK, SOIL) +
    rect(216, 18, 168, 148, '#ffffff', LINE, 1.8, 10) +
    rect(246, 62, 108, 66, '#d9f99d', GREEN, 2, 8) +
    strawPile(300, 124, 76, 30, true) +
    lab(100, 206, 'cuộn rơm', 'bale straw', SOIL) +
    lab(300, 206, 'ủ mục đủ ngày', 'compost well', GREEN),
    244
  );

  /* ---------- Summary map ---------- */
  var figSummary = card(
    rect(16, 16, 168, 104, '#ffffff', LINE, 1.8, 10) +
    strawPile(68, 104, 58, 28, false) + go(104, 86, 134, 86, LINE, 3.5) +
    ashLayer(156, 104, 34) + go(156, 92, 156, 34, SMOKE_DK, 3.5) +
    rect(216, 16, 168, 104, '#ffffff', LINE, 1.8, 10) +
    go(264, 96, 264, 34, NITRO, 4) + dot(292, 46, 7, NITRO) +
    go(326, 42, 326, 96, POTAS, 4) + dot(354, 90, 7, POTAS) +
    path('M200,136 V260', '#cbd5e1', 2) +
    lab(100, 166, 'rơm + O₂', 'straw + O₂', BLUE) +
    lab(300, 166, 'N bay, K còn', 'N out, K stays', POTAS) +
    lab(100, 226, 'bí khí → CO', 'low O₂ → CO', RED) +
    lab(300, 226, 'ủ mục / cuộn', 'compost / bale', GREEN),
    270
  );

  /* ---------- Question figures (STRICTLY NEUTRAL, NO answers shown) ---------- */
  var figC1 = card(
    rect(18, 26, 128, 96, '#e2e8f0', LINE, 3, 10) +
    rect(56, 16, 52, 12, SLATE, LINE, 2, 3) +
    strawPile(82, 114, 62, 28, false) +
    dot(44, 54, 6, WATER, BLUE) + dot(118, 54, 6, WATER, BLUE) +
    path('M24,132 H140', LINE, 3.5) +
    lab(82, 158, '1 kg rơm', '1 kg straw', INK) +
    go(152, 82, 178, 82, LINE, 4) +
    rect(184, 26, 128, 96, '#e2e8f0', LINE, 3, 10) +
    rect(222, 16, 52, 12, SLATE, LINE, 2, 3) +
    ashLayer(248, 114, 48) +
    dot(220, 56, 7, SMOKE_DK) + dot(248, 48, 7, SMOKE_DK) + dot(276, 58, 7, WATER, BLUE) +
    path('M190,132 H306', LINE, 3.5) +
    same(248, 164, '?', RED, 28) +
    lab(200, 214, 'bình kín nguội: cân ra sao?', 'sealed & cooled: scale?', BLUE),
    246
  );

  var figC2 = card(
    fieldBg(16, 18, 198, 152) +
    ashLayer(115, 124, 120) +
    path('M76,120 V68 M115,120 V64 M154,120 V70', '#65a30d', 3.5) +
    path('M76,84 Q58,70 50,76 M115,78 Q134,64 142,72 M154,84 Q172,70 180,78', '#fde047', 4.2, ' stroke-linecap="round"') +
    rect(228, 18, 156, 152, '#ffffff', LINE, 1.8, 10) +
    fertBag(244, 34, 52, 62, 'N', NITRO) +
    fertBag(316, 34, 52, 62, 'K', POTAS) +
    same(306, 146, '?', RED, 34) +
    lab(200, 208, 'lá vàng nhạt: bù gì trước?', 'pale leaves: add first?', BLUE),
    246
  );

  var figP1 = card(
    rect(16, 18, 158, 150, '#ffffff', LINE, 1.8, 10) +
    ashLayer(95, 128, 96) +
    dot(72, 114, 6, POTAS) + dot(95, 110, 6, POTAS) + dot(118, 116, 6, POTAS) +
    lab(95, 56, 'A: giữ tro', 'A: keeps ash', POTAS) +
    rect(226, 18, 158, 150, '#ffffff', LINE, 1.8, 10) +
    strawPile(278, 130, 62, 30, false) +
    go(316, 112, 370, 112, AMBER, 3.8) +
    lab(305, 56, 'B: bán rơm', 'B: sells all', AMBER) +
    same(200, 100, '?', RED, 32) +
    lab(200, 208, 'nhà nào thiếu kali hơn?', 'which lacks K more?', BLUE),
    246
  );

  var figP2 = card(
    rect(16, 18, 156, 148, '#ffffff', LINE, 1.8, 10) +
    strawPile(94, 138, 94, 42, false) +
    lab(94, 56, '1 tấn rơm', '1 t straw', INK) +
    go(178, 92, 212, 92, LINE, 4.2) +
    rect(218, 18, 166, 148, '#ffffff', LINE, 1.8, 10) +
    smokePlume(242, 94, 0.95, false) +
    lab(301, 132, '≤ 1 tấn?', '≤ 1 t?', RED) +
    lab(200, 206, 'nhận xét của Dũng', 'Dung’s claim', INK),
    244
  );

  var figP3 = card(
    fieldBg(16, 18, 168, 150) +
    strawPile(100, 122, 112, 20, false) +
    lab(100, 56, 'khô, mỏng', 'dry, thin', GREEN) +
    fieldBg(216, 18, 168, 150) +
    strawPile(300, 122, 86, 40, true) +
    dot(274, 66, 4, WATER, BLUE) + dot(300, 58, 4, WATER, BLUE) + dot(326, 68, 4, WATER, BLUE) +
    same(354, 54, '?', RED, 30) +
    lab(100, 208, 'rơm khô mỏng', 'dry thin', INK) +
    lab(300, 208, 'rơm ướt sũng', 'rain-soaked', BLUE),
    246
  );

  var figP4 = card(
    rect(8, 14, 186, 64, '#dcfce7', NITRO, 2, 10) +
    lab(101, 38, '7 kg/tấn', '7 kg/t', NITRO) +
    rect(206, 14, 186, 64, '#fef3c7', SOIL, 2, 10) +
    lab(299, 38, '5 tấn rơm', '5 t straw', SOIL) +
    rect(8, 88, 186, 64, '#fee2e2', RED, 2, 10) +
    lab(101, 112, 'mất 80%', '80% lost', RED) +
    rect(206, 88, 186, 64, '#e0f2fe', BLUE, 2, 10) +
    lab(299, 112, '14 kg/bao', '14 kg/bag', BLUE) +
    rect(156, 162, 88, 44, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(200, 194, '?', RED, 30) +
    lab(200, 236, 'cần mấy bao phân đạm?', 'how many N bags?', RED),
    274
  );

  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356];
    var s = '';
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 74, 54, 62, '#dbeafe', BLUE, 2.5, 10) + same(cx, 114, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 105, xs[i + 1] - 30, 105, LINE, 3.5);
    });
    return card(s, 176);
  })();

  var figP6 = (function () {
    var rows = [
      ['A', '20%', '2'],
      ['B', '85%', '45'],
      ['C', '70%', '14'],
      ['D', '15%', '20']
    ];
    var s = lab(44, 28, 'Cách', 'Option', INK) +
      lab(182, 28, 'Giữ N (%)', 'Kept N (%)', NITRO) +
      lab(328, 28, 'Ngày sạ', 'Days', BLUE) +
      path('M8,62 H392', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(8, y0, 384, 58, '#ffffff', '#cbd5e1', 1.4, 6, ' class="trow" data-opt="' + r[0] + '" data-kept="' + r[1].replace('%', '') + '" data-days="' + r[2] + '"') +
        same(44, y0 + 37, r[0], INK) +
        same(182, y0 + 37, r[1], INK) +
        same(328, y0 + 37, r[2], INK);
    });
    return card(s + lab(200, 340, 'cách nào đạt cả hai?', 'which option fits both?', BLUE), 380);
  })();

  var figA1 = card(
    rect(16, 18, 368, 152, SKY, LINE, 1.8, 10) +
    poly('17,104 186,104 218,142 383,142 383,169 17,169', '#d6b98c', SOIL, 1.8) +
    dot(76, 102, 3, ASH) + dot(132, 102, 3, ASH) +
    path('M236,140 V106 M258,140 V102 M280,140 V108', GREEN, 4) +
    path('M324,140 V120 M352,140 V122', '#84cc16', 3.5) +
    same(204, 76, '?', RED, 34) +
    lab(102, 208, 'dốc: hết tro', 'uphill: bare', ASH) +
    lab(298, 208, 'trũng: xanh', 'lower: green', GREEN),
    246
  );

  var figA2 = card(
    rect(16, 18, 160, 148, '#ffffff', LINE, 1.8, 10) +
    rect(38, 106, 44, 42, '#b45309', LINE, 1.6, 5) +
    rect(108, 106, 44, 42, '#b45309', LINE, 1.6, 5) +
    path('M60,106 V74 M130,106 V74', GREEN, 3.5) +
    rect(38, 100, 44, 8, STRAW_DK, SOIL, 1, 2) +
    rect(108, 100, 44, 8, STRAW_DK, SOIL, 1, 2) +
    rect(224, 18, 160, 148, '#ffffff', LINE, 1.8, 10) +
    rect(246, 106, 44, 42, '#b45309', LINE, 1.6, 5) +
    rect(316, 106, 44, 42, '#b45309', LINE, 1.6, 5) +
    path('M268,106 V74 M338,106 V74', GREEN, 3.5) +
    rect(246, 100, 44, 8, ASH, LINE, 1, 2) +
    rect(316, 100, 44, 8, ASH, LINE, 1, 2) +
    same(200, 100, '?', RED, 32) +
    lab(96, 206, 'phủ rơm mục', 'rotted straw', SOIL) +
    lab(304, 206, 'rắc tro rơm', 'straw ash', ASH),
    244
  );

  var figA3 = card(
    rect(16, 18, 368, 150, '#ffffff', LINE, 1.8, 10) +
    path('M200,32 V154', '#cbd5e1', 2) +
    lab(108, 66, 'Đốt nhanh,', 'Fast burn,', INK) +
    lab(108, 120, 'tro tốt!', 'good ash!', INK) +
    same(292, 104, '?', SLATE, 36) +
    lab(108, 206, 'Chú hàng xóm', 'Neighbour', INK) +
    lab(292, 206, 'Con đáp sao?', 'Your reply?', INK),
    244
  );

  var altReact = q('Rơm và oxygen bên trái mũi tên chuyển thành khí, hơi nước bay lên và lớp tro mỏng bên phải.', 'Straw plus oxygen on the left become rising gas, vapour and thin ash on the right.');
  var altSplit = q('Mô hình chất trong rơm: chấm xanh lá nitrogen theo mũi tên lên khói, chấm tím potassium theo mũi tên xuống tro.', 'Model of straw elements: green nitrogen dots rise with smoke while purple potassium dots drop into ash.');
  var altLowO2 = q('Trái là rơm khô trải mỏng ít khói; phải là đống rơm dày bí khí bốc nhiều khói đen.', 'Left shows thin dry straw with light smoke; right shows a thick pile with heavy dark smoke.');
  var altAlts = q('Hình cuộn rơm bên trái và thùng ủ rơm mục bên phải.', 'Baled straw on the left and composted straw on the right.');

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
    id: 'c8-straw-burning',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng về bảo toàn khối lượng và phân bón. Cả tấn rơm cháy xong đi đâu, tro giữ được gì?',
      'An extension on mass conservation and fertilisers. Where does a tonne of burned straw go, and what stays?'),
    terms: [
      q('phản ứng hoá học', 'chemical reaction'),
      q('chất tham gia', 'reactants'),
      q('chất sản phẩm', 'products'),
      q('bảo toàn khối lượng', 'conservation of mass'),
      q('oxygen', 'oxygen'),
      q('carbon dioxide', 'carbon dioxide'),
      q('carbon monoxide', 'carbon monoxide'),
      q('phân đạm', 'nitrogen fertiliser'),
      q('phân kali', 'potassium fertiliser')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VTV24', verified: '2026-12-31', title: q('Đốt rơm rạ mùa gặt: lợi một chút, hại rất nhiều', 'Burning straw at harvest: small gain, large harm (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=I-pznGB2xU4' },
      { kind: 'video', lang: 'en', source: 'DW Planet A', verified: '2026-12-31', title: q('Nung rơm rạ thành than thay vì đốt? (tiếng Anh)', 'Biochar: how burning stubble could fight air pollution'), url: 'https://www.youtube.com/watch?v=zFX1mOsg36w' }
    ],
    steps: {
      hook: {
        scenario: q('Vừa gặt xong, ruộng bên châm lửa đốt rơm, khói trắng phủ kín đường làng. Sáng hôm sau chỉ còn lớp tro xám mỏng. Có người bảo: "tro tốt cho đất, đốt là bón phân rồi".',
          'Right after harvest, the next field burns its straw and white smoke fills the village lane. By morning only thin grey ash remains. Some say: "ash feeds the soil".'),
        prompt: q('Theo con, cả tấn rơm khô đã biến đi đâu sau một đêm cháy?',
          'Where do you think that whole tonne of dry straw went after burning overnight?'),
        figure: { svg: figHook, alt: q('Trái là ruộng sau gặt với đống rơm 1 tấn đang cháy và khói xám trắng bay chéo; phải là lớp tro xám đen mỏng cùng dấu hỏi.',
          'Left shows a harvested field with 1 tonne of burning straw and slanted smoke; right shows thin dark-grey ash with a question mark.') },
        options: [
          { text: q('Lửa thiêu rụi nên phần lớn khối lượng rơm biến mất hẳn', 'Fire destroyed most of the straw so its mass simply vanished') },
          { text: q('Phần lớn rơm kết hợp với oxygen thành khí và hơi nước bay đi', 'Most straw joined with oxygen into gases and vapour that rose away') },
          { text: q('Toàn bộ chất dinh dưỡng của rơm chìm hết vào lớp tro mỏng', 'Every nutrient in the straw settled completely into the thin ash') }
        ],
        answer: 1,
        reveal: q('Rơm không hề biến mất. Phần lớn khối lượng rơm đã kết hợp với oxygen thành khí và hơi nước bay lên trời. Còn lớp tro mỏng giữ được một phần khoáng nhưng lại mất phần lớn chất đạm và chất hữu cơ.',
          'The straw did not vanish. Most of its mass combined with oxygen into gases and water vapour in the air. The thin ash keeps some minerals, yet loses most nitrogen and organic matter.')
      },
      explore: {
        intro: q('Lần đốt mẫu và các tình huống ở trò 1 đều là giả sử. Con chọn một câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The sample burn and cases in game 1 are supposed models. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'c8-straw-burning/lab',
        tasks: [
          { id: 'c8dr-t1', auto: true, text: q('Mở Khói đen và khí độc nhiều hơn hay ít hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open More or less black smoke and toxic gas? Get 4 cases right on the first guess.') },
          { id: 'c8dr-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'c8dr-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, những thay đổi nào làm khói đen và khí độc tăng lên?', 'Answer for yourself, then tick: in game 1, which changes increase black smoke and toxic gas?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Cả tấn rơm biến đi đâu khi cháy?', 'Where does a tonne of straw go when burned?'),
            items: [
              { svg: figStrawComp, alt: q('Đống rơm trên ruộng cùng chú thích các nguyên tố carbon, nitrogen và potassium.', 'Straw pile on a field with legend dots for carbon, nitrogen and potassium.'),
                text: q('Rơm chủ yếu là cellulose chứa carbon, hydrogen, **oxygen**; thêm ít nitrogen, potassium, phosphorus và silica.', 'Straw is mainly cellulose with carbon, hydrogen and **oxygen**, plus nitrogen, potassium, phosphorus and silica.') },
              { svg: figReact, alt: altReact,
                text: q('Trong **phản ứng hoá học** cháy, carbon và hydrogen gặp **oxygen** thành **carbon dioxide** và hơi nước bay đi.', 'In this **chemical reaction**, carbon and hydrogen meet **oxygen** to form **carbon dioxide** and water vapour.') },
              { svg: figMass, alt: q('Cân thăng bằng cho thấy tổng khối lượng rơm cộng oxygen bằng tổng khối lượng khí và tro.', 'Level balance showing straw plus oxygen equals gas plus ash in total mass.'),
                text: q('Theo **bảo toàn khối lượng**, tổng **chất tham gia** (rơm và **oxygen**) bằng tổng **chất sản phẩm** (tro, khí, khói).', 'By **conservation of mass**, **reactants** (straw plus **oxygen**) equal **products** (ash, gas and smoke).') },
              { svg: figSmokeData, alt: q('Số đo ở Đà Nẵng khi đốt 1 tấn rơm: khoảng 74 kg carbon monoxide và 10 kg bụi mịn.', 'Da Nang measurements for 1 tonne of straw: about 74 kg carbon monoxide and 10 kg fine dust.'),
                text: q('Đo ở Đà Nẵng: 1 tấn rơm còn sinh khoảng 74 kg **carbon monoxide** độc và 10 kg bụi mịn.', 'Da Nang data: 1 tonne also yields about 74 kg toxic **carbon monoxide** and 10 kg fine dust.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Rơm cháy là biến mất, còn khí không có khối lượng? Không. Phần lớn rơm đã chuyển thành khí bay vào không khí.', 'Does burning make straw vanish, with weightless gas? No. Most straw turns into gases that enter the air.') },
          { type: 'callout', kind: 'myth', text: q('Khói trắng đốt đồng chỉ là hơi nước? Không. Trong khói còn có bụi mịn từ than chưa cháy hết và khí độc.', 'Is white field smoke only water vapour? No. Smoke also carries fine soot dust and toxic gas.') },
          {
            type: 'check',
            question: mc('c8dr-c1', 'explain',
              q('Giả sử phòng thí nghiệm đốt 1 kg rơm trong bình thép kín chứa thật nhiều oxygen rồi để nguội. Số chỉ của cân so với trước khi đốt ra sao?',
                'Suppose a lab burns 1 kg of straw inside a sealed steel vessel full of oxygen and lets it cool. How does the scale reading compare?'),
              [
                [q('Giảm xuống rất nhiều vì rơm đã cháy thành lớp tro mỏng nhẹ', 'Drops sharply because the straw burned into thin light ash'),
                  q('Tro nhẹ thật, nhưng các chất khí sinh ra có thoát ra khỏi bình kín được không?', 'Ash is light, yes, yet can the gases formed escape a sealed steel vessel?')],
                [q('Giữ nguyên như lúc đầu vì cả khí, hơi nước và tro đều trong bình', 'Stays unchanged because gas, vapour and ash stay inside'),
                  q('Bình kín giữ trọn mọi chất sản phẩm nên tổng khối lượng trước và sau khi đốt bằng nhau.', 'The sealed vessel keeps all products inside, so total mass before and after matches.'), true],
                [q('Tăng thêm nhiều vì phản ứng đốt cháy tạo ra thêm nhiều khí mới', 'Increases a lot because burning creates extra new gas inside'),
                  q('Khí mới tạo thành lấy nguyên tử từ đâu, có thêm vật chất nào từ ngoài lọt vào bình không?', 'Where do the new gas atoms come from — did extra matter enter from outside?')],
                [q('Giảm đi một chút vì nhiệt lượng toả ra làm mất hẳn khối lượng', 'Drops slightly because the heat given off removes real mass'),
                  q('Trên cân phòng thí nghiệm, khối lượng chỉ giảm rõ nếu có chất khí bay thoát ra ngoài.', 'On a lab scale, a clear mass drop only happens if gases escape outside.')]
              ],
              q('Trong bình thép kín không có chất nào ra vào. Tổng khối lượng chất tham gia (rơm và oxygen) bằng tổng khối lượng chất sản phẩm (khí, hơi nước và tro) nên số cân giữ nguyên.',
                'Nothing enters or leaves a sealed steel vessel. Total mass of reactants (straw and oxygen) equals total mass of products (gas, vapour and ash), so the scale stays unchanged.'),
              { svg: figC1, alt: q('Bình thép kín trên cân: bên trái trước khi đốt có 1 kg rơm và oxygen; bên phải sau khi đốt nguội có khí và tro, mặt cân ghi dấu hỏi.', 'Sealed steel vessel on scales: left before burning has 1 kg straw and oxygen; right after cooling holds gas and ash with a question mark.') })
          },
          {
            type: 'chain',
            title: q('Chất dinh dưỡng đi hai ngả và các cách xử lí rơm', 'Nutrients split two ways, and other ways to handle straw'),
            items: [
              { svg: figSplit, alt: altSplit,
                text: q('Đo ở Đồng bằng sông Cửu Long: đốt làm mất khoảng 80% nitrogen, khoảng 25% phosphorus và 21% potassium.', 'Mekong Delta data: burning loses about 80% nitrogen, 25% phosphorus and 21% potassium.') },
              { svg: figAshWash, alt: q('Mưa rơi xuống lớp tro trên ruộng kèm mũi tên nước cuốn tro trôi đi.', 'Rain falling on field ash with a water arrow washing the ash away.'),
                text: q('Phần lớn potassium và phosphorus còn trong tro. Hạt tro nhẹ, nhiều chất trong tro tan được trong nước.', 'Most potassium and phosphorus stay in the ash. Ash is light, and much of it dissolves in water.') },
              { svg: figLowO2, alt: altLowO2,
                text: q('Chỗ nào thiếu **oxygen** thì rơm cháy không hết, sinh **carbon monoxide** độc và nhiều bụi mịn.', 'Where **oxygen** runs short, straw burns incompletely, giving toxic **carbon monoxide** and much fine dust.') },
              { svg: figAlts, alt: altAlts,
                text: q('Có thể cuộn rơm, trồng nấm, phủ gốc hay ủ mục; vùi rơm tươi ngập dễ hại lúa.', 'Bale, grow mushrooms, mulch or compost well; fresh flooded straw harms young rice.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Đo thực tế: rơm chất đống sinh lượng bụi mịn hơn gấp đôi rơm trải mỏng (khoảng 18,3 so với 8,3 g mỗi kg).', 'Measured data: piled straw emits over twice the fine dust of spread straw (about 18.3 vs 8.3 g per kg).') },
          {
            type: 'check',
            question: mc('c8dr-c2', 'real-world',
              q('Giả sử ruộng năm nào cũng đốt rơm rồi chỉ rắc lại đủ lớp tro ấy. Vụ sau lá lúa vàng nhạt, thân vẫn cứng. Nên bù loại nào trước?',
                'Suppose a field burns straw yearly and spreads only that ash back. Next crop has pale yellow leaves and sturdy stems. What to add first?'),
              [
                [q('Nghi thiếu và bù phân đạm trước tiên cho ruộng lúa', 'Suspect nitrogen shortage and add nitrogen fertiliser first'),
                  q('Đốt rơm làm bay mất phần lớn nitrogen, nên ruộng chỉ có tro thường nghi thiếu đạm trước.', 'Burning drives off most nitrogen, so an ash-only field is suspected of lacking nitrogen first.'), true],
                [q('Bù phân kali vì lửa đốt đã làm bay sạch toàn bộ kali', 'Add potassium fertiliser because fire drove off all potassium'),
                  q('Xem lại chất nào phần lớn ở lại trong tro và chất nào phần lớn bay mất theo khói nhé.', 'Check which nutrient mostly stays in ash and which mostly leaves in smoke.')],
                [q('Rắc thêm một lớp tro rơm nữa cho ruộng có đủ chất hơn', 'Spread another layer of straw ash on the field'),
                  q('Nếu tro vốn đã rất nghèo chất bị bay đi khi đốt, rắc thêm tro có bù được chất đó không?', 'If ash already lacks what escaped during burning, will adding more ash replace it?')],
                [q('Rắc thêm muối ăn vào ruộng để lá lúa xanh đậm trở lại', 'Sprinkle table salt on the field so leaves turn green again'),
                  q('Muối ăn có cung cấp chất dinh dưỡng giúp lá xanh không, hay còn làm mặn đất?', 'Does table salt supply leaf nutrients, or does it make soil salty?')]
              ],
              q('Lá vàng nhạt là dấu hiệu hay gặp khi thiếu đạm, nên cần nghi trước khả năng thiếu nitrogen. Tro giữ được phần lớn potassium nhưng đã mất khoảng 80% nitrogen khi đốt.',
                'Pale yellow leaves often suggest nitrogen shortage, so suspect nitrogen first. Ash keeps most potassium yet loses about 80% of nitrogen during burning.'),
              { svg: figC2, alt: q('Trái là ruộng rắc tro có cây lúa thân cứng lá vàng nhạt; phải là bao phân N và K cùng dấu hỏi.', 'Left shows an ash-spread field with sturdy stems and pale yellow leaves; right shows N and K bags with a question mark.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không lại gần chỗ đốt đồng; gặp khói dày thì đi vòng, đóng cửa, báo người lớn. Trẻ em không tự châm lửa.', 'Stay away from field fires; detour around thick smoke, close doors and tell adults. Children never light fires.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: bảo toàn khối lượng rơm và oxygen, N bay đi còn K ở tro, bí khí sinh CO và bụi, cùng cách cuộn hay ủ rơm.', 'Summary of four points: mass conservation of straw and oxygen, N leaves while K stays, low oxygen makes CO and dust, and baling or composting.') },
        keyPoints: [
          { svg: figReact, alt: altReact, text: q('Rơm cháy không mất đi; phần lớn kết hợp oxygen thành khí bay.', 'Burned straw does not vanish; most joins oxygen as rising gas.') },
          { svg: figSplit, alt: altSplit, text: q('Đốt mất khoảng 80% nitrogen; tro giữ nhiều kali nhưng dễ trôi.', 'Burning loses about 80% nitrogen; ash keeps potassium yet washes away.') },
          { svg: figLowO2, alt: altLowO2, text: q('Đống chặt hoặc ẩm thiếu oxygen nên cháy âm ỉ, nhiều khói độc.', 'Tight or wet piles lack oxygen, smouldering with heavy toxic smoke.') },
          { svg: figAlts, alt: altAlts, text: q('Cuộn rơm hay ủ mục giữ chất hơn nhưng tốn công, thời gian.', 'Baling or composting saves nutrients yet needs extra labour and time.') }
        ],
        links: [
          { lesson: 'c8-conservation', note: q('Nối với bài Bảo toàn khối lượng: tổng khối lượng rơm và oxygen bằng tổng khối lượng tro, khí và khói.', 'Links to Conservation of Mass: straw plus oxygen equals ash, gases and smoke combined.') },
          { lesson: 'c8-fertilizers', note: q('Nối với bài Phân bón: phân biệt vai trò của phân đạm và phân kali với cây trồng.', 'Links to Fertilisers: compare how nitrogen and potassium fertilisers support crops.') }
        ]
      },
      practice: {
        questions: [
          mc('c8dr-p1', 'connect',
            q('Nối bài Phân bón. Có bao phân đạm và bao phân kali. Giả sử nhà A đốt rơm giữ được tro, nhà B bán hết rơm. Vụ sau nhà nào thiếu kali hơn?',
              'Link to Fertilisers. Given N and K bags: suppose Farm A burns straw and keeps ash, while Farm B sells all straw. Which farm lacks K more?'),
            [
              [q('Nhà A thiếu nhiều hơn vì lửa đốt cháy hết sạch kali trong rơm', 'Farm A lacks more because fire destroys all potassium in straw'),
                q('Theo số đo thực tế, phần lớn potassium bay theo khói hay ở lại trong tro?', 'According to measurements, does most potassium leave in smoke or stay in ash?')],
              [q('Hai nhà thiếu như nhau vì trong rơm lúa vốn không chứa kali', 'Both lack equally because rice straw contains no potassium at all'),
                q('Rơm có chứa potassium không? Xem lại thành phần các chất trong rơm nhé.', 'Does straw hold potassium? Check the elements present in straw.')],
              [q('Nhà B dễ thiếu hơn vì toàn bộ kali trong rơm bị bán đi hết', 'Farm B lacks more because all potassium in straw was sold off'),
                q('Nhà A giữ lại được phần lớn potassium trong tro, còn nhà B đưa toàn bộ rơm rời khỏi ruộng.', 'Farm A keeps most potassium in ash, while Farm B removes all straw from the field.'), true],
              [q('Không nhà nào thiếu vì không khí tự cung cấp đủ kali cho lúa', 'Neither lacks any as air supplies enough potassium to rice'),
                q('Không khí có chứa kali để rễ lúa hút trực tiếp thay phân kali không?', 'Does air supply potassium directly for rice roots instead of fertiliser?')]
            ],
            q('Khi đốt, phần lớn potassium (khoảng 79%) vẫn ở lại trong tro của nhà A. Nhà B bán hết rơm nên toàn bộ potassium bị lấy khỏi ruộng, vụ sau dễ thiếu kali hơn.',
              'Burning leaves most potassium (about 79%) in Farm A’s ash. Farm B sells all straw and removes all its potassium, so Farm B is more likely to lack potassium.'),
            { svg: figP1, alt: q('Nhà A bên trái đốt rơm giữ tro có chấm tím potassium; nhà B bên phải chở bán hết rơm; ở giữa có dấu hỏi.', 'Farm A on the left keeps ash with purple potassium dots; Farm B on the right sells all straw; question mark between them.') }),
          mc('c8dr-p2', 'find-error',
            q('Bạn Dũng nói: "1 tấn rơm cháy thì nhiều nhất chỉ sinh ra 1 tấn khí, vì khí không thể nặng hơn rơm". Nhận xét này sai ở đâu?',
              'Dung says: "Burning 1 tonne of straw makes at most 1 tonne of gas, because gas cannot weigh more than straw." Where is the mistake?'),
            [
              [q('Sai vì chất khí không có khối lượng nên kết quả phải bằng 0', 'Wrong because gas has no mass, so total must be 0'),
                q('Nếu khí không có khối lượng thì bình gas đầy và bình rỗng có nặng như nhau không?', 'If gas had no mass, would a full gas cylinder weigh the same as an empty one?')],
              [q('Sai vì 1 tấn rơm cháy chỉ tạo ra tro chứ không tạo ra khí', 'Wrong because 1 tonne of straw makes only ash and no gas'),
                q('Nếu chỉ tạo ra tro thì phần lớn khối lượng 1 tấn rơm đã đi đâu mất?', 'If only ash formed, where did most of that tonne of straw go?')],
              [q('Bạn Dũng nói hoàn toàn đúng theo định luật bảo toàn khối lượng', 'Dung is completely right according to conservation of mass'),
                q('Trong phản ứng cháy, rơm là chất tham gia duy nhất hay còn lấy thêm chất gì từ không khí?', 'In burning, is straw the only reactant, or does another substance join from air?')],
              [q('Sai vì rơm kết hợp thêm oxygen nên khí có thể nặng hơn rơm', 'Wrong as straw adds oxygen, so gas can outweigh straw'),
                q('Oxygen từ không khí cộng thêm khối lượng vào carbon dioxide và hơi nước tạo thành.', 'Oxygen from air adds its mass to the carbon dioxide and water vapour formed.'), true]
            ],
            q('Carbon và hydrogen trong rơm kết hợp thêm lượng lớn oxygen từ không khí. Vì thế khối lượng khí tạo thành (khoảng 1 160 kg carbon dioxide từ 1 tấn rơm) có thể vượt 1 tấn.',
              'Carbon and hydrogen in straw combine with a large mass of oxygen from air. Thus the gases formed (about 1 160 kg carbon dioxide per tonne of straw) can outweigh 1 tonne.'),
            { svg: figP2, alt: q('Trái là 1 tấn rơm, mũi tên sang phải chỉ đám khí kèm câu hỏi nhỏ hơn hoặc bằng 1 tấn khí.', 'Left shows 1 tonne straw; arrow right points to gas clouds asking if gas is at most 1 tonne.') }),
          mc('c8dr-p3', 'what-if',
            q('Giả sử cùng đống rơm nhưng hôm trước mưa làm rơm ướt sũng, vẫn cố châm lửa. Khói và khí sinh ra khác gì so với rơm khô trải mỏng?',
              'Suppose the same straw was soaked by yesterday’s rain yet still lit. How do smoke and gases differ from burning dry straw spread thin?'),
            [
              [q('Sinh thêm nhiều bụi mịn cay mắt và khí carbon monoxide độc hại', 'Creates extra stinging fine dust and toxic carbon monoxide gas'),
                q('Rơm ướt hạ nhiệt và cản oxygen nên cháy không hết, tạo nhiều bụi mịn và carbon monoxide hơn.', 'Wet straw cools the fire and limits oxygen, causing incomplete burning with more dust and CO.'), true],
              [q('Chỉ bốc lên hơi nước sạch nên không sinh bụi mịn hay khí độc', 'Releases only clean water vapour with no fine dust or toxic gas'),
                q('Rơm ướt khi cố đốt có cháy sáng sạch sẽ hay âm ỉ khói mù cay mắt?', 'Does wet straw burn bright and clean, or smoulder with thick stinging smoke?')],
              [q('Cháy nhanh và sạch hơn vì nước giúp rơm tiếp xúc thêm oxygen', 'Burns faster and cleaner because water brings extra oxygen to straw'),
                q('Nước lỏng giúp ngọn lửa bùng mạnh hơn hay làm hạ nhiệt và cản cháy hoàn toàn?', 'Does liquid water boost a flame, or cool it and hinder complete burning?')],
              [q('Lượng khói bụi và khí độc giống hệt khi đốt rơm khô trải mỏng', 'Smoke dust and toxic gas stay identical to dry thinly spread straw'),
                q('Nhiệt độ và lượng oxygen tiếp xúc của rơm ướt có giống rơm khô trải mỏng không?', 'Are temperature and oxygen access the same for wet straw and dry thin straw?')]
            ],
            q('Rơm ướt làm giảm nhiệt độ và cản oxygen tiếp xúc với rơm. Cháy không hoàn toàn sinh nhiều bụi mịn và khí carbon monoxide hơn hẳn rơm khô trải mỏng.',
              'Wet straw lowers temperature and restricts oxygen access. Incomplete burning produces far more fine dust and carbon monoxide than dry, thinly spread straw.'),
            { svg: figP3, alt: q('Trái là rơm khô trải mỏng; phải là rơm ướt sũng kèm giọt nước và dấu hỏi.', 'Left shows dry thin straw; right shows rain-soaked straw with raindrops and a question mark.') }),
          {
            id: 'c8dr-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử mỗi tấn rơm có 7 kg nitrogen. Ruộng có 5 tấn rơm, đốt mất 80% nitrogen. Một bao phân đạm chứa 14 kg nitrogen. Cần mấy bao để bù phần mất?',
              'Suppose each tonne of straw holds 7 kg nitrogen. A field has 5 tonnes, burning loses 80%. One nitrogen bag holds 14 kg. How many bags replace the loss?'),
            figure: { svg: figP4, alt: q('Bốn ô dữ kiện giả sử: 7 kg N mỗi tấn, 5 tấn rơm, mất 80% N, 14 kg mỗi bao, cùng ô dấu hỏi.', 'Four supposed data tiles: 7 kg N per tonne, 5 tonnes straw, 80% N lost, 14 kg per bag, plus a question mark.') },
            answer: 2, tolerance: 0, unit: q('bao', 'bags'),
            commonErrors: [
              { value: 2.5, feedback: q('Con chia cả tổng lượng nitrogen của 5 tấn mà quên lấy phần 80% bị mất khi đốt rồi.', 'You divided all nitrogen in 5 tonnes and forgot to take only the 80% lost.') },
              { value: 28, feedback: q('Đó mới là số kg nitrogen bị mất; con cần chia tiếp cho 14 kg trong mỗi bao nhé.', 'That is the kg of nitrogen lost; divide by 14 kg per bag to get the number of bags.') },
              { value: 0.5, feedback: q('Con đang tính theo phần 20% còn lại thay vì phần 80% đã mất đi khi đốt.', 'You used the 20% remaining instead of the 80% lost in burning.') }
            ],
            wrongFeedback: q('Thử tính từng bước: tổng kg nitrogen của ruộng, phần trăm bị mất, rồi chia cho lượng mỗi bao.', 'Go step by step: total kg of nitrogen on the field, percentage lost, then divide by kg per bag.'),
            hint: q('Tính tổng nitrogen trong 5 tấn rơm, tìm 80% lượng đó, rồi chia cho lượng trong một bao.', 'Find total nitrogen in 5 tonnes, take 80% of it, then divide by the nitrogen per bag.'),
            explain: q('Tổng nitrogen là 5 · 7 = 35 kg. Lượng mất khi đốt là 35 · 80% = 28 kg. Số bao phân đạm cần bù là 28 : 14 = 2 bao.',
              'Total nitrogen is 5 · 7 = 35 kg. Nitrogen lost is 35 · 80% = 28 kg. Bags needed: 28 / 14 = 2 bags.')
          },
          {
            id: 'c8dr-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm chặng sau theo đúng thứ tự xảy ra với một cọng rơm từ lúc nóng lên tới khi tàn hẳn trong lửa.',
              'Put these five stages of a straw stalk in order, from first heating until the fire dies out.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Nước trong cọng rơm bay hơi', 'Water inside the straw stalk evaporates') },
              { text: q('Rơm nóng lên và thoát ra khí cháy được', 'Straw heats up and releases flammable gas') },
              { text: q('Khí ấy gặp oxygen, bùng thành ngọn lửa', 'That gas meets oxygen and bursts into flame') },
              { text: q('Phần than đen còn lại cháy đỏ âm ỉ', 'The remaining black char glows red slowly') },
              { text: q('Còn lại lớp tro xám trên mặt đất', 'Grey ash remains on the ground') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Xem lại thứ gì phải thoát ra trước khi cọng rơm bốc khí cháy và bước nào diễn ra cuối cùng.', 'Not quite in order. Check what leaves before flammable gas forms and what is left at the very end.'),
            hint: q('Hỏi ở từng bước: cọng rơm phải khô trước hay bùng lửa trước, và than đỏ xuất hiện trước hay sau ngọn lửa?', 'Ask at each step: must moisture leave before flame starts, and does glowing char come before or after the flame?'),
            explain: q('Nước trong cọng rơm bay hơi trước để rơm nóng lên và thoát khí cháy; khí gặp oxygen bùng lửa, tiếp theo phần than đen cháy đỏ âm ỉ và cuối cùng còn tro xám.',
              'Moisture evaporates first so the straw heats up and releases flammable gas; the gas burns in oxygen, then black char glows red until only grey ash remains.')
          },
          mc('c8dr-p6', 'real-world',
            q('Bảng ghi bốn cách xử lí rơm giả sử: phần nitrogen giữ lại (%) và số ngày chờ sạ. Nhà nông cần giữ ít nhất 60% và sạ trong 21 ngày. Chọn cách nào?',
              'Table of four supposed straw options: kept nitrogen (%) and days before sowing. Need at least 60% kept and within 21 days. Which option fits?'),
            [
              [q('Cách A, vì chỉ cần chờ ngắn nhất là 2 ngày đã sạ được', 'Option A, since 2 days is the shortest wait before sowing'),
                q('Cách A rất nhanh, nhưng cột phần nitrogen giữ lại có đạt ít nhất 60% không?', 'Option A is fast, yet does its kept nitrogen reach at least 60%?')],
              [q('Cách C, vì giữ được 70% nitrogen và kịp trong 14 ngày', 'Option C, keeping 70% nitrogen and taking only 14 days'),
                q('Cách C đạt cả hai điều kiện: 70% (≥ 60%) và 14 ngày (≤ 21 ngày).', 'Option C meets both rules: 70% (≥ 60%) and 14 days (≤ 21 days).'), true],
              [q('Cách B, vì giữ lại được nhiều nitrogen nhất là 85%', 'Option B, keeping the highest nitrogen share at 85%'),
                q('Cách B giữ nhiều nitrogen thật, nhưng 45 ngày có nằm trong giới hạn 21 ngày không?', 'Option B keeps the most nitrogen, yet is 45 days within the 21-day limit?')],
              [q('Cách D, vì 20 ngày kịp sạ và có giữ lại chút nitrogen', 'Option D, fitting 20 days while keeping some nitrogen'),
                q('Con xem lại cột giữ nitrogen của cách D xem 15% có đạt mức 60% không nhé.', 'Check Option D’s kept nitrogen column — does 15% meet the 60% target?')]
            ],
            q('Chỉ cách C thoả cả hai điều kiện: giữ 70% nitrogen (≥ 60%) và chờ 14 ngày (≤ 21 ngày). Cách A và D giữ quá ít nitrogen; cách B chờ quá 21 ngày.',
              'Only Option C meets both limits: 70% kept nitrogen (≥ 60%) and 14 days (≤ 21 days). Options A and D keep too little nitrogen; Option B exceeds 21 days.'),
            { svg: figP6, alt: q('Bảng bốn cách giả sử A, B, C, D: A 20% và 2 ngày; B 85% và 45 ngày; C 70% và 14 ngày; D 15% và 20 ngày.', 'Table of four supposed options: A 20% and 2 days; B 85% and 45 days; C 70% and 14 days; D 15% and 20 days.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống về tro trên đất dốc, bày thử so sánh rơm mục với tro và trả lời chú hàng xóm. Các tình huống đều là giả sử.',
          'Three situations about ash on sloped fields, comparing rotted straw with ash, and replying to a neighbour. All are supposed.'),
        questions: [
          mc('c8dr-a1', 'real-world',
            q('Giả sử hai thửa cùng đốt rơm. Ba ngày sau thửa trên dốc gần như hết tro, còn mép thửa trũng giáp dốc lúa xanh hơn. Nghi gì trước và kiểm sao?',
              'Suppose two fields burn straw. Three days later the uphill field has almost no ash while the lower edge by the slope is greener. What to suspect and check?'),
            [
              [q('Nghi thửa trên cháy sạch hơn, chỉ cần sờ thử độ khô mặt đất', 'Suspect uphill burned cleaner; just feel how dry the soil is'),
                q('Cháy sạch tới đâu vẫn còn tro. Vậy số tro ấy đã đi đâu trong ba ngày?', 'However cleanly it burns, ash remains. So where did that ash go in three days?')],
              [q('Nghi gió cuốn hết tro lên cao, hỏi hướng gió ba ngày vừa qua', 'Suspect wind lifted all the ash; ask the wind direction for three days'),
                q('Gió cuốn tro được thật. Nhưng vì sao lúa chỉ xanh hơn ở đúng mép sát chân dốc?', 'Wind can carry ash, true. But why is rice greener only at the edge below the slope?')],
              [q('Nghi đất trên dốc hút hết tro xuống sâu, đào hố sâu kiểm tra', 'Suspect soil sucked ash down; dig a deep pit'),
                q('Nếu tro chỉ chìm thẳng xuống đất dốc thì vì sao mép thửa trũng bên dưới lại xanh hơn?', 'If ash only sank straight down uphill, why did the lower edge turn greener?')],
              [q('Nghi mưa rửa trôi tro xuống, kiểm vệt nước chảy và thời tiết', 'Suspect rain washed ash downhill; check rills and rain'),
                q('Nước mưa dễ cuốn tro nhẹ và chất tan từ trên dốc dồn xuống mép thửa trũng; kiểm vệt nước và mưa gần đây sẽ rõ.', 'Rainwater carries light ash and soluble minerals downhill to the lower edge; checking rills and recent rain confirms it.'), true]
            ],
            q('Tro rơm nhẹ và chứa khoáng dễ tan nên mưa dễ rửa trôi từ thửa dốc xuống tụ ở mép thửa trũng. Cần kiểm thời tiết ba ngày qua và tìm vệt nước chảy trên bờ dốc.',
              'Light straw ash and soluble minerals wash downhill in rain and gather at the lower edge. Check rainfall over the past three days and look for runoff rills along the slope.'),
            { svg: figA1, alt: q('Thửa trên dốc gần như hết tro, còn mép thửa trũng sát chân dốc lúa xanh hơn; giữa dốc có dấu hỏi.', 'Uphill field almost bare of ash while lower field edge near the slope is greener; question mark on the slope.') }),
          mc('c8dr-a2', 'real-world',
            q('Giả sử con muốn biết phủ rơm mục có giúp rau lớn hơn rắc tro không. Bày thử thế nào cho công bằng?',
              'Suppose you want to test whether rotted straw mulch grows vegetables better than ash. How do you set up a fair test?'),
            [
              [q('Trồng rau cải ở chậu phủ rơm và rau muống ở chậu rắc tro ngoài sân', 'Grow mustard greens in mulch pots and spinach in ash pots outdoors'),
                q('Nếu hai bên trồng hai loại rau khác nhau thì sao biết khác biệt do rơm hay do giống rau?', 'If both sides grow different plants, how can you tell if it is the straw or the plant?')],
              [q('Đặt chậu phủ rơm ngoài nắng, chậu rắc tro trong râm rồi đo chiều cao', 'Put mulch pots in bright sun and ash pots in shade'),
                q('Đổi cả ánh nắng lẫn cách bón cùng lúc thì phép thử còn công bằng không?', 'Changing both sunlight and treatment at once — is that still a fair test?')],
              [q('Giữ cùng rau, chậu, đất, nước, nắng; dùng cùng lượng rơm gốc; nhiều chậu', 'Keep plant, pots, soil, water, sun equal; same straw; many pots'),
                q('Giữ mọi yếu tố khác giống nhau, lấy rơm mục và tro từ cùng lượng rơm và lặp nhiều chậu giúp so sánh công bằng.', 'Keeping all other factors equal, using the same starting straw mass and repeating across pots makes it fair.'), true],
              [q('Dùng một chậu phủ thật nhiều rơm và một chậu rắc ít tro cho dễ so', 'Use one pot with lots of mulch and one with a pinch of ash to compare'),
                q('Mỗi bên chỉ một chậu lại khác lượng rơm ban đầu thì kết quả có đáng tin không?', 'With one pot each and unequal starting straw, can you trust the comparison?')]
            ],
            q('Phép thử công bằng phải giữ giống rau, chậu, đất, nước và nắng như nhau; rơm mục và tro lấy từ cùng một khối lượng rơm ban đầu, và trồng nhiều chậu mỗi bên.',
              'A fair test keeps plant, pots, soil, water and sun identical; mulch and ash come from the same starting mass of straw, with multiple pots per side.'),
            { svg: figA2, alt: q('Hai nhóm chậu rau giống nhau: bên trái phủ rơm mục, bên phải rắc tro rơm, ở giữa có dấu hỏi.', 'Two matching groups of vegetable pots: left with rotted straw mulch, right with straw ash, question mark in between.') }),
          {
            id: 'c8dr-a3', type: 'open', kind: 'explain',
            prompt: q('Chú hàng xóm nói: "Đốt cho nhanh, tro lại tốt đất". Con đáp thế nào cho lễ phép, đúng và không bắt lỗi chú?',
              'Your neighbour says: "Burning is fast and ash is good for soil." How do you reply politely and accurately without blaming him?'),
            figure: { svg: figA3, alt: q('Khung trung tính có câu nói của chú hàng xóm bên trái và dấu hỏi cho lời đáp của con bên phải.', 'Neutral frame with the neighbour’s remark on the left and a question mark for your reply on the right.') },
            points: [
              q('Ghi nhận đốt nhanh, kịp vụ và tro có giữ lại một phần kali, lân cho đất.', 'Acknowledge burning is fast for tight schedules and ash keeps some K and P.'),
              q('Nói nhẹ rằng lửa làm mất phần lớn đạm, chất hữu cơ và khói gây hại không khí.', 'Gently note fire loses most nitrogen and organic matter, while smoke pollutes air.'),
              q('Nêu cách khác như cuộn rơm hay ủ mục, đồng thời hiểu mỗi cách tốn thêm công.', 'Mention baling or composting while noting each takes extra labour or time.')
            ],
            model: q('Dạ con hiểu vụ gấp nên đốt gọn và tro cũng có ít kali ạ. Nhưng con học là lửa làm bay mất phần lớn đạm với chất tơi đất, khói lại cay mắt. Nếu cuộn rơm hay ủ mục thì đỡ mất phân hơn, dù đúng là tốn thêm công và thời gian chú ạ.',
              'I see why burning is fast for a tight crop, and ash does keep some potassium. I learned fire loses most nitrogen and humus while smoke stings eyes. Baling or composting saves more nutrients, though I know they take extra time and labour.'),
            explain: q('Lời đáp cần tôn trọng thực tế gấp vụ của chú, thừa nhận phần khoáng tro giữ lại, rồi nhẹ nhàng nêu phần đạm mất đi, tác hại khói và các cách thay thế cùng mặt tốn công của chúng.',
              'A good reply respects tight farm schedules, acknowledges minerals left in ash, and gently shares nitrogen loss, smoke impact and alternatives with their trade-offs.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (không đốt gì): lấy 20 hạt đậu làm 1 phần rơm — 10 hạt là nitrogen và 10 hạt là potassium. Bốc bỏ sang cốc "khói" theo số thật: 8 hạt nitrogen và 2 hạt potassium; phần còn lại bỏ vào cốc "tro". Vẽ lại hai cốc và viết 2 câu nói tro thiếu gì.',
          'At-home task (no fire): take 20 beans as 1 straw portion — 10 nitrogen and 10 potassium. Move 8 nitrogen and 2 potassium beans into a "smoke" cup; put the rest into an "ash" cup. Draw both cups and write 2 sentences on what ash lacks.')
      },
      review: {
        cards: [
          { id: 'c8dr-r1', front: q('Cả tấn rơm cháy xong biến đi đâu, khối lượng có mất không?', 'Where does a tonne of burned straw go, and is mass lost?'),
            back: q('Không mất đi đâu cả. Carbon và hydrogen trong rơm kết hợp với oxygen của không khí thành carbon dioxide và hơi nước bay đi; tổng khối lượng rơm và oxygen bằng tổng khối lượng tro, khí và khói.', 'Nothing vanishes. Carbon and hydrogen in straw combine with oxygen from air into carbon dioxide and water vapour; straw plus oxygen equals ash, gases and smoke combined.') },
          { id: 'c8dr-r2', front: q('Vì sao khí sinh ra khi đốt rơm có thể nặng hơn khối lượng rơm ban đầu?', 'Why can gases from burning straw weigh more than the original straw?'),
            back: q('Vì rơm kết hợp thêm một lượng lớn oxygen từ không khí để tạo ra carbon dioxide và hơi nước (đo ở Đà Nẵng: 1 tấn rơm sinh khoảng 1 160 kg carbon dioxide).', 'Because straw joins with a large mass of oxygen from the air to form carbon dioxide and water vapour (Da Nang data: about 1 160 kg carbon dioxide per tonne of straw).') },
          { id: 'c8dr-r3', front: q('Khi đốt rơm, chất dinh dưỡng nào mất nhiều nhất và chất nào phần lớn ở lại tro?', 'When straw burns, which nutrient is mostly lost and which mostly stays in ash?'),
            back: q('Nitrogen mất nhiều nhất (khoảng 80% bay theo khói). Potassium và phosphorus phần lớn ở lại tro, nhưng tro dễ bị gió thổi, mưa rửa trôi và mất hết chất hữu cơ làm tơi đất.', 'Nitrogen is lost most (about 80% in smoke). Most potassium and phosphorus stay in ash, yet ash easily blows or washes away and soil-loosening organic matter is lost.') },
          { id: 'c8dr-r4', front: q('Rơm chất đống dày hoặc còn ẩm cháy khác gì rơm khô trải mỏng?', 'How does thick or wet straw burn compared with dry thinly spread straw?'),
            back: q('Đống dày hoặc ẩm làm thiếu oxygen và hạ nhiệt nên cháy không hết, sinh nhiều bụi mịn (gấp hơn hai lần so với trải mỏng) và nhiều khí carbon monoxide độc hơn.', 'Thick or wet piles lack oxygen and cool the fire, causing incomplete burning with over twice the fine dust and more toxic carbon monoxide.') },
          { id: 'c8dr-r5', front: q('Có những cách xử lí rơm nào thay cho đốt, và cần nhớ quy tắc an toàn gì?', 'What alternatives exist to burning straw, and what safety rule applies?'),
            back: q('Có thể cuộn rơm, trồng nấm, phủ gốc hoặc ủ vi sinh đủ ngày trước khi cày vùi (không vùi rơm tươi ngập nước ngay). Trẻ không lại gần chỗ đốt đồng, tránh khói dày, đóng cửa, báo người lớn và không tự châm lửa.', 'Straw can be baled, used for mushrooms, mulched, or composted long enough before ploughing in. Children stay away from field fires, avoid thick smoke, close doors, tell adults and never light fires.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
