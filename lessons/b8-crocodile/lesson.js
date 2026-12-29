/* Lesson: b8-crocodile — Cá sấu Bàu Sấu: sao ổ trứng ấm hay mát lại đổi số con đực, con cái? /
 * Bau Sau crocodiles: why does nest warmth change how many are male or female?:
 * cá sấu nước ngọt (cá sấu Xiêm) từng rất nhiều ở Bàu Sấu, Vườn quốc gia Cát Tiên; vì bị săn bắt và mất nơi ở, tới
 * những năm 1990 không còn thấy ngoài tự nhiên ở Việt Nam; từ 2001 tới 2004 thả lại 60 con trưởng thành đã thử ADN
 * để chắc không lai; năm 2005 thấy con non đầu tiên; đợt đếm đêm năm 2019 thấy ít nhất 286 con (58 lớn, 228 non);
 * con cái gom lá, cỏ, đất đắp gò, đẻ trứng vào giữa rồi phủ lại (trại Campuchia trung bình 25 trứng một ổ, ấp khoảng
 * 72 ngày); ổ ấm nhờ nắng, lá mục và phôi đang lớn, mát nhờ mưa và bóng râm; cá sấu không có nhiễm sắc thể giới tính,
 * nhiệt độ giữa kì ấp quyết định đực hay cái (ở nhiều loài đã đo: mát và rất nóng chủ yếu con cái, quanh 32 °C nhiều
 * con đực; số đo riêng của cá sấu Xiêm còn ít); quần thể cần cả đực và cái để sinh sản bền vững, nên bờ bàu cần có
 * cả chỗ nắng lẫn chỗ râm và tránh săn bắt, mất nơi ở; an toàn khi tham quan Bàu Sấu (bài mở rộng phần Nhân tố sinh
 * thái và Quần thể, KHTN 8).
 *
 * Kĩ năng đo:
 * - b8-cq-why: b8cq-c1 b8cq-p1 b8cq-p2 b8cq-p3 b8cq-a1
 * - b8-cq-act: b8cq-c2 b8cq-p4 b8cq-p5 b8cq-p6 b8cq-a2 b8cq-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-27; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Chambert, Enot, Phạm Hữu Khánh 2019,
 *   https://panorama.solutions/sites/default/files/5.report_2019_-_monitoring_of_siamese_crocodile_in_bau_sau_lake_vietnam.pdf [trích]:
 *   60 con trưởng thành thả 2001–2004; ít nhất 286 con (58 lớn, 228 non); đếm đêm bằng đèn.
 * - Vườn quốc gia Cát Tiên 17/04/2022,
 *   https://cattiennationalpark.com.vn/bau-sau-hanh-trinh-20-nam-bao-ton-ca-sau-nuoc-ngot/ [trích]:
 *   săn bắt, mất nơi ở; thử ADN để loại con lai.
 * - Platt và cộng sự 2011, https://doi.org/10.1002/zoo.20418 [trích]:
 *   trại ở Campuchia, trung bình 25 trứng một ổ, ấp 72 ngày.
 * - González và cộng sự 2019, https://besjournals.onlinelibrary.wiley.com/doi/full/10.1111/1365-2656.13037 [trích]:
 *   cá sấu không có nhiễm sắc thể giới tính; mát và rất nóng nhiều cái, khoảng giữa nhiều đực; dữ liệu cá sấu Xiêm còn ít.
 * - Lang và Andrews 1994, https://onlinelibrary.wiley.com/doi/10.1002/jez.1402700105 [trích]:
 *   cá sấu Xiêm cũng theo kiểu cái – đực – cái.
 * - Webb và Cooper-Preston 1989, https://doi.org/10.1093/icb/29.3.953 [trích]:
 *   cá sấu nước mặn; ổ là gò lá và đất; nắng, mưa, lá mục, phôi làm đổi nhiệt độ ổ.
 * - Ghi chú năm thả: các nguồn ghi năm thả khác nhau chút ít (2001–2004 hay 2000–2005), bài dùng 2001–2004.
 * - Kiến thức chung: ổ ngập nhiều ngày làm phôi thiếu oxygen và dễ chết; con non kêu trong vỏ khi sắp nở và cá sấu mẹ
 *   bới gò cho con ra; rùa biển cũng có giới tính phụ thuộc nhiệt độ cát (cát nóng nở nhiều con cái).
 *
 * Quy ước số liệu: thí nghiệm hai tủ 29 °C và 32 °C ở b8cq-c1, ổ ngập nhiều ngày ở b8cq-p3, bộ số 5 ổ × 24 trứng
 * (75% nở, 10 non có 1 lớn) ở b8cq-p4, bảng bốn ổ A–D và quy tắc ở b8cq-p6, các tình huống ở phần Vận dụng và các
 * bàu thử trong trò 1 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-crocodile/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, lakeBox = D.lakeBox, croc = D.croc, egg = D.egg,
    mound = D.mound, tree = D.tree, sunIcon = D.sunIcon, cloudRain = D.cloudRain, boat = D.boat,
    thermometer = D.thermometer, trapNet = D.trapNet, checkMark = D.checkMark, crossMark = D.crossMark;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', AMBER = '#d97706', SLATE = '#64748b', DEEP = '#0369a1', SAND = '#fde68a';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|%|km²|km|ha|tấn|kg|lít|L|m|cm|ngày|tuần|tháng|năm|giờ|phút|con|ổ|trứng|đêm|cốc)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|%|km²|km|ha|tonnes?|t|kg|litres?|L|m|cm|days?|weeks?|months?|years?|hours?|minutes?|crocodiles?|adults?|hatchlings?|nests?|eggs?|nights?|cups?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: female crocodile guards leaf mound on Bau Sau shore -> ? ---------- */
  var figHook = card(
    lakeBox(16, 22, 168, 144, 62, 118) +
    mound(76, 112, 1.05, { eggs: true }) +
    croc(138, 110, 0.78) +
    go(190, 94, 224, 94, SURF, 5) +
    rect(232, 28, 150, 132, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(307, 110, '?', RED, 40) +
    lab(100, 200, 'mẹ canh gò lá', 'guards mound', INK) +
    lab(300, 200, 'gì làm ấm ổ?', 'what warms it?', BLUE),
    236
  );

  /* ---------- learning part 1: Bau Sau loss, 2001-2004 release, nest mound, temp sex, female-male-female ---------- */
  var figBauSau = card(
    lakeBox(16, 22, 168, 148, 60, 112) +
    tree(48, 96, 0.85) + croc(98, 136, 0.82) + croc(144, 150, 0.65) +
    path('M200,16 V174', '#cbd5e1', 2) +
    lakeBox(216, 22, 168, 148, 60, 112) +
    trapNet(284, 134, 1.1) + crossMark(344, 134, 14) +
    lab(100, 212, 'từng đông đúc', 'once common', GREEN) +
    lab(300, 212, 'sau đó: vắng', 'later: gone', RED),
    252
  );

  var figRecovery = card(
    lakeBox(16, 22, 168, 148, 58, 110) +
    croc(68, 132, 0.72) + croc(134, 138, 0.72) +
    same(100, 86, '60', BLUE, 26) +
    go(188, 96, 212, 96, GREEN, 4.5) +
    lakeBox(216, 22, 168, 148, 58, 110, { night: true }) +
    dot(250, 128, 3, '#fde047') + dot(260, 128, 3, '#fde047') +
    dot(304, 136, 3, '#fde047') + dot(314, 136, 3, '#fde047') +
    dot(344, 124, 3, '#fde047') + dot(354, 124, 3, '#fde047') +
    same(300, 86, '286', '#fef08a', 26) +
    lab(100, 212, 'thả 60 con', '60 released', BLUE) +
    lab(300, 212, 'đếm đêm 2019', '2019 count', GREEN),
    252
  );

  var figMound = card(
    lakeBox(16, 22, 368, 148, 66, 128) +
    sunIcon(76, 46, 11) +
    cloudRain(314, 42, 0.9) +
    tree(344, 120, 0.9) +
    mound(192, 122, 1.35, { eggs: true }) +
    thermometer(126, 72, 46, 0.72, RED) +
    lab(100, 212, 'nắng, lá: ấm', 'sun, decay warm', AMBER) +
    lab(300, 212, 'mưa, râm: mát', 'rain, shade cool', BLUE),
    252
  );

  var figTempSex = card(
    rect(16, 22, 168, 148, '#f0f9ff', BLUE, 2, 12) +
    egg(74, 96, 2.3) + thermometer(142, 56, 72, 0.35, BLUE) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, '#fff7ed', AMBER, 2, 12) +
    egg(274, 96, 2.3) + thermometer(342, 56, 72, 0.75, RED) +
    lab(100, 212, 'giữa kì mát', 'cool mid-nest', BLUE) +
    lab(300, 212, 'giữa kì ấm', 'warm mid-nest', AMBER),
    252
  );

  var figCurve = card(
    rect(18, 22, 114, 132, '#eff6ff', BLUE, 2, 10) +
    thermometer(75, 36, 54, 0.25, BLUE) +
    lab(75, 120, 'con cái', 'female', BLUE) +
    rect(143, 22, 114, 132, '#f0fdf4', GREEN, 2, 10) +
    thermometer(200, 36, 54, 0.58, GREEN) +
    lab(200, 120, 'con đực', 'male', GREEN) +
    rect(268, 22, 114, 132, '#fef2f2', RED, 2, 10) +
    thermometer(325, 36, 54, 0.9, RED) +
    lab(325, 120, 'con cái', 'female', RED) +
    lab(75, 190, 'mát', 'cool', BLUE) +
    same(200, 198, '32 °C', GREEN) +
    lab(325, 190, 'rất nóng', 'very hot', RED),
    236
  );

  /* ---------- learning part 2: sex ratio, same warmth skews, climate/clearing, 2019 counts ---------- */
  var figSexRatio = card(
    lakeBox(16, 22, 368, 148, 58, 108) +
    croc(94, 134, 0.92, { fill: '#15803d' }) +
    croc(216, 134, 0.92, { fill: '#0d9488' }) +
    croc(324, 142, 0.45, { fill: '#22c55e' }) +
    croc(356, 128, 0.45, { fill: '#22c55e' }) +
    lab(200, 212, 'cần có cả đực và cái', 'needs both males and females', GREEN),
    252
  );

  var figSameTemp = card(
    rect(16, 22, 368, 148, '#fef2f2', RED, 2, 12) +
    mound(92, 136, 0.95) + mound(200, 136, 0.95) + mound(308, 136, 0.95) +
    thermometer(92, 42, 52, 0.85, RED) + thermometer(200, 42, 52, 0.85, RED) + thermometer(308, 42, 52, 0.85, RED) +
    lab(200, 212, 'cùng độ ấm: lệch một giới', 'same warmth: skews one sex', RED),
    252
  );

  var figClimate = card(
    lakeBox(16, 22, 368, 148, 66, 128) +
    sunIcon(200, 44, 13) +
    rect(68, 108, 16, 12, '#78350f', LINE, 1.4, 2) +
    rect(316, 108, 16, 12, '#78350f', LINE, 1.4, 2) +
    mound(150, 122, 0.95) + mound(250, 122, 0.95) +
    lab(200, 212, 'nóng lên, mất cây ven bờ', 'warmer air, fewer shore trees', RED),
    252
  );

  var figCensus = card(
    lakeBox(16, 22, 368, 148, 56, 104, { night: true }) +
    croc(92, 134, 1.05, { cls: 'census-adult' }) +
    croc(212, 126, 0.48, { cls: 'census-young' }) +
    croc(266, 144, 0.48, { cls: 'census-young' }) +
    croc(318, 126, 0.48, { cls: 'census-young' }) +
    croc(350, 146, 0.48, { cls: 'census-young' }) +
    lab(100, 212, '58 con lớn', '58 adults', BLUE) +
    lab(300, 212, '228 con non', '228 young', GREEN),
    252
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    lakeBox(16, 18, 152, 108, 46, 86) +
    sunIcon(52, 36, 8) + mound(108, 82, 0.85, { eggs: true }) +
    go(174, 72, 226, 72, SURF, 5) +
    lakeBox(232, 18, 152, 108, 46, 86) +
    tree(264, 82, 0.72) + croc(322, 104, 0.75) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(100, 168, 'ổ lá ấm mát', 'warm/cool nest', AMBER) +
    lab(300, 168, 'ấm định giới', 'heat sets sex', BLUE) +
    lab(100, 228, 'cần đực, cái', 'both sexes', GREEN) +
    lab(300, 228, 'bờ nắng, râm', 'sun and shade', GREEN),
    274
  );

  /* ---------- question figures (NO answers shown!) ---------- */
  var figC1 = card(
    rect(16, 22, 156, 144, '#f8fafc', SLATE, 2, 10) +
    egg(68, 102, 1.5) + egg(94, 102, 1.5) + thermometer(138, 62, 68, 0.35, BLUE) +
    same(94, 48, '29 °C', BLUE) +
    rect(228, 22, 156, 144, '#f8fafc', SLATE, 2, 10) +
    egg(280, 102, 1.5) + egg(306, 102, 1.5) + thermometer(350, 62, 68, 0.65, AMBER) +
    same(306, 48, '32 °C', AMBER) +
    rect(176, 74, 48, 42, '#ffffff', SLATE, 2, 8, ' stroke-dasharray="5 3"') +
    same(200, 104, '?', RED, 28) +
    lab(100, 208, 'toàn con cái', 'all females', BLUE) +
    lab(300, 208, 'nhiều con đực', 'mostly males', AMBER),
    248
  );

  var figC2 = card(
    lakeBox(16, 22, 214, 148, 56, 104) +
    mound(76, 100, 0.85) + croc(144, 134, 0.85) + croc(82, 142, 0.45) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'giữ đàn có cả đực và cái?', 'keep both males and females?', BLUE),
    248
  );

  /* figP1 (connect): abiotic factor (nest warmth) -> neutral question box */
  var figP1 = card(
    rect(16, 22, 198, 148, '#f8fafc', SLATE, 2, 10) +
    mound(92, 134, 1.15, { eggs: true }) +
    thermometer(174, 62, 68, 0.62, AMBER) +
    go(222, 96, 250, 96, LINE, 4) +
    rect(256, 38, 128, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(320, 108, '?', RED, 38) +
    lab(200, 208, 'cùng là nhân tố vô sinh?', 'also an abiotic factor?', BLUE),
    248
  );

  /* figP2 (find-error): Lan's claim that warmth only changes hatch speed */
  var figP2 = card(
    rect(16, 22, 148, 144, '#f8fafc', SLATE, 2, 10) +
    egg(90, 94, 2.2) +
    go(170, 94, 202, 94, LINE, 4.5) +
    rect(208, 22, 176, 144, '#f8fafc', SLATE, 2, 10) +
    thermometer(258, 52, 72, 0.7, AMBER) +
    dot(316, 94, 24, '#ffffff', LINE) +
    path('M316,94 V78 M316,94 L328,94', LINE, 3, ' stroke-linecap="round"') +
    rect(326, 28, 48, 38, '#ffffff', SLATE, 2, 8, ' stroke-dasharray="5 3"') +
    same(350, 56, '?', RED, 26) +
    lab(200, 204, 'chỉ đổi lúc nở sớm muộn?', 'only changes hatch speed?', RED),
    244
  );

  /* figP3 (what-if): heavy rain floods nest mound underwater for days */
  var figP3 = card(
    lakeBox(16, 22, 214, 144, 62, 96) +
    cloudRain(118, 36, 0.95) +
    mound(118, 136, 1.15, { eggs: true, flooded: true }) +
    path('M24,108 H222 M24,126 H222', DEEP, 2.2, ' stroke-dasharray="6 4"') +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'ổ ngập nhiều ngày: sao?', 'flooded for days: then?', BLUE),
    244
  );

  /* figP4 (numeric): 4 data tiles, NO answers or intermediate results shown */
  var figP4 = card(
    rect(6, 16, 184, 68, '#e0f2fe', SURF, 2, 10, ' class="p4-tile"') +
    lab(98, 46, '5 ổ trứng', '5 nests', BLUE) +
    rect(198, 16, 196, 68, '#ffedd5', AMBER, 2, 10, ' class="p4-tile"') +
    lab(296, 46, '24 trứng/ổ', '24 eggs/nest', AMBER) +
    rect(6, 100, 184, 68, '#dcfce7', GREEN, 2, 10, ' class="p4-tile"') +
    lab(98, 130, '75% nở con', '75% hatch', GREEN) +
    rect(198, 100, 196, 68, '#fee2e2', RED, 2, 10, ' class="p4-tile"') +
    lab(296, 130, '10 non → 1', '10 young → 1', RED) +
    lab(200, 206, 'mấy con sống tới lớn?', 'how many reach adult?', RED),
    246
  );

  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356];
    var s = rect(18, 16, 52, 36, '#ffffff', BLUE, 1.6, 8) + mound(44, 44, 0.55) +
      rect(330, 16, 52, 36, '#f1f5f9', LINE, 1.6, 8) + croc(354, 34, 0.45);
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 74, 54, 62, '#dbeafe', BLUE, 2.5, 10) + same(cx, 114, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 105, xs[i + 1] - 30, 105, LINE, 3.5);
    });
    return card(s, 176);
  })();

  var figP6 = (function () {
    /* Four supposed nests: [id, temp, floodVi, floodEn] — all rows neutral white */
    var rows = [
      ['A', '29 °C', '0 ngày', '0 days'],
      ['B', '32 °C', '0 ngày', '0 days'],
      ['C', '35 °C', '0 ngày', '0 days'],
      ['D', '32 °C', '6 ngày', '6 days']
    ];
    var s = lab(56, 28, 'Ổ', 'Nest', INK) +
      lab(196, 28, 'Giữa kì ấp', 'Mid-nest', BLUE) +
      lab(332, 28, 'Ngập', 'Flood', AMBER) +
      path('M6,62 H394', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(6, y0, 388, 58, '#ffffff', '#cbd5e1', 1.4, 6) +
        same(56, y0 + 36, r[0], INK) +
        same(196, y0 + 36, r[1], INK) +
        lab(332, y0 + 24, r[2], r[3], INK);
    });
    return card(s + lab(200, 336, 'ổ nào nhiều con đực nhất?', 'which hatches most males?', BLUE), 376);
  })();

  /* figA1: hotter beach sand over years -> sea turtle hatchlings mostly female */
  var figA1 = card(
    rect(16, 22, 214, 144, '#e0f2fe', LINE, 2, 10) +
    rect(18, 92, 210, 72, SAND, null, 0, 6) +
    sunIcon(72, 52, 13) +
    thermometer(188, 42, 62, 0.85, RED) +
    egg(100, 136, 1.1) + egg(116, 136, 1.1) + egg(132, 136, 1.1) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'cát nóng nhiều năm: sao?', 'hotter beach sand: why?', BLUE),
    244
  );

  /* figA2: visitor boat sees baby crocodiles near bank */
  var figA2 = card(
    lakeBox(16, 22, 214, 144, 56, 104) +
    boat(80, 132, 1.0, '#f97316') +
    croc(162, 92, 0.45, { cls: 'baby-croc' }) +
    croc(196, 98, 0.45, { cls: 'baby-croc' }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'gặp cá sấu non sát bờ?', 'baby crocs near shore?', BLUE),
    244
  );

  /* figA3 (open): strictly neutral — farm pen -> lake -> ? box, NO answers drawn */
  var figA3 = card(
    rect(24, 36, 104, 116, '#f8fafc', SLATE, 2, 12) +
    rect(36, 60, 80, 74, '#e2e8f0', LINE, 2, 6) +
    croc(74, 84, 0.55) + croc(74, 114, 0.55) +
    go(132, 94, 152, 94, LINE, 4) +
    lakeBox(156, 36, 118, 116, 70, 102) +
    croc(216, 128, 0.62) +
    rect(288, 36, 88, 116, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(332, 108, '?', RED, 38) +
    lab(200, 194, 'chỉ thả nhiều là đủ?', 'is releasing lots enough?', BLUE),
    234
  );

  var altMound = q('Gò lá, cỏ và đất có trứng ở giữa đặt trên bờ bàu; bên trái có mặt trời và nhiệt kế ấm, bên phải có mây mưa và bóng cây râm.',
    'A leaf, grass and soil mound with eggs inside on a shore; sun and a warm thermometer on the left, rain cloud and shade tree on the right.');
  var altCurve = q('Ba khung nhiệt độ: khung mát bên trái ghi con cái, khung giữa quanh 32 °C ghi con đực, khung rất nóng bên phải ghi con cái.',
    'Three temperature panels: cool left labelled female, middle around 32 °C labelled male, very hot right labelled female.');
  var altSameTemp = q('Ba gò trứng đặt cạnh nhau cùng một mức nhiệt độ cao giống hệt nhau, minh hoạ nguy cơ nở lệch về một giới tính.',
    'Three nest mounds side by side all at the same high temperature, showing the risk of skewing toward one sex.');
  var altClimate = q('Bờ bàu chỉ còn gốc cây bị chặt dưới nắng gắt, hai gò trứng nằm phơi nắng không còn bóng râm.',
    'A shore with only cut tree stumps under strong sun, leaving two nest mounds exposed with no shade.');
  var altCensus = q('Cảnh Bàu Sấu ban đêm có một con cá sấu lớn bên trái và bốn con non nhỏ hơn bên phải, ghi 58 con lớn và 228 con non.',
    'Night scene of Bau Sau with one larger adult crocodile on the left and four smaller young on the right, labelled 58 adults and 228 young.');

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
    id: 'b8-crocodile',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng phần nhân tố sinh thái. Vì sao độ ấm của gò trứng quyết định cá sấu con là đực hay cái, và cần làm gì để đàn ở Bàu Sấu còn mãi?',
      'An extension of ecological factors. Why does nest warmth decide the sex of baby crocodiles, and what keeps the Bau Sau population going?'),
    terms: [
      q('cá sấu Xiêm (cá sấu nước ngọt)', 'Siamese crocodile'),
      q('nhân tố vô sinh', 'abiotic factor'),
      q('quần thể', 'population'),
      q('tỉ lệ giới tính', 'sex ratio'),
      q('nơi ở', 'habitat')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Khánh Hoang Dã', verified: '2026-12-29', title: q('Hành trình 20 năm phục hồi cá sấu Xiêm ở Cát Tiên', 'Twenty years of bringing Siamese crocodiles back to Cat Tien (Vietnamese)'), url: 'https://www.youtube.com/watch?v=Xyby5B9BZ4o' },
      { kind: 'video', lang: 'en', source: 'The Weather Channel', verified: '2026-12-29', title: q('Trứng cá sấu (tiếng Anh)', 'Crocodile eggs'), url: 'https://www.youtube.com/watch?v=shlWWZz1T0U' }
    ],
    steps: {
      hook: {
        scenario: q('Ở Bàu Sấu (Vườn quốc gia Cát Tiên), mùa sinh sản tới, cá sấu Xiêm cái gom lá cây, cỏ và đất đắp thành một gò lớn cạnh bờ rồi đẻ trứng vào giữa. Phủ kín ổ xong, nó nằm canh ở gần đó suốt hơn hai tháng.',
          'At Bau Sau (Cat Tien National Park), a female Siamese crocodile piles leaves, grass and soil into a large shore mound and lays her eggs inside. After covering the nest, she stays nearby to guard it for over two months.'),
        prompt: q('Theo con, điều gì giữ ấm cho những quả trứng nằm trong gò đó?',
          'What do you think keeps the eggs warm inside that mound?'),
        figure: { svg: figHook, alt: q('Bên trái là cá sấu mẹ nằm gần gò lá có trứng ở giữa trên bờ Bàu Sấu. Mũi tên chỉ sang khung dấu hỏi.',
          'Left: a mother crocodile lying near a leaf mound holding eggs on the Bau Sau bank. An arrow points to a question mark box.') },
        options: [
          { text: q('Cá sấu mẹ nằm đè trực tiếp lên trứng để truyền hơi ấm như gà ấp', 'The mother sits directly on top of the eggs to warm them like a hen') },
          { text: q('Nắng chiếu, lá mục toả nhiệt và hơi ấm từ chính phôi đang lớn', 'Sunlight, rotting leaves and warmth from the growing embryos') },
          { text: q('Nước bàu dâng ngập vào gò để giữ nhiệt độ cho trứng', 'Lake water floods into the mound to keep the eggs warm') }
        ],
        answer: 1,
        reveal: q('Cá sấu mẹ **không nằm ấp trứng** như gà. Gò trứng ấm nhờ nắng, lá mục và chính phôi đang lớn, còn mưa và bóng râm làm mát ổ. Ở cá sấu, ổ ấm hay mát lại đổi luôn một đặc điểm quan trọng của đàn con non.',
          'A mother crocodile **does not sit on her eggs** like a hen. Sunlight, rotting leaves and the growing embryos warm the mound, while rain and shade cool it. In crocodiles, how warm or cool a nest gets changes a surprising trait of the hatchlings.')
      },
      explore: {
        intro: q('Các bàu thử ghi giả sử và dấu hiệu thực tế dưới đây giúp con khám phá chuyện đàn cá sấu Bàu Sấu. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The test wetlands marked made up and real clues below let you explore the Bau Sau crocodiles. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'b8-crocodile/lab',
        tasks: [
          { id: 'b8cq-t1', auto: true, text: q('Mở Đàn đông lên hay thưa đi? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does the population grow or shrink? Get 4 cases right on the first guess.') },
          { id: 'b8cq-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'b8cq-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao đếm cá sấu thêm một đêm nữa không làm số cá sấu thật sự trong bàu tăng lên?', 'Answer for yourself, then tick: why does counting crocodiles on an extra night not increase how many actually live in the lake?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Bàu Sấu, gò trứng và chuyện nhiệt độ ổ', 'Bau Sau, leaf mounds and nest warmth'),
            items: [
              { svg: figBauSau, alt: q('Bên trái là Bàu Sấu xưa có cây xanh và cá sấu. Bên phải là lưới bẫy kèm dấu gạch chéo đỏ ghi sau đó vắng.', 'Left: Bau Sau once had trees and crocodiles. Right: a net trap with a red cross labelled later: gone.'),
                text: q('Do săn bắt và mất nơi ở, thập niên 1990 cá sấu Xiêm vắng bóng ngoài tự nhiên ở Việt Nam.', 'Hunting and habitat loss left Siamese crocodiles gone from the wild in Vietnam by the 1990s.') },
              { svg: figRecovery, alt: q('Bên trái thả 60 con năm 2001–2004. Mũi tên chỉ sang cảnh đêm năm 2019 đếm bằng đèn thấy ít nhất 286 con.', 'Left: 60 released in 2001–2004. An arrow points to a 2019 night spotlight count of at least 286.'),
                text: q('Năm 2001–2004, Cát Tiên thả lại 60 con đã thử ADN. Đợt đếm đêm 2019 thấy ít nhất 286 con.', 'In 2001–2004, Cat Tien released 60 DNA-tested adults. A 2019 night count found at least 286 crocodiles.') },
              { svg: figMound, alt: altMound,
                text: q('Con cái đắp gò lá, cỏ, đất đẻ trứng. Nắng, lá mục, phôi sưởi ổ; mưa, bóng râm làm mát.', 'Females build mounds of leaves, grass and soil for eggs. Sun, decay and embryos warm them; rain and shade cool them.') },
              { svg: figTempSex, alt: q('Bên trái là quả trứng cùng nhiệt kế mức mát. Bên phải là quả trứng cùng nhiệt kế mức ấm giữa kì ấp.', 'Left: an egg beside a cool thermometer. Right: an egg beside a warm thermometer during mid-incubation.'),
                text: q('Cá sấu không có nhiễm sắc thể giới tính; độ ấm giữa kì ấp định con non đực hay cái.', 'Crocodiles lack sex chromosomes; nest warmth during mid-incubation decides whether hatchlings are male or female.') },
              { svg: figCurve, alt: altCurve,
                text: q('Nhiều loài đã đo nở chủ yếu con cái khi mát hay rất nóng; quanh 32 °C nhiều con đực.', 'In many measured species, cool or very hot nests hatch mostly females, while around 32 °C hatches mostly males.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Ở trại nuôi tại Campuchia, cá sấu Xiêm đẻ trung bình 25 trứng một ổ, ấp khoảng 72 ngày. Số đo nhiệt độ riêng của loài này còn ít.', 'At a farm in Cambodia, Siamese crocodiles averaged 25 eggs per nest, incubating about 72 days. Temperature data for this species are still sparse.') },
          { type: 'callout', kind: 'myth', text: q('Càng nóng càng nở nhiều con đực? Không phải. Ở nhiều loài cá sấu đã đo, vượt quá mức ấm giữa thì trứng lại nở chủ yếu con cái.', 'Hotter nests always make more males? No. In many measured crocodiles, nests warmer than the middle range hatch mostly females again.') },
          {
            type: 'check',
            question: mc('b8cq-c1', 'explain',
              q('Giả sử chia đôi trứng cùng một ổ vào hai tủ như nhau: tủ 29 °C nở toàn con cái, tủ 32 °C nhiều con đực. Điều gì tạo khác biệt?',
                'Suppose one nest’s eggs are split between two matching incubators: 29 °C hatches all females, while 32 °C hatches mostly males. What caused the difference?'),
              [
                [q('Các trứng vốn đã định sẵn giới tính rồi tình cờ chia lệch tủ', 'The eggs already had fixed sexes and split unevenly by chance'),
                  q('Trứng của cùng một ổ được chia đôi ngẫu nhiên. Nếu đã định sẵn từ đầu, liệu một tủ lại nở toàn bộ cùng giới?', 'Eggs from one nest were split at random. If sex were fixed at laying, would one box hatch all the same sex?')],
                [q('Tủ mát ít không khí nên phôi đực không sống tới nở', 'The cooler box had less air so male embryos died'),
                  q('Đề bài nêu rõ hai tủ như nhau, chỉ khác đúng một điều kiện là gì?', 'The prompt says both incubators match except for one single condition—which one?')],
                [q('Mức nhiệt độ khác nhau giữa hai tủ đổi giới tính con non', 'Different incubation temperatures changed hatchling sex'),
                  q('Hai tủ giống hệt nhau ngoại trừ nhiệt độ, nên nhiệt độ ấp chính là yếu tố tạo ra khác biệt.', 'Both incubators matched in every way except temperature, so incubation warmth caused the difference.'), true]
              ],
              q('Trứng cùng một ổ đặt trong hai tủ giống nhau, chỉ khác nhiệt độ 29 °C và 32 °C. Kết quả cho thấy nhiệt độ trong kì ấp là yếu tố quyết định giới tính con non, không phải do trứng đã định sẵn từ trước.',
                'Eggs from the same nest sat in matching incubators differing only at 29 °C and 32 °C. That shows incubation temperature, not a trait fixed at laying, decided hatchling sex.'),
              { svg: figC1, alt: q('Hai tủ ấp giống nhau chia đôi trứng của cùng một ổ: tủ trái 29 °C nở toàn con cái, tủ phải 32 °C nở nhiều con đực, ở giữa là dấu hỏi.', 'Two matching incubators holding split eggs from one nest: left at 29 °C hatches all females, right at 32 °C mostly males, with a question mark between.') })
          },
          {
            type: 'chain',
            title: q('Tỉ lệ giới tính và chuyện của cả đàn', 'Sex ratio and the whole population'),
            items: [
              { svg: figSexRatio, alt: q('Trong bàu có cá sấu đực, cá sấu cái trưởng thành và hai con non nhỏ hơn bơi cùng nhau.', 'In the wetland, an adult male, an adult female and two smaller young swim together.'),
                text: q('Quần thể cá sấu cần cả con đực và con cái trưởng thành thì mới duy trì sinh sản lâu dài.', 'A crocodile population needs both adult males and adult females so it can keep breeding over time.') },
              { svg: figSameTemp, alt: altSameTemp,
                text: q('Nếu mọi ổ trứng cùng một độ ấm, đàn con non dễ nở lệch hẳn về một giới tính.', 'If every nest shares the same warmth, hatchlings easily skew strongly toward a single sex.') },
              { svg: figClimate, alt: altClimate,
                text: q('Trời nóng lên hay mất cây ven bờ làm nhiều ổ trứng nóng cùng lúc, gây lệch tỉ lệ giới tính.', 'A warming climate or lost shore trees heat many nests at once, skewing the population’s sex ratio.') },
              { svg: figCensus, alt: altCensus,
                text: q('Năm 2005 Bàu Sấu thấy lứa con non đầu tiên; tới 2019 đếm được 58 con lớn và 228 con non.', 'Bau Sau saw its first wild hatchlings in 2005; by 2019, counts recorded 58 adults and 228 young.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Ở Bàu Sấu, đàn cá sấu hồi sinh được nhờ giữ yên nơi ở, bảo vệ bờ bàu, ngăn săn bắt và chỉ thả cá sấu Xiêm đã thử ADN.', 'At Bau Sau, crocodiles recovered through quiet habitats, protected banks, anti-poaching patrols and releasing only DNA-tested Siamese crocodiles.') },
          { type: 'callout', kind: 'myth', text: q('Đếm thấy thật nhiều con non là chắc chắn đàn đã an toàn mãi? Chưa đủ: đàn còn cần có cả đực và cái lớn lên tới tuổi sinh sản.', 'Counting lots of hatchlings means the population is safe forever? Not quite: both males and females must still grow up to breed.') },
          {
            type: 'check',
            question: mc('b8cq-c2', 'real-world',
              q('Một khu bảo tồn muốn đàn cá sấu nhiều năm sau vẫn có cả con đực lẫn con cái. Việc làm nào hợp lí nhất?',
                'A nature reserve wants its crocodile population to still have both males and females years from now. Which action makes the most sense?'),
              [
                [q('Giữ bờ bàu có cả chỗ nắng lẫn chỗ râm để làm tổ', 'Keep shores with both sunny and shaded nesting spots'),
                  q('Bờ bàu đa dạng nắng râm tạo ra các ổ ấm mát khác nhau, giúp đàn có cả đực và cái.', 'A mix of sun and shade gives nests different temperatures, helping produce both sexes.'), true],
                [q('Gom hết mọi ổ trứng về ấp ở đúng một mức nhiệt độ', 'Collect all eggs and incubate them at one single heat'),
                  q('Nếu mọi quả trứng đều ấp ở đúng một nhiệt độ, đàn con non nở ra sẽ có tỉ lệ đực cái thế nào?', 'If every egg incubates at one exact temperature, what happens to the hatchlings’ sex ratio?')],
                [q('Chặt sạch cây quanh bờ bàu cho mọi ổ thật ấm áp', 'Clear all shore trees so every nest stays very warm'),
                  q('Mất hết bóng râm khiến các ổ nóng đồng loạt; quá nóng lại dễ nở lệch về giới nào?', 'Losing all shade heats nests together—and when nests get very hot, which sex mostly hatches?')],
                [q('Thả thêm thật nhiều cá sấu lai ở trại vào cho đông', 'Release lots of hybrid farm crocodiles to boost counts'),
                  q('Cá sấu lai có giữ đúng loài cá sấu Xiêm gốc không, và việc đó có giúp cân bằng nhiệt độ ổ trứng không?', 'Do hybrids keep the pure Siamese species, and does releasing them balance nest warmth?')]
              ],
              q('Bờ bàu có cả chỗ nắng lẫn chỗ râm giúp các ổ trứng có độ ấm mát khác nhau, nhờ đó đàn nở ra cả con đực và con cái. Ấp ở một nhiệt độ hay chặt hết cây dễ làm lệch tỉ lệ giới tính, còn thả con lai làm mất thuần loài.',
                'Shores with both sun and shade give nests varied temperatures, producing both males and females. One temperature or clearing trees skews the sex ratio, while hybrids dilute the pure species.'),
              { svg: figC2, alt: q('Bờ bàu có ổ trứng và cá sấu lớn, cá sấu non dưới nước; bên phải là khung dấu hỏi giữ đàn có cả đực và cái.', 'A shore with a nest mound, an adult crocodile and a young one in water; a question mark box sits on the right.') })
          },
          { type: 'callout', kind: 'warning', text: q('Chỉ xem cá sấu khi đi cùng người lớn và người dẫn đường. Không xuống nước, không lại gần bờ hay ổ trứng cá sấu.', 'Only view crocodiles with adults and a guide. Never enter the water or approach the shore or a crocodile nest.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bên trái là nắng chiếu lên ổ trứng trên bờ. Mũi tên chỉ sang bên phải là bờ có cây râm và cá sấu dưới bàu, kèm bốn ý tóm tắt.', 'Left: sun warming a nest mound on shore. An arrow points right to a shaded bank and a crocodile in the lake, with four summary labels.') },
        keyPoints: [
          { svg: figMound, alt: altMound, text: q('Con cái đắp gò lá đất; nắng, lá mục, phôi sưởi ấm ổ.', 'Females build leaf-soil mounds warmed by sun, decay and embryos.') },
          { svg: figCurve, alt: altCurve, text: q('Nhiều loài: quanh 32 °C nhiều đực; mát hay rất nóng nhiều cái.', 'Measured species: around 32 °C makes males; cool or hot makes females.') },
          { svg: figSameTemp, alt: altSameTemp, text: q('Đàn cần cả đực và cái; ổ ấm như nhau dễ lệch giới.', 'A population needs both sexes; equally warm nests can skew it to one.') },
          { svg: figClimate, alt: altClimate, text: q('Giữ cây ven bờ để có cả chỗ nắng lẫn chỗ râm làm tổ.', 'Keep shore trees so nests have both sunny and shaded spots.') }
        ],
        links: [
          { lesson: 'b8-ecological-factors', note: q('Bài này mở rộng phần Nhân tố sinh thái: nhiệt độ là nhân tố vô sinh có thể quyết định giới tính con non ở cá sấu.', 'Extends Ecological factors: temperature is an abiotic factor that decides hatchling sex in crocodiles.') },
          { lesson: 'b8-populations-communities', note: q('Bài này cũng nối tới Quần thể: tỉ lệ giới tính và nơi sinh sản quyết định đàn cá sấu có phục hồi bền vững hay không.', 'Links to Populations: sex ratio and nesting habitat determine whether a crocodile population can recover steadily.') }
        ]
      },
      practice: {
        questions: [
          mc('b8cq-p1', 'connect',
            q('Nối với bài Nhân tố sinh thái. Trường hợp nào cũng là nhân tố vô sinh ảnh hưởng tới sinh vật giống chuyện độ ấm ổ trứng cá sấu?',
              'Link to Ecological factors. Which case also shows an abiotic factor affecting a living organism, like nest warmth affecting crocodile eggs?'),
            [
              [q('Cò trắng đứng rình bắt cá nhỏ ở vùng nước nông ven đầm', 'Egrets stalk and catch small fish in shallow water'),
                q('Cò trắng là sinh vật sống hay là yếu tố không sống?', 'Is a white egret a living organism or a non-living factor?')],
              [q('Độ dài ngày và đêm thay đổi làm một số loài cây ra hoa', 'Changing day and night length triggers plants to flower'),
                q('Ánh sáng và độ dài ngày là yếu tố không sống (nhân tố vô sinh) làm đổi hoạt động của cây.', 'Light and day length are non-living (abiotic) factors that trigger changes in plants.'), true],
              [q('Cây tầm gửi bám trên cành cây lớn để hút nước và muối khoáng', 'Mistletoe clings to a host tree branch to draw water and salts'),
                q('Cây tầm gửi và cây lớn đều là sinh vật sống; đó là nhân tố hữu sinh hay vô sinh?', 'Both mistletoe and the host tree are living things—is that biotic or abiotic?')],
              [q('Đàn sâu đục thân làm nhiều khóm lúa héo ngọn trên đồng', 'Stem-borer caterpillars make rice shoots wilt in a field'),
                q('Sâu đục thân là sinh vật ăn hại cây lúa, không phải điều kiện không sống của môi trường.', 'Caterpillars are living organisms harming rice, not a non-living environmental condition.')]
            ],
            q('Nhiệt độ ổ trứng và độ dài ngày đều là điều kiện không sống, tức nhân tố vô sinh. Cò bắt cá, tầm gửi bám cây và sâu hại lúa đều là sinh vật ảnh hưởng tới sinh vật khác (nhân tố hữu sinh).',
              'Nest temperature and day length are non-living abiotic factors. Egrets hunting fish, mistletoe on trees and caterpillars on rice are living biotic interactions.'),
            { svg: figP1, alt: q('Bên trái là gò trứng cá sấu đặt cạnh nhiệt kế. Mũi tên chỉ sang khung dấu hỏi về nhân tố vô sinh tương tự.', 'Left: a crocodile nest mound beside a thermometer. An arrow points to a question mark box about a matching abiotic factor.') }),
          mc('b8cq-p2', 'find-error',
            q('Bạn Lan nói: “Trứng cá sấu vừa đẻ ra đã định sẵn đực hay cái, ổ ấm hay mát chỉ làm nở sớm hay muộn thôi.” Bạn Lan nhầm ở đâu?',
              'Lan says: “Crocodile eggs are already set as male or female when laid; a warm or cool nest only changes how fast they hatch.” Where is Lan wrong?'),
            [
              [q('Nhiệt độ trong kì ấp không ảnh hưởng gì tới trứng cá sấu', 'Temperature during incubation does not affect the eggs'),
                q('Nếu nhiệt độ không ảnh hưởng gì tới trứng, vì sao người ta phải quan tâm chuyện ổ ấm hay mát?', 'If temperature had no effect on the eggs, why would nest warmth or coolness matter at all?')],
              [q('Cá sấu con chỉ định giới tính sau khi đã chui ra khỏi vỏ trứng', 'Young crocodiles only become male or female after they hatch'),
                q('Giới tính con non được định ra từ khi phôi còn nằm trong vỏ trứng hay đợi lúc đã nở ra ngoài?', 'Is hatchling sex set while the embryo is still inside the egg, or only after hatching?')],
              [q('Mọi ổ trứng cá sấu ngoài tự nhiên luôn nở đúng nửa đực nửa cái', 'Every wild crocodile nest always hatches half males, half females'),
                q('Ổ mát hay ổ quá nóng trong thực tế có luôn nở ra một nửa đực và một nửa cái không?', 'Do cool or very hot nests actually hatch an equal half-and-half split of males and females?')],
              [q('Trứng mới đẻ chưa định giới, nhiệt độ giữa kì ấp quyết định', 'Sex is not set at laying; mid-incubation warmth decides it'),
                q('Cá sấu không có nhiễm sắc thể giới tính nên giới tính con non do nhiệt độ giữa kì ấp định ra.', 'Crocodiles lack sex chromosomes, so temperature during mid-incubation sets hatchling sex.'), true]
            ],
            q('Khác với người, cá sấu không có nhiễm sắc thể giới tính định sẵn từ lúc thụ tinh. Giới tính của cá sấu con phụ thuộc vào nhiệt độ của trứng trong một quãng giữa kì ấp.',
              'Unlike humans, crocodiles have no sex chromosomes fixing sex at fertilisation. Instead, hatchling sex depends on egg temperature during a middle window of incubation.'),
            { svg: figP2, alt: q('Bên trái là quả trứng mới đẻ. Mũi tên chỉ sang nhiệt kế và chiếc đồng hồ kèm khung dấu hỏi về lời bạn Lan.', 'Left: a freshly laid egg. An arrow points to a thermometer and clock with a question mark box about Lan’s claim.') }),
          mc('b8cq-p3', 'what-if',
            q('Giả sử trời mưa lớn kéo dài làm nước bàu dâng lên, ngập kín một ổ trứng cá sấu suốt nhiều ngày. Điều gì dễ xảy ra nhất với ổ trứng đó?',
              'Suppose heavy rain raises the lake level so a crocodile nest stays underwater for many days. What is most likely to happen to the eggs?'),
            [
              [q('Phôi trong trứng thiếu khí oxygen để hô hấp nên dễ chết hỏng', 'Embryos inside the eggs lack oxygen to breathe and likely die'),
                q('Phôi trong vỏ trứng cần trao đổi khí qua vỏ; ngập nước nhiều ngày khiến phôi ngạt và chết.', 'Embryos exchange air through the shell; days underwater cut off oxygen and kill them.'), true],
              [q('Ổ mát hẳn xuống nên mọi quả trứng đều nở khoẻ thành con cái', 'The cool water makes every egg hatch safely into a female'),
                q('Ổ mát hơn thật, nhưng phôi đang lớn trong vỏ trứng có sống nổi khi bị dìm kín dưới nước nhiều ngày?', 'Water cools the mound, yet can growing embryos survive submerged underwater for days?')],
              [q('Vỏ trứng mềm ra trong nước nên cá sấu con chui ra nở sớm hơn', 'Water softens the shells so baby crocodiles hatch days earlier'),
                q('Phôi trong trứng có sống và lớn nhanh hơn khi bị ngập kín không có không khí không?', 'Do embryos inside eggs grow faster when submerged without air, or do they suffocate?')],
              [q('Cá sấu là loài bơi giỏi nên trứng vẫn nở bình thường dưới nước', 'Crocodiles swim well, so their eggs hatch normally underwater'),
                q('Cá sấu lớn bơi giỏi nhưng vẫn phải ngoi lên thở không khí. Còn phôi trong vỏ trứng thì sao?', 'Adult crocodiles swim well yet still surface to breathe air. What about embryos inside eggs?')]
            ],
            q('Dù cá sấu sống gắn với nước, trứng cá sấu đẻ trên gò cạn và phôi vẫn cần oxygen thấm qua vỏ để hô hấp. Nếu ổ bị ngập nước nhiều ngày, phôi thiếu oxygen nên dễ chết hỏng.',
              'Although crocodiles live in water, they lay eggs in mounds on land and embryos need oxygen passing through the shell. Several days underwater starve embryos of oxygen and kill them.'),
            { svg: figP3, alt: q('Đám mây mưa lớn trên bàu làm nước dâng ngập kín một gò trứng cá sấu bên dưới, bên phải là khung dấu hỏi.', 'A heavy rain cloud over a lake raises water completely over a crocodile nest mound, with a question mark box on the right.') }),
          {
            id: 'b8cq-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử một mùa ở bàu có 5 ổ, mỗi ổ 24 trứng. Có 75% số trứng nở thành con non, và cứ 10 con non thì 1 con sống tới lớn. Có mấy con sống tới lớn?',
              'Suppose one season has 5 nests of 24 eggs each. 75% of the eggs hatch, and 1 in 10 hatchlings lives to adulthood. How many crocodiles live to adulthood?'),
            figure: { svg: figP4, alt: q('Bốn ô số liệu giả sử: 5 ổ trứng, 24 trứng mỗi ổ, 75% nở con, 10 con non còn 1 con lớn, và dòng hỏi mấy con sống tới lớn.', 'Four supposed values: 5 nests, 24 eggs per nest, 75% hatch, 10 young to 1 adult, asking how many reach adulthood.') },
            answer: 9, tolerance: 0, unit: q('con', 'crocodiles'),
            commonErrors: [
              { value: 12, feedback: q('12 là con tính trên toàn bộ số trứng ban đầu. Đề nói chỉ 75% số trứng nở thành con non mà.', '12 uses all the eggs laid at the start. Only 75% of the eggs actually hatched.') },
              { value: 90, feedback: q('90 mới là số con non nở ra từ trứng. Con đã tính xem trong số đó có mấy con sống tới lớn chưa?', '90 is just the number of hatchlings. Have you worked out how many of them live to adulthood?') },
              { value: 3, feedback: q('3 là con tính trên phần trứng không nở rồi. Con non sống tới lớn phải tính từ 75% số trứng nở ra nhé.', '3 comes from the unhatched eggs. Count the surviving adults from the 75% of eggs that hatched.') }
            ],
            wrongFeedback: q('Con đã tìm tổng số trứng, tính phần trứng nở ra con non, rồi mới tìm số con sống tới lớn chưa?', 'Have you found total eggs, how many hatch into young, and then how many live to adulthood?'),
            hint: q('Tìm tổng số trứng của cả mùa trước, rồi tính số con non nở ra, cuối cùng tính số con sống tới lớn.', 'Find the season’s total eggs first, then how many hatch, and finally how many reach adulthood.'),
            explain: q('Tổng số trứng là 5 · 24 = 120 trứng. Số con non nở ra là 120 · 75 : 100 = 90 con. Cứ 10 con non có 1 con sống tới lớn nên còn 90 : 10 = 9 con.',
              'Total eggs: 5 · 24 = 120. Hatchlings: 120 · 75 / 100 = 90. With 1 in 10 reaching adulthood, 90 / 10 = 9 crocodiles survive.')
          },
          {
            id: 'b8cq-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm bước sau theo đúng trình tự từ lúc cá sấu mẹ làm tổ cho tới khi cá sấu con chui ra khỏi gò.',
              'Put these five events in the right order, from building the nest mound until the hatchlings leave it.'),
            figure: { svg: figP5, alt: q('Năm ô đánh số 1, 2, 3, 4, 5 nối bằng mũi tên, trên ô 1 có gò lá nhỏ và trên ô 5 có con cá sấu non.', 'Five boxes numbered 1, 2, 3, 4, 5 joined by arrows, with a small leaf mound above box 1 and a baby crocodile above box 5.') },
            items: [
              { text: q('Cá sấu cái gom lá cây, cỏ và đất cạnh bờ đắp thành một gò lớn', 'A female crocodile piles leaves, grass and soil into a large shore mound') },
              { text: q('Cá sấu mẹ đẻ cả ổ trứng vào phần giữa của gò vừa đắp', 'The mother lays her clutch of eggs into the centre of the mound') },
              { text: q('Cá sấu mẹ phủ kín trứng bằng lá và đất để giữ ấm suốt kì ấp', 'The mother covers the eggs with leaves and soil to keep them warm') },
              { text: q('Cá sấu con phát tiếng kêu từ trong vỏ trứng khi đã lớn đủ ngày', 'Baby crocodiles call from inside their shells once ready to hatch') },
              { text: q('Cá sấu mẹ bới lớp lá đất trên gò mở lối cho đàn con non ra ngoài', 'The mother digs open the mound so the hatchlings can get out') }
            ],
            wrongFeedback: q('Với mỗi việc, con tự hỏi việc nào phải xong trước thì việc kế tiếp mới diễn ra được.', 'For each event, ask which step must finish before the next one can happen.'),
            hint: q('Gò lá được đắp lúc nào, trứng được phủ lại khi nào, và vì sao cá sấu mẹ biết lúc bới gò?', 'When is the mound built, when are eggs covered, and how does the mother know when to dig it open?'),
            explain: q('Cá sấu cái gom lá, cỏ, đất đắp gò trước, rồi đẻ trứng vào giữa và phủ kín lại cho kì ấp. Khi sắp nở, con non kêu từ trong vỏ báo cho mẹ tới bới gò cho con ra.',
              'The female builds the mound first, lays eggs inside and covers them for incubation. When ready to hatch, young call inside their shells so the mother digs open the mound.')
          },
          mc('b8cq-p6', 'real-world',
            q('Quy tắc giả sử: dưới 30 °C hay trên 34 °C nở nhiều cái, quanh 32 °C nhiều đực; ngập quá 2 ngày trứng hỏng gần hết. Nhìn bảng, ổ nào dễ cho nhiều con đực nhất?',
              'Supposed rule: below 30 °C or above 34 °C hatches mostly females, around 32 °C mostly males; flooded over 2 days ruins almost all eggs. From the table, which nest yields the most males?'),
            [
              [q('Ổ C, vì nóng nhất trong bảng nên nở nhiều đực nhất', 'Nest C, since the hottest nest makes the most males'),
                q('Nhiệt độ ổ C vượt trên 34 °C rồi. Theo quy tắc, nóng quá mức ấy lại nở chủ yếu giới nào?', 'Nest C is above 34 °C. Under the rule, which sex mostly hatches when a nest gets that hot?')],
              [q('Ổ A, vì mát mẻ và không ngập nên con non khoẻ nhất', 'Nest A, as cool dry nests hatch strongest young'),
                q('Ổ A không ngập nước nhưng nhiệt độ thấp hơn 30 °C. Mức mát ấy dễ nở con đực hay con cái?', 'Nest A stayed dry, yet its temperature is below 30 °C. Does that cool nest hatch males or females?')],
              [q('Ổ B, vì ở mức ấm cho con đực và không bị ngập nước', 'Nest B, at the male warmth range with no flooding'),
                q('Ổ B ở 32 °C và không bị ngập ngày nào nên vừa sống tốt vừa dễ nở nhiều con đực.', 'Nest B sits at 32 °C with zero flood days, so eggs survive well and hatch mostly males.'), true],
              [q('Ổ D, vì vừa đúng mức ấm vừa có nước giữ ẩm cho ổ', 'Nest D, with the right warmth plus water for moisture'),
                q('Ổ D đúng 32 °C nhưng đã ngập tới 6 ngày, vượt xa mốc 2 ngày. Trứng trong ổ đó còn nở được mấy quả?', 'Nest D is 32 °C yet flooded for 6 days, far past the 2-day limit. How many eggs can survive that?')]
            ],
            q('Phải xét cả nhiệt độ lẫn số ngày ngập. Ổ A (29 °C) và ổ C (35 °C) đều rơi vào khoảng nở nhiều con cái, còn ổ D ngập 6 ngày (quá 2 ngày) nên trứng hỏng gần hết. Chỉ ổ B đạt 32 °C và không bị ngập.',
              'Check both temperature and flood days. Nests A (29 °C) and C (35 °C) lie in the female ranges, while D flooded 6 days (over 2 days) ruining the eggs. Only Nest B sits at 32 °C with 0 flood days.'),
            { svg: figP6, alt: q('Bảng bốn ổ giả sử: ổ A 29 °C và 0 ngày ngập; ổ B 32 °C và 0 ngày ngập; ổ C 35 °C và 0 ngày ngập; ổ D 32 °C và 6 ngày ngập.', 'Table of four supposed nests: A 29 °C, 0 flood days; B 32 °C, 0 flood days; C 35 °C, 0 flood days; D 32 °C, 6 flood days.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống thực tế về rùa biển, tham quan Bàu Sấu và chuyện thả lại cá sấu. Các tình huống đều là giả sử.',
          'Three real-world situations on sea turtles, visiting Bau Sau and releasing crocodiles. All situations are made up.'),
        questions: [
          mc('b8cq-a1', 'real-world',
            q('Giả sử một bãi cát nhiều năm liền nóng hơn trước, và rùa biển con nở ra ở đó phần lớn là con cái. Giải thích nào hợp lí nhất?',
              'Suppose a beach stays hotter for many years, and sea turtle hatchlings emerging there are mostly female. Which explanation fits best?'),
            [
              [q('Cát nóng làm trứng rùa đực vỡ vỏ hết trước ngày nở', 'Hot sand cracks all the male turtle eggs before hatching'),
                q('Trứng trong cát nóng hơn có bị nứt vỏ chọn lọc theo giới tính không?', 'Does warmer sand crack eggs selectively based on sex?')],
              [q('Rùa biển mẹ chỉ chọn bãi cát nóng khi muốn đẻ con cái', 'Mother turtles pick hot beaches when laying female eggs'),
                q('Rùa mẹ có quyết định sẵn giới tính từng quả trứng trước khi đẻ vào hố cát không?', 'Can a mother turtle pre-set each egg’s sex before laying it in the sand?')],
              [q('Nước biển ấm lên làm rùa con đực bơi chậm hơn nên khó đếm', 'Warm seas slow male hatchlings down so surveyors miss them'),
                q('Người ta quan sát ngay lúc rùa con vừa nở ra từ ổ cát trên bãi, chưa xuống biển.', 'Observers counted the hatchlings as they emerged from sand nests on the beach, before reaching the sea.')],
              [q('Rùa biển cũng theo nhiệt độ cát, cát nóng nở nhiều cái', 'Sand warmth sets turtle sex too; hot sand makes females'),
                q('Giống cá sấu ở chỗ nhiệt độ định giới (dù không y hệt), ở rùa biển cát nóng lên làm tỉ lệ con cái tăng mạnh.', 'Like crocodiles in relying on warmth (though not identical), warmer sand shifts sea turtle hatchlings toward females.'), true]
            ],
            q('Giống cá sấu ở chỗ giới tính con non phụ thuộc nhiệt độ nơi ấp, ở rùa biển nhiệt độ cát cũng quyết định đực hay cái (dù quy luật hai loài không giống hệt nhau). Khi bãi cát nóng lên kéo dài, tỉ lệ rùa con cái tăng cao.',
              'Like crocodiles in having temperature-set sex (though the two species’ patterns are not identical), sea turtle sex depends on sand warmth. Years of hotter sand produce mostly female hatchlings.'),
            { svg: figA1, alt: q('Bãi cát dưới nắng nóng với nhiệt kế ở mức cao và các quả trứng rùa nằm trong cát, bên phải là khung dấu hỏi.', 'A hot sunny sandy beach with a high thermometer reading and turtle eggs in sand, with a question mark box on the right.') }),
          mc('b8cq-a2', 'real-world',
            q('Giả sử con đi thuyền tham quan Bàu Sấu cùng người lớn và người dẫn đường, chợt thấy vài con cá sấu non sát bờ. Con nên làm gì?',
              'Suppose you visit Bau Sau by boat with adults and a guide, and spot a few baby crocodiles near the bank. What should you do?'),
            [
              [q('Bế một con cá sấu non lên thuyền xem gần một lát rồi thả xuống', 'Pick a baby crocodile up onto the boat for a quick look, then free it'),
                q('Cá sấu non ở sát bờ thường không ở một mình. Chạm vào thú hoang và lại gần bờ có an toàn không?', 'Baby crocodiles near a bank are rarely alone. Is touching wildlife or reaching ashore ever safe?')],
              [q('Ngồi yên trên thuyền, báo người dẫn đường và tránh xa bờ đó', 'Stay seated in the boat, tell the guide and move further away'),
                q('Cá sấu mẹ thường canh gần đàn con; giữ khoảng cách giúp cả con lẫn đàn cá sấu đều an toàn.', 'A mother crocodile often stays close to her young; keeping back keeps both you and the animals safe.'), true],
              [q('Ném bánh hay thức ăn xuống sát bờ để dụ cả đàn bơi tới gần thuyền', 'Toss snacks toward the shore to lure the group closer to the boat'),
                q('Cho thú hoang ăn làm hại thói quen tự nhiên và kéo chúng tới sát thuyền, gây nguy hiểm cho người.', 'Feeding wildlife harms natural habits and draws animals right up to the boat, risking safety.')],
              [q('Xin bước xuống bờ bàu đứng sát mép nước để chụp ảnh thật rõ', 'Step out onto the shore right by the water for a closer photo'),
                q('Cá sấu lớn có thể nằm ẩn ngay gần bờ để canh con non. Bước xuống bờ bàu có an toàn không?', 'An adult crocodile may lie hidden right near the shore guarding young. Is stepping ashore safe?')]
            ],
            q('Nơi có cá sấu non sát bờ rất có thể có cá sấu mẹ đang canh ở gần đó. Con cần ngồi yên trên thuyền, báo người dẫn đường đưa thuyền ra xa; không xuống bờ, không chạm vào con vật và không ném thức ăn.',
              'Where hatchlings sit near the bank, a guarding mother crocodile may be close by. Stay seated in the boat and tell the guide to move away; never step ashore, touch them or throw food.'),
            { svg: figA2, alt: q('Chiếc thuyền trên mặt nước Bàu Sấu nhìn thấy hai con cá sấu non nhỏ xíu nằm sát bờ cỏ, bên phải là khung dấu hỏi.', 'A boat on Bau Sau lake spots two tiny baby crocodiles near the grassy bank, with a question mark box on the right.') }),
          {
            id: 'b8cq-a3', type: 'open', kind: 'explain',
            prompt: q('Một bạn nói: “Muốn cứu cá sấu Xiêm ở Bàu Sấu, chỉ cần thả thật nhiều cá sấu từ các trại nuôi xuống bàu là xong!” Con trả lời bạn thế nào?',
              'A friend says: “To save Siamese crocodiles at Bau Sau, just release lots of farm crocodiles into the lake and the job is done!” How do you reply?'),
            figure: { svg: figA3, alt: q('Bên trái là chuồng trại có cá sấu nuôi, mũi tên chỉ sang Bàu Sấu ở giữa, bên phải là khung dấu hỏi.', 'Left: a farm pen with crocodiles, an arrow points to Bau Sau lake in the middle, and a question mark box sits on the right.') },
            points: [
              q('Không thả tuỳ tiện: cá sấu trại có thể là con lai, cần thử ADN để giữ đúng cá sấu Xiêm.', 'Do not release blindly: farm crocodiles may be hybrids, so DNA tests are needed.'),
              q('Đàn cần nơi ở yên tĩnh, đủ thức ăn và được bảo vệ khỏi săn bắt, bẫy lưới.', 'The population needs quiet habitat, enough food and protection from traps and hunting.'),
              q('Cần giữ bờ có cả nắng lẫn râm để các ổ nở ra cả đực và cái, đàn mới bền.', 'Shores need both sun and shade so nests hatch both males and females to keep breeding.')
            ],
            model: q('Cậu ơi, thả nhiều thôi chưa đủ đâu. Cá sấu trại có thể là con lai nên phải thử ADN trước để giữ đúng cá sấu Xiêm. Đàn còn cần nơi ở yên tĩnh, đủ thức ăn và không bị săn bắt. Bờ bàu cũng cần cả nắng lẫn râm để đàn nở đủ cả đực và cái thì mới sinh sản bền được.',
              'Releasing lots of farm crocodiles is not enough. Farm animals may be hybrids, so they need DNA checks to keep pure Siamese crocodiles. They also need quiet habitat, food and no poaching, plus sunny and shaded banks so nests hatch both males and females.'),
            explain: q('Phục hồi quần thể không chỉ là thả thêm con vật. Cần chọn đúng cá sấu Xiêm thuần loài bằng thử ADN, bảo vệ nơi ở, nguồn thức ăn, ngăn săn bắt và giữ bờ làm tổ có cả nắng lẫn râm để cân bằng tỉ lệ giới tính.',
              'Restoring a population takes more than releasing animals. It requires DNA-tested pure Siamese crocodiles, safe habitat and food, anti-poaching patrols, and sunny plus shaded banks for a balanced sex ratio.')
          }
        ],
        mission: q('Đặt hai cốc nước như nhau: vùi một cốc trong chậu lá khô ẩm đặt chỗ có nắng, vùi cốc kia trong chậu lá khô ẩm ở chỗ râm. Sau 2 giờ, sờ thành cốc hoặc đo bằng nhiệt kế rồi viết một câu so sánh với ổ trứng cá sấu ở chỗ nắng và chỗ râm.',
          'Take two identical cups of water: bury one in a pot of damp dry leaves in the sun, and the other in damp dry leaves in the shade. After 2 hours, feel the cups or measure with a thermometer, then write one sentence comparing them to crocodile nests in sun and shade.')
      },
      review: {
        cards: [
          { id: 'b8cq-r1', front: q('Đàn cá sấu Xiêm ở Bàu Sấu đã phục hồi như thế nào từ năm 2001 tới 2019?', 'How did Siamese crocodiles at Bau Sau recover between 2001 and 2019?'),
            back: q('Sau khi vắng bóng ngoài tự nhiên ở Việt Nam thập niên 1990, năm 2001–2004 Cát Tiên thả lại 60 con đã thử ADN. Năm 2005 thấy con non đầu tiên; đợt đếm đêm 2019 thấy ít nhất 286 con (58 lớn, 228 non).', 'After vanishing from the wild in Vietnam in the 1990s, Cat Tien released 60 DNA-tested adults in 2001–2004. First wild young appeared in 2005; a 2019 night count found at least 286 (58 adults, 228 young).') },
          { id: 'b8cq-r2', front: q('Cá sấu mẹ làm tổ thế nào, và điều gì làm ổ trứng ấm lên hay mát đi?', 'How does a mother crocodile build a nest, and what warms or cools it?'),
            back: q('Con cái gom lá, cỏ, đất đắp gò, đẻ trứng vào giữa rồi phủ lại chứ không nằm ấp như gà. Nắng, lá mục và chính phôi đang lớn làm ấm ổ; mưa và bóng râm làm mát ổ.', 'The female piles leaves, grass and soil into a mound, lays eggs inside and covers them rather than sitting on them. Sunlight, rotting leaves and growing embryos warm the nest; rain and shade cool it.') },
          { id: 'b8cq-r3', front: q('Điều gì quyết định cá sấu con nở ra là đực hay cái?', 'What decides whether a crocodile hatchling is male or female?'),
            back: q('Cá sấu không có nhiễm sắc thể giới tính; nhiệt độ của trứng trong một quãng giữa kì ấp quyết định giới tính. Ở nhiều loài đã đo: mát và rất nóng nở chủ yếu con cái, khoảng giữa (quanh 32 °C) nhiều con đực.', 'Crocodiles have no sex chromosomes; egg temperature during a middle incubation window decides sex. In many measured species, cool and very hot nests hatch mostly females, while around 32 °C hatches mostly males.') },
          { id: 'b8cq-r4', front: q('Vì sao bờ bàu cần có cả chỗ nắng lẫn chỗ râm, và ổ bị ngập nước nhiều ngày thì sao?', 'Why does a shoreline need both sun and shade, and what happens if a nest floods for days?'),
            back: q('Bờ có cả nắng lẫn râm giúp các ổ có độ ấm mát khác nhau, nở ra cả đực và cái để quần thể sinh sản lâu dài. Nếu ổ ngập nước nhiều ngày, phôi thiếu oxygen nên dễ chết hỏng.', 'Sun and shade give nests varied warmth, hatching both males and females for long-term breeding. If a nest floods for several days, embryos lack oxygen and likely die.') },
          { id: 'b8cq-r5', front: q('Để bảo vệ cá sấu Xiêm cần những gì, và cần nhớ quy tắc an toàn nào khi thăm Bàu Sấu?', 'What does Siamese crocodile conservation need, and what safety rules apply at Bau Sau?'),
            back: q('Cần thử ADN tránh thả con lai, bảo vệ nơi ở, thức ăn, ngăn săn bắt và giữ đa dạng chỗ làm tổ. Khi tham quan: chỉ đi cùng người lớn và người dẫn đường, không xuống nước, không lại gần bờ hay ổ trứng.', 'It needs DNA checks to avoid hybrids, safe habitat and food, no poaching and varied nesting banks. When visiting: always go with adults and a guide, never enter water or approach banks or nests.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
