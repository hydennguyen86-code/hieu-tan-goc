/* Lesson: b8-giant-clam — Trai tai tượng nặng hơn 200 kg: nằm yên một chỗ, lấy gì mà ăn? /
 * A giant clam weighs over 200 kg: how does it eat without ever moving?:
 * Loài trai tai tượng lớn nhất có thể dài tới 1,3 m và nặng hơn 200 kg, sống nằm yên trên rạn san
 * hô nông, nước trong, nhiều ánh sáng. Trai là sinh vật tiêu thụ, vừa lọc sinh vật li ti trong
 * nước biển vừa nhận phần lớn thức ăn là đường do hàng triệu tảo đơn bào sống trong lớp áo quang
 * hợp tạo ra. Đổi lại, lớp áo của trai cho tảo chỗ trú an toàn và chất khoáng từ chất thải — quan
 * hệ hai bên cùng có lợi. Vì tảo cần ánh sáng để quang hợp, ánh sáng là nhân tố vô sinh quyết định
 * trai phải sống ở vùng rạn nông. Trai lớn rất chậm, mất khoảng 9 tới 10 năm mới đủ tuổi sinh sản,
 * và phóng trứng, tinh trùng vào nước biển nên cần quần thể đủ gần nhau mới duy trì thế hệ sau.
 * An toàn biển theo QĐ 1166/QĐ-TTg: Ra biển phải có người lớn đi cùng. Thấy ai đuối nước: đừng
 * nhảy theo, la to gọi người lớn, ném phao, gọi 114 hoặc 113.
 *
 * Kĩ năng đo:
 * - b8-ts-why: b8ts-c1 b8ts-p1 b8ts-p2 b8ts-p3 b8ts-a1
 * - b8-ts-act: b8ts-c2 b8ts-p4 b8ts-p5 b8ts-p6 b8ts-a2 b8ts-a3
 *
 * Nguồn tham khảo (đọc ngày 2027-01-02; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng; bỏ
 * tiền tố giao thức trên liên kết ngoài YouTube theo quy định công cụ):
 * - Lucas 2014, Current Biology, www.cell.com/current-biology/fulltext/S0960-9822(13)01517-0
 *   [trích]: loài trai tai tượng lớn nhất đạt chiều dài tới 1,3 m và nặng hơn 200 kg.
 * - NOAA Fisheries 2024, www.fisheries.noaa.gov/s3/2024-07/StatusReview-GiantClams-508.pdf
 *   [trích]: trai tai tượng lớn chậm, mất khoảng 9 đến 10 năm mới đủ tuổi sinh sản.
 * - Federal Register 25/07/2024,
 *   www.federalregister.gov/documents/2024/07/25/2024-14970/endangered-and-threatened-wildlife-and-plants-proposed-listing-determinations-for-ten-species-of
 *   [trích]: sinh sản phóng giao tử vào nước biển, các cá thể ở quá xa nhau khó duy trì quần thể.
 * - QĐ 1166/QĐ-TTg về phòng chống đuối nước trẻ em: nguyên tắc không nhảy theo, gọi người lớn, ném
 *   phao, gọi 114 hoặc 113.
 *
 * Quy ước số liệu: tình huống nước vịnh ở b8ts-c1, trại nuôi 12 con ở b8ts-c2, rạn còn 4 con ở
 * b8ts-p3, bài toán năng lượng 40/50/20/10 phần ở b8ts-p4, bảng bốn chỗ thả A–D ở b8ts-p6, bể nuôi
 * thay tấm mái ở b8ts-a1, thí nghiệm nền đá/cát 30 con ở b8ts-a2 và các ca trò 1 đều là giả sử
 * (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-giant-clam/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, oval = D.oval,
    giantClam = D.giantClam, sunRays = D.sunRays, cloudShape = D.cloudShape,
    reefBed = D.reefBed, fishShape = D.fishShape, checkMark = D.checkMark, crossMark = D.crossMark;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', AMBER = '#d97706', SLATE = '#64748b',
    SKY = '#e0f2fe', WATER = '#bae6fd', SUN = '#ca8a04', SUN_FILL = '#facc15',
    SUGAR = '#ea580c', ALGAE = '#16a34a', SHELL = '#fef3c7';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|km|kg|ml|câu|con|năm|tháng|ngày|phần|li|muỗng)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (cm|m|km|kg|ml|cases?|clams?|years?|months?|days?|units?|glasses?|spoons?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- hook figure: huge clam resting on shallow sunlit reef -> ? ---------- */
  var figHook = card(
    rect(16, 20, 168, 148, SKY, LINE, 2, 10) +
    rect(18, 56, 164, 110, WATER, null, 0, 0) +
    path('M18,56 H182', SURF, 2) +
    reefBed(18, 140, 164, 26) +
    dot(156, 36, 10, SUN_FILL, SUN) +
    sunRays([76, 100, 124], 58, 98, false) +
    giantClam(100, 128, 0.92, {}) +
    go(190, 94, 224, 94, SURF, 5) +
    rect(232, 28, 150, 132, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(307, 110, '?', RED, 40) +
    lab(100, 202, 'trên 200 kg', 'over 200 kg', BLUE) +
    lab(300, 202, 'lấy gì mà ăn?', 'how does it eat?', RED),
    238
  );

  /* ---------- learning chain 1: size, filter feeding, algae mantle, mutual benefit, shallow reef ---------- */
  var figSize = card(
    rect(16, 22, 368, 148, SKY, LINE, 2, 10) +
    rect(18, 58, 364, 110, WATER, null, 0, 0) +
    path('M18,58 H382', SURF, 2) +
    reefBed(18, 140, 364, 28) +
    dot(344, 38, 11, SUN_FILL, SUN) +
    sunRays([140, 200, 260], 60, 94, false) +
    giantClam(200, 126, 1.35, {}) +
    path('M124,158 H276 M124,153 V163 M276,153 V163', LINE, 2) +
    lab(200, 212, 'dài tới 1,3 m, nặng > 200 kg', 'up to 1.3 m, over 200 kg', BLUE),
    252
  );

  var figFilter = card(
    rect(16, 22, 368, 148, WATER, LINE, 2, 10) +
    reefBed(18, 140, 364, 28) +
    giantClam(224, 126, 1.18, { filterBits: true }) +
    dot(70, 96, 3.2, SLATE) + dot(92, 116, 3, SLATE) + dot(112, 92, 3.2, SLATE) +
    go(84, 110, 146, 114, SLATE, 3.6) +
    lab(200, 212, 'lọc nước chỉ đủ một phần nhỏ', 'filtering gives a small part', SLATE),
    252
  );

  var figAlgae = card(
    rect(16, 22, 368, 148, SKY, LINE, 2, 10) +
    rect(18, 56, 364, 112, WATER, null, 0, 0) +
    path('M18,56 H382', SURF, 2) +
    reefBed(18, 140, 364, 28) +
    dot(344, 38, 11, SUN_FILL, SUN) +
    sunRays([148, 200, 252], 58, 92, false) +
    giantClam(200, 124, 1.28, { sugarArrows: true }) +
    lab(100, 212, 'nắng → tảo', 'sun → algae', SUN) +
    lab(300, 212, 'đường → trai', 'sugar → clam', SUGAR),
    252
  );

  var figMutual = card(
    rect(16, 22, 168, 148, '#eff6ff', BLUE, 2, 10) +
    giantClam(100, 116, 0.96, {}) +
    go(100, 62, 100, 86, BLUE, 3.4) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, '#f0fdf4', GREEN, 2, 10) +
    dot(300, 74, 26, '#dcfce7', ALGAE) +
    dot(290, 68, 4, ALGAE) + dot(308, 72, 4, ALGAE) + dot(298, 84, 4, ALGAE) +
    go(300, 106, 300, 142, SUGAR, 3.8) +
    lab(100, 212, 'cho chỗ ở', 'safe home', BLUE) +
    lab(300, 212, 'cho đường ăn', 'shares sugar', GREEN),
    252
  );

  var figDepth = card(
    rect(16, 22, 168, 148, SKY, LINE, 2, 10) +
    rect(18, 52, 164, 116, WATER, null, 0, 0) +
    reefBed(18, 138, 164, 30) +
    dot(154, 36, 9, SUN_FILL, SUN) +
    sunRays([76, 100, 124], 54, 96, false) +
    giantClam(100, 126, 0.85, { sugarArrows: true }) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, '#cbd5e1', LINE, 2, 10) +
    rect(218, 82, 164, 86, '#475569', null, 0, 0) +
    sunRays([278, 322], 32, 74, true) +
    giantClam(300, 134, 0.82, { shut: true }) +
    lab(100, 212, 'rạn nông', 'shallow', GREEN) +
    lab(300, 212, 'đáy sâu: tối', 'deep: dark', RED),
    252
  );

  /* ---------- learning chain 2: abiotic/biotic, slow growth, broadcast spawning, protection ---------- */
  var figFactors = card(
    rect(16, 22, 168, 148, '#fffbeb', AMBER, 2, 10) +
    dot(100, 62, 16, SUN_FILL, SUN) +
    sunRays([72, 100, 128], 84, 118, false) +
    rect(26, 124, 148, 36, WATER, SURF, 1.5, 6) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, '#f0fdf4', GREEN, 2, 10) +
    giantClam(280, 124, 0.72, {}) +
    fishShape(336, 68, 0.68, '#0f766e', true) +
    lab(100, 212, 'vô sinh: nắng', 'abiotic: light', AMBER) +
    lab(300, 212, 'hữu sinh: tảo', 'biotic: algae', GREEN),
    252
  );

  var figSlow = card(
    rect(16, 22, 368, 148, '#ffffff', LINE, 2, 10) +
    path('M44,128 H356', SLATE, 2.5) +
    giantClam(78, 112, 0.42, {}) +
    giantClam(190, 106, 0.72, {}) +
    giantClam(316, 98, 1.02, {}) +
    go(114, 106, 146, 106, BLUE, 3.2) +
    go(236, 106, 266, 106, BLUE, 3.2) +
    lab(200, 212, 'mất 9–10 năm mới sinh sản', '9–10 years to spawn', BLUE),
    252
  );

  var figCluster = card(
    rect(16, 22, 168, 148, WATER, LINE, 2, 10) +
    reefBed(18, 136, 164, 32) +
    giantClam(68, 128, 0.56, {}) +
    giantClam(132, 128, 0.56, {}) +
    dot(96, 86, 3, '#facc15', AMBER) + dot(104, 80, 3, '#facc15', AMBER) + dot(100, 92, 3, '#ffffff', SLATE) +
    path('M200,16 V174', '#cbd5e1', 2) +
    rect(216, 22, 168, 148, WATER, LINE, 2, 10) +
    reefBed(218, 136, 164, 32) +
    dot(262, 84, 9, '#facc15', AMBER) + dot(338, 84, 5, '#ffffff', SLATE) +
    go(278, 84, 294, 84, AMBER, 3) + go(326, 84, 310, 84, SLATE, 3) +
    lab(100, 212, 'thả ra nước', 'released', BLUE) +
    lab(300, 212, 'gặp nhau', 'they meet', GREEN),
    252
  );

  var figProtect = card(
    rect(16, 22, 368, 148, SKY, LINE, 2, 10) +
    rect(18, 56, 364, 112, WATER, null, 0, 0) +
    reefBed(18, 138, 364, 30) +
    dot(344, 38, 10, SUN_FILL, SUN) +
    sunRays([120, 200, 280], 58, 94, false) +
    giantClam(136, 128, 0.78, {}) +
    giantClam(262, 128, 0.78, {}) +
    lab(200, 212, 'giữ nước trong và bảo vệ rạn', 'keep water clear and reefs safe', GREEN),
    252
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    rect(16, 18, 168, 108, WATER, LINE, 2, 10) +
    sunRays([76, 100, 124], 24, 62, false) +
    giantClam(100, 96, 0.76, { sugarArrows: true, filterBits: true }) +
    rect(216, 18, 168, 108, WATER, LINE, 2, 10) +
    reefBed(218, 98, 164, 26) +
    giantClam(268, 92, 0.56, {}) +
    giantClam(332, 92, 0.56, {}) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(100, 168, 'lọc + nhờ tảo', 'filter + algae', BLUE) +
    lab(300, 168, 'cùng có lợi', 'both benefit', GREEN) +
    lab(100, 228, 'cần rạn nông', 'shallow reef', AMBER) +
    lab(300, 228, 'lớn chậm: giữ', 'slow: protect', RED),
    274
  );

  /* ---------- question figures (strictly NEUTRAL, NO answers shown!) ---------- */
  /* figC1: murky bay water with many grey dots + giant clam -> ? */
  var figC1 = card(
    rect(16, 22, 214, 144, '#cbd5e1', LINE, 2, 10) +
    rect(18, 56, 210, 108, '#94a3b8', null, 0, 0) +
    reefBed(18, 138, 210, 26) +
    cloudShape(80, 38, 0.85) +
    sunRays([118], 56, 86, true) +
    giantClam(126, 126, 0.82, { filterBits: true }) +
    dot(44, 86, 3, SLATE) + dot(62, 104, 3, SLATE) + dot(188, 90, 3, SLATE) + dot(198, 114, 3, SLATE) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'lọc đều mà sao lớn chậm?', 'filtering well, why slower?', BLUE),
    248
  );

  /* figC2: hatchery tank with 12 clams testing light alone -> ? */
  var figC2 = card(
    rect(16, 22, 214, 144, SKY, LINE, 2, 10) +
    rect(26, 62, 194, 92, WATER, SURF, 2, 6) +
    dot(68, 40, 9, SUN_FILL, SUN) +
    rect(126, 46, 86, 12, '#475569', LINE, 1.4, 2) +
    giantClam(76, 126, 0.56, {}) +
    giantClam(168, 126, 0.56, {}) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'thử riêng ánh sáng thế nào?', 'how to test light alone?', BLUE),
    248
  );

  /* figP1 (connect): neutral white card with two-way partnership arrows + ? */
  var figP1 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    giantClam(122, 116, 0.88, {}) +
    go(76, 60, 168, 60, BLUE, 3.6) +
    go(168, 76, 76, 76, ALGAE, 3.6) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'cặp nào cùng có lợi?', 'which pair both benefit?', BLUE),
    248
  );

  /* figP2 (find-error): neutral white card with giant clam + ? */
  var figP2 = card(
    rect(16, 22, 214, 144, '#ffffff', LINE, 2, 10) +
    giantClam(124, 104, 1.02, { filterBits: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'bạn Bo nói sai chỗ nào?', 'where is Bo wrong?', RED),
    248
  );

  /* figP3 (what-if): huge reef with only 4 widely spaced clams + ? */
  var figP3 = card(
    rect(16, 22, 214, 144, WATER, LINE, 2, 10) +
    reefBed(18, 134, 210, 30) +
    giantClam(46, 128, 0.34, {}) +
    giantClam(102, 128, 0.34, {}) +
    giantClam(158, 128, 0.34, {}) +
    giantClam(204, 128, 0.34, {}) +
    path('M60,104 H192', SLATE, 1.8, ' stroke-dasharray="4 3"') +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'cách xa cả cây số: ra sao?', 'a km apart: what happens?', RED),
    248
  );

  /* figP4 (numeric): 4 data tiles + ? box, ZERO answers or intermediates (80, 360, 280, 250, 40, 70, 140) */
  var figP4 = card(
    rect(4, 14, 192, 64, '#fef3c7', AMBER, 2, 10, ' class="p4-tile"') +
    lab(100, 38, '5 nắng: 50', '5 sunny: 50/d', AMBER) +
    rect(204, 14, 192, 64, '#f1f5f9', SLATE, 2, 10, ' class="p4-tile"') +
    lab(300, 38, '2 mây: 20', '2 cloudy: 20/d', SLATE) +
    rect(4, 88, 192, 64, '#e0f2fe', SURF, 2, 10, ' class="p4-tile"') +
    lab(100, 112, 'lọc: +10/ngày', 'filter: +10/d', BLUE) +
    rect(204, 88, 192, 64, '#dcfce7', GREEN, 2, 10, ' class="p4-tile"') +
    lab(300, 112, 'cần: 40/ngày', 'need: 40/d', GREEN) +
    rect(156, 162, 88, 44, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(200, 194, '?', RED, 30) +
    lab(200, 236, 'cả tuần dư bao nhiêu phần?', 'weekly surplus in units?', RED),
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

  /* figP6 (table): 4 supposed release sites A-D, ALL rows neutral white */
  var figP6 = (function () {
    var rows = [
      ['A', '74%', '52'],
      ['B', '8%', '5'],
      ['C', '61%', '12'],
      ['D', '33%', '29']
    ];
    var s = lab(56, 28, 'Chỗ', 'Site', INK) +
      lab(190, 28, 'Nắng đáy', 'Light', BLUE) +
      lab(326, 28, 'Mất/100', 'Lost/100', AMBER) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(4, y0, 392, 58, '#ffffff', '#cbd5e1', 1.4, 6) +
        same(56, y0 + 37, r[0], INK) +
        same(190, y0 + 37, r[1], BLUE) +
        same(326, y0 + 37, r[2], INK);
    });
    return card(s + lab(200, 340, 'chỗ nào đạt cả hai mức?', 'which site meets both?', BLUE), 380);
  })();

  /* figA1: nursery tank with one clear end and one opaque grey roof end + ? */
  var figA1 = card(
    rect(16, 22, 214, 144, SKY, LINE, 2, 10) +
    rect(24, 44, 96, 10, '#e0f2fe', SURF, 1.8, 2) +
    rect(122, 44, 100, 12, '#64748b', LINE, 1.8, 2) +
    rect(24, 66, 198, 92, WATER, SURF, 2, 6) +
    giantClam(74, 128, 0.56, {}) +
    giantClam(172, 128, 0.56, { pale: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'bước kiểm tra hợp lí nhất?', 'what is the best check?', BLUE),
    244
  );

  /* figA2: rock substrate vs sand substrate with cages + ? */
  var figA2 = card(
    rect(16, 22, 214, 144, WATER, LINE, 2, 10) +
    oval(70, 144, 42, 16, '#78716c', LINE) +
    giantClam(70, 122, 0.52, {}) +
    path('M123,26 V162', SLATE, 1.8, ' stroke-dasharray="4 3"') +
    rect(126, 134, 100, 30, '#fde68a', null, 0, 4) +
    giantClam(176, 122, 0.52, {}) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 204, 'so nền đá và cát thế nào?', 'how to compare rock & sand?', BLUE),
    244
  );

  /* figA3 (open): STRICTLY NEUTRAL — beach stall with large shell + ? */
  var figA3 = card(
    rect(24, 30, 204, 126, '#f8fafc', LINE, 2, 10) +
    rect(34, 44, 184, 14, '#cbd5e1', LINE, 1.6, 3) +
    rect(44, 114, 164, 32, '#e2e8f0', LINE, 1.6, 4) +
    giantClam(126, 98, 0.72, { shut: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 194, 'em đòi mua vỏ: nói gì?', 'asked to buy shell: say?', BLUE),
    234
  );

  var altAlgae = q('Ánh sáng chiếu xuống lớp áo xanh có chấm tảo xanh của trai tai tượng, mũi tên cam chỉ đường đi vào thân trai.',
    'Sunlight shining on a giant clam’s blue mantle with green algae dots and an orange arrow showing sugar going to its body.');
  var altMutual = q('Bên trái là lớp áo trai cho tảo chỗ trú; bên phải là tảo quang hợp chia đường cho trai.',
    'Left: the clam mantle shelters algae; right: algae photosynthesizes and shares sugar with the clam.');
  var altDepth = q('Bên trái là rạn nông nhiều ánh sáng giúp trai mở vỏ khoẻ; bên phải là đáy sâu tối thiếu nắng.',
    'Left: bright shallow reef with an open clam; right: dark deep seabed with too little sunlight.');
  var altSlow = q('Ba con trai từ nhỏ đến lớn nằm dọc trục thời gian 9 đến 10 năm mới đủ tuổi sinh sản.',
    'Three clams growing from tiny to huge along a 9 to 10 year timeline before reaching spawning age.');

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
    id: 'b8-giant-clam',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Nhân tố sinh thái. Trai tai tượng nặng hơn 200 kg nằm yên một chỗ trên rạn nông. Nó lấy thức ăn bằng cách nào và vì sao cần nắng?',
      'An extension on Ecological factors. A 200 kg giant clam sits in one spot on a shallow reef. How does it feed and why does it need sunlight?'),
    terms: [
      q('nhân tố sinh thái', 'ecological factor'),
      q('nhân tố vô sinh', 'abiotic factor'),
      q('nhân tố hữu sinh', 'biotic factor'),
      q('ánh sáng', 'sunlight'),
      q('quang hợp', 'photosynthesis'),
      q('môi trường sống', 'habitat'),
      q('hai bên cùng có lợi', 'mutual benefit'),
      q('quần thể', 'population'),
      q('sinh vật sản xuất', 'producer'),
      q('sinh vật tiêu thụ', 'consumer')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Tại Sao Dzậy', verified: '2027-01-02', title: q('Trai tai tượng 200 kg: sống nhờ nắng, lớn chậm, cần bảo vệ', 'The 200 kg giant clam: sunlight, slow growth and protection (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=MUe-E2-mQz0' },
      { kind: 'video', lang: 'en', source: 'Strange But Real', verified: '2027-01-02', title: q('Áo trai tai tượng đưa ánh sáng tới tảo ra sao? (tiếng Anh)', 'How a giant clam guides sunlight to its algae'), url: 'https://www.youtube.com/watch?v=hFlwi7hs0Jg' }
    ],
    steps: {
      hook: {
        scenario: q('Trên rạn san hô nông có loài **trai tai tượng** nặng hơn 200 kg và dài tới 1,3 m. Khi đã lớn, nó nằm yên một chỗ suốt nhiều năm liền.',
          'On sunlit shallow reefs lives the **giant clam**, weighing over 200 kg and reaching 1.3 m long. Once grown, it stays in one spot for decades.'),
        prompt: q('Theo con, nằm yên một chỗ như thế thì trai tai tượng lấy phần lớn thức ăn từ đâu?',
          'Staying in one spot like that, where do you think a giant clam gets most of its food?'),
        figure: { svg: figHook, alt: q('Con trai tai tượng mở vỏ trắng ngà, lớp áo xanh hướng lên ánh sáng trên rạn nông, mũi tên chỉ sang khung dấu hỏi.',
          'A giant clam opening ivory shells with its blue mantle facing sunlight on a shallow reef, arrow pointing to a question mark box.') },
        options: [
          { text: q('Nó tự mọc rễ bám đá hút muối biển biến thành thức ăn', 'It grows roots into rock to turn sea salt into food') },
          { text: q('Nó nhận đường từ tảo trong áo, cộng thêm lọc nước', 'It gets sugar from mantle algae plus water filtering') },
          { text: q('Nó mở vỏ thật to chờ cá lớn tự bơi thẳng vào miệng', 'It opens wide waiting for large fish to swim right inside') }
        ],
        answer: 1,
        reveal: q('Trai tai tượng không có rễ và không rình cá lớn. Nó vừa lọc sinh vật li ti trong nước biển, vừa nuôi hàng triệu tảo nhỏ trong lớp áo để nhận đường. Chính sự hợp tác này quyết định nơi trai sống được.',
          'Giant clams have no roots and do not ambush big fish. They filter tiny organisms from water and host millions of tiny algae in their mantle to get sugar. That partnership decides where they can live.')
      },
      explore: {
        intro: q('Các tình huống ở trò 1 đều là giả sử trên một con trai mẫu. Con chọn một câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The cases in game 1 are supposed models for a sample clam. Pick a case, guess first, then see the result. Only your first guess counts.'),
        widget: 'b8-giant-clam/lab',
        tasks: [
          { id: 'b8ts-t1', auto: true, text: q('Mở Tảo trong trai làm ít đường hơn hay nhiều hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does the algae in the clam make less or more sugar? Get 4 cases right on the first guess.') },
          { id: 'b8ts-t2', auto: true, text: q('Mở Nó lấy thức ăn kiểu nào? Đoán đúng ngay lần đầu ở 4 câu.', 'Open How does it get its food? Get 4 cases right on the first guess.') },
          { id: 'b8ts-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm đổi lượng ánh sáng tới áo trai, thay đổi nào không?', 'Answer for yourself, then tick: in game 1, which changes alter sunlight reaching the clam mantle, and which do not?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Trai tai tượng lấy thức ăn bằng cách nào?', 'How does a giant clam get its food?'),
            items: [
              { svg: figSize, alt: q('Con trai tai tượng lớn nằm trên rạn san hô nông, có thước đo chiều dài tới 1,3 m.', 'A huge giant clam on a shallow coral reef with a scale showing up to 1.3 m long.'),
                text: q('Loài trai tai tượng lớn nhất dài tới 1,3 m, nặng hơn 200 kg và nằm yên trên rạn nông.', 'The largest giant clam reaches 1.3 m long, weighs over 200 kg and rests on shallow reefs.') },
              { svg: figFilter, alt: q('Nước biển mang các chấm sinh vật li ti màu xám đi vào thân trai tai tượng.', 'Seawater carrying tiny grey organisms flowing into a giant clam.'),
                text: q('Trai là **sinh vật tiêu thụ**: nó lọc sinh vật li ti trong nước, nhưng chỉ đủ phần nhỏ.', 'The clam is a **consumer**: it filters tiny organisms from water, yet that meets only a small share.') },
              { svg: figAlgae, alt: altAlgae,
                text: q('Lớp áo xanh mở ra đón **ánh sáng**; tảo là **sinh vật sản xuất** **quang hợp** tạo đường nuôi trai.', 'The open blue mantle catches **sunlight**; algae acts as a **producer** using **photosynthesis** to make sugar for the clam.') },
              { svg: figMutual, alt: altMutual,
                text: q('Trai cho tảo chỗ trú và khoáng, tảo cho trai phần lớn thức ăn: quan hệ **hai bên cùng có lợi**.', 'The clam gives algae shelter and minerals while algae gives most of the food: **mutual benefit**.') },
              { svg: figDepth, alt: altDepth,
                text: q('Xuống sâu thì **ánh sáng** yếu dần nên trai chỉ sống khoẻ ở **môi trường sống** rạn nông, sáng.', 'Deeper down, **sunlight** fades, so giant clams thrive only in bright shallow reef **habitats**.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Ban ngày trai tai tượng mở rộng hai mảnh vỏ trắng ngà, để lớp áo xanh tràn ra mép vỏ nhằm đón nhiều ánh sáng nhất cho tảo.', 'By day a giant clam opens its thick ivory shells wide, spreading its blue mantle over the rim so its algae gets plenty of light.') },
          { type: 'callout', kind: 'myth', text: q('Động vật nào cũng phải đi kiếm mồi mới sống? Không. Trai tai tượng nằm yên, vừa lọc nước vừa nhận phần lớn thức ăn từ tảo trong áo.', 'Must every animal move around to find food? No. Giant clams stay put, filtering water while getting most food from mantle algae.') },
          {
            type: 'check',
            question: mc('b8ts-c1', 'explain',
              q('Giả sử sau mưa lớn, nước vịnh đục suốt 3 tháng và có nhiều sinh vật li ti hơn. Trai vẫn lọc đều nhưng lớn chậm hẳn. Vì sao?',
                'Suppose heavy rains make bay water murky for 3 months with more tiny organisms. Clams keep filtering steadily yet grow much slower. Why?'),
              [
                [q('Nước đục chặn nắng nên tảo làm ít đường, phần lọc thêm không bù nổi', 'Murky water blocks light, cutting algae sugar more than filtering adds'),
                  q('Ánh sáng giảm làm tảo quang hợp kém đi, trong khi đường từ tảo mới là phần lớn thức ăn của trai.', 'Less sunlight slows algae photosynthesis, and sugar from algae is most of what the clam needs.'), true],
                [q('Nhiều sinh vật li ti làm nước nặng hơn nên vỏ trai không mở lên được', 'Extra tiny organisms weigh down the water so clam shells cannot open upward'),
                  q('Đề nói trai vẫn lọc nước đều, vậy vỏ trai đang mở hay đóng?', 'The clams still filter steadily, so are their shells open or shut?')],
                [q('Nước mưa khiến trai ngừng quang hợp hoàn toàn vì mất hết chất khoáng', 'Rainwater stops the clam itself from photosynthesizing by washing out minerals'),
                  q('Trong con trai, loài nào mới là bên quang hợp?', 'Inside the clam, which partner does the photosynthesis?')],
                [q('Mùa mưa làm các con trai phải bơi ra khơi xa nên tốn nhiều sức hơn', 'Rainy weather forces adult clams to swim offshore and burn extra energy'),
                  q('Trai trưởng thành có đổi chỗ ở được không?', 'Can an adult giant clam change its home?')]
              ],
              q('Nước đục cản ánh sáng chiếu tới lớp áo trai. Tảo làm ít đường hơn hẳn, mà đó mới là phần lớn thức ăn của trai nên lượng sinh vật li ti lọc thêm không đủ bù.',
                'Murky water blocks sunlight from reaching the mantle. The algae makes far less sugar, which is most of the clam’s food, so extra filtered organisms cannot make up the shortfall.'),
              { svg: figC1, alt: q('Nước vịnh màu xám đục có nhiều chấm sinh vật li ti quanh con trai tai tượng, bên phải là khung dấu hỏi.', 'Murky grey bay water with many tiny organism dots around a giant clam, beside a question mark box.') })
          },
          {
            type: 'chain',
            title: q('Nhân tố sinh thái, tốc độ lớn và vì sao cần bảo vệ?', 'Ecological factors, slow growth, and why protection matters'),
            items: [
              { svg: figFactors, alt: q('Bên trái là ánh sáng và nước biển thuộc nhân tố vô sinh; bên phải là tảo, trai và cá thuộc nhân tố hữu sinh.', 'Left: sunlight and seawater as abiotic factors; right: algae, clam and fish as biotic factors.'),
                text: q('**Ánh sáng** và nước là **nhân tố vô sinh**; tảo, cá và đàn trai là **nhân tố hữu sinh**.', '**Sunlight** and water are **abiotic factors**; algae, fish and clams are **biotic factors**.') },
              { svg: figSlow, alt: altSlow,
                text: q('Trai tai tượng lớn rất chậm: mất khoảng 9–10 năm mới đủ tuổi sinh sản.', 'Giant clams grow very slowly, taking about 9–10 years to reach spawning age.') },
              { svg: figCluster, alt: q('Bên trái là hai con trai thả giao tử ra nước; bên phải là một giao tử màu vàng và một giao tử màu trắng tiến lại nhau.', 'Left: two clams releasing gametes into the water; right: a yellow gamete and a white gamete moving toward each other.'),
                text: q('Cả **quần thể** thả giao tử ra nước biển; giao tử gặp nhau ở ngoài nước rồi thành trai con.', 'The whole **population** releases gametes into the sea; they meet out in the water and become young clams.') },
              { svg: figProtect, alt: q('Hai con trai tai tượng khoẻ mạnh nằm dưới ánh nắng trên rạn san hô trong xanh.', 'Two healthy giant clams resting under sunlight on a clear blue coral reef.'),
                text: q('Vì lớn chậm và dễ giảm mạnh, trai tai tượng cần được giữ yên trên rạn sạch, trong.', 'Because they grow slowly and decline easily, giant clams need clean reefs and protection.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Một con trai tai tượng lớn mất gần một thập kỉ mới bắt đầu sinh sản; nếu bị khai thác quá mức, rạn cần rất lâu mới hồi phục.', 'A giant clam takes nearly a decade just to start spawning; if overharvested, a reef takes a very long time to recover.') },
          {
            type: 'check',
            question: mc('b8ts-c2', 'real-world',
              q('Giả sử trại nuôi muốn thử riêng tác động của ánh sáng lên độ lớn vỏ trai tai tượng. Cách làm nào công bằng nhất?',
                'Suppose a hatchery wants to test sunlight alone on giant clam shell growth. Which design is the fairest test?'),
              [
                [q('Chọn 6 con lớn để chỗ sáng, 6 con nhỏ để chỗ tối rồi đo sau 1 tuần', 'Put 6 large clams in bright sun and 6 small ones in shade for just 1 week'),
                  q('Hai nhóm này khác nhau mấy thứ, và 1 tuần có đủ để thấy vỏ dài ra không?', 'How many things differ between these groups, and is 1 week long enough to see shell growth?')],
                [q('12 con cùng lứa, chung bể; che lưới 6 con, để sáng 6 con, đo vỏ 6 tháng', '12 same-age clams in one tank; shade 6, light 6, measure shells 6 months'),
                  q('Giữ giống tuổi, bể, dòng nước và chỉ đổi ánh sáng trong 6 tháng giúp thấy rõ tác động của ánh sáng.', 'Keeping age, tank and water flow identical while varying only light for 6 months isolates sunlight clearly.'), true],
                [q('Để cả 12 con dưới nắng 3 tháng, rồi đưa cả 12 con vào bể ấm hơn 3 tháng', 'Keep all 12 clams in sun for 3 months, then move all 12 to warmer water for 3 months'),
                  q('Cả 12 con đều bị đổi chỗ thì còn nhóm nào để so, và bể ấm hơn đã đổi thêm thứ gì?', 'If all 12 are moved, which group is left to compare, and what else does a warmer tank change?')],
                [q('Nuôi 6 con trong nước biển có nắng và 6 con trong nước ngọt có bóng râm', 'Keep 6 clams in sunlit seawater and 6 clams in shaded freshwater tanks'),
                  q('Ngoài ánh sáng, hai nhóm này còn khác nhau ở thứ nước nào?', 'Besides light, how does the water differ between these groups?')]
              ],
              q('Muốn kiểm tra riêng ánh sáng, cần giữ giống nhau lứa tuổi, bể và dòng nước, chỉ đổi sáng và che lưới tối trên hai nhóm rồi theo dõi đủ 6 tháng vì trai lớn chậm.',
                'To test sunlight alone, hold age, tank and water flow constant, vary only light versus shade across two equal groups, and measure over 6 months because clams grow slowly.'),
              { svg: figC2, alt: q('Bể nuôi có hai bên: bên trái có nắng chiếu, bên phải có tấm lưới che, phía dưới có trai tai tượng; bên phải là khung dấu hỏi.', 'A hatchery tank with sun on the left, shade mesh on the right, clams below, and a question mark box on the right.') })
          },
          { type: 'callout', kind: 'myth', text: q('Trai nặng hơn 200 kg chắc sống ở đáy biển thật sâu? Không. Đáy sâu quá tối khiến tảo trong áo không đủ ánh sáng để quang hợp.', 'Must a 200 kg clam live on the deep ocean floor? No. Deep water is too dark for its mantle algae to photosynthesize.') },
          { type: 'callout', kind: 'warning', text: q('Ra biển phải có người lớn đi cùng. Thấy ai đuối nước: đừng nhảy theo, la to gọi người lớn, ném phao, gọi 114 hoặc 113.', 'Always go to the sea with an adult. If someone is drowning: never jump in, shout for adults, throw a float, call 114 or 113.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hai khung tóm tắt: trai mở vỏ đón nắng lọc nước và đàn trai trên rạn nông, kèm bốn ý chính.', 'Two summary scenes: an open clam catching light and filtering water, and clams on a shallow reef, with four key ideas.') },
        keyPoints: [
          { svg: figAlgae, alt: altAlgae, text: q('Trai tai tượng vừa lọc nước vừa nhận đường từ tảo trong áo.', 'Giant clams both filter water and get sugar from mantle algae.') },
          { svg: figMutual, alt: altMutual, text: q('Trai cho chỗ ở, tảo cho thức ăn: hai bên cùng có lợi.', 'The clam gives shelter and algae gives food: mutual benefit.') },
          { svg: figDepth, alt: altDepth, text: q('Ánh sáng là nhân tố vô sinh giữ trai ở vùng rạn nông.', 'Sunlight is the abiotic factor keeping clams on shallow reefs.') },
          { svg: figSlow, alt: altSlow, text: q('Trai lớn chậm, mất 9–10 năm mới đẻ nên cần được bảo vệ.', 'Clams grow slowly, taking 9–10 years to spawn, needing protection.') }
        ],
        links: [
          { lesson: 'b8-ecological-factors', note: q('Mở rộng bài Môi trường và các nhân tố sinh thái: ánh sáng quyết định độ sâu sống của trai tai tượng.', 'Extends Habitats and ecological factors: sunlight controls how deep giant clams can live.') },
          { lesson: 'b8-ecosystem', note: q('Nối với bài Hệ sinh thái: tảo là sinh vật sản xuất, trai là sinh vật tiêu thụ sống cùng có lợi trên rạn.', 'Links to Ecosystems: algae is a producer and the clam is a consumer sharing mutual benefits on the reef.') }
        ]
      },
      practice: {
        questions: [
          mc('b8ts-p1', 'connect',
            q('Nối với bài Hệ sinh thái. Quan hệ hai bên cùng có lợi giữa trai tai tượng và tảo giống ví dụ nào dưới đây nhất?',
              'Link to Ecosystems. The mutually beneficial partnership between a giant clam and its algae is most like which example below?'),
            [
              [q('Dây tơ hồng bám trên cành cây khác để hút chất dinh dưỡng từ thân cây chủ', 'Dodder vine wraps around another tree and draws nutrients from its host'),
                q('Trong cặp dây tơ hồng và cây chủ, cây chủ có được lợi gì không hay bị hại?', 'In dodder vine and its host tree, does the host benefit or get harmed?')],
              [q('Cá mú ẩn trong hốc đá rình săn và ăn thịt đàn cá nhỏ bơi ngang qua rạn', 'A grouper hides among reef rocks to hunt and eat small passing fish'),
                q('Khi cá mú ăn cá nhỏ thì có phải cả hai bên cùng có lợi không?', 'When a grouper eats small fish, do both sides benefit?')],
              [q('Cây đậu cho vi khuẩn ở nốt rễ đường, còn vi khuẩn cung cấp đạm cho cây đậu', 'A bean plant gives root bacteria sugar, and bacteria give nitrogen'),
                q('Cả cây đậu lẫn vi khuẩn nốt rễ đều có lợi, giống như trai tai tượng và tảo trong lớp áo.', 'Both bean plant and root-nodule bacteria gain something vital, just like the giant clam and its algae.'), true],
              [q('Hai bụi rong biển mọc sát nhau trên một tảng đá nông để tranh nhau ánh sáng', 'Two seaweeds grow side by side on a shallow rock competing for light'),
                q('Hai bụi rong tranh nhau ánh sáng là cạnh tranh hay hỗ trợ cùng có lợi?', 'Two seaweeds fighting for light is competition, not mutual benefit.')]
            ],
            q('Cây đậu cung cấp đường cho vi khuẩn nốt rễ và nhận lại đạm từ vi khuẩn, nên cả hai loài đều có lợi giống cặp trai tai tượng và tảo.',
              'Bean plants supply sugar to root-nodule bacteria and receive nitrogen back, so both species benefit just like the giant clam and its algae.'),
            { svg: figP1, alt: q('Khung trắng trung tính vẽ trai tai tượng với hai mũi tên hai chiều màu xanh dương và xanh lá, bên phải là khung dấu hỏi.', 'A neutral white frame showing a giant clam with two-way blue and green arrows, beside a question mark box.') }),
          mc('b8ts-p2', 'find-error',
            q('Bạn Bo nói: “Trai tai tượng có tảo quang hợp nên trai chính là một loài cây, không cần lọc nước nữa.” Nhận xét nào đúng?',
              'Bo says: “Since giant clams have photosynthesizing algae, the clam is a plant and needs no filtering.” Which reply is right?'),
            [
              [q('Bo đúng: có tảo trong áo thì con trai đã biến thành thực vật biển', 'Bo is right: hosting green algae turns the clam into a marine plant'),
                q('Chứa một loài khác sống nhờ trong cơ thể có biến động vật thành thực vật không?', 'Does hosting another species inside turn an animal into a plant?')],
              [q('Bo đúng một nửa: trai không phải cây nhưng đã ngừng lọc nước hoàn toàn', 'Bo is half right: not a plant, yet it stopped filtering water completely'),
                q('Trai tai tượng có bỏ hẳn việc bơm nước lọc sinh vật li ti không?', 'Does a giant clam completely stop pumping water to filter tiny organisms?')],
              [q('Bo sai vì cả trai tai tượng lẫn tảo trong áo đều là động vật ăn thịt', 'Bo is wrong because both the giant clam and its algae are meat-eaters'),
                q('Tảo sống trong lớp áo trai tự quang hợp hay là động vật ăn thịt?', 'Does the algae inside the mantle photosynthesize or hunt meat?')],
              [q('Bo sai: trai vẫn là động vật, tảo là loài khác trong áo, trai vẫn lọc nước', 'Bo is wrong: the clam is an animal, algae is separate, and it filters'),
                q('Trai tai tượng vẫn là động vật tiêu thụ, tảo là loài riêng sống nhờ trong áo, và trai vẫn lọc sinh vật li ti.', 'The giant clam stays an animal consumer, the algae is a separate partner in its mantle, and the clam still filters.'), true]
            ],
            q('Trai tai tượng là động vật (sinh vật tiêu thụ), còn tảo là loài sinh vật sản xuất sống nhờ trong lớp áo. Ngoài đường từ tảo, trai vẫn lọc sinh vật li ti trong nước biển.',
              'The giant clam is an animal (consumer), while the algae is a separate producer living in its mantle. Alongside algae sugar, the clam still filters tiny organisms from seawater.'),
            { svg: figP2, alt: q('Khung trắng trung tính vẽ trai tai tượng mở vỏ lọc các chấm sinh vật li ti, bên phải là khung dấu hỏi.', 'A neutral white frame showing an open giant clam filtering tiny grey dots, beside a question mark box.') }),
          mc('b8ts-p3', 'what-if',
            q('Giả sử một rạn từng rất đông trai tai tượng nay chỉ còn 4 con trưởng thành nằm cách nhau cả cây số. Thế hệ trai con dễ ra sao?',
              'Suppose a once-crowded reef now has only 4 adult giant clams spaced a kilometer apart. What is most likely for the next generation?'),
            [
              [q('Trai con tăng vọt vì bốn con trưởng thành có nhiều ánh sáng mặt trời hơn', 'Young clams surge because four adults have far more open sunlight'),
                q('Muốn có trai con thì ngoài nắng còn cần chuyện gì xảy ra trong nước biển?', 'Besides sunlight, what must happen in the seawater before young clams exist?')],
              [q('Số trai con rất ít vì trứng trôi trong nước khó gặp tinh trùng ở quá xa', 'Very few young clams form as drifting eggs rarely meet sperm far away'),
                q('Trai trưởng thành nằm yên và phóng trứng, tinh trùng vào nước biển; ở quá xa nhau thì trứng rất khó gặp tinh trùng.', 'Adults cannot move and release eggs and sperm into seawater; far apart, eggs rarely meet sperm.'), true],
              [q('Bốn con trai trưởng thành sẽ bơi sát lại gần nhau vào mùa sinh sản', 'The four heavy adult clams will swim close together in spawning season'),
                q('Trai trưởng thành nặng như vậy có tự đổi chỗ được không?', 'Can such a heavy adult clam move itself?')],
              [q('Tảo trong lớp áo sẽ tự biến thành trai con mới mà không cần đẻ trứng', 'Mantle algae will turn into baby clams without any adult spawning'),
                q('Tảo và trai là một loài hay hai loài khác nhau?', 'Are algae and clams one species or two?')]
            ],
            q('Trai trưởng thành nằm yên và phóng trứng, tinh trùng vào nước biển. Khi chỉ còn vài con cách nhau quá xa, trứng khó gặp tinh trùng nên rất ít trai con được sinh ra.',
              'Adult clams stay put and release eggs and sperm into seawater. When only a few remain far apart, eggs rarely meet sperm, so very few young clams are born.'),
            { svg: figP3, alt: q('Bốn con trai tai tượng nhỏ nằm cách rất xa nhau dọc đáy rạn, bên phải là khung dấu hỏi.', 'Four giant clams spaced very far apart across a reef, beside a question mark box.') }),
          {
            id: 'b8ts-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử trai cần 40 phần năng lượng/ngày. Tảo cho 50 phần/ngày nắng, 20 phần/ngày mây; lọc nước thêm 10 phần/ngày. Tuần có 5 ngày nắng, 2 ngày mây thì dư bao nhiêu phần?',
              'Suppose a clam needs 40 energy units/day. Algae gives 50 on sunny days, 20 on cloudy days; filtering adds 10/day. In a week of 5 sunny and 2 cloudy days, how many units are left over?'),
            figure: { svg: figP4, alt: q('Bốn ô số liệu giả sử: 5 nắng 50 phần/ngày, 2 mây 20 phần/ngày, lọc thêm 10 phần/ngày và cần 40 phần/ngày, cùng ô dấu hỏi.', 'Four supposed data tiles: 5 sunny at 50/day, 2 cloudy at 20/day, filtering +10/day, need 40/day, plus a question mark.') },
            answer: 80, tolerance: 0, unit: q('phần', 'units'),
            commonErrors: [
              { value: 360, feedback: q('Con đã có phần trai nhận. Còn phần trai dùng trong tuần thì sao?', 'You have what the clam takes in. What about what it uses in the week?') },
              { value: 10, feedback: q('Ngoài đường từ tảo, mỗi ngày trai còn được thêm từ đâu?', 'Besides algae sugar, where else does the clam get energy each day?') },
              { value: 140, feedback: q('Tuần này có phải ngày nào cũng nắng không?', 'Was every day this week sunny?') }
            ],
            wrongFeedback: q('Con thử liệt kê: tuần này trai nhận từ những nguồn nào, và dùng hết bao nhiêu ngày?', 'Try listing them: which sources feed the clam this week, and for how many days does it use energy?'),
            hint: q('Con kẻ hai cột “nhận” và “dùng” cho cả tuần. Mỗi cột có những dòng nào?', 'Draw two columns for the week, “in” and “used”. Which lines go in each?'),
            explain: q('Tổng nhận: 5 · 50 + 2 · 20 + 7 · 10 = 250 + 40 + 70 = 360 phần. Tổng cần: 7 · 40 = 280 phần. Còn dư: 360 − 280 = 80 phần.',
              'Total intake: 5 · 50 + 2 · 20 + 7 · 10 = 250 + 40 + 70 = 360 units. Total need: 7 · 40 = 280 units. Surplus: 360 − 280 = 80 units.')
          },
          {
            id: 'b8ts-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm chặng đời của trai tai tượng theo đúng thứ tự từ sớm nhất đến muộn nhất.',
              'Put these five stages of a giant clam’s life in the right order from earliest to latest.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Trứng gặp tinh trùng trong nước biển', 'Egg meets sperm in seawater') },
              { text: q('Ấu trùng bé xíu trôi theo dòng nước', 'Tiny larva drifts with the current') },
              { text: q('Ấu trùng nuốt tảo từ nước biển', 'Larva takes in algae from seawater') },
              { text: q('Trai con lắng xuống, nằm yên trên rạn', 'Young clam settles in one spot on the reef') },
              { text: q('Trai lớn lên, tới tuổi đẻ trứng', 'Clam grows up and reaches spawning age') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Bắt đầu từ lúc tạo mầm sống trong nước biển cho tới khi con trai trưởng thành sinh sản.', 'Start from fertilization in seawater and move through drifting, taking algae, settling and growing up.'),
            explain: q('Trứng gặp tinh trùng trong nước tạo ấu trùng trôi theo dòng; ấu trùng nuốt tảo từ nước biển, lắng xuống nằm yên trên rạn rồi lớn chậm tới tuổi đẻ trứng.',
              'Egg meets sperm in seawater to form a drifting larva; it takes in algae, settles in one spot on the reef, and slowly grows to spawning age.')
          },
          mc('b8ts-p6', 'real-world',
            q('Bảng ghi bốn chỗ thả trai con giả sử (nắng 8 tới 74%; mất 5 tới 52 con trên 100 con). Cần nắng từ 50% trở lên và mất không quá 20 con. Chọn chỗ nào?',
              'The table shows four supposed release sites (light 8 to 74%; lost 5 to 52 per 100 clams). Clams need at least 50% light and at most 20 lost. Which site fits?'),
            [
              [q('Chỗ A: nhiều nắng nhất (74%) nhưng mất tới 52 con trên 100 con', 'Site A: brightest light (74%) yet 52 of 100 are lost'),
                q('Chỗ A đủ nắng, nhưng số con mất là 52 có vượt quá mức 20 con cho phép không?', 'Site A has enough light, yet does losing 52 clams exceed the limit of 20?')],
              [q('Chỗ B: mất ít nhất (5 con) nhưng ánh sáng đáy chỉ đạt 8%', 'Site B: fewest lost (5 clams) yet bottom light is only 8%'),
                q('Chỗ B mất ít con, nhưng ánh sáng chỉ 8% có đạt mức từ 50% trở lên không?', 'Site B loses few clams, yet does 8% light reach the 50% minimum?')],
              [q('Chỗ C: ánh sáng đáy đạt 61% và chỉ mất 12 con trên 100 con', 'Site C: bottom light is 61% and only 12 of 100 are lost'),
                q('Chỗ C đạt cả hai điều kiện: 61% lớn hơn 50% và 12 con nhỏ hơn 20 con.', 'Site C meets both targets: 61% is above 50% and 12 lost is below 20.'), true],
              [q('Chỗ D: ánh sáng đáy đạt 33% và mất 29 con trên 100 con', 'Site D: bottom light is 33% and 29 of 100 clams are lost'),
                q('Con dò từng cột của chỗ D: cột nào đạt mức?', 'Check each column for Site D: which one meets its level?')]
            ],
            q('Chỉ chỗ C đạt đủ hai điều kiện: ánh sáng 61% (từ 50% trở lên) và mất 12 con (không quá 20 con). Chỗ A mất quá nhiều, chỗ B thiếu nắng, còn chỗ D không đạt mức nào.',
              'Only Site C meets both rules: 61% light (at least 50%) and 12 lost (at most 20). Site A loses too many, Site B is too dark, and Site D misses both.'),
            { svg: figP6, alt: q('Bảng bốn chỗ thả giả sử: A 74% mất 52; B 8% mất 5; C 61% mất 12; D 33% mất 29.', 'Table of four supposed sites: A 74% lost 52; B 8% lost 5; C 61% lost 12; D 33% lost 29.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống về bể nuôi trai, thí nghiệm phục hồi rạn và đi chơi biển cùng em nhỏ. Các tình huống đều là giả sử.',
          'Three situations about a nursery tank, a reef restoration trial and a beach trip with a younger sibling. All situations are made up.'),
        questions: [
          mc('b8ts-a1', 'real-world',
            q('Giả sử một đầu bể nuôi có trai lớn chậm, áo nhạt màu, đầu kia bình thường. Gần đây chỉ mới thay tấm mái trong ở đầu đó thành mái xám đục. Nên kiểm tra thế nào?',
              'Suppose clams at one tank end grow slowly with pale mantles while the other end looks fine. Only a clear roof panel there was swapped for an opaque grey one. What check fits best?'),
            [
              [q('Đo độ sáng hai đầu bể; dời 10 con sang chỗ sáng, để 10 con lại, 2 tháng sau so độ dài vỏ', 'Measure both ends; move 10 clams to light, keep 10, compare shells in 2 months'),
                q('Đo độ sáng hai đầu và chia hai nhóm 10 con theo dõi 2 tháng kiểm tra thẳng nghi ngờ tấm mái xám chặn nắng.', 'Measuring light and tracking 10 moved versus 10 kept clams for 2 months directly tests if the grey roof blocks light.'), true],
              [q('Tắt máy sục khí cả bể trong một tuần để xem các con trai có mở vỏ rộng hơn không', 'Turn off the tank aerator for a week to see if the clams open wider'),
                q('Máy sục khí chạy cho cả bể, vậy nó có giải thích được vì sao chỉ một đầu bị yếu không?', 'The aerator serves the whole tank, so could it explain why only one end is weak?')],
              [q('Gắn thêm thẻ đánh số màu đỏ lên vỏ toàn bộ đàn trai rồi cân lại sau ba ngày', 'Put red number tags on every clam shell in the tank and weigh them after three days'),
                q('Ba ngày có đủ để thấy trai lớn lên không, và thẻ đỏ cho biết điều gì về hai đầu bể?', 'Is 3 days enough to see growth, and what would red tags tell us about the two ends?')],
              [q('Đổ thêm nước ngọt vào đầu bể có trai nhạt màu rồi chờ một tuần xem màu vỏ đổi không', 'Pour fresh water into the pale-clam end and wait a week to see if shells change'),
                q('Gần đây nước trong bể có bị đổi không, và trai biển chịu nước ngọt ra sao?', 'Was the tank water changed recently, and how do sea clams cope with fresh water?')]
            ],
            q('Thay đổi duy nhất là tấm mái xám đục ở đầu bể có trai yếu, nghi làm giảm ánh sáng. Đo độ sáng hai đầu và so 10 con dời sang chỗ sáng với 10 con giữ nguyên sau 2 tháng giúp kiểm chứng trực tiếp.',
              'The only change was the opaque grey roof over the weak end, likely cutting light. Measuring light at both ends and comparing 10 moved clams with 10 kept there after 2 months tests that cause directly.'),
            { svg: figA1, alt: q('Bể nuôi có tấm mái trong bên trái và tấm mái xám đục bên phải, phía dưới có hai con trai, bên phải là khung dấu hỏi.', 'A tank with a clear roof on the left and opaque grey roof on the right, two clams below, beside a question mark box.') }),
          mc('b8ts-a2', 'real-world',
            q('Giả sử đội phục hồi rạn muốn so xem trai con sống sót tốt hơn trên nền đá hay nền cát. Cách bố trí thí nghiệm nào công bằng nhất?',
              'Suppose a reef team wants to compare whether young clams survive better on rock or sand. Which trial setup is fairest?'),
            [
              [q('Thả 30 con lớn trên nền đá nông có lồng và 30 con nhỏ trên nền cát sâu không lồng', 'Place 30 large clams on caged shallow rock and 30 small clams on uncaged deep sand'),
                q('Con đếm thử: hai nhóm này khác nhau mấy thứ cùng lúc?', 'Count them: how many things differ between these two groups at once?')],
              [q('Thả 30 con trên nền đá mùa nắng, rồi năm sau mới thả 30 con trên nền cát mùa mưa', 'Place 30 clams on rock in sunny season, then 30 on sand in next year’s rainy season'),
                q('Hai mùa và hai năm khác nhau thì nắng, sóng có giống nhau không?', 'Would sunlight and waves be the same in different seasons and years?')],
              [q('Thả 50 con trên nền đá và 10 con trên nền cát ở hai vịnh khác nhau rồi đếm con sống', 'Place 50 clams on rock and 10 on sand in two bays, then count survivors'),
                q('Một bên 50 con, một bên 10 con, lại ở hai vịnh, thì đếm số còn sống có so được không?', 'With 50 clams in one bay and 10 in another, can the survivor counts be compared?')],
              [q('Mỗi nền thả 30 con cùng lứa, cùng độ sâu, lồng che cá, cùng ngày; 6 tháng sau đếm', '30 same-age clams per seabed, equal depth, cages, same day; count after 6 months'),
                q('Giữ giống nhau số lượng, tuổi trai, độ sâu, lồng bảo vệ và ngày thả giúp so công bằng riêng nền đá và nền cát.', 'Matching count, age, depth, cages and release day isolates rock versus sand fairly.'), true]
            ],
            q('Để so công bằng nền đá và nền cát, mọi điều kiện khác phải giống nhau: 30 con cùng lứa mỗi nền, cùng độ sâu, cùng lồng che cá, thả cùng ngày rồi đếm số con sống sau 6 tháng.',
              'To compare rock and sand fairly, keep everything else equal: 30 same-age clams per seabed, equal depth, matching predator cages, released on the same day, then count survivors after 6 months.'),
            { svg: figA2, alt: q('Khung chia đôi: bên trái là trai con trên nền đá, bên phải là trai con trên nền cát, bên phải là khung dấu hỏi.', 'Split frame: a young clam on rock on the left and on sand on the right, beside a question mark box.') }),
          {
            id: 'b8ts-a3', type: 'open', kind: 'explain',
            prompt: q('Đi chơi biển, em nhỏ thấy sạp bán vỏ trai tai tượng rất đẹp và đòi mua mang về. Con sẽ nói gì với em nhỏ và làm gì tiếp theo?',
              'At the beach, your younger sibling sees a stall selling huge giant clam shells and wants to buy one. What would you say and do next?'),
            figure: { svg: figA3, alt: q('Khung trung tính vẽ quầy sạp có chiếc vỏ trai tai tượng lớn đặt trên bàn, bên phải là khung dấu hỏi.', 'A neutral frame showing a stall counter with a large giant clam shell, beside a question mark box.') },
            points: [
              q('Giải thích trai tai tượng là loài quý hiếm được bảo vệ và lớn rất lâu.', 'Explain giant clams are rare protected animals that grow very slowly.'),
              q('Nêu rõ mua vỏ sẽ khuyến khích người ta bắt thêm trai ngoài biển.', 'Explain that buying shells encourages more wild harvesting.'),
              q('Rủ em chụp hình hoặc mua món khác thân thiện và kể với người lớn.', 'Offer a photo or eco-friendly souvenir instead and tell an adult.')
            ],
            model: q('Em ơi, trai tai tượng là loài quý hiếm được bảo vệ, lớn gần chục năm mới sinh sản được. Nếu mình mua vỏ thì người ta sẽ đi bắt thêm trai ngoài biển. Mình chụp hình hoặc chọn món quà khác không làm hại sinh vật biển nhé, rồi hai đứa mình kể lại cho ba mẹ nghe.',
              'Giant clams are rare protected animals that take nearly a decade to grow and spawn. Buying their shells encourages more wild harvesting. Let’s take a photo or pick a reef-friendly souvenir instead, and tell our parents.'),
            explain: q('Câu trả lời tốt giải thích được trai tai tượng quý hiếm và lớn rất chậm, mua vỏ sẽ làm tăng khai thác tự nhiên, đồng thời rủ em chọn cách thay thế vui vẻ và báo với người lớn.',
              'A strong answer notes that giant clams are rare and slow-growing, buying shells drives more wild harvesting, and suggests a fun alternative while informing adults.')
          }
        ],
        mission: q('Nhiệm vụ trên bàn: vẽ ba dấu X đậm trên giấy trắng, đặt 3 li nhựa trong, mỗi li 200 ml nước. Li 1 giữ nguyên, li 2 khuấy 1 muỗng cà phê sữa, li 3 khuấy 3 muỗng. Nhìn từ trên xuống chấm độ rõ X từ 0 tới 3, kẻ bảng, viết 2 câu liên hệ với ánh sáng tới tảo trong trai. Xong đổ bỏ, đừng uống.',
          'Tabletop task: draw three bold X marks on white paper and set 3 clear plastic cups with 200 ml water each. Keep cup 1 clear; stir 1 teaspoon of milk into cup 2 and 3 teaspoons into cup 3. Look from above, score X clarity from 0 to 3, make a table, and write 2 sentences linking this to sunlight for clam algae. Pour out afterward; do not drink.')
      },
      review: {
        cards: [
          { id: 'b8ts-r1', front: q('Trai tai tượng lớn cỡ nào và nó lấy thức ăn từ những nguồn nào?', 'How big can a giant clam get, and what are its food sources?'),
            back: q('Loài lớn nhất dài tới 1,3 m và nặng hơn 200 kg. Dù nằm yên một chỗ, nó vừa lọc sinh vật li ti trong nước biển, vừa nhận phần lớn thức ăn là đường do tảo sống trong lớp áo quang hợp tạo ra.', 'The largest species reaches 1.3 m long and over 200 kg. Staying in one spot, it filters tiny organisms from seawater while getting most of its food as sugar from algae photosynthesizing in its mantle.') },
          { id: 'b8ts-r2', front: q('Quan hệ giữa trai tai tượng và tảo trong lớp áo thuộc kiểu nào? Mỗi bên nhận được gì?', 'What kind of relationship links a giant clam and its mantle algae, and what does each get?'),
            back: q('Đây là quan hệ hai bên cùng có lợi. Tảo là sinh vật sản xuất, quang hợp tạo đường chia cho trai; đổi lại lớp áo của trai cho tảo chỗ trú an toàn và chất khoáng từ chất thải.', 'It is a mutually beneficial partnership. Algae is a producer that photosynthesizes sugar for the clam; in return, the clam mantle provides safe shelter and waste minerals.') },
          { id: 'b8ts-r3', front: q('Vì sao trai tai tượng chỉ sống khoẻ ở rạn nông, nước trong chứ không ở đáy biển sâu?', 'Why do giant clams thrive on clear shallow reefs rather than on the deep seabed?'),
            back: q('Ánh sáng là nhân tố vô sinh cần cho tảo trong áo trai quang hợp. Ở đáy sâu hay khi nước bị chắn sáng, ánh sáng yếu đi khiến tảo làm ít đường hơn hẳn nên trai không đủ thức ăn để lớn khoẻ.', 'Sunlight is the abiotic factor mantle algae needs for photosynthesis. In deep or shaded water, low light makes the algae produce far less sugar, leaving the clam short of food.') },
          { id: 'b8ts-r4', front: q('Vì sao quần thể trai tai tượng rất dễ suy giảm nếu bị khai thác nhiều?', 'Why do giant clam populations decline so easily when overharvested?'),
            back: q('Trai lớn rất chậm, mất khoảng 9 tới 10 năm mới đủ tuổi sinh sản. Khi đẻ, chúng phóng giao tử vào nước biển nên nếu các con trưởng thành còn quá thưa và xa nhau thì rất khó tạo thế hệ mới.', 'Giant clams grow very slowly, taking about 9 to 10 years to spawn. They release gametes into seawater, so when adults become too sparse and far apart, few new young are produced.') },
          { id: 'b8ts-r5', front: q('Khi ra biển, cần nhớ nguyên tắc an toàn nào?', 'What safety rule should you remember whenever going to the sea?'),
            back: q('Ra biển phải có người lớn đi cùng. Thấy ai đuối nước: đừng nhảy theo, la to gọi người lớn, ném phao, gọi 114 hoặc 113.', 'Always go to the sea with an adult. If someone is drowning: never jump in, shout for adults, throw a float, call 114 or 113.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
