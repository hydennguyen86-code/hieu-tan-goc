/* Lesson: b8-peat-forest — Rừng tràm U Minh: sao đất dưới chân rừng cũng cháy được? /
 * U Minh melaleuca forest: how can the ground under it burn?:
 * ở vùng U Minh (Kiên Giang cũ, nay là An Giang; và Cà Mau) có rừng tràm mọc trên đất than bùn — lớp lá, cành, rễ cây
 * chết chưa mục hết dồn lại nhiều năm, nâu đen, xốp và vẫn cháy được; nấm và nhiều vi khuẩn (sinh vật phân giải) cần
 * oxygen để làm mục lá nhanh, nhưng lá chìm trong nước lặng rất ít oxygen nên mục rất chậm, dồn dần thành than bùn và
 * giữ carbon; mùa khô kênh đào làm nước rút sâu, lớp than bùn trên mặt khô đi nên không khí lọt vào làm mục nhanh gây
 * lún đất và rất dễ bắt lửa; lửa than bùn cháy âm ỉ không có ngọn, bò ngầm nhiều ngày, nhiều tuần, khó thấy, khó dập,
 * mưa xong vẫn có thể cháy lại; tháng 3/2002 đám cháy ở Vườn quốc gia U Minh Thượng làm mất khoảng 3 000 ha rừng tràm;
 * giai đoạn 2005–2009 giữ nước sâu quanh năm làm hết cháy nhưng tràm chết dần, cây non không mọc được, bèo phủ kín, cá
 * và chim nước giảm vì rễ tràm cũng cần oxygen và chỉ chịu ngập theo mùa; từ 2010 vườn cho nước lên xuống theo mùa giúp
 * rừng phục hồi và tới năm 2013 chim nước trong sân chim tăng 33% so với 2009; an toàn phòng cháy rừng mùa khô (bài mở
 * rộng phần Hệ sinh thái và Bảo vệ môi trường, KHTN 8).
 *
 * Kĩ năng đo:
 * - b8-um-why: b8um-c1 b8um-p1 b8um-p2 b8um-p3 b8um-a1
 * - b8-um-act: b8um-c2 b8um-p4 b8um-p5 b8um-p6 b8um-a2 b8um-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-27; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Chu Văn Cường và cộng sự 2019, tạp chí PARKS (IUCN),
 *   https://doi.org/10.2305/iucn.ch.2019.parks-25-1cvc.en [trích]:
 *   cháy tháng 3/2002 mất khoảng 3 000 ha; kênh đào làm nước ngầm rút sâu, than bùn khô; ngập sâu quanh năm 2005–2009
 *   làm tràm chết, bèo phủ, cá và chim giảm; từ 2010 cho nước theo mùa; năm 2013 chim nước tăng 33% so với 2009.
 * - Page và Hooijer 2016, Hội Hoàng gia Anh,
 *   https://royalsocietypublishing.org/rstb/article/371/1696/20150176/22893/In-the-line-of-fire-the-peatlands-of-Southeast [trích]:
 *   ngập nước thiếu oxygen nên lá cành không mục hết; nước rút thì mục nhanh; lửa than bùn âm ỉ nhiều ngày, nhiều tuần,
 *   có thể cháy lại sau mưa; than bùn ẩm khó bắt cháy.
 * - FAO, https://www.fao.org/4/an762e/an762e.pdf [trích]:
 *   than bùn bị tháo nước thì lún, mất vài mm tới vài cm mỗi năm; khi phục hồi nên tránh ngập sâu quanh năm.
 * - Tạp chí Khoa học Nông nghiệp Việt Nam (VAAS) 2021,
 *   https://tapchi.vaas.vn/sites/tapchi.vaas.vn/files/tapchi/2021-09/TC10.pdf [trích]:
 *   than bùn U Minh Thượng có chỗ dày tới 190 cm; càng dày càng dễ cháy khi khô.
 * - Đại học Cần Thơ, https://doi.org/10.22144/ctu.jvn.2021.191 [trích]:
 *   tràm chịu được ngập nhưng không ưa ngập, nhiều nơi chết khi ngập trên 6 tháng.
 * - Kiến thức chung: lá vụn mục nhanh hơn, chỗ ấm mục nhanh hơn, nước kênh màu nâu như trà do chất hữu cơ từ lá và
 *   than bùn tan ra, cọc sắt nhô cao thêm khi đất than bùn lún xuống, rễ cây cần oxygen để hô hấp.
 *
 * Quy ước số liệu: thí nghiệm hai túi lưới lá tràm ở b8um-c1, tốc độ dày thêm 2 mm mỗi năm và mất 40 cm ở b8um-p4,
 * bảng bốn khu rừng A–D cùng quy tắc 30 cm / 6 tháng ở b8um-p6, các tình huống ở phần Vận dụng và các mô hình thử
 * trong trò 1 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-peat-forest/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, peatBox = D.peatBox, melaleuca = D.melaleuca,
    leafIcon = D.leafIcon, meshBag = D.meshBag, smoke = D.smoke, emberGlow = D.emberGlow,
    bird = D.bird, sunIcon = D.sunIcon, cloudRain = D.cloudRain, thermometer = D.thermometer,
    checkMark = D.checkMark, crossMark = D.crossMark;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', AMBER = '#d97706', SLATE = '#64748b', PEAT = '#5c3a21', PEAT_DARK = '#3e2723',
    SOIL = '#a16207', WATER = '#38bdf8', DRY_SKY = '#fef3c7';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|%|km²|km|ha|tấn|kg|lít|L|m|cm|mm|ngày|tuần|tháng|năm|giờ|phút|cốc|chiếc|túi|khu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|%|km²|km|ha|tonnes?|t|kg|litres?|L|m|cm|mm|days?|weeks?|months?|years?|hours?|minutes?|cups?|bags?|zones?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: U Minh melaleuca trees on dark brown peat -> ? ---------- */
  var figHook = card(
    peatBox(16, 22, 168, 144, { peatY: 112, peatH: 48, waterY: 118 }) +
    melaleuca(56, 112, 0.88) + melaleuca(106, 112, 0.98) + melaleuca(150, 112, 0.84) +
    go(190, 94, 224, 94, SURF, 5) +
    rect(232, 28, 150, 132, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(307, 110, '?', RED, 40) +
    lab(100, 200, 'đất than bùn', 'peat ground', PEAT) +
    lab(300, 200, 'tạo từ đâu?', 'made of what?', BLUE),
    236
  );

  /* ---------- learning part 1: U Minh forest, decomposers & oxygen, peat buildup, carbon & fuel ---------- */
  var figForest = card(
    peatBox(16, 22, 368, 148, { peatY: 112, peatH: 52, waterY: 118 }) +
    melaleuca(78, 112, 0.92) + melaleuca(152, 112, 1.02) +
    melaleuca(234, 112, 0.94) + melaleuca(312, 112, 0.98) +
    leafIcon(114, 108, 0.9) + leafIcon(194, 110, 0.9) + leafIcon(274, 108, 0.9) +
    lab(100, 212, 'rừng tràm', 'melaleuca', GREEN) +
    lab(300, 212, 'đất than bùn', 'peat soil', PEAT),
    252
  );

  var figDecomp = card(
    rect(16, 22, 168, 148, '#f0fdf4', GREEN, 2, 10) +
    rect(18, 128, 164, 40, SOIL, null, 0, 6) +
    leafIcon(58, 124, 0.95) + leafIcon(136, 124, 0.95) +
    rect(93, 112, 6, 16, '#fef3c7', LINE, 1.2, 1) +
    '<ellipse cx="96" cy="110" rx="13" ry="7" fill="#d97706" stroke="' + LINE + '" stroke-width="1.3"/>' +
    dot(76, 120, 2.5, GREEN) + dot(116, 120, 2.5, GREEN) +
    same(100, 56, 'O₂', BLUE, 24) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, '#eff6ff', BLUE, 2, 10) +
    rect(218, 68, 164, 100, WATER, null, 0, 6) +
    path('M218,68 H382', SURF, 2) +
    rect(218, 134, 164, 34, PEAT, null, 0, 6) +
    leafIcon(254, 128, 0.95) + leafIcon(288, 130, 0.95) + leafIcon(322, 128, 0.95) + leafIcon(350, 130, 0.95) +
    lab(100, 212, 'đủ oxygen', 'enough oxygen', GREEN) +
    lab(300, 212, 'ít oxygen', 'little oxygen', BLUE),
    252
  );

  var figPeatForm = card(
    peatBox(16, 22, 168, 148, { peatY: 136, peatH: 22, waterY: 88, cls: 'peat-thin' }) +
    melaleuca(70, 136, 0.72) +
    leafIcon(122, 110, 0.9) + leafIcon(142, 124, 0.9) + leafIcon(118, 130, 0.9) +
    go(188, 96, 212, 96, SURF, 4.5) +
    peatBox(216, 22, 168, 148, { peatY: 96, peatH: 64, waterY: 78, cls: 'peat-thick' }) +
    melaleuca(274, 96, 0.74) + melaleuca(334, 96, 0.7) +
    lab(100, 212, 'lá chìm chậm', 'slow decay', BLUE) +
    lab(300, 212, 'dồn dày dần', 'thickens up', PEAT),
    252
  );

  var figCarbonFuel = card(
    peatBox(16, 22, 168, 148, { peatY: 102, peatH: 56, waterY: 96 }) +
    rect(66, 36, 68, 38, '#ffffff', PEAT_DARK, 2, 8) +
    same(100, 63, 'C', PEAT_DARK, 22) +
    path('M200,16 V174', '#cbd5e1', 2) +
    peatBox(216, 22, 168, 148, { drySky: true, peatY: 102, peatH: 56, waterY: 158 }) +
    sunIcon(250, 48, 10) +
    emberGlow(316, 118, 1.1) + smoke(316, 98, 0.88) +
    lab(100, 212, 'ẩm: khó cháy', 'wet: resists', BLUE) +
    lab(300, 212, 'khô: bén lửa', 'dry: burns', RED),
    252
  );

  /* ---------- learning part 2: dry canal & underground fire, 2002 fire, deep water harm, seasonal water ---------- */
  var figDryFire = card(
    peatBox(16, 22, 368, 148, { drySky: true, peatY: 96, peatH: 56, waterY: 148 }) +
    rect(294, 96, 86, 62, DRY_SKY, null, 0, 0) +
    rect(294, 136, 86, 32, WATER, null, 0, 4) +
    path('M294,96 V168 M294,136 H380', SURF, 2) +
    emberGlow(110, 114, 1.15) + smoke(110, 92, 0.92) +
    go(238, 100, 238, 142, BLUE, 4) +
    lab(100, 212, 'cháy ngầm', 'burns below', RED) +
    lab(300, 212, 'kênh rút sâu', 'deep drain', BLUE),
    252
  );

  var figFire2002 = card(
    peatBox(16, 22, 368, 148, { drySky: true, peatY: 112, peatH: 48, waterY: 158 }) +
    melaleuca(78, 112, 0.92, { dead: true }) +
    melaleuca(142, 112, 0.88, { dead: true }) +
    melaleuca(204, 112, 0.82, { dead: true }) +
    emberGlow(108, 126, 1.05) + emberGlow(182, 126, 0.95) + smoke(142, 100, 0.95) +
    rect(246, 36, 124, 54, '#ffffff', RED, 2, 8) +
    same(308, 72, '2002', RED, 24) +
    lab(200, 212, 'cháy 3 000 ha năm 2002', '3,000 ha burned in 2002', RED),
    252
  );

  var figTooDeep = card(
    peatBox(16, 22, 368, 148, { peatY: 126, peatH: 36, waterY: 66, cls: 'water-deep' }) +
    melaleuca(94, 126, 0.88, { dead: true, roots: true }) +
    melaleuca(188, 126, 0.92, { dead: true, roots: true }) +
    melaleuca(286, 126, 0.84, { dead: true, roots: true }) +
    '<ellipse cx="52" cy="66" rx="18" ry="3.5" fill="#4ade80" stroke="' + GREEN + '" stroke-width="1"/>' +
    '<ellipse cx="140" cy="66" rx="22" ry="3.5" fill="#4ade80" stroke="' + GREEN + '" stroke-width="1"/>' +
    '<ellipse cx="238" cy="66" rx="20" ry="3.5" fill="#4ade80" stroke="' + GREEN + '" stroke-width="1"/>' +
    '<ellipse cx="338" cy="66" rx="22" ry="3.5" fill="#4ade80" stroke="' + GREEN + '" stroke-width="1"/>' +
    lab(200, 212, 'ngập sâu mãi: cây chết', 'deep all year: trees die', RED),
    252
  );

  var figSeasonal = card(
    peatBox(16, 22, 168, 148, { peatY: 120, peatH: 40, waterY: 96, cls: 'water-wet' }) +
    cloudRain(62, 42, 0.8) + melaleuca(124, 120, 0.82) + bird(62, 118, 0.82) +
    go(188, 96, 212, 96, GREEN, 4.5) +
    peatBox(216, 22, 168, 148, { peatY: 120, peatH: 40, waterY: 132, cls: 'water-dry' }) +
    sunIcon(254, 46, 9) + melaleuca(322, 120, 0.82) + melaleuca(282, 120, 0.44) +
    bird(248, 118, 0.8) + bird(356, 118, 0.78) +
    lab(100, 212, 'mưa: ngập vừa', 'wet: moderate', BLUE) +
    lab(300, 212, 'khô: vẫn ẩm', 'dry: still damp', GREEN),
    252
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    peatBox(16, 18, 168, 108, { peatY: 88, peatH: 30, waterY: 74 }) +
    melaleuca(74, 88, 0.7) + melaleuca(122, 88, 0.42) + bird(154, 86, 0.72) + checkMark(38, 36) +
    peatBox(216, 18, 168, 108, { drySky: true, peatY: 84, peatH: 34, waterY: 118 }) +
    emberGlow(284, 98, 0.95) + smoke(284, 80, 0.74) + melaleuca(344, 84, 0.64, { dead: true }) + crossMark(238, 36, 7) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(100, 168, 'nước theo mùa', 'seasonal water', GREEN) +
    lab(300, 168, 'quá khô: cháy', 'too dry: fire', RED) +
    lab(100, 228, 'than bùn ẩm', 'damp peat', BLUE) +
    lab(300, 228, 'quá sâu: ngạt', 'too deep: dies', RED),
    274
  );

  /* ---------- question figures (NO answers shown!) ---------- */
  var figC1 = card(
    peatBox(16, 22, 156, 144, { peatY: 116, peatH: 40, waterY: 132 }) +
    meshBag(94, 100, 1.15, { color: '#ef4444', count: 1 }) +
    peatBox(228, 22, 156, 144, { peatY: 132, peatH: 26, waterY: 54 }) +
    meshBag(306, 114, 1.15, { color: '#ef4444', count: 4 }) +
    rect(176, 74, 48, 42, '#ffffff', SLATE, 2, 8, ' stroke-dasharray="5 3"') +
    same(200, 104, '?', RED, 28) +
    lab(100, 208, 'đất ẩm thoáng', 'damp open soil', INK) +
    lab(300, 208, 'đáy nước lặng', 'still bottom', BLUE),
    248
  );

  var figC2 = card(
    peatBox(16, 22, 214, 144, { drySky: true, peatY: 108, peatH: 48, waterY: 158 }) +
    melaleuca(56, 108, 0.82) + smoke(134, 104, 1.15) + thermometer(196, 52, 54, 0.72, AMBER) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'đất bốc khói: báo gì?', 'smoking soil: report?', BLUE),
    248
  );

  /* figP1 (connect): fallen melaleuca leaves into water -> very slow decay -> ? */
  var figP1 = card(
    rect(16, 22, 198, 148, '#f8fafc', SLATE, 2, 10) +
    rect(18, 126, 194, 42, WATER, null, 0, 6) +
    path('M18,126 H212', SURF, 2) +
    melaleuca(66, 126, 0.82) +
    leafIcon(124, 104, 0.95) + leafIcon(146, 118, 0.95) + leafIcon(170, 138, 0.95) + leafIcon(136, 146, 0.95) +
    go(222, 96, 250, 96, LINE, 4) +
    rect(256, 38, 128, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(320, 108, '?', RED, 38) +
    lab(200, 208, 'vật chất lá rụng đi đâu?', 'where does leaf matter go?', BLUE),
    248
  );

  /* figP2 (find-error): neutral melaleuca trees in deep water -> ? */
  var figP2 = card(
    peatBox(16, 22, 214, 144, { peatY: 124, peatH: 34, waterY: 56 }) +
    melaleuca(82, 124, 0.84) + melaleuca(158, 124, 0.88) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'ngập sâu mãi: tốt tươi?', 'deep all year: thrives?', RED),
    244
  );

  /* figP3 (what-if): new canal lowers dry-season groundwater, no fire -> ? */
  var figP3 = card(
    peatBox(16, 22, 214, 144, { drySky: true, peatY: 96, peatH: 52, waterY: 146 }) +
    rect(172, 96, 56, 68, DRY_SKY, null, 0, 0) +
    rect(172, 136, 56, 28, WATER, null, 0, 4) +
    path('M172,96 V164 M172,136 H228', SURF, 2) +
    go(128, 100, 128, 140, BLUE, 4) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'rút sâu, không cháy: sao?', 'drained, no fire: then?', BLUE),
    244
  );

  /* figP4 (numeric): 2 data tiles + peat cross-section + ? box, NO answers or intermediates */
  var figP4 = card(
    rect(8, 16, 186, 68, '#e0f2fe', SURF, 2, 10, ' class="p4-tile"') +
    lab(101, 46, '+2 mm/năm', '+2 mm/yr', BLUE) +
    rect(206, 16, 186, 68, '#ffedd5', AMBER, 2, 10, ' class="p4-tile"') +
    lab(299, 46, 'mất 40 cm', 'lost 40 cm', AMBER) +
    peatBox(16, 100, 214, 68, { peatY: 120, peatH: 44, waterY: 128 }) +
    rect(246, 100, 138, 68, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(315, 146, '?', RED, 34) +
    lab(200, 206, 'cần bao nhiêu năm?', 'how many years needed?', RED),
    246
  );

  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356];
    var s = rect(18, 16, 52, 36, '#ffffff', BLUE, 1.6, 8) + melaleuca(44, 48, 0.42) +
      rect(330, 16, 52, 36, '#f1f5f9', LINE, 1.6, 8) + rect(338, 28, 36, 16, PEAT, LINE, 1.4, 3);
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 74, 54, 62, '#dbeafe', BLUE, 2.5, 10) + same(cx, 114, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 105, xs[i + 1] - 30, 105, LINE, 3.5);
    });
    return card(s, 176);
  })();

  var figP6 = (function () {
    /* Four supposed forest zones: [id, waterVi, waterEn, floodVi, floodEn] — all rows neutral white */
    var rows = [
      ['A', 'thấp 90 cm', '90 cm below', '3 tháng', '3 months'],
      ['B', 'thấp 15 cm', '15 cm below', '5 tháng', '5 months'],
      ['C', 'cao 50 cm', '50 cm above', '12 tháng', '12 months'],
      ['D', 'thấp 60 cm', '60 cm below', '4 tháng', '4 months']
    ];
    var s = lab(40, 28, 'Khu', 'Zone', INK) +
      lab(176, 28, 'Mực nước', 'Water level', BLUE) +
      lab(326, 28, 'Ngập', 'Flooded', AMBER) +
      path('M6,62 H394', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(6, y0, 388, 58, '#ffffff', '#cbd5e1', 1.4, 6) +
        same(40, y0 + 36, r[0], INK) +
        lab(176, y0 + 24, r[1], r[2], INK) +
        lab(326, y0 + 24, r[3], r[4], INK);
    });
    return card(s + lab(200, 336, 'khu nào hợp rừng tràm?', 'which zone suits forest?', BLUE), 376);
  })();

  /* figA1: replanting young melaleuca saplings on burned peat patch -> ? */
  var figA1 = card(
    peatBox(16, 22, 214, 144, { peatY: 112, peatH: 48, waterY: 118 }) +
    melaleuca(72, 112, 0.44) + melaleuca(124, 112, 0.44) + melaleuca(178, 112, 0.44) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'trồng lại: giữ nước sao?', 'replanting: water how?', BLUE),
    244
  );

  /* figA2: bare dry peat clearing with unlit twigs & sweet potatoes -> ? */
  var figA2 = card(
    peatBox(16, 22, 214, 144, { drySky: true, peatY: 112, peatH: 48, waterY: 158 }) +
    melaleuca(48, 112, 0.76) + melaleuca(198, 112, 0.74) + sunIcon(122, 46, 10) +
    path('M102,110 L138,104 M104,104 L138,110', '#78350f', 3, ' stroke-linecap="round"') +
    '<ellipse cx="114" cy="109" rx="7" ry="4" fill="#ea580c" stroke="' + LINE + '" stroke-width="1.2"/>' +
    '<ellipse cx="130" cy="109" rx="7" ry="4" fill="#ea580c" stroke="' + LINE + '" stroke-width="1.2"/>' +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'đất trống: có nhóm bếp?', 'bare soil: light a fire?', BLUE),
    244
  );

  /* figA3 (open): strictly neutral — melaleuca trees on dark ground + ? box, NO answers drawn */
  var figA3 = card(
    peatBox(24, 30, 204, 126, { peatY: 98, peatH: 52, waterY: 110 }) +
    melaleuca(78, 98, 0.8) + melaleuca(148, 98, 0.88) + melaleuca(196, 98, 0.72) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 194, 'đất mà cũng cháy được?', 'ground that can burn?', BLUE),
    234
  );

  var altPeatForm = q('Bên trái lá rụng chìm xuống đáy nước lặng thành lớp than bùn mỏng. Mũi tên chỉ sang bên phải là lớp than bùn dày dần lên qua nhiều năm.',
    'Left: fallen leaves sink in still water to form a thin peat layer. An arrow points right to a much thicker peat layer built over many years.');
  var altDryFire = q('Mặt cắt đất than bùn mùa khô có con kênh bên phải rút mực nước ngầm xuống sâu, còn bên trái than bùn khô đang cháy ngầm dưới mặt đất và bốc khói.',
    'Dry-season peat cross-section with a canal on the right drawing groundwater deep, while dry peat on the left burns unseen below ground with rising smoke.');
  var altTooDeep = q('Ba cây tràm chết đứng giữa vùng nước ngập rất sâu phủ đầy bèo xanh trên mặt nước.',
    'Three dead melaleuca trees standing in very deep water with green floating weeds across the surface.');
  var altSeasonal = q('Bên trái mùa mưa rừng ngập nước vừa phải. Mũi tên chỉ sang bên phải mùa khô nước hạ xuống thấp hơn mặt đất nhưng than bùn vẫn ẩm, có cây non và chim nước.',
    'Left: rainy season with moderate flooding. An arrow points right to the dry season with lower water keeping peat damp, saplings growing and waterbirds feeding.');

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
    id: 'b8-peat-forest',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng phần hệ sinh thái. Lớp đất than bùn ở rừng tràm U Minh có gì lạ mà cháy được, và cần giữ nước ra sao để rừng sống khoẻ?',
      'An ecosystem extension. What makes the peat under U Minh’s melaleuca forest able to burn, and how should water be managed so the forest thrives?'),
    terms: [
      q('đất than bùn', 'peat soil'),
      q('rừng tràm', 'melaleuca forest'),
      q('sinh vật sản xuất', 'producer'),
      q('sinh vật phân giải', 'decomposer'),
      q('hệ sinh thái', 'ecosystem')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Báo An Giang', verified: '2026-12-29', title: q('Vườn quốc gia U Minh Thượng tập trung phòng, chống cháy rừng', 'U Minh Thuong National Park prepares against forest fires (Vietnamese)'), url: 'https://www.youtube.com/watch?v=UdcDb-74WtE' },
      { kind: 'video', lang: 'en', source: 'Enviro TV', verified: '2026-12-29', title: q('Vì sao cháy than bùn khó dập? (tiếng Anh)', 'Why peatland fires are the worst'), url: 'https://www.youtube.com/watch?v=gPjp3RSobQA' }
    ],
    steps: {
      hook: {
        scenario: q('Ở vùng U Minh (Kiên Giang cũ, nay là An Giang; và Cà Mau), rừng tràm mọc trên một lớp đất màu nâu đen, xốp, gọi là đất than bùn. Mùa khô, không chỉ cây mà cả lớp đất ấy cũng có thể bén lửa.',
          'In the U Minh region (former Kien Giang, now An Giang; and Ca Mau), melaleuca forests grow on dark brown, spongy ground called peat. In the dry season, not only trees but this ground itself can catch fire.'),
        prompt: q('Theo con, lớp đất than bùn dưới chân rừng tràm thật ra được tạo thành từ đâu?',
          'What do you think the peat layer under the melaleuca forest is really made of?'),
        figure: { svg: figHook, alt: q('Bên trái là rừng tràm mọc trên lớp đất than bùn nâu đen dày. Mũi tên chỉ sang khung dấu hỏi tạo từ đâu.',
          'Left: melaleuca trees growing on a thick dark brown peat layer. An arrow points to a question mark box asking what it is made of.') },
        options: [
          { text: q('Từ bùn non ngoài sông dạt vào rồi đóng cứng qua nhiều mùa mưa nắng', 'From river silt washed ashore and baked hard over many wet and dry seasons') },
          { text: q('Từ lá, cành, rễ cây chết chưa mục hết dồn lại qua rất nhiều năm', 'From dead leaves, twigs and roots only partly rotted over many years') },
          { text: q('Từ các mạch than đá nằm sâu trong lòng đất đội dần lên sát mặt', 'From coal seams deep underground slowly pushed up near the surface') }
        ],
        answer: 1,
        reveal: q('Than bùn **không phải bùn đất** và cũng không phải than đá ở mỏ. Nó là lớp xác lá, cành, rễ cây chưa mục hết dồn lại suốt nhiều năm, nên khi khô đi vẫn là chất cháy được. Vì sao lá rụng ở U Minh lại khó mục đến thế?',
          'Peat is **not mud**, nor is it mined coal. It is a thick layer of dead leaves, twigs and roots that never fully rotted over many years, so when dry it can still burn. Why do fallen leaves rot so slowly in U Minh?')
      },
      explore: {
        intro: q('Các mô hình thử ghi giả sử và dấu hiệu thực tế dưới đây giúp con khám phá rừng tràm U Minh. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The test models marked supposed and real clues below let you explore U Minh melaleuca forest. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'b8-peat-forest/lab',
        tasks: [
          { id: 'b8um-t1', auto: true, text: q('Mở Lá mục mau hơn hay chậm hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Do leaves rot faster or slower? Get 4 cases right on the first guess.') },
          { id: 'b8um-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'b8um-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao đổi màu túi lưới hay xoay tấm biển tên không làm lá mục nhanh hay chậm đi?', 'Answer for yourself, then tick: why does changing the mesh bag colour or turning the name sign not change how fast leaves rot?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao xác lá dồn thành đất than bùn?', 'Why do fallen leaves build up into peat?'),
            items: [
              { svg: figForest, alt: q('Bốn cây tràm xanh mọc trên nền đất than bùn màu nâu đen dày có lá rụng rơi xuống mặt đất.', 'Four green melaleuca trees growing on a thick dark brown peat layer with fallen leaves on the surface.'),
                text: q('Ở U Minh, rừng tràm là **sinh vật sản xuất**, mọc trên lớp than bùn nâu đen, xốp và cháy được.', 'In U Minh, melaleuca trees are **producers** growing on dark brown, spongy, burnable peat soil.') },
              { svg: figDecomp, alt: q('Bên trái là đất ẩm thoáng có kí hiệu O₂ cùng nấm và vi khuẩn phân giải lá. Bên phải là lá chìm dưới đáy nước lặng.', 'Left: damp open soil with O₂, fungi and bacteria breaking leaves down. Right: leaves lying intact under still water.'),
                text: q('Nấm và nhiều vi khuẩn là **sinh vật phân giải**; chúng cần đủ oxygen thì mới làm mục lá nhanh.', 'Fungi and many bacteria are **decomposers**; they need plenty of oxygen to break leaves down quickly.') },
              { svg: figPeatForm, alt: altPeatForm,
                text: q('Nước lặng dưới rừng là nơi rất ít oxygen, nên xác cây khó mục mà dồn dần thành than bùn.', 'Still water under the forest holds very little oxygen, so dead plant matter piles up slowly into thick peat.') },
              { svg: figCarbonFuel, alt: q('Bên trái là lớp than bùn ẩm có kí hiệu chữ C giữ carbon. Bên phải là lớp than bùn khô dưới nắng đang cháy ngầm và bốc khói.', 'Left: wet peat marked with C holding carbon. Right: dry peat under hot sun burning unseen and giving off smoke.'),
                text: q('Lớp than bùn giữ lại nhiều carbon; khi còn ướt thì khó cháy, nhưng khô đi là bén lửa được.', 'That peat layer stores much carbon; wet peat resists fire, yet once dry it can catch fire.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Ở Vườn quốc gia U Minh Thượng, lớp than bùn có chỗ dày tới 190 cm. Khi bị khô nước, lớp than bùn càng dày thì càng dễ cháy lớn.', 'In U Minh Thuong National Park, peat reaches up to 190 cm thick in places. Once dried out, thicker peat burns even more easily.') },
          { type: 'callout', kind: 'myth', text: q('Than bùn là bùn ướt nên chẳng bao giờ cháy? Không phải. Nó là xác cây chưa mục hết, hễ khô đi là bắt lửa được.', 'Peat is just wet mud so it can never burn? False. It is partly rotted plant matter and can catch fire once dry.') },
          {
            type: 'check',
            question: mc('b8um-c1', 'explain',
              q('Giả sử hai túi lưới đựng lá tràm như nhau, một đặt trên đất ẩm thoáng, một chìm đáy nước lặng. Một năm sau túi dưới nước còn nhiều lá hơn. Vì sao?',
                'Suppose two identical mesh bags hold fallen melaleuca leaves, one on damp open soil and one under still water. A year later the submerged bag keeps far more leaves. Why?'),
              [
                [q('Nước rửa sạch bề mặt nên nấm không bám vào túi lá được', 'Water rinses the leaves clean so fungi cannot cling on'),
                  q('Nước lặng hầu như không chảy mạnh. Điều gì mà nấm và vi khuẩn cần lại rất ít dưới nước?', 'Still water barely flows at all. What do fungi and bacteria need that is scarce underwater?')],
                [q('Lá tràm ngâm nước lâu nở phồng to lên nên trông nhiều hơn hẳn', 'Soaked melaleuca leaves swell up, making the bag look much fuller'),
                  q('Nếu lá vẫn mục nhanh như trên cạn thì sau một năm lá đã rã vụn rồi, có còn nguyên để nở không?', 'If leaves rotted just as fast underwater, would intact leaves still be left after a year?')],
                [q('Đáy nước lặng ít oxygen nên nấm, vi khuẩn làm mục rất chậm', 'Little oxygen in still water slows down fungi and bacteria'),
                  q('Nấm và nhiều vi khuẩn cần oxygen để làm mục lá nhanh, nên dưới nước lặng lá giữ lại rất lâu.', 'Fungi and many bacteria need oxygen to break leaves down quickly, so submerged leaves last much longer.'), true]
              ],
              q('Cả hai túi có cùng lượng lá tràm, chỉ khác nơi đặt. Dưới đáy vũng nước lặng có rất ít oxygen nên sinh vật phân giải làm việc chậm hẳn, giúp lá còn nguyên nhiều hơn sau một năm.',
                'Both bags held the same melaleuca leaves and differed only in where they sat. Still bottom water has very little oxygen, so decomposers worked far more slowly and more leaves remained after a year.'),
              { svg: figC1, alt: q('Bên trái là túi lưới trên đất ẩm thoáng còn ít lá. Bên phải là túi lưới chìm dưới đáy vũng nước lặng còn nhiều lá. Ở giữa là dấu hỏi.', 'Left: a mesh bag on damp open soil with few leaves left. Right: a mesh bag under still water with many leaves left. A question mark sits between.') })
          },
          {
            type: 'chain',
            title: q('Mùa khô, đám cháy 2002 và chọn mực nước cho rừng tràm', 'Dry season, the 2002 fire and choosing water levels'),
            items: [
              { svg: figDryFire, alt: altDryFire,
                text: q('Kênh đào rút nước sâu mùa khô; không khí lọt vào làm than bùn khô mục nhanh, lún và dễ cháy.', 'In the dry season canals drain water deep; air enters dry peat so it rots faster, sinks and easily ignites.') },
              { svg: figFire2002, alt: q('Cảnh rừng tràm khô cháy năm 2002 với cây chết cháy, than bùn bốc khói và nhãn cháy 3 000 ha năm 2002.', 'Dry melaleuca forest burning in 2002 with charred trees, smoking peat and a label showing 3,000 ha burned in 2002.'),
                text: q('Lửa than bùn cháy ngầm không ngọn nhiều ngày, nhiều tuần; tháng 3/2002 U Minh Thượng cháy khoảng 3 000 ha.', 'Peat fires rarely show flames and burn unseen for weeks; in March 2002 U Minh Thuong lost about 3,000 ha.') },
              { svg: figTooDeep, alt: altTooDeep,
                text: q('Giữ nước sâu quanh năm hết cháy, nhưng rễ tràm thiếu oxygen nên cây chết dần, bèo phủ, cá chim giảm.', 'Deep water year-round later stopped fires, yet roots lacked oxygen so trees died, floating weeds spread, and fish and birds fell.') },
              { svg: figSeasonal, alt: altSeasonal,
                text: q('Từ 2010 vườn cho nước lên xuống theo mùa, đất vẫn ẩm; năm 2013 chim nước tăng 33% so với 2009.', 'Since 2010 seasonal water levels kept peat damp; by 2013 waterbirds in the colony rose 33% over 2009.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Mực nước là nhân tố sinh thái quan trọng của quần xã rừng tràm: giữ vừa theo mùa thì vừa phòng cháy vừa nuôi cây non, cá và chim.', 'Water depth is a key ecological factor for the melaleuca community: moderate seasonal levels prevent fire while supporting saplings, fish and birds.') },
          { type: 'callout', kind: 'myth', text: q('Than bùn là than đá đào ở mỏ? Không phải. Than bùn là lớp xác cây xốp ngay trên mặt đất ẩm, khác hẳn than đá ở mỏ sâu.', 'Peat is mined coal? No. Peat is a spongy layer of plant remains right at the wet surface, unlike deep mined coal.') },
          {
            type: 'check',
            question: mc('b8um-c2', 'real-world',
              q('Giả sử mùa khô, một khoảnh đất rừng không có ngọn lửa nhưng cứ bốc khói mỏng và ấm lên. Đứng ở ngoài, con báo gì với chú kiểm lâm?',
                'Suppose in the dry season a forest patch shows no flames, yet thin smoke rises and the ground feels warm. Staying well back, what do you tell the ranger?'),
              [
                [q('Lửa có thể đang cháy âm ỉ trong lớp than bùn bên dưới', 'Fire could be smoldering inside the peat layer below'),
                  q('Khói mỏng và mặt đất ấm là dấu hiệu cháy ngầm trong lớp than bùn; con đứng xa báo ngay là đúng cách.', 'Thin smoke and warm soil signal an underground peat fire; staying back and reporting it is right.'), true],
                [q('Đó chắc chỉ là làn sương sớm bay từ mặt đất ẩm lên', 'That is probably just morning mist rising from damp ground'),
                  q('Hơi sương sáng sớm có làm mặt đất mùa khô ấm lên và bốc khói dai dẳng không?', 'Does cool morning mist warm dry-season soil and keep rising like smoke?')],
                [q('Không thấy ngọn lửa nào tức là đám cháy đã tắt hẳn', 'Seeing no flames means any fire there has gone out'),
                  q('Lửa trong lớp than bùn thường cháy ngầm hay luôn bốc ngọn cao trên mặt đất?', 'Does a peat fire usually burn unseen underground, or always with tall flames?')],
                [q('Cây tràm gặp nắng gắt mùa khô thường tự toả khói mỏng', 'Melaleuca trees normally give off thin smoke in hot sun'),
                  q('Cây sống có tự bốc khói khi trời nắng không, hay khói cho thấy vật gì đang cháy?', 'Do living trees smoke in bright sunshine, or does smoke mean something is burning?')]
              ],
              q('Lửa than bùn cháy âm ỉ không có ngọn, bò ngầm dưới mặt đất nhiều ngày nên khói mỏng và đất ấm là dấu hiệu rất đáng ngờ. Con cần đứng xa, không bước vào khoảnh đó và báo ngay cho người lớn hoặc kiểm lâm.',
                'Peat fires smolder underground without flames for days, so thin smoke and warm soil are clear warning signs. Stay far back, never step onto that patch, and alert adults or rangers immediately.'),
              { svg: figC2, alt: q('Mặt đất rừng mùa khô không thấy ngọn lửa nhưng có làn khói mỏng bốc lên và nhiệt kế ấm, bên phải là khung dấu hỏi.', 'Dry forest ground with no visible flames yet thin rising smoke and a warm thermometer, with a question mark box on the right.') })
          },
          { type: 'callout', kind: 'warning', text: q('Mùa khô không mang lửa vào rừng. Thấy đất bốc khói, đừng bước lên vì bên dưới có thể cháy rỗng; lùi ra xa, báo người lớn và gọi 114.', 'Never bring fire into dry-season forests. Never step on smoking ground, which may be burning hollow below; step far back, tell an adult and call 114.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bên trái là rừng tràm giữ nước theo mùa có cây non và chim nước. Bên phải là đất quá khô cháy ngầm, kèm bốn ý tóm tắt.', 'Left: melaleuca forest with seasonal water, saplings and waterbirds. Right: overly dry smoking peat, with four summary points.') },
        keyPoints: [
          { svg: figPeatForm, alt: altPeatForm, text: q('Lá chìm nước lặng ít oxygen mục rất chậm, dồn thành than bùn.', 'Leaves rot slowly in low-oxygen water, building up into peat.') },
          { svg: figDryFire, alt: altDryFire, text: q('Than bùn khô dễ lún và cháy âm ỉ ngầm, rất khó dập.', 'Dry peat sinks and smolders unseen underground, hard to put out.') },
          { svg: figTooDeep, alt: altTooDeep, text: q('Ngập sâu quanh năm hết cháy nhưng làm rễ tràm chết ngạt.', 'Deep year-round water stops fire yet suffocates melaleuca roots.') },
          { svg: figSeasonal, alt: altSeasonal, text: q('Giữ nước lên xuống theo mùa giúp rừng tràm xanh và khó cháy.', 'Seasonal water levels keep melaleuca healthy and resist fire.') }
        ],
        links: [
          { lesson: 'b8-ecosystem', note: q('Bài này mở rộng bài Hệ sinh thái: khi sinh vật phân giải làm việc rất chậm dưới nước lặng, vật chất lá rụng tích lại thành than bùn.', 'Extends Ecosystems: when decomposers work very slowly underwater, fallen plant matter builds up as peat.') },
          { lesson: 'b8-environment', note: q('Nối tới bài Bảo vệ môi trường: điều tiết mực nước hợp lí giúp giữ cân bằng cho quần xã rừng tràm và phòng cháy bền vững.', 'Links to Environmental protection: balanced seasonal water keeps the melaleuca community healthy and reduces fire risk.') }
        ]
      },
      practice: {
        questions: [
          mc('b8um-p1', 'connect',
            q('Nối với bài Hệ sinh thái. Sinh vật phân giải vốn trả vật chất từ lá rụng về đất. Khi chúng làm việc rất chậm ở rừng ngập nước, vật chất trong lá đi đâu?',
              'Link to Ecosystems. Decomposers normally return matter from fallen leaves to the soil. When they work very slowly in a flooded forest, where does the matter in fallen leaves go?'),
            [
              [q('Bay hơi hết lên trời cùng với hơi nước từ mặt rừng', 'It evaporates into the sky along with water vapour'),
                q('Vật chất rắn trong lá, cành có tự bốc hơi lên trời như giọt nước nắng chiếu không?', 'Can solid plant matter in leaves and twigs simply evaporate into the sky like water?')],
              [q('Nằm lại trong lớp than bùn và ít quay về cho cây dùng', 'It stays locked in peat and rarely returns for trees'),
                q('Lá chưa phân giải kịp nên carbon và nhiều chất giữ lại trong lớp than bùn thay vì quay vòng nhanh về cây.', 'Unrotted leaves hold carbon and other matter in the peat instead of cycling quickly back to trees.'), true],
              [q('Rễ cây tràm hút nguyên cả chiếc lá rụng để nuôi thân', 'Melaleuca roots soak up whole fallen leaves directly'),
                q('Rễ cây hút nước và chất khoáng hoà tan, hay hút nguyên được cả chiếc lá khô?', 'Do plant roots take in dissolved water and minerals, or whole fallen leaves?')],
              [q('Biến ngay thành những viên đá cuội cứng nằm sâu dưới đất', 'It turns straight into hard pebbles deep beneath the soil'),
                q('Xác lá cây chưa mục hết tạo thành lớp nâu đen xốp cháy được, có phải đá cuội không?', 'Partly rotted leaves form a dark spongy burnable layer—is that hard pebbles?')]
            ],
            q('Ở rừng thông thoáng, sinh vật phân giải nhanh chóng biến lá rụng thành chất trả về cho sinh vật sản xuất. Tại rừng tràm ngập nước, chúng phân giải rất chậm nên vật chất và carbon nằm lại thành lớp than bùn dày.',
              'In well-aired forests, decomposers quickly turn fallen leaves into nutrients for producers. In flooded melaleuca forests they work very slowly, leaving matter and carbon stored in thick peat.'),
            { svg: figP1, alt: q('Cây tràm rụng lá xuống vũng nước bên trái, mũi tên chỉ sang khung dấu hỏi vật chất lá rụng đi đâu.', 'A melaleuca tree dropping leaves into water on the left, with an arrow pointing to a question mark box asking where leaf matter goes.') }),
          mc('b8um-p2', 'find-error',
            q('Bạn Tú nói: “Sau trận cháy, cứ giữ nước thật sâu quanh năm là rừng tràm vừa hết cháy vừa tốt tươi.” Bạn Tú nhầm ở đâu?',
              'Tu says: “After a fire, keeping water very deep all year stops fires and makes the melaleuca forest thrive.” Where is Tu wrong?'),
            [
              [q('Giữ nước thật sâu quanh năm vẫn làm lớp than bùn cháy lớn hơn', 'Keeping very deep water all year still makes peat burn worse'),
                q('Than bùn đang ngập sâu trong nước có dễ bắt lửa không?', 'Can peat submerged under deep water easily catch fire?')],
              [q('Rừng tràm không chịu được nước nên cứ ngập là chết ngay sau vài giờ', 'Melaleuca hates water and dies within hours of any flooding'),
                q('Rừng tràm U Minh vốn sống ở vùng có mùa mưa ngập nước. Cây tràm chịu được kiểu ngập nào?', 'U Minh melaleuca naturally lives in wetlands with a rainy flood season. What flooding can it handle?')],
              [q('Chỉ cần giữ nước thật sâu vào mùa mưa còn mùa khô tháo cạn hẳn', 'Just hold very deep water in rains and drain it dry in summer'),
                q('Nếu mùa khô tháo cạn nước hẳn thì lớp than bùn trên mặt sẽ gặp nguy cơ gì?', 'If water is drained completely in the dry season, what hazard hits the top peat?')],
              [q('Ngập sâu mãi thì hết cháy nhưng rễ thiếu oxygen, tràm chết dần', 'Deep year-round water stops fire yet starves roots of oxygen'),
                q('Rễ cây tràm cũng cần oxygen để hô hấp; ngập sâu suốt năm làm cây lớn chết dần và cây non không mọc được.', 'Melaleuca roots need oxygen to respire; deep year-round flooding slowly kills adult trees and stops saplings.'), true]
            ],
            q('Giữ nước sâu quanh năm ngăn được lửa, nhưng tràm chỉ chịu ngập theo mùa chứ không sống nổi khi ngập sâu mãi. Ở U Minh Thượng sau cháy 2002, cách giữ nước sâu từng làm tràm chết dần, bèo phủ kín, cá và chim giảm.',
              'Holding deep water all year stops fire, yet melaleuca tolerates only seasonal flooding and cannot survive permanent deep water. At U Minh Thuong after the 2002 fire, deep water killed trees, spread floating weeds and reduced fish and birds.'),
            { svg: figP2, alt: q('Hai cây tràm đứng giữa vùng nước ngập rất sâu, bên phải là khung dấu hỏi ngập sâu mãi có tốt tươi không.', 'Two melaleuca trees standing in very deep water, with a question mark box on the right asking whether deep year-round water makes them thrive.') }),
          mc('b8um-p3', 'what-if',
            q('Giả sử người ta đào thêm một con kênh mới làm mực nước trong đất mùa khô rút sâu hơn nữa, nhưng không có đám cháy nào. Sau nhiều năm, lớp than bùn sẽ ra sao?',
              'Suppose a new canal drains dry-season groundwater even deeper, yet no wildfire ever happens. After many years, what happens to the peat layer?'),
            [
              [q('Mỏng dần và mặt đất lún xuống vì không khí vào làm mục nhanh', 'It grows thinner and sinks as air enters and speeds decay'),
                q('Nước rút để không khí chứa oxygen lọt vào than bùn, giúp sinh vật phân giải làm mục nhanh khiến đất hạ thấp dần.', 'Drained peat lets oxygen-rich air in, so decomposers break it down faster and the ground gradually sinks.'), true],
              [q('Dày thêm rất nhanh vì đất khô ráo hơn nên lá rụng giữ lại tốt hơn', 'It thickens much faster since dry soil preserves fallen leaves'),
                q('Lá rụng trong đất khô thoáng có nhiều oxygen hơn hay ít oxygen hơn khi chìm trong nước lặng?', 'Do leaves in drained airy soil get more oxygen or less oxygen than leaves under still water?')],
              [q('Giữ nguyên độ dày như cũ vì không có đám cháy nào thiêu mất', 'It keeps the exact same thickness since no fire burned it away'),
                q('Ngoài bị cháy, lớp than bùn còn có thể mất đi bằng quá trình sinh học nào khi có đủ không khí?', 'Besides burning, what biological process breaks peat down once air reaches it?')],
              [q('Tự hoá cứng thành lớp than đá đen bóng chỉ sau vài chục năm', 'It turns into hard black coal in just a few decades'),
                q('Than đá hình thành sâu trong lòng đất qua hàng triệu năm, không phải từ đất khô trên mặt trong vài chục năm.', 'Coal forms deep underground over millions of years, not from dry surface peat in a few decades.')]
            ],
            q('Khi nước rút sâu, không khí tràn vào các khe xốp của lớp than bùn trên mặt, làm nấm và vi khuẩn phân giải nhanh hơn hẳn. Vì vậy than bùn vẫn mất dần và mặt đất lún xuống qua nhiều năm dù không hề có cháy.',
              'When water drops deep, air fills the spongy top peat so fungi and bacteria break it down much faster. Peat therefore thins out and the ground sinks over many years even without fire.'),
            { svg: figP3, alt: q('Con kênh mới đào bên phải làm mực nước ngầm trong lớp than bùn rút sâu xuống, không có lửa, bên phải là khung dấu hỏi.', 'A newly dug canal lowers groundwater deep inside the peat layer with no fire, with a question mark box on the right.') }),
          {
            id: 'b8um-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử ở một khu rừng ngập theo mùa, lớp than bùn dày thêm 2 mm mỗi năm. Một đám cháy làm mất 40 cm than bùn. Cần bao nhiêu năm để dày lại như cũ?',
              'Suppose in a seasonally flooded forest, peat thickens by 2 mm each year. A fire burns away 40 cm of peat. How many years are needed for it to grow back as thick?'),
            figure: { svg: figP4, alt: q('Hai ô số liệu giả sử: dày thêm 2 mm mỗi năm và mất 40 cm, bên dưới là mặt cắt đất than bùn cùng dấu hỏi cần bao nhiêu năm.', 'Two supposed data tiles: +2 mm per year and 40 cm lost, with a peat cross-section and a question mark asking how many years.') },
            answer: 200, tolerance: 0, unit: q('năm', 'years'),
            commonErrors: [
              { value: 20, feedback: q('Con đã lấy thẳng 40 chia 2 rồi. Hai độ dày 40 cm và 2 mm đã cùng đơn vị đo chưa?', 'You divided 40 straight by 2. Are 40 cm and 2 mm in the same unit yet?') },
              { value: 800, feedback: q('Con đã đem nhân thay vì chia rồi. Mỗi năm thêm 2 mm thì số năm phải nhỏ hơn hay lớn hơn số mi-li-mét bị mất?', 'You multiplied instead of dividing. Adding 2 mm each year, should the years be fewer or more than the millimetres lost?') },
              { value: 2000, feedback: q('Con kiểm lại cách đổi đơn vị nhé: 1 cm bằng bao nhiêu mm?', 'Check your unit conversion: how many millimetres make 1 cm?') }
            ],
            wrongFeedback: q('Con đã đổi hai độ dày về cùng một đơn vị trước khi tính số năm chưa?', 'Have you converted both thicknesses to the same unit before finding the years?'),
            hint: q('Đổi độ dày bị mất từ cm sang mm trước, rồi chia cho phần dày thêm mỗi năm thì ra bao nhiêu?', 'Convert the lost thickness from cm to mm first, then divide by the thickness added each year—what do you get?'),
            explain: q('Đổi 40 cm = 400 mm. Mỗi năm lớp than bùn chỉ dày thêm 2 mm nên cần 400 : 2 = 200 năm mới bù lại được phần đã cháy mất.',
              'Convert 40 cm = 400 mm. Growing by 2 mm each year takes 400 / 2 = 200 years to replace the lost peat.')
          },
          {
            id: 'b8um-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm bước sau theo đúng trình tự hình thành lớp đất than bùn ở rừng tràm U Minh.',
              'Put these five events in the right order showing how a peat layer forms in U Minh melaleuca forest.'),
            figure: { svg: figP5, alt: q('Năm ô đánh số 1, 2, 3, 4, 5 nối bằng mũi tên, trên ô 1 có cây tràm nhỏ và trên ô 5 có khối đất than bùn.', 'Five boxes numbered 1, 2, 3, 4, 5 joined by arrows, with a small melaleuca tree above box 1 and a peat block above box 5.') },
            items: [
              { text: q('Lá và cành khô từ cây tràm rụng xuống mặt rừng', 'Dead leaves and twigs drop from melaleuca trees onto the forest floor') },
              { text: q('Xác lá cành chìm vào chỗ nước lặng có rất ít oxygen', 'The fallen plant litter sinks into still water holding very little oxygen') },
              { text: q('Nấm và vi khuẩn phân giải xác lá cành rất chậm', 'Fungi and bacteria break down the submerged litter very slowly') },
              { text: q('Phần xác cây chưa mục kịp dồn lại năm này qua năm khác', 'Unrotted plant remains pile up year after year on the bottom') },
              { text: q('Một lớp đất than bùn dày, xốp và nâu đen được hình thành', 'A thick, spongy, dark brown layer of peat soil builds up') }
            ],
            wrongFeedback: q('Với mỗi sự việc, con tự hỏi điều gì phải xảy ra trước thì bước kế tiếp mới diễn ra được.', 'For each event, ask what must happen first before the next step can follow.'),
            hint: q('Xác lá đi từ trên cây xuống đâu, gặp điều kiện nước thế nào, và vì sao chúng không mục hết mà dồn lại?', 'Where do leaves go from the trees, what water condition do they meet, and why do they pile up instead of vanishing?'),
            explain: q('Lá cành rụng xuống rồi chìm vào nước lặng rất ít oxygen nên nấm và vi khuẩn làm mục rất chậm. Phần chưa mục kịp dồn lại qua nhiều năm, tạo nên lớp than bùn dày.',
              'Fallen leaves and twigs sink into low-oxygen still water, so fungi and bacteria break them down very slowly. Unrotted remains accumulate over many years to form thick peat.')
          },
          mc('b8um-p6', 'real-world',
            q('Quy tắc giả sử: than bùn đủ ẩm khi nước không thấp hơn mặt quá 30 cm; rễ tràm khoẻ khi ngập không quá 6 tháng. Nhìn bảng, khu nào vừa khó cháy vừa hợp tràm?',
              'Supposed rule: peat stays damp if water sits no more than 30 cm below surface; roots stay healthy if flooded at most 6 months. From the table, which zone resists fire and suits melaleuca?'),
            [
              [q('Khu A, vì ngập ít tháng nhất nên rễ cây tràm thoáng nhất', 'Zone A, as the fewest flooded months keep roots best aired'),
                q('Khu A có rễ thoáng, nhưng nước cuối mùa khô đã hạ thấp 90 cm so với mặt. Than bùn lúc đó còn đủ ẩm không?', 'Zone A keeps roots aired, yet dry-season water dropped 90 cm below surface. Is the peat still damp?')],
              [q('Khu C, vì quanh năm có nước cao nên rừng an toàn nhất', 'Zone C, as deep water all year keeps the forest safest'),
                q('Khu C không sợ cháy nhưng ngập đủ 12 tháng, vượt xa mức 6 tháng. Cây tràm có sống khoẻ được không?', 'Zone C avoids fire, yet 12 flooded months far exceed the 6-month limit. Can melaleuca stay healthy?')],
              [q('Khu B, vì than bùn còn đủ ẩm và rễ không bị ngập quá lâu', 'Zone B, as peat stays damp and roots avoid long flooding'),
                q('Khu B có nước thấp hơn mặt 15 cm (chưa quá 30 cm) và ngập 5 tháng (không quá 6 tháng), đạt cả hai điều kiện.', 'Zone B sits 15 cm below surface (within 30 cm) and floods 5 months (within 6 months), meeting both rules.'), true],
              [q('Khu D, vì chỉ ngập vừa phải 4 tháng nên đất chắc vẫn đủ ẩm', 'Zone D, as a moderate 4 flooded months surely keep soil damp'),
                q('Số tháng ngập ở khu D đạt mức cho phép, nhưng mực nước cuối mùa khô đã hạ sâu 60 cm, quá mốc 30 cm rồi.', 'Zone D’s flood time is fine, yet dry-season water dropped 60 cm below surface, past the 30 cm limit.')]
            ],
            q('Phải kiểm cả hai điều kiện cùng lúc. Khu A (90 cm) và D (60 cm) đều hạ nước quá 30 cm nên dễ cháy, còn khu C ngập 12 tháng làm tràm chết ngạt; chỉ khu B (15 cm, 5 tháng) đạt cả hai.',
              'Check both rules together. Zones A (90 cm) and D (60 cm) drop past 30 cm with high fire risk, while C floods 12 months and suffocates trees; only B (15 cm, 5 months) meets both.'),
            { svg: figP6, alt: q('Bảng bốn khu rừng giả sử: khu A thấp 90 cm và ngập 3 tháng; khu B thấp 15 cm và ngập 5 tháng; khu C cao 50 cm và ngập 12 tháng; khu D thấp 60 cm và ngập 4 tháng.', 'Table of four supposed forest zones: A 90 cm below, 3 months; B 15 cm below, 5 months; C 50 cm above, 12 months; D 60 cm below, 4 months.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống thực tế về trồng lại rừng tràm, đi tham quan mùa khô và giải thích cho bạn bè. Các tình huống đều là giả sử.',
          'Three real-world situations on replanting melaleuca, dry-season visits and explaining peat to a friend. All situations are made up.'),
        questions: [
          mc('b8um-a1', 'real-world',
            q('Giả sử vườn muốn trồng lại tràm trên một khoảnh đất than bùn đã cháy. Cách giữ nước nào giúp cây tràm non sống được mà lớp than bùn không khô cháy?',
              'Suppose park staff want to replant melaleuca on a burned peat patch. Which water plan helps saplings survive while keeping the peat from drying out and burning?'),
            [
              [q('Giữ nước ngập thật sâu quanh năm để bảo vệ cây non khỏi mọi đám cháy', 'Keep very deep water all year to shield saplings from any fire'),
                q('Cây tràm non còn thấp; nếu ngập sâu quanh năm thì ngọn và rễ cây non có sống nổi không?', 'Young melaleuca saplings are short; can their shoots and roots survive deep water all year?')],
              [q('Tháo cạn hẳn nước suốt năm để mặt đất thật khô ráo cho dễ trồng cây', 'Drain all water year-round so dry ground makes planting easier'),
                q('Tháo cạn hẳn khiến lớp than bùn khô cong. Lúc đó khoảnh trồng mới sẽ dễ gặp nguy cơ gì?', 'Draining completely dries the peat out. What danger then threatens the newly planted patch?')],
              [q('Tháo cạn hết nước kênh rồi mỗi tuần tưới vài gáo nước lên mặt đất', 'Drain canals dry, then pour a few scoops of water weekly'),
                q('Vài gáo nước chỉ làm ướt thoáng bề mặt, có đủ giữ ẩm cho cả lớp than bùn dày bên dưới không?', 'A few scoops barely wet the surface; can that keep a thick peat layer damp underneath?')],
              [q('Cho ngập nông theo mùa mưa rồi hạ dần mùa khô nhưng giữ than bùn ẩm', 'Flood shallowly in rains, then lower gently keeping peat damp'),
                q('Giữ nhịp nước lên xuống theo mùa giúp rễ cây non thoáng để lớn mà lớp than bùn vẫn đủ ẩm tránh cháy.', 'Seasonal water levels let sapling roots breathe and grow while keeping peat damp enough against fire.'), true]
            ],
            q('Phục hồi rừng tràm trên đất than bùn cần chọn mức nước vừa theo mùa. Ngập nông mùa mưa rồi hạ dần mùa khô giúp cây non bén rễ khoẻ, đồng thời giữ lớp than bùn còn ẩm để khó bắt lửa.',
              'Restoring melaleuca on peat requires moderate seasonal water. Shallow rainy-season flooding followed by a gentle dry-season drop lets saplings root while keeping peat damp enough to resist fire.'),
            { svg: figA1, alt: q('Ba cây tràm non mới trồng trên lớp đất than bùn, bên phải là khung dấu hỏi giữ nước thế nào.', 'Three newly planted melaleuca saplings on peat ground, with a question mark box on the right asking how to manage water.') }),
          mc('b8um-a2', 'real-world',
            q('Giả sử lớp con đi tham quan rừng tràm giữa mùa khô. Một bạn định nhóm bếp nướng khoai trên khoảnh đất trống, bảo đất không có cây thì sao cháy được. Con chọn cách nào?',
              'Suppose your class visits a melaleuca forest in the dry season. A friend wants to light a fire on bare ground to roast sweet potatoes, saying bare soil cannot burn. What do you choose?'),
            [
              [q('Đồng ý nhóm một đống lửa thật nhỏ rồi nướng xong thật nhanh', 'Agree to light only a tiny fire and finish roasting quickly'),
                q('Chỉ một tàn than nhỏ rơi xuống lớp than bùn khô cũng đủ bén thành cháy ngầm khó dập.', 'Even a single glowing ember on dry peat can start a hard-to-extinguish underground fire.')],
              [q('Ngăn bạn ngay và báo người lớn vì đất than bùn cũng cháy được', 'Stop your friend and tell an adult since peat ground can burn'),
                q('Ở rừng tràm mùa khô, mặt đất trống vẫn là đất than bùn cháy được nên không được nhóm lửa.', 'In a dry melaleuca forest, bare ground is still burnable peat, so never light any fire.'), true],
              [q('Đào một hố sâu xuống dưới lớp đất trống rồi nhóm lửa trong hố', 'Dig a deep pit down into the bare soil and build the fire inside'),
                q('Đào sâu xuống đất rừng tràm là chạm thẳng vào lớp than bùn dày hơn ở dưới. Như vậy có an toàn hơn không?', 'Digging deeper in a melaleuca forest exposes even thicker peat below. Is that any safer?')],
              [q('Cứ nướng xong rồi đổ một chai nước lọc lên chỗ tro cho tắt hẳn', 'Go ahead, then pour a bottle of drinking water over the ashes'),
                q('Một chai nước chỉ làm ướt lớp mặt, còn than bùn bên dưới đã bén lửa thì vẫn có thể cháy âm ỉ tiếp.', 'One bottle only wets the surface; ignited peat below can still keep smoldering unseen.')]
            ],
            q('Khoảnh đất trống trong rừng tràm U Minh vẫn nằm trên lớp đất than bùn là chất cháy được. Mùa khô không mang lửa, không nhóm bếp trong rừng; nếu thấy ai định đốt lửa phải ngăn và báo ngay cho người lớn.',
              'Bare ground in U Minh melaleuca forest still sits on burnable peat. Never bring fire or light a stove in dry-season forests; stop anyone about to light a fire and tell an adult at once.'),
            { svg: figA2, alt: q('Khoảnh đất than bùn trống giữa rừng tràm mùa khô có cành khô và củ khoai chưa đốt, bên phải là khung dấu hỏi.', 'A bare dry peat clearing among melaleuca trees with unlit twigs and sweet potatoes, and a question mark box on the right.') }),
          {
            id: 'b8um-a3', type: 'open', kind: 'explain',
            prompt: q('Nghe con kể chuyện rừng tràm U Minh, một bạn cười bảo: “Đất mà cũng cháy được à, cậu bịa đấy!” Con giải thích cho bạn thế nào?',
              'Hearing about U Minh melaleuca forest, a friend laughs: “Ground that burns? You’re making that up!” How do you explain it to your friend?'),
            figure: { svg: figA3, alt: q('Bên trái là hàng cây tràm mọc trên lớp đất màu nâu đen dày, bên phải là khung dấu hỏi đất mà cũng cháy được.', 'Left: melaleuca trees on a thick dark brown ground layer; right: a question mark box asking whether ground can burn.') },
            points: [
              q('Nói rõ đất than bùn là xác lá, cành, rễ cây chưa mục hết nên khi khô vẫn cháy được.', 'Explain that peat is partly rotted leaves, twigs and roots, so when dry it can burn.'),
              q('Giải thích vì lá chìm nước lặng rất ít oxygen nên nấm, vi khuẩn làm mục rất chậm.', 'Explain that still water has little oxygen, so fungi and bacteria break leaves slowly.'),
              q('Nhắc rằng lửa than bùn cháy âm ỉ ngầm, khó dập, cần giữ mực nước vừa theo mùa.', 'Add that peat fires smolder underground, are hard to stop, and need seasonal water.')
            ],
            model: q('Thật đấy cậu, không bịa đâu. Đất ở rừng tràm U Minh là đất than bùn, tạo từ lá, cành, rễ cây chìm dưới nước lặng rất ít oxygen nên mục rất chậm, dồn lại nhiều năm. Khi khô nó vẫn cháy được, lại cháy âm ỉ ngầm khó dập, nên rừng phải giữ nước vừa theo mùa.',
              'It’s real, not made up. The ground in U Minh melaleuca forest is peat, built over many years from fallen leaves, twigs and roots that rotted very slowly in low-oxygen still water. Once dry it can smolder underground and is hard to put out, so seasonal water matters.'),
            explain: q('Đất than bùn cháy được vì bản chất là xác thực vật chưa phân giải hết tích tụ lâu năm trong nước lặng ít oxygen. Khi khô, nó cháy âm ỉ ngầm và mất rất lâu mới hình thành lại, nên giữ nước vừa theo mùa rất quan trọng.',
              'Peat can burn because it consists of partly rotted plant remains built up over years in low-oxygen still water. When dry it smolders underground and takes very long to regrow, making seasonal water vital.')
          }
        ],
        mission: q('Không dùng lửa. Chuẩn bị hai cốc nhựa trong, mỗi cốc vài chiếc lá rụng như nhau: cốc 1 đặt lá trên đất vườn ẩm, cốc 2 cho lá chìm hẳn trong nước. Đậy hờ, để chỗ mát, xem và chụp ảnh mỗi tuần một lần trong 4 tuần, rồi viết một câu xem lá bên nào đổi nhiều hơn. Không nếm, không ngửi sát, rửa tay sau khi xem; đổ nước đi ngay nếu thấy có bọ gậy.',
          'Do not use fire. Take two clear plastic cups with a few matching fallen leaves in each: put leaves on damp garden soil in cup 1, and fully underwater in cup 2. Cover loosely in a cool spot, check and photograph once a week for 4 weeks, then write one sentence on which leaves changed more. Never taste or sniff closely, wash hands after checking, and pour out the water if mosquito larvae appear.')
      },
      review: {
        cards: [
          { id: 'b8um-r1', front: q('Đất than bùn ở rừng tràm U Minh là gì và hình thành như thế nào?', 'What is the peat soil in U Minh melaleuca forest and how does it form?'),
            back: q('Than bùn là lá, cành, rễ cây chết chưa mục hết dồn lại nhiều năm, nâu đen, xốp và cháy được. Lá chìm trong nước lặng rất ít oxygen nên nấm và vi khuẩn phân giải rất chậm, lớp than bùn dày dần và giữ lại carbon.', 'Peat is dark brown, spongy, burnable soil made of dead leaves, twigs and roots built up over years. In low-oxygen still water, fungi and bacteria break litter down very slowly, so peat thickens and stores carbon.') },
          { id: 'b8um-r2', front: q('Chuyện gì xảy ra khi mực nước rút sâu làm lớp than bùn trên mặt bị khô?', 'What happens when groundwater drops deep and the top peat layer dries out?'),
            back: q('Không khí lọt vào làm than bùn mục nhanh hơn nên mặt đất lún dần. Đồng thời lớp than bùn khô rất dễ bắt lửa và cháy âm ỉ ngầm nhiều ngày, nhiều tuần, khó thấy, khó dập, mưa xong vẫn có thể cháy lại.', 'Air enters so peat decays faster and the ground sinks. Dry peat also catches fire easily and smolders unseen underground for days or weeks; it is hard to put out and can flare up again after rain.') },
          { id: 'b8um-r3', front: q('Vì sao giữ nước thật sâu quanh năm sau trận cháy 2002 lại làm hại rừng tràm?', 'Why did holding very deep water all year after the 2002 fire harm the melaleuca forest?'),
            back: q('Nước sâu ngăn được cháy, nhưng rễ cây tràm cũng cần oxygen và chỉ chịu được ngập theo mùa. Ngập sâu mãi khiến tràm chết dần, cây non không mọc được, bèo phủ kín, cá và chim nước giảm đi.', 'Deep water stopped fires, yet melaleuca roots need oxygen and tolerate only seasonal flooding. Permanent deep water killed trees, stopped saplings, spread floating weeds, and reduced fish and waterbirds.') },
          { id: 'b8um-r4', front: q('Vườn quốc gia U Minh Thượng đã điều chỉnh mực nước thế nào từ năm 2010 và kết quả ra sao?', 'How has U Minh Thuong National Park managed water since 2010, and what happened?'),
            back: q('Từ năm 2010, vườn cho nước lên xuống theo mùa: mùa mưa ngập vừa, mùa khô hạ dần nhưng vẫn giữ than bùn ẩm. Nhờ vậy rừng phục hồi và tới năm 2013 số chim nước trong sân chim tăng 33% so với năm 2009.', 'Since 2010 the park has followed seasonal levels: moderate rainy-season flooding and a gradual dry-season drop keeping peat damp. The forest recovered, and by 2013 waterbirds in the colony rose 33% over 2009.') },
          { id: 'b8um-r5', front: q('Khi vào rừng tràm mùa khô hoặc thấy mặt đất bốc khói, cần nhớ quy tắc an toàn nào?', 'What safety rules matter in a dry-season melaleuca forest or when you see ground smoking?'),
            back: q('Không mang lửa vào rừng mùa khô. Nếu thấy mặt đất bốc khói, không bước lên vì bên dưới có thể đang cháy rỗng; lùi ra xa, báo ngay cho người lớn, kiểm lâm và gọi 114.', 'Never bring fire into dry-season forests. If ground is smoking, never step on it as it may be burning hollow below; step far back, alert adults or rangers and call 114.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
