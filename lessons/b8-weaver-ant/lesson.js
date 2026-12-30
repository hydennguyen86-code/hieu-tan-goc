/* Lesson: b8-weaver-ant — Kiến vàng: sao nhà vườn cam lại bắc dây cho kiến đi? /
 * Weaver ants: why do citrus growers string up bridges for ants?:
 * kiến vàng sống trên tán cây, không đào tổ dưới đất; kiến thợ nối thân nhau thành chuỗi kéo mép lá lại gần rồi ngậm
 * ấu trùng đưa qua lại để tơ của ấu trùng dán các lá thành tổ rỗng (kiến lớn không nhả tơ); một đàn lập nhiều tổ trên
 * nhiều cây, giữ lãnh thổ và đi săn côn trùng (bọ xít, sâu ăn lá, rầy mềm) về nuôi ấu trùng; quan hệ kiến với sâu là
 * động vật ăn thịt – con mồi, còn cây được nhờ gián tiếp; kiến vàng ngại xuống đất nên khi hai tán cây không chạm nhau,
 * nhà vườn giăng dây hoặc gác sào tre làm cầu; kiến hôi cạnh tranh chỗ ở và đánh kiến vàng, còn hai đàn kiến vàng khác
 * nhau cũng đánh nhau nên người ta lấy các tổ trên cùng một cây; thuốc trừ sâu giết luôn kiến (thử nghiệm cho thấy hôm
 * sau chết nhiều dưới gốc và 2 tuần sau chưa đông lại); kiến không trị được mọi sâu hại (sâu vẽ bùa chui trong lá;
 * khảo sát 1998 thấy vườn có kiến vẫn phải xử lí nhiều nhất cho sâu vẽ bùa và rầy mềm), lại có thể giữ vài loài rầy
 * để lấy dịch ngọt (vườn xoài Thái Lan bị hại hoa và lỗ), và cho ăn quá nhiều khiến kiến bớt đi săn; an toàn khi gặp
 * tổ kiến vàng và chai thuốc trừ sâu (bài mở rộng phần Hệ sinh thái, KHTN 8).
 *
 * Kĩ năng đo:
 * - b8-wa-why: b8wa-c1 b8wa-p1 b8wa-p2 b8wa-p3 b8wa-a1
 * - b8-wa-act: b8wa-c2 b8wa-p4 b8wa-p5 b8wa-p6 b8wa-a2 b8wa-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-27; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Van Mele và Nguyễn Thị Thu Cúc (2000), https://doi.org/10.1080/09670870050206073 [trích]:
 *   khảo sát nhà vườn cam quýt Đồng bằng sông Cửu Long; vườn nhiều kiến vàng tốn tiền thuốc chỉ một nửa, năng suất và
 *   thu nhập không kém.
 * - Van Mele, Cúc, van Huis (2002),
 *   https://www.agroinsight.com/downloads/Articles-Sustainable-Agriculture/16_IJPM%20weaver%20ants%202%20-%20Van%20Mele%20et%20al%202002.pdf [trích]:
 *   ít bọ xít, rầy mềm, sâu ăn lá hơn; sâu vẽ bùa và rầy mềm vẫn bị phun nhiều nhất (khảo sát 1998); phun thuốc hôm sau
 *   kiến chết nhiều, sau 2 tuần chưa đông lại.
 * - Luận văn Đại học Wageningen, https://edepot.wur.nl/192729 [trích]:
 *   nhà vườn nối cây bằng sào tre hay dây ni lông; cho kiến ăn ruột cá, ruột gà; kiến đen cản kiến vàng.
 * - Offenberg, Cúc, Wiwatwitaya (2013), https://doi.org/10.20362/am.005015 [trích]:
 *   vườn bưởi và cam ở Việt Nam, trái ngang nhau, vườn kiến lời hơn 47%; vườn xoài Thái Lan lỗ vì kiến giữ rầy bông xoài
 *   lấy dịch ngọt.
 * - Viện Weizmann, https://www.weizmann.ac.il/complex/feinerman/research/nest-construction [trích]:
 *   kiến nối thân kéo lá, dùng tơ của ấu trùng dán lá.
 * - Bảo tàng Field, https://expeditions.fieldmuseum.org/australian-ants/blog/3-green-tree-ants-other-species [trích]:
 *   kiến thợ ngậm ấu trùng đưa qua lại như khâu lá.
 * - Sở Khoa học và Công nghệ Cần Thơ, https://sokhcn.cantho.gov.vn/default.aspx?nid=23422&pid=57 [trích]:
 *   giăng dây; hai đàn lạ đánh nhau; kiến hôi diệt kiến vàng; cho ăn nhiều kiến không đi săn; kiến phun acid formic.
 * - Kiến thức chung: kiến vàng ngại xuống đất, cành đan nhau làm đường đi, tổ cũ lá khô.
 *
 * Quy ước số liệu: hai cây cam A–B ở b8wa-c1, vườn xoài ở b8wa-c2, hàng 12 cây cam với 3 cặp chạm tán ở b8wa-p4,
 * bảng bốn vườn cam A–D mỗi vườn 2 tổ ở b8wa-p6, các tình huống ở b8wa-p3, phần Vận dụng (4 tổ thuộc 4 đàn ở a1,
 * vườn quýt bị sâu vẽ bùa ở a2) và các vườn cam trong trò 1 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-weaver-ant/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, ant = D.ant, larva = D.larva, stinkBug = D.stinkBug,
    caterpillar = D.caterpillar, hopper = D.hopper, leafNest = D.leafNest, citrusTree = D.citrusTree,
    ropeBridge = D.ropeBridge, sprayCloud = D.sprayCloud, minedLeaf = D.minedLeaf,
    checkMark = D.checkMark, crossMark = D.crossMark;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', AMBER = '#d97706', SLATE = '#64748b', ROPE = '#b45309',
    LEAF = '#22c55e', LEAF_DARK = '#15803d', ORCHARD = '#f0fdf4', WARM_BG = '#fffbeb',
    FRUIT = '#f97316', SILK = '#f8fafc';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (%|cây|sợi|tổ|đàn|cặp|vườn|tuần|ngày|phút|giờ|bước|con|m|cm)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (%|trees?|strings?|nests?|colonies?|pairs?|orchards?|weeks?|days?|minutes?|hours?|steps?|ants?|m|cm)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: citrus trees with string bridge -> ? ---------- */
  var figHook = card(
    rect(16, 20, 168, 148, ORCHARD, LINE, 2, 10) +
    citrusTree(58, 154, 0.72, { nest: true, fruits: true, ants: true }) +
    citrusTree(142, 154, 0.72, { fruits: true }) +
    ropeBridge(76, 102, 124, 102, 10) +
    ant(100, 106, 0.65) +
    go(190, 94, 224, 94, SURF, 5) +
    rect(232, 28, 150, 132, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(307, 110, '?', RED, 40) +
    lab(100, 202, 'bắc dây cầu', 'string bridges', AMBER) +
    lab(300, 202, 'giúp ích gì?', 'why keep ants?', BLUE),
    238
  );

  /* ---------- learning part 1: canopy leaf nest, weaving with larval silk, colony territory, predator-prey ---------- */
  var figLeafNest = card(
    rect(16, 22, 168, 148, '#f8fafc', SLATE, 2, 10) +
    rect(28, 114, 144, 44, '#d6d3d1', LINE, 1.6, 6) +
    path('M78,114 Q96,134 114,148', '#78350f', 5, ' stroke-linecap="round"') +
    crossMark(154, 44, 8) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, ORCHARD, GREEN, 2, 10) +
    citrusTree(292, 156, 0.86, { nest: true, fruits: true, ants: true }) +
    checkMark(360, 42) +
    lab(100, 212, 'không đào đất', 'not underground', RED) +
    lab(300, 212, 'tổ trên tán', 'canopy leaf nest', GREEN),
    252
  );

  var figWeave = card(
    rect(16, 22, 168, 148, ORCHARD, LINE, 2, 10) +
    '<ellipse cx="52" cy="96" rx="22" ry="44" fill="' + LEAF + '" stroke="' + LEAF_DARK + '" stroke-width="2"/>' +
    '<ellipse cx="148" cy="96" rx="22" ry="44" fill="' + LEAF + '" stroke="' + LEAF_DARK + '" stroke-width="2"/>' +
    ant(82, 82, 0.8) + ant(114, 82, 0.8, { flip: true }) +
    ant(82, 112, 0.8) + ant(114, 112, 0.8, { flip: true }) +
    go(188, 96, 212, 96, SURF, 4.5) +
    rect(216, 22, 168, 148, WARM_BG, AMBER, 2, 10) +
    leafNest(306, 98, 2.2) +
    ant(264, 80, 1.0, { carry: 'larva' }) +
    path('M286,84 Q298,88 308,82 M288,96 Q300,100 310,94', SILK, 2.6, ' stroke-linecap="round"') +
    lab(100, 212, 'nối thân kéo', 'pull leaves', GREEN) +
    lab(300, 212, 'tơ ấu trùng', 'larval silk', AMBER),
    252
  );

  var figHunt = card(
    rect(16, 22, 368, 148, ORCHARD, LINE, 2, 10) +
    citrusTree(106, 158, 0.92, { nest: true, fruits: true, ants: true }) +
    citrusTree(228, 158, 0.92, { nest: true, fruits: true, ants: true }) +
    leafNest(164, 72, 0.85) +
    ant(306, 112, 1.15, { flip: true, carry: 'worm' }) +
    go(324, 138, 286, 138, AMBER, 4) +
    lab(200, 212, 'nhiều tổ, đi săn mồi', 'many nests, hunting prey', GREEN),
    252
  );

  var figPredPrey = card(
    rect(16, 22, 368, 148, WARM_BG, LINE, 2, 10) +
    path('M36,128 Q190,108 358,124', ROPE, 7, ' stroke-linecap="round"') +
    dot(114, 138, 11, FRUIT, '#c2410c') + dot(292, 136, 11, FRUIT, '#c2410c') +
    stinkBug(168, 86, 1.25) +
    caterpillar(244, 88, 1.15) +
    ant(96, 86, 1.05) + ant(128, 92, 1.05) + ant(312, 88, 1.05, { flip: true }) +
    go(136, 62, 158, 62, AMBER, 4) + go(296, 62, 266, 62, AMBER, 4) +
    lab(100, 212, 'kiến săn sâu', 'ants hunt pests', AMBER) +
    lab(300, 212, 'cây được nhờ', 'tree gains too', GREEN),
    252
  );

  /* ---------- learning part 2: canopy bridge, rivals, spray impact, leafminer limit ---------- */
  var figBridge = card(
    rect(16, 22, 368, 148, ORCHARD, LINE, 2, 10) +
    rect(26, 146, 348, 16, '#d6d3d1', null, 0, 4) +
    citrusTree(96, 152, 0.9, { nest: true, fruits: true, ants: true }) +
    citrusTree(304, 152, 0.9, { fruits: true, ants: true }) +
    ropeBridge(126, 86, 274, 86, 14) +
    ant(168, 92, 0.85) + ant(202, 95, 0.85) + ant(236, 92, 0.85) +
    lab(200, 212, 'ngại đất, đi trên cầu', 'avoid ground, cross line', AMBER),
    252
  );

  var figRivals = card(
    rect(16, 22, 168, 148, '#fef2f2', RED, 2, 10) +
    path('M30,116 H170', ROPE, 6, ' stroke-linecap="round"') +
    ant(68, 104, 1.05, { dark: true }) + ant(132, 104, 1.05, { flip: true }) +
    path('M100,72 L95,88 L105,94 L98,112', RED, 3, ' stroke-linecap="round"') +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, WARM_BG, AMBER, 2, 10) +
    path('M230,116 H370', ROPE, 6, ' stroke-linecap="round"') +
    ant(268, 104, 1.05) + ant(332, 104, 1.05, { flip: true }) +
    path('M300,72 L295,88 L305,94 L298,112', RED, 3, ' stroke-linecap="round"') +
    lab(100, 212, 'kiến hôi đánh', 'black ants fight', RED) +
    lab(300, 212, 'hai đàn lạ', 'rival colonies', AMBER),
    252
  );

  var figSpray = card(
    rect(16, 22, 168, 148, '#fef2f2', RED, 2, 10) +
    citrusTree(100, 154, 0.78, { nest: true }) +
    sprayCloud(64, 54, 0.88) + sprayCloud(136, 58, 0.82) +
    dot(76, 152, 2.5, RED) + dot(92, 154, 2.5, RED) + dot(112, 152, 2.5, RED) + dot(126, 154, 2.5, RED) +
    go(188, 96, 212, 96, RED, 4.5) +
    rect(216, 22, 168, 148, '#f8fafc', SLATE, 2, 10) +
    citrusTree(300, 154, 0.78, { nest: true }) +
    dot(294, 98, 2.5, AMBER) +
    lab(100, 212, 'phun thuốc', 'after spraying', RED) +
    lab(300, 212, '2 tuần vẫn ít', '2 weeks, few', SLATE),
    252
  );

  var figLimits = card(
    rect(16, 22, 368, 148, ORCHARD, LINE, 2, 10) +
    minedLeaf(200, 108, 2.0) +
    ant(168, 60, 1.1) +
    go(194, 62, 228, 84, SLATE, 3.5) +
    crossMark(216, 76, 7) +
    lab(200, 212, 'sâu vẽ bùa chui trong lá', 'leafminer inside the leaf', RED),
    252
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    rect(16, 18, 168, 108, ORCHARD, LINE, 2, 10) +
    leafNest(76, 68, 1.4) +
    ant(142, 68, 1.0, { flip: true, carry: 'worm' }) +
    rect(216, 18, 168, 108, WARM_BG, LINE, 2, 10) +
    citrusTree(256, 118, 0.56, { nest: true, ants: true }) +
    citrusTree(342, 118, 0.56, { fruits: true }) +
    ropeBridge(272, 76, 326, 76, 8) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(100, 168, 'tơ ấu trùng', 'larval silk', GREEN) +
    lab(300, 168, 'bắc dây cầu', 'string bridges', AMBER) +
    lab(100, 228, 'săn sâu hại', 'hunt pests', BLUE) +
    lab(300, 228, 'vẫn có hạn', 'has limits', RED),
    274
  );

  /* ---------- question figures (NO answers shown!) ---------- */
  /* figC1: tree A with ants, tree B with stink bugs, rope bridge + ? */
  var figC1 = card(
    rect(16, 22, 152, 144, ORCHARD, LINE, 2, 10) +
    citrusTree(92, 154, 0.82, { nest: true, fruits: true, ants: true }) +
    rect(232, 22, 152, 144, ORCHARD, LINE, 2, 10) +
    citrusTree(308, 154, 0.82, { fruits: true, bugs: true }) +
    ropeBridge(126, 118, 274, 118, 10) +
    rect(176, 62, 48, 42, '#ffffff', SLATE, 2, 8, ' stroke-dasharray="5 3"') +
    same(200, 92, '?', RED, 28) +
    lab(100, 208, 'A: có kiến', 'A: has ants', GREEN) +
    lab(300, 208, 'B: nối dây', 'B: linked', BLUE),
    248
  );

  /* figC2: mango blooms with hoppers and weaver ants around them + ? */
  var figC2 = card(
    rect(16, 22, 214, 144, WARM_BG, LINE, 2, 10) +
    path('M42,134 Q118,118 194,76', ROPE, 5, ' stroke-linecap="round"') +
    dot(118, 86, 9, '#fde047', AMBER) + dot(136, 74, 9, '#fde047', AMBER) + dot(154, 88, 9, '#fde047', AMBER) +
    hopper(120, 86, 1.0, { drop: true }) + hopper(142, 76, 1.0, { drop: true }) + hopper(154, 90, 1.0) +
    ant(84, 94, 0.9) + ant(184, 102, 0.9, { flip: true }) + ant(126, 126, 0.9) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'nhiều kiến, sao hại bông?', 'many ants, yet ruined?', BLUE),
    248
  );

  /* figP1 (connect): food web with 4 neutral white boxes (citrus, stink bug, weaver ant, songbird) */
  var figP1 = card(
    rect(14, 18, 156, 62, '#ffffff', LINE, 2, 10) +
    lab(92, 44, 'cây cam', 'citrus tree', INK) +
    rect(14, 126, 156, 62, '#ffffff', LINE, 2, 10) +
    lab(92, 152, 'bọ xít', 'stink bug', INK) +
    rect(230, 18, 156, 62, '#ffffff', LINE, 2, 10) +
    lab(308, 44, 'chim sâu', 'songbird', INK) +
    rect(230, 126, 156, 62, '#ffffff', LINE, 2, 10) +
    lab(308, 152, 'kiến vàng', 'weaver ant', INK) +
    go(92, 82, 92, 122, LINE, 3.5) +
    go(174, 157, 226, 157, LINE, 3.5) +
    go(174, 132, 226, 74, LINE, 3.5) +
    go(308, 122, 308, 82, LINE, 3.5) +
    lab(200, 222, 'bớt kiến, mũi tên nào yếu?', 'fewer ants, which weakens?', BLUE),
    262
  );

  /* figP2 (find-error): weaver ants crawling on green citrus twig -> ? */
  var figP2 = card(
    rect(16, 22, 214, 144, ORCHARD, LINE, 2, 10) +
    path('M34,116 Q124,96 212,110', ROPE, 6, ' stroke-linecap="round"') +
    '<ellipse cx="78" cy="76" rx="22" ry="12" fill="' + LEAF + '" stroke="' + LEAF_DARK + '" stroke-width="1.6"/>' +
    '<ellipse cx="152" cy="72" rx="22" ry="12" fill="' + LEAF + '" stroke="' + LEAF_DARK + '" stroke-width="1.6"/>' +
    ant(70, 104, 0.95) + ant(124, 96, 0.95) + ant(176, 102, 0.95, { flip: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'kiến đang ăn lá cam?', 'are ants eating leaves?', RED),
    244
  );

  /* figP3 (what-if): fish scraps hung daily beside leaf nest -> ? */
  var figP3 = card(
    rect(16, 22, 214, 144, WARM_BG, LINE, 2, 10) +
    path('M30,72 H214', ROPE, 6, ' stroke-linecap="round"') +
    leafNest(76, 86, 1.35) +
    path('M156,72 V102', SLATE, 2.2) +
    '<ellipse cx="156" cy="116" rx="24" ry="13" fill="#fca5a5" stroke="' + RED + '" stroke-width="1.8"/>' +
    ant(134, 134, 0.85) + ant(156, 138, 0.85) + ant(178, 134, 0.85, { flip: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'cho ăn sẵn mãi thì sao?', 'fed daily, what happens?', BLUE),
    244
  );

  /* figP4 (numeric): 3 data tiles + ? box, NO answers or intermediates */
  var figP4 = card(
    rect(8, 16, 186, 68, '#e0f2fe', SURF, 2, 10, ' class="p4-tile"') +
    lab(101, 46, '12 cây thẳng', '12 in a row', BLUE) +
    rect(206, 16, 186, 68, '#ffedd5', AMBER, 2, 10, ' class="p4-tile"') +
    lab(299, 46, '3 cặp chạm', '3 pairs touch', AMBER) +
    rect(8, 98, 186, 68, '#dcfce7', GREEN, 2, 10, ' class="p4-tile"') +
    lab(101, 128, 'nối kề nhau', 'link next', GREEN) +
    rect(206, 98, 186, 68, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(299, 144, '?', RED, 34) +
    lab(200, 206, 'cần ít nhất mấy sợi dây?', 'how many strings needed?', RED),
    246
  );

  /* figP5 (order): 5 numbered boxes with soft leaves above 1 and finished leaf nest above 5 */
  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356];
    var s = rect(18, 16, 52, 36, ORCHARD, GREEN, 1.6, 8) +
      '<ellipse cx="38" cy="34" rx="9" ry="6" fill="' + LEAF + '" stroke="' + LEAF_DARK + '" stroke-width="1.2"/>' +
      '<ellipse cx="52" cy="34" rx="9" ry="6" fill="' + LEAF + '" stroke="' + LEAF_DARK + '" stroke-width="1.2"/>' +
      rect(330, 16, 52, 36, WARM_BG, AMBER, 1.6, 8) + leafNest(356, 34, 0.85);
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 74, 54, 62, '#dbeafe', BLUE, 2.5, 10) + same(cx, 114, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 105, xs[i + 1] - 30, 105, LINE, 3.5);
    });
    return card(s, 176);
  })();

  /* figP6 (table): 4 supposed orchards A-D, bridges / black ants / spray, ALL rows neutral white */
  var figP6 = (function () {
    var rows = [
      ['A', 'có', 'yes', 'nhiều', 'many', 'không', 'no'],
      ['B', 'có', 'yes', 'ít', 'few', 'không', 'no'],
      ['C', 'không', 'no', 'ít', 'few', 'không', 'no'],
      ['D', 'có', 'yes', 'ít', 'few', 'mỗi tuần', 'weekly']
    ];
    var s = lab(36, 28, 'Vườn', 'Plot', INK) +
      lab(110, 28, 'Dây', 'Line', AMBER) +
      lab(210, 28, 'Kiến hôi', 'Black ant', SLATE) +
      lab(330, 28, 'Thuốc', 'Spray', RED) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(4, y0, 392, 58, '#ffffff', '#cbd5e1', 1.4, 6) +
        same(36, y0 + 37, r[0], INK) +
        lab(110, y0 + 25, r[1], r[2], INK) +
        lab(210, y0 + 25, r[3], r[4], INK) +
        lab(330, y0 + 25, r[5], r[6], INK);
    });
    return card(s + lab(200, 336, 'vườn nào dễ lan nhất?', 'which spreads best?', BLUE), 376);
  })();

  /* figA1: 1 citrus tree with 4 nests from 4 different colonies -> ? (matches prompt count: 4 nests!) */
  var figA1 = card(
    rect(16, 22, 214, 144, ORCHARD, LINE, 2, 10) +
    citrusTree(122, 156, 0.92, { fruits: false }) +
    leafNest(92, 74, 0.72, { cls: 'a1-nest' }) +
    leafNest(150, 74, 0.72, { cls: 'a1-nest' }) +
    leafNest(96, 104, 0.72, { cls: 'a1-nest' }) +
    leafNest(148, 104, 0.72, { cls: 'a1-nest' }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'treo 4 đàn chung?', 'mix 4 colonies?', BLUE),
    244
  );

  /* figA2: tangerine orchard with weaver ants and leafminer damage -> ? */
  var figA2 = card(
    rect(16, 22, 214, 144, ORCHARD, LINE, 2, 10) +
    citrusTree(72, 154, 0.74, { nest: true, ants: true }) +
    minedLeaf(168, 92, 1.05) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'bị sâu vẽ bùa thì làm gì?', 'leafminers hit, what now?', BLUE),
    244
  );

  /* figA3 (open): strictly neutral — citrus tree with leaf nest and 3 ants + ? box, NO answers drawn */
  var figA3 = card(
    rect(24, 30, 204, 126, '#f8fafc', LINE, 2, 10) +
    citrusTree(104, 148, 0.82, { nest: true, fruits: true }) +
    ant(168, 72, 0.82, { flip: true }) + ant(184, 102, 0.82) + ant(166, 128, 0.82, { flip: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 194, 'có kiến là khỏi chăm?', 'ants mean no more care?', BLUE),
    234
  );

  var altWeave = q('Bên trái là các kiến thợ nối thân kéo hai mép lá xanh lại gần. Mũi tên chỉ sang bên phải là kiến thợ ngậm ấu trùng đưa dọc khe lá dán tơ thành tổ.',
    'Left: worker ants chaining to pull two green leaf edges closer. An arrow points right to a worker moving a larva along the seam so larval silk glues the nest.');
  var altPredPrey = q('Trên cành cam có hai trái cam, một con bọ xít và một con sâu ăn lá; ba con kiến vàng chạy tới săn chúng.',
    'On a citrus branch with two fruits, a stink bug and a caterpillar, three weaver ants move in to hunt them.');
  var altBridge = q('Hai cây cam tách tán trên mặt đất xám, nối nhau bằng sợi dây bắc ngang trên cao có ba con kiến vàng đi qua.',
    'Two separate citrus trees over grey ground joined overhead by a string bridge with three weaver ants crossing.');
  var altLimits = q('Một chiếc lá xanh phóng lớn có đường hầm ngoằn ngoèo của sâu vẽ bùa bên trong; kiến vàng đứng ngoài mặt lá kèm dấu gạch chéo.',
    'A zoomed green leaf with a winding leafminer tunnel inside; a weaver ant walks outside on top with a red cross.');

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
    id: 'b8-weaver-ant',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng phần hệ sinh thái. Nhiều người hay đuổi kiến khỏi vườn, vậy sao nhà vườn cam lại đón kiến vàng lên tán cây và bắc dây cho chúng đi?',
      'An extension of ecosystems. Most people chase ants away, yet citrus growers welcome weaver ants into tree canopies and string up bridges for them. Why?'),
    terms: [
      q('kiến vàng', 'weaver ant'),
      q('thiên địch', 'natural enemy'),
      q('động vật ăn thịt', 'predator'),
      q('con mồi', 'prey'),
      q('cạnh tranh', 'competition'),
      q('quần xã', 'community')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'THVL Tổng Hợp', verified: '2026-12-30', title: q('Dùng kiến vàng kiểm soát dịch hại trong vườn cây', 'Weaver ants controlling orchard pests (Vietnamese)'), url: 'https://www.youtube.com/watch?v=-w8jHJRwTsA' },
      { kind: 'video', lang: 'en', source: 'Ants Documentary', verified: '2026-12-30', title: q('Kiến vàng xây tổ thế nào (tiếng Anh)', 'How weaver ants build their nests'), url: 'https://www.youtube.com/watch?v=RC7yWoDLvTY' }
    ],
    steps: {
      hook: {
        scenario: q('Trên nhiều cây cam, cây bưởi ở miền Tây, từng đàn kiến vàng chạy dọc các cành và kết lá xanh thành tổ lớn ngay trên tán. Lạ ở chỗ, nhà vườn không xua đuổi mà còn buộc dây nối từ cây này sang cây khác cho kiến đi.',
          'In many citrus and pomelo orchards in the Mekong Delta, weaver ants run along branches and weave green leaves into large canopy nests. Strangely, growers do not chase them off; they even tie strings between trees for the ants.'),
        prompt: q('Theo con, vì sao nhà vườn lại chào đón kiến vàng sống trên tán cây cam?',
          'Why do you think citrus growers welcome weaver ants into their tree canopies?'),
        figure: { svg: figHook, alt: q('Bên trái là hai cây cam có tổ lá và sợi dây nối tán với kiến vàng đi qua. Mũi tên chỉ sang khung dấu hỏi.',
          'Left: two citrus trees with a leaf nest and a string bridge with a weaver ant crossing. An arrow points to a question mark box.') },
        options: [
          { text: q('Vì kiến vàng tha đất lên cành để bón thêm chất cho lá', 'Because weaver ants haul soil up branches to feed leaves') },
          { text: q('Vì kiến vàng săn bắt và xua đuổi nhiều loài sâu bọ hại trái', 'Because weaver ants hunt and drive away many insects that harm fruit') },
          { text: q('Vì kiến vàng kéo lá xanh che kín hết mọi trái cam cho đỡ bị nắng gắt', 'Because weaver ants fold green leaves over every single citrus fruit for shade') }
        ],
        answer: 1,
        reveal: q('Kiến vàng không bón cây mà săn côn trùng về nuôi ấu trùng và giữ vùng sống của đàn. Cây cam được nhờ gián tiếp vì bớt sâu hại. Nhưng kiến vàng dựng tổ lá bằng gì, và có phải lúc nào chúng cũng giúp được cây không?',
          'Weaver ants do not fertilise trees; they hunt insects to feed their larvae and defend their territory. Citrus trees gain indirectly with fewer pests. Yet how do weaver ants glue leaf nests, and can they always protect an orchard?')
      },
      explore: {
        intro: q('Các vườn cam ở trò 1 đều là giả sử. Con chọn một câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All citrus orchards in game 1 are supposed models. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'b8-weaver-ant/lab',
        tasks: [
          { id: 'b8wa-t1', auto: true, text: q('Mở Đàn kiến vàng ra sao? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How does the ant colony fare? Get 4 cases right on the first guess.') },
          { id: 'b8wa-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'b8wa-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao sơn lại bảng tên ở cổng vườn hay đổi giỏ hái trái không làm đổi đàn kiến vàng trên tán cây?', 'Answer for yourself, then tick: why does repainting the gate sign or switching harvest baskets not change the weaver ants in the canopy?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Kiến vàng dựng tổ và săn mồi trên tán cây ra sao?', 'How do weaver ants nest and hunt in the canopy?'),
            items: [
              { svg: figLeafNest, alt: q('Bên trái là hang dưới đất bị gạch chéo đỏ. Bên phải là cây cam có tổ lá xanh trên tán kèm dấu tích xanh.', 'Left: an underground burrow with a red cross. Right: a citrus tree with a green leaf nest and a green check.'),
                text: q('Kiến vàng làm tổ bằng lá ngay trên tán cây, không đào tổ dưới đất. Kiến lớn không tự nhả tơ.', 'Weaver ants build leaf nests in tree canopies, never underground. Adult ants cannot spin silk.') },
              { svg: figWeave, alt: altWeave,
                text: q('Kiến thợ nối thân kéo mép lá lại, rồi ngậm ấu trùng đưa qua lại cho tơ dán thành tổ.', 'Workers link bodies to pull leaf edges together, then move larvae back and forth so silk glues the nest.') },
              { svg: figHunt, alt: q('Hai cây cam có nhiều tổ lá xanh trên tán, một con kiến vàng khiêng con sâu về tổ.', 'Two citrus trees with green leaf nests in the canopy and a weaver ant carrying a caterpillar home.'),
                text: q('Một đàn lập nhiều tổ trên nhiều cây, cùng giữ vùng sống và săn sâu bọ về nuôi ấu trùng.', 'One colony builds many nests across trees, defending its territory and hunting insects for its larvae.') },
              { svg: figPredPrey, alt: altPredPrey,
                text: q('Kiến và sâu là động vật ăn thịt với con mồi; cây được nhờ gián tiếp khi kiến đi săn.', 'Ants and pests are predator and prey; the tree gains indirectly while ants hunt and guard space.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Khảo sát ở Đồng bằng sông Cửu Long cho thấy vườn nhiều kiến vàng tốn tiền thuốc khoảng một nửa mà năng suất vẫn không kém.', 'A Mekong Delta survey found citrus orchards rich in weaver ants spent roughly half as much on pesticides with no yield loss.') },
          { type: 'callout', kind: 'myth', text: q('Tổ kiến vàng dán bằng nước bọt hay tơ của kiến lớn? Không. Kiến trưởng thành không nhả tơ; chính ấu trùng mới tiết tơ dán lá.', 'Are weaver ant nests glued with spit or adult silk? No. Adult ants spin no silk; the larvae produce silk to glue the leaves.') },
          {
            type: 'check',
            question: mc('b8wa-c1', 'explain',
              q('Giả sử hai cây cam tách tán đều có bọ xít chích trái; cây A có kiến vàng, cây B không. Nối dây hai cây, cây B dần bớt rụng trái. Vì sao?',
                'Suppose two separated citrus trees both have stink bugs piercing fruit; tree A has weaver ants, tree B does not. After tying a string between them, tree B drops fewer fruits. Why?'),
              [
                [q('Sợi dây buộc ngang giữ cành cây B khỏi rung lắc khi có gió', 'The string holds tree B’s branches steadier in the wind'),
                  q('Gió làm rụng trái hay đề cho biết cả hai cây đang bị bọ xít chích trái?', 'Was wind knocking fruit off, or did the prompt say stink bugs were piercing fruit?')],
                [q('Bọ xít trên cây B sợ sợi dây lạ nên tự bay hết sang vườn cây khác', 'Stink bugs on tree B fear the strange string and fly to another grove'),
                  q('Nếu chỉ buộc một sợi dây lên cành cây không có kiến thì bọ xít có tự bỏ đi không?', 'If you tie a plain string onto a tree with no ants, do stink bugs fly away?')],
                [q('Kiến qua dây sang săn bọ xít, giúp trái cây B ít bị chích hơn', 'Ants cross the string to hunt stink bugs, sparing fruit on tree B'),
                  q('Kiến vàng ngại xuống đất; nhờ sợi dây nối tán, đàn sang cây B săn và xua bọ xít.', 'Weaver ants rarely cross ground; the string lets them reach tree B to hunt and drive off stink bugs.'), true]
              ],
              q('Kiến vàng chủ yếu đi trên cành và ngại xuống đất. Khi buộc dây nối hai tán, đàn từ cây A sang cây B săn và xua bọ xít, nên trái ít bị chích rụng hơn.',
                'Weaver ants mostly travel along branches and avoid the ground. Tying a string lets the colony cross from tree A to tree B to hunt and drive off stink bugs, cutting fruit drop.'),
              { svg: figC1, alt: q('Cây A bên trái có tổ kiến vàng, cây B bên phải có bọ xít, hai cây nối nhau bằng sợi dây có dấu hỏi ở giữa.', 'Tree A on the left has weaver ants, tree B on the right has stink bugs, joined by a string with a question mark between.') })
          },
          {
            type: 'chain',
            title: q('Giữ đàn kiến trong vườn và giới hạn của kiến vàng', 'Keeping weaver ants and what they cannot control'),
            items: [
              { svg: figBridge, alt: altBridge,
                text: q('Kiến ngại xuống đất; tán chưa chạm nhau thì nhà vườn giăng dây hay gác sào tre làm cầu.', 'Weaver ants avoid the ground; where canopies do not touch, growers string up lines or bamboo poles.') },
              { svg: figRivals, alt: q('Bên trái là kiến hôi màu đen đánh kiến vàng trên cành. Bên phải là hai con kiến vàng khác đàn cắn nhau.', 'Left: a dark black ant fighting a weaver ant on a branch. Right: two weaver ants from rival colonies fighting.'),
                text: q('Kiến hôi cạnh tranh chỗ ở, đánh kiến vàng. Hai đàn kiến vàng khác nhau cũng đánh nhau nếu sống chung.', 'Black ants compete for space and fight weaver ants. Two different weaver ant colonies also fight if mixed.') },
              { svg: figSpray, alt: q('Bên trái là đám thuốc phun trên tán cây khiến kiến chết dưới gốc. Bên phải là cây sau 2 tuần vẫn còn rất ít kiến.', 'Left: spray over a tree with dead ants below. Right: the tree 2 weeks later with very few ants left.'),
                text: q('Thuốc trừ sâu giết luôn kiến; thử nghiệm phun cho thấy kiến chết nhiều, 2 tuần sau chưa đông lại.', 'Insecticides kill weaver ants too; one spray trial killed many overnight, and 2 weeks later numbers stayed low.') },
              { svg: figLimits, alt: altLimits,
                text: q('Kiến không trị được mọi sâu hại: sâu vẽ bùa chui sâu trong lá nên kiến khó bắt.', 'Weaver ants cannot control every pest: citrus leafminers tunnel inside leaves where ants can hardly reach.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Thí nghiệm ở vườn bưởi và cam tại Việt Nam: vườn dùng kiến và vườn dùng thuốc cho trái ngang nhau, nhưng vườn kiến lời hơn 47%.', 'A Vietnamese pomelo and citrus trial gave equal harvests for ant and sprayed orchards, yet the ant orchard earned 47% more profit.') },
          { type: 'callout', kind: 'myth', text: q('Có kiến vàng là khỏi lo mọi sâu hại? Không. Khảo sát năm 1998 cho thấy vườn có kiến vẫn hay phải xử lí sâu vẽ bùa và rầy mềm.', 'Do weaver ants stop every orchard pest? No. A 1998 survey showed ant orchards still needed the most control for leafminers and aphids.') },
          {
            type: 'check',
            question: mc('b8wa-c2', 'real-world',
              q('Giả sử vườn xoài nhiều kiến vàng mà bông vẫn hỏng vì rầy; kiến đứng quanh rầy, không ăn mà còn xua bọ khác. Vì sao bông xoài hại nặng?',
                'Suppose a mango orchard has many weaver ants, yet hoppers still ruin blooms while ants stand around them and chase other bugs off. Why are blooms badly harmed?'),
              [
                [q('Kiến giữ đám rầy lại lấy dịch nên rầy đông thêm, hút hỏng bông', 'Ants guard the hoppers for sweet drops, so hoppers multiply'),
                  q('Kiến muốn giữ nguồn dịch ngọt nên che chở cho rầy và xua thiên địch khác, làm rầy đông lên.', 'Ants protect their sweet food source and chase other predators away, letting hoppers grow.'), true],
                [q('Kiến vàng chỉ săn sâu trên cam, không săn côn trùng trên xoài', 'Weaver ants hunt only on citrus, never on mango trees'),
                  q('Kiến vàng vẫn đi săn nhiều loài côn trùng khác; riêng đám rầy này lại có thứ gì hấp dẫn chúng?', 'Weaver ants still hunt many insects; what special thing do these hoppers offer them?')],
                [q('Đám rầy trên bông xoài to và khoẻ hơn nên đuổi hết kiến vàng đi nơi khác', 'Mango hoppers are larger and stronger, so they chase the ants away'),
                  q('Đề nói kiến đứng quanh đám rầy và xua bọ khác tới gần, vậy kiến có bị đuổi đi không?', 'The prompt says ants stand around the hoppers and chase other bugs off—were the ants chased away?')],
                [q('Kiến vàng tự cắn rụng hết bông xoài để lấy chỗ rộng rãi kéo lá làm tổ', 'Weaver ants bite off the mango blooms to clear room for leaf nests'),
                  q('Đề cho biết loài nào làm hỏng bông xoài, và kiến vàng đang làm gì quanh đám rầy?', 'Which insect did the prompt say ruins the blooms, and what are the ants doing around it?')]
              ],
              q('Ở một vườn xoài tại Thái Lan, các nhà khoa học ghi nhận kiến vàng giữ rầy bông xoài để lấy dịch ngọt khiến hoa hỏng và nhà vườn bị lỗ. Khi kiến che chở cho loài rầy hại, cây lại chịu thiệt.',
                'At a mango orchard in Thailand, researchers found weaver ants tended mango leafhoppers for sweet honeydew, ruining blooms and causing losses. When ants guard a pest hopper, the crop suffers.'),
              { svg: figC2, alt: q('Cành xoài có chùm bông với nhiều rầy nhỏ và ba con kiến vàng đứng quanh, bên phải là khung dấu hỏi.', 'A mango shoot with blooms, small hoppers and three weaver ants standing around them, with a question mark box on the right.') })
          },
          { type: 'callout', kind: 'warning', text: q('Kiến vàng cắn đau, phun acid. Đừng chọc tổ, đừng rung cành có tổ; xem cách vài bước cùng người lớn, không đụng chai thuốc trừ sâu.', 'Weaver ants bite hard and spray acid. Never poke nests or shake nest branches; watch a few steps back with an adult, and never touch pesticide bottles.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bên trái là tổ lá và kiến vàng khiêng sâu. Bên phải là hai cây cam nối bằng dây cầu, kèm bốn ý tóm tắt.', 'Left: a leaf nest and a weaver ant carrying a caterpillar. Right: two citrus trees linked by a bridge, with four summary points.') },
        keyPoints: [
          { svg: figWeave, alt: altWeave, text: q('Kiến thợ kéo lá, dùng tơ ấu trùng dán thành tổ trên tán.', 'Workers pull leaves and use larval silk to glue canopy nests.') },
          { svg: figPredPrey, alt: altPredPrey, text: q('Kiến là thiên địch săn sâu hại, giúp cây cam bớt rụng trái.', 'Weaver ants act as natural enemies hunting orchard pests.') },
          { svg: figBridge, alt: altBridge, text: q('Bắc dây nối tán, tránh kiến hôi và hạn chế thuốc trừ sâu.', 'String bridges across canopies, avoid black ants and limit sprays.') },
          { svg: figLimits, alt: altLimits, text: q('Kiến không trị hết mọi sâu hại, như sâu vẽ bùa trong lá.', 'Ants cannot stop every pest, such as leafminers inside leaves.') }
        ],
        links: [
          { lesson: 'b8-ecosystem', note: q('Bài này mở rộng phần Hệ sinh thái: kiến vàng là thiên địch, một mắt xích trong lưới thức ăn của vườn cây.', 'Extends Ecosystems: weaver ants act as predators linked inside an orchard food web.') },
          { lesson: 'b8-populations-communities', note: q('Nối với Quần thể và quần xã sinh vật: kiến vàng và kiến hôi cạnh tranh chỗ sống trong cùng quần xã vườn cam.', 'Links to Populations and communities: weaver ants and black ants compete for space in one orchard community.') }
        ]
      },
      practice: {
        questions: [
          mc('b8wa-p1', 'connect',
            q('Nối với bài Hệ sinh thái. Nhìn lưới thức ăn gồm cây cam, bọ xít, kiến vàng và chim sâu. Nếu đàn kiến vàng giảm mạnh, mũi tên nào yếu đi ngay?',
              'Link to Ecosystems. Look at the food web with citrus tree, stink bug, weaver ant and songbird. If weaver ants drop sharply, which food arrow weakens right away?'),
            [
              [q('Cây cam → bọ xít, vì thiếu kiến thì bọ xít ít ăn trái cam hơn', 'Citrus → stink bug, as fewer ants make stink bugs eat less'),
                q('Bớt loài săn bọ xít thì số bọ xít trên cây cam thường tăng lên hay giảm đi?', 'With fewer predators hunting stink bugs, do stink bugs on citrus usually rise or fall?')],
              [q('Bọ xít → chim sâu, vì chim sâu không tự săn được bọ xít nữa', 'Stink bug → songbird, as songbirds stop hunting stink bugs'),
                q('Trong hình, mũi tên từ bọ xít tới chim sâu có cần đi qua ô kiến vàng không?', 'In the diagram, does the arrow from stink bug to songbird pass through weaver ants?')],
              [q('Kiến vàng → bọ xít, vì mũi tên phải chỉ từ kẻ săn tới con mồi', 'Weaver ant → stink bug, since arrows go from predator to prey'),
                q('Trong chuỗi thức ăn, mũi tên chỉ từ sinh vật bị ăn hay từ kẻ đi săn?', 'In a food chain, does an arrow start at the eaten organism or at the hunter?')],
              [q('Bọ xít → kiến vàng, vì ít kiến vàng săn bắt bọ xít hơn trước', 'Stink bug → weaver ant, as fewer weaver ants hunt stink bugs'),
                q('Khi kiến vàng ít đi, lượng mồi đi từ bọ xít sang kiến vàng giảm ngay nên bọ xít đỡ bị kìm.', 'With fewer weaver ants, less food flows from stink bugs to ants right away, leaving stink bugs less checked.'), true]
            ],
            q('Mũi tên thức ăn chỉ từ con mồi sang động vật ăn thịt. Khi kiến vàng giảm mạnh, các mũi tên gắn với kiến như bọ xít → kiến vàng yếu đi ngay, còn bọ xít dễ tăng và hại cây cam nhiều hơn.',
              'Food arrows point from prey to predator. When weaver ants drop sharply, arrows tied to them such as stink bug → weaver ant weaken at once, so stink bugs can rise and harm citrus more.'),
            { svg: figP1, alt: q('Lưới thức ăn bốn ô trắng: cây cam nối sang bọ xít, bọ xít nối sang kiến vàng và chim sâu, kiến vàng nối sang chim sâu.', 'Food web with four white boxes: citrus tree to stink bug, stink bug to weaver ant and songbird, weaver ant to songbird.') }),
          mc('b8wa-p2', 'find-error',
            q('Thấy kiến vàng bò đầy cành lá trong vườn cam, bạn Nam nói: “Kiến bò nhiều thế kia chắc đang gặm hết lá cam, phải diệt sạch ngay.” Bạn Nam nhầm ở đâu?',
              'Seeing weaver ants all over citrus branches, Nam says: “So many ants crawling up there must be chewing all the leaves; wipe them out.” Where is Nam wrong?'),
            [
              [q('Kiến vàng không lên tán cây mà chỉ làm tổ dưới đất vườn', 'Weaver ants never live in canopies; they stay underground'),
                q('Kiến vàng làm tổ ở dưới đất hay kết lá xanh ngay trên tán cây?', 'Do weaver ants dig soil nests or weave green leaves high in the canopy?')],
              [q('Kiến vàng chỉ ăn vỏ cam rụng chứ không bao giờ đụng tới côn trùng', 'Weaver ants eat only fallen peel and never touch other insects'),
                q('Kiến vàng đi tuần trên cành để tìm vỏ cam hay săn mồi về nuôi ấu trùng?', 'Do weaver ants patrol branches for fallen peel or to hunt prey for larvae?')],
              [q('Kiến vàng lên cành để săn sâu bọ và giữ tổ, không ăn lá cam', 'Weaver ants patrol branches to hunt pests, not to eat leaves'),
                q('Kiến vàng chỉ kéo lá làm tổ và đi săn sâu bọ trên tán cây, chứ không ăn lá cam.', 'Weaver ants fold leaves for nests and hunt canopy pests rather than eating citrus leaves.'), true],
              [q('Kiến vàng có ăn lá cam nhưng phải diệt bằng cách rung mạnh mọi cành', 'Weaver ants do eat citrus leaves, so shaking branches removes them'),
                q('Rung cành có tổ kiến vàng vừa nguy hiểm vì bị cắn, lại chưa đúng ở chỗ kiến có ăn lá không?', 'Shaking nest branches risks painful bites—and do weaver ants actually eat leaves?')]
            ],
            q('Thấy côn trùng đông trên cây không có nghĩa là chúng đang ăn cây. Kiến vàng chỉ kéo lá làm tổ và tuần tra săn sâu hại trên tán cam, nên việc diệt sạch chúng làm vườn mất thiên địch.',
              'Seeing many insects on a tree does not mean they eat it. Weaver ants fold leaves for nests and patrol canopies to hunt pests, so wiping them out removes helpful predators.'),
            { svg: figP2, alt: q('Cành cam có lá xanh và ba con kiến vàng bò dọc cành, bên phải là khung dấu hỏi kiến có đang ăn lá không.', 'A citrus twig with green leaves and three weaver ants walking along it, with a question mark box asking whether they eat leaves.') }),
          mc('b8wa-p3', 'what-if',
            q('Giả sử nhà vườn ngày nào cũng treo thật nhiều ruột cá ngay sát tổ cho đàn kiến vàng ăn sẵn. Điều gì dễ xảy ra với việc kiến đi săn sâu hại trên cây?',
              'Suppose a grower hangs plenty of fish guts right beside weaver ant nests every single day. What is likely to happen to the ants’ pest hunting in the trees?'),
            [
              [q('Kiến có sẵn nhiều mồi nên bớt đi săn sâu bọ trên các cành cam', 'With plenty of ready food, ants hunt fewer pests on branches'),
                q('Khi đã đủ thức ăn ngay gần tổ, đàn kiến ít cần đi xa tìm bắt sâu bọ hơn.', 'When ample food sits right by the nest, the colony has less need to roam and hunt pests.'), true],
              [q('Kiến ăn no khoẻ hơn nên đi săn hết sạch mọi con sâu trong vườn', 'Full ants grow stronger and wipe out every pest in the orchard'),
                q('Đàn kiến đi săn sâu là để tìm thức ăn nuôi ấu trùng. Nếu thức ăn đã chất đầy ngay cửa tổ thì sao?', 'Ants hunt pests to gather food for larvae. If food already piles up by the nest, why hunt as hard?')],
              [q('Kiến bỏ tổ trên tán để xuống đào hang sống dưới mặt đất', 'Ants leave leaf nests and dig burrows deep underground'),
                q('Ruột cá treo ngay trên cành cạnh tổ có làm kiến vàng đổi tập tính làm tổ trên tán không?', 'Does food hung on a branch beside the nest change where weaver ants build nests?')],
              [q('Kiến ngừng làm tổ bằng tơ ấu trùng và chuyển sang ăn lá cam non', 'Ants stop using larval silk and switch to chewing citrus leaves'),
                q('Có thêm mồi sẵn gần tổ có khiến kiến vàng chuyển sang ăn lá cam không?', 'Would extra protein right by the nest make weaver ants start eating leaves?')]
            ],
            q('Kiến vàng săn sâu bọ để lấy thức ăn nuôi ấu trùng. Nhà vườn đôi khi treo chút mồi giúp đàn mới ổn định, nhưng cho ăn quá nhiều thì kiến đủ no và bớt đi săn sâu hại.',
              'Weaver ants hunt pests to feed their larvae. Growers sometimes hang small scraps to help new colonies settle, yet overfeeding leaves ants full so they hunt fewer pests.'),
            { svg: figP3, alt: q('Cành cây có tổ lá và miếng mồi treo ngay sát tổ với ba con kiến vàng bu quanh, bên phải là khung dấu hỏi.', 'A branch with a leaf nest and food hanging right beside it with three weaver ants clustered on it, and a question mark box on the right.') }),
          {
            id: 'b8wa-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử một hàng thẳng có 12 cây cam, chỉ nối hai cây kề nhau; đã có 3 cặp kề nhau chạm tán. Cần ít nhất mấy sợi dây để kiến tới mọi cây?',
              'Suppose a straight row has 12 citrus trees, linked only between neighbouring trees; 3 neighbouring pairs already touch canopies. At least how many strings let ants reach every tree?'),
            figure: { svg: figP4, alt: q('Ba ô số liệu giả sử: 12 cây thẳng, 3 cặp chạm và nối kề nhau, cùng ô dấu hỏi cần ít nhất mấy sợi dây.', 'Three supposed data tiles: 12 in a row, 3 pairs touch and link next, plus a question mark asking how many strings.') },
            answer: 8, tolerance: 0, unit: q('sợi', 'strings'),
            commonErrors: [
              { value: 11, feedback: q('11 là tổng số khoảng giữa các cây trong hàng. Đã có 3 cặp chạm tán thì bớt đi mấy sợi?', '11 is the total gaps between trees in the row. With 3 pairs already touching, how many fewer strings are needed?') },
              { value: 9, feedback: q('Con lấy 12 trừ 3 rồi. Nhưng một hàng 12 cây có 12 khoảng giữa hay ít hơn?', 'You subtracted 3 from 12. Does a row of 12 trees have 12 gaps between neighbours, or fewer?') },
              { value: 12, feedback: q('Mỗi sợi dây nối khoảng giữa hai cây kề nhau, không phải mỗi cây một sợi. 12 cây có mấy khoảng giữa, rồi còn 3 cặp đã chạm tán?', 'Each string bridges a gap between neighbours, not one per tree. How many gaps lie between 12 trees, minus the 3 touching pairs?') }
            ],
            wrongFeedback: q('Con đếm xem giữa 12 cây trồng thẳng có bao nhiêu khoảng hở, rồi nghĩ xem 3 cặp đã chạm tán có cần buộc dây nữa không?', 'Have you counted how many gaps lie between 12 trees in a row, and checked whether the 3 touching pairs still need strings?'),
            hint: q('Giữa hai cây thẳng hàng có một khoảng; vậy giữa 12 cây thẳng hàng có mấy khoảng, và 3 cặp đã chạm tán thì sao?', 'Two trees in a row have one gap between them; how many gaps lie between 12 trees, and what about the 3 touching pairs?'),
            explain: q('Hàng 12 cây trồng thẳng có 12 − 1 = 11 khoảng giữa hai cây kề nhau. Vì đã có 3 cặp chạm tán tự nối sẵn, số sợi dây ít nhất cần giăng là 11 − 3 = 8 sợi.',
              'A row of 12 trees has 12 − 1 = 11 gaps between neighbouring trees. Because 3 pairs already have touching canopies, at least 11 − 3 = 8 strings are needed.')
          },
          {
            id: 'b8wa-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm bước sau theo đúng trình tự từ lúc kiến thợ chọn lá cho tới khi tổ lá được dán xong.',
              'Put these five steps in the right order, from workers picking leaves until the leaf nest is glued together.'),
            figure: { svg: figP5, alt: q('Năm ô đánh số 1, 2, 3, 4, 5 nối bằng mũi tên, trên ô 1 có lá xanh và trên ô 5 có tổ lá hoàn chỉnh.', 'Five boxes numbered 1, 2, 3, 4, 5 joined by arrows, with green leaves above box 1 and a leaf nest above box 5.') },
            items: [
              { text: q('Vài kiến thợ chọn lá mềm trên cành, bám chân và cắn giữ mép lá', 'A few workers pick soft leaves on a twig and grip their edges') },
              { text: q('Nhiều kiến thợ nối thân nhau thành chuỗi để kéo mép lá lại gần', 'More workers link bodies into chains to pull leaf edges closer') },
              { text: q('Hai mép lá áp sát vào nhau tạo thành hình khối tổ rỗng', 'The pulled leaf edges meet tightly to form the nest shape') },
              { text: q('Kiến thợ khác ngậm ấu trùng tới, đưa qua đưa lại dọc khe lá', 'Other workers carry larvae over and move them along the seam') },
              { text: q('Tơ từ ấu trùng dán chặt các mép lá thành tổ hoàn chỉnh trên tán', 'Silk from the larvae glues the leaf edges into a finished nest') }
            ],
            wrongFeedback: q('Con thử hỏi ở mỗi bước: phải làm xong việc gì ngay trước đó thì kiến mới kéo được lá hay mới có khe lá để dán tơ?', 'Ask at each step: what must happen right before workers can pull leaves closer or glue a seam with silk?'),
            hint: q('Kiến phải kéo hai mép lá sát nhau trước hay ngậm ấu trùng tới dán tơ trước?', 'Must workers pull the leaf edges together first, or bring larvae to glue the seam first?'),
            explain: q('Kiến thợ chọn và giữ mép lá trước, rồi nối chuỗi kéo cho hai mép lá áp sát nhau. Khi đã có khe lá khít, kiến khác mới ngậm ấu trùng đưa qua lại để tơ ấu trùng dán chặt thành tổ.',
              'Workers first grip leaf edges and form chains to pull them close together. Once the edges meet, other workers move larvae along the seam so larval silk glues the nest shut.')
          },
          mc('b8wa-p6', 'real-world',
            q('Bảng ghi bốn vườn cam (giả sử), mỗi vườn đều vừa treo 2 tổ kiến vàng. Theo bảng về dây nối cây, kiến hôi và phun thuốc, vườn nào đàn kiến vàng dễ lan khắp vườn nhất?',
              'The table shows four citrus orchards (suppose), each just given 2 weaver ant nests. From bridges, black ants and spraying, in which orchard will weaver ants spread most easily?'),
            [
              [q('Vườn A, vì đã có dây nối và không phun thuốc trừ sâu', 'Orchard A, with bridges and no pesticide spraying'),
                q('Vườn A có dây nối và không phun thuốc, nhưng cột kiến hôi ghi thế nào?', 'Orchard A has bridges and no spray, yet what does the black-ant column say?')],
              [q('Vườn B, vì có dây nối, ít kiến hôi và không phun thuốc', 'Orchard B, with bridges, few black ants and no spray'),
                q('Vườn B đủ cả ba điều kiện: có đường đi, ít đối thủ tranh chỗ và không bị thuốc hại.', 'Orchard B meets all three needs: bridges to cross, few rivals and no harmful sprays.'), true],
              [q('Vườn C, vì ít kiến hôi và không phun thuốc nên kiến tự đi', 'Orchard C, with few black ants and no spray so ants roam'),
                q('Kiến vàng ngại xuống đất. Cột dây nối của vườn C ghi thế nào?', 'Weaver ants avoid the ground. What does Orchard C’s bridge column show?')],
              [q('Vườn D, vì có dây nối, ít kiến hôi và phun thuốc trừ sâu hộ', 'Orchard D, with bridges, few black ants and weekly sprays'),
                q('Phun thuốc mỗi tuần có chừa kiến vàng lại không, hay giết luôn đàn kiến?', 'Does weekly spraying spare weaver ants, or kill the colony too?')]
            ],
            q('Muốn đàn kiến vàng lan nhanh khắp vườn cần đủ ba điều kiện: có dây nối tán, ít kiến hôi tranh chỗ và không phun thuốc. Vườn A nhiều kiến hôi, vườn C thiếu dây nối, vườn D phun thuốc mỗi tuần; chỉ vườn B đủ cả ba.',
              'For weaver ants to spread across an orchard, they need canopy bridges, few rival black ants and no spraying. Orchard A has many black ants, C lacks bridges and D sprays weekly; only B fits all three.'),
            { svg: figP6, alt: q('Bảng bốn vườn cam giả sử: A có dây, nhiều kiến hôi, không thuốc; B có dây, ít kiến hôi, không thuốc; C không dây, ít kiến hôi, không thuốc; D có dây, ít kiến hôi, phun mỗi tuần.', 'Table of four supposed orchards: A bridges, many black ants, no spray; B bridges, few black ants, no spray; C no bridges, few black ants, no spray; D bridges, few black ants, weekly spray.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống ở vườn cam, vườn quýt và trò chuyện với bạn bè. Các tình huống và tên người đều là giả sử.',
          'Three situations in citrus orchards and talking with friends. All situations and names are made up.'),
        questions: [
          mc('b8wa-a1', 'real-world',
            q('Giả sử chú Sáu xin được 4 tổ kiến vàng ở 4 cây khác nhau thuộc 4 đàn riêng, định treo chung lên một cây cam cho nhanh đông. Con khuyên chú thế nào?',
              'Suppose Uncle Sau gets 4 weaver ant nests from 4 separate trees of 4 colonies and plans to hang them all on one citrus tree. What do you advise?'),
            [
              [q('Nên treo chung cả 4 tổ vào một cành để các đàn ghép thành một đàn lớn', 'Hang all 4 nests on one branch so the colonies merge into one huge group'),
                q('Hai đàn kiến vàng khác nhau gặp nhau trên cùng một cây có hoà thuận ghép đàn không?', 'When two different weaver ant colonies meet on one tree, do they merge peacefully?')],
              [q('Chỉ cần treo thêm thật nhiều ruột cá là cả 4 đàn sẽ tự kết bạn với nhau', 'Just hang lots of fish guts so all 4 colonies quickly become friends'),
                q('Thức ăn nhiều có xoá bỏ việc các đàn kiến vàng lạ đánh nhau tranh lãnh thổ không?', 'Does extra food stop rival weaver ant colonies from fighting over territory?')],
              [q('Tưới ướt 4 tổ trước khi treo để kiến quên mùi của đàn cũ đi', 'Soak all 4 nests in water so ants forget their old colony'),
                q('Tưới ướt chỉ làm hại tổ lá và ấu trùng; nước có biến 4 đàn lạ thành cùng một đàn được không?', 'Soaking only harms leaf nests and larvae; can water turn 4 rival colonies into one colony?')],
              [q('Không treo chung 4 đàn vì chúng đánh nhau; nên lấy tổ cùng một cây', 'Do not mix 4 rival colonies or they fight; take nests from one tree'),
                q('Các đàn kiến vàng khác nhau sẽ cắn nhau tranh lãnh thổ; lấy nhiều tổ trên cùng một cây thì chúng cùng một đàn.', 'Different weaver ant colonies fight over territory; nests taken from the same tree belong to one colony.'), true]
            ],
            q('Hai đàn kiến vàng khác nhau luôn đánh nhau để giành lãnh thổ. Vì vậy khi nhân đàn sang vườn mới, nhà vườn thường lấy các tổ trên cùng một cây để chắc chắn chúng thuộc cùng một đàn.',
              'Different weaver ant colonies fight fiercely over territory. When moving ants to a new orchard, growers take nests from the same tree so they belong to one colony.'),
            { svg: figA1, alt: q('Một cây cam treo 4 tổ kiến vàng trên tán, bên phải là khung dấu hỏi khi treo chung 4 đàn.', 'One citrus tree holding 4 weaver ant nests in its canopy, with a question mark box asking about mixing 4 colonies.') }),
          mc('b8wa-a2', 'real-world',
            q('Giả sử vườn quýt đang có đàn kiến vàng khoẻ nhưng đọt lá non bị sâu vẽ bùa hại nhiều. Nhà vườn nên làm gì trước?',
              'Suppose a tangerine orchard has a strong weaver ant colony, yet leafminers heavily damage its young shoots. What should the grower do first?'),
            [
              [q('Phun ngay thuốc trừ sâu mạnh khắp cả vườn cho hết sâu vẽ bùa', 'Spray strong insecticide across the whole orchard right away'),
                q('Phun thuốc mạnh khắp vườn sẽ làm gì với đàn kiến vàng đang canh giữ cây quýt?', 'What will spraying strong insecticide across the whole orchard do to the weaver ants?')],
              [q('Người lớn hỏi cán bộ nông nghiệp cách trị sâu vẽ bùa ít hại kiến', 'Adults ask a farm officer how to treat leafminers safely for ants'),
                q('Cách trị phù hợp giúp kìm sâu vẽ bùa nằm trong lá mà vẫn giữ lại đàn kiến vàng.', 'Targeted advice controls leafminers inside leaves while sparing the weaver ant colony.'), true],
              [q('Bỏ mặc không xử lí gì vì có kiến vàng thì kiến tự diệt hết mọi sâu', 'Leave it completely alone since weaver ants wipe out every pest'),
                q('Sâu vẽ bùa chui nằm ở bên trong phiến lá; kiến vàng đi trên mặt lá có dễ bắt hết không?', 'Leafminers tunnel inside the leaf blade; can weaver ants walking outside easily catch them?')],
              [q('Gỡ bỏ hết các tổ kiến vàng đi vì kiến không diệt nổi sâu vẽ bùa nữa', 'Remove all weaver ant nests because they failed against leafminers'),
                q('Ngoài sâu vẽ bùa, đàn kiến vàng vẫn đang giúp kìm những loài sâu hại nào khác trong vườn?', 'Besides leafminers, which other orchard pests is the weaver ant colony still keeping down?')]
            ],
            q('Sâu vẽ bùa chui trong lá nên kiến vàng khó bắt, nhưng đàn kiến vẫn giúp kìm nhiều loài sâu khác như bọ xít hay sâu ăn lá. Người lớn nên hỏi cán bộ nông nghiệp cách xử lí riêng cho sâu vẽ bùa mà ít hại kiến.',
              'Leafminers tunnel inside leaves where weaver ants struggle to catch them, yet the ants still curb stink bugs and caterpillars. Adults should ask a farm officer for targeted leafminer care that spares the colony.'),
            { svg: figA2, alt: q('Cây quýt có tổ kiến vàng bên cạnh chiếc lá bị sâu vẽ bùa đục ngoằn ngoèo, bên phải là khung dấu hỏi.', 'A tangerine tree with a weaver ant nest next to a leaf with leafminer tunnels, and a question mark box on the right.') }),
          {
            id: 'b8wa-a3', type: 'open', kind: 'explain',
            prompt: q('Một bạn nói: “Trong vườn mà nuôi kiến vàng rồi thì cứ bỏ mặc, khỏi cần làm gì nữa là cây tự hết sạch sâu.” Con trả lời bạn thế nào?',
              'A friend says: “Once you keep weaver ants in an orchard, you can leave everything alone and every pest will vanish.” How do you answer?'),
            figure: { svg: figA3, alt: q('Bên trái là cây cam có tổ lá và ba con kiến vàng, bên phải là khung dấu hỏi có kiến là khỏi chăm không.', 'Left: a citrus tree with a leaf nest and three weaver ants; right: a question mark box asking if ants mean no more care.') },
            points: [
              q('Kiến giúp bớt nhiều sâu hại nhưng không diệt hết mọi loài, như sâu vẽ bùa trong lá.', 'Weaver ants curb many pests, yet miss ones like leafminers inside leaves.'),
              q('Vẫn cần chăm đàn: bắc dây nối tán, tránh kiến hôi, bớt thuốc và không cho ăn quá.', 'Still care for ants: string bridges, limit sprays, curb black ants and overfeeding.'),
              q('Phải theo dõi rầy vì kiến có thể giữ vài loài rầy lấy dịch ngọt làm hại cây.', 'Watch for hoppers, as ants may guard sweet-sap hoppers that harm the crop.')
            ],
            model: q('Nuôi kiến vàng giúp bớt nhiều sâu hại nhưng không bỏ mặc được đâu. Kiến khó bắt sâu vẽ bùa trong lá và còn có thể giữ vài loài rầy lấy dịch ngọt. Nhà vườn vẫn phải bắc dây nối tán, giữ vườn ít kiến hôi, tránh phun thuốc bừa và không cho kiến ăn quá no.',
              'Weaver ants cut many pests, yet you cannot just walk away. They miss leafminers inside leaves and may even guard honeydew hoppers. Growers still need to string bridges, curb black ants, avoid careless spraying and not overfeed the colony.'),
            explain: q('Kiến vàng là thiên địch có ích, nhưng không thay thế hoàn toàn việc chăm vườn. Hiểu cả lợi ích lẫn giới hạn giúp nhà vườn giữ đàn kiến bền và xử lí kịp các loài sâu kiến không trị được.',
              'Weaver ants are helpful natural enemies, yet they never replace orchard care. Knowing both their strengths and limits helps growers keep colonies thriving and handle pests ants miss.')
          }
        ],
        mission: q('Không bắt hay chạm vào kiến, không tới gần tổ kiến vàng. Cùng người lớn ra sân hoặc công viên tìm một hàng kiến ngoài trời, đứng xa nhìn 5 phút rồi vẽ lại đường đi: chúng đi trên cành, dây hay mặt đất, có con nào tha mồi không. Nếu không gặp kiến, con vẽ sơ đồ một hàng cây ngoài sân rồi tô những chỗ cần bắc dây cầu.',
          'Never catch or touch ants, and stay away from weaver ant nests. With an adult, find an outdoor ant trail in a yard or park, watch from a distance for 5 minutes and sketch their path: branches, wires or ground, and whether any carry prey. If none appear, sketch a row of trees and mark where bridges are needed.')
      },
      review: {
        cards: [
          { id: 'b8wa-r1', front: q('Kiến vàng xây tổ trên cây bằng cách nào? Kiến lớn có tự nhả tơ không?', 'How do weaver ants build canopy nests? Do adult ants spin silk?'),
            back: q('Kiến thợ nối thân thành chuỗi kéo mép lá mềm áp sát nhau, rồi ngậm ấu trùng đưa qua lại để tơ của ấu trùng dán chặt thành tổ rỗng trên tán. Kiến trưởng thành không nhả tơ.', 'Workers link bodies in chains to pull soft leaf edges together, then move larvae back and forth so larval silk glues a hollow canopy nest. Adult ants spin no silk.') },
          { id: 'b8wa-r2', front: q('Vì sao cây cam có kiến vàng thường ít bị sâu hại hơn? Quan hệ này là gì?', 'Why do citrus trees with weaver ants often have fewer pests? What is this relationship?'),
            back: q('Kiến vàng săn côn trùng (bọ xít, sâu ăn lá, rầy mềm) về nuôi ấu trùng và giữ vùng sống. Giữa kiến và sâu là quan hệ động vật ăn thịt – con mồi; cây được nhờ gián tiếp.', 'Weaver ants hunt insects (stink bugs, caterpillars, aphids) for their larvae and defend their territory. Ants and pests are predator and prey; the tree gains indirectly.') },
          { id: 'b8wa-r3', front: q('Nhà vườn cần làm gì để đàn kiến vàng dễ lan rộng và ở bền trong vườn?', 'What helps a weaver ant colony spread widely and stay strong in an orchard?'),
            back: q('Giăng dây hoặc gác sào tre nối các tán cây chưa chạm nhau, lấy tổ cùng một đàn trên cùng một cây, hạn chế kiến hôi cạnh tranh và tránh phun thuốc trừ sâu giết kiến.', 'String lines or bamboo poles between separate canopies, take nests of one colony from the same tree, limit rival black ants and avoid insecticides that kill ants.') },
          { id: 'b8wa-r4', front: q('Kiến vàng có những giới hạn nào? Vì sao không nên cho kiến ăn quá no?', 'What limits do weaver ants have? Why should growers avoid overfeeding them?'),
            back: q('Kiến khó bắt sâu vẽ bùa nằm trong lá, lại có thể giữ vài loài rầy để lấy dịch ngọt (như ở một vườn xoài Thái Lan). Cho ăn sẵn quá nhiều khiến kiến đủ no và bớt đi săn sâu hại.', 'Ants can hardly catch leafminers inside leaves and may guard honeydew hoppers (as in a Thai mango orchard). Overfeeding leaves ants full so they hunt fewer pests.') },
          { id: 'b8wa-r5', front: q('Khi thấy tổ kiến vàng hay đi thăm vườn cây, con cần nhớ quy tắc an toàn nào?', 'What safety rules should you remember around weaver ant nests and orchards?'),
            back: q('Kiến vàng cắn đau và phun acid. Đừng chọc tổ, đừng rung cành có tổ; muốn xem thì đứng cách vài bước cùng người lớn và không đụng vào chai thuốc trừ sâu.', 'Weaver ants bite hard and spray acid. Never poke nests or shake nest branches; watch a few steps back with an adult and never touch pesticide bottles.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
