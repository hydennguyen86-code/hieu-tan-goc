/* Lesson: b8-termite — Vì sao có loài mối phải trồng nấm? / Why must some termites farm fungus?:
 * mối trồng nấm sống dưới đất gom lá, cành khô về tổ; mối non nhai cùng bào tử rồi đắp thành bánh nấm xốp;
 * nấm mối (Termitomyces) phân giải phần gỗ cứng mối không tự tiêu hoá hết thành thức ăn mềm và hạt nấm giàu chất;
 * mối giữ buồng tổ ấm ẩm đều, thêm nguyên liệu và kìm mốc lạ — quan hệ cộng sinh kéo dài hơn 30 triệu năm;
 * đầu mùa mưa nấm mọc lên tung bào tử cho tổ mới nhặt về; vai trò phân giải lá gỗ, dẫn nước và chất dinh dưỡng
 * cho đất rừng; phân biệt lợi ích ở rừng với tác hại khi mối phá gỗ nhà; giữ ổ nấm, so sánh công bằng
 * ngoài tự nhiên và an toàn với nấm lạ (bài mở rộng phần Quần xã và Hệ sinh thái, KHTN 8).
 *
 * Kĩ năng đo:
 * - b8-tm-why: b8tm-c1 b8tm-p1 b8tm-p2 b8tm-p3 b8tm-a1
 * - b8-tm-act: b8tm-c2 b8tm-p4 b8tm-p5 b8tm-p6 b8tm-a2 b8tm-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-27; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Costa và cộng sự 2019, Insects 10(4):87, https://pmc.ncbi.nlm.nih.gov/articles/PMC6523192/ [trích]:
 *   mối trồng nấm và nấm Termitomyces buộc phải sống nhờ nhau; bánh nấm làm từ chất thải mối non gồm lá gỗ và bào tử;
 *   mối cho nấm nhiệt độ, độ ẩm ổn định và kìm nấm khác; nấm phân giải thứ mối không tự tiêu hoá được và cho hạt nấm
 *   giàu dinh dưỡng; có nơi mối gom 20–30% lá rụng một năm, nấm phân giải khoảng 80% phần carbon mối ăn vào;
 *   vùng nhiệt đới khô có thể xử lí tới 90% xác cây; cũng gây hại nông nghiệp.
 * - Wisselink và cộng sự 2020, https://pmc.ncbi.nlm.nih.gov/articles/PMC7469218/ [trích]:
 *   mối trồng nấm giống người trồng trọt; hai bên đã đi cùng nhau hơn 30 triệu năm; mối chuyển đất, nước, chất dinh dưỡng.
 * - Schmidt và cộng sự 2022, https://pmc.ncbi.nlm.nih.gov/articles/PMC8865390/ [trích]:
 *   cây nấm mọc từ tổ tung bào tử, mối thợ của tổ mới nhặt về; mối là nhóm phân giải lớn và giúp cây quanh gò mối;
 *   chỉ một phân họ mối (Macrotermitinae) trồng nấm.
 * - Bài báo 2021 về enzyme của nấm Termitomyces, https://ncbi.nlm.nih.gov/pmc/articles/PMC8262964/ [trích]:
 *   mối già tha xác cây về, mối non nhai và ăn cùng bào tử; hạt nấm là thức ăn chính của mối non, bánh nấm cũ là thức ăn của mối già.
 * - Báo Gia Lai 25/06/2025, https://baogialai.com.vn/mua-san-nam-moi-post329607.html [trích]:
 *   nấm mối mọc khoảng tháng 5, 6 khi mưa đầu mùa, quanh ụ mối, dưới tán cà phê nhiều lá mục; ít dần vì thuốc trừ sâu,
 *   diệt cỏ và mất đất rừng; người làng dặn nhau chừa ổ, không phá.
 * - Báo Đắk Lắk 20/06/2025, https://baodaklak.vn/du-lich/202506/mua-loc-troio-tay-nguyen-4ac03c0/ [trích]:
 *   có tổ mối đất mới có nấm mối; có nhiều loại nấm độc hình thù gần giống; người hái nạy nhẹ bằng tay hay que gỗ.
 *
 * Quy ước số liệu: thí nghiệm ở b8tm-c1, các khu vườn, diện tích 3 ha, sản lượng lá rụng 800 kg/ha, bảng bốn chỗ,
 * bãi cỏ và tên người trong trò chơi và bài tập đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-termite/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, termite = D.termite, comb = D.comb,
    mushroom = D.mushroom, dryLeaf = D.dryLeaf, tree = D.tree, rainCloud = D.rainCloud,
    sun = D.sun, soilBox = D.soilBox, checkMark = D.checkMark, crossMark = D.crossMark;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    RAIN = '#0284c7', SOIL = '#d6b894', DARKSOIL = '#a67c52', CHAMBER = '#7c5332',
    AMBER = '#d97706', SLATE = '#64748b', BODY = '#b45309', HEAD = '#78350f', LUSH = '#22c55e';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (km²|km|ha|kg|m|cm|ngày|tháng|năm|giờ|phút|con|triệu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (km²|km|ha|kg|m|cm|days?|months?|years?|hours?|minutes?|million)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, anchor) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || RAIN, w || 5); }
  function grassBlade(x, baseY, h, col) {
    var c = col || GREEN;
    return path('M' + (x - 4) + ',' + baseY + ' Q' + (x - 8) + ',' + (baseY - h * 0.6) + ' ' + (x - 10) + ',' + (baseY - h) +
      ' M' + x + ',' + baseY + ' V' + (baseY - h * 1.1) +
      ' M' + (x + 4) + ',' + baseY + ' Q' + (x + 8) + ',' + (baseY - h * 0.6) + ' ' + (x + 10) + ',' + (baseY - h),
      c, 2.4, ' stroke-linecap="round"');
  }
  function dropIcon(x, y) {
    return '<path d="M' + x + ',' + (y - 6) + ' Q' + (x - 5) + ',' + (y + 2) + ' ' + x + ',' + (y + 6) +
      ' Q' + (x + 5) + ',' + (y + 2) + ' ' + x + ',' + (y - 6) + ' Z" fill="#38bdf8" stroke="' + BLUE + '" stroke-width="1.2"/>';
  }
  function sprayCan(x, y) {
    return rect(x - 6, y - 5, 12, 16, '#f87171', LINE, 1.4, 2) +
      rect(x - 3, y - 10, 6, 5, '#e2e8f0', LINE, 1.2, 1) +
      path('M' + (x + 4) + ',' + (y - 8) + ' L' + (x + 11) + ',' + (y - 12) +
        ' M' + (x + 4) + ',' + (y - 8) + ' L' + (x + 12) + ',' + (y - 6), RED, 1.6, ' stroke-linecap="round"');
  }

  /* ---------- hook figure: termites hauling dry leaves to spongy comb -> ? ---------- */
  var figHook = card(
    soilBox(16, 22, 168, 144, 72, false) +
    dryLeaf(54, 68, 0.9) + dryLeaf(86, 70, 0.9) + dryLeaf(132, 69, 0.9) +
    path('M98,72 L98,104', CHAMBER, 10, ' stroke-linecap="round"') +
    '<ellipse cx="100" cy="128" rx="46" ry="24" fill="' + CHAMBER + '" stroke="' + LINE + '" stroke-width="1.6"/>' +
    comb(100, 128, 28, 13, false) +
    termite(64, 132, 0.72, false) + termite(134, 132, 0.72, true) +
    go(190, 94, 224, 94, RAIN, 5) +
    rect(232, 28, 150, 132, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(307, 110, '?', RED, 40) +
    lab(100, 200, 'đắp bánh nấm', 'builds comb', INK) +
    lab(307, 200, 'để làm gì?', 'what for?', BLUE),
    236
  );

  /* ---------- learning part 1: leaves -> comb, fungus digests wood, feeding & care, mutualism ---------- */
  var figLeaves = card(
    soilBox(16, 22, 368, 148, 74, false) +
    dryLeaf(62, 68, 1.0) + dryLeaf(102, 70, 1.0) + dryLeaf(142, 68, 0.95) +
    termite(84, 58, 0.9, false) +
    path('M162,74 Q180,96 196,112', CHAMBER, 11, ' stroke-linecap="round"') +
    '<ellipse cx="268" cy="126" rx="74" ry="30" fill="' + CHAMBER + '" stroke="' + LINE + '" stroke-width="1.6"/>' +
    comb(276, 128, 44, 18, false) +
    termite(218, 128, 0.85, false) +
    dot(194, 118, 2.4, '#f8fafc', SLATE) + dot(204, 112, 2.4, '#f8fafc', SLATE) +
    lab(200, 212, 'gom lá đắp bánh nấm', 'leaves make fungus comb', BLUE),
    252
  );

  var figDigest = card(
    rect(16, 22, 168, 148, '#fef2f2', RED, 2, 10) +
    rect(46, 114, 78, 24, BODY, LINE, 1.8, 4) +
    path('M54,122 H116 M58,130 H112', HEAD, 1.6) +
    termite(98, 92, 1.0, false) +
    crossMark(160, 44, 9) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, '#dcfce7', GREEN, 2, 10) +
    comb(300, 124, 48, 22, false) +
    termite(274, 92, 0.95, false) + termite(332, 92, 0.85, true) +
    checkMark(360, 44) +
    lab(100, 212, 'gỗ quá cứng', 'too tough', RED) +
    lab(300, 212, 'nấm làm mềm', 'fungus softens', GREEN),
    252
  );

  var figFeed = card(
    soilBox(16, 22, 368, 148, 62, false) +
    '<ellipse cx="200" cy="118" rx="136" ry="38" fill="' + CHAMBER + '" stroke="' + LINE + '" stroke-width="1.8"/>' +
    comb(200, 122, 74, 24, false) +
    termite(112, 112, 0.78, false) + termite(294, 122, 1.1, true) +
    dropIcon(84, 44) + dropIcon(316, 44) +
    path('M182,42 Q190,34 198,42 Q206,50 214,42', RED, 2.5, ' stroke-linecap="round"') +
    lab(200, 212, 'mối ăn nấm, giữ tổ ấm ẩm', 'eats comb, keeps nest damp', GREEN),
    252
  );

  var figSymbiosis = card(
    rect(16, 36, 136, 120, '#fef3c7', AMBER, 2, 14) +
    termite(84, 96, 1.7, false) +
    rect(248, 36, 136, 120, '#e0f2fe', RAIN, 2, 14) +
    comb(316, 112, 42, 18, false) + mushroom(302, 94, 28) + mushroom(330, 94, 24) +
    go(160, 72, 240, 72, GREEN, 5) +
    go(240, 122, 160, 122, BLUE, 5) +
    lab(200, 212, 'cộng sinh, cùng có lợi', 'mutualism: both benefit', BLUE),
    252
  );

  /* ---------- learning part 2: soil decomposer, fertile mound, not all termites farm fungus ---------- */
  var figDecompose = card(
    rect(16, 22, 152, 148, '#fef3c7', AMBER, 2, 10) +
    dryLeaf(62, 104, 1.15) + dryLeaf(96, 88, 1.15) + dryLeaf(118, 116, 1.1) + dryLeaf(76, 132, 1.1) +
    go(174, 96, 226, 96, GREEN, 5) +
    soilBox(232, 22, 152, 148, 88, false) +
    rect(234, 88, 148, 80, DARKSOIL, null, 0, 6) +
    dot(266, 114, 3.5, '#fde047') + dot(308, 126, 3.5, '#fde047') + dot(346, 112, 3.5, '#fde047') + dot(292, 148, 3.5, '#fde047') +
    grassBlade(284, 88, 28, GREEN) + grassBlade(328, 88, 34, LUSH) +
    lab(92, 212, 'lá, gỗ khô', 'dry litter', AMBER) +
    lab(308, 212, 'chất về đất', 'richer soil', GREEN),
    252
  );

  var figMound = card(
    soilBox(16, 22, 368, 148, 96, false) +
    '<path d="M148,96 Q172,42 200,38 Q228,42 252,96 Z" fill="' + DARKSOIL + '" stroke="' + LINE + '" stroke-width="1.8"/>' +
    path('M200,72 V136 M200,118 L128,142 M200,118 L272,142', CHAMBER, 7, ' stroke-linecap="round"') +
    dropIcon(154, 138) + dropIcon(246, 138) +
    dot(176, 126, 3, '#fde047') + dot(224, 126, 3, '#fde047') +
    grassBlade(124, 96, 34, GREEN) + grassBlade(276, 96, 34, GREEN) +
    grassBlade(54, 96, 14, '#84cc16') + grassBlade(346, 96, 14, '#84cc16') +
    lab(200, 212, 'đất tơi, cây quanh gò tốt', 'better soil near mounds', GREEN),
    252
  );

  var figNotAll = card(
    rect(16, 22, 168, 148, '#f1f5f9', SLATE, 2, 10) +
    comb(100, 126, 40, 17, false) + mushroom(88, 106, 26) + mushroom(114, 106, 22) +
    termite(66, 142, 0.85, false) + dryLeaf(146, 142, 0.85) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, '#e2e8f0', SLATE, 2, 10) +
    rect(244, 62, 112, 86, '#b45309', LINE, 2, 4) +
    rect(260, 78, 80, 70, '#fde68a', LINE, 1.6, 2) +
    path('M250,144 Q256,112 252,82', HEAD, 4.5, ' stroke-linecap="round"') +
    termite(296, 118, 0.95, false) +
    lab(100, 212, 'có ích ở rừng', 'helps forests', INK) +
    lab(300, 212, 'phá gỗ nhà', 'harms house wood', INK),
    252
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    soilBox(16, 18, 152, 108, 56, false) +
    dryLeaf(54, 52, 0.85) + dryLeaf(126, 52, 0.85) +
    '<ellipse cx="92" cy="94" rx="44" ry="20" fill="' + CHAMBER + '" stroke="' + LINE + '" stroke-width="1.4"/>' +
    comb(92, 94, 26, 11, false) + termite(58, 98, 0.65, false) +
    go(174, 72, 226, 72, GREEN, 5) +
    soilBox(232, 18, 152, 108, 66, false) +
    mushroom(274, 66, 24) + mushroom(302, 66, 28) + grassBlade(344, 66, 26, GREEN) +
    dot(276, 92, 3, '#fde047') + dot(322, 102, 3, '#fde047') + dot(352, 88, 3, '#fde047') +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(100, 168, 'đắp bánh nấm', 'build comb', AMBER) +
    lab(300, 168, 'nấm phân giải', 'fungus digests', GREEN) +
    lab(100, 228, 'mối chăm tổ', 'termites tend', BLUE) +
    lab(300, 228, 'tốt đất rừng', 'richer soil', GREEN),
    274
  );

  /* ---------- question figures (NO answers shown!) ---------- */
  var figC1 = card(
    rect(16, 22, 168, 148, '#f0fdf4', GREEN, 2, 10) +
    dropIcon(44, 42) + path('M62,42 Q70,34 78,42', RED, 2.2, ' stroke-linecap="round"') +
    comb(100, 118, 46, 20, false) +
    termite(66, 86, 0.85, false) + termite(134, 86, 0.85, true) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, '#fefce8', AMBER, 2, 10) +
    dropIcon(244, 42) + path('M262,42 Q270,34 278,42', RED, 2.2, ' stroke-linecap="round"') +
    rect(322, 28, 54, 44, '#f8fafc', SLATE, 2, 8, ' stroke-dasharray="5 3"') +
    same(349, 59, '?', RED, 28) +
    comb(300, 122, 46, 20, true) +
    lab(100, 208, 'có mối chăm', 'with termites', GREEN) +
    lab(300, 208, 'không mối?', 'alone: why?', RED),
    248
  );

  var figC2 = card(
    rect(18, 22, 200, 148, '#f8fafc', LINE, 2, 10) +
    dropIcon(94, 44) + dropIcon(140, 44) +
    '<polygon points="56,94 180,94 166,160 70,160" fill="#c27834" stroke="' + LINE + '" stroke-width="2" stroke-linejoin="round"/>' +
    rect(48, 82, 140, 14, '#b45309', LINE, 2, 4) +
    '<ellipse cx="118" cy="128" rx="44" ry="20" fill="' + DARKSOIL + '" stroke="' + LINE + '" stroke-width="1.4"/>' +
    comb(118, 128, 30, 13, false) +
    dryLeaf(82, 80, 0.85) + dryLeaf(118, 78, 0.85) + dryLeaf(152, 80, 0.85) +
    rect(236, 36, 142, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(307, 106, '?', RED, 38) +
    lab(200, 208, 'đủ lá, đủ ẩm, thiếu gì?', 'leaves & water, what lacks?', BLUE),
    248
  );

  /* figP1 (connect): 3 species pairs with true relative sizes and uniform neutral colours */
  var figP1 = card(
    /* Row A: large dog + tiny flea */
    rect(10, 14, 380, 66, '#ffffff', '#cbd5e1', 1.6, 10) +
    same(28, 55, 'A', INK) +
    rect(54, 20, 76, 54, '#f1f5f9', SLATE, 1.5, 8) +
    '<ellipse cx="94" cy="52" rx="18" ry="11" fill="#d97706" stroke="' + LINE + '" stroke-width="1.4"/>' +
    dot(112, 42, 7.5, '#d97706', LINE) +
    path('M82,61 V69 M104,61 V69 M76,48 L68,40', LINE, 2, ' stroke-linecap="round"') +
    dot(92, 39, 2.2, INK) +
    lab(258, 42, 'bọ chét – chó', 'flea on dog', INK) +
    /* Row B: large flower + smaller bee */
    rect(10, 88, 380, 66, '#ffffff', '#cbd5e1', 1.6, 10) +
    same(28, 129, 'B', INK) +
    rect(54, 94, 76, 54, '#f1f5f9', SLATE, 1.5, 8) +
    path('M84,144 V120', GREEN, 3) +
    dot(84, 108, 7, '#f43f5e') + dot(74, 116, 7, '#f43f5e') + dot(94, 116, 7, '#f43f5e') +
    dot(84, 124, 7, '#f43f5e') + dot(84, 116, 5.5, '#facc15', LINE) +
    '<ellipse cx="114" cy="112" rx="6.5" ry="4" fill="#facc15" stroke="' + LINE + '" stroke-width="1.2"/>' +
    path('M112,108 V116 M116,108 V116', INK, 1.3) +
    '<ellipse cx="113" cy="106" rx="4.5" ry="2.5" fill="#e0f2fe" stroke="' + SLATE + '" stroke-width="1"/>' +
    lab(258, 116, 'ong – hoa', 'bee & flower', INK) +
    /* Row C: long snake + smaller mouse */
    rect(10, 162, 380, 66, '#ffffff', '#cbd5e1', 1.6, 10) +
    same(28, 203, 'C', INK) +
    rect(54, 168, 76, 54, '#f1f5f9', SLATE, 1.5, 8) +
    path('M62,204 Q72,184 82,202 Q92,216 102,196', '#16a34a', 4.5, ' stroke-linecap="round"') +
    dot(103, 195, 3.2, '#16a34a', LINE) +
    '<ellipse cx="118" cy="206" rx="6.5" ry="4.5" fill="#94a3b8" stroke="' + LINE + '" stroke-width="1.2"/>' +
    dot(114, 201, 2.5, '#94a3b8', LINE) +
    lab(258, 190, 'rắn – chuột', 'snake & mouse', INK) +
    lab(200, 256, 'cặp nào giống mối – nấm?', 'which pair fits best?', RED),
    290
  );

  var figP2 = card(
    soilBox(18, 22, 204, 144, 86, false) +
    '<path d="M64,86 Q96,52 120,50 Q144,52 176,86 Z" fill="' + DARKSOIL + '" stroke="' + LINE + '" stroke-width="1.6"/>' +
    mushroom(98, 56, 26) + mushroom(120, 52, 30) + mushroom(142, 56, 24) +
    '<ellipse cx="120" cy="130" rx="54" ry="22" fill="' + CHAMBER + '" stroke="' + LINE + '" stroke-width="1.6"/>' +
    comb(120, 130, 32, 13, false) +
    rect(242, 38, 138, 112, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(311, 108, '?', RED, 38) +
    lab(200, 204, 'nấm ăn xác mối thật không?', 'eating dead termites?', RED),
    244
  );

  var figP3 = card(
    soilBox(18, 22, 204, 144, 64, false) +
    '<ellipse cx="120" cy="116" rx="84" ry="38" fill="' + CHAMBER + '" stroke="' + LINE + '" stroke-width="1.8"/>' +
    dryLeaf(68, 104, 0.9) + dryLeaf(86, 122, 0.9) + dryLeaf(66, 132, 0.85) +
    termite(104, 104, 0.8, false) + termite(108, 130, 0.8, false) +
    comb(162, 116, 24, 13, true) + crossMark(162, 116, 12) +
    rect(242, 38, 138, 112, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(311, 108, '?', RED, 38) +
    lab(200, 204, 'còn lá, mất nấm thì sao?', 'leaves left, no fungus?', BLUE),
    244
  );

  var figP4 = card(
    rect(6, 16, 184, 68, '#dcfce7', GREEN, 2, 10, ' class="p4-tile"') +
    lab(98, 46, 'vườn 3 ha', '3 ha orchard', GREEN) +
    rect(198, 16, 196, 68, '#e0f2fe', RAIN, 2, 10, ' class="p4-tile"') +
    lab(296, 46, '800 kg/ha', '800 kg per ha', BLUE) +
    rect(6, 100, 184, 68, '#ffedd5', AMBER, 2, 10, ' class="p4-tile"') +
    lab(98, 130, 'mối gom 1/4', '1/4 collected', AMBER) +
    rect(198, 100, 196, 68, '#fee2e2', RED, 2, 10, ' class="p4-tile"') +
    lab(296, 130, 'nấm xử lí 70%', '70% digested', RED) +
    lab(200, 206, 'nấm phân giải ? kg', 'fungus digests ? kg', RED),
    246
  );

  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356], s = dryLeaf(44, 38, 1.1) + comb(356, 38, 22, 11, false);
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 74, 54, 62, '#dbeafe', BLUE, 2.5, 10) + same(cx, 114, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 105, xs[i + 1] - 30, 105, LINE, 3.5);
    });
    return card(s, 176);
  })();

  var figP6 = (function () {
    /* Four orchard spots: [id, hasNest, leafCount(2 or 3), rained, sprayed] */
    var rows = [
      ['A', true, 3, true, true],
      ['B', false, 2, true, false],
      ['C', true, 2, true, false],
      ['D', true, 2, false, false]
    ];
    var s = lab(32, 30, 'Chỗ', 'Spot', INK) +
      lab(104, 30, 'Tổ', 'Nest', AMBER) +
      lab(186, 30, 'Lá', 'Leaf', GREEN) +
      lab(268, 30, 'Mưa', 'Rain', BLUE) +
      lab(354, 30, 'Thuốc', 'Spray', RED) +
      path('M10,64 H390', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 70 + 42 * i, yc = y0 + 21;
      if (i % 2 === 0) s += rect(10, y0, 380, 42, '#f1f5f9', null, 0, 6);
      s += same(32, yc + 8, r[0], INK);
      s += r[1] ? checkMark(104, yc) : crossMark(104, yc, 7);
      if (r[2] === 3) {
        s += dryLeaf(170, yc, 0.72) + dryLeaf(186, yc - 2, 0.72) + dryLeaf(202, yc, 0.72);
      } else {
        s += dryLeaf(177, yc, 0.72) + dryLeaf(195, yc, 0.72);
      }
      s += r[3] ? dropIcon(268, yc) : crossMark(268, yc, 7);
      s += r[4] ? sprayCan(354, yc) : crossMark(354, yc, 7);
    });
    return card(s + lab(200, 264, 'chỗ nào dễ có nấm?', 'best spot to check?', RED), 296);
  })();

  var figA1 = card(
    rect(18, 22, 204, 144, '#fef3c7', LINE, 2, 10) +
    rect(46, 34, 148, 130, '#b45309', LINE, 2, 4) +
    rect(68, 56, 104, 108, '#f8fafc', LINE, 1.8, 2) +
    path('M56,162 Q64,128 58,96 Q54,74 62,56', HEAD, 6, ' stroke-linecap="round"') +
    termite(98, 118, 0.9, false) + termite(140, 134, 0.85, true) +
    rect(242, 38, 138, 112, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(311, 108, '?', RED, 38) +
    lab(200, 204, 'mối ở khung cửa nhà?', 'termites in door frame?', RED),
    244
  );

  var figA2 = card(
    rect(16, 22, 368, 144, '#e0f2fe', LINE, 2, 10) +
    sun(52, 46, 9) +
    rect(18, 116, 364, 48, '#dcfce7', null, 0, 6) +
    '<path d="M74,116 Q96,80 118,116 Z" fill="' + DARKSOIL + '" stroke="' + LINE + '" stroke-width="1.6"/>' +
    grassBlade(64, 116, 30, GREEN) + grassBlade(128, 116, 30, GREEN) +
    grassBlade(178, 116, 13, '#84cc16') +
    '<path d="M214,116 Q236,82 258,116 Z" fill="' + DARKSOIL + '" stroke="' + LINE + '" stroke-width="1.6"/>' +
    grassBlade(206, 116, 28, GREEN) + grassBlade(268, 116, 28, GREEN) +
    grassBlade(334, 116, 13, '#84cc16') +
    rect(294, 30, 78, 58, '#f8fafc', SLATE, 2, 8, ' stroke-dasharray="5 3"') +
    same(333, 70, '?', RED, 34) +
    lab(200, 204, 'so thế nào cho công bằng?', 'how to compare fairly?', BLUE),
    244
  );

  var figA3 = card(
    rect(20, 34, 96, 154, '#fef2f2', RED, 2, 12) +
    rect(40, 88, 56, 84, '#b45309', LINE, 1.8, 3) +
    rect(50, 102, 36, 70, '#fde68a', LINE, 1.4, 2) +
    termite(68, 136, 0.85, false) +
    '<polygon points="68,42 46,80 90,80" fill="#fef08a" stroke="' + RED + '" stroke-width="3" stroke-linejoin="round"/>' +
    path('M68,54 V68', RED, 3.6, ' stroke-linecap="round"') + dot(68, 74, 2.4, RED) +
    rect(134, 34, 150, 154, '#dcfce7', GREEN, 2, 12) +
    soilBox(144, 44, 130, 134, 108, false) +
    tree(182, 108, 0.9) +
    '<path d="M212,108 Q232,76 252,108 Z" fill="' + DARKSOIL + '" stroke="' + LINE + '" stroke-width="1.6"/>' +
    comb(216, 146, 24, 11, false) + dot(172, 144, 3, '#fde047') + dot(252, 148, 3, '#fde047') +
    rect(300, 68, 80, 86, '#e0f2fe', RAIN, 2, 12) +
    checkMark(340, 111),
    222
  );

  var altLeaves = q('Mối già tha lá khô trên mặt đất xuống buồng tổ dưới đất để đắp thành bánh nấm xốp.',
    'Termites carry dry leaves from the soil surface down into an underground chamber to shape a spongy fungus comb.');
  var altDigest = q('Bên trái có dấu gạch chéo đỏ: mối không tự tiêu hoá hết khúc gỗ cứng. Bên phải có dấu tích xanh: nấm làm mềm bánh nấm để đàn mối ăn.',
    'On the left with a red cross: termites cannot digest tough raw wood alone. On the right with a green check: fungus softens the comb for termites to eat.');
  var altFeed = q('Buồng tổ dưới đất có giọt nước và làn hơi ấm, bánh nấm lớn ở giữa, mối non ăn hạt nấm nhỏ và mối già ăn phần bánh nấm đã mục.',
    'An underground chamber with water drops and warmth holds a large fungus comb; young termites eat tiny nodules and older ones eat aged comb.');
  var altSymbiosis = q('Hai khung nối nhau bằng hai mũi tên ngược chiều: bên trái là mối, bên phải là bánh nấm và cây nấm mối, biểu thị quan hệ cộng sinh.',
    'Two frames linked by opposing arrows: termites on the left, fungus comb and mushrooms on the right, showing mutualism.');
  var altNotAll = q('Hai khung nền trung tính: bên trái là mối trồng nấm phân giải lá gỗ giúp tốt đất rừng; bên phải là mối đục phá thanh gỗ trong nhà.',
    'Two neutral frames: on the left, fungus-growing termites recycle wood litter to enrich forest soil; on the right, termites tunnel through house timber.');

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
    id: 'b8-termite',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng quần xã và hệ sinh thái. Vì sao có loài mối phải trồng nấm?',
      'Community and ecosystem extension. Why must some termites farm fungus?'),
    terms: [
      q('mối trồng nấm', 'fungus-growing termite'),
      q('bánh nấm', 'fungus comb'),
      q('nấm mối (Termitomyces)', 'termite mushroom (Termitomyces)'),
      q('bào tử nấm', 'fungal spore'),
      q('cộng sinh', 'mutualism')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Truyền Hình Đồng Tháp', verified: '2026-12-27', title: q('Nấm mối vào mùa ở Phú Yên', 'Termite mushroom season in Phu Yen (Vietnamese)'), url: 'https://www.youtube.com/watch?v=AABzxW4mu1s' },
      { kind: 'video', lang: 'en', source: 'BriefCurious', verified: '2026-12-27', title: q('Mối trồng nấm dưới đất thế nào? (tiếng Anh)', 'How Do Termites Farm Mushrooms Underground?'), url: 'https://www.youtube.com/watch?v=9yihvNTswyk' }
    ],
    steps: {
      hook: {
        scenario: q('Dưới đất nhiều vườn cây ở nước ta, có loài mối suốt ngày tha lá khô và vụn gỗ về tổ. Lạ một điều là chúng không ăn thẳng đống lá ấy ngay, mà trộn với bào tử nấm rồi đắp thành một khối xốp màu xám trong tổ.',
          'Under the soil of many orchards in Vietnam, certain termites haul dry leaves and wood scraps into their nests all day. Strangely, they do not eat that pile straight away; instead, they mix it with fungal spores into a spongy grey mass.'),
        prompt: q('Theo con, vì sao loài mối này mất công nuôi nấm ngay trong tổ của mình?',
          'Why do these termites go to the trouble of growing fungus inside their nest?'),
        figure: { svg: figHook, alt: q('Bên trái là mặt cắt đất với lá khô trên mặt và đàn mối đắp bánh nấm xốp dưới tổ. Mũi tên chỉ sang khung dấu hỏi.',
          'On the left is a soil cut showing dry leaves on top and termites building a spongy fungus comb underground. An arrow points to a question mark box.') },
        options: [
          { text: q('Để cây nấm mọc cao lên che nắng, làm mát tổ mối bên dưới', 'So tall mushrooms grow above to shade and cool the nest below') },
          { text: q('Để nấm phân giải lá gỗ cứng thành thức ăn mối ăn được', 'So fungus breaks tough wood into food termites can eat') },
          { text: q('Để thu hút kiến và sâu bọ khác bò vào tổ cho mối bắt ăn', 'So the smell lures ants and beetles into the nest to hunt') }
        ],
        answer: 1,
        reveal: q('Mối không tự tiêu hoá hết phần gỗ cứng trong lá khô. Nấm mọc trên khối xốp đó sẽ phân giải lá gỗ thành thức ăn mềm, giàu chất hơn cho đàn mối. Hai bên đã đi cùng nhau hơn 30 triệu năm. Mối chăm vườn nấm dưới đất ra sao?',
          'Termites cannot fully digest tough wood in dry leaves on their own. Fungus on that spongy mass breaks it down into softer, richer food for the colony. Both partners have lived together for over 30 million years. How do termites tend this underground garden?')
      },
      explore: {
        intro: q('Mọi khu vườn, tổ mối và mẫu quan sát dưới đây đều là giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All orchards, termite nests and samples below are made up. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'b8-termite/lab',
        tasks: [
          { id: 'b8tm-t1', auto: true, text: q('Mở Ổ nấm ra sao? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How does the fungus garden fare? Get 4 cases right on the first guess.') },
          { id: 'b8tm-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'b8tm-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao một thay đổi trên mặt đất như dọn sạch lá khô vẫn ảnh hưởng tới ổ nấm nằm sâu dưới tổ mối?', 'Answer for yourself, then tick: why does a surface change like clearing dry leaves still affect a fungus garden deep underground?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao mối và nấm cần nhau?', 'Why do termites and fungus need each other?'),
            items: [
              { svg: figLeaves, alt: altLeaves,
                text: q('Mối trồng nấm gom lá, cành khô về tổ, nhai trộn bào tử nấm rồi đắp thành khối bánh nấm xốp.', 'Fungus-growing termites haul dry leaves home, chew them with spores, and build a spongy fungus comb.') },
              { svg: figDigest, alt: altDigest,
                text: q('Nấm mối (Termitomyces) phân giải phần gỗ cứng mối không tự tiêu hoá được thành thức ăn mềm, giàu chất hơn.', 'Termitomyces fungus breaks down tough wood that termites cannot digest alone into softer, richer food.') },
              { svg: figFeed, alt: altFeed,
                text: q('Mối non ăn hạt nấm nhỏ, mối già ăn bánh nấm đã mục. Mối giữ buồng nấm ẩm và ấm đều.', 'Young termites eat tiny fungal nodules; older ones eat aged comb. Termites keep the chamber warm and damp.') },
              { svg: figSymbiosis, alt: altSymbiosis,
                text: q('Hai bên cùng lợi và không sống thiếu nhau, gọi là quan hệ cộng sinh kéo dài hơn 30 triệu năm.', 'Both partners benefit and cannot live apart: this mutualism has lasted for over 30 million years.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Đầu mùa mưa (tháng 5–6), nấm đội đất mọc lên tung bào tử; mối thợ của tổ mới nhặt bào tử về trồng.', 'At the first rains (May–June), mushrooms push through soil and shed spores that workers from new nests collect.') },
          { type: 'callout', kind: 'myth', text: q('Mối trồng nấm để người hái ăn? Không. Đàn mối nuôi nấm trong tổ để làm nguồn thức ăn cho chính mình.', 'Do termites farm fungus for people to eat? No. The colony grows fungus underground as its own food supply.') },
          {
            type: 'check',
            question: mc('b8tm-c1', 'explain',
              q('Giả sử hai khối bánh nấm cùng ẩm và ấm, một khối có mối chăm, còn khối để riêng bị mốc lạ phủ kín sau vài hôm. Điều đó cho thấy gì?',
                'Suppose two fungus combs share the same warmth and moisture. One has termites tending it, while the lone one is soon covered in rival mold. What does this show?'),
              [
                [q('Mốc lạ chỉ mọc được khi không khí thật nóng và thật khô', 'Rival mold grows only when air is very hot and very dry'),
                  q('Đề bài cho biết hai khối bánh nấm có cùng độ ẩm và nhiệt độ. Điểm khác nhau duy nhất là gì?', 'Both combs had the same warmth and moisture. What was the only difference between them?')],
                [q('Mối chỉ cần đắp xong bánh nấm rồi bỏ đó nấm tự lớn', 'Termites only need to build the comb and leave it alone'),
                  q('Khối bỏ riêng không còn mối chăm đã bị mốc lạ phủ kín chỉ sau vài hôm đấy.', 'The comb left without termites was overrun by rival mold in just a few days.')],
                [q('Mối giúp kìm mốc khác để nấm mối không bị lấn mất chỗ', 'Termites hold back rival molds so their fungus stays safe'),
                  q('Ngoài giữ ấm ẩm, đàn mối còn liên tục dọn và kìm mốc lạ khỏi bánh nấm.', 'Beyond warmth and moisture, termites keep clearing and holding back rival molds.'), true]
              ],
              q('Hai khối có cùng nhiệt độ và độ ẩm, chỉ khác ở chỗ có hay không có mối chăm. Nhờ đàn mối kìm các loại mốc khác, nấm mối mới giữ được bánh nấm.',
                'Both combs had equal warmth and moisture, differing only in whether termites tended them. By holding back rival molds, termites protect their fungus.'),
              { svg: figC1, alt: q('Bên trái là bánh nấm sạch có mối chăm. Bên phải là bánh nấm để riêng cùng ẩm ấm nhưng bị mốc xanh phủ kín, kèm khung dấu hỏi.', 'On the left, a clean fungus comb tended by termites. On the right, a lone comb with equal warmth and moisture covered by green mold, plus a question mark.') })
          },
          {
            type: 'chain',
            title: q('Vai trò với đất rừng và cách giữ ổ nấm', 'Forest soil role and caring for nests'),
            items: [
              { svg: figDecompose, alt: q('Bên trái là đống lá và gỗ khô. Mũi tên xanh chỉ sang bên phải là đất tơi giàu chất dinh dưỡng có mầm xanh mọc lên.', 'On the left, dry leaves and twigs. A green arrow points right to dark nutrient-rich soil with fresh green shoots.'),
                text: q('Mối và nấm là nhóm phân giải lớn, làm mục lá gỗ khô và trả chất dinh dưỡng về đất.', 'Termites and their fungus are major decomposers, breaking down dry wood and returning nutrients to soil.') },
              { svg: figMound, alt: q('Gò mối có hang ngầm dẫn nước và chất dinh dưỡng; cỏ quanh gò cao xanh tốt hơn cỏ ở xa.', 'A termite mound with tunnels moving water and nutrients; grass beside the mound grows taller and greener than grass farther away.'),
                text: q('Mối đào hang trộn đất, dẫn nước và chất dinh dưỡng, giúp cây quanh gò mối thường tốt hơn.', 'Termites tunnel soil, move water and nutrients, and often help plants around mounds grow greener.') },
              { svg: figNotAll, alt: altNotAll,
                text: q('Phần lớn loài mối không trồng nấm. Nhiều loài mối, kể cả vài loài trồng nấm, phá gỗ nhà và cây trồng.', 'Most termite species do not farm fungus. Many termites, including some fungus farmers, damage house wood and crops.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Có nơi mối gom 20–30% lá rụng mỗi năm, nấm phân giải khoảng 80% phần carbon mối ăn vào. Nhiều vùng nấm ít đi vì hoá chất và mất rừng.', 'In some areas termites collect 20–30% of yearly litter and fungus digests about 80% of that carbon. Sprays and forest loss reduce them.') },
          { type: 'callout', kind: 'myth', text: q('Nấm mối mọc lên từ đất nên là một loài cây? Không. Nấm không có diệp lục tự quang hợp mà lấy chất từ lá gỗ mục trên bánh nấm.', 'Does sprouting from soil make termite mushrooms a plant? No. Fungus lacks chlorophyll and feeds on decaying wood in the comb.') },
          {
            type: 'check',
            question: mc('b8tm-c2', 'real-world',
              q('Bác Hai xúc một khối bánh nấm mối vào chậu, phủ lá mục, tưới ẩm (giả sử). Nhiều tuần sau bánh nấm hỏng, không mọc cây nấm nào. Chậu thiếu thứ gì quan trọng nhất?',
                'Uncle Hai scoops a termite fungus comb into a pot, adds leaf litter and waters it (suppose). Weeks later the comb rots with no mushrooms. What vital thing is missing?'),
              [
                [q('Đàn mối sống để chăm bánh nấm và thêm thức ăn mới', 'A living termite colony to tend the comb and add fresh food'),
                  q('Thiếu đàn mối sống dọn mốc lạ và đắp thêm bã lá mới, bánh nấm nhanh chóng hỏng.', 'Without live termites clearing rival molds and adding fresh chewed leaves, the comb soon spoils.'), true],
                [q('Ánh nắng gắt chiếu thẳng vào chậu để nấm quang hợp', 'Strong direct sunlight on the pot so fungus can photosynthesise'),
                  q('Nấm có diệp lục để tự quang hợp nhờ ánh nắng như cây xanh không?', 'Does fungus have chlorophyll to photosynthesise in sunlight like green plants?')],
                [q('Phân bón hoá học rắc đều quanh chậu như bón cho rau', 'Chemical fertilizer sprinkled around the pot as for vegetables'),
                  q('Trong tổ dưới đất, nấm mối sống nhờ phân bón hay nhờ thứ mối nhai đắp lên?', 'Underground, does termite fungus live on fertilizer or on what termites chew and tend?')],
                [q('Hạt giống cây nấm gieo thêm vào lớp lá mục ẩm', 'Mushroom seeds planted extra into the damp leaf litter'),
                  q('Nấm sinh sản bằng hạt như cây có hoa hay bằng bào tử, và trong bánh nấm đã có sẵn nấm chưa?', 'Do fungi reproduce by seeds like flowering plants or by spores—and was fungus already in the comb?')]
              ],
              q('Nấm mối cần đàn mối sống chăm sóc, kìm mốc lạ và thêm lá gỗ đã nhai. Trong chậu không có mối nên bánh nấm hỏng dù vẫn ẩm và có lá. Muốn giữ nấm sang năm thì chừa ổ mối, nạy nhẹ cây nấm, giữ lá mục và hạn chế phun thuốc.',
                'Termite fungus needs a living colony to hold back rival molds and add chewed leaves. Without termites in the pot, the comb spoils even when damp. To keep mushrooms returning, spare nests, lift mushrooms gently, keep leaf litter and cut sprays.'),
              { svg: figC2, alt: q('Bên trái là chiếc chậu chứa bánh nấm, phủ lá mục và có giọt nước tưới ẩm. Bên phải là khung dấu hỏi.', 'On the left, a pot holding a fungus comb, leaf litter and water drops. On the right is a question mark box.') })
          },
          { type: 'callout', kind: 'warning', text: q('Có nấm độc trông rất giống nấm mối. Con không tự hái hay nếm nấm lạ, luôn hỏi người lớn rành nấm và không chọc phá tổ mối.', 'Some poisonous mushrooms look much like termite mushrooms. Never pick or taste wild mushrooms, ask a knowledgeable adult, and do not poke nests.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ nối việc mối gom lá đắp bánh nấm với nấm phân giải gỗ cứng, mối chăm tổ và đất rừng giàu chất hơn.', 'Diagram linking termites building a comb from dry leaves with fungal digestion, nest care and richer forest soil.') },
        keyPoints: [
          { svg: figLeaves, alt: altLeaves, text: q('Mối đất trộn lá khô với bào tử tạo bánh nấm trong tổ.', 'Soil termites mix dry leaves with spores to build a fungus comb.') },
          { svg: figDigest, alt: altDigest, text: q('Nấm phân giải gỗ cứng thành thức ăn mềm cho đàn mối.', 'The fungus turns tough wood into softer food for the colony.') },
          { svg: figFeed, alt: altFeed, text: q('Mối giữ tổ ấm ẩm, thêm lá và kìm mốc lạ cho nấm.', 'Termites keep nests warm, damp, fed and free of rival molds.') },
          { svg: figNotAll, alt: altNotAll, text: q('Mối giúp đất rừng nhưng phá gỗ nhà; giữ ổ nấm, tránh nấm lạ.', 'Termites aid forests yet harm house wood; spare nests and avoid wild mushrooms.') }
        ],
        links: [
          { lesson: 'b8-populations-communities', note: q('Bài này mở rộng bài Quần thể và quần xã sinh vật: mối và nấm là ví dụ quan hệ cộng sinh giữa hai loài trong quần xã.', 'Extends Populations and communities: termites and fungus show mutualism between two species in a community.') },
          { lesson: 'b8-ecosystem', note: q('Mối trồng nấm và nấm mối thuộc nhóm sinh vật phân giải, giúp trả chất dinh dưỡng từ lá, gỗ khô về đất rừng.', 'Fungus-growing termites and their fungus act as decomposers returning nutrients from dry wood to forest soil.') },
          { lesson: 'b6-protists-fungi', note: q('Ôn lại bài Nguyên sinh vật và nấm lớp 6 để nhớ vì sao nấm không có lục lạp và phải lấy thức ăn có sẵn.', 'Review grade 6 Protists and fungi to see why fungi lack chloroplasts and feed on existing matter.') }
        ]
      },
      practice: {
        questions: [
          mc('b8tm-p1', 'connect',
            q('Nối với bài Quần thể và quần xã sinh vật. Nhìn ba cặp loài trong hình, cặp nào có kiểu quan hệ giống mối trồng nấm và nấm mối nhất?',
              'Link to Populations and communities. Look at the three species pairs in the picture. Which pair shares a relationship most like fungus-growing termites and their fungus?'),
            [
              [q('Cặp A: bọ chét và chó', 'Pair A: flea and dog'),
                q('Bọ chét hút máu có lợi còn chó bị ngứa và mất máu. Mối và nấm có làm hại nhau như vậy không?', 'The flea gains blood while the dog is harmed. Do termites and their fungus harm each other like that?')],
              [q('Cặp B: ong và hoa', 'Pair B: bee and flower'),
                q('Ong lấy mật phấn còn hoa được thụ phấn, cả hai bên cùng có lợi giống mối và nấm.', 'Bees get nectar while flowers get pollinated, so both sides benefit just like termites and fungus.'), true],
              [q('Cặp C: rắn và chuột', 'Pair C: snake and mouse'),
                q('Rắn săn bắt ăn thịt chuột khiến chuột chết. Trong tổ mối, mối và nấm có ăn thịt nhau không?', 'The snake hunts and kills the mouse for food. Do termites and their fungus hunt each other?')]
            ],
            q('Mối và nấm sống cộng sinh, hai bên cùng có lợi. Cặp ong và hoa cũng cùng có lợi (ong lấy mật phấn, hoa được thụ phấn), khác với kí sinh (bọ chét hút máu chó) hay săn mồi (rắn ăn chuột).',
              'Termites and fungus live in mutualism where both partners benefit. Bees and flowers also both benefit (nectar for pollination), unlike parasitism (flea feeding on a dog) or predation (snake eating a mouse).'),
            { svg: figP1, alt: q('Ba hàng minh hoạ ba cặp loài: A là bọ chét rất nhỏ bám trên lưng chó, B là ong nhỏ đậu gần bông hoa lớn, C là rắn dài săn chuột nhỏ.', 'Three rows of species pairs: A shows a tiny flea on a larger dog, B shows a small bee beside a larger flower, C shows a long snake hunting a small mouse.') }),
          mc('b8tm-p2', 'find-error',
            q('Thấy cụm nấm mối mọc lên từ một ụ đất, Minh bảo: “Nấm mọc lên từ tổ nghĩa là tổ mối đã chết, nấm đang ăn xác mối.” Minh nhầm ở đâu?',
              'Seeing termite mushrooms sprouting from an earth mound, Minh says: “Mushrooms coming out mean the termite colony died and fungus is eating dead termites.” Where is Minh wrong?'),
            [
              [q('Nấm mối tự quang hợp bằng lá non nên không cần lấy thức ăn từ tổ', 'Termite mushrooms photosynthesise with leaves so they take nothing'),
                q('Nấm có lá xanh hay diệp lục để tự quang hợp không? Nấm sống nhờ thứ gì trong tổ?', 'Does fungus have green leaves or chlorophyll to photosynthesise? What does it feed on inside?')],
              [q('Cây nấm mọc lên từ mặt đất chỉ là cỏ dại, không liên quan tổ mối', 'Mushrooms pushing through soil are just weeds unrelated to the nest'),
                q('Cây nấm ấy mọc thẳng từ ổ bánh nấm dưới đất đấy. Con nghĩ lại xem bên dưới còn ai đang sống.', 'Those mushrooms grow right out of the underground fungus comb. Think about who is still alive below.')],
              [q('Nấm mối chỉ ăn đất sét ẩm quanh ụ mối chứ không đụng tới vật hữu cơ', 'Termite mushrooms feed only on damp clay rather than organic matter'),
                q('Đất sét không phải thức ăn cho nấm. Đàn mối đã gom thứ gì về đắp thành bánh nấm?', 'Clay is not food for fungi. What did the termites haul in to build the fungus comb?')],
              [q('Tổ mối vẫn sống; nấm ăn lá gỗ ở bánh nấm, đầu mưa mọc tung bào tử', 'The nest lives on; fungus eats comb wood and sprouts for spores'),
                q('Nấm mối mọc từ bánh nấm do đàn mối đang sống chăm, để tung bào tử khi mưa về.', 'The mushrooms grow from a comb tended by a live colony to release spores when rains arrive.'), true]
            ],
            q('Nấm mối không ăn xác mối mà phân giải lá và gỗ khô trên bánh nấm trong tổ mối đang sống. Đầu mùa mưa nấm mọc lên mặt đất để tung bào tử sang tổ mới.',
              'Termite mushrooms do not eat dead termites; they digest dry leaves on the comb inside a living nest. At the first rains they sprout above ground to release spores.'),
            { svg: figP2, alt: q('Ụ đất có cụm nấm mối mọc trên đỉnh, bên dưới là buồng tổ có bánh nấm, kèm khung dấu hỏi bên phải.', 'An earth mound with termite mushrooms sprouting on top and a fungus comb chamber below, plus a question mark box on the right.') }),
          mc('b8tm-p3', 'what-if',
            q('Giả sử một tổ mối trồng nấm vẫn còn đầy lá và cành khô dự trữ, nhưng toàn bộ nấm trong tổ bị chết hết. Đàn mối trong tổ sẽ ra sao?',
              'Suppose a fungus-growing termite nest is still packed with dry leaves and twigs, yet all the fungus inside dies off. What happens to the termite colony?'),
            [
              [q('Đàn mối dần thiếu ăn và suy tàn vì không tự tiêu hoá hết gỗ cứng', 'The colony goes hungry and declines without fungus to digest wood'),
                q('Mối trồng nấm lệ thuộc vào nấm để phân giải gỗ cứng và tạo hạt nấm giàu chất.', 'Fungus-growing termites rely on the fungus to break down tough wood and make nutrient nodules.'), true],
              [q('Đàn mối khoẻ mạnh bình thường vì trong tổ vẫn còn sẵn đầy lá khô', 'The colony thrives normally because plenty of dry leaves remain inside'),
                q('Nếu mối tự tiêu hoá tốt đống lá gỗ cứng ấy thì chúng có cần mất công nuôi nấm suốt hơn 30 triệu năm không?', 'If termites could easily digest raw wood on their own, why farm fungus for over 30 million years?')],
              [q('Đàn mối chuyển sang ăn đất sét ẩm trong tổ để sống qua ngày', 'The colony switches to eating damp clay inside to stay alive'),
                q('Đất sét không có chất hữu cơ nuôi sống động vật. Đàn mối lấy năng lượng từ thứ gì?', 'Clay contains no organic food to keep animals alive. Where do termites get their energy?')],
              [q('Đàn mối chỉ chờ một trận mưa xuống là tự mọc ra cây nấm mới ngay', 'The colony just waits for one rain shower for new mushrooms to appear'),
                q('Mưa chỉ làm ẩm đất. Khi toàn bộ nấm và bào tử trong tổ đã chết hết thì nấm mới từ đâu ra?', 'Rain only wets the soil. Once all fungus inside has died, where could new fungus come from?')]
            ],
            q('Mối trồng nấm không tự tiêu hoá hết phần gỗ cứng trong lá khô và rất cần hạt nấm cùng phần bánh nấm đã mục. Mất sạch nấm, cả đàn sẽ đói dù lá khô vẫn chất đầy tổ.',
              'Fungus-growing termites cannot fully digest tough wood alone and rely on fungal nodules and aged comb. Without fungus, the colony starves even next to a pile of dry leaves.'),
            { svg: figP3, alt: q('Buồng tổ dưới đất còn đầy lá khô và mối nhưng bánh nấm bị gạch chéo đỏ, bên phải có khung dấu hỏi.', 'An underground chamber still full of dry leaves and termites, yet the fungus comb has a red cross, with a question mark box on the right.') }),
          {
            id: 'b8tm-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử vườn rộng 3 ha, mỗi ha một năm rụng 800 kg lá khô. Mối gom một phần tư số lá ấy, nấm phân giải 70% phần mối gom. Mỗi năm nấm phân giải bao nhiêu kg?',
              'Suppose a 3 ha orchard sheds 800 kg of dry leaves per ha yearly. Termites collect a quarter of the leaves, and fungus breaks down 70% of that share. How many kg does fungus break down yearly?'),
            figure: { svg: figP4, alt: q('Bốn ô số liệu giả sử: vườn 3 ha, 800 kg mỗi ha, mối gom một phần tư, nấm xử lí 70% và dòng hỏi nấm phân giải bao nhiêu kg.', 'Four supposed figures: 3 ha orchard, 800 kg per ha, one quarter collected, 70% digested, asking how many kg fungus digests.') },
            answer: 420, tolerance: 0, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 1680, feedback: q('1 680 kg là 70% của toàn bộ lá rụng. Mối chỉ gom bao nhiêu phần lượng lá trong vườn?', '1,680 kg is 70% of all fallen leaves. What share of the orchard leaves did termites collect?') },
              { value: 140, feedback: q('140 kg là phần nấm phân giải trên 1 ha. Cả khu vườn rộng mấy ha?', '140 kg is the amount broken down on 1 ha. How many ha wide is the whole orchard?') },
              { value: 600, feedback: q('600 kg là lượng lá mối gom về tổ. Nấm phân giải bao nhiêu phần trăm lượng đó?', '600 kg is what termites brought home. What percent of that share does the fungus break down?') }
            ],
            wrongFeedback: q('Con đã tính tổng lá rụng cả vườn, lấy một phần tư mối gom, rồi nhân thêm tỉ lệ phần trăm nấm phân giải chưa?', 'Did you find total leaves for the whole orchard, take one quarter collected, then multiply by the percent digested?'),
            hint: q('Cả 3 ha rụng tổng bao nhiêu kg lá, mối gom mấy phần trong đó, rồi nấm phân giải bao nhiêu phần trăm?', 'How many kg fall across all 3 ha, what fraction do termites haul, and what percent does fungus digest?'),
            explain: q('Tổng lá rụng cả vườn là 3 · 800 = 2 400 kg. Mối gom một phần tư là 2 400 : 4 = 600 kg, và nấm phân giải 600 · 0,7 = 420 kg mỗi năm.',
              'Total fallen leaves equal 3 · 800 = 2,400 kg. Termites collect a quarter, 2,400 / 4 = 600 kg, and fungus breaks down 600 · 0.7 = 420 kg each year.')
          },
          {
            id: 'b8tm-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm bước sau theo đúng trình tự từ khi mối đi kiếm lá khô cho tới khi đàn mối có thức ăn từ bánh nấm.',
              'Put these five steps in the right order, from termites gathering dry leaves until the colony eats from the fungus comb.'),
            figure: { svg: figP5, alt: q('Năm ô đánh số 1, 2, 3, 4, 5 nối bằng mũi tên, trên ô 1 có chiếc lá khô và trên ô 5 có bánh nấm xốp.', 'Five boxes numbered 1, 2, 3, 4, 5 joined by arrows, with a dry leaf above box 1 and a fungus comb above box 5.') },
            items: [
              { text: q('Mối già đi kiếm và tha lá khô, vụn gỗ từ ngoài vườn về tổ', 'Older termites forage and carry dry leaves and wood scraps into the nest') },
              { text: q('Mối non nhai nhỏ lá gỗ vừa mang về và ăn trộn cùng bào tử nấm', 'Young termites chew the gathered wood scraps and swallow them with fungal spores') },
              { text: q('Mối non thải bã đã trộn bào tử để đắp thành khối bánh nấm xốp', 'Young termites deposit the spore-rich waste to shape a spongy fungus comb') },
              { text: q('Sợi nấm lan rộng khắp bánh nấm, phân giải phần gỗ cứng thành chất mềm hơn', 'Fungal threads spread through the comb, breaking tough wood into softer matter') },
              { text: q('Đàn mối ăn các hạt nấm nhỏ giàu chất và phần bánh nấm cũ đã mục', 'The colony eats tiny nutrient-rich fungal nodules and the aged digested comb') }
            ],
            wrongFeedback: q('Với mỗi bước, con tự hỏi nguyên liệu hay kết quả ở bước đó phải được tạo ra từ bước nào ngay trước nó.', 'For each step, ask which earlier step produces the material or change it needs.'),
            hint: q('Lá khô đang ở ngoài vườn hay ở trong tổ trước, và phải có bánh nấm trước khi nấm mọc lan ra không?', 'Are dry leaves outside or inside first, and must the comb exist before fungus spreads over it?'),
            explain: q('Mối già tha lá khô về để mối non nhai cùng bào tử và thải bã đắp thành bánh nấm. Nấm lan ra phân giải gỗ cứng tạo hạt nấm và phần mục làm thức ăn cho cả đàn.',
              'Older termites bring dry leaves for young ones to chew with spores and shape into a comb. The fungus spreads, digests tough wood, and supplies nodules and aged comb as food.')
          },
          mc('b8tm-p6', 'real-world',
            q('Bảng ghi bốn chỗ trong vườn (giả sử): tổ mối trồng nấm, lượng lá mục, đất vừa mưa và việc phun thuốc diệt mối. Muốn thấy nấm mối mọc, con nên ra chỗ nào?',
              'The table lists four orchard spots (suppose): termite nest, leaf litter, recent rain and termite spraying. Where should you look to find termite mushrooms?'),
            [
              [q('Chỗ A, vì lớp lá mục ở đó dày nhất trong cả bốn chỗ', 'Spot A, because it has the thickest layer of leaf litter'),
                q('Chỗ A nhiều lá mục thật, nhưng cột cuối cho biết chỗ này vừa làm gì?', 'Spot A has plenty of litter, yet what does the last column show happened there?')],
              [q('Chỗ B, vì không phun thuốc và đất vừa có mưa đủ ẩm', 'Spot B, because it had no spray and just got fresh rain'),
                q('Không thuốc và có mưa là rất tốt, nhưng cột đầu cho thấy chỗ B thiếu thứ gì?', 'No spray and fresh rain help, yet what does the first column show Spot B lacks?')],
              [q('Chỗ C, vì đủ tổ mối, lá mục, vừa mưa và không thuốc', 'Spot C, with a nest, leaf litter, fresh rain and no spray'),
                q('Chỗ C hội đủ cả bốn điều kiện để nấm mối đội đất mọc lên.', 'Spot C meets all four conditions needed for termite mushrooms to emerge.'), true],
              [q('Chỗ D, vì có tổ mối trồng nấm và không phun hoá chất', 'Spot D, because it has a termite nest and zero chemicals'),
                q('Chỗ D có tổ mối và không phun thuốc, nhưng đất ở đó đang ẩm hay khô?', 'Spot D has a nest and no spray, yet is the soil there damp or dry?')]
            ],
            q('Nấm mối cần đủ cả bốn điều kiện: có tổ mối trồng nấm, có lá mục, đất vừa mưa đủ ẩm và không bị phun thuốc diệt mối. Chỉ chỗ C đáp ứng đủ; chỗ A nhiều lá nhất nhưng đã phun thuốc.',
              'Termite mushrooms need all four conditions: a fungus-growing termite nest, leaf litter, recent rain and no termite spray. Only Spot C fits; Spot A has the most litter yet was sprayed.'),
            { svg: figP6, alt: q('Bảng bốn chỗ giả sử: A có tổ, 3 lá mục dày nhất, có mưa, có phun thuốc; B không tổ, 2 lá, có mưa, không thuốc; C có tổ, 2 lá, có mưa, không thuốc; D có tổ, 2 lá, không mưa, không thuốc.', 'Table of four supposed spots: A has nest, thickest litter (3 leaves), rain and spray; B has no nest, 2 leaves, rain, no spray; C has nest, 2 leaves, rain, no spray; D has nest, 2 leaves, no rain, no spray.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống thực tế ở nhà, ngoài bãi cỏ và ngoài rừng. Các tình huống và tên người đều là giả sử.',
          'Three real-world situations at home, on a grassy field and in a forest. All details and names are made up.'),
        questions: [
          mc('b8tm-a1', 'real-world',
            q('Thấy mối đùn đất ở khung cửa gỗ trong nhà (giả sử), bạn nói: “Cứ để đó, mưa xuống sẽ có nấm mối ăn.” Bạn sai ở đâu và nhà con nên làm gì?',
              'Seeing mud tubes from termites on a wooden house door frame (suppose), a friend says: “Leave them; when rains come we will get termite mushrooms.” What is wrong and what should your family do?'),
            [
              [q('Đúng là có nấm, chỉ cần tưới thêm nước lên khung cửa cho ẩm', 'Mushrooms will grow if you just splash water on the door frame'),
                q('Mối đang gặm khung cửa gỗ trong nhà. Tưới thêm nước làm gỗ bền hơn hay càng mau hỏng?', 'Termites are chewing a wooden house frame. Does wetting wood protect it or speed up damage?')],
              [q('Chỉ cần chờ hết mùa mưa là mối ở khung cửa sẽ tự bỏ đi hết', 'Just wait until rainy season ends and the termites will leave'),
                q('Trong nhà lúc nào cũng có sẵn gỗ khung cửa làm thức ăn. Đàn mối có tự bỏ đi không?', 'Wooden door frames stay right there year-round as food. Will the termites leave on their own?')],
              [q('Con tự mua thuốc diệt mối về xịt thật nhiều quanh khung cửa', 'Buy termite poison yourself and spray lots around the frame'),
                q('Thuốc diệt mối là hoá chất độc hại. Học sinh có nên tự mua và tự xịt thuốc trong nhà không?', 'Termite poison is hazardous. Should a student buy and spray chemicals indoors alone?')],
              [q('Mối đang phá gỗ, chưa chắc có nấm; báo người lớn xử lí sớm', 'Termites harm wood, fungus unlikely; tell an adult right away'),
                q('Dù là loài nào, mối đục khung cửa đang làm hỏng gỗ nhà nên cần người lớn xử lí sớm.', 'Whatever species they are, termites in a door frame ruin house wood and need adult care soon.'), true]
            ],
            q('Phần lớn loài mối không trồng nấm, mà ngay cả vài loài trồng nấm cũng có thể phá gỗ trong nhà. Để mối ở khung cửa sẽ làm hỏng gỗ, nên cần báo người lớn xử lí sớm, không tự dùng hoá chất.',
              'Most termites do not farm fungus, and even some fungus-growing species can damage indoor timber. Leaving them ruins the door frame, so tell an adult to handle them safely.'),
            { svg: figA1, alt: q('Khung cửa gỗ trong nhà có đường mối đùn đất và hai con mối, bên phải là khung dấu hỏi.', 'A wooden house door frame with a termite mud tube and two termites, plus a question mark box on the right.') }),
          mc('b8tm-a2', 'real-world',
            q('Quan sát một bãi cỏ rộng (giả sử), con thấy cỏ quanh một gò mối xanh tốt hơn. Muốn kiểm tra xem có thật nhờ gò mối không, cách so nào công bằng nhất?',
              'On a wide grassy field (suppose), grass near one termite mound looks greener. To test fairly whether mounds really make grass greener, which comparison is best?'),
            [
              [q('So một gò mối chỗ râm mát với bãi đất trống ngoài nắng gắt', 'Compare one shaded mound with an open sun-baked patch of ground'),
                q('Một chỗ có bóng râm, một chỗ nắng gắt. Cỏ xanh hơn biết do gò mối hay do bóng râm?', 'One spot is shaded while the other bakes in sun. Would greener grass come from the mound or shade?')],
              [q('So nhiều gò và nhiều chỗ không gò cùng bãi, cùng nắng, cùng ngày', 'Compare several mounds and bare spots on one field, sun and day'),
                q('So nhiều cặp điểm trong cùng bãi, cùng nắng và cùng ngày giúp tránh nhầm lẫn ngẫu nhiên.', 'Comparing multiple paired spots under the same field, sun and day avoids chance mix-ups.'), true],
              [q('So gò mối vào mùa mưa với bãi đất không gò vào giữa mùa khô', 'Compare a mound in rainy season with a bare spot in dry season'),
                q('Mùa mưa cỏ ở đâu chẳng xanh hơn mùa khô. So khác mùa như vậy có công bằng không?', 'Grass is greener everywhere in rainy season than in dry season. Is comparing two seasons fair?')],
              [q('Chỉ nhìn đúng một gò mối xanh nhất rồi kết luận cho cả bãi cỏ', 'Look at just the greenest single mound and decide for the field'),
                q('Nhỡ riêng chỗ đó vốn trũng nước sẵn thì sao? Một gò duy nhất có đủ đại diện cho cả bãi không?', 'What if that one spot happens to sit over damp ground? Is one mound enough to judge the whole field?')]
            ],
            q('Muốn so công bằng phải giữ các yếu tố khác giống nhau như cùng bãi, cùng nắng và cùng ngày, đồng thời xem nhiều gò thay vì chỉ một gò để tránh trùng hợp ngẫu nhiên.',
              'A fair comparison keeps other factors the same—same field, sunlight and day—and checks several mounds rather than just one to avoid chance coincidence.'),
            { svg: figA2, alt: q('Bãi cỏ rộng dưới nắng có hai gò mối với cỏ cao xanh bên cạnh và hai chỗ không gò có cỏ thấp hơn, góc trên có dấu hỏi.', 'A sunlit grassy field with two termite mounds flanked by tall green grass and two flat spots with shorter grass, plus a question mark at top right.') }),
          {
            id: 'b8tm-a3', type: 'open', kind: 'explain',
            prompt: q('Một bạn nói: “Mối chỉ phá hoại nhà cửa, nên diệt sạch hết mối ở cả rừng đi cho yên tâm.” Con giải thích thêm cho bạn hiểu vì sao không nên làm vậy.',
              'A friend says: “Termites only destroy houses, so we should wipe out all termites in the forest too.” Explain to your friend why that would be a mistake.'),
            figure: { svg: figA3, alt: q('Bên trái là khung cửa gỗ có biển cảnh báo mối hại nhà. Ở giữa là rừng cây có gò mối, bánh nấm và chất dinh dưỡng trong đất. Bên phải là dấu tích xanh.', 'On the left, a wooden frame with a house-termite warning. In the middle, a forest tree with a mound, fungus comb and soil nutrients. On the right, a green check.') },
            points: [
              q('Mối phá gỗ trong nhà cần xử lí riêng, nhưng ngoài rừng mối lại rất có ích.', 'House-damaging termites need local control, yet forest termites play a helpful role.'),
              q('Trong rừng, mối và nấm phân giải lá, gỗ khô, trả chất dinh dưỡng về đất cho cây.', 'In forests, termites and fungus break down dry wood and return nutrients to soil.'),
              q('Diệt sạch mối rừng làm chậm phân giải, hại đất và mất cân bằng hệ sinh thái.', 'Wiping out forest termites slows decay, harms soil and upsets ecosystem balance.')
            ],
            model: q('Cậu ơi, mối đục gỗ trong nhà thì cần xử lí, nhưng mối ngoài rừng lại rất có ích. Chúng cùng nấm phân giải lá, gỗ khô, trả chất dinh dưỡng và dẫn nước trong đất cho cây. Diệt sạch mối cả rừng sẽ làm đất nghèo đi và mất cân bằng hệ sinh thái.',
              'Wood-eating termites inside a house need control, yet forest termites are very helpful. With their fungus, they break down dry leaves and wood, returning nutrients and moving water in soil for plants. Wiping them out would impoverish soil and upset forest balance.'),
            explain: q('Cần phân biệt mối hại gỗ trong nhà với vai trò phân giải của mối ngoài rừng. Bảo vệ mối rừng là giữ nguồn phân giải lá gỗ tự nhiên và cân bằng hệ sinh thái.',
              'Distinguish house-damaging termites from forest decomposers. Protecting forest termites preserves natural wood recycling and ecosystem balance.')
          }
        ],
        mission: q('Cùng người lớn đặt hai nhúm lá khô vào hai túi giấy hoặc hộp có lỗ nhỏ: một nhúm phun ẩm nhẹ, một nhúm để khô hoàn toàn, đặt chỗ thoáng. Vài tuần sau chỉ nhìn từ ngoài (không mở ra ngửi) xem nhúm nào mủn nhanh và có mốc hơn, rồi bỏ gọn và rửa tay sạch với xà phòng.',
          'With an adult, place two small handfuls of dry leaves into two paper bags or vented boxes: mist one lightly with water and leave the other completely dry in an airy spot. After a few weeks, look without opening to sniff which crumbles faster or grows mold, then dispose of both and wash hands with soap.')
      },
      review: {
        cards: [
          { id: 'b8tm-r1', front: q('Bánh nấm trong tổ mối được tạo ra thế nào và nấm mối giúp ích gì cho mối?', 'How is a fungus comb made, and how does the fungus help termites?'),
            back: q('Mối già tha lá, gỗ khô về; mối non nhai cùng bào tử nấm rồi đắp thành bánh nấm. Nấm phân giải gỗ cứng thành thức ăn mềm, giàu chất hơn.', 'Older termites haul dry leaves; young ones chew them with spores to build a comb. The fungus turns tough wood into softer, richer food.') },
          { id: 'b8tm-r2', front: q('Đổi lại, đàn mối làm những việc gì cho nấm, và quan hệ hai bên gọi là gì?', 'In return, what do termites do for the fungus, and what is their relationship called?'),
            back: q('Mối giữ buồng tổ ấm, ẩm đều, đưa thêm lá gỗ mới và kìm mốc lạ lấn chỗ. Hai bên cùng lợi và không sống thiếu nhau, gọi là quan hệ cộng sinh.', 'Termites keep the chamber warm and damp, add fresh wood and hold back rival molds. Both gain and need each other: mutualism.') },
          { id: 'b8tm-r3', front: q('Cây nấm mối thường mọc lên lúc nào, để làm gì, và sao nên chừa ổ khi hái?', 'When do termite mushrooms sprout, why, and why leave nests intact when harvesting?'),
            back: q('Đầu mùa mưa nấm đội đất mọc lên tung bào tử cho tổ mới nhặt về. Nạy nhẹ, chừa ổ, giữ lá mục và hạn chế phun thuốc giúp mùa sau vẫn có nấm.', 'At the first rains mushrooms emerge to shed spores for new nests. Gentle harvesting, intact nests, leaf litter and low sprays keep mushrooms returning.') },
          { id: 'b8tm-r4', front: q('Mối trồng nấm và nấm mối có vai trò gì với đất rừng? Có phải loài mối nào cũng trồng nấm không?', 'What role do fungus-growing termites play in forest soil? Do all termites farm fungus?'),
            back: q('Chúng phân giải lá gỗ, trộn đất, dẫn nước giúp cây quanh gò tốt hơn. Phần lớn mối không trồng nấm; nhiều loài, kể cả vài loài trồng nấm, vẫn phá gỗ nhà và cây trồng.', 'They recycle dry wood, move soil and water so nearby plants thrive. Most termites do not farm fungus; many species, including some fungus farmers, still damage house wood and crops.') },
          { id: 'b8tm-r5', front: q('Khi gặp nấm mọc ngoài vườn hay tổ mối, con cần nhớ quy tắc an toàn nào?', 'What safety rules should you remember around wild mushrooms and termite nests?'),
            back: q('Có nấm độc trông rất giống nấm mối. Con không tự hái hay nếm nấm lạ, luôn hỏi người lớn rành nấm và không chọc phá tổ mối.', 'Some poisonous mushrooms look much like termite mushrooms. Never pick or taste wild mushrooms, always ask a knowledgeable adult, and do not poke nests.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
