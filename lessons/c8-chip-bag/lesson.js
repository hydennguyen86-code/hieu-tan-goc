/* Lesson: c8-chip-bag — Gói khoai tây phồng căng: sao không để không khí thường mà bơm nitrogen? /
 * The puffed-up chip bag: why nitrogen instead of ordinary air?
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Marasca và cộng sự, Food Chemistry 2016, https://pmc.ncbi.nlm.nih.gov/articles/PMC4725252/ [trích]:
 *   thử ở 45 °C; có bơm nitrogen, oxygen còn dưới 2%, tuần 4 khoảng 14 so với khoảng 104 khi không bơm.
 * - Paik và cộng sự 1994, https://doi.org/10.1002/pts.2770070205 [trích]:
 *   ở 23 °C, oxygen còn 1,5–2% thì mức ôi gần như không khác; phải thấp hơn khoảng 1% mới giảm rõ.
 * - Schmackler và cộng sự 2023, https://onlinelibrary.wiley.com/doi/full/10.1002/cite.202300110 [trích]:
 *   nên để oxygen dưới 1–1,5%; ánh sáng làm dầu ôi nhanh; hút ẩm làm mất giòn; màng tráng kim loại chắn sáng và hơi nước.
 * - Samotyja và Kozak 2015, https://doi.org/10.1002/ejlt.201400333 [trích]:
 *   tốt nhất là vừa dùng màng tráng kim loại vừa bơm nitrogen.
 * - Có thể bạn đã biết, https://www.youtube.com/watch?v=lsJsMM-3lfo [xem]:
 *   nitrogen không phản ứng với dầu, làm đệm chống vỡ.
 * - Simple Facts, https://www.youtube.com/watch?v=p8fxY-8D_I4 [xem]:
 *   oxygen làm dầu đổi mùi, hơi ẩm làm khoai mất giòn; cách thổi nitrogen vào túi ở nhà máy.
 *
 * Lưu ý phạm vi và số liệu: thành phần không khí (~78% nitrogen, ~21% oxygen) và chuyện túi phồng hơn khi lên núi cao là kiến thức chung.
 * Mọi tình huống, phép tính và bảng số liệu trong câu hỏi (nitrogen sạch còn ẩm, bày hàng quán tạp hoá, bốn hiện tượng, bạn Khang,
 * mối hàn hở nhỏ, túi 2,479 lít, bảng bốn kiểu gói A/B/C/D, gói trong xe nắng vs tủ mát, kẹp miệng túi) và trò 1 đều là giả sử. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', GREEN = '#15803d', BLUE = '#1d4ed8', RED = '#dc2626',
    AMBER = '#f59e0b', GOLD = '#facc15', SLATE = '#64748b',
    SKY = '#e0f2fe', LINE = '#334155', SURF = '#0284c7', SILVER = '#cbd5e1';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mg|g|lít|mol|°C|bar|câu|lần|giờ|tuần|tháng|gam)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mg|g|L|mol|°C|bar|cases?|hours?|weeks?|months?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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
  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke) {
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.4"' : '') + '/>';
  }
  function pair(x, y, color) {
    return dot(x - 3, y, 3.2, color) + dot(x + 3, y, 3.2, color);
  }
  function chip(x, y, bend) {
    if (bend) {
      return '<path d="M' + r1(x - 10) + ',' + r1(y + 3) + ' Q' + r1(x) + ',' + r1(y - 6) + ' ' + r1(x + 10) + ',' + r1(y + 3) + '" fill="none" stroke="#ca8a04" stroke-width="4.5" stroke-linecap="round"/>';
    }
    return '<ellipse cx="' + r1(x) + '" cy="' + r1(y) + '" rx="10" ry="4.5" fill="' + GOLD + '" stroke="#a16207" stroke-width="1.3"/>';
  }
  function bag(x, y, w, h, opts) {
    var o = opts || {};
    var fill = o.foil ? SILVER : '#f8fafc';
    var L = x + 3, R = x + w - 3, n = 8, st = (R - L) / n, top = 'M' + r1(L) + ',' + r1(y + 11), bot = 'M' + r1(L) + ',' + r1(y + h - 11);
    for (var i = 0; i < n; i++) {
      top += ' L' + r1(L + st * i) + ',' + r1(y + 4) + ' L' + r1(L + st * (i + 0.5)) + ',' + r1(y);
      bot += ' L' + r1(L + st * i) + ',' + r1(y + h - 4) + ' L' + r1(L + st * (i + 0.5)) + ',' + r1(y + h);
    }
    top += ' L' + r1(R) + ',' + r1(y + 4) + ' V' + r1(y + 11) + ' Z';
    bot += ' L' + r1(R) + ',' + r1(y + h - 4) + ' V' + r1(y + h - 11) + ' Z';
    var body = 'M' + r1(L) + ',' + r1(y + 10) + ' Q' + r1(x - 4) + ',' + r1(y + h / 2) + ' ' + r1(L) + ',' + r1(y + h - 10) +
      ' H' + r1(R) + ' Q' + r1(x + w + 4) + ',' + r1(y + h / 2) + ' ' + r1(R) + ',' + r1(y + 10) + ' Z';
    var out = '<path d="' + body + '" fill="' + fill + '" stroke="' + LINE + '" stroke-width="1.8"/>' +
      '<path d="' + top + ' ' + bot + '" fill="#94a3b8" stroke="' + LINE + '" stroke-width="1.2"/>' +
      chip(x + w * 0.34, y + h - 20, o.bend) +
      chip(x + w * 0.64, y + h - 18, o.bend) +
      chip(x + w * 0.48, y + h - 28, o.bend);
    if (o.n2) {
      out += pair(x + w * 0.28, y + 24, BLUE) + pair(x + w * 0.56, y + 22, BLUE) +
        pair(x + w * 0.72, y + 36, BLUE) + pair(x + w * 0.38, y + 40, BLUE);
    } else if (o.air) {
      out += pair(x + w * 0.26, y + 24, BLUE) + pair(x + w * 0.54, y + 22, BLUE) +
        pair(x + w * 0.74, y + 34, RED) + pair(x + w * 0.36, y + 40, BLUE) +
        pair(x + w * 0.62, y + 42, BLUE);
    }
    if (o.wet) {
      out += dot(x + w * 0.32, y + 32, 3.2, '#38bdf8') + dot(x + w * 0.66, y + 30, 3.2, '#38bdf8');
    }
    return out;
  }

  /* ---------- Hook figure ---------- */
  var figHook = card(
    rect(18, 22, 164, 136, SKY, SLATE, 2, 10) +
    bag(56, 36, 88, 106, { foil: true, n2: true }) +
    path('M200,18 V164', '#cbd5e1', 2) +
    rect(218, 22, 164, 136, '#fff7ed', AMBER, 2, 10) +
    chip(274, 90, true) + chip(324, 96, false) +
    path('M324,62 Q332,50 324,38', RED, 2.5) +
    lab(100, 198, 'gói phồng', 'puffed bag', BLUE) +
    lab(300, 198, 'mềm hay hôi?', 'soft or stale?', RED),
    240
  );

  /* ---------- Chain 1 (BEFORE c1): ỉu vs ôi, N2 vs air ---------- */
  var figSoftVsStale = card(
    rect(22, 22, 156, 136, SKY, SLATE, 2, 10) +
    chip(100, 96, true) +
    dot(76, 58, 4, '#38bdf8') + dot(104, 52, 4, '#38bdf8') + dot(126, 60, 4, '#38bdf8') +
    path('M200,18 V164', '#cbd5e1', 2) +
    rect(222, 22, 156, 136, '#fef2f2', RED, 2, 10) +
    chip(300, 98, false) +
    pair(274, 62, RED) + pair(326, 62, RED) +
    path('M300,66 Q308,52 300,40', RED, 2.5) +
    lab(100, 198, 'ỉu: hút ẩm', 'soft: water', BLUE) +
    lab(300, 198, 'ôi: gặp O₂', 'stale: O₂', RED),
    240
  );

  var figAirVsN2 = card(
    rect(22, 22, 156, 136, '#f8fafc', SLATE, 2, 10) +
    bag(58, 36, 84, 104, { air: true }) +
    path('M200,18 V164', '#cbd5e1', 2) +
    rect(222, 22, 156, 136, '#f0fdf4', GREEN, 2, 10) +
    bag(258, 36, 84, 104, { foil: true, n2: true }) +
    lab(100, 198, 'khí thường', 'normal air', SLATE) +
    lab(300, 198, 'bơm N₂ kín', 'sealed N₂', GREEN),
    240
  );

  /* ---------- Chain 2 (BEFORE c2): foil barrier, light/heat, mol ---------- */
  var figFoil = card(
    rect(22, 22, 156, 136, '#f1f5f9', LINE, 2, 10) +
    rect(94, 42, 12, 96, SILVER, LINE, 1.8, 2) +
    go(36, 70, 86, 70, AMBER, 4) +
    go(36, 108, 86, 108, '#38bdf8', 4) +
    path('M200,18 V164', '#cbd5e1', 2) +
    rect(222, 22, 156, 136, '#fff7ed', AMBER, 2, 10) +
    dot(260, 56, 14, GOLD, AMBER) +
    bag(288, 46, 72, 92, { foil: true, n2: true }) +
    lab(100, 198, 'màng bạc chắn', 'foil blocks', INK) +
    lab(300, 198, 'nắng rọi vào', 'sun shines in', RED),
    240
  );

  var figMol = card(
    rect(20, 22, 360, 136, SKY, BLUE, 2, 10) +
    pair(120, 86, BLUE) + pair(160, 74, BLUE) + pair(200, 92, BLUE) + pair(240, 74, BLUE) + pair(280, 86, BLUE) +
    lab(100, 198, '24,79 lít/mol', '24.79 L/mol', BLUE) +
    lab(300, 198, '1 mol = 28 g', '1 mol: 28 g', GREEN),
    240
  );

  /* ---------- Chain 3 (AFTER c2): real measured numbers ---------- */
  var figRealNum = card(
    lab(200, 26, 'Số đo từ các thử nghiệm', 'Measured in studies', BLUE) +
    rect(12, 62, 376, 58, '#f0fdf4', GREEN, 1.8, 8) +
    lab(200, 88, '45 °C: 14 so với 104', '45 °C: 14 vs 104', GREEN) +
    rect(12, 130, 376, 58, '#fff7ed', AMBER, 1.8, 8) +
    lab(200, 156, 'nên giữ O₂ < 1–1,5%', 'keep O₂ < 1–1.5%', RED),
    206
  );

  /* ---------- Summary diagram ---------- */
  var figSummary = card(
    bag(58, 22, 84, 96, { foil: true, n2: true }) +
    path('M200,20 V118', '#cbd5e1', 2) +
    rect(246, 32, 108, 76, '#f1f5f9', LINE, 1.8, 6) +
    pair(278, 62, BLUE) + pair(316, 62, BLUE) + chip(298, 92, false) +
    path('M20,136 H380', '#cbd5e1', 2) +
    path('M200,144 V264', '#cbd5e1', 2) +
    lab(100, 174, 'ỉu: hút ẩm', 'soft: water', BLUE) +
    lab(300, 174, 'ôi: gặp O₂', 'stale: O₂', RED) +
    lab(100, 232, 'N₂ + màng bạc', 'N₂ + foil', GREEN) +
    lab(300, 232, 'mát, kín, tối', 'cool & dark', AMBER),
    274
  );

  /* ---------- Question figures (neutral, no answers leaked) ---------- */
  var figC1 = card(
    rect(22, 26, 156, 130, SKY, SLATE, 2, 10) +
    bag(56, 38, 88, 104, { foil: true, n2: true, wet: true, bend: true }) +
    go(188, 90, 224, 90, SURF, 5) +
    rect(236, 26, 142, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'N₂ còn ẩm: sao mềm?', 'damp N₂: why soft?', BLUE),
    244
  );

  var figC2 = card(
    rect(22, 26, 156, 130, '#f8fafc', SLATE, 2, 10) +
    bag(46, 44, 52, 86, { foil: true, n2: true }) +
    bag(106, 44, 52, 86, { foil: true, n2: true }) +
    go(188, 90, 224, 90, AMBER, 5) +
    rect(236, 26, 142, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'quán nên bày chỗ nào?', 'best shelf spot?', GREEN),
    244
  );

  var figP1 = card(
    rect(16, 24, 82, 128, SKY, SLATE, 1.8, 8) + chip(57, 88, true) + same(57, 50, '1', BLUE, 22) +
    rect(112, 24, 82, 128, '#fef2f2', SLATE, 1.8, 8) + pair(153, 88, RED) + same(153, 50, '2', BLUE, 22) +
    rect(208, 24, 82, 128, '#f0fdf4', SLATE, 1.8, 8) + bag(226, 62, 46, 74, { foil: true }) + same(249, 50, '3', BLUE, 22) +
    rect(304, 24, 80, 128, '#fff7ed', SLATE, 1.8, 8) + dot(334, 92, 5, GOLD, AMBER) + dot(354, 98, 5, GOLD, AMBER) + same(344, 50, '4', BLUE, 22) +
    lab(200, 198, 'việc nào có chất mới?', 'which makes new matter?', RED),
    240
  );

  var figP2 = card(
    rect(22, 26, 156, 130, '#ffffff', SLATE, 2, 10) +
    pair(74, 72, BLUE) + pair(118, 66, BLUE) + pair(96, 114, BLUE) + pair(134, 108, RED) +
    go(188, 90, 224, 90, RED, 5) +
    rect(236, 26, 142, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'bạn Khang nhầm ở đâu?', 'where is Khang wrong?', RED),
    244
  );

  var figP3 = card(
    rect(22, 26, 156, 130, SKY, SLATE, 2, 10) +
    bag(56, 38, 88, 104, { foil: true, n2: true }) +
    dot(100, 41, 4, RED) +
    go(188, 90, 224, 90, AMBER, 5) +
    rect(236, 26, 142, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'hở mối hàn: sau 2 tháng?', 'tiny seam leak: 2 months?', AMBER),
    244
  );

  var figP4 = card(
    rect(14, 18, 178, 62, SKY, SURF, 2, 10, ' class="p4-tile"') +
    lab(103, 44, 'V: 2,479 lít', 'V: 2.479 L', BLUE) +
    rect(198, 18, 196, 62, '#f8fafc', SLATE, 2, 10, ' class="p4-tile"') +
    lab(296, 44, '24,79 lít/mol', '24.79 L/mol', INK) +
    rect(14, 94, 178, 62, '#fef3c7', AMBER, 2, 10, ' class="p4-tile"') +
    lab(103, 120, '28 gam/mol', '28 g/mol', GREEN) +
    rect(208, 94, 178, 62, '#fef2f2', RED, 2, 10, ' class="p4-tile"') +
    lab(297, 120, 'm: ? g', 'mass: ? g', RED) +
    lab(200, 196, 'Khối lượng N₂: ? g', 'Nitrogen mass: ? g', RED),
    240
  );

  var figP5 = card(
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
    lab(200, 26, 'Bốn kiểu gói (giả sử)', 'Four bag types (assumed)', BLUE) +

    rect(4, 62, 74, 50, SKY, SLATE, 2, 6) + lab(41, 82, 'Kiểu', 'Type', INK) +
    rect(82, 62, 156, 50, SKY, SLATE, 2, 6) + lab(160, 82, 'O₂ (%)', 'O₂ (%)', INK) +
    rect(242, 62, 154, 50, SKY, SLATE, 2, 6) + lab(319, 82, 'Ẩm (mg)', 'Water', INK) +

    rect(4, 118, 74, 48, '#ffffff', SLATE, 2, 6, ' class="bag-row"') + same(41, 149, 'A', INK, 22) +
    rect(82, 118, 156, 48, '#ffffff', SLATE, 2, 6) + same(160, 149, '1', INK, 22) +
    rect(242, 118, 154, 48, '#ffffff', SLATE, 2, 6) + same(319, 149, '90', INK, 22) +

    rect(4, 172, 74, 48, '#ffffff', SLATE, 2, 6, ' class="bag-row"') + same(41, 203, 'B', INK, 22) +
    rect(82, 172, 156, 48, '#ffffff', SLATE, 2, 6) + same(160, 203, '1', INK, 22) +
    rect(242, 172, 154, 48, '#ffffff', SLATE, 2, 6) + same(319, 203, '8', INK, 22) +

    rect(4, 226, 74, 48, '#ffffff', SLATE, 2, 6, ' class="bag-row"') + same(41, 257, 'C', INK, 22) +
    rect(82, 226, 156, 48, '#ffffff', SLATE, 2, 6) + same(160, 257, '19', INK, 22) +
    rect(242, 226, 154, 48, '#ffffff', SLATE, 2, 6) + same(319, 257, '7', INK, 22) +

    rect(4, 280, 74, 48, '#ffffff', SLATE, 2, 6, ' class="bag-row"') + same(41, 311, 'D', INK, 22) +
    rect(82, 280, 156, 48, '#ffffff', SLATE, 2, 6) + same(160, 311, '20', INK, 22) +
    rect(242, 280, 154, 48, '#ffffff', SLATE, 2, 6) + same(319, 311, '85', INK, 22) +

    lab(200, 360, 'Kiểu nào đạt cả hai?', 'Which type fits both?', RED),
    400
  );

  var figA1 = card(
    rect(16, 26, 114, 130, SKY, SLATE, 2, 10) +
    chip(73, 104, true) + dot(54, 70, 4, '#38bdf8') + dot(74, 62, 4, '#38bdf8') + dot(94, 70, 4, '#38bdf8') +
    rect(142, 26, 114, 130, '#fef2f2', SLATE, 2, 10) +
    chip(199, 104, false) + path('M190,82 Q198,68 190,54', RED, 2.5) + path('M206,82 Q214,68 206,54', RED, 2.5) +
    rect(268, 26, 116, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(326, 104, '?', RED, 36) +
    lab(200, 198, 'sấy lại: cứu gói nào?', 'dry again: saves which?', RED),
    244
  );

  var figA2 = card(
    rect(22, 26, 156, 130, '#ffffff', SLATE, 2, 10) +
    bag(38, 48, 56, 86, { foil: true }) +
    rect(46, 40, 40, 8, BLUE, INK, 1.4, 2) +
    bag(108, 48, 56, 86, { foil: true }) +
    go(188, 90, 224, 90, SURF, 5) +
    rect(236, 26, 142, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(307, 104, '?', RED, 36) +
    lab(200, 198, 'thử kẹp kín công bằng?', 'fair clip-seal test?', BLUE),
    244
  );

  var figA3 = card(
    rect(16, 26, 112, 130, SKY, SLATE, 2, 10) +
    bag(36, 40, 72, 98, { foil: true, n2: true }) +
    rect(144, 26, 112, 130, '#ffffff', SLATE, 2, 10) +
    rect(164, 62, 72, 56, '#f8fafc', LINE, 1.8, 6) +
    same(200, 98, 'g', INK, 24) +
    rect(272, 26, 112, 130, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(328, 104, '?', RED, 36) +
    lab(200, 198, 'trả lời bạn thế nào?', 'how do you reply?', BLUE),
    244
  );

  var altSoftVsStale = q('Bên trái là lát khoai hút hơi ẩm bị uốn cong; bên phải là lát khoai gặp cặp chấm đỏ oxygen tạo mùi dầu cũ.',
    'Left shows a chip absorbing moisture and bending; right shows a chip meeting red oxygen pairs and smelling stale.');
  var altAirVsN2 = q('Bên trái túi chứa không khí thường có cặp xanh nitrogen và cặp đỏ oxygen; bên phải túi màng bạc bơm gần như toàn nitrogen.',
    'Left shows a bag with normal air (blue nitrogen and red oxygen pairs); right shows a foil bag flushed with nitrogen.');
  var altFoil = q('Bên trái lớp màng bạc chắn ánh sáng và hơi ẩm; bên phải ánh nắng chiếu vào túi làm dầu nóng nhanh hơn.',
    'Left shows a foil layer blocking light and moisture; right shows sunlight warming a bag.');
  var altMol = q('Mô hình các cặp chấm xanh nitrogen: 24,79 lít cho mỗi mol ở điều kiện chuẩn, khối lượng mol N₂ bằng 28 g/mol.',
    'Blue nitrogen pairs: 24.79 L per mol at standard conditions, molar mass of N₂ equals 28 g/mol.');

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
    id: 'c8-chip-bag',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng hoá học lớp 8. Xé gói khoai tây nghe “bụp” một cái, hơn nửa là khí. Sao xưởng lại bơm nitrogen chứ không để không khí thường?',
      'Grade 8 chemistry extension. A chip bag pops open with over half gas inside. Why flush it with nitrogen instead of ordinary air?'),
    terms: [
      q('chất mới', 'new substance'),
      q('biến đổi vật lí', 'physical change'),
      q('biến đổi hoá học', 'chemical change'),
      q('phản ứng', 'reaction'),
      q('oxygen', 'oxygen'),
      q('nitrogen', 'nitrogen'),
      q('tốc độ phản ứng', 'reaction rate'),
      q('mol', 'mole'),
      q('thể tích mol khí', 'molar gas volume'),
      q('khối lượng mol', 'molar mass')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Có thể bạn đã biết', verified: '2026-12-31', title: q('Vì sao túi bánh snack chỉ đầy một nửa?', 'Why are snack bags only half full? (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=lsJsMM-3lfo' },
      { kind: 'video', lang: 'en', source: 'Simple Facts - Surprising Truth', verified: '2026-12-31', title: q('Vì sao gói khoai tây bơm khí nitrogen? (tiếng Anh)', 'Why are potato chip bags filled with nitrogen gas?'), url: 'https://www.youtube.com/watch?v=p8fxY-8D_I4' }
    ],
    steps: {
      hook: {
        scenario: q('Xé gói khoai tây lát nghe “bụp” một cái, bên trong hơn nửa là khí. Gói mở ra để quên một đêm thì khoai mềm dai; còn gói cũ quên trong tủ mấy tháng, chưa hề mở, vừa xé lại có mùi dầu cũ khó chịu.',
          'A potato chip bag pops open, more than half full of gas. Left open overnight, the chips turn soft; left unopened for months in a cupboard, a stale oily smell greets you the moment it opens.'),
        prompt: q('Con đoán vì sao xưởng phải bơm khí nitrogen vào gói khoai tây thay vì đóng bằng không khí thường?',
          'Why do you guess factories flush chip bags with nitrogen instead of sealing in ordinary air?'),
        figure: { svg: figHook, alt: q('Bên trái là gói khoai màng bạc phồng căng chứa cặp xanh nitrogen; bên phải là lát khoai bị mềm và lát có mùi dầu cũ.',
          'Left shows a puffed foil bag filled with blue nitrogen pairs; right shows a soft bent chip and a stale oily chip.') },
        options: [
          { text: q('Khí nitrogen nặng hơn không khí nhiều nên đè các lát khoai khỏi bay lên', 'Nitrogen is much heavier than air and holds the potato chips down') },
          { text: q('Đẩy oxygen ra để dầu chậm ôi và làm đệm khí giảm vỡ cho khoai', 'Push out oxygen to slow spoilage and cushion chips') },
          { text: q('Khí nitrogen làm dầu trong khoai đông cứng lại thành lớp giòn rốp', 'Nitrogen freezes the oil inside the chips into a crisp hard shell') }
        ],
        answer: 1,
        reveal: q('Không khí thường có khoảng 21% **oxygen**, dễ phản ứng chậm với dầu tạo mùi ôi. Xưởng bơm **nitrogen** (chiếm ~78% không khí, rất khó phản ứng) để đẩy oxygen ra ngoài, đồng thời tạo lớp đệm cho khoai đỡ vỡ.',
          'Ordinary air holds about 21% **oxygen**, which slowly reacts with oil to make it rancid. Flushing with unreactive **nitrogen** pushes oxygen out and cushions the chips against crushing.')
      },
      explore: {
        intro: q('Mọi ca ở trò 1 đều là gói mẫu giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All cases in Game 1 use an assumed sample bag. Pick a case, guess first, then see the result. Only your first guess counts.'),
        widget: 'c8-chip-bag/lab',
        tasks: [
          { id: 'c8gk-t1', auto: true, text: q('Mở Dầu trong khoai ôi nhanh hơn hay chậm hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does the oil turn rancid faster or slower? Get 4 cases right on the first guess.') },
          { id: 'c8gk-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'c8gk-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, những thay đổi nào làm dầu ôi chậm hơn, nhanh hơn hay vẫn thế?', 'Answer for yourself, then tick: in Game 1, which changes made oil turn rancid slower, faster, or the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Ỉu và ôi là hai chuyện khác hẳn nhau', 'Going soft and going rancid are two different changes'),
            items: [
              { svg: figSoftVsStale, alt: altSoftVsStale,
                text: q('Ỉu là khoai hút ẩm nên mềm (vật lí); ôi là dầu gặp oxygen tạo chất mới (hoá học).', 'Softness is dry chips absorbing water (physical); rancidity is oil meeting oxygen to form new matter (chemical).') },
              { svg: figAirVsN2, alt: altAirVsN2,
                text: q('Không khí có ~78% nitrogen, ~21% oxygen; bơm nitrogen đẩy oxygen ra rồi hàn kín và làm đệm chống vỡ.', 'Air is ~78% nitrogen and ~21% oxygen; flushing nitrogen pushes oxygen out and cushions chips.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8gk-c1', 'explain',
              q('Giả sử một xưởng bơm vào túi khí nitrogen sạch nhưng còn ẩm, chưa làm khô. Khoai không có mùi dầu cũ nhưng mở ra đã mềm. Vì sao?',
                'Suppose a plant flushes bags with clean nitrogen that is still damp, not dried. Chips have no stale oil smell yet feel soft on opening. Why?'),
              [
                [q('Khí nitrogen sạch phản ứng ngay với tinh bột làm lát khoai mềm ra', 'Clean nitrogen reacts directly with starch and turns chips soft'),
                  q('Ở nhiệt độ thường, nitrogen có dễ phản ứng hoá học với khoai hay rất khó phản ứng?', 'At room temperature, does nitrogen react easily with chips or hardly react at all?')],
                [q('Túi không đủ căng nên các lát khoai bị ép dính vào nhau thành mềm', 'The bag was not tight enough so chips stuck together and softened'),
                  q('Lực ép làm khoai vỡ vụn hay làm khoai hút nước trở nên mềm dai?', 'Does crushing make dry chips break into crumbs or turn soft and bendy?')],
                [q('Không có oxygen nên dầu không ôi, nhưng hơi nước trong khí làm khoai ỉu', 'No oxygen stops rancidity, yet water vapour in the gas softens chips'),
                  q('Thiếu oxygen nên dầu không ôi, còn hơi nước lẫn trong khí bị khoai khô hút vào làm mềm ỉu.', 'Without oxygen the oil stays fresh, while damp vapour in the gas is absorbed by dry chips.'), true],
                [q('Dầu chiên tự biến thành nước khi nằm lâu trong túi có khí nitrogen', 'Frying oil turns itself into water when sealed inside nitrogen gas'),
                  q('Trong đề có sẵn nguồn ẩm nào đi theo luồng khí vào túi ngay từ lúc đóng gói?', 'What source of moisture entered the bag right along with the gas in the prompt?')]
              ],
              q('Nitrogen sạch đẩy oxygen ra nên dầu không bị ôi. Nhưng vì khí chưa được làm khô, hơi nước đi kèm đã bị khoai khô hút vào (biến đổi vật lí) khiến khoai mềm ỉu.',
                'Clean nitrogen pushed out oxygen so the oil did not turn rancid. Because the gas was still damp, dry chips absorbed that water vapour (physical change) and turned soft.'),
              { svg: figC1, alt: q('Túi chứa cặp xanh nitrogen lẫn các chấm xanh nhạt hơi nước làm lát khoai cong mềm, chỉ sang ô dấu hỏi.', 'A bag with blue nitrogen pairs plus light-blue moisture dots and bent chips points to a question mark box.') })
          },
          { type: 'callout', kind: 'myth', text: q('“Bơm nitrogen là để giữ khoai giòn?” Không. Túi kín, khô mới giữ giòn; nitrogen đẩy oxygen ra để dầu chậm ôi.', '“Does nitrogen keep chips crisp?” No. A dry, sealed bag keeps them crisp; nitrogen pushes out oxygen to slow rancidity.') },
          {
            type: 'chain',
            title: q('Màng bạc, ánh sáng, nhiệt độ và cách tính theo mol', 'Foil barrier, light, heat, and mole calculation'),
            items: [
              { svg: figFoil, alt: altFoil,
                text: q('Màng bạc chắn ánh sáng, hơi nước và khí từ ngoài, vì cả ba đều làm khoai mau hỏng.', 'Foil keeps out light, moisture and gas, because all three make chips go bad sooner.') },
              { svg: figMol, alt: altMol,
                text: q('Vẫn sót ít oxygen và khí ngoài thấm chậm nên gói có hạn dùng; chuẩn 24,79 lít/mol, N₂ là 28 g/mol.', 'Tiny oxygen remains so bags expire; at standard 24.79 L/mol, N₂ has molar mass 28 g/mol.') }
            ]
          },
          {
            type: 'check',
            question: mc('c8gk-c2', 'real-world',
              q('Giả sử quán tạp hoá muốn các gói khoai giữ được lâu nhất. Cách bày nào hợp nhất?',
                'Suppose a corner shop wants its chip bags to stay fresh longest. Which display choice is best?'),
              [
                [q('Xếp trên kệ bên trong quán, mát và tránh xa cửa kính nắng rọi', 'Stack on an inner shelf that stays cool and away from sunny glass'),
                  q('Chỗ mát, tối giảm nhiệt độ và ánh sáng nên làm chậm phản ứng oxi hoá dầu trong khoai.', 'A cool, shaded indoor shelf cuts heat and light, slowing the oil’s reaction with leftover oxygen.'), true],
                [q('Bày sát cửa kính có nắng chiếu thẳng vào cho túi sáng đẹp bắt mắt', 'Display right against sunny glass windows so bags look bright'),
                  q('Ánh nắng chiếu thẳng làm tăng nhiệt độ và ánh sáng lên túi thì tốc độ ôi của dầu đổi thế nào?', 'Direct sun raises light and heat on the bags — how does that affect oil spoilage speed?')],
                [q('Đặt gọn lên nóc tủ đông nơi máy đang thổi hơi nóng liên tục', 'Place neatly atop the freezer where warm exhaust air blows out'),
                  q('Nóc tủ đông toả hơi nóng liên tục làm tăng nhiệt độ túi khoai thì dầu ôi nhanh hay chậm hơn?', 'Warm air from the freezer top heats the bags — does warmth make oil turn rancid faster or slower?')],
                [q('Chọc một lỗ kim nhỏ cho túi bớt phồng để xếp được nhiều gói hơn', 'Poke a tiny pinhole to flatten bags so more fit on the shelf'),
                  q('Chọc thủng túi khiến khí đệm thoát ra và không khí ẩm chứa oxygen tràn vào thì chuyện gì xảy ra?', 'Poking a pinhole lets nitrogen escape and damp, oxygen-rich air rush in — what happens next?')]
              ],
              q('Ánh sáng và nhiệt độ cao đều làm tăng tốc độ phản ứng oxi hoá dầu. Xếp gói ở kệ trong, mát, tránh nắng và giữ nguyên túi kín giúp khoai lâu hỏng nhất.',
                'Both light and heat speed up oil oxidation. Keeping sealed bags on a cool, shaded indoor shelf away from sunny windows preserves them longest.'),
              { svg: figC2, alt: q('Hai gói khoai màng bạc đặt cạnh nhau, chỉ mũi tên sang ô dấu hỏi quán tạp hoá nên bày ở đâu.', 'Two foil chip bags point to a question mark box asking where the shop should display them.') })
          },
          {
            type: 'chain',
            title: q('Những con số đo thật từ các thí nghiệm', 'Real measurements from laboratory studies'),
            items: [
              { svg: figRealNum, alt: q('Số đo thật: ở 45 °C sau 4 tuần, túi bơm nitrogen mức oxi hoá dầu khoảng 14 so với khoảng 104 khi không bơm; nên giữ oxygen dưới 1 đến 1,5%.', 'Real data: at 45 °C after 4 weeks, nitrogen bags scored ~14 vs ~104 without; keep oxygen below 1 to 1.5%.'),
                text: q('Thử nóng 45 °C sau 4 tuần: bơm nitrogen mức oxi hoá dầu ~14, không bơm ~104 cùng thang đo.', 'At 45 °C after 4 weeks, flushed bags scored ~14 vs ~104 unflushed on the same oxidation scale.') },
              { svg: figAirVsN2, alt: altAirVsN2,
                text: q('Thử ở 23 °C khi sót 1,5–2% oxygen lại gần như nhau; cần đẩy oxygen xuống dưới ~1–1,5% mới rõ.', 'At 23 °C with 1.5–2% oxygen left, results barely differed; oxygen must drop below ~1–1.5%.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Số thật: 45 °C sau 4 tuần, bơm N₂ mức ôi ~14 so với ~104; ở 23 °C cần giữ O₂ dưới ~1–1,5% mới giảm rõ.', 'Measured: at 45 °C week 4, N₂ ~14 vs ~104; at 23 °C oxygen must stay below ~1–1.5% for a clear drop.') },
          { type: 'callout', kind: 'model', text: q('Mọi tình huống, phép tính, bảng bốn kiểu gói trong câu hỏi và trò 1 đều là giả sử để luyện tập.', 'All stories, calculations, four-bag tables in exercises and Game 1 cases are assumed for practice.') },
          { type: 'callout', kind: 'warning', text: q('Không trùm túi ni lông hay túi bánh lên đầu, mặt; không đốt túi; không nghịch bình khí; gói có mùi lạ không ăn, đưa người lớn.', 'Never put plastic or snack bags over heads; never burn bags or tamper with gas tanks; show odd-smelling bags to adults.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ tóm tắt: ỉu do hút ẩm, ôi do gặp oxygen, dùng nitrogen và màng bạc, bảo quản nơi mát kín tối.', 'Summary diagram: soft from moisture, stale from oxygen, nitrogen plus foil barrier, store cool and dark.') },
        keyPoints: [
          { svg: figSoftVsStale, alt: altSoftVsStale, text: q('Ỉu do hút ẩm (vật lí); ôi do dầu gặp oxygen (hoá học).', 'Softness is moisture uptake (physical); rancidity is oil meeting oxygen (chemical).') },
          { svg: figAirVsN2, alt: altAirVsN2, text: q('Bơm nitrogen đẩy oxygen ra để chậm ôi và làm đệm chống vỡ.', 'Nitrogen pushes oxygen out to slow rancidity and cushions chips.') },
          { svg: figFoil, alt: altFoil, text: q('Màng bạc chắn sáng và hơi nước; nắng nóng làm dầu ôi nhanh.', 'Foil blocks light and moisture; heat and sun speed spoilage.') },
          { svg: figMol, alt: altMol, text: q('Khí vẫn thấm chậm nên gói có hạn dùng; chuẩn 24,79 lít/mol.', 'Tiny leaks give bags a shelf life; standard volume is 24.79 L/mol.') }
        ],
        links: [
          { lesson: 'c8-reactions', note: q('Bài Phản ứng hoá học giúp phân biệt biến đổi vật lí (ỉu) với biến đổi hoá học tạo chất mới (ôi).', 'Chemical reactions distinguishes physical change (softening) from chemical change forming new substances (rancidity).') },
          { lesson: 'c8-mole', note: q('Bài Mol giúp tính khối lượng khí nitrogen trong túi từ thể tích chuẩn 24,79 lít/mol và khối lượng mol.', 'The mole calculates nitrogen mass inside a bag from 24.79 L/mol standard volume and molar mass.') }
        ]
      },
      practice: {
        questions: [
          mc('c8gk-p1', 'connect',
            q('Nối bài Phản ứng hoá học. Xét bốn việc: (1) khoai mềm vì hút ẩm; (2) dầu chuyển mùi ôi; (3) túi phồng to hơn khi lên núi; (4) khoai bị ép vỡ vụn. Việc nào có chất mới?',
              'Link to Chemical reactions. Four events: (1) chips soften from moisture; (2) oil turns rancid; (3) bag puffs bigger up a mountain; (4) chips crush into crumbs. Which forms a new substance?'),
            [
              [q('Việc 1 vì lát khoai đổi từ cứng giòn sang mềm dai khác hẳn trước', 'Event 1 because chips change from crisp and hard to soft and bendy'),
                q('Khoai hút thêm hơi nước thì thành phần chất có đổi thành chất mới không, hay vẫn là khoai và nước?', 'When dry chips absorb water, is any new substance formed, or is it still chips plus water?')],
              [q('Việc 3 vì gói bánh tự phồng to căng hơn nhiều khi đem lên núi cao', 'Event 3 because the bag swells much bigger up on a high mountain'),
                q('Khí bên trong giãn nở khi áp suất ngoài giảm có tạo ra loại khí mới nào không?', 'When gas expands as outside pressure drops, does it turn into a brand-new substance?')],
              [q('Việc 4 vì một lát khoai nguyên vẹn bị bẻ thành rất nhiều mảnh vụn nhỏ', 'Event 4 because one whole chip breaks apart into many tiny crumbs'),
                q('Vỡ thành mảnh nhỏ chỉ đổi hình dạng kích thước hay tạo ra chất hoá học mới?', 'Breaking into crumbs only changes shape and size — does it make a new chemical substance?')],
              [q('Việc 2 vì dầu phản ứng với oxygen sinh ra chất mới có mùi khó chịu', 'Event 2 because oil reacts with oxygen to form new smelly substances'),
                q('Dầu tác dụng với oxygen tạo chất mới gây mùi ôi — đúng dấu hiệu của biến đổi hoá học.', 'Oil reacting with oxygen creates new odour-causing substances — a true chemical change.'), true]
            ],
            q('Chỉ việc 2 (dầu chuyển mùi ôi) là biến đổi hoá học vì dầu phản ứng với oxygen tạo chất mới. Hút ẩm, khí giãn nở trên núi và vỡ vụn đều là biến đổi vật lí.',
              'Only event 2 (oil turning rancid) is a chemical change because oil reacts with oxygen to form new substances. Moisture uptake, expansion on a mountain and crushing are physical changes.'),
            { svg: figP1, alt: q('Bốn khung đánh số 1 đến 4 vẽ khoai cong, cặp oxygen, gói phồng và mảnh vụn, hỏi việc nào có chất mới.', 'Four numbered panels 1 to 4 showing bent chip, oxygen pairs, puffed bag and crumbs, asking which forms new matter.') }),
          mc('c8gk-p2', 'find-error',
              q('Bạn Khang nói: “Người ta thở oxygen mới khoẻ, nên bơm toàn oxygen vào túi thì khoai sẽ tươi lâu nhất.” Bạn Khang nhầm ở đâu?', 'Khang says: “People need oxygen to stay healthy, so filling the bag with pure oxygen would keep chips fresh longest.” Where is Khang wrong?'),
            [
              [q('Oxygen nặng hơn nitrogen nên sẽ đè nát các lát khoai trong túi', 'Oxygen is heavier than nitrogen, so it would crush the chips'),
                q('Một túi khí chỉ nặng vài gam và ép đều mọi phía. Khoai có nát vì thế không?', 'A bagful of gas weighs a few grams and presses evenly. Would that crush chips?')],
              [q('Khoai không thở; nhiều oxygen hơn thì dầu phản ứng nhanh hơn, mau ôi hơn', 'Chips do not breathe; more oxygen spoils the oil sooner'),
                q('Oxygen là chất tham gia phản ứng làm dầu ôi, nên càng đậm đặc thì phản ứng càng nhanh.', 'Oxygen takes part in the reaction that spoils oil, so more of it speeds that reaction.'), true],
              [q('Oxygen không thể bơm được vào túi vì nó luôn ở thể lỏng', 'Oxygen cannot be pumped into a bag because it is always a liquid'),
                q('Oxygen con đang hít vào ở thể nào?', 'What state is the oxygen you are breathing in right now?')],
              [q('Oxygen sẽ tự biến thành hơi nước nên túi khoai sẽ xẹp ngay', 'Oxygen would turn into water vapour by itself, so the bag would go flat'),
                q('Muốn có nước thì chỉ riêng oxygen có đủ không?', 'Is oxygen alone enough to make water?')]
            ],
            q('Miếng khoai không phải cơ thể sống cần thở. Dầu trong khoai phản ứng với oxygen thành chất mới có mùi ôi; oxygen càng nhiều thì phản ứng càng nhanh. Vì vậy người ta đẩy oxygen ra.', 'A chip is not a living body that breathes. Its oil reacts with oxygen to form new, stale-smelling matter; more oxygen means a faster reaction. That is why oxygen is pushed out.'),
            { svg: figP2, alt: q('Các cặp chấm khí trong túi, mũi tên sang ô dấu hỏi xem bạn Khang nhầm ở đâu.', 'Pairs of gas dots with an arrow to a question mark box asking where Khang is wrong.') }),
          mc('c8gk-p3', 'what-if',
            q('Giả sử mối hàn của một gói bị hở kẽ nhỏ như sợi tóc từ lúc xuất xưởng. Sau 2 tháng, gói ấy khác gói lành thế nào?',
              'Suppose a bag leaves the factory with a hair-thin gap in its seal. After 2 months, how does it differ from an intact bag?'),
            [
              [q('Xẹp bớt, khoai mềm ỉu vì hút ẩm và dễ có mùi dầu cũ vì oxygen vào', 'Flatter, chips turn soft from moisture and stale as oxygen enters'),
                q('Kẽ hở làm khí đệm thoát ra, còn hơi nước và oxygen bên ngoài lọt vào khiến khoai vừa ỉu vừa nhanh ôi.', 'The gap lets cushion gas out while moisture and oxygen enter, making chips soft and stale.'), true],
              [q('Phồng căng hơn nhiều vì không khí bên ngoài tự nén chặt vào trong túi', 'Puffed much tighter because outside air compresses itself inside'),
                q('Khí có tự nén từ ngoài vào làm túi phồng căng hơn hay thoát ra ngoài qua kẽ hở?', 'Does outside air pressurise a leaky bag tighter, or does gas leak out through the gap?')],
              [q('Khoai giòn hơn hẳn vì kẽ hở giúp hơi dầu thừa trong túi thoát hết ra ngoài', 'Much crisper because the tiny gap lets extra oil vapour escape'),
                q('Qua kẽ hở suốt 2 tháng, hơi nước trong không khí lọt vào làm khoai khô thêm hay mềm ỉu đi?', 'Over 2 months through a gap, does humid air make dry chips crisper or softer?')],
              [q('Giống hệt gói lành vì kẽ hở nhỏ như sợi tóc thì phân tử khí không qua được', 'Identical to an intact bag because gas molecules cannot pass a hair-thin gap'),
                q('Phân tử khí oxygen và hơi nước nhỏ hơn sợi tóc hàng trăm nghìn lần — chúng có lọt qua dễ dàng không?', 'Gas and water molecules are far smaller than a hair — can they easily pass through that gap?')]
            ],
            q('Qua kẽ hở nhỏ suốt 2 tháng, khí nitrogen thoát ra làm gói xẹp bớt, còn hơi nước và oxygen từ ngoài thấm vào khiến khoai vừa bị mềm ỉu vừa nhanh có mùi dầu cũ.',
              'Over 2 months through a tiny gap, nitrogen escapes so the bag flattens while moisture and oxygen seep in, leaving chips soft and prone to rancid oil odour.'),
            { svg: figP3, alt: q('Gói khoai màng bạc có chấm đỏ hở nhỏ ở mép hàn trên, chỉ sang ô dấu hỏi sau 2 tháng khác gì gói lành.', 'A foil bag with a red dot at a tiny top seam leak points to a question mark box asking how it differs after 2 months.') }),
          {
            id: 'c8gk-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử một túi lớn chứa 2,479 lít khí, coi như toàn nitrogen N₂, ở điều kiện chuẩn (24,79 lít/mol), khối lượng mol 28 g/mol. Khối lượng khí trong túi là bao nhiêu g?',
              'Suppose a large bag holds 2.479 L of gas, treated as pure nitrogen N₂, at standard conditions (24.79 L/mol), molar mass 28 g/mol. What is the gas mass in g?'),
            figure: { svg: figP4, alt: q('Bốn ô số giả sử: thể tích 2,479 lít, 24,79 lít/mol, khối lượng mol 28 g/mol, hỏi khối lượng bao nhiêu g.', 'Four assumed tiles: volume 2.479 L, 24.79 L/mol, molar mass 28 g/mol, asking mass in g.') },
            answer: 2.8, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 1.4, feedback: q('Con vừa dùng 14 g/mol của một nguyên tử N. Phân tử khí nitrogen là N₂ nên khối lượng mol bằng bao nhiêu?', 'You used 14 g/mol for one N atom. Nitrogen gas is N₂ — what is its molar mass?') },
              { value: 0.1, feedback: q('0,1 mới là số mol khí N₂ trong túi. Con cần nhân thêm gì để đổi từ mol sang gam?', '0.1 is just the number of moles of N₂. What must you multiply by to convert moles to grams?') },
              { value: 28, feedback: q('28 g là khối lượng của cả 24,79 lít khí. Túi trong đề chỉ chứa 2,479 lít thôi nhé?', '28 g is the mass of a full 24.79 L. Remember this bag holds only 2.479 L?') }
            ],
            wrongFeedback: q('Con tìm số mol n = V : 24,79 trước, rồi nhân với khối lượng mol 28 g/mol nhé?', 'Find moles n = V ÷ 24.79 first, then multiply by the molar mass 28 g/mol?'),
            hint: q('Chia thể tích khí cho 24,79 để ra số mol, rồi nhân số mol với 28 để ra khối lượng theo gam.', 'Divide the gas volume by 24.79 to get moles, then multiply moles by 28 for grams.'),
            explain: q('Số mol khí N₂ là n = 2,479 : 24,79 = 0,1 mol. Khối lượng khí trong túi là m = 0,1 × 28 = 2,8 g.',
              'Moles of N₂ equal n = 2.479 ÷ 24.79 = 0.1 mol. The gas mass is m = 0.1 × 28 = 2.8 g.')
          },
          {
            id: 'c8gk-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm chặng nối tiếp nhau khi đóng gói khoai tây lát ở xưởng.',
              'Put these five factory packaging steps for potato chips in order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty boxes numbered 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Khoai lát được chiên cho nước bay gần hết', 'Potato slices are fried until nearly dry') },
              { text: q('Khoai để ráo dầu và nguội bớt', 'Chips drain off excess oil and cool down') },
              { text: q('Khoai rơi vào túi màng bạc đã hàn đáy', 'Chips drop into a bottom-sealed foil bag') },
              { text: q('Luồng nitrogen thổi vào đẩy không khí ra', 'A nitrogen stream flushes ordinary air out') },
              { text: q('Miệng túi được hàn kín lại', 'The top of the bag is heat-sealed shut') }
            ],
            wrongFeedback: q('Con soát từng cặp chặng liền nhau: phải làm khô và nguội khoai trước khi thả vào túi, rồi mới thổi khí và hàn miệng chứ?', 'Check neighbouring steps: must chips be dried and cooled before entering the bag, flushed and sealed?'),
            hint: q('Bắt đầu từ khâu chiên cho nước bay gần hết và kết thúc khi miệng túi được hàn kín.', 'Start with frying until nearly dry and end when the top of the bag is sealed shut.'),
            explain: q('Quy trình đi từ chiên khoai cho khô, để ráo nguội, cho vào túi đã hàn đáy, thổi luồng nitrogen đẩy không khí ra rồi hàn kín miệng túi.',
              'The line runs from frying chips dry, draining and cooling, dropping them into a bottom-sealed bag, flushing air out with nitrogen, then sealing the top.')
          },
          mc('c8gk-p6', 'real-world',
            q('Bảng giả sử ghi bốn kiểu gói theo phần oxygen còn lại (%) và hơi nước lọt vào mỗi tháng (mg). Cần oxygen không quá 2% và hơi nước không quá 10 mg mỗi tháng thì chọn kiểu nào?',
              'This assumed table lists four bag types by leftover oxygen (%) and moisture entering per month (mg). Needing oxygen at most 2% and moisture at most 10 mg/month, which type fits?'),
            [
              [q('Kiểu A vì oxygen chỉ còn 1%, rất ít để gây ôi dầu trong khoai', 'Type A because oxygen is only 1%, keeping oil oxidation low'),
                q('Kiểu A có oxygen 1% đạt mốc, nhưng hơi nước lọt vào 90 mg có không quá 10 mg không?', 'Type A meets 1% oxygen, yet is 90 mg of moisture at most 10 mg?')],
              [q('Kiểu B vì oxygen còn 1% và hơi nước lọt vào 8 mg, đạt cả hai mốc', 'Type B with 1% oxygen and 8 mg moisture, meeting both targets'),
                q('Kiểu B có oxygen 1% (≤ 2%) và hơi nước 8 mg (≤ 10 mg), đạt cả hai yêu cầu.', 'Type B has 1% oxygen (≤ 2%) and 8 mg moisture (≤ 10 mg), meeting both rules.'), true],
              [q('Kiểu C vì hơi nước lọt vào chỉ 7 mg mỗi tháng, thấp nhất trong bảng', 'Type C because only 7 mg of moisture enters monthly, the lowest here'),
                q('Kiểu C chắn ẩm rất tốt (7 mg), nhưng oxygen còn 19% có đạt mốc không quá 2% không?', 'Type C blocks moisture well (7 mg), yet does 19% oxygen meet the 2% limit?')],
              [q('Kiểu D vì cả oxygen 20% lẫn hơi nước 85 mg đều gần giống ngoài trời', 'Type D because 20% oxygen and 85 mg moisture match outside air'),
                q('Con đối chiếu cả hai số của kiểu D (20% và 85 mg) với mốc ≤ 2% và ≤ 10 mg nhé?', 'Check both numbers for Type D (20% and 85 mg) against ≤ 2% and ≤ 10 mg?')]
            ],
            q('Kiểu B đạt cả hai điều kiện: oxygen còn 1% (≤ 2%) và hơi nước lọt vào 8 mg (≤ 10 mg). Kiểu A lọt ẩm quá nhiều (90 mg), kiểu C thừa oxygen (19%), còn kiểu D trượt cả hai.',
              'Type B meets both rules: 1% oxygen (≤ 2%) and 8 mg moisture (≤ 10 mg). Type A lets in too much water (90 mg), Type C leaves too much oxygen (19%), and Type D misses both.'),
            { svg: figP6, alt: q('Bảng giả sử bốn kiểu gói: A 1% và 90 mg; B 1 và 8; C 19 và 7; D 20 và 85; hỏi kiểu nào đạt cả hai.', 'Assumed table of four bags: A 1% and 90 mg; B 1 and 8; C 19 and 7; D 20 and 85; asks which fits both.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống thực tế về gói khoai mềm và gói khoai ôi, cách thử kẹp miệng túi công bằng và trả lời bạn về chuyện gói phồng khí. Mọi tình huống đều là giả sử.',
          'Three real-world cases on rescuing soft or stale chips, a fair test for clipping bags shut, and answering a friend about puffed bags. All scenarios are assumed.'),
        questions: [
          mc('c8gk-a1', 'explain',
              q('Giả sử nhà có một gói khoai chỉ bị mềm và một gói đã có mùi dầu cũ. Bác Ba bảo sấy khô lại là cả hai ngon như mới. Đúng không, vì sao?', 'Suppose one bag of chips has only gone soft and another smells of old oil. A neighbour says drying both makes them good as new. Is that right, and why?'),
            [
              [q('Đúng cả hai, vì sấy nóng sẽ đưa mọi thay đổi trở về như lúc đầu', 'Right for both, because heat turns every change back to the start'),
                q('Chất mới sinh ra trong dầu có tự trở lại thành dầu cũ khi hong nóng không?', 'Does new matter formed in the oil turn back into fresh oil when warmed?')],
              [q('Sai cả hai, vì khoai đã mềm thì cũng đã thành chất khác rồi', 'Wrong for both, because soft chips have already become another substance'),
                q('Khoai mềm chỉ có thêm thứ gì từ không khí? Lấy thứ ấy ra được không?', 'What have soft chips only taken in from the air? Can it be removed?')],
              [q('Chỉ gói mềm giòn lại, vì nước bay đi được; dầu đã thành chất mới thì không', 'Only the soft one: water can leave, changed oil stays changed'),
                q('Hút ẩm là biến đổi vật lí nên đảo lại được. Mùi dầu cũ là do chất mới đã sinh ra.', 'Taking in water is a physical change and can be undone. The stale smell comes from new matter.'), true],
              [q('Chỉ gói có mùi ngon lại, vì mùi là hơi nước nên sấy là bay hết', 'Only the smelly one recovers, because the smell is water vapour and dries off'),
                q('Hơi nước có mùi dầu cũ không? Mùi ấy từ chất nào mà ra?', 'Does water vapour smell of old oil? What does that smell come from?')]
            ],
            q('Mềm là do hút hơi nước, một biến đổi vật lí: làm nước bay đi thì khoai giòn lại. Mùi dầu cũ là do dầu đã phản ứng với oxygen tạo chất mới; sấy không biến nó trở lại. Gói có mùi thì bỏ, đừng ăn.', 'Softness comes from absorbed water, a physical change: drive the water off and the chips crisp up. The stale smell means oil reacted with oxygen into new matter, which drying cannot undo. Throw that bag away.'),
            { svg: figA1, alt: q('Một lát khoai cong với các giọt hơi nước, một lát khoai có vệt mùi; bên cạnh là ô dấu hỏi.', 'A bent chip with water dots and a chip with a smell line, next to a question mark box.') }),
          mc('c8gk-a2', 'real-world',
            q('Giả sử con muốn kiểm xem kẹp kín miệng túi có giữ khoai giòn lâu hơn gập hờ không. Bày phép thử thế nào cho công bằng?',
              'Suppose you want to test whether clipping a bag tight keeps chips crisper than loosely folding it. How do you make the test fair?'),
            [
              [q('Dùng hai loại bánh khác nhau rồi kẹp kín gói to, gập hờ gói nhỏ', 'Use two different snack brands, clipping the big one and folding the small'),
                q('Dùng hai loại bánh và hai cỡ gói khác nhau thì kết quả còn phản ánh riêng cách đóng miệng không?', 'With different brands and sizes, can you isolate the effect of the clip alone?')],
              [q('Để túi kẹp kín trong tủ mát, còn túi gập hờ đặt ngay cạnh ấm nước sôi', 'Keep the clipped bag in a cool cupboard and the folded bag near a boiling kettle'),
                q('Đặt cạnh ấm nước sôi có rất nhiều hơi ẩm; hai túi nên đặt ở đâu để công bằng?', 'Near a boiling kettle is far more humid — where should both bags be placed for a fair test?')],
              [q('Chỉ mở một túi, ăn thử hôm nay rồi tuần sau ăn tiếp để nhớ độ giòn', 'Open one bag, taste today, then taste next week from memory'),
                q('Chỉ có một túi và nhớ bằng cảm giác sau một tuần có so sánh được hai cách đóng cùng lúc không?', 'With only one bag and memory a week later, can you compare both closing methods side by side?')],
              [q('Chia một gói thành hai phần bằng nhau, cùng chỗ; chỉ khác cách đóng', 'Split one bag into equal halves in same spot and bags; vary only the seal'),
                q('Giữ giống mọi yếu tố, chỉ khác kẹp kín hay gập hờ, rồi kiểm tiếng gãy và cân khối lượng mới công bằng.', 'Matching every variable except clipped vs folded, then checking crispness and mass gives a fair test.'), true]
            ],
            q('Phép thử công bằng chia cùng một gói thành hai phần bằng nhau vào hai túi giống hệt nhau, đặt cùng chỗ trong cùng thời gian; chỉ khác kẹp kín và gập hờ, rồi so tiếng gãy và cân lại.',
              'A fair test splits one bag into equal halves in identical bags kept side by side for the same time; vary only clipped vs loosely folded, then compare snap sound and weight.'),
            { svg: figA2, alt: q('Hai túi khoai giống nhau, một túi có kẹp xanh và một túi gập hờ, chỉ sang ô dấu hỏi cách thử công bằng.', 'Two identical bags — one clipped shut, one loosely folded — point to a question mark box asking for a fair test.') }),
          {
            id: 'c8gk-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con bực bảo: “Gói này nửa là khí, người ta lừa mình rồi!” Con trả lời bạn thế nào cho vừa đúng vừa công bằng?',
              'A friend grumbles: “Half this bag is gas — they are ripping us off!” How do you reply accurately and fairly?'),
            figure: { svg: figA3, alt: q('Ba khung trung tính: gói khoai màng bạc, thẻ khối lượng tịnh tính bằng gam và ô dấu hỏi cách trả lời bạn.', 'Three neutral panels: foil chip bag, gram net-weight tag, and a question mark box asking how to reply.') },
            points: [
              q('Nêu khí nitrogen giúp đẩy oxygen để dầu chậm ôi, không phải bơm cho có.', 'Explain nitrogen pushes out oxygen to slow oil spoilage.'),
              q('Nêu lớp khí căng làm đệm giúp lát khoai đỡ vỡ vụn khi vận chuyển.', 'Note the puffed gas cushions chips against crushing in transit.'),
              q('Khuyên xem khối lượng tịnh (g) in trên gói để so sánh công bằng.', 'Suggest checking printed net weight (g) to compare value fairly.')
            ],
            model: q('Lớp khí đó không phải bơm cho có đâu: đó là nitrogen giúp đẩy oxygen ra để dầu chậm ôi, lại làm đệm cho khoai khỏi vỡ vụn lúc chở đi. Nhưng muốn biết nhiều hay ít khoai, tụi mình cứ nhìn số gam khối lượng tịnh in ngoài vỏ là công bằng nhất.',
              'That gas actually has a job: it is nitrogen pushing out oxygen to slow oil spoilage, and it cushions chips during shipping. Still, to know how much food you get, checking the net grams printed on the bag is the fairest way.'),
            explain: q('Câu trả lời công bằng giải thích đủ hai vai trò thật của khí nitrogen (đẩy oxygen chậm ôi và làm đệm chống vỡ), đồng thời nhắc cách so sánh chuẩn là xem khối lượng tịnh tính bằng gam.',
              'A fair reply explains both real jobs of nitrogen (pushing out oxygen and cushioning chips) while reminding friends to check the printed net mass in grams.')
          }
        ],
        mission: q('Thử ở nhà: xin người lớn vài lát bánh đa nướng hoặc bánh quy giòn, chia hai đĩa: một đĩa để ngoài, một đĩa bọc kín; cứ 2 giờ bẻ một miếng nghe tiếng gãy; ghi bảng 4 lần và viết 2 câu nói đây là biến đổi gì.',
          'Try at home: ask an adult for a few crisp crackers or toasted rice crackers, split onto two plates: one open, one sealed tight; every 2 hours snap one piece and listen; record 4 times in a table and write 2 sentences naming the type of change.')
      },
      review: {
        cards: [
          { id: 'c8gk-r1', front: q('“Ỉu” và “ôi” ở khoai tây lát khác nhau thế nào?', 'How do going soft and going rancid differ in potato chips?'),
            back: q('Ỉu là khoai khô hút hơi nước nên mềm (biến đổi vật lí, không có chất mới); ôi là dầu phản ứng với oxygen tạo chất mới có mùi khó chịu (biến đổi hoá học).', 'Softness is dry chips absorbing water (physical change, no new substance); rancidity is oil reacting with oxygen to form smelly new substances (chemical change).') },
          { id: 'c8gk-r2', front: q('Khí nitrogen trong gói khoai tây làm hai việc chính nào?', 'What two main jobs does nitrogen gas do inside a chip bag?'),
            back: q('Đẩy gần hết oxygen ra ngoài để dầu chậm bị oxi hoá (chậm ôi) và tạo lớp đệm khí giúp các lát khoai đỡ vỡ vụn.', 'It pushes out most oxygen to slow oil rancidity and creates an air cushion that protects chips from crushing.') },
          { id: 'c8gk-r3', front: q('Vì sao vỏ gói khoai thường có lớp màng tráng bạc ở mặt trong?', 'Why do chip bags usually have a shiny metallised inner layer?'),
            back: q('Để chắn ánh sáng (làm dầu ôi nhanh), chắn hơi nước (làm khoai ỉu) và hạn chế khí oxygen từ ngoài thấm vào.', 'To block light (which speeds rancidity), block moisture (which softens chips), and slow outside oxygen from seeping in.') },
          { id: 'c8gk-r4', front: q('Vì sao gói đã bơm nitrogen và hàn kín vẫn có hạn sử dụng?', 'Why does a sealed, nitrogen-flushed bag still have an expiry date?'),
            back: q('Vì vẫn còn sót một ít oxygen bên trong và khí ngoài vẫn thấm vào rất chậm theo thời gian, nên dầu vẫn bị oxi hoá dần.', 'Because trace oxygen remains inside and tiny amounts seep in slowly over time, gradually oxidising the oil.') },
          { id: 'c8gk-r5', front: q('Cần giữ quy tắc an toàn nào với túi bánh, bình khí và gói có mùi lạ?', 'What safety rules apply to snack bags, gas cylinders and stale-smelling bags?'),
            back: q('Không trùm túi ni lông hay túi bánh lên đầu, mặt; không đốt túi; không nghịch bình khí; gói có mùi lạ không ăn mà đưa người lớn xem.', 'Never put plastic or snack bags over heads; never burn bags or tamper with gas tanks; do not eat odd-smelling bags — show an adult.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
