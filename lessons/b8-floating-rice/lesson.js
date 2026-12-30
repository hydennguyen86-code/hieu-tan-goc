/* Lesson: b8-floating-rice — Nước dâng tới đâu, sao lúa nổi vươn tới đó? / How does floating rice keep up with rising floods?:
 * khí oxygen và carbon dioxide khuếch tán trong nước chậm hơn trong không khí khoảng 10 000 lần và ánh sáng giảm mạnh;
 * phần lớn lúa thường ngập kín quá khoảng một tuần thì chết hoặc ít hạt; lúa mùa nổi ở An Giang, Đồng Tháp bám rễ
 * trong đất và kéo dài đốt thân tới 3–4 m để giữ lá ngọn trên mặt nước; khí ethylene do cây tạo ra bị nước cản nên
 * tích lại trong thân làm dấu hiệu báo đốt non vươn lên; thân, lá, rễ có đường rỗng như ống thở dẫn khí từ lá ngọn
 * xuống phần ngập; so tốc độ nước dâng với tốc độ vươn (tối đa khoảng 20–25 cm/ngày); khi lũ rút thân nằm rạp rồi
 * ngọn ngóc lên trổ bông; đối chiếu với giống mang gene Sub1 ngừng lớn chờ nước rút ở lũ ngắn ngày; lợi ích sinh thái
 * (ít phân thuốc, chỗ trú cá đồng, giữ rạ dày phủ đất trồng khoai mì, kiệu), năng suất thấp hơn nên diện tích giảm,
 * bảo tồn nguồn gen và an toàn mùa nước nổi (bài mở rộng phần Môi trường và các nhân tố sinh thái, KHTN 8).
 *
 * Kĩ năng đo:
 * - b8-fr-why: b8fr-c1 b8fr-p1 b8fr-p2 b8fr-p3 b8fr-a1
 * - b8-fr-act: b8fr-c2 b8fr-p4 b8fr-p5 b8fr-p6 b8fr-a2 b8fr-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-27; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Ashikari và cộng sự 2025, https://pmc.ncbi.nlm.nih.gov/articles/PMC11878773/ [trích]:
 *   thân, lá, rễ lúa có đường rỗng chứa khí nối phần trên mặt nước với phần ngập; lúa thường không sống qua một tuần
 *   ngập kín; lúa nổi vươn đốt thân tới 20–25 cm mỗi ngày, lũ sâu tới 5 m; ethylene tích lại do nước cản khí thoát ra
 *   và kích thích đốt vươn; giống mang gene Sub1 hạn chế vươn, chờ nước rút, hợp với lũ ngắn ngày.
 * - Hattori và cộng sự 2009, Nature, https://www.nature.com/articles/nature08258 [trích]:
 *   đốt thân rỗng làm việc như ống thở, giúp cây khỏi chết ngạt; đưa vài đoạn gene của lúa nổi vào lúa thường thì
 *   lúa thường cũng vươn được.
 * - Fukao, Bailey-Serres 2008, PNAS, https://www.pnas.org/doi/10.1073/pnas.0807821105 [trích]:
 *   trong nước oxygen và carbon dioxide khuếch tán chậm hơn khoảng 10 000 lần, ánh sáng cũng ít hơn.
 * - Báo An Giang 13/02/2024, https://baoangiang.com.vn/hoi-sinh-cay-lua-mua-noi-a387611.html [trích]:
 *   sạ khoảng tháng 5 âm lịch, nảy mầm nhờ nước mưa; nước dâng tới đâu cây vươn lóng tới đó, thân dài 3–4 m;
 *   lũ rút thân nằm rạp rồi trổ bông; khoảng 6 tháng thu hoạch; giữ gốc rạ dày để trồng rẫy; cá đồng vào trú;
 *   hầu như không cần phân, thuốc.
 * - Thanh Niên 08/03/2015, https://thanhnien.vn/lua-mua-noi-song-lai-185453106.htm [trích]:
 *   khi lũ về cây khoảng 2 tháng tuổi; nước phải lên từ từ, lũ về trễ mà lên nhanh thì cây không kịp thích nghi;
 *   chịu sâu tối đa khoảng 4 m; năng suất 2,5–3 tấn/ha.
 * - Nhân Dân 01/11/2024, https://nhandan.vn/luu-giu-nguon-gien-lua-mua-noi-post842568.html [trích]:
 *   An Giang trước đây có hơn 300 000 ha, vụ 2024–2025 xã Vĩnh Phước còn 66 ha; cá tôm vào trú; lũ thất thường ảnh hưởng tới lúa mùa nổi.
 *
 * Quy ước số liệu: hai chậu ở b8fr-c1, cánh đồng ở b8fr-c2, vùng đê bao ở b8fr-p3, bài tính 100 cm / 64 cm / 14 cm / 8 cm ở b8fr-p4,
 * bảng bốn ruộng ở b8fr-p6, các bộ tốc độ và tình huống trong trò chơi và bài tập đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-floating-rice/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, waterBox = D.waterBox, ricePlant = D.ricePlant,
    fish = D.fish, sun = D.sun, rainCloud = D.rainCloud, bubble = D.bubble,
    checkMark = D.checkMark, crossMark = D.crossMark;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', SKY = '#e0f2fe', WATER = '#bae6fd', MUD = '#a67c52', DARKMUD = '#7c5332',
    AMBER = '#d97706', SLATE = '#64748b', PURPLE = '#7c3aed', STEM = '#16a34a', GRAIN = '#eab308';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (km²|km|ha|tấn\/ha|tấn|kg|m|cm\/ngày|cm|ngày|tuần|tháng|năm|lần|chậu|ruộng)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (km²|km|ha|tonnes\/ha|t\/ha|kg|m|cm\/day|cm|days?|weeks?|months?|years?|times)(?![a-z²³])/g, '$1\u00a0$2');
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
  function grainSack(x, y, w, h) {
    return rect(x - w / 2, y - h, w, h, '#fde68a', AMBER, 1.8, 6) +
      path('M' + (x - w * 0.35) + ',' + (y - h + 6) + ' H' + (x + w * 0.35), AMBER, 2, ' stroke-linecap="round"');
  }

  /* ---------- hook figure: deep floodwater + floating rice still above surface -> ? ---------- */
  var figHook = card(
    waterBox(16, 22, 168, 144, 54, 140) +
    ricePlant(100, 140, 30, { nodes: 4 }) +
    go(190, 94, 224, 94, SURF, 5) +
    rect(232, 28, 150, 132, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(307, 110, '?', RED, 40) +
    lab(100, 200, 'lũ ngập sâu', 'deep flood', INK) +
    lab(300, 200, 'vì sao sống?', 'how alive?', BLUE),
    236
  );

  /* ---------- learning part 1: slow gas in water, ordinary rice dies, floating rice stretches, ethylene + snorkel ---------- */
  var figGasSlow = card(
    rect(16, 22, 168, 148, '#f0fdf4', GREEN, 2, 10) +
    sun(46, 48, 8) +
    go(46, 98, 154, 98, GREEN, 4.5) +
    go(46, 132, 154, 132, BLUE, 4.5) +
    bubble(78, 76, 4) + bubble(112, 72, 4) + bubble(142, 80, 4) +
    path('M200,16 V174', '#cbd5e1', 2) +
    waterBox(216, 22, 168, 148, 42, 152) +
    go(256, 102, 288, 102, RED, 4) +
    bubble(248, 80, 3.5) + bubble(260, 124, 3.5) + bubble(244, 134, 3.5) +
    path('M334,30 L322,68 M354,30 L344,64', AMBER, 1.8, ' stroke-dasharray="4 4"') +
    lab(100, 212, 'khí đi nhanh', 'fast in air', GREEN) +
    lab(300, 212, 'nước rất chậm', 'slow in water', RED),
    252
  );

  var figOrdinary = card(
    waterBox(16, 22, 368, 148, 46, 146) +
    ricePlant(128, 146, 86, { nodes: 2, wilted: true }) +
    ricePlant(244, 146, 90, { nodes: 2, wilted: true }) +
    crossMark(346, 82, 10) +
    lab(200, 212, 'lúa thường ngập kín chết', 'submerged rice soon dies', RED),
    252
  );

  var figStretch = card(
    waterBox(16, 22, 168, 148, 116, 148) +
    ricePlant(100, 148, 78, { nodes: 2 }) +
    path('M200,16 V174', '#cbd5e1', 2) +
    waterBox(216, 22, 168, 148, 56, 148) +
    ricePlant(300, 148, 30, { nodes: 5 }) +
    go(354, 126, 354, 62, GREEN, 4.5) +
    lab(100, 212, 'nước còn cạn', 'shallow water', BLUE) +
    lab(300, 212, 'đốt thân vươn', 'stem stretches', GREEN),
    252
  );

  var figEthyleneSnorkel = card(
    waterBox(16, 22, 368, 148, 66, 148) +
    ricePlant(112, 148, 36, { nodes: 3, hollow: true }) +
    dot(112, 92, 3.2, PURPLE) + dot(110, 108, 3.2, PURPLE) + dot(114, 124, 3.2, PURPLE) +
    go(152, 128, 152, 74, PURPLE, 4.5) +
    path('M200,26 V164', '#cbd5e1', 2) +
    ricePlant(278, 148, 34, { nodes: 3, hollow: true }) +
    go(322, 54, 322, 134, BLUE, 4.5) +
    bubble(338, 78, 3.5) + bubble(338, 106, 3.5) + bubble(338, 132, 3.5) +
    lab(100, 212, 'ethylene kẹt', 'ethylene traps', PURPLE) +
    lab(300, 212, 'đường rỗng', 'hollow tubes', BLUE),
    252
  );

  /* ---------- learning part 2: flood pace, post-flood lodging, Sub1 pause, wild fish & stubble mulch ---------- */
  var figPace = card(
    waterBox(16, 22, 168, 148, 74, 148) +
    ricePlant(100, 148, 38, { nodes: 4 }) +
    go(44, 126, 44, 92, BLUE, 4) +
    go(156, 126, 156, 66, GREEN, 4.5) +
    checkMark(162, 42) +
    path('M200,16 V174', '#cbd5e1', 2) +
    waterBox(216, 22, 168, 148, 46, 148) +
    ricePlant(300, 148, 82, { nodes: 2, wilted: true }) +
    go(244, 130, 244, 56, RED, 4.5) +
    go(356, 130, 356, 100, GREEN, 4) +
    crossMark(362, 42, 8) +
    lab(100, 212, 'lên êm: kịp', 'slow: keeps up', GREEN) +
    lab(300, 212, 'lên vọt: chìm', 'surge: sinks', RED),
    252
  );

  var figRecede = card(
    rect(16, 22, 368, 148, SKY, LINE, 2, 10) +
    sun(56, 52, 9) +
    rect(18, 138, 364, 30, MUD, null, 0, 6) +
    path('M18,138 H382', DARKMUD, 2) +
    path('M68,138 H186 Q216,138 228,84', STEM, 4.5, ' stroke-linecap="round"') +
    path('M98,138 H234 Q264,138 278,86', STEM, 4.5, ' stroke-linecap="round"') +
    path('M136,138 H282 Q312,138 326,88', STEM, 4.5, ' stroke-linecap="round"') +
    path('M228,84 Q244,72 256,88 M278,86 Q294,74 306,90 M326,88 Q342,76 354,92', GRAIN, 3.6, ' stroke-linecap="round"') +
    dot(244, 80, 3.2, GRAIN) + dot(252, 86, 3.2, GRAIN) +
    dot(294, 82, 3.2, GRAIN) + dot(302, 88, 3.2, GRAIN) +
    dot(342, 84, 3.2, GRAIN) + dot(350, 90, 3.2, GRAIN) +
    lab(200, 212, 'lũ rút: nằm rạp, trổ bông', 'drains: lies flat, heads', AMBER),
    252
  );

  var figSub1 = card(
    waterBox(16, 22, 168, 148, 56, 148) +
    ricePlant(100, 148, 104, { nodes: 1 }) +
    path('M152,36 V50 M162,36 V50', BLUE, 3.6, ' stroke-linecap="round"') +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, SKY, LINE, 2, 10) +
    sun(248, 48, 8) +
    rect(218, 144, 164, 24, MUD, null, 0, 6) +
    path('M218,144 H382', DARKMUD, 2) +
    ricePlant(300, 144, 68, { nodes: 3 }) +
    checkMark(358, 44) +
    lab(100, 212, 'ngập: giữ sức', 'flood: pauses', BLUE) +
    lab(300, 212, 'rút: mọc tiếp', 'drains: grows', GREEN),
    252
  );

  var figEcoValue = card(
    waterBox(16, 22, 168, 148, 64, 148) +
    ricePlant(76, 148, 34, { nodes: 3 }) +
    ricePlant(136, 148, 36, { nodes: 3 }) +
    fish(54, 114, 0.9, false) +
    fish(112, 126, 0.9, true) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, SKY, LINE, 2, 10) +
    sun(248, 48, 8) +
    rect(218, 138, 164, 30, MUD, null, 0, 6) +
    rect(218, 126, 164, 13, '#eab308', AMBER, 1.4, 3) +
    path('M258,126 V92 M258,104 L244,92 M258,104 L272,92 M306,126 V86 M306,100 L292,88 M306,100 L320,88 M352,126 V94 M352,106 L340,94 M352,106 L364,94', GREEN, 3, ' stroke-linecap="round"') +
    lab(100, 212, 'cá đồng trú', 'wild fish stay', BLUE) +
    lab(300, 212, 'rạ phủ đất', 'stubble mulch', AMBER),
    252
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    waterBox(16, 18, 168, 108, 54, 108) +
    ricePlant(100, 108, 28, { nodes: 3, hollow: true }) +
    go(148, 38, 148, 96, BLUE, 4) +
    waterBox(216, 18, 168, 108, 60, 108) +
    ricePlant(274, 108, 30, { nodes: 3 }) +
    fish(336, 86, 0.95, true) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(100, 168, 'ethylene báo', 'ethylene cues', PURPLE) +
    lab(300, 168, 'đốt vươn kịp', 'stems stretch', GREEN) +
    lab(100, 228, 'thân dẫn khí', 'hollow air tube', BLUE) +
    lab(300, 228, 'hợp từng lũ', 'match flood', AMBER),
    274
  );

  /* ---------- question figures (NO answers shown!) ---------- */
  var figC1 = card(
    waterBox(16, 22, 168, 148, 68, 140) +
    rect(72, 134, 56, 30, '#c27834', LINE, 1.6, 4) +
    ricePlant(100, 136, 34, { nodes: 3 }) +
    path('M200,16 V174', '#cbd5e1', 2) +
    waterBox(216, 22, 168, 148, 52, 140) +
    rect(272, 134, 56, 30, '#c27834', LINE, 1.6, 4) +
    ricePlant(300, 136, 78, { nodes: 2, wilted: true }) +
    rect(322, 28, 54, 42, '#f8fafc', SLATE, 2, 8, ' stroke-dasharray="5 3"') +
    same(349, 58, '?', RED, 28) +
    lab(100, 208, 'chậu A: khoẻ', 'pot A: thrives', GREEN) +
    lab(300, 208, 'chậu B: yếu?', 'pot B: why?', RED),
    248
  );

  var figC2 = card(
    waterBox(16, 22, 202, 148, 50, 148) +
    go(56, 128, 56, 72, BLUE, 4.5) +
    path('M178,52 V146 M172,52 H184 M172,146 H184', LINE, 2.2) +
    rect(236, 34, 146, 124, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(309, 110, '?', RED, 38) +
    lab(200, 208, 'lên êm, sâu 3 m, dài', 'slow, 3 m deep, long', BLUE),
    248
  );

  var figP1 = card(
    waterBox(18, 22, 200, 148, 66, 144) +
    sun(48, 42, 7) +
    ricePlant(114, 144, 34, { nodes: 3, hollow: true }) +
    go(156, 54, 156, 134, BLUE, 4.5) +
    bubble(174, 78, 3.5) + bubble(174, 104, 3.5) + bubble(174, 130, 3.5) +
    rect(238, 34, 144, 124, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(310, 110, '?', RED, 38) +
    lab(200, 208, 'rễ ngập cần khí làm gì?', 'why do wet roots need O₂?', BLUE),
    248
  );

  var figP2 = card(
    waterBox(18, 22, 202, 144, 72, 142) +
    '<ellipse cx="76" cy="72" rx="22" ry="7" fill="#22c55e" stroke="' + GREEN + '" stroke-width="1.6"/>' +
    path('M68,79 L64,96 M76,79 L76,98 M84,79 L88,95', DARKMUD, 1.6, ' stroke-linecap="round"') +
    ricePlant(164, 142, 38, { nodes: 3 }) +
    rect(240, 36, 140, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(310, 108, '?', RED, 38) +
    lab(200, 204, 'trôi như bèo thật không?', 'drifts like duckweed?', RED),
    244
  );

  var figP3 = card(
    rect(18, 22, 202, 144, SKY, LINE, 2, 10) +
    rect(20, 62, 92, 86, WATER, null, 0, 2) +
    path('M20,62 Q44,57 66,62 Q88,67 112,62', SURF, 2.6) +
    fish(58, 98, 0.95, false) +
    dot(44, 126, 3, DARKMUD) + dot(68, 134, 3, DARKMUD) + dot(90, 124, 3, DARKMUD) +
    '<polygon points="108,150 118,44 134,44 144,150" fill="#94a3b8" stroke="' + LINE + '" stroke-width="2" stroke-linejoin="round"/>' +
    rect(20, 146, 198, 18, MUD, null, 0, 4) +
    path('M144,146 H218', DARKMUD, 2) +
    rect(240, 36, 140, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(310, 108, '?', RED, 38) +
    lab(200, 204, 'đê chặn lũ: ruộng mất gì?', 'dike blocks flood: lost?', BLUE),
    244
  );

  var figP4 = card(
    rect(6, 16, 188, 68, '#dcfce7', GREEN, 2, 10, ' class="p4-tile"') +
    lab(100, 46, 'cây 100 cm', 'plant 100 cm', GREEN) +
    rect(202, 16, 192, 68, '#e0f2fe', SURF, 2, 10, ' class="p4-tile"') +
    lab(298, 46, 'nước 64 cm', 'water 64 cm', BLUE) +
    rect(6, 100, 188, 68, '#ffedd5', AMBER, 2, 10, ' class="p4-tile"') +
    lab(100, 130, 'dâng 14/ngày', 'rise 14/day', AMBER) +
    rect(202, 100, 192, 68, '#fee2e2', RED, 2, 10, ' class="p4-tile"') +
    lab(298, 130, 'vươn 8/ngày', 'grow 8/day', RED) +
    lab(200, 206, 'chạm ngọn sau ? ngày', 'reaches tip in ? days', RED),
    246
  );

  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356];
    var s = path('M22,42 Q33,36 44,42 Q55,48 66,42 M22,52 Q33,46 44,52 Q55,58 66,52', SURF, 2.8, ' stroke-linecap="round"') +
      sun(342, 32, 6) +
      path('M356,56 V36 M356,42 L346,34 M356,42 L368,34', GREEN, 2.8, ' stroke-linecap="round"');
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 74, 54, 62, '#dbeafe', BLUE, 2.5, 10) + same(cx, 114, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 105, xs[i + 1] - 30, 105, LINE, 3.5);
    });
    return card(s, 176);
  })();

  var figP6 = (function () {
    /* Four supposed fields: [id, depthVi, depthEn, riseCmPerDay, days] */
    var rows = [
      ['A', '3,8', '3.8', '28', '110'],
      ['B', '1,5', '1.5', '12', '10'],
      ['C', '2,8', '2.8', '15', '105'],
      ['D', '2,4', '2.4', '22', '95']
    ];
    var s = lab(42, 30, 'Ruộng', 'Field', INK) +
      lab(136, 30, 'Sâu (m)', 'Depth', BLUE) +
      lab(248, 30, 'cm/ngày', 'cm/day', AMBER) +
      lab(352, 30, 'Ngày', 'Days', GREEN) +
      path('M10,64 H390', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 70 + 54 * i;
      if (i % 2 === 0) s += rect(10, y0, 380, 54, '#f1f5f9', null, 0, 6);
      s += same(42, y0 + 34, r[0], INK) +
        lab(136, y0 + 21, r[1], r[2], INK) +
        same(248, y0 + 34, r[3], INK) +
        same(352, y0 + 34, r[4], INK);
    });
    return card(s + lab(200, 314, 'ruộng nào hợp nhất?', 'which field fits best?', RED), 352);
  })();

  var figA1 = card(
    waterBox(18, 22, 202, 144, 44, 144) +
    ricePlant(96, 144, 98, { nodes: 1, wilted: true }) +
    ricePlant(144, 144, 102, { nodes: 1, wilted: true }) +
    go(46, 134, 46, 54, RED, 4.5) +
    go(192, 134, 192, 54, RED, 4.5) +
    rect(240, 36, 140, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(310, 108, '?', RED, 38) +
    lab(200, 204, 'sao lúa nổi vẫn bị thua?', 'why did flood rice fail?', RED),
    244
  );

  var figA2 = card(
    rect(18, 22, 202, 144, '#fefce8', LINE, 2, 10) +
    rect(46, 62, 62, 76, '#fde68a', AMBER, 2, 10) +
    rect(56, 48, 42, 16, '#cbd5e1', LINE, 1.8, 3) +
    dot(66, 86, 4, GRAIN, AMBER) + dot(82, 92, 4, GRAIN, AMBER) + dot(72, 108, 4, GRAIN, AMBER) + dot(88, 114, 4, GRAIN, AMBER) +
    waterBox(126, 58, 80, 88, 86, 132) +
    ricePlant(166, 132, 66, { nodes: 3 }) +
    rect(240, 36, 140, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(310, 108, '?', RED, 38) +
    lab(200, 204, 'trồng ít rồi, nên làm gì?', 'area shrunk: what to do?', BLUE),
    244
  );

  var figA3 = card(
    rect(16, 26, 164, 168, '#f1f5f9', SLATE, 2, 12) +
    waterBox(26, 36, 144, 108, 68, 130) +
    ricePlant(74, 130, 44, { nodes: 4 }) +
    fish(130, 104, 0.9, true) +
    grainSack(98, 184, 30, 28) +
    path('M186,110 H214 M200,82 V138', LINE, 3.5, ' stroke-linecap="round"') +
    dot(200, 110, 5, AMBER, LINE) +
    rect(220, 26, 164, 168, '#f1f5f9', SLATE, 2, 12) +
    rect(230, 36, 144, 108, SKY, LINE, 1.8, 8) +
    rect(232, 124, 140, 18, MUD, null, 0, 4) +
    ricePlant(274, 124, 78, { nodes: 2, panicle: true }) +
    ricePlant(330, 124, 78, { nodes: 2, panicle: true }) +
    grainSack(278, 184, 40, 36) + grainSack(328, 184, 40, 36),
    220
  );

  var altGasSlow = q('Bên trái: trong không khí có nắng sáng, khí khuếch tán nhanh. Bên phải: dưới nước ánh sáng yếu và khí khuếch tán rất chậm.',
    'On the left: in air with bright sunlight, gas moves quickly. On the right: underwater light is dim and gas diffuses very slowly.');
  var altStretch = q('Bên trái: nước còn cạn, cây lúa nổi còn thấp. Bên phải: nước lũ dâng sâu, các đốt thân lúa vươn dài theo nước nhưng rễ vẫn bám trong đất.',
    'On the left: shallow water and short floating rice. On the right: deep floodwater with stretched internodes while roots stay in soil.');
  var altEthylene = q('Bên trái: khí ethylene tích tụ trong phần thân ngập báo các đốt non vươn lên. Bên phải: đường rỗng trong thân dẫn khí từ lá ngọn xuống phần ngập và rễ.',
    'On the left: ethylene builds up in the submerged stem to cue elongation. On the right: hollow passages carry air from top leaves down to submerged parts and roots.');
  var altPace = q('Bên trái: nước lên êm, lúa nổi vươn kịp giữ lá trên mặt nước. Bên phải: nước dâng vọt quá nhanh làm lá ngọn bị chìm.',
    'On the left: gentle rise lets floating rice keep leaves above water. On the right: a sudden surge submerges the top leaves.');
  var altSub1 = q('Bên trái: gặp ngập ngắn ngày, giống mang gene Sub1 gần như ngừng lớn giữ chất dự trữ. Bên phải: nước rút thì cây mọc tiếp xanh tốt.',
    'On the left: in a short flood, Sub1 rice pauses growth to save reserves. On the right: once water drains, it resumes growing.');
  var altEcoValue = q('Bên trái: cá đồng bơi trú giữa ruộng lúa nổi. Bên phải: sau lũ, lớp rạ dày phủ mặt đất làm nền trồng cây rẫy.',
    'On the left: wild fish shelter among floating rice stems. On the right: after floods, thick stubble mulches dry-season crops.');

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
    id: 'b8-floating-rice',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng nhân tố sinh thái. Nước lũ dâng sâu, sao lúa mùa nổi vẫn sống?',
      'Ecological factors extension. Floods rise metres deep, yet how does floating rice stay alive?'),
    terms: [
      q('lúa mùa nổi', 'floating rice'),
      q('đốt thân (lóng)', 'stem internode'),
      q('khuếch tán khí', 'gas diffusion'),
      q('khí ethylene', 'ethylene gas'),
      q('mùa nước nổi', 'annual flood season')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Truyền Hình Đồng Tháp', verified: '2026-12-27', title: q('Những người phục dựng cây lúa mùa nổi', 'The people bringing back floating rice (Vietnamese)'), url: 'https://www.youtube.com/watch?v=1I4SczLfSyc' },
      { kind: 'video', lang: 'en', source: 'International Rice Research Institute', verified: '2026-12-27', title: q('Phim tua nhanh: giống lúa chịu ngập (tiếng Anh)', 'Time-lapse video shows flood-tolerant Scuba Rice'), url: 'https://www.youtube.com/watch?v=DJsNwYX1Nc0' }
    ],
    steps: {
      hook: {
        scenario: q('Ở vùng trũng An Giang, Đồng Tháp, mùa nước nổi có khi ngập sâu quá đầu người suốt nhiều tháng. Lúa thường ngập kín quá khoảng một tuần là yếu rồi chết. Vậy mà ruộng lúa mùa nổi vẫn xanh tốt rồi trổ bông.',
          'In low-lying parts of An Giang and Dong Thap, annual floods can rise well over a person’s head for months. Ordinary rice dies after about a week completely underwater, yet floating rice stays green and bears grain.'),
        prompt: q('Theo con, lúa mùa nổi sống qua mùa lũ sâu bằng cách nào?',
          'How do you think floating rice survives such deep floods?'),
        figure: { svg: figHook, alt: q('Bên trái là cây lúa mùa nổi bám rễ trong đất dưới lớp nước lũ rất sâu, mấy lá ngọn nhô lên mặt nước. Mũi tên chỉ sang khung dấu hỏi.',
          'On the left is a floating rice plant rooted in deep floodwater with its top leaves above the surface. An arrow points to a question mark box.') },
        options: [
          { text: q('Rễ lúa tự đứt khỏi bùn để cả bụi nổi trôi trên mặt nước lũ', 'Its roots snap free from mud so the whole clump drifts on water') },
          { text: q('Các đốt thân vươn dài theo nước giữ lá ngọn trên mặt nước', 'Its stem stretches with water to keep top leaves above') },
          { text: q('Cây lúa ngủ yên dưới đáy nước sâu nhiều tháng chờ khi lũ rút hết', 'The plant sleeps underwater for months until the flood drains away') }
        ],
        answer: 1,
        reveal: q('Lúa mùa nổi vẫn bám rễ dưới đất, nhưng các đốt thân vươn dài theo con nước để giữ lá ngọn trên mặt nước. Vì sao cây ngập kín lại dễ chết, và dấu hiệu nào báo cho thân lúa biết lúc cần vươn lên?',
          'Floating rice keeps its roots in soil while stretching its stem with the flood so top leaves stay above water. Why does full submergence kill ordinary rice, and what signals the stem to lengthen?')
      },
      explore: {
        intro: q('Mọi con số về tốc độ nước dâng, tốc độ vươn và các mẫu ruộng dưới đây đều là giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All flood speeds, growth rates and field cases below are made up. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'b8-floating-rice/lab',
        tasks: [
          { id: 'b8fr-t1', auto: true, text: q('Mở Lá ngọn ra sao? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How do the top leaves fare? Get 4 cases right on the first guess.') },
          { id: 'b8fr-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'b8fr-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao muốn biết lá ngọn có bị chìm không, con phải so cả tốc độ nước dâng lẫn tốc độ cây vươn?', 'Answer for yourself, then tick: why must you compare both flood rise speed and plant growth speed to tell if top leaves sink?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao cây ngập kín dễ chết và lúa nổi thoát ngạt thế nào?', 'Why submerged plants suffocate and how floating rice escapes'),
            items: [
              { svg: figGasSlow, alt: altGasSlow,
                text: q('Khí oxygen và carbon dioxide khuếch tán trong nước chậm hơn trong không khí khoảng 10 000 lần; ánh sáng cũng giảm.', 'In water, oxygen and carbon dioxide diffuse roughly 10,000 times slower than in air, and sunlight fades too.') },
              { svg: figOrdinary, alt: q('Hai bụi lúa thường bị nước lũ ngập kín cả ngọn, lá ngả vàng héo cùng dấu gạch chéo đỏ.', 'Two ordinary rice clumps completely underwater, yellowing and wilting beside a red cross.'),
                text: q('Phần lớn lúa thường ngập kín quá một tuần dễ thiếu khí hô hấp, quang hợp rồi chết hoặc ít hạt.', 'Most ordinary rice submerged over a week lacks gas for respiration and photosynthesis, dying or yielding little.') },
              { svg: figStretch, alt: altStretch,
                text: q('Lúa mùa nổi ở An Giang, Đồng Tháp bám rễ dưới đất, kéo dài đốt thân theo mực nước đang lên.', 'Floating rice in An Giang and Dong Thap keeps roots in soil and stretches its stem internodes as water rises.') },
              { svg: figEthyleneSnorkel, alt: altEthylene,
                text: q('Nước giữ ethylene tích trong thân, báo đốt non vươn lên; thân, lá, rễ có đường rỗng thông nhau.', 'Water traps ethylene inside the stem to cue elongation, while hollow tubes link the leaves, stem and roots.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Cây lúa nổi biết trước năm nay lũ sâu mấy mét để mọc sẵn? Không. Cây chỉ vươn từng đốt khi nước thực sự dâng phủ lên thân.', 'Does floating rice predict how deep this year’s flood will be? No. It elongates only after floodwater actually covers its stem.') },
          {
            type: 'check',
            question: mc('b8fr-c1', 'explain',
              q('Giả sử hai chậu lúa nổi đều ngập gốc, chậu A còn lá ngọn ló lên, chậu B ngập kín. Sau 2 tuần chậu A khoẻ, chậu B yếu hẳn. Vì sao?',
                'Suppose two flooded floating-rice pots have submerged roots: pot A keeps top leaves above water, pot B is fully under. After 2 weeks pot A thrives while pot B weakens. Why?'),
              [
                [q('Chậu B uống quá nhiều nước vào thân nên rễ bị nứt hỏng', 'Pot B drank too much water through its stem and damaged its roots'),
                  q('Rễ của cả hai chậu đều nằm ngập trong nước suốt 2 tuần. Điểm khác nhau duy nhất giữa hai chậu là gì?', 'Both pots kept their roots under water for 2 weeks. What was the only real difference between them?')],
                [q('Rễ chậu A tự tách khỏi đất nổi lên mặt nước nên hút được khí', 'Pot A lifted its roots off the soil to float and breathe air'),
                  q('Đề cho biết gốc và rễ cả hai chậu đều nằm ngập. Bộ phận nào của chậu A mới nhô lên mặt nước?', 'The prompt says both pots had submerged bases. Which part of pot A stayed above the water?')],
                [q('Lá ngọn ló trên mặt nước nhận sáng, đưa khí xuống phần ngập', 'Top leaves above water get light and send air to submerged parts'),
                  q('Nhờ mấy lá ngọn tiếp xúc không khí và nắng, khí theo thân rỗng xuống nuôi phần ngập và rễ.', 'With top leaves in air and light, gas travels down the hollow stem to nourish submerged parts and roots.'), true]
              ],
              q('Cả hai chậu đều ngập gốc như nhau, chỉ khác ở chỗ lá ngọn có ló khỏi mặt nước hay không. Nhờ lá ngọn trên mặt nước nhận ánh sáng và dẫn khí qua thân rỗng xuống rễ, chậu A vẫn sống khoẻ.',
                'Both pots had submerged roots, differing only in whether top leaves stayed above water. Pot A’s exposed leaves receive sunlight and pass air down hollow tubes to the submerged stem and roots.'),
              { svg: figC1, alt: q('Chậu A ngập gốc nhưng lá ngọn xanh ló trên mặt nước. Chậu B bị ngập kín cả ngọn nên vàng yếu, có dấu hỏi.', 'Pot A has submerged roots with green top leaves above water. Pot B is completely submerged and yellowing, with a question mark.') })
          },
          {
            type: 'chain',
            title: q('Mỗi kiểu lũ hợp một giống lúa và giá trị của ruộng lúa nổi', 'Matching varieties to floods and value of floating-rice fields'),
            items: [
              { svg: figPace, alt: altPace,
                text: q('Nước lên từ từ thì lúa nổi theo kịp, vươn tới 20–25 cm mỗi ngày; lên quá nhanh cây sẽ chìm.', 'When water rises slowly, floating rice keeps up at 20–25 cm per day; a sudden surge submerges it.') },
              { svg: figRecede, alt: q('Mặt trời chiếu xuống đồng đã rút nước, thân lúa nổi dài nằm rạp trên đất còn đầu ngọn ngóc lên trổ bông vàng.', 'Under sunlight on drained soil, long floating-rice stems lie flat while their tips curve upward bearing golden grain.'),
                text: q('Khi lũ rút, thân lúa nằm rạp trên đất rồi ngọn ngóc lên trổ bông, thu hoạch sau khoảng 6 tháng.', 'As floods recede, long stems lie flat on the mud and tips curve up to head, harvested after about 6 months.') },
              { svg: figSub1, alt: altSub1,
                text: q('Giống mang gene Sub1 lại chọn cách ngược: ngập ngắn ngày thì gần như ngừng lớn, giữ chất chờ nước rút.', 'Sub1 rice uses the opposite plan: in brief floods it pauses growth, saving reserves until water drains.') },
              { svg: figEcoValue, alt: altEcoValue,
                text: q('Ruộng lúa nổi ít phân thuốc, làm chỗ trú cho cá đồng; sau lũ rạ phủ đất trồng khoai mì, kiệu.', 'Floating-rice fields use few chemicals and shelter wild fish; thick stubble later mulches cassava and shallots.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Gieo lúa thường rồi tập ngập dần thì cây cũng vươn như lúa nổi? Không. Khả năng vươn theo nước là đặc điểm di truyền của giống.', 'Can ordinary rice learn to stretch if flooded gradually? No. Rapid elongation is an inherited genetic trait of floating rice.') },
          {
            type: 'check',
            question: mc('b8fr-c2', 'real-world',
              q('Một cánh đồng trũng (giả sử) mỗi năm lũ lên từ từ, sâu 3 m và kéo dài bốn tháng. Bà con nên chọn giống lúa nào cho vụ lũ này?',
                'On a low-lying field (suppose), floods rise slowly each year to 3 m deep and last four months. Which rice variety should farmers pick for this flood season?'),
              [
                [q('Giống lúa mùa nổi vươn thân dài kịp theo mực nước lũ', 'Floating rice that stretches its stem with rising water'),
                  q('Lũ lên từ từ, sâu 3 m và ngập nhiều tháng đúng kiểu lũ hợp với giống lúa mùa nổi.', 'Slow floods reaching 3 m for months match the conditions floating rice handles best.'), true],
                [q('Giống lúa ngắn ngày thấp cây nhưng cho nhiều hạt hơn', 'Short-stem fast-maturing rice with higher grain yield'),
                  q('Lũ ngập sâu tới 3 m suốt nhiều tháng, giống lúa thấp cây có giữ được lá trên mặt nước không?', 'With 3 m of water lasting months, could a short-stem variety keep any leaves above water?')],
                [q('Giống ngừng lớn dưới nước để chờ nước lũ rút nhanh', 'A variety that pauses growth underwater for quick drainage'),
                  q('Giống giữ chất dự trữ chờ rút chỉ chịu được ngập ngắn ngày. Cánh đồng này ngập bao lâu?', 'Submergence-waiting rice only handles short floods. How long does this field stay flooded?')],
                [q('Gieo giống lúa nào cũng được miễn bón thêm nhiều phân', 'Plant any rice variety as long as you add extra fertilizer'),
                  q('Phân bón có thay thế được khí oxygen hay đặc điểm di truyền giúp đốt thân vươn dài không?', 'Can fertilizer replace oxygen or the inherited genes needed to stretch the stem?')]
              ],
              q('Mỗi cách chịu ngập chỉ hợp một kiểu lũ. Lũ sâu 3 m, lên êm và kéo dài bốn tháng hợp nhất với lúa mùa nổi; thân giống này có thể vươn dài 3–4 m để giữ lá trên mặt nước.',
                'Each strategy suits one flood pattern. A slow, 3 m deep flood lasting four months fits floating rice best; its stems can reach 3–4 m to keep leaves in the air.'),
              { svg: figC2, alt: q('Cánh đồng ngập nước sâu 3 m có mũi tên xanh chỉ nước lên êm, bên phải là khung dấu hỏi.', 'A 3 m deep flooded field with a gentle upward water arrow, plus a question mark box on the right.') })
          },
          { type: 'callout', kind: 'real', text: q('Lúa mùa nổi chịu sâu khoảng 4 m, năng suất 2,5–3 tấn/ha, thấp hơn lúa ngắn ngày nên diện tích ở An Giang giảm mạnh.', 'Floating rice handles up to about 4 m depth and yields 2.5–3 tonnes/ha. Lower yields shrank An Giang’s area sharply.') },
          { type: 'callout', kind: 'warning', text: q('Mùa nước nổi, con không tự ra đồng ngập hay bờ kênh trơn. Khi đi xuồng luôn có người lớn đi cùng và mặc áo phao cài chặt khoá.', 'In flood season, never go alone to flooded fields or slippery banks. Always ride boats with an adult and wear a buckled life jacket.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ nối khí ethylene báo đốt vươn, thân rỗng dẫn khí xuống phần ngập, cá đồng trú trong ruộng và chọn giống hợp từng kiểu lũ.', 'Diagram linking ethylene cues, hollow air tubes carrying gas down, wild fish sheltering in fields, and matching rice to floods.') },
        keyPoints: [
          { svg: figGasSlow, alt: altGasSlow, text: q('Khí đi rất chậm trong nước nên cây ngập kín dễ thiếu khí.', 'Gas diffuses very slowly in water, starving submerged plants of air.') },
          { svg: figEthyleneSnorkel, alt: altEthylene, text: q('Ethylene tích lại báo đốt vươn; thân rỗng dẫn khí xuống dưới.', 'Trapped ethylene cues stem growth; hollow paths carry air from top leaves.') },
          { svg: figSub1, alt: altSub1, text: q('Lũ sâu lên êm hợp lúa nổi; ngập ngắn hợp giống chờ rút.', 'Deep slow floods suit floating rice; short floods suit pausing varieties.') },
          { svg: figEcoValue, alt: altEcoValue, text: q('Ruộng lúa nổi ít phân thuốc, giữ cá đồng và rạ phủ đất.', 'Floating-rice fields use few sprays, shelter fish, and leave mulch stubble.') }
        ],
        links: [
          { lesson: 'b8-ecological-factors', note: q('Bài này mở rộng Môi trường và các nhân tố sinh thái: mực nước, tốc độ lũ và lượng khí đều giới hạn nơi sống của từng giống lúa.', 'Extends Ecological factors: water depth, flood pace and dissolved gas limit where each rice variety thrives.') },
          { lesson: 'b8-ecosystem', note: q('Ruộng lúa mùa nổi ít phân thuốc là hệ sinh thái giàu tương tác, nơi cá đồng vào trú và rạ phủ đất nuôi vụ rẫy sau lũ.', 'Low-input floating-rice fields form rich ecosystems where wild fish shelter and stubble supports dry crops.') },
          { lesson: 'b7-respiration', note: q('Ôn lại bài Hô hấp tế bào lớp 7 để nhớ cách tế bào thực vật dùng khí oxygen.', 'Review grade 7 Cellular respiration on how plant cells use oxygen.') }
        ]
      },
      practice: {
        questions: [
          mc('b8fr-p1', 'connect',
            q('Nối với bài Hô hấp tế bào lớp 7. Dù rễ và phần thân lúa nổi nằm ngập dưới nước, vì sao chúng vẫn cần khí oxygen dẫn từ lá ngọn xuống?',
              'Link to grade 7 Cellular respiration. Even though floating rice roots and lower stems stay submerged, why do they still need oxygen carried down from top leaves?'),
            [
              [q('Để tế bào rễ và thân ngập quang hợp tạo ra chất hữu cơ', 'So submerged root and stem cells can photosynthesise food'),
                q('Rễ nằm trong bùn tối và không có lục lạp. Tế bào rễ cần oxygen cho quá trình sống nào khác?', 'Roots sit in dark mud without chloroplasts. Which other life process needs oxygen?')],
              [q('Để tế bào sống hô hấp tạo năng lượng nuôi rễ và thân', 'So living cells can respire and release energy to stay alive'),
                q('Mọi tế bào sống ở rễ và thân đều cần oxygen để hô hấp tạo năng lượng duy trì sự sống.', 'Every living cell in roots and stems needs oxygen for respiration to release energy.'), true],
              [q('Để rễ chứa đầy khí đẩy cả bụi lúa tách bùn nổi lên mặt nước', 'So trapped gas pushes roots out of mud to float on top'),
                q('Rễ lúa nổi vẫn bám chặt dưới bùn suốt mùa lũ. Tế bào sống trong rễ dùng oxygen để làm gì?', 'Floating rice roots stay anchored in mud all season. What do living root cells use oxygen for?')]
            ],
            q('Như bài Hô hấp tế bào lớp 7, mọi tế bào sống đều cần oxygen phân giải chất hữu cơ tạo năng lượng. Vì khí khuếch tán rất chậm trong nước, phần ngập phải nhận khí dẫn từ lá ngọn xuống.',
              'As in grade 7 Cellular respiration, all living cells need oxygen to break down food for energy. Because gas moves very slowly in water, submerged tissues depend on air sent down from top leaves.'),
            { svg: figP1, alt: q('Cây lúa nổi dưới nước có nắng trên lá ngọn và mũi tên xanh dẫn bọt khí dọc thân rỗng xuống rễ, bên phải là dấu hỏi.', 'Floating rice in water with sun on top leaves and a blue arrow carrying air bubbles down the hollow stem to roots, plus a question mark.') }),
          mc('b8fr-p2', 'find-error',
            q('Minh bảo: “Lúa nổi trôi trên mặt nước như bèo nên nước lên bao nhiêu cũng không sao.” Minh nhầm ở đâu?',
              'Minh says: “Floating rice drifts on water like duckweed, so no matter how high or fast water rises, it is fine.” Where is Minh wrong?'),
            [
              [q('Lúa nổi chỉ sống ở ruộng khô, gặp nước ngập là chết ngay', 'Floating rice only lives on dry fields and dies once flooded'),
                q('Nếu gặp nước ngập là chết ngay thì vì sao bà con An Giang, Đồng Tháp trồng giống này vào mùa lũ?', 'If it died once flooded, why do farmers in An Giang and Dong Thap grow it in flood season?')],
              [q('Lúa nổi trôi tự do thật, chỉ khác là rễ dài hơn rễ bèo nhiều', 'Floating rice truly drifts freely, only with much longer roots'),
                q('Gốc và rễ của cây lúa mùa nổi lơ lửng trong nước hay vẫn bám cố định ở đâu?', 'Do floating rice roots drift freely in water, or stay anchored somewhere?')],
              [q('Lúa nổi không cần lá nhô trên nước nên ngập sâu mấy vẫn khoẻ', 'Floating rice needs no leaves above water so any depth works'),
                q('Khi toàn bộ lá ngọn bị ngập kín lâu ngày, cây lúa nổi có lấy đủ ánh sáng và khí không?', 'When all top leaves stay submerged for weeks, can floating rice get enough light and air?')],
              [q('Rễ lúa nổi bám đất, chỉ kịp vươn khi lũ lên từ từ tới khoảng 4 m', 'Its roots stay in soil and keep up only with slow floods up to 4 m'),
                q('Lúa nổi bám rễ dưới đất và chỉ theo kịp khi nước lên từ từ, sâu tối đa khoảng 4 m.', 'Its roots stay anchored in soil, and it only keeps up with slow floods up to about 4 m.'), true]
            ],
            q('Minh nhầm hai chỗ: lúa nổi không trôi như bèo mà rễ vẫn bám chặt trong đất, và cây chỉ vươn kịp khi nước dâng từ từ tới khoảng 4 m.',
              'Minh made two mistakes: floating rice stays rooted in soil rather than drifting like duckweed, and it only keeps up when water rises slowly up to about 4 m.'),
            { svg: figP2, alt: q('Bên trái là cụm bèo nổi trên mặt nước cạnh bụi lúa nổi bám rễ dưới bùn, bên phải là khung dấu hỏi.', 'On the left, duckweed floating on the surface beside floating rice rooted in mud; on the right is a question mark box.') }),
          mc('b8fr-p3', 'what-if',
            q('Giả sử xây đê bao khép kín chặn hết nước lũ vào một vùng ruộng lúa nổi cũ. Dù trồng được lúa ngắn ngày quanh năm, ruộng mất nguồn lợi tự nhiên nào?',
              'Suppose closed dikes completely block annual floodwater from an old floating-rice area. Though short-season rice grows year-round, what natural benefit does the field lose?'),
            [
              [q('Bớt lớp phù sa màu mỡ và nguồn cá đồng theo lũ vào ruộng', 'Less fertile silt and wild fish brought in with floodwater'),
                q('Đê khép kín ngăn nước lũ nên phù sa và cá đồng không còn tràn vào ruộng mỗi mùa nước nổi.', 'Closed dikes block floodwater, so fertile silt and wild fish no longer flow into the fields.'), true],
              [q('Mất sạch ánh nắng và khí oxygen trong không khí trên ruộng', 'Complete loss of sunlight and oxygen in the air above fields'),
                q('Đê bao chỉ chặn dòng nước lũ tràn vào chứ có che bầu trời hay hút hết không khí không?', 'Dikes only block floodwater—do they block the sky or remove air over the fields?')],
              [q('Đất ruộng không còn giữ được rễ của bất kì giống lúa nào', 'The soil can no longer anchor the roots of any rice variety'),
                q('Đề bài cho biết trong đê vẫn trồng được lúa ngắn ngày quanh năm. Vậy đất có mất khả năng bám rễ không?', 'The prompt says short-season rice grows year-round inside the dike. Did the soil stop holding roots?')],
              [q('Cây lúa trong đê không quang hợp được vì thiếu khí ethylene', 'Rice inside dikes cannot photosynthesise without ethylene gas'),
                q('Quang hợp cần ánh sáng, nước và chất khí nào? Khí ethylene có phải nguyên liệu quang hợp không?', 'Which gas does photosynthesis require? Is ethylene an input for photosynthesis?')]
            ],
            q('Khi đê bao chặn hoàn toàn nước lũ, người dân làm được nhiều vụ lúa ngắn ngày hơn nhưng đồng ruộng cũng mất đi lượng phù sa và cá đồng tự nhiên theo mùa nước nổi.',
              'Blocking floods lets farmers grow more short-season crops, yet the fields lose the fertile silt and wild fish carried in by annual floodwater.'),
            { svg: figP3, alt: q('Bức tường đê màu xám chặn nước lũ có cá và hạt phù sa ở bên trái khỏi tràn sang cánh đồng khô bên phải, kèm dấu hỏi.', 'A grey dike blocking floodwater with fish and silt on the left from reaching the dry field on the right, plus a question mark.') }),
          {
            id: 'b8fr-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử cây lúa nổi đang cao 100 cm, nước sâu 64 cm. Nước dâng 14 cm mỗi ngày, cây vươn 8 cm mỗi ngày. Sau mấy ngày mặt nước vừa chạm ngọn cây?',
              'Suppose a floating rice plant is 100 cm tall in 64 cm of water. Water rises 14 cm per day while the plant grows 8 cm per day. After how many days does water reach the tip?'),
            figure: { svg: figP4, alt: q('Bốn ô số liệu giả sử: cây 100 cm, nước 64 cm, dâng 14 cm mỗi ngày, vươn 8 cm mỗi ngày và câu hỏi chạm ngọn sau mấy ngày.', 'Four supposed values: plant 100 cm, water 64 cm, rise 14 cm/day, grow 8 cm/day, asking how many days until water catches the tip.') },
            answer: 6, tolerance: 0, unit: q('ngày', 'days'),
            commonErrors: [
              { value: 2.6, feedback: q('Hình như con chia khoảng hở ban đầu cho riêng tốc độ nước dâng. Trong mỗi ngày ấy, cây lúa có đứng yên không?', 'It looks like you divided the starting gap by water speed alone. Does the rice plant stand still each day?') },
              { value: 1.6, feedback: q('Hình như con cộng hai tốc độ lại. Cây vươn lên làm mặt nước chạm ngọn nhanh hơn hay chậm hơn?', 'It looks like you added the two speeds. Does stem growth make water reach the tip faster or slower?') },
              { value: 4.5, feedback: q('Hình như con chia khoảng hở ban đầu cho riêng tốc độ cây vươn. Mỗi ngày khoảng cách giữa mặt nước và ngọn thu hẹp mấy cm?', 'It looks like you divided the starting gap by plant growth alone. By how many cm does the gap shrink daily?') }
            ],
            wrongFeedback: q('Ban đầu ngọn cây cao hơn mặt nước bao nhiêu cm, và mỗi ngày khoảng hở ấy bị thu hẹp lại mấy cm?', 'How many cm above water does the tip start, and by how many cm does that gap narrow each day?'),
            hint: q('Cả nước lẫn ngọn cây đều cao thêm mỗi ngày. Nếu nước lên nhiều hơn cây vươn một chút thì khoảng cách giữa chúng đổi thế nào?', 'Both water and tip rise each day. When water rises slightly more than the plant grows, how does the gap between them change?'),
            explain: q('Ban đầu ngọn lúa cao hơn mặt nước 100 − 64 = 36 cm. Mỗi ngày khoảng hở thu hẹp 14 − 8 = 6 cm, nên sau 36 : 6 = 6 ngày mặt nước vừa chạm ngọn (cùng ở 148 cm).',
              'The tip starts 100 − 64 = 36 cm above water. Each day that gap shrinks by 14 − 8 = 6 cm, so water reaches the tip after 36 / 6 = 6 days (both at 148 cm).')
          },
          {
            id: 'b8fr-p5', type: 'order', kind: 'explain',
            prompt: q('Xếp năm bước sau theo đúng trình tự, từ lúc nước lũ dâng phủ thân lúa nổi tới khi phần ngập nhận được khí từ mặt nước.',
              'Put these five steps in the right order, from floodwater covering the floating rice stem until submerged parts receive air from above.'),
            figure: { svg: figP5, alt: q('Năm ô đánh số 1, 2, 3, 4, 5 nối bằng mũi tên, trên ô 1 có sóng nước và trên ô 5 có mặt trời cùng lá ngọn xanh.', 'Five boxes numbered 1, 2, 3, 4, 5 joined by arrows, with waves above box 1 and sun with green leaves above box 5.') },
            items: [
              { text: q('Nước lũ dâng lên, phủ kín các đốt thân đang non của cây lúa nổi', 'Rising floodwater covers the young stem internodes of the floating rice plant') },
              { text: q('Khí ethylene do cây tạo ra khó thoát ra nước nên tích dần trong thân', 'Ethylene made by the plant can hardly escape into water and builds up inside') },
              { text: q('Lượng ethylene tích tụ kích thích các đốt thân non kéo dài nhanh hơn', 'The built-up ethylene signals the young stem internodes to lengthen faster') },
              { text: q('Thân vươn dài đẩy những lá ngọn vượt lên khỏi mặt nước lũ', 'The lengthened stem pushes the top leaves back above the floodwater surface') },
              { text: q('Khí từ không khí qua lá ngọn đi dọc thân rỗng xuống phần ngập và rễ', 'Air enters the top leaves and travels down the hollow stem to submerged parts') }
            ],
            wrongFeedback: q('Với mỗi bước, con tự hỏi điều gì phải xảy ra ngay trước đó thì bước này mới diễn ra được?', 'For each step, ask what must happen right before it to trigger this change.'),
            hint: q('Khí ethylene có tự tích lại khi thân chưa ngập không, và khi nào khí mới đi từ lá ngọn xuống được?', 'Does ethylene build up before water covers the stem, and when can air enter from the top leaves?'),
            explain: q('Nước dâng phủ thân làm khí ethylene kẹt lại và tích tụ, kích thích đốt non dài ra. Khi lá ngọn vượt lên khỏi mặt nước, khí theo thân rỗng đi xuống phần ngập và rễ.',
              'Floodwater covering the stem traps ethylene, which triggers young internodes to lengthen. Once top leaves clear the surface, air travels down the hollow stem to submerged parts and roots.')
          },
          mc('b8fr-p6', 'real-world',
            q('Bảng ghi số liệu bốn ruộng mùa lũ (giả sử). Giống lúa nổi trong đề vươn nhiều nhất 20 cm mỗi ngày và cần lũ kéo dài. Ruộng nào hợp nhất?',
              'The table lists flood data for four fields (suppose). This floating rice grows at most 20 cm per day and needs a long flood. Which field fits best?'),
            [
              [q('Ruộng A, vì độ sâu lũ ở đó lớn nhất trong cả bốn ruộng', 'Field A, because its flood depth is the deepest of all four'),
                q('Ruộng A sâu nhất thật, nhưng nước dâng 28 cm/ngày so với mức vươn tối đa 20 cm/ngày thì sao?', 'Field A is deepest, yet compare its 28 cm/day rise with the 20 cm/day growth limit.')],
              [q('Ruộng B, vì nước dâng êm 12 cm mỗi ngày và ngập nông', 'Field B, because water rises gently at 12 cm per day and stays shallow'),
                q('Nước lên êm là điểm tốt, nhưng con xem cột số ngày ngập ở ruộng B có kéo dài không?', 'A gentle rise is good, yet check the Days column—does Field B stay flooded long?')],
              [q('Ruộng C, vì lũ sâu vừa, kéo dài và dâng chậm hơn 20 cm/ngày', 'Field C, with suitable depth, a long flood, and rise under 20 cm/day'),
                q('Ruộng C ngập sâu 2,8 m suốt 105 ngày và nước dâng 15 cm/ngày nên lúa theo kịp.', 'Field C reaches 2.8 m for 105 days at 15 cm/day, well within the plant’s pace.'), true],
              [q('Ruộng D, vì mùa lũ kéo dài 95 ngày và độ sâu vừa phải', 'Field D, because the flood lasts 95 days at a moderate depth'),
                q('Ruộng D ngập lâu và sâu vừa, nhưng con so tốc độ dâng 22 cm/ngày với mức tối đa 20 cm/ngày xem.', 'Field D has a long moderate flood, yet compare 22 cm/day against the 20 cm/day limit.')]
            ],
            q('Chỉ ruộng C đáp ứng đủ: sâu 2,8 m, ngập dài 105 ngày và nước dâng 15 cm/ngày chậm hơn mức 20 cm/ngày. Ruộng A sâu nhất nhưng dâng 28 cm/ngày quá nhanh nên lúa sẽ chìm.',
              'Only Field C fits all needs: 2.8 m deep, 105 days long, and rising 15 cm/day, below the 20 cm/day limit. Field A is deepest yet rises 28 cm/day, too fast for the rice.'),
            { svg: figP6, alt: q('Bảng bốn ruộng giả sử: A sâu 3,8 m, dâng 28 cm/ngày, 110 ngày; B 1,5 m, 12 cm/ngày, 10 ngày; C 2,8 m, 15 cm/ngày, 105 ngày; D 2,4 m, 22 cm/ngày, 95 ngày.', 'Table of four supposed fields: A 3.8 m, 28 cm/day, 110 days; B 1.5 m, 12 cm/day, 10 days; C 2.8 m, 15 cm/day, 105 days; D 2.4 m, 22 cm/day, 95 days.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống thực tế quanh cánh đồng mùa nước nổi. Các tình huống và tên người đều là giả sử.',
          'Three real-world situations around annual flood-season fields. All details and names are made up.'),
        questions: [
          mc('b8fr-a1', 'real-world',
            q('Năm nay lũ về trễ rồi dâng vọt bất ngờ (giả sử), nhiều đám lúa mùa nổi mới mọc thấp bị ngập kín rồi chết rạp. Vì sao giống chịu lũ này vẫn thua?',
              'This year floods arrived late and then surged suddenly (suppose), submerging many short floating-rice plots until they died. Why did this flood-tolerant rice still fail?'),
            [
              [q('Giống lúa mùa nổi tự mất đặc điểm di truyền khi lũ về trễ', 'Floating rice loses its inherited traits whenever floods arrive late'),
                q('Đặc điểm di truyền của một giống lúa có tự biến mất chỉ vì thời tiết năm nay đổi lịch không?', 'Do a rice variety’s inherited genes vanish simply because the weather shifted its timing?')],
              [q('Lúa mùa nổi chỉ vươn cao được khi nước lũ còn thật đục và lạnh', 'Floating rice only elongates when floodwater is muddy and cold'),
                q('Điều quyết định lúa giữ được lá trên mặt nước là độ đục hay tốc độ nước dâng so với tốc độ vươn?', 'Does keeping leaves above water depend on muddiness, or on flood speed versus stem growth?')],
              [q('Nước lũ dâng quá nhanh làm rễ lúa nổi không kịp hút thêm nhiều nước', 'Fast-rising floodwater keeps the roots from taking up enough water'),
                q('Cây đang bị ngập kín hoàn toàn trong nước thì thứ cây thiếu là nước hay khí và ánh sáng?', 'When a plant is completely underwater, is it short on water, or on air and sunlight?')],
              [q('Nước dâng nhanh hơn tốc độ vươn nên lá ngọn chìm, thiếu khí lâu', 'Water rose faster than growth, submerging top leaves without air'),
                q('Lúa nổi có giới hạn tốc độ vươn mỗi ngày; nước dâng vọt dìm kín lá ngọn làm cây thiếu khí và sáng.', 'Floating rice has a daily growth limit; a sudden surge drowns the top leaves, cutting off air and light.'), true]
            ],
            q('Lúa mùa nổi chỉ thích nghi khi cây đủ cứng cáp và nước lên từ từ. Lũ về trễ rồi dâng vọt vượt tốc độ vươn khiến lá ngọn ngập kín lâu, cây thiếu khí và ánh sáng nên chết.',
              'Floating rice adapts only when plants are sturdy and floods rise gradually. A late surge faster than stem elongation submerges top leaves for too long, starving the plants of gas and light.'),
            { svg: figA1, alt: q('Hai bụi lúa nổi còn thấp bị ngập kín dưới mực nước dâng vọt với hai mũi tên đỏ chỉ lên cao, bên phải có dấu hỏi.', 'Two short floating-rice clumps completely under rapidly rising water with two tall red upward arrows, plus a question mark on the right.') }),
          mc('b8fr-a2', 'real-world',
            q('Diện tích lúa mùa nổi ở An Giang nay thu hẹp rất nhiều vì năng suất thấp hơn lúa ngắn ngày. Về lâu dài, việc nào sau đây nên làm nhất?',
              'Floating rice area in An Giang has shrunk sharply because it yields less than short-season rice. Over the long run, which action makes the most sense?'),
            [
              [q('Bỏ hẳn giống lúa mùa nổi, chỉ giữ những giống ngắn ngày nhiều hạt', 'Drop floating rice completely and keep only high-yield short types'),
                q('Nếu bỏ sạch giống cũ, sau này gặp lũ sâu bất thường thì lấy đâu ra đặc điểm vươn thân quý ấy?', 'If the old variety disappears, where would that stem-stretching trait come from in future deep floods?')],
              [q('Giữ hạt giống và trồng bảo tồn một phần để lưu nguồn gen chịu ngập', 'Save seeds and keep conservation plots to preserve flood genes'),
                q('Giữ hạt giống và vùng trồng bảo tồn giúp giữ nguồn gen chịu ngập quý để lai tạo về sau.', 'Saving seeds and keeping conservation plots preserves valuable flood-tolerance genes for future breeding.'), true],
              [q('Bắt buộc mọi vùng đất cao không ngập lũ cũng trồng toàn lúa nổi', 'Force even high, non-flooded uplands to grow only floating rice'),
                q('Lúa mùa nổi cần khoảng 6 tháng và năng suất thấp hơn. Trồng ở đất cao không ngập có hợp lí không?', 'Floating rice takes about 6 months and yields less. Does it suit uplands that never flood?')],
              [q('Trộn hạt lúa nổi với lúa ngắn ngày gieo chung một ruộng cho năng suất', 'Mix floating and short-season seeds in one field to boost harvest'),
                q('Hai giống cần độ sâu nước và ngày thu hoạch khác hẳn nhau. Gieo lẫn chung một ruộng sẽ ra sao?', 'Both varieties need very different water depths and harvest dates. What happens if mixed together?')]
            ],
            q('Các nhà khoa học đã chứng minh có thể chuyển vài đoạn gene vươn thân của lúa nổi sang giống khác. Vì vậy giữ hạt giống và vùng bảo tồn giúp lưu nguồn gen quý trước thời tiết thất thường.',
              'Scientists showed that transferring a few stem-stretching gene segments from floating rice helps other varieties elongate too. Keeping seeds and plots preserves those genes for erratic climates.'),
            { svg: figA2, alt: q('Lọ lưu giữ hạt giống lúa mùa nổi cạnh một khoảnh ruộng bảo tồn nhỏ, bên phải là khung dấu hỏi.', 'A jar storing floating-rice seeds beside a small conservation plot, plus a question mark box on the right.') }),
          {
            id: 'b8fr-a3', type: 'open', kind: 'explain',
            prompt: q('Bác nông dân hỏi: “Cháu thấy bác có nên bỏ hết lúa ngắn ngày để trồng toàn lúa mùa nổi không?” Con trả lời bác và nêu lí do từ cả hai phía.',
              'A farmer asks: “Should I replace all my short-season rice with floating rice?” Reply to the farmer and give reasons from both sides.'),
            figure: { svg: figA3, alt: q('Hai khung màu trung tính đặt cạnh biểu tượng cán cân: bên trái là lúa nổi dưới lũ có cá đồng và bao thóc nhỏ, bên phải là lúa ngắn ngày có hai bao thóc lớn.', 'Two neutral frames flanking a balance icon: on the left, floating rice in floodwater with wild fish and a small grain sack; on the right, short-season rice with two large grain sacks.') },
            points: [
              q('Không nên thay hết, vì lúa nổi năng suất thấp hơn và cần tới 6 tháng.', 'Do not switch all: floating rice yields less and takes about 6 months.'),
              q('Điểm hay của lúa nổi: ít phân thuốc, có cá đồng, rạ phủ đất trồng rẫy.', 'Floating rice perks: few sprays, wild fish shelter, stubble for dry crops.'),
              q('Chọn giống theo từng ruộng và kiểu lũ, giữ lúa nổi ở vùng trũng lên êm.', 'Match each rice type to the field, keeping floating rice on slow deep land.')
            ],
            model: q('Bác ơi, cháu nghĩ không nên thay hết đâu ạ. Lúa ngắn ngày cho nhiều thóc hơn, còn lúa nổi năng suất thấp hơn và trồng tới 6 tháng. Nhưng lúa nổi ít phân thuốc, có cá đồng và rạ trồng rẫy. Bác giữ lúa nổi ở ruộng trũng lũ lên êm là hợp nhất ạ.',
              'I would not replace everything. Short-season rice gives more grain, while floating rice yields less and takes 6 months. Still, floating rice needs few sprays, shelters wild fish, and leaves mulch stubble. Keeping it on deep slow-flood fields fits best.'),
            explain: q('Không có giống nào tốt cho mọi ruộng. Cân giữa năng suất, thời gian trồng với lợi ích sinh thái và kiểu lũ từng vùng giúp bác nông dân quyết định hợp lí hơn.',
              'No single variety fits every field. Weighing yield and growing time against ecological benefits and local flood patterns helps farmers decide wisely.')
          }
        ],
        mission: q('Làm cùng người lớn: nhờ người lớn cắt ngang một đoạn cọng rau muống hoặc cọng hành lá để con soi xem bên trong có rỗng không. Dìm cả đoạn cọng vào cốc nước rồi bóp nhẹ xem bọt khí có thoát ra hai đầu không, và liên hệ với thân rỗng của lúa mùa nổi. Không ngậm cọng rau sống vào miệng. Rửa tay sạch sau khi làm.',
          'With an adult, ask them to slice a piece of water spinach or scallion stem so you can look inside for hollow tubes. Hold the whole piece under water in a cup, squeeze gently to see whether bubbles leave the ends, and compare it with floating rice stems. Do not put raw stems in your mouth. Wash your hands afterwards.')
      },
      review: {
        cards: [
          { id: 'b8fr-r1', front: q('Vì sao phần lớn giống lúa thường ngập kín quá khoảng một tuần thì dễ chết?', 'Why do most ordinary rice varieties die if fully submerged for over a week?'),
            back: q('Trong nước, khí oxygen và carbon dioxide khuếch tán chậm hơn khoảng 10 000 lần và ánh sáng giảm mạnh, khiến cây thiếu khí hô hấp và quang hợp.', 'In water, oxygen and carbon dioxide diffuse about 10,000 times slower and light fades, starving the plant of gas for respiration and photosynthesis.') },
          { id: 'b8fr-r2', front: q('Dấu hiệu nào báo cho thân lúa mùa nổi vươn lên, và phần ngập lấy khí bằng cách nào?', 'What signals floating rice to elongate, and how do submerged parts get air?'),
            back: q('Nước cản khí ethylene thoát ra nên khí này tích lại trong thân, báo đốt non dài ra tới 3–4 m. Đường rỗng bên trong như ống thở dẫn khí từ lá ngọn xuống phần ngập và rễ.', 'Water traps ethylene inside the stem to cue internodes to stretch up to 3–4 m. Hollow tubes act like a snorkel carrying air from top leaves down to submerged parts and roots.') },
          { id: 'b8fr-r3', front: q('Lúa mùa nổi và giống mang gene Sub1 khác nhau thế nào, mỗi loại hợp kiểu lũ nào?', 'How do floating rice and Sub1 rice differ, and which flood fits each?'),
            back: q('Lúa nổi vươn tới 20–25 cm/ngày, hợp lũ sâu lên từ từ và kéo dài. Giống Sub1 gần như ngừng lớn để giữ chất dự trữ, hợp với lũ ngập ngắn ngày rồi rút nhanh.', 'Floating rice grows up to 20–25 cm/day for deep, slow, long floods. Sub1 rice pauses growth to save reserves for brief floods that drain quickly.') },
          { id: 'b8fr-r4', front: q('Ruộng lúa mùa nổi có lợi ích sinh thái gì, và vì sao cần lưu giữ hạt giống dù trồng ít?', 'What ecological benefits do floating-rice fields give, and why save seeds even when planted less?'),
            back: q('Ruộng ít phân thuốc, là nơi trú của cá đồng, rạ dày phủ đất trồng khoai mì, kiệu sau lũ. Giữ hạt giống giúp bảo tồn nguồn gen chịu ngập quý để lai tạo sau này.', 'Fields use few sprays, shelter wild fish, and leave stubble for cassava or shallots. Saving seeds preserves valuable flood-tolerance genes for future breeding.') },
          { id: 'b8fr-r5', front: q('Cần nhớ quy tắc an toàn nào khi sống ở vùng có mùa nước nổi?', 'What safety rule should you remember during the annual flood season?'),
            back: q('Không tự ra đồng ngập hay bờ kênh trơn một mình; đi xuồng luôn phải có người lớn đi cùng và mặc áo phao cài chặt khoá.', 'Never go alone to flooded fields or slippery banks; always ride boats with an adult and wear a buckled life jacket.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
