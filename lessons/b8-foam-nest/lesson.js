/* Lesson: b8-foam-nest — Cục bọt trắng trên cây: sao ếch không đẻ trứng xuống ao? /
 * A ball of white foam in a tree: why not lay eggs in the pond?:
 * một số loài ếch cây sống trên bụi cây ven ao, vũng nước ở vùng nhiệt đới; vào đêm mưa ẩm, hai
 * con ếch leo lên nhánh cây chìa ra mặt nước, con cái tiết chất nhầy trong lúc đẻ trứng còn chân
 * sau đánh mạnh lên thành cục bọt trắng ôm lấy hàng trăm trứng; ổ bọt giúp trứng tránh cá và các
 * loài ăn trứng dưới nước, đồng thời giữ ẩm trên không khí; khi trứng nở, nòng nọc nhỏ nằm trong
 * bọt ít ngày rồi cục bọt mềm ra, rã dần để nòng nọc rớt thẳng xuống nước bơi đi; số đo thật ở
 * Thái Lan năm 2006 ghi nhận mỗi ổ có khoảng 500 trứng; nghiên cứu ở Việt Nam năm 2026 ghi nhận
 * nòng nọc ở trong bọt khoảng 1 tới 2 ngày sau khi nở; nghiên cứu ở Nhật Bản năm 2006 đo bên trong
 * ổ bọt mát hơn không khí tới 6 °C vào buổi trưa; không phải loài ếch nào cũng làm ổ bọt và ếch
 * không "tính trước" mà đó là đặc điểm thích nghi hình thành qua tự nhiên; an toàn: chỉ nhìn, không
 * bắt ếch và không rờ ổ; ra bờ ao phải có người lớn đi cùng, đứng xa mép nước (bài mở rộng phần
 * Môi trường và các nhân tố sinh thái, KHTN 8).
 *
 * Kĩ năng đo:
 * - b8-he-why: b8he-c1 b8he-p1 b8he-p2 b8he-p3 b8he-a1
 * - b8-he-act: b8he-c2 b8he-p4 b8he-p5 b8he-p6 b8he-a2 b8he-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Sheridan 2008, luận án tiến sĩ Đại học California, https://escholarship.org/uc/item/84x625k0
 *   [trích]: khảo sát ở Thái Lan năm 2006 ghi nhận mỗi ổ bọt của ếch cây có khoảng 500 trứng; ổ
 *   treo trên cành cây chìa ra mặt nước giúp tránh kẻ ăn trứng dưới nước.
 * - Vassilieva & Nguyen 2026, Vertebrate Zoology, https://doi.org/10.3897/vz.76.e205950 [trích]:
 *   quan sát ở Việt Nam cho thấy nòng nọc mới nở còn nằm trong khối bọt khoảng 1 tới 2 ngày trước
 *   khi bọt rã dần và nòng nọc rơi xuống nước.
 * - Kusano và cộng sự 2006, Herpetological Journal,
 *   https://www.thebhs.org/publications/the-herpetological-journal/volume-16-number-2-april-2006/434-07-ecological-functions-of-the-foam-nests-of-the-japanese-treefrog-i-rhacophorus-arboreus-i-amphibia-rhacophoridae
 *   [trích]: đo nhiệt độ ổ bọt ếch cây ở Nhật Bản thấy bên trong ổ mát hơn không khí bên ngoài tới
 *   6 °C vào buổi trưa nắng, giúp trứng đỡ quá nóng và đỡ khô.
 *
 * Quy ước số liệu: bài toán 480 trứng ở b8he-p4 (75%, một phần mười), bảng bốn ao A–D ở b8he-p6
 * (15 tới 90 ngày, 0 tới 6 con/m²), vòi tưới ở b8he-a1, thí nghiệm cọc 1 m và 2 m ở b8he-a2, và
 * ổ bọt mẫu 4 ngày ở trò 1 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-foam-nest/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, oval = D.oval,
    leafyBranch = D.leafyBranch, foamNest = D.foamNest, treeFrog = D.treeFrog,
    tadpole = D.tadpole, pondStrip = D.pondStrip, sunIcon = D.sunIcon,
    windLines = D.windLines, fishIcon = D.fishIcon,
    checkMark = D.checkMark, crossMark = D.crossMark;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', AMBER = '#d97706', SLATE = '#64748b',
    SKY = '#e0f2fe', WATER = '#7dd3fc', BARK = '#78350f', DIRT = '#d6b38c',
    LEAF = '#22c55e', DARK_LEAF = '#166534';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (ngày|giờ|tuần|trứng|con|ổ|câu|cây|m|cm|°C|muỗng)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (days?|hours?|weeks?|eggs?|tadpoles?|nests?|cases?|trees?|m|cm|°C|spoons?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: white foam ball on leafy branch above pond -> ? ---------- */
  var figHook = card(
    rect(16, 20, 168, 148, SKY, LINE, 2, 10) +
    pondStrip(18, 128, 164, 38) +
    leafyBranch(20, 74, 152, 76, 4.4) +
    foamNest(102, 86, 0.96, {}) +
    treeFrog(58, 60, 0.72, {}) +
    fishIcon(118, 148, 0.85, true) +
    go(190, 94, 224, 94, SURF, 5) +
    rect(232, 28, 150, 132, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(307, 110, '?', RED, 40) +
    lab(100, 202, 'bọt trên cây', 'foam on twig', BLUE) +
    lab(300, 202, 'vì sao thế?', 'why up here?', RED),
    238
  );

  /* ---------- learning part 1: whipping foam, avoiding fish, moist air, hatching, melting drop ---------- */
  var figWhip = card(
    rect(16, 22, 168, 148, '#1e293b', LINE, 2, 10) +
    path('M42,32 L38,48 M82,30 L78,46 M132,32 L128,48', '#38bdf8', 2, ' stroke-linecap="round"') +
    pondStrip(18, 132, 164, 36) +
    leafyBranch(20, 84, 154, 84, 4) +
    treeFrog(76, 72, 0.85, { kick: true }) +
    foamNest(118, 92, 0.82, { eggs: true }) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, SKY, LINE, 2, 10) +
    pondStrip(218, 132, 164, 36) +
    leafyBranch(220, 74, 356, 76, 4) +
    foamNest(300, 88, 1.05, { eggs: true }) +
    lab(100, 212, 'đánh bọt', 'whips foam', BLUE) +
    lab(300, 212, 'trứng ở bọt', 'eggs in foam', GREEN),
    252
  );

  var figDodgeFish = card(
    rect(16, 22, 368, 148, SKY, LINE, 2, 10) +
    pondStrip(18, 118, 364, 50) +
    leafyBranch(24, 62, 240, 66, 4.4) +
    foamNest(176, 74, 0.92, { eggs: true }) +
    fishIcon(110, 144, 1.05, false) +
    fishIcon(252, 146, 1.05, true) +
    path('M176,104 V116', RED, 2, ' stroke-dasharray="3 3"') +
    crossMark(176, 112, 6) +
    lab(200, 212, 'treo cao trên ao: cá khó tới', 'above water: fish stay below', BLUE),
    252
  );

  var figKeepMoist = card(
    rect(16, 22, 168, 148, SKY, LINE, 2, 10) +
    sunIcon(148, 44, 10) +
    leafyBranch(22, 92, 152, 92, 3.8) +
    dot(84, 82, 4, '#fef08a', AMBER) + dot(96, 84, 4, '#fef08a', AMBER) + dot(108, 82, 4, '#fef08a', AMBER) +
    crossMark(144, 126, 7) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, '#f0fdf4', GREEN, 2, 10) +
    leafyBranch(222, 76, 358, 76, 3.8) +
    foamNest(300, 88, 1.05, { eggs: true }) +
    checkMark(354, 134) +
    lab(100, 212, 'trứng dễ khô', 'bare eggs dry', RED) +
    lab(300, 212, 'bọt giữ ẩm', 'foam keeps damp', GREEN),
    252
  );

  var figHatchDrop = card(
    rect(16, 22, 168, 148, SKY, LINE, 2, 10) +
    pondStrip(18, 128, 164, 38) +
    leafyBranch(22, 64, 152, 66, 3.8) +
    foamNest(102, 76, 0.92, {}) +
    tadpole(96, 74, 0.65, false) + tadpole(108, 80, 0.65, true) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, SKY, LINE, 2, 10) +
    pondStrip(218, 124, 164, 42) +
    leafyBranch(222, 58, 352, 60, 3.8) +
    foamNest(300, 70, 0.82, { melting: true }) +
    go(300, 98, 300, 122, SURF, 3.8) +
    tadpole(268, 144, 0.82, false) + tadpole(322, 148, 0.82, true) +
    lab(100, 212, 'nở trong bọt', 'hatch in foam', AMBER) +
    lab(300, 212, 'rã rồi rớt ao', 'melt and drop', BLUE),
    252
  );

  /* ---------- learning part 2: figRealNum (exact layout), habitat factors, not all frogs, watch safely ---------- */
  var figRealNum = card(
    lab(200, 34, 'Số đo ngoài tự nhiên', 'Measured in nature', BLUE) +
    rect(14, 62, 372, 58, '#e0f2fe', SURF, 2, 10) +
    lab(200, 86, 'Thái 2006: ~500 trứng', 'Thai 2006: ~500 eggs', INK) +
    rect(14, 132, 372, 58, '#dcfce7', GREEN, 2, 10) +
    lab(200, 154, 'VN 2026: ở bọt 1–2 ngày', 'VN 2026: 1–2 days in foam', INK),
    208
  );

  var figFactors = card(
    rect(16, 22, 168, 148, SKY, LINE, 2, 10) +
    sunIcon(64, 54, 10) +
    windLines(102, 52, 56, 2) +
    path('M56,118 L52,134 M84,118 L80,134 M112,118 L108,134', SURF, 2.4, ' stroke-linecap="round"') +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, '#f0fdf4', GREEN, 2, 10) +
    pondStrip(218, 126, 164, 42) +
    leafyBranch(222, 74, 340, 74, 3.8) +
    treeFrog(276, 62, 0.72, {}) +
    fishIcon(316, 146, 0.88, true) +
    lab(100, 212, 'vô sinh: nắng', 'abiotic: sun', BLUE) +
    lab(300, 212, 'hữu sinh: cá', 'biotic: fish', GREEN),
    252
  );

  var figNotAll = card(
    rect(16, 22, 168, 148, SKY, LINE, 2, 10) +
    pondStrip(18, 124, 164, 44) +
    leafyBranch(20, 68, 150, 70, 3.8) +
    foamNest(102, 80, 0.86, { eggs: true }) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, SKY, LINE, 2, 10) +
    pondStrip(218, 114, 164, 54) +
    dot(266, 134, 4, INK) + dot(278, 138, 4, INK) + dot(290, 132, 4, INK) + dot(302, 138, 4, INK) + dot(314, 134, 4, INK) +
    lab(100, 212, 'vài loài ếch', 'some frogs', GREEN) +
    lab(300, 212, 'loài đẻ nước', 'pond layers', BLUE),
    252
  );

  var figSafeWatch = card(
    rect(16, 22, 368, 148, '#f0fdf4', GREEN, 2, 10) +
    rect(18, 122, 174, 46, DIRT, null, 0, 4) +
    pondStrip(190, 126, 192, 42) +
    leafyBranch(216, 74, 344, 76, 4) +
    foamNest(292, 86, 0.84, {}) +
    /* Adult & child standing well back from edge */
    dot(64, 82, 9, '#fcd34d', LINE) + rect(52, 92, 24, 32, BLUE, LINE, 1.5, 4) +
    dot(106, 94, 7, '#fcd34d', LINE) + rect(97, 102, 18, 22, GREEN, LINE, 1.5, 4) +
    path('M134,94 H210', SLATE, 2, ' stroke-dasharray="4 4"') +
    lab(200, 212, 'đi cùng người lớn, chỉ nhìn', 'with an adult, look only', GREEN),
    252
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    rect(16, 18, 168, 108, SKY, LINE, 2, 10) +
    pondStrip(18, 94, 164, 30) +
    leafyBranch(20, 56, 150, 58, 3.4) +
    foamNest(100, 66, 0.72, { eggs: true }) +
    rect(216, 18, 168, 108, SKY, LINE, 2, 10) +
    pondStrip(218, 92, 164, 32) +
    leafyBranch(220, 50, 346, 52, 3.4) +
    foamNest(298, 60, 0.62, { melting: true }) +
    tadpole(274, 108, 0.7, false) + tadpole(322, 110, 0.7, true) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(100, 168, 'bọt giữ ẩm', 'foam holds damp', BLUE) +
    lab(300, 168, 'rã rồi rớt ao', 'melt then drop', GREEN) +
    lab(100, 228, 'tránh cá ao', 'dodge fish', AMBER) +
    lab(300, 228, 'nhìn từ xa', 'look from afar', RED),
    274
  );

  /* ---------- question figures (STRICTLY NEUTRAL, NO answers shown!) ---------- */
  /* figC1: sunny 2 days, nest on branch + ? */
  var figC1 = card(
    rect(16, 22, 214, 144, SKY, LINE, 2, 10) +
    sunIcon(194, 48, 11) +
    pondStrip(18, 128, 210, 36) +
    leafyBranch(22, 82, 164, 84, 4) +
    foamNest(112, 92, 0.96, { eggs: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'vỏ ngoài khô mỏng giúp gì?', 'how does thin dry crust help?', BLUE),
    248
  );

  /* figC2: nest in sun with thermometer beside? Neutral: nest on branch + midday sun + ? */
  var figC2 = card(
    rect(16, 22, 214, 144, SKY, LINE, 2, 10) +
    sunIcon(60, 48, 11) +
    leafyBranch(28, 88, 198, 88, 4) +
    foamNest(122, 98, 0.96, {}) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'kiểm tra nhiệt độ ra sao?', 'how to test temperature?', BLUE),
    248
  );

  /* figP1 (connect): neutral white panel with nest + sun, drops, wind, small insect icon + ? */
  var figP1 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    leafyBranch(62, 74, 178, 74, 3.6) +
    foamNest(122, 84, 0.84, {}) +
    sunIcon(44, 46, 9) +
    windLines(24, 120, 44, 2) +
    path('M192,42 L188,56 M206,42 L202,56', SURF, 2.2, ' stroke-linecap="round"') +
    /* small fly silhouette */
    oval(194, 128, 6, 4, INK, null) + oval(190, 122, 5, 2.5, '#cbd5e1', SLATE, -25) + oval(198, 122, 5, 2.5, '#cbd5e1', SLATE, 25) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'đâu là nhân tố hữu sinh?', 'which is a biotic factor?', BLUE),
    248
  );

  /* figP2 (find-error): neutral frame showing foam nest on branch above pond + ? */
  var figP2 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    pondStrip(18, 126, 210, 38) +
    leafyBranch(26, 68, 188, 70, 3.8) +
    foamNest(118, 80, 0.96, { eggs: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'mọi trứng đều thành ếch?', 'does every egg survive?', RED),
    248
  );

  /* figP3 (what-if): nest melting over cracked dry ground instead of water + ? */
  var figP3 = card(
    rect(16, 22, 214, 144, SKY, LINE, 2, 10) +
    rect(18, 126, 210, 38, DIRT, null, 0, 4) +
    path('M42,138 L66,148 L56,160 M130,136 L154,146 L144,160', BARK, 1.8) +
    leafyBranch(24, 62, 182, 64, 3.8) +
    foamNest(114, 74, 0.88, { melting: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'vũng cạn: nòng nọc ra sao?', 'puddle dries: what next?', RED),
    248
  );

  /* figP4 (numeric): 4 data tiles + ? box, ZERO answers or intermediates (360, 36, 324, 432) */
  var figP4 = card(
    rect(8, 14, 186, 64, '#e0f2fe', SURF, 2, 10, ' class="p4-tile"') +
    lab(101, 38, '480 trứng/ổ', '480 eggs/nest', BLUE) +
    rect(206, 14, 186, 64, '#dcfce7', GREEN, 2, 10, ' class="p4-tile"') +
    lab(299, 38, '75% nở ra', '75% hatch', GREEN) +
    rect(8, 88, 186, 64, '#fef3c7', AMBER, 2, 10, ' class="p4-tile"') +
    lab(101, 112, '1/10 lên bờ', '1/10 on bank', AMBER) +
    rect(206, 88, 186, 64, '#f1f5f9', SLATE, 2, 10, ' class="p4-tile"') +
    lab(299, 112, 'còn lại: ao', 'rest: pond', SLATE) +
    rect(156, 162, 88, 44, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(200, 194, '?', RED, 30) +
    lab(200, 236, 'mấy con rơi xuống nước?', 'how many reach water?', RED),
    274
  );

  /* figP5 (order): ONLY five empty numbered boxes joined by arrows */
  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356];
    var s = '';
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 74, 54, 62, '#dbeafe', BLUE, 2.5, 10) + same(cx, 114, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 105, xs[i + 1] - 30, 105, LINE, 3.5);
    });
    return card(s, 176);
  })();

  /* figP6 (table): 4 supposed ponds A-D, ALL rows neutral white, NO results */
  var figP6 = (function () {
    var rows = [
      ['A', '90 ngày', '90 days', '6 con/m²', '6 / m²'],
      ['B', '15 ngày', '15 days', '0 con/m²', '0 / m²'],
      ['C', '70 ngày', '70 days', '0 con/m²', '0 / m²'],
      ['D', '30 ngày', '30 days', '4 con/m²', '4 / m²']
    ];
    var s = lab(48, 28, 'Ao', 'Pond', INK) +
      lab(170, 28, 'Còn nước', 'Holds water', BLUE) +
      lab(314, 28, 'Cá nhỏ', 'Small fish', AMBER) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(4, y0, 392, 58, '#ffffff', '#cbd5e1', 1.4, 6) +
        same(48, y0 + 37, r[0], INK) +
        lab(170, y0 + 24, r[1], r[2], INK) +
        lab(314, y0 + 24, r[3], r[4], INK);
    });
    return card(s + lab(200, 340, 'ao nào hợp nhất?', 'which pond fits best?', BLUE), 380);
  })();

  /* figA1: left bank intact nests vs right bank with overhead sprinkler pipe + ? */
  var figA1 = card(
    rect(16, 22, 214, 144, SKY, LINE, 2, 10) +
    pondStrip(18, 128, 210, 36) +
    leafyBranch(20, 72, 104, 74, 3.6) +
    foamNest(72, 82, 0.72, {}) +
    path('M122,28 V160', SLATE, 1.8, ' stroke-dasharray="4 3"') +
    leafyBranch(132, 74, 222, 76, 3.6) +
    rect(170, 34, 12, 14, SLATE, LINE, 1.4, 2) +
    path('M170,48 L152,66 M176,48 L176,68 M182,48 L200,66', SURF, 2, ' stroke-linecap="round"') +
    foamNest(176, 86, 0.62, { melting: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'nghi do đâu, thử thế nào?', 'what cause, how to test?', BLUE),
    244
  );

  /* figA2: low branch stake (1 m) vs high branch stake (2 m) beside pond + ? */
  var figA2 = card(
    rect(16, 22, 214, 144, SKY, LINE, 2, 10) +
    pondStrip(18, 128, 210, 36) +
    path('M66,128 V90 M154,128 V52', BARK, 4.5, ' stroke-linecap="round"') +
    leafyBranch(66, 94, 106, 94, 3) +
    leafyBranch(154, 56, 198, 56, 3) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'cành thấp hay cành cao?', 'low or high branches?', BLUE),
    244
  );

  /* figA3 (open): STRICTLY NEUTRAL — foam ball on branch above pond + stick pointing nearby + ? */
  var figA3 = card(
    rect(24, 30, 204, 126, '#f8fafc', LINE, 2, 10) +
    pondStrip(26, 124, 200, 30) +
    leafyBranch(32, 68, 184, 70, 3.8) +
    foamNest(122, 80, 0.86, {}) +
    path('M42,118 L86,96', BARK, 3.2, ' stroke-linecap="round"') +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 194, 'con sẽ nói gì với em?', 'what will you tell them?', BLUE),
    234
  );

  var altWhip = q('Bên trái là đêm mưa có ếch cây dùng chân sau đánh chất nhầy thành bọt; bên phải là cục bọt trắng ôm trứng trên nhánh cây trên ao.',
    'Left: on a rainy night a treefrog whips mucus into foam with hind legs; right: white foam holding eggs on a branch over water.');
  var altMoist = q('Bên trái là trứng trần dưới nắng có dấu chéo đỏ; bên phải là trứng trong khối bọt giữ ẩm có dấu tích xanh.',
    'Left: bare eggs under sun with a red cross; right: eggs inside moist foam with a green tick.');
  var altHatch = q('Bên trái là nòng nọc nhỏ mới nở còn trong bọt; bên phải là cục bọt rã dần để nòng nọc rớt xuống ao bơi đi.',
    'Left: newly hatched tadpoles inside foam; right: melting foam letting tadpoles drop into pond water.');
  var altSafe = q('Người lớn và học sinh đứng xa mép ao nhìn ổ bọt trắng treo trên nhánh cây chìa ra mặt nước.',
    'An adult and student standing well back from a pond edge watching a white foam nest on an overhanging branch.');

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
    id: 'b8-foam-nest',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Nhân tố sinh thái. Một số loài ếch cây đánh chất nhầy thành cục bọt trắng treo trên ao. Cách đẻ trứng ấy giúp gì?',
      'An extension on Ecological factors. Some treefrogs whip mucus into white foam above ponds. How does that help their eggs?'),
    terms: [
      q('môi trường sống', 'habitat'),
      q('nhân tố vô sinh', 'abiotic factor'),
      q('nhân tố hữu sinh', 'biotic factor'),
      q('độ ẩm', 'humidity'),
      q('ánh sáng', 'light'),
      q('nhiệt độ', 'temperature'),
      q('quần thể', 'population'),
      q('quan hệ sinh vật ăn sinh vật', 'predator-prey relationship'),
      q('thích nghi', 'adaptation')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Minh Tiger', verified: '2027-01-01', title: q('Ổ bọt trắng của ếch cây ven ao (tiếng Việt)', 'Treefrog white foam nest by a pond (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=M2SXuQy9eWk' },
      { kind: 'video', lang: 'en', source: 'BBC Earth', verified: '2027-01-01', title: q('Ếch cây đánh bọt đẻ trứng trên mặt nước (tiếng Anh)', 'Treefrogs whipping foam nests above water'), url: 'https://www.youtube.com/watch?v=kFSUhHFU7q0' }
    ],
    steps: {
      hook: {
        scenario: q('Sau đêm mưa mùa hè, trên nhánh cây chìa ra mặt ao đôi khi treo một cục bọt trắng xốp cỡ nắm tay. Bên trong cục bọt ấy là hàng trăm trứng của một số loài **ếch cây**.',
          'After a summer rain night, a fist-sized ball of white foam sometimes hangs on a branch over a pond. Inside that foam sit hundreds of eggs of certain **treefrogs**.'),
        prompt: q('Theo con, vì sao một số loài ếch cây lại đẻ trứng trong cục bọt treo trên cành cây thay vì đẻ thẳng xuống ao?',
          'Why do you think some treefrogs lay eggs in a foam ball on a branch instead of straight into the pond?'),
        figure: { svg: figHook, alt: q('Cục bọt trắng treo trên nhánh cây có lá xanh chìa ra mặt ao bên dưới có cá bơi; mũi tên chỉ sang khung dấu hỏi.',
          'A white foam ball hanging on a leafy branch over a pond with a swimming fish below; an arrow points to a question mark box.') },
        options: [
          { text: q('Để trứng tránh cá dưới nước mà vẫn được giữ ẩm', 'So eggs avoid pond fish while staying moist') },
          { text: q('Vì nước ao ban đêm quá lạnh nên trứng ở dưới không nở được', 'Because pond water is too cold at night for any egg to hatch') },
          { text: q('Vì cha mẹ muốn ở gần để ngồi ấp trứng như chim ấp trứng', 'Because the parents stay close to sit on the eggs as birds do') }
        ],
        answer: 0,
        reveal: q('Ếch cây không ngồi ấp trứng như chim. Treo trứng trong khối bọt trên cành giúp tránh cá và các loài ăn trứng dưới ao, đồng thời giữ ẩm cho trứng. Khi bọt rã ra, nòng nọc mới rớt xuống nước.',
          'Tree frogs do not sit on eggs as birds do. Hanging eggs in foam on a branch avoids fish and pond egg-eaters while keeping eggs moist. Once the foam melts, tadpoles drop into water.')
      },
      explore: {
        intro: q('Ổ bọt mẫu giữ ẩm 4 ngày và các tình huống ở trò 1 đều là giả sử. Con chọn một câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The 4-day sample nest and cases in game 1 are supposed models. Pick a case, guess first, then see the result. Only your first guess counts.'),
        widget: 'b8-foam-nest/lab',
        tasks: [
          { id: 'b8he-t1', auto: true, text: q('Mở Ổ còn ẩm lâu hơn hay mau khô hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Stays moist longer or dries faster? Get 4 cases right on the first guess.') },
          { id: 'b8he-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'b8he-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, những nhân tố vô sinh nào làm ổ bọt khô mau hơn hoặc giữ ẩm lâu hơn?', 'Answer for yourself, then tick: in game 1, which abiotic factors make a foam nest dry faster or stay moist longer?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Cục bọt trắng hình thành và bảo vệ trứng ra sao?', 'How is the white foam made and how does it protect eggs?'),
            items: [
              { svg: figWhip, alt: altWhip,
                text: q('Đêm mưa ẩm, hai con ếch leo lên cành chìa ra nước; chân sau đánh chất nhầy thành bọt ôm trứng.', 'On humid rainy nights, two frogs climb an overhanging branch and whip mucus with hind legs into foam around eggs.') },
              { svg: figDodgeFish, alt: q('Ổ bọt treo trên nhánh cây chìa ra mặt ao có hai con cá bơi bên dưới, không với tới được ổ bọt.', 'A foam nest on an overhanging branch above a pond with two fish swimming below, unable to reach it.'),
                text: q('Treo ổ trên cành giúp trứng né cá dưới ao, tránh **quan hệ sinh vật ăn sinh vật** trong nước.', 'Hanging above water dodges pond fish and underwater **predator-prey relationships**.') },
              { svg: figKeepMoist, alt: altMoist,
                text: q('Trên không khí, trứng trần dễ mất nước; khối bọt xốp giữ **độ ẩm** bao quanh trứng trong vài ngày đầu.', 'In air, bare eggs lose water fast; foamy bubbles keep **humidity** around the eggs during the first days.') },
              { svg: figHatchDrop, alt: altHatch,
                text: q('Trứng nở thành nòng nọc nằm trong bọt ít ngày; bọt mềm rã dần để nòng nọc rớt xuống nước.', 'Eggs hatch into tadpoles inside foam for a couple of days; then foam melts and drops them into water.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Cục bọt là nước miếng hay xà bông? Không. Đó là chất nhầy con cái tiết ra lúc đẻ, được chân sau đánh lên thành bọt.', 'Is the foam saliva or soap? No. It is mucus released by the female during egg-laying, whipped into foam by hind legs.') },
          {
            type: 'check',
            question: mc('b8he-c1', 'explain',
              q('Giả sử trời nắng hai ngày liền, mặt ngoài cục bọt khô thành một lớp mỏng nhưng bên trong vẫn ẩm ướt. Lớp khô mỏng bên ngoài giúp gì cho trứng?',
                'Suppose two sunny days dry the outer surface of a foam ball into a thin crust while the inside stays wet. How does that thin outer layer help the eggs?'),
              [
                [q('Làm ổ nặng hơn để gió khó thổi rớt khỏi nhánh cây cao', 'Makes the nest heavier so the wind cannot blow it off the high twig'),
                  q('Bọt mất bớt nước thì nặng thêm hay nhẹ đi? Con nghĩ tiếp về phần bên trong còn ướt nhé?', 'When foam loses water, does it get heavier or lighter? Now think about the wet inside?')],
                [q('Hút thêm nước từ cành cây đưa ngược vào nuôi trứng lớn', 'Pulls extra water from the woody branch into the eggs'),
                  q('Cục bọt có rễ hay ống nào nối vô bên trong cành cây không?', 'Does the foam have any root or tube that reaches inside the twig?')],
                [q('Chắn bớt nắng gió, làm chậm bay hơi giữ cho trứng đỡ khô', 'Blocks sun and wind, slowing evaporation so eggs stay moist'),
                  q('Lớp mặt ngoài khô mỏng hoạt động như tấm che nắng gió, giảm bay hơi để phần ruột giữ ẩm cho trứng.', 'That thin dry crust shields against sun and wind, slowing evaporation so the core stays damp.'), true],
                [q('Giữ trứng nằm yên trong bọt cho tới khi chúng thành ếch con', 'Keeps the eggs inside the foam until they have become small frogs'),
                  q('Con nhớ lại: nòng nọc ở trong bọt bao lâu rồi đi đâu?', 'Think back: how long do tadpoles stay in the foam, and where do they go next?')]
              ],
              q('Khi nắng làm lớp mặt ngoài khô mỏng lại, lớp này chắn bớt ánh sáng và gió thổi trực tiếp. Nhờ đó nước bên trong bay hơi chậm hơn, giữ trứng không bị khô.',
                'As sunlight dries the outer surface into a thin crust, it shields against direct light and wind. Water inside evaporates more slowly, keeping eggs from drying out.'),
              { svg: figC1, alt: q('Ổ bọt trắng trên nhánh cây dưới nắng và mặt ao bên dưới ở bên trái, khung dấu hỏi ở bên phải.', 'A white foam nest on a branch under sun above a pond on the left, beside a question mark box on the right.') })
          },
          {
            type: 'chain',
            title: q('Số đo ngoài tự nhiên và cách quan sát an toàn', 'Field numbers and how to watch safely'),
            items: [
              { svg: figRealNum, alt: q('Hai khung số đo ngoài tự nhiên: nghiên cứu ở Thái Lan năm 2006 ghi khoảng 500 trứng mỗi ổ; nghiên cứu ở Việt Nam năm 2026 ghi nòng nọc ở trong bọt 1 tới 2 ngày.', 'Two field measurement boxes: Thailand 2006 study about 500 eggs per nest; Vietnam 2026 study 1 to 2 days in foam.'),
                text: q('Thái Lan 2006: ~500 trứng mỗi ổ; Việt Nam 2026: nòng nọc ở bọt 1 tới 2 ngày.', 'Thailand 2006: ~500 eggs per nest; Vietnam 2026: tadpoles stay in foam 1 to 2 days.') },
              { svg: figFactors, alt: q('Bên trái là nắng, gió và mưa (nhân tố vô sinh); bên phải là ếch cây trên cành và cá dưới ao (nhân tố hữu sinh).', 'Left: sun, wind and rain (abiotic factors); right: treefrog on a branch and fish in the pond (biotic factors).'),
                text: q('**Ánh sáng**, **nhiệt độ**, **độ ẩm** là **nhân tố vô sinh**; ếch và cá là **nhân tố hữu sinh**.', '**Light**, **temperature** and **humidity** are **abiotic factors**; frogs and fish are **biotic factors**.') },
              { svg: figNotAll, alt: q('Bên trái là ổ bọt trên cành của vài loài ếch cây; bên phải là chùm trứng đẻ thẳng trong nước của nhiều loài ếch khác.', 'Left: foam nest on a branch for some treefrogs; right: egg clump laid directly in water for many other frogs.'),
                text: q('Không phải loài ếch nào cũng làm ổ bọt; đây là nét **thích nghi** riêng của một số loài ếch cây.', 'Not all frogs make foam nests; this is a distinct **adaptation** of certain treefrog species.') },
              { svg: figSafeWatch, alt: altSafe,
                text: q('Ếch không “tính trước” chuyện mai sau; cách làm ổ này hình thành dần theo **môi trường sống** tự nhiên.', 'Frogs do not plan ahead; this nesting habit fits their natural **habitat** through long-term survival.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Nòng nọc ở luôn trong bọt tới khi mọc chân? Không. Nòng nọc chỉ ở trong bọt ít ngày rồi rớt xuống nước mới lớn lên.', 'Do tadpoles stay in foam until growing legs? No. They stay only a couple of days before dropping into water to grow.') },
          {
            type: 'check',
            question: mc('b8he-c2', 'real-world',
              q('Giả sử một nhóm muốn kiểm tra xem buổi trưa nắng, bên trong ổ bọt có mát hơn không khí bên ngoài không. Cách đo nào đáng tin nhất?',
                'Suppose a group wants to test whether the inside of a foam nest is cooler than outside air at midday. Which plan is most reliable?'),
              [
                [q('Đo 6 ổ: 1 nhiệt kế trong ổ, 1 cạnh ổ, đọc cùng giờ 5 ngày', 'Check 6 nests: 1 probe inside and 1 beside, read hourly for 5 days'),
                  q('Đo nhiều ổ, đặt cặp nhiệt kế trong và ngay cạnh ổ rồi đọc cùng thời điểm trong nhiều ngày giúp so sánh công bằng.', 'Measuring several nests with paired thermometers inside and beside at the same times over several days gives a fair test.'), true],
                [q('Chạm tay vào 1 ổ bọt lúc sáng sớm rồi đoán nhiệt độ buổi trưa', 'Touch 1 foam nest early in the morning and guess midday heat'),
                  q('Vừa không nên rờ vào ổ bọt làm hại trứng, vừa không thể lấy cảm giác sáng sớm đoán buổi trưa.', 'Never touch a foam nest and risk harming eggs, nor use morning touch to guess midday temperature.')],
                [q('Đo bên trong 1 ổ lúc giữa trưa, hôm sau đo không khí lúc 6 giờ sáng', 'Measure inside 1 nest at noon, then outside air next day at 6 a.m.'),
                  q('Đo hai thời điểm khác hẳn nhau trong ngày thì chênh lệch nhiệt độ là do giờ đo chứ không phải do ổ bọt.', 'Measuring at two very different times of day mixes up time of day with any effect of the foam.')],
                [q('Gỡ 1 ổ mang vào phòng có máy lạnh đo xong rồi so với sân nắng', 'Take 1 nest into an air-conditioned room and compare with a sunny yard'),
                  q('Mang ổ vào phòng lạnh vừa làm hỏng ổ vừa thay đổi hoàn toàn điều kiện môi trường xung quanh.', 'Moving a nest indoors harms it and completely changes the surrounding conditions.')]
              ],
              q('Muốn kiểm tra công bằng phải đo nhiều ổ, so cặp nhiệt kế trong ổ và ngay cạnh ổ tại cùng một thời điểm. Nghiên cứu ở Nhật Bản năm 2006 đo theo kiểu này thấy bên trong ổ bọt mát hơn không khí tới 6 °C.',
                'A fair test checks several nests using paired thermometers inside and right beside each nest at the same hour. A 2006 study in Japan measured foam nests up to 6 °C cooler inside than outside air.'),
              { svg: figC2, alt: q('Ổ bọt trắng trên cành dưới nắng trưa ở bên trái, khung dấu hỏi ở bên phải.', 'A white foam nest on a branch under midday sun on the left, beside a question mark box on the right.') })
          },
          { type: 'callout', kind: 'warning', text: q('Chỉ nhìn, không bắt ếch và không rờ ổ bọt; ra bờ ao phải có người lớn đi cùng và luôn đứng xa mép nước.', 'Look only—never catch frogs or touch foam nests; always visit pond edges with an adult and stay well back from water.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hai khung tóm tắt: ổ bọt trắng giữ ẩm trên nhánh cây trên ao và ổ bọt rã để nòng nọc rớt xuống nước, kèm bốn ý chính.', 'Two summary scenes: white foam keeping eggs damp over water and melting foam dropping tadpoles into the pond, with four key points.') },
        keyPoints: [
          { svg: figWhip, alt: altWhip, text: q('Chân sau đánh chất nhầy thành bọt trắng ôm trứng trên cành.', 'Hind legs whip mucus into white foam around eggs on twigs.') },
          { svg: figKeepMoist, alt: altMoist, text: q('Treo trên ao giúp tránh cá ăn trứng và vẫn giữ ẩm.', 'Hanging over ponds avoids fish while keeping eggs moist.') },
          { svg: figHatchDrop, alt: altHatch, text: q('Nòng nọc ở bọt ít ngày rồi rớt thẳng xuống nước bơi.', 'Tadpoles stay briefly in foam, then drop straight into water.') },
          { svg: figSafeWatch, alt: altSafe, text: q('Ra bờ ao cùng người lớn, đứng xa, chỉ nhìn không rờ ổ.', 'Visit ponds with adults, stand back, look and never touch nests.') }
        ],
        links: [
          { lesson: 'b8-ecological-factors', note: q('Bài này mở rộng bài Môi trường và các nhân tố sinh thái: ánh sáng, nhiệt độ, độ ẩm và các sinh vật quanh ao cùng tác động tới ổ bọt.', 'Extends Habitats and ecological factors: light, temperature, humidity and pond organisms all act on foam nests.') },
          { lesson: 'b8-ecosystem', note: q('Nối với bài Hệ sinh thái và chuỗi thức ăn: quan hệ sinh vật ăn sinh vật giữa cá, côn trùng và trứng ếch gắn chặt trong lưới thức ăn quanh ao.', 'Links to Ecosystems and food chains: predator-prey links among fish, insects and frog eggs sit inside the pond food web.') }
        ]
      },
      practice: {
        questions: [
          mc('b8he-p1', 'connect',
            q('Nối với bài Môi trường và các nhân tố sinh thái. Quanh ổ bọt có nắng trưa, độ ẩm không khí, gió thổi và ruồi đẻ trứng nở giòi ăn trứng ếch. Đâu là nhân tố hữu sinh?',
              'Link to Habitats and ecological factors. Four factors act on a foam nest: midday sun, air humidity, wind, and a fly whose maggots eat frog eggs. Which is a biotic factor?'),
            [
              [q('Nắng trưa rọi thẳng vào ổ bọt trên cành', 'Midday sunlight shining straight onto the nest'),
                q('Ánh nắng có ăn, có lớn, có sinh con không?', 'Does sunlight eat, grow or have young?')],
              [q('Loài ruồi có giòi ăn trứng ếch trong ổ', 'The fly with maggots feeding on the eggs'),
                q('Ruồi và giòi đều là sinh vật sống tác động trực tiếp lên ổ trứng nên thuộc nhân tố hữu sinh.', 'Flies and maggots are living organisms acting directly on the eggs, so they are a biotic factor.'), true],
              [q('Độ ẩm của không khí xung quanh bờ ao', 'The humidity of the air around the pond edge'),
                q('Độ ẩm là hơi nước trong không khí. Hơi nước có phải sinh vật sống không?', 'Humidity is water vapour in the air. Is water vapour a living thing?')],
              [q('Luồng gió thổi ngang qua nhánh cây treo ổ', 'The wind blowing across the branch holding the nest'),
                q('Gió là không khí đang chuyển động. Nó có sống không?', 'Wind is moving air. Is it alive?')]
            ],
            q('Nhân tố vô sinh là các yếu tố không sống như ánh sáng, độ ẩm và gió. Loài ruồi có giòi ăn trứng ếch là sinh vật sống nên là nhân tố hữu sinh.',
              'Abiotic factors are non-living conditions like sunlight, humidity and wind. The fly whose maggots eat frog eggs is a living organism, making it a biotic factor.'),
            { svg: figP1, alt: q('Khung trắng vẽ ổ bọt ở giữa cùng mặt trời, giọt ẩm, gió và một con ruồi nhỏ xung quanh, bên phải là khung dấu hỏi.', 'A white frame with a foam nest surrounded by sun, moisture drops, wind and a small fly, beside a question mark box.') }),
          mc('b8he-p2', 'find-error',
            q('Bạn Khoa nói: “Ổ bọt treo trên cây cao nên không loài nào đụng tới được, mọi quả trứng trong ổ đều nở thành ếch cả.” Bạn Khoa nhầm ở đâu?',
              'Khoa says: “Because the foam nest hangs in a tree, nothing can touch it and every egg becomes a frog.” Where is Khoa wrong?'),
            [
              [q('Chỗ nguy nhất là lúc rớt xuống ao; còn trong ổ thì an toàn hẳn', 'The only danger is the drop into the pond; inside the nest all is safe'),
                q('Ở trên cành, ổ bọt còn gặp những con vật nào và thời tiết nào?', 'Up on the twig, which animals and what weather does the nest still meet?')],
              [q('Trứng nào cũng nở, nhưng ếch lớn sẽ quay lại ăn bớt nòng nọc', 'Every egg does hatch, but the adult frogs come back and eat some'),
                q('Trong lúc còn là trứng, có gì làm hư chúng được không? Con thử kể vài thứ quanh cành cây?', 'While they are still eggs, can anything harm them? Name a few things found around a twig?')],
              [q('Trứng chỉ nở khi có ếch mẹ ngồi ấp, mà ếch mẹ thì hay bỏ đi', 'Eggs hatch only if the mother sits on them, and she often leaves'),
                q('Bài có nói con ếch nào ngồi ấp ổ không? Ngoài hơi ấm, trứng còn cần gì và sợ gì?', 'Did the lesson mention any frog sitting on the nest? What do the eggs need, and what can harm them?')],
              [q('Treo cây chỉ bớt nguy từ cá; giòi, kiến và nắng gắt vẫn hại trứng', 'Trees only avoid fish; maggots, ants and sun still harm eggs'),
                q('Treo ổ trên cây giúp né cá dưới nước chứ không hết hẳn nguy hiểm; giòi, kiến và nắng khô vẫn làm hỏng nhiều trứng.', 'Hanging in trees dodges fish without removing all risks; maggots, ants and harsh sun still destroy many eggs.'), true]
            ],
            q('Đẻ trứng trong bọt trên cây giúp giảm nguy cơ từ cá dưới ao, nhưng không loại bỏ hết kẻ thù hay thời tiết xấu. Giòi, kiến và nắng gắt vẫn có thể làm hỏng nhiều trứng trong ổ.',
              'Laying eggs in tree foam lowers risk from pond fish, not every hazard. Maggots, ants and harsh sun can still destroy many eggs in the nest.'),
            { svg: figP2, alt: q('Khung trắng vẽ ổ bọt trắng có trứng treo trên nhánh cây trên mặt ao ở bên trái, khung dấu hỏi ở bên phải.', 'A white frame showing a white foam nest with eggs hanging on a branch over pond water on the left, beside a question mark box.') }),
          mc('b8he-p3', 'what-if',
            q('Giả sử gặp đợt nắng hạn kéo dài làm vũng nước ngay dưới ổ bọt cạn sạch đúng lúc bọt rã ra. Điều gì dễ xảy ra với đàn nòng nọc mới nở?',
              'Suppose a long dry spell dries up the puddle right under a foam nest just as the foam melts. What is likely to happen to the newly hatched tadpoles?'),
            [
              [q('Nòng nọc rớt lên đất khô, thở bằng mang nên khó sống sót', 'Tadpoles drop onto dry ground and cannot survive with gills'),
                q('Nòng nọc mới nở thở bằng mang và cần bơi trong nước; rớt lên đất khô chúng sẽ nhanh chóng khô và chết.', 'Newly hatched tadpoles breathe through gills and need water; falling onto dry land leaves them unable to survive.'), true],
              [q('Nòng nọc bò trên đất ẩm bằng đuôi tới khi gặp ao khác gần đó', 'The tadpoles crawl over damp ground with their tails to another pond'),
                q('Đề nói vũng đã cạn sạch giữa đợt hạn. Mặt đất lúc đó ra sao, và nòng nọc thở bằng gì?', 'The puddle is bone dry in a drought. What is the ground like, and how do tadpoles breathe?')],
              [q('Nòng nọc chui xuống đất khô ngủ vài tháng chờ mùa mưa', 'Tadpoles burrow into dry dirt and sleep until rainy season'),
                q('Da nòng nọc mỏng hay dày? Nằm trong đất khô lâu thì cơ thể nó mất thứ gì?', 'Is a tadpole’s skin thin or thick? What does its body lose in dry soil?')],
              [q('Ếch mẹ quay lại gắp từng con nòng nọc đem sang ao khác', 'The mother frog returns to carry each tadpole to another pond'),
                q('Bài có nói ếch mẹ ở lại canh ổ sau khi đẻ không?', 'Did the lesson say the mother stays to guard the nest after laying?')]
            ],
            q('Nòng nọc mới nở thở bằng mang và cần môi trường nước để sống và lớn lên. Nếu vũng nước dưới ổ cạn sạch đúng lúc bọt rã, nòng nọc rớt xuống đất khô sẽ khó sống sót.',
              'Newly hatched tadpoles breathe with gills and require water to live and grow. If the puddle beneath dries out as the foam melts, tadpoles dropping onto dry ground cannot survive.'),
            { svg: figP3, alt: q('Ổ bọt đang rã treo trên nhánh cây bên trên nền đất nứt nẻ khô cạn ở bên trái, khung dấu hỏi ở bên phải.', 'A melting foam nest on a branch above cracked dry ground on the left, beside a question mark box on the right.') }),
          {
            id: 'b8he-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử một ổ bọt có 480 trứng, 75% nở thành nòng nọc. Khi bọt rã, một phần mười số nòng nọc rơi lên bờ cỏ, phần còn lại rơi xuống nước. Có bao nhiêu con rơi xuống nước?',
              'Suppose a foam nest has 480 eggs and 75% hatch into tadpoles. When the foam melts, a tenth fall onto the grassy bank and the rest drop into water. How many drop into water?'),
            figure: { svg: figP4, alt: q('Bốn ô số liệu giả sử: 480 trứng mỗi ổ, 75% nở ra, một phần mười rơi lên bờ, phần còn lại xuống nước, cùng ô dấu hỏi mấy con rơi xuống nước.', 'Four supposed data tiles: 480 eggs per nest, 75% hatch, one tenth on bank, rest into water, plus a question mark box.') },
            answer: 324, tolerance: 0, unit: q('con', 'tadpoles'),
            commonErrors: [
              { value: 360, feedback: q('360 con là tổng số nở ra. Có phải con nào cũng rơi trúng nước không?', '360 is how many hatched. Did every one of them land in the water?') },
              { value: 36, feedback: q('36 con là số rơi lên bờ. Đề hỏi số con ở đâu?', '36 landed on the bank. Which group does the question ask about?') },
              { value: 432, feedback: q('Con đã trừ một phần mười của 480 trứng. Có phải trứng nào cũng nở không?', 'You took one tenth off all 480 eggs. Did every egg hatch?') }
            ],
            wrongFeedback: q('Đề cho 75% trứng nở rồi một phần mười nòng nọc rơi lên bờ; con đang dừng ở bước nào?', 'First 75% of eggs hatch, then a tenth of those tadpoles hit the bank; which step did you stop at?'),
            hint: q('Trước hết tính số nòng nọc nở ra từ 480 trứng, sau đó trừ số con rơi lên bờ.', 'First find how many tadpoles hatch from 480 eggs, then subtract those falling onto the bank.'),
            explain: q('Số nòng nọc nở ra là 480 · 75% = 360 con. Số con rơi lên bờ là 360 : 10 = 36 con. Số con rơi xuống nước là 360 − 36 = 324 con.',
              'Hatched tadpoles: 480 · 75% = 360. Falling on the bank: 360 / 10 = 36. Dropping into water: 360 − 36 = 324 tadpoles.')
          },
          {
            id: 'b8he-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm giai đoạn sau theo đúng thứ tự từ lúc ếch cây bắt đầu đẻ trứng đến khi nòng nọc xuống ao.',
              'Put these five stages in the right order from when treefrogs start laying eggs until tadpoles swim in the pond.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Hai con ếch leo lên nhánh cây chìa ra mặt nước', 'Two frogs climb onto a branch overhanging water') },
              { text: q('Chân sau đánh chất nhầy thành bọt trong lúc đẻ trứng', 'Hind legs whip mucus into foam while laying eggs') },
              { text: q('Trứng nở thành nòng nọc nhỏ còn nằm trong bọt', 'Eggs hatch into tiny tadpoles still inside the foam') },
              { text: q('Cục bọt mềm ra và rã dần thành từng mảng', 'The foam ball softens and gradually melts apart') },
              { text: q('Nòng nọc rớt xuống nước rồi bơi đi kiếm ăn', 'Tadpoles drop into water and swim off to feed') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Hai con ếch leo lên nhánh cây chìa ra nước trước, rồi đánh chất nhầy thành bọt lúc đẻ trứng. Trứng nở thành nòng nọc nằm trong bọt, sau đó bọt mềm rã dần để nòng nọc rớt xuống nước bơi đi.',
              'First the pair climbs an overhanging branch, then whips mucus into foam while laying eggs. Eggs hatch inside the foam, the foam softens and melts, and tadpoles drop into water to swim.')
          },
          mc('b8he-p6', 'real-world',
            q('Bảng ghi bốn ao giả sử (còn nước 15 tới 90 ngày, cá 0 tới 6 con/m²). Nòng nọc cần ao còn nước ít nhất 50 ngày và tối đa 1 con cá/m². Ao nào hợp nhất?',
              'The table lists four supposed ponds (water 15 to 90 days, fish 0 to 6/m²). Suppose tadpoles need water at least 50 days and at most 1 fish/m². Which pond fits best?'),
            [
              [q('Ao A, vì giữ nước lâu nhất tới 90 ngày liền', 'Pond A, because it holds water longest at 90 days'),
                q('Ao A giữ nước rất lâu, nhưng nhìn cột cá xem có vượt quá 1 con mỗi mét vuông không?', 'Pond A holds water longest, yet check the fish column—does it exceed 1 fish per square metre?')],
              [q('Ao B, vì hoàn toàn không có cá ăn nòng nọc', 'Pond B, because it has zero fish to eat tadpoles'),
                q('Ao B không có cá, nhưng chỉ còn nước 15 ngày thì nòng nọc có kịp lớn không?', 'Pond B has no fish, yet lasting only 15 days—is that at least 50 days?')],
              [q('Ao C, giữ nước 70 ngày và không có cá', 'Pond C, since it holds water for 70 days with zero fish'),
                q('Ao C đạt cả hai điều kiện: còn nước 70 ngày (trên 50 ngày) và 0 con cá mỗi mét vuông.', 'Pond C meets both needs: water for 70 days (at least 50) and 0 fish per square metre.'), true],
              [q('Ao D, vì có số ngày nước và số cá ở mức giữa', 'Pond D, because both its water days and fish sit mid-range'),
                q('Con so từng số của ao D với ngưỡng cần: 30 ngày có đủ 50 ngày không, 4 con cá có dưới 1 không?', 'Compare Pond D against both limits: is 30 days at least 50, and is 4 fish at most 1?')]
            ],
            q('Nòng nọc cần ao còn nước từ 50 ngày trở lên và nhiều nhất 1 con cá mỗi mét vuông. Ao A quá nhiều cá (6), ao B quá mau cạn (15 ngày), ao D không đạt cả hai; chỉ ao C (70 ngày, 0 cá) phù hợp.',
              'Tadpoles need at least 50 days of water and at most 1 fish per square metre. Pond A has too many fish (6), Pond B dries too fast (15 days), Pond D fails both; only Pond C (70 days, 0 fish) fits.'),
            { svg: figP6, alt: q('Bảng bốn ao giả sử: A 90 ngày và 6 con cá mỗi mét vuông; B 15 ngày và 0 con; C 70 ngày và 0 con; D 30 ngày và 4 con.', 'Table of four supposed ponds: A 90 days and 6 fish per square metre; B 15 days and 0; C 70 days and 0; D 30 days and 4.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống về vòi tưới bờ ao, thí nghiệm chọn cành cao hay thấp, và nhắc em nhỏ khi thấy ổ bọt. Các tình huống đều là giả sử.',
          'Three situations about pondside sprinklers, testing branch height, and guiding a younger sibling. All situations are made up.'),
        questions: [
          mc('b8he-a1', 'real-world',
            q('Giả sử bờ ao trái ổ bọt còn nguyên, còn bờ phải từ khi lắp vòi tưới phun mưa buổi tối thì ổ rã sạch qua đêm. Nên nghi do đâu và kiểm tra thế nào?',
              'Suppose nests on the left bank stay intact, while on the right bank nests dissolve overnight after evening overhead sprinklers were installed. What cause should be suspected and tested?'),
            [
              [q('Nghi ếch bờ phải yếu hơn; bắt ếch hai bờ đem cân thử', 'Suspect weaker right-bank frogs; catch and weigh frogs'),
                q('Vừa không nên bắt ếch, vừa bỏ qua sự thay đổi rõ nhất vừa xảy ra ở bờ phải là gì?', 'Never catch wild frogs, and what is the obvious new change that just happened on the right bank?')],
              [q('Nghi cá bờ phải nhảy cao hơn; tát cạn cả ao để đếm cá', 'Suspect higher-leaping fish; drain the pond to count fish'),
                q('Tát cạn ao làm hỏng cả môi trường sống, mà trước khi lắp vòi tưới thì ổ bọt ở bờ phải có rã không?', 'Draining the pond ruins the habitat, and did right-bank nests dissolve before sprinklers were added?')],
              [q('Nghi ánh đèn bờ phải quá sáng vào ban đêm; chặt hết bụi cây bờ phải đi', 'Suspect bright lights at night; cut down all bushes on the right bank'),
                q('Chặt hết bụi cây thì ếch treo ổ ở đâu? Và làm vậy có biết được nguyên nhân không?', 'With the bushes gone, where would frogs hang nests? And would it reveal the cause?')],
              [q('Nghi nước vòi tưới làm bọt rã sớm; xoay vòi né cành, đếm ổ 2 tuần', 'Suspect sprinkler spray dissolves foam; aim away, count nests 2 weeks'),
                q('Xoay hướng vòi tưới tránh cành treo ổ, giữ nguyên mọi thứ khác rồi đếm ổ còn nguyên mỗi sáng trong 2 tuần so với trước.', 'Aiming sprinklers away from nest branches while keeping all else fixed and counting intact nests each morning for 2 weeks tests this cleanly.'), true]
            ],
            q('Dấu hiệu thay đổi trùng đúng lúc lắp vòi tưới phun mưa buổi tối: tia nước mạnh dễ làm khối bọt rã sớm. Xoay vòi tránh cành có ổ, giữ nguyên mọi yếu tố khác và đếm ổ còn nguyên mỗi sáng trong 2 tuần sẽ kiểm chứng rõ.',
              'The sudden loss matched installing evening overhead sprinklers, whose spray can wash foam apart early. Aiming sprinklers away while holding all else fixed and counting intact nests each morning for 2 weeks tests this clearly.'),
            { svg: figA1, alt: q('Bờ ao trái có ổ bọt nguyên vẹn, bờ phải có vòi tưới phun nước làm ổ bọt rã dần; bên phải là khung dấu hỏi.', 'Left pond bank with an intact foam nest, right bank with an overhead sprinkler dissolving a nest; beside a question mark box.') }),
          mc('b8he-a2', 'real-world',
            q('Giả sử muốn kiểm tra xem ếch cây quanh một ao thích treo ổ ở cành thấp hay cành cao hơn. Cách làm nào công bằng nhất?',
              'Suppose you want to test whether treefrogs around one pond prefer low or high branches for foam nests. Which test is fairest?'),
            [
              [q('So số ổ trên cây thấp ở ao làng với cây cao trên đồi khô', 'Compare low trees at a pond with tall trees on a dry hill'),
                q('Hai chỗ khác nhau về độ cao cành. Còn khác nhau thêm chuyện gì nữa?', 'The two places differ in branch height. What else is different between them?')],
              [q('Cắm cọc cành giống nhau quanh cùng ao, nửa cao 1 m nửa 2 m, đếm 4 tuần', 'Plant matching stakes around one pond, half 1 m half 2 m, count 4 weeks'),
                q('Dùng cọc cành giống nhau, cùng khoảng cách mép nước quanh một ao, chỉ đổi độ cao 1 m và 2 m rồi đếm ổ mới mỗi sáng trong 4 tuần.', 'Using matching branch stakes at equal distance from the same pond edge, varying only 1 m vs 2 m height and counting new nests for 4 weeks is fair.'), true],
              [q('Chỉ quan sát đúng 1 đêm mưa rồi đếm xem có ổ nào cao hơn 1 m không', 'Watch for just 1 rainy night and check if any nest is over 1 m'),
                q('Một đêm đã đủ chưa? Và con đang so cành cao với cành nào?', 'Is one night enough? And which branches are you comparing the high ones with?')],
              [q('Bắt ếch thả lên cành 2 m trước rồi xem chúng có đẻ ở đó không', 'Catch frogs and place them on 2 m branches to see if they lay'),
                q('Con đặt ếch lên cành 2 m thì ai là người chọn độ cao đó?', 'If you put the frog on a 2 m branch, who chose that height?')]
            ],
            q('Thí nghiệm công bằng chỉ đổi một yếu tố là độ cao cành (1 m so với 2 m) quanh cùng một ao, giữ giống loại cành và khoảng cách tới mặt nước, rồi đếm ổ mới mỗi sáng trong 4 tuần.',
              'A fair test changes only branch height (1 m vs 2 m) around the same pond, keeping branch type and distance to water equal, and counts new nests each morning for 4 weeks.'),
            { svg: figA2, alt: q('Hai cọc cành cắm quanh cùng bờ ao, một cọc thấp và một cọc cao hơn ở bên trái, khung dấu hỏi ở bên phải.', 'Two branch stakes planted along the same pond edge, one low and one higher on the left, beside a question mark box on the right.') }),
          {
            id: 'b8he-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ thấy cục bọt trắng treo trên bụi cây ven ao liền cầm que định chọc cho rơi xuống xem thử. Con sẽ khuyên em thế nào và giải thích ngắn gọn vì sao?',
              'Your younger sibling sees a white foam ball on a pondside bush and grabs a stick to poke it down. What will you tell them and why?'),
            figure: { svg: figA3, alt: q('Khung trung tính vẽ ổ bọt trắng treo trên nhánh cây ven ao và một chiếc que nhỏ gần đó, bên phải là khung dấu hỏi.', 'A neutral frame showing a white foam ball on a pondside branch with a small stick nearby, beside a question mark box.') },
            points: [
              q('Khuyên em không chọc, không rờ ổ vì bên trong có hàng trăm trứng ếch đang sống.', 'Tell them not to poke or touch it because hundreds of live frog eggs are inside.'),
              q('Rơi sớm xuống nước hoặc bờ khô khiến trứng và nòng nọc chưa sẵn sàng dễ chết.', 'Falling early into water or onto dry land can kill eggs or unready tadpoles.'),
              q('Nhắc em đứng xa mép ao cùng người lớn, chỉ nhìn từ xa hoặc chụp ảnh.', 'Remind them to stay back from the pond with an adult, only looking or taking photos.')
            ],
            model: q('Em đừng chọc vào cục bọt đó nhé! Bên trong không phải bọt xà bông mà là hàng trăm trứng ếch cây đang sống. Nếu làm rơi sớm, trứng dễ bị cá ăn hoặc rơi lên đất khô chết mất. Hai chị em mình đứng xa mép ao cùng người lớn, chỉ nhìn từ xa hoặc chụp ảnh thôi.',
              'Please do not poke that foam ball! It is not soap—hundreds of live treefrog eggs are inside. Knocking it down early could feed them to fish or strand them on dry land. Let us stay back from the pond with an adult and just look or take a photo.'),
            explain: q('Câu trả lời tốt ngăn em chọc ổ, giải thích ngắn bên trong có hàng trăm trứng đang phát triển cần ổ bọt bảo vệ, và nhắc an toàn: đứng xa mép nước cùng người lớn, chỉ nhìn không rờ.',
              'A strong answer stops the sibling from poking, explains that hundreds of developing eggs rely on the foam, and includes safety: stand back from water with an adult and look without touching.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà: nhúng 2 cục bông gòn bằng nhau với mỗi cục 2 muỗng nước. Đặt 1 cục trần lên đĩa, cục kia phủ lớp bọt nước rửa chén do người lớn đánh sẵn. Để cùng chỗ mát 3 giờ rồi bóp so độ ướt; làm lại 3 lần, lập bảng và viết 2 câu nêu tác dụng của bọt cùng điểm khác với ổ ếch thật.',
          'At-home task: soak 2 equal cotton balls with 2 spoons of water each. Put 1 bare on a plate and cover the other with dish-soap foam whipped by an adult. Leave both in the same cool spot for 3 hours, then squeeze to compare wetness; repeat 3 times, make a table, and write 2 sentences on what foam does and how it differs from a real frog nest.')
      },
      review: {
        cards: [
          { id: 'b8he-r1', front: q('Cục bọt trắng trên cây do đâu mà có và chứa gì bên trong?', 'Where does the white foam ball in a tree come from, and what is inside?'),
            back: q('Vào đêm mưa ẩm, một số loài ếch cây leo lên nhánh cây chìa ra mặt nước; con cái tiết chất nhầy trong lúc đẻ trứng và chân sau đánh mạnh thành khối bọt trắng ôm lấy hàng trăm trứng. Đó không phải nước miếng hay xà bông.', 'On humid rainy nights, certain treefrogs climb branches over water; the female releases mucus while laying eggs and hind legs whip it into white foam around hundreds of eggs. It is neither saliva nor soap.'),
            figure: { svg: figWhip, alt: altWhip } },
          { id: 'b8he-r2', front: q('Đẻ trứng trong ổ bọt treo trên cành mang lại hai lợi ích chính nào?', 'What are two main benefits of laying eggs in a hanging foam nest?'),
            back: q('Treo trên cành giúp trứng tránh cá và các loài ăn trứng dưới ao (quan hệ sinh vật ăn sinh vật), đồng thời khối bọt xốp giữ độ ẩm để trứng không bị khô trên không khí.', 'Hanging above water avoids fish and pond egg-eaters (predator-prey relationships), while the bubbly foam holds humidity so eggs do not dry out in air.') },
          { id: 'b8he-r3', front: q('Nòng nọc sống trong ổ bọt bao lâu rồi đi đâu tiếp?', 'How long do tadpoles stay in the foam nest, and where do they go next?'),
            back: q('Nòng nọc không ở trong bọt tới khi mọc chân. Nghiên cứu ở Việt Nam năm 2026 ghi nhận sau khi nở chúng ở trong bọt khoảng 1 tới 2 ngày, rồi bọt mềm rã dần để nòng nọc rớt thẳng xuống nước bơi đi.', 'Tadpoles do not stay until growing legs. A 2026 Vietnam study recorded them staying about 1 to 2 days after hatching before the foam melts and drops them straight into water.') },
          { id: 'b8he-r4', front: q('Những nhân tố vô sinh và hữu sinh nào tác động lên ổ bọt ếch cây?', 'Which abiotic and biotic factors act on a treefrog foam nest?'),
            back: q('Nhân tố vô sinh gồm ánh sáng, nhiệt độ, độ ẩm không khí và gió; nắng gắt hoặc gió khô làm ổ mau khô, còn trời ẩm và tán lá rậm giúp giữ ẩm lâu hơn. Nhân tố hữu sinh gồm cá dưới ao, kiến, giòi của ruồi và con người.', 'Abiotic factors include light, temperature, air humidity and wind; harsh sun or dry wind dries nests faster, while humid air and dense shade keep them damp. Biotic factors include pond fish, ants, fly maggots and humans.') },
          { id: 'b8he-r5', front: q('Cần nhớ quy tắc an toàn và ứng xử nào khi gặp ổ bọt ếch cây ngoài trời?', 'What safety and care rules apply when spotting a treefrog foam nest outdoors?'),
            back: q('Chỉ đứng nhìn từ xa hoặc chụp ảnh, không bắt ếch và không rờ hay chọc vào ổ bọt vì bên trong có hàng trăm trứng đang sống. Khi ra bờ ao phải luôn có người lớn đi cùng và đứng xa mép nước.', 'Only watch from afar or take photos; never catch frogs or touch or poke foam nests holding hundreds of live eggs. Always visit pond edges with an adult and stand well back from the water.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
