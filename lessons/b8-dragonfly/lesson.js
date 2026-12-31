/* Lesson: b8-dragonfly — Chuồn chuồn: vì sao lấp ao thì cánh đồng cũng vắng chúng? /
 * Dragonflies: why does filling a pond empty the field of them?:
 * chuồn chuồn trưởng thành bay săn mồi trên sân phơi và cánh đồng, nhưng vòng đời bắt đầu dưới
 * nước; con cái thả trứng xuống nước hoặc cây cỏ ven nước; trứng nở ra ấu trùng sống dưới nước
 * nhiều tuần tới nhiều tháng, có loài hơn một năm; ấu trùng thở bằng mang trong ruột sau, lột xác
 * nhiều lần rồi leo lên cọng cây nhô khỏi nước để lột xác lần cuối thành con có cánh, không qua
 * giai đoạn nhộng; cả hai giai đoạn đều là vật ăn thịt ở hai môi trường (ấu trùng bắt lăng quăng,
 * giun nhỏ, nòng nọc nhỏ bằng môi dưới vươn ra nhanh; con lớn bắt muỗi, ruồi, bướm nhỏ khi đang
 * bay); nhờ vậy chuồn chuồn nối hai lưới thức ăn dưới nước và trên cạn, mang chất từ ao lên cạn;
 * ấu trùng cũng bị cá ăn, nên ao thả cá ăn mồi sống dày sẽ ít ấu trùng; muốn có chuồn chuồn cần
 * ao không cạn quá sớm, ít thuốc trừ sâu, có cọng cây nhô khỏi nước và bãi cỏ, ruộng quanh ao;
 * chuồn chuồn không diệt hết muỗi vì nhiều lăng quăng sinh trong chum, lốp xe, chậu cây gần nhà
 * nên vẫn phải đậy chum và đổ nước đọng; an toàn: bờ ao trơn và nước sâu, chỉ ra ao cùng người
 * lớn, đứng trên bờ nhìn, không lội xuống và không bẻ cánh chuồn chuồn (bài mở rộng phần Hệ sinh
 * thái, KHTN 8).
 *
 * Kĩ năng đo:
 * - b8-vn-why: b8vn-c1 b8vn-p1 b8vn-p2 b8vn-p3 b8vn-a1
 * - b8-vn-act: b8vn-c2 b8vn-p4 b8vn-p5 b8vn-p6 b8vn-a2 b8vn-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Priyadarshana và Slade 2023, Journal of Animal Ecology, https://doi.org/10.1111/1365-2656.13965
 *   [trích]: gộp 31 nghiên cứu ở 14 nước; trong bể thử, một ấu trùng ăn trung bình 40 lăng quăng
 *   mỗi ngày (khoảng 20–60); ấu trùng sống dưới nước từ vài tháng tới nhiều năm tuỳ loài.
 * - Combes và cộng sự 2013, Integrative and Comparative Biology, https://doi.org/10.1093/icb/ict072
 *   [trích]: chuồn chuồn đuổi muỗi trong nhà kính bắt được 66,7–78,7% số lần.
 * - Chatterjee và cộng sự 2007, https://pubmed.ncbi.nlm.nih.gov/17450955/ [trích]: thả ấu trùng
 *   vào bể xi măng thì lăng quăng giảm sau 15 ngày; vớt ấu trùng ra thì lăng quăng lại tăng.
 * - Pritchard 1965, https://doi.org/10.1139/z65-026 [trích]: ấu trùng bắt mồi bằng môi dưới vươn
 *   ra nhanh; đánh lăng quăng trúng 60–70% số lần.
 * - Epsilon Kids, https://www.youtube.com/watch?v=foqv8zSj-3A [xem]: chuồn chuồn ngô: trứng ở
 *   nước, ấu trùng săn lăng quăng, thở bằng mang trong ruột sau, ao cạn sớm thì không kịp lớn,
 *   leo lên cây lột xác, không qua nhộng.
 * - The Natural Unknown, https://www.youtube.com/watch?v=WwCvF4rOmlw [xem]: ấu trùng vừa săn mồi
 *   vừa bị cá, chim ăn; cần cọng cây để lên lột xác; giữ ao phải giữ cả bờ quanh ao.
 * - Suy luận từ kiến thức chung: lấp ao làm chuồn chuồn vắng trên đồng; thả cá dày làm giảm ấu
 *   trùng.
 *
 * Quy ước số liệu: ao bờ xi măng ở b8vn-c1, ao trường học ở b8vn-c2, đàn chim ăn chuồn chuồn ở
 * b8vn-p1, ao cạn sớm ở b8vn-p3, bể 500 lăng quăng ở b8vn-p4 (4 ấu trùng, 30 con/ngày, nở thêm 20,
 * sau 3 ngày), bảng bốn cái ao A–D ở b8vn-p6 (11/15, 3/0, 10/1, 4/12), hai ao cạnh ruộng ở b8vn-a1,
 * phép thử hai góc ao ở b8vn-a2 và các ca trò 1 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-dragonfly/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, oval = D.oval, poly = D.poly,
    dragonfly = D.dragonfly, larva = D.larva, wriggler = D.wriggler, mosquito = D.mosquito,
    exuvia = D.exuvia, reeds = D.reeds, fishIcon = D.fishIcon, birdIcon = D.birdIcon,
    pondScene = D.pondScene, checkMark = D.checkMark, crossMark = D.crossMark;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', AMBER = '#d97706', SLATE = '#64748b',
    SKY = '#e0f2fe', WATER = '#bae6fd', DIRT = '#d6b38c', REED = '#166534', TEAL = '#0d9488';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|m²|câu|con|tháng|ngày|tuần|năm|lần|ao|ô|chặng|nghiên cứu|nước)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (cm|m|m²|cases?|larvae|fish|months?|days?|weeks?|years?|tries|ponds?|boxes?|stages?|studies|countries|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: pond filled into yard beside green field, dragonflies vanish -> ? ---------- */
  var figHook = card(
    rect(16, 20, 168, 148, SKY, LINE, 2, 10) +
    rect(18, 114, 86, 52, '#dcfce7', null, 0, 4) +
    path('M24,142 Q32,126 40,142 M50,142 Q58,126 66,142 M76,142 Q84,126 92,142', GREEN, 2) +
    rect(104, 116, 78, 50, DIRT, SLATE, 1.5, 4) +
    dragonfly(68, 58, 0.72, { pale: true }) +
    crossMark(142, 86, 8) +
    go(190, 94, 224, 94, SURF, 5) +
    rect(232, 28, 150, 132, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(307, 110, '?', RED, 40) +
    lab(100, 202, 'lấp ao', 'pond filled', BLUE) +
    lab(300, 202, 'sao vắng hẳn?', 'why gone?', RED),
    238
  );

  /* ---------- learning part 1: eggs -> underwater larva -> gills/jet -> climb & moult -> two hunters ---------- */
  var figEggs = card(
    pondScene(16, 22, 368, 148, 96) +
    reeds(56, 96, 3, 52) +
    dragonfly(152, 68, 0.95, { dipTail: true }) +
    dot(118, 106, 3.2, AMBER, LINE) + dot(126, 114, 3.2, AMBER, LINE) + dot(114, 120, 3.2, AMBER, LINE) +
    go(152, 126, 212, 126, SURF, 4.2) +
    larva(272, 130, 1.15) +
    lab(200, 212, 'trứng và ấu trùng dưới nước', 'eggs and larva underwater', BLUE),
    252
  );

  var figGills = card(
    rect(16, 22, 168, 148, WATER, LINE, 2, 10) +
    larva(112, 98, 1.25, { jet: true }) +
    path('M18,40 H182', SURF, 2.2) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, SKY, LINE, 2, 10) +
    dragonfly(308, 92, 1.1) +
    lab(100, 212, 'mang ruột sau', 'rear gills', BLUE) +
    lab(300, 212, 'thở khí trời', 'breathes air', TEAL),
    252
  );

  var figMoult = card(
    pondScene(16, 22, 368, 148, 126) +
    path('M146,164 V40', REED, 4.5, ' stroke-linecap="round"') +
    exuvia(146, 86, 1.2) +
    dragonfly(212, 64, 1.05, { pale: true }) +
    go(170, 82, 194, 70, GREEN, 3.6) +
    larva(92, 146, 0.9) +
    lab(200, 212, 'leo cọng cây, vỏ nứt lưng', 'climbs stem, back splits', GREEN),
    252
  );

  var figTwoHunters = card(
    rect(16, 22, 168, 148, WATER, LINE, 2, 10) +
    path('M18,44 H182', SURF, 2.2) +
    larva(76, 104, 1.05, { strike: true }) +
    wriggler(134, 86, 1.2) + wriggler(152, 66, 1.1) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, SKY, LINE, 2, 10) +
    dragonfly(284, 96, 1.0) +
    mosquito(346, 78, 1.3) + mosquito(338, 114, 1.2) +
    lab(100, 212, 'săn dưới ao', 'hunts in pond', BLUE) +
    lab(300, 212, 'săn trên trời', 'hunts mid-air', TEAL),
    252
  );

  /* ---------- learning part 2: two food webs, fish predator, real numbers, what a pond needs ---------- */
  var figTwoWebs = card(
    rect(16, 22, 368, 148, SKY, LINE, 2, 10) +
    rect(18, 102, 364, 66, WATER, null, 0, 6) +
    path('M18,102 H382', SURF, 2.2) +
    /* Bottom water chain: wriggler -> larva -> fish */
    wriggler(56, 126, 1.15) + go(76, 134, 124, 134, BLUE, 3.6) +
    larva(166, 134, 0.9) + go(204, 134, 258, 134, BLUE, 3.6) +
    fishIcon(306, 134, 1.1, true) +
    /* Up arrow from larva to adult */
    go(166, 116, 166, 78, GREEN, 3.6) +
    /* Top air chain: mosquito -> dragonfly -> bird */
    mosquito(60, 58, 1.3) + go(80, 58, 124, 58, TEAL, 3.6) +
    dragonfly(172, 58, 0.88) + go(204, 58, 258, 58, TEAL, 3.6) +
    birdIcon(302, 58, 1.1) +
    lab(200, 212, 'nối hai lưới thức ăn', 'links two food webs', BLUE),
    252
  );

  var figFishPred = card(
    rect(16, 22, 168, 148, WATER, LINE, 2, 10) +
    reeds(38, 52, 2, 26) +
    fishIcon(78, 86, 0.9, false) + fishIcon(136, 102, 0.9, true) + fishIcon(96, 136, 0.9, false) +
    larva(134, 144, 0.72, { flip: true }) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, WATER, LINE, 2, 10) +
    reeds(238, 52, 3, 26) +
    larva(278, 88, 0.85) + larva(334, 112, 0.85, { flip: true }) + larva(292, 138, 0.85) +
    lab(100, 212, 'nhiều cá dữ', 'many fish', RED) +
    lab(300, 212, 'ít cá dữ', 'few fish', GREEN),
    252
  );

  var figFieldData = card(
    rect(16, 22, 168, 108, '#ffffff', LINE, 2, 10) +
    larva(76, 76, 0.95, { strike: true }) +
    wriggler(132, 60, 1.0) + wriggler(148, 76, 1.0) + wriggler(138, 94, 1.0) +
    lab(100, 150, '~40 / ngày', '~40 / day', BLUE) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 108, '#ffffff', LINE, 2, 10) +
    dragonfly(278, 74, 0.88) + mosquito(344, 66, 1.2) +
    same(300, 164, '67–79%', TEAL, 22) +
    lab(100, 212, 'trong bể thử', 'in test tanks', BLUE) +
    lab(300, 212, 'ở nhà kính', 'greenhouse', TEAL),
    252
  );

  var figPondNeeds = card(
    pondScene(16, 22, 368, 148, 100) +
    reeds(64, 100, 4, 52) + reeds(120, 100, 3, 46) +
    rect(290, 88, 92, 80, '#dcfce7', null, 0, 4) +
    path('M300,120 Q308,104 316,120 M330,120 Q338,104 346,120 M360,120 Q368,104 376,120', GREEN, 2) +
    larva(198, 138, 0.92) +
    dragonfly(256, 62, 0.92) +
    lab(200, 212, 'cần cả ao lẫn đồng cỏ', 'needs pond and grassland', GREEN),
    252
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    pondScene(16, 18, 168, 108, 72) +
    reeds(56, 72, 3, 38) +
    larva(118, 98, 0.78) +
    dragonfly(112, 44, 0.68) +
    rect(216, 18, 168, 108, '#ffffff', LINE, 2, 10) +
    wriggler(246, 86, 0.9) + go(260, 92, 288, 92, BLUE, 3) + larva(316, 92, 0.65) +
    mosquito(246, 46, 1.0) + go(262, 46, 288, 46, TEAL, 3) + dragonfly(322, 46, 0.65) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(100, 168, 'hai nơi sống', 'two habitats', BLUE) +
    lab(300, 168, 'đều ăn thịt', 'both hunt', TEAL) +
    lab(100, 228, 'nối hai lưới', 'links two webs', GREEN) +
    lab(300, 228, 'giữ ao và bờ', 'keep pond & bank', AMBER),
    274
  );

  /* ---------- question figures (strictly NEUTRAL, NO answers shown!) ---------- */
  /* figC1: concrete steep wall pond, clean water, larvae inside, zero emergent stems + ? */
  var figC1 = card(
    rect(16, 22, 214, 144, SKY, LINE, 2, 10) +
    rect(18, 86, 210, 78, WATER, null, 0, 4) +
    path('M18,86 H228', SURF, 2.2) +
    /* Steep smooth concrete banks on both sides, no stems */
    rect(18, 56, 22, 108, '#cbd5e1', SLATE, 2) +
    rect(206, 56, 22, 108, '#cbd5e1', SLATE, 2) +
    larva(96, 126, 0.82) + larva(154, 134, 0.82, { flip: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'nhiều ấu trùng, sao vắng?', 'many larvae, why none?', BLUE),
    248
  );

  /* figC2: small school pond + ? */
  var figC2 = card(
    pondScene(16, 22, 214, 144, 96) +
    dragonfly(148, 54, 0.72, { pale: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'giữ ao trường cách nào?', 'how to set up pond?', BLUE),
    248
  );

  /* figP1 (connect): two food chains, birds eating many adults -> ? underwater */
  var figP1 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    path('M20,94 H226', SURF, 2, ' stroke-dasharray="4 3"') +
    mosquito(38, 56, 1.0) + go(54, 56, 86, 56, TEAL, 3) + dragonfly(116, 56, 0.62) + go(140, 56, 172, 56, TEAL, 3) + birdIcon(196, 56, 0.85) +
    wriggler(38, 124, 1.0) + go(54, 130, 86, 130, BLUE, 3) + larva(118, 130, 0.68) + go(144, 130, 172, 130, BLUE, 3) + fishIcon(198, 130, 0.75, true) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'chim ăn nhiều: dưới ao?', 'birds eat many: pond?', BLUE),
    248
  );

  /* figP2 (find-error): empty shell clinging to stem above water + ? */
  var figP2 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    rect(18, 126, 210, 38, WATER, null, 0, 4) +
    path('M118,160 V42', REED, 4, ' stroke-linecap="round"') +
    exuvia(118, 86, 1.3) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'vỏ rỗng: con chết khô?', 'empty shell: dead bug?', RED),
    248
  );

  /* figP3 (what-if): dried cracked pond bottom with half-grown larvae + ? */
  var figP3 = card(
    rect(16, 22, 214, 144, SKY, LINE, 2, 10) +
    dot(194, 48, 14, '#facc15', AMBER) +
    rect(18, 112, 210, 52, DIRT, null, 0, 6) +
    path('M36,126 L62,140 L52,154 M120,122 L148,136 L138,154 M176,126 L198,142', '#92400e', 1.8) +
    larva(96, 134, 0.72, { wingPads: false }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'ao cạn sớm: mùa ấy sao?', 'pond dries early: next?', RED),
    248
  );

  /* figP4 (numeric): 4 data tiles + ? box, ZERO answers or intermediates (100, 120, 140, 200, 360, 400, 80) */
  var figP4 = card(
    rect(8, 14, 186, 64, '#e0f2fe', SURF, 2, 10, ' class="p4-tile"') +
    lab(101, 38, '500 con đầu', '500 start', BLUE) +
    rect(206, 14, 186, 64, '#dcfce7', GREEN, 2, 10, ' class="p4-tile"') +
    lab(299, 38, '4 · 30/ngày', '4 · 30/day', GREEN) +
    rect(8, 88, 186, 64, '#fef3c7', AMBER, 2, 10, ' class="p4-tile"') +
    lab(101, 112, 'nở +20/ngày', '+20/day', AMBER) +
    rect(206, 88, 186, 64, '#f1f5f9', SLATE, 2, 10, ' class="p4-tile"') +
    lab(299, 112, 'sau 3 ngày', 'after 3 days', SLATE) +
    rect(156, 162, 88, 44, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(200, 194, '?', RED, 30) +
    lab(200, 236, 'còn lại bao nhiêu con?', 'how many are left?', RED),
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
      ['A', '11', '15'],
      ['B', '3', '0'],
      ['C', '10', '1'],
      ['D', '4', '12']
    ];
    var s = lab(42, 28, 'Ao', 'Pond', INK) +
      lab(160, 28, 'Tháng nước', 'Wet mos', BLUE) +
      lab(322, 28, 'Cá/10 m²', 'Fish/10 m²', AMBER) +
      path('M8,62 H392', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(8, y0, 384, 58, '#ffffff', '#cbd5e1', 1.4, 6) +
        same(42, y0 + 37, r[0], INK) +
        same(160, y0 + 37, r[1], INK) +
        same(322, y0 + 37, r[2], INK);
    });
    return card(s + lab(200, 340, 'ao nào hợp cho ấu trùng?', 'which pond suits larvae?', BLUE), 380);
  })();

  /* figA1: two similar ponds beside fields; one next to sprayed field has few larvae + ? */
  var figA1 = card(
    rect(16, 22, 214, 144, SKY, LINE, 2, 10) +
    rect(18, 102, 98, 62, WATER, null, 0, 4) +
    reeds(32, 102, 2, 32) +
    larva(68, 134, 0.72) +
    path('M120,26 V162', SLATE, 1.8, ' stroke-dasharray="4 3"') +
    rect(124, 102, 104, 62, WATER, null, 0, 4) +
    reeds(136, 102, 2, 32) +
    larva(164, 126, 0.68) + larva(198, 142, 0.68, { flip: true }) + larva(176, 150, 0.68) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'nghi gì và kiểm sao?', 'what to suspect & check?', BLUE),
    244
  );

  /* figA2: one pond split into two corners to test stems vs no stems + ? */
  var figA2 = card(
    pondScene(16, 22, 214, 144, 102) +
    reeds(64, 102, 3, 44) +
    path('M126,34 V160', SLATE, 1.8, ' stroke-dasharray="4 3"') +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'bày thử sao cho công bằng?', 'how to test fairly?', BLUE),
    244
  );

  /* figA3 (open): STRICTLY NEUTRAL — pond with dragonfly + yard water jar beside it + ? */
  var figA3 = card(
    rect(24, 30, 204, 126, '#f8fafc', LINE, 2, 10) +
    rect(26, 108, 102, 46, WATER, null, 0, 4) +
    dragonfly(76, 68, 0.68) +
    /* Open water jar on yard */
    rect(152, 92, 46, 54, '#d6b38c', LINE, 2, 12) +
    oval(175, 92, 22, 6, WATER, LINE) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 194, 'khỏi cần đậy chum nước?', 'skip covering the jar?', BLUE),
    234
  );

  var altEggs = q('Chuồn chuồn cái chạm bụng xuống mặt nước thả trứng; mũi tên chỉ sang ấu trùng thân ngắn mập sống dưới nước.',
    'A female dragonfly dipping her abdomen to drop eggs in water; an arrow points to a short stout larva underwater.');
  var altTwoHunters = q('Bên trái là ấu trùng dưới nước vươn môi dưới có kẹp săn lăng quăng; bên phải là chuồn chuồn lớn đuổi muỗi trên không.',
    'Left: an underwater larva extending its hinged lower lip toward mosquito larvae; right: an adult dragonfly chasing mosquitoes in the air.');
  var altTwoWebs = q('Hai lưới thức ăn nối nhau: dưới nước có lăng quăng sang ấu trùng chuồn chuồn sang cá; trên cạn có muỗi sang chuồn chuồn lớn sang chim.',
    'Two linked food webs: underwater mosquito larvae to dragonfly larva to fish; above water mosquitoes to adult dragonfly to bird.');
  var altPondNeeds = q('Một cái ao sạch có bờ cỏ, nhiều cọng cỏ lác nhô khỏi mặt nước, ấu trùng dưới nước và chuồn chuồn bay gần bãi cỏ.',
    'A clean pond with grassy banks, emergent sedge stems, an underwater larva and an adult dragonfly flying near grass.');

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
    id: 'b8-dragonfly',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng phần Hệ sinh thái. Lấp một cái ao cuối làng mà chuồn chuồn trên ruộng cũng vắng hẳn. Hai nơi ấy dính với nhau ở đâu?',
      'An extension on Ecosystems. Fill one village pond and dragonflies vanish from the fields too. How are the two places tied together?'),
    terms: [
      q('môi trường sống', 'habitat'),
      q('chuỗi thức ăn', 'food chain'),
      q('lưới thức ăn', 'food web'),
      q('vật ăn thịt', 'predator'),
      q('con mồi', 'prey'),
      q('quần thể', 'population'),
      q('ấu trùng', 'larva'),
      q('lột xác', 'moulting')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Epsilon Kids', verified: '2026-12-31', title: q('Vòng đời chuồn chuồn ngô: từ dưới nước lên trời', 'Life cycle of the globe skimmer dragonfly (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=foqv8zSj-3A' },
      { kind: 'video', lang: 'en', source: 'The Natural Unknown', verified: '2026-12-31', title: q('Chuồn chuồn: kẻ săn mồi bắt đầu từ dưới nước (tiếng Anh)', 'Dragonflies: the hunter that begins underwater'), url: 'https://www.youtube.com/watch?v=WwCvF4rOmlw' }
    ],
    steps: {
      hook: {
        scenario: q('Chiều hè, chuồn chuồn bay đầy trên sân phơi và cánh đồng lúa. Năm sau xóm lấp cái ao cuối làng để làm sân. Ruộng lúa vẫn còn nguyên mà chuồn chuồn vắng hẳn.',
          'On summer afternoons, dragonflies fill the drying yard and rice fields. Next year the village fills in its pond to make a yard. The rice fields stay intact, yet dragonflies almost vanish.'),
        prompt: q('Theo con, vì sao chỉ lấp một cái ao mà chuồn chuồn trên cánh đồng cũng vắng hẳn?',
          'Why do you think filling just one pond makes dragonflies disappear from the fields too?'),
        figure: { svg: figHook, alt: q('Cánh đồng lúa xanh cạnh khu đất đã lấp ao và chuồn chuồn mờ đi, mũi tên chỉ sang khung dấu hỏi.',
          'Green rice fields next to a filled-in pond and a fading dragonfly, with an arrow pointing to a question mark box.') },
        options: [
          { text: q('Chuồn chuồn lớn không còn ao để sà xuống uống nước lúc nắng gắt', 'Adult dragonflies have no pond left to drink from in the heat') },
          { text: q('Đời con non của chuồn chuồn sống dưới nước ao trước khi có cánh', 'Young dragonflies grow up underwater in ponds first') },
          { text: q('Tiếng xe đổ đất lấp ao làm đàn chuồn chuồn sợ rồi bay mất', 'Noise from filling the pond scared the dragonflies away for good') }
        ],
        answer: 1,
        reveal: q('Chuồn chuồn lớn bay săn mồi trên đồng, nhưng chặng đầu đời lại diễn ra dưới nước ao. Mất ao thì không còn thế hệ con non nào lớn lên để bay ra đồng. Chuồn chuồn sống dưới nước ra sao, và một cái ao cần gì để nuôi chúng?',
          'Adult dragonflies hunt over fields, yet their early life unfolds underwater in ponds. Without the pond, no new young grow up to fly out. How do they live underwater, and what does a pond need to support them?')
      },
      explore: {
        intro: q('Cái ao mẫu và các tình huống ở trò 1 đều là giả sử. Con chọn một câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The sample pond and cases in game 1 are supposed models. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'b8-dragonfly/lab',
        tasks: [
          { id: 'b8vn-t1', auto: true, text: q('Mở Mùa sau chuồn chuồn đông hơn hay thưa hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Next season: more or fewer dragonflies? Get 4 cases right on the first guess.') },
          { id: 'b8vn-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'b8vn-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, những việc nào tác động trực tiếp tới ấu trùng dưới ao và việc nào hầu như không ảnh hưởng?', 'Answer for yourself, then tick: in game 1, which actions directly affect underwater larvae and which barely matter?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Chuồn chuồn lớn lên qua hai môi trường sống ra sao?', 'How does a dragonfly grow across two habitats?'),
            items: [
              { svg: figEggs, alt: altEggs,
                text: q('Chuồn chuồn cái thả trứng xuống nước hoặc cây ven nước; trứng nở ra **ấu trùng** sống dưới nước.', 'Females drop eggs in water or stems; eggs hatch into **larvae** that live underwater.') },
              { svg: figGills, alt: q('Bên trái là ấu trùng dưới nước đẩy nước từ ruột sau ra; bên phải là chuồn chuồn lớn bay trong không khí.', 'Left: an underwater larva jetting water from its rear gut; right: an adult dragonfly flying in air.'),
                text: q('**Ấu trùng** sống dưới nước nhiều tuần tới hơn một năm, thở bằng mang trong ruột sau.', '**Larvae** live underwater for weeks to over a year, breathing with gills inside their rear gut.') },
              { svg: figMoult, alt: q('Cọng cỏ nhô khỏi mặt nước có vỏ lột nứt lưng và con chuồn chuồn mới chui ra cánh còn mềm.', 'A stem poking above water holding a split shed skin and a newly emerged pale dragonfly.'),
                text: q('**Ấu trùng** **lột xác** nhiều lần, lần cuối leo cọng cây nhô khỏi nước, không qua nhộng.', '**Larvae** **moult** many times; at the final moult they climb an emergent stem, skipping a pupa stage.') },
              { svg: figTwoHunters, alt: altTwoHunters,
                text: q('Cả hai đời đều là **vật ăn thịt**: dưới nước bắt lăng quăng bằng môi kẹp, trên trời săn muỗi.', 'Both stages are **predators**: underwater they grab mosquito larvae with a hinged lip; adults hunt mosquitoes mid-air.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Chuồn chuồn con là con chuồn chuồn nhỏ xíu có cánh? Không. Lúc non nó là **ấu trùng** không cánh sống dưới nước.', 'Are baby dragonflies tiny winged adults? No. Young dragonflies are wingless **larvae** living underwater.') },
          { type: 'callout', kind: 'myth', text: q('Ấu trùng chuồn chuồn chỉ gặm rong rêu? Không. Nó là **vật ăn thịt**, săn lăng quăng, giun nhỏ và nòng nọc nhỏ.', 'Do dragonfly larvae graze on algae? No. They are **predators** hunting mosquito larvae, small worms and tadpoles.') },
          {
            type: 'check',
            question: mc('b8vn-c1', 'explain',
              q('Giả sử ao đầy nước sạch và nhiều ấu trùng, nhưng bờ xi măng dựng đứng trơn, vớt sạch cây nhô nước. Cuối mùa vắng chuồn chuồn mới. Vì sao?',
                'Suppose a clean pond has many larvae, yet steep slippery concrete walls and no emergent stems. Almost no new adults appear. Why?'),
              [
                [q('Nước sạch quá nên ấu trùng không còn rong rêu để gặm hằng ngày', 'Clean water leaves no algae for the larvae to graze on'),
                  q('Ấu trùng chuồn chuồn ăn rong rêu hay săn các con mồi nhỏ sống dưới nước?', 'Do dragonfly larvae graze on algae, or hunt small live prey underwater?')],
                [q('Bờ xi măng làm nước quá lạnh khiến trứng chuồn chuồn không nở được', 'Concrete walls chill the water so eggs cannot hatch at all'),
                  q('Đề bài cho biết trong ao đang có rất nhiều ấu trùng rồi. Chúng gặp khó ở bước nào?', 'The pond already holds many larvae. Which later step is blocked for them?')],
                [q('Ấu trùng không có cọng cây hay bờ bám để leo lên khỏi nước lột xác', 'Larvae have no stems or rough bank to climb out and moult'),
                  q('Lần lột xác cuối phải diễn ra ngoài mặt nước; bờ trơn và thiếu cọng cây khiến ấu trùng không leo lên được.', 'The final moult happens above water; slippery walls and missing stems keep larvae from climbing out.'), true]
              ],
              q('Ấu trùng cần cọng cây nhô khỏi nước hoặc bờ bám để leo ra khỏi mặt nước cho lần lột xác cuối. Bờ xi măng dựng đứng trơn và vớt sạch cây khiến chúng không hóa thành con có cánh được.',
                'Larvae must climb emergent stems or a rough bank above water for their final moult. Steep slippery concrete walls and cleared stems block them from emerging as winged adults.'),
              { svg: figC1, alt: q('Ao nước sạch có bờ xi măng dựng đứng hai bên, bên trong có hai ấu trùng nhưng không có cọng cây nào, bên phải là khung dấu hỏi.', 'A clean pond with steep concrete walls on both sides and two larvae inside, no stems at all, beside a question mark box.') })
          },
          {
            type: 'chain',
            title: q('Vai trò trong hai lưới thức ăn và ao cần gì để giữ chuồn chuồn?', 'Role across two food webs and what ponds need'),
            items: [
              { svg: figTwoWebs, alt: altTwoWebs,
                text: q('Chuồn chuồn nối hai **lưới thức ăn**, ăn dưới ao rồi bay lên cạn làm mồi cho chim, nhện, thằn lằn.', 'Dragonflies link two **food webs**, feeding in ponds then flying onto land where birds, spiders and lizards eat them.') },
              { svg: figFishPred, alt: q('Bên trái là ao thả nhiều cá ăn mồi sống chỉ còn ít ấu trùng; bên phải là ao ít cá có nhiều ấu trùng.', 'Left: a pond crowded with predatory fish and few larvae; right: a pond with few fish and more larvae.'),
                text: q('Chính **ấu trùng** cũng là **con mồi** của cá. Ao thả cá ăn mồi sống dày thì ít **ấu trùng**.', '**Larvae** are also **prey** for fish. Ponds stocked thickly with predatory fish hold few **larvae**.') },
              { svg: figFieldData, alt: q('Bên trái là ấu trùng săn lăng quăng với số đo khoảng 40 con mỗi ngày trong bể thử; bên phải là chuồn chuồn lớn bắt muỗi đạt 67–79% trong nhà kính.', 'Left: a larva hunting mosquito larvae at about 40 per day in test tanks; right: an adult catching 67–79% in a greenhouse.'),
                text: q('Trong bể thử, một **ấu trùng** ăn khoảng 40 lăng quăng mỗi ngày; con lớn săn muỗi trúng 67–79% trong nhà kính.', 'In test tanks one **larva** eats about 40 mosquito larvae a day; adults caught 67–79% of mosquitoes in a greenhouse.') },
              { svg: figPondNeeds, alt: altPondNeeds,
                text: q('Con lớn lại cần bãi cỏ, ruộng quanh ao để săn mồi. Mất một trong hai nơi là vòng đời đứt đoạn.', 'Adults also need grass and fields around the pond to hunt. Lose either place and the life cycle breaks.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Gộp 31 nghiên cứu ở 14 nước, một ấu trùng trong bể thử ăn trung bình khoảng 40 lăng quăng mỗi ngày (20–60); ngoài ao thật có thể khác.', 'Across 31 studies in 14 countries, one larva in a tank ate about 40 mosquito larvae daily (20–60); wild ponds may differ.') },
          {
            type: 'check',
            question: mc('b8vn-c2', 'real-world',
              q('Giả sử trường có một ao nhỏ và muốn vài tháng nữa thấy chuồn chuồn bay quanh ao. Trong bốn cách sau, cách nào hợp nhất?',
                'Suppose a school has a small pond and wants dragonflies flying around it in a few months. Which of these four actions fits best?'),
              [
                [q('Để vài khóm cỏ lác nhô khỏi nước và không thả cá ăn mồi sống', 'Leave a few emergent sedge clumps and skip predatory fish'),
                  q('Cỏ lác cho ấu trùng chỗ bám, leo lên lột xác, còn không thả cá ăn mồi sống giúp ấu trùng sống sót.', 'Sedge gives larvae climbing stems for moulting, and skipping predatory fish helps them survive.'), true],
                [q('Thả thật nhiều cá rô xuống ao để nước ao luôn khoẻ mạnh', 'Stock plenty of predatory perch so the pond stays lively'),
                  q('Cá rô là loài ăn mồi sống. Thả thật nhiều cá rô xuống thì số ấu trùng dưới ao sẽ tăng hay giảm?', 'Perch eat live prey. If you stock many perch, will underwater dragonfly larvae rise or fall?')],
                [q('Tháo cạn toàn bộ ao để cọ rửa đáy thật sạch mỗi tuần', 'Drain the whole pond weekly to scrub the bottom clean'),
                  q('Ấu trùng chuồn chuồn cần sống dưới nước nhiều tuần tới nhiều tháng. Tháo cạn mỗi tuần thì chúng ra sao?', 'Dragonfly larvae live underwater for weeks to months. What happens if you drain the pond weekly?')],
                [q('Bắt chuồn chuồn lớn nơi khác thả về, còn ao vẫn trơ trụi không cây', 'Bring adult dragonflies from elsewhere while leaving the pond bare'),
                  q('Chuồn chuồn lớn bay đi nơi khác được, còn thế hệ mới muốn lớn lên từ ao trống cây thì gặp khó gì?', 'Brought-in adults can fly away, and what blocks a new generation in a pond with no emergent plants?')]
              ],
              q('Để vài khóm cỏ lác nhô khỏi nước và tránh thả cá ăn mồi sống giúp ấu trùng có nơi trú, ít bị ăn và có chỗ leo lên lột xác. Tháo cạn ao hằng tuần hay thả nhiều cá đều làm mất ấu trùng.',
                'Keeping emergent sedge clumps and avoiding predatory fish lets larvae shelter, survive and climb out to moult. Weekly draining or heavy fish stocking wipes out the larvae.'),
              { svg: figC2, alt: q('Cái ao nhỏ trong sân trường có mặt nước trống ở bên trái và khung dấu hỏi ở bên phải.', 'A small school pond on the left beside a question mark box on the right.') })
          },
          { type: 'callout', kind: 'warning', text: q('Bờ ao trơn và nước sâu; chỉ ra ao cùng người lớn, đứng trên bờ mà nhìn, không lội xuống ao và không bẻ cánh chuồn chuồn.', 'Pond banks are slippery and water is deep; go only with an adult, watch from the bank without wading in, and never pull dragonfly wings.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hai khung tóm tắt: vòng đời hai môi trường dưới ao và trên không, cùng hai lưới thức ăn nối nhau.', 'Two summary scenes: a two-habitat life cycle across pond and air, and two linked food webs.') },
        keyPoints: [
          { svg: figEggs, alt: altEggs, text: q('Trứng và ấu trùng sống dưới nước, leo cây lột xác thành con lớn.', 'Eggs and larvae live underwater, then climb stems to moult.') },
          { svg: figTwoHunters, alt: altTwoHunters, text: q('Cả hai đời đều ăn thịt: săn lăng quăng và săn muỗi.', 'Both stages are predators: larvae hunt underwater, adults mid-air.') },
          { svg: figTwoWebs, alt: altTwoWebs, text: q('Chuồn chuồn nối hai lưới thức ăn, mang chất từ ao lên cạn.', 'Dragonflies link two food webs, moving matter from pond to land.') },
          { svg: figPondNeeds, alt: altPondNeeds, text: q('Cần ao bền nước, có cây bờ, ít cá dữ và sạch.', 'Ponds need lasting clean water, bank stems and few predatory fish.') }
        ],
        links: [
          { lesson: 'b8-ecosystem', note: q('Bài này mở rộng bài Hệ sinh thái: một loài sống ở hai môi trường sẽ nối chặt lưới thức ăn dưới nước với trên cạn.', 'Extends Ecosystems: a species living in two habitats links underwater and land food webs tightly.') },
          { lesson: 'b8-populations-communities', note: q('Nối với bài Quần thể và quần xã sinh vật: mất nơi sinh sản làm quần thể chuồn chuồn suy giảm kéo theo đổi cả quần xã.', 'Links to Populations and communities: losing breeding ponds shrinks the dragonfly population and shifts the community.') }
        ]
      },
      practice: {
        questions: [
          mc('b8vn-p1', 'connect',
            q('Nối bài Hệ sinh thái. Giả sử chim ăn rất nhiều chuồn chuồn lớn suốt mùa đẻ (hình). Vài tuần sau, dưới ao dễ đổi ra sao?',
              'Link to Ecosystems. Suppose birds eat many adult dragonflies all breeding season (see figure). Weeks later, what is likely underwater?'),
            [
              [q('Ấu trùng chuồn chuồn tăng vọt vì con lớn bị ăn bớt nên đỡ tranh mồi', 'Dragonfly larvae surge because fewer adults compete for prey'),
                q('Chuồn chuồn lớn săn mồi trên trời, ấu trùng săn dưới nước; lại nữa ấu trùng mới do ai đẻ trứng mà ra?', 'Adults hunt in air while larvae hunt underwater; also, who lays the eggs that become new larvae?')],
              [q('Ít trứng và ít ấu trùng chuồn chuồn hơn, nên lăng quăng dễ đông lên', 'Fewer eggs and dragonfly larvae, so mosquito larvae may rise'),
                q('Ít con lớn đẻ trứng làm ấu trùng dưới ao thưa đi, kéo theo con mồi của chúng là lăng quăng dễ tăng.', 'Fewer breeding adults leave fewer underwater larvae, so their prey—mosquito larvae—can increase.'), true],
              [q('Dưới ao không đổi gì vì chim chỉ săn mồi ở trên cạn chứ không lặn', 'Nothing changes underwater because birds only hunt on land'),
                q('Chim không lặn xuống ao, nhưng con vật mà chim ăn trên cạn có liên quan gì tới số trứng thả xuống ao?', 'Birds never dive in, yet how are the adults they eat tied to the eggs dropped into the pond?')],
              [q('Lăng quăng giảm mạnh vì cá chuyển sang chỉ ăn lăng quăng thay ấu trùng', 'Mosquito larvae drop sharply as fish switch entirely to eating them'),
                q('Khi chim ăn nhiều chuồn chuồn lớn suốt mùa đẻ, tác động trực tiếp nhất tới số trứng và ấu trùng dưới ao là gì?', 'When birds eat many breeding adults, what is the most direct effect on egg and larva numbers below?')]
            ],
            q('Chuồn chuồn lớn ít đi suốt mùa đẻ nên trứng thả xuống ao giảm, kéo theo ít ấu trùng chuồn chuồn hơn. Bớt vật ăn thịt dưới nước khiến lăng quăng dễ đông lên.',
              'Fewer breeding adults mean fewer eggs and fewer dragonfly larvae in the pond. With fewer underwater predators, mosquito larvae can multiply more easily.'),
            { svg: figP1, alt: q('Hai chuỗi thức ăn trên cạn và dưới nước nối qua chuồn chuồn ở bên trái, khung dấu hỏi ở bên phải.', 'Two food chains above and below water linked via dragonflies on the left, beside a question mark box on the right.') }),
          mc('b8vn-p2', 'find-error',
            q('Nhặt thấy một chiếc vỏ rỗng bám trên cọng cỏ ven ao, bạn Huy nói: “Tội nghiệp, một con chuồn chuồn chết khô ở đây.” Bạn Huy nhầm ở đâu?',
              'Finding an empty shell clinging to a pondside grass stem, Huy says: “Poor thing, a dragonfly dried up and died right here.” Where is Huy wrong?'),
            [
              [q('Đó là tổ kén nhộng của chuồn chuồn đang ngủ chờ mùa mưa năm sau', 'It is a dragonfly pupa cocoon sleeping until next rainy season'),
                q('Chuồn chuồn có trải qua giai đoạn nhộng hay không? Con xem lại vòng đời của nó nhé.', 'Do dragonflies have a pupa stage at all? Check their life cycle again.')],
              [q('Con vật bị chim ăn mất phần thịt, chỉ chừa lại lớp vỏ cứng bên ngoài', 'A bird ate the soft parts and left only the hard outer shell behind'),
                q('Vỏ chỉ nứt gọn một đường dọc lưng. Bị chim mổ ăn thì vỏ có còn nguyên thế không?', 'The shell has one neat split along its back. Would a pecked shell stay that whole?')],
              [q('Con chuồn chuồn thật vẫn nằm ngủ bên trong vỏ để tránh chim săn mồi', 'The live dragonfly is still sleeping inside the shell to hide from birds'),
                q('Đề bài nói chiếc vỏ đã rỗng. Vì sao trên lưng vỏ lại rỗng không còn con vật bên trong?', 'The prompt says the shell is empty. Why is no living insect left inside it?')],
              [q('Đó chỉ là lớp vỏ cũ bỏ lại sau khi con có cánh tách lưng bay đi', 'It is only the shed old skin left after the winged adult crawled out'),
                q('Lớp vỏ rỗng trên cọng cỏ là dấu vết của lần lột xác thành công, không phải con chuồn chuồn chết.', 'An empty shell on a stem is proof of a successful final moult, not a dead dragonfly.'), true]
            ],
            q('Chiếc vỏ rỗng trên cọng cỏ là vỏ lột bỏ lại khi ấu trùng leo khỏi nước, nứt lưng và hóa thành chuồn chuồn có cánh. Thấy nhiều vỏ rỗng chứng tỏ ao đang nuôi được nhiều chuồn chuồn.',
              'The empty shell on the stem is the shed skin left behind when a larva climbed out, split its back and became a winged adult. Many empty shells show the pond is producing dragonflies.'),
            { svg: figP2, alt: q('Vỏ rỗng màu nâu bám trên cọng cỏ nhô khỏi nước ở bên trái, khung dấu hỏi ở bên phải.', 'An empty brown shell clinging to a grass stem above water on the left, beside a question mark box on the right.') }),
          mc('b8vn-p3', 'what-if',
            q('Giả sử năm ấy mưa ít nên ao cạn sớm hơn mọi năm một tháng, đúng lúc ấu trùng chuồn chuồn mới lớn được một nửa. Mùa ấy chuồn chuồn trên ruộng ra sao?',
              'Suppose low rainfall dries a pond one month earlier than usual, while dragonfly larvae are only half grown. How will dragonflies over the fields fare that season?'),
            [
              [q('Thưa hẳn vì phần lớn ấu trùng chưa đủ lớn để lên bờ nên chết khi ao cạn', 'Much fewer, as most half-grown larvae die when the pond dries'),
                q('Ấu trùng mới lớn được một nửa chưa thể mọc cánh bay đi được, nên ao cạn sớm làm phần lớn chúng chết.', 'Half-grown larvae cannot sprout wings early, so an early dry-out kills most of them.'), true],
              [q('Vẫn đông như mọi năm vì ấu trùng tự vội lột xác thành con có cánh sớm', 'Just as many, as larvae rush to moult into winged adults early'),
                q('Một ấu trùng mới lớn được một nửa đã có đủ cơ thể và mầm cánh để hóa thành con lớn ngay chưa?', 'Has a half-grown larva developed enough body and wings to become an adult right away?')],
              [q('Đông hơn mọi năm vì ấu trùng bò lên ruộng khô săn muỗi ngay dưới đất', 'More than usual, as larvae crawl onto dry fields to hunt on land'),
                q('Ấu trùng chuồn chuồn thở bằng mang trong nước. Ra khỏi nước trên đất khô lâu ngày, chúng có sống nổi không?', 'Dragonfly larvae breathe with gills underwater. Can they survive long on dry land?')],
              [q('Không đổi vì ấu trùng ngủ khô dưới bùn tới năm sau mới tiếp tục lớn', 'Unchanged, as larvae sleep dry in mud until next year to grow'),
                q('Khi ao cạn hoàn toàn lúc ấu trùng mới lớn một nửa, phần lớn ấu trùng có trụ được trên bùn khô không?', 'When a pond dries completely while larvae are half grown, can most survive on dry mud?')]
            ],
            q('Ấu trùng chuồn chuồn thở trong nước và cần đủ thời gian lớn mới lột xác thành con có cánh được. Ao cạn sớm làm phần lớn ấu trùng chưa đủ lớn chết đi, nên chuồn chuồn trên ruộng thưa hẳn.',
              'Dragonfly larvae breathe underwater and need time to mature before moulting into adults. Early drying kills most half-grown larvae, leaving far fewer dragonflies over the fields.'),
            { svg: figP3, alt: q('Đáy ao nứt nẻ cạn nước dưới nắng với một ấu trùng còn nhỏ ở bên trái, khung dấu hỏi ở bên phải.', 'A dry cracked pond bed under the sun with a small larva on the left, beside a question mark box on the right.') }),
          {
            id: 'b8vn-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử bể có 500 con lăng quăng. Thả 4 ấu trùng chuồn chuồn, mỗi con ăn 30 con/ngày; mỗi ngày nở 20 con mới. Sau 3 ngày còn mấy con?',
              'Suppose a tank has 500 mosquito larvae. Add 4 dragonfly larvae eating 30 each per day, while 20 hatch daily. After 3 days, how many remain?'),
            figure: { svg: figP4, alt: q('Bốn ô số liệu giả sử: bắt đầu 500 lăng quăng, 4 ấu trùng ăn 30 con mỗi ngày, nở thêm 20 con mỗi ngày và tính sau 3 ngày, cùng ô dấu hỏi.', 'Four supposed data tiles: 500 larvae start, 4 dragonfly larvae eating 30 each per day, 20 new per day, after 3 days, plus a question mark.') },
            answer: 200, tolerance: 0, unit: q('con', 'larvae'),
            commonErrors: [
              { value: 140, feedback: q('Con mới tính phần bị ăn đi. Mỗi ngày trong bể còn có bao nhiêu con lăng quăng mới nở thêm?', 'You only counted what was eaten. How many new mosquito larvae hatch in the tank each day?') },
              { value: 400, feedback: q('400 con mới là số lăng quăng còn lại sau 1 ngày. Đề hỏi sau 3 ngày cơ mà.', '400 is only how many remain after 1 day. The question asks after 3 days.') },
              { value: 80, feedback: q('Con đã trừ luôn số lăng quăng mới nở. Lăng quăng mới nở làm số trong bể tăng thêm hay giảm đi?', 'You subtracted the newly hatched larvae too. Do newly hatched larvae add to or reduce the tank total?') }
            ],
            wrongFeedback: q('Mỗi ngày 4 ấu trùng ăn mất bao nhiêu con, nở thêm bao nhiêu con, vậy sau mỗi ngày bể giảm đi thật sự bao nhiêu?', 'Each day how many are eaten and how many hatch, so what is the real net drop per day?'),
            hint: q('Tính lượng giảm ròng của 1 ngày (số bị ăn trừ số mới nở), rồi tính cho 3 ngày.', 'Find the net drop for 1 day (eaten minus newly hatched), then work out 3 days.'),
            explain: q('Mỗi ngày 4 ấu trùng ăn 4 · 30 = 120 con, nhưng nở thêm 20 con nên mỗi ngày giảm 120 − 20 = 100 con. Sau 3 ngày còn 500 − 3 · 100 = 200 con.',
              'Each day 4 larvae eat 4 · 30 = 120, while 20 hatch, so the net drop is 120 − 20 = 100 per day. After 3 days, 500 − 3 · 100 = 200 larvae remain.')
          },
          {
            id: 'b8vn-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm chặng sau theo đúng trình tự một vòng đời chuồn chuồn từ lúc bắt đầu.',
              'Put these five stages in the right order from the start of a dragonfly’s life cycle.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Con cái bay là là rồi chạm bụng xuống mặt nước thả trứng', 'A female skims low and dips her abdomen to drop eggs in water') },
              { text: q('Ấu trùng nhỏ không cánh nở ra và bắt đầu sống dưới nước', 'A tiny wingless larva hatches and begins living underwater') },
              { text: q('Ấu trùng lột xác nhiều lần dưới ao, mầm cánh lộ dần trên lưng', 'The larva moults several times underwater as wing pads appear') },
              { text: q('Ấu trùng leo lên cọng cỏ nhô khỏi mặt nước để lột vỏ lần cuối', 'The larva climbs a grass stem above water for its final moult') },
              { text: q('Cánh khô và cứng lại, con vật rời cọng cỏ bay đi săn mồi', 'Its wings dry and harden, and the insect leaves the stem to hunt') }
            ],
            wrongFeedback: q('Với mỗi chặng, con tự hỏi chặng nào phải xảy ra ngay trước đó thì con vật mới tới được bước này?', 'For each stage, ask which event must finish right before the insect can reach this step.'),
            hint: q('Con thử lần theo môi trường sống: từ mặt nước xuống đáy ao, rồi từ đáy ao trở lại không khí.', 'Trace the habitat shift: from water surface down into the pond, then back up into the air.'),
            explain: q('Vòng đời bắt đầu khi con cái thả trứng xuống nước, trứng nở ra ấu trùng sống và lột xác nhiều lần dưới ao. Tới lần cuối, ấu trùng leo lên cọng cỏ ngoài mặt nước rồi chờ cánh khô cứng để bay đi.',
              'Life begins when a female drops eggs in water, hatching into larvae that live and moult underwater. Finally, the larva climbs a stem above water and waits for its wings to dry and harden before flying.')
          },
          mc('b8vn-p6', 'real-world',
            q('Bảng ghi bốn ao giả sử (số tháng có nước, số cá/10 m²). Loài này cần ít nhất 8 tháng nước và không quá 2 cá/10 m². Chọn ao nào?',
              'Four supposed ponds (months wet, fish per 10 m²). This species needs at least 8 wet months and at most 2 fish per 10 m². Which pond fits?'),
            [
              [q('Ao A, vì có nước tới 11 tháng nên ấu trùng dư thời gian lớn', 'Pond A, as 11 wet months give larvae plenty of time to grow'),
                q('Ao A đủ tháng có nước thật, nhưng con nhìn sang cột số cá ăn mồi sống trên 10 m² xem có vượt mức không?', 'Pond A has enough wet months, yet check the predatory fish per 10 m² column—is it within the limit?')],
              [q('Ao B, vì không có con cá ăn mồi sống nào săn ấu trùng dưới ao', 'Pond B, as there are zero predatory fish hunting larvae there'),
                q('Ao B không có cá, nhưng chỉ có nước mấy tháng trong năm? Có đủ 8 tháng không?', 'Pond B has no fish, yet how many wet months does it hold? Does that reach 8 months?')],
              [q('Ao C, vì có nước 10 tháng và chỉ có 1 con cá trên 10 m²', 'Pond C, with 10 wet months and only 1 fish per 10 m²'),
                q('Ao C đạt cả hai điều kiện: 10 tháng có nước (≥ 8) và 1 con cá trên 10 m² (≤ 2).', 'Pond C meets both needs: 10 wet months (≥ 8) and 1 fish per 10 m² (≤ 2).'), true],
              [q('Ao D, vì có nước 4 tháng và số cá ít hơn ở ao A', 'Pond D, with 4 wet months and fewer fish than Pond A'),
                q('Con so cả hai cột của ao D với mức yêu cầu: ít nhất 8 tháng có nước và không quá 2 con cá.', 'Compare both columns of Pond D with the requirements: at least 8 wet months and at most 2 fish.')]
            ],
            q('Chỉ ao C thỏa cả hai điều kiện: 10 tháng có nước (ít nhất 8 tháng) và 1 con cá trên 10 m² (không quá 2 con). Ao A quá nhiều cá, ao B cạn quá sớm, ao D hỏng cả hai.',
              'Only Pond C meets both needs: 10 wet months (at least 8) and 1 fish per 10 m² (at most 2). Pond A has too many fish, Pond B dries too soon, and Pond D fails both.'),
            { svg: figP6, alt: q('Bảng bốn ao giả sử: A 11 tháng và 15 cá; B 3 tháng và 0 cá; C 10 tháng và 1 cá; D 4 tháng và 12 cá trên 10 m².', 'Table of four supposed ponds: A 11 months and 15 fish; B 3 months and 0 fish; C 10 months and 1 fish; D 4 months and 12 fish per 10 m².') })
        ]
      },
      apply: {
        intro: q('Ba tình huống về thuốc trừ sâu ven ao, thử nghiệm cọng cây bờ ao và trò chuyện với bác tổ trưởng. Các tình huống đều là giả sử.',
          'Three situations about field pesticide near a pond, testing pondside stems and answering a neighbourhood leader. All situations are made up.'),
        questions: [
          mc('b8vn-a1', 'real-world',
            q('Giả sử hai ao cạnh nhau đều nhiều nước và cỏ. Ao sát ruộng vừa phun thuốc trừ sâu có ít ấu trùng, ao kia nhiều. Nghi gì trước và kiểm sao?',
              'Suppose two ponds both have water and grass. One beside a sprayed field has few larvae; the other has many. What should you suspect and check?'),
            [
              [q('Nghi nắng chiếu lệch giữa hai ao; đo độ dài bóng cây bên bờ lúc trưa', 'Suspect uneven sunlight; measure bank tree shadows at noon'),
                q('Đề bài nêu sự khác biệt lớn nhất giữa hai ao nằm ở việc gì vừa xảy ra bên cạnh một ao?', 'What is the biggest difference the prompt mentions right beside one of the two ponds?')],
              [q('Nghi chuồn chuồn lớn chê cỏ ao đó; đếm số cọng cỏ quanh hai bờ', 'Suspect adults disliked its grass; count grass stems around both banks'),
                q('Đề nói cả hai ao đều nhiều nước và cỏ. Còn yếu tố nào mới xuất hiện ở riêng một ao?', 'Both ponds have plenty of water and grass. Which new factor appeared beside only one pond?')],
              [q('Nghi ao ấy nhiều cá hơn; cứ chờ sang năm xem ấu trùng có đông lại', 'Suspect more fish there; just wait until next year to see if larvae return'),
                q('Số cá cũng đáng xem. Nhưng chờ sang năm có cho biết việc gì vừa xảy ra ở ao này không?', 'Fish are worth counting. But would waiting a year tell you what just happened to this pond?')],
              [q('Nghi thuốc trừ sâu trôi xuống ao; xem rãnh thoát nước, hỏi ngày phun', 'Suspect pesticide runoff; check drains and spraying dates'),
                q('Kiểm tra rãnh thoát nước từ ruộng xuống ao, hỏi ngày phun thuốc và so thêm số cá giúp kiểm đúng nguyên nhân.', 'Checking runoff paths from the field, asking when it was sprayed and checking fish counts tests the likely cause.'), true]
            ],
            q('Khi hai ao giống nhau về nước và cỏ mà ao sát ruộng vừa phun thuốc lại vắng ấu trùng, nên nghi thuốc trừ sâu theo nước chảy xuống ao trước. Cùng người lớn xem rãnh thoát nước, hỏi ngày phun và xem thêm số cá hai ao.',
              'When two similar ponds differ sharply right after nearby spraying, suspect pesticide runoff first. With adults, check drainage paths from the field, spraying dates and fish counts in both ponds.'),
            { svg: figA1, alt: q('Hai ao cạnh nhau đều nhiều nước và cỏ nhưng ao bên trái rất ít ấu trùng, ao bên phải nhiều ấu trùng, kèm khung dấu hỏi.', 'Two neighbouring ponds both with water and grass, left pond with very few larvae and right pond with many, beside a question mark box.') }),
          mc('b8vn-a2', 'real-world',
            q('Giả sử con muốn kiểm xem cọng cây nhô khỏi nước có giúp chuồn chuồn lột xác không. Cùng người lớn bày phép thử nào công bằng nhất?',
              'Suppose you want to test whether stems poking out of water help dragonflies moult. With an adult, which test setup is fairest?'),
            [
              [q('So một ao có cỏ với một cái giếng sâu rồi đếm vỏ rỗng đúng một sáng', 'Compare a grassy pond with a deep well and count shells one morning'),
                q('Cái ao và cái giếng khác nhau quá nhiều thứ (nước, nắng, sinh vật), lại chỉ đếm một sáng thì có công bằng không?', 'A pond and a deep well differ in many ways, and counting just one morning—is that a fair comparison?')],
              [q('Hai góc cùng một ao, cùng sâu và nắng; chỉ khác cắm que, đếm vỏ nhiều sáng', 'Two corners of one pond, same depth and sun; test stems over days'),
                q('Giữ cùng một ao, cùng độ sâu và ánh nắng, chỉ đổi một yếu tố là cọng cắm rồi đếm vỏ rỗng nhiều sáng là phép thử công bằng.', 'Keeping the same pond, depth and sunlight while changing only the stems and counting over several mornings is a fair test.'), true],
              [q('Cắm que khắp cả ao rồi xem tuần sau có thấy nhiều chuồn chuồn bay hơn không', 'Put sticks all around the whole pond and see if more adults fly next week'),
                q('Nếu không có góc đối chứng để so sánh thì sao biết nhiều chuồn chuồn hơn là nhờ que hay nhờ thời tiết?', 'Without a comparison corner without sticks, how would you know whether any change came from sticks or weather?')],
              [q('Bắt ấu trùng bỏ lên bàn khô có cắm que xem chúng có leo lên lột xác không', 'Place larvae on a dry table with sticks to see if they climb and moult'),
                q('Ấu trùng thở trong nước; bỏ lên bàn khô sẽ làm hại chúng chứ không kiểm được việc leo từ ao lên.', 'Larvae breathe underwater; putting them on a dry table harms them instead of testing pond emergence.')]
            ],
            q('Phép thử công bằng chỉ đổi đúng một yếu tố cần kiểm (có hay không có que nhô khỏi nước), còn độ sâu, nắng và nước giữ giống nhau trong cùng một ao, và đếm vỏ rỗng nhiều sáng liên tiếp cùng người lớn.',
              'A fair test changes only the one factor being tested (stems present or absent) while keeping pond, depth and sunlight the same, counting empty shells over several mornings with an adult.'),
            { svg: figA2, alt: q('Một cái ao chia hai góc bằng nét đứt: một góc có khóm cỏ nhô khỏi nước, góc kia trống, bên phải là khung dấu hỏi.', 'One pond split into two corners by a dashed line: one corner with emergent stems and one bare, beside a question mark box.') }),
          {
            id: 'b8vn-a3', type: 'open', kind: 'explain',
            prompt: q('Bác tổ trưởng nói: “Ao có chuồn chuồn ăn muỗi rồi, nhà mình khỏi cần đậy chum nước nữa.” Con trả lời bác thế nào?',
              'The neighbourhood leader says: “The pond already has dragonflies eating mosquitoes, so we do not need to cover our water jars.” How do you reply?'),
            figure: { svg: figA3, alt: q('Khung trung tính vẽ mặt ao có chuồn chuồn bay bên trái và chum nước để mở trên sân bên phải, kèm khung dấu hỏi.', 'A neutral frame showing a pond with a dragonfly on the left and an open yard water jar on the right, beside a question mark box.') },
            points: [
              q('Chuồn chuồn giúp giảm bớt muỗi ở ao nhưng không thể diệt hết sạch muỗi.', 'Dragonflies help lower mosquito numbers at ponds but cannot wipe them out.'),
              q('Lăng quăng còn sinh trong chum, lốp xe, chậu cây quanh nhà nơi chuồn chuồn ít đẻ.', 'Mosquito larvae also breed in jars, tyres and pots where dragonflies rarely lay.'),
              q('Vẫn cần đậy kín nắp chum và đổ bỏ nước đọng quanh nhà để tránh muỗi.', 'We still need to cover water jars tightly and empty standing water at home.')
            ],
            model: q('Thưa bác, chuồn chuồn ăn lăng quăng và muỗi quanh ao nên rất có ích, nhưng chúng không diệt hết muỗi được ạ. Nhiều lăng quăng sinh ngay trong chum nước, lốp xe hay chậu cây trong sân, chỗ chuồn chuồn ít tới đẻ. Nhà mình vẫn cần đậy kín nắp chum và đổ nước đọng ạ.',
              'Dragonflies eat mosquito larvae and adults around the pond, yet cannot wipe out all mosquitoes. Many larvae breed inside yard jars, old tyres and plant pots where dragonflies rarely lay. We still need to cover jars and empty standing water.'),
            explain: q('Chuồn chuồn góp phần kìm bớt muỗi ở ao, nhưng muỗi còn đẻ trong các vật chứa nước nhỏ quanh nhà như chum, lốp xe, chậu cây. Vì vậy vẫn phải đậy kín chum và đổ nước đọng thường xuyên.',
              'Dragonflies help curb mosquitoes at ponds, yet mosquitoes also lay in small containers around homes such as jars, tyres and pots. Covering jars and emptying standing water remain essential.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (không ra ao): gấp đôi một tờ giấy, nửa dưới tô xanh làm nước, nửa trên làm không khí. Vẽ năm chặng đời chuồn chuồn vào đúng nửa của nó, ghi cạnh mỗi chặng nó ăn gì và ai ăn nó. Che nửa dưới lại rồi viết 2 câu nói điều gì sẽ mất.',
          'At-home task (no pond visit): fold a sheet of paper in half, colour the lower half blue for water and keep the upper half as air. Draw the five dragonfly life stages in their proper halves, noting what each eats and what eats it. Cover the bottom half and write 2 sentences on what would be lost.')
      },
      review: {
        cards: [
          { id: 'b8vn-r1', front: q('Vòng đời chuồn chuồn diễn ra ở những môi trường nào và có qua giai đoạn nhộng không?', 'Which habitats does a dragonfly’s life cycle span, and does it have a pupa stage?'),
            back: q('Trứng và ấu trùng sống dưới nước nhiều tuần tới nhiều tháng (có loài hơn một năm), thở bằng mang trong ruột sau. Lột xác nhiều lần rồi leo lên cọng cây nhô khỏi nước cho lần lột xác cuối thành con có cánh, không qua nhộng.', 'Eggs and larvae live underwater for weeks to months (over a year in some species), breathing via rear-gut gills. After several moults, the larva climbs an emergent stem for its final moult into a winged adult, with no pupa stage.') },
          { id: 'b8vn-r2', front: q('Ấu trùng và chuồn chuồn lớn ăn gì, và chúng nối hai lưới thức ăn thế nào?', 'What do dragonfly larvae and adults eat, and how do they link two food webs?'),
            back: q('Cả hai đều là vật ăn thịt: ấu trùng săn lăng quăng, giun nhỏ, nòng nọc nhỏ bằng môi dưới có kẹp; con lớn bắt muỗi, ruồi, bướm nhỏ khi bay. Chuồn chuồn ăn dưới ao rồi lên cạn làm mồi cho chim, nhện, thằn lằn, mang chất từ ao lên cạn.', 'Both are predators: larvae grab mosquito larvae, small worms and tadpoles with a hinged lower lip; adults catch mosquitoes, flies and small moths mid-air. Feeding in ponds then becoming prey for land birds, spiders and lizards moves matter from pond to land.') },
          { id: 'b8vn-r3', front: q('Vì sao ao thả quá nhiều cá ăn mồi sống hoặc kè bờ xi măng trơn lại ít chuồn chuồn?', 'Why do ponds with many predatory fish or steep smooth concrete banks have few dragonflies?'),
            back: q('Cá ăn mồi sống săn chính ấu trùng chuồn chuồn dưới ao. Còn bờ xi măng dựng đứng trơn và thiếu cọng cây nhô khỏi nước khiến ấu trùng không leo lên mặt thoáng để lột xác lần cuối được.', 'Predatory fish eat dragonfly larvae underwater. Meanwhile, steep smooth concrete walls with no emergent stems prevent larvae from climbing out of the water for their final moult.') },
          { id: 'b8vn-r4', front: q('Một cái ao cần đủ những điều kiện nào để giữ được đàn chuồn chuồn?', 'What conditions does a pond need to support a dragonfly population?'),
            back: q('Ao cần có nước đủ lâu không cạn quá sớm, ít thuốc trừ sâu, ít cá ăn mồi sống, có cọng cây nhô khỏi nước để ấu trùng leo lên lột xác, và có bãi cỏ, ruộng quanh ao cho con lớn săn mồi.', 'A pond needs water that does not dry too soon, little pesticide, few predatory fish, emergent stems for final moulting, and nearby grass or fields for adults to hunt.') },
          { id: 'b8vn-r5', front: q('Có chuồn chuồn ở ao rồi có cần đậy chum nước không, và cần nhớ an toàn gì khi ngắm chuồn chuồn?', 'With dragonflies at the pond, must we still cover water jars, and what safety rules apply?'),
            back: q('Vẫn phải đậy nắp chum và đổ nước đọng vì muỗi đẻ trong chum, lốp xe, chậu cây quanh nhà nơi chuồn chuồn ít tới. Bờ ao trơn và nước sâu nên chỉ ra ao cùng người lớn, đứng trên bờ nhìn, không lội xuống và không bẻ cánh chuồn chuồn.', 'Yes—mosquitoes breed in yard jars, tyres and plant pots where dragonflies rarely lay. Pond banks are slippery and water is deep, so go only with an adult, watch from the bank without wading in, and never pull dragonfly wings.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
